# Minggu 1 v2 (Apple-style, same system as Aktivasi v2): scene layers split into a blurred set + crisp people.
# Reuses the helpers (BASE css, header, page, pblur, cfade, tints) from v3.py.
import re
_src = open(__file__.replace('w1v2.py', 'v3.py')).read()
exec(_src[:_src.index('# ---------- 01')])

B.update({
    'logoBO': '07191a03865d84166680b5aa7efebaa8',
    'salma2': 'b9c8bd20a9db40908fdc654225c6e091', 'nisaTunjuk': '8f3fdd85a16cdd028ca3502d31729189',
    'bgKelas': '3aea07213c91d195380630f2795c5a7d', 'bgRuang': 'b8b9330380633823f0a32e484b9aa515',
    'belajar20-bg': '31775c70662e6e7deca0da4119779fa7', 'belajar20-fg': '2ddfe8f37b20846b28342f5288a8ecb0',
    'lesDiRumah-bg': 'a9d42578174ed9abbfcc0ad5ae217de1', 'lesDiRumah-fg': 'd7d6ad79e751b2fad7523db3b57aa000',
    'prSulit-bg': '1fe3424e8360e33610948a72c8896526', 'prSulit-fg': '3b1c7fedadef82d487cf9d892752afb5',
    'selesai-bg': 'f430a19dad2491e7bc72b1c69fbd48a5', 'selesai-fg': '236ac953ca7d5eb8d35078fede4b66e2',
    'tanda1-bg': '875f59971f3e20c7c05998286205615b', 'tanda1-fg': 'c3612080d99ce5f48203e575d98b36d0',
    'tanda2-bg': '33924334c54b5aeb3e2a3157f5f9e33d', 'tanda2-fg': 'c3b439b559000924629e5f7d7b3b14d3',
    'tanda3-bg': '7d612eff00829c7d9ef5c8e8fb9ae3fe', 'tanda3-fg': '631a4563ece1e4d2bf4ffdc998ad6b23',
    'tanda4-bg': 'ba5828c19960ddcb20a21708f7505fb7', 'tanda4-fg': 'a25e1bf56ce9a5479d02a8f0d6b90383',
    'tanda5-bg': 'd061b5146164e14ebd2c36b8f79c6779', 'tanda5-fg': '725ee7ea997fb14314ec98dab9645a12',
    'tentorDatang-bg': '498a94ead541381616a1bbe1732d9e1e', 'tentorDatang-fg': '7bf47bd4837d2e5d47085cd5b5b70988',
})
VB = {'belajar20': (1360, 760), 'lesDiRumah': (1360, 760), 'prSulit': (1360, 840), 'selesai': (1360, 858), 'tentorDatang': (1360, 980),
      **{f'tanda{i}': (1360, 858) for i in range(1, 6)}}
BL = 'background:linear-gradient(180deg,#1E78CC 0%,#1259A6 100%);-webkit-background-clip:text;background-clip:text;color:transparent'
CR = 'background:linear-gradient(180deg,#FFFFFF 20%,#FFE1B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent'

def header_l(): return header(False).replace(B['logoB'], B['logoBO'])

def stage(scene, top=None, width=1080, left=0, fade=True, blur=9, tint=None, fg_alt=''):
    """Scene on a light page: blurred set feathering into the page at its top edge, crisp people/props on top."""
    vw, vh = VB[scene]; h = round(width * vh / vw)
    top = 1350 - h if top is None else top
    m = mask(ease('180deg', 0, 34)) if fade else ''
    pb = pblur('left:0;right:0;top:0;height:260px', 'to top', 5, 18) if fade else ''
    tn = f'<div class="grade" style="background:{tint};mix-blend-mode:soft-light;opacity:.5"></div>' if tint else ''
    return (f'<div class="abs" style="left:{left}px;top:{top}px;width:{width}px;height:{h}px;overflow:hidden;{m}">'
            f'<img src="{img(scene + "-bg")}" alt="" style="width:100%;height:100%;display:block;filter:blur({blur}px) saturate(1.1);transform:scale(1.06)">{tn}'
            f'<div class="grade" style="background:linear-gradient(180deg,rgba(251,248,243,.5),rgba(251,248,243,0) 50%)"></div>{pb}</div>'
            f'<img class="abs" src="{img(scene + "-fg")}" alt="{fg_alt}" style="left:{left}px;top:{top}px;width:{width}px;height:{h}px;z-index:6;filter:drop-shadow(0 18px 30px rgba(15,40,80,.16))">')

def hero_fg(scene, top, width, left, alt):
    vw, vh = VB[scene]; h = round(width * vh / vw)
    return f'<img class="abs" src="{img(scene + "-fg")}" alt="{alt}" style="left:{left}px;top:{top}px;width:{width}px;height:{h}px;z-index:6;filter:drop-shadow(0 26px 44px rgba(16,28,58,.25))">'

def bgfull(scene, tint): return f'<div class="bgi"><img src="{img(scene + "-bg")}" alt=""></div><div class="abs" style="inset:0;background:{tint}"></div>'

def ck(color='#fff', ring='#1F7FC4'):
    return f'<svg width="40" height="40" viewBox="0 0 40 40" style="flex:0 0 40px"><circle cx="20" cy="20" r="20" fill="{color}"/><path d="M12 20.5l5.5 5.5 10.5-12" stroke="{ring}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'

# ---------- Senin · motivasi (oranye, full-bleed) ----------
page('W1V2-SEN', 'W1v2 Senin Motivasi', '.s{color:#fff}', f'''<div class="s warm">
{bgfull('belajar20', ORANGE_T)}
{header(True)}
<div class="pg" style="color:#fff">Semangat Senin</div>
<h1 class="T abs z" style="left:90px;top:228px;font-size:112px;font-weight:800">20 menit sehari,<br><span style="{BL}">lebih nempel</span><br>dari 3 jam semalam.</h1>
{hero_fg('belajar20', 600, 1320, -120, 'Anak belajar di meja kamar, lampu belajar menyala, timer 20 menit di meja')}
<div class="ft" style="color:#fff;z-index:20">Langkah Pasti Menuju Prestasi</div>
</div>''')

# ---------- Selasa · carousel 5 tanda ----------
page('W1V2-SEL-1', 'W1v2 Selasa Cover', '', f'''<div class="s light">
{header_l()}
<div class="pg" style="color:#1D1D1F">1 / 7</div>
<div class="abs eb gto" style="left:96px;top:222px">Teman Belajar Bunda</div>
<h1 class="T abs" style="left:90px;top:266px;width:900px;font-size:106px;font-weight:800">5 tanda anak <span class="gtb">butuh bantuan</span> belajar.</h1>
<p class="sub abs gray" style="left:96px;top:500px;width:620px">Bukan malas. Kenali tandanya sejak awal, sebelum nilainya ikut turun.</p>
<div class="abs eb" style="right:96px;top:540px;color:#1F7FC4">Geser →</div>
{stage('prSulit', fg_alt='Anak lesu di depan PR, ibu berhijab menenangkan dengan tangan di pundaknya')}
</div>''')

TANDA = [('PR selesai', '<span class="gtb">jauh lebih lama</span>', 'Padahal sudah lama duduk di meja belajar.', 'Malam hari, jam setengah sepuluh, PR Matematika 5 soal belum selesai'),
         ('<span class="gtb">Menghindari</span>', 'pelajaran tertentu', 'Selalu ada alasan saat waktunya belajar mapel itu.', 'Anak melipat tangan dan membuang muka dari buku Matematika'),
         ('Nilai turun', '<span class="gtb">tiba-tiba</span>', 'Sering terjadi setelah naik kelas atau masuk materi baru.', 'Anak memegang ulangan bernilai 55, ulangan lama bernilai 90 tertempel di papan'),
         ('Sering bilang', '<span class="gtb">“aku nggak bisa”</span>', 'Tanda rasa percaya dirinya mulai turun.', 'Anak lesu di meja belajar dengan balon kata Aku nggak bisa'),
         ('Mudah <span class="gtb">frustrasi</span>', 'saat belajar', 'Cepat kesal, menangis, atau menyerah di tengah jalan.', 'Anak memegang kepala, pensil patah dan kertas diremas di meja')]
for i, (l1, l2, lead, alt) in enumerate(TANDA):
    page(f'W1V2-SEL-{i+2}', f'W1v2 Selasa Tanda {i+1}', '', f'''<div class="s light">
{header_l()}
<div class="pg" style="color:#1D1D1F">{i+2} / 7</div>
<div class="abs" style="left:92px;top:200px;display:flex;align-items:baseline;gap:18px"><span class="T gtb" style="font-size:150px;font-weight:800;letter-spacing:-.06em">0{i+1}</span><span class="eb gray">dari 5 tanda</span></div>
<h1 class="T abs" style="left:90px;top:368px;font-size:80px;font-weight:800">{l1}<br>{l2}</h1>
<p class="sub abs gray" style="left:96px;top:540px;width:640px;font-size:27px">{lead}</p>
<div class="abs eb" style="right:96px;top:546px;color:#1F7FC4">Geser →</div>
{stage(f'tanda{i+1}', fg_alt=alt)}
</div>''')

page('W1V2-SEL-7', 'W1v2 Selasa Langkah', '.s{color:#fff}', f'''<div class="s cool">
{bgfull('selesai', BLUE_T)}
{header(True)}
<div class="pg" style="color:#fff">7 / 7</div>
<div class="abs eb z" style="left:96px;top:222px;color:#FFC266">Langkah pertama</div>
<h1 class="T abs z" style="left:90px;top:264px;width:900px;font-size:72px;font-weight:800">Cari tahu <span style="{CR}">penyebabnya</span>, bukan langsung menambah jam belajar.</h1>
<p class="sub abs z" style="left:96px;top:500px;width:820px;font-size:26px;color:rgba(255,255,255,.9)">Bisa jadi cara belajarnya belum cocok. Tentor Prestama membantu mengenali gaya belajar anak, langsung di rumah.</p>
{hero_fg('selesai', 590, 1200, -60, 'Anak yang sama kini semangat mengangkat tangan, belajar bersama kakak tentor berhijab')}
<div class="glass abs z" style="left:96px;right:96px;bottom:84px;padding:24px 34px;display:flex;align-items:center;justify-content:space-between;z-index:12"><span class="eb" style="opacity:.92">Konsultasi via WhatsApp</span><span class="T" style="font-size:44px;font-weight:800;letter-spacing:-.03em">{WA}</span></div>
</div>''')

# ---------- Rabu · Tantangan #2 ----------
OPTS = [('A', 'Dika menyiram tanaman cabai setiap pagi.'), ('B', 'Dika memberi pupuk setiap dua minggu sekali.'),
        ('C', 'Ketekunan Dika membuat tanaman cabainya tumbuh subur.'), ('D', 'Daun cabai yang menguning harus segera dipotong.')]
opts = ''.join(f'<div class="glassl" style="display:flex;align-items:center;gap:18px;padding:16px 22px;border-radius:22px"><span style="flex:0 0 46px;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#F2EEE6;font:700 21px Inter;color:#6E6E73">{l}</span><span style="font:500 26px/1.3 Inter;letter-spacing:-.01em">{t}</span></div>' for l, t in OPTS)
page('W1V2-RAB', 'W1v2 Rabu Tantangan 2', '', f'''<div class="s light">
{header_l()}
<svg class="abs z" style="right:96px;top:196px" width="150" height="150" viewBox="0 0 170 170"><defs><linearGradient id="tm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC46B"/><stop offset="1" stop-color="#E2620C"/></linearGradient></defs><circle cx="85" cy="85" r="76" fill="none" stroke="rgba(29,29,31,.08)" stroke-width="10"/><circle cx="85" cy="85" r="76" fill="none" stroke="url(#tm)" stroke-width="10" stroke-linecap="round" stroke-dasharray="477" stroke-dashoffset="120" transform="rotate(-90 85 85)"/><text x="85" y="94" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="56" fill="#1D1D1F" letter-spacing="-2">60</text><text x="85" y="122" text-anchor="middle" font-family="Inter" font-weight="600" font-size="17" fill="#6E6E73">detik</text></svg>
<div class="abs eb gto" style="left:96px;top:222px">Tantangan Prestama #2 · Bahasa Indonesia SD</div>
<h1 class="T abs" style="left:90px;top:266px;font-size:86px;font-weight:800">Temukan<br><span class="gtb">gagasan utamanya.</span></h1>
<div class="glassl abs" style="left:96px;right:96px;top:470px;padding:28px 32px"><div class="eb gray" style="font-size:20px;margin-bottom:10px">Baca paragraf ini</div><p style="font:400 27px/1.5 Inter;letter-spacing:-.005em">Setiap pagi, Dika menyiram tanaman cabai di halaman rumahnya. Ia juga memberi pupuk setiap dua minggu sekali. Saat ada daun yang menguning, Dika segera memotongnya. Berkat ketekunannya, tanaman cabai Dika tumbuh subur dan berbuah lebat.</p></div>
<div class="abs T" style="left:96px;top:792px;font-size:36px;font-weight:700;letter-spacing:-.025em">Gagasan utama paragraf tersebut adalah …</div>
<div class="abs" style="left:96px;right:96px;top:850px;display:flex;flex-direction:column;gap:12px">{opts}</div>
<div class="ft" style="color:#1D1D1F">Langkah Pasti Menuju Prestasi · Jawab di komentar</div>
</div>''')

# ---------- Jumat · Mitos vs Fakta ----------
X = '<svg width="40" height="40" viewBox="0 0 40 40" style="flex:0 0 40px"><circle cx="20" cy="20" r="20" fill="#D64541"/><path d="M13 13L27 27M27 13L13 27" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'
page('W1V2-JUM-1', 'W1v2 Jumat Mitos', '', f'''<div class="s light">
<div class="abs" style="left:0;right:0;bottom:0;height:640px;{mask(ease('180deg', 0, 40))}"><div class="bgi" style="inset:-40px"><img src="{img('bgRuang')}" alt="" style="filter:blur(22px) saturate(1.15)"></div><div class="grade" style="background:rgba(251,248,243,.35)"></div>{pblur('left:0;right:0;top:0;height:260px', 'to top', 5, 18)}</div>
{header_l()}
<div class="pg" style="color:#1D1D1F">1 / 2</div>
<div class="abs" style="left:96px;top:222px;display:flex;align-items:center;gap:14px">{X}<span class="T" style="font-size:34px;font-weight:800;letter-spacing:.04em;color:#D64541">MITOS</span></div>
<h1 class="T abs" style="left:90px;top:290px;width:900px;font-size:92px;font-weight:800">“Les privat cuma untuk anak yang <span class="gtb">nilainya jelek.</span>”</h1>
<p class="sub abs gray" style="left:96px;top:640px;width:430px">Banyak orang tua masih berpikir begitu. Benarkah?</p>
<div class="abs eb" style="left:96px;top:800px;color:#1F7FC4;z-index:10">Geser untuk faktanya →</div>
<img class="fg" src="{img('salma2')}" alt="Murid SMP berhijab membaca buku" style="left:500px;height:700px;z-index:6">
</div>''')

FACTS = ['Mengejar materi yang tertinggal', 'Menjaga dan menaikkan prestasi', 'Persiapan ujian dan TKA']
facts = ''.join(f'<div style="display:flex;align-items:center;gap:18px;padding:14px 0;border-top:1px solid rgba(255,255,255,.28)">{ck()}<span style="font:600 30px/1.2 Inter;letter-spacing:-.015em">{t}</span></div>' for t in FACTS)
page('W1V2-JUM-2', 'W1v2 Jumat Fakta', '.s{color:#fff}', f'''<div class="s cool">
{bgfull('lesDiRumah', BLUE_T)}
{header(True)}
<div class="pg" style="color:#fff">2 / 2</div>
<div class="abs z" style="left:96px;top:222px;display:flex;align-items:center;gap:14px">{ck()}<span class="T" style="font-size:34px;font-weight:800;letter-spacing:.04em">FAKTA</span></div>
<h1 class="T abs z" style="left:90px;top:290px;width:900px;font-size:66px;font-weight:800">Les privat untuk <span style="{CR}">setiap anak</span> yang ingin belajar dengan caranya sendiri.</h1>
<div class="abs z" style="left:96px;width:620px;top:500px">{facts}</div>
{hero_fg('lesDiRumah', 720, 1160, -40, 'Kakak tentor berhijab mendampingi murid SD berhijab belajar di meja rumah')}
</div>''')

# ---------- Sabtu · Kisi-kisi TKA ----------
page('W1V2-SAB-1', 'W1v2 Sabtu Cover', '.s{color:#fff}', f'''<div class="s cool">
<div class="bgi"><img src="{img('bgKelas')}" alt=""></div><div class="abs" style="inset:0;background:{BLUE_T}"></div>
{header(True)}
<div class="pg" style="color:#fff">1 / 3</div>
<div class="abs eb z" style="left:96px;top:222px;color:#FFC266">Info pendidikan · SD</div>
<h1 class="T abs z" style="left:90px;top:266px;width:920px;font-size:96px;font-weight:800">Kisi-kisi TKA SD:<br><span style="{CR}">apa saja yang diuji?</span></h1>
<div class="abs z" style="left:96px;top:540px;width:430px">
<div style="border-top:1px solid rgba(255,255,255,.3);padding:20px 0"><div class="T gtwb" style="font-size:120px;font-weight:800;letter-spacing:-.05em;line-height:.9">60<span style="font-size:40px;letter-spacing:-.02em"> menit</span></div><div class="eb" style="margin-top:8px">Matematika</div></div>
<div style="border-top:1px solid rgba(255,255,255,.3);padding:20px 0"><div class="T gtwb" style="font-size:120px;font-weight:800;letter-spacing:-.05em;line-height:.9">60<span style="font-size:40px;letter-spacing:-.02em"> menit</span></div><div class="eb" style="margin-top:8px">Bahasa Indonesia</div></div>
</div>
<p class="abs z" style="left:96px;top:1060px;width:420px;font:400 25px/1.4 Inter;color:rgba(255,255,255,.88)">Rangkuman muatannya, biar persiapan belajar lebih terarah.</p>
<div class="abs z eb" style="left:96px;top:1220px">Geser →</div>
<img class="fg" src="{img('nisaTunjuk')}" alt="Murid SD tersenyum menunjuk ke atas" style="left:470px;height:860px">
</div>''')

def rows(items):
    return ''.join(f'<div style="display:grid;grid-template-columns:90px 1fr;padding:26px 0;border-top:1px solid rgba(29,29,31,.14)"><span class="T gto" style="font-size:46px;font-weight:800">0{i+1}</span><div><h3 class="T" style="font-size:42px;font-weight:700;letter-spacing:-.03em;margin-bottom:8px">{t}</h3><p class="gray" style="font:400 26px/1.4 Inter">{d}</p></div></div>' for i, (t, d) in enumerate(items)) + '<div style="border-top:1px solid rgba(29,29,31,.14)"></div>'
MTK = [('Bilangan', 'Konsep dan operasi bilangan, termasuk pecahan.'), ('Geometri dan pengukuran', 'Termasuk besar sudut dan penaksiran ukuran.'), ('Data', 'Membaca piktogram, diagram batang, dan tabel frekuensi.')]
BIN = [('Pemahaman tekstual', 'Menemukan informasi tersurat dan menyampaikan kembali isi teks.'), ('Pemahaman inferensial', 'Menyimpulkan informasi yang tersirat.'), ('Evaluasi dan apresiasi', 'Menilai gagasan, fakta, atau opini dalam teks.')]
for n, (sub, l1, l2, items, card_t, card_d, note) in enumerate([
        ('Matematika · 60 menit', '3 elemen', 'yang diuji', MTK, 'Kemampuan yang diukur', 'Representasi, penalaran, pemecahan masalah, dan koneksi matematis.', ''),
        ('Bahasa Indonesia · 60 menit', 'Fokus pada', 'kemampuan membaca', BIN, 'Panjang teks', 'Sekitar 150–200 kata per teks (kecuali puisi).', 'Acuan: kisi-kisi TKA SD 2026 dari Pusmendik. Pantau pembaruan resmi untuk TKA 2027.')]):
    page(f'W1V2-SAB-{n+2}', f'W1v2 Sabtu {sub}', '', f'''<div class="s light">
{header_l()}
<div class="pg" style="color:#1D1D1F">{n+2} / 3</div>
<div class="abs eb gto" style="left:96px;top:222px">{sub}</div>
<h1 class="T abs" style="left:90px;top:266px;font-size:{100 if n == 0 else 84}px;font-weight:800;white-space:nowrap">{l1}<br><span class="gtb">{l2}</span></h1>
<div class="abs" style="left:96px;right:96px;top:500px">{rows(items)}</div>
<div class="glassl abs" style="left:96px;right:96px;top:{1040 if note else 1080}px;padding:24px 32px;display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:center"><div class="eb" style="width:200px;color:#1F7FC4">{card_t}</div><p style="font:600 27px/1.35 Inter;letter-spacing:-.01em">{card_d}</p></div>
{f'<p class="abs gray" style="left:96px;right:96px;top:1200px;font:400 19px/1.4 Inter">{note}</p>' if note else ''}
<div class="ft" style="color:#1D1D1F">Langkah Pasti Menuju Prestasi</div>
</div>''')

# ---------- Minggu · soft promo (oranye) ----------
BEN = ['Tanpa antar-jemput', 'Satu tentor, satu anak', 'Sesuai gaya belajarnya']
ben = ''.join(f'<div style="display:flex;align-items:center;gap:16px;padding:12px 0;border-top:1px solid rgba(255,255,255,.4)">{ck("#fff", "#E2620C")}<span style="font:600 29px/1.2 Inter;letter-spacing:-.015em">{t}</span></div>' for t in BEN)
page('W1V2-MIN', 'W1v2 Minggu Soft Promo', '.s{color:#fff}', f'''<div class="s warm">
{bgfull('tentorDatang', ORANGE_T)}
{header(True)}
<div class="pg" style="color:#fff">Jogja dan sekitarnya</div>
<div class="abs eb z" style="left:96px;top:222px;opacity:.92">Les privat SD &amp; SMP</div>
<h1 class="T abs z" style="left:90px;top:264px;font-size:92px;font-weight:800">Belajar di rumah,<br><span style="{BL}">tentornya<br>yang datang.</span></h1>
<div class="abs z" style="left:96px;width:520px;top:560px">{ben}</div>
{hero_fg('tentorDatang', 760, 1100, -10, 'Kakak tentor berhijab datang ke rumah, disambut ibu dan anak')}
<div class="glass abs z" style="left:96px;right:96px;bottom:84px;padding:22px 32px;display:flex;align-items:center;justify-content:space-between;z-index:12"><div><div class="eb" style="opacity:.92">Konsultasi &amp; pendaftaran</div><div style="font:500 20px/1.3 Inter;opacity:.85;margin-top:4px">Di luar Jogja? Bisa les privat online.</div></div><span class="T" style="font-size:42px;font-weight:800;letter-spacing:-.03em">{WA}</span></div>
</div>''')
print('w1v2 done')
