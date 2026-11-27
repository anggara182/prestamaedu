"""Eksplorasi lanjutan C (Buku catatan), D (Widget), F (Flat-lay) · 27 Nov (adrian: "cdf aja, terus eksplor").
Tiap arah diuji ke 3 jenis post lain: kuis (interaksi), materi pelajaran (rumus luas), checklist (malam sebelum ujian).
Objek dipakai sesuai konteks."""
from feedv3 import page, fig
from props import P
from eksplor4 import NB, WG, FL
from props import LIB

BOARDS = []  # (nama, html, baris, kolom) ; baris 2=C, 3=D, 5=F (sama dengan baris eksplorasi pertama), kolom 3..5
def add(row, col, name, title, th, body, **kw):
    BOARDS.append((f'X{row}{col}-{name}', page(title, th, body, bg=kw.pop('bg', None), foot=kw.pop('foot', False), **kw), row, col))

# ================================================================= C · BUKU CATATAN
STK = lambda x, y, w, c, rot, inner: (f'<div class="abs" style="left:{x}px;top:{y}px;width:{w}px;padding:26px 26px 30px;background:{c};transform:rotate({rot}deg);'
                                     f'box-shadow:0 18px 30px -18px rgba(29,29,31,.45);z-index:8">{inner}</div>')
add(2, 3, 'kuis', 'C Catatan kuis', 'C', NB + f"""<div class="nb-paper"></div>
<h1 class="abs z nb-h" style="left:96px;top:180px;width:900px;font-size:118px">Mapel paling bikin <span style="color:#E2620C">deg-degan?</span></h1>
{STK(110, 520, 380, '#FFE27A', -3, '<div class="nb-h" style="font-size:96px;color:#1F7FC4">1</div><div class="nb-h" style="font-size:58px">Matematika</div>')}
{STK(560, 500, 380, '#FFD9B0', 2.5, '<div class="nb-h" style="font-size:96px;color:#1F7FC4">2</div><div class="nb-h" style="font-size:58px">IPA</div>')}
{STK(130, 860, 380, '#CFE8FA', 2, '<div class="nb-h" style="font-size:96px;color:#E2620C">3</div><div class="nb-h" style="font-size:58px">B. Indonesia</div>')}
{STK(570, 840, 380, '#D9F2E1', -2, '<div class="nb-h" style="font-size:96px;color:#E2620C">4</div><div class="nb-h" style="font-size:58px">B. Inggris</div>')}
<div class="nb-tape" style="left:220px;top:500px;transform:rotate(-8deg)"></div><div class="nb-tape" style="left:690px;top:480px;transform:rotate(6deg)"></div>
<div class="abs z nb-h" style="left:110px;top:1200px;font-size:52px;color:#1F7FC4">tulis angkanya di komentar ↓</div>
{P('pensil', 640, 1180, 360, rot=-14, z=9)}""")
add(2, 4, 'rumus', 'C Catatan rumus', 'C', NB + f"""<div class="nb-paper"></div>
<div class="abs" style="left:150px;top:0;bottom:0;width:3px;background:#F2A7A0"></div>
<div class="abs z nb-h" style="left:190px;top:180px;font-size:44px;color:#6E6E73">Matematika · Bab 5</div>
<h1 class="abs z nb-h" style="left:190px;top:240px;width:820px;font-size:112px">Luas persegi panjang</h1>
<div class="abs z nb-h" style="left:190px;top:480px;font-size:150px;color:#1F7FC4">L = p × l</div>
<svg class="abs z" style="left:200px;top:700px" width="572" height="308" viewBox="0 0 572 308" aria-hidden="true">
{''.join(f'<rect x="{c*88+4}" y="{r*88+4}" width="88" height="88" fill="{"#FFE1B0" if (r+c)%2 else "#FFF0D6"}" stroke="#E2620C" stroke-width="3"/>' for r in range(3) for c in range(6))}
</svg>
<div class="abs z nb-h" style="left:400px;top:1010px;font-size:46px;color:#E2620C">p = 6 kotak</div>
<div class="abs z nb-h" style="left:800px;top:820px;font-size:46px;color:#E2620C;transform:rotate(-90deg)">l = 3</div>
<div class="abs z nb-h" style="left:200px;top:1100px;font-size:62px">6 × 3 = <span style="color:#1F7FC4;text-decoration:underline;text-underline-offset:10px">18 kotak</span> ✓</div>
{P('penggaris', 560, 1210, 460, rot=-6, z=9)}{P('penghapus', 830, 560, 150, rot=14)}""")
add(2, 5, 'malam', 'C Catatan malam', 'C', NB + f"""<div class="nb-paper"></div>
<h1 class="abs z nb-h" style="left:96px;top:180px;width:900px;font-size:116px">Malam sebelum ujian, <span style="color:#1F7FC4">cek dulu:</span></h1>
<div class="abs z" style="left:110px;top:500px;width:620px;padding:40px 44px;background:#fff;box-shadow:0 26px 40px -26px rgba(29,29,31,.4);transform:rotate(-1.5deg)">
{''.join(f'<div class="nb-h" style="font-size:60px;line-height:1.6"><span style="color:{"#2EB872" if ok else "#C9BFAE"}">{"☑" if ok else "☐"}</span> {t}</div>' for t, ok in [('Alat tulis lengkap', True), ('Seragam disiapkan', True), ('Ulang ringkasan', True), ('Tidur jam 9', False)])}
</div><div class="nb-tape" style="left:330px;top:480px;transform:rotate(3deg)"></div>
<div class="abs z nb-h" style="left:760px;top:1000px;width:260px;font-size:46px;color:#E2620C;transform:rotate(-6deg)">tinggal satu lagi!</div>
{P('weker', 760, 560, 220, jam=(21, 0), rot=10)}{P('tempatpensil', 110, 1060, 380, rot=-6, z=9)}{P('pensil', 520, 1170, 320, rot=8, z=9)}""")

# ================================================================= D · WIDGET
add(3, 3, 'kuis', 'D Widget kuis', 'B', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Kuis hari ini</div><h1 class="T" style="font-size:96px;font-weight:800;margin-top:16px">Mapel paling bikin <em>deg-degan?</em></h1></div>
<div class="wg abs z" style="left:72px;right:72px;top:560px;padding:30px 30px 20px">
  <div class="wg-k" style="margin:4px 6px 14px"><span class="wg-dot" style="background:#F39A1E"></span>Pilih satu · jawab di komentar</div>
  {''.join(f'<div style="display:flex;align-items:center;gap:22px;padding:22px 20px;margin-bottom:10px;border-radius:26px;background:#F6F1E8"><span style="flex:0 0 64px;height:64px;border-radius:20px;background:{c};color:#fff;display:grid;place-items:center;font:900 32px/1 Inter Tight,sans-serif">{n}</span><b style="flex:1;font:800 38px/1 Inter Tight,sans-serif">{t}</b><span style="width:40px;height:40px;border-radius:50%;border:4px solid #D9CDB8"></span></div>' for n, t, c in [(1, 'Matematika', '#1F7FC4'), (2, 'IPA', '#2EB872'), (3, 'Bahasa Indonesia', '#F39A1E'), (4, 'Bahasa Inggris', '#0F4E86')])}
</div>""", bg='kamar')
add(3, 4, 'rumus', 'D Widget rumus', 'C', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Matematika SD</div><h1 class="T" style="font-size:96px;font-weight:800;margin-top:16px">Luas persegi panjang, <em>sekali hitung.</em></h1></div>
<div class="wg abs z" style="left:72px;width:560px;top:560px">
  <div class="wg-k"><span class="wg-dot" style="background:#1F7FC4"></span>Kalkulator luas</div>
  <div style="display:flex;gap:14px;margin-top:22px">
    <div style="flex:1;padding:18px 20px;border-radius:22px;background:#F6F1E8"><div style="font:600 22px/1 Inter;color:#6E6E73">panjang</div><b style="font:900 52px/1.2 Inter Tight,sans-serif">6 cm</b></div>
    <div style="flex:1;padding:18px 20px;border-radius:22px;background:#F6F1E8"><div style="font:600 22px/1 Inter;color:#6E6E73">lebar</div><b style="font:900 52px/1.2 Inter Tight,sans-serif">3 cm</b></div></div>
  <div style="margin-top:22px;padding:22px 24px;border-radius:24px;background:#1F7FC4;color:#fff"><div style="font:600 22px/1 Inter;opacity:.85">L = p × l</div><b class="num" style="display:block;font-size:96px;margin-top:8px">18 cm²</b></div>
</div>
<div class="wg abs z" style="left:660px;right:72px;top:560px;height:420px;display:flex;flex-direction:column">
  <div class="wg-k"><span class="wg-dot" style="background:#F39A1E"></span>Bentuknya</div>
  <svg viewBox="0 0 300 160" style="margin:auto;width:100%" aria-hidden="true">{''.join(f'<rect x="{c*50+2}" y="{r*50+4}" width="46" height="46" rx="8" fill="{"#F39A1E" if (r+c)%2 else "#FFC266"}"/>' for r in range(3) for c in range(6))}</svg>
</div>
<div class="wg abs z" style="left:660px;right:72px;top:1010px;padding:26px 30px"><div class="wg-k">Rumus</div><b style="display:block;font:900 54px/1.1 Inter Tight,sans-serif;margin-top:10px;color:#1F7FC4">p × l</b></div>
{P('kalkulator', 150, 1020, 180, rot=-8, z=11)}""", bg='kamar')
SW = lambda on: (f'<span style="flex:0 0 84px;height:48px;border-radius:999px;background:{"#2EB872" if on else "#D9D2C6"};position:relative">'
                 f'<span style="position:absolute;top:4px;{"right" if on else "left"}:4px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2)"></span></span>')
add(3, 5, 'malam', 'D Widget malam', 'B', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Jumat malam</div><h1 class="T" style="font-size:96px;font-weight:800;margin-top:16px">Besok ujian? <em>Cek ini dulu.</em></h1></div>
<div class="wg abs z" style="left:72px;width:600px;top:560px;padding:30px 32px 16px">
  <div class="wg-k" style="margin-bottom:10px"><span class="wg-dot" style="background:#2EB872"></span>Pengingat</div>
  {''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:18px 0;border-top:{"0" if i == 0 else "1.5px solid #EFE8DC"}"><b style="flex:1;font:800 32px/1.2 Inter Tight,sans-serif;color:{"#1D1D1F" if on else "#9C958A"}">{t}</b>{SW(on)}</div>' for i, (t, on) in enumerate([('Alat tulis', True), ('Seragam &amp; tas', True), ('Ulang ringkasan', True), ('Tidur lebih awal', False)]))}
</div>
<div class="wg abs z" style="left:700px;right:72px;top:560px;display:flex;flex-direction:column;align-items:center;gap:10px"><div class="wg-k" style="align-self:flex-start">Tidur</div><b class="num" style="font-size:80px;color:#1F7FC4">21.00</b><div style="font:600 22px/1.3 Inter;color:#6E6E73;text-align:center">biar segar besok</div></div>
<div class="wg abs z" style="left:700px;right:72px;top:900px;display:flex;flex-direction:column;align-items:center"><div class="wg-k" style="align-self:flex-start">Bangun</div>{LIB['weker'](w=110, jam=(5, 30), style='position:relative;margin-top:6px')}<b class="num" style="font-size:80px;color:#F39A1E;margin-top:10px">05.30</b></div>
{P('tas', 120, 1060, 200, rot=-8, z=11)}{P('botol', 380, 1110, 100, rot=10, z=11)}""", bg='kamar')

# ================================================================= F · FLAT-LAY
SHEET = lambda x, y, w, h, rot, inner, z=5: f'<div class="sheet" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;padding:46px 48px;transform:rotate({rot}deg);z-index:{z}">{inner}</div>'
def addF(col, name, title, body):
    BOARDS.append((f'X5{col}-{name}', page(title, 'C', FL + '<div class="desk"></div>' + body, bg=None, foot=False), 5, col))
addF(3, 'kuis', 'F Flatlay kuis', f"""
{SHEET(120, 200, 840, 360, -1.5, '<div style="font:600 24px/1 Inter;color:#6E6E73">Kuis orang tua</div><h1 class="T" style="font-size:84px;font-weight:800;margin-top:16px">Mapel paling bikin <em>deg-degan?</em></h1>')}
{P('buku', 90, 640, 210, rot=-8, c='blue', judul='1 · MTK')}{P('buku', 330, 620, 210, rot=4, c='green', judul='2 · IPA')}{P('buku', 570, 650, 210, rot=-3, c='orange', judul='3 · BIN')}{P('buku', 800, 630, 210, rot=7, c='navy', judul='4 · BIG')}
{SHEET(300, 1040, 480, 140, 2, '<div class="hand" style="font-size:52px;line-height:1">tulis angkanya di komentar ↓</div>', z=6)}
{P('pensil', 680, 1170, 360, rot=-16, z=8)}{P('stabilo', 60, 1120, 230, rot=14)}{P('klip', 900, 220, 56, rot=10, z=9)}""")
addF(4, 'rumus', 'F Flatlay rumus', f"""
<div class="sheet" style="left:110px;top:190px;width:760px;height:900px;padding:48px 50px;transform:rotate(-2deg);z-index:5;background-color:#FFFDF8;background-image:linear-gradient(#DCE9F5 1.5px,transparent 1.5px),linear-gradient(90deg,#DCE9F5 1.5px,transparent 1.5px);background-size:44px 44px">
  <div style="font:600 24px/1 Inter;color:#6E6E73">Latihan · Luas</div>
  <h1 class="T" style="font-size:80px;font-weight:800;margin-top:16px">Luas persegi panjang = <em>p × l</em></h1>
  <svg viewBox="0 0 528 264" width="528" height="264" style="display:block;margin-top:40px" aria-hidden="true">{''.join(f'<rect x="{c*88}" y="{r*88}" width="88" height="88" fill="{"#BFE3FA" if (r+c)%2 else "#E3F0FA"}" stroke="#1F7FC4" stroke-width="3"/>' for r in range(3) for c in range(6))}</svg>
  <div class="hand" style="margin-top:30px;font-size:60px">6 cm × 3 cm = <span style="color:#E2620C">18 cm²</span></div>
</div>
{P('penggaris', 80, 1100, 600, rot=-4, z=8)}{P('kalkulator', 820, 170, 190, rot=12)}{P('pensil', 640, 940, 400, rot=-34, z=8)}{P('segitiga', 830, 560, 200, rot=-10)}{P('penghapus', 860, 1160, 150, rot=20)}""")
addF(5, 'malam', 'F Flatlay malam', f"""
{SHEET(110, 210, 600, 640, -2, '<div style="font:600 24px/1 Inter;color:#6E6E73">Malam sebelum ujian</div><h1 class="T" style="font-size:80px;font-weight:800;margin-top:16px">Siapkan <em>4 hal ini.</em></h1>' + ''.join(f'<div class="hand" style="font-size:52px;line-height:1.55;margin-top:{"30px" if i == 0 else "0"}"><span style="color:#2EB872">☑</span> {t}</div>' for i, t in enumerate(['alat tulis', 'seragam &amp; tas', 'ulang ringkasan', 'tidur lebih awal'])))}
{P('tas', 750, 160, 260, rot=8)}{P('tempatpensil', 640, 900, 380, rot=-12, z=7)}{P('pensil', 120, 960, 340, rot=-6, z=8)}{P('penghapus', 470, 920, 140, rot=16, z=8)}
{P('botol', 900, 560, 120, rot=-8)}{P('weker', 120, 1080, 200, jam=(21, 0), rot=-10)}{P('sticky', 420, 1100, 220, rot=5, teks='kartu ujian ✓', z=9)}""")

POSTS = [dict(kind='image', boards=[(n, h)]) for n, h, r, c in BOARDS]
