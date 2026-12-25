"""Desain 3D Prestama: contoh post + frame organik. Jalankan: python3 build.py
Pemersatu semua desain = "lengkung buku": pita bawah yang tepi atasnya mengikuti halaman buku di logo."""
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
NAVY, BLUE, ORANGE, CREAM = '#0B2E52', '#1F7FC4', '#F39A1E', '#FBF8F3'
# warna pita: (isi, garis halaman, teks, wordmark1, wordmark2, logo)
BAND = {'cream': (CREAM, BLUE, NAVY, ORANGE, BLUE, 'logo-blue-orange'),
        'blue': (BLUE, ORANGE, '#fff', '#fff', '#fff', 'logo-white'),
        'orange': (ORANGE, CREAM, NAVY, NAVY, NAVY, 'logo-navy')}

def curve(y, w=1080, dip=62):
    c = w / 2  # halaman kiri dan kanan bertemu di punggung buku
    return f'M0 {y} C{c*.42:.0f} {y-6} {c*.78:.0f} {y+dip*.32:.0f} {c:.0f} {y+dip} C{w-c*.78:.0f} {y+dip*.32:.0f} {w-c*.42:.0f} {y-6} {w} {y}'

def band(kind, top, H, right='', body='', logo_y=None):
    fill, line, ink, w1, w2, logo = BAND[kind]
    ly = logo_y if logo_y is not None else H - 104
    return f'''<svg class="abs" width="1080" height="{H}" viewBox="0 0 1080 {H}">
<path d="{curve(top)} V{H} H0Z" fill="{line}"/><path d="{curve(top+20)} V{H} H0Z" fill="{fill}"/></svg>{body}
<div class="logo" style="top:{ly}px;color:{w1}"><img src="../assets/{logo}.png"><div><b>PRESTAMA</b><i style="color:{w2}">EDUCATION</i></div></div>
<div class="right" style="top:{ly}px;color:{ink}">{right}</div>'''

def img(name, style='width:1080px;left:0;top:0'): return f'<img class="abs" src="aset/{name}.jpg" style="{style}">'
def T(html, x, y, size, color, w=950): return f'<h1 style="left:{x}px;top:{y}px;font-size:{size}px;color:{color};width:{w}px">{html}</h1>'
def P(html, x, y, size, color, w=900, wt=500): return f'<p style="left:{x}px;top:{y}px;font-size:{size}px;color:{color};width:{w}px;font-weight:{wt}">{html}</p>'

X = 72
P1 = img('tentor-murid', 'width:1110px;left:-15px;top:-52px;filter:brightness(1.09) saturate(1.04)') + T('Satu tentor,<br>satu murid.', X, 76, 146, NAVY) + \
  band('cream', 1056, 1350, body=P('Les privat SD &amp; SMP. Tentor datang ke rumah di Kota Jogja dan sekitarnya, atau online dari mana saja.', X, 1136, 33, NAVY, 936),
       right='<b style="font-size:38px">WA 0857-0226-7143</b>')
P2 = img('nisa-martabak') + T('Martabak 8 potong,<br>dimakan 1.', X, 84, 102, '#fff', 1000) + \
  band('cream', 1180, 1350, right='<b>Sisanya berapa bagian?</b><br>Tulis pecahannya di komentar')
P3 = img('warung', 'width:1170px;left:-60px;top:-92px') + T('Latihan<br>hitung di<br>warung.', X, 80, 132, NAVY, 640) + \
  P('Titip Rp20.000 untuk belanja Rp13.500. Biarkan si kecil yang menghitung kembaliannya.', X, 530, 36, NAVY, 430) + \
  band('blue', 1180, 1350, right='<b>Simpan untuk liburan</b><br>Besok belanjanya bareng si kecil')
P4 = '<div class="abs" style="inset:0;background:#F5991A"></div>' + img('dimas-mikir', 'width:1080px;left:0;top:22px') + T('PR-nya<br>susah?', X, 76, 190, NAVY) + P('Mulai dari satu<br>pertanyaan kecil.', X, 520, 46, NAVY, 400, 600) + \
  band('cream', 1180, 1350, right='<b>Geser, ini pertanyaannya</b>')
SOAL = f'''<svg class="abs" style="left:72px;top:500px" width="936" height="520" viewBox="0 0 936 520">
<rect width="936" height="520" rx="20" fill="#fff"/><g stroke="#D8E6F1" stroke-width="2">{''.join(f'<path d="M0 {y}H936"/>' for y in (104,208,312,416))}</g><path d="M92 0V520" stroke="#F3B9A8" stroke-width="3"/>
<g font-family="Inter Tight" font-weight="600" font-size="54" fill="{NAVY}"><text x="130" y="88">24 × 15 = ?</text><text x="130" y="192">24 × 5 = 120</text><text x="130" y="296">24 × 10 = ...</text><text x="130" y="400">120 + ... = ...</text></g>
<path d="M112 268C108 222 220 214 330 220C452 226 486 250 474 284C462 322 330 326 228 322C150 319 108 304 118 262" fill="none" stroke="{ORANGE}" stroke-width="8" stroke-linecap="round"/>
<path d="M486 268C530 262 552 262 580 270" fill="none" stroke="{ORANGE}" stroke-width="8" stroke-linecap="round"/>
<text x="600" y="288" font-family="DM Serif Display" font-style="italic" font-size="56" fill="#B85F00">Yang ini.</text></svg>'''
P5 = f'<div class="abs" style="inset:0;background:#E9F1F7"></div>' + T('“Bagian mana yang bikin bingung?”', X, 76, 104, NAVY, 936) + \
  P('Si kecil tinggal menunjuk satu bagian. Dari situ, Bunda atau Ayah tahu harus mulai membantu dari mana.', X, 330, 37, NAVY, 900) + SOAL + \
  band('blue', 1180, 1350, right='<b>Coba malam ini</b><br>saat menemani PR')
P6 = img('fajar-sepatu', 'width:1080px;left:0;top:-1862px;transform:scaleY(-1)') + img('fajar-sepatu', 'width:1080px;left:0;top:50px') + P('Bahas Soal · Matematika SMP', X, 256, 38, '#fff', 900, 600) + T('Diskon 20%<br>+ 10%, jadi<br>30%?', X, 312, 130, '#fff') + \
  band('cream', 1690, 1920, logo_y=1782, right='<b style="font-size:44px">Belum tentu.</b>')
# contoh pemakaian frame
ex = 'width:1080px;left:0;'
def feedframe(k, right=''): return band(k, 1180, 1350, right=right)
def storyframe(k, title=''): return band(k, 1330, 1920, logo_y=1592, body=(T(title, X, 1424, 66, BAND[k][2], 936) if title else ''))
PAGES = {'01-layanan': (P1,1350), '02-soal-martabak': (P2,1350), '03-tips-warung': (P3,1350), '04-carousel-1': (P4,1350), '04-carousel-2': (P5,1350), '05-cover-reels': (P6,1920),
  'contoh-organik-feed': (img('contoh-foto', ex+'top:-330px') + feedframe('blue', '<b>Istirahat dulu,</b><br>gorengannya masih hangat'),1350),
  'contoh-organik-story': (img('contoh-foto', ex+'top:-300px') + storyframe('cream','Jeda sebentar, lalu lanjut satu soal lagi.'),1920)}
for k in BAND:
    PAGES[f'frame/feed-{k}'] = (feedframe(k),1350); PAGES[f'frame/story-{k}'] = (storyframe(k),1920)
CSS = '''*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif}
.abs,h1,p{position:absolute}h1{font-weight:800;line-height:1.02;letter-spacing:-.015em}p{line-height:1.3}
.logo{position:absolute;left:72px;height:64px;display:flex;align-items:center;gap:16px;font-family:Montserrat;font-weight:800;line-height:.95}
.logo img{height:62px}.logo b,.logo i{display:block;font-style:normal;font-weight:800}.logo b{font-size:32px}.logo i{font-size:25.8px;letter-spacing:.035em}
.right{position:absolute;right:72px;height:64px;display:flex;flex-direction:column;justify-content:center;text-align:right;font-size:30px;line-height:1.22;font-weight:500}.right br{display:none}.right b{font-weight:700}'''
jobs = []
for n, (h, H) in PAGES.items():
    f = f'{D}/_{n.replace("/","-")}.html'
    open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="../fonts/fonts.css"><style>{CSS}body{{height:{H}px}}</style>{h}')
    fr = n.startswith('frame/'); jobs.append([f, f'{D}/{n}.png' if fr else f'{D}/hasil/{n}.jpg', H, fr])
JS = '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const J=%s;
await Promise.all([0,1,2].map(async k=>{const p=await b.newPage();for(let i=k;i<J.length;i+=3){const [f,o,H,t]=J[i];await p.setViewportSize({width:1080,height:H});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
await p.screenshot(t?{path:o,omitBackground:true}:{path:o,type:'jpeg',quality:94});}}));await b.close()})()''' % json.dumps(jobs)
subprocess.run(['node', '-e', JS], check=True)
for j in jobs: os.remove(j[0])
print(len(jobs), 'file')
