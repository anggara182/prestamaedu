"""Rig 3D Prestama: karakter v7 (char/FigureV7.tsx + cast.tsx) dibangun ulang sebagai geometri 3D. 100% kode, tanpa AI generatif.
Setiap bagian = fungsi jarak (SDF) -> marching cubes -> mesh Blender. Ukuran mengikuti rig 2D: 1 unit = 100 unit SVG,
x kanan layar, z atas, depan = -y. Pose = posisi tangan/kaki 3D, siku & lutut dihitung IK."""
import math, bpy, numpy as np
from mathutils import Euler
from skimage.measure import marching_cubes
V = lambda *a: np.array(a, dtype=np.float32)
nrm = lambda v: v / (np.linalg.norm(v) + 1e-9)

# ---------- SDF ----------
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def cap(p, a, b, ra, rb=None):
    rb = ra if rb is None else rb; ba = b - a; h = np.clip(((p - a) @ ba) / (ba @ ba + 1e-9), 0, 1)
    return np.linalg.norm(p - a - h[..., None] * ba, axis=-1) - (ra + (rb - ra) * h)
def chain(p, pts, r): return np.min([cap(p, V(*a), V(*b), r) for a, b in zip(pts[:-1], pts[1:])], axis=0)
def sup(p, c, r, e=2.0):  # superelipsoid
    q = np.abs(p - c) / V(*r) + 1e-6; k = (q ** e).sum(-1) ** (1 / e); g = np.linalg.norm(q ** (e - 1) / V(*r), axis=-1) * k ** (1 - e); return (k - 1) / np.maximum(g, .2)
def box(p, c, h, r=.03):
    q = np.abs(p - c) - (V(*h) - r); return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r
def poly(x, z, pts):  # jarak bertanda ke poligon 2D
    P = np.array(pts, np.float32); d = np.full(x.shape, 1e9, np.float32); s = np.ones_like(x)
    for i in range(len(P)):
        a, b = P[i], P[i - 1]; ex, ez = b - a; wx, wz = x - a[0], z - a[1]
        t = np.clip((wx * ex + wz * ez) / (ex * ex + ez * ez + 1e-12), 0, 1); d = np.minimum(d, (wx - ex * t) ** 2 + (wz - ez * t) ** 2)
        c1, c2, c3 = z >= a[1], z < b[1], ex * wz > ez * wx
        s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return s * np.sqrt(d)
def quad(a, c, b, n=8): return [tuple((1 - t) ** 2 * np.array(a) + 2 * t * (1 - t) * np.array(c) + t * t * np.array(b)) for t in np.linspace(0, 1, n, endpoint=False)]

# ---------- mesh & material ----------
MAT = {}
def lin(h): return tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)
def mat(name, color, kind='plain', rough=.55, blush=None):
    key = (name, color, kind, str(blush))
    if key in MAT: return MAT[key]
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(color); b.inputs['Roughness'].default_value = rough
    if kind == 'skin':
        b.inputs['Subsurface Weight'].default_value = .22; b.inputs['Subsurface Radius'].default_value = (.35, .14, .08); b.inputs['Subsurface Scale'].default_value = .5
        b.inputs['Specular IOR Level'].default_value = .3
    if kind == 'cloth':
        b.inputs['Sheen Weight'].default_value = .25; b.inputs['Sheen Roughness'].default_value = .5; b.inputs['Specular IOR Level'].default_value = .15
        t = N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 38; t.inputs['Detail'].default_value = 3; c = N.new('ShaderNodeTexCoord'); L.new(c.outputs['Object'], t.inputs['Vector'])
        u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .10; u.inputs['Distance'].default_value = .03; L.new(t.outputs['Fac'], u.inputs['Height']); L.new(u.outputs['Normal'], b.inputs['Normal'])
    if kind == 'hair': b.inputs['Specular IOR Level'].default_value = .28
    if kind == 'glass':
        b.inputs['Transmission Weight'].default_value = 1; b.inputs['Roughness'].default_value = .03; b.inputs['IOR'].default_value = 1.12
    if blush:  # pipi merona: jarak ke dua titik pipi
        g = N.new('ShaderNodeNewGeometry'); prev = lin(color)
        base = None
        for c in blush[0]:
            d = N.new('ShaderNodeVectorMath'); d.operation = 'DISTANCE'; L.new(g.outputs['Position'], d.inputs[0]); d.inputs[1].default_value = c
            r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHERSTEP'; r.inputs['From Min'].default_value = 0; r.inputs['From Max'].default_value = blush[1]; r.inputs['To Min'].default_value = .62; r.inputs['To Max'].default_value = 0
            L.new(d.outputs['Value'], r.inputs['Value']); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(r.outputs['Result'], x.inputs['Factor'])
            if base: L.new(base, x.inputs[6])
            else: x.inputs[6].default_value = prev
            x.inputs[7].default_value = lin('#EE6F6B'); base = x.outputs[2]
        L.new(base, b.inputs['Base Color'])
    MAT[key] = m; return m

def mesh(f, lo, hi, m, res=.03, name='bagian'):
    lo, hi = V(*lo), V(*hi); n = np.ceil((hi - lo) / res).astype(int) + 1
    ax = [lo[i] + res * np.arange(n[i], dtype=np.float32) for i in range(3)]
    p = np.stack(np.meshgrid(*ax, indexing='ij'), -1); d = f(p).astype(np.float32)
    if d.min() > 0 or d.max() < 0: return None
    v, t, _, _ = marching_cubes(np.pad(d, 1, constant_values=1.), 0, spacing=(res,) * 3); v = v + lo - res
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], t[:, ::-1].tolist()); me.shade_smooth(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o

def ik(s, t, l1, l2, pole):
    d = t - s; D = np.linalg.norm(d); Dc = float(np.clip(D, abs(l1 - l2) + .15, (l1 + l2) * .985)); u = d / D; e = s + u * Dc
    a = (l1 * l1 - l2 * l2 + Dc * Dc) / (2 * Dc); h = math.sqrt(max(0, l1 * l1 - a * a)); q = V(*pole); q = nrm(q - (q @ u) * u); return s + u * a + q * h, e

# ---------- karakter ----------
SK = {'terang': '#F6CDB0', 'kuning': '#EFBF98', 'sawo': '#DDA67E'}
CAST = {
 'laila': dict(adult=1, hijab='#1F7FC4', long=1, skin='terang', shirt='#F4EFE4', bottom='#34435C', style='lebar'),
 'dinda': dict(adult=1, hijab='#86B596', long=1, skin='kuning', shirt='#F4EBDD', bottom='#6B5A4E', style='lebar'),
 'nisa': dict(skin='kuning', hair='bob', shirt='#F7F4EE', bottom='#B8282C', tie='#B8282C'),
 'dimas': dict(boy=1, skin='kuning', shirt='#F7F4EE', bottom='#B8282C', tie='#B8282C'),
 'aisyah': dict(hijab='#FAF8F3', long=1, skin='terang', shirt='#F7F4EE', bottom='#B8282C', tie='#B8282C', style='bergo'),
 'zahra': dict(hijab='#F2A0B1', long=1, skin='kuning', shirt='#B9A3E3', bottom='#6F5BA8', casual=1, style='bergo'),
 'tari': dict(skin='terang', hair='bob', shirt='#4FA3DD', bottom='#5A6B8C', casual=1),
 'fajar': dict(boy=1, teen=1, trousers=1, skin='kuning', shirt='#F7F4EE', bottom='#22305E', tie='#22305E'),
}
def build(name, pos=(0, 0, 0), scale=1., rotz=0., hands=None, poles=None, grip=('santai', 'santai'), head=(0, 0, 0), headoff=(0, 0, 0), gaze=(0, 0), mouth='grin', brow=0., feet=None, legs=True, res=.03, palm=(None, None), blink=0.):
    """hands: [(x,y,z) A kiri layar, B kanan]; head: derajat (tunduk, miring, toleh)."""
    c = CAST[name]; adult = c.get('adult'); out = []; hj = c.get('hijab')
    SH, sz, hz, ua, fa, th, sh = (1.18, 7.35, 4.7, 1.9, 1.75, 2.45, 2.25) if adult else (.95, 7.12, 4.2, 1.5, 1.4, 2.15, 2.05)
    hc = V(0, -.05, 9.02 if adult else 8.72) + V(*headoff); hs = 1.0 if adult else (1.03 if c.get('teen') else 1.14)
    if not adult: hc = hc + V(0, 0, .1)
    rx, ry, rz = (1.10, 1.02, 1.29) if adult else (1.2, 1.08, 1.25); E = 2.3
    R = np.array(Euler([math.radians(a) for a in (head[0], head[1], head[2])], 'XYZ').to_matrix(), np.float32)
    H = lambda p: ((p - hc) @ R) / hs                       # dunia -> lokal kepala
    W = lambda q: (R @ (V(*q) * hs)) + hc                   # lokal kepala -> dunia
    skinhex = SK[c['skin']]
    fy = lambda x, z: -ry * max(0, 1 - (abs(x) / rx) ** E - (abs(z) / rz) ** E) ** (1 / E)
    dhead = lambda q: sup(q, V(0, 0, 0), (rx, ry, rz), E)
    girl = not c.get('boy')
    pip = [W((s * .72, fy(.72, -.40), -.40)) for s in (-1, 1)]
    # kepala dirender di ruang dunia; pipi butuh posisi dunia akhir
    Rz = np.array(Euler((0, 0, math.radians(rotz))).to_matrix()); world = lambda v: tuple(Rz @ (np.array(v) * scale) + np.array(pos))
    skin = mat('kulit', skinhex, 'skin', .5); face = mat('wajah-' + name + str(pos), skinhex, 'skin', .5, blush=([world(v) for v in pip], .42 * hs * scale)) if girl else skin
    shirt = mat('baju', c['shirt'], 'cloth', .85); bott = mat('bawahan', c['bottom'], 'cloth', .85)
    dark = mat('hitam', '#1B1A1E', rough=.38); hair = mat('rambut', '#1E1513', 'hair', rough=.62); eye = mat('mata', '#17100E', rough=.08); white = mat('putih', '#FFFFFF', rough=.3)
    def add(f, lo, hi, m, r=res, n='bagian'):
        o = mesh(f, lo, hi, m, r, name + '-' + n)
        if o: out.append(o)
    hb = lambda e: (hc - e, hc + e)
    # ---- wajah
    def f_head(p):
        q = H(p); d = dhead(q); d = smin(d, sup(q, V(0, fy(0, -.32) - .02, -.32), (.135, .13, .105)), .10)
        if not hj and not c.get('hair'):
            for s in (-1, 1):
                ear = smax(sup(q, V(s * 1.21, .05, -.12), (.17, .12, .25)), -sup(q, V(s * 1.27, -.08, -.12), (.08, .08, .15)), .05); d = smin(d, ear, .05)
        return d * hs
    add(f_head, *hb(1.75 * hs), face, res * .9, 'kepala')
    ex, ez = (.42, .02) if adult else (.47, -.02)
    gx, gz = gaze[0] * .05, gaze[1] * .05
    for s in (-1, 1):
        x, z = s * ex + gx, ez + gz; y = fy(x, z); w = W((x, y, z)); k = .92 if adult else 1.08
        add(lambda p: sup(H(p), V(x, y, z), (.098 * k * (1 + .15 * blink), .055, .125 * k * (1 - .86 * blink))) * hs, w - .25, w + .25, eye, .009, 'mata')
        h = (x + .03, y - .05, z + .05 * k); w = W(h); blink < .5 and add(lambda p: sup(H(p), V(*h), (.032, .02, .034)) * hs, w - .1, w + .1, white, .006, 'kilau')
        bz = ez + (.36 if c.get('hair') != 'bob' else .24); pts = []
        for t in (-1, -.5, 0, .5, 1):
            u = s * ex + t * .15; v = bz + .045 * (1 - t * t) + s * t * -brow * .1; pts.append((u, fy(u, v) - .012, v))
        w = W(pts[2]); add(lambda p: chain(H(p), pts, .034) * hs, w - .35, w + .35, hair, .014, 'alis')
    mz = -.62
    def decal(pts, off, m, n, k=.02):
        w = W((0, fy(0, mz), mz)); add(lambda p: (lambda q: smax(smax(poly(q[..., 0], q[..., 2] - mz, pts), dhead(q) - off, k), q[..., 1], .01) * hs)(H(p)), w - .42, w + .42, m, .011, n)
    M = 1.12 if adult else 1.2; sc = lambda P: [(x * M / 100, -z * M / 100) for x, z in P]
    if mouth == 'grin':
        decal(sc(quad((-21, -4), (0, 0), (21, -4)) + quad((21, -4), (18, 21), (0, 23)) + quad((0, 23), (-18, 21), (-21, -4))), .018, mat('bibir', '#B93B36', rough=.4), 'mulut')
        decal(sc(quad((-18, -2.5), (0, 1.5), (18, -2.5)) + quad((18, -2.5), (17, 1), (16, 4.5)) + quad((16, 4.5), (0, 8), (-16, 4.5))), .034, white, 'gigi')
        decal(sc(quad((-9, 18), (0, 11), (9, 18)) + quad((9, 18), (0, 23), (-9, 18))), .032, mat('lidah', '#EF8A80', rough=.4), 'lidah')
    else:
        P = {'smile': [(-.17, .02), (-.09, -.035), (0, -.055), (.09, -.035), (.17, .02)], 'pikir': [(-.13, -.02), (-.05, .01), (.05, .012), (.14, -.015)], 'smirk': [(-.16, -.02), (-.06, -.05), (.06, -.035), (.18, .05)]}[mouth]
        pts = [(x, fy(x, mz + z) - .004, mz + z) for x, z in P]; w = W(pts[1]); add(lambda p: chain(H(p), pts, .026) * hs, w - .42, w + .42, mat('garis-mulut', '#8A3A30'), .011, 'mulut')
    # ---- badan
    wz = hz + (.0 if adult else .4)
    def torso(p, off=0.):
        z = p[..., 2]; t = np.clip((sz - z) / (sz - wz), 0, 1); w = SH + (.06 if adult else -.10) * t + off; dp = .62 + .06 * np.sin(t * 3.1) + (.14 * t if adult else 0) + off
        q = ((np.abs(p[..., 0]) / w) ** 2.7 + (np.abs(p[..., 1]) / dp) ** 2.7 + 1e-9) ** (1 / 2.7); d = (q - 1) * dp * .95
        return smax(d, z - (sz + .14 + off - .30 * (p[..., 0] / SH) ** 2), .30)
    dx = 1.72 if adult else 1.32
    hands = hands or [(-dx, -.35, sz - (3.45 if adult else 2.72)), (dx, -.35, sz - (3.45 if adult else 2.72))]; poles = poles or [(-.55, 1, -.3), (.55, 1, -.3)]
    arms = []
    for i, s in enumerate((-1, 1)):
        S = V(s * (SH - .16), 0, sz - .18); j, e = ik(S, V(*hands[i]), ua, fa, poles[i]); arms.append((S, j, e))
    AR = .19 if adult else .175
    def f_shirt(p):
        d = smax(torso(p), (hz - .25 if adult else wz - .12) - p[..., 2], .06)
        d = d + .018 * np.sin(p[..., 2] * 5 + 3 * np.abs(p[..., 0])) * np.clip((sz - 1.2 - p[..., 2]), 0, 1)
        for S, j, e in arms:
            if c.get('long'):
                w = e - nrm(e - j) * .14; a = smin(cap(p, S, j, .33, .265), cap(p, j, w, .265, .235), .04)
                a = smin(a, smax(cap(p, w - nrm(e - j) * .25, w, .27), -((w - p) @ nrm(e - j)) - .02, .03), .03)
            else:
                u = nrm(j - S); m = S + u * .82; a = smax(cap(p, S, m + u * .3, .33, .37), (p - m) @ u, .05)
            d = smin(d, a, .16)
        return d
    A = np.array([v for t in arms for v in t]); lo = np.minimum(A.min(0) - .5, [-1.6, -1.1, hz - .8]); hi = np.maximum(A.max(0) + .5, [1.6, 1.1, sz + .5])
    add(f_shirt, lo, hi, shirt, res, 'baju')
    # ---- rambut / kerudung
    if hj:
        def f_hij(p):
            q = H(p); hood = sup(q, V(0, .16, -.02), (1.44, 1.36, 1.58), 2.15)
            ww, wh = (.98, 1.14) if adult else (1.07, 1.10)
            hole = smax((np.sqrt((q[..., 0] / ww) ** 2 + ((q[..., 2] - .0) / wh) ** 2) - 1) * ww, q[..., 1] - .1, .1)
            hood = smax(hood, -hole, .12) * hs
            a = np.arctan2(p[..., 0], -p[..., 1]); L = 2.15 if adult else 1.45
            t = np.clip((sz + .5 - p[..., 2]) / (L + .5), 0, 1); wd = (.86 if adult else .84) + (SH + .16 - .84) * np.sqrt(t); dp = .74 + .16 * t
            r = np.sqrt((p[..., 0] / wd) ** 2 + (p[..., 1] / dp) ** 2); fold = .035 * np.sin(a * 7 + 1.4 * np.sin(p[..., 2] * 1.6)) * t
            body = (r - 1) * dp * .9 - fold
            hem = sz - L + .55 * (np.abs(p[..., 0]) / SH) ** 2 + .25 * (p[..., 1] > 0)
            body = smax(smax(body, hem - p[..., 2], .10), p[..., 2] - (sz + .75), .2)
            d = smin(hood, body, .38)
            ax = np.abs(p[..., 0]); hl = np.interp(ax, [0, .6 * SH, SH, SH + .45], [sz - L, sz - L * .93, sz - L * .72, sz - L * .42]).astype(np.float32)
            d = smin(d, smax(smax(f_shirt(p) - .085, hl - p[..., 2], .10), np.maximum(ax - (SH + .26), np.abs(p[..., 1]) - 1.02), .12), .16)
            return smax(d, -hole * hs, .12)
        add(f_hij, (-2.1, -1.9, sz - 2.6), (2.1, 1.9, hc[2] + 2.), mat('kerudung', hj, 'cloth', .82), res, 'kerudung')
        if c['style'] == 'bergo':  # pet bergo
            pts = [(1.0 * math.sin(a), -1.02 * math.cos(a) - .16, .80 + .27 * math.cos(a)) for a in np.linspace(-.95, .95, 9)]
            add(lambda p: chain(H(p), pts, .075) * hs, *hb(1.8 * hs), mat('kerudung', hj, 'cloth', .82), .02, 'pet')
    elif c.get('hair') == 'bob':
        def f_bob(p):
            q = H(p); x, y, z = q[..., 0], q[..., 1], q[..., 2]; a = np.arctan2(x, -y)
            d = sup(q, V(0, .10, -.02), (1.48, 1.34, 1.66), 2.5)
            d = smax(d, -.98 - z + .05 * np.abs(x), .16)
            gr = np.clip((1.5 - z) / 1.2, 0, 1); d = d + (.006 * np.sin(a * 34) + .018 * np.sin(a * 9 + 1)) * gr
            fr = .27 - .05 * x * x + .018 * np.sin(x * 15)
            hole = smax(smax(np.abs(x) - 1.03 + .06 * z, z - fr, .12), y + .25, .1)
            return smax(d, -hole, .07) * hs
        add(f_bob, *hb(1.95 * hs), hair, res * .8, 'rambut')
    else:
        def f_cap(p):
            q = H(p); x, y, z = q[..., 0], q[..., 1], q[..., 2]; a = np.arctan2(np.abs(x), -y); sa = np.arctan2(x, -y)
            d = sup(q, V(0, .08, .10), (1.31, 1.24, 1.42), 2.4)
            zb = np.interp(a, [0, .55, .85, 1.12, 1.45, 1.9, 2.3, 3.15], [.60, .60, .50, .02, .12, -.35, -.62, -.70]).astype(np.float32) + .075 * np.sin(sa * 6.2 + .8) * (a < 1.)
            gr = np.clip((1.45 - z) / 1.0, 0, 1); d = d + (.022 * np.sin(sa * 12.4 + 2.5 * z) + .005 * np.sin(sa * 33 + 3 * z)) * gr
            return smax(d, (zb - z) * .75, .10) * hs
        add(f_cap, *hb(1.8 * hs), hair, res * .8, 'rambut')
    if not hj: add(lambda p: cap(p, V(0, .08, sz - .35), hc + V(0, .1, -.6), .36, .30), (-.8, -.7, sz - .8), (.8, .9, hc[2]), skin, res, 'leher')
    # ---- lengan & tangan
    for i, (S, j, e) in enumerate(arms):
        s = (-1, 1)[i]; u = nrm(e - j); n = V(*palm[i]) if palm[i] is not None else V(-s * .8, -.2, 0); n = nrm(n - (n @ u) * u); sd = np.cross(u, n) * -s  # n = arah telapak, sd = arah jempol
        g = grip[i]; hsz = 1.12
        def f_arm(p):
            d = np.full(p.shape[:-1], 9., np.float32) if c.get('long') else smin(cap(p, S + nrm(j - S) * .3, j, AR + .015, AR - .01), cap(p, j, e, AR - .01, AR - .035), .03)
            if c.get('long'): d = cap(p, e - u * .35, e, AR - .03)
            c0 = e + u * .16 * hsz; q = np.stack([(p - c0) @ u, (p - c0) @ n, (p - c0) @ sd], -1); hand = sup(q, V(0, 0, 0), (.235 * hsz, .125 * hsz, .20 * hsz), 2.3)
            curl = {'santai': .55, 'buka': .08, 'genggam': 1.55, 'tunjuk': 1.6, 'pipi': .15}[g]
            for k in range(4):
                b = c0 + u * .15 * hsz + sd * (.135 - .09 * k) * hsz; cu = curl if not (g == 'tunjuk' and k == 0) else 0; l = (.17, .19, .175, .14)[k] * hsz * (1.35 if g == 'tunjuk' and k == 0 else 1)
                d1 = u * math.cos(cu * .6) + n * math.sin(cu * .6); d2 = u * math.cos(cu * 1.5) + n * math.sin(cu * 1.5); m = b + d1 * l
                hand = smin(hand, np.minimum(cap(p, b, m, .062 * hsz), cap(p, m, m + d2 * l * .8, .06 * hsz, .052 * hsz)), .035)
            b = c0 - u * .06 + sd * .15 * hsz; tdir = nrm(u * .75 + sd * (.75 if g != 'genggam' else .25) + n * (.25 if g != 'genggam' else .9))
            hand = smin(hand, cap(p, b, b + tdir * .25 * hsz, .072 * hsz, .06 * hsz), .05)
            return smin(d, hand, .07)
        P = np.array([S, j, e, e + u * .8]); add(f_arm, P.min(0) - .5, P.max(0) + .5, skin, .02, 'lengan')
    # ---- kerah, dasi, sabuk
    front = lambda p, pts, off, k=.03: smax(smax(poly(p[..., 0], p[..., 2], pts), torso(p) - off, k), p[..., 1] + .05, .02)
    if not c.get('casual') and not hj:
        m2 = mat('kerah', '#FFFFFF', 'cloth', .8)
        for s in (-1, 1):
            pts = [(s * .36, sz + .30), (s * .05, sz - .16), (s * .30, sz - .52), (s * .66, sz - .12)]; add(lambda p: front(p, pts, .10), (-.9, -1.1, sz - .8), (.9, .1, sz + .5), m2, .018, 'kerah')
        add(lambda p: smax(np.abs(np.sqrt(p[..., 0] ** 2 + (p[..., 1] - .05) ** 2) - .42 - .25 * (sz + .2 - p[..., 2])) - .04, np.abs(p[..., 2] - sz - .13) - .16, .04), (-.8, -.8, sz - .3), (.8, .8, sz + .5), m2, .02, 'kerah')
    if c.get('tie'):
        m3 = mat('dasi', c['tie'], 'cloth', .7); y0 = 0 if not hj else 0
        if not hj: add(lambda p: front(p, [(-.16, sz - .1), (.16, sz - .1), (.10, sz - .42), (-.10, sz - .42)], .19, .06), (-.4, -1.2, sz - .7), (.4, .1, sz + .2), m3, .016, 'simpul')
        add(lambda p: front(p, [(-.09, sz - .38), (.09, sz - .38), (.21, sz - 1.92), (0, sz - 2.16), (-.21, sz - 1.92)], .12, .05), (-.4, -1.2, sz - 2.4), (.4, .1, sz - .2), m3, .018, 'dasi')
        if not hj: add(lambda p: front(p, [(.32, sz - .72), (.74, sz - .72), (.74, sz - .86), (.32, sz - .86)], .035, .02), (.2, -1.1, sz - 1), (.9, .1, sz - .6), mat('dasi', c['tie'], 'cloth', .7), .014, 'badge')
    if adult:
        for k in range(3):
            z = sz - 2.0 - k * .42; y = -.735 - .02 * k; add(lambda p: sup(p, V(.0, y, z), (.055, .03, .055)), (-.1, y - .1, z - .1), (.1, y + .1, z + .1), mat('kancing', '#D8CDB9'), .01, 'kancing')
    if c.get('boy'):
        add(lambda p: smax(torso(p, .05), np.abs(p[..., 2] - wz) - .11, .03), (-1.3, -1, wz - .3), (1.3, 1, wz + .3), dark, .022, 'sabuk')
        add(lambda p: box(p, V(0, -.73, wz), (.16, .05, .12), .03), (-.3, -.9, wz - .3), (.3, -.5, wz + .3), mat('gesper', '#C9B26A', rough=.3), .014, 'gesper')
    # ---- bawahan & kaki
    feet = feet or [(-.42, 0, .12), (.42, 0, .12)]; F = []
    for i, s in enumerate((-1, 1)):
        h = V(s * .42, 0, hz); k, e = ik(h, V(*feet[i]) + V(0, 0, .12), th, sh, (s * .04, -1, 0)); F.append((h, k, e))
    if c.get('boy'):
        def f_bot(p):
            d = smax(torso(p, .03), np.maximum(p[..., 2] - wz + .05, hz - .1 - p[..., 2]), .12)
            for h, k, e in F:
                if c.get('trousers'): l = smax(smin(cap(p, h, k, .46, .38), cap(p, k, e, .38, .36), .03), e[2] + .02 - p[..., 2], .05)
                else: u = nrm(k - h); l = smax(cap(p, h, h + u * 2.1, .47, .54), (p - h) @ u - 1.45, .05)
                d = smin(d, l, .10)
            return d
        zl = -.1 if c.get('trousers') else hz - 2.
        if legs or True: add(f_bot, (-1.5, -1.3, zl if legs else hz - 1), (1.5, 1.2, wz + .2), bott, res, 'celana')
    else:
        zt = hz + (.12 if adult else .36); zb = .38 if c.get('long') else hz - 1.55; w1 = 1.42 if c.get('long') else 1.38; pl = .015 if adult or c.get('casual') else .05
        def f_rok(p):
            t = np.clip((zt - p[..., 2]) / (zt - zb), 0, 1); tt = t ** .8; w = .90 + (w1 - .9) * tt; dp = .66 + (.98 - .66) * tt; a = np.arctan2(p[..., 0] / w, -p[..., 1] / dp)
            r = np.sqrt((p[..., 0] / w) ** 2 + (p[..., 1] / dp) ** 2); tri = np.abs(((a * 22 / (2 * math.pi)) % 1) - .5) * 2
            fold = pl * tri * np.clip(t * 6, 0, 1) if pl > .02 else .05 * np.sin(a * 6 + 1) * t
            return smax((r - 1) * dp * .9 + fold, np.maximum(p[..., 2] - zt, zb - p[..., 2]), .05)
        if not adult: add(lambda p: smax(torso(p, .045), np.abs(p[..., 2] - wz) - .13, .04), (-1.3, -1, wz - .3), (1.3, 1, wz + .3), bott, .022, 'ban')
        add(f_rok, (-1.8, -1.3, zb - .1 if legs else hz - 1), (1.8, 1.3, zt + .1), bott, res, 'rok')
    if legs:
        for i, (h, k, e) in enumerate(F):
            s = (-1, 1)[i]
            if not c.get('long') and not c.get('trousers'):
                add(lambda p: smin(cap(p, h, k, .25, .195), cap(p, k, e, .195, .17), .03), (e[0] - .8, -1, .5), (e[0] + .8, 1, hz - .5), skin, res, 'kaki')
                add(lambda p: smax(cap(p, k, e, .225, .20), np.maximum(p[..., 2] - 1.15, .1 - p[..., 2]), .04), (e[0] - .6, -1, 0), (e[0] + .6, 1, 1.4), mat('kaos-kaki', '#FFFFFF', 'cloth', .85), .02, 'kaos-kaki')
            def f_shoe(p):
                d = smin(sup(p, V(e[0] + s * .04, e[1] - .28, .17), (.27, .50, .20), 2.4), cap(p, e, e + V(0, .02, -.02), .24), .12); return smax(d, -p[..., 2] + .0, .03)
            add(f_shoe, (e[0] - .6, e[1] - 1, -.05), (e[0] + .7, e[1] + .6, .8), dark, .02, 'sepatu')
    # ---- transform akhir
    for o in out: o.scale = (scale,) * 3; o.rotation_euler = (0, 0, math.radians(rotz)); o.location = pos
    return out

# ---------- panggung ----------
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True); MAT.clear()
def stage(bg, floor_y=13., amb=.42, key=1.0, wall=True, floor=None):
    s = bpy.context.scene; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#FFFFFF'); w.node_tree.nodes['Background'].inputs[1].default_value = amb
    # sapuan cahaya lembut di dinding, terpisah dari cahaya tokoh
    if wall:
        l = bpy.data.lights.new('dinding', 'AREA'); l.size = 9; l.energy = 620 * key; o = bpy.data.objects.new('dinding', l); o.location = (4, floor_y - 7.5, 17); from mathutils import Vector
        o.rotation_euler = (Vector((2, floor_y, 10)) - Vector(o.location)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); l.spread = math.radians(140)
    if wall:  # latar mulus: lantai menyambung ke dinding
        pr = [(-14, 0)] + [(floor_y - 3 + 3 * math.sin(t), 3 - 3 * math.cos(t)) for t in np.linspace(0, math.pi / 2, 24)] + [(floor_y, 40)]; z0 = floor or 0
        v = [(x, y, z + z0) for y, z in pr for x in (-60, 60)]; f = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(pr) - 1)]
        me = bpy.data.meshes.new('latar'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(mat('latar', bg, rough=.95)); o = bpy.data.objects.new('latar', me); bpy.context.collection.objects.link(o)
    def area(loc, tgt, size, power, col='#FFFFFF', spread=180):
        l = bpy.data.lights.new('l', 'AREA'); l.size = size; l.energy = power; l.color = lin(col)[:3]; l.spread = math.radians(spread); o = bpy.data.objects.new('l', l); o.location = loc
        from mathutils import Vector; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    area((-9, -12, 15), (0, 0, 6), 6, 1180 * key, '#FFF6EC'); area((9, -14, 8), (0, 0, 7), 10, 330 * key, '#EAF2FF'); area((0, -20, 7), (0, 0, 7.5), 8, 200 * key, '#FFFFFF')
    for sx in (-1, 1): area((sx * 7, 4, 14), (0, 0, 7.5), 3, 420 * key, '#FFF8EE', 50)
def camera(loc, tgt, lens=70):
    from mathutils import Vector
    c = bpy.data.cameras.new('c'); c.lens = lens; c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; o = bpy.data.objects.new('c', c); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); bpy.context.scene.camera = o; return o
def render(path, w, h, spp=96, pct=100):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.cycles.adaptive_threshold = .03; s.cycles.denoiser = 'OPENIMAGEDENOISE'; s.cycles.max_bounces = 10
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, pct; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.filepath = path; bpy.ops.render.render(write_still=True)

# ---------- properti ----------
def cube(c, h, m, bev=.06, rot=(0, 0, 0), name='kotak'):
    bpy.ops.mesh.primitive_cube_add(size=2, location=c, rotation=[math.radians(a) for a in rot]); o = bpy.context.object; o.scale = h; bpy.ops.object.transform_apply(location=False, rotation=False)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 4; o.data.shade_smooth(); o.modifiers.new('n', 'WEIGHTED_NORMAL')
    o.data.materials.append(m); o.name = name; return o
def cyl(a, b, r1, m, r2=None, bev=.02, v=48):
    from mathutils import Vector
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r1, radius2=r1 if r2 is None else r2, depth=d.length, location=(a + b) / 2, rotation=d.to_track_quat('Z', 'Y').to_euler()); o = bpy.context.object
    if bev: x = o.modifiers.new('b', 'BEVEL'); x.width = bev; x.segments = 3; x.limit_method = 'ANGLE'
    o.data.shade_smooth(); o.modifiers.new('n', 'WEIGHTED_NORMAL'); o.data.materials.append(m); return o
def ball(c, r, m, sc=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=c); o = bpy.context.object; o.scale = sc; o.data.shade_smooth(); o.data.materials.append(m); return o
def text(t, c, size, m, rot=(90, 0, 0), align='CENTER', ext=.02):
    k = bpy.data.curves.new('t', 'FONT'); k.body = t; k.size = size; k.extrude = ext; k.align_x = align; k.align_y = 'CENTER'; p = '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
    k.font = bpy.data.fonts.load(p, check_existing=True); o = bpy.data.objects.new('t', k); o.location = c; o.rotation_euler = [math.radians(a) for a in rot]; k.materials.append(m); bpy.context.collection.objects.link(o); return o
def pencil(tip, d, L=1.5, r=.07):
    t, d = V(*tip), nrm(V(*d)); cyl(t + d * .22, t + d * L, r, mat('pensil', '#F39A1E', rough=.45), v=8); cyl(t, t + d * .24, .012, mat('kayu-pensil', '#F0D2A6'), r, 0)
    cyl(t, t + d * .07, .008, mat('hitam', '#1B1A1E'), .024, 0); cyl(t + d * L, t + d * (L + .16), r, mat('penghapus', '#F08FA0'), bev=.03)
def openbook(c, w, h, cover, rz=0, lines=7):
    """Buku terbuka rebah di atas meja, halaman melengkung ke punggung."""
    e = np.linspace(-1, 1, 41); R = np.array(Euler((0, 0, math.radians(rz))).to_matrix()); zf = lambda u: .05 + .17 * (abs(u) ** .5) * (1 - abs(u) ** 2.2) + .05 * (1 - abs(u))
    v, f = [], []
    for u in e:
        for s in (-1, 1): v += [tuple(R @ np.array([u * w, s * h, zf(u)]) + np.array(c)), tuple(R @ np.array([u * w, s * h, .02]) + np.array(c))]
    for i in range(40): a, b = 4 * i, 4 * (i + 1); f += [(a, b, b + 2, a + 2), (a, a + 1, b + 1, b), (a + 2, b + 2, b + 3, a + 3)]
    f += [(0, 2, 3, 1), (160, 161, 163, 162)]
    me = bpy.data.meshes.new('buku'); me.from_pydata(v, [], f); me.materials.append(mat('kertas', '#FFFDF8', rough=.8)); bpy.context.collection.objects.link(bpy.data.objects.new('buku', me))
    cube(tuple(c), (w * 1.05, h * 1.06, .03), mat('sampul' + cover, cover, rough=.5), .02, (0, 0, rz))
    ink = mat('garis', '#9DB7CC')
    for s in (-1, 1):
        for k in range(lines):
            y = h * (.74 - 1.48 * k / (lines - 1)); a = [R @ np.array([s * w * u, y, zf(u) + .006]) + np.array(c) for u in np.linspace(.16, .86 if k % 3 else .7, 9)]
            for p, q in zip(a[:-1], a[1:]): cyl(p, q, .009, ink, bev=0, v=6)
def dof(f, focus): c = bpy.context.scene.camera.data; c.dof.use_dof = True; c.dof.focus_distance = focus; c.dof.aperture_fstop = f
def project(p):
    from bpy_extras.object_utils import world_to_camera_view; from mathutils import Vector
    bpy.context.view_layer.update(); s = bpy.context.scene; q = world_to_camera_view(s, s.camera, Vector(p)); return [round(q.x * s.render.resolution_x), round((1 - q.y) * s.render.resolution_y)]
