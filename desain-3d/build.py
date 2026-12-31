"""Rework post Prestama: gaya v2 yang sudah disetujui (jadwal/feedv3.py) + karakter 3D dari rig3d/. python3 build.py
Keluaran: hasil/*.jpg (post, cover, contoh frame) dan frame/*.png (bingkai foto organik, area foto transparan)."""
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
ns = {}; exec(open(f'{R}/jadwal/feedv3.py').read().replace("R = '/home/user/prestamadailypost'", f"R = {R!r}"), ns)
CSS = '<link rel="stylesheet" href="../fonts/fonts.css">' + ns['CSS'][ns['CSS'].index('<style>'):]
CSS += '''<style>.hd img{height:58px}.wm1{font-size:30px}.wm2{font-size:24.2px}.pg{font-size:30px;opacity:.9}.eb{font-size:32px!important}.orange .eb{opacity:1;font-weight:700}.ft{font-size:26px;opacity:.8}
.bgr{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.kartu{background:#fff;border-radius:28px;color:#1D1D1F;box-shadow:0 26px 60px -30px rgba(10,30,60,.45)}
.uk{position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:14px;padding:10px 18px;font:700 34px/1 "Inter Tight";color:#0F4E86;box-shadow:0 8px 20px -8px rgba(29,29,31,.35);z-index:12}
.st{height:1920px!important}.slide::after{opacity:.10}</style>'''
def pic(n):
    return f'file://{D}/aset3d/{n}.png'
def head(th, pg=''): return ns['head'](th, '', pg).replace('@@logo-w', '../assets/logo-white.png').replace('@@logo-c', '../assets/logo-blue-orange.png')
FT = '<div class="ft">Langkah Pasti Menuju Prestasi</div>'
def page(th, body, pg='', foot=True, cls=''): return f'<!doctype html><meta charset="utf-8">{CSS}<body><div class="slide {ns["THEME"][th]} {cls}">{body}{head(th, pg)}{FT if foot else ""}</div></body>'
def judul(eb, t, top=172, size=88, w=888): return f'<div class="abs z" style="left:96px;top:{top}px;width:{w}px"><div class="eb">{eb}</div><h1 class="T" style="font-size:{size}px;margin-top:18px;text-wrap:initial">{t}</h1></div>'
bg = lambda n: f'<img class="bgr" src="{pic(n)}">'
teduh = lambda c, h: f'<div class="abs" style="left:0;right:0;top:0;height:{h}px;background:linear-gradient(180deg,{c},transparent)"></div>'

P = {}
P['01-layanan'] = page('B', f'<img class="bgr" src="{pic("layanan")}" >' + teduh('rgba(14,74,134,.72)', 620) + judul('Les privat SD &amp; SMP', 'Libur semester,<br><em>belajar tetap jalan.</em>', size=86) +
  '''<div class="kartu abs z" style="left:64px;right:64px;top:1186px;padding:26px 38px;display:flex;justify-content:space-between;align-items:center"><span style="font:500 30px/1.36 Inter;color:#3A3A3F">Ke rumah: Kota Jogja dan sekitarnya<br>Di luar Jogja? Bisa online</span>
  <span style="text-align:right;font:500 28px/1.3 Inter;color:#6E6E73">WhatsApp<br><b style="font:800 40px/1.1 'Inter Tight';color:#1F7FC4">0857-0226-7143</b></span></div>''', foot=False)
J = json.load(open(f'{D}/aset3d/kebun.json')); mid = lambda a, b, dx=0, dy=0: f'left:{(J[a][0]+J[b][0])/2+dx:.0f}px;top:{(J[a][1]+J[b][1])/2+dy:.0f}px'
ops = ''.join(f'<div class="kartu" style="background:#DDECF8;box-shadow:none;padding:20px 0;display:flex;flex-direction:column;align-items:center;gap:8px;border-radius:22px"><b style="font:700 28px/1 Inter Tight;color:#C96F00">{a}</b><b style="font:800 42px/1 Inter Tight">{b}</b></div>' for a, b in [('A', '9 m²'), ('B', '87 m²'), ('C', '96 m²'), ('D', '105 m²')])
P['02-tantangan'] = page('C', bg('kebun') + '<div class="abs" style="inset:0;background:linear-gradient(180deg,#fff 45%,#F6EEDF);mix-blend-mode:multiply"></div>' + judul('Tantangan Matematika SD', 'Berapa luas<br>kebun <em>tanpa<br>kolam?</em>', size=88, w=640) +
  f'<div class="uk" style="{mid("A","B",0,34)}">12 m</div><div class="uk" style="{mid("B","C",38,0)}">8 m</div><div class="uk" style="{mid("k1","k2",0,-34)};font-size:30px;padding:8px 14px">3 m × 3 m</div>' +
  f'<div class="abs z" style="left:64px;right:64px;top:1096px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px">{ops}</div><div class="abs z" style="left:64px;right:64px;top:1258px;display:flex;justify-content:space-between;font:600 31px/1 Inter Tight;color:#0F4E86"><span>Tulis jawabanmu di komentar</span><span style="color:#6E6E73;font-weight:500">Pembahasan di Reels besok</span></div>', foot=False)
P['03-semangat'] = page('O', bg('wajar') + judul('Semangat belajar', 'Belum bisa<br>semua?<br><em>Wajar.</em>', size=124, w=700) +
  '''<div class="kartu abs z" style="left:64px;right:64px;top:1200px;padding:32px 38px;font:600 38px/1.3 Inter Tight">Pilih satu bab dulu malam ini. <span style="color:#6E6E73;font-weight:500">Besok lanjut lagi.</span></div>''', foot=False)
P['04-carousel'] = page('B', bg('langkah') + teduh('rgba(14,74,134,.6)', 560) + judul('Tips belajar', 'Satu bab? <em>Pecah<br>jadi 4 langkah.</em>', size=92), pg='1/5').replace('class="ft"', 'class="ft" style="bottom:36px"')
P['05-cover-reels'] = f'''<!doctype html><meta charset="utf-8">{CSS}<body><div class="slide blue st"><img class="bgr" src="{pic('cover')}" style="transform:translateY(90px) scale(1.07);transform-origin:50% 100%">{teduh('rgba(14,74,134,.55)', 900)}
<div class="hd" style="top:264px;left:72px;right:72px"><span style="background:#fff;color:#0F4E86;border-radius:16px;padding:16px 24px;font:700 32px/1 Inter Tight">BAHAS SOAL</span><img src="../assets/logo-white.png" style="margin-left:auto"><div class="wm"><span class="wm1">PRESTAMA</span><span class="wm2">EDUCATION</span></div></div>
<div class="abs z" style="left:72px;top:360px;width:940px"><div class="eb" style="font-size:36px!important">TKA SD · Soal cerita</div><h1 class="T" style="font-size:118px;margin-top:16px;line-height:1">Ada “sisa”,<br><em>pasti<br>dikurangi?</em></h1></div></div></body>'''

# ---- bingkai foto organik: latar v2, foto di jendela bersudut bulat, satu tokoh 3D di pojok
TOKOH = {'C': ('stiker-dimas', 'cream'), 'B': ('stiker-aisyah', 'blue'), 'O': ('stiker-tari', 'orange')}
def bingkai(th, story, eb='', cap='', isi=False):
    H = 1920 if story else 1350; x, y, w, h = (56, 372, 968, 1010) if story else (56, 156, 968, 920); r = 40; n, _ = TOKOH[th]
    lubang = f"path(evenodd,'M0 0H1080V{H}H0Z M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z')"
    ink = {'C': '#1D1D1F', 'B': '#fff', 'O': '#0B2E52'}[th]; ty = y + h + (40 if story else 36); hd = head(th).replace('class="hd"', f'class="hd" style="top:{264 if story else 58}px;left:64px;right:64px"')
    foto = f'<div class="abs" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;background:#D5E3EE;display:grid;place-items:center;font:600 44px/1.3 Inter Tight;color:#5E7F9B;text-align:center">Taruh foto<br>kegiatan di sini</div>' if isi else ''
    kh = 690 if story else 520; kb = 0
    fade = 'filter:drop-shadow(0 18px 30px rgba(10,30,60,.28))'
    latar = f'<div class="slide {ns["THEME"][th]} {"st" if story else ""}" style="position:absolute;inset:0;clip-path:{lubang}"></div>'
    teks = f'<div class="abs z" style="left:64px;top:{ty}px;width:{500 if story else 620}px;color:{ink}"><h1 style="font:800 {60 if story else 54}px/1.1 Inter Tight">{cap}</h1></div>' if cap else ''
    tok = f'<div class="abs" style="right:{-50 if story else 0}px;top:{H-kb-kh}px;height:{kh}px;width:{700 if story else 520}px;overflow:hidden;z-index:14"><img src="{pic(n)}" style="position:absolute;right:0;top:0;height:{kh*1.12:.0f}px;{fade}"></div>'
    return f'<!doctype html><meta charset="utf-8">{CSS}<body style="background:transparent"><div style="position:relative;width:1080px;height:{H}px;overflow:hidden" class="{ns["THEME"][th]}" id="f">{foto}{latar}{hd}{teks}{tok}</div><style>#f{{background:none!important}}</style></body>'
F = {}
for th in 'CBO':
    nm = TOKOH[th][1]; F[f'feed-{nm}'] = bingkai(th, 0); F[f'story-{nm}'] = bingkai(th, 1)
P['06-contoh-frame-feed'] = bingkai('C', 0, cap='Tulis judul singkat di sini.', isi=True); P['07-contoh-frame-story'] = bingkai('B', 1, cap='Tulis judul singkat di sini.', isi=True)
def render(jobs, skala=1):
    """jobs: [html, berkas keluaran, tinggi, transparan]"""
    J = []
    for k, (h, o, H, t) in enumerate(jobs): f = f'{D}/_{k}.html'; open(f, 'w').write(h); J.append([f, o, H, t])
    JS = '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const J=%s;
await Promise.all([0,1,2].map(async k=>{const p=await b.newPage({deviceScaleFactor:%d});for(let i=k;i<J.length;i+=3){const [f,o,H,t]=J[i];await p.setViewportSize({width:1080,height:H});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
await p.screenshot(t?{path:o,omitBackground:true}:{path:o,type:'jpeg',quality:94});}}));await b.close()})()''' % (json.dumps(J), skala)
    try: subprocess.run(['node', '-e', JS], check=True)
    finally: [os.remove(j[0]) for j in J]
    print(len(J), 'file')
if __name__ == '__main__':
    tinggi = lambda n: 1920 if 'story' in n or 'cover' in n else 1350
    render([(h, f'{D}/hasil/{n}.jpg', tinggi(n), False) for n, h in P.items()] + [(h, f'{D}/frame/{n}.png', tinggi(n), True) for n, h in F.items()])
