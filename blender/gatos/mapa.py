import json, struct, os
import numpy as np
from scipy import ndimage

D = os.path.dirname(os.path.abspath(__file__))
GLB = os.path.join(D, '..', '..', 'assets', 'gato', 'gato.glb')
d = open(GLB, 'rb').read()
L = struct.unpack('<I', d[12:16])[0]
j = json.loads(d[20:20 + L])
binoff = 20 + L + 8


def acc(i):
    a = j['accessors'][i]
    bv = j['bufferViews'][a['bufferView']]
    n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}[a['componentType']]
    off = binoff + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    return np.frombuffer(d, dtype=dt, count=a['count'] * n, offset=off).reshape(-1, n)


p = j['meshes'][0]['primitives'][0]
P, UV, N = acc(p['attributes']['POSITION']), acc(p['attributes']['TEXCOORD_0']), acc(p['attributes']['NORMAL'])
I = acc(p['indices']).reshape(-1, 3)
J, W = acc(p['attributes']['JOINTS_0']), acc(p['attributes']['WEIGHTS_0'])
sk = j['skins'][0]['joints']
nombres = [j['nodes'][k]['name'] for k in sk]
dom = J[np.arange(len(J)), W.argmax(1)]
hueso = np.array([nombres[k] for k in dom])
names = sorted(set(hueso))
bidx = np.array([names.index(b) for b in hueso])
S = 1024
pos = np.zeros((S, S, 3), np.float32)
nor = np.zeros((S, S, 3), np.float32)
bon = np.full((S, S), -1, np.int16)
used = np.zeros((S, S), bool)
for t in I:
    uv = UV[t] * S
    x0, y0 = np.floor(uv.min(0)).astype(int) - 1
    x1, y1 = np.ceil(uv.max(0)).astype(int) + 1
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, S), min(y1, S)
    if x1 <= x0 or y1 <= y0:
        continue
    xs, ys = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
    a, b, c = uv
    den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
    if abs(den) < 1e-9:
        continue
    l1 = ((b[1] - c[1]) * (xs - c[0]) + (c[0] - b[0]) * (ys - c[1])) / den
    l2 = ((c[1] - a[1]) * (xs - c[0]) + (a[0] - c[0]) * (ys - c[1])) / den
    l3 = 1 - l1 - l2
    m = (l1 >= -0.02) & (l2 >= -0.02) & (l3 >= -0.02)
    if not m.any():
        continue
    Lb = np.stack([l1, l2, l3], -1)[m]
    py, px = (ys[m] - 0.5).astype(int), (xs[m] - 0.5).astype(int)
    pos[py, px] = Lb @ P[t]
    nor[py, px] = Lb @ N[t]
    bon[py, px] = bidx[t][Lb.argmax(1)]
    used[py, px] = True
idx = ndimage.distance_transform_edt(~used, return_distances=False, return_indices=True)
pos, nor, bon = pos[idx[0], idx[1]], nor[idx[0], idx[1]], bon[idx[0], idx[1]]
np.save(os.path.join(D, 'pos.npy'), pos)
np.save(os.path.join(D, 'nor.npy'), nor)
np.save(os.path.join(D, 'bon.npy'), bon)
np.save(os.path.join(D, 'used.npy'), used)
open(os.path.join(D, 'names.txt'), 'w').write('\n'.join(names))
