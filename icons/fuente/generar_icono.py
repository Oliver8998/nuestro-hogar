FONDO = '''
<defs>
 <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#ffd9a8"/><stop offset="0.55" stop-color="#f7a8a0"/><stop offset="1" stop-color="#c896d8"/>
 </linearGradient>
 <radialGradient id="sol" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff6d8"/><stop offset="0.45" stop-color="#ffe6a6" stop-opacity="0.9"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/>
 </radialGradient>
</defs>
<rect width="1024" height="1024" fill="url(#cielo)"/>
<circle cx="760" cy="300" r="230" fill="url(#sol)"/>
<circle cx="760" cy="300" r="92" fill="#fff3cf"/>
<g fill="#fff" opacity="0.75">
 <ellipse cx="210" cy="250" rx="110" ry="34"/><ellipse cx="265" cy="225" rx="70" ry="40"/><ellipse cx="160" cy="235" rx="55" ry="30"/>
 <ellipse cx="860" cy="520" rx="90" ry="26"/><ellipse cx="900" cy="500" rx="55" ry="30"/>
</g>
<g fill="#b07cc0" opacity="0.45">
 <rect x="60" y="640" width="120" height="400" rx="6"/><rect x="150" y="560" width="90" height="480" rx="6"/>
 <rect x="820" y="600" width="110" height="440" rx="6"/><rect x="900" y="680" width="100" height="360" rx="6"/>
</g>
<g fill="#ffe9b0" opacity="0.6">
 <rect x="80" y="670" width="22" height="26" rx="3"/><rect x="128" y="720" width="22" height="26" rx="3"/><rect x="172" y="600" width="20" height="24" rx="3"/><rect x="205" y="660" width="20" height="24" rx="3"/>
 <rect x="845" y="640" width="22" height="26" rx="3"/><rect x="882" y="700" width="22" height="26" rx="3"/><rect x="935" y="720" width="20" height="24" rx="3"/>
</g>
<rect y="GY" width="1024" height="300" fill="#8fcf7a"/>
<rect y="GY" width="1024" height="18" fill="#a9dd8f"/>
'''

def ventana(x, y, dentro, luz=True):
    w, h = 86, 96
    vid = '#ffd56e' if luz else '#5f6fb0'
    s = f'<rect x="{x-6}" y="{y-6}" width="{w+12}" height="{h+16}" rx="10" fill="#c9673f"/>'
    s += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{vid}"/>'
    if luz:
        s += f'<rect x="{x}" y="{y}" width="{w}" height="{h*0.45:.0f}" rx="6" fill="#ffe7a3"/>'
    s += dentro(x, y, w, h)
    s += f'<rect x="{x+w/2-2.5}" y="{y}" width="5" height="{h}" fill="#c9673f" opacity="0.85"/>'
    s += f'<rect x="{x-10}" y="{y+h+4}" width="{w+20}" height="12" rx="5" fill="#e9dccb"/>'
    return s

SOMBRA = '#d9822b'
def planta(x, y, w, h):
    return (f'<rect x="{x+12}" y="{y+h-26}" width="24" height="22" rx="4" fill="#b5532f"/>'
            f'<circle cx="{x+24}" cy="{y+h-38}" r="17" fill="#5aa35a"/><circle cx="{x+14}" cy="{y+h-30}" r="11" fill="#6fbf62"/><circle cx="{x+33}" cy="{y+h-30}" r="11" fill="#6fbf62"/>')
def gato(x, y, w, h):
    bx, by = x + w - 30, y + h - 6
    return (f'<path d="M{bx-20} {by} q0 -34 20 -36 q20 2 20 36 z" fill="#4a3a52"/>'
            f'<circle cx="{bx}" cy="{by-42}" r="14" fill="#4a3a52"/>'
            f'<path d="M{bx-13} {by-48} l3 -16 l9 10 z M{bx+13} {by-48} l-3 -16 l-9 10 z" fill="#4a3a52"/>'
            f'<path d="M{bx+18} {by-4} q22 -4 18 -26" stroke="#4a3a52" stroke-width="6" fill="none" stroke-linecap="round"/>')
def gente(x, y, w, h):
    return (f'<circle cx="{x+28}" cy="{y+h-50}" r="13" fill="#8a4b3a"/><path d="M{x+10} {y+h} q0 -32 18 -32 q18 0 18 32 z" fill="#e57373"/>'
            f'<circle cx="{x+60}" cy="{y+h-46}" r="12" fill="#5a3a2e"/><path d="M{x+43} {y+h} q0 -29 17 -29 q17 0 17 29 z" fill="#5b8ed6"/>')
def lampara(x, y, w, h):
    return (f'<path d="M{x+52} {y+20} l22 0 l8 26 l-38 0 z" fill="#f08a4b"/><rect x="{x+61}" y="{y+46}" width="4" height="40" fill="#8a5a3a"/>'
            f'<circle cx="{x+63}" cy="{y+48}" r="26" fill="#fff4c2" opacity="0.5"/>'
            f'<rect x="{x+8}" y="{y+h-30}" width="34" height="26" rx="5" fill="#e57373"/>')
def cortinas(x, y, w, h):
    return (f'<path d="M{x} {y} l30 0 q-10 50 -30 {h} z" fill="#f28da0"/><path d="M{x+w} {y} l-30 0 q10 50 30 {h} z" fill="#f28da0"/>'
            f'<circle cx="{x+w/2}" cy="{y+h/2}" r="12" fill="#ff8a65"/>')
def perro(x, y, w, h):
    bx, by = x + 26, y + h - 4
    return (f'<ellipse cx="{bx+10}" cy="{by-14}" rx="24" ry="14" fill="#c98a4b"/><circle cx="{bx-8}" cy="{by-30}" r="13" fill="#c98a4b"/>'
            f'<ellipse cx="{bx-18}" cy="{by-30}" rx="6" ry="11" fill="#8a5a2e"/><circle cx="{bx-4}" cy="{by-32}" r="2.5" fill="#3a2a22"/>')
def libros(x, y, w, h):
    s = ''
    cols = ['#5b8ed6', '#e57373', '#6fbf62', '#f2c15b', '#8e5bd6']
    for i, c in enumerate(cols):
        s += f'<rect x="{x+10+i*14}" y="{y+h-44+(i%2)*6}" width="11" height="{40-(i%2)*6}" rx="2" fill="{c}"/>'
    return s + f'<rect x="{x+6}" y="{y+h-6}" width="{w-12}" height="5" fill="#a0603a"/>'
def noche(x, y, w, h):
    return f'<circle cx="{x+62}" cy="{y+28}" r="10" fill="#fff3cf"/><circle cx="{x+22}" cy="{y+60}" r="3" fill="#fff"/><circle cx="{x+40}" cy="{y+30}" r="2.5" fill="#fff"/>'
def vacio(x, y, w, h):
    return ''

def edificio():
    X0, X1 = 300, 724
    TOP = 300
    BASE = 870
    s = ''
    s += f'<ellipse cx="530" cy="{BASE+8}" rx="300" ry="26" fill="#5c8f4f" opacity="0.35"/>'
    # lateral
    s += f'<path d="M{X1} {TOP+10} l64 -34 l0 {BASE-TOP-24} l-64 34 z" fill="#e3b48a"/>'
    for fy in range(TOP+70, BASE-140, 130):
        s += f'<path d="M{X1+14} {fy+6} l36 -19 l0 70 l-36 19 z" fill="#f0c56a" opacity="0.9"/>'
    # fachada
    s += f'<rect x="{X0}" y="{TOP}" width="{X1-X0}" height="{BASE-TOP}" rx="12" fill="#fff1dc"/>'
    s += f'<rect x="{X0}" y="{TOP}" width="{X1-X0}" height="{BASE-TOP}" rx="12" fill="none" stroke="#d9822b" stroke-width="8" opacity="0.25"/>'
    # franjas de planta
    for fy in (TOP+140, TOP+270, TOP+400):
        s += f'<rect x="{X0-10}" y="{fy}" width="{X1-X0+20}" height="16" rx="6" fill="#e07a4e"/>'
    # tejado / azotea
    s += f'<rect x="{X0-22}" y="{TOP-26}" width="{X1-X0+44}" height="36" rx="12" fill="#c9673f"/>'
    s += f'<path d="M{X1+22} {TOP-26} l62 -32 l0 36 l-62 32 z" fill="#a9532f"/>'
    # barandilla azotea
    s += f'<rect x="{X0-10}" y="{TOP-92}" width="{X1-X0+20}" height="8" rx="4" fill="#8a4b3a"/>'
    for i in range(0, 13):
        xx = X0 - 4 + i * ((X1 - X0 + 8) / 12)
        s += f'<rect x="{xx-3}" y="{TOP-92}" width="6" height="68" fill="#8a4b3a"/>'
    # guirnalda de luces
    s += f'<path d="M{X0-10} {TOP-122} q{(X1-X0)/4} 40 {(X1-X0+20)/2} 0 q{(X1-X0)/4} 40 {(X1-X0+20)/2} 0" stroke="#6a4a3a" stroke-width="3" fill="none"/>'
    import math
    for i in range(11):
        t = i / 10
        xx = X0 - 10 + t * (X1 - X0 + 20)
        local = (t * 2) % 1
        yy = TOP - 122 + 40 * 0.5 * 4 * local * (1 - local) * 1.0 * 0.5 + 0
        yy = TOP - 122 + 20 * 4 * local * (1 - local) / 2 * 1.0 + 0
        col = ['#ffd56e', '#ff8a65', '#fff3a0', '#f28da0'][i % 4]
        s += f'<circle cx="{xx:.0f}" cy="{yy+4:.0f}" r="9" fill="{col}"/><circle cx="{xx:.0f}" cy="{yy+4:.0f}" r="16" fill="{col}" opacity="0.3"/>'
    # arbolito y sombrilla en la azotea
    s += f'<rect x="{X0+40}" y="{TOP-58}" width="40" height="32" rx="6" fill="#b5532f"/><circle cx="{X0+60}" cy="{TOP-100}" r="46" fill="#5aa35a"/><circle cx="{X0+34}" cy="{TOP-82}" r="26" fill="#6fbf62"/><circle cx="{X0+88}" cy="{TOP-80}" r="26" fill="#6fbf62"/>'
    s += f'<rect x="{X1-112}" y="{TOP-150}" width="6" height="124" fill="#8a4b3a"/><path d="M{X1-180} {TOP-140} q71 -70 142 0 z" fill="#5b8ed6"/><path d="M{X1-180} {TOP-140} q24 -58 47 0 M{X1-133} {TOP-140} q24 -66 47 0" fill="#7fb0ec"/>'
    # ventanas
    cols = [X0+38, X0+169, X0+300]
    filas = [TOP+30, TOP+160, TOP+290]
    cont = [[planta, gato, lampara], [gente, cortinas, libros], [perro, noche, planta]]
    for fi, fy in enumerate(filas):
        for ci, cx in enumerate(cols):
            f = cont[fi][ci]
            s += ventana(cx, fy, f, luz=(f is not noche))
    # balcón planta 2 centro
    s += f'<rect x="{X0+150}" y="{TOP+260}" width="124" height="10" rx="4" fill="#8a4b3a"/>'
    for i in range(7):
        s += f'<rect x="{X0+152+i*20}" y="{TOP+226}" width="5" height="36" fill="#8a4b3a"/>'
    s += f'<rect x="{X0+150}" y="{TOP+222}" width="124" height="8" rx="4" fill="#8a4b3a"/>'
    s += f'<circle cx="{X0+160}" cy="{TOP+218}" r="14" fill="#e57373"/><circle cx="{X0+180}" cy="{TOP+212}" r="12" fill="#f2c15b"/><circle cx="{X0+262}" cy="{TOP+216}" r="13" fill="#e57373"/>'
    # planta baja
    GY = TOP + 420
    s += f'<rect x="{X0}" y="{GY}" width="{X1-X0}" height="{BASE-GY}" fill="#f6dcc0"/>'
    # toldo
    for i in range(8):
        col = '#e05a4a' if i % 2 == 0 else '#fff6ea'
        s += f'<path d="M{X0+150+i*16} {GY+22} l16 0 l0 40 q-8 10 -16 0 z" fill="{col}"/>'
    s += f'<rect x="{X0+146}" y="{GY+14}" width="136" height="12" rx="5" fill="#c9473a"/>'
    # puerta
    s += f'<rect x="{X0+168}" y="{GY+70}" width="92" height="{BASE-GY-70}" rx="10" fill="#8a4b3a"/>'
    s += f'<rect x="{X0+178}" y="{GY+80}" width="32" height="{BASE-GY-96}" rx="5" fill="#ffd56e"/><rect x="{X0+218}" y="{GY+80}" width="32" height="{BASE-GY-96}" rx="5" fill="#ffd56e"/>'
    # escaparates laterales
    s += f'<rect x="{X0+28}" y="{GY+50}" width="106" height="78" rx="8" fill="#c9673f"/><rect x="{X0+36}" y="{GY+58}" width="90" height="62" rx="5" fill="#ffe7a3"/>'
    s += f'<circle cx="{X0+60}" cy="{GY+100}" r="12" fill="#e57373"/><circle cx="{X0+84}" cy="{GY+96}" r="14" fill="#f2c15b"/><circle cx="{X0+106}" cy="{GY+102}" r="10" fill="#6fbf62"/>'
    s += f'<rect x="{X0+292}" y="{GY+50}" width="106" height="78" rx="8" fill="#c9673f"/><rect x="{X0+300}" y="{GY+58}" width="90" height="62" rx="5" fill="#ffe7a3"/>'
    s += f'<rect x="{X0+318}" y="{GY+78}" width="20" height="38" rx="3" fill="#5b8ed6"/><rect x="{X0+344}" y="{GY+70}" width="20" height="46" rx="3" fill="#8e5bd6"/>'
    # farolas y macetas
    for px in (X0 + 20, X1 - 20):
        s += f'<ellipse cx="{px}" cy="{BASE-22}" rx="26" ry="24" fill="#5aa35a"/><rect x="{px-18}" y="{BASE-18}" width="36" height="20" rx="5" fill="#b5532f"/>'
    # arbol jardín
    s += f'<rect x="{X0-118}" y="{BASE-150}" width="22" height="160" rx="8" fill="#8a5a3a"/><circle cx="{X0-107}" cy="{BASE-190}" r="70" fill="#5aa35a"/><circle cx="{X0-150}" cy="{BASE-160}" r="44" fill="#6fbf62"/><circle cx="{X0-64}" cy="{BASE-158}" r="46" fill="#6fbf62"/>'
    s += f'<circle cx="{X0-130}" cy="{BASE-200}" r="9" fill="#e57373"/><circle cx="{X0-80}" cy="{BASE-185}" r="9" fill="#e57373"/><circle cx="{X0-110}" cy="{BASE-150}" r="9" fill="#e57373"/>'
    return s

def svg(contenido, size=1024, vb='0 0 1024 1024'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="{vb}">{contenido}</svg>'


def comp(k, yb):
    tx = 512 - 485 * k
    ty = yb - 870 * k
    return f'<g transform="translate({tx:.1f} {ty:.1f}) scale({k})">{edificio()}</g>'
def fondo(yb):
    return FONDO.replace('y="GY"', f'y="{yb}"')
open('/tmp/icono/completo.svg', 'w').write(svg(fondo(910) + comp(1.0, 910)))
open('/tmp/icono/fondo.svg', 'w').write(svg(fondo(910)))
open('/tmp/icono/frente.svg', 'w').write(svg(comp(1.0, 910)))
open('/tmp/icono/maskable.svg', 'w').write(svg(fondo(880) + comp(0.86, 880)))
open('/tmp/icono/solo.svg', 'w').write(svg(comp(1.2, 960)))
