# Post Aktivasi v2: one visual idea per post (stairs, notebook, editorial, report card, worksheet, calendar, split).
import os
C = '/tmp/claude-0/-home-user-wni/e64bebd5-222f-518a-ac93-334e00a1dcc8/scratchpad/canvas/project'
B = {  # blob ids on the canvas
 'logoW':'b82c6701e9cf3e412d1358fce5851ece','logoB':'5ab6fb1a8223d874f1ee032cf6aed74c',
 'nisaCheerF':'49661d9488cc8402a19a6a8ba55660fd','dimasPointF':'7be8b18e8965669a5b35de12dad4fa05','lailaPointF':'03d3a1438bc77c600c6548b8e4e956a8',
 'zahraThink':'ae6b9405d6d05a5ad1295c25fd3bf489','dindaWaveF':'3e35486eba5c74e199e266a4a964217c','aryaStandF':'3df8ad4675853490069794c79ebacf44',
 'salmaBook':'844d2581f1df88ccf636625e6781f521','fajarThink':'d7462127b55eb2cc4dd8be320015e5f8','rendiCheer':'1591919dfd6a614f9a06f34b6946d386',
 'bundaWave':'a4d76304f41c75f2dc6937e26e1d2e80','mindmap':'0f6036ae2ca7da14d77e51bafc36830d','headphones':'de44763285b21310044f5566573f80d7',
 'blocks':'4596ca320785735824fc26c4bf4efe53','nisaThink':'3622a7ed7df1ed74a32133ff14ce7fb4','aisyahBook':'150c754594500ee8f5a818e2ac1992a1',
 'bayuCheer':'2700194b68a176832988e2cfa7307e87','tariWave':'3575468300773d61395401bb47102b67','boyThink':'f61536a6292c151bf93aab5f2f917067',
 'tariK':'c90e782495ca7580d23df16e1fc52c45','aisyahK':'6883a0f6395bf16b8b53fd494f973f93','bayuR':'454532aa02fc2a912c9d08fb1e2f7cb0',
 'dimasK':'0b2fc46ee05daed5cd9098aef3ed7050','dindaT':'86480fbcae764873782f9395fcb9734d','fajarK':'5bf8013d95b76cb84a9753e2f25106e0',
 'lailaR':'9c72400d2637df913d794b87a3d6234e','nisaH':'9ef86db1931f7aadac75dea2de7c7bbb','salmaR':'11c2cf5875db00e97d81719314110dc5',
 'dimasRun':'2bcd014c263cc9373a86a6b7aee43d37','nisaJump':'ff48f1c474ae79277b4be5048c46fc73','sekarK':'824219a65ecfa5c5afba420e17235565',
 'aryaK':'8b330f1b085d7b2654d021e7a38b565f','zahraK':'7c0e39249798c7608ccf3686a697e4af',
 'lesDiRumah':'5834b3f2e44c481b82f448a64a339242','tentorDatang':'33d47cafb05e96acebeb0a043d194d48','lesOnline':'035bc8a7832d2c134c7ba8ea2204c611',
}
def img(k): return f'/_blob/{B[k]}'
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&amp;family=DM+Serif+Display&amp;family=IBM+Plex+Mono:wght@500;600&amp;family=Inter:wght@400;500;600&amp;family=Inter+Tight:wght@500;600;700;800;900&amp;family=Montserrat:wght@800&amp;display=swap">'
BASE = '''*{box-sizing:border-box}
body{margin:0}
h1,h2,h3,p,ul{margin:0;padding:0}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.hd{position:absolute;top:70px;left:96px;display:flex;align-items:center;gap:14px;z-index:20}
.hd img{height:52px}
.wm{display:flex;flex-direction:column;font-family:Montserrat,sans-serif;font-weight:800;line-height:.92;letter-spacing:.01em}
.wm1{font-size:27px}.wm2{font-size:21.8px;letter-spacing:.035em}
.on-light .wm1{color:#F39A1E}.on-light .wm2{color:#1F7FC4}.on-dark .wm{color:#fff}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.hand{font-family:Caveat,cursive;font-weight:700}
.T{font-family:'Inter Tight',sans-serif;letter-spacing:-.05em;line-height:.92}
.ft{position:absolute;left:96px;bottom:62px;font:500 20px/1 'Inter Tight',sans-serif;opacity:.65;z-index:20}
.pg{position:absolute;right:96px;top:84px;z-index:20;font-size:20px;opacity:.7}
.abs{position:absolute}
.s::after{content:'';position:absolute;inset:0;z-index:19;pointer-events:none;opacity:.22;mix-blend-mode:soft-light;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")}
.shot{position:absolute;overflow:hidden;background:#EEE}
.shot img{width:100%;height:100%;object-fit:cover;display:block}
'''
GO = 'radial-gradient(70% 55% at 12% 6%,#FFD08A 0%,rgba(255,208,138,0) 62%),radial-gradient(75% 70% at 100% 100%,#E05A0C 0%,rgba(224,90,12,0) 62%),radial-gradient(50% 40% at 95% 20%,#FF8A3D 0%,rgba(255,138,61,0) 70%),linear-gradient(165deg,#F9AE3F,#F08A12)'
GB = 'radial-gradient(70% 55% at 88% 4%,#6CC2F5 0%,rgba(108,194,245,0) 62%),radial-gradient(80% 70% at 0% 100%,#0B3F78 0%,rgba(11,63,120,0) 65%),radial-gradient(45% 40% at 10% 25%,#3EA0E6 0%,rgba(62,160,230,0) 70%),linear-gradient(165deg,#2C8EDA,#1564A8)'
GC = 'radial-gradient(60% 45% at 100% 0%,rgba(243,154,30,.20) 0%,rgba(243,154,30,0) 70%),radial-gradient(60% 45% at 0% 100%,rgba(31,127,196,.16) 0%,rgba(31,127,196,0) 70%),linear-gradient(180deg,#FDFBF7,#F7F1E7)'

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
FT_D = '<div class="ft" style="color:#fff">Langkah Pasti Menuju Prestasi</div>'
FT_L = '<div class="ft" style="color:#1D1D1F">Langkah Pasti Menuju Prestasi</div>'
WA = '0857-2926-9143'

# ---------- 01 · tangga ----------
page('V2-Main', 'V2 01 Langkah Pasti', '''
.s{background:'''+GO+''';color:#fff}
.step{position:absolute;bottom:0}
.step .lab{position:absolute;left:22px;top:22px;font-size:19px}
''', f'''<div class="s">
{header(True)}
<div class="mono abs" style="right:96px;top:88px;font-size:18px;opacity:.85">Les privat SD &amp; SMP</div>
<h1 class="T abs" style="left:90px;top:220px;font-size:136px;font-weight:900">Langkah pasti<br>menuju<br><span style="color:#0F4E86">prestasi.</span></h1>
<p class="abs" style="left:96px;top:660px;width:330px;font:500 29px/1.4 Inter;letter-spacing:-.01em">Tentor datang ke rumah. Cara belajarnya mengikuti anak.</p>
<div class="step" style="left:300px;width:270px;height:190px;background:linear-gradient(180deg,#FFFFFF,#F7EBDD)"><span class="mono lab" style="color:#C96F00">01 · Kenali</span></div>
<div class="step" style="left:570px;width:250px;height:370px;background:linear-gradient(180deg,#FFFFFF,#E4F0FA);box-shadow:-18px 0 30px -18px rgba(120,50,0,.45)"><span class="mono lab" style="color:#1F7FC4">02 · Dampingi</span></div>
<div class="step" style="left:820px;width:260px;height:560px;background:linear-gradient(180deg,#3A9BE0,#0F4E86);box-shadow:-18px 0 30px -18px rgba(0,30,70,.5)"><span class="mono lab" style="color:#fff">03 · Berprestasi</span></div>
<img class="abs" src="{img('dimasRun')}" alt="Murid SD berlari menaiki tangga" style="left:300px;top:760px;height:420px">
<img class="abs" src="{img('nisaJump')}" alt="Murid SD melompat gembira di puncak tangga" style="left:770px;top:300px;height:500px">
</div>''')

# ---------- 02 · buku kotak-kotak + polaroid ----------
pol = [('tariK', 'Visual', 'lihat dulu, baru paham', -4, 96, '#E3F0FA'),
       ('aisyahK', 'Auditori', 'dengar dulu, baru paham', 3, 400, '#FDEBD3'),
       ('bayuR', 'Kinestetik', 'coba dulu, baru paham', -2, 704, '#E3F0FA')]
pol_html = ''.join(f'''<div class="pol" style="left:{x}px;transform:rotate({r}deg)"><span class="tape"></span><div class="ph" style="background:{bg}"><img src="{img(k)}" alt="Murid gaya belajar {t}"></div><div class="hand cap">{t}</div><div class="sub">{s}</div></div>''' for k, t, s, r, x, bg in pol)
page('V2-P02', 'V2 02 Filosofi', '''
.s{background-image:linear-gradient(rgba(31,127,196,.08) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(31,127,196,.08) 1.5px,transparent 1.5px),'''+GC+''';background-size:44px 44px,44px 44px,100% 100%;color:#1D1D1F}
.pol{position:absolute;top:590px;width:280px;background:#fff;padding:14px 14px 18px;box-shadow:0 18px 30px -18px rgba(29,29,31,.45)}
.pol .ph{height:270px;overflow:hidden;position:relative}
.pol .ph img{width:100%;height:100%;object-fit:cover;display:block}
.pol .cap{font-size:50px;line-height:1;margin-top:12px;color:#1D1D1F}
.pol .sub{font:500 20px/1.3 Inter;color:#6B6F76}
.tape{position:absolute;top:-16px;left:50%;width:110px;height:34px;margin-left:-55px;background:rgba(255,226,122,.85);transform:rotate(-3deg)}
''', f'''<div class="s">
{header(False)}
<div class="mono abs" style="right:96px;top:88px;font-size:18px;color:#C96F00">Filosofi kami</div>
<h1 class="T abs" style="left:92px;top:225px;font-size:100px;font-weight:800">Setiap anak punya</h1>
<div class="hand abs" style="left:96px;top:322px;font-size:138px;color:#E8860C;transform:rotate(-2deg);line-height:1;white-space:nowrap">caranya sendiri.</div>
<svg class="abs" style="left:110px;top:470px" width="560" height="40" viewBox="0 0 560 40"><path d="M6 26 C120 6 260 34 380 16 S520 10 552 22" stroke="#1F7FC4" stroke-width="7" fill="none" stroke-linecap="round"/></svg>
{pol_html}
<svg class="abs" style="left:96px;top:1050px" width="90" height="90" viewBox="0 0 90 90"><path d="M10 10 C20 60 40 74 76 70 M60 56 L78 70 L58 84" stroke="#E8860C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
<p class="abs" style="left:200px;top:1100px;width:780px;font:500 32px/1.4 Inter;letter-spacing:-.01em">Di Prestama Education, cara belajar anak adalah <b>titik awal</b> kami.</p>
{FT_L}
</div>''')

# ---------- 03 · editorial angka 4 ----------
pil = [('Privat & personal', 'Satu tentor fokus pada satu murid, dengan metode sesuai gaya belajarnya.'),
       ('Tentor berpengalaman', 'Terbiasa mendampingi beragam karakter murid.'),
       ('Datang ke rumah', 'Untuk Kota Jogja dan sekitarnya.'),
       ('Online dari mana saja', 'Untuk yang di luar Jogja.')]
pil_html = ''.join(f'<div class="row"><span class="mono n">0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></div>' for i, (t, d) in enumerate(pil))
page('V2-P03', 'V2 03 Mengapa Prestama', '''
.s{background:'''+GC+''';color:#1D1D1F}
.big{position:absolute;left:-40px;top:330px;font:900 680px/.8 'Inter Tight';letter-spacing:-.08em;color:transparent;-webkit-text-stroke:5px #F39A1E;opacity:.9}
.col{position:absolute;left:470px;right:96px;top:220px;z-index:3}
.row{display:grid;grid-template-columns:62px 1fr;padding:22px 0;border-top:2px solid #1D1D1F}
.row:last-child{border-bottom:2px solid #1D1D1F}
.row .n{font-size:22px;color:#1F7FC4;padding-top:6px}
.row h3{font:800 34px/1.1 'Inter Tight';letter-spacing:-.03em;margin-bottom:6px}
.row p{font:400 23px/1.4 Inter;color:#6B6F76}
''', f'''<div class="s">
{header(False)}
<div class="mono abs" style="right:96px;top:88px;font-size:18px;color:#C96F00">No. 03 · Mengapa kami</div>
<div class="big">4</div>
<div class="col">
<h1 class="T" style="font-size:70px;font-weight:800;margin-bottom:30px">Les privat yang menyesuaikan anak.</h1>
{pil_html}
</div>
<div class="shot" style="left:96px;top:800px;width:350px;height:420px;border-radius:200px 200px 24px 24px;box-shadow:0 26px 40px -24px rgba(29,29,31,.5)"><img src="{img('sekarK')}" alt="Kakak tentor menunjuk papan tulis di kelas" style="object-position:82% 50%"></div>
<div class="ft" style="color:#1D1D1F;left:auto;right:96px">Langkah Pasti Menuju Prestasi</div>
</div>''')

# ---------- 04-1 · blok warna ----------
page('V2-P04-1', 'V2 04 Gaya Belajar Cover', '''
.s{background:'''+GO+''';color:#fff}
.hl{display:inline-block;background:linear-gradient(100deg,#0F4E86,#1F7FC4);padding:0 22px 12px;transform:rotate(-2deg);margin-top:14px}
.tab{position:absolute;bottom:0;height:300px;border-radius:28px 28px 0 0;padding:24px 26px}
.tab span{font-size:20px}
''', f'''<div class="s">
{header(True)}
<div class="mono abs pg" style="color:#fff">1 / 5</div>
<h1 class="T abs" style="left:90px;top:230px;width:900px;font-size:118px;font-weight:900">Anak Anda belajar dengan cara<br><span class="hl">yang mana?</span></h1>
<div class="tab" style="left:96px;width:300px;background:linear-gradient(180deg,#FFFFFF,#F7EBDD);color:#1F7FC4"><span class="mono">01 Visual</span></div>
<div class="tab" style="left:330px;width:300px;background:linear-gradient(180deg,#4AA6E8,#1F7FC4);bottom:-60px"><span class="mono">02 Auditori</span></div>
<div class="tab" style="left:564px;width:300px;background:linear-gradient(180deg,#1F6FB0,#0B3F78);bottom:-120px"><span class="mono">03 Kinestetik</span></div>
<div class="shot" style="left:610px;top:690px;width:370px;height:420px;border-radius:30px;border:8px solid #fff;transform:rotate(4deg);box-shadow:0 30px 50px -26px rgba(120,40,0,.6);z-index:4"><img src="{img('zahraK')}" alt="Murid SD berhijab bingung memegang pipi di kamar"></div>
<div class="abs" style="left:96px;top:870px;font:600 26px 'Inter Tight'">Geser untuk mengenali &nbsp;→</div>
{FT_D.replace('style="color:#fff"','style="color:#fff;bottom:auto;top:1290px;opacity:0"')}
</div>''')

# ---------- 04-2/3/4 · kartu rapor ----------
TYPES = [('Visual', 'Belajar lewat melihat', 'tariK', '#1F7FC4', '#E3F0FA',
          ['Mudah mengingat lewat gambar, warna, dan diagram', 'Senang mencatat dan membuat coretan', 'Lebih fokus jika materi ditunjukkan', 'Mudah terdistraksi oleh hal yang berantakan'],
          ['Pakai peta pikiran & stabilo warna', 'Tempel ringkasan di meja belajar']),
         ('Auditori', 'Belajar lewat mendengar', 'aisyahK', '#F39A1E', '#FDEBD3',
          ['Mudah mengingat apa yang didengar', 'Senang bercerita dan berdiskusi', 'Sering membaca dengan bersuara', 'Mudah terganggu oleh suara bising'],
          ['Minta anak menjelaskan ulang', 'Ubah hafalan jadi irama atau lagu']),
         ('Kinestetik', 'Belajar lewat bergerak & mencoba', 'bayuR', '#0F4E86', '#E3F0FA',
          ['Sulit duduk diam terlalu lama', 'Lebih paham setelah mencoba langsung', 'Senang merakit, menyusun, dan bergerak', 'Sering memakai gerakan tangan saat bicara'],
          ['Pakai benda nyata: koin, balok', 'Jeda gerak singkat tiap 20–25 menit'])]
CHECK = '<svg width="34" height="30" viewBox="0 0 34 30"><path d="M3 16 C8 19 11 24 13 27 C17 18 23 9 31 3" stroke="#E8860C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
for i, (nm, sub, k, col, tint, ciri, tips) in enumerate(TYPES):
    col2 = ['#5BB4F0', '#FFC46B', '#2C8EDA'][i]
    li = ''.join(f'<li>{CHECK}<span>{c}</span></li>' for c in ciri)
    tp = ''.join(f'<p>— {t}</p>' for t in tips)
    page(f'V2-P04-{i+2}', f'V2 04 {nm}', f'''
.s{{background:{GC};color:#1D1D1F}}
.card{{position:absolute;left:96px;right:96px;top:190px;bottom:150px;background:#fff;border:3px solid #1D1D1F;border-radius:26px;box-shadow:12px 12px 0 #1D1D1F;overflow:hidden}}
.strip{{background:linear-gradient(120deg,{col},{col2});color:#fff;padding:28px 36px 30px}}
.strip .mono{{font-size:20px;opacity:.9}}
.strip h1{{font:900 108px/.9 'Inter Tight';letter-spacing:-.055em;margin-top:10px}}
.strip .sb{{font:600 30px 'Inter Tight';margin-top:8px;opacity:.95}}
.av{{position:absolute;right:30px;top:24px;width:250px;height:250px;border-radius:50%;background:{tint};border:3px solid #1D1D1F;overflow:hidden}}
.av img{{width:100%;height:100%;object-fit:cover;display:block}}
ul{{list-style:none;padding:26px 36px 0}}
li{{display:flex;gap:18px;align-items:flex-start;padding:20px 0;font:500 32px/1.32 Inter;letter-spacing:-.01em;border-bottom:1.5px dashed #E9E2D6}}
li svg{{flex:0 0 34px;margin-top:4px}}
.note{{position:absolute;right:34px;bottom:28px;width:460px;background:#FFE27A;padding:22px 26px 26px;transform:rotate(2.5deg);box-shadow:0 14px 24px -14px rgba(0,0,0,.35)}}
.note .mono{{font-size:15px;color:#7A5A00}}
.note p{{font:700 40px/1.1 Caveat;margin-top:8px;color:#1D1D1F}}
''', f'''<div class="s">
{header(False)}
<div class="mono abs pg" style="color:#1D1D1F">{i+2} / 5</div>
<div class="card">
<div class="strip"><div class="mono">Tipe 0{i+1} / 03</div><h1>{nm}</h1><div class="sb">{sub}</div></div>
<div class="av"><img src="{img(k)}" alt="Murid gaya belajar {nm}"></div>
<ul>{li}</ul>
<div class="note"><div class="mono">Cara mendampingi di rumah</div>{tp}</div>
</div>
{FT_L}
</div>''')

# ---------- 04-5 · CTA blok biru ----------
page('V2-P04-5', 'V2 04 Ajakan', '''
.s{background:'''+GB+''';color:#fff}
.q{position:absolute;right:-180px;bottom:-200px;width:760px;height:760px;border-radius:50%;background:radial-gradient(60% 60% at 30% 25%,#FFC46B,#F08A12 70%)}
.tk{position:absolute;left:96px;top:950px;display:flex;background:#fff;color:#1D1D1F;border-radius:18px;overflow:hidden}
.tk .a{padding:26px 30px;border-right:3px dashed #1F7FC4}
.tk .b{padding:26px 30px;font:800 34px 'Inter Tight';color:#0F4E86;letter-spacing:-.02em;display:flex;align-items:center}
''', f'''<div class="s">
{header(True)}
<div class="mono abs pg" style="color:#fff">5 / 5</div>
<div class="q"></div>
<h1 class="T abs" style="left:90px;top:230px;font-size:150px;font-weight:900">Belum<br>yakin?</h1>
<h2 class="T abs" style="left:96px;top:540px;width:560px;font-size:76px;font-weight:800;color:#FFC266;line-height:.98">Kenali bersama kami.</h2>
<p class="abs" style="left:96px;top:740px;width:470px;font:400 27px/1.42 Inter;color:rgba(255,255,255,.9)">Tentor Prestama membantu memetakan gaya belajar anak sebelum menyusun langkah belajarnya.</p>
<div class="tk"><div class="a mono" style="font-size:17px;color:#1F7FC4">Konsultasi<br>WhatsApp</div><div class="b">{WA}</div></div>
<div class="shot" style="left:610px;top:430px;width:380px;height:500px;border-radius:190px 190px 26px 26px;border:8px solid #fff;box-shadow:0 30px 50px -26px rgba(0,20,60,.6)"><img src="{img('dindaT')}" alt="Kakak tentor berhijab melambai di teras rumah"></div>
{FT_D}
</div>''')

# ---------- 05-1 · bingkai lengkung ----------
page('V2-P05-1', 'V2 05 Kenali Dulu', '''
.s{background:'''+GC+''';color:#1D1D1F}
.arch{position:absolute;left:440px;right:96px;top:470px;bottom:150px;border-radius:300px 300px 26px 26px;overflow:hidden;background:#D9E9F6}
.arch img{position:absolute;height:100%;left:50%;transform:translateX(-50%)}
.num{display:inline-grid;place-items:center;width:96px;height:96px;border:4px solid currentColor;border-radius:50%;font:800 52px 'Inter Tight';letter-spacing:0;vertical-align:middle;margin-right:22px}
''', f'''<div class="s">
{header(False)}
<div class="mono abs pg" style="color:#1D1D1F">1 / 2</div>
<h1 class="T abs" style="left:90px;top:220px;font-size:118px;font-weight:900;line-height:1.02"><span class="num" style="color:#F39A1E">1</span>Kenali dulu,<br><span style="color:#1F7FC4"><span class="num">2</span>baru ajari.</span></h1>
<div class="arch"><img src="{img('lesDiRumah')}" alt="Kakak tentor mendampingi murid di meja belajar rumah"></div>
<p class="abs" style="left:96px;top:560px;width:310px;font:500 30px/1.42 Inter;letter-spacing:-.01em">Empat langkah yang kami jalani bersama setiap murid, langsung di rumah.</p>
<div class="abs mono" style="left:96px;top:1100px;font-size:20px;color:#1F7FC4">Geser →</div>
{FT_L}
</div>''')

# ---------- 05-2 · jalur bertitik ----------
STEPS = [('Mengenali', 'Memetakan gaya belajar dan kemampuan awal murid.'),
         ('Merancang', 'Menyusun langkah belajar yang sesuai kebutuhannya.'),
         ('Mendampingi', 'Tentor datang ke rumah atau mengajar online, dengan metode yang paling cocok.'),
         ('Mengevaluasi', 'Perkembangan dipantau dan dikomunikasikan kepada orang tua.')]
pos = [(150, 470, 'l'), (600, 650, 'r'), (150, 850, 'l'), (600, 1030, 'r')]
st = ''.join(f'''<div class="stp" style="left:{x}px;top:{y}px"><span class="dot" style="background:{'linear-gradient(150deg,#FFC46B,#F08A12)' if i%2==0 else 'linear-gradient(150deg,#5BB4F0,#1564A8)'}">{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></div>''' for i, ((t, d), (x, y, _)) in enumerate(zip(STEPS, pos)))
page('V2-P05-2', 'V2 05 Empat Langkah', '''
.s{background:'''+GC+''';color:#1D1D1F}
.stp{position:absolute;width:390px;display:grid;grid-template-columns:88px 1fr;gap:14px;align-items:start}
.dot{display:grid;place-items:center;width:88px;height:88px;border-radius:50%;color:#fff;font:900 46px 'Inter Tight'}
.stp>div{background:#fff;padding:4px 18px 14px;border-radius:18px;box-shadow:0 10px 24px -18px rgba(29,29,31,.35)}
.stp h3{font:800 38px/1 'Inter Tight';letter-spacing:-.03em;margin:8px 0 8px}
.stp p{font:400 23px/1.4 Inter;color:#6B6F76}
''', f'''<div class="s">
{header(False)}
<div class="mono abs pg" style="color:#1D1D1F">2 / 2</div>
<h1 class="T abs" style="left:90px;top:215px;font-size:92px;font-weight:900">Empat langkah<br><span style="color:#F39A1E">Prestama.</span></h1>
<svg class="abs" style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350"><path d="M194 514 C194 600 640 600 644 694 C648 790 194 790 194 894 C194 990 640 980 644 1074" stroke="#1D1D1F" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round" fill="none"/></svg>
{st}
<div class="hand abs" style="right:96px;top:300px;font-size:44px;color:#1F7FC4;transform:rotate(-4deg)">dikabari terus ke orang tua!</div>
{FT_L}
</div>''')

# ---------- 06 · lembar ujian + LJK ----------
OPT = [('A', '1½ kg'), ('B', '1¾ kg'), ('C', '2¼ kg'), ('D', '1¼ kg')]
ljk = ''.join(f'<div class="opt"><span class="bub">{l}</span>{o}</div>' for l, o in OPT)
page('V2-P06', 'V2 06 Tantangan', '''
.s{background-color:#FFFDF7;background-image:linear-gradient(transparent 55px,#D7E7F5 55px,#D7E7F5 57px);background-size:100% 57px;color:#1D1D1F}
.margin{position:absolute;left:150px;top:0;bottom:0;width:3px;background:#F2A0A0}
.opt{display:flex;align-items:center;gap:22px;font:600 40px 'Inter Tight';letter-spacing:-.02em;height:76px}
.bub{display:grid;place-items:center;width:58px;height:58px;border:3px solid #1D1D1F;border-radius:50%;font:700 26px 'IBM Plex Mono'}
.timer{position:absolute;right:96px;top:200px;width:190px;height:190px;border-radius:50%;background:radial-gradient(70% 70% at 30% 25%,#FFC46B,#F08A12 75%);color:#fff;display:grid;place-items:center;text-align:center;transform:rotate(8deg);box-shadow:0 14px 24px -12px rgba(150,80,0,.55)}
''', f'''<div class="s">
<div class="margin"></div>
{header(False)}
<div class="timer"><div><div class="T" style="font-size:78px;font-weight:900">30</div><div class="mono" style="font-size:18px">detik</div></div></div>
<div class="mono abs" style="left:180px;top:228px;font-size:22px;color:#C96F00">Lembar tantangan #1 · Matematika SD</div>
<div class="abs" style="left:180px;top:280px;font:500 30px Inter;color:#6B6F76">Nama: <span class="hand" style="font-size:52px;color:#1F7FC4">kamu!</span></div>
<p class="abs" style="left:180px;top:400px;width:760px;font:500 44px/1.3 Inter;letter-spacing:-.015em">Ibu membeli 2½ kg gula, lalu memakai ¾ kg untuk membuat kue. <b>Berapa sisa gula Ibu?</b></p>
<div class="abs" style="left:180px;top:700px;display:grid;grid-template-columns:1fr 1fr;column-gap:60px;row-gap:8px">{ljk}</div>
<div class="shot" style="left:650px;top:860px;width:330px;height:380px;border:10px solid #fff;border-bottom-width:44px;transform:rotate(4deg);box-shadow:0 22px 34px -20px rgba(29,29,31,.5)"><img src="{img('dimasK')}" alt="Murid SD berpikir memegang pensil di kelas"></div><span class="abs" style="left:770px;top:842px;width:110px;height:34px;background:rgba(255,226,122,.85);transform:rotate(-4deg)"></span>
<div class="hand abs" style="left:180px;top:930px;width:440px;font-size:48px;line-height:1.05;color:#1D1D1F;transform:rotate(-2deg)">Tulis jawabanmu di kolom komentar ya!</div>
<div class="abs" style="left:180px;top:1100px;width:430px;font:500 23px/1.4 Inter;color:#6B6F76">Pembahasan lengkapnya tayang di Reels besok.</div>
{FT_L.replace('left:96px','left:180px')}
</div>''')

# ---------- 07 · tentor + gelembung tipe murid ----------
TAGS = [('bayuR', 'Yang aktif dan sulit diam', 'left:96px', 570), ('aisyahK', 'Yang pemalu', 'left:96px', 670), ('tariK', 'Yang cepat bosan', 'left:96px', 770), ('nisaH', 'Yang butuh waktu lebih', 'left:96px', 870)]
tags = ''.join(f'<div class="tag" style="{x};top:{y}px"><span class="av"><img src="{img(k)}" alt=""></span>{t}</div>' for k, t, x, y in TAGS)
page('V2-P07', 'V2 07 Tentor', '''
.s{background:'''+GB+''';color:#fff}
.tag{position:absolute;display:flex;align-items:center;gap:14px;padding:10px 26px 10px 10px;border-radius:999px;background:#fff;color:#1D1D1F;font:700 27px 'Inter Tight';letter-spacing:-.02em;z-index:5;box-shadow:0 14px 26px -14px rgba(0,0,0,.45)}
.tag .av{width:64px;height:64px;border-radius:50%;overflow:hidden;background:#FDEBD3;position:relative}
.tag .av img{width:100%;height:100%;object-fit:cover;display:block}
''', f'''<div class="s">
{header(True)}
<div class="mono abs" style="right:96px;top:88px;font-size:18px;color:#FFC266">Tentor Prestama</div>
<h1 class="T abs" style="left:90px;top:215px;width:900px;font-size:92px;font-weight:800">Berpengalaman dengan beragam karakter murid.</h1>
<div class="shot" style="left:440px;top:560px;width:540px;height:620px;border-radius:270px 270px 30px 30px;border:8px solid rgba(255,255,255,.9);box-shadow:0 30px 60px -30px rgba(0,20,60,.7)"><img src="{img('aryaK')}" alt="Kakak tentor bersedekap tersenyum di depan papan tulis kelas"></div>
{tags}
<p class="abs" style="left:96px;top:1050px;width:300px;font:500 25px/1.4 Inter;color:rgba(255,255,255,.92)">Setiap murid didampingi sesuai dirinya, langsung di rumah.</p>
{FT_D}
</div>''')

# ---------- 08-1 · kalender sobek ----------
page('V2-P08-1', 'V2 08 TKA Cover', '''
.s{background:'''+GB+''';color:#fff}
.cal{position:absolute;left:96px;top:470px;width:560px;height:560px;background:#fff;color:#0F4E86;border-radius:22px;transform:rotate(-4deg);box-shadow:16px 20px 0 rgba(15,78,134,.55);overflow:hidden}
.cal .top{height:110px;background:linear-gradient(120deg,#FFC46B,#F08A12);position:relative}
.ring{position:absolute;top:-20px;width:30px;height:70px;border-radius:15px;background:#0F4E86}
.cal .yr{font:900 230px/.9 'Inter Tight';letter-spacing:-.07em;text-align:center;margin-top:40px}
.cal .lb{text-align:center;font-size:22px;color:#1F7FC4;margin-top:24px}
.tear{position:absolute;left:0;right:0;bottom:0;height:26px;background:radial-gradient(circle at 13px 26px,#1C78C0 12px,transparent 13px) 0 0/26px 26px repeat-x}
''', f'''<div class="s">
{header(True)}
<div class="mono abs pg" style="color:#fff">1 / 2</div>
<div class="mono abs" style="left:96px;top:225px;font-size:22px;color:#FFC266">Info pendidikan · SD &amp; SMP</div>
<h1 class="T abs" style="left:90px;top:275px;font-size:150px;font-weight:900">Sudah dekat.</h1>
<div class="cal"><div class="top"><span class="ring" style="left:120px"></span><span class="ring" style="left:410px"></span></div><div class="yr">2027</div><div class="mono lb">Tes Kemampuan Akademik</div><div class="tear"></div></div>
<div class="shot" style="left:716px;top:470px;width:270px;height:330px;border-radius:24px;border:7px solid #fff;transform:rotate(5deg);box-shadow:0 26px 44px -24px rgba(0,20,60,.6)"><img src="{img('salmaR')}" alt="Murid SMP berhijab membaca buku di ruang tamu"></div>
<div class="shot" style="left:690px;top:800px;width:300px;height:380px;border-radius:24px;border:7px solid #fff;transform:rotate(-3deg);box-shadow:0 26px 44px -24px rgba(0,20,60,.6)"><img src="{img('fajarK')}" alt="Murid SMP menunjuk ke atas di kamar"></div>
<p class="abs" style="left:96px;top:1110px;width:520px;font:400 27px/1.4 Inter;color:rgba(255,255,255,.92)">Jadwal, mata uji, dan kegunaannya untuk SPMB jalur prestasi.</p>
<div class="abs mono" style="left:96px;top:1230px;font-size:20px">Geser →</div>
</div>''')

# ---------- 08-2 · tiket tanggal ----------
ROWS = [('Pendaftaran', '6 Jan – 7 Feb', 'Jan'), ('Simulasi', '1 – 4 Feb', 'Feb'), ('Ujian SMP/MTs', '29 Mar – 4 Apr', 'Mar'), ('Ujian SD/MI', '5 – 11 Apr', 'Apr')]
rows = ''.join(f'<div class="tkt"><div class="m mono" style="background:{"linear-gradient(150deg,#FFC46B,#F08A12)" if i%2==0 else "linear-gradient(150deg,#5BB4F0,#1564A8)"}">{m}<br>2027</div><div class="t"><span>{a}</span><b>{d}</b></div></div>' for i, (a, d, m) in enumerate(ROWS))
page('V2-P08-2', 'V2 08 Jadwal', '''
.s{background:'''+GC+''';color:#1D1D1F}
.tkt{display:flex;height:112px;margin-bottom:18px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 22px -16px rgba(29,29,31,.4)}
.tkt .m{width:150px;display:grid;place-items:center;text-align:center;color:#fff;font-size:20px;line-height:1.3;border-right:3px dashed #fff}
.tkt .t{flex:1;display:flex;align-items:center;justify-content:space-between;padding:0 34px}
.tkt span{font:500 28px Inter;color:#6B6F76}
.tkt b{font:800 38px 'Inter Tight';letter-spacing:-.03em}
.inf{border-top:2px solid #1D1D1F;padding-top:18px}
.inf .mono{font-size:17px;color:#C96F00}
.inf p{font:600 28px/1.3 'Inter Tight';letter-spacing:-.02em;margin-top:8px}
''', f'''<div class="s">
{header(False)}
<div class="mono abs pg" style="color:#1D1D1F">2 / 2</div>
<h1 class="T abs" style="left:90px;top:215px;font-size:110px;font-weight:900">Catat<br><span style="color:#1F7FC4">tanggalnya.</span></h1>
<div class="abs" style="left:96px;right:96px;top:470px">{rows}</div>
<div class="abs" style="left:96px;right:96px;top:1010px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
<div class="inf"><div class="mono">Mata uji</div><p>Matematika &amp; Bahasa Indonesia</p></div>
<div class="inf"><div class="mono">Kegunaan</div><p>SPMB jalur prestasi; bobot beda tiap daerah</p></div>
</div>
<p class="abs" style="left:96px;right:96px;top:1180px;font:400 20px/1.4 Inter;color:#6B6F76">Jadwal sementara berdasarkan pemberitaan media. Pantau informasi resmi Kemendikdasmen.</p>
{FT_L}
</div>''')

# ---------- 09 · dibelah diagonal ----------
page('V2-P09', 'V2 09 Rumah atau Online', '''
.s{background:'''+GB+''';color:#fff}
.top{position:absolute;inset:0;background:'''+GO+''';clip-path:polygon(0 0,100% 0,100% 50%,0 62%)}
.fr{position:absolute;border-radius:26px;overflow:hidden;border:8px solid #fff;box-shadow:0 22px 40px -22px rgba(0,0,0,.5)}
.fr img{width:100%;height:100%;object-fit:cover;display:block}
.wa{position:absolute;right:96px;top:1170px;padding:20px 30px;border-radius:999px;background:#fff;color:#0F4E86;font:800 30px 'Inter Tight';letter-spacing:-.02em}
''', f'''<div class="s">
<div class="top"></div>
{header(True)}
<div class="mono abs" style="left:96px;top:215px;font-size:22px">Tentor datang</div>
<h1 class="T abs" style="left:88px;top:255px;font-size:150px;font-weight:900">ke rumah.</h1>
<div class="abs" style="left:96px;top:420px;font:600 30px 'Inter Tight'">Kota Jogja dan sekitarnya</div>
<div class="fr" style="left:600px;top:470px;width:400px;height:300px;transform:rotate(4deg)"><img src="{img('tentorDatang')}" alt="Tentor datang ke rumah disambut ibu dan anak"></div>
<div class="fr" style="left:96px;top:830px;width:420px;height:290px;transform:rotate(-3deg)"><img src="{img('lesOnline')}" alt="Anak belajar online dengan tentor lewat laptop"></div>
<div class="mono abs" style="right:96px;top:850px;font-size:22px;text-align:right">Di luar Jogja?</div>
<h2 class="T abs" style="right:92px;top:890px;font-size:132px;font-weight:900;text-align:right">online.</h2>
<div class="abs" style="right:96px;top:1035px;font:600 30px 'Inter Tight';text-align:right">Dari mana saja</div>
<div class="wa">WhatsApp {WA}</div>
{FT_D}
</div>''')
print('v2 done')
