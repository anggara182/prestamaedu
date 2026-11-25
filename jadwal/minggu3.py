"""Minggu 3 (29 Nov 15.00 – 6 Des 2026) · VERSI ULANG 23 Nov (adrian: "desainnya jadi sama semua generic").
Tema: membaca & memahami soal. Tiap post punya komposisi sendiri (lihat KONSEP); bingkai & palet Prestama tetap.
Urutan warna grid (tanpa Reels): O B C B C O C B C O C B C O C B C O C B  -> tiap post beda dari sebelumnya dan dari 3 post sebelumnya
(nyambung dari Minggu 2: ... C C C B)."""
from feedv3 import page, fig, fw

WA = "📲 Konsultasi & pendaftaran: WhatsApp 0857-2926-9143 (link di bio)"
AREA = "📍 Les privat ke rumah: Kota Jogja dan sekitarnya\n💻 Di luar Jogja? Bisa les privat online dari mana saja"
FOLLOW = "follow @prestamaedu.id biar nggak ketinggalan"
POSTS = []

def nm(when): return 'W3-' + when[5:10].replace('-', '') + when[11:13]
def single(when, slug, th, caption, tags, body, pg='', **kw):
    if f'>{pg}<' in body: pg = ''  # label kanan atas tidak mengulang eyebrow
    POSTS.append(dict(when=when, slug=slug, kind='image', th=th, boards=[(nm(when), page(slug, th, body, pg=pg, **kw))], caption=caption.strip() + '\n\n' + tags))
def carousel(when, slug, th, caption, tags, slides, motion=True, bg='kelas'):
    n = len(slides)
    bs = [(f'{nm(when)}-{i+1}', page(f'{slug} {i+1}/{n}', th, b, pg=f'{i+1} / {n}', bg=bg)) for i, b in enumerate(slides)]
    POSTS.append(dict(when=when, slug=slug, kind='carousel', th=th, boards=bs, caption=caption.strip() + '\n\n' + tags, motion=motion))
def reel(when, slug, video, cover, caption, tags):
    POSTS.append(dict(when=when, slug=slug, kind='reel', video=video, cover=cover, caption=caption.strip() + '\n\n' + tags))

WAICON = '<i><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.2 1.4Z"/></svg></i>'
def wa(): return f'<span class="wa">{WAICON}0857-2926-9143</span>'

# ======================================================================================= 01 · O
single("2026-11-29T15:00", "Tanya bagian yang bikin bingung", "O", """
Kalau anak ditanya "udah paham belum?", jawabannya hampir selalu "udah" 😅

Coba ganti dengan: "Bagian mana yang bikin bingung?"
Anak jadi bisa menunjuk kesulitannya, dan kita tahu harus mulai menjelaskan dari mana.

Pernah coba pertanyaan ini di rumah? Ceritakan di komentar 👇""", "#PrestamaEducation #TipsNgajar #TipsOrangTua #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:888px">
  <div class="eb">Coba ganti pertanyaannya</div>
  <h1 class="T" style="font-size:94px;margin-top:22px">“Bagian mana yang <em>bikin bingung?</em>”</h1>
</div>
<div class="tile abs" style="left:60px;right:60px;top:540px;height:620px"><img src="@@scene-tanya" alt="Kak Laila menemani Dimas belajar, Dimas menunjuk satu baris di lembar soal" style="width:100%;margin-top:-40px"></div>
<div class="bub br" style="right:110px;top:480px">“Yang ini, Kak.”</div>
<div class="chip abs z" style="left:96px;top:1236px;background:rgba(255,255,255,.95);color:#0F4E86">Lebih jelas daripada “udah paham belum?”</div>""", pg="Tips ngajar", foot=False, bg='kelas')

# ======================================================================================= 02 · B
DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
track = ''.join(f'<div style="text-align:center"><div style="font:600 22px/1 Inter;opacity:.8;margin-bottom:12px">{d}</div>'
                + (f'<div style="width:78px;height:78px;border-radius:50%;background:#FFC266;display:grid;place-items:center;margin:auto"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0F4E86" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' if i < 6 else
                   '<div style="width:78px;height:78px;border-radius:50%;border:3px dashed rgba(255,255,255,.7);display:grid;place-items:center;margin:auto;font:800 22px/1 \'Inter Tight\'">1 hlm</div>')
                + '</div>' for i, d in enumerate(DAYS))
single("2026-11-29T18:30", "Satu halaman sehari", "B", """
Satu halaman sehari. Kedengarannya kecil, tapi dalam seminggu sudah tujuh halaman 📖

Kemajuan kecil yang rutin bikin anak merasa "aku bisa", dan rasa itu yang membuatnya mau lanjut besok.

Semangat belajar untuk si kecil minggu depan ✨""", "#PrestamaEducation #SemangatBelajar #LangkahPastiMenujuPrestasi", f"""
<div class="abs z" style="left:96px;top:205px;width:620px">
  <div class="eb">Semangat belajar</div>
  <h1 class="T" style="font-size:104px;margin-top:22px">Satu halaman <em>sehari.</em></h1>
  <p class="lead" style="margin-top:30px;width:470px">Kecil, tapi kalau rutin, rasa “aku bisa” ikut tumbuh.</p>
</div>
{fig('w3-zahra-lambai', 520, 860, bottom=170)}
<div class="glass abs z" style="left:72px;right:72px;top:1000px;padding:30px 34px">
  <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:22px"><b style="font:800 30px/1 'Inter Tight'">Pekan membaca</b><span style="font:600 24px/1 Inter;opacity:.85">6 dari 7 hari ✓</span></div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">{track}</div>
</div>""", pg="Semangat belajar", foot=False, bg='kamar')

reel("2026-11-30T12:00", "🎬 Tips Ngajar #2", "tips-ngajar-02", "cover-tn02", """Anak susah diajak membaca? Bisa jadi bukan malas 👇

1. Mulai dari bacaan yang ia suka.
2. Baca bergantian, satu paragraf Bunda, satu paragraf anak.
3. Ajak menceritakan ulang bagian paling seru.

Simpan buat nemenin belajar nanti, dan """ + FOLLOW + " tips ngajar lainnya.", "#TipsNgajar #GemarMembaca #PrestamaEducation")

# ======================================================================================= 03 · C
ticks = ''.join(f'<line x1="0" y1="-262" x2="0" y2="{-236 if i % 3 else -222}" stroke="#1D1D1F" stroke-width="{4 if i % 3 else 8}" stroke-linecap="round" transform="rotate({i*30})"/>' for i in range(12))
CLOCK = f"""<svg viewBox="-300 -300 600 600" width="640" height="640" style="display:block">
<circle r="290" fill="#fff"/><circle r="290" fill="none" stroke="#EFE6D8" stroke-width="10"/>
<path d="M0 0 L0 -252 A252 252 0 0 1 218.2 -126 Z" fill="#F39A1E" opacity=".9"/>
<path d="M0 -252 A252 252 0 0 1 218.2 -126" fill="none" stroke="#E2620C" stroke-width="10" stroke-linecap="round"/>
{ticks}
<line x1="0" y1="0" x2="-121" y2="70" stroke="#1D1D1F" stroke-width="16" stroke-linecap="round"/>
<line x1="0" y1="0" x2="0" y2="-200" stroke="#1D1D1F" stroke-width="10" stroke-linecap="round"/>
<circle r="16" fill="#1D1D1F"/><circle r="6" fill="#F39A1E"/>
<text x="92" y="-140" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="40" fill="#fff">10</text>
<text x="92" y="-104" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="24" fill="#fff">menit</text>
</svg>"""
STARS = ''.join(f'<svg class="abs" style="left:{x}px;top:{y}px" width="{s}" height="{s}" viewBox="0 0 24 24"><path d="M12 2l2.6 6.9L22 9.3l-5.8 4.6L18.2 21 12 17l-6.2 4 2-7.1L2 9.3l7.4-.4Z" fill="#FFC266"/></svg>' for x, y, s in [(140, 610, 34), (900, 560, 26), (860, 1120, 30), (120, 1040, 22)])
single("2026-11-30T15:00", "Baca bareng 10 menit", "C", """
Nggak perlu satu jam. Cukup 10 menit membaca bersama sebelum tidur 🌙

Yang penting rutin dan menyenangkan, supaya membaca terasa seperti waktu santai bersama, bukan tugas.

Si kecil biasanya pilih buku apa sebelum tidur? Tulis di komentar 👇""", "#PrestamaEducation #GemarMembaca #TipsOrangTua #LesPrivatJogja", f"""
<div class="abs z" style="left:0;right:0;top:200px;text-align:center">
  <div class="eb">Kebiasaan sebelum tidur</div>
  <h1 class="T" style="font-size:96px;margin:20px auto 0;width:900px">Baca bareng, <em>10 menit saja.</em></h1>
</div>
{STARS}
<svg class="abs" style="left:770px;top:470px" width="120" height="120" viewBox="0 0 24 24"><path d="M15.5 3.2A8.8 8.8 0 1 0 20.8 15 7 7 0 0 1 15.5 3.2Z" fill="#1F7FC4"/></svg>
<div class="abs" style="left:150px;top:540px;filter:drop-shadow(0 40px 60px rgba(29,29,31,.16))">{CLOCK}</div>
{fig('w3-nisa-buku', 560, 640, bottom=0, z=11)}
<div class="abs z" style="left:96px;top:1190px;width:470px;font:500 28px/1.4 Inter;color:#6E6E73">Singkat, tapi kalau tiap malam, jadi kebiasaan.</div>""", pg="Tips membaca", foot=False, bg='kamar')

# ======================================================================================= 04 · B (carousel, contoh soal yang sama di tiap slide)
SOAL = "Rani membeli 3 kotak pensil. Setiap kotak berisi 8 pensil. Ia memberikan 5 pensil kepada temannya. Berapa pensil Rani sekarang?"
def soalcard(top, marked=False, read=False, h=None):
    t = SOAL
    if marked:
        for n in ['3', '8', '5']:
            t = t.replace(f' {n} ', f' <b style="display:inline-grid;place-items:center;min-width:52px;height:52px;border:4px solid #F39A1E;border-radius:50%;color:#C96F00">{n}</b> ', 1)
        for k in ['Setiap kotak', 'memberikan', 'sekarang']:
            t = t.replace(k, f'<span style="background:linear-gradient(transparent 55%,#BFE0F8 55%)">{k}</span>')
    style = 'text-decoration:underline;text-decoration-color:#FFC266;text-decoration-thickness:6px;text-underline-offset:10px' if read else ''
    return (f'<div class="card abs z" style="left:72px;right:72px;top:{top}px;padding:38px 44px">'
            f'<div style="font:700 21px/1 \'Inter Tight\';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:18px">Soal cerita · Matematika SD</div>'
            f'<p style="font:500 36px/1.6 Inter;letter-spacing:-.01em;{style}">{t}</p></div>')
def step(n, title, lead=''):
    return (f'<div class="abs z" style="left:96px;top:200px;width:888px"><div class="num gtw" style="font-size:150px">{n}</div>'
            f'<h1 class="T" style="font-size:80px;margin-top:6px">{title}</h1>' + (f'<p class="lead" style="margin-top:22px;width:760px">{lead}</p>' if lead else '') + '</div>')
pencils = lambda k: ''.join(f'<rect x="{18 + (i % 4) * 36}" y="{20 + (i // 4) * 70}" width="18" height="56" rx="6" fill="{"#F39A1E" if i % 2 else "#1F7FC4"}"/>' for i in range(k))
def box(x, cross=0):
    xs = ''.join(f'<path d="M{18 + (i % 4) * 36 - 6} {20 + (i // 4) * 70 + 8} l30 40" stroke="#E2620C" stroke-width="6" stroke-linecap="round"/>' for i in range(cross))
    return f'<g transform="translate({x} 0)"><rect width="168" height="176" rx="20" fill="#fff" stroke="#E3D7C4" stroke-width="4"/>{pencils(8)}{xs}</g>'
DIAG = f'<svg viewBox="0 0 600 200" width="888" height="296">{box(0)}{box(216)}{box(432, 5)}</svg>'
carousel("2026-11-30T18:30", "4 langkah baca soal cerita", "B", """
Soal cerita sering terasa sulit karena langsung dihitung sebelum dipahami.

Geser untuk 4 langkahnya, lengkap dengan contoh: baca sampai selesai, tandai angka dan kata kunci, gambar ceritanya, baru hitung lalu cek lagi.

Simpan buat latihan bareng si kecil di rumah 📌""", "#PrestamaEducation #SoalCerita #TipsBelajar #LesPrivatSD", [
    f"""<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">4 langkah · geser →</div>
<h1 class="T" style="font-size:100px;margin-top:22px">Soal cerita? <em>Pahami dulu,</em> baru hitung.</h1></div>
<div class="card abs z" style="left:96px;width:600px;top:630px;padding:34px 38px"><div style="font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:14px">Contoh soal</div><p style="font:500 30px/1.55 Inter">{SOAL}</p></div>
<div class="abs num gtw" style="left:760px;top:470px;font-size:230px;z-index:12">?</div>
{fig('w3-nisa-mikir', 560, 700)}""",
    step('01', 'Baca sampai <em>selesai.</em>', 'Jangan langsung berhenti di angka pertama.') + soalcard(535, read=True) + fig('w3-nisa-buku', 560, 520, z=11),
    step('02', 'Tandai angka dan <em>kata kuncinya.</em>') + soalcard(555, marked=True)
    + '<div class="abs z" style="left:96px;top:900px;display:flex;flex-direction:column;gap:14px;align-items:flex-start"><span class="chip" style="background:#fff;color:#C96F00">◯ angka</span><span class="chip" style="background:#BFE0F8;color:#0F4E86">▬ kata kunci</span></div>' + fig('w3-laila-tunjuk', 560, 560, z=11),
    step('03', '<em>Gambar</em> ceritanya.', 'Kotak dan garis sederhana sudah cukup.')
    + f'<div class="abs z" style="left:96px;top:540px">{DIAG}</div>'
    + '<div class="abs z" style="left:96px;top:870px;display:flex;gap:16px"><span class="chip" style="background:#fff;color:#0F4E86">3 kotak × 8 pensil</span><span class="chip" style="background:#FFE1B0;color:#9A5400">5 diberikan</span></div>'
    + fig('w3-dimas-mikir', 600, 470, z=11),
    step('04', 'Hitung, lalu <em>cek lagi.</em>')
    + '''<div class="card abs z" style="left:72px;right:72px;top:480px;padding:40px 48px;font:700 52px/1.5 'Inter Tight';letter-spacing:-.01em">
<div>3 × 8 = 24 <span style="font:500 28px Inter;color:#6E6E73">pensil semuanya</span></div>
<div>24 − 5 = <span class="em-o">19</span> <span style="font:500 28px Inter;color:#6E6E73">pensil tersisa</span></div>
<div style="margin-top:20px;padding:22px 26px;border-radius:22px;background:#E9F6EE;color:#1E7A45;font:700 30px/1.35 Inter">✓ Masuk akal: 19 lebih sedikit dari 24, karena ada yang diberikan.</div></div>'''
    + fig('w3-tari-senyum', 600, 500, z=11),
])

# ======================================================================================= 05 · C
def sticky(x, y, r, c, txt):
    return f'<div class="abs z hand" style="left:{x}px;top:{y}px;width:420px;padding:34px 34px 40px;background:{c};font-size:46px;line-height:1.08;color:#1D1D1F;box-shadow:0 22px 40px -22px rgba(29,29,31,.45);border-radius:6px">{txt}</div>'
single("2026-12-01T12:00", "Puji usahanya", "C", """
Nilai penting, tapi usaha yang dipuji membuat anak mau mencoba lagi 💛

Beberapa kalimat yang bisa dipakai:
• "Kamu sabar banget ngerjainnya."
• "Tadi kamu nggak nyerah, keren!"
• "Caramu menulis langkahnya rapi, lho."

Kalimat pujian favorit Bunda/Ayah apa? Bagikan di komentar 👇""", "#PrestamaEducation #TipsOrangTua #ParentingBelajar #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:888px">
  <div class="eb">Tips ngajar</div>
  <h1 class="T" style="font-size:96px;margin-top:22px">Puji <em>usahanya,</em> bukan cuma nilainya.</h1>
</div>
{sticky(80, 560, -4, '#FFE27A', '“Kamu sabar banget ngerjainnya.”')}
{sticky(120, 800, 3, '#FFD9B0', '“Tadi kamu nggak nyerah, keren!”')}
{sticky(70, 1030, -2, '#CFE8FA', '“Caramu rapi, lho.”')}
{fig('scene-puji', 560, 1000, bottom=-290, alt='Nisa tersenyum memegang lembar latihan bercentang')}""", pg="Tips ngajar", foot=False, bg='ruangtamu')

# ======================================================================================= 06 · O (carousel 5 kebiasaan)
def spine(i, w, c, label, fgc='#fff'):
    return f'<div style="margin-left:{[40,0,70,20,90][i]}px;width:{w}px;height:92px;border-radius:14px;background:{c};display:flex;align-items:center;padding:0 30px;font:800 34px/1 \'Inter Tight\';color:{fgc};box-shadow:0 14px 26px -14px rgba(80,40,0,.5)"><span style="opacity:.7;margin-right:16px">0{i+1}</span>{label}</div>'
STACK = ''.join([spine(0, 640, '#1F7FC4', 'Ikuti minatnya'), spine(1, 700, '#FFFFFF', 'Baca bersama', '#0F4E86'), spine(2, 600, '#0F4E86', 'Sudut baca'),
                 spine(3, 660, '#FFE1B0', 'HP istirahat dulu', '#9A5400'), spine(4, 620, '#2EB872', 'Ngobrol soal isinya')])
def cover(title, color, sub):
    return f'<div style="width:236px;height:320px;border-radius:12px 22px 22px 12px;background:{color};padding:26px 22px;color:#fff;box-shadow:0 26px 40px -22px rgba(80,40,0,.55);display:flex;flex-direction:column;justify-content:space-between"><b style="font:800 34px/1.05 \'Inter Tight\'">{title}</b><span style="font:600 20px/1.2 Inter;opacity:.9">{sub}</span></div>'
def h6(n, title, lead, lt=None):
    pos = f'top:{lt}px' if lt else 'bottom:110px'
    return (f'<div class="abs z" style="left:96px;top:200px;width:888px"><div class="num gtob" style="font-size:150px">{n}</div>'
            f'<h1 class="T" style="font-size:84px;margin-top:6px">{title}</h1></div>'
            f'<div class="card abs z" style="left:96px;{pos};padding:24px 30px;font:600 28px/1.35 Inter;max-width:888px">{lead}</div>')
carousel("2026-12-01T15:00", "5 kebiasaan kecil biar anak suka membaca", "O", """
Suka membaca itu tumbuh dari kebiasaan kecil di rumah, bukan dari paksaan 📚

Geser untuk 5 kebiasaan yang bisa langsung dicoba minggu ini. Kebiasaan nomor berapa yang paling mudah dimulai?

Simpan dan bagikan ke sesama orang tua 📌""", "#PrestamaEducation #GemarMembaca #TipsOrangTua #LesPrivatSD", bg='kamar', slides=[
    f"""<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Geser untuk tipsnya →</div>
<h1 class="T" style="font-size:96px;margin-top:22px">5 kebiasaan kecil, anak <em>makin suka baca.</em></h1></div>
<div class="abs z" style="left:96px;top:610px;display:flex;flex-direction:column;gap:14px">{STACK}</div>
{fig('w3-aisyah-buku', 700, 420, z=11)}""",
    h6('01', 'Ikuti <em>minatnya.</em>', 'Dinosaurus, bola, atau komik, semuanya boleh. Mulai dari yang bikin ia penasaran.', 960)
    + f'<div class="abs z" style="left:90px;top:500px;display:flex;gap:26px;align-items:flex-end;transform:scale(1.2);transform-origin:left top">'
      f'<div>{cover("Dunia Dinosaurus", "#2EB872", "Ensiklopedia anak")}</div>'
      f'<div style="transform:translateY(-30px)">{cover("Juara Lapangan", "#1F7FC4", "Cerita sepak bola")}</div>'
      f'<div>{cover("Petualangan Kancil", "#0F4E86", "Komik")}</div></div>',
    h6('02', 'Baca <em>bersama.</em>', 'Bergantian satu paragraf. Terasa lebih ringan, dan anak tidak merasa sendirian.', 1115)
    + '<div class="tile abs" style="left:60px;right:60px;top:500px;height:585px"><img src="@@scene-bersama" alt="Zahra dan Bayu membaca satu buku bersama di meja belajar" style="margin-top:-30px"></div>'
    + '<div class="bub bl" style="left:120px;top:460px;font-size:28px">“Giliranmu satu paragraf!”</div>',
    h6('03', 'Siapkan <em>sudut baca.</em>', 'Nggak perlu mahal. Terang, tenang, dan bukunya mudah dijangkau.', 1115)
    + '<div class="tile abs" style="left:60px;right:60px;top:500px;height:585px"><img src="@@scene-sudut" alt="Aisyah membaca di meja dekat jendela dengan lampu belajar dan tumpukan buku" style="margin-top:-30px"></div>'
    + '<div class="pin" style="left:640px;top:640px"><b>1</b>Lampu terang</div><div class="pin" style="left:100px;top:920px"><b>2</b>Buku dekat</div><div class="pin" style="left:560px;top:1010px"><b>3</b>Tenang</div>',
    h6('04', 'HP <em>istirahat dulu.</em>', 'Saat jam baca, HP ikut “parkir”. Fokusnya ke cerita.', 1020)
    + '''<svg class="abs z" style="left:180px;top:470px" width="720" height="520" viewBox="0 0 720 520">
<ellipse cx="360" cy="470" rx="300" ry="34" fill="#C9700A" opacity=".35"/>
<path d="M120 250 H600 L560 460 H160Z" fill="#FFF6E8"/><path d="M120 250 H600 L590 300 H130Z" fill="#F8E2C2"/>
<g stroke="#E2C9A4" stroke-width="6">''' + ''.join(f'<line x1="{170 + i * 60}" y1="300" x2="{185 + i * 54}" y2="455"/>' for i in range(7)) + '''</g>
<g transform="translate(300 60) rotate(-8)"><rect width="150" height="280" rx="26" fill="#1D1D1F"/><rect x="12" y="16" width="126" height="248" rx="16" fill="#2B3448"/>
<text x="75" y="130" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="26" fill="#FFC266">zzz</text><circle cx="75" cy="200" r="22" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/></g>
<path d="M120 250 H600 L590 300 H130Z" fill="#F8E2C2" opacity=".0"/>
<rect x="90" y="236" width="540" height="30" rx="15" fill="#E9B26A"/>
<text x="360" y="400" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="40" fill="#C96F00" letter-spacing="3">PARKIR HP</text></svg>'''
    ,  # Bayu dihapus adrian di kanvas (23 Nov)
    h6('05', 'Ngobrol soal <em>isinya.</em>', 'Pertanyaan ringan membuat anak mengingat dan memahami ceritanya.')
    + '<div class="bub bl" style="left:96px;top:490px;font-size:38px;width:560px">“Bagian paling seru yang mana?”</div>'
    + '<div class="bub bl" style="left:96px;top:700px;font-size:38px;width:560px;background:#0F4E86;color:#fff">“Kalau kamu jadi tokohnya, mau ngapain?”</div>'
    + fig('w3-aisyah-dengar', 640, 440, bottom=230, z=11),
])

# ======================================================================================= 07 · C (poll)
def sky(kind):
    if kind == 'pagi':
        art = '<rect width="260" height="230" fill="#BFE3FA"/><circle cx="130" cy="200" r="70" fill="#FFC266"/><rect y="200" width="260" height="30" fill="#8FD0A0"/>'
    elif kind == 'sore':
        art = '<rect width="260" height="230" fill="#FFB86B"/><circle cx="130" cy="150" r="56" fill="#FFE7A8"/><rect y="190" width="260" height="40" fill="#E2620C" opacity=".55"/>'
    else:
        art = '<rect width="260" height="230" fill="#1B2A5C"/><path d="M160 60a50 50 0 1 0 34 86 40 40 0 1 1-34-86Z" fill="#FFE7A8"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff"/>' for x, y in [(50, 50), (90, 120), (220, 40), (40, 170), (210, 180)])
    return f'<svg viewBox="0 0 260 230" width="100%" style="display:block">{art}</svg>'
opt = lambda n, k, lbl, sub: (f'<div class="card" style="overflow:hidden;border-radius:30px"><div style="position:relative">{sky(k)}<span style="position:absolute;left:18px;top:18px;width:58px;height:58px;border-radius:50%;background:#fff;display:grid;place-items:center;font:800 30px/1 \'Inter Tight\';color:#1F7FC4">{n}</span></div>'
                              f'<div style="padding:22px 24px 26px"><b style="font:800 40px/1 \'Inter Tight\'">{lbl}</b><div style="font:500 22px/1.3 Inter;color:#6E6E73;margin-top:8px">{sub}</div></div></div>')
single("2026-12-01T18:30", "Kuis jam belajar", "C", """
Si kecil paling fokus belajar kapan? 🤔

1. Pagi
2. Sore
3. Malam

Jawab dengan angkanya di komentar 👇 Setiap anak punya waktu fokus yang berbeda, dan itu wajar. Mengenali waktunya membantu kita mengatur jadwal belajar di rumah.""", "#PrestamaEducation #KuisOrangTua #TipsBelajar #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:640px">
  <div class="eb">Kuis orang tua</div>
  <h1 class="T" style="font-size:96px;margin-top:22px">Si kecil paling fokus <em>kapan?</em></h1>
</div>
{fig('w3-dimas-mikir', 700, 420, top=140, z=4, style='bottom:auto')}
<div class="abs z" style="left:72px;right:72px;top:540px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
  {opt(1, 'pagi', 'Pagi', 'Habis sarapan')}{opt(2, 'sore', 'Sore', 'Pulang sekolah')}{opt(3, 'malam', 'Malam', 'Setelah makan')}
</div>
<div class="abs z" style="left:96px;right:96px;top:1040px;display:flex;justify-content:space-between;align-items:center;font:700 32px/1 'Inter Tight';color:#0F4E86">Jawab angkanya di komentar 👇</div>""", pg="Kuis", bg='kamar')

# ======================================================================================= 08 · B (garis waktu sesi)
IC_BOOK = '<svg width="54" height="54" viewBox="0 0 24 24"><path d="M3 5.5C5.5 4 9 4 12 6c3-2 6.5-2 9-.5V19c-2.5-1.5-6-1.5-9 .5-3-2-6.5-2-9-.5Z" fill="#1F7FC4"/><path d="M12 6v13.5" stroke="#fff" stroke-width="1.6"/></svg>'
IC_CUP = '<svg width="44" height="44" viewBox="0 0 24 24"><path d="M5 4h14l-1.6 15.2A2 2 0 0 1 15.4 21H8.6a2 2 0 0 1-2-1.8Z" fill="#fff"/><path d="M6 9h12" stroke="#1F7FC4" stroke-width="1.6"/></svg>'
def blk(flex, big, small, bg, fg, icon, bs):
    return (f'<div style="flex:{flex};border-radius:28px;background:{bg};color:{fg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-shadow:0 22px 40px -24px rgba(4,24,60,.55)">'
            f'{icon}<span class="num" style="font-size:{bs}px">{big}</span><span style="font:700 22px/1 Inter;opacity:.85">{small}</span></div>')
JEDA = [('Minum air putih', '1'), ('Peregangan sebentar', '2'), ('Lihat jauh ke luar jendela', '3')]
single("2026-12-02T12:00", "Belajar 25 menit, jeda 5 menit", "B", """
Belajar 25 menit, lalu jeda 5 menit ⏱️

Saat jeda: minum, peregangan, atau lihat jauh ke luar jendela. Setelah itu lanjut lagi. Jeda singkat yang teratur membantu anak tetap segar dan fokus lebih lama.

Mau coba di sesi belajar nanti sore? Simpan dulu post ini 📌""", "#PrestamaEducation #TipsBelajar #BelajarRutin #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Tips belajar</div>
<h1 class="T" style="font-size:100px;margin-top:22px">Belajar 25 menit, <em>jeda 5 menit.</em></h1></div>
<div class="abs z" style="left:72px;right:72px;top:515px;height:260px;display:flex;gap:12px">
  {blk(5, '25', 'menit belajar', '#fff', '#0F4E86', IC_BOOK, 120)}{blk(1.7, '5', 'jeda', '#FFC266', '#0F4E86', IC_CUP, 84)}{blk(5, '25', 'menit belajar', '#fff', '#0F4E86', IC_BOOK, 120)}{blk(1.7, '5', 'jeda', '#FFC266', '#0F4E86', IC_CUP, 84)}
</div>
<div class="abs z" style="left:96px;top:800px;font:600 24px/1 Inter;opacity:.85">Dua putaran ≈ 1 jam</div>
<div class="glass abs z" style="left:72px;width:600px;top:870px;padding:32px 36px">
  <div style="font:800 32px/1 'Inter Tight';margin-bottom:10px">Saat jeda, coba:</div>
  {''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:16px 0;border-top:1px solid rgba(255,255,255,.25);font:600 28px/1.2 Inter"><span style="flex:0 0 44px;height:44px;border-radius:50%;background:#FFC266;color:#0F4E86;display:grid;place-items:center;font:800 22px/1 Inter Tight,sans-serif">{e}</span>{t}</div>' for t, e in JEDA)}
</div>
{fig('w3-tari-sorak', 640, 560, alt='Tari meregangkan kedua tangan ke atas')}""", pg="", foot=False, bg='kamar')

# ======================================================================================= 09 · C (Tantangan, format seri sama dengan #2/#3)
single("2026-12-02T15:00", "Tantangan #4", "C", """
Tantangan Bahasa Indonesia untuk persiapan TKA SD 🧠

Baca kalimatnya baik-baik, lalu tulis jawabanmu (A, B, C, atau D) di kolom komentar.

Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #TKA2027 #LatihanSoal", f"""
<div class="abs z" style="left:96px;top:200px;width:480px"><div class="eb">Tantangan Prestama #4</div>
<h1 class="T" style="font-size:86px;margin-top:22px">Apa arti <em>kata ini?</em></h1></div>
<div class="tile abs" style="left:600px;top:150px;width:384px;height:336px;background:#FDEBD3"><img src="@@w3-zahra-kaget" alt="Zahra kaget memegang pipi" style="position:absolute;width:132%;left:-62px;top:6px"></div>
<div class="card abs z" style="left:96px;right:96px;top:540px;padding:40px 44px">
<div style="font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:16px">Bahasa Indonesia SD · Arti kata</div>
<p style="font:400 31px/1.55 Inter;padding:24px 28px;background:#FBF8F3;border-radius:20px;margin-bottom:26px">Meskipun hujan deras, Bima tetap berangkat ke sekolah. Ia <b>gigih</b> karena tidak mau ketinggalan ujian.</p>
<p style="font:700 34px/1.3 'Inter Tight';letter-spacing:-.01em;margin-bottom:18px">Kata <b>gigih</b> paling tepat berarti …</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">{''.join(f'<div style="display:flex;align-items:center;gap:16px;padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;font:600 30px/1.2 Inter Tight,sans-serif"><b style="flex:0 0 44px;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#E3F0FA;color:#1F7FC4;font:700 22px/1 Inter Tight,sans-serif">{k}</b>{v}</div>' for k, v in [('A', 'malas'), ('B', 'pantang menyerah'), ('C', 'terburu-buru'), ('D', 'sedih')])}</div></div>
<div class="abs z" style="left:96px;right:96px;top:1170px;display:flex;align-items:center;justify-content:space-between;font:700 28px/1.2 'Inter Tight';color:#0F4E86">Tulis jawabanmu di komentar 👇<span style="padding:12px 20px;border-radius:999px;background:#FDEBD3;color:#9A5400;font:700 22px/1 'Inter Tight'">Pembahasan: Reels besok</span></div>""", pg="", bg='kelas')

# ======================================================================================= 10 · O (carousel mitos)
GRID = ''.join(f'<rect x="{c * 92}" y="{r * 92}" width="84" height="84" rx="12" fill="{"#1F7FC4" if (r + c) % 2 else "#4FA3DD"}"/>' for r in range(4) for c in range(6))
carousel("2026-12-02T18:30", "Mitos: harus hafal semua rumus", "O", """
"Anak harus hafal semua rumus." Mitos! 🙅

Rumus lebih mudah diingat kalau anak paham dari mana asalnya. Misalnya luas persegi panjang = panjang × lebar, karena kita sebenarnya menghitung banyaknya kotak satuan di dalamnya.

Pernah dengar mitos belajar lainnya? Tulis di komentar, nanti kita bahas 👇""", "#PrestamaEducation #MitosFakta #TipsBelajar #LesPrivatSD", [
    f"""<style>.ft{{display:none}}</style><div class="abs z" style="left:96px;top:196px;display:flex;align-items:center;gap:14px"><svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#fff"/><path d="M13 13L27 27M27 13L13 27" stroke="#D64541" stroke-width="4" stroke-linecap="round"/></svg><span class="T" style="font-size:34px;font-weight:800;letter-spacing:.04em">MITOS</span></div>
<div class="abs" style="left:60px;right:60px;top:280px;height:560px;border-radius:30px;background:#20473B;border:18px solid #B9844F;box-shadow:0 40px 80px -40px rgba(80,30,0,.7)">
  <div class="hand" style="position:absolute;left:56px;right:56px;top:60px;font-size:108px;line-height:1.02;color:#F4F1E8">“Anak harus hafal semua rumus.”</div>
  <div class="hand" style="position:absolute;left:56px;bottom:40px;font-size:40px;color:#F4F1E8;opacity:.65">L = p × l &nbsp;&nbsp; K = 4 × s &nbsp;&nbsp; V = s × s × s</div>
</div>
{fig('w3-dimas-mikir', 30, 620, z=11, alt='Dimas berpikir di depan papan tulis')}
<div class="abs z link" style="right:96px;bottom:120px;font-size:28px">Geser untuk faktanya →</div>""",
    f"""<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Faktanya</div>
<h1 class="T" style="font-size:84px;margin-top:22px">Rumus lebih nempel kalau <em>paham asalnya.</em></h1></div>
<div class="card abs z" style="left:72px;width:620px;top:480px;padding:36px 40px 40px">
  <div style="position:relative;padding:0 0 44px 44px"><svg viewBox="0 0 548 364" width="490" height="326" style="display:block">{GRID}</svg>
    <span style="position:absolute;left:44px;right:0;bottom:0;text-align:center;font:700 26px Inter;color:#C96F00">panjang = 6</span>
    <span style="position:absolute;left:-34px;top:146px;transform:rotate(-90deg);font:700 26px Inter;color:#C96F00">lebar = 4</span></div>
  <div style="margin-top:22px;font:800 46px/1.2 'Inter Tight'">6 × 4 = <span class="em-o">24</span> <span style="font:500 26px Inter;color:#6E6E73">kotak satuan</span></div>
  <div style="margin-top:22px;padding:20px 24px;border-radius:20px;background:#E3F0FA;font:800 34px/1.2 'Inter Tight';color:#0F4E86">Jadi, luas = panjang × lebar</div>
</div>
{fig('w3-fajar-tunjuk', 600, 760, z=11, alt='Fajar menunjuk ke atas')}""",
])

reel("2026-12-03T12:00", "🎬 Bahas Soal #4", "bahas-soal-04", "cover-bs04", """Arti kata sulit harus dicari di kamus? Belum tentu! 👀
Ini pembahasan Tantangan #4: cari petunjuk di sekitar kata, lalu coba ganti dengan pilihan jawaban.

Jawabanmu kemarin bener nggak? Simpan buat latihan TKA, dan """ + FOLLOW + " materi lainnya.", "#BahasSoal #TKA2027 #LesPrivatSD")

# ======================================================================================= 11 · C (angka besar, tanpa tokoh)
single("2026-12-03T15:00", "Tidur cukup", "C", """
Anak usia 6–12 tahun dianjurkan tidur 9–12 jam setiap hari 😴

Contohnya tidur pukul 20.30, bangun pukul 06.00: sudah 9,5 jam. Tidur yang cukup membantu konsentrasi dan daya ingat, jadi belajar besok lebih mudah masuk.

Sumber: rekomendasi American Academy of Sleep Medicine (2016), dikutip CDC.""", "#PrestamaEducation #TipsBelajar #TipsOrangTua #LesPrivatJogja", """
<div class="abs z" style="left:96px;top:200px"><div class="eb">Info kesehatan belajar</div></div>
<svg class="abs" style="right:70px;top:170px" width="300" height="300" viewBox="0 0 24 24"><path d="M15.5 3.2A8.8 8.8 0 1 0 20.8 15 7 7 0 0 1 15.5 3.2Z" fill="#FFC266"/></svg>
<div class="abs z" style="left:80px;top:300px;white-space:nowrap"><span class="num gto" style="font-size:400px">9–12</span></div>
<div class="abs z" style="left:96px;top:690px;width:888px">
  <h1 class="T" style="font-size:80px"><em>jam tidur</em> untuk anak 6–12 tahun.</h1>
  <p class="lead" style="margin-top:26px;width:760px">Tidur cukup membantu konsentrasi dan daya ingat.</p>
</div>
<div class="card abs z" style="left:96px;right:96px;top:1010px;padding:30px 36px;display:flex;align-items:center;gap:26px">
  <span style="font:800 44px/1 'Inter Tight';color:#0F4E86">20.30</span><span style="flex:1;height:6px;border-radius:3px;background:linear-gradient(90deg,#1F7FC4,#FFC266)"></span><span style="font:800 44px/1 'Inter Tight';color:#C96F00">06.00</span>
  <span style="font:600 26px/1.2 Inter;color:#6E6E73">= 9,5 jam</span>
</div>
<div class="abs z" style="left:96px;right:96px;top:1180px;font:500 21px/1.4 Inter;color:#6E6E73">Sumber: American Academy of Sleep Medicine (2016), dikutip CDC.</div>""", pg="Info", foot=False, bg='kamar')

# ======================================================================================= 12 · B (judul di bawah adegan)
single("2026-12-03T18:30", "Les privat SMP", "B", """
Les privat SMP bersama Prestama Education 📘

Satu tentor fokus pada satu murid, dengan cara belajar yang disesuaikan gaya belajarnya. Cocok untuk mengejar materi sekolah maupun persiapan TKA SMP.

""" + WA + "\n" + AREA, "#PrestamaEducation #LesPrivatSMP #LesPrivatJogja #LesPrivatOnline", f"""
<div class="tile abs" style="left:60px;right:60px;top:170px;height:590px"><img src="@@scene-smp" alt="Kak Arya mendampingi Salma, murid SMP, belajar di meja" style="margin-top:-36px"></div>
<div class="pin" style="left:110px;top:200px"><b>1</b>Satu tentor, satu murid</div>
<div class="pin" style="left:560px;top:680px"><b>2</b>Sesuai gaya belajarnya</div>
<div class="abs z" style="left:96px;top:820px;width:888px">
  <div class="eb">Les privat SMP</div>
  <h1 class="T" style="font-size:92px;margin-top:18px">Fokus ke <em>satu murid.</em></h1>
  <p class="lead" style="margin-top:22px">Ke rumah di Kota Jogja dan sekitarnya. Di luar Jogja? Bisa online.</p>
</div>
<div class="abs z" style="left:96px;top:1180px">{wa()}</div>""", pg="Les privat SMP", foot=False, bg='kelas')

# ======================================================================================= 13 · C (kamus kata kunci)
OPSVG = {  # ikon operasi digambar sebagai SVG supaya simetris di tengah kotak (glyph font tidak center secara optis)
    '−': '<rect x="14" y="29" width="36" height="6" rx="3"/>',
    '+': '<rect x="14" y="29" width="36" height="6" rx="3"/><rect x="29" y="14" width="6" height="36" rx="3"/>',
    '×': '<g transform="rotate(45 32 32)"><rect x="14" y="29" width="36" height="6" rx="3"/><rect x="29" y="14" width="6" height="36" rx="3"/></g>',
    '÷': '<rect x="14" y="29" width="36" height="6" rx="3"/><circle cx="32" cy="18" r="4.5"/><circle cx="32" cy="46" r="4.5"/>',
}
def krow(words, op, name):
    ch = ''.join(f'<span class="chip" style="background:#FBF8F3;border:1.5px solid #E9E2D6;color:#1D1D1F;font-size:26px">{w}</span>' for w in words)
    return (f'<div style="display:flex;align-items:center;gap:22px;padding:22px 0;border-top:1.5px solid #EFE8DC">'
            f'<div style="flex:0 0 96px;height:96px;border-radius:24px;background:#1F7FC4;display:grid;place-items:center"><svg width="64" height="64" viewBox="0 0 64 64" fill="#fff">{OPSVG[op]}</svg></div>'
            f'<div style="flex:1"><div style="font:700 22px/1 Inter;color:#6E6E73;margin-bottom:12px">{name}</div><div style="display:flex;flex-wrap:wrap;gap:10px">{ch}</div></div></div>')
single("2026-12-04T12:00", "Kata kunci soal cerita", "C", """
Kata-kata di soal cerita sering memberi petunjuk cara menghitungnya 🔎

➖ sisa, diberikan, hilang → biasanya pengurangan
➕ semuanya, jumlah, digabung → biasanya penjumlahan
✖️ tiap … berisi, setiap → sering perkalian
➗ dibagi rata, sama banyak → biasanya pembagian

Tapi ingat, ini petunjuk saja. Tetap baca seluruh ceritanya dulu, karena konteksnya yang menentukan.

Simpan buat contekan latihan di rumah 📌""", "#PrestamaEducation #SoalCerita #MatematikaSD #LesPrivatSD", f"""
<div class="abs z" style="left:96px;top:200px;width:620px"><div class="eb">Soal cerita</div>
<h1 class="T" style="font-size:90px;margin-top:22px">Kata ini <em>kasih petunjuk.</em></h1></div>
{fig('w3-laila-tunjuk', 660, 420, top=120, z=4)}
<div class="card abs z" style="left:72px;right:72px;top:495px;padding:12px 40px 18px">
  {krow(['sisa', 'diberikan', 'hilang'], '−', 'Biasanya dikurang')}
  {krow(['semuanya', 'jumlah', 'digabung'], '+', 'Biasanya ditambah')}
  {krow(['tiap … berisi', 'setiap'], '×', 'Sering dikali')}
  {krow(['dibagi rata', 'sama banyak'], '÷', 'Biasanya dibagi')}
</div>
<div class="abs z" style="left:96px;right:96px;top:1160px;font:600 24px/1.3 Inter;color:#C96F00">Petunjuk saja. Tetap baca seluruh ceritanya, ya.</div>""", pg="Matematika SD", foot=False, bg='kelas')

# ======================================================================================= 14 · O (close-up buku tulis, tanpa tokoh)
lines = ''.join(f'<div style="position:absolute;left:0;right:0;top:{150 + i * 74}px;height:2px;background:#BFD9EE"></div>' for i in range(10))
single("2026-12-04T15:00", "3 kata baru", "O", """
Setiap selesai membaca, ajak si kecil menulis 3 kata baru ✍️

Cari artinya bersama, lalu coba pakai dalam kalimat. Kosakata yang bertambah sedikit demi sedikit membantu anak memahami teks bacaan dan soal cerita.

Kata baru apa yang si kecil temukan minggu ini? 👇""", "#PrestamaEducation #GemarMembaca #TipsBelajar #LesPrivatSD", f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Tips membaca</div>
<h1 class="T" style="font-size:92px;margin-top:22px">Satu bacaan, <em>3 kata baru.</em></h1></div>
<div class="abs" style="left:110px;top:500px;width:860px;height:760px;background:#FFFDF8;border-radius:18px;box-shadow:0 40px 80px -40px rgba(80,30,0,.6);overflow:hidden">
  {lines}<div style="position:absolute;left:96px;top:0;bottom:0;width:3px;background:#F2A7A0"></div>
  <div class="hand" style="position:absolute;left:130px;top:62px;font-size:58px;color:#1F7FC4">Kata baruku hari ini:</div>
  <div class="hand" style="position:absolute;left:130px;top:178px;font-size:56px;line-height:74px;color:#1D1D1F">1. gigih = pantang menyerah<br>2. lahap = makan dengan semangat<br>3. teliti = cermat, hati-hati<br><span style="color:#C96F00">Kalimatku: Aku teliti saat …</span></div>
</div>
<svg class="abs" style="left:620px;top:1020px;z-index:12" width="420" height="120" viewBox="0 0 420 120"><g transform="rotate(-14 210 60)"><rect x="40" y="44" width="300" height="34" rx="6" fill="#F39A1E"/><rect x="40" y="44" width="300" height="11" fill="#FFC266"/><rect x="300" y="44" width="40" height="34" fill="#F2A7A0"/><path d="M40 44 L0 61 L40 78Z" fill="#F4D7AE"/><path d="M14 55 L0 61 L14 67Z" fill="#1D1D1F"/></g></svg>""", pg="Tips membaca", foot=False, bg='kamar')

# ======================================================================================= 15 · C (carousel Kisi-kisi TKA SMP)
def icotile(svg, title):
    return f'<div class="card" style="padding:34px 34px 40px;border-radius:30px"><div style="width:96px;height:96px;border-radius:24px;background:#E3F0FA;display:grid;place-items:center;margin-bottom:22px">{svg}</div><b style="font:800 38px/1.1 \'Inter Tight\'">{title}</b></div>'
I_BIL = '<span style="font:900 40px/1 \'Inter Tight\';color:#1F7FC4">123</span>'
I_ALJ = '<span style="font:italic 400 50px/1 \'DM Serif Display\';color:#1F7FC4">x+y</span>'
I_GEO = '<svg width="58" height="58" viewBox="0 0 24 24"><path d="M3 20h18L12 4Z" fill="none" stroke="#1F7FC4" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 20v-3M10 20v-2M14 20v-2M18 20v-3" stroke="#F39A1E" stroke-width="2"/></svg>'
I_DAT = '<svg width="58" height="58" viewBox="0 0 24 24"><rect x="3" y="12" width="4" height="9" rx="1" fill="#1F7FC4"/><rect x="10" y="7" width="4" height="14" rx="1" fill="#F39A1E"/><rect x="17" y="3" width="4" height="18" rx="1" fill="#1F7FC4"/></svg>'
carousel("2026-12-04T18:30", "Kisi-kisi TKA SMP", "C", """
Kisi-kisi TKA SMP: apa saja yang diuji? 📋

Matematika: bilangan, aljabar, geometri dan pengukuran, serta data dan peluang.
Bahasa Indonesia: fokus pada kemampuan membaca, yaitu memahami isi teks, menemukan informasi, dan menilai gagasan.

Simpan sebagai panduan belajar 📌

Acuan: kerangka asesmen TKA SMP 2026 (Pusmendik Kemendikdasmen). Pantau pembaruan resmi untuk TKA 2027.""", "#PrestamaEducation #TKA2027 #TKASMP #LesPrivatSMP", [
    f"""<div class="abs z" style="left:84px;top:190px;white-space:nowrap"><span class="num gtb" style="font-size:250px">TKA</span></div>
<div class="abs z" style="left:96px;top:440px;width:600px">
  <h1 class="T" style="font-size:88px">SMP: <em>apa saja yang diuji?</em></h1>
  <div style="display:flex;flex-direction:column;gap:14px;margin-top:40px;align-items:flex-start"><span class="chip" style="background:#1F7FC4;color:#fff;font-size:30px">01 · Matematika</span><span class="chip" style="background:#F39A1E;color:#fff;font-size:30px">02 · Bahasa Indonesia</span></div>
</div>
{fig('w3-fajar-tunjuk', 560, 900)}
<div class="abs z" style="left:96px;top:1120px;width:440px;font:500 22px/1.4 Inter;color:#6E6E73">Acuan: kerangka asesmen TKA SMP 2026 (Pusmendik).</div>""",
    f"""<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">01 · Mata uji</div>
<h1 class="T" style="font-size:100px;margin-top:18px"><em>Matematika</em></h1>
<p class="lead" style="margin-top:20px">Empat bagian yang diuji:</p></div>
<div class="abs z" style="left:72px;right:72px;top:470px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
{icotile(I_BIL, 'Bilangan')}{icotile(I_ALJ, 'Aljabar')}{icotile(I_GEO, 'Geometri &amp; pengukuran')}{icotile(I_DAT, 'Data &amp; peluang')}</div>
<div class="abs z" style="left:72px;right:72px;top:1040px;padding:24px 30px;border-radius:26px;background:#FDEBD3;font:600 27px/1.4 Inter;color:#9A5400">Tips: latihan per bagian, mulai dari yang paling belum dikuasai.</div>""",
    f"""<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">02 · Mata uji</div>
<h1 class="T" style="font-size:100px;margin-top:18px"><em>Bahasa Indonesia</em></h1>
<p class="lead" style="margin-top:20px">Fokusnya kemampuan membaca.</p></div>
<div class="card abs z" style="left:72px;right:72px;top:470px;padding:36px 40px">
  <div style="position:relative;padding:26px 28px;background:#FBF8F3;border-radius:20px;font:400 28px/1.6 Inter;color:#6E6E73">Paragraf bacaan … <span style="background:#FFE1B0;color:#1D1D1F">informasi penting</span> … gagasan penulis …
    <svg style="position:absolute;right:-10px;top:-40px" width="120" height="120" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="rgba(191,224,248,.5)" stroke="#1F7FC4" stroke-width="2.2"/><path d="M15 15l6 6" stroke="#1F7FC4" stroke-width="2.6" stroke-linecap="round"/></svg></div>
  <div style="margin-top:26px;font:700 34px/1.3 'Inter Tight'">
    <div style="padding:16px 0;border-top:1.5px solid #EFE8DC"><span style="color:#F39A1E;margin-right:14px">01</span>Memahami isi teks</div>
    <div style="padding:16px 0;border-top:1.5px solid #EFE8DC"><span style="color:#F39A1E;margin-right:14px">02</span>Menemukan informasi</div>
    <div style="padding:16px 0;border-top:1.5px solid #EFE8DC"><span style="color:#F39A1E;margin-right:14px">03</span>Menilai gagasan</div></div>
</div>
{fig('w3-salma-buku', 640, 430, z=11)}
<div class="abs z" style="left:96px;width:560px;top:1200px;font:500 20px/1.4 Inter;color:#6E6E73">Pantau pembaruan resmi untuk TKA 2027.</div>""",
])

# ======================================================================================= 16 · B (tangga)
STEPS = ''.join(f'<rect x="{i * 180}" y="{560 - (i + 1) * 100}" width="{1080 - i * 180}" height="{(i + 1) * 100 + 200}" fill="{["#FBF8F3", "#F6EEDF", "#EFE3CD", "#E8D7BA", "#E0CBA6"][i]}"/><rect x="{i * 180}" y="{560 - (i + 1) * 100}" width="{1080 - i * 180}" height="16" fill="#FFC266"/>' for i in range(5))
STEPLBL = ''.join(f'<div class="abs" style="left:{i * 180 + 22}px;top:{1350 - 760 + 560 - (i + 1) * 100 + 34}px;font:700 24px/1 \'Inter Tight\';color:#9A7A4E;z-index:6">{t}</div>' for i, t in enumerate(['Mulai', 'Coba', 'Ulang', 'Lancar', 'Bisa!']))
single("2026-12-05T12:00", "Pelan-pelan tetap melangkah", "B", """
Pelan-pelan, tetap melangkah 🪜

Setiap anak punya kecepatan belajarnya sendiri. Mulai, coba, ulang, sampai lancar. Yang penting terus maju, satu anak tangga demi satu anak tangga.

Langkah Pasti Menuju Prestasi ✨""", "#PrestamaEducation #SemangatBelajar #LangkahPastiMenujuPrestasi", f"""
<div class="abs z" style="left:96px;top:200px;width:888px">
  <div class="eb">Semangat belajar</div>
  <h1 class="T" style="font-size:104px;margin-top:22px">Pelan-pelan, <em>tetap melangkah.</em></h1>
</div>
<svg class="abs" style="left:0;bottom:0" width="1080" height="760" viewBox="0 0 1080 760">{STEPS}</svg>
{STEPLBL}
<svg class="abs" style="left:880px;top:470px;z-index:6" width="120" height="180" viewBox="0 0 120 180"><rect x="8" y="0" width="8" height="180" rx="4" fill="#0F4E86"/><path d="M16 6 H108 L86 36 L108 66 H16Z" fill="#F39A1E"/><path d="M52 24l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#fff"/></svg>
{fig('scene-naik', 10, 560, top=507, z=7, alt='Bayu melangkah naik ke anak tangga berikutnya')}
<div class="abs z" style="left:400px;top:1130px;width:600px;font:600 30px/1.35 Inter;color:#6E6E73">Setiap anak punya kecepatannya sendiri.</div>""", pg="", foot=False, bg='halaman')

# ======================================================================================= 17 · C (kartu level naik)
def lvl(x, y, n, soal, done=False, r=0):
    mark = ('<span style="width:64px;height:64px;border-radius:50%;background:#2EB872;display:grid;place-items:center"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
            if done else '<span style="width:64px;height:64px;border-radius:50%;border:3px dashed #D9CDB8"></span>')
    return (f'<div class="card abs z" style="left:{x}px;top:{y}px;width:470px;padding:26px 30px;display:flex;align-items:center;gap:20px">'
            f'<div style="flex:1"><div style="font:700 21px/1 \'Inter Tight\';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:12px">Level {n}</div>'
            f'<b style="font:800 44px/1.1 \'Inter Tight\'">{soal}</b></div>{mark}</div>')
single("2026-12-05T15:00", "Mulai dari soal termudah", "C", """
Mulai dari soal yang paling mudah ✅

Satu centang di awal memberi rasa "aku bisa", dan rasa itu yang bikin anak semangat sampai ke soal yang lebih sulit.

Biasanya si kecil mengerjakan soal urut nomor, atau pilih yang mudah dulu? 👇""", "#PrestamaEducation #TipsBelajar #TipsNgajar #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Tips belajar</div>
<h1 class="T" style="font-size:96px;margin-top:22px">Mulai dari soal <em>paling mudah.</em></h1></div>
<svg class="abs" style="left:0;top:520px" width="1080" height="700" viewBox="0 0 1080 700"><path d="M200 560 C 320 480, 420 430, 520 340 S 680 180, 760 90" fill="none" stroke="#F39A1E" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/></svg>
{lvl(330, 540, 3, 'Soal cerita', r=2)}{lvl(210, 760, 2, '45 − 18 = …', r=-1.5)}{lvl(90, 980, 1, '12 + 7 = 19', done=True, r=1)}
{fig('w3-tari-senyum', 640, 540, z=11)}""", pg="Tips belajar", foot=False, bg='kamar')

reel("2026-12-05T18:30", "🎬 Trik Kilat #2", "trik-kilat-02", "cover-tk02", """Kali sebelas tanpa coret-coret? Bisa banget! ⚡
Pisahkan dua angkanya, jumlahkan, lalu taruh hasilnya di tengah. 11 × 23 = 253.

Sekarang coba 11 × 27, tulis jawabanmu di komentar. Follow @prestamaedu.id biar nggak ketinggalan trik kilat lainnya.""", "#TrikMatematika #Perkalian #PrestamaEducation")

# ======================================================================================= 18 · O (tipografi raksasa)
I_HOME = '<svg width="44" height="44" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" fill="#fff"/></svg>'
I_LAP = '<svg width="44" height="44" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1.5" fill="#fff"/><path d="M2 18h20l-1.5 2h-17Z" fill="#fff"/></svg>'
row = lambda ic, t, s: f'<div style="display:flex;align-items:center;gap:22px"><span style="flex:0 0 84px;height:84px;border-radius:24px;background:#0F4E86;display:grid;place-items:center">{ic}</span><div><b style="font:800 36px/1.1 \'Inter Tight\'">{t}</b><div style="font:500 24px/1.3 Inter;color:#6E6E73;margin-top:6px">{s}</div></div></div>'
single("2026-12-06T12:00", "Les ke rumah atau online", "O", """
Tentornya yang datang ke rumah, atau belajar online dari mana saja 🏡💻

Satu tentor fokus pada satu anak, dengan metode yang disesuaikan gaya belajarnya. Untuk SD dan SMP.

""" + WA + "\n" + AREA + "\n\nLangkah Pasti Menuju Prestasi ✨", "#PrestamaEducation #LesPrivatJogja #LesPrivatOnline #LesPrivatSD", f"""
<div class="abs z" style="left:90px;top:210px"><div class="eb">Les privat SD &amp; SMP</div></div>
<div class="abs z T" style="left:84px;top:280px;font-size:170px;line-height:.98;letter-spacing:-.015em;white-space:nowrap">Ke rumah.<br><em style="font-size:1em">Atau online.</em></div>
{fig('w3-laila-lambai', 600, 620, z=4)}
<div class="card abs z" style="left:72px;width:600px;top:780px;padding:34px 36px;display:flex;flex-direction:column;gap:26px">
  {row(I_HOME, 'Datang ke rumah', 'Kota Jogja dan sekitarnya')}
  {row(I_LAP, 'Les online', 'Dari luar Jogja, di mana saja')}
</div>
<div class="abs z" style="left:72px;top:1180px">{wa()}</div>""", pg="Les privat", foot=False, bg='teras')

# ======================================================================================= 19 · C (papan klip rekap)
CHK = '<span style="flex:0 0 52px;height:52px;border-radius:14px;background:#2EB872;display:grid;place-items:center"><svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
rk = lambda t, s: f'<div style="display:flex;gap:22px;align-items:center;padding:24px 0;border-top:1.5px solid #EFE8DC">{CHK}<div><b style="font:800 34px/1.15 \'Inter Tight\'">{t}</b><div style="font:500 23px/1.3 Inter;color:#6E6E73;margin-top:6px">{s}</div></div></div>'
single("2026-12-06T15:00", "Rekap minggu ini", "C", """
Rekap tips minggu ini ✅

1. Tanya "bagian mana yang bikin bingung?"
2. Soal cerita: pahami dulu, baru hitung
3. Belajar 25 menit, jeda 5 menit
4. Tidur 9–12 jam untuk anak 6–12 tahun

Mana yang sudah dicoba di rumah minggu ini? Ceritakan di komentar 👇""", "#PrestamaEducation #TipsOrangTua #TipsBelajar #LesPrivatJogja", f"""
<div class="abs z" style="left:96px;top:200px;width:520px"><div class="eb">Rekap minggu ini</div>
<h1 class="T" style="font-size:96px;margin-top:22px">Sudah coba <em>yang mana?</em></h1></div>
{fig('w3-dinda-tunjuk', 610, 520, top=150, z=4)}
<div class="abs" style="left:96px;right:96px;top:600px;height:700px;background:#B9844F;border-radius:30px;box-shadow:0 40px 80px -40px rgba(80,40,0,.55)"></div>
<div class="abs" style="left:430px;top:570px;width:220px;height:70px;border-radius:18px;background:#8A929E;z-index:11"></div>
<div class="card abs z" style="left:130px;right:130px;top:620px;padding:30px 40px 10px;border-radius:12px">
  {rk('Tanya “bagian mana yang bikin bingung?”', 'Bukan “udah paham belum?”')}
  {rk('Soal cerita: pahami dulu', 'Baca, tandai, gambar, baru hitung')}
  {rk('Belajar 25, jeda 5', 'Fokusnya lebih awet')}
  {rk('Tidur 9–12 jam', 'Untuk anak 6–12 tahun')}
</div>""", pg="Rekap", foot=False, bg='ruangtamu')

# ======================================================================================= 20 · B (sampul buku kosong)
single("2026-12-06T18:30", "Buku favorit si kecil", "B", """
Buku favorit si kecil apa? 📚

Tulis judulnya di komentar. Siapa tahu jadi rekomendasi bacaan untuk teman-temannya minggu depan.""", "#PrestamaEducation #GemarMembaca #RekomendasiBuku #LesPrivatJogja", f"""
<div class="abs z" style="left:0;right:0;top:200px;text-align:center">
  <div class="eb">Ngobrol yuk</div>
  <h1 class="T" style="font-size:100px;margin:20px auto 0;width:900px">Buku favorit si kecil <em>apa?</em></h1>
</div>
{fig('w3-zahra-lambai', 250, 760, top=400, z=4)}
<div class="abs z" style="left:250px;top:930px;width:580px;height:600px;border-radius:16px 30px 30px 16px;background:linear-gradient(135deg,#FFFFFF,#F4EDE1);box-shadow:0 40px 80px -30px rgba(4,24,60,.6)">
  <div style="position:absolute;left:0;top:0;bottom:0;width:34px;border-radius:16px 0 0 16px;background:#F39A1E"></div>
  <div style="position:absolute;left:80px;right:50px;top:70px;font:700 22px/1 'Inter Tight';letter-spacing:.08em;text-transform:uppercase;color:#C96F00">Judul buku</div>
  <div class="hand" style="position:absolute;left:80px;right:50px;top:110px;height:140px;border-bottom:4px dashed #D9CDB8;font-size:64px;color:#B5AB9A">…</div>
  <div style="position:absolute;left:80px;right:50px;top:300px;font:700 34px/1.3 'Inter Tight';color:#0F4E86">Tulis di komentar 👇</div>
</div>
""", pg="Ngobrol yuk", foot=False, bg='kamar')
