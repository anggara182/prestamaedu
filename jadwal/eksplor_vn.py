"""Eksplorasi G · 'Vietnam style' (26 Nov): ramai & ceria, judul kapital tebal ber-outline + bayangan 3D, stiker beroutline putih,
starburst, sinar & halftone, objek melayang. Esensi tetap: palet Prestama, logo, karakter v7, nada positif."""
from feedv3 import page, fig
from props import P

VN = """<style>
.vn-bg{position:absolute;inset:0}
.vn-rays{position:absolute;inset:-300px;background:repeating-conic-gradient(from 0deg at 50% 42%,rgba(255,255,255,.16) 0 7deg,transparent 7deg 14deg)}
.vn-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.35) 2.2px,transparent 2.6px);background-size:26px 26px;-webkit-mask-image:linear-gradient(180deg,transparent 40%,#000);mask-image:linear-gradient(180deg,transparent 40%,#000)}
.vn-h{font-family:'Inter Tight';font-weight:900;text-transform:uppercase;letter-spacing:-.01em;line-height:.92;color:#fff;-webkit-text-stroke:16px #0F4E86;paint-order:stroke fill;text-shadow:10px 12px 0 #0F4E86}
.vn-h .y{color:#FFD23F}.vn-h .o{color:#FF9F1C}
.vn-card{position:absolute;background:#fff;border:6px solid #0F4E86;border-radius:34px;box-shadow:12px 14px 0 #0F4E86;color:#1D1D1F}
.vn-badge{position:absolute;display:grid;place-items:center;text-align:center;font:900 34px/1 'Inter Tight';text-transform:uppercase;color:#0F4E86}
.vn-pill{position:absolute;padding:18px 30px;border:5px solid #0F4E86;border-radius:999px;box-shadow:8px 9px 0 #0F4E86;font:900 32px/1 'Inter Tight';color:#0F4E86;background:#fff}
.stk{position:absolute;inset:0;pointer-events:none;filter:drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(9px 11px 0 rgba(15,78,134,.85))}
.stk .prop{filter:none!important}
.stk .fg{filter:none!important}
</style>"""
def burst(x, y, size, color, text, rot=0, fs=34):
    pts = []
    import math
    for i in range(32):
        r = 50 if i % 2 == 0 else 40
        a = math.radians(i * 360 / 32)
        pts.append(f'{50 + r * math.cos(a):.1f},{50 + r * math.sin(a):.1f}')
    return (f'<div class="vn-badge" style="left:{x}px;top:{y}px;width:{size}px;height:{size}px;transform:rotate({rot}deg);z-index:14">'
            f'<svg viewBox="-4 -4 108 108" style="position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(8px 9px 0 #0F4E86)"><polygon points="{" ".join(pts)}" fill="{color}" stroke="#0F4E86" stroke-width="3.5" stroke-linejoin="round"/></svg>'
            f'<span style="position:relative;font-size:{fs}px">{text}</span></div>')
SPARK = lambda x, y, s, c='#fff': f'<svg class="abs" style="left:{x}px;top:{y}px;z-index:13" width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="{c}" stroke="#0F4E86" stroke-width="1.4"/></svg>'

BOARDS = []
def add(colix, name, title, th, body, **kw):
    BOARDS.append((f'X6{colix}-{name}', page(title, th, VN + body, bg=None, foot=False, **kw), 6, colix))

add(0, 'semangat', 'G Vietnam semangat', 'O', f"""
<div class="vn-bg" style="background:linear-gradient(170deg,#FFB547 0%,#F39A1E 50%,#E8730C 100%)"></div><div class="vn-rays"></div><div class="vn-dots"></div>
<h1 class="abs vn-h" style="left:80px;top:200px;width:920px;font-size:150px;z-index:12">Belum bisa <span class="y">semua?</span></h1>
{burst(690, 470, 300, '#FFD23F', 'Wajar<br>kok!', rot=-10, fs=46)}
<div class="stk">{fig('w3-tari-sorak', 470, 760, bottom=-40, z=6)}{P('tumpukan', 60, 900, 360, rot=-6, z=7)}{P('pensil', 90, 820, 380, rot=-18, z=8)}{P('weker', 330, 640, 170, jam=(21, 0), rot=12, z=8)}{P('bintang', 900, 860, 110, rot=12, z=9)}{P('bintang', 70, 650, 90, rot=-14, z=9, c='#fff')}</div>
{SPARK(560, 690, 60)}{SPARK(960, 300, 46, '#FFD23F')}{SPARK(120, 560, 40)}
<div class="vn-pill" style="left:70px;top:1190px;z-index:15">Satu bab dulu malam ini ✨</div>""")

add(1, 'coret', 'G Vietnam coret', 'B', f"""
<div class="vn-bg" style="background:linear-gradient(170deg,#4FB0F0 0%,#1F7FC4 55%,#145E9E 100%)"></div><div class="vn-rays"></div><div class="vn-dots"></div>
{burst(820, 470, 200, '#FF9F1C', 'Tips<br>ujian', rot=12, fs=34)}
<h1 class="abs vn-h" style="left:80px;top:220px;width:900px;font-size:120px;z-index:12">Coret yang <span class="y">jelas salah!</span></h1>
<div class="vn-card" style="left:90px;top:560px;width:900px;padding:36px 40px;z-index:10">
  <div style="font:800 32px/1.3 'Inter Tight';margin-bottom:20px">Ibu kota Provinsi Jawa Tengah adalah …</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
  {''.join(f'<div style="position:relative;padding:22px 24px;border:4px solid #0F4E86;border-radius:22px;font:900 34px/1 Inter Tight,sans-serif;background:{"#F1F1F1" if out else "#FFF6D6"};color:{"#9C958A" if out else "#0F4E86"}">{k}. {v}' + (f'<svg style="position:absolute;right:-18px;top:-22px" width="70" height="70" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#E53935" stroke="#fff" stroke-width="2"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>' if out else '') + '</div>' for k, v, out in [('A', 'Surabaya', True), ('B', 'Semarang', False), ('C', 'Bandung', True), ('D', 'Surakarta', False)])}
  </div></div>
<div class="vn-pill" style="left:260px;top:1010px;z-index:15;background:#FFD23F">Tinggal pilih dari 2 👀</div>
<div class="stk">{P('pensil', 300, 1130, 380, rot=-12, z=9)}{P('penghapus', 80, 1110, 170, rot=-14, z=9)}{fig('w3-dimas-mikir', 700, 420, bottom=0, z=8)}</div>
{SPARK(80, 520, 50, '#FFD23F')}{SPARK(990, 520, 40)}""")

add(2, 'tentor', 'G Vietnam tentor', 'C', f"""
<div class="vn-bg" style="background:linear-gradient(170deg,#FFF3C4 0%,#FFE08A 60%,#FFC94D 100%)"></div><div class="vn-rays" style="background:repeating-conic-gradient(from 0deg at 50% 42%,rgba(255,255,255,.45) 0 7deg,transparent 7deg 14deg)"></div>
<h1 class="abs vn-h" style="left:80px;top:200px;width:920px;font-size:118px;z-index:12">Jelang ujian? <span class="o">Ada kak tentor!</span></h1>
<div class="abs" style="left:110px;top:540px;width:700px;height:470px;border:7px solid #0F4E86;border-radius:30px;overflow:hidden;box-shadow:12px 14px 0 #0F4E86;transform:rotate(-3deg);z-index:9;background:#fff"><img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar malam" style="width:100%;margin-top:-20px;display:block"></div>
{burst(720, 470, 250, '#FF9F1C', 'Privat<br>1 : 1', rot=10, fs=38)}
<div class="vn-pill" style="left:90px;top:1060px;z-index:15">🏠 Ke rumah · Jogja</div>
<div class="vn-pill" style="left:540px;top:1060px;z-index:15;background:#E3F0FA">💻 Online</div>
<div class="vn-pill" style="left:90px;top:1175px;z-index:15;background:#25B35A;color:#fff">WA 0857-0226-7143</div>
<div class="stk">{P('tas', 820, 820, 210, rot=12, z=10)}{P('bukutulis', 40, 900, 130, rot=-12, z=10)}{P('bintang', 940, 1150, 90, rot=10, z=10)}</div>
{SPARK(80, 500, 46, '#fff')}{SPARK(990, 420, 50, '#FF9F1C')}""")

POSTS = [dict(kind='image', boards=[(n, h)]) for n, h, r, c in BOARDS]
