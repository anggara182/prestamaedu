"""Kerangka board feed v3 (Minggu 3 versi ulang, 23 Nov 2026).

Bingkai tetap (logo, eyebrow, footer, grain, palet Prestama), isi tiap post dirancang sendiri.
Gambar memakai placeholder @@nama"; resolve_local() -> file lokal, resolve_canvas() -> /_blob/id.
"""
import html as _h, os, re
R = '/home/user/prestamadailypost'
ASSETS = {  # nama placeholder -> file lokal (relatif R)
    'logo-w': 'assets/logo-white.png', 'logo-c': 'assets/logo-blue-orange.png',
    'bg-kamar': 'char/out-v3/bg-kamar.svg', 'bg-kelas': 'char/out-v3/bg-kelas.svg', 'bg-ruangtamu': 'char/out-v3/bg-ruangtamu.svg',
    'bg-teras': 'char/out-v3/bg-teras.svg', 'bg-halaman': 'char/out-v3/bg-halaman.svg',
}
for f in os.listdir(f'{R}/char/out-v7feedg'):
    if f.endswith('.svg'): ASSETS[f[:-4]] = f'char/out-v7feedg/{f}'
for f in os.listdir(f'{R}/char/out-v7w3b'):
    if f.startswith('g-scene-'): ASSETS[f[2:-4]] = f'char/out-v7w3b/{f}'
ASSETS['lineup-bayu'] = 'char/out-v7g/lineup-bayu.svg'
for f in os.listdir(f'{R}/char/out-v7w4'):
    if f.startswith('g-scene-'): ASSETS[f[2:-4]] = f'char/out-v7w4/{f}'
for f in os.listdir(f'{R}/char/out-w2v2'):
    if f.endswith('.svg'): ASSETS[f[:-4]] = f'char/out-w2v2/{f}'

INK, GRAY, OR, ORD, BL, BLD, CR = '#1D1D1F', '#6E6E73', '#F39A1E', '#E2620C', '#1F7FC4', '#0F4E86', '#FBF8F3'

CSS = """
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&amp;family=Caveat:wght@500;700&amp;family=Inter:wght@400;500;600;700&amp;family=Inter+Tight:wght@400;500;600;700;800;900&amp;family=Montserrat:wght@800&amp;display=swap">
<style>
*{box-sizing:border-box}
body{margin:0}
h1,h2,h3,p,ul{margin:0;padding:0}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.cream{background:radial-gradient(60% 42% at 100% 0%,rgba(243,154,30,.16),rgba(243,154,30,0) 70%),radial-gradient(60% 45% at 0% 100%,rgba(31,127,196,.12),rgba(31,127,196,0) 70%),linear-gradient(180deg,#FDFBF7,#F6F1E8);color:#1D1D1F}
.blue{background:radial-gradient(120% 90% at 85% 0%,#3497DC 0%,#1F7FC4 52%,#145E9E 100%);color:#fff}
.orange{background:radial-gradient(120% 90% at 85% 8%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%);color:#fff}
.slide::after{content:'';position:absolute;inset:0;z-index:30;pointer-events:none;opacity:.16;mix-blend-mode:soft-light;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")}
.hd{position:absolute;top:70px;left:96px;right:96px;display:flex;align-items:center;gap:14px;z-index:20}
.hd img{height:52px}
.wm{display:flex;flex-direction:column;font-family:Montserrat,sans-serif;font-weight:800;line-height:.92;letter-spacing:.01em}
.wm1{font-size:27px}.wm2{font-size:21.8px;letter-spacing:.035em}
.cream .wm1{color:#F39A1E}.cream .wm2{color:#1F7FC4}.blue .wm,.orange .wm{color:#fff}
.pg{margin-left:auto;font:600 22px/1 'Inter Tight',sans-serif;opacity:.65}
.ft{position:absolute;left:96px;bottom:62px;font:500 20px/1 'Inter Tight',sans-serif;opacity:.6;z-index:20}
.abs{position:absolute}.z{z-index:10}
.eb{font:600 28px/1.2 'Inter Tight',sans-serif;letter-spacing:-.005em}
.cream .eb{color:#C96F00}.blue .eb{color:#FFC266}.orange .eb{color:#fff;opacity:.95}
.T{font-family:'Inter Tight',sans-serif;font-weight:800;letter-spacing:-.015em;line-height:1.02;text-wrap:balance}
.T em{font:italic 400 1.06em/1 'DM Serif Display',serif;letter-spacing:0}
.cream .T em{color:#1F7FC4}.blue .T em{color:#FFC266}.orange .T em{color:#0F4E86}
.em-o{font-style:normal;background:linear-gradient(95deg,#FFB547 0%,#F39A1E 45%,#E2620C 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{font:400 30px/1.42 Inter,sans-serif;letter-spacing:-.01em;text-wrap:pretty}
.cream .lead{color:#6E6E73}.blue .lead{color:rgba(255,255,255,.9)}.orange .lead{color:#fff}
.card{background:#fff;border-radius:32px;box-shadow:0 26px 60px -30px rgba(29,29,31,.28);color:#1D1D1F}
.glass{background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(30px) saturate(1.6);backdrop-filter:blur(30px) saturate(1.6);border:1px solid rgba(255,255,255,.32);border-radius:32px;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
.tile{border-radius:36px;overflow:hidden;box-shadow:0 30px 70px -40px rgba(29,29,31,.45)}
.tile img{display:block;width:100%}
.pin{position:absolute;display:flex;align-items:center;gap:10px;padding:9px 20px 9px 9px;border-radius:999px;background:#fff;box-shadow:0 10px 24px rgba(29,29,31,.16);font:700 24px/1 'Inter Tight',sans-serif;letter-spacing:-.01em;color:#1D1D1F;white-space:nowrap;z-index:12}
.pin b{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#F39A1E;color:#fff;font:800 19px/1 'Inter Tight',sans-serif}
.bub{position:absolute;padding:22px 30px;border-radius:30px;background:#fff;color:#1D1D1F;font:700 32px/1.2 'Inter Tight',sans-serif;letter-spacing:-.01em;box-shadow:0 18px 40px -18px rgba(29,29,31,.35);z-index:12}
.bub::after{content:'';position:absolute;width:30px;height:30px;background:inherit;transform:rotate(45deg);border-radius:4px}
.bub.bl::after{left:46px;bottom:-12px}.bub.br::after{right:46px;bottom:-12px}
.hand{font-family:Caveat,cursive;font-weight:700}
.fg{position:absolute;display:block}
.cream .fg{filter:drop-shadow(0 24px 40px rgba(16,28,58,.18))}
.orange .fg{filter:drop-shadow(0 28px 50px rgba(140,60,0,.30))}
.blue .fg{filter:drop-shadow(0 28px 50px rgba(4,24,60,.34))}
.chip{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:999px;font:700 24px/1 'Inter Tight',sans-serif;white-space:nowrap}
.wa{display:inline-flex;align-items:center;gap:14px;padding:18px 30px;border-radius:999px;background:#fff;color:#0F4E86;font:800 30px/1 'Inter Tight',sans-serif;box-shadow:0 18px 40px -20px rgba(4,24,60,.5)}
.wa i{width:40px;height:40px;border-radius:50%;background:#25B35A;display:grid;place-items:center}
.num{font-family:'Inter Tight',sans-serif;font-weight:900;letter-spacing:-.015em;line-height:.9}

/* ===== v2 (disetujui 18 Nov): tipografi Apple, kata kunci gradasi, tanpa kapsul & tanpa miring ===== */
.T{letter-spacing:0;line-height:1.05}
.T em{font:inherit;font-style:normal;-webkit-background-clip:text;background-clip:text;color:transparent}
.cream .T em{background-image:linear-gradient(95deg,#4FB0F0 0%,#1F7FC4 50%,#0F4E86 100%);color:transparent}
.orange .T em{background-image:linear-gradient(180deg,#1E78CC 0%,#1259A6 100%);color:transparent}
.blue .T em{background-image:linear-gradient(180deg,#FFFFFF 30%,#FFE1B0 100%);color:transparent}
.gtb{background:linear-gradient(95deg,#4FB0F0 0%,#1F7FC4 50%,#0F4E86 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gto{background:linear-gradient(95deg,#FFB547 0%,#F39A1E 45%,#E2620C 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gtw{background:linear-gradient(180deg,#FFFFFF 30%,#FFE1B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gtob{background:linear-gradient(180deg,#1E78CC 0%,#1259A6 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.eb{font:600 24px/1.2 Inter,sans-serif;letter-spacing:-.005em}
.cream .eb{color:#6E6E73}.blue .eb,.orange .eb{color:#fff;opacity:.85}
.lead{font:400 28px/1.42 Inter,sans-serif}
.chip{border-radius:16px}.wa{border-radius:22px}.pin{border-radius:16px;padding:9px 18px 9px 9px}.pin b{border-radius:10px}
.link{font:600 24px/1.2 Inter,sans-serif}.cream .link{color:#1F7FC4}.blue .link,.orange .link{color:#fff}
.bgi{position:absolute;inset:-70px;overflow:hidden}
.bgi img{width:100%;height:100%;object-fit:cover;display:block;filter:blur(26px) saturate(1.2)}
.grade{position:absolute;inset:0;pointer-events:none}
.glassl{background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(30px) saturate(1.5);backdrop-filter:blur(30px) saturate(1.5);border:1px solid rgba(255,255,255,.85);border-radius:34px;box-shadow:0 30px 60px -34px rgba(15,40,80,.28),inset 0 1px 0 rgba(255,255,255,.95)}
</style>"""

THEME = {'C': 'cream', 'B': 'blue', 'O': 'orange'}
VB = {'KID': (680, 800), 'ADU': (760, 860), 'TALL': (720, 900), 'TALL2': (760, 950)}
FIGVB = {  # rasio lebar/tinggi tiap figur (dari video/src/rigv7/figs.tsx)
    'lineup-bayu': (660, 1300), 'scene-naik': (720, 1290), 'w3-tari-sorak': VB['TALL'], 'w3-zahra-lambai': VB['TALL'], 'w3-fajar-tunjuk': VB['TALL2'],
}

def fw(name, h):
    """Lebar tampil figur untuk tinggi h."""
    if name.startswith('scene-'):
        w, hh = {'scene-puji': (680, 1150), 'scene-naik': (720, 1290)}.get(name, (1360, 858))
    else:
        w, hh = FIGVB.get(name, VB['ADU'] if ('laila' in name or 'dinda' in name) else VB['KID'])
    return round(h * w / hh)

def fig(name, left, h, bottom=0, top=None, flip=False, z=5, alt='Ilustrasi karakter Prestama', style=''):
    pos = f'top:{top}px;' if top is not None else f'bottom:{bottom}px;'
    tf = 'transform:scaleX(-1);' if flip else ''
    return f'<img class="fg" src="@@{name}" alt="{alt}" style="left:{left}px;{pos}height:{h}px;{tf}z-index:{z};{style}">'

def head(th, kicker, pg=''):
    logo = 'logo-c' if th == 'C' else 'logo-w'
    return (f'<div class="hd"><img src="@@{logo}" alt="Logo Prestama Education"><div class="wm"><span class="wm1">PRESTAMA</span>'
            f'<span class="wm2">EDUCATION</span></div><span class="pg">{_h.escape(pg)}</span></div>')

OV = {  # overlay warna di atas set ter-blur (sama dengan feedgen.THEME v2)
    'O': 'radial-gradient(70% 50% at 10% 0%,rgba(255,200,120,.75),rgba(255,200,120,0) 70%),linear-gradient(180deg,rgba(244,150,28,.95) 0%,rgba(243,146,24,.86) 45%,rgba(236,112,10,.70) 100%)',
    'B': 'linear-gradient(90deg,rgba(14,70,128,.96) 0%,rgba(20,96,168,.88) 45%,rgba(31,127,196,.66) 100%)',
}
PB = ''.join(f'<div class="abs" style="inset:0;-webkit-backdrop-filter:blur({b}px);backdrop-filter:blur({b}px);-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,0) {a}%,#000 {a+20}%);mask-image:linear-gradient(to top,rgba(0,0,0,0) {a}%,#000 {a+20}%)"></div>' for a, b in [(0, 1.1), (20, 2.2), (40, 4.5), (60, 9.0), (80, 18.0)])
FADE = ','.join(f'rgba(0,0,0,{v}) {i*3.6:.1f}%' for i, v in enumerate([0, .02, .07, .15, .27, .41, .56, .7, .82, .91, .97, 1]))
def backdrop(th, bg, h=700):
    """Set ilustrasi ter-blur: penuh + overlay di oranye/biru; di cream hanya bagian bawah, memudar dengan progressive blur."""
    if not bg: return ''
    if th in OV:
        return f'<div class="bgi"><img src="@@bg-{bg}" alt=""></div><div class="abs" style="inset:0;background:{OV[th]}"></div>'
    return (f'<div class="abs" style="left:0;right:0;bottom:0;height:{h}px;-webkit-mask-image:linear-gradient(180deg,{FADE});mask-image:linear-gradient(180deg,{FADE})">'
            f'<div class="bgi" style="inset:-40px"><img src="@@bg-{bg}" alt="" style="filter:blur(22px) saturate(1.15)"></div><div class="grade" style="background:rgba(251,248,243,.35)"></div>'
            f'<div class="abs" style="left:0;right:0;top:0;height:260px;pointer-events:none">{PB}</div></div>')

def page(title, th, body, pg='', foot=True, extra_css='', bg='kamar', bgh=700):
    cls = THEME[th]
    inner = backdrop(th, bg, bgh) + head(th, '', pg) + body + ('<div class="ft">Langkah Pasti Menuju Prestasi</div>' if foot else '')
    css = CSS.replace('</style>', extra_css + '</style>') if extra_css else CSS
    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{_h.escape(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>{css}</helmet>
<div class="slide {cls}">
{inner}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1350}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

def names(h):
    return sorted(set(re.findall(r'@@([\w-]+)"', h)))

def resolve_local(h):
    h = re.sub(r'@@([\w-]+)"', lambda m: f'file://{R}/{ASSETS[m.group(1)]}"', h)
    helm = re.search(r'<helmet>(.*?)</helmet>', h, re.S).group(1); body = re.search(r'</helmet>(.*?)</x-dc>', h, re.S).group(1)
    return f'<!doctype html><html><head><meta charset="utf-8">{helm}</head><body>{body}</body></html>'

def resolve_canvas(h, ids):
    h = re.sub(r'@@([\w-]+)"', lambda m: f'/_blob/{ids[m.group(1)]}"', h)
    assert '@@' not in h
    return h
