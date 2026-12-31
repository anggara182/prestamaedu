"""Adegan & tokoh 3D bergerak untuk Reels. python reels.py <nama> [draft]  -> ../../video/public/r3d/<nama>/
Adegan (latar penuh): bg.jpg + f00..f09.jpg (kotak di sekitar tokoh) + b0,b1.jpg (kedip) + meta.json {x,y,w,h}.
Tokoh/properti transparan: sama, tapi .png -> .webp. Gerak = interpolasi pose A ke B, diputar bolak-balik di Remotion (12 fps)."""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from rig import *
from PIL import Image
name = sys.argv[1]; draft = 'draft' in sys.argv; res = .05 if draft else .03; NF = 1 if draft else 10
OUT = '/tmp/w/draft-' + name if draft else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../video/public/r3d', name); os.makedirs(OUT, exist_ok=True)
if not draft and 'ulang' not in sys.argv and os.path.exists(OUT + '/.mulai'): print('sudah/sedang dirender, pakai argumen ulang untuk mengulang'); sys.exit()
if not draft: open(OUT + '/.mulai', 'w').close()
SCALE = 50 if draft else 100; SPP = 10 if draft else 20
CO, CB, CC = '#F39A1E', '#2583CB', '#F7EFE1'; reset(); W, H = 1080, 1920; sprite = False
def lerp(a, b, u):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)): return a + (b - a) * u
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)): return type(a)(lerp(x, y, u) for x, y in zip(a, b))
    return a
def meja(D, c1, c2): cube((0, -2.3, D - .14), (9, 1.7, .14), mat('meja' + c1, c1, rough=.6), .06); cube((0, -3.8, D - 2.6), (9, .06, 2.4), mat('muka' + c2, c2, rough=.6), .02)
def strip(a, b, h, m, sag=.25, n=24):  # pita di antara dua tangan
    a, b = V(*a), V(*b); v = []
    for i in range(n + 1):
        t = i / n; c = a + (b - a) * t + V(0, -.10 * math.sin(math.pi * t), -sag * math.sin(math.pi * t) + .03 * math.sin(6 * math.pi * t)); v += [tuple(c + V(0, 0, h)), tuple(c - V(0, 0, h))]
    me = bpy.data.meshes.new('pita'); me.from_pydata(v, [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)]); me.shade_smooth(); me.materials.append(m); o = bpy.data.objects.new('pita', me); bpy.context.collection.objects.link(o); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .05; return [o]
def roti(c, R=1.0, which=range(4), gap=0.):  # roti bundar dipotong empat
    cr, ins = mat('kulit-roti', '#C97F36', 'cloth', .6), mat('isi-roti', '#F6DFB4', 'cloth', .9); c = V(*c); o = []
    for i in which:
        a = math.pi / 4 + i * math.pi / 2; d = V(math.cos(a), math.sin(a), 0) * gap; q = c + d; sx, sy = np.sign(math.cos(a)), np.sign(math.sin(a))
        def f(p, off=0., top=0.):
            r = p - q; bun = sup(r, V(0, 0, 0), (R + off, R + off, .62 * R + off), 2.3); return smax(smax(smax(bun, -r[..., 2] - .08, .06), .02 * R - r[..., 0] * sx, .03), .02 * R - r[..., 1] * sy, .03)
        lo, hi = q - 1.2 * R, q + 1.2 * R
        o.append(mesh(lambda p: smax(f(p), -(sup(p - q, V(0, 0, 0), (R * .93, R * .93, .54 * R), 2.3)), .02), lo, hi, cr, .022, 'roti')); o.append(mesh(lambda p: f(p, -.05), lo, hi, ins, .022, 'isi'))
    return o
def gelas(c, r=.62, h=1.9, es=True):  # gelas air + es batu
    c = V(*c); gl = mat('gelas', '#F4FBFF', 'glass'); wa = mat('air-gelas', '#A9DCF6', rough=.05); b = wa.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value = .88; b.inputs['IOR'].default_value = 1.06
    rr = lambda p: np.sqrt((p[..., 0] - c[0]) ** 2 + (p[..., 1] - c[1]) ** 2); lo, hi = c + V(-r - .3, -r - .3, -.1), c + V(r + .3, r + .3, h + .2)
    mesh(lambda p: smax(smax(rr(p) - r - .06 * (p[..., 2] - c[2]), np.abs(p[..., 2] - c[2] - h / 2) - h / 2, .04), -smax(rr(p) - r + .07 - .06 * (p[..., 2] - c[2]), c[2] + .03 - p[..., 2], .03), .02), lo, hi, gl, .02, 'gelas')
    mesh(lambda p: smax(rr(p) - r + .09 - .06 * (p[..., 2] - c[2]), np.abs(p[..., 2] - c[2] - .05 - (.12 + h * .72) / 2) - (.12 + h * .72) / 2, .03), lo, hi, wa, .022, 'air')
    if es:
        ic = mat('es', '#EAF7FF', rough=.12); ic.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = .1; q = r / .62  # kira-kira sepersepuluh es muncul di atas air
        for x, y, z, a in [(-.24, -.10, 0, (5, 3, 20)), (.25, .04, -.01, (-4, 5, -15))]: cube(tuple(c + V(x * q, y * q, .17 + h * .72 - .172 * q + z)), (.215 * q,) * 3, ic, .05, a)
def gula(c, k=1., t='2 kg', w=1.0, h=1.35, col='#0F4E86'):
    c = V(*c); wh = mat('kantong', '#FFFDF8', 'cloth', .7); s = k
    mesh(lambda p: smin(box(p, c + V(0, 0, h * s * .5), (w * s * .5, w * s * .32, h * s * .5), .16 * s), sup(p, c + V(0, 0, h * s * 1.05), (w * s * .42, w * s * .10, .16 * s), 2.4), .12 * s), c + V(-w * s, -w * s, -.1), c + V(w * s, w * s, h * s * 1.4), wh, .02 * max(1, s), 'gula')
    cube(tuple(c + V(0, -.01, h * s * .97)), (w * s * .40, w * s * .20, .05 * s), mat('ikat' + col, col, rough=.4), .03 * s); cube(tuple(c + V(0, -w * s * .32, h * s * .47)), (w * s * .40, .02, h * s * .27), mat('label' + col, col, rough=.5), .02)
    text(t, tuple(c + V(0, -w * s * .32 - .03, h * s * .48)), .36 * s, mat('teks', '#FFFFFF', rough=.5))
def kertas(c, w, h, n, rot=(0, 0, 0), warna=None, m=None):  # kertas terlipat n bagian, satu bagian diwarnai
    from mathutils import Vector
    R = Euler([math.radians(a) for a in rot]).to_matrix(); c = V(*c); at = lambda x, y=0, z=0: tuple(c + V(*(R @ Vector((x, y, z))))); o = [cube(at(0), (w / 2, .025, h / 2), mat('kertas', '#FFFDF8', rough=.8), .01, rot)]
    if warna: o.append(cube(at(-w / 2 + w / n / 2, -.03), (w / n / 2 - .01, .01, h / 2 - .01), mat('arsir' + warna, warna, rough=.6), 0, rot))
    for i in range(1, n): x = -w / 2 + w * i / n; o.append(cyl(at(x, -.035, -h / 2 + .02), at(x, -.035, h / 2 - .02), .014, mat('lipat', '#9DB7CC'), bev=0, v=8))
    return o
cam = lambda: (camera((0, -24, 9.7), (0, 0, 9.35), 116), dof(.6, 23))
CH = []; extra = lambda u: []   # CH: (tokoh, posisi, skala, rotz, poseA, poseB)
P0 = dict(legs=False)
if name == 'h-tn03':
    stage(CO, 9, amb=.5, key=.95); D = 4.75; meja(D, '#F6AE45', '#E88B12'); cyl((0.0, -2.75, D), (0.0, -2.75, D + .07), 1.45, mat('piring', '#FFFFFF', rough=.25), bev=.04); roti((0.0, -2.75, D + .12), 1.08, gap=.13)
    CH = [('tari', (0, 0, 0), 1., -3, dict(P0, hands=[(-1.75, -1.75, 5.02), (.98, -.98, 6.95)], poles=[(-1, .2, -.4), (.35, -.7, -1)], grip=('santai', 'pipi'), palm=((0, 0, -1), (-.8, .6, 0)), head=(8, 9, -4), headoff=(.1, -.15, -.12), gaze=(-.15, -.9), mouth='smile'), dict(hands=[(-1.70, -1.80, 5.02), (1.02, -.98, 6.98)], head=(6, 5, 3), headoff=(.12, -.15, -.08), gaze=(.15, -.8)))]; cam()
if name == 'h-kk01':
    stage(CC, 9, amb=.5, key=.95); D = 4.75; meja(D, '#D9A56B', '#B57B45'); gelas((.95, -2.7, D), .80, 2.15)
    CH = [('dimas', (-.45, 0, 0), 1., 5, dict(P0, hands=[(-1.35, -1.6, 5.0), (.40, -1.15, 6.98)], poles=[(-1, .3, -.4), (.8, -.5, -1)], grip=('santai', 'pipi'), palm=((0, 0, -1), (-.4, .9, 0)), head=(8, -5, 12), headoff=(0, -.2, -.05), gaze=(.8, -.8), mouth='smile', brow=.25), dict(hands=[(-1.30, -1.65, 5.0), (.44, -1.15, 7.0)], head=(11, 2, 18), headoff=(.05, -.3, -.08), gaze=(.9, -.9)))]; cam()
if name == 'h-bs05':
    stage(CB, 9, amb=.45, key=1.0); D = 4.75; meja(D, '#2D8AD0', '#175F98'); pm = mat('pita-o', '#F39A1E', 'cloth', .5); pm.use_backface_culling = False
    A = [(-1.75, -1.55, 6.35), (1.75, -1.55, 6.35)]; B = [(-1.95, -1.6, 6.6), (1.95, -1.6, 6.2)]
    CH = [('nisa', (0, 0, 0), 1., 0, dict(P0, hands=A, poles=[(-1, .1, -.7), (1, .1, -.7)], grip=('genggam', 'genggam'), palm=((0, -1, 0), (0, -1, 0)), head=(6, -4, 0), gaze=(0, -.8), mouth='smile'), dict(hands=B, head=(4, 5, 0), gaze=(.4, -.8)))]
    extra = lambda u: strip(tuple(V(*lerp(A[0], B[0], u)) + V(-.25, -.25, -.02)), tuple(V(*lerp(A[1], B[1], u)) + V(.25, -.25, -.02)), .27, pm, .30 - .12 * u); cam()
    for x, r, c in [(-1.9, 12, '#E5544B'), (1.7, -18, '#F6C64B')]:  # gulungan pita di meja
        cyl((x, -2.7, D + .30 - .22), (x, -2.7, D + .52), .48, mat('gulung' + c, c, 'cloth', .5)); cyl((x, -2.7, D + .04), (x, -2.7, D + .56), .2, mat('inti', '#FFF7EA', rough=.6)); cyl((x, -2.7, D + .50), (x, -2.7, D + .58), .13, mat('lubang', '#0F4E86'))
if name == 'h-st01':
    stage(CO, 9, amb=.5, key=.95); D = 4.75; meja(D, '#F6AE45', '#E88B12'); gula((-1.35, -2.55, D), 1.35)
    cyl((1.25, -2.85, D + .02), (1.25, -2.85, D + .10), .62, mat('mangkok', '#1F7FC4', rough=.35), bev=.03); mesh(lambda p: smax(sup(p, V(1.25, -2.85, D + .62), (.78, .78, .58), 2.2), p[..., 2] - D - .62, .04), (.3, -3.8, D), (2.2, -1.9, D + .8), mat('mangkok', '#1F7FC4', rough=.35), .025); ball((1.25, -2.85, D + .52), .68, mat('gula-isi', '#FFFFFF', 'cloth', .9), (1, 1, .42))
    CH = [('aisyah', (.25, 0, 0), 1., -2, dict(P0, hands=[(-.55, -1.75, 5.05), (.95, -1.1, 6.75)], poles=[(-1, .2, -.4), (.8, -.4, -1)], grip=('santai', 'pipi'), palm=((0, 0, -1), (-.4, .9, 0)), head=(4, 6, -10), headoff=(0, -.12, -.04), gaze=(-.7, -.5), mouth='smile'), dict(hands=[(-.52, -1.8, 5.05), (.98, -1.1, 6.8)], head=(1, 1, -4), gaze=(-.3, .5)))]; cam()
if name == 'h-tk03':
    stage(CC, 9, amb=.5, key=.95); D = 4.75; meja(D, '#2D8AD0', '#175F98')
    for x, r, c, a, b in [(-1.25, 9, '#F39A1E', '2', '3'), (1.25, -9, '#1F7FC4', '3', '5')]:
        cube((x, -2.75, D + .80), (.66, .22, .80), mat('balok' + c, c, rough=.5), .14, (0, 0, r)); an = math.radians(r); n = V(math.sin(an), -math.cos(an), 0); wh = mat('teks', '#FFFFFF', rough=.5); q = V(x, -2.75, D + .80) + n * .235
        text(a, tuple(q + V(0, 0, .36)), .78, wh, (90, 0, r)); text(b, tuple(q + V(0, 0, -.38)), .78, wh, (90, 0, r)); cube(tuple(q), (.36, .02, .04), wh, .01, (0, 0, r))
    CH = [('fajar', (0, 0, 0), 1., 0, dict(P0, hands=[(-2.35, -.8, 7.6), (2.35, -.8, 7.6)], poles=[(-1, .1, -.7), (1, .1, -.7)], grip=('buka', 'buka'), palm=((.2, -1, .2), (-.2, -1, .2)), head=(2, -5, -8), gaze=(-.6, -.4), mouth='grin', brow=.1), dict(hands=[(-2.45, -.8, 7.35), (2.4, -.8, 7.85)], head=(0, 5, 8), gaze=(.6, -.4)))]; cam()
if name.startswith('h-cl'):   # Dika & Kak Dinda di meja belajar
    stage(CB, 9, amb=.45, key=1.0); D = 4.75; cube((0, -2.3, D - .14), (9, 1.7, .14), mat('kayu', '#D9A56B', rough=.6), .06); cube((0, -3.8, D - 2.6), (9, .06, 2.4), mat('kayu-tua', '#B57B45', rough=.6), .02)
    rak = name != 'h-cl01'  # di pembuka, dinding dikosongkan untuk judul
    wood = mat('rak', '#D9A56B', rough=.6); rak and cube((-2.6, 7.4, 11.3), (2.3, .5, .08), wood, .03); u = -4.6
    for i in range(10 * rak): h = .55 + .13 * ((i * 7) % 4); t = .13 + .03 * (i % 3); c = ['#F39A1E', '#FBF4E6', '#E5544B', '#2EA872', '#F6C64B'][i % 5]; cube((u + t, 7.4, 11.38 + h), (t, .38, h), mat('bk' + c, c, rough=.6), .03); u += 2 * t + .03
    dd = dict(P0, poles=[(-1, .1, -.5), (.6, .4, -.8)], grip=('santai', 'tunjuk'), palm=((0, 0, -1), (0, 0, -1)), gaze=(.6, -.5)); dm = dict(P0, poles=[(-1, .2, -.4), (1, .2, -.4)], grip=('santai', 'santai'), palm=((0, 0, -1), (0, 0, -1)), gaze=(-.4, -.7))
    ps, pm = (-1.6, .1, -.35), (1.5, -.1, .55)
    if name == 'h-cl01':
        kertas((.15, -2.6, D + .03), 1.7, .95, 3, (-90, 0, 8))
        CH = [('dinda', ps, .92, 8, dict(dd, hands=[(-1.1, -1.75, 5.65), (1.55, -1.75, 5.75)], head=(6, 4, 22)), dict(head=(9, 7, 16), hands=[(-1.1, -1.75, 5.65), (1.65, -1.75, 5.72)])), ('dimas', pm, .84, -6, dict(dm, hands=[(-1.15, -1.9, 5.08), (.44, -1.12, 6.98)], poles=[(-1, .2, -.4), (.8, -.5, -1)], grip=('santai', 'pipi'), palm=((0, 0, -1), (-.4, .9, 0)), head=(4, 6, -8), gaze=(-.5, .6), mouth='smile', brow=.2), dict(head=(1, 0, -2), gaze=(.1, .8)))]
    if name == 'h-cl02':   # Kak Dinda memegang dua kertas
        A = [(-1.05, -1.75, 6.75), (1.5, -1.9, 6.7)]; B = [(-1.15, -1.75, 6.9), (1.55, -1.9, 6.6)]
        CH = [('dinda', ps, .92, 4, dict(dd, hands=A, poles=[(-1, 0, -.7), (1, 0, -.7)], grip=('genggam', 'genggam'), palm=((0, -1, 0), (0, -1, 0)), head=(4, -3, 14), gaze=(.6, -.1)), dict(hands=B, head=(6, 5, 20))), ('dimas', pm, .84, -8, dict(dm, hands=[(-1.1, -1.8, 5.08), (1.2, -1.8, 5.08)], head=(-2, -6, -20), gaze=(-.8, .1), mouth='smile'), dict(head=(-4, 2, -26)))]
        def extra(u): f = lambda q, s: tuple(V(*q) * .92 + V(*ps) + V(s, -.28, .55)); return kertas(f(lerp(A[0], B[0], u), -.1), 1.15, 1.45, 1, (0, -7, 6)) + kertas(f(lerp(A[1], B[1], u), .05), 1.15, 1.45, 1, (0, 6, 6))
    if name == 'h-cl05':   # Dika senang, dua kertas berwarna di meja
        kertas((-.55, -2.55, D + .03), 1.7, .8, 3, (-90, 0, 6), '#F39A1E'); kertas((1.55, -2.75, D + .03), 1.7, .8, 4, (-90, 0, -6), '#1F7FC4')
        CH = [('dinda', ps, .92, 8, dict(dd, hands=[(-.55, -1.5, 6.5), (.45, -1.55, 6.5)], poles=[(-1, .1, -.6), (1, .1, -.6)], grip=('buka', 'buka'), palm=((1, 0, 0), (-1, 0, 0)), head=(4, 5, 22), gaze=(.7, -.1)), dict(hands=[(-.30, -1.5, 6.55), (.22, -1.55, 6.55)], head=(7, 0, 18))), ('dimas', pm, .84, -4, dict(dm, hands=[(-1.0, -1.8, 5.1), (2.2, -.5, 8.7)], poles=[(-1, .2, -.4), (1, 0, -.6)], grip=('santai', 'genggam'), palm=((0, 0, -1), (0, -1, 0)), head=(-3, -5, -6), gaze=(-.2, .1), mouth='grin'), dict(hands=[(-1.0, -1.8, 5.1), (2.05, -.5, 9.1)], head=(-6, 5, 4)))]
    camera((0, -24, 9.7), (0, 0, 9.35), 106); dof(.35, 23)
if name.startswith('t-'):  # tokoh transparan untuk ajakan
    W, H, sprite = 760, 900, True; stage('#FFFFFF', 13, amb=.6, key=.95, wall=False); up = dict(P0, hands=[(-2.6, -.4, 8.75), (2.6, -.4, 8.75)], poles=[(-1, 0, -.6), (1, 0, -.6)], grip=('buka', 'buka'), palm=((0, -1, 0), (0, -1, 0)), head=(-3, 4, -6)); ub = dict(hands=[(-2.35, -.4, 9.2), (2.35, -.4, 9.2)], head=(-5, -5, 5)); k = name[2:]
    if k == 'dinda': CH = [(k, (0, 0, -.3), .95, 6, dict(P0, hands=[(-2.35, -.5, 9.5), (1.25, -.95, 5.2)], poles=[(-1, 0, -.6), (1, .3, -.4)], grip=('buka', 'santai'), palm=((0, -1, 0), (-.6, .8, 0)), head=(2, 5, 6)), dict(hands=[(-3.0, -.5, 9.25), (1.25, -.95, 5.25)], head=(0, -3, 9)))]
    else: CH = [(k, (0, 0, 0), 1., -3, up, ub)]
    camera((0, -26, 7.9), (-.05, 0, 7.75), 118)
    for l in bpy.data.objects:  # tanpa dinding, cahaya belakang terlalu kuat di tangan dan wajah terlalu redup
        if l.type == 'LIGHT': l.data.energy *= .3 if l.location.y > 0 else 1.45 if l.location.x > -5 else 1.15
if name.startswith('p-'):  # properti diam transparan
    W, H, sprite = 800, 800, True; stage('#FFFFFF', 13, amb=.7, key=.9, wall=False); NF = 0; k = name[2:]; c = ((0, -20, 15), (0, 0, 0), 150)
    if k.startswith('roti'): roti((0, 0, 0), 1.7, [int(k[4])], .10)
    if k == 'piring': cyl((0, 0, -.35), (0, 0, -.22), 2.25, mat('piring', '#FFFFFF', rough=.25), bev=.06); cyl((0, 0, -.23), (0, 0, -.20), 1.95, mat('piring-b', '#DCEBF7', rough=.3), bev=0)
    if k == 'gula2': gula((0, 0, -1.6), 2.3); c = ((-3, -22, 4), (0, 0, .15), 135)
    if k == 'gula4': gula((0, 0, -1.6), 2.3, '¼ kg', 1.1, 1.15, '#F39A1E'); c = ((-3, -22, 4), (0, 0, -.1), 135)
    if k == 'kue':
        cyl((0, 0, -1.25), (0, 0, -1.1), 1.9, mat('piring', '#FFFFFF', rough=.25), bev=.05); cyl((0, 0, -1.1), (0, 0, .35), 1.45, mat('kue', '#F3C58B', 'cloth', .8), bev=.12); cyl((0, 0, .2), (0, 0, .62), 1.5, mat('krim', '#FFF6EA', rough=.5), bev=.16)
        for i in range(8): a = i * math.pi / 4; ball((1.12 * math.cos(a), 1.12 * math.sin(a), .72), .2, mat('ceri', '#E5544B', rough=.25))
        c = ((0, -20, 8), (0, 0, -.2), 145)
    if k == 'teh':
        gelas((0, 0, -1.7), 1.05, 3.1); w = bpy.data.materials['air-gelas'].node_tree.nodes['Principled BSDF']; w.inputs['Base Color'].default_value = lin('#C9702A'); w.inputs['Transmission Weight'].default_value = .35; cyl((.35, .1, -1.0), (.95, .3, 2.3), .10, mat('sedotan', '#E5544B', rough=.4)); c = ((0, -20, 7), (0, 0, 0), 125)
    camera(*c)
if name.startswith('s-gelas'):  # gelas dekat, latar cream
    W, H = 936, 860; stage('#F7EFE1', 9, amb=.55, key=.95); NF = 0; gelas((0, -1.0, .02), 1.35, 3.6); camera((0, -20, 4.6), (0, 0, 2.15), 118); dof(.4, 19)
s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = W, H; s.render.film_transparent = sprite; s.render.image_settings.color_mode = 'RGBA' if sprite else 'RGB'; s.render.use_persistent_data = True
s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('T', 4)); s.cycles.seed = 3
ext = 'webp' if sprite else 'jpg'
def shoot(fn):
    if 'lanjut' in sys.argv and os.path.exists(f'{OUT}/{fn}.{ext}'): return
    render('/tmp/w/_' + name + '.png', W, H, SPP, SCALE); im = Image.open('/tmp/w/_' + name + '.png'); im.save(f'{OUT}/{fn}.{ext}', quality=90 if sprite else 92)
def place(u, blink=0.):
    o = []
    for c, pos, sc, rz, A, B in CH:
        kw = {k: lerp(v, B.get(k, v), u) for k, v in A.items()}; o += build(c, pos, sc, rz, res=res, blink=blink, **kw)
    return o + extra(u)
def clear(o):
    for x in o: me = x.data; bpy.data.objects.remove(x); bpy.data.meshes.remove(me)
def bounds(o):
    q = np.array([project(x.matrix_world @ v.co) for x in o for v in list(x.data.vertices)[::max(1, len(x.data.vertices) // 60)]]); return q.min(0), q.max(0)
if NF == 0: shoot('bg'); json.dump({'w': W, 'h': H}, open(f'{OUT}/meta.json', 'w')); sys.exit()
o = place(1.); a = bounds(o); clear(o); o = place(0.); b = bounds(o); pad = 46
x0, y0 = [max(0, int(v)) for v in np.minimum(a[0], b[0]) - pad]; x1, y1 = min(W, int(max(a[1][0], b[1][0]) + pad)), min(H, int(max(a[1][1], b[1][1]) + pad))
shoot('bg')
if draft: sys.exit()
json.dump({'w': W, 'h': H, 'x': x0, 'y': y0, 'bw': x1 - x0, 'bh': y1 - y0, 'n': NF}, open(f'{OUT}/meta.json', 'w'))
r = s.render; r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
for i in range(NF):
    clear(o); o = place(.5 - .5 * math.cos(math.pi * i / (NF - 1))); shoot(f'f{i:02d}')
for i, k in enumerate((.55, 1.)): clear(o); o = place(0., k); shoot(f'b{i}')
print('selesai', name)
