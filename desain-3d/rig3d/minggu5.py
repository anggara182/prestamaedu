"""Adegan 3D post feed 4-10 Januari 2027. python minggu5.py <nama> [draft] -> ../aset3d/m5-<nama>.png (+ json titik label)."""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from rig import *
from mathutils import Vector
name = sys.argv[1]; draft = 'draft' in sys.argv; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'aset3d'); os.makedirs(OUT, exist_ok=True)
res = .05 if draft else .026; reset(); pts = {}; W, H = 1080, 1350
CO, CB, CC = '#F39A1E', '#2583CB', '#F7EFE1'
def tempel(objs, pos, scale, rotz):  # ikutkan benda ke tubuh tokoh
    for o in objs: o.scale = (scale,) * 3; o.rotation_euler = (0, 0, math.radians(rotz)); o.location = pos
def tas(warna, saku, pos, scale, rotz):  # ransel sekolah; koordinat tubuh anak
    m, k = mat('tas' + warna, warna, 'cloth', .7), mat('saku' + saku, saku, 'cloth', .7); o = []
    o.append(mesh(lambda p: smin(box(p, V(0, 1.05, 5.75), (.98, .42, 1.15), .34), cap(p, V(-.25, 1.0, 6.95), V(.25, 1.0, 6.95), .10), .06), (-1.3, .4, 4.3), (1.3, 1.8, 7.4), m, .03, 'tas'))
    for s in (-1, 1): o.append(mesh(lambda p: chain(p, [(s * .60, .75, 5.2), (s * .66, .74, 6.6), (s * .62, .35, 7.16), (s * .60, -.15, 7.20), (s * .58, -.58, 6.85), (s * .60, -.74, 6.3), (s * .70, -.66, 5.4), (s * .92, .1, 5.0)], .115), (-1.4, -1.1, 4.6), (1.4, 1.1, 7.6), k, .025, 'tali'))
    tempel([x for x in o if x], pos, scale, rotz)
def pin(c, warna, h=2.6, r=.62):
    c = V(*c); m = mat('pin' + warna, warna, rough=.3); mesh(lambda p: smin(np.linalg.norm(p - c - V(0, 0, h), axis=-1) - r, cap(p, c + V(0, 0, .1), c + V(0, 0, h - .2), .03, r * .72), .12), c + V(-1, -1, 0), c + V(1, 1, h + 1), m, .03, 'pin'); ball(tuple(c + V(0, -r * .82, h + .05)), r * .42, mat('putih', '#FFFFFF', rough=.3), (1, .5, 1))
def kursi_meja(D, a, b): cube((0, -2.3, D - .14), (9, 1.7, .14), mat('meja' + a, a, rough=.6), .06); cube((0, -3.8, D - 2.6), (9, .06, 2.4), mat('muka' + b, b, rough=.6), .02)

if name == 'halo':  # hari pertama semester dua
    stage(CO, 13, amb=.5, key=.95); s = .80
    A = ((-2.05, 0, .0), s, 10); B = ((2.0, -.3, 0), s, -9)
    build('dimas', *A, hands=[(-2.3, -.5, 8.75), (1.02, -.98, 5.95)], poles=[(-1, 0, -.6), (1, .2, -.6)], grip=('buka', 'genggam'), palm=((0, -1, 0), (-.5, .6, 0)), head=(-3, -5, 6), feet=[(-.40, -.55, .12), (.42, .85, .38)], res=res); tas('#1F7FC4', '#0F4E86', *A)
    build('nisa', *B, hands=[(-1.02, -.98, 5.95), (2.3, -.5, 8.7)], poles=[(-1, .2, -.6), (1, 0, -.6)], grip=('genggam', 'buka'), palm=((.5, .6, 0), (0, -1, 0)), head=(-2, 5, -6), feet=[(-.42, .8, .36), (.40, -.28, .12)], res=res); tas('#E5544B', '#B8282C', *B)
    camera((0, -30, 7.6), (0, 0, 6.35), 92)
if name.startswith('peta'):  # rapor terbuka jadi peta; peta0 = sampul, peta1..3 = dekat pin
    n = int(name[4]); stage(CC, 16, amb=.6, key=.74); pg = mat('halaman', '#FBF3E2', rough=.9); gr = mat('garis-tabel', '#C9DCEB', rough=.9)
    cube((0, 0, .10), (6.3, 4.5, .10), mat('sampul-rapor', '#1F7FC4', rough=.5), .08)
    for sx in (-1, 1): mesh(lambda p: box(p, V(sx * 3.05, 0, .30 + 0), (3.0, 4.25, .16), .06) - .10 * np.exp(-((p[..., 0] - sx * .9) / .9) ** 2) * (np.abs(p[..., 0]) < 3.2), (sx * 3.05 - 3.2, -4.5, .05), (sx * 3.05 + 3.2, 4.5, .85), pg, .06, 'halaman')
    Z = .47; naik = lambda x: .13 * math.exp(-((abs(x) - .9) / .9) ** 2)
    for sx in (-1, 1):
        for y in np.linspace(-3.6, 3.0, 9): cube((sx * 3.3, y, Z), (2.35, .022, .008), gr, 0)
        for x in (.95, 3.9, 5.65): cube((sx * x, -.3, Z), (.022, 3.3, .008), gr, 0)
    text('RAPOR', (-2.35, 3.55, Z + .06), .72, mat('judul-r', '#0F4E86', rough=.6), (0, 0, 0))
    J = [(-4.7, -3.2), (-3.6, -2.0), (-4.2, -.4), (-2.6, .9), (-.9, .2), (.6, -1.4), (2.4, -1.9), (3.9, -.6), (3.1, 1.0), (4.3, 2.4)]
    def jalur(t):  # catmull-rom
        t = min(t, len(J) - 1.001); i = int(t); u = t - i; P = [np.array(J[max(0, min(len(J) - 1, i + k))]) for k in (-1, 0, 1, 2)]
        return .5 * ((2 * P[1]) + (-P[0] + P[2]) * u + (2 * P[0] - 5 * P[1] + 4 * P[2] - P[3]) * u * u + (-P[0] + 3 * P[1] - 3 * P[2] + P[3]) * u ** 3)
    od = mat('jejak', '#F39A1E', rough=.5)
    for t in np.arange(0, len(J) - 1.05, .23): q = jalur(t); cyl((q[0], q[1], Z + naik(q[0]) - .04), (q[0], q[1], Z + naik(q[0]) + .07), .15, od, bev=.03, v=24)
    PN = [(-4.0, .2), (.1, -.35), (4.6, -.9)]; C = ['#1F7FC4', '#2EA872', '#E5544B']
    for q, c in zip(PN, C): pin((q[0], q[1], Z), c)
    fx, fy_ = 4.55, 2.9; cyl((fx, fy_, Z), (fx, fy_, Z + 3.0), .06, mat('tiang', '#0F4E86', rough=.4)); fl = mesh(lambda p: smax(np.abs(p[..., 1] - fy_ - .12 * np.sin((p[..., 0] - fx) * 3)) - .03, poly(p[..., 0], p[..., 2], [(fx, Z + 3.0), (fx + 1.5, Z + 2.55), (fx, Z + 2.05)]), .02), (fx - .1, fy_ - .5, Z + 1.8), (fx + 1.7, fy_ + .5, Z + 3.2), mat('bendera', '#F39A1E', 'cloth', .6), .02, 'bendera')
    k = .30; di = [((-4.9, -3.0), 20), ((-2.75, -.75), -14), ((1.55, -1.3), -14), ((3.05, -1.75), 14)][n]
    pose = [dict(hands=[(-1.3, -.35, 4.4), (2.1, -.9, 8.6)], poles=[(-.5, 1, -.3), (1, 0, -.6)], grip=('santai', 'tunjuk'), palm=(None, (0, -1, 0)), head=(-8, 0, 16), gaze=(.5, .4)),
            dict(hands=[(-2.3, -.6, 7.4), (1.3, -.4, 4.4)], poles=[(-1, 0, -.6), (.5, 1, -.3)], grip=('tunjuk', 'santai'), palm=((0, -1, .4), None), head=(-6, -6, -18), gaze=(-.5, .5)),
            dict(hands=[(-2.2, -.4, 8.8), (2.2, -.4, 8.8)], poles=[(-1, 0, -.6), (1, 0, -.6)], grip=('buka', 'buka'), palm=((0, -1, 0), (0, -1, 0)), head=(-6, 5, -10), gaze=(-.3, .4)),
            dict(hands=[(.10, -1.5, 5.5), (2.25, -.7, 7.3)], poles=[(-1, .2, -.6), (1, 0, -.6)], grip=('santai', 'tunjuk'), palm=((0, 1, 0), (0, -1, .4)), head=(-5, 5, 16), gaze=(.5, .4), mouth='smile')][n]
    build('aisyah', (di[0][0], di[0][1], Z), k, di[1], res=res * 1.6, **pose)
    if n == 0: camera((0, -22.5, 25), (0, 0, 2.25), 78)
    else: q = PN[n - 1]; cx = (q[0] + di[0][0]) / 2; camera((cx + (-1.0, .4, .8)[n - 1], q[1] - 15, 6.9), (cx, q[1], 2.15), 78); dof(.35, 15.4)
if name.startswith('kubus'):  # tumpukan kubus 3x3, tinggi kolom (belakang -> depan): total 18
    T = [[3, 3, 2], [3, 2, 1], [2, 1, 1]]; e = 1.45; bg = CB if name == 'kubus-soal' else CO; stage(bg, 15, amb=.5, key=.92)
    lap = ['#1F7FC4', '#F7E2B8', '#E5544B']; gap = 1.55 if name == 'kubus-lapis' else 0
    for r in range(3):
        for c in range(3):
            for z in range(T[r][c]):
                w = ('#F6C64B' if (r + c + z) % 2 else '#F39A1E') if name == 'kubus-soal' else lap[z]
                cube(((c - 1) * e, (1 - r) * e, (z + .5) * e + z * gap), (e / 2 - .018,) * 3, mat('k' + w, w, rough=.45), .09)
            if name == 'kubus-atas': n = T[r][c]; text(str(n), ((c - 1) * e, (1 - r) * e, n * e + .02), .95, mat('angka-gelap', '#0B2E52', rough=.5) if n == 2 else mat('teks', '#FFFFFF', rough=.5), (0, 0, 0), ext=.03)
    if name == 'kubus-soal':
        build('tari', (4.1, 2.1, 0), .50, -30, hands=[(-.95, -1.0, 4.85), (.40, -1.18, 6.98)], poles=[(-.8, .1, -.6), (.8, -.5, -1)], grip=('santai', 'pipi'), palm=((0, 1, 0), (-.4, .9, 0)), head=(5, 5, -14), gaze=(-.6, -.4), mouth='smile', res=res * 1.3)
        camera((8.5, -21, 12.5), (1.15, .2, 3.55), 75)
    if name == 'kubus-buka': camera((8.5, -21, 12.5), (.0, 0, 3.3), 84)
    if name == 'kubus-lapis': camera((8.0, -22, 10.5), (0, 0, 4.2), 71); pts = {f'L{z}': (e * 1.5, -e * 1.5 if z == 0 else (-.5 * e if z == 1 else .5 * e), (z + .5) * e + z * gap) for z in range(3)}; pts['L1'] = (e * 1.5, e * .5, 1.5 * e + gap); pts['L2'] = (e * .5, e * .5, 2.5 * e + 2 * gap)
    if name == 'kubus-atas': camera((0, -8.2, 21), (0, 1.25, 1.4), 91); pts = {f'B{r}': (e * 1.5, (1 - r) * e, T[r][2] * e) for r in range(3)}
    if name == 'kubus-jawab':
        build('tari', (3.75, .4, 0), .56, -14, hands=[(-2.35, -.4, 8.9), (2.35, -.4, 8.9)], poles=[(-1, 0, -.6), (1, 0, -.6)], grip=('buka', 'buka'), palm=((0, -1, 0), (0, -1, 0)), head=(-5, 5, -4), res=res * 1.2)
        camera((5.5, -23, 9.5), (1.35, 0, 3.25), 76)
if name == 'kalender':
    stage(CC, 13, amb=.6, key=.80); wh = mat('kertas', '#FFFDF8', rough=.75); bl = mat('kop', '#1F7FC4', rough=.45); dk = mat('teks-g', '#0B2E52', rough=.5); r = (-9, 0, -10); E = Euler([math.radians(a) for a in r]).to_matrix(); c = V(-.2, 0, 3.05); at = lambda x, z, y=0.: tuple(c + V(*(E @ Vector((x, y, z)))))
    for i in range(4): cube(at(.02 * i, -.02 * i, .06 * i), (2.75, .03, 2.75), wh, .02, r)
    cube(at(0, 1.98, -.06), (2.75, .06, .80), bl, .04, r); text('JANUARI', at(0, 1.92, -.14), .82, mat('teks', '#FFFFFF', rough=.5), (90 + r[0], 0, r[2])); text('6', at(-.05, -.62, -.08), 3.9, mat('angka-o', '#F08A12', rough=.4), (90 + r[0], 0, r[2]), ext=.10)
    cube(at(0, -2.72, .75), (2.95, .95, .10), mat('alas', '#0F4E86', rough=.5), .06, (0, 0, r[2])); cube(at(0, -.2, 1.25), (2.75, .05, 2.7), mat('sandaran', '#0F4E86', rough=.5), .04, (12, 0, r[2]))
    for i in range(7):
        x = -2.2 + i * .733; pt = [at(x, 2.55 + .42 * math.sin(a), .18 - .40 * math.cos(a)) for a in np.linspace(0, 2 * math.pi, 17)]; mesh(lambda p: chain(p, pt, .055), V(*np.min(pt, axis=0)) - .1, V(*np.max(pt, axis=0)) + .1, mat('cincin', '#0B2E52', rough=.25), .02, 'cincin')
    pencil((3.0, -2.2, .12), (.75, .62, .10), 3.4, .16); openbook((-4.1, -.2, .05), 1.15, .9, '#F39A1E', 24); camera((0, -26, 8.0), (.1, 0, 4.0), 92)
if name == 'jejak':  # mengukur kamar dengan langkah kaki dan meteran; 5 unit = 1 m
    stage(CC, 17, amb=.6, key=.78); ku = mat('meteran', '#F6C64B', rough=.5); dk = mat('teks-g', '#0B2E52', rough=.5)
    cube((-.2, -3.0, .04), (6.2, .62, .04), ku, .01)
    for i in range(1, 25): x = -6.4 + i * .5; h = .42 if i % 10 == 0 else (.28 if i % 5 == 0 else .18); cube((x, -3.60 + h, .085), (.03, h, .006), dk, 0)
    for i in (1, 2): text(f'{i} m', (-6.4 + 5 * i - .62, -2.80, .09), .62, dk, (0, 0, 0))
    gu = mat('gulungan', '#1F7FC4', rough=.35); cyl((6.0, -3.72, .95), (6.0, -2.28, .95), .95, gu, bev=.12); cyl((6.0, -3.80, .95), (6.0, -3.70, .95), .48, mat('putih', '#FFFFFF', rough=.3), bev=.03)
    te = mat('tapak', '#5CA9E0', rough=.8)
    for i in range(5):
        x = -5.6 + i * 1.42; y = -.75 + (.46 if i % 2 else -.46)
        for dx, rx, ry in ((.24, .42, .29), (-.46, .24, .23)): mesh(lambda p: smax(sup(p, V(x + dx, y, .0), (rx, ry, .09), 2.3), -p[..., 2], .01), (x - .9, y - .5, -.02), (x + .9, y + .5, .2), te, .02, 'tapak')
    build('zahra', (2.6, -.75, 0), .74, 38, hands=[(-2.75, -.2, 6.9), (2.75, -.2, 6.7)], poles=[(-1, 0, -.4), (1, 0, -.4)], grip=('buka', 'buka'), palm=((0, 0, -1), (0, 0, -1)), head=(6, 5, -34), gaze=(-.2, -.3), feet=[(-.38, -.75, .12), (.38, .45, .12)], res=res)
    camera((-.5, -25, 20.5), (.0, .35, 4.25), 76)
if name == 'planet':  # delapan planet, 100 px = 1 unit
    stage('#0B2E52', 9, amb=.35, key=.62); C = [(-3.75, 7.15), (-1.25, 7.15), (1.25, 7.15), (3.75, 7.15), (-3.75, 3.55), (-1.25, 3.55), (1.25, 3.55), (3.75, 3.55)]; R = [.62, .84, .88, .72, 1.16, .78, .98, .94]
    col = ['#A79C94', '#EBC57A', '#2F86D6', '#D9623A', '#D9A574', '#E6C98C', '#8FD8DF', '#3E63D8']
    for i, ((x, z), r, k) in enumerate(zip(C, R, col)):
        m = mat('planet%d' % i, k, rough=.55); N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; tc = N.new('ShaderNodeTexCoord'); rp = N.new('ShaderNodeValToRGB'); e_ = rp.color_ramp.elements
        if i in (4, 5, 1, 7):  # pita awan
            mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.25, .25, 1); L.new(tc.outputs['Object'], mp.inputs['Vector']); w = N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = {4: 5.2, 5: 4.6, 1: 2.4, 7: 2.0}[i] / r; w.inputs['Detail'].default_value = 2; L.new(mp.outputs['Vector'], w.inputs['Vector'])
            c2 = {4: ('#B5703F', '#F3DFC0'), 5: ('#CFA763', '#F7E7BD'), 1: ('#D9A552', '#F6DDA0'), 7: ('#2C4DBE', '#6C93F0')}[i]
        else:
            w = N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = {0: 3.4, 2: 1.9, 3: 2.4, 6: .6}[i] / r; w.inputs['Detail'].default_value = 5; L.new(tc.outputs['Object'], w.inputs['Vector']); c2 = {0: ('#7E746E', '#C6BCB2'), 2: ('#2F86D6', '#57B45C'), 3: ('#B4472A', '#EE8A56'), 6: ('#7CCBD6', '#A9E6E8')}[i]
        e_[0].color, e_[1].color = lin(c2[0]), lin(c2[1]); e_[0].position, e_[1].position = (.50, .54) if i == 2 else (.36, .62); L.new(w.outputs['Fac'], rp.inputs['Fac']); L.new(rp.outputs['Color'], b.inputs['Base Color'])
        o = ball((x, 0, z), r, m); o.rotation_euler = (math.radians(12), math.radians(-14), math.radians(40 * i))
        if i == 5:
            for a, q, c3 in ((1.28, .20, '#E9D3A2'), (1.66, .12, '#C9A768')): g = mesh(lambda p: smax(np.abs(np.sqrt(p[..., 0] ** 2 + p[..., 1] ** 2) - a * r) - q * r, np.abs(p[..., 2]) - .02, .015), (-2.0 * r, -2.0 * r, -.1), (2.0 * r, 2.0 * r, .1), mat('cincin' + c3, c3, rough=.5), .02, 'cincin'); g.location = (x, 0, z); g.rotation_euler = (math.radians(-18), math.radians(-14), 0)
    st = mat('bintang', '#FFFFFF'); st.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 1, 1, 1); st.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.6
    import random; random.seed(7)
    kosong = [(60, 840, 40, 500), (0, 1080, 520, 840), (0, 1080, 870, 1230), (230, 850, 1250, 1320)]  # daerah planet dan tulisan (px)
    for _ in range(150):
        x, z = random.uniform(-5.4, 5.4), random.uniform(0, 13.5); u, v = 540 + 100 * x, 1350 - 100 * z
        if not any(a < u < b and c < v < d for a, b, c, d in kosong): ball((x, 6, z), random.choice([.02, .03, .045]), st)
    camera((0, -30, 6.75), (0, 0, 6.75)); k = bpy.context.scene.camera.data; k.type = 'ORTHO'; k.ortho_scale = 10.8
if name == 'les':  # satu tentor, satu murid; petak lebar
    W, H = 1160, 930; stage('#DDECF8', 9, amb=.5, key=.92); D = 4.75; kursi_meja(D, '#D9A56B', '#B57B45')
    build('laila', (-1.75, .15, -.35), .94, 10, hands=[(-1.25, -1.75, 5.55), (1.75, -1.85, 5.75)], poles=[(-1, .1, -.5), (.6, .4, -.8)], grip=('santai', 'tunjuk'), palm=((0, 0, -1), (0, 0, -1)), head=(7, 5, 20), gaze=(.6, -.5), legs=False, res=res)
    build('nisa', (1.75, 0, .50), .86, -6, hands=[(-1.2, -1.85, 5.15), (.85, -1.75, 5.2)], poles=[(-1, .2, -.4), (1, .2, -.4)], grip=('santai', 'genggam'), palm=((0, 0, -1), (-.6, 0, -.8)), head=(9, -5, -12), gaze=(-.4, -.7), mouth='smile', legs=False, res=res)
    openbook((.75, -2.55, D), 1.35, .74, '#F39A1E', 3); pencil((2.02, -2.35, D + .20), (.30, .22, .82), 1.35)
    for i, (w, c) in enumerate([(1.0, '#0F4E86'), (.9, '#E5544B'), (.95, '#2EA872')]): cube((-4.25, -1.9, D + .16 + i * .3), (w * .8, .55, .14), mat('b' + c, c, rough=.55), .04, (0, 0, 5 - 6 * i))
    gl = mat('air-globe', '#2F86D6', rough=.3); cyl((4.05, -1.7, D), (4.05, -1.7, D + .12), .55, mat('kaki-globe', '#F39A1E', rough=.4), bev=.05); cyl((4.05, -1.7, D + .1), (4.05, -1.7, D + .6), .07, mat('kaki-globe', '#F39A1E', rough=.4)); N, L = gl.node_tree.nodes, gl.node_tree.links
    w = N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = 1.9; rp = N.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position, rp.color_ramp.elements[1].position = .50, .53; rp.color_ramp.elements[0].color, rp.color_ramp.elements[1].color = lin('#2F86D6'), lin('#57B45C'); t = N.new('ShaderNodeTexCoord'); L.new(t.outputs['Object'], w.inputs['Vector']); L.new(w.outputs['Fac'], rp.inputs['Fac']); L.new(rp.outputs['Color'], N['Principled BSDF'].inputs['Base Color']); ball((4.05, -1.7, D + 1.4), .82, gl)
    camera((0, -24, 9.3), (-.1, 0, 7.3), 82); dof(.8, 23)
if name == 'lompat':  # minggu pertama selesai
    stage(CO, 13, amb=.5, key=.95); up = dict(poles=[(-1, 0, -.6), (1, 0, -.6)], grip=('buka', 'buka'), palm=((0, -1, 0), (0, -1, 0)))
    build('aisyah', (-3.35, .2, .75), .70, 12, hands=[(-2.2, -.4, 8.9), (2.2, -.4, 8.7)], head=(-6, -6, 8), feet=[(-.36, -.25, .10), (.40, .35, .24)], res=res, **up)
    build('fajar', (0, -.3, 1.35), .78, 0, hands=[(-2.2, -.4, 9.0), (2.2, -.4, 9.0)], head=(-7, 4, -4), feet=[(-1.25, .1, .42), (1.20, -.1, .30)], res=res, **up)
    build('tari', (3.35, .2, .80), .72, -12, hands=[(-2.2, -.4, 8.8), (2.25, -.4, 8.9)], head=(-5, 6, -8), feet=[(-1.15, 0, .35), (1.10, .1, .45)], res=res, **up)
    camera((0, -32, 9.8), (0, 0, 7.3), 88)
s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = W, H; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('T', 4)); s.render.image_settings.color_mode = 'RGB'
if pts: json.dump({k: project(v) for k, v in pts.items()}, open(f'{OUT}/m5-{name}.json', 'w'))
render(f'/tmp/w/m5-{name}.png' if draft else f'{OUT}/m5-{name}.png', W, H, 14 if draft else 40, 45 if draft else 100)
