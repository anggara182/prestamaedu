"""Sosmed kit (21 Nov 2026): 7 opsi foto profil (logo saja) 1080x1080 (aman untuk crop lingkaran) -> output/sosmed/pfp-*.png."""
import json, subprocess
from pathlib import Path
R = Path('/home/user/prestamadailypost')
F = R / 'video/public/fonts'
C = R / 'char/out-v7pfpg'
A = R / 'assets'
FONT = f"""@font-face{{font-family:'Montserrat';font-weight:800;src:url(file://{F}/Montserrat-800.woff2)}}
@font-face{{font-family:'Montserrat';font-weight:900;src:url(file://{F}/Montserrat-900.woff2)}}
@font-face{{font-family:'Inter Tight';font-weight:800;src:url(file://{F}/InterTight-800.woff2)}}"""
ORANGE = 'radial-gradient(70% 60% at 25% 15%,#FFC266 0%,rgba(255,194,102,0) 60%),linear-gradient(160deg,#F7A62B 0%,#F39A1E 45%,#E2780C 100%)'
BLUE = 'radial-gradient(70% 60% at 25% 15%,#5BB4F0 0%,rgba(91,180,240,0) 60%),linear-gradient(160deg,#2A8AD6 0%,#1E78CC 45%,#1259A6 100%)'
CREAM = 'radial-gradient(60% 50% at 100% 0%,rgba(243,154,30,.20),rgba(243,154,30,0) 70%),radial-gradient(60% 50% at 0% 100%,rgba(31,127,196,.16),rgba(31,127,196,0) 70%),linear-gradient(180deg,#FDFBF7,#F6F1E8)'
GRAIN = """<div style="position:absolute;inset:0;opacity:.14;mix-blend-mode:soft-light;background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>&quot;)"></div>"""
def logo(kind, w, top):
    f = 'logo-white.png' if kind == 'white' else 'logo-blue-orange.png'
    return f'<img src="file://{A}/{f}" style="position:absolute;left:{540 - w / 2}px;top:{top}px;width:{w}px">'
def wordmark(top, color1, color2, size=74):
    return (f'<div style="position:absolute;left:0;right:0;top:{top}px;text-align:center;font-family:Montserrat;font-weight:800;line-height:.92">'
            f'<div style="font-size:{size}px;color:{color1};letter-spacing:.01em">PRESTAMA</div><div style="font-size:{size * .807:.0f}px;color:{color2};letter-spacing:.035em">EDUCATION</div></div>')
def char(name, w, left, top, shadow='rgba(120,50,0,.28)'):
    return f'<img src="file://{C}/{name}.svg" style="position:absolute;left:{left}px;top:{top}px;width:{w}px;filter:drop-shadow(0 24px 40px {shadow})">'
def badge(top=150):
    return f'<div style="position:absolute;left:360px;top:{top}px;width:360px;height:110px;border-radius:55px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.18)"><img src="file://{A}/logo-blue-orange.png" style="position:absolute;left:24px;top:12px;height:86px"><div style="position:absolute;left:146px;top:24px;font-family:Montserrat;font-weight:800;line-height:.92"><div style="font-size:30px;color:#F39A1E">PRESTAMA</div><div style="font-size:24px;color:#1F7FC4;letter-spacing:.035em">EDUCATION</div></div></div>'
WHITE = 'linear-gradient(180deg,#FFFFFF,#FBF8F3)'
# Hanya logo redesign (adrian 21 Nov: "logo aja logo prestama yang udah kita redesign"): lampu oranye + buku biru, wordmark Montserrat.
OPTS = [
    ('01-logo-oranye', 'Logo · oranye', ORANGE, logo('white', 560, 330)),
    ('02-logo-biru', 'Logo · biru', BLUE, logo('white', 560, 330)),
    ('03-logo-cream', 'Logo · cream', CREAM, logo('color', 560, 330)),
    ('04-logo-putih', 'Logo · putih polos', WHITE, logo('color', 560, 330)),
    ('05-logo-nama-cream', 'Logo + nama · cream', CREAM, logo('color', 380, 250) + wordmark(560, '#F39A1E', '#1F7FC4')),
    ('06-logo-nama-oranye', 'Logo + nama · oranye', ORANGE, logo('white', 380, 250) + wordmark(560, '#fff', '#fff')),
    ('07-logo-nama-biru', 'Logo + nama · biru', BLUE, logo('white', 380, 250) + wordmark(560, '#fff', '#fff')),
]
pages = []
for slug, label, bg, inner in OPTS:
    h = f'<!doctype html><html><head><meta charset="utf-8"><style>{FONT}body{{margin:0}}</style></head><body><div style="position:relative;width:1080px;height:1080px;overflow:hidden;background:{bg}">{inner}{GRAIN}</div></body></html>'
    p = R / f'output/sosmed/{slug}.html'; p.write_text(h); pages.append(str(p))
js = """const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
for(const f of %s){await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:f.replace('.html','.png')});}
await b.close()})()""" % json.dumps(pages)
subprocess.run(['node', '-e', js], check=True)
for p in pages: Path(p).unlink()
json.dump([[s, l] for s, l, _, _ in OPTS], open(R / 'output/sosmed/options.json', 'w'), ensure_ascii=False, indent=0)
print(len(pages))
