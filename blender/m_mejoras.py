from hogar_lib import *
import hogar_lib as H
import random

MADERA = 0x8a5a3c
MADERA_OSC = 0x5a3d2a
LATON = 0xd9b45a
CREMA = 0xf2efe9
NEGRO = 0x2a2420


def escalar(ob, sx=1.0, sy=1.0, sz=1.0):
    for v in ob.data.vertices:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    return ob


def malla(o, verts, caras, pos=(0, 0, 0), rot=(0, 0, 0), suave=True, grosor=0.0, uv=None):
    me = bpy.data.meshes.new('tmp')
    me.from_pydata([tuple(v) for v in verts], [], caras)
    if uv:
        capa = me.uv_layers.new(name='UVMap')
        for poli in me.polygons:
            for li in poli.loop_indices:
                capa.data[li].uv = uv[me.loops[li].vertex_index]
    me.update()
    for p in me.polygons:
        p.use_smooth = suave
    ob = bpy.data.objects.new('tmp', me)
    H.coleccion().objects.link(ob)
    if grosor:
        m = ob.modifiers.new('grosor', 'SOLIDIFY')
        m.thickness = grosor
        m.offset = 0
        H._aplicar(ob)
    return H._colocar(o, ob, pos, rot)


def rejilla(o, nx, nz, f, pos=(0, 0, 0), rot=(0, 0, 0), grosor=0.0):
    verts, caras = [], []
    for j in range(nz + 1):
        for i in range(nx + 1):
            verts.append(f(i / nx, j / nz))
    for j in range(nz):
        for i in range(nx):
            a = j * (nx + 1) + i
            caras.append((a, a + 1, a + nx + 2, a + nx + 1))
    return malla(o, verts, caras, pos, rot, grosor=grosor)


def rotx(a, p):
    x, y, z = p
    return (x, y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a))


def rot_xyz(r, p):
    x, y, z = p
    a, b, c_ = r
    x, y = x * math.cos(c_) - y * math.sin(c_), x * math.sin(c_) + y * math.cos(c_)
    x, z = x * math.cos(b) + z * math.sin(b), -x * math.sin(b) + z * math.cos(b)
    y, z = y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a)
    return (x, y, z)


def mas(a, b):
    return (a[0] + b[0], a[1] + b[1], a[2] + b[2])


def bola_lana(o, d, x, y, z, semilla=1):
    S(o, d, d, d, x, y, z, n=12)
    rnd = random.Random(semilla)
    for k in range(5):
        T(o, d * 0.5, d * 0.035, x, y, z, rot=(rnd.random() * PI, rnd.random() * PI, rnd.random() * PI), n=20, m=4)


def huella(o, x, y, z, t=1.0):
    S(o, 0.05 * t, 0.006, 0.042 * t, x, y, z + 0.008 * t, n=10)
    for k, (dx, dz) in enumerate([(-0.034, -0.022), (-0.012, -0.04), (0.012, -0.04), (0.034, -0.022)]):
        S(o, 0.018 * t, 0.006, 0.02 * t, x + dx * t, y, z + dz * t, n=8)


def corazon(t, n=24):
    pts = []
    for k in range(n):
        a = 2 * PI * k / n
        x = 16 * math.sin(a) ** 3
        y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
        pts.append((x * t / 32, y * t / 32))
    return pts


def mascara_sphere(o, radio, dentro, pos, rot=(0, 0, 0), n=64, grosor=0.004):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=n * 2 // 3, radius=radio)
    bmesh.ops.transform(bm, matrix=H.GIRO_Y, verts=bm.verts)
    fuera = []
    for f in bm.faces:
        c = f.calc_center_median()
        lat = math.degrees(math.asin(max(-1, min(1, c.y / radio))))
        lon = math.degrees(math.atan2(-c.z, c.x))
        if not dentro(lat, lon):
            fuera.append(f)
    bmesh.ops.delete(bm, geom=fuera, context='FACES')
    ob = H._bm_a_obj(bm)
    if grosor:
        m = ob.modifiers.new('grosor', 'SOLIDIFY')
        m.thickness = grosor
        m.offset = 1
        H._aplicar(ob)
    return H._colocar(o, ob, pos, rot)


def en_elipses(lista):
    def f(lat, lon):
        for (la, lo, a, b) in lista:
            dl = (lon - lo + 180) % 360 - 180
            if ((lat - la) / a) ** 2 + (dl / b) ** 2 <= 1:
                return True
        return False
    return f


# ---------------- camas de gato ----------------

@modelo('cojin-gato')
def _():
    L(0, [(0, 0), (0.18, 0), (0.2, 0.008), (0.21, 0.03), (0.205, 0.055), (0.19, 0.068), (0.16, 0.07), (0, 0.07)], 0, 0, 0, n=40)
    for k in range(16):
        a = 2 * PI * k / 16
        S(0, 0.05, 0.05, 0.05, math.cos(a) * 0.19, 0.045, math.sin(a) * 0.19, n=8)
    T(c(CREMA, 0.9), 0.212, 0.007, 0, 0.034, 0, n=48, m=6)
    L(1, [(0, 0.055), (0.15, 0.055), (0.162, 0.068), (0.158, 0.085), (0.13, 0.095), (0.06, 0.099), (0, 0.1)], 0, 0, 0, n=36)
    for k in range(6):
        a = 2 * PI * k / 6 + 0.3
        S(c(0xc9a98e, 0.8, de=1), 0.018, 0.01, 0.018, math.cos(a) * 0.1, 0.094, math.sin(a) * 0.1, n=8)
    huella(c(0xe0909e, 0.8, de=1), 0, 0.1, 0.0, 0.9)


@modelo('cesta-gato')
def _():
    sx = 1.85
    escalar(L(0, [(0.001, 0.0), (0.17, 0.0), (0.19, 0.02), (0.2, 0.165)], 0, 0, 0, n=40, tapar=False, grosor=0.018), sx, 1, 1)
    for k in range(7):
        y = 0.025 + k * 0.021
        escalar(T(0, 0.198 + 0.0015 * k, 0.0085, 0, y, 0, n=48, m=6, a0=(k % 2) * 0.07), sx, 1, 1)
    for k in range(36):
        a = 2 * PI * k / 36
        Y(0, 0.008, 0.16, math.cos(a) * 0.207 * sx, 0.085, math.sin(a) * 0.207, n=5, r=0.0)
    escalar(T(0, 0.2, 0.016, 0, 0.168, 0, n=48, m=8), sx, 1, 1)
    for s in (-1, 1):
        T(0, 0.055, 0.012, s * 0.37, 0.17, 0, rot=(0, 0, PI / 2), n=16, m=6, a0=-PI / 2, arco=PI)
    escalar(L(1, [(0, 0.02), (0.15, 0.02), (0.168, 0.035), (0.172, 0.06), (0.16, 0.08), (0.1, 0.09), (0, 0.092)], 0, 0, 0, n=36), 1.95, 1, 0.95)
    K(2, 0.24, 0.022, 0.26, -0.18, 0.115, 0.0, r=0.01, inflar=0.3, rot=(0, 0.15, 0.08))
    for k in range(4):
        B(c(0xd9b8c4, 0.9, de=2), 0.012, 0.024, 0.26, -0.27 + k * 0.05, 0.116, 0.0, r=0.004, rot=(0, 0.15, 0.08))
    K(3, 0.22, 0.02, 0.1, -0.33, 0.165, 0.13, r=0.008, inflar=0.2, rot=(0.0, 0.1, -0.9))
    bola_lana(c(0xe58f9e, 0.9), 0.07, 0.22, 0.13, 0.06, 3)
    U(c(0xe58f9e, 0.9), [(0.25, 0.12, 0.08), (0.3, 0.11, 0.1), (0.33, 0.14, 0.14), (0.36, 0.17, 0.17)], 0.004, n=4)


def _tela_hamaca(o):
    def f(u, v):
        x = (u - 0.5) * 0.56
        z = (v - 0.5) * 0.26
        y = 0.335 - 0.075 * math.sin(PI * u) - 0.03 * math.sin(PI * u) * (1 - (2 * v - 1) ** 2) + 0.035 * (2 * v - 1) ** 2
        return (x, y, z)
    rejilla(o, 20, 10, f, grosor=0.012)
    return f


@modelo('hamaca-gato')
def _():
    for i, (x, z) in enumerate([(-0.34, -0.16), (-0.34, 0.16), (0.34, -0.16), (0.34, 0.16)]):
        L(i, [(0, 0.03), (0.022, 0.03), (0.022, 0.06), (0.018, 0.08), (0.017, 0.5), (0.021, 0.53), (0.021, 0.56), (0, 0.575)], x, 0, z, n=12)
        S(i, 0.05, 0.05, 0.05, x, 0.585, z, n=10)
    for i, z in ((4, -0.16), (5, 0.16)):
        Y(i, 0.032, 0.7, 0, 0.545, z, n=12, r=0.004, rot=(0, 0, PI / 2))
    for z in (-0.16, 0.16):
        B(6, 0.78, 0.035, 0.06, 0, 0.0175, z, r=0.012)
    for x in (-0.34, 0, 0.34):
        B(6, 0.05, 0.03, 0.36, x, 0.03, 0, r=0.01)
    for x in (-0.38, 0.38):
        for z in (-0.16, 0.16):
            Y(c(0x3d3d3d, 0.6), 0.04, 0.006, x * 0.97, 0.003, z, n=10, r=0.0)
    f = _tela_hamaca(11)
    for i, (x, z, s) in ((7, (-0.27, -0.12, -1)), (8, (-0.27, 0.12, -1)), (9, (0.27, -0.12, 1)), (10, (0.27, 0.12, 1))):
        zz = -0.16 if z < 0 else 0.16
        y0 = f(0 if s < 0 else 1, 0 if z < 0 else 1)[1]
        U(i, [(s * 0.3, 0.545, zz), (s * 0.29, 0.45, zz * 0.85), (x, y0 + 0.01, z)], 0.005, n=4)
        S(c(0xc9a66b, 0.9), 0.025, 0.02, 0.025, x, y0 + 0.012, z, n=8)
    for v in (0, 1):
        pts = [f(u / 10, v) for u in range(11)]
        U(c(CREMA, 0.95), [(p[0], p[1] + 0.008, p[2]) for p in pts], 0.013, n=6)
    K(c(0xf6e9dc, 0.95), 0.22, 0.04, 0.16, 0.05, 0.27, 0, r=0.02, inflar=0.6, rot=(0, 0.2, 0))
    U(c(0xe8e0d0, 0.8), [(0.1, 0.545, -0.16), (0.1, 0.45, -0.17), (0.11, 0.38, -0.17)], 0.0025, n=4)
    S(c(0xe07a8a, 0.9), 0.04, 0.04, 0.04, 0.11, 0.37, -0.17, n=10)
    for k in range(5):
        a = k * 1.2
        Y(c([0x8fd0b8, 0xf2d06b, 0xe07a8a][k % 3], 0.9), 0.012, 0.07, 0.11 + math.cos(a) * 0.01, 0.33, -0.17 + math.sin(a) * 0.01, arriba=0.003, n=6, r=0.0, rot=(math.cos(a) * 0.4, 0, math.sin(a) * 0.4))
    for k in range(9):
        T(c(0xc9a66b, 0.95), 0.021, 0.005, -0.34, 0.12 + k * 0.012, -0.16, n=12, m=4)


@modelo('cama-alta')
def _():
    K(0, 0.4, 0.045, 0.4, 0, 0.0225, 0, r=0.02, inflar=0.2)
    L(0, [(0, 0.4), (0.15, 0.4), (0.16, 0.41), (0.16, 0.43), (0.15, 0.44), (0, 0.44)], 0.0, 0, 0, n=28)
    Y(1, 0.06, 0.72, 0, 0.38, 0, n=14, r=0.0)
    for k in range(38):
        y = 0.06 + k * 0.0175
        if 0.39 < y < 0.45:
            continue
        T(1, 0.032, 0.008, 0, y, 0, n=16, m=5)
    L(2, [(0, 0.715), (0.1, 0.715), (0.19, 0.73), (0.22, 0.77), (0.225, 0.8), (0.215, 0.83), (0.2, 0.835), (0.19, 0.8), (0.17, 0.78), (0, 0.775)], 0, 0, 0, n=40)
    T(c(CREMA, 0.95), 0.21, 0.02, 0, 0.828, 0, n=40, m=8)
    L(3, [(0, 0.77), (0.16, 0.77), (0.17, 0.79), (0.16, 0.81), (0.12, 0.83), (0, 0.835)], 0, 0, 0, n=32)
    huella(c(0xc9a98e, 0.9, de=3), 0, 0.832, 0, 0.8)
    U(4, [(0.2, 0.8, 0), (0.205, 0.7, 0.01), (0.2, 0.6, -0.005), (0.2, 0.53, 0)], 0.003, n=4)
    for k in range(12):
        a, b = k * 2.4, (k % 5) * 0.6 - 1.2
        S(5, 0.035, 0.035, 0.035, 0.2 + math.cos(a) * math.cos(b) * 0.018, 0.5 + math.sin(b) * 0.018, math.sin(a) * math.cos(b) * 0.018, n=6)
    for k in range(6):
        a = 2 * PI * k / 6
        U(c(0xf2d06b, 0.9), [(0.2, 0.48, 0), (0.2 + math.cos(a) * 0.03, 0.44, math.sin(a) * 0.03)], 0.003, n=4)


@modelo('cama-mascota')
def _():
    L(0, [(0, 0), (0.34, 0), (0.39, 0.03), (0.405, 0.09), (0.39, 0.15), (0.35, 0.175), (0.31, 0.16), (0.295, 0.11), (0.29, 0.06), (0, 0.06)], 0, 0, 0, n=48)
    for k in range(12):
        a = 2 * PI * k / 12
        U(c(0x000000, 0.9, alfa=0.18), [(math.cos(a) * 0.3, 0.12, math.sin(a) * 0.3), (math.cos(a) * 0.37, 0.175, math.sin(a) * 0.37), (math.cos(a) * 0.405, 0.09, math.sin(a) * 0.405)], 0.004, n=4)
    T(c(CREMA, 0.9), 0.37, 0.008, 0, 0.165, 0, n=56, m=6)
    T(c(CREMA, 0.9), 0.395, 0.008, 0, 0.03, 0, n=56, m=6)
    L(1, [(0, 0.05), (0.29, 0.05), (0.3, 0.08), (0.28, 0.105), (0.2, 0.118), (0, 0.122)], 0, 0, 0, n=40)
    huella(c(CREMA, 0.8), 0.0, 0.122, 0.0, 1.5)
    for s in (-1, 1):
        S(c(0xf2e6c9, 0.8), 0.05, 0.04, 0.05, 0.12 + s * 0.06, 0.135, 0.12 + s * 0.02, n=10)
        S(c(0xf2e6c9, 0.8), 0.05, 0.04, 0.05, 0.12 + s * 0.06, 0.135, 0.17 + s * 0.02, n=10)
    Y(c(0xf2e6c9, 0.8), 0.04, 0.12, 0.12, 0.135, 0.145, n=10, r=0.0, rot=(0, -0.3, PI / 2))
    bola_lana(c(0x8fbfe0, 0.9), 0.07, -0.18, 0.15, -0.1, 7)


# ---------------- juguetes / deco ----------------

@modelo('pelota')
def _():
    S(0, 0.16, 0.16, 0.16, 0, 0.08, 0, n=28)
    a, b = 0.72, 0.28
    pts = []
    for k in range(65):
        t = 2 * PI * k / 64
        x = a * math.cos(t) + b * math.cos(3 * t)
        y = a * math.sin(t) - b * math.sin(3 * t)
        z = 2 * math.sqrt(a * b) * math.sin(2 * t)
        n = math.sqrt(x * x + y * y + z * z)
        pts.append((x / n * 0.0795, 0.08 + z / n * 0.0795, y / n * 0.0795))
    U(1, pts, 0.0038, n=6)


@modelo('globo')
def _():
    L(0, [(0, 0), (0.11, 0), (0.115, 0.01), (0.11, 0.02), (0.085, 0.03), (0.08, 0.04), (0.04, 0.05), (0, 0.05)], 0, 0, 0, n=32)
    T(c(LATON, 0.35, 0.6), 0.1, 0.004, 0, 0.022, 0, n=32, m=5)
    L(1, [(0, 0.05), (0.022, 0.05), (0.026, 0.07), (0.016, 0.1), (0.022, 0.14), (0.013, 0.2), (0.012, 0.28), (0.02, 0.3), (0.012, 0.32), (0, 0.325)], 0, 0, 0, n=16)
    t = 0.41
    R = 0.19
    cx, cy = 0, 0.5
    arco_pts = []
    for k in range(25):
        f = PI / 2 + t + PI * k / 24
        arco_pts.append((cx + math.cos(f) * R, cy + math.sin(f) * R, 0))
    U(c(LATON, 0.3, 0.7), arco_pts, 0.007, n=6)
    fin = arco_pts[-1]
    U(c(LATON, 0.3, 0.7), [(0, 0.32, 0), (fin[0] * 0.5, 0.315, 0), fin], 0.007, n=6)
    for s in (-1, 1):
        p = (cx - math.sin(t) * R * s, cy + math.cos(t) * R * s, 0)
        S(c(LATON, 0.3, 0.7), 0.022, 0.022, 0.022, p[0], p[1], p[2], n=8)
    Y(c(LATON, 0.3, 0.7), 0.006, 0.4, cx, cy, 0, n=6, r=0.0, rot=(0, 0, t))
    S(2, 0.34, 0.34, 0.34, cx, cy, 0, rot=(0, 0, t), n=40)
    america = [(50, -100, 18, 28), (64, -115, 9, 38), (72, -40, 9, 16), (20, -100, 9, 9), (12, -85, 5, 6), (-8, -62, 18, 17), (-32, -64, 14, 8), (-48, -70, 6, 4)]
    eurafrica = [(50, 12, 10, 18), (54, -3, 4, 3), (62, 15, 6, 8), (52, 70, 14, 45), (62, 110, 10, 45), (40, 95, 12, 30), (22, 79, 9, 7), (14, 102, 9, 7), (24, 46, 7, 10), (36, 138, 5, 3), (10, 20, 18, 22), (-12, 28, 14, 12), (-28, 24, 8, 8), (28, 8, 8, 22), (-20, 47, 6, 3)]
    oceania = [(-24, 134, 9, 17), (-2, 113, 4, 14), (-5, 140, 3, 6), (-42, 172, 4, 3)]
    for i, lista in ((3, america), (4, eurafrica), (5, oceania)):
        mascara_sphere(i, 0.17, en_elipses(lista), (cx, cy, 0), rot=(0, 0, t), n=72, grosor=0.0035)
    mascara_sphere(c(0xf4f7fa, 0.6), 0.17, lambda la, lo: abs(la) > 76, (cx, cy, 0), rot=(0, 0, t), n=72, grosor=0.003)


@modelo('piano')
def _():
    con = _contorno_piano()
    P(0, [(x, -z) for x, z in con], 0.33, 0, 0.75, -0.05, eje='y', r=0.015)
    P(c(0x1a1a1a, 0.25), [(x * 0.97, -z * 0.97) for x, z in con], 0.02, 0, 0.92, -0.05, eje='y', r=0.004)
    P(c(LATON, 0.35, 0.6), [(x * 0.9, -z * 0.9 - 0.01) for x, z in con], 0.01, 0, 0.91, -0.05, eje='y', r=0.002)
    tapa = [(x + 0.65, -z) for x, z in con]
    P(1, tapa, 0.025, -0.65, 0.935, -0.05, eje='y', r=0.006, rot=(0, 0, 0.5))
    U(c(0x222222, 0.3), [(0.3, 0.92, 0.0), (0.33, 1.15, 0.0)], 0.008, n=4)
    B(c(0x1a1a1a, 0.25), 1.14, 0.06, 0.17, 0, 0.75, 0.42, r=0.01)
    for x in (-0.555, 0.555):
        B(c(0x1a1a1a, 0.25), 0.03, 0.1, 0.17, x, 0.8, 0.42, r=0.008)
    n = 36
    ancho = 1.08 / n
    for k in range(n):
        B(2, ancho * 0.92, 0.035, 0.14, -0.54 + ancho * (k + 0.5), 0.795, 0.43, r=0.003)
    for k in range(n - 1):
        if k % 7 in (2, 6):
            continue
        B(3, ancho * 0.55, 0.022, 0.085, -0.54 + ancho * (k + 1), 0.822, 0.405, r=0.003)
    B(c(0x1a1a1a, 0.25), 1.12, 0.05, 0.03, 0, 0.84, 0.335, r=0.008)
    B(c(LATON, 0.35, 0.6), 0.08, 0.012, 0.004, 0, 0.84, 0.351, r=0.0)
    P(c(0x1a1a1a, 0.25), [(-0.22, 0), (0.22, 0), (0.2, 0.2), (-0.2, 0.2)], 0.015, 0, 0.93, 0.3, r=0.004, rot=(-0.25, 0, 0))
    for k, dx in enumerate((-0.09, 0.09)):
        B(c(0xf6f1e4, 0.9), 0.16, 0.2, 0.004, dx, 1.035, 0.315, r=0.0, rot=(-0.25, 0, (k - 0.5) * 0.06))
        for j in range(5):
            B(c(0x555555, 0.9), 0.12, 0.004, 0.002, dx, 0.98 + j * 0.028, 0.33 - j * 0.007, r=0.0, rot=(-0.25, 0, (k - 0.5) * 0.06))
    for i, (x, z) in ((4, (-0.5, 0.25)), (5, (0.5, 0.25)), (6, (0, -0.35))):
        L(i, [(0, 0), (0.03, 0), (0.03, 0.03), (0.035, 0.05), (0.045, 0.5), (0.05, 0.58), (0, 0.58)], x, 0, z, n=16)
        S(c(LATON, 0.35, 0.6), 0.05, 0.03, 0.05, x, 0.015, z, n=8)
    B(c(0x1a1a1a, 0.25), 0.2, 0.3, 0.03, 0, 0.42, 0.25, r=0.008)
    for x in (-0.05, 0, 0.05):
        B(c(LATON, 0.35, 0.6), 0.025, 0.012, 0.07, x, 0.27, 0.29, r=0.003)


def _contorno_piano():
    pts = [(-0.65, 0.35), (0.65, 0.35), (0.65, 0.1)]
    pts += arco(0.25, 0.1, 0.4, 0.25, 0, -PI / 2, 10)[1:]
    pts += arco(0.25, -0.35, 0.25, 0.2, PI / 2, PI * 1.1, 8)[1:]
    pts += [(-0.25, -0.45), (-0.65, -0.45)]
    return pts


def _lienzo(u, v, w=0.0):
    return mas((0, 0.94, 0.11), rotx(-0.08, (u, v, w)))


@modelo('caballete')
def _():
    for i, s in ((0, -1), (1, 1)):
        B(i, 0.045, 1.5, 0.03, s * 0.24, 0.74, 0.06, r=0.008, rot=(-0.08, 0, -s * 0.14))
        f = mas((s * 0.24, 0.74, 0.06), rot_xyz((-0.08, 0, -s * 0.14), (0, -0.75, 0)))
        Y(c(0x3d3d3d, 0.6), 0.045, 0.014, f[0], 0.007, f[2], n=8, r=0.0)
    B(2, 0.04, 1.4, 0.03, 0, 0.68, -0.22, r=0.008, rot=(0.32, 0, 0))
    B(0, 0.5, 0.035, 0.025, 0, 0.3, 0.09, r=0.006)
    B(2, 0.03, 0.03, 0.34, 0, 0.32, -0.07, r=0.006, rot=(0.05, 0, 0))
    Y(c(LATON, 0.35, 0.6), 0.025, 0.12, 0, 1.43, 0.0, n=10, r=0.0, rot=(0, 0, PI / 2))
    B(0, 0.1, 0.04, 0.05, 0, 1.28, 0.13, r=0.008)
    Y(c(LATON, 0.35, 0.6), 0.02, 0.03, 0, 1.28, 0.16, n=10, r=0.0, rot=(PI / 2, 0, 0))
    B(3, 0.64, 0.025, 0.1, 0, 0.6, 0.12, r=0.006)
    B(3, 0.64, 0.035, 0.012, 0, 0.62, 0.17, r=0.004)
    cen = _lienzo(0, 0, 0)
    B(4, 0.56, 0.62, 0.025, cen[0], cen[1], cen[2], r=0.006, rot=(-0.08, 0, 0))
    for (u, v, w, h) in ((0, 0.3, 0.56, 0.02), (0, -0.3, 0.56, 0.02), (-0.27, 0, 0.02, 0.62), (0.27, 0, 0.02, 0.62)):
        p = _lienzo(u, v, -0.02)
        B(c(0xc9a66b, 0.8), w, h, 0.018, p[0], p[1], p[2], r=0.003, rot=(-0.08, 0, 0))
    p = _lienzo(0, 0.12, 0.0135)
    B(6, 0.5, 0.32, 0.003, p[0], p[1], p[2], r=0.0, rot=(-0.08, 0, 0))
    colina = [(-0.25, -0.03), (-0.12, 0.03), (0.0, 0.0), (0.12, 0.05), (0.25, 0.01), (0.25, -0.2), (-0.25, -0.2)]
    p = _lienzo(0, -0.08, 0.016)
    P(c(0x8fc77a, 0.8), colina, 0.002, p[0], p[1], p[2], r=0.0, rot=(-0.08, 0, 0))
    p = _lienzo(0.13, 0.18, 0.018)
    Y(7, 0.1, 0.003, p[0], p[1], p[2], n=24, r=0.0, rot=(PI / 2 - 0.08, 0, 0))
    for k in range(8):
        a = 2 * PI * k / 8
        q = _lienzo(0.13 + math.cos(a) * 0.075, 0.18 + math.sin(a) * 0.075, 0.018)
        B(7, 0.03, 0.008, 0.002, q[0], q[1], q[2], r=0.0, rot=(-0.08, 0, a))
    p = _lienzo(-0.11, 0.0, 0.019)
    P(5, corazon(0.15), 0.003, p[0], p[1], p[2], r=0.0, rot=(-0.08, 0, 0))
    for k, (x, col) in enumerate(((-0.22, 0xe07a8a), (-0.15, 0x7fb8e8), (-0.08, 0xf2c94c))):
        Y(c(0xdddddd, 0.4, 0.5), 0.022, 0.07, x, 0.625, 0.12, n=8, r=0.003, rot=(PI / 2, 0, 0.2 * k))
        Y(c(col, 0.6), 0.016, 0.015, x - 0.009 * k, 0.625, 0.16, n=8, r=0.0, rot=(PI / 2, 0, 0.2 * k))
    L(c(0x9fd0e0, 0.2, alfa=0.6), [(0, 0.0), (0.03, 0.0), (0.03, 0.08), (0.028, 0.085)], 0.12, 0.6125, 0.11, n=14, tapar=False, grosor=0.003)
    for k, (dx, col) in enumerate(((0.0, 0xe07a8a), (0.012, 0x7fb8e8), (-0.01, 0xf2c94c))):
        Y(c(0xc9a66b, 0.7), 0.007, 0.2, 0.12 + dx, 0.7, 0.11 + dx * 0.5, n=6, r=0.0, rot=(0.1 * (k - 1), 0, 0.15 * (k - 1)))
        Y(c(col, 0.8), 0.01, 0.025, 0.12 + dx - 0.015 * (k - 1), 0.8, 0.11 + dx * 0.5, arriba=0.002, n=6, r=0.0, rot=(0.1 * (k - 1), 0, 0.15 * (k - 1)))
    escalar(Y(c(0xd9b48a, 0.6), 0.2, 0.008, 0.22, 0.617, 0.12, n=24, r=0.0), 1.0, 1, 0.55)
    for k, col in enumerate((0xe07a8a, 0x7fb8e8, 0xf2c94c, 0x8fc77a, 0xffffff)):
        a = k * 1.1
        S(c(col, 0.4), 0.022, 0.01, 0.022, 0.22 + math.cos(a) * 0.06, 0.622, 0.12 + math.sin(a) * 0.03, n=8)
    U(c(0xe8d8c0, 0.95), [(-0.215, 0.5, 0.1), (-0.22, 0.42, 0.115), (-0.2, 0.36, 0.12)], 0.02, n=6)


def _tienda(a, u, v, w):
    return rotx(a, (u, v, w))


@modelo('calendario')
def _():
    a0 = -0.32
    base0 = (0, 0.1, 0.035)
    B(0, 0.28, 0.22, 0.012, 0, 0.1, 0.035, r=0.003, rot=(a0, 0, 0))
    B(1, 0.28, 0.22, 0.012, 0, 0.1, -0.035, r=0.003, rot=(-a0, 0, 0))
    for k in range(3):
        p = mas(base0, rotx(a0, (0, -0.005 - k * 0.002, 0.0075 + k * 0.0015)))
        B(c(0xf6f1e4 if k else 0xfdfbf6, 0.9), 0.265, 0.2, 0.0015, p[0], p[1], p[2], r=0.0, rot=(a0, 0, 0))
    p = mas(base0, rotx(a0, (0, 0.07, 0.013)))
    B(2, 0.265, 0.05, 0.004, p[0], p[1], p[2], r=0.0, rot=(a0, 0, 0))
    for fila in range(4):
        for col in range(7):
            u = -0.105 + col * 0.035
            v = 0.025 - fila * 0.03
            q = mas(base0, rotx(a0, (u, v, 0.0125)))
            dia = fila * 7 + col
            if dia == 17:
                P(c(0xe05a6a, 0.7), corazon(0.032), 0.002, q[0], q[1], q[2] + 0.001, r=0.0, rot=(a0, 0, 0))
            else:
                B(3, 0.018, 0.012, 0.0015, q[0], q[1], q[2], r=0.0, rot=(a0, 0, 0))
    for i, lado in ((4, -1), (5, 1)):
        for k in range(7):
            x = lado * (0.015 + k * 0.017)
            T(i, 0.011, 0.0022, x, 0.213, 0.0, rot=(0, 0, PI / 2), n=14, m=4)
    B(c(0xb79b7e, 0.9), 0.28, 0.006, 0.09, 0, 0.003, 0, r=0.0)


@modelo('tarro-preguntas')
def _():
    L(0, [(0.001, 0.003), (0.085, 0.003), (0.098, 0.015), (0.1, 0.2), (0.093, 0.225), (0.08, 0.235), (0.08, 0.255), (0.085, 0.258)], 0, 0, 0, n=40, tapar=False, grosor=0.005)
    L(1, [(0, 0.255), (0.088, 0.255), (0.092, 0.262), (0.092, 0.288), (0.086, 0.295), (0, 0.297)], 0, 0, 0, n=40)
    for k in range(30):
        a = 2 * PI * k / 30
        Y(1, 0.005, 0.026, math.cos(a) * 0.092, 0.275, math.sin(a) * 0.092, n=4, r=0.0)
    escalar(P(c(0xe8a0a8, 0.8), corazon(0.05), 0.012, 0, 0.31, 0, r=0.004), 1, 1, 1)
    T(c(0xc9a66b, 0.95), 0.083, 0.004, 0, 0.243, 0, n=36, m=4)
    U(c(0xc9a66b, 0.95), [(0, 0.243, 0.083), (0.012, 0.225, 0.09), (0.018, 0.2, 0.092)], 0.003, n=4)
    U(c(0xc9a66b, 0.95), [(0, 0.243, 0.083), (-0.012, 0.226, 0.09), (-0.02, 0.205, 0.093)], 0.003, n=4)
    for i, (x, y, z, ry) in ((2, (0.03, 0.03, 0.02, 0.5)), (3, (-0.04, 0.045, -0.02, -0.4)), (4, (0.01, 0.075, 0.04, 1.1)), (5, (-0.02, 0.1, -0.03, 0.2))):
        Y(i, 0.024, 0.08, x, y, z, n=10, r=0.002, rot=(0, ry, PI / 2 - 0.15))
        Y(c(0xe05a6a, 0.8), 0.0262, 0.008, x, y, z, n=10, r=0.0, rot=(0, ry, PI / 2 - 0.15))
    rnd = random.Random(4)
    cols = [0xf2c94c, 0xfff0a8, 0xb8e0c8, 0xc9b8f0, 0xf6b8c8, 0xa8d4f0]
    for k in range(12):
        a, d = rnd.random() * 2 * PI, rnd.uniform(0.0, 0.06)
        y = 0.025 + rnd.random() * 0.12
        B(c(cols[k % 6], 0.9), 0.045, 0.004, 0.035, math.cos(a) * d, y, math.sin(a) * d, r=0.0, rot=(rnd.uniform(-0.8, 0.8), rnd.random() * 3, rnd.uniform(-0.8, 0.8)))
    L(6, [(0.1015, 0.105), (0.1015, 0.158)], 0, 0, 0, n=12, a0=PI / 2 - 0.7, arco=1.4, tapar=False, grosor=0.002)
    interrog = [(-0.012, 0.142), (-0.006, 0.15), (0.006, 0.15), (0.011, 0.142), (0.006, 0.133), (0.0, 0.127), (0.0, 0.12)]
    U(c(0x3d3d3d, 0.8), [(x, y, 0.1045) for x, y in interrog], 0.0028, n=4)
    S(c(0x3d3d3d, 0.8), 0.007, 0.007, 0.004, 0, 0.112, 0.104, n=6)


def _cuerda(x0, x1, y0, caida):
    def y(x):
        t = (x - (x0 + x1) / 2) / ((x1 - x0) / 2)
        return y0 - caida * (1 - t * t)
    return y


def _postes(i_post, i_base, xs, alto, color_tapa):
    for ip, ib, x in zip(i_post, i_base, xs):
        L(ib, [(0, 0), (0.075, 0), (0.08, 0.012), (0.07, 0.035), (0.03, 0.05), (0, 0.05)], x, 0, 0, n=24)
        Y(ip, 0.032, alto - 0.05, x, 0.05 + (alto - 0.05) / 2, 0, arriba=0.026, n=12, r=0.0)
        S(ip, 0.045, 0.045, 0.045, x, alto + 0.01, 0, n=10)
        T(c(color_tapa, 0.4, 0.5), 0.016, 0.004, x, alto - 0.03, 0, n=12, m=4)


@modelo('guirnalda')
def _():
    _postes((7, 8), (9, 10), (-0.47, 0.47), 1.42, LATON)
    y = _cuerda(-0.45, 0.45, 1.405, 0.12)
    xs = [-0.45 + 0.9 * k / 30 for k in range(31)]
    U(11, [(x, y(x), 0) for x in xs], 0.005, n=4)
    rnd = random.Random(8)
    for k in range(18):
        x = -0.43 + 0.86 * k / 17
        S(c(0x6a9a5a, 0.8), 0.04, 0.008, 0.022, x, y(x) + 0.008, rnd.uniform(-0.01, 0.01), rot=(rnd.uniform(-0.6, 0.6), rnd.random() * 3, 0.4), n=6)
    for i in range(7):
        x = -0.42 + i * 0.14
        yc = y(x)
        Y(c(0x2f2f2f, 0.5), 0.022, 0.028, x, yc - 0.016, 0, n=10, r=0.003)
        L(i, [(0, -0.002), (0.011, 0.0), (0.024, -0.018), (0.031, -0.04), (0.026, -0.062), (0.014, -0.074), (0, -0.077)], x, yc - 0.03, 0, n=16)


@modelo('farolillos')
def _():
    _postes((4, 5), (6, 7), (-0.47, 0.47), 1.45, 0xc9a66b)
    y = _cuerda(-0.45, 0.45, 1.435, 0.1)
    xs = [-0.45 + 0.9 * k / 30 for k in range(31)]
    U(8, [(x, y(x), 0) for x in xs], 0.005, n=4)
    for i, x in enumerate((-0.32, -0.1, 0.12, 0.33)):
        yc = y(x) - 0.06 - 0.1
        perfil = []
        for k in range(13):
            t = k / 12
            perfil.append((0.03 + 0.055 * math.sin(PI * t) ** 0.7, yc - 0.09 + t * 0.18))
        perfil = [(0, yc - 0.09)] + perfil + [(0, yc + 0.09)]
        L(i, perfil, x, 0, 0, n=20)
        for k in range(1, 12):
            t = k / 12
            T(i, 0.03 + 0.055 * math.sin(PI * t) ** 0.7 + 0.001, 0.0028, x, yc - 0.09 + t * 0.18, 0, n=20, m=4)
        Y(c(NEGRO, 0.5), 0.065, 0.014, x, yc + 0.093, 0, n=16, r=0.003)
        Y(c(NEGRO, 0.5), 0.065, 0.014, x, yc - 0.093, 0, n=16, r=0.003)
        U(c(NEGRO, 0.5), [(x, yc + 0.1, 0), (x, y(x) - 0.002, 0)], 0.0025, n=4)
        Y(c(0xe05a6a, 0.8), 0.012, 0.012, x, yc - 0.106, 0, n=8, r=0.0)
        for k in range(6):
            a = 2 * PI * k / 6
            U(c(0xe05a6a, 0.8), [(x, yc - 0.11, 0), (x + math.cos(a) * 0.012, yc - 0.17, math.sin(a) * 0.012)], 0.0025, n=4)


# ---------------- plantas y exterior ----------------

@modelo('maceta-grande')
def _():
    L(0, [(0, 0), (0.15, 0), (0.16, 0.015), (0.2, 0.33), (0.215, 0.34), (0.222, 0.36), (0.222, 0.4), (0.2, 0.4), (0.198, 0.37), (0, 0.37)], 0, 0, 0, n=36)
    for y in (0.08, 0.27):
        T(0, 0.165 + y * 0.12, 0.007, 0, y, 0, n=36, m=5)
    Y(c(0x4e3628, 0.95), 0.395, 0.01, 0, 0.375, 0, n=32, r=0.0)
    rnd = random.Random(3)
    for k in range(9):
        a, d = rnd.random() * 2 * PI, rnd.uniform(0.06, 0.17)
        S(c(rnd.choice([0xd9d2c5, 0xbfb6a8, 0x7a9a5a]), 0.8), 0.035, 0.018, 0.03, math.cos(a) * d, 0.383, math.sin(a) * d, rot=(0, a, 0), n=6)
    for k in range(3):
        a = k * 2 * PI / 3
        pts = []
        for j in range(9):
            t = j / 8
            r = 0.035 * (1 - t * 0.6)
            pts.append((math.cos(a + t * 3.2) * r + 0.02 * t, 0.37 + t * 0.55, math.sin(a + t * 3.2) * r))
        U(1, pts, 0.026 - k * 0.003, n=8)
    ramas = [((0.02, 0.9, 0), (0.12, 1.02, 0.06), (0.2, 1.12, 0.08)),
             ((0.0, 0.9, 0), (-0.1, 1.05, -0.04), (-0.2, 1.15, -0.06)),
             ((0.01, 0.92, 0), (0.0, 1.08, -0.1), (0.04, 1.2, -0.18)),
             ((0.01, 0.92, 0), (-0.03, 1.08, 0.12), (-0.06, 1.18, 0.2)),
             ((0.01, 0.92, 0), (0.02, 1.1, 0.0), (0.0, 1.28, 0.02))]
    for r in ramas:
        U(1, list(r), 0.014, n=6)
    for k in range(70):
        r = rnd.choice(ramas)[2]
        a, b = rnd.random() * 2 * PI, rnd.uniform(-0.5, 1.0)
        d = rnd.uniform(0.03, 0.12)
        x = r[0] + math.cos(a) * math.cos(b) * d
        yy = r[1] + math.sin(b) * d * 0.8
        z = r[2] + math.cos(b) * math.sin(a) * d
        S(2, 0.11, 0.022, 0.035, x, yy, z, rot=(rnd.uniform(-0.6, 0.6), rnd.random() * PI, rnd.uniform(-0.7, 0.7)), n=6)
    for k in range(70):
        r = rnd.choice(ramas)[2]
        a, b = rnd.random() * 2 * PI, rnd.uniform(-0.5, 1.0)
        d = rnd.uniform(0.04, 0.13)
        S(c(0xa8b89a, 0.8), 0.09, 0.016, 0.028, r[0] + math.cos(a) * math.cos(b) * d, r[1] + math.sin(b) * d * 0.8, r[2] + math.cos(b) * math.sin(a) * d, rot=(rnd.uniform(-0.6, 0.6), rnd.random() * PI, rnd.uniform(-0.7, 0.7)), n=6)
    for k in range(16):
        r = rnd.choice(ramas)[2]
        a = rnd.random() * 2 * PI
        d = rnd.uniform(0.04, 0.1)
        S(c(rnd.choice([0x3d2a3d, 0x5a6a2a]), 0.35), 0.022, 0.03, 0.022, r[0] + math.cos(a) * d, r[1] - 0.03, r[2] + math.sin(a) * d, n=8)


@modelo('tumbona')
def _():
    K(0, 0.45, 0.07, 1.0, 0, 0.27, 0.2, r=0.03, inflar=0.3)
    for z in (-0.05, 0.25, 0.55):
        for x in (-0.11, 0.11):
            S(c(0x000000, 0.9, alfa=0.25), 0.025, 0.01, 0.025, x, 0.307, z, n=8)
    K(1, 0.43, 0.07, 0.55, 0, 0.5, -0.5, r=0.03, inflar=0.3, rot=(0.75, 0, 0))
    for s in (-1, 1):
        B(3, 0.035, 0.04, 1.32, s * 0.235, 0.215, 0.06, r=0.01)
        B(3, 0.03, 0.035, 0.6, s * 0.225, 0.45, -0.52, r=0.008, rot=(0.75, 0, 0))
        U(3, [(s * 0.225, 0.22, -0.28), (s * 0.225, 0.33, -0.45), (s * 0.225, 0.42, -0.56)], 0.012, n=6)
    for k in range(9):
        B(c(0xb98a5a, 0.7), 0.44, 0.012, 0.07, 0, 0.228, -0.3 + k * 0.12, r=0.004)
    for i, z in ((2, 0.65), (3, -0.48)):
        for x in (-0.22, 0.22):
            Y(i, 0.035, 0.22, x, 0.11, z, arriba=0.03, n=10, r=0.003)
    for x in (-0.24, 0.24):
        Y(c(0x2f2f2f, 0.6), 0.09, 0.03, x * 1.08, 0.045, 0.66, n=16, r=0.006, rot=(0, 0, PI / 2))
    K(c(CREMA, 0.95), 0.32, 0.1, 0.14, 0, 0.68, -0.6, r=0.04, inflar=0.5, rot=(0.75, 0, 0))
    Y(c(0x8fd0e0, 0.95), 0.09, 0.3, 0.0, 0.34, 0.55, n=16, r=0.01, rot=(0, 0, PI / 2))
    for k in range(3):
        T(c(CREMA, 0.95), 0.046, 0.005, -0.1 + k * 0.1, 0.34, 0.55, rot=(0, 0, PI / 2), n=16, m=4)
    B(c(0xf2d06b, 0.6), 0.08, 0.012, 0.12, 0.12, 0.315, 0.05, r=0.004, rot=(0, 0.3, 0))


@modelo('arbol-recuerdos')
def _():
    L(0, [(0, 0), (0.16, 0), (0.17, 0.015), (0.2, 0.25), (0.215, 0.26), (0.215, 0.3), (0.19, 0.3), (0, 0.29)], 0, 0, 0, n=32)
    T(c(0xe07a8a, 0.7), 0.193, 0.008, 0, 0.2, 0, n=32, m=5)
    for k in range(5):
        a = 2 * PI * k / 5
        P(c(0xe07a8a, 0.7), corazon(0.045), 0.004, math.cos(a) * 0.19, 0.12, math.sin(a) * 0.19, r=0.0, rot=(0, -a + PI / 2, 0))
    Y(c(0x6b4a33, 0.95), 0.37, 0.01, 0, 0.29, 0, n=32, r=0.0)
    for k in range(3):
        a = k * 2 * PI / 3
        pts = [(math.cos(a + t / 8 * 2.6) * 0.03 * (1 - t / 12), 0.28 + t / 8 * 0.7, math.sin(a + t / 8 * 2.6) * 0.03 * (1 - t / 12)) for t in range(9)]
        U(1, pts, 0.03, n=8)
    ramas = []
    rnd = random.Random(21)
    for k in range(7):
        a = k * 2 * PI / 7 + 0.3
        fin = (math.cos(a) * 0.3, 1.25 + rnd.uniform(-0.1, 0.15), math.sin(a) * 0.3)
        mid = (math.cos(a) * 0.12, 1.05 + rnd.uniform(0, 0.08), math.sin(a) * 0.12)
        U(1, [(0, 0.92, 0), mid, fin], 0.018, n=6)
        ramas.append(fin)
        U(1, [mid, (math.cos(a + 0.5) * 0.22, mid[1] + 0.25, math.sin(a + 0.5) * 0.22)], 0.009, n=4)
    U(1, [(0, 0.95, 0), (0.02, 1.2, 0), (0, 1.45, 0.02)], 0.016, n=6)
    ramas.append((0, 1.48, 0.02))
    P(c(0xe07a8a, 0.8), corazon(0.06), 0.004, 0, 0.6, 0.058, r=0.0)
    for k, f in enumerate(ramas):
        for j in range(5):
            a, b = rnd.random() * 2 * PI, rnd.uniform(-0.3, 0.9)
            S(2, 0.16, 0.12, 0.16, f[0] + math.cos(a) * 0.06, f[1] + math.sin(b) * 0.05, f[2] + math.sin(a) * 0.06, n=10)
    cols = [0xf4a3b0, 0xf2d06b, 0xb39ddb, 0xffffff]
    for k, f in enumerate(ramas[:7]):
        x, y, z = f[0] * 0.8, f[1] - 0.12, f[2] * 0.8
        U(c(0xe8e0d0, 0.9), [(x, y + 0.08, z), (x, y + 0.02, z)], 0.0015, n=4)
        if k % 2 == 0:
            P(c(cols[k % 4], 0.7), corazon(0.05), 0.005, x, y, z, r=0.001, rot=(0, math.atan2(x, z), 0))
        else:
            B(c(0xffffff, 0.8), 0.05, 0.06, 0.004, x, y, z, r=0.0, rot=(0, math.atan2(x, z), 0.1))
            p = (x + math.sin(math.atan2(x, z)) * 0.003, y + 0.005, z + math.cos(math.atan2(x, z)) * 0.003)
            B(c(cols[(k + 1) % 4], 0.7), 0.04, 0.038, 0.002, p[0], p[1], p[2], r=0.0, rot=(0, math.atan2(x, z), 0.1))
    for k in range(24):
        t = k / 23
        a = t * 4 * PI
        rr = 0.12 + 0.18 * math.sin(PI * t)
        S(c(0xffe9a8, 0.4, brillo=True), 0.018, 0.018, 0.018, math.cos(a) * rr, 1.0 + t * 0.5, math.sin(a) * rr, n=6)


@modelo('arbol-navidad')
def _():
    L(0, [(0, 0), (0.13, 0), (0.15, 0.02), (0.16, 0.18), (0.17, 0.2), (0.17, 0.22), (0, 0.22)], 0, 0, 0, n=24)
    for y in (0.05, 0.1, 0.15):
        T(0, 0.155 + y * 0.05, 0.006, 0, y, 0, n=24, m=4)
    T(c(0xf2d06b, 0.4, 0.4), 0.16, 0.012, 0, 0.12, 0, n=24, m=6)
    Y(1, 0.08, 0.3, 0, 0.3, 0, n=10, r=0.005)
    for i, (r, y, h) in ((2, (0.42, 0.42, 0.42)), (3, (0.34, 0.75, 0.4)), (4, (0.25, 1.05, 0.38))):
        perfil = [(0, y - 0.04)]
        for k in range(10):
            a = k / 9
            perfil.append((r * (1 - a) + 0.02 * math.sin(k * 3.1), y + a * h))
        perfil.append((0, y + h))
        L(i, perfil, 0, 0, 0, n=16)
        m = int(10 + r * 30)
        for k in range(m):
            a = 2 * PI * (k + 0.5 * (i % 2)) / m
            Y(i, 0.07, 0.13, math.cos(a) * (r - 0.01), y + 0.02, math.sin(a) * (r - 0.01), arriba=0.0, n=5, r=0.0, rot=(0, -a, -PI / 2 - 0.5))
    P(5, [(math.cos(PI / 2 + k * PI / 5) * (0.08 if k % 2 == 0 else 0.035), math.sin(PI / 2 + k * PI / 5) * (0.08 if k % 2 == 0 else 0.035)) for k in range(10)], 0.03, 0, 1.5, 0, r=0.008)
    rnd = random.Random(9)
    cols = [0xe05050, 0x5a9fd6, 0xf2d06b, 0xb39ddb]
    for k in range(26):
        y = 0.45 + rnd.random() * 0.85
        rr = 0.42 * (1 - (y - 0.4) / 1.1) + 0.03
        a = rnd.random() * 2 * PI
        S(6 if k % 2 == 0 else c(cols[k % 4], 0.3, 0.3), 0.06, 0.06, 0.06, math.cos(a) * rr, y, math.sin(a) * rr, n=10)
    pts = []
    for k in range(60):
        t = k / 59
        y = 0.45 + t * 0.95
        rr = 0.42 * (1 - (y - 0.4) / 1.1) + 0.035
        a = t * 6 * PI
        pts.append((math.cos(a) * rr, y, math.sin(a) * rr))
    U(c(0xf2d06b, 0.35, 0.5), pts, 0.007, n=4)
    for k in range(40):
        t = (k + 0.5) / 40
        y = 0.45 + t * 0.9
        rr = 0.42 * (1 - (y - 0.4) / 1.1) + 0.03
        a = t * 6 * PI + PI
        S(c([0xffe9a8, 0xffb0b0, 0xa8e0ff][k % 3], 0.3, brillo=True), 0.022, 0.022, 0.022, math.cos(a) * rr, y, math.sin(a) * rr, n=6)
    Y(c(0xc04f4d, 0.9), 0.85, 0.01, 0, 0.005, 0, n=32, r=0.0)
    for (x, z, w, h, d, col, cinta, ry) in ((0.3, 0.22, 0.2, 0.15, 0.18, 0x5a9fd6, 0xf2efe9, 0.3), (-0.28, 0.25, 0.16, 0.12, 0.16, 0xf2d06b, 0xe05050, -0.4), (0.12, 0.36, 0.12, 0.1, 0.12, 0xe05050, 0xf2d06b, 0.8)):
        B(c(col, 0.6), w, h, d, x, h / 2 + 0.01, z, r=0.006, rot=(0, ry, 0))
        B(c(cinta, 0.5), w + 0.004, h + 0.004, 0.025, x, h / 2 + 0.01, z, r=0.003, rot=(0, ry, 0))
        B(c(cinta, 0.5), 0.025, h + 0.004, d + 0.004, x, h / 2 + 0.01, z, r=0.003, rot=(0, ry, 0))
        for s in (-1, 1):
            T(c(cinta, 0.5), 0.022, 0.007, x + s * 0.02, h + 0.025, z, rot=(PI / 2, 0, s * 0.5), n=12, m=5)


# ---------------- asientos ----------------

def _sofa(ancho, brazo, asiento_y, alto_respaldo, fondo, patas_atras):
    hw = ancho / 2
    K(0, ancho - 0.06, asiento_y - 0.04, fondo, 0, (asiento_y - 0.04) / 2 + 0.04, 0.05, r=0.04, inflar=0.05)
    K(1, ancho, alto_respaldo, 0.2, 0, 0.04 + alto_respaldo / 2, -0.37, r=0.06, inflar=0.12)
    for i, s in ((2, -1), (3, 1)):
        K(i, brazo, 0.5, fondo + 0.04, s * (hw - brazo / 2), 0.29, 0.05, r=0.07, inflar=0.18)
        Y(i, 0.12, fondo + 0.02, s * (hw - brazo / 2), 0.54, 0.06, n=20, r=0.02, rot=(PI / 2, 0, 0))
        Y(c(0x000000, 0.9, alfa=0.15, de=i), 0.125, 0.004, s * (hw - brazo / 2), 0.54, 0.06 + (fondo + 0.02) / 2, n=20, r=0.0, rot=(PI / 2, 0, 0))
    interior = ancho - 2 * brazo - 0.02
    for k, i in enumerate((4, 5)):
        x = -interior / 4 + k * interior / 2
        K(i, interior / 2 - 0.01, 0.12, fondo - 0.2, x, asiento_y + 0.02, 0.09, r=0.05, inflar=0.3)
        K(i, interior / 2 - 0.03, 0.4, 0.15, x, asiento_y + 0.24, -0.2, r=0.06, inflar=0.4, rot=(-0.16, 0, 0))
        for bx in (-0.1, 0.1):
            for by in (0.17, 0.3):
                S(c(0x000000, 0.9, alfa=0.3, de=i), 0.022, 0.022, 0.012, x + bx, asiento_y + by, -0.12 - by * 0.16, n=8)
    return interior


def _patas_sofa(i_delante, x, zs):
    for i, s in zip(i_delante, (-1, 1)):
        for z in zs:
            Y(i, 0.05, 0.12, s * x, 0.05, z, arriba=0.032, n=12, r=0.004, rot=(-0.12 if z > 0 else 0.12, 0, s * 0.12))
            Y(c(LATON, 0.35, 0.6), 0.034, 0.012, s * (x + 0.006), 0.0, z + (0.006 if z > 0 else -0.006), n=10, r=0.0)


@modelo('sofa')
def _():
    _sofa(1.9, 0.18, 0.43, 0.8, 0.85, True)
    for s in (-1, 1):
        for z in (-0.3, 0.38):
            Y(c(MADERA_OSC, 0.6), 0.05, 0.12, s * 0.82, 0.05, z, arriba=0.032, n=12, r=0.004, rot=(-0.12 if z > 0 else 0.12, 0, s * 0.12))
    K(c(0xf2d06b, 0.9), 0.3, 0.3, 0.13, -0.55, 0.66, -0.05, r=0.07, inflar=0.5, rot=(-0.3, 0.35, 0.08))
    K(c(0xe8a0a8, 0.9), 0.28, 0.28, 0.12, 0.58, 0.65, -0.06, r=0.07, inflar=0.5, rot=(-0.3, -0.3, -0.06))
    K(c(0xe9e2d6, 0.95), 0.3, 0.03, 0.9, 0.86, 0.62, 0.08, r=0.012, inflar=0.2, rot=(0, 0, -0.05))
    K(c(0xe9e2d6, 0.95), 0.03, 0.35, 0.9, 0.98, 0.45, 0.08, r=0.012, inflar=0.2)
    for k in range(4):
        B(c(0xc9b8a0, 0.95), 0.31, 0.004, 0.02, 0.86, 0.637, -0.25 + k * 0.2, r=0.0, rot=(0, 0, -0.05))


@modelo('sofa-dos')
def _():
    _sofa(1.35, 0.16, 0.38, 0.75, 0.8, True)
    _patas_sofa((6, 7), 0.58, (0.34, -0.3))
    K(c(0x8fbfe0, 0.9), 0.28, 0.28, 0.12, -0.38, 0.6, -0.1, r=0.07, inflar=0.5, rot=(-0.3, 0.35, 0.08))


@modelo('butaca')
def _():
    K(0, 0.6, 0.26, 0.66, 0, 0.25, 0.04, r=0.04, inflar=0.05)
    K(1, 0.72, 0.7, 0.16, 0, 0.6, -0.3, r=0.05, inflar=0.15)
    for s in (-1, 1):
        K(1, 0.1, 0.42, 0.28, s * 0.32, 0.8, -0.2, r=0.045, inflar=0.2, rot=(0, s * 0.35, 0))
    for i, s in ((2, -1), (3, 1)):
        K(i, 0.12, 0.34, 0.62, s * 0.31, 0.38, 0.05, r=0.05, inflar=0.15)
        Y(i, 0.15, 0.62, s * 0.315, 0.56, 0.05, n=20, r=0.02, rot=(PI / 2, 0, 0))
        L(i, [(0, 0), (0.07, 0), (0.075, 0.005), (0.075, 0.01), (0, 0.012)], s * 0.315, 0.56, 0.36, n=20, rot=(PI / 2, 0, 0))
    K(4, 0.5, 0.1, 0.52, 0, 0.44, 0.08, r=0.045, inflar=0.35)
    for bx in (-0.16, 0, 0.16):
        for by in (0.68, 0.84):
            S(c(0x000000, 0.9, alfa=0.3, de=1), 0.024, 0.024, 0.012, bx, by, -0.218, n=8)
    for i, (x, z) in zip((5, 6, 7, 8), ((-0.27, 0.3), (0.27, 0.3), (-0.27, -0.28), (0.27, -0.28))):
        L(i, [(0, 0), (0.014, 0), (0.016, 0.03), (0.024, 0.09), (0.026, 0.12), (0, 0.12)], x, 0, z, n=12, rot=(0.12 if z > 0 else -0.12, 0, 0.1 if x < 0 else -0.1))
    K(c(0xf2d06b, 0.9), 0.3, 0.24, 0.1, 0, 0.65, -0.17, r=0.06, inflar=0.5, rot=(-0.25, 0, 0))
    B(c(0x5a7ab8, 0.7), 0.13, 0.03, 0.18, 0.31, 0.65, 0.12, r=0.004, rot=(0, 0.2, 0))
    B(c(CREMA, 0.9), 0.12, 0.022, 0.17, 0.31, 0.652, 0.12, r=0.002, rot=(0, 0.2, 0))
    K(c(0xd9b8c4, 0.95), 0.04, 0.42, 0.5, -0.37, 0.5, 0.08, r=0.015, inflar=0.2)
    K(c(0xd9b8c4, 0.95), 0.14, 0.03, 0.5, -0.31, 0.71, 0.08, r=0.012, inflar=0.2)


@modelo('taburete')
def _():
    L(0, [(0, 0.676), (0.15, 0.676), (0.168, 0.684), (0.172, 0.7), (0.165, 0.718), (0.13, 0.728), (0, 0.732)], 0, 0, 0, n=40)
    T(c(0x000000, 0.9, alfa=0.25, de=0), 0.17, 0.004, 0, 0.7, 0, n=40, m=5)
    Y(c(0x3d3d3d, 0.4, 0.6), 0.24, 0.02, 0, 0.665, 0, n=28, r=0.004)
    for i, (x, z) in zip((1, 2, 3, 4), ((-0.12, -0.12), (0.12, -0.12), (-0.12, 0.12), (0.12, 0.12))):
        sx, sz = (1 if x > 0 else -1), (1 if z > 0 else -1)
        U(i, [(sx * 0.08, 0.66, sz * 0.08), (x, 0.34, z), (sx * 0.15, 0.02, sz * 0.15)], 0.014, n=8)
        Y(c(0x222222, 0.8), 0.034, 0.02, sx * 0.15, 0.01, sz * 0.15, n=10, r=0.004)
    T(5, 0.182, 0.01, 0, 0.25, 0, n=32, m=6)


@modelo('perchero')
def _():
    Y(0, 0.12, 0.04, 0, 0.02, 0, n=20, r=0.008)
    for k in range(3):
        a = k * 2 * PI / 3 + PI / 2
        U(0, [(0, 0.03, 0), (math.cos(a) * 0.08, 0.03, math.sin(a) * 0.08), (math.cos(a) * 0.15, 0.012, math.sin(a) * 0.15)], 0.014, n=6)
        S(0, 0.03, 0.02, 0.03, math.cos(a) * 0.15, 0.01, math.sin(a) * 0.15, n=8)
    L(1, [(0, 0.03), (0.026, 0.03), (0.022, 0.08), (0.018, 0.3), (0.016, 1.5), (0.02, 1.53), (0.014, 1.6), (0.024, 1.63), (0, 1.66)], 0, 0, 0, n=14)
    for i, a0 in ((2, 0.0), (3, PI / 3)):
        for k in range(3):
            a = a0 + k * 2 * PI / 3
            ca, sa = math.cos(a), math.sin(a)
            U(i, [(ca * 0.01, 1.5, sa * 0.01), (ca * 0.07, 1.53 - (i - 2) * 0.12, sa * 0.07), (ca * 0.11, 1.6 - (i - 2) * 0.12, sa * 0.11)], 0.008, n=6)
            S(i, 0.024, 0.024, 0.024, ca * 0.11, 1.61 - (i - 2) * 0.12, sa * 0.11, n=8)
    K(4, 0.26, 0.46, 0.09, 0.1, 1.2, 0.05, r=0.035, inflar=0.2, rot=(0, 0, 0.08))
    for s in (-1, 1):
        K(4, 0.065, 0.4, 0.06, 0.1 + s * 0.12, 1.2, 0.05, r=0.025, inflar=0.2, rot=(0, 0, 0.08 - s * 0.06))
        P(4, [(0, 0), (s * 0.06, -0.12), (s * 0.02, -0.12)], 0.012, 0.1 + s * 0.035, 1.42, 0.098, r=0.003)
    for k in range(3):
        S(c(0x3d2a20, 0.5), 0.018, 0.018, 0.008, 0.1 + 0.012 - k * 0.004, 1.33 - k * 0.09, 0.098, n=8)
    B(c(0x000000, 0.9, alfa=0.25), 0.07, 0.004, 0.003, 0.05, 1.15, 0.096, r=0.0, rot=(0, 0, 0.08))
    U(c(0x2f2f2f, 0.5), [(0.03, 1.6, 0.06), (0.06, 1.47, 0.07), (0.1, 1.44, 0.08)], 0.003, n=4)
    L(5, [(0, 1.62), (0.09, 1.62), (0.085, 1.68), (0.07, 1.73), (0.0, 1.745)], -0.02, 0, 0, n=24)
    T(c(0xe07a8a, 0.8), 0.087, 0.009, -0.02, 1.632, 0, n=24, m=5)
    L(6, [(0, 1.612), (0.15, 1.608), (0.155, 1.614), (0.08, 1.625), (0, 1.625)], -0.02, 0, 0, n=28)
    pts = [(-0.08, 1.52, 0.09), (-0.1, 1.35, 0.11), (-0.08, 1.15, 0.1), (-0.06, 1.0, 0.09)]
    U(c(0xe05a6a, 0.9), pts, 0.028, n=6)
    for k in range(4):
        p = pts[1 + (k % 3)]
        T(c(CREMA, 0.9), 0.029, 0.005, p[0], p[1] + (k - 1.5) * 0.04, p[2], n=10, m=4)


# ---------------- pared / pareja ----------------

@modelo('mapa-mundi')
def _():
    for i, x in ((0, -0.35), (2, 0.35)):
        B(i, 0.045, 1.3, 0.035, x, 0.62, 0.0, r=0.008, rot=(-0.12, 0, 0))
        f = mas((x, 0.62, 0.0), rot_xyz((-0.12, 0, 0), (0, -0.65, 0)))
        Y(c(0x3d3d3d, 0.6), 0.05, 0.014, f[0], 0.007, f[2], n=8, r=0.0)
    B(3, 0.04, 1.2, 0.03, 0, 0.6, -0.2, r=0.008, rot=(0.25, 0, 0))
    B(4, 1.06, 0.035, 0.1, 0, 0.7, 0.1, r=0.008)
    B(4, 1.06, 0.04, 0.012, 0, 0.72, 0.147, r=0.004)
    cen = (0, 1.0, 0.07)
    hw, hh = 0.48, 0.255

    def pt(u, v, w):
        return mas(cen, rotx(-0.12, (u, v, w)))
    verts = [pt(-hw, -hh, 0.017), pt(hw, -hh, 0.017), pt(hw, hh, 0.017), pt(-hw, hh, 0.017)]
    verts = [tuple(v[i] - cen[i] for i in range(3)) for v in verts]
    malla(1, verts, [(0, 1, 2, 3)], pos=cen, uv=[(0, 1), (1, 1), (1, 0), (0, 0)], suave=False)
    B(c(0xe8dcc0, 0.9), 1.0, 0.55, 0.03, cen[0], cen[1], cen[2], r=0.004, rot=(-0.12, 0, 0))
    for (u, v, w, h) in ((0, hh + 0.022, 1.04, 0.045), (0, -hh - 0.022, 1.04, 0.045), (-hw - 0.022, 0, 0.045, 0.555), (hw + 0.022, 0, 0.045, 0.555)):
        p = pt(u, v, 0.01)
        B(c(0x6b4a33, 0.6), w, h, 0.04, p[0], p[1], p[2], r=0.008, rot=(-0.12, 0, 0))
    for k, col in enumerate((0xe05050, 0xf2d06b, 0x5a9fd6, 0x8fc77a)):
        S(c(col, 0.4), 0.018, 0.018, 0.018, -0.3 + k * 0.03, 0.735, 0.12, n=8)
        Y(c(0xcccccc, 0.3, 0.6), 0.004, 0.025, -0.3 + k * 0.03, 0.722, 0.12, n=4, r=0.0)
    B(c(0xf6f1e4, 0.9), 0.12, 0.006, 0.07, 0.25, 0.722, 0.11, r=0.0, rot=(0, -0.2, 0))
    P(c(0xffffff, 0.5), [(0, 0.03), (-0.01, -0.01), (-0.03, -0.02), (-0.03, -0.03), (0, -0.02), (0.03, -0.03), (0.03, -0.02), (0.01, -0.01)], 0.006, 0.1, 0.735, 0.12, eje='y', r=0.0, rot=(0, 0.5, 0))
