import numpy as np, sys, os
from PIL import Image
from scipy import ndimage

D = os.path.dirname(os.path.abspath(__file__))
pos = np.load(os.path.join(D, 'pos.npy'))
nor = np.load(os.path.join(D, 'nor.npy'))
bon = np.load(os.path.join(D, 'bon.npy'))
used = np.load(os.path.join(D, 'used.npy'))
names = open(os.path.join(D, 'names.txt')).read().split('\n')
S = pos.shape[0]
X, Y, Z = pos[..., 0], pos[..., 1], pos[..., 2]
bname = np.array(names + [''])[bon]
cabeza = np.isin(bname, ['head', 'head_02', 'head_04', 'head_05', 'head_07', 'head_08', 'head_10', 'jaw_01', 'neck1'])
orejas = np.isin(bname, ['head_05', 'head_08'])
cola = np.char.startswith(bname.astype(str), 'tail')
cola_t = np.zeros_like(X)
for k, b in enumerate(['tail1', 'tail2', 'tail3', 'tail4', 'tail_05', 'tail_06']):
    cola_t[bname == b] = (k + 1) / 6


def ruido(p, f, semilla):
    rng = np.random.default_rng(semilla)
    G = 24
    g = rng.random((G, G, G)).astype(np.float32)
    q = (p * f + G / 2) % (G - 1)
    i = np.floor(q).astype(int)
    t = q - i
    t = t * t * (3 - 2 * t)
    out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (t[..., 0] if dx else 1 - t[..., 0]) * (t[..., 1] if dy else 1 - t[..., 1]) * (t[..., 2] if dz else 1 - t[..., 2])
                out = out + w * g[(i[..., 0] + dx) % G, (i[..., 1] + dy) % G, (i[..., 2] + dz) % G]
    return out


def fbm(p, f, semilla, oct=3):
    s, a, tot = 0, 1, 0
    for o in range(oct):
        s = s + a * ruido(p, f * 2 ** o, semilla + o)
        tot += a
        a *= 0.5
    return s / tot


def worley(p, f, semilla):
    rng = np.random.default_rng(semilla)
    pts = (rng.random((2200, 3)) * 2 - 1) * 1.1 * f
    q = (p * f).reshape(-1, 3)
    from scipy.spatial import cKDTree
    d, _ = cKDTree(pts).query(q, k=1)
    return d.reshape(p.shape[:2])


def lerp(a, b, t):
    t = np.asarray(t)[..., None] if np.ndim(t) else t
    return a + (b - a) * t


def col(h):
    return np.array([(h >> 16) & 255, (h >> 8) & 255, h & 255], np.float32)


def clases(img):
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    mx, mn = img.max(-1), img.min(-1)
    sat = (mx - mn) / (mx + 1)
    rosa = (r > 200) & (g > 110) & (g < 200) & (b > 110) & (b < 200) & (r - g > 35) & (np.abs(g - b) < 40)
    negro = lum < 70
    crema = (sat < 0.2) & (lum > 175) & ~rosa
    naranja = ~rosa & ~negro & ~crema
    medO = np.median(lum[naranja & used])
    raya = np.clip((medO - lum) / (medO * 0.28), 0, 1) * naranja
    rel = np.clip(lum / np.where(naranja, medO * (1 - 0.28 * raya), np.where(crema, np.median(lum[crema & used]), 1)), 0.85, 1.15)
    return dict(lum=lum, rosa=rosa, negro=negro, crema=crema, naranja=naranja, raya=raya, rel=rel)


def ojos(img, c):
    blob = c['negro'] & used & cabeza
    blob = ndimage.binary_opening(blob, iterations=1)
    lab, n = ndimage.label(blob)
    tam = ndimage.sum(blob, lab, range(1, n + 1))
    keep = np.zeros_like(blob)
    for k, t in enumerate(tam):
        if t > 300:
            keep |= lab == k + 1
    return keep


def marco_ojos(img, c):
    grande = ojos(img, c)
    pts = pos[grande]
    xs = pts[:, 0]
    corte = (xs.min() + xs.max()) / 2
    grupos = [pts[xs < corte], pts[xs >= corte]]
    cens = [g.mean(0) for g in grupos]
    lat = cens[1] - cens[0]
    lat /= np.linalg.norm(lat)
    cab_c = pos[cabeza & used].mean(0)
    nrms = []
    for g, cen in zip(grupos, cens):
        nrm = np.linalg.svd(g - cen, full_matrices=False)[2][2]
        if np.dot(nrm, cen - cab_c) < 0:
            nrm = -nrm
        nrms.append(nrm)
    fwd = nrms[0] + nrms[1]
    fwd -= lat * np.dot(fwd, lat)
    fwd /= np.linalg.norm(fwd)
    up = np.cross(fwd, lat)
    if up[1] < 0:
        up = -up
    res = []
    for g, cen, nrm in zip(grupos, cens, nrms):
        q = g - cen
        ru = np.percentile(np.abs(q @ up), 96)
        rl = np.percentile(np.abs(q @ lat), 96)
        res.append((cen, nrm, ru, rl))
    rs = [(a[2] + b[2]) / 2 for a, b in [(res[0], res[1])]][0], [(a[3] + b[3]) / 2 for a, b in [(res[0], res[1])]][0]
    return [(cen, nrm, rs[0], rs[1]) for cen, nrm, _, _ in res], up, lat


def pintar_ojos(img, out, c, oc):
    ojos_m, up, lat = marco_ojos(img, c)
    negro = c['negro'] & cabeza
    malos = np.zeros(negro.shape, bool)
    datos = []
    for cen, nrm, ru, rl in ojos_m:
        Q = pos - cen
        a1 = (Q @ up) / ru
        a2 = (Q @ lat) / rl
        rr = np.sqrt(a1 ** 2 + a2 ** 2)
        cerca = (np.abs(Q @ nrm) < max(ru, rl) * 0.7) & cabeza
        datos.append((a1, a2, rr, cerca))
        malos |= cerca & (rr < 1.45) & ((c['lum'] < 150) | ~used | (ndimage.binary_dilation(negro & (rr < 1.3), iterations=5) & (c['lum'] > 170)))
    validos = ~malos & used
    idx = ndimage.distance_transform_edt(~validos, return_distances=False, return_indices=True)
    relleno = out[idx[0], idx[1]]
    out[malos] = relleno[malos]
    for k, (a1, a2, rr, cerca) in enumerate(datos):
        if k == 0:
            a2 = -a2
        t = np.clip((1.03 - rr) / 0.06, 0, 1) * cerca
        luz = np.clip(0.82 + 0.28 * (0.5 - a1 * 0.5), 0.72, 1.15)
        borde = np.clip((rr - 0.8) / 0.2, 0, 1)
        luz = luz * (1 - 0.35 * borde)
        ojo = np.clip(oc[None, None, :] * luz[..., None], 0, 255)
        dot = np.sqrt(((a1 - 0.34) / 0.27) ** 2 + ((a2 + 0.28) / 0.24) ** 2)
        tb = np.clip((1.05 - dot) / 0.1, 0, 1)
        ojo = ojo * (1 - tb[..., None]) + 255 * tb[..., None]
        dot2 = np.sqrt(((a1 + 0.42) / 0.11) ** 2 + ((a2 - 0.36) / 0.1) ** 2)
        tb2 = np.clip((1.05 - dot2) / 0.15, 0, 1) * 0.65
        ojo = ojo * (1 - tb2[..., None]) + 255 * tb2[..., None]
        m = t > 0
        out[m] = out[m] * (1 - t[m][..., None]) + ojo[m] * t[m][..., None]


def generar(img, raza, ojo_abierto=True):
    c = clases(img)
    out = img.copy()
    R = raza
    base, raya_c, crema_c, rosa_c = col(R['base']), col(R['raya']), col(R['crema']), col(R.get('rosa', 0xf2a0a0))
    fuerza_raya = R.get('fuerza_raya', 1.0)
    rr = c['raya'] * fuerza_raya
    pel = lerp(np.broadcast_to(base, img.shape), np.broadcast_to(raya_c, img.shape), rr)
    pel = pel * c['rel'][..., None]
    blanco = c['crema'].astype(np.float32)
    patron = R.get('patron')
    if patron:
        pel, blanco = patron(pel, blanco, c)
    crem = np.broadcast_to(crema_c, img.shape) * np.clip(c['lum'] / np.median(c['lum'][c['crema'] & used]), 0.9, 1.08)[..., None]
    fur = lerp(pel, crem, blanco)
    m = ~c['rosa'] & ~c['negro']
    out[m] = fur[m]
    sombra_rosa = np.clip(c['lum'] / np.median(c['lum'][c['rosa'] & used]), 0.85, 1.1)[..., None]
    out[c['rosa']] = (np.broadcast_to(rosa_c, img.shape) * sombra_rosa)[c['rosa']]
    if ojo_abierto and R.get('ojos'):
        pintar_ojos(img, out, c, col(R['ojos']))
    if R.get('final'):
        out = R['final'](out, c)
    return np.clip(out, 0, 255)


def p_tuxedo(pel, blanco, c):
    pecho = ((np.isin(bname, ['chest', 'clavicle.L', 'clavicle.R', 'jaw_01', 'neck1', 'frontUpr.L', 'frontUpr.R'])) & (Z > 0.2) & (nor[..., 2] > 0.1)).astype(np.float32)
    patas = np.clip((-0.62 - Y) / 0.08, 0, 1)
    vientre = np.clip((-nor[..., 1] - 0.3) / 0.3, 0, 1) * (Y < -0.1)
    return pel, np.clip(blanco + pecho + patas + vientre, 0, 1)


def p_siames(pel, blanco, c):
    hocico = np.isin(bname, ['jaw_01', 'head_04', 'head_02'])
    centro = pos[hocico & used].mean(0)
    d = np.linalg.norm(pos - centro, axis=-1)
    cara = np.clip(1.5 - d / 0.3, 0, 1) * cabeza
    pts = np.clip(cara + np.clip((Y - 0.6) / 0.12, 0, 1) * cabeza + np.clip((-0.4 - Y) / 0.25, 0, 1) + cola_t ** 0.7 * cola, 0, 1)
    punta = np.broadcast_to(col(0x4a3428), pel.shape)
    pel = lerp(pel, punta * c['rel'][..., None], pts)
    return pel, blanco * (1 - pts)


def p_carey(pel, blanco, c):
    n = fbm(pos, 2.6, 7)
    negro = np.clip((n - 0.5) / 0.06, 0, 1)
    nar = np.broadcast_to(col(0xe8892e), pel.shape) * c['rel'][..., None]
    neg = np.broadcast_to(col(0x2a2420), pel.shape) * c['rel'][..., None]
    pel = lerp(nar, neg, negro)
    vientre = np.clip((-nor[..., 1] - 0.1) / 0.3, 0, 1) * (Y < 0.2)
    patas = np.clip((-0.6 - Y) / 0.1, 0, 1)
    mancha = np.clip((fbm(pos, 1.6, 21) - 0.56) / 0.05, 0, 1)
    return pel, np.clip(blanco + vientre + patas + mancha, 0, 1)


def p_bengali(pel, blanco, c):
    w = worley(pos, 6.5, 3)
    anillo = np.clip(1.6 - np.abs(w - 0.3) / 0.1, 0, 1)
    centro = np.clip(1.2 - w / 0.24, 0, 1)
    osc = np.broadcast_to(col(0x3a2414), pel.shape) * c['rel'][..., None]
    mid = np.broadcast_to(col(0xa86a2a), pel.shape) * c['rel'][..., None]
    pel = lerp(pel, mid, centro * 0.8)
    pel = lerp(pel, osc, anillo * (1 - cola * 0.0))
    return pel, blanco


def p_galaxia(pel, blanco, c):
    t = np.clip((Y + 0.8) / 1.7, 0, 1)
    g = lerp(np.broadcast_to(col(0x1a1650), pel.shape), np.broadcast_to(col(0x6a3ab0), pel.shape), t)
    neb = fbm(pos, 2.2, 11)
    g = lerp(g, np.broadcast_to(col(0xc04ab0), pel.shape), np.clip((neb - 0.55) / 0.15, 0, 1) * 0.6)
    g = lerp(g, np.broadcast_to(col(0x6ad8ff), pel.shape), c['raya'] * 0.9)
    return g * c['rel'][..., None], blanco * 0.35


def f_estrellas(out, c):
    rng = np.random.default_rng(5)
    m = used & ~c['negro'] & ~c['rosa']
    ys, xs = np.nonzero(m)
    sel = rng.choice(len(ys), 900, replace=False)
    for y, x in zip(ys[sel], xs[sel]):
        r = rng.choice([1, 1, 1, 2])
        out[max(0, y - r):y + r + 1, max(0, x - r):x + r + 1] = (255, 250, 230)
    return out


def p_esfinge(pel, blanco, c):
    arr = fbm(pos, 7.0, 4)
    arr = np.clip(1 - np.abs(arr - 0.5) / 0.025, 0, 1)
    pel = pel * (1 - 0.13 * arr[..., None])
    return pel, blanco * 0.5


def p_persa(pel, blanco, c):
    return pel, np.clip(blanco + np.clip((-nor[..., 1] - 0.2) / 0.4, 0, 1) * 0.6, 0, 1)


RAZAS = {
    'naranja': None,
    'gris': dict(base=0x9a9a9e, raya=0x4a4a50, crema=0xf2f0ec),
    'negro': dict(base=0x2a272c, raya=0x1c1a1e, crema=0x2e2b30, rosa=0x3a2a2e, fuerza_raya=0.4, ojos=0xe8b830),
    'blanco': dict(base=0xf4f2ee, raya=0xdedad4, crema=0xfaf9f6, fuerza_raya=0.35, ojos=0x5aa8e8),
    'esmoquin': dict(base=0x26232a, raya=0x1c1a1e, crema=0xf6f4f0, fuerza_raya=0.3, ojos=0x9ad040, patron=p_tuxedo),
    'siames': dict(base=0xeee0c8, raya=0xe4d2b4, crema=0xf6eee0, fuerza_raya=0.35, ojos=0x3a8ae8, patron=p_siames, rosa=0xd8a0a0),
    'carey': dict(base=0xe8892e, raya=0xc06a1e, crema=0xf8f4ee, patron=p_carey),
    'bengali': dict(base=0xd89a48, raya=0xd89a48, crema=0xf2e4c8, fuerza_raya=0.0, patron=p_bengali, ojos=0x7ab040),
    'azul': dict(base=0x7e8896, raya=0x6e7886, crema=0x8a94a2, fuerza_raya=0.4, ojos=0x5ad070, rosa=0x9a8090),
    'persa': dict(base=0xf2dcb4, raya=0xe2c494, crema=0xfaf2e4, fuerza_raya=0.45, patron=p_persa, ojos=0xd88a2a),
    'mainecoon': dict(base=0x8a6440, raya=0x3a2616, crema=0xf0e4d0),
    'esfinge': dict(base=0xe8bcb0, raya=0xd8aca0, crema=0xf0c8bc, rosa=0xe89a98, fuerza_raya=0.2, patron=p_esfinge, ojos=0x5ab0d0),
    'galaxia': dict(base=0x2a2070, raya=0x6ad8ff, crema=0x9a8ad8, rosa=0xd890e8, patron=p_galaxia, ojos=0x6af0ff, final=f_estrellas),
}

if __name__ == '__main__':
    src = Image.open(os.path.join(D, 'tex_base.jpg')).convert('RGB')
    src_c = Image.open(os.path.join(D, 'tex_cerrados.jpg')).convert('RGB')
    a = np.asarray(src).astype(np.float32)
    ac = np.asarray(src_c).astype(np.float32)
    dst = sys.argv[1]
    os.makedirs(dst, exist_ok=True)
    solo = sys.argv[2].split(',') if len(sys.argv) > 2 else list(RAZAS)
    for k in solo:
        R = RAZAS[k]
        if R is None:
            continue
        Image.fromarray(generar(a, R).astype(np.uint8)).save(os.path.join(dst, f'{k}.jpg'), quality=82)
        Image.fromarray(generar(ac, R, ojo_abierto=False).astype(np.uint8)).save(os.path.join(dst, f'{k}_cerrados.jpg'), quality=82)
        print(k)
