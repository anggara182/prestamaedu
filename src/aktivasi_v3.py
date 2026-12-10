# Post Aktivasi v3 (Apple-style): blurred set backgrounds with sharp characters (depth of field), soft gradients,
# frosted glass, straight clean typography. No tilted shapes, several posts full-bleed without frames.
C = '/tmp/claude-0/-home-user-wni/e64bebd5-222f-518a-ac93-334e00a1dcc8/scratchpad/canvas/project'
B = {
 'logoW': 'b82c6701e9cf3e412d1358fce5851ece', 'logoB': '5ab6fb1a8223d874f1ee032cf6aed74c',
 'bgHalaman': '3fc47930849789a691a92a6640c3a530', 'bgKamar': '5627ce76a98920c8ead1a927fe0c0903', 'bgKelas': '3aea07213c91d195380630f2795c5a7d',
 'bgRuang': 'b8b9330380633823f0a32e484b9aa515', 'bgTeras': 'ef2903ec2ebfcd187658653a0bdd80ca',
 'aisyah': '37e8a60e362990f300c7cac5080cf8f0', 'arya': '0f040e75ed2048d6c5dafac56232f32e', 'bayu': '471840f4b9f8bacadc96fe283691b363',
 'dimas': '473fed9b4ccfa8fc127c2e387a2dfa69', 'dinda': '40cffef28fc25317e37358b6a9c8873a', 'fajar': 'd014864ea957014b51b640dd725d098d',
 'laila': '70b7d3dfafb9714316b93907af696297', 'nisaSenang': 'c747de514732dad8653f6512eb887a1d', 'nisaTunjuk': '8f3fdd85a16cdd028ca3502d31729189',
 'salma': '75d78fbea7f010fc43fcb3152d7d3a7f', 'sekar': '4b5fd793f89c50e065cb74d2c97d2281', 'tari': 'e2df65a925e30fc7b5bcbcd3ff4ed838',
 'zahra': 'cdc315a4f703594663543e44a440f047',
 'lesDiRumah': '5834b3f2e44c481b82f448a64a339242', 'tentorDatang': '33d47cafb05e96acebeb0a043d194d48', 'lesOnline': '035bc8a7832d2c134c7ba8ea2204c611',
}
def img(k): return f'/_blob/{B[k]}'
EASE = [0, .02, .07, .15, .27, .41, .56, .70, .82, .91, .97, 1]
def ease(direction, a, b):
    """Smooth (eased) alpha ramp from transparent at a% to opaque at b%, for feathered masks."""
    st = ','.join(f'rgba(0,0,0,{v}) {a + (b - a) * i / (len(EASE) - 1):.1f}%' for i, v in enumerate(EASE))
    return f'linear-gradient({direction},{st})'
def pblur(pos, direction='to bottom', n=5, maxb=22):
    """Progressive (feather) blur band: backdrop blur that grows toward `direction`. pos = CSS position/size."""
    lay = ''
    for k in range(n):
        a, b = k / n * 100, (k + 1) / n * 100
        bl = maxb / (2 ** (n - 1 - k))
        m = f'linear-gradient({direction},rgba(0,0,0,0) {a:.0f}%,#000 {b:.0f}%)'
        lay += f'<div class="abs" style="inset:0;-webkit-backdrop-filter:blur({bl:.1f}px);backdrop-filter:blur({bl:.1f}px);-webkit-mask-image:{m};mask-image:{m}"></div>'
    return f'<div class="abs" style="{pos};pointer-events:none">{lay}</div>'
def cfade(pos, direction, rgb):
    """Eased colour fade from transparent to rgb toward `direction`."""
    st = ','.join(f'rgba({rgb},{v}) {100 * i / (len(EASE) - 1):.1f}%' for i, v in enumerate(EASE))
    return f'<div class="abs" style="{pos};pointer-events:none;background:linear-gradient({direction},{st})"></div>'
def mask(*grads):
    g = ','.join(grads)
    comp = '-webkit-mask-composite:source-in;mask-composite:intersect;' if len(grads) > 1 else ''
    return f'-webkit-mask-image:{g};mask-image:{g};{comp}'

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Inter+Tight:wght@500;600;700;800;900&amp;family=Montserrat:wght@800&amp;display=swap">'
BASE = '''*{box-sizing:border-box}
body{margin:0}
h1,h2,h3,p,ul{margin:0;padding:0}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.hd{position:absolute;top:70px;left:96px;display:flex;align-items:center;gap:14px;z-index:20}
.hd img{height:52px}
.wm{display:flex;flex-direction:column;font-family:Montserrat,sans-serif;font-weight:800;line-height:.92;letter-spacing:.01em}
.wm1{font-size:27px}.wm2{font-size:21.8px;letter-spacing:.035em}
.on-light .wm1{color:#F39A1E}.on-light .wm2{color:#1F7FC4}.on-dark .wm{color:#fff}
.abs{position:absolute}
.z{z-index:10}
.T{font-family:'Inter Tight',sans-serif;letter-spacing:-.045em;line-height:.95}
.eb{font:600 24px/1.2 Inter;letter-spacing:-.005em}
.sub{font:400 28px/1.42 Inter;letter-spacing:-.01em}
.pg{position:absolute;right:96px;top:86px;z-index:20;font:500 22px Inter;opacity:.7}
.ft{position:absolute;left:96px;bottom:62px;font:500 20px/1 Inter;opacity:.6;z-index:20}
.bgi{position:absolute;inset:-70px;overflow:hidden}
.bgi img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(26px) saturate(1.2)}
.bgi.sharp{inset:0}.bgi.sharp img{filter:none}
.fg{position:absolute;bottom:0;display:block;filter:drop-shadow(0 26px 48px rgba(16,28,58,.22))}
.grade{position:absolute;inset:0;pointer-events:none}
.gto{background:linear-gradient(95deg,#FFB547 0%,#F39A1E 45%,#E2620C 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gtb{background:linear-gradient(95deg,#4FB0F0 0%,#1F7FC4 50%,#0F4E86 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gtw{background:linear-gradient(180deg,#FFFFFF 30%,#FFE1B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gtwb{background:linear-gradient(180deg,#FFFFFF 25%,#A9DAFA 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.glass{background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(30px) saturate(1.6);backdrop-filter:blur(30px) saturate(1.6);border:1px solid rgba(255,255,255,.32);border-radius:34px}
.glassl{background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(30px) saturate(1.5);backdrop-filter:blur(30px) saturate(1.5);border:1px solid rgba(255,255,255,.85);border-radius:34px;box-shadow:0 30px 60px -34px rgba(15,40,80,.28)}
.s::after{content:'';position:absolute;inset:0;z-index:15;pointer-events:none;opacity:.16;mix-blend-mode:soft-light;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")}
.light{background:radial-gradient(55% 40% at 100% 0%,rgba(243,154,30,.22),rgba(243,154,30,0) 70%),radial-gradient(60% 45% at 0% 100%,rgba(31,127,196,.18),rgba(31,127,196,0) 70%),linear-gradient(180deg,#FDFBF7,#F6F1E8);color:#1D1D1F}
.gray{color:#6E6E73}
.T{text-wrap:balance}
p{text-wrap:pretty}
.warm .fg{filter:drop-shadow(0 28px 50px rgba(140,60,0,.30))}
.cool .fg{filter:drop-shadow(0 28px 50px rgba(4,24,60,.34))}
.glassl{box-shadow:0 30px 60px -34px rgba(15,40,80,.28),inset 0 1px 0 rgba(255,255,255,.95)}
.glass{box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
'''
def header(dark): return f'<div class="hd {"on-dark" if dark else "on-light"}"><img src="{img("logoW" if dark else "logoB")}" alt="Logo Prestama Education"><div class="wm"><span class="wm1">PRESTAMA</span><span class="wm2">EDUCATION</span></div></div>'
def page(name, title, css, body):
    html = f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
{BASE}{css}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1350}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
    open(f'{C}/{name}.dc.html', 'w').write(html)
def bg(k, tint): return f'<div class="bgi"><img src="{img(k)}" alt=""></div><div class="abs" style="inset:0;background:{tint}"></div>'
def fg(k, alt, left, h, extra=''): return f'<img class="fg" src="{img(k)}" alt="{alt}" style="left:{left}px;height:{h}px;{extra}">'
FT_D = '<div class="ft" style="color:#fff">Langkah Pasti Menuju Prestasi</div>'
FT_L = '<div class="ft" style="color:#1D1D1F">Langkah Pasti Menuju Prestasi</div>'
WA = '0857-0226-7143'
ORANGE_T = 'radial-gradient(70% 50% at 10% 0%,rgba(255,200,120,.75),rgba(255,200,120,0) 70%),linear-gradient(180deg,rgba(244,150,28,.94) 0%,rgba(243,146,24,.80) 42%,rgba(236,112,10,.55) 100%)'
BLUE_T = 'radial-gradient(70% 50% at 90% 0%,rgba(110,190,245,.55),rgba(110,190,245,0) 70%),linear-gradient(180deg,rgba(24,108,180,.95) 0%,rgba(22,100,170,.82) 45%,rgba(12,60,115,.70) 100%)'
CHECK = '<svg width="44" height="44" viewBox="0 0 44 44" style="flex:0 0 44px"><circle cx="22" cy="22" r="22" fill="url(#g{i})"/><path d="M13 22.5l6 6 12-13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="g{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs></svg>'

# ---------- 01 · hero full-bleed, Nisa menunjuk ke judul ----------
page('V2-Main', 'V3 01 Langkah Pasti', '.s{color:#fff}', f'''<div class="s warm">
{bg('bgHalaman', ORANGE_T)}
{header(True)}
<div class="pg" style="color:#fff">Les privat SD &amp; SMP</div>
<h1 class="T abs z" style="left:90px;top:225px;font-size:132px;font-weight:800">Langkah pasti<br>menuju<br><span style="color:#0F4E86">prestasi.</span></h1>
<p class="sub abs z" style="left:96px;top:660px;width:360px;color:rgba(255,255,255,.95)">Tentor datang ke rumah atau mengajar online. Cara belajarnya mengikuti anak.</p>
{fg('nisaTunjuk', 'Murid SD tersenyum menunjuk ke atas', 330, 1000)}
<div class="abs z" style="left:96px;top:930px;width:330px">
  <div style="border-top:1px solid rgba(255,255,255,.55);padding:18px 0"><div class="eb" style="opacity:.8">01</div><div class="T" style="font-size:44px;font-weight:700;letter-spacing:-.03em">Kenali</div></div>
  <div style="border-top:1px solid rgba(255,255,255,.55);padding:18px 0"><div class="eb" style="opacity:.8">02</div><div class="T" style="font-size:44px;font-weight:700;letter-spacing:-.03em">Dampingi</div></div>
  <div style="border-top:1px solid rgba(255,255,255,.55);padding:18px 0 0"><div class="eb" style="opacity:.8">03</div><div class="T" style="font-size:44px;font-weight:700;letter-spacing:-.03em">Berprestasi</div></div>
</div>
</div>''')

# ---------- 02 · tiga kolom foto DOF ----------
cols = [('tari', 'bgKelas', 'Visual', 'Lihat dulu, baru paham.', '#4FB0F0', '#1F7FC4'),
        ('aisyah', 'bgKamar', 'Auditori', 'Dengar dulu, baru paham.', '#FFB547', '#E2620C'),
        ('bayu', 'bgRuang', 'Kinestetik', 'Coba dulu, baru paham.', '#2C8EDA', '#0F4E86')]
col_html = ''.join(f'''<div class="abs" style="left:{96 + i * 304}px;top:560px;width:280px">
<div style="position:relative;height:520px;border-radius:40px;overflow:hidden">
<div class="bgi sharp"><img src="{img(b)}" alt=""></div>
<div class="grade" style="background:linear-gradient(160deg,{a},{c});mix-blend-mode:soft-light;opacity:.75"></div><div class="grade" style="background:linear-gradient(180deg,rgba(253,251,247,.35),rgba(253,251,247,0) 45%,{c}22)"></div>
<img class="fg" src="{img(k)}" alt="Murid gaya belajar {t}" style="left:50%;transform:translateX(-50%);height:470px">
</div>
<div class="T" style="margin-top:26px;font-size:46px;font-weight:700;letter-spacing:-.035em;background:linear-gradient(95deg,{a},{c});-webkit-background-clip:text;background-clip:text;color:transparent">{t}</div>
<div class="gray" style="font:400 23px/1.4 Inter;margin-top:6px">{s}</div>
</div>''' for i, (k, b, t, s, a, c) in enumerate(cols))
page('V2-P02', 'V3 02 Filosofi', '', f'''<div class="s light">
{header(False)}
<div class="pg" style="color:#1D1D1F">Filosofi kami</div>
<h1 class="T abs" style="left:90px;top:225px;font-size:100px;font-weight:800">Setiap anak punya<br><span class="gto">caranya sendiri.</span></h1>
<p class="sub abs gray" style="left:96px;top:440px;width:820px">Di Prestama Education, cara belajar anak adalah titik awal kami.</p>
{col_html}
{FT_L}
</div>''')

# ---------- 03 · Kak Sekar menunjuk ke daftar alasan (full-bleed) ----------
pil = [('Privat &amp; personal', 'Satu tentor fokus pada satu murid, dengan metode sesuai gaya belajarnya.'),
       ('Tentor berpengalaman', 'Terbiasa mendampingi beragam karakter murid.'),
       ('Datang ke rumah', 'Untuk Kota Jogja dan sekitarnya.'),
       ('Online dari mana saja', 'Untuk yang di luar Jogja.')]
pil_html = ''.join(f'<div style="display:grid;grid-template-columns:64px 1fr;padding:22px 0;border-top:1px solid rgba(29,29,31,.16)"><span class="T gto" style="font-size:34px;font-weight:800">0{i+1}</span><div><h3 class="T" style="font-size:34px;font-weight:700;letter-spacing:-.03em;margin-bottom:6px">{t}</h3><p class="gray" style="font:400 22px/1.4 Inter">{d}</p></div></div>' for i, (t, d) in enumerate(pil))
page('V2-P03', 'V3 03 Mengapa Prestama', '', f'''<div class="s light">
{bg('bgKelas', 'linear-gradient(90deg,rgba(251,248,243,.15) 0%,rgba(251,248,243,.55) 40%,rgba(251,248,243,.96) 56%,#FBF8F3 70%)')}
{header(False)}
<div class="pg" style="color:#1D1D1F">Mengapa kami</div>
{fg('sekar', 'Kakak tentor menunjuk ke daftar alasan', -110, 720)}
<div class="abs z" style="left:560px;right:96px;top:215px">
<div class="eb gto" style="margin-bottom:14px">4 alasan</div>
<h1 class="T" style="font-size:58px;font-weight:800;margin-bottom:28px">Les privat yang menyesuaikan anak.</h1>
{pil_html}
</div>
<div class="ft" style="color:#1D1D1F;left:auto;right:96px">Langkah Pasti Menuju Prestasi</div>
</div>''')

# ---------- 04-1 · Zahra full-bleed ----------
types3 = ''.join(f'<div style="border-top:1px solid rgba(255,255,255,.55);padding:16px 0 18px"><div class="eb" style="opacity:.85">0{i+1}</div><div class="T" style="font-size:50px;font-weight:700;letter-spacing:-.035em">{t}</div></div>' for i, t in enumerate(['Visual', 'Auditori', 'Kinestetik']))
page('V2-P04-1', 'V3 04 Gaya Belajar Cover', '.s{color:#fff}', f'''<div class="s warm">
{bg('bgKamar', 'linear-gradient(90deg,rgba(244,148,26,.78) 0%,rgba(244,148,26,.45) 35%,rgba(244,148,26,0) 60%),' + ORANGE_T)}
{header(True)}
<div class="pg" style="color:#fff">1 / 5</div>
<h1 class="T abs z" style="left:90px;top:225px;font-size:108px;font-weight:800">Anak Anda belajar<br>dengan cara<br><span style="color:#0F4E86">yang mana?</span></h1>
{fg('zahra', 'Murid SD berhijab bingung memegang pipi', 360, 860)}
<div class="abs z" style="left:96px;top:770px;width:300px">{types3}</div>
<div class="abs z eb" style="left:96px;top:1180px">Geser untuk mengenali →</div>
</div>''')

# ---------- 04-2/3/4 · hero DOF memudar ke cream ----------
TYPES = [('Visual', 'Belajar lewat melihat', 'tari', 'bgKelas', '#4FB0F0', '#1F7FC4',
          ['Mudah mengingat lewat gambar, warna, dan diagram', 'Senang mencatat dan membuat coretan', 'Lebih fokus jika materi ditunjukkan', 'Mudah terdistraksi oleh hal yang berantakan'],
          ['Pakai peta pikiran &amp; stabilo warna', 'Tempel ringkasan di meja belajar']),
         ('Auditori', 'Belajar lewat mendengar', 'aisyah', 'bgKamar', '#FFB547', '#E2620C',
          ['Mudah mengingat apa yang didengar', 'Senang bercerita dan berdiskusi', 'Sering membaca dengan bersuara', 'Mudah terganggu oleh suara bising'],
          ['Minta anak menjelaskan ulang', 'Ubah hafalan jadi irama atau lagu']),
         ('Kinestetik', 'Belajar lewat bergerak &amp; mencoba', 'bayu', 'bgRuang', '#2C8EDA', '#0F4E86',
          ['Sulit duduk diam terlalu lama', 'Lebih paham setelah mencoba langsung', 'Senang merakit, menyusun, dan bergerak', 'Sering memakai gerakan tangan saat bicara'],
          ['Pakai benda nyata: koin, balok', 'Jeda gerak singkat tiap 20–25 menit'])]
for i, (nm, sub, k, b, a, c, ciri, tips) in enumerate(TYPES):
    li = ''.join(f'<div style="display:flex;gap:20px;align-items:center;padding:21px 0;border-top:1px solid rgba(29,29,31,.12)">{CHECK.format(i=f"{i}{j}", a=a, b=c)}<span style="font:500 31px/1.3 Inter;letter-spacing:-.012em">{t}</span></div>' for j, t in enumerate(ciri)) + '<div style="border-top:1px solid rgba(29,29,31,.12)"></div>'
    tp = ''.join(f'<p style="font:600 27px/1.3 Inter;letter-spacing:-.01em">{t}</p>' for t in tips)
    page(f'V2-P04-{i+2}', f'V3 04 {nm}', '', f'''<div class="s light">
<div class="abs" style="left:0;right:0;top:0;height:780px;{mask(ease('0deg', 0, 42))}">
<div class="bgi"><img src="{img(b)}" alt=""></div>
<div class="abs" style="inset:0;background:linear-gradient(90deg,rgba(251,248,243,.94) 0%,rgba(251,248,243,.72) 30%,rgba(251,248,243,.25) 55%,rgba(251,248,243,0) 72%)"></div>
</div>
<img class="fg" src="{img(k)}" alt="Murid gaya belajar {nm}" style="left:560px;height:660px;top:60px;bottom:auto;filter:none;clip-path:inset(0 0 9% 0)">
{pblur('left:0;right:0;top:440px;height:220px', 'to bottom', 5, 16)}
{cfade('left:0;right:0;top:470px;height:190px', '180deg', '250,247,241')}<div class="abs" style="left:0;right:0;top:658px;height:170px;background:linear-gradient(180deg,rgb(250,247,241) 0%,rgb(250,247,241) 45%,rgba(250,247,241,0) 100%)"></div>
{header(False)}
<div class="pg" style="color:#1D1D1F">{i+2} / 5</div>
<div class="abs z" style="left:96px;top:250px">
<div class="eb gray">Tipe 0{i+1} / 03</div>
<h1 class="T" style="font-size:124px;font-weight:800;margin-top:8px;background:linear-gradient(95deg,{a},{c});-webkit-background-clip:text;background-clip:text;color:transparent">{nm}</h1>
<div class="T" style="font-size:36px;font-weight:600;letter-spacing:-.02em;margin-top:10px">{sub}</div>
</div>
<div class="abs z" style="left:96px;width:590px;top:480px">{li}</div>
<div class="glassl abs z" style="left:96px;right:96px;top:1030px;padding:26px 34px;display:grid;grid-template-columns:auto 1fr;gap:10px 34px;align-items:center">
<div class="eb" style="grid-row:span 2;width:230px;color:{c}">Cara mendampingi di rumah</div>{tp}
</div>
{FT_L}
</div>''')

# ---------- 04-5 · Kak Dinda di teras, full-bleed ----------
page('V2-P04-5', 'V3 04 Ajakan', '.s{color:#fff}', f'''<div class="s cool">
{bg('bgTeras', BLUE_T)}
{header(True)}
<div class="pg" style="color:#fff">5 / 5</div>
<h1 class="T abs z" style="left:90px;top:225px;font-size:140px;font-weight:800">Belum<br>yakin?</h1>
<h2 class="T abs z gtw" style="left:96px;top:520px;width:520px;font-size:74px;font-weight:800;line-height:1">Kenali bersama kami.</h2>
<p class="sub abs z" style="left:96px;top:720px;width:430px;font-size:26px;color:rgba(255,255,255,.9)">Tentor Prestama membantu memetakan gaya belajar anak sebelum menyusun langkah belajarnya.</p>
{fg('dinda', 'Kakak tentor berhijab melambai', 293, 980, 'transform:scaleX(-1);')}
<div class="abs z" style="left:96px;top:930px">
<div class="eb" style="opacity:.85">Konsultasi WhatsApp</div>
<div class="T" style="font-size:48px;font-weight:800;letter-spacing:-.03em;margin-top:8px">{WA}</div>
</div>
{FT_D}
</div>''')

# ---------- 05-1 · adegan les memudar ke cream ----------
page('V2-P05-1', 'V3 05 Kenali Dulu', '', f'''<div class="s light">
<div class="abs" style="left:0;right:0;bottom:0;height:800px;{mask(ease('180deg', 0, 30))}"><img src="{img('lesDiRumah')}" alt="Kakak tentor mendampingi murid di meja belajar rumah" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"><div class="grade" style="background:linear-gradient(160deg,#FFC46B,#1F7FC4);mix-blend-mode:soft-light;opacity:.45"></div><div class="grade" style="background:linear-gradient(180deg,rgba(251,248,243,.45),rgba(251,248,243,0) 55%)"></div>{pblur('left:0;right:0;top:0;height:300px', 'to top', 5, 20)}</div>
{header(False)}
<div class="pg" style="color:#1D1D1F">1 / 2</div>
<h1 class="T abs z" style="left:90px;top:225px;font-size:124px;font-weight:800">Kenali dulu,<br><span class="gtb">baru ajari.</span></h1>
<p class="sub abs z gray" style="left:96px;top:500px;width:640px">Empat langkah yang kami jalani bersama setiap murid, langsung di rumah.</p>
<div class="abs z eb" style="right:96px;top:520px;color:#1F7FC4">Geser →</div>
</div>''')

# ---------- 05-2 · timeline vertikal ----------
STEPS = [('Mengenali', 'Memetakan gaya belajar dan kemampuan awal murid.'),
         ('Merancang', 'Menyusun langkah belajar yang sesuai kebutuhannya.'),
         ('Mendampingi', 'Tentor datang ke rumah atau mengajar online, dengan metode yang paling cocok.'),
         ('Mengevaluasi', 'Perkembangan dipantau dan dikomunikasikan kepada orang tua.')]
st = ''.join(f'''<div style="display:grid;grid-template-columns:96px 1fr;gap:26px;margin-bottom:46px;position:relative"><span class="T" style="display:grid;place-items:center;width:96px;height:96px;border-radius:50%;color:#fff;font-size:44px;font-weight:800;background:{'linear-gradient(150deg,#FFC46B,#E2620C)' if i % 2 == 0 else 'linear-gradient(150deg,#5BB4F0,#0F4E86)'};box-shadow:0 18px 30px -16px {'rgba(226,98,12,.6)' if i % 2 == 0 else 'rgba(15,78,134,.6)'}">{i+1}</span><div style="padding-top:8px"><h3 class="T" style="font-size:46px;font-weight:700;letter-spacing:-.035em;margin-bottom:8px">{t}</h3><p class="gray" style="font:400 26px/1.4 Inter">{d}</p></div></div>''' for i, (t, d) in enumerate(STEPS))
page('V2-P05-2', 'V3 05 Empat Langkah', '', f'''<div class="s light">
{header(False)}
<div class="pg" style="color:#1D1D1F">2 / 2</div>
<h1 class="T abs" style="left:90px;top:215px;font-size:92px;font-weight:800">Empat langkah<br><span class="gto">Prestama.</span></h1>
<div class="abs" style="left:143px;top:520px;width:2px;height:560px;background:linear-gradient(180deg,#F39A1E,#1F7FC4)"></div>
<div class="abs" style="left:96px;right:96px;top:470px">{st}</div>
<div class="abs eb" style="left:96px;top:1190px;color:#1F7FC4">Perkembangan anak dikabarkan rutin ke orang tua.</div>
{FT_L}
</div>''')

# ---------- 06 · kuis bersih + Dimas di kelas blur ----------
OPT = [('A', '1½ kg'), ('B', '1¾ kg'), ('C', '2¼ kg'), ('D', '1¼ kg')]
ljk = ''.join(f'<div class="glassl" style="display:flex;align-items:center;gap:20px;padding:20px 26px;border-radius:26px"><span style="display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#F2EEE6;font:700 24px Inter;color:#6E6E73">{l}</span><span class="T" style="font-size:42px;font-weight:700;letter-spacing:-.02em">{o}</span></div>' for l, o in OPT)
page('V2-P06', 'V3 06 Tantangan', '', f'''<div class="s light">
<div class="abs" style="left:0;right:0;bottom:0;height:470px;{mask(ease('180deg', 0, 45))}">
<div class="bgi sharp"><img src="{img('bgKelas')}" alt="" style="object-position:30% 70%"></div><div class="grade" style="background:linear-gradient(160deg,#FFC46B,#4FB0F0);mix-blend-mode:soft-light;opacity:.6"></div><div class="grade" style="background:rgba(251,248,243,.28)"></div>{pblur('left:0;right:0;top:0;height:280px', 'to top', 5, 22)}
</div>
<img class="fg" src="{img('dimas')}" alt="Murid SD berpikir memegang pensil" style="left:600px;height:520px;z-index:6">
{header(False)}
<svg class="abs z" style="right:96px;top:200px" width="170" height="170" viewBox="0 0 170 170"><defs><linearGradient id="tm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC46B"/><stop offset="1" stop-color="#E2620C"/></linearGradient></defs><circle cx="85" cy="85" r="76" fill="none" stroke="rgba(29,29,31,.08)" stroke-width="10"/><circle cx="85" cy="85" r="76" fill="none" stroke="url(#tm)" stroke-width="10" stroke-linecap="round" stroke-dasharray="477" stroke-dashoffset="120" transform="rotate(-90 85 85)"/><text x="85" y="94" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="56" fill="#1D1D1F" letter-spacing="-2">30</text><text x="85" y="122" text-anchor="middle" font-family="Inter" font-weight="600" font-size="17" fill="#6E6E73">detik</text></svg>
<div class="abs eb gto" style="left:96px;top:225px">Tantangan #1 · Matematika SD</div>
<p class="abs T" style="left:96px;top:290px;width:700px;font-size:54px;font-weight:600;letter-spacing:-.03em;line-height:1.12">Ibu membeli 2½ kg gula, lalu memakai ¾ kg untuk membuat kue. <span class="gtb" style="font-weight:800">Berapa sisa gula Ibu?</span></p>
<div class="abs z" style="left:96px;right:96px;top:640px;display:grid;grid-template-columns:1fr 1fr;gap:18px">{ljk}</div>
<div class="abs z" style="left:96px;top:1000px;width:470px"><div class="T" style="font-size:44px;font-weight:700;letter-spacing:-.03em;line-height:1.05">Tulis jawabanmu di kolom komentar.</div><p class="gray" style="font:400 24px/1.4 Inter;margin-top:14px">Pembahasan lengkapnya tayang di Reels besok.</p></div>
{FT_L}
</div>''')

# ---------- 07 · Kak Arya di kelas, full-bleed ----------
kinds = ''.join(f'<div style="border-top:1px solid rgba(255,255,255,.3);padding:20px 0;font:600 32px/1.2 Inter;letter-spacing:-.015em">{t}</div>' for t in ['Yang aktif dan sulit diam', 'Yang pemalu', 'Yang cepat bosan', 'Yang butuh waktu lebih'])
page('V2-P07', 'V3 07 Tentor', '.s{color:#fff}', f'''<div class="s cool">
{bg('bgKelas', 'linear-gradient(90deg,rgba(14,70,128,.96) 0%,rgba(20,96,168,.86) 45%,rgba(31,127,196,.55) 100%)')}
{header(True)}
<div class="pg" style="color:#FFC266">Tentor Prestama</div>
<h1 class="T abs z" style="left:90px;top:225px;width:600px;font-size:84px;font-weight:800">Berpengalaman dengan <span class="gtw">beragam karakter murid.</span></h1>
{fg('arya', 'Kakak tentor bersedekap tersenyum', 420, 900)}
<div class="abs z" style="left:96px;top:640px;width:400px">{kinds}<div style="border-top:1px solid rgba(255,255,255,.3)"></div></div>
<p class="abs z" style="left:96px;top:1080px;width:360px;font:400 25px/1.4 Inter;color:rgba(255,255,255,.88)">Setiap murid didampingi sesuai dirinya, langsung di rumah.</p>
{FT_D}
</div>''')

# ---------- 08-1 · 2027 raksasa, Fajar menunjuk ----------
page('V2-P08-1', 'V3 08 TKA Cover', '.s{color:#fff}', f'''<div class="s cool">
{bg('bgKamar', 'linear-gradient(90deg,rgba(22,100,172,.78) 0%,rgba(22,100,172,.45) 35%,rgba(22,100,172,0) 60%),' + BLUE_T)}
{header(True)}
<div class="pg" style="color:#fff">1 / 2</div>
<div class="abs eb z" style="left:96px;top:225px;color:#FFC266">Info pendidikan · SD &amp; SMP</div>
<h1 class="T abs z" style="left:90px;top:272px;font-size:112px;font-weight:800">Sudah dekat.</h1>
<div class="T abs gtwb" style="left:80px;top:400px;font-size:330px;font-weight:900;letter-spacing:-.07em;line-height:.9;width:782px">2027</div>
<div class="T abs z" style="left:96px;top:720px;font-size:40px;font-weight:600;letter-spacing:-.02em">Tes Kemampuan Akademik</div>
{fg('fajar', 'Murid SMP menunjuk ke atas', 420, 800)}
<p class="abs z" style="left:96px;top:1060px;width:400px;font:400 26px/1.4 Inter;color:rgba(255,255,255,.9)">Jadwal, mata uji, dan kegunaannya untuk SPMB jalur prestasi.</p>
<div class="abs z eb" style="left:96px;top:1220px">Geser →</div>
</div>''')

# ---------- 08-2 · jadwal bersih ----------
ROWS = [('Pendaftaran', '6 Jan – 7 Feb', 'Jan'), ('Simulasi', '1 – 4 Feb', 'Feb'), ('Ujian SMP/MTs', '29 Mar – 4 Apr', 'Mar'), ('Ujian SD/MI', '5 – 11 Apr', 'Apr')]
rows = ''.join(f'<div style="display:flex;align-items:center;gap:30px;padding:14px 0;border-top:1px solid rgba(29,29,31,.14)"><div style="width:88px;height:88px;border-radius:24px;display:grid;place-items:center;text-align:center;color:#fff;font:700 22px/1.15 Inter;background:{"linear-gradient(150deg,#FFC46B,#E2620C)" if i % 2 == 0 else "linear-gradient(150deg,#5BB4F0,#0F4E86)"}">{m}<br><span style="font-weight:500;font-size:17px;opacity:.9">2027</span></div><span class="gray" style="flex:1;font:500 28px Inter">{a}</span><b class="T" style="font-size:42px;font-weight:800;letter-spacing:-.03em">{d}</b></div>' for i, (a, d, m) in enumerate(ROWS))
page('V2-P08-2', 'V3 08 Jadwal', '', f'''<div class="s light">
{header(False)}
<div class="pg" style="color:#1D1D1F">2 / 2</div>
<h1 class="T abs" style="left:90px;top:215px;font-size:110px;font-weight:800">Catat<br><span class="gtb">tanggalnya.</span></h1>
<div class="abs" style="left:96px;right:96px;top:470px">{rows}<div style="border-top:1px solid rgba(29,29,31,.14)"></div></div>
<div class="abs" style="left:96px;right:96px;top:1020px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
<div><div class="eb gto">Mata uji</div><p class="T" style="font-size:30px;font-weight:600;letter-spacing:-.02em;margin-top:8px;line-height:1.2">Matematika &amp; Bahasa Indonesia</p></div>
<div><div class="eb gto">Kegunaan</div><p class="T" style="font-size:30px;font-weight:600;letter-spacing:-.02em;margin-top:8px;line-height:1.2">SPMB jalur prestasi; bobot beda tiap daerah</p></div>
</div>
<p class="abs gray" style="left:96px;right:96px;top:1190px;font:400 20px/1.4 Inter">Jadwal sementara berdasarkan pemberitaan media. Pantau informasi resmi Kemendikdasmen.</p>
{FT_L}
</div>''')

# ---------- 09 · dua bidang lurus, adegan memudar ----------
page('V2-P09', 'V3 09 Rumah atau Online', '.s{color:#fff}', f'''<div class="s">
<div class="abs" style="left:0;right:0;top:0;height:675px;background:radial-gradient(70% 60% at 0% 0%,#FFD08A,rgba(255,208,138,0) 65%),linear-gradient(160deg,#F9AE3F,#EE7F10)"></div>
<div class="abs" style="left:0;right:0;top:675px;bottom:0;background:radial-gradient(70% 60% at 100% 100%,#0B3F78,rgba(11,63,120,0) 65%),linear-gradient(160deg,#2C8EDA,#1564A8)"></div>
<div class="abs" style="right:0;top:175px;width:500px;height:500px;{mask(ease('90deg', 0, 20), ease('180deg', 0, 24))}"><img src="{img('tentorDatang')}" alt="Tentor datang ke rumah disambut anak" style="width:100%;height:100%;object-fit:cover;object-position:92% 30%"><div class="grade" style="background:#F39A1E;mix-blend-mode:soft-light;opacity:.45"></div>{pblur('left:0;top:0;bottom:0;width:80px', 'to left', 4, 12)}{pblur('left:0;right:0;top:0;height:150px', 'to top', 5, 16)}</div>
<div class="abs" style="left:0;top:675px;width:620px;height:500px;{mask(ease('270deg', 0, 30), ease('0deg', 0, 26))}"><img src="{img('lesOnline')}" alt="Anak belajar online dengan tentor lewat laptop" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"><div class="grade" style="background:#1F7FC4;mix-blend-mode:soft-light;opacity:.45"></div>{pblur('right:0;top:0;bottom:0;width:130px', 'to right', 4, 12)}{pblur('left:0;right:0;bottom:0;height:150px', 'to bottom', 5, 16)}</div>
{header(True)}
<div class="abs eb z" style="left:96px;top:250px">Tentor datang</div>
<h1 class="T abs z" style="left:88px;top:296px;font-size:118px;font-weight:800">ke rumah.</h1>
<div class="abs z" style="left:96px;top:450px;font:500 28px Inter;opacity:.95">Kota Jogja dan sekitarnya</div>
<div class="abs eb z" style="right:96px;top:790px;text-align:right">Di luar Jogja?</div>
<h2 class="T abs z" style="right:92px;top:830px;font-size:132px;font-weight:800;text-align:right">online.</h2>
<div class="abs z" style="right:96px;top:990px;font:500 28px Inter;opacity:.95;text-align:right">Dari mana saja</div>
<div class="abs z" style="right:96px;top:1180px;text-align:right"><div class="eb" style="opacity:.85">WhatsApp</div><div class="T" style="font-size:44px;font-weight:800;letter-spacing:-.03em;margin-top:4px">{WA}</div></div>
{FT_D}
</div>''')
print('v3 done')
