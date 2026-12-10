"""Minggu 4 (7–13 Des 2026) · tema: persiapan ujian akhir semester & TKA. Kanvas baru "Prestama Minggu 4".
Gaya v2 (feedv3.page): set ter-blur, kata kunci gradasi, tanpa kapsul/miring. Tiap post komposisi sendiri.
Warna grid (tanpa Reels), nyambung dari Minggu 3 (... C O C B): C O C B C O C B C O C B C O C B C O."""
from feedv3 import page, fig

WA = "📲 Konsultasi & pendaftaran: WhatsApp 0857-0226-7143 (link di bio)"
AREA = "📍 Les privat ke rumah: Kota Jogja dan sekitarnya\n💻 Di luar Jogja? Bisa les privat online dari mana saja"
FOLLOW = "follow @prestamaedu.id biar nggak ketinggalan"
POSTS = []
def nm(when): return 'W4-' + when[5:10].replace('-', '') + when[11:13]
def single(when, slug, th, caption, tags, body, pg='', **kw):
    if f'>{pg}<' in body: pg = ''
    POSTS.append(dict(when=when, slug=slug, kind='image', th=th, boards=[(nm(when), page(slug, th, body, pg=pg, **kw))], caption=caption.strip() + '\n\n' + tags))
def carousel(when, slug, th, caption, tags, slides, bg='kelas'):
    n = len(slides)
    bs = [(f'{nm(when)}-{i+1}', page(f'{slug} {i+1}/{n}', th, b, pg=f'{i+1} / {n}', bg=bg)) for i, b in enumerate(slides)]
    POSTS.append(dict(when=when, slug=slug, kind='carousel', th=th, boards=bs, caption=caption.strip() + '\n\n' + tags, motion=True))
def reel(when, slug, video, cover, caption, tags):
    POSTS.append(dict(when=when, slug=slug, kind='reel', video=video, cover=cover, caption=caption.strip() + '\n\n' + tags))

def head(eb, title, size=96, width=888, top=200, lead=''):
    return (f'<div class="abs z" style="left:96px;top:{top}px;width:{width}px"><div class="eb">{eb}</div>'
            f'<h1 class="T" style="font-size:{size}px;font-weight:800;margin-top:20px">{title}</h1>'
            + (f'<p class="lead" style="margin-top:26px">{lead}</p>' if lead else '') + '</div>')
CHK = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
WAICON = '<i><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg></i>'
LABEL = "font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:#C96F00"

# ================================================================ 01 · C · planner mingguan
DAYS = [('Sen', 'Matematika', '#1F7FC4'), ('Sel', 'B. Indonesia', '#F39A1E'), ('Rab', 'IPA', '#2EB872'), ('Kam', 'IPS', '#0F4E86'),
        ('Jum', 'B. Inggris', '#E2620C'), ('Sab', 'Ulang semua', '#6E6E73'), ('Min', 'Istirahat', '#B9A3E3')]
dtile = lambda d, m, c: (f'<div style="border-radius:22px;background:#fff;border:1.5px solid #EFE8DC;padding:20px 20px 22px;min-height:150px;display:flex;flex-direction:column;justify-content:space-between">'
                         f'<b style="font:800 30px/1 \'Inter Tight\';color:#1D1D1F">{d}</b><div><span style="display:block;width:34px;height:6px;border-radius:3px;background:{c};margin-bottom:10px"></span>'
                         f'<span style="font:700 25px/1.15 \'Inter Tight\'">{m}</span><div style="font:500 20px/1 Inter;color:#6E6E73;margin-top:8px">{"30 menit" if d not in ("Sab", "Min") else ("45 menit" if d == "Sab" else "santai")}</div></div></div>')
single("2026-12-07T15:00", "Jadwal belajar seminggu", "C", """
Seminggu sebelum ujian, bagi materi per hari 🗓️

Satu mapel sehari, cukup 30 menit. Sabtu untuk mengulang semuanya, Minggu untuk istirahat. Belajar sedikit tapi rutin lebih ringan daripada semua dikebut di malam terakhir.

Mapel di jadwal ini cuma contoh, sesuaikan dengan jadwal ujian sekolah si kecil. Simpan post ini 📌""", "#PrestamaEducation #PersiapanUjian #TipsBelajar #LesPrivatJogja", f"""
{head('Persiapan ujian', 'Seminggu sebelum ujian, <em>bagi per hari.</em>', 92, 760)}
{fig('w3-fajar-santai', 780, 400, top=160, z=4, style='bottom:auto')}
<div class="glassl abs z" style="left:72px;right:72px;top:600px;padding:30px;background:rgba(255,255,255,.72)">
  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px">{''.join(dtile(*x) for x in DAYS)}
  <div style="border-radius:22px;background:#E3F0FA;padding:20px;display:flex;align-items:flex-end;font:700 23px/1.25 'Inter Tight';color:#0F4E86">Satu mapel sehari, sedikit tapi rutin.</div></div>
</div>
<div class="abs z" style="left:96px;top:1150px;font:500 22px/1.3 Inter;color:#6E6E73">Contoh jadwal. Sesuaikan dengan jadwal ujian sekolah.</div>""", pg="Persiapan ujian", bg='kamar')

# ================================================================ 02 · O · semangat, tipografi besar
single("2026-12-07T18:30", "Belum bisa semua itu wajar", "O", """
Belum bisa semua materi? Itu wajar 🤍

Nggak perlu panik. Pilih satu bab dulu malam ini, pahami pelan-pelan. Besok lanjut bab berikutnya.

Semangat belajar ✨""", "#PrestamaEducation #SemangatBelajar #PersiapanUjian", f"""
<div class="abs z" style="left:90px;top:210px"><div class="eb">Semangat belajar</div></div>
<div class="abs z T" style="left:84px;top:280px;width:900px;font-size:150px;font-weight:800;line-height:.98">Belum bisa semua?<br><em>Wajar.</em></div>
<p class="lead abs z" style="left:96px;top:770px;width:420px;font-size:32px">Mulai dari satu bab hari ini. Besok lanjut lagi.</p>
{fig('w3-tari-senyum', 470, 900, bottom=-180, alt='Tari tersenyum')}""", pg="", bg='kamar')

reel("2026-12-07T12:00", "🎬 Tips Ngajar #3", "tips-ngajar-03", "cover-tn03", """[Caption menyusul setelah naskah Reels Tips Ngajar #3 final]""", "#TipsNgajar #PersiapanUjian #PrestamaEducation")

# ================================================================ 03 · C · kartu soal
card = lambda x, y, z, face, big, sub, bgc, fgc: (f'<div class="abs" style="left:{x}px;top:{y}px;width:380px;height:250px;border-radius:26px;background:{bgc};color:{fgc};z-index:{z};'
                                                  f'box-shadow:0 30px 60px -30px rgba(29,29,31,.35);padding:26px 30px;display:flex;flex-direction:column;justify-content:space-between">'
                                                  f'<span style="font:700 20px/1 \'Inter Tight\';letter-spacing:.07em;text-transform:uppercase;opacity:.75">{face}</span>'
                                                  f'<b class="num" style="font-size:{big}px">{sub}</b></div>')
single("2026-12-08T12:00", "Kartu soal", "C", """
Bikin kartu soal sendiri, yuk 🃏

Tulis soal di depan kartu, jawabannya di belakang. Kocok, lalu tebak satu per satu. Kartu yang masih salah dipisah dan diulang besok.

Cocok untuk perkalian, kosakata, sampai istilah IPA. Pernah coba? 👇""", "#PrestamaEducation #TipsBelajar #PersiapanUjian #LesPrivatSD", f"""
{head('Tips belajar', 'Bikin <em>kartu soal</em> sendiri.', 96, 888, lead='Soal di depan, jawaban di belakang. Kocok, lalu tebak.')}
{card(150, 640, 6, 'Depan', 80, '7 × 8 = ?', '#fff', '#1D1D1F')}
{card(560, 640, 6, 'Belakang', 110, '56', '#1F7FC4', '#fff')}
<svg class="abs z" style="left:500px;top:720px" width="90" height="90" viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="#F39A1E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="abs z" style="left:96px;right:96px;top:1020px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">
  {''.join(f'<div class="glassl" style="padding:22px 24px;border-radius:22px;background:rgba(255,255,255,.8)"><b class="T gtb" style="font-size:40px">{n}</b><div style="font:600 24px/1.3 Inter;margin-top:6px">{t}</div></div>' for n, t in [('1', 'Tulis soal & jawaban'), ('2', 'Kocok, lalu tebak'), ('3', 'Yang salah, ulang besok')])}
</div>""", pg="Tips belajar", foot=False, bg='kamar')

# ================================================================ 04 · B · carousel: belajar 1 bab dalam 4 langkah
def stp(n, title, lead=''):
    return (f'<div class="abs z" style="left:96px;top:200px;width:888px"><div class="num gtw" style="font-size:150px">{n}</div>'
            f'<h1 class="T" style="font-size:80px;font-weight:800;margin-top:6px">{title}</h1>' + (f'<p class="lead" style="margin-top:20px">{lead}</p>' if lead else '') + '</div>')
LINE = lambda w, c='#E4DCCD': f'<div style="height:12px;width:{w}%;border-radius:6px;background:{c};margin:14px 0"></div>'
carousel("2026-12-08T15:00", "Belajar satu bab dalam 4 langkah", "B", """
Satu bab terasa banyak? Pecah jadi 4 langkah 📖

1. Baca sekilas judul, subjudul, dan gambarnya
2. Catat 3 poin penting
3. Kerjakan 5 soal latihan
4. Jelaskan ulang dengan kata-kata sendiri

Geser untuk contohnya, lalu simpan buat belajar di rumah 📌""", "#PrestamaEducation #TipsBelajar #PersiapanUjian #LesPrivatSD", [
    f"""{head('4 langkah · geser →', 'Satu bab? <em>Pecah jadi 4 langkah.</em>', 96)}
<div class="card abs z" style="left:96px;width:560px;top:640px;padding:34px 38px">
  <div style="{LABEL};margin-bottom:12px">Bab 3</div><b style="font:800 52px/1.05 'Inter Tight'">Pecahan</b>
  {''.join(f'<div style="display:flex;align-items:center;gap:16px;margin-top:18px;font:600 26px/1.2 Inter"><span style="flex:0 0 44px;height:44px;border-radius:12px;background:#E3F0FA;color:#1F7FC4;display:grid;place-items:center;font:800 22px/1 Inter Tight,sans-serif">{i}</span>{t}</div>' for i, t in [(1, 'Baca sekilas'), (2, 'Catat 3 poin'), (3, '5 soal latihan'), (4, 'Jelaskan ulang')])}
</div>
{fig('w3-salma-buku', 600, 640, z=11)}""",
    stp('01', 'Baca sekilas <em>dulu.</em>', 'Judul, subjudul, dan gambarnya. Biar tahu isinya tentang apa.')
    + f'''<div class="card abs z" style="left:96px;right:96px;top:560px;padding:40px 44px">
<div style="font:800 40px/1.1 'Inter Tight';background:#FFE1B0;display:inline-block;padding:4px 10px;border-radius:8px">Bab 3 · Pecahan</div>
{LINE(92)}{LINE(84)}<div style="font:800 30px/1.2 'Inter Tight';background:#FFE1B0;display:inline-block;padding:4px 10px;border-radius:8px;margin-top:14px">A. Mengenal pecahan</div>
{LINE(90)}{LINE(70)}<div style="display:flex;gap:20px;margin-top:20px"><div style="width:160px;height:110px;border-radius:14px;background:#FFE1B0;display:grid;place-items:center;font:800 26px 'Inter Tight';color:#9A5400">gambar</div><div style="flex:1">{LINE(95)}{LINE(80)}{LINE(60)}</div></div>
<div style="font:800 30px/1.2 'Inter Tight';background:#FFE1B0;display:inline-block;padding:4px 10px;border-radius:8px;margin-top:20px">B. Pecahan senilai</div></div>'''
    + fig('w3-nisa-buku', 700, 330, z=12),
    stp('02', 'Catat <em>3 poin penting.</em>')
    + '''<div class="abs" style="left:96px;right:96px;top:500px;height:620px;background:#FFFDF8;border-radius:18px;box-shadow:0 40px 80px -40px rgba(4,24,60,.6);overflow:hidden;z-index:6">'''
    + ''.join(f'<div style="position:absolute;left:0;right:0;top:{120 + i * 72}px;height:2px;background:#BFD9EE"></div>' for i, _ in enumerate(range(7)))
    + '''<div style="position:absolute;left:84px;top:0;bottom:0;width:3px;background:#F2A7A0"></div>
<div class="hand" style="position:absolute;left:120px;top:48px;font-size:54px;color:#1F7FC4">Pecahan:</div>
<div class="hand" style="position:absolute;left:120px;top:136px;font-size:50px;line-height:72px;color:#1D1D1F">1. ½ = satu dari dua bagian sama besar<br>2. Pembilang di atas, penyebut di bawah<br>3. ½ = 2/4 = 3/6 (pecahan senilai)</div></div>''',
    stp('03', 'Kerjakan <em>5 soal latihan.</em>', 'Langsung dicoba, biar ketahuan bagian yang belum paham.')
    + '<div class="card abs z" style="left:96px;width:620px;top:600px;padding:30px 40px">'
    + ''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:16px 0;border-top:{"0" if i == 0 else "1.5px solid #EFE8DC"};font:700 34px/1.2 Inter Tight,sans-serif"><span style="color:#6E6E73;font-size:24px;width:30px">{i+1}.</span><span style="flex:1">{q}</span>'
              + (f'<span style="width:44px;height:44px;border-radius:12px;background:#2EB872;display:grid;place-items:center">{CHK}</span>' if ok else '<span style="width:44px;height:44px;border-radius:12px;border:3px dashed #D9CDB8"></span>') + '</div>'
              for i, (q, ok) in enumerate([('½ + ¼ = ¾', True), ('2/4 = ½', True), ('⅓ + ⅓ = ⅔', True), ('¾ − ½ = …', False), ('⅖ dari 10 = …', False)]))
    + '</div>' + fig('w3-dimas-mikir', 660, 470, z=11),
    stp('04', 'Jelaskan ulang <em>dengan kata sendiri.</em>')
    + '<div class="bub bl" style="left:96px;top:560px;width:620px;font-size:36px;line-height:1.3">“Pecahan senilai itu bentuknya beda, tapi besarnya sama. Kayak ½ pizza sama dengan 2/4 pizza!”</div>'
    + '<div class="abs z link" style="left:96px;top:900px;width:560px;font-size:28px">Kalau bisa menjelaskan, berarti sudah paham.</div>'
    + fig('w3-tari-sorak', 600, 560, z=11),
])

# ================================================================ 05 · C · polling mapel
I_MAT = '<span class="num" style="font-size:52px;color:#1F7FC4">123</span>'
I_IPA = '<svg width="64" height="64" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" fill="none" stroke="#2EB872" stroke-width="2" stroke-linejoin="round"/><path d="M7 15h10" stroke="#2EB872" stroke-width="2"/></svg>'
I_BIN = '<svg width="64" height="64" viewBox="0 0 24 24"><path d="M3 5.5C5.5 4 9 4 12 6c3-2 6.5-2 9-.5V19c-2.5-1.5-6-1.5-9 .5-3-2-6.5-2-9-.5Z" fill="#F39A1E"/><path d="M12 6v13.5" stroke="#fff" stroke-width="1.6"/></svg>'
I_BIG = '<span class="num" style="font-size:44px;color:#0F4E86">ABC</span>'
ptile = lambda n, ic, t: (f'<div class="glassl" style="padding:30px 30px 32px;background:rgba(255,255,255,.82);border-radius:30px"><div style="display:flex;justify-content:space-between;align-items:flex-start">'
                          f'<div style="width:96px;height:96px;border-radius:24px;background:#F6F1E8;display:grid;place-items:center">{ic}</div><b class="T gtb" style="font-size:64px">{n}</b></div>'
                          f'<b style="display:block;margin-top:22px;font:800 40px/1.1 \'Inter Tight\'">{t}</b></div>')
single("2026-12-08T18:30", "Kuis mapel deg-degan", "C", """
Mapel apa yang paling bikin si kecil deg-degan? 😬

1. Matematika
2. IPA
3. Bahasa Indonesia
4. Bahasa Inggris

Jawab angkanya di komentar 👇 Setiap anak punya mapel yang terasa lebih menantang, dan itu wajar.""", "#PrestamaEducation #KuisOrangTua #PersiapanUjian #LesPrivatJogja", f"""
{head('Kuis orang tua', 'Mapel yang paling bikin <em>deg-degan?</em>', 92)}
<div class="abs z" style="left:96px;right:96px;top:540px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px">
{ptile(1, I_MAT, 'Matematika')}{ptile(2, I_IPA, 'IPA')}{ptile(3, I_BIN, 'Bahasa Indonesia')}{ptile(4, I_BIG, 'Bahasa Inggris')}</div>
<div class="abs z link" style="left:96px;right:96px;top:1150px;text-align:center;font-size:32px;font-weight:700;color:#0F4E86">Jawab angkanya di komentar 👇</div>""", pg="Kuis", bg='kamar')

# ================================================================ 06 · O · baca petunjuk soal
single("2026-12-09T12:00", "Baca petunjuk soal", "O", """
Sebelum menjawab, baca petunjuknya dulu 🔎

"Pilih satu jawaban" dan "pilih semua yang benar" itu beda cara mengerjakannya. Banyak poin hilang bukan karena tidak bisa, tapi karena petunjuknya terlewat.

Simpan sebagai pengingat untuk si kecil 📌""", "#PrestamaEducation #TipsUjian #PersiapanUjian #LesPrivatSD", f"""
{head('Tips ujian', 'Sebelum menjawab, <em>baca petunjuknya.</em>', 92)}
<div class="card abs z" style="left:96px;width:640px;top:540px;padding:38px 42px 44px">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><b style="font:800 30px/1 'Inter Tight'">Lembar soal</b><span style="font:600 22px/1 Inter;color:#6E6E73">Kelas 5</span></div>
  <div style="border:4px solid #F39A1E;border-radius:20px;padding:22px 24px;background:#FFF6E8">
    <div style="{LABEL};margin-bottom:12px">Petunjuk</div>
    <p style="font:600 28px/1.4 Inter">Pilih <b style="background:#FFE1B0;padding:0 6px;border-radius:6px">semua</b> jawaban yang benar.</p></div>
  <div style="margin-top:24px;opacity:.55">{LINE(90)}{LINE(76)}{LINE(84)}{LINE(60)}{LINE(88)}{LINE(70)}</div>
</div>
<div class="pin" style="left:520px;top:720px;z-index:13"><b>!</b>Satu atau semua?</div>
{fig('w3-salma-buku', 680, 520, z=11)}""", pg="Tips ujian", bg='kelas')

# ================================================================ 07 · C · Tantangan #5 (format seri)
opts = ''.join(f'<div style="display:flex;align-items:center;gap:16px;padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;font:600 30px/1.2 Inter Tight,sans-serif"><b style="flex:0 0 44px;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#E3F0FA;color:#1F7FC4;font:700 22px/1 Inter Tight,sans-serif">{k}</b>{v}</div>'
               for k, v in [('A', '9 m²'), ('B', '87 m²'), ('C', '96 m²'), ('D', '105 m²')])
single("2026-12-09T15:00", "Tantangan #5", "C", """
Tantangan Matematika untuk persiapan TKA SD 🧠

Hitung luas kebun yang tidak tertutup kolam, lalu tulis jawabanmu (A, B, C, atau D) di kolom komentar.

Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #TKA2027 #LatihanSoal", f"""
<div class="abs z" style="left:96px;top:200px;width:480px"><div class="eb">Tantangan Prestama #5</div>
<h1 class="T" style="font-size:86px;font-weight:800;margin-top:20px">Hitung <em>luas kebunnya.</em></h1></div>
<div class="tile abs" style="left:600px;top:150px;width:384px;height:336px;background:#E3F0FA"><img src="@@w3-dimas-mikir" alt="Dimas berpikir" style="position:absolute;width:132%;left:-62px;top:6px"></div>
<div class="glassl abs z" style="left:96px;right:96px;top:530px;padding:38px 42px;background:rgba(255,255,255,.9)">
<div style="{LABEL};margin-bottom:16px">Matematika SD · Luas</div>
<div style="display:flex;gap:24px;align-items:center;padding:22px 26px;background:#FBF8F3;border-radius:20px;margin-bottom:24px">
  <svg width="200" height="140" viewBox="0 0 200 140" style="flex:0 0 200px"><rect x="4" y="4" width="192" height="128" rx="6" fill="#BFE3B4" stroke="#2EB872" stroke-width="4"/><rect x="76" y="44" width="48" height="48" rx="4" fill="#9FD3F5" stroke="#1F7FC4" stroke-width="4"/><text x="100" y="138" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="#1D1D1F"></text></svg>
  <p style="font:400 29px/1.5 Inter">Kebun sekolah berbentuk persegi panjang <b>12 m × 8 m</b>. Di tengahnya ada kolam persegi bersisi <b>3 m</b>.</p></div>
<p style="font:700 33px/1.3 'Inter Tight';margin-bottom:18px">Berapa luas kebun yang tidak tertutup kolam?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">{opts}</div></div>
<div class="abs z" style="left:96px;right:96px;top:1180px;display:flex;align-items:center;justify-content:space-between"><span class="link" style="font-size:28px;font-weight:700;color:#0F4E86">Tulis jawabanmu di komentar 👇</span><span class="eb">Pembahasan: Reels besok</span></div>""", pg="", bg='kelas')

# ================================================================ 08 · B · carousel: peta pikiran tumbuh per slide
def mindmap(stage):
    br = [('Pengertian', -220, -150, '#F39A1E'), ('Jenis', 220, -150, '#2EB872'), ('Operasi', 0, 170, '#FFC266')]
    leaves = {'Pengertian': ['bagian dari utuh', 'pembilang & penyebut'], 'Jenis': ['biasa', 'campuran', 'desimal'], 'Operasi': ['tambah', 'kurang']}
    icons = {'Pengertian': '🍕', 'Jenis': '🔢', 'Operasi': '➕'}
    out = []
    for name, x, y, c in br:
        if stage >= 2:
            out.append(f'<line x1="0" y1="0" x2="{x}" y2="{y}" stroke="{c if stage >= 4 else "#fff"}" stroke-width="10" stroke-linecap="round"/>')
        if stage >= 3:
            for j, lf in enumerate(leaves[name]):
                lx = x + (-210 if x < 0 else 210 if x > 0 else (j - 0.5) * 300); ly = y + (j - (len(leaves[name]) - 1) / 2) * 76 + (90 if x != 0 else 0) if x != 0 else y + 120
                out.append(f'<line x1="{x}" y1="{y}" x2="{lx}" y2="{ly}" stroke="{c if stage >= 4 else "rgba(255,255,255,.7)"}" stroke-width="5"/>'
                           f'<rect x="{lx - 120}" y="{ly - 24}" width="240" height="48" rx="14" fill="#fff"/><text x="{lx}" y="{ly + 8}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="20" fill="#1D1D1F">{lf}</text>')
        if stage >= 2:
            out.append(f'<rect x="{x - 110}" y="{y - 34}" width="220" height="68" rx="18" fill="{c if stage >= 4 else "#fff"}"/><text x="{x}" y="{y + 10}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="28" fill="{"#fff" if stage >= 4 and c != "#FFC266" else "#0F4E86"}">{name}</text>')
    out.append('<circle r="92" fill="#fff"/><text y="12" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="36" fill="#0F4E86">Pecahan</text>')
    return f'<svg viewBox="-560 -330 1120 720" width="936" height="602" style="display:block">{"".join(out)}</svg>'
carousel("2026-12-09T18:30", "Cara bikin peta pikiran", "B", """
Satu bab, satu halaman: bikin peta pikiran 🧠

1. Tulis topik di tengah
2. Tarik cabang untuk bagian utamanya
3. Tambahkan kata kunci di tiap cabang
4. Beri warna supaya mudah diingat

Geser untuk melihat peta pikirannya tumbuh. Simpan buat belajar bareng si kecil 📌""", "#PrestamaEducation #PetaPikiran #TipsBelajar #PersiapanUjian", [
    f"""{head('4 langkah · geser →', 'Satu bab, <em>satu halaman.</em>', 100, lead='Cara bikin peta pikiran, langkah demi langkah.')}
<div class="abs z" style="left:72px;top:600px">{mindmap(4)}</div>""",
    stp('01', 'Tulis topik <em>di tengah.</em>') + f'<div class="abs z" style="left:72px;top:520px">{mindmap(1)}</div>' + fig('w3-nisa-mikir', 720, 360, z=11),
    stp('02', 'Tarik <em>cabang utama.</em>') + f'<div class="abs z" style="left:72px;top:520px">{mindmap(2)}</div>',
    stp('03', 'Tambah <em>kata kunci.</em>') + f'<div class="abs z" style="left:72px;top:520px">{mindmap(3)}</div>',
    stp('04', 'Beri <em>warna.</em>', 'Warna berbeda tiap cabang bikin lebih mudah diingat.') + f'<div class="abs z" style="left:72px;top:560px">{mindmap(4)}</div>',
], bg='kamar')

reel("2026-12-10T12:00", "🎬 Bahas Soal #5", "bahas-soal-05", "cover-bs05", """[Caption menyusul setelah naskah Reels Bahas Soal #5 final]""", "#BahasSoal #TKA2027 #LesPrivatSD")

# ================================================================ 09 · C · anak jadi guru (adegan full-bleed memudar)
FEATHER = ','.join(f'rgba(0,0,0,{v}) {i*3.1:.1f}%' for i, v in enumerate([0, .02, .07, .15, .27, .41, .56, .7, .82, .91, .97, 1]))
single("2026-12-10T15:00", "Anak jadi guru", "C", """
Coba minta si kecil jadi "guru" malam ini 👩‍🏫

Biarkan ia menjelaskan materi yang baru dipelajari ke Bunda/Ayah atau kakaknya. Kalau ia bisa menjelaskan dengan kata-katanya sendiri, berarti ia benar-benar paham. Kalau tersendat, di situlah bagian yang perlu diulang.

Siapa "murid" favorit si kecil di rumah? 👇""", "#PrestamaEducation #TipsNgajar #TipsOrangTua #LesPrivatJogja", f"""
{head('Tips ngajar', 'Minta anak <em>jadi gurunya.</em>', 96, lead='Kalau bisa menjelaskan, berarti ia paham.')}
<div class="abs" style="left:0;top:560px;width:1080px;height:790px;-webkit-mask-image:linear-gradient(180deg,{FEATHER});mask-image:linear-gradient(180deg,{FEATHER})"><img src="@@scene-guru" alt="Tari menjelaskan perkalian di papan tulis kepada Kak Dinda" style="width:1253px;margin-left:-86px;display:block"></div>
<div class="bub br" style="right:96px;top:600px;font-size:30px;width:470px">“Jadi, 3 × 4 itu 3 kelompok, isinya 4!”</div>""", pg="", foot=False, bg=None)

# ================================================================ 10 · O · UAS vs TKA (dua kolom)
col = lambda title, sub, rows, acc: (f'<div class="card" style="padding:34px 32px 36px;border-radius:30px"><b class="T" style="display:block;font-size:56px;font-weight:800;color:{acc}">{title}</b>'
                                     f'<div style="font:600 22px/1.3 Inter;color:#6E6E73;margin-top:8px;min-height:58px">{sub}</div>'
                                     + ''.join(f'<div style="padding:18px 0;border-top:1.5px solid #EFE8DC;font:700 28px/1.25 Inter Tight,sans-serif">{r}</div>' for r in rows) + '</div>')
single("2026-12-10T18:30", "UAS dan TKA apa bedanya", "O", """
UAS dan TKA, apa bedanya? 📝

UAS (asesmen akhir semester) dibuat oleh sekolah, mengukur materi satu semester, dan diadakan tiap akhir semester.
TKA adalah tes nasional dari Kemendikdasmen. Untuk SD dan SMP, mata uji wajibnya Matematika dan Bahasa Indonesia.

Jadwal TKA 2027 akan diumumkan resmi, pantau terus infonya. Simpan post ini 📌

Acuan TKA: kerangka asesmen TKA SD/SMP 2026 (Pusmendik Kemendikdasmen).""", "#PrestamaEducation #TKA2027 #PersiapanUjian #LesPrivatSD", f"""
{head('Info pendidikan', 'UAS dan TKA, <em>apa bedanya?</em>', 96)}
<div class="abs z" style="left:72px;right:72px;top:530px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px">
{col('UAS', 'Asesmen akhir semester', ['Dibuat sekolah', 'Materi satu semester', 'Tiap akhir semester'], '#E2620C')}
{col('TKA', 'Tes Kemampuan Akademik', ['Tes nasional', 'Matematika &amp; B. Indonesia', 'Jadwal 2027: pantau info resmi'], '#1259A6')}</div>
<div class="abs z" style="left:96px;right:96px;top:1180px;font:500 21px/1.35 Inter;color:#fff;opacity:.9">Acuan TKA: kerangka asesmen TKA SD/SMP 2026 (Pusmendik Kemendikdasmen).</div>""", pg="Info", foot=False, bg='kelas')

# ================================================================ 11 · C · eliminasi pilihan ganda
def mc(k, v, out=False, keep=False):
    st = 'opacity:.45;' if out else ''
    strike = '<div style="position:absolute;left:16px;right:16px;top:50%;height:5px;border-radius:3px;background:#E2620C"></div>' if out else ''
    ring = 'border:3px solid #1F7FC4;background:#F1F8FE;' if keep else 'border:1.5px solid #E9E2D6;background:#fff;'
    return (f'<div style="position:relative;display:flex;align-items:center;gap:16px;padding:18px 22px;border-radius:18px;{ring}font:600 32px/1.2 Inter Tight,sans-serif;{st}">'
            f'<b style="flex:0 0 46px;height:46px;border-radius:12px;background:#E3F0FA;color:#1F7FC4;display:grid;place-items:center;font:700 22px/1 Inter Tight,sans-serif">{k}</b>{v}{strike}</div>')
single("2026-12-11T12:00", "Coret jawaban yang jelas salah", "C", """
Ragu jawab pilihan ganda? Coret dulu yang jelas salah ✏️

Dari empat pilihan, biasanya ada satu atau dua yang jelas tidak mungkin. Setelah dicoret, tinggal memilih di antara yang tersisa, jadi lebih fokus.

Simpan trik ini buat latihan soal di rumah 📌""", "#PrestamaEducation #TipsUjian #PersiapanUjian #LesPrivatSD", f"""
{head('Tips ujian', 'Coret dulu yang <em>jelas salah.</em>', 96)}
<div class="card abs z" style="left:96px;width:620px;top:530px;padding:36px 40px 40px">
  <div style="{LABEL};margin-bottom:14px">IPS · Contoh soal</div>
  <p style="font:700 32px/1.35 'Inter Tight';margin-bottom:22px">Ibu kota Provinsi Jawa Tengah adalah …</p>
  <div style="display:flex;flex-direction:column;gap:12px">{mc('A', 'Surabaya', out=True)}{mc('B', 'Semarang', keep=True)}{mc('C', 'Bandung', out=True)}{mc('D', 'Surakarta', keep=True)}</div>
  <div style="margin-top:22px;font:600 24px/1.35 Inter;color:#1F7FC4">Tersisa dua. Tinggal pilih yang paling tepat.</div>
</div>
{fig('w3-laila-tunjuk', 640, 560, z=11)}""", pg="Tips ujian", foot=False, bg='kamar')

# ================================================================ 12 · B · layanan jelang ujian
single("2026-12-11T15:00", "Jelang ujian ditemani tentor", "B", """
Libur semester sebentar lagi. Belajar tetap bisa jalan, santai tapi rutin 🤝

Tentor Prestama mendampingi satu murid dengan cara belajar yang sesuai gaya belajarnya: mengulang materi semester ini, menyiapkan TKA, dan membangun rasa percaya diri. Untuk SD dan SMP.

""" + WA + "\n" + AREA, "#PrestamaEducation #LesPrivatJogja #LesPrivatOnline #PersiapanUjian", f"""
{head('Les privat SD &amp; SMP', 'Libur semester, <em>belajar tetap jalan.</em>', 92)}
<div class="tile abs" style="left:96px;right:96px;top:520px;height:520px"><img src="@@scene-temani" alt="Kak Laila menemani Fajar belajar di malam hari" style="margin-top:-30px"></div>
<div class="glass abs z" style="left:96px;right:96px;top:1080px;padding:24px 30px;display:flex;justify-content:space-between;align-items:center"><span style="font:500 24px/1.3 Inter">Ke rumah: Kota Jogja dan sekitarnya<br><span style="opacity:.85">Di luar Jogja? Bisa online</span></span><b style="font:800 32px/1 'Inter Tight'">WA 0857-0226-7143</b></div>""", pg="", foot=False, bg='kamar')

# ================================================================ 13 · C · carousel: malam sebelum ujian
def knoll():
    items = [('<rect x="0" y="0" width="300" height="26" rx="6" fill="#FFC266"/><rect x="0" y="0" width="300" height="9" fill="#F39A1E"/><path d="M300 0 L340 13 L300 26Z" fill="#F4D7AE"/><path d="M326 9 L340 13 L326 17Z" fill="#1D1D1F"/>', 'Pensil 2B', 60, 40),
             ('<rect x="0" y="0" width="120" height="60" rx="12" fill="#F2A7B5"/><rect x="0" y="0" width="44" height="60" rx="12" fill="#1F7FC4"/>', 'Penghapus', 520, 30),
             ('<rect x="0" y="0" width="90" height="70" rx="10" fill="#2EB872"/><circle cx="45" cy="35" r="16" fill="#fff"/>', 'Rautan', 760, 26),
             ('<rect x="0" y="0" width="380" height="54" rx="6" fill="#E3F0FA" stroke="#1F7FC4" stroke-width="3"/>' + ''.join(f'<line x1="{12 + i * 18}" y1="0" x2="{12 + i * 18}" y2="{22 if i % 5 == 0 else 12}" stroke="#1F7FC4" stroke-width="3"/>' for i, _ in enumerate(range(21))), 'Penggaris', 60, 210),
             ('<rect x="0" y="0" width="260" height="24" rx="12" fill="#0F4E86"/><rect x="200" y="-6" width="16" height="36" rx="4" fill="#9FA9B6"/>', 'Pulpen', 560, 220)]
    out = ''.join(f'<g transform="translate({x} {y})">{svg}<text x="0" y="{110 if "Penggaris" in lbl else 100}" font-family="Inter" font-weight="600" font-size="24" fill="#6E6E73">{lbl}</text></g>' for svg, lbl, x, y in items)
    return f'<svg viewBox="0 0 900 360" width="888" height="355" style="display:block">{out}</svg>'
nt = lambda n, title, lead='': (f'<div class="abs z" style="left:96px;top:200px;width:888px"><div class="num gtb" style="font-size:150px">{n}</div>'
                                f'<h1 class="T" style="font-size:80px;font-weight:800;margin-top:6px">{title}</h1>' + (f'<p class="lead" style="margin-top:20px">{lead}</p>' if lead else '') + '</div>')
carousel("2026-12-11T18:30", "Malam sebelum ujian", "C", """
Malam sebelum ujian, siapkan 4 hal ini 🌙

1. Alat tulis lengkap di tempat pensil
2. Seragam dan tas sudah siap
3. Ulang ringkasan sekitar 15 menit
4. Tidur lebih awal

Pagi jadi lebih tenang, nggak ada yang tertinggal. Simpan dan bagikan 📌""", "#PrestamaEducation #PersiapanUjian #TipsOrangTua #LesPrivatJogja", [
    f"""{head('Geser untuk checklist →', 'Malam sebelum ujian, <em>siapkan 4 hal.</em>', 96)}
<div class="glassl abs z" style="left:96px;width:580px;top:610px;padding:30px 34px;background:rgba(255,255,255,.85)">
{''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:16px 0;border-top:{"0" if i == 0 else "1.5px solid #EFE8DC"};font:700 32px/1.2 Inter Tight,sans-serif"><span style="flex:0 0 48px;height:48px;border-radius:14px;background:#2EB872;display:grid;place-items:center">{CHK}</span>{t}</div>' for i, t in enumerate(['Alat tulis', 'Seragam &amp; tas', 'Ulang ringkasan', 'Tidur lebih awal']))}
</div>
<svg class="abs" style="right:90px;top:420px" width="150" height="150" viewBox="0 0 24 24"><path d="M15.5 3.2A8.8 8.8 0 1 0 20.8 15 7 7 0 0 1 15.5 3.2Z" fill="#FFC266"/></svg>
{fig('w3-aisyah-buku', 640, 560, z=11)}""",
    nt('01', 'Alat tulis <em>lengkap.</em>', 'Masukkan ke tempat pensil dari malam sebelumnya.') + f'<div class="card abs z" style="left:96px;right:96px;top:600px;padding:40px 30px">{knoll()}</div>',
    nt('02', 'Seragam &amp; tas <em>siap.</em>') + '<div class="card abs z" style="left:96px;width:600px;top:520px;padding:30px 36px">'
    + ''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:16px 0;border-top:{"0" if i == 0 else "1.5px solid #EFE8DC"};font:700 30px/1.2 Inter Tight,sans-serif"><span style="flex:0 0 44px;height:44px;border-radius:12px;border:3px solid #1F7FC4"></span>{t}</div>' for i, t in enumerate(['Seragam disetrika &amp; digantung', 'Kartu ujian (kalau ada)', 'Botol minum', 'Buku catatan ringkasan']))
    + '</div>' + fig('w3-bayu-senyum', 680, 520, z=11),
    nt('03', 'Ulang ringkasan, <em>15 menit.</em>', 'Cukup baca poin penting. Bukan belajar dari awal.') + '''<div class="abs" style="left:96px;width:620px;top:600px;height:480px;background:#FFFDF8;border-radius:18px;box-shadow:0 40px 80px -40px rgba(29,29,31,.4);overflow:hidden;z-index:6">'''
    + ''.join(f'<div style="position:absolute;left:0;right:0;top:{110 + i * 66}px;height:2px;background:#BFD9EE"></div>' for i, _ in enumerate(range(6)))
    + '''<div class="hand" style="position:absolute;left:44px;top:36px;font-size:50px;color:#1F7FC4">Ringkasan IPA</div><div class="hand" style="position:absolute;left:44px;top:120px;font-size:44px;line-height:66px">• Fotosintesis butuh cahaya<br>• Akar menyerap air<br>• Daun membuat makanan</div></div>'''
    + fig('w3-nisa-buku', 700, 470, z=11),
    nt('04', 'Tidur <em>lebih awal.</em>', 'Badan segar, pikiran jernih saat ujian.') + '''<div class="card abs z" style="left:96px;right:96px;top:600px;padding:40px 44px;display:flex;align-items:center;gap:34px">
<svg width="140" height="140" viewBox="0 0 24 24" style="flex:0 0 140px"><path d="M15.5 3.2A8.8 8.8 0 1 0 20.8 15 7 7 0 0 1 15.5 3.2Z" fill="#1F7FC4"/></svg>
<div><b class="T gto" style="display:block;font-size:84px;font-weight:900">9–12 jam</b><div style="font:600 26px/1.35 Inter;color:#6E6E73;margin-top:8px">anjuran tidur anak 6–12 tahun<br>(American Academy of Sleep Medicine, 2016)</div></div></div>''' + fig('w3-nisa-mikir', 640, 520, z=11),
], bg='kamar')

# ================================================================ 14 · O · jembatan keledai
RAINBOW = [('Me', 'Merah', '#E53935'), ('Ji', 'Jingga', '#FB8C00'), ('Ku', 'Kuning', '#FDD835'), ('Hi', 'Hijau', '#43A047'), ('Bi', 'Biru', '#1E88E5'), ('Ni', 'Nila', '#3949AB'), ('U', 'Ungu', '#8E24AA')]
single("2026-12-12T12:00", "Jembatan keledai", "O", """
Hafalan jadi lebih gampang dengan singkatan 🌈

Contohnya MeJiKuHiBiNiU untuk urutan warna pelangi: merah, jingga, kuning, hijau, biru, nila, ungu. Singkatan seperti ini sering disebut "jembatan keledai".

Si kecil punya singkatan andalan untuk menghafal? Bagikan di komentar 👇""", "#PrestamaEducation #TipsBelajar #PersiapanUjian #LesPrivatSD", f"""
{head('Trik menghafal', 'Hafalan jadi gampang <em>pakai singkatan.</em>', 92)}
<div class="card abs z" style="left:72px;right:72px;top:610px;padding:44px 36px 40px">
  <div style="display:flex;justify-content:space-between">{''.join(f'<div style="text-align:center;width:118px"><div style="width:112px;height:112px;margin:auto;border-radius:30px;background:{c};display:grid;place-items:center;font:900 48px/1 Inter Tight,sans-serif;color:{"#1D1D1F" if s == "Ku" else "#fff"}">{s}</div><div style="font:600 22px/1.2 Inter;margin-top:14px;color:#6E6E73">{w}</div></div>' for s, w, c in RAINBOW)}</div>
  <div style="margin-top:34px;padding-top:26px;border-top:1.5px solid #EFE8DC;display:flex;justify-content:space-between;align-items:baseline"><b class="T gtb" style="font-size:64px;font-weight:900">MeJiKuHiBiNiU</b><span style="font:600 24px/1 Inter;color:#6E6E73">urutan warna pelangi</span></div>
</div>
<div class="abs z" style="left:96px;top:1110px;width:560px;font:700 32px/1.3 'Inter Tight'">Punya singkatan andalan? Tulis di komentar 👇</div>
{fig('w3-zahra-lambai', 690, 420, z=11)}""", pg="", foot=False, bg='kamar')

# ================================================================ 15 · C · kalimat penyemangat
single("2026-12-12T15:00", "Kalimat penyemangat", "C", """
Minggu ini si kecil terima rapor. Satu kalimat dari Bunda/Ayah bisa sangat berarti 💛

• "Kamu sudah berusaha, itu yang penting."
• "Apa pun hasilnya, usahamu berarti."
• "Yuk, kita lihat bagian yang bisa kita tingkatkan bareng."

Kalimat penyemangat andalan di rumah apa? Tulis di komentar 👇""", "#PrestamaEducation #TipsOrangTua #SemangatBelajar #PersiapanUjian", f"""
{head('Untuk orang tua', 'Satu kalimat <em>saat terima rapor.</em>', 96)}
<div class="bub bl" style="left:96px;top:520px;width:560px;font-size:36px">“Kamu sudah berusaha, itu yang penting.”</div>
<div class="bub br" style="left:300px;top:690px;width:600px;font-size:36px;background:#1F7FC4;color:#fff">“Apa pun hasilnya, usahamu berarti.”</div>
<div class="bub bl" style="left:96px;top:860px;width:560px;font-size:36px">“Yuk, lihat bagian yang bisa kita tingkatkan bareng.”</div>
<div class="bub br" style="left:300px;top:1030px;width:420px;font-size:34px;background:transparent;border:3px dashed #C9BFAE;box-shadow:none;color:#6E6E73">Kalimatmu? 👇</div>
{fig('w3-zahra-lambai', 720, 470, z=11)}""", pg="", foot=False, bg='ruangtamu')

# ================================================================ 16 · B · rekap 2×2
RK = [('🌈', 'Jembatan keledai', 'Hafalan pakai singkatan'), ('🃏', 'Kartu soal', 'Kocok, tebak, ulang'), ('🧠', 'Peta pikiran', 'Satu bab, satu halaman'), ('✏️', 'Coret yang jelas salah', 'Lalu pilih yang tersisa')]
NUMS = ['01', '02', '03', '04']
single("2026-12-13T12:00", "Rekap minggu ini", "B", """
Rekap tips minggu ini ✅

1. Jembatan keledai: hafalan pakai singkatan
2. Bikin kartu soal
3. Peta pikiran: satu bab, satu halaman
4. Coret jawaban yang jelas salah

Mana yang paling membantu si kecil? Ceritakan di komentar 👇""", "#PrestamaEducation #TipsBelajar #TipsOrangTua #LesPrivatJogja", f"""
{head('Rekap minggu ini', 'Empat tips, <em>satu minggu.</em>', 100)}
<div class="abs z" style="left:72px;right:72px;top:520px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px">
{''.join(f'<div class="glass" style="padding:34px 32px 38px;min-height:290px;display:flex;flex-direction:column;justify-content:space-between"><b class="T gtw" style="font-size:72px;font-weight:900">{NUMS[i]}</b><div><b style="display:block;font:800 36px/1.12 Inter Tight,sans-serif">{t}</b><div style="font:500 24px/1.3 Inter;opacity:.85;margin-top:10px">{s}</div></div></div>' for i, (_, t, s) in enumerate(RK))}
</div>
<div class="abs z" style="left:96px;top:1180px;font:600 26px/1 Inter">Mana yang paling membantu? 👇</div>""", pg="Rekap", foot=False, bg='kamar')

# ================================================================ 17 · C · carousel: rumus luas bangun datar
def shape(kind):
    if kind == 'persegi':
        return '<svg viewBox="0 0 330 330" width="330" height="330">' + ''.join(f'<rect x="{c*82+2}" y="{r*82+2}" width="76" height="76" rx="10" fill="{"#1F7FC4" if (r+c)%2 else "#4FA3DD"}"/>' for r in range(4) for c in range(4)) + '</svg>'
    if kind == 'pp':
        return '<svg viewBox="0 0 494 248" width="494" height="248">' + ''.join(f'<rect x="{c*82+2}" y="{r*82+2}" width="76" height="76" rx="10" fill="{"#F39A1E" if (r+c)%2 else "#FFC266"}"/>' for r in range(3) for c in range(6)) + '</svg>'
    if kind == 'segitiga':
        return '<svg viewBox="0 0 420 300" width="420" height="300"><rect x="10" y="10" width="400" height="280" rx="8" fill="none" stroke="#C9BFAE" stroke-width="4" stroke-dasharray="12 10"/><path d="M10 290 L210 10 L410 290Z" fill="#2EB872"/><line x1="210" y1="10" x2="210" y2="290" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/></svg>'
    return '<svg viewBox="0 0 320 320" width="320" height="320"><circle cx="160" cy="160" r="150" fill="#B9A3E3"/><line x1="160" y1="160" x2="310" y2="160" stroke="#fff" stroke-width="6"/><circle cx="160" cy="160" r="9" fill="#fff"/><text x="235" y="148" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="30" fill="#fff">r</text></svg>'
def lslide(n, name, rumus, svg, contoh, hasil):
    return (nt(n, f'<em>{name}</em>')
            + f'<div class="card abs z" style="left:96px;right:96px;top:480px;padding:40px 44px 44px">'
              f'<div style="display:flex;gap:36px;align-items:center"><div style="flex:0 0 auto">{svg}</div><div><div style="{LABEL};margin-bottom:12px">Rumus luas</div><b class="T gtb" style="display:block;font-size:66px;font-weight:900">{rumus}</b></div></div>'
              f'<div style="margin-top:30px;padding:24px 28px;border-radius:20px;background:#FBF8F3;font:600 30px/1.4 Inter">Contoh: {contoh} = <b style="color:#E2620C">{hasil}</b></div></div>')
carousel("2026-12-13T15:00", "Rumus luas bangun datar", "C", """
4 rumus luas bangun datar, sekali lihat 📐

Persegi: sisi × sisi
Persegi panjang: panjang × lebar
Segitiga: ½ × alas × tinggi
Lingkaran: π × r × r

Geser untuk contoh tiap bangun. Simpan buat latihan di rumah 📌""", "#PrestamaEducation #MatematikaSD #PersiapanUjian #LesPrivatSD", [
    f"""{head('Geser untuk contohnya →', '4 rumus luas, <em>sekali lihat.</em>', 100)}
<div class="abs z" style="left:96px;right:96px;top:540px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px">
{''.join(f'<div class="glassl" style="padding:28px 30px;background:rgba(255,255,255,.85)"><div style="font:600 24px/1 Inter;color:#6E6E73">{a}</div><b class="T gtb" style="display:block;margin-top:14px;font-size:44px;font-weight:900">{b}</b></div>' for a, b in [('Persegi', 's × s'), ('Persegi panjang', 'p × l'), ('Segitiga', '½ × a × t'), ('Lingkaran', 'π × r × r')])}
</div>
{fig('w3-fajar-tunjuk', 640, 470, z=11)}""",
    lslide('01', 'Persegi', 's × s', shape('persegi'), 'sisi 4 cm → 4 × 4', '16 cm²'),
    lslide('02', 'Persegi panjang', 'p × l', shape('pp'), '6 cm × 3 cm', '18 cm²'),
    lslide('03', 'Segitiga', '½ × a × t', shape('segitiga'), '½ × 10 × 7', '35 cm²'),
    lslide('04', 'Lingkaran', 'π × r × r', shape('lingkaran'), '22/7 × 7 × 7', '154 cm²'),
], bg='kelas')

reel("2026-12-12T18:30", "🎬 Trik Kilat #3", "trik-kilat-03", "cover-tk03", """[Caption menyusul setelah naskah Reels Trik Kilat #3 final]""", "#TrikMatematika #PrestamaEducation")

# ================================================================ 18 · O · semangat ujian (pita juara)
RIBBON = '''<svg viewBox="0 0 300 420" width="300" height="420"><path d="M90 220 L40 410 L100 380 L130 430 L160 240Z" fill="#1259A6"/><path d="M210 220 L260 410 L200 380 L170 430 L140 240Z" fill="#1E78CC"/>
<circle cx="150" cy="150" r="130" fill="#fff"/><circle cx="150" cy="150" r="104" fill="#FFC266"/><path d="M150 82l19 39 43 6-31 30 7 43-38-20-38 20 7-43-31-30 43-6Z" fill="#fff"/></svg>'''
single("2026-12-13T18:30", "Semangat ujian", "O", """
Semangat ujian minggu depan, pejuang kecil! 🏅

Apa pun hasilnya nanti, usaha yang sudah dilakukan selama ini tetap berharga. Kami ikut mendoakan dari sini.

Langkah Pasti Menuju Prestasi ✨""", "#PrestamaEducation #SemangatUjian #LangkahPastiMenujuPrestasi", f"""
<div class="abs z" style="left:0;right:0;top:200px;text-align:center"><div class="eb">Untuk minggu depan</div>
<h1 class="T" style="font-size:110px;font-weight:800;margin:20px auto 0;width:940px">Semangat ujian, <em>pejuang kecil!</em></h1></div>
<div class="abs z" style="left:390px;top:580px">{RIBBON}</div>
{fig('w3-tari-sorak', 40, 560, z=11, alt='Tari bersorak')}
{fig('w3-bayu-senyum', 700, 520, z=11, alt='Bayu tersenyum')}""", pg="", bg='halaman')
