"""Adegan 3D untuk post. python adegan.py <nama> [draft]  -> ../aset3d/<nama>.png (+ json titik proyeksi untuk label)."""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from rig import *
name = sys.argv[1]; draft = 'draft' in sys.argv; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'aset3d'); os.makedirs(OUT, exist_ok=True)
res = .05 if draft else .026; reset(); pts = {}; W, H = 1080, 1350
wood = mat('kayu', '#C98F5A', 'cloth', .6); woodd = mat('kayu-tua', '#A86F40', rough=.6)
BOOKS = ['#F39A1E', '#1F7FC4', '#E5544B', '#2EA872', '#F6C64B', '#7C6BC4', '#0F4E86']
def shelf(x, y, z, n, w=3.4):
    cube((x, y, z), (w / 2, .5, .08), wood, .03); u = x - w / 2 + .25
    for i in range(n): h = .55 + .13 * ((i * 7) % 4); t = .13 + .03 * (i % 3); cube((u + t, y, z + .08 + h), (t, .38, h), mat('b' + str(i % 7), BOOKS[i % 7], rough=.6), .03); u += 2 * t + .03
def desk(z, y0=-3.5, y1=-.72, w=9): cube((0, (y0 + y1) / 2, z - .14), (w, (y1 - y0) / 2, .14), wood, .06); cube((0, y0 + .25, z - 2.3), (w, .06, 2.1), woodd, .02)

if name == 'layanan':  # tentor + murid di meja belajar, malam hari
    stage('#2583CB', 7, amb=.42, key=1.0); D = 5.; desk(D)
    build('dinda', (-1.85, 0, 0), 1., 6, hands=[(-1.0, -1.55, 5.22), (1.75, -1.75, 5.35)], poles=[(-1, .1, -.5), (.6, .4, -.8)], grip=('santai', 'tunjuk'), palm=((0, 0, -1), (0, 0, -1)), head=(9, 5, 20), gaze=(.5, -.6), legs=False, res=res)
    build('dimas', (1.45, -.1, .83), .85, -4, hands=[(-.42, -1.75, 5.2), (.95, -1.65, 5.15)], poles=[(-1, .2, -.4), (1, .2, -.4)], grip=('genggam', 'santai'), palm=((.6, 0, -.8), (0, 0, -1)), head=(11, -5, -8), gaze=(-.4, -.7), legs=False, res=res)
    openbook((.62, -2.25, D), 1.15, .72, '#1F7FC4', 4); pencil((.70, -2.12, D + .22), (.22, .30, .8), 1.35)
    for i, (w, c) in enumerate([(1.0, '#0F4E86'), (.9, '#F39A1E'), (.95, '#2EA872')]): cube((-3.6, -1.75, D + .16 + i * .3), (w * .8, .55, .14), mat('b' + c, c, rough=.55), .04, (0, 0, 5 - 6 * i))
    lm = mat('lampu', '#F39A1E', rough=.35); cyl((3.55, -1.3, D), (3.55, -1.3, D + .12), .5, lm, bev=.05); cyl((3.55, -1.3, D + .1), (3.95, -1.1, D + 1.5), .06, lm); cyl((3.95, -1.1, D + 1.5), (3.35, -1.4, D + 2.5), .06, lm); cyl((3.45, -1.35, D + 2.6), (2.95, -1.65, D + 2.05), .16, lm, .5, .03)
    shelf(-3.3, 6.2, 9.0, 11, 4.2); cube((3.4, 6.7, 9.3), (1.7, .08, 1.9), mat('langit', '#0B2E52', rough=.9), .02)
    fr = mat('kusen', '#F4EEE2', rough=.6)
    for x, z, a, b in [(3.4, 11.2, 1.85, .11), (3.4, 7.4, 1.95, .13), (1.65, 9.3, .11, 1.9), (5.15, 9.3, .11, 1.9), (3.4, 9.3, .07, 1.9)]: cube((x, 6.5, z), (a, .16, b), fr, .03)
    mo = mat('bulan', '#FFE2A0'); mo.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin('#FFD98A'); mo.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.; ball((4.3, 6.5, 10.2), .42, mo)
    camera((0, -24, 9.5), (0, 0, 8.75), 97); dof(.22, 22.6)
if name == 'wajar':  # Tari bertopang dagu, latar oranye
    stage('#F39A1E', 9, amb=.5, key=.95); D = 5.55; cube((0, -2.2, D - .14), (9, 1.6, .14), mat('meja-o', '#F6AE45', rough=.6), .06); cube((0, -3.6, D - 2.4), (9, .06, 2.2), mat('meja-o2', '#E88B12', rough=.6), .02)
    build('tari', (1.5, 0, 0), 1., -10, hands=[(-.95, -1.95, 5.85), (.98, -.98, 7.12)], poles=[(-1, .3, -.4), (.35, -.7, -1)], grip=('genggam', 'pipi'), palm=((.6, 0, -.8), (-.8, .6, 0)), head=(-2, 10, -6), headoff=(.1, -.15, -.1), gaze=(-.35, .5), mouth='smile', legs=False, res=res)
    openbook((-.1, -2.75, D), 1.35, .62, '#1F7FC4', 5); pencil((.2, -2.5, D + .22), (.1, .35, .8), 1.45)
    camera((0, -24, 9.4), (0, 0, 8.75), 108); dof(.5, 23)
if name == 'kebun':  # kebun 12 x 8 m, kolam 3 x 3 m, skala 1 m = 0.5
    stage('#F7EFE1', 16, amb=.55, key=.95); k = .5; g = mat('rumput', '#7CC26B', 'cloth', .9); so = mat('tanah', '#8A5A38', 'cloth', .9)
    cube((0, 0, .22), (6 * k + .18, 4 * k + .18, .22), so, .06); cube((0, 0, .45), (6 * k, 4 * k, .06), g, .04)
    cube((0, 0, .53), (1.5 * k + .10, 1.5 * k + .10, .06), mat('bibir-kolam', '#F1E6D2', rough=.6), .03); wa = mat('air', '#3BA3E8', rough=.06); cube((0, 0, .56), (1.5 * k, 1.5 * k, .05), wa, .02)
    import random; random.seed(4); da = mat('daun', '#3E9B4F', 'cloth', .8); da2 = mat('daun2', '#57B45C', 'cloth', .8)
    for x in np.arange(-2.6, 2.7, .52):
        for y in np.arange(-1.6, 1.7, .52):
            if abs(x) < 1.12 and abs(y) < 1.12: continue
            r = .15 + random.random() * .05; ball((x, y, .5 + r * .8), r, da if random.random() < .5 else da2, (1, 1, 1.05))
            if random.random() < .33: ball((x + .07, y - .12, .5 + r * 1.5), .055, mat('bunga', '#F39A1E')) if random.random() < .6 else ball((x, y - .13, .5 + r * 1.4), .05, mat('bunga2', '#E5544B'))
    build('dimas', (2.15, 3.0, 0), .52, -14, hands=[(-1.35, -.2, 4.75), (.36, -1.12, 7.0)], poles=[(-1, .4, -.2), (.6, -.4, -1)], grip=('santai', 'pipi'), palm=((.6, .6, 0), (-.3, .9, 0)), head=(8, 5, -8), gaze=(-.5, -.6), mouth='smile', res=res * 1.25)
    camera((-2.6, -23, 12.0), (0, .3, 2.05), 108)
    pts = {'A': (-3.1, -2.1, .3), 'B': (3.1, -2.1, .3), 'C': (3.1, 2.1, .3), 'kolam': (0, 0, .62), 'k1': (-.75, -.8, .6), 'k2': (.75, -.8, .6)}
if name == 'langkah':  # empat buku = empat langkah
    stage('#2583CB', 14, amb=.48, key=.86); z = 0; wh = mat('teks', '#FFFFFF', rough=.5); pg = mat('hal', '#FBF4E6', rough=.9)
    for i, (w, col, t) in enumerate([(9.0, '#F39A1E', 'Baca sekilas'), (7.6, '#E5544B', 'Catat 3 poin'), (6.2, '#2EA872', '5 soal latihan'), (4.8, '#F6C64B', 'Jelaskan ulang')]):
        h = .56; m = mat('buku' + col, col, rough=.5); L = -4.5 + (.05, -.08, .06, -.03)[i]; cx = L + w / 2
        for zz in (z + .05, z + 2 * h - .05): cube((cx, 0, zz), (w / 2, 1.5, .06), m, .03)
        cube((cx, -1.45, z + h), (w / 2, .1, h), m, .06); cube((cx, .1, z + h), (w / 2 - .12, 1.35, h - .1), pg, .02)
        dk = mat('teks-g', '#0B2E52', rough=.5) if i in (0, 3) else wh
        text(str(i + 1), (L + .55, -1.57, z + h), .82, dk); text(t, (L + 1.1, -1.57, z + h + .02), .56, dk, align='LEFT'); z += 2 * h
    build('aisyah', (-1.15, .1, z), .44, 14, hands=[(-1.85, -.5, 9.3), (.28, -1.38, 5.75)], poles=[(-1, 0, -.6), (1, .1, -.6)], grip=('buka', 'santai'), palm=((0, -1, 0), (-1, .2, 0)), head=(4, -6, 6), res=res * 1.4)
    cube((-1.15 + .16, -.40, z + 5.95 * .44), (.30, .07, .40), mat('buku-peluk', '#F39A1E', rough=.5), .03, (0, -8, 14))
    camera((3.2, -30, 9.6), (.12, 0, 6.7), 88)
if name == 'cover':  # cover Reels Bahas Soal: Dimas berpikir + balok operasi hitung
    H = 1920; stage('#2583CB', 9, amb=.45, key=1.0); D = 4.75; cube((0, -2.3, D - .14), (9, 1.7, .14), mat('meja-b', '#2D8AD0', rough=.6), .06); cube((0, -3.8, D - 2.6), (9, .06, 2.4), mat('meja-b2', '#175F98', rough=.6), .02)
    build('dimas', (.2, 0, 0), 1., 4, hands=[(-.95, -1.55, 5.0), (.44, -1.12, 7.05)], poles=[(-1, .3, -.4), (.8, -.5, -1)], grip=('santai', 'pipi'), palm=((0, 0, -1), (-.4, .9, 0)), head=(-3, 6, -10), headoff=(0, -.2, -.05), gaze=(-.5, .8), mouth='smirk', brow=.25, legs=False, res=res)
    for x, y, r, c, t in [(-2.1, -2.6, 12, '#F39A1E', '−'), (-.72, -3.0, -8, '#FBF4E6', '×'), (.66, -2.8, 7, '#E5544B', '+'), (2.0, -2.6, -14, '#F6C64B', '÷')]:
        cube((x, y, D + .52), (.52, .52, .52), mat('balok' + c, c, rough=.5), .12, (0, 0, r)); a = math.radians(r); text(t, (x + .535 * math.sin(a), y - .535 * math.cos(a), D + .54), 1.05, mat('teks-g', '#0B2E52', rough=.5), (90, 0, r))
    camera((0, -24, 9.7), (0, 0, 9.35), 116); dof(.5, 23)
if name == 'kenalan':  # lembar tokoh
    W, H = 2000, 1125; stage('#F3EBDD', 13, amb=.5, key=1.1); r2 = res * 1.3
    build('laila', (-7.7, 0, 0), .98, 10, hands=[(-2.4, -.4, 9.6), (1.7, -.35, 3.9)], poles=[(-1, 0, -.6), (.5, 1, -.3)], grip=('buka', 'santai'), palm=((0, -1, 0), None), res=r2)
    build('nisa', (-4.1, 0, 0), .78, 8, res=r2); build('dimas', (-1.0, 0, 0), .78, 4, hands=[(-1.2, -.35, 4.4), (.44, -1.12, 7.05)], poles=[(-.5, 1, -.3), (.8, -.5, -1)], grip=('santai', 'pipi'), palm=(None, (-.4, .9, 0)), mouth='smile', gaze=(-.4, .7), res=r2)
    build('aisyah', (2.1, 0, 0), .78, -6, res=r2); build('zahra', (5.2, 0, 0), .78, -12, hands=[(-1.3, -.35, 4.4), (2.15, -.4, 8.9)], poles=[(-.5, 1, -.3), (1, 0, -.6)], grip=('santai', 'buka'), palm=(None, (0, -1, 0)), res=r2); build('fajar', (8.6, 0, 0), .92, -16, mouth='smirk', res=r2)
    camera((0, -44, 7.4), (0, 0, 5.25), 70)
if name.startswith('stiker'):  # tokoh latar transparan untuk bingkai foto organik
    W, H = 760, 900; stage('#FFFFFF', 13, amb=.6, key=.95, wall=False); bpy.context.scene.render.film_transparent = True
    if name == 'stiker-dimas': build('dimas', (0, 0, 0), 1., -8, hands=[(-2.55, -.6, 8.45), (1.35, -.35, 4.45)], poles=[(-1, .2, -.8), (.55, 1, -.3)], grip=('tunjuk', 'santai'), palm=((.3, -1, 0), None), head=(-3, -5, -12), gaze=(-.6, .4), legs=False, res=res)
    if name == 'stiker-aisyah': build('aisyah', (0, 0, 0), 1., -6, hands=[(-2.45, -.5, 8.75), (.35, -1.1, 5.6)], poles=[(-1, 0, -.7), (1, .3, -.4)], grip=('buka', 'santai'), palm=((0, -1, 0), (0, 1, 0)), head=(0, -6, -8), gaze=(-.2, .1), legs=False, res=res)
    if name == 'stiker-tari': build('tari', (0, 0, 0), 1., -4, hands=[(-2.6, -.4, 8.95), (2.6, -.4, 8.95)], poles=[(-1, 0, -.6), (1, 0, -.6)], grip=('buka', 'buka'), palm=((0, -1, 0), (0, -1, 0)), head=(-4, 4, -6), legs=False, res=res)
    camera((0, -26, 7.9), (-.1, 0, 7.55), 124)
if name in ('minpres', 'evaluasi'):  # tokoh latar transparan untuk template konsultasi dan evaluasi
    W, H = 820, 900; stage('#FFFFFF', 13, amb=.6, key=.9, wall=False); bpy.context.scene.render.film_transparent = True; wh = mat('kertas', '#FFFDF8', rough=.7); from mathutils import Vector
    if name == 'minpres':  # Kak Dinda sebagai minpres: HP di tangan, balon chat di samping
        build('dinda', (.35, 0, 0), 1., -8, hands=[(-1.22, -1.95, 6.55), (1.5, -.5, 4.3)], poles=[(-1, .1, -.8), (.6, 1, -.3)], grip=('santai', 'santai'), palm=((.25, 1, 0), None), head=(4, -6, -10), gaze=(-.35, -.1), legs=False, res=res)
        R = Euler([math.radians(a) for a in (-6, 8, 10)]).to_matrix(); hp = V(-1.02, -1.72, 7.22); cube(tuple(hp), (.43, .06, .84), mat('hp', '#22305E', rough=.25), .10, (-6, 8, 10)); cube(tuple(hp + V(*(R @ Vector((-.20, -.07, .58))))), (.13, .03, .13), mat('kamera', '#5A6DB0', rough=.2), .04, (-6, 8, 10))
        c = V(-2.35, -1.4, 9.35); add = lambda f, m, r=.02: mesh(f, c - 1.5, c + 1.5, m, r, 'balon')
        add(lambda p: smin(box(p, c, (1.02, .20, .66), .19), cap(p, c + V(.45, 0, -.45), c + V(.80, 0, -1.02), .20, .04), .10), wh)
        for i, k in enumerate(('#F39A1E', '#1F7FC4', '#2EA872')): ball(tuple(c + V((i - 1) * .52, -.21, .0)), .155, mat('titik' + k, k, rough=.4), (1, .5, 1))
    else:  # Kak Laila dengan papan catatan belajar
        build('laila', (.55, 0, 0), 1., -8, hands=[(-1.25, -1.45, 5.35), (.42, -2.42, 5.72)], poles=[(-1, .1, -.5), (1, 0, -.8)], grip=('genggam', 'genggam'), palm=((.8, .3, 0), (-.3, .8, -.4)), head=(5, -5, -10), gaze=(-.3, -.1), legs=False, res=res)
        r = (-10, -7, 12); E = Euler([math.radians(a) for a in r]).to_matrix(); c = V(-.95, -1.95, 6.05); at = lambda x, z, y=-.1: tuple(c + V(*(E @ Vector((x, y, z)))))
        cube(tuple(c), (.98, .05, 1.25), mat('papan', '#F39A1E', rough=.5), .06, r); cube(at(0, -.08, -.07), (.86, .02, 1.05), wh, .02, r); cube(at(0, 1.12, -.10), (.30, .06, .13), mat('klip', '#22305E', rough=.3), .05, r)
        for i in range(3):
            z = .58 - i * .60; g = mat('centang', '#2EA872', rough=.5); cyl(at(-.62, z, -.12), at(-.52, z - .12, -.12), .045, g); cyl(at(-.52, z - .12, -.12), at(-.32, z + .14, -.12), .045, g)
            for j, l in enumerate((.62, .40)): cyl(at(-.10, z + .09 - j * .19, -.11), at(-.10 + l, z + .09 - j * .19, -.11), .030, mat('garis', '#9DB7CC'))
        pencil(at(.40, -.62, -.16), (.42, -.30, .75), 1.35)
    camera((0, -26, 7.9), (-.1, 0, 7.75), 124)
if name == 'medali':  # bingkai foto siswa berprestasi: lubang bulat r = 3 unit, kamera ortografis, 120 px = 1 unit, pusat lubang di (600, 1200)
    W, H = 1200, 1680; stage('#FFFFFF', 13, amb=.75, key=.72, wall=False); bpy.context.scene.render.film_transparent = True; C = V(0, 0, 4.0); rr = lambda p: np.sqrt((p[..., 0] - C[0]) ** 2 + (p[..., 2] - C[2]) ** 2)
    ed = lambda d, y, h, k: smax(d, np.abs(y) - h, k); lo, hi = C + V(-4.6, -.9, -4.6), C + V(4.6, .9, 4.6); gold = mat('emas', '#F7B733', rough=.28)
    def badan(p): r = rr(p); a = np.arctan2(p[..., 0], p[..., 2] - C[2]); return ed(smax(r - 3.92 - .07 * np.cos(a * 30), 3.06 - r, .10), p[..., 1], .26, .14)
    mesh(badan, lo, hi, gold, .035); mesh(lambda p: np.sqrt((rr(p) - 3.10) ** 2 + (p[..., 1] + .20) ** 2) - .13, lo, hi, mat('emas-muda', '#FFD675', rough=.25), .03)
    mesh(lambda p: ed(np.abs(rr(p) - 3.44) - .17, p[..., 1] + .22, .10, .05), lo, hi, mat('pita-biru', '#0F4E86', rough=.45), .03)
    for i in range(24): a = 2 * math.pi * (i + .5) / 24; ball((3.44 * math.sin(a), -.33, C[2] + 3.44 * math.cos(a)), .065, mat('emas-muda', '#FFD675', rough=.25))
    mesh(lambda p: np.sqrt((np.sqrt(p[..., 0] ** 2 + (p[..., 2] - 8.22) ** 2) - .42) ** 2 + p[..., 1] ** 2) - .12, (-.8, -.4, 7.4), (.8, .4, 9.), gold, .025)
    for s in (-1, 1):  # pita leher bergaris, menyempit ke cincin
        d = nrm(V(s * .17, 0, 1)); o = V(s * .12, .10 * s, 8.45); ang = math.degrees(math.atan2(d[0], d[2]))
        for off, w, y, k in ((0, .56, 0, '#0F4E86'), (-.27, .09, -.05, '#FFFFFF'), (.27, .09, -.05, '#FFFFFF'), (0, .10, -.05, '#F39A1E')):
            n = V(d[2], 0, -d[0]); q = o + d * 3.2 + n * off + V(0, y, 0); cube(tuple(q), (w, .05, 3.2), mat('pita' + k, k, 'cloth', .75), .02, (0, ang, 0))
    camera((0, -30, 7.0), (0, 0, 7.0)); k = bpy.context.scene.camera.data; k.type = 'ORTHO'; k.ortho_scale = 10.0
s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = W, H; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('T', 4)); s.render.image_settings.color_mode = 'RGBA' if s.render.film_transparent else 'RGB'
json.dump({k: project(v) for k, v in pts.items()}, open(f'{OUT}/{name}.json', 'w'))
if 'blend' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{name}.blend', compress=True)
render(f'/tmp/w/d-{name}.png' if draft else f'{OUT}/{name}.png', W, H, 14 if draft else 40, 45 if draft else 100)
