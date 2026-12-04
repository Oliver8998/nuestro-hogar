from m_tanda6 import *


def croquetas(cx, cy, cz, r, n, semilla, col=0x8a5a3a):
    rnd = random.Random(semilla)
    for k in range(n):
        a, d = rnd.random() * 2 * PI, rnd.random() ** 0.5 * r
        S(c(rnd.choice([col, 0xa06a42, 0x6a4a2a]), 0.8), 0.022, 0.014, 0.018, cx + math.cos(a) * d, cy + rnd.uniform(0, 0.008), cz + math.sin(a) * d, rot=(rnd.random(), rnd.random() * 3, 0), n=6)


def hueso(o, x, y, z, s=1.0, rot=(0, 0, 0)):
    p = lambda dx, dz: mas((x, y, z), rot_xyz(rot, (dx * s, 0, dz * s)))
    Y(o, 0.03 * s, 0.14 * s, *p(0, 0), n=10, r=0.006, rot=(rot[0], rot[1], rot[2] + PI / 2))
    for sx in (-1, 1):
        for sz in (-1, 1):
            S(o, 0.04 * s, 0.035 * s, 0.04 * s, *p(sx * 0.07, sz * 0.016), n=8)


def cuenco(o, x, y, z, d, h, comida=None, interior=None):
    r = d / 2
    L(o, [(0, 0), (r * 0.75, 0), (r, h * 0.85), (r * 0.97, h), (r * 0.85, h), (r * 0.72, h * 0.25), (0, h * 0.25)], x, y, z, n=28)
    if comida == 'pienso':
        croquetas(x, y + h * 0.55, z, r * 0.65, 22, int(x * 100))
    elif comida == 'agua':
        Y(c(0x8fd0e8, 0.05, alfa=0.7), d * 0.78, 0.004, x, y + h * 0.7, z, n=24, r=0.0)


def en_cono(ang, y, H=0.9, R0=0.38, extra=0.0):
    r = R0 * (1 - y / H) + 0.02 + extra
    return (math.cos(ang) * r, y, math.sin(ang) * r)


def en_panel(a1, a2, t, y, extra=0.006, H=0.9, R0=0.38):
    p1, p2 = en_cono(a1, y, H, R0), en_cono(a2, y, H, R0)
    p = [p1[i] + (p2[i] - p1[i]) * t for i in range(3)]
    am = (a1 + a2) / 2
    return (p[0] + math.cos(am) * extra, p[1], p[2] + math.sin(am) * extra)


@modelo('cama-sofa-perro')
def _():
    for sx in (-1, 1):
        for sz in (-1, 1):
            L(2, [(0, 0), (0.025, 0), (0.032, 0.02), (0.022, 0.045), (0.028, 0.06), (0, 0.06)], sx * 0.34, 0, sz * 0.24, n=12)
    B(0, 0.8, 0.12, 0.58, 0, 0.12, 0, r=0.03)
    for k in range(7):
        S(c(0x2a1018, 0.6, de=None), 0.012, 0.004, 0.012, -0.33 + k * 0.11, 0.18, 0.29, n=6) if False else None
    for sx in (-1, 1):
        B(0, 0.12, 0.2, 0.58, sx * 0.34, 0.24, 0, r=0.04)
        Y(0, 0.16, 0.6, sx * 0.36, 0.33, 0, n=20, r=0.03, rot=(PI / 2, 0, 0))
        T(0, 0.075, 0.006, sx * 0.36, 0.33, 0.3, rot=FRENTE, n=24, m=4)
    B(0, 0.8, 0.28, 0.14, 0, 0.3, -0.23, r=0.04)
    Y(0, 0.16, 0.8, 0, 0.44, -0.24, n=20, r=0.03, rot=(0, 0, PI / 2))
    for j in range(2):
        for k in range(6 - j):
            x = -0.27 + k * 0.11 + j * 0.055
            y = 0.33 + j * 0.08
            S(sombra(0, 0.45), 0.02, 0.02, 0.012, x, y, -0.16, n=6)
    for k in range(9):
        S(sombra(0, 0.4), 0.018, 0.018, 0.012, -0.32 + k * 0.08, 0.2, 0.292, n=6)
    K(1, 0.56, 0.08, 0.44, 0, 0.22, 0.05, r=0.03, inflar=0.35)
    K(c(0xd9b45a, 0.6), 0.18, 0.1, 0.06, 0.15, 0.3, -0.12, r=0.04, inflar=0.5, rot=(-0.3, -0.2, 0))
    hueso(c(0xf2efe9, 0.6), -0.14, 0.27, 0.14, 1.0, rot=(0, 0.4, 0))


@modelo('cama-donut')
def _():
    T(0, 0.27, 0.12, 0, 0.12, 0, n=48, m=24)
    Y(0, 0.6, 0.06, 0, 0.03, 0, n=40, r=0.02)
    rnd = random.Random(1)
    for k in range(260):
        a = rnd.random() * 2 * PI
        b = rnd.uniform(-0.2, PI)
        rr = 0.27 + math.cos(b) * 0.12
        y = 0.12 + math.sin(b) * 0.12
        S(0, 0.06, 0.045, 0.04, math.cos(a) * rr, y, math.sin(a) * rr, rot=(rnd.random(), -a, rnd.random()), n=6)
    K(1, 0.46, 0.08, 0.46, 0, 0.08, 0, r=0.2, inflar=0.4)
    for k in range(60):
        a, d = rnd.random() * 2 * PI, rnd.random() ** 0.5 * 0.2
        S(1, 0.05, 0.025, 0.035, math.cos(a) * d, 0.115, math.sin(a) * d, rot=(0, rnd.random() * 3, 0), n=6)


@modelo('cama-cueva')
def _():
    C = Vector((0, 0.215, -0.02))
    rx, ry, rz = 0.25, 0.215, 0.25
    A = Vector((0, -0.25, 1)).normalized()
    alfa = 0.6
    nu, nv = 44, 26
    verts, idx = [], {}
    for i in range(nv + 1):
        th = PI * i / nv
        for j in range(nu):
            ph = 2 * PI * j / nu
            d = Vector((math.sin(th) * math.cos(ph), math.cos(th), math.sin(th) * math.sin(ph)))
            k = 1 + 0.025 * noise.noise(d * 5.0)
            p = Vector((d.x * rx * k, d.y * ry * k, d.z * rz * k)) + C
            p.y = max(p.y, 0.012)
            idx[(i, j)] = len(verts)
            verts.append((p.x, p.y, p.z))
    caras = []
    for i in range(nv):
        for j in range(nu):
            j2 = (j + 1) % nu
            th = PI * (i + 0.5) / nv
            ph = 2 * PI * (j + 0.5) / nu
            d = Vector((math.sin(th) * math.cos(ph), math.cos(th), math.sin(th) * math.sin(ph)))
            if d.angle(A) < alfa:
                continue
            caras.append((idx[(i, j)], idx[(i + 1, j)], idx[(i + 1, j2)], idx[(i, j2)]))
    malla(0, verts, caras, grosor=0.03)
    cen = C + Vector((A.x * rx, A.y * ry, A.z * rz)) * math.cos(alfa)
    R = math.sin(alfa) * 0.24
    T(0, R, 0.022, cen.x, cen.y, cen.z, rot=(math.atan2(A.z, A.y), 0, 0), n=40, m=10)
    rnd = random.Random(5)
    n = 0
    while n < 16:
        d = Vector((rnd.uniform(-1, 1), rnd.uniform(-0.2, 1), rnd.uniform(-1, 1))).normalized()
        if d.angle(A) < alfa + 0.25:
            continue
        p = Vector((d.x * rx, d.y * ry, d.z * rz)) + C
        if p.y < 0.05:
            continue
        S(c(0xf2efe9, 0.95), 0.045, 0.045, 0.045, p.x, p.y, p.z, n=10)
        n += 1
    for s in (-1, 1):
        base = (s * 0.11, 0.39, -0.06)
        P(0, [(-0.05, 0), (0.05, 0), (0.005, 0.1), (-0.005, 0.1)], 0.025, base[0], base[1], base[2], r=0.01, rot=(-0.15, 0, -s * 0.3))
        P(c(0xe8b4bd, 0.9), [(-0.03, 0.012), (0.03, 0.012), (0, 0.07)], 0.027, base[0], base[1], base[2] + 0.002, r=0.0, rot=(-0.15, 0, -s * 0.3))
    K(1, 0.26, 0.05, 0.26, 0, 0.045, -0.02, r=0.11, inflar=0.4)
    T(1, 0.11, 0.022, 0, 0.05, -0.02, n=32, m=8)
    for k in range(24):
        a = 2 * PI * k / 24
        B(c(0xf2efe9, 0.9), 0.016, 0.004, 0.004, math.cos(a) * 0.168, 0.05, -0.02 + math.sin(a) * 0.168, r=0.0, rot=(0, -a + PI / 2, 0)) if abs(a - PI / 2) > 0.55 else None
    for k, col in enumerate((0xe8b4bd, 0x8fa890, 0xe8c070)):
        S(c(col, 0.95), 0.06, 0.06, 0.06, 0.2 + k * 0.05, 0.03, 0.26 - k * 0.03, n=10)

@modelo('cama-capsula')
def _():
    L(0, [(0, 0.04), (0.3, 0.04), (0.38, 0.08), (0.4, 0.14), (0.38, 0.16), (0.32, 0.12), (0, 0.11)], 0, 0, 0, n=48)
    perfil = [(0.4 * math.cos(PI / 2 * t / 12), 0.14 + 0.42 * math.sin(PI / 2 * t / 12)) for t in range(13)]
    L(0, perfil, 0, 0, 0, n=48, a0=PI * 0.25 + PI / 2, arco=PI * 1.5, grosor=0.025, tapar=False)
    for t in (0.0, 1.0):
        a = PI * 0.75 + PI * 1.5 * t
        pts = [(math.cos(a) * p[0], p[1], math.sin(a) * p[0]) for p in perfil[::2]]
        U(2, pts, 0.008, n=4)
    Y(c(0x2a2a2e, 0.3), 0.66, 0.04, 0, 0.02, 0, n=48, r=0.01)
    T(2, 0.325, 0.006, 0, 0.042, 0, n=48, m=4)
    K(1, 0.56, 0.07, 0.56, 0, 0.13, 0, r=0.25, inflar=0.4)
    disco(c(0x5ae0ff, 0.2, brillo=True), 0.04, 0.004, 0, 0.5, -0.3) if False else None
    for k in range(3):
        a = PI * 1.5 + (k - 1) * 0.15
        S(c(0x5ae0ff, 0.2, brillo=True), 0.025, 0.014, 0.014, math.cos(a) * 0.356, 0.341, math.sin(a) * 0.356, rot=(0, -a, 0.5), n=6)


@modelo('cama-palet')
def _():
    for k in range(7):
        B(0, 0.84, 0.022, 0.09, 0, 0.15, -0.3 + k * 0.1, r=0.004)
    for k in range(3):
        B(0, 0.84, 0.022, 0.1, 0, 0.011, -0.3 + k * 0.3, r=0.004)
    for x in (-0.37, 0, 0.37):
        for z in (-0.3, 0, 0.3):
            B(0, 0.1, 0.12, 0.1, x, 0.08, z, r=0.006)
    for k in range(4):
        B(0, 0.84, 0.09, 0.022, 0, 0.21 + k * 0.1, -0.34, r=0.004)
    for x in (-0.4, 0.4):
        B(0, 0.04, 0.42, 0.04, x, 0.36, -0.34, r=0.004)
    K(1, 0.74, 0.09, 0.56, 0, 0.21, 0.03, r=0.04, inflar=0.35)
    for k in range(3):
        U(c(0xf2efe9, 0.8), [(-0.37 + k * 0.37, 0.256, -0.25), (-0.37 + k * 0.37, 0.256, 0.31)], 0.003, n=3) if False else None
    K(2, 0.32, 0.12, 0.12, -0.15, 0.3, -0.24, r=0.05, inflar=0.5, rot=(-0.2, 0.1, 0))
    K(c(0xc9a66b, 0.9), 0.5, 0.03, 0.3, 0.12, 0.27, 0.1, r=0.012, inflar=0.25, rot=(0, 0.4, 0))
    for k in range(5):
        B(c(0xb84a4a, 0.9), 0.5, 0.032, 0.012, 0.12, 0.27, 0.0 + k * 0.05, r=0.0, rot=(0, 0.4, 0)) if False else None
    B(c(0x3a2a20, 0.9), 0.12, 0.03, 0.006, 0.25, 0.36, -0.355, r=0.002)
    hueso(c(0xf2efe9, 0.6), -0.18, 0.27, 0.14, 1.0, rot=(0, 0.4, 0))


@modelo('cama-tipi')
def _():
    H, R0 = 0.9, 0.38
    a0, arco, nseg = PI * 0.82, PI * 1.36, 4
    perfil = [(R0 * (1 - t / 10) + 0.02, H * t / 10) for t in range(11)]
    L(0, perfil, 0, 0, 0, n=nseg, a0=a0, arco=arco, grosor=0.008, tapar=False, suave=False)
    angs = [a0 + arco * k / nseg for k in range(nseg + 1)]
    for a in angs:
        U(1, [(math.cos(a) * 0.43, 0.0, math.sin(a) * 0.43), (math.cos(a) * -0.07, 1.12, math.sin(a) * -0.07)], 0.013, n=6)
    for k in range(6):
        T(c(0xc9a66b, 0.9), 0.034 - k * 0.001, 0.005, 0, 0.83 + k * 0.013, 0, n=14, m=4)
    for a1, a2 in zip(angs, angs[1:]):
        for j in range(4):
            y = 0.06 + j * 0.2
            U(sombra(0, 0.25), [en_panel(a1, a2, 0.02, y, 0.005), en_panel(a1, a2, 0.98, y, 0.005)], 0.0015, n=3) if False else None
        U(sombra(0, 0.3), [en_panel(a1, a2, 0.5, 0.02, 0.005), en_panel(a1, a2, 0.5, 0.82, 0.005)], 0.0015, n=3)
        n = 6
        for k in range(n):
            t0, t1 = k / n, (k + 1) / n
            for (y0, y1, col) in ((0.16, 0.24, 0xd98a5a), (0.26, 0.31, 0x5a6a7a)):
                if col == 0xd98a5a:
                    vs = [en_panel(a1, a2, t0, y0), en_panel(a1, a2, t1, y0), en_panel(a1, a2, (t0 + t1) / 2, y1)]
                else:
                    vs = [en_panel(a1, a2, t0, y1), en_panel(a1, a2, t1, y1), en_panel(a1, a2, (t0 + t1) / 2, y0)]
                malla(c(col, 0.85) if col == 0x5a6a7a else 2, vs, [(0, 1, 2)], grosor=0.003)
        malla(2, [en_panel(a1, a2, 0, 0.14), en_panel(a1, a2, 1, 0.14), en_panel(a1, a2, 1, 0.152), en_panel(a1, a2, 0, 0.152)], [(0, 1, 2, 3)], grosor=0.003)
        for k in range(5):
            t = (k + 0.5) / 5
            S(c(0xf2efe9, 0.9), 0.012, 0.012, 0.006, *en_panel(a1, a2, t, 0.5, 0.008), n=6)
    for s in (-1, 1):
        a = PI / 2 + s * (PI - arco / 2) * 1.0
        a_poste = angs[0] if s < 0 else angs[-1]
        top = en_cono(a_poste, 0.62, extra=0.004)
        base_out = en_cono(a_poste - s * 0.0, 0.0, extra=0.0)
        bx = (math.cos(PI / 2 - s * 0.05) * 0.0)
        flap = [top, en_cono(a_poste, 0.05, extra=0.01), (base_out[0] - s * 0.08, 0.04, base_out[2] + 0.06), ((top[0] + base_out[0]) / 2 - s * 0.03, 0.3, (top[2] + base_out[2]) / 2 + 0.05)]
        malla(0, flap, [(0, 1, 2, 3)], grosor=0.006)
        rope = ((top[0] + base_out[0]) / 2 - s * 0.01, 0.3, (top[2] + base_out[2]) / 2 + 0.035)
        T(c(0xc9a66b, 0.9), 0.03, 0.005, rope[0], rope[1], rope[2], rot=(PI / 2, 0, 0.3 * s), n=12, m=4)
        S(c(0xc9a66b, 0.9), 0.02, 0.02, 0.02, rope[0], rope[1] - 0.03, rope[2] + 0.01, n=6)
    pts = []
    for k in range(25):
        t = k / 24
        a = a0 + arco * t
        y = 0.66 - 0.035 * math.sin(PI * (t * nseg % 1))
        r = R0 * (1 - y / H) + 0.035
        pts.append((math.cos(a) * r, y, math.sin(a) * r))
    U(c(0x5a4a3a, 0.8), pts, 0.002, n=3)
    for k in range(1, 24, 2):
        p = pts[k]
        S(c(0xffd890, 0.3, brillo=True), 0.018, 0.022, 0.018, p[0], p[1] - 0.012, p[2], n=8)
    pts2 = []
    for k in range(17):
        t = k / 16
        a = a0 + arco * t
        y = 0.45 - 0.04 * math.sin(PI * (t * nseg % 1))
        pts2.append(en_cono(a, y, extra=0.012))
    U(c(0xc9a66b, 0.9), pts2, 0.002, n=3)
    for k in range(16):
        p, q = pts2[k], pts2[k + 1]
        m_ = [(p[i] + q[i]) / 2 for i in range(3)]
        malla(c([0xd98a5a, 0xe8c070, 0x8fa890, 0xe8a0a8][k % 4], 0.8), [p, q, (m_[0] * 1.03, m_[1] - 0.06, m_[2] * 1.03)], [(0, 1, 2)], grosor=0.003)
    Y(c(0xe6dccb, 0.95), 0.84, 0.012, 0, 0.006, 0, n=40, r=0.0)
    rnd = random.Random(2)
    for k in range(40):
        a = 2 * PI * k / 40
        U(c(0xe6dccb, 0.95), [(math.cos(a) * 0.42, 0.006, math.sin(a) * 0.42), (math.cos(a) * 0.46, 0.004, math.sin(a) * 0.46)], 0.003, n=3)
    T(2, 0.21, 0.05, 0, 0.05, 0.02, n=36, m=12)
    K(2, 0.4, 0.05, 0.4, 0, 0.04, 0.02, r=0.17, inflar=0.35)
    K(c(0xf2efe9, 0.95), 0.3, 0.025, 0.24, 0.05, 0.1, 0.06, r=0.012, inflar=0.25, rot=(0.1, 0.5, 0.05))
    for k in range(3):
        S(c(0xf2efe9, 0.95), 0.045, 0.045, 0.045, -0.24 + k * 0.03, 0.05, 0.34 - k * 0.07, n=8)

@modelo('cama-retro')
def _():
    def ovalo(t, rx, rz):
        return (math.cos(t) * rx, math.sin(t) * rz)
    ob = L(0, [(0.001, 0.15), (0.3, 0.15), (0.36, 0.17), (0.395, 0.21), (0.41, 0.26), (0.405, 0.3), (0.39, 0.3), (0.38, 0.26), (0.36, 0.215), (0.3, 0.185), (0.001, 0.185)], 0, 0, 0, n=56)
    escalar(ob, 1.0, 1.0, 0.72)
    P(1, [(math.cos(t) * 0.33, math.sin(t) * 0.33 * 0.7) for t in [2 * PI * k / 48 for k in range(48)]], 0.07, 0, 0.215, 0, eje='y', r=0.03)
    ob = T(1, 0.33, 0.016, 0, 0.215, 0, n=48, m=8)
    escalar(ob, 1.0, 1.0, 0.7)
    for (x, z) in ((0, 0), (-0.15, 0), (0.15, 0), (-0.075, 0.09), (0.075, 0.09), (-0.075, -0.09), (0.075, -0.09)):
        S(sombra(1, 0.4), 0.018, 0.01, 0.018, x, 0.252, z, n=8)
        Y(1, 0.016, 0.006, x, 0.252, z, n=8, r=0.0)
    for sx in (-1, 1):
        for sz in (-1, 1):
            x0, z0 = sx * 0.2, sz * 0.13
            x1, z1 = sx * 0.29, sz * 0.21
            L(2, [(0.001, 0.0), (0.014, 0.0), (0.016, 0.03), (0.022, 0.145), (0.001, 0.15)], 0, 0, 0, n=12, rot=(0, 0, 0)) if False else None
            dx, dz = x1 - x0, z1 - z0
            ang_z = math.atan2(math.hypot(dx, dz), 0.15)
            yaw = math.atan2(dz, dx)
            Y(2, 0.028, 0.15, (x0 + x1) / 2, 0.075, (z0 + z1) / 2, arriba=0.042, n=12, r=0.004, rot=(0, -yaw, -ang_z) if False else (0, 0, 0)) if False else None
            U(2, [(x0, 0.152, z0), (x1, 0.012, z1)], 0.017, n=10)
            Y(c(0xd9b45a, 0.3, 0.8), 0.03, 0.03, x1, 0.015, z1, n=12, r=0.004)
            Y(c(0x9a6a3a, 0.5), 0.07, 0.012, x0, 0.144, z0, n=12, r=0.003)
    K(c(0xf2efe9, 0.9), 0.22, 0.09, 0.08, 0.16, 0.29, -0.1, r=0.04, inflar=0.5, rot=(-0.2, -0.3, 0))
    S(c(0xd9703a, 0.8), 0.07, 0.07, 0.07, -0.17, 0.3, 0.04, n=12)
    for k in range(3):
        T(c(0xf2efe9, 0.8), 0.035, 0.003, -0.17, 0.3, 0.04, rot=(k * 1.0, k * 0.7, 0), n=16, m=3)


def superelipse(rx, rz, n=48, p=4.0):
    pts = []
    for k in range(n):
        t = 2 * PI * k / n
        ct, st = math.cos(t), math.sin(t)
        pts.append((math.copysign(abs(ct) ** (2 / p), ct) * rx, math.copysign(abs(st) ** (2 / p), st) * rz))
    return pts

@modelo('cama-gamer')
def _():
    P(0, superelipse(0.4, 0.35), 0.1, 0, 0.07, 0, eje='y', r=0.02)
    P(2, superelipse(0.39, 0.34), 0.012, 0, 0.012, 0, eje='y', r=0.0)
    P(c(0x111114, 0.6), superelipse(0.37, 0.32), 0.02, 0, 0.012, 0, eje='y', r=0.0)
    ob = L(0, [(0.33, 0.1), (0.36, 0.12), (0.37, 0.3), (0.36, 0.4), (0.33, 0.43), (0.3, 0.42), (0.3, 0.12)], 0, 0, -0.02, n=40, a0=PI * 0.78, arco=PI * 1.44, tapar=False)
    escalar(ob, 1.1, 1.0, 1.0)
    for s in (-1, 1):
        a = PI / 2 + s * PI * 0.28
        x, z = math.cos(a) * 0.335 * 1.1, -0.02 + math.sin(a) * 0.335
        Y(0, 0.07, 0.3, x, 0.27, z, n=16, r=0.03)
        S(0, 0.07, 0.05, 0.07, x, 0.42, z, n=12)
    for k in range(2):
        for s in (-1, 1):
            a0_ = PI * 1.5 + s * (0.22 + k * 0.1)
            ob = L(1, [(0.372, 0.12), (0.372, 0.3), (0.362, 0.4), (0.335, 0.432)], 0, 0, -0.02, n=3, a0=a0_ - 0.025, arco=0.05, tapar=False, suave=False)
            escalar(ob, 1.1, 1.0, 1.0)
    ob = T(1, 0.36, 0.012, 0, 0.11, -0.02, n=40, m=6, a0=PI * 0.78, arco=PI * 1.44)
    escalar(ob, 1.1, 1.0, 1.0)
    P(c(0x2a2a2e, 0.4), circulo(0, 0, 0.06, 32), 0.006, 0, 0.32, -0.335, r=0.0, rot=(-0.1, 0, 0))
    for (x, y, d) in ((0, 0.305, 0.045), (-0.04, 0.345, 0.02), (-0.015, 0.365, 0.02), (0.015, 0.365, 0.02), (0.04, 0.345, 0.02)):
        P(1, circulo(0, 0, d / 2, 16), 0.004, x, y, -0.33, r=0.0, rot=(-0.1, 0, 0))
    P(1, superelipse(0.29, 0.27, p=3.0), 0.075, 0, 0.16, 0.03, eje='y', r=0.03)
    for i in range(-3, 4):
        for j in range(-2, 3):
            x, z = i * 0.075, 0.03 + j * 0.09
            if abs(x) > 0.24 or abs(z - 0.03) > 0.2:
                continue
            for (dx, dz) in ((0.0375, 0.045), (0.0375, -0.045)):
                L_ = math.hypot(dx, dz)
                B(sombra(1, 0.35), L_, 0.004, 0.005, x + dx / 2, 0.2, z + dz / 2, r=0.0, rot=(0, -math.atan2(dz, dx), 0))
            S(c(0x111114, 0.6), 0.012, 0.006, 0.012, x, 0.202, z, n=6)
    for (x, z) in ((-0.12, -0.05), (0.12, -0.05), (0, 0.1), (-0.12, 0.2), (0.12, 0.2), (0, -0.18)):
        S(c(0x111114, 0.6), 0.014, 0.008, 0.014, x, 0.204, z + 0.03, n=6) if False else None
    cx, cz = 0.2, 0.17
    S(c(0x2a2a2e, 0.4), 0.11, 0.035, 0.07, cx, 0.225, cz, rot=(0, 0.4, 0), n=12)
    for s in (-1, 1):
        S(c(0x2a2a2e, 0.4), 0.05, 0.035, 0.05, cx + s * 0.045 * math.cos(0.4), 0.22, cz - s * 0.045 * math.sin(0.4) + 0.02, n=10)
    for k, col in enumerate((0xff3a5a, 0x2ad4ff, 0x4ff08a, 0xffb340)):
        a = k * PI / 2
        S(c(col, 0.4, brillo=True), 0.012, 0.008, 0.012, cx + 0.03 + math.cos(a) * 0.012, 0.243, cz + math.sin(a) * 0.012, n=6)
    ob = T(c(0x1a1a1e, 0.4), 0.09, 0.01, -0.22, 0.24, 0.12, rot=(PI / 2, 0.5, 0), n=24, m=6, arco=PI, a0=PI)
    for s in (-1, 1):
        p = mas((-0.22, 0.24, 0.12), rot_xyz((PI / 2, 0.5, 0), (s * 0.09, 0, 0)))
        S(c(0xc03a3a, 0.4), 0.05, 0.06, 0.05, p[0], p[1] - 0.01, p[2], rot=(0, 0.5, 0), n=10)

@modelo('cama-zabuton')
def _():
    B(0, 0.8, 0.06, 0.8, 0, 0.03, 0, r=0.008)
    for sx in (-1, 1):
        B(c(0x2a1a10, 0.8), 0.03, 0.065, 0.8, sx * 0.385, 0.033, 0, r=0.004)
        B(c(0x2a1a10, 0.8), 0.8, 0.065, 0.03, 0, 0.033, sx * 0.385, r=0.004)
    B(1, 0.74, 0.03, 0.74, 0, 0.07, 0, r=0.004)
    for k in range(24):
        B(sombra(1, 0.12), 0.74, 0.002, 0.004, 0, 0.086, -0.36 + k * 0.031, r=0.0)
    for sx in (-1, 1):
        B(c(0x2a3a2a, 0.8), 0.03, 0.004, 0.74, sx * 0.355, 0.087, 0, r=0.0)
    K(2, 0.56, 0.08, 0.56, 0, 0.125, 0, r=0.04, inflar=0.35)
    for sx in (-1, 1):
        for sz in (-1, 1):
            Y(c(0xd9b45a, 0.6), 0.01, 0.05, sx * 0.29, 0.12, sz * 0.29, n=6, r=0.0, rot=(0.6 * sz, 0, -0.6 * sx))
            S(c(0xd9b45a, 0.6), 0.02, 0.02, 0.02, sx * 0.27, 0.135, sz * 0.27, n=6)
    S(c(0xd9b45a, 0.6), 0.025, 0.02, 0.025, 0, 0.165, 0, n=8)
    for k in range(4):
        a = k * PI / 2 + PI / 4
        U(c(0xd9b45a, 0.6), [(0, 0.166, 0), (math.cos(a) * 0.05, 0.163, math.sin(a) * 0.05)], 0.003, n=3)
    L(c(0xf2ebd8, 0.8, brillo=True), [(0, 0.0), (0.045, 0.01), (0.055, 0.08), (0.045, 0.15), (0, 0.16)], 0.32, 0.06, -0.32, n=14)
    Y(c(0x2a1a10, 0.8), 0.06, 0.015, 0.32, 0.068, -0.32, n=14, r=0.003)
    Y(c(0x2a1a10, 0.8), 0.05, 0.015, 0.32, 0.225, -0.32, n=14, r=0.003)


@modelo('cama-elevada')
def _():
    for sx in (-1, 1):
        U(0, [(sx * 0.38, 0.2, -0.29), (sx * 0.38, 0.2, 0.29)], 0.02, n=8)
        for sz in (-1, 1):
            U(0, [(sx * 0.38, 0.2, sz * 0.29), (sx * 0.38, 0.03, sz * 0.29)], 0.02, n=8)
            S(2, 0.055, 0.055, 0.055, sx * 0.38, 0.2, sz * 0.29, n=10)
            Y(2, 0.06, 0.02, sx * 0.38, 0.01, sz * 0.29, n=12, r=0.004)
            Y(c(0x1a1a1a, 0.7), 0.05, 0.01, sx * 0.38, 0.003, sz * 0.29, n=12, r=0.0)
    for sz in (-1, 1):
        U(0, [(-0.38, 0.2, sz * 0.29), (0.38, 0.2, sz * 0.29)], 0.02, n=8)
        U(0, [(-0.38, 0.07, sz * 0.29), (0.38, 0.07, sz * 0.29)], 0.014, n=8)
    malla(1, [(-0.36, 0.205, -0.27), (0.36, 0.205, -0.27), (0.36, 0.205, 0.27), (-0.36, 0.205, 0.27), (0, 0.19, 0)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], grosor=0.006)
    for sx in (-1, 1):
        for k in range(8):
            z = -0.25 + k * 0.071
            T(c(0x9a9a9a, 0.3, 0.7), 0.012, 0.003, sx * 0.36, 0.205, z, rot=(0, 0, PI / 2), n=8, m=3)
    B(c(0xe8dcc0, 0.9), 0.12, 0.05, 0.002, 0.2, 0.14, 0.296, r=0.0)
    K(c(0xc0704a, 0.9), 0.4, 0.03, 0.3, -0.08, 0.215, 0.03, r=0.012, inflar=0.25, rot=(0, 0.3, 0))


@modelo('comedero-madera')
def _():
    B(0, 0.46, 0.03, 0.26, 0, 0.145, 0, r=0.006)
    for sx in (-1, 1):
        P(0, [(-0.12, 0), (0.12, 0), (0.1, 0.13), (-0.1, 0.13)], 0.03, sx * 0.2, 0.0, 0, eje='x', r=0.006)
    U(0, [(-0.2, 0.06, 0), (0.2, 0.06, 0)], 0.01, n=6)
    for sx in (-1, 1):
        cuenco(1, sx * 0.11, 0.16, 0, 0.17, 0.065, comida='pienso' if sx < 0 else 'agua')
    hueso(c(0x2a2a2a, 0.6), 0, 0.12, 0.131, 0.5, rot=(PI / 2, 0, 0)) if False else None
    B(c(0x2a2a2a, 0.6), 0.06, 0.02, 0.003, 0, 0.145, 0.131, r=0.0)


@modelo('comedero-automatico')
def _():
    B(0, 0.28, 0.3, 0.26, 0, 0.15, -0.02, r=0.04)
    L(1, [(0.001, 0.3), (0.11, 0.3), (0.12, 0.32), (0.12, 0.53), (0.11, 0.55), (0.001, 0.55)], 0, 0, -0.02, n=32, tapar=False, grosor=0.004)
    croquetas(0, 0.33, -0.02, 0.1, 50, 3)
    croquetas(0, 0.36, -0.02, 0.09, 40, 4)
    croquetas(0, 0.39, -0.02, 0.07, 30, 5)
    Y(0, 0.26, 0.025, 0, 0.565, -0.02, n=32, r=0.008)
    B(c(0x1a1a1e, 0.2), 0.14, 0.07, 0.006, 0, 0.22, 0.111, r=0.004)
    B(c(0x5ae0ff, 0.3, brillo=True), 0.05, 0.02, 0.002, -0.03, 0.225, 0.115, r=0.0)
    for k in range(3):
        disco(c([0x5ae0ff, 0x6af0a0, 0xff6a9a][k], 0.3, brillo=True), 0.01, 0.003, 0.03 + k * 0.016, 0.21, 0.115, n=8)
    B(c(0x8a8f95, 0.3, 0.6), 0.2, 0.03, 0.09, 0, 0.03, 0.15, r=0.01)
    cuenco(2, 0, 0.04, 0.16, 0.15, 0.05, comida='pienso')
    P(c(0x8a8f95, 0.3, 0.6), [(-0.03, 0), (0.03, 0), (0.025, 0.07), (-0.025, 0.07)], 0.04, 0, 0.1, 0.115, r=0.006, rot=(0.5, 0, 0))


@modelo('comedero-japones')
def _():
    B(0, 0.46, 0.012, 0.3, 0, 0.026, 0, r=0.004)
    for k in range(12):
        Y(0, 0.022, 0.46, 0, 0.012, -0.138 + k * 0.025, n=8, r=0.004, rot=(0, 0, PI / 2))
    for sx in (-1, 1):
        Y(c(0x8a6a3a, 0.7), 0.025, 0.3, sx * 0.22, 0.03, 0, n=8, r=0.004, rot=(PI / 2, 0, 0))
        for k in range(3):
            T(c(0x6a4a2a, 0.7), 0.013, 0.003, sx * 0.22, 0.03, -0.1 + k * 0.1, rot=(0, 0, PI / 2) if False else (0, PI / 2, PI / 2), n=8, m=3)
    for sx, comida in ((-1, 'pienso'), (1, 'agua')):
        x = sx * 0.11
        cuenco(1, x, 0.032, 0, 0.17, 0.075, comida=comida)
        for k in range(8):
            a = 2 * PI * k / 8
            S(c(0x2a3a5a, 0.4), 0.02, 0.012, 0.004, x + math.cos(a) * 0.08, 0.095, math.sin(a) * 0.08, rot=(0, -a + PI / 2, 0), n=6)
        T(c(0x2a3a5a, 0.4), 0.084, 0.003, x, 0.104, 0, n=32, m=3)
    S(c(0xe8b4bd, 0.6), 0.08, 0.02, 0.03, 0.0, 0.045, 0.12, rot=(0, 0.3, 0), n=10)
    P(c(0xe8b4bd, 0.6), [(0, 0), (-0.03, 0.02), (-0.03, -0.02)], 0.008, -0.045, 0.045, 0.133, eje='y', r=0.0, rot=(0, 0.3, 0))


@modelo('fuente-mascota')
def _():
    L(0, [(0, 0), (0.14, 0), (0.17, 0.03), (0.17, 0.12), (0.16, 0.14), (0.12, 0.13), (0, 0.13)], 0, 0, 0, n=40)
    Y(1, 0.26, 0.012, 0, 0.13, 0, n=40, r=0.0)
    for k in range(6):
        a = 2 * PI * k / 6
        S(0, 0.1, 0.02, 0.05, math.cos(a) * 0.04, 0.16, math.sin(a) * 0.04, rot=(0, -a, 0.3), n=10)
    Y(0, 0.04, 0.05, 0, 0.17, 0, n=14, r=0.008)
    Y(c(0x8fd0e8, 0.05, alfa=0.6), 0.03, 0.04, 0, 0.215, 0, arriba=0.012, n=12, r=0.0)
    for k in range(8):
        a = 2 * PI * k / 8
        U(c(0x8fd0e8, 0.05, alfa=0.55), [(0, 0.23, 0), (math.cos(a) * 0.05, 0.215, math.sin(a) * 0.05), (math.cos(a) * 0.075, 0.18, math.sin(a) * 0.075)], 0.004, n=3)
    for k in range(2):
        T(c(0xffffff, 0.1, alfa=0.5), 0.09 + k * 0.03, 0.002, 0, 0.137, 0, n=36, m=3)
    T(sombra(0, 0.2), 0.165, 0.003, 0, 0.06, 0, n=40, m=3)
    disco(c(0x5ae0ff, 0.3, brillo=True), 0.012, 0.003, 0, 0.06, 0.168, n=8)


@modelo('comedero-mediterraneo')
def _():
    B(0, 0.46, 0.12, 0.26, 0, 0.06, 0, r=0.012)
    for sx in (-1, 0, 1):
        for sy in (0,):
            B(c(0xf6f1e6, 0.6), 0.13, 0.08, 0.004, sx * 0.14, 0.06, 0.131, r=0.003)
            P(c(0x2e5aa8, 0.5), [(0, 0.03), (0.03, 0), (0, -0.03), (-0.03, 0)], 0.003, sx * 0.14, 0.06, 0.134, r=0.0)
            for k in range(4):
                a = PI / 4 + k * PI / 2
                disco(c(0xe8c040, 0.5), 0.012, 0.003, sx * 0.14 + math.cos(a) * 0.045, 0.06 + math.sin(a) * 0.028, 0.134, n=8)
    for sx, comida in ((-1, 'pienso'), (1, 'agua')):
        x = sx * 0.11
        cuenco(1, x, 0.12, 0, 0.18, 0.07, comida=comida)
        T(2, 0.088, 0.005, x, 0.183, 0, n=32, m=4)
        for k in range(10):
            a = 2 * PI * k / 10
            S(2, 0.018, 0.016, 0.004, x + math.cos(a) * 0.083, 0.155, math.sin(a) * 0.083, rot=(0, -a + PI / 2, 0), n=6)


@modelo('rascador-cactus')
def _():
    piedra(0, 0.44, 0.05, 0.44, 0, 0.025, 0, semilla=2, amp=0.05, r=0.02)
    L(c(0xc0704a, 0.8), [(0, 0.04), (0.13, 0.04), (0.15, 0.2), (0.16, 0.22), (0, 0.22)], 0, 0, 0, n=24)
    T(c(0xe8dcc0, 0.8), 0.15, 0.01, 0, 0.13, 0, n=24, m=4)
    perf = [(0, 0.2), (0.09, 0.2), (0.09, 0.78)] + [(0.09 * math.cos(PI / 2 * t / 5), 0.78 + 0.09 * math.sin(PI / 2 * t / 5)) for t in range(1, 6)]
    L(1, perf, 0, 0, 0, n=16)
    for k in range(40):
        T(sombra(1, 0.2), 0.091, 0.004, 0, 0.22 + k * 0.014, 0, n=16, m=3)
    for s, (h, l) in ((-1, (0.42, 0.18)), (1, (0.58, 0.14))):
        U(1, [(s * 0.06, h, 0), (s * 0.16, h + 0.01, 0), (s * 0.18, h + 0.05, 0), (s * 0.18, h + l, 0)], 0.045, n=10)
        S(1, 0.09, 0.09, 0.09, s * 0.18, h + l, 0, n=12)
    for k in range(6):
        a = 2 * PI * k / 6
        S(2, 0.04, 0.02, 0.025, math.cos(a) * 0.025, 0.88, math.sin(a) * 0.025, rot=(0.4, -a, 0), n=6)
    S(c(0xf2d06b, 0.5), 0.025, 0.02, 0.025, 0, 0.885, 0, n=6)
    U(c(0xf0eae1, 0.8), [(0.18, 0.72, 0.0), (0.22, 0.66, 0.0), (0.22, 0.48, 0.0)], 0.003, n=3)
    S(c(0xe8b4bd, 0.9), 0.05, 0.05, 0.05, 0.22, 0.46, 0.0, n=10)


@modelo('arbol-gato')
def _():
    L(c(0xd9c29a, 0.9), [(0, 0), (0.42, 0), (0.43, 0.02), (0.42, 0.05), (0, 0.05)], 0, 0, 0, n=40)
    pts = [(0, 0.05, 0), (0.02, 0.6, 0.0), (-0.01, 1.2, 0.01), (0.0, 1.5, 0.0)]
    U(0, pts, 0.07, n=16)
    rnd = random.Random(4)
    for k in range(28):
        y, a = rnd.uniform(0.1, 1.4), rnd.random() * 2 * PI
        S(c(0x2a2a2a, 0.9), 0.05, 0.012, 0.03, math.cos(a) * 0.068, y, math.sin(a) * 0.068, rot=(0, -a + PI / 2, 0), n=6)
    for (x, y, z, a) in ((0.05, 0.3, 0.0, 0.0), (0.0, 0.6, 0.06, 1.5)):
        U(c(0xc8a070, 0.9), [(0, y - 0.15, 0), (0, y + 0.1, 0)], 0.075, n=16) if False else None
    for k in range(18):
        T(c(0xc8a070, 0.9), 0.075, 0.006, 0.005, 0.12 + k * 0.016, 0.0, n=16, m=3)
    plataformas = ((0.2, 0.55, 0.18, 0.46, 0.4), (-0.2, 0.9, -0.12, 0.5, 0.44))
    for (x, y, z, w, d) in plataformas:
        U(0, [(0, y - 0.15, 0), (x * 0.6, y - 0.02, z * 0.6), (x, y - 0.03, z)], 0.03, n=8)
        B(1, w, 0.045, d, x, y, z, r=0.012)
        K(c(0xe6dccb, 0.95), w - 0.06, 0.03, d - 0.06, x, y + 0.035, z, r=0.012, inflar=0.25)
    B(1, 0.42, 0.05, 0.42, 0, 1.37, 0, r=0.012)
    L(2, [(0, 1.39), (0.17, 1.39), (0.2, 1.42), (0.2, 1.47), (0.18, 1.47), (0.15, 1.43), (0, 1.42)], 0, 0, 0, n=32)
    for k in range(3):
        a = k * 2.1 + 0.4
        U(0, [(0, 1.4, 0), (math.cos(a) * 0.2, 1.65, math.sin(a) * 0.2), (math.cos(a) * 0.3, 1.8, math.sin(a) * 0.3)], 0.018, n=6)
    for k in range(70):
        a, b = rnd.random() * 2 * PI, rnd.uniform(-0.3, 1.0)
        rr = 0.28 * math.cos(b) + 0.05
        hoja(3, math.cos(a) * rr, 1.78 + 0.14 * math.sin(b), math.sin(a) * rr, 0.13, 0.09, rot=(rnd.uniform(-0.5, 0.5), -a, 0.3 + rnd.uniform(-0.3, 0.4)))
    U(c(0xf0eae1, 0.8), [(0.38, 0.548, 0.18), (0.4, 0.45, 0.18), (0.4, 0.38, 0.18)], 0.003, n=3)
    S(c(0xd9703a, 0.9), 0.05, 0.05, 0.05, 0.4, 0.36, 0.18, n=10)
    P(c(0x5a3d2a, 0.9), circulo(0, 0, 0.065, 24), 0.004, 0.2, 0.32, 0.0, eje='x', r=0.0) if False else None


@modelo('rascador-carton')
def _():
    def h(x):
        return 0.15 + 0.06 * math.cos((x + 0.35) / 0.7 * PI * 1.5) - 0.04 * (x / 0.35) ** 2
    n = 70
    for k in range(n):
        z = -0.145 + k * (0.29 / (n - 1))
        pts = [(x, 0.0) for x in (-0.35, 0.35)] + [(0.35 - j * 0.7 / 20, h(0.35 - j * 0.7 / 20)) for j in range(21)]
        P(0 if k % 2 else c(0xb08858, 0.9), pts, 0.29 / n + 0.0005, 0, 0, z, r=0.0, suave=False)
    for s in (-1, 1):
        pts = [(-0.36, -0.005), (0.36, -0.005)] + [(0.36 - j * 0.72 / 20, h(0.36 - j * 0.72 / 20) + 0.01) for j in range(21)]
        P(1, pts, 0.012, 0, 0, s * 0.156, r=0.003, suave=False)
        for k in range(5):
            disco(c(0x2a2a2a, 0.7), 0.03, 0.003, -0.24 + k * 0.12, 0.06 + 0.02 * math.sin(k), s * 0.163, n=6) if s > 0 else None
    S(c(0x6a9a4a, 0.8), 0.03, 0.01, 0.03, 0.1, h(0.1) + 0.008, 0.05, n=6)
    for k in range(8):
        S(c(0x7aa05a, 0.8), 0.02, 0.005, 0.008, 0.1 + math.cos(k) * 0.02, h(0.1) + 0.012, 0.05 + math.sin(k) * 0.02, rot=(0, k, 0), n=4)
    S(c(0xe8b4bd, 0.8), 0.06, 0.06, 0.06, -0.2, h(-0.2) + 0.03, -0.05, n=10)


@modelo('caseta-moderna')
def _():
    for sx in (-1, 1):
        for sz in (-1, 1):
            Y(c(0x2a2a2a, 0.4, 0.6), 0.04, 0.06, sx * 0.36, 0.03, sz * 0.34, n=10, r=0.004)
    B(c(0x3a3a3a, 0.5, 0.4), 0.8, 0.04, 0.76, 0, 0.08, 0, r=0.006)
    for k in range(6):
        B(c(0xb08860, 0.6), 0.8, 0.02, 0.07, 0, 0.065, 0.42 + k * 0.0 + 0.0, r=0.003) if False else None
    for k in range(9):
        B(c(0xc9a070, 0.6), 0.07, 0.025, 0.24, -0.3 + k * 0.075, 0.08, 0.5, r=0.004)
    B(c(0x3a3a3a, 0.5, 0.4), 0.7, 0.03, 0.03, 0, 0.065, 0.62, r=0.004)
    alto_t, alto_d = 0.66, 0.5
    def h_en(x):
        return alto_t + (alto_d - alto_t) * (x + 0.4) / 0.8
    B(c(0x2a2420, 0.9), 0.76, 0.4, 0.72, 0, 0.3, 0, r=0.0)
    for k in range(13):
        x = -0.36 + k * 0.06
        h = h_en(x) - 0.1
        if abs(x) < 0.16:
            B(0, 0.048, h - 0.38, 0.03, x, 0.1 + 0.38 + (h - 0.38) / 2, 0.37, r=0.004)
        else:
            B(0, 0.048, h, 0.03, x, 0.1 + h / 2, 0.37, r=0.004)
        B(0, 0.048, h, 0.03, x, 0.1 + h / 2, -0.37, r=0.004)
    for s in (-1, 1):
        h = (alto_t if s < 0 else alto_d) - 0.1
        for k in range(12):
            z = -0.33 + k * 0.06
            B(0, 0.03, h, 0.048, s * 0.39, 0.1 + h / 2, z, r=0.004)
    B(c(0x2a2a2a, 0.5), 0.035, 0.4, 0.04, -0.175, 0.29, 0.392, r=0.004)
    B(c(0x2a2a2a, 0.5), 0.035, 0.4, 0.04, 0.175, 0.29, 0.392, r=0.004)
    B(c(0x2a2a2a, 0.5), 0.385, 0.035, 0.04, 0, 0.49, 0.392, r=0.004)
    ang = math.atan2(alto_t - alto_d, 0.8)
    ym = 0.1 + (alto_t + alto_d) / 2 - 0.1
    B(1, 0.98, 0.04, 0.96, 0, ym + 0.02, 0.0, r=0.006, rot=(0, 0, -ang))
    for s in (-1, 1):
        B(c(0x8a8f95, 0.3, 0.7), 0.98, 0.07, 0.012, 0, ym + 0.04, s * 0.48, r=0.002, rot=(0, 0, -ang))
    for s in (-1, 1):
        B(c(0x8a8f95, 0.3, 0.7), 0.012, 0.07, 0.96, s * 0.49 * math.cos(ang), ym + 0.04 - s * 0.49 * math.sin(ang), 0, r=0.002, rot=(0, 0, -ang))
    rnd = random.Random(6)
    for k in range(300):
        x, z = rnd.uniform(-0.44, 0.44), rnd.uniform(-0.44, 0.44)
        y = ym + 0.045 - x * math.tan(ang)
        S(c(rnd.choice([0x6a9a4a, 0x8ab05a, 0x5a8a3a, 0xa8b860]), 0.8), 0.08, 0.045, 0.07, x, y, z, rot=(0, rnd.random() * 3, -ang), n=6)
    for k in range(14):
        x, z = rnd.uniform(-0.4, 0.4), rnd.uniform(-0.4, 0.4)
        y = ym + 0.07 - x * math.tan(ang)
        S(c(rnd.choice([0xf2d06b, 0xe8a0c8, 0xffffff]), 0.6), 0.02, 0.015, 0.02, x, y, z, n=6)
    Y(c(0x1a1612, 0.9), 0.14, 0.02, 0.39, 0.45, 0.1, n=24, r=0.0, rot=(0, 0, PI / 2))
    T(c(0x2a2a2a, 0.4, 0.5), 0.07, 0.01, 0.4, 0.45, 0.1, rot=(0, 0, PI / 2), n=24, m=6)
    B(c(0x2a2a2a, 0.5), 0.16, 0.05, 0.006, 0, 0.5 + 0.18, 0.42, r=0.004) if False else None
    B(c(0x2a2a2a, 0.5), 0.2, 0.06, 0.008, 0, 0.62 + 0.0, 0.42, r=0.004) if False else None
    K(2, 0.46, 0.06, 0.46, 0, 0.13, -0.02, r=0.04, inflar=0.3)
    cuenco(c(0x2a2a2a, 0.4), 0.27, 0.1, 0.5, 0.13, 0.045, comida='agua')
    hueso(c(0xf2efe9, 0.6), -0.22, 0.105, 0.5, 0.8, rot=(0, 0.3, 0))

@modelo('caseta-rustica')
def _():
    rnd = random.Random(3)
    for k in range(22):
        a = 2 * PI * k / 22
        x, z = math.cos(a) * 0.45, math.sin(a) * 0.45
        x, z = max(-0.44, min(0.44, x * 1.3)), max(-0.44, min(0.44, z * 1.3))
    for sx in range(-4, 5):
        for sz in (-1, 1):
            piedra(c(rnd.choice([0x8a8a80, 0x9a968a, 0x7a766e]), 0.9), 0.11, 0.07, 0.07, sx * 0.105, 0.035, sz * 0.43, semilla=sx * 7 + sz, amp=0.2, r=0.02)
    for sz in range(-3, 4):
        for sx in (-1, 1):
            piedra(c(rnd.choice([0x8a8a80, 0x9a968a, 0x7a766e]), 0.9), 0.07, 0.07, 0.11, sx * 0.43, 0.035, sz * 0.12, semilla=sz * 5 + sx + 40, amp=0.2, r=0.02)
    B(c(0x6a665e, 0.9), 0.84, 0.06, 0.84, 0, 0.03, 0, r=0.0)
    for k in range(7):
        y = 0.1 + k * 0.075
        for s in (-1, 1):
            Y(0, 0.08, 0.94, 0, y, s * 0.38, n=10, r=0.01, rot=(0, 0, PI / 2))
            for e in (-1, 1):
                Y(c(0xd9b98a, 0.8), 0.068, 0.004, e * 0.47, y, s * 0.38, n=10, r=0.0, rot=(0, 0, PI / 2))
                for j in range(2):
                    T(c(0xa88860, 0.8), 0.012 + j * 0.012, 0.0015, e * 0.473, y, s * 0.38, rot=(0, 0, PI / 2), n=10, m=3)
        for s in (-1, 1):
            Y(0, 0.08, 0.94, s * 0.38, y + 0.037, 0, n=10, r=0.01, rot=(PI / 2, 0, 0))
            for e in (-1, 1):
                Y(c(0xd9b98a, 0.8), 0.068, 0.004, s * 0.38, y + 0.037, e * 0.47, n=10, r=0.0, rot=(PI / 2, 0, 0))
    for k in range(5):
        y = 0.65 + k * 0.06
        w = 0.76 * (1 - k / 5)
        for s in (-1, 1):
            Y(0, 0.07, w, 0, y, s * 0.38, n=10, r=0.01, rot=(0, 0, PI / 2))
    for s in (-1, 1):
        B(c(0x3a2a20, 0.8), 0.62, 0.03, 1.08, s * 0.25, 0.81, 0.0, r=0.006, rot=(0, 0, -s * 0.72))
        for k in range(6):
            for j in range(10):
                p = mas((s * 0.25, 0.81, 0), rot_xyz((0, 0, -s * 0.72), (s * (0.28 - k * 0.1), 0.02 + 0.006 * (5 - k), -0.5 + j * 0.105 + (0.05 if k % 2 else 0))))
                if abs(p[2]) > 0.53:
                    continue
                B(1, 0.12, 0.012, 0.1, p[0], p[1], p[2], r=0.004, rot=(0, rnd.uniform(-0.04, 0.04), -s * 0.72 + s * 0.08))
    Y(c(0x3a2a20, 0.8), 0.07, 1.1, 0, 1.03, 0, n=10, r=0.01, rot=(PI / 2, 0, 0))
    P(c(0x1a120c, 0.9), [(-0.15, 0.0), (0.15, 0.0), (0.15, 0.27)] + [(math.cos(PI * t / 12) * 0.15, 0.27 + math.sin(PI * t / 12) * 0.15) for t in range(1, 12)] + [(-0.15, 0.27)], 0.02, 0, 0.07, 0.43, r=0.0)
    arco = [(math.cos(PI * t / 14) * 0.17, 0.34 + math.sin(PI * t / 14) * 0.17, 0.445) for t in range(15)]
    U(c(0x5a3d2a, 0.7), [(0.17, 0.07, 0.445)] + arco + [(-0.17, 0.07, 0.445)], 0.022, n=6)
    B(2, 0.28, 0.08, 0.02, 0, 0.78, 0.47, r=0.006)
    for s in (-1, 1):
        U(c(0x8a8a8a, 0.4, 0.6), [(s * 0.11, 0.82, 0.47), (s * 0.08, 0.88, 0.46)], 0.003, n=3)
    hueso(c(0x3a2a20, 0.8), 0, 0.78, 0.483, 0.6, rot=(PI / 2, 0, 0))
    B(c(0x8a5a3c, 0.8), 0.36, 0.08, 0.1, -0.28, 0.55, 0.48, r=0.006) if False else None
    for s in (-1, 1):
        B(c(0x8a5a3c, 0.8), 0.04, 0.5, 0.04, s * 0.3, 0.33, 0.62, r=0.006)
    B(c(0x5a3d2a, 0.8), 0.7, 0.03, 0.24, 0, 0.6, 0.55, r=0.006, rot=(-0.3, 0, 0))
    for k in range(6):
        B(c(0x6a4a30, 0.8), 0.7, 0.012, 0.05, 0, 0.62 - k * 0.0, 0.46 + k * 0.035, r=0.003, rot=(-0.3, 0, 0)) if False else None
    L(c(0x3a3a3a, 0.4, 0.6), [(0, 0), (0.03, 0.0), (0.035, 0.06), (0.02, 0.08), (0, 0.09)], 0.3, 0.42, 0.62, n=8) if False else None
    Y(c(0x3a3a3a, 0.4, 0.6), 0.05, 0.07, 0.3, 0.52, 0.62, n=6, r=0.004, suave=False)
    Y(c(0xffd890, 0.3, brillo=True), 0.035, 0.05, 0.3, 0.52, 0.62, n=6, r=0.0, suave=False)
    L(c(0x3a3a3a, 0.4, 0.6), [(0.001, 0.555), (0.04, 0.555), (0, 0.6)], 0.3, 0, 0.62, n=6, suave=False)
    cuenco(c(0x9a9a9a, 0.3, 0.7), -0.25, 0.0, 0.62, 0.14, 0.05, comida='agua')
    hueso(c(0xf2efe9, 0.6), 0.1, 0.012, 0.7, 1.0, rot=(0, 0.6, 0))
    for k in range(10):
        a = rnd.random() * 2 * PI
        U(c(0x6a9a4a, 0.8), [(0.44 + math.cos(a) * 0.04, 0.0, -0.3 + math.sin(a) * 0.04), (0.45 + math.cos(a) * 0.06, 0.12 + rnd.random() * 0.06, -0.3 + math.sin(a) * 0.06)], 0.005, n=3)