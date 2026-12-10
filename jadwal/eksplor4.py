"""Eksplorasi arah desain Minggu 4 (26 Nov, adrian: "eksplor lebih luas, ga gw kasih batasan ... tapi tetep esensi").
5 arah x 3 post yang sama: (1) semangat "belum bisa semua", (2) tips "coret yang jelas salah", (3) layanan "ditemani tentor".
Esensi tetap: palet Prestama, logo, karakter v7, nada positif. Batasan v2 (tanpa miring/kapsul) sengaja dilonggarkan untuk eksplorasi."""
from feedv3 import page, fig

BOARDS = []  # (nama, html, baris, kolom)
DIR = ['A · Editorial', 'B · Poster', 'C · Buku catatan', 'D · Widget', 'E · Komik']
def add(row, colix, name, title, th, body, **kw):
    BOARDS.append((f'X{row}{colix}-{name}', page(title, th, body, **kw), row, colix))

# ============================================================ A · EDITORIAL (majalah: grid tipis, serif besar, banyak ruang)
ED = """<style>
.ed-k{font:700 18px/1 'Inter Tight';letter-spacing:.22em;text-transform:uppercase}
.ed-h{font:400 128px/.95 'DM Serif Display',serif;letter-spacing:-.01em}
.ed-h i{font-style:italic;color:#E2620C}
.ed-d{font:400 30px/1.45 Inter;color:#4A4A4F}
.ed-rule{position:absolute;left:96px;right:96px;height:2px;background:#1D1D1F}
.ed-n{font:400 260px/.8 'DM Serif Display',serif;color:#F39A1E}
</style>"""
add(0, 0, 'semangat', 'A Editorial semangat', 'C', ED + f"""
<div class="ed-rule" style="top:170px"></div>
<div class="abs z ed-k" style="left:96px;top:192px">Catatan Minggu Ujian · No. 04</div><div class="abs z ed-k" style="right:96px;top:192px;color:#6E6E73">Semangat</div>
<h1 class="abs z ed-h" style="left:90px;top:270px;width:900px">Belum bisa <i>semuanya.</i></h1>
<p class="abs z ed-d" style="left:96px;top:560px;width:430px">Wajar. Pilih satu bab malam ini, pahami pelan-pelan. Besok lanjut lagi.</p>
<div class="ed-rule" style="top:760px;right:560px"></div>
<div class="abs z ed-k" style="left:96px;top:784px;color:#6E6E73">Langkah malam ini</div>
<div class="abs z" style="left:96px;top:830px;font:400 44px/1.25 'DM Serif Display',serif">1 bab · 30 menit<br>lalu istirahat.</div>
{fig('w3-tari-senyum', 520, 900, bottom=-200)}""", bg=None, foot=True)
add(0, 1, 'coret', 'A Editorial coret', 'C', ED + f"""
<div class="ed-rule" style="top:170px"></div>
<div class="abs z ed-k" style="left:96px;top:192px">Catatan Minggu Ujian · No. 04</div><div class="abs z ed-k" style="right:96px;top:192px;color:#6E6E73">Tips ujian</div>
<div class="abs z ed-n" style="left:84px;top:270px">2</div>
<h1 class="abs z ed-h" style="left:300px;top:280px;width:700px;font-size:104px">Seni <i>mencoret.</i></h1>
<p class="abs z ed-d" style="left:300px;top:520px;width:640px">Dari empat pilihan, biasanya dua jelas tidak mungkin. Singkirkan dulu, lalu pilih di antara dua yang tersisa.</p>
<div class="ed-rule" style="top:720px"></div>
<div class="abs z" style="left:96px;right:96px;top:760px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0">
{''.join(f'<div style="padding:26px 22px;border-right:{"1px solid #D9D2C6" if i < 3 else "0"}"><div class="ed-k" style="color:#6E6E73">{k}</div><div style="margin-top:18px;font:400 40px/1.1 DM Serif Display,serif;{"text-decoration:line-through;text-decoration-color:#E2620C;text-decoration-thickness:4px;color:#B5ADA0" if out else ""}">{v}</div></div>' for i, (k, v, out) in enumerate([('A', 'Surabaya', True), ('B', 'Semarang', False), ('C', 'Bandung', True), ('D', 'Surakarta', False)]))}</div>
<div class="ed-rule" style="top:960px"></div>
<div class="abs z ed-d" style="left:96px;top:990px;width:600px;font-size:26px;font-style:italic">Contoh: ibu kota Provinsi Jawa Tengah adalah …</div>""", bg=None)
add(0, 2, 'tentor', 'A Editorial tentor', 'C', ED + f"""
<div class="ed-rule" style="top:170px"></div>
<div class="abs z ed-k" style="left:96px;top:192px">Catatan Minggu Ujian · No. 04</div><div class="abs z ed-k" style="right:96px;top:192px;color:#6E6E73">Les privat</div>
<div class="tile abs" style="left:96px;right:96px;top:250px;height:560px;border-radius:4px"><img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar malam" style="margin-top:-30px"></div>
<h1 class="abs z ed-h" style="left:90px;top:850px;width:900px;font-size:96px">Teman belajar, <i>menjelang ujian.</i></h1>
<div class="ed-rule" style="top:1110px"></div>
<div class="abs z ed-k" style="left:96px;top:1134px">Ke rumah · Jogja</div><div class="abs z ed-k" style="left:400px;top:1134px">Online · dari mana saja</div><div class="abs z ed-k" style="right:96px;top:1134px;color:#E2620C">WA 0857-0226-7143</div>""", bg=None, foot=False)

# ============================================================ B · POSTER (blok warna, tipe raksasa, tokoh besar terpotong)
PO = """<style>.po{font-family:'Inter Tight';font-weight:900;letter-spacing:-.03em;line-height:.86;text-transform:uppercase}</style>"""
add(1, 0, 'semangat', 'B Poster semangat', 'O', PO + f"""
<div class="abs z po" style="left:72px;top:190px;font-size:250px;color:#fff">Satu<br>bab</div>
<div class="abs z po" style="left:72px;top:620px;font-size:250px;color:#0F4E86">dulu.</div>
<div class="abs z" style="left:80px;top:880px;width:420px;font:600 30px/1.35 Inter;color:#fff">Belum bisa semua itu wajar. Besok lanjut lagi.</div>
{fig('w3-tari-sorak', 480, 980, bottom=-120)}""", bg=None)
add(1, 1, 'coret', 'B Poster coret', 'B', PO + f"""
<div class="abs" style="left:0;top:0;width:540px;height:1350px;background:#F39A1E"></div>
<div class="abs z po" style="left:60px;top:220px;font-size:200px;color:#fff;position:absolute">Co<br>ret.</div>
<svg class="abs z" style="left:40px;top:300px" width="480" height="200" viewBox="0 0 480 200"><path d="M10 120 C120 60, 300 170, 470 70" stroke="#0F4E86" stroke-width="22" fill="none" stroke-linecap="round"/></svg>
<div class="abs z po" style="left:600px;top:220px;font-size:200px;color:#fff">Pi<br>lih.</div>
<div class="abs z" style="left:60px;top:740px;width:420px;font:700 34px/1.3 'Inter Tight';color:#fff">Yang jelas salah, coret dulu.</div>
<div class="abs z" style="left:600px;top:740px;width:400px;font:700 34px/1.3 'Inter Tight';color:#fff">Sisa dua, pilih yang paling tepat.</div>
{fig('w3-dimas-mikir', 120, 520, z=11)}{fig('w3-fajar-tunjuk', 640, 560, z=11)}""", bg=None)
add(1, 2, 'tentor', 'B Poster tentor', 'C', PO + f"""
<div class="abs po" style="left:-30px;top:140px;font-size:330px;color:#F39A1E;opacity:.18;white-space:nowrap">Ujian</div>
<div class="abs z po" style="left:72px;top:380px;font-size:190px;color:#1D1D1F">Diteman<span style="color:#1F7FC4">i.</span></div>
<div class="abs z" style="left:80px;top:580px;width:560px;font:600 32px/1.35 Inter;color:#4A4A4F">Jelang ujian, tentor Prestama datang ke rumah. Di luar Jogja? Online.</div>
<div class="abs z" style="left:80px;top:760px;padding:22px 30px;background:#1D1D1F;color:#fff;font:800 32px/1 'Inter Tight'">WA 0857-0226-7143</div>
{fig('w3-laila-lambai', 480, 760, alt='Kak Laila melambai')}""", bg=None)

# ============================================================ C · BUKU CATATAN (kertas berpetak, tulisan tangan, selotip, coretan)
NB = """<style>
.nb-paper{position:absolute;inset:0;background-color:#FFFDF6;background-image:linear-gradient(#DCE9F5 1.5px,transparent 1.5px),linear-gradient(90deg,#DCE9F5 1.5px,transparent 1.5px);background-size:44px 44px}
.nb-h{font-family:Caveat,cursive;font-weight:700;color:#1D1D1F;line-height:.95}
.nb-tape{position:absolute;width:170px;height:46px;background:rgba(243,154,30,.55)}
.nb-note{position:absolute;padding:28px 30px;background:#FFE27A;box-shadow:0 18px 30px -18px rgba(29,29,31,.4);font-family:Caveat,cursive;font-weight:700;font-size:40px;line-height:1.05}
</style>"""
add(2, 0, 'semangat', 'C Catatan semangat', 'C', NB + f"""<div class="nb-paper"></div>
<div class="abs" style="left:150px;top:0;bottom:0;width:3px;background:#F2A7A0"></div>
<h1 class="abs z nb-h" style="left:190px;top:190px;width:820px;font-size:132px">Belum bisa semua?<br><span style="color:#1F7FC4">Gapapa :)</span></h1>
<div class="abs z nb-h" style="left:200px;top:560px;font-size:58px;line-height:1.35">☑ Bab 1 · Pecahan<br>☐ Bab 2 · Desimal <span style="color:#E2620C">← besok!</span><br>☐ Bab 3 · Persen</div>
<svg class="abs z" style="left:640px;top:480px" width="200" height="120" viewBox="0 0 200 120"><path d="M10 100 C60 20, 140 20, 190 70" stroke="#E2620C" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M175 50 L192 72 L166 78" stroke="#E2620C" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
<div class="nb-note" style="left:190px;top:900px;width:380px;transform:rotate(-3deg)">Satu bab dulu.<br>Pelan-pelan aja.</div><div class="nb-tape" style="left:290px;top:880px;transform:rotate(-6deg)"></div>
{fig('w3-tari-senyum', 600, 640, z=11)}""", bg=None)
add(2, 1, 'coret', 'C Catatan coret', 'C', NB + f"""<div class="nb-paper"></div>
<h1 class="abs z nb-h" style="left:96px;top:180px;width:900px;font-size:120px">Coret dulu yang <span style="color:#E2620C;text-decoration:underline wavy;text-underline-offset:16px">jelas salah</span></h1>
<div class="abs z" style="left:110px;top:500px;width:660px;padding:34px 40px;background:#fff;box-shadow:0 26px 40px -26px rgba(29,29,31,.4);transform:rotate(-1.5deg)">
  <div style="font:600 30px/1.4 Inter;margin-bottom:20px">Ibu kota Provinsi Jawa Tengah adalah …</div>
  {''.join(f'<div style="position:relative;font:500 34px/1.9 Inter">{k}. {v}' + ('<svg style="position:absolute;left:-10px;top:14px" width="300" height="40" viewBox="0 0 300 40"><path d="M5 25 C80 5, 200 35, 295 12" stroke="#E2620C" stroke-width="7" fill="none" stroke-linecap="round"/></svg>' if out else '') + ('<svg style="position:absolute;left:-22px;top:2px" width="260" height="76" viewBox="0 0 260 76"><ellipse cx="130" cy="38" rx="124" ry="32" stroke="#1F7FC4" stroke-width="5" fill="none"/></svg>' if k == 'B' else '') + '</div>' for k, v, out in [('A', 'Surabaya', True), ('B', 'Semarang', False), ('C', 'Bandung', True), ('D', 'Surakarta', False)])}
</div><div class="nb-tape" style="left:360px;top:476px;transform:rotate(3deg)"></div>
<div class="abs z nb-h" style="left:700px;top:880px;width:300px;font-size:48px;color:#1F7FC4;transform:rotate(-4deg)">tinggal pilih<br>dari 2!</div>
{fig('w3-dimas-mikir', 110, 330, z=11)}""", bg=None)
add(2, 2, 'tentor', 'C Catatan tentor', 'C', NB + f"""<div class="nb-paper"></div>
<h1 class="abs z nb-h" style="left:96px;top:180px;width:900px;font-size:120px">Jelang ujian,<br><span style="color:#1F7FC4">ada yang nemenin</span></h1>
<div class="abs z" style="left:120px;top:520px;width:600px;padding:18px 18px 70px;background:#fff;box-shadow:0 26px 40px -26px rgba(29,29,31,.45);transform:rotate(2deg)"><img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar malam" style="width:100%;display:block"><div class="nb-h" style="position:absolute;left:30px;bottom:14px;font-size:40px">belajar bareng Kak Laila ✏️</div></div>
<div class="nb-tape" style="left:330px;top:500px;transform:rotate(-4deg)"></div>
<div class="nb-note" style="left:640px;top:900px;width:340px;background:#CFE8FA;transform:rotate(-2deg)">Ke rumah: Jogja<br>Online: di mana aja<br><span style="font-size:34px">WA 0857-0226-7143</span></div>""", bg=None, foot=False)

# ============================================================ D · WIDGET (gaya iOS: kartu widget, angka & cincin progres)
WG = """<style>
.wg{border-radius:44px;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(30px);backdrop-filter:blur(30px);box-shadow:0 30px 60px -30px rgba(15,40,80,.35);padding:34px;color:#1D1D1F}
.wg-k{font:700 22px/1 Inter;color:#6E6E73;display:flex;align-items:center;gap:10px}
.wg-dot{width:22px;height:22px;border-radius:7px;display:inline-block}
</style>"""
RING = '<svg width="230" height="230" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke="#E9E2D6" stroke-width="14" fill="none"/><circle cx="60" cy="60" r="50" stroke="#F39A1E" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="63 315" transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="28" fill="#1D1D1F">1/5</text><text x="60" y="78" text-anchor="middle" font-family="Inter" font-weight="600" font-size="11" fill="#6E6E73">bab</text></svg>'
add(3, 0, 'semangat', 'D Widget semangat', 'B', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Senin, 7 Desember</div><h1 class="T" style="font-size:96px;font-weight:800;margin-top:16px">Belum bisa semua? <em>Wajar.</em></h1></div>
<div class="abs z" style="left:72px;right:72px;top:560px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px">
  <div class="wg" style="display:flex;flex-direction:column;align-items:center"><div class="wg-k" style="align-self:flex-start"><span class="wg-dot" style="background:#F39A1E"></span>Progres</div>{RING}<b style="font:800 28px/1.2 'Inter Tight'">Satu bab dulu</b></div>
  <div class="wg" style="display:flex;flex-direction:column;justify-content:space-between"><div class="wg-k"><span class="wg-dot" style="background:#1F7FC4"></span>Malam ini</div><div><b class="num" style="font-size:96px;color:#1F7FC4">30</b><span style="font:700 30px Inter;margin-left:8px">menit</span></div><div style="font:600 26px/1.3 Inter;color:#6E6E73">Pecahan · lalu istirahat</div></div>
</div>
{fig('w3-tari-senyum', 620, 360, z=12)}""", bg='kamar')
add(3, 1, 'coret', 'D Widget coret', 'C', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Tips ujian</div><h1 class="T" style="font-size:92px;font-weight:800;margin-top:16px">Coret dulu yang <em>jelas salah.</em></h1></div>
<div class="wg abs z" style="left:72px;right:72px;top:530px">
  <div class="wg-k"><span class="wg-dot" style="background:#F39A1E"></span>Latihan · IPS</div>
  <div style="font:700 34px/1.3 'Inter Tight';margin:20px 0 22px">Ibu kota Provinsi Jawa Tengah adalah …</div>
  {''.join(f'<div style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;margin-top:12px;border-radius:24px;background:{"#F6F1E8" if out else "#E3F0FA"};font:700 34px/1 Inter Tight,sans-serif;color:{"#B5ADA0" if out else "#0F4E86"}"><span>{k} · {v}</span><span style="font-size:30px">{"✕" if out else "?"}</span></div>' for k, v, out in [('A', 'Surabaya', True), ('B', 'Semarang', False), ('C', 'Bandung', True), ('D', 'Surakarta', False)])}
  <div style="margin-top:24px;font:600 26px/1.3 Inter;color:#1F7FC4">2 tersingkir · tinggal pilih dari 2</div>
</div>""", bg='kamar', foot=False)
add(3, 2, 'tentor', 'D Widget tentor', 'O', WG + f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Les privat SD &amp; SMP</div><h1 class="T" style="font-size:96px;font-weight:800;margin-top:16px">Jelang ujian, <em>ada temannya.</em></h1></div>
<div class="wg abs z" style="left:72px;right:72px;top:560px;display:flex;gap:30px;align-items:center">
  <div style="flex:0 0 210px;height:210px;border-radius:50%;overflow:hidden;background:#E3F0FA;position:relative"><img src="@@w3-laila-tunjuk" alt="Kak Laila" style="position:absolute;width:300px;left:-40px;top:-10px"></div>
  <div style="flex:1"><div class="wg-k">Tentor Prestama</div><b style="display:block;font:800 52px/1.05 'Inter Tight';margin-top:10px">Kak Laila</b><div style="font:600 26px/1.35 Inter;color:#6E6E73;margin-top:10px">Satu tentor, satu murid. Sesuai gaya belajarnya.</div></div>
</div>
<div class="abs z" style="left:72px;right:72px;top:900px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px">
  <div class="wg"><div class="wg-k"><span class="wg-dot" style="background:#F39A1E"></span>Ke rumah</div><b style="display:block;font:800 38px/1.1 'Inter Tight';margin-top:16px">Kota Jogja &amp; sekitarnya</b></div>
  <div class="wg"><div class="wg-k"><span class="wg-dot" style="background:#1F7FC4"></span>Online</div><b style="display:block;font:800 38px/1.1 'Inter Tight';margin-top:16px">Dari luar Jogja</b></div>
</div>
<div class="abs z" style="left:72px;right:72px;top:1150px;padding:26px 34px;border-radius:999px;background:#25B35A;color:#fff;font:800 34px/1 'Inter Tight';text-align:center">WhatsApp 0857-0226-7143</div>""", bg='kamar', foot=False)

# ============================================================ E · KOMIK (panel bercerita, gelembung dialog, narasi)
KM = """<style>
.km-p{position:absolute;border:5px solid #1D1D1F;border-radius:18px;overflow:hidden;background:#FFF6E8;color:#1D1D1F}
.km-cap{position:absolute;left:0;top:0;padding:10px 16px;background:#1D1D1F;color:#fff;font:800 22px/1 'Inter Tight';border-radius:0 0 14px 0}
.km-b{position:absolute;padding:16px 22px;background:#fff;border:4px solid #1D1D1F;border-radius:26px;font:800 28px/1.15 'Inter Tight';color:#1D1D1F;z-index:12}
</style>"""
def panel(x, y, w, h, bgc, cap, inner):
    return f'<div class="km-p" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{bgc}">{inner}<div class="km-cap">{cap}</div></div>'
fimg = lambda n, l, t, h, flip=False: f'<img src="@@{n}" alt="" style="position:absolute;left:{l}px;top:{t}px;height:{h}px;{"transform:scaleX(-1)" if flip else ""}">'
add(4, 0, 'semangat', 'E Komik semangat', 'C', KM + f"""
<div class="abs z" style="left:72px;top:170px"><h1 class="T" style="font-size:64px;font-weight:800">Malam sebelum <em>ujian…</em></h1></div>
{panel(72, 280, 450, 470, '#FDEBD3', '1', fimg('w3-zahra-kaget', 30, 120, 460))}
<div class="km-b" style="left:250px;top:300px;width:250px">“Aku belum bisa semua!”</div>
{panel(558, 280, 450, 470, '#E3F0FA', '2', fimg('w3-dinda-tunjuk', -10, 110, 470))}
<div class="km-b" style="left:740px;top:300px;width:250px">“Satu bab dulu, yuk.”</div>
{panel(72, 786, 936, 420, '#E9F6EE', '3', fimg('w3-tari-sorak', 560, 20, 520) + '<div style="position:absolute;left:60px;top:90px;font:800 44px/1.25 Inter Tight,sans-serif">☑ Bab 1 selesai.<br><span style="color:#1F7FC4">Besok lanjut lagi!</span></div>')}""", bg=None, foot=False)
add(4, 1, 'coret', 'E Komik coret', 'B', KM + f"""
<div class="abs z" style="left:72px;top:170px"><h1 class="T" style="font-size:64px;font-weight:800">Dimas vs <em>pilihan ganda</em></h1></div>
{panel(72, 280, 450, 450, '#FFF6E8', '1', fimg('w3-dimas-mikir', 40, 110, 440))}
<div class="km-b" style="left:250px;top:300px;width:250px">“Empat-empatnya mirip…”</div>
{panel(558, 280, 450, 450, '#FFF6E8', '2', '<div style="position:absolute;left:40px;top:90px;font:800 40px/1.6 Inter Tight,sans-serif">A. <s style="text-decoration-color:#E2620C;text-decoration-thickness:6px">Surabaya</s><br>B. Semarang<br>C. <s style="text-decoration-color:#E2620C;text-decoration-thickness:6px">Bandung</s><br>D. Surakarta</div>')}
<div class="km-b" style="left:720px;top:620px;width:270px;background:#FFE27A">Coret yang jelas salah!</div>
{panel(72, 766, 936, 440, '#FFF6E8', '3', fimg('w3-fajar-tunjuk', 600, 20, 520) + '<div style="position:absolute;left:60px;top:110px;width:520px;font:800 46px/1.2 Inter Tight,sans-serif">Tinggal dua.<br><span style="color:#1F7FC4">Jawabannya B, Semarang.</span></div>')}""", bg='kelas', foot=False)
add(4, 2, 'tentor', 'E Komik tentor', 'O', KM + f"""
<div class="abs z" style="left:72px;top:170px"><h1 class="T" style="font-size:64px;font-weight:800">Jelang ujian, Fajar <em>nggak sendiri.</em></h1></div>
{panel(72, 280, 936, 560, '#14204A', '1', '<img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar malam" style="width:100%;margin-top:-30px">')}
<div class="km-b" style="left:110px;top:330px;width:330px">“Bagian ini yang bikin bingung, Kak.”</div>
<div class="km-b" style="left:620px;top:740px;width:340px;background:#E3F0FA">“Yuk, kita urai pelan-pelan.”</div>
{panel(72, 876, 936, 330, '#fff', '2', '<div style="position:absolute;left:50px;top:80px;font:800 40px/1.25 Inter Tight,sans-serif;color:#1D1D1F">Tentor datang ke rumah di Jogja,<br>atau online dari luar Jogja.</div><div style="position:absolute;left:50px;bottom:40px;font:800 34px/1 Inter Tight,sans-serif;color:#E2620C">WA 0857-0226-7143</div>')}""", bg=None, foot=False)

# ============================================================ OBJEK SEKOLAH (adrian 26 Nov: "tambahin objek anak sekolah ... biar ga avatar doang")
from props import P
EXTRA = {
    'X00-semangat': P('tumpukan', 96, 1010, 330) + P('pensil', 120, 960, 300, rot=-6, z=7),
    'X01-coret': P('pensil', 540, 1110, 460, rot=-14) + P('penghapus', 860, 1010, 150, rot=10) + P('stabilo', 96, 1110, 260, rot=6),
    'X02-tentor': P('bukutulis', 880, 200, 130, rot=10, z=12) + P('pensil', 640, 770, 320, rot=-8, z=12),
    'X10-semangat': P('krayon', 80, 1030, 230, rot=-6) + P('pensil', 300, 1180, 300, rot=-8, z=7),
    'X11-coret': P('pensil', 330, 600, 420, rot=18, z=12) + P('penghapus', 880, 600, 140, rot=-12, z=12),
    'X12-tentor': P('tumpukan', 80, 960, 360) + P('weker', 340, 1010, 150, jam=(16, 0), z=7),
    'X20-semangat': P('pensil', 110, 1130, 330, rot=-6, z=12) + P('rautan', 470, 1120, 90, rot=8, z=12) + P('klip', 860, 160, 60, rot=12),
    'X21-coret': P('pensil', 560, 460, 360, rot=28, z=12) + P('klip', 100, 430, 56, z=12) + P('stabilo', 720, 1090, 260, rot=-10),
    'X22-tentor': P('krayon', 110, 990, 220, rot=-6, z=12) + P('pensil', 360, 1180, 300, rot=4, z=12),
    'X30-semangat': P('tempatpensil', 80, 1010, 380, z=7) + P('weker', 470, 1000, 150, jam=(19, 30), z=7),
    'X31-coret': P('pensil', 560, 1195, 380, rot=-8, z=12) + P('penghapus', 380, 1215, 130, rot=6, z=12),
    'X32-tentor': P('bukutulis', 860, 430, 130, rot=10, z=4),
    'X40-semangat': P('weker', 372, 590, 110, jam=(21, 0)) + P('tumpukan', 300, 650, 180) + P('bukuterbuka', 132, 1010, 300) + P('pensil', 440, 1090, 200, rot=-20, z=7),
    'X41-coret': P('pensil', 800, 600, 180, rot=-24, z=13),
}
def _inject(h, extra):
    i = h.rindex('</div>\n</x-dc>')
    return h[:i] + extra + h[i:]
BOARDS[:] = [(n, _inject(h, EXTRA[n]) if n in EXTRA else h, r, c) for n, h, r, c in BOARDS]

# ============================================================ F · FLAT-LAY (meja belajar dari atas, objek jadi tokoh utama)
DIR.append('F · Flat-lay meja belajar')
FL = """<style>
.desk{position:absolute;inset:0;background:linear-gradient(135deg,#EBCFA6,#D9B183);}
.desk::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(8deg,rgba(150,95,40,.07) 0 3px,transparent 3px 46px),repeating-linear-gradient(-4deg,rgba(255,255,255,.06) 0 2px,transparent 2px 70px)}
.sheet{position:absolute;background:#FFFDF8;box-shadow:0 30px 50px -24px rgba(80,45,10,.5);color:#1D1D1F}
</style>"""
def addF(colix, name, title, body):
    BOARDS.append((f'X5{colix}-{name}', page(title, 'C', FL + '<div class="desk"></div>' + body, bg=None, foot=False), 5, colix))
addF(0, 'semangat', 'F Flatlay semangat', f"""
<div class="sheet" style="left:150px;top:230px;width:640px;height:760px;padding:64px 60px;transform:rotate(-2deg);z-index:5">
  <div style="font:600 24px/1 Inter;color:#6E6E73">Catatan malam ini</div>
  <h1 class="T" style="font-size:96px;font-weight:800;margin-top:20px">Belum bisa semua? <em>Wajar.</em></h1>
  <div class="hand" style="margin-top:40px;font-size:52px;line-height:1.35">☑ Bab 1 · Pecahan<br>☐ Bab 2 · besok saja</div>
</div>
{P('pensil', 600, 1010, 420, rot=-24, z=8)}{P('penghapus', 840, 860, 150, rot=18)}{P('rautan', 880, 1100, 110, rot=-12)}
{P('tumpukan', 650, 140, 360, rot=6, z=4)}{P('weker', 60, 1020, 210, jam=(21, 0), rot=-8)}{P('botol', 900, 420, 120, rot=14)}
{P('sticky', 300, 1060, 230, rot=6, teks='semangat!', z=9)}""")
addF(1, 'coret', 'F Flatlay coret', f"""
<div class="sheet" style="left:120px;top:250px;width:700px;height:860px;padding:56px 56px;transform:rotate(1.5deg);z-index:5">
  <div style="display:flex;justify-content:space-between;font:600 22px/1 Inter;color:#6E6E73"><span>Latihan IPS</span><span>Nama: ............</span></div>
  <h1 class="T" style="font-size:80px;font-weight:800;margin-top:30px">Coret dulu yang <em>jelas salah.</em></h1>
  <div style="margin-top:36px;font:600 30px/1.4 Inter">Ibu kota Provinsi Jawa Tengah adalah …</div>
  <div style="margin-top:20px;font:500 34px/1.9 Inter"><div><s style="text-decoration-color:#E2620C;text-decoration-thickness:5px;color:#9C958A">A. Surabaya</s></div><div style="color:#0F4E86;font-weight:700">B. Semarang ✓</div><div><s style="text-decoration-color:#E2620C;text-decoration-thickness:5px;color:#9C958A">C. Bandung</s></div><div>D. Surakarta</div></div>
</div>
{P('pensil', 560, 760, 440, rot=-38, z=8)}{P('penggaris', 40, 1150, 560, rot=-4)}{P('kalkulator', 840, 140, 180, rot=12)}
{P('stabilo', 760, 1110, 280, rot=20)}{P('penghapus', 880, 640, 150, rot=-14)}{P('klip', 760, 230, 60, rot=8, z=9)}""")
addF(2, 'tentor', 'F Flatlay tentor', f"""
<div class="sheet" style="left:110px;top:200px;width:560px;height:520px;padding:20px 20px 90px;transform:rotate(-3deg);z-index:5"><img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar malam" style="width:100%;display:block"><div class="hand" style="position:absolute;left:30px;bottom:24px;font-size:42px">jelang ujian, ada temannya ✏️</div></div>
<div class="sheet" style="left:420px;top:720px;width:560px;height:440px;padding:46px 48px;transform:rotate(2deg);z-index:6;border-radius:6px">
  <h1 class="T" style="font-size:64px;font-weight:800">Les privat <em>SD &amp; SMP</em></h1>
  <div style="margin-top:24px;font:600 28px/1.6 Inter">Ke rumah: Kota Jogja &amp; sekitarnya<br>Online: dari luar Jogja</div>
  <div style="margin-top:20px;font:800 34px/1 'Inter Tight';color:#E2620C">WA 0857-0226-7143</div></div>
{P('tas', 740, 130, 260, rot=10)}{P('tempatpensil', 40, 820, 340, rot=-10)}{P('bukutulis', 90, 1060, 200, rot=8)}{P('weker', 820, 1170, 150, jam=(16, 0), rot=-10)}{P('pensil', 300, 1180, 320, rot=-6, z=8)}""")
