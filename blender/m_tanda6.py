from m_tanda5 import *

FRENTE = (PI / 2, 0, 0)


def hoja_z(o, x, y, z, largo, ancho, ang):
    pts = []
    for k in range(9):
        t = k / 8
        pts.append((largo * (t - 0.5), ancho * 0.5 * math.sin(PI * t) ** 0.8))
    for k in range(7, 0, -1):
        t = k / 8
        pts.append((largo * (t - 0.5), -ancho * 0.5 * math.sin(PI * t) ** 0.8))
    return P(o, pts, 0.003, x, y, z, r=0.0, rot=(0, 0, ang))


def disco(o, diam, grosor, x, y, z, n=32):
    return Y(o, diam, grosor, x, y, z, n=n, r=0.0, rot=FRENTE)


def roca(o, w, h, d, x, y, z, semilla=0, amp=0.25, n=20):
    ob = S(o, w, h, d, x, y, z, n=n)
    off = Vector((semilla * 3.1, semilla * 1.7, semilla * 2.3))
    for v in ob.data.vertices:
        p = v.co
        v.co = p * (1 + amp * noise.noise(p * 4.0 + off))
    return ob


def marco(o, w, h, g, prof, z0=0.0, r=0.004):
    B(o, w, g, prof, 0, h / 2 - g / 2, z0 + prof / 2, r=r)
    B(o, w, g, prof, 0, -h / 2 + g / 2, z0 + prof / 2, r=r)
    B(o, g, h - 2 * g, prof, -w / 2 + g / 2, 0, z0 + prof / 2, r=r)
    B(o, g, h - 2 * g, prof, w / 2 - g / 2, 0, z0 + prof / 2, r=r)


def media_corona(cx, cy, r0, r1, n=28):
    ext = [(cx + math.cos(PI * k / n) * r1, cy + math.sin(PI * k / n) * r1) for k in range(n + 1)]
    inn = [(cx + math.cos(PI * k / n) * r0, cy + math.sin(PI * k / n) * r0) for k in range(n, -1, -1)]
    return ext + inn


def circulo(cx, cy, r, n=36, sx=1.0):
    return [(cx + math.cos(2 * PI * k / n) * r * sx, cy + math.sin(2 * PI * k / n) * r) for k in range(n)]


def pinceladas(cx, cy, w, h, z, n, semilla, tonos, largo=(0.03, 0.08), grueso=0.006, ang=0.0, ang_var=0.3, alfa=(0.25, 0.5)):
    rnd = random.Random(semilla)
    for k in range(n):
        l = rnd.uniform(*largo)
        x = cx + rnd.uniform(-w / 2 + l / 2, w / 2 - l / 2)
        y = cy + rnd.uniform(-h / 2 + grueso, h / 2 - grueso)
        a = ang + rnd.uniform(-ang_var, ang_var)
        pts = [(math.cos(t) * l / 2, math.sin(t) * grueso / 2 * (0.6 + 0.4 * math.cos(t))) for t in [2 * PI * j / 10 for j in range(10)]]
        P(c(rnd.choice(tonos), 0.95, alfa=rnd.uniform(*alfa)), pts, 0.0005, x, y, z + k * 0.00001, r=0.0, rot=(0, 0, a), suave=False)


@modelo('cuadro-abstracto')
def _():
    W, H = 0.8, 0.6
    B(0, W + 0.06, H + 0.06, 0.012, 0, 0, 0.006, r=0.0)
    for (w, h, x, y) in ((W + 0.06, 0.012, 0, (H + 0.06) / 2 - 0.006), (W + 0.06, 0.012, 0, -(H + 0.06) / 2 + 0.006), (0.012, H + 0.06, (W + 0.06) / 2 - 0.006, 0), (0.012, H + 0.06, -(W + 0.06) / 2 + 0.006, 0)):
        B(0, w, h, 0.05, x, y, 0.025, r=0.002)
    B(c(0x1a1612, 0.9), W + 0.035, H + 0.035, 0.004, 0, 0, 0.013, r=0.0)
    B(1, W, H, 0.025, 0, 0, 0.026, r=0.002)
    z = 0.039
    pinceladas(0, 0, W - 0.02, H - 0.02, z, 70, 1, [0xe8dfcf, 0xf6efe2, 0xe2d6c2], largo=(0.05, 0.12), grueso=0.01, ang=0.0, ang_var=0.15, alfa=(0.3, 0.6))
    z += 0.001
    P(c(0xe2c9a6, 0.9), [(-0.39, -0.29), (-0.39, -0.05), (-0.25, 0.02), (-0.1, -0.06), (0.05, -0.02), (0.05, -0.29)], 0.002, 0, 0, z, r=0.0, suave=False)
    z += 0.001
    disco(c(0xf0c8a8, 0.9), 0.3, 0.002, -0.17, 0.1, z, n=48)
    disco(2, 0.22, 0.003, -0.17, 0.1, z + 0.001, n=48)
    pinceladas(-0.17, 0.1, 0.16, 0.16, z + 0.003, 25, 2, [0xc06a40, 0xe0905a], largo=(0.02, 0.06), grueso=0.008, ang=0.6)
    z += 0.004
    cx, cy = 0.15, -0.29
    bandas = ((0.195, 0.235, 3), (0.155, 0.195, c(0xe8b878, 0.9)), (0.115, 0.155, 2), (0.075, 0.115, c(0xe6dccb, 0.9)), (0.035, 0.075, 3))
    for (r0, r1, o) in bandas:
        P(o, media_corona(cx, cy, r0, r1), 0.003, 0, 0, z, r=0.0, suave=False)
    P(c(0x8fa890, 0.9), [(0.3 + math.cos(a) * 0.075 * (1 + 0.15 * math.sin(3 * a)), 0.17 + math.sin(a) * 0.1 * (1 + 0.1 * math.cos(2 * a))) for a in [2 * PI * k / 30 for k in range(30)]], 0.003, 0, 0, z, r=0.0, suave=False)
    oro = c(0xd9b45a, 0.3, 0.8)
    U(oro, [(-0.36, -0.12, z + 0.003), (-0.2, -0.17, z + 0.003), (-0.02, -0.08, z + 0.003), (0.1, 0.06, z + 0.003), (0.2, 0.24, z + 0.003)], 0.003, n=3)
    T(oro, 0.13, 0.002, -0.17, 0.1, z + 0.002, rot=FRENTE, n=48, m=3, arco=PI * 1.2, a0=0.3)
    for i in range(4):
        for j in range(3):
            disco(c(0x2a2420, 0.8), 0.012, 0.003, 0.05 + i * 0.03, 0.2 - j * 0.03, z + 0.002, n=8)
    tallo = [(-0.33, -0.27, z + 0.003), (-0.31, -0.18, z + 0.003), (-0.3, -0.08, z + 0.003)]
    U(c(0x3a4a3a, 0.9), tallo, 0.002, n=3)
    for k in range(5):
        y = -0.24 + k * 0.035
        for s in (-1, 1):
            hoja_z(c(0x3a4a3a, 0.9), -0.315 + s * 0.022, y + 0.01, z + 0.003, 0.04, 0.012, s * 0.6 + (PI if s < 0 else 0))
    U(c(0x2a2420, 0.8), [(0.3, -0.27, z + 0.003), (0.32, -0.255, z + 0.003), (0.335, -0.27, z + 0.003), (0.36, -0.258, z + 0.003)], 0.0015, n=3)

@modelo('cuadro-paisaje')
def _():
    W, H = 0.98, 0.78
    for k, (g, p) in enumerate(((0.1, 0.045), (0.085, 0.06), (0.06, 0.072), (0.035, 0.078))):
        marco(0, W - k * 0.012, H - k * 0.012, g, p, r=0.01)
    for lado in range(4):
        horiz = lado < 2
        s = 1 if lado % 2 == 0 else -1
        n = 22 if horiz else 17
        for k in range(n):
            t = (k + 0.5) / n - 0.5
            if horiz:
                S(0, 0.02, 0.02, 0.012, t * (W - 0.14), s * (H / 2 - 0.062), 0.079, n=6)
            else:
                S(0, 0.02, 0.02, 0.012, s * (W / 2 - 0.062), t * (H - 0.14), 0.079, n=6)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x0, y0 = sx * (W / 2 - 0.05), sy * (H / 2 - 0.05)
            S(0, 0.075, 0.075, 0.04, x0, y0, 0.08, n=12)
            for k in range(3):
                T(0, 0.028 - k * 0.006, 0.006, x0 - sx * (0.06 + k * 0.035), y0, 0.08, rot=FRENTE, n=14, m=4, arco=PI * 1.4, a0=k)
                T(0, 0.028 - k * 0.006, 0.006, x0, y0 - sy * (0.06 + k * 0.035), 0.08, rot=FRENTE, n=14, m=4, arco=PI * 1.4, a0=k + 1)
    for sy in (-1, 1):
        S(0, 0.16, 0.06, 0.04, 0, sy * (H / 2 - 0.05), 0.08, n=12)
        for s in (-1, 1):
            T(0, 0.03, 0.007, s * 0.1, sy * (H / 2 - 0.05), 0.08, rot=FRENTE, n=14, m=4, arco=PI * 1.5, a0=1.0 if s > 0 else 4.0)
    B(c(0xe8dcc0, 0.9), 0.8, 0.6, 0.012, 0, 0, 0.03, r=0.0)
    B(1, 0.74, 0.54, 0.012, 0, 0, 0.034, r=0.0)
    z = 0.041
    cielo = (0xf3c9a0, 0xf0d2b0, 0xe8d8c4, 0xd8dcd6, 0xc4d6e0, 0xb0cce0, 0x9cc0dc, 0x8ab4d6, 0x7aa8d0, 0x6c9cc8)
    def mezcla(a, b, t):
        return tuple(int(((a >> s_) & 255) * (1 - t) + ((b >> s_) & 255) * t) for s_ in (16, 8, 0))
    nb = 27
    y0, y1 = -0.06, 0.27
    for k in range(nb):
        f = k / (nb - 1) * (len(cielo) - 1)
        i0 = min(int(f), len(cielo) - 2)
        r_, g_, b_ = mezcla(cielo[i0], cielo[i0 + 1], f - i0)
        h = (y1 - y0) / nb
        P(c((r_ << 16) | (g_ << 8) | b_, 0.95), [(-0.37, -h / 2), (0.37, -h / 2), (0.37, h / 2 + 0.0005), (-0.37, h / 2 + 0.0005)], 0.002, 0, y0 + h * (k + 0.5), z, r=0.0, suave=False)
    pinceladas(0, 0.12, 0.72, 0.26, z + 0.0015, 40, 4, [0xf6e6d0, 0xd2e2ee, 0xc0d6e8], largo=(0.04, 0.09), grueso=0.005, ang=0.0, ang_var=0.06, alfa=(0.15, 0.3))
    z += 0.003
    P(c(0xfbe2b0, 0.6), circulo(0, 0, 0.055, 40), 0.001, 0.16, 0.06, z, r=0.0, suave=False)
    P(c(0xfff2c8, 0.5), circulo(0, 0, 0.035, 40), 0.001, 0.16, 0.06, z + 0.0008, r=0.0, suave=False)
    for (x, y, s) in ((-0.22, 0.2, 1.0), (-0.14, 0.215, 0.7), (-0.29, 0.19, 0.6), (0.02, 0.16, 0.8), (0.08, 0.17, 0.6), (0.27, 0.22, 0.7)):
        for j in range(4):
            P(c([0xfaf0e8, 0xf4dcd0, 0xfff6ee, 0xead6d0][j], 0.9), circulo(0, 0, 0.045 * s, 20, sx=1.0) and [(math.cos(t) * 0.045 * s, math.sin(t) * 0.016 * s) for t in [2 * PI * q / 20 for q in range(20)]], 0.001, x + (j - 1.5) * 0.03 * s, y + (0.008 if j % 2 else 0) * s, z + 0.0005 + j * 0.0003, r=0.0, suave=False)
    z += 0.004
    lejos = [(-0.37, 0.0), (-0.3, 0.06), (-0.24, 0.03), (-0.16, 0.11), (-0.08, 0.05), (0.0, 0.08), (0.06, 0.04), (0.14, 0.03), (0.24, 0.09), (0.31, 0.05), (0.37, 0.07), (0.37, -0.05), (-0.37, -0.05)]
    P(c(0xa6aec6, 0.95), lejos, 0.002, 0, 0, z, r=0.0, suave=False)
    for (x, y) in ((-0.16, 0.11), (0.24, 0.09)):
        P(c(0xf2f0f0, 0.85), [(x - 0.04, y - 0.035), (x - 0.02, y - 0.02), (x, y), (x + 0.03, y - 0.022), (x + 0.045, y - 0.035), (x + 0.02, y - 0.028), (x, y - 0.04), (x - 0.015, y - 0.03)], 0.002, 0, 0, z + 0.001, r=0.0, suave=False)
    z += 0.002
    medio = [(-0.37, -0.03), (-0.28, 0.03), (-0.2, -0.01), (-0.1, 0.06), (-0.02, 0.0), (0.06, 0.02), (0.12, -0.02), (0.2, 0.04), (0.29, -0.01), (0.37, 0.02), (0.37, -0.06), (-0.37, -0.06)]
    P(c(0x6e7c96, 0.95), medio, 0.002, 0, 0, z, r=0.0, suave=False)
    for (x, y) in ((-0.1, 0.06), (-0.28, 0.03), (0.2, 0.04)):
        P(c(0xeef0f4, 0.85), [(x - 0.03, y - 0.025), (x, y), (x + 0.035, y - 0.03), (x + 0.012, y - 0.02), (x, y - 0.032)], 0.002, 0, 0, z + 0.001, r=0.0, suave=False)
    z += 0.002
    P(c(0x3e5a3e, 0.95), [(-0.37, -0.04), (-0.25, -0.02), (-0.15, -0.045), (0.0, -0.035), (0.12, -0.05), (0.25, -0.025), (0.37, -0.04), (0.37, -0.075), (-0.37, -0.075)], 0.002, 0, 0, z, r=0.0, suave=False)
    rnd = random.Random(8)
    for k in range(46):
        x = rnd.uniform(-0.36, 0.36)
        if -0.05 < x < 0.1 and rnd.random() < 0.7:
            continue
        h = rnd.uniform(0.04, 0.08)
        y = -0.06 + rnd.uniform(-0.008, 0.01)
        col = rnd.choice([0x24402a, 0x2e4a30, 0x1e3624])
        for t in range(3):
            w = h * (0.45 - t * 0.12)
            yy = y + h * t * 0.28
            P(c(col, 0.95), [(x - w / 2, yy), (x + w / 2, yy), (x, yy + h * 0.45)], 0.002, 0, 0, z + 0.001 + k * 0.00002, r=0.0, suave=False)
    z += 0.003
    agua = [(-0.37, -0.075), (0.37, -0.075), (0.37, -0.19), (0.2, -0.17), (0.0, -0.2), (-0.2, -0.18), (-0.37, -0.2)]
    P(c(0x5a86a8, 0.2), agua, 0.002, 0, 0, z, r=0.0, suave=False)
    P(c(0x7d8aa8, 0.3, alfa=0.6), [(x, -0.075 - (y + 0.06) * 0.8) for (x, y) in medio[:10]] + [(0.37, -0.076), (-0.37, -0.076)], 0.002, 0, 0, z + 0.001, r=0.0, suave=False)
    for k in range(24):
        x, y = rnd.uniform(-0.33, 0.33), rnd.uniform(-0.17, -0.08)
        S(c(rnd.choice([0xf8e8c8, 0xc8dcea, 0xffffff]), 0.3, alfa=0.7), rnd.uniform(0.03, 0.08), 0.003, 0.002, x, y, z + 0.002, n=6)
    for k in range(8):
        S(c(0xfff0c0, 0.3, alfa=0.8), 0.05 - k * 0.004, 0.004, 0.002, 0.16 + rnd.uniform(-0.01, 0.01), -0.09 - k * 0.011, z + 0.0025, n=6)
    z += 0.003
    P(c(0x5a7a3a, 0.95), [(-0.37, -0.27), (-0.37, -0.17), (-0.25, -0.15), (-0.12, -0.185), (0.02, -0.21), (0.18, -0.18), (0.3, -0.16), (0.37, -0.17), (0.37, -0.27)], 0.002, 0, 0, z, r=0.0, suave=False)
    pinceladas(0, -0.225, 0.72, 0.08, z + 0.001, 60, 5, [0x7a9a4a, 0x4a6a30, 0x9ab05a], largo=(0.02, 0.05), grueso=0.006, ang=0.0, ang_var=0.5)
    P(c(0xc8b08a, 0.95), [(0.06, -0.27), (0.12, -0.27), (0.04, -0.2), (0.02, -0.2)], 0.002, 0, 0, z + 0.002, r=0.0, suave=False)
    cx, cy = -0.24, -0.185
    B(c(0x8a5a3c, 0.9), 0.07, 0.04, 0.002, cx, cy + 0.02, z + 0.002, r=0.0)
    P(c(0xa83a2a, 0.9), [(cx - 0.045, cy + 0.04), (cx + 0.045, cy + 0.04), (cx, cy + 0.075)], 0.002, 0, 0, z + 0.003, r=0.0, suave=False)
    B(c(0xf6d880, 0.5), 0.014, 0.014, 0.002, cx - 0.015, cy + 0.02, z + 0.003, r=0.0)
    B(c(0x3a2a20, 0.9), 0.012, 0.022, 0.002, cx + 0.015, cy + 0.014, z + 0.003, r=0.0)
    B(c(0x5a4a3a, 0.9), 0.008, 0.02, 0.002, cx + 0.022, cy + 0.07, z + 0.0025, r=0.0)
    for k in range(5):
        S(c(0xe8e8e8, 0.9, alfa=0.5), 0.012 + k * 0.004, 0.01 + k * 0.003, 0.002, cx + 0.025 + k * 0.008, cy + 0.088 + k * 0.012, z + 0.0035, n=8)
    for (x, y, s) in ((0.26, -0.215, 1.0), (0.3, -0.225, 0.7), (-0.33, -0.24, 0.8)):
        S(c(0x6a6a66, 0.9), 0.05 * s, 0.03 * s, 0.002, x, y, z + 0.003, n=10)
        S(c(0x9a9a92, 0.9), 0.03 * s, 0.012 * s, 0.002, x - 0.005, y + 0.007 * s, z + 0.0035, n=8)
    for k in range(14):
        x = -0.12 + k * 0.012
        U(c(0x4a5a2a, 0.9), [(x, -0.2, z + 0.004), (x + 0.004 * math.sin(k), -0.16 + 0.01 * math.cos(k * 1.7), z + 0.004)], 0.0012, n=3)
    B(c(0x2a2420, 0.9), 0.04, 0.006, 0.002, 0.3, -0.255, z + 0.004, r=0.0)
    lat = c(0xd9b45a, 0.3, 0.8)
    B(lat, 0.05, 0.03, 0.02, 0, H / 2 + 0.005, 0.02, r=0.006)
    U(lat, [(0, H / 2 + 0.005, 0.03), (0, H / 2 + 0.06, 0.08), (0, H / 2 + 0.07, 0.16)], 0.008, n=4)
    L(lat, [(0.001, 0.0), (0.035, 0.0), (0.04, 0.012), (0.035, 0.03), (0.001, 0.03)], 0, H / 2 + 0.06, 0.2, n=16, rot=(0, 0, PI / 2)) if False else None
    Y(lat, 0.06, 0.4, 0, H / 2 + 0.06, 0.18, n=20, r=0.01, rot=(0, 0, PI / 2))
    Y(c(0xfff3d0, 0.3, brillo=True), 0.04, 0.38, 0, H / 2 + 0.045, 0.18, n=12, r=0.0, rot=(0, 0, PI / 2))
    for s in (-1, 1):
        S(lat, 0.03, 0.03, 0.03, s * 0.2, H / 2 + 0.06, 0.18, n=8)

@modelo('espejo-sol')
def _():
    disco(c(0x8a6a3c, 0.8), 0.36, 0.02, 0, 0, 0.012)
    disco(1, 0.3, 0.012, 0, 0, 0.026)
    T(0, 0.165, 0.014, 0, 0, 0.03, rot=FRENTE, n=40, m=8)
    T(0, 0.19, 0.009, 0, 0, 0.026, rot=FRENTE, n=40, m=6)
    n = 28
    for k in range(n):
        a = 2 * PI * k / n
        largo = 0.24 if k % 2 == 0 else 0.15
        rm = 0.2 + largo / 2
        S(0, largo, 0.028, 0.016, math.cos(a) * rm, math.sin(a) * rm, 0.02, rot=(0, 0, a), n=8)
        for j in range(int(largo / 0.03)):
            r0 = 0.21 + j * 0.03
            T(sombra(0, 0.25), 0.008, 0.002, math.cos(a) * r0, math.sin(a) * r0, 0.028, rot=(0, 0, a), n=8, m=3)
        if k % 2 == 0:
            S(0, 0.035, 0.035, 0.02, math.cos(a) * (0.2 + largo + 0.01), math.sin(a) * (0.2 + largo + 0.01), 0.02, n=8)
    for k in range(n):
        a = 2 * PI * (k + 0.5) / n
        T(0, 0.022, 0.006, math.cos(a) * 0.205, math.sin(a) * 0.205, 0.024, rot=FRENTE, n=12, m=4)


@modelo('reloj-sol')
def _():
    n = 24
    for k in range(n):
        a = 2 * PI * k / n
        largo = 0.33 if k % 2 == 0 else 0.25
        U(0, [(math.cos(a) * 0.12, math.sin(a) * 0.12, 0.02), (math.cos(a) * largo, math.sin(a) * largo, 0.02)], 0.007, n=4)
        S(0, 0.03 if k % 2 == 0 else 0.022, 0.03 if k % 2 == 0 else 0.022, 0.022, math.cos(a) * largo, math.sin(a) * largo, 0.02, n=8)
    disco(0, 0.3, 0.03, 0, 0, 0.025)
    T(0, 0.145, 0.012, 0, 0, 0.042, rot=FRENTE, n=40, m=6)
    disco(1, 0.26, 0.008, 0, 0, 0.044)
    for k in range(12):
        a = 2 * PI * k / 12
        B(c(0x2a2a2a, 0.6), 0.008, 0.03 if k % 3 == 0 else 0.016, 0.004, math.cos(a) * 0.105, math.sin(a) * 0.105, 0.05, r=0.0, rot=(0, 0, a - PI / 2))
    P(2, [(-0.006, -0.015), (0.006, -0.015), (0.003, 0.07), (0, 0.08), (-0.003, 0.07)], 0.004, 0, 0, 0.052, r=0.0, rot=(0, 0, 1.1))
    P(2, [(-0.005, -0.015), (0.005, -0.015), (0.003, 0.1), (0, 0.11), (-0.003, 0.1)], 0.004, 0, 0, 0.056, r=0.0, rot=(0, 0, -0.5))
    disco(2, 0.018, 0.01, 0, 0, 0.058, n=12)


@modelo('reloj-industrial')
def _():
    Y(0, 0.5, 0.06, 0, 0, 0.03, n=48, r=0.01, rot=FRENTE)
    T(0, 0.255, 0.025, 0, 0, 0.065, rot=FRENTE, n=48, m=10)
    disco(1, 0.48, 0.006, 0, 0, 0.064)
    for k in range(60):
        a = 2 * PI * k / 60
        grueso = k % 5 == 0
        B(c(0x1a1a1a, 0.6), 0.006 if not grueso else 0.014, 0.018 if not grueso else 0.045, 0.003, math.cos(a) * (0.215 - (0.0 if not grueso else 0.013)), math.sin(a) * (0.215 - (0.0 if not grueso else 0.013)), 0.068, r=0.0, rot=(0, 0, a - PI / 2))
    T(c(0x1a1a1a, 0.6), 0.06, 0.003, 0, 0, 0.068, rot=FRENTE, n=24, m=3)
    P(2, [(-0.012, -0.03), (0.012, -0.03), (0.008, 0.11), (0, 0.13), (-0.008, 0.11)], 0.005, 0, 0, 0.072, r=0.0, rot=(0, 0, 2.2))
    P(2, [(-0.009, -0.03), (0.009, -0.03), (0.006, 0.17), (0, 0.19), (-0.006, 0.17)], 0.005, 0, 0, 0.078, r=0.0, rot=(0, 0, 0.6))
    U(c(0xc03a2a, 0.5, de=2), [(0, -0.05, 0.083), (0, 0.19, 0.083)], 0.002, n=3)
    disco(c(0xc03a2a, 0.5, de=2), 0.03, 0.006, 0, 0.12, 0.083, n=12)
    disco(2, 0.03, 0.012, 0, 0, 0.083, n=12)
    L(c(0xffffff, 0.05, alfa=0.18), [(0.001, 0.0), (0.24, 0.0), (0.22, 0.02), (0.15, 0.03), (0.0, 0.035)], 0, 0, 0.066, n=40, rot=FRENTE, tapar=False, grosor=0.002)
    B(0, 0.08, 0.06, 0.04, 0, 0.27, 0.025, r=0.01)
    S(0, 0.03, 0.03, 0.03, 0, 0.3, 0.03, n=10)


@modelo('estantes-flotantes')
def _():
    baldas = ((-0.18, 0.3, 0.55), (0.15, 0.0, 0.6), (-0.1, -0.3, 0.6))
    for (x, y, w) in baldas:
        B(0, w, 0.035, 0.2, x, y, 0.1, r=0.006)
    x, y = -0.38, 0.3175
    L(c(0xf2efe9, 0.5), [(0, 0), (0.05, 0), (0.06, 0.1), (0, 0.1)], x, y, 0.1, n=16)
    for k in range(14):
        a = k * 2.4
        pts = [(x + math.cos(a) * 0.03, y + 0.09, 0.1 + math.sin(a) * 0.03)]
        cx, cz = x + math.cos(a) * 0.07, 0.1 + math.sin(a) * 0.05
        largo = 0.1 + (k % 5) * 0.08
        for j in range(1, 6):
            pts.append((cx + math.cos(a) * 0.02 * j, y + 0.09 - largo * j / 5 + (0.06 if j == 1 else 0), max(0.02, cz + math.sin(a) * 0.01 * j)))
        U(c(0x4a7a3a, 0.8), pts, 0.003, n=3)
        for p in pts[1::1]:
            hoja(1, p[0], p[1], p[2], 0.045, 0.035, rot=(rnd_ang(k, 1), a, 0.6))
    for k, (col, h) in enumerate(((0xb84a4a, 0.2), (0x2e5a6a, 0.22), (0xe8c070, 0.18), (0xf2efe9, 0.21))):
        B(2 if k == 0 else c(col, 0.8), 0.035, h, 0.15, -0.12 + k * 0.04, 0.3175 + h / 2, 0.1, r=0.004)
    B(c(0x8fa890, 0.8), 0.035, 0.16, 0.15, 0.04, 0.3175 + 0.08, 0.1, r=0.004, rot=(0, 0, -0.3))
    x, y = 0.3, 0.0175
    L(c(0xc0704a, 0.8), [(0, 0), (0.045, 0), (0.055, 0.09), (0, 0.09)], x, y, 0.1, n=16)
    for k in range(9):
        a = k * 0.7 - 2.8
        U(c(0x4a7a3a, 0.8), [(x, y + 0.08, 0.1), (x + math.sin(a) * 0.08, y + 0.2 + math.cos(a) * 0.06, 0.1 + 0.02 * math.cos(k))], 0.003, n=3)
        hoja(1, x + math.sin(a) * 0.09, y + 0.21 + math.cos(a) * 0.06, 0.1 + 0.02 * math.cos(k), 0.08, 0.05, rot=(0.3 * math.cos(k), PI / 2, -a + 0.3))
    B(c(0x2a2a2a, 0.6), 0.14, 0.18, 0.015, 0.05, y + 0.1, 0.07, r=0.004, rot=(-0.12, 0, 0))
    B(c(0xd9c49a, 0.8), 0.11, 0.15, 0.004, 0.05, y + 0.1, 0.079, r=0.0, rot=(-0.12, 0, 0))
    for k in range(3):
        B(2 if k == 1 else c([0x5a7ab8, 0, 0xe6dccb][k], 0.8), 0.2, 0.035, 0.14, -0.06, y + 0.0175 + k * 0.035, 0.1, r=0.004, rot=(0, 0.1 * (k - 1), 0))
    x, y = -0.3, -0.2825
    L(c(0xf2efe9, 0.4), [(0, 0), (0.035, 0), (0.035, 0.07), (0, 0.07)], x, y, 0.1, n=16)
    Y(c(0xfff3d8, 0.3, brillo=True), 0.008, 0.02, x, y + 0.08, 0.1, n=6, r=0.0)
    L(c(0xe6dccb, 0.5), [(0, 0), (0.04, 0), (0.05, 0.05), (0.03, 0.12), (0.02, 0.16), (0, 0.16)], -0.05, y, 0.1, n=16)
    for k in range(3):
        U(c(0x8a6a4a, 0.9), [(-0.05, y + 0.15, 0.1), (-0.05 + (k - 1) * 0.06, y + 0.32, 0.1 + 0.02 * k)], 0.003, n=3)
        for j in range(4):
            S(c(0xd9c09a, 0.9), 0.02, 0.012, 0.012, -0.05 + (k - 1) * 0.06 * (0.6 + j * 0.13), y + 0.25 + j * 0.022, 0.1, n=6)
    hojas_bola(1, 0.12, y + 0.09, 0.1, 0.07, 0.06, 0.06, 18, 3, t=(0.05, 0.015, 0.03))
    L(c(0x8a8a7a, 0.8), [(0, 0), (0.05, 0), (0.06, 0.06), (0, 0.06)], 0.12, y, 0.1, n=16)


def rnd_ang(k, s):
    return math.sin(k * 12.9898 + s * 78.233) * 0.5


@modelo('macrame')
def _():
    Y(0, 0.035, 0.6, 0, 0.42, 0.035, n=12, r=0.006, rot=(0, 0, PI / 2))
    U(1, [(-0.27, 0.42, 0.035), (0, 0.52, 0.01), (0.27, 0.42, 0.035)], 0.004, n=3)
    Y(c(0x8a8a8a, 0.3, 0.7), 0.012, 0.03, 0, 0.52, 0.015, n=6, r=0.0, rot=FRENTE)
    n = 14
    xs = [-0.24 + i * 0.48 / (n - 1) for i in range(n)]
    def fondo(x):
        return -0.25 - 0.2 * (1 - abs(x) / 0.25)
    for i, x in enumerate(xs):
        y1 = fondo(x)
        pts = [(x, 0.42, 0.035)]
        for k in range(1, 12):
            y = 0.42 - (0.42 - y1) * k / 11
            pts.append((x + 0.004 * math.sin(k * 2.1 + i), y, 0.032))
        U(1, pts, 0.005, n=4)
        T(1, 0.012, 0.006, x, 0.395, 0.035, rot=FRENTE, n=10, m=4)
    filas = [0.33, 0.27, 0.21, 0.15, 0.09, 0.03, -0.03, -0.09]
    for j, y in enumerate(filas):
        ancho = 1 - abs(j - 3.5) / 4.5
        for i in range(n - 1):
            if (i + j) % 2:
                continue
            xm = (xs[i] + xs[i + 1]) / 2
            if abs(xm) > 0.25 * (0.4 + 0.6 * ancho) and j > 1:
                continue
            S(1, 0.045, 0.03, 0.022, xm, y, 0.036, n=8)
    for k in range(5):
        y = -0.15 - k * 0.018
        U(1, [(-0.24 + k * 0.01, y, 0.036), (0.24 - k * 0.01, y, 0.036)], 0.0035, n=3)
    for i, x in enumerate(xs):
        y1 = fondo(x)
        for d in (-0.006, 0.0, 0.006):
            U(1, [(x + d, y1 + 0.01, 0.032), (x + d * 2.5, y1 - 0.08, 0.03)], 0.0025, n=3)


@modelo('kakejiku')
def _():
    B(1, 0.46, 1.1, 0.006, 0, 0, 0.006, r=0.0)
    B(0, 0.36, 0.78, 0.004, 0, -0.03, 0.011, r=0.0)
    for y in (0.37, -0.43):
        B(c(0xc9a66b, 0.6), 0.36, 0.012, 0.004, 0, y, 0.012, r=0.0)
    Y(2, 0.022, 0.48, 0, 0.56, 0.015, n=10, r=0.004, rot=(0, 0, PI / 2))
    Y(2, 0.03, 0.5, 0, -0.565, 0.02, n=12, r=0.004, rot=(0, 0, PI / 2))
    for s in (-1, 1):
        Y(c(0xd9b45a, 0.35, 0.8), 0.04, 0.03, s * 0.265, -0.565, 0.02, n=12, r=0.004, rot=(0, 0, PI / 2))
    U(c(0x8a3a3a, 0.7), [(-0.15, 0.56, 0.02), (0, 0.66, 0.01), (0.15, 0.56, 0.02)], 0.003, n=3)
    Y(c(0x8a8a8a, 0.3, 0.7), 0.012, 0.03, 0, 0.66, 0.006, n=6, r=0.0, rot=FRENTE)
    for s in (-1, 1):
        B(c(0x3a5a4a, 0.8), 0.03, 0.2, 0.002, s * 0.05, 0.45, 0.01, r=0.0)
    z = 0.014
    P(c(0xd6d2c4, 0.95), [(-0.18, -0.05), (-0.1, 0.05), (-0.02, -0.02), (0.08, 0.1), (0.18, 0.0), (0.18, -0.12), (-0.18, -0.12)], 0.002, 0, 0, z, r=0.0)
    tinta = c(0x2a2a28, 0.9)
    for (x0, hs) in ((-0.08, 0.62), (0.02, 0.5), (0.1, 0.42)):
        for k in range(5):
            y0 = -0.4 + k * hs / 5
            B(tinta, 0.016, hs / 5 - 0.008, 0.002, x0 + k * 0.004, y0 + hs / 10, z + 0.001, r=0.0)
            B(tinta, 0.024, 0.004, 0.002, x0 + k * 0.004 + 0.002, y0 + hs / 5 - 0.002, z + 0.002, r=0.0)
    for (x, y, a) in ((-0.03, 0.16, 0.5), (-0.01, 0.12, 0.2), (0.06, 0.08, -0.4), (0.08, 0.02, -0.7), (-0.12, 0.2, 2.6), (-0.14, 0.12, 2.9), (0.13, 0.0, 0.3), (0.15, -0.05, -0.2), (0.0, 0.17, 0.9)):
        hoja_z(tinta, x, y, z + 0.002, 0.09, 0.018, a)
    B(c(0xc03a2a, 0.7), 0.035, 0.035, 0.002, 0.13, -0.36, z + 0.002, r=0.0)
    for k in range(3):
        B(tinta, 0.012, 0.03, 0.002, 0.14, 0.28 - k * 0.04, z + 0.002, r=0.0)


@modelo('paneles-hex')
def _():
    R = 0.155
    def hexa(r):
        return [(math.cos(PI / 3 * k) * r, math.sin(PI / 3 * k) * r) for k in range(6)]
    celdas = [(0, 0), (1, 0), (1, -1), (2, 0), (-1, 0), (-1, 1), (2, 1)]
    for (q, r_) in celdas:
        x = q * 1.5 * R + 0.0
        y = (r_ + q * 0.5) * math.sqrt(3) * R - 0.05
        P(1, hexa(R - 0.006), 0.03, x - 0.12, y, 0.015, r=0.004)
        P(0, hexa(R - 0.03), 0.006, x - 0.12, y, 0.032, r=0.0)
    U(c(0x1a1a1e, 0.6), [(-0.42, -0.2, 0.004), (-0.45, -0.5, 0.004)], 0.004, n=3)


@modelo('platos-pared')
def _():
    platos = ((0, 0.04, 0.34), (-0.31, 0.15, 0.22), (0.3, 0.18, 0.24), (-0.27, -0.2, 0.2), (0.27, -0.19, 0.18))
    for i, (x, y, d) in enumerate(platos):
        r = d / 2
        L(0, [(0, 0.0), (r * 0.6, 0.0), (r * 0.62, 0.008), (r * 0.65, 0.012), (r, 0.022), (r, 0.026), (r * 0.65, 0.016), (0, 0.016)], x, y, 0.0, n=40, rot=FRENTE)
        z = 0.017
        T(1, r * 0.92, r * 0.035, x, y, z + 0.007, rot=FRENTE, n=40, m=4)
        T(1, r * 0.6, r * 0.02, x, y, z, rot=FRENTE, n=40, m=4)
        np_ = 8 if i % 2 == 0 else 6
        for k in range(np_):
            a = 2 * PI * k / np_ + i
            ce = (x + math.cos(a) * r * 0.32, y + math.sin(a) * r * 0.32)
            P(1, [(math.cos(t) * r * 0.16, math.sin(t) * r * 0.06) for t in [2 * PI * j / 14 for j in range(14)]], 0.003, ce[0], ce[1], z, r=0.0, rot=(0, 0, a))
            S(1, r * 0.05, r * 0.05, 0.004, x + math.cos(a + PI / np_) * r * 0.78, y + math.sin(a + PI / np_) * r * 0.78, z + 0.008, n=6)
        disco(c(0xe8c040, 0.6), r * 0.18, 0.004, x, y, z + 0.001, n=16)
        disco(1, r * 0.08, 0.006, x, y, z + 0.002, n=12)


@modelo('alfombra-persa')
def _():
    B(1, 1.9, 0.016, 1.4, 0, 0.008, 0, r=0.004)
    B(0, 1.62, 0.018, 1.12, 0, 0.01, 0, r=0.002)
    oro = 2
    for (w, d) in ((1.78, 1.28), (1.66, 1.16)):
        for s in (-1, 1):
            B(oro, w, 0.004, 0.012, 0, 0.018, s * d / 2, r=0.0)
            B(oro, 0.012, 0.004, d, s * w / 2, 0.018, 0, r=0.0)
    for k in range(17):
        x = -0.8 + k * 0.1
        for s in (-1, 1):
            P(oro, [(0, 0.035), (0.035, 0), (0, -0.035), (-0.035, 0)], 0.004, x, 0.018, s * 0.61, eje='y', r=0.0)
    for k in range(12):
        z = -0.55 + k * 0.1
        for s in (-1, 1):
            P(oro, [(0, 0.035), (0.035, 0), (0, -0.035), (-0.035, 0)], 0.004, s * 0.86, 0.018, z, eje='y', r=0.0)
    estrella = []
    for k in range(32):
        a = 2 * PI * k / 32
        rr = 0.3 if k % 2 == 0 else 0.22
        estrella.append((math.cos(a) * rr * 1.3, math.sin(a) * rr))
    P(1, estrella, 0.004, 0, 0.02, 0, eje='y', r=0.0)
    P(oro, [(math.cos(a) * 0.22, math.sin(a) * 0.16) for a in [2 * PI * k / 24 for k in range(24)]], 0.004, 0, 0.023, 0, eje='y', r=0.0)
    P(c(0x8a2a2a, 0.9), [(0, 0.1), (0.14, 0), (0, -0.1), (-0.14, 0)], 0.004, 0, 0.026, 0, eje='y', r=0.0)
    for s in (-1, 1):
        P(oro, [(0, 0.04), (0.42, 0.0), (0, -0.04)], 0.004, s * 0.36, 0.021, 0, eje='y', r=0.0, rot=(0, 0 if s > 0 else PI, 0))
    for sx in (-1, 1):
        for sz in (-1, 1):
            P(1, [(0, 0)] + [(math.cos(a) * 0.2 * sx, math.sin(a) * 0.16 * sz) for a in [PI / 2 * k / 8 for k in range(9)]], 0.004, -sx * 0.79, 0.02, -sz * 0.54, eje='y', r=0.0)
    rnd = random.Random(3)
    for k in range(40):
        x, z = rnd.uniform(-0.7, 0.7), rnd.uniform(-0.48, 0.48)
        if abs(x) < 0.45 and abs(z) < 0.32:
            continue
        for j in range(4):
            a = PI / 2 * j
            S(oro, 0.03, 0.004, 0.014, x + math.cos(a) * 0.018, 0.021, z + math.sin(a) * 0.018, rot=(0, a, 0), n=6)
    for s in (-1, 1):
        for k in range(46):
            z = -0.68 + k * 0.0302
            U(c(0xf2ebd8, 0.9), [(s * 0.95, 0.006, z), (s * 1.02, 0.004, z + 0.004 * math.sin(k))], 0.004, n=3)


@modelo('alfombra-yute')
def _():
    Y(0, 1.38, 0.012, 0, 0.006, 0, n=64, r=0.0)
    k = 0
    R = 0.03
    while R < 0.68:
        T(0 if (k // 3) % 3 else 1, R, 0.012, 0, 0.012, 0, n=max(16, int(R * 120)), m=6)
        R += 0.023
        k += 1


@modelo('alfombra-bereber')
def _():
    K(0, 1.9, 0.03, 1.4, 0, 0.015, 0, r=0.012, inflar=0.1)
    W, D_ = 0.84, 0.6
    paso = 0.3
    for sgn in (-1, 1):
        for k in range(-8, 9):
            c0 = k * paso
            pts = []
            for x in (-W, W):
                z = sgn * 0.7 * x + c0
                pts.append((x, z))
            (x0, z0), (x1, z1) = pts
            if z0 > D_ or z0 < -D_:
                x0 = (max(-D_, min(D_, z0)) - c0) / (sgn * 0.7)
                z0 = max(-D_, min(D_, z0))
            if z1 > D_ or z1 < -D_:
                x1 = (max(-D_, min(D_, z1)) - c0) / (sgn * 0.7)
                z1 = max(-D_, min(D_, z1))
            if not (-W - 0.001 <= x0 <= W + 0.001 and -W - 0.001 <= x1 <= W + 0.001):
                continue
            L_ = math.hypot(x1 - x0, z1 - z0)
            if L_ < 0.05:
                continue
            ang = math.atan2(z1 - z0, x1 - x0)
            B(1, L_, 0.006, 0.022, (x0 + x1) / 2, 0.031, (z0 + z1) / 2, r=0.0, rot=(0, -ang, 0))
    rnd = random.Random(4)
    for k in range(160):
        x, z = rnd.uniform(-0.9, 0.9), rnd.uniform(-0.66, 0.66)
        S(sombra(0, 0.12), 0.06, 0.012, 0.04, x, 0.03, z, rot=(0, rnd.random() * 3, 0), n=6)
    for s in (-1, 1):
        for k in range(40):
            z = -0.66 + k * 0.034
            U(c(0xefe8da, 0.9), [(s * 0.95, 0.008, z), (s * 1.03, 0.004, z + 0.005 * math.sin(k * 1.3))], 0.005, n=3)


def hoja_lira(o, x, y, z, s, rot):
    pts = []
    for k in range(13):
        t = k / 12
        w = 0.5 * (0.35 + 0.65 * math.sin(PI * t ** 0.7)) * (1 - 0.15 * math.sin(PI * t * 2.2))
        pts.append((s * (t - 0.15), s * w * 0.8))
    for k in range(11, 0, -1):
        t = k / 12
        w = 0.5 * (0.35 + 0.65 * math.sin(PI * t ** 0.7)) * (1 - 0.15 * math.sin(PI * t * 2.2))
        pts.append((s * (t - 0.15), -s * w * 0.8))
    P(o, pts, 0.004, x, y, z, eje='y', r=0.0, rot=rot)


@modelo('ficus-lira')
def _():
    L(0, [(0, 0), (0.14, 0), (0.17, 0.3), (0.18, 0.36), (0.15, 0.36), (0, 0.34)], 0, 0, 0, n=32)
    for k in range(9):
        T(sombra(0, 0.2), 0.145 + k * 0.004, 0.004, 0, 0.03 + k * 0.035, 0, n=32, m=3)
    for k in range(16):
        a = 2 * PI * k / 16
        U(sombra(0, 0.2), [(math.cos(a) * 0.14, 0.0, math.sin(a) * 0.14), (math.cos(a) * 0.18, 0.36, math.sin(a) * 0.18)], 0.003, n=3)
    Y(c(0x4e3628, 0.95), 0.32, 0.01, 0, 0.33, 0, n=24, r=0.0)
    tronco = [(0, 0.33, 0), (0.02, 0.7, 0.01), (-0.01, 1.1, 0.0), (0.01, 1.5, -0.01)]
    U(c(0x7a6450, 0.85), tronco, 0.02, n=6)
    rnd = random.Random(11)
    for k in range(22):
        t = k / 21
        y = 0.55 + t * 1.0
        a = k * 2.4
        s = 0.24 + 0.06 * math.sin(t * PI)
        bx, bz = math.cos(a) * 0.03, math.sin(a) * 0.03
        lx, lz = math.cos(a) * s * 0.5, math.sin(a) * s * 0.5
        U(c(0x5a7a3a, 0.8), [(bx, y, bz), (lx * 0.4, y + 0.02, lz * 0.4)], 0.005, n=3)
        hoja_lira(1, lx * 0.4, y + 0.02, lz * 0.4, s, rot=(0, -a, 0.35 - t * 0.5 + rnd.uniform(-0.15, 0.15)))
        U(c(0x8ab06a, 0.7), [(lx * 0.4, y + 0.025, lz * 0.4), (math.cos(a) * s * 0.9 * math.cos(0.35 - t * 0.5) * 0.95, y + 0.025 + s * math.sin(0.35 - t * 0.5) * 0.85, math.sin(a) * s * 0.9 * math.cos(0.35 - t * 0.5) * 0.95)], 0.002, n=3)


@modelo('jarron-pampas')
def _():
    L(0, [(0, 0), (0.1, 0), (0.15, 0.08), (0.16, 0.2), (0.12, 0.34), (0.06, 0.44), (0.055, 0.5), (0.07, 0.52), (0.06, 0.53), (0, 0.5)], 0, 0, 0, n=36)
    for k in range(3):
        T(sombra(0, 0.18), 0.16 - abs(k - 1) * 0.005, 0.004, 0, 0.12 + k * 0.05, 0, n=36, m=3)
    rnd = random.Random(2)
    for k in range(9):
        a = 2 * PI * k / 9 + rnd.uniform(-0.2, 0.2)
        inc = rnd.uniform(0.25, 0.55)
        largo = rnd.uniform(0.75, 1.0)
        base = (0, 0.48, 0)
        tope = (math.cos(a) * math.sin(inc) * largo, 0.48 + math.cos(inc) * largo, math.sin(a) * math.sin(inc) * largo)
        U(c(0xc9b48a, 0.9), [base, ((base[0] + tope[0]) / 2, (base[1] + tope[1]) / 2 - 0.02, (base[2] + tope[2]) / 2), tope], 0.004, n=3)
        n = 9
        for j in range(n):
            t = 0.55 + 0.45 * j / (n - 1)
            p = (tope[0] * t, 0.48 + (tope[1] - 0.48) * t, tope[2] * t)
            g = 0.06 * math.sin(PI * (0.2 + 0.8 * (1 - (j / (n - 1)) ** 1.6)))
            S(1, g, 0.07, g, p[0], p[1], p[2], rot=(math.sin(a) * inc, 0, -math.cos(a) * inc), n=8)
    for k in range(4):
        a = k * 1.6
        U(c(0xb09a6a, 0.9), [(0, 0.48, 0), (math.cos(a) * 0.15, 0.7, math.sin(a) * 0.15), (math.cos(a) * 0.25, 0.75, math.sin(a) * 0.25)], 0.006, n=3)


@modelo('escultura-anillo')
def _():
    piedra(0, 0.3, 0.24, 0.22, 0, 0.12, 0, semilla=3, amp=0.04, r=0.01)
    for k in range(5):
        B(sombra(0, 0.15), 0.302, 0.004, 0.222, 0, 0.03 + k * 0.045, 0, r=0.0)
    T(1, 0.2, 0.03, 0, 0.47, 0, rot=FRENTE, n=48, m=16)
    S(c(0xe6e2da, 0.6), 0.1, 0.1, 0.1, 0, 0.33, 0, n=20)
    B(c(0x2a2a2a, 0.5), 0.04, 0.02, 0.04, 0, 0.25, 0, r=0.004)


@modelo('lampara-sal')
def _():
    piedra(0, 0.26, 0.08, 0.24, 0, 0.04, 0, semilla=1, amp=0.05, r=0.012)
    ob = roca(1, 0.26, 0.42, 0.24, 0, 0.28, 0, semilla=4, amp=0.0, n=14)
    off = Vector((5.1, 2.2, 7.3))
    for v in ob.data.vertices:
        p = v.co
        k = 0.22 * noise.noise(p * 7.0 + off) + 0.1 * noise.noise(p * 15.0 + off)
        v.co = p * (1 + k)
    for p in ob.data.polygons:
        p.use_smooth = False
    for k in range(6):
        a = k * 1.05
        S(c(0xe88a5a, 0.4, alfa=0.9, de=1), 0.06, 0.08, 0.04, math.cos(a) * 0.08, 0.2 + (k % 3) * 0.08, math.sin(a) * 0.08, rot=(0.3, a, 0.2), n=6)
    U(c(0xf2efe9, 0.6), [(0.1, 0.03, -0.08), (0.2, 0.01, -0.2), (0.4, 0.005, -0.25)], 0.005, n=3)
    B(c(0xf2efe9, 0.6), 0.03, 0.012, 0.05, 0.12, 0.02, 0.06, r=0.003)


@modelo('ikebana')
def _():
    B(0, 0.42, 0.03, 0.3, 0, 0.1, 0, r=0.01)
    for sx in (-1, 1):
        B(0, 0.04, 0.085, 0.26, sx * 0.17, 0.043, 0, r=0.006)
    L(1, [(0, 0.115), (0.1, 0.115), (0.12, 0.13), (0.12, 0.185), (0.11, 0.185), (0.105, 0.13), (0, 0.13)], 0, 0, 0, n=36)
    Y(c(0x5a8aa0, 0.1, alfa=0.85), 0.21, 0.004, 0, 0.175, 0, n=36, r=0.0)
    rama1 = [(-0.02, 0.17, 0.0), (-0.05, 0.4, 0.02), (-0.02, 0.62, 0.0), (0.08, 0.78, -0.02), (0.18, 0.84, -0.03)]
    rama2 = [(0.02, 0.17, 0.0), (0.12, 0.3, 0.03), (0.22, 0.36, 0.04)]
    U(2, rama1, 0.01, n=5)
    U(2, rama2, 0.008, n=5)
    U(2, [(-0.03, 0.5, 0.01), (-0.12, 0.6, 0.03), (-0.16, 0.66, 0.02)], 0.005, n=4)
    flores = [(0.18, 0.84, -0.03), (0.12, 0.81, -0.02), (0.06, 0.76, -0.01), (-0.02, 0.66, 0.0), (-0.04, 0.55, 0.02), (-0.12, 0.6, 0.03), (-0.16, 0.66, 0.02), (0.12, 0.3, 0.03), (0.22, 0.36, 0.04), (-0.05, 0.42, 0.03)]
    for i, (x, y, z) in enumerate(flores):
        for k in range(5):
            a = 2 * PI * k / 5 + i
            S(3, 0.028, 0.012, 0.02, x + math.cos(a) * 0.016, y + 0.01, z + math.sin(a) * 0.016, rot=(0.3, -a, 0.2), n=6)
        S(c(0xf2d06b, 0.5), 0.012, 0.01, 0.012, x, y + 0.016, z, n=6)
    for (x, y, z, a) in ((0.0, 0.2, 0.04, 0.4), (0.04, 0.22, -0.05, 2.2), (-0.05, 0.21, -0.02, 3.6)):
        hoja(c(0x4a7a3a, 0.7), x, y, z, 0.12, 0.03, rot=(0, a, 0.9))


@modelo('holograma')
def _():
    S(1, 0.15, 0.15, 0.15, 0, 0.88, 0, n=24)
    for k in range(6):
        T(1, 0.11, 0.0025, 0, 0.88, 0, rot=(PI / 2, k * PI / 6, 0), n=36, m=3)
    for y in (-0.08, -0.04, 0.0, 0.04, 0.08):
        T(1, math.sqrt(0.11 ** 2 - y ** 2), 0.0025, 0, 0.88 + y, 0, n=32, m=3)
    for (R0, R1) in ((0.15, 0.2), (0.21, 0.225)):
        L(1, [(R0, 0.0), (R1, 0.0), (R1, 0.003), (R0, 0.003)], 0, 0.88, 0, n=48, rot=(0.35, 0, 0.2), tapar=False)
    for k in range(2):
        a = k * PI + 0.6
        S(1, 0.035 - k * 0.01, 0.035 - k * 0.01, 0.035 - k * 0.01, math.cos(a) * 0.3, 0.88 + 0.08 * math.sin(a), math.sin(a) * 0.3, n=10)
        T(1, 0.3, 0.0015, 0, 0.88, 0, rot=(0.27 * (1 if k else -1), 0, 0.25), n=60, m=3)
    for k in range(3):
        a = 2 * PI * k / 3 + 0.5
        x, z = math.cos(a) * 0.36, math.sin(a) * 0.36
        rot = (0, -a + PI / 2, 0)
        B(1, 0.16, 0.1, 0.003, x, 0.98 - k * 0.07, z, r=0.0, rot=rot)
        for j in range(3):
            p = mas((x, 0.98 - k * 0.07, z), rot_xyz(rot, (-0.06 + j * 0.03, -0.02, 0.003)))
            B(1, 0.012, 0.02 + j * 0.015, 0.002, p[0], p[1] + (0.02 + j * 0.015) / 2 - 0.02, p[2], r=0.0, rot=rot)
        p = mas((x, 0.98 - k * 0.07, z), rot_xyz(rot, (0.03, 0.025, 0.003)))
        B(1, 0.07, 0.006, 0.002, p[0], p[1], p[2], r=0.0, rot=rot)
    for k in range(16):
        a = 2 * PI * k / 16
        U(1, [(math.cos(a) * 0.05, 0.52, math.sin(a) * 0.05), (math.cos(a) * 0.16, 0.74, math.sin(a) * 0.16)], 0.0018, n=3)
    for k in range(4):
        T(1, 0.07 + k * 0.025, 0.002, 0, 0.56 + k * 0.045, 0, n=36, m=3)
    rnd = random.Random(3)
    for k in range(30):
        a, r_, y = rnd.random() * 2 * PI, rnd.uniform(0.18, 0.42), rnd.uniform(0.65, 1.15)
        S(1, 0.012, 0.012, 0.012, math.cos(a) * r_, y, math.sin(a) * r_, n=6)
    L(0, [(0, 0), (0.2, 0), (0.21, 0.015), (0.2, 0.04), (0.17, 0.05), (0.15, 0.06), (0, 0.06)], 0, 0, 0, n=48)
    L(0, [(0, 0.06), (0.1, 0.06), (0.075, 0.32), (0.09, 0.42), (0.13, 0.47), (0.14, 0.5), (0, 0.5)], 0, 0, 0, n=8, suave=False)
    for k in range(8):
        a = 2 * PI * (k + 0.5) / 8
        B(c(0x2a2a2e, 0.3), 0.012, 0.2, 0.004, math.cos(a) * 0.086, 0.22, math.sin(a) * 0.086, r=0.0, rot=(0, -a + PI / 2, -0.09) if False else (0, -a + PI / 2, 0))
    luz = c(0x5ae0ff, 0.3, brillo=True)
    T(luz, 0.135, 0.005, 0, 0.495, 0, n=48, m=4)
    T(luz, 0.205, 0.004, 0, 0.018, 0, n=48, m=4)
    for k in range(12):
        a = 2 * PI * k / 12
        B(luz, 0.025, 0.006, 0.004, math.cos(a) * 0.183, 0.052, math.sin(a) * 0.183, r=0.0, rot=(0, -a + PI / 2, 0))
    Y(c(0x1a1a1e, 0.2, 0.4), 0.2, 0.012, 0, 0.502, 0, n=32, r=0.002)
    for k in range(7):
        a = 2 * PI * k / 6
        x, z = (math.cos(a) * 0.05, math.sin(a) * 0.05) if k < 6 else (0, 0)
        S(c(0x5ae0ff, 0.1, brillo=True), 0.03, 0.012, 0.03, x, 0.51, z, n=10)
    B(c(0x2a2a2e, 0.3), 0.06, 0.03, 0.008, 0, 0.3, 0.083, r=0.003, rot=(-0.09, 0, 0))
    for k in range(3):
        disco(c([0x5ae0ff, 0x6af0a0, 0xff6a9a][k], 0.3, brillo=True), 0.008, 0.004, -0.017 + k * 0.017, 0.3, 0.088, n=8)

@modelo('escalera-mantas')
def _():
    def z_de(y):
        return 0.1 - 0.2 * y / 1.6
    for s in (-1, 1):
        B(0, 0.05, 1.62, 0.035, s * 0.22, 0.8, 0.0, r=0.008, rot=(-0.125, 0, 0))
    peld = [0.25, 0.55, 0.85, 1.15, 1.45]
    for y in peld:
        Y(0, 0.032, 0.44, 0, y, z_de(y), n=12, r=0.004, rot=(0, 0, PI / 2))
    def manta(o, y, caida_f, caida_b, w=0.38, desp=0.0, rayas=None):
        z = z_de(y)
        Y(o, 0.055, w, desp, y + 0.005, z, n=16, r=0.01, rot=(0, 0, PI / 2))
        K(o, w, caida_f, 0.03, desp, y - caida_f / 2, z + 0.03, r=0.012, inflar=0.25, rot=(-0.06, 0, 0))
        K(o, w, caida_b, 0.03, desp, y - caida_b / 2, z - 0.03, r=0.012, inflar=0.25, rot=(0.06, 0, 0))
        for k in range(int(w / 0.025)):
            x = desp - w / 2 + 0.012 + k * 0.025
            U(o, [(x, y - caida_f + 0.005, z + 0.03 + caida_f * 0.06), (x, y - caida_f - 0.04, z + 0.035 + caida_f * 0.06)], 0.003, n=3)
        if rayas:
            for yy in rayas:
                B(c(0xf2efe9, 0.9, de=None), w + 0.004, 0.02, 0.034, desp, y - yy, z + 0.03, r=0.004, rot=(-0.06, 0, 0))
    manta(1, 1.15, 0.5, 0.3, rayas=(0.36, 0.4))
    manta(2, 0.85, 0.34, 0.22, w=0.36, desp=0.01)
    K(c(0x8fa890, 0.9), 0.36, 0.03, 0.2, 0.0, 1.45 + 0.03, z_de(1.45), r=0.01, inflar=0.3) if False else None
