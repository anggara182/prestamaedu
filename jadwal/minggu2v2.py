"""Minggu 2 (25–29 Nov) disamakan ke gaya v2 (adrian 23 Nov: "samain lah"). Isi & caption tetap (posting_plan.py), hanya desain board.
Warna tetap: SEL cream, RAB cream, JUM cream, MIN biru."""
from feedv3 import page, fig
POSTS = []
def single(name, title, th, body, **kw): POSTS.append(dict(kind='image', boards=[(name, page(title, th, body, **kw))]))
FEATHER = ','.join(f'rgba(0,0,0,{v}) {i*3.1:.1f}%' for i, v in enumerate([0, .02, .07, .15, .27, .41, .56, .7, .82, .91, .97, 1]))
WA = '<i><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg></i>'

# SEL · Sudut belajar: adegan full-bleed di bawah, tepi atas memudar (gaya W1V2), label bernomor
pins = [(730, 838, 1, 'Lampu terang'), (550, 1160, 2, 'Timer sesi singkat'), (195, 1160, 3, 'Alat tulis dekat'), (22, 1252, 4, 'HP diparkir dulu'), (32, 758, 5, 'Rak buku rapi')]
single('W2-SEL', 'Minggu 2 Selasa Sudut Belajar', 'C', f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Teman Belajar Bunda</div>
<h1 class="T" style="font-size:92px;font-weight:800;margin-top:20px">Sudut belajar yang <em>bikin betah.</em></h1>
<p class="lead" style="margin-top:26px">Nggak perlu mahal, yang penting terang dan rapi.</p></div>
<div class="abs" style="left:0;top:588px;width:1080px;height:762px;-webkit-mask-image:linear-gradient(180deg,{FEATHER});mask-image:linear-gradient(180deg,{FEATHER})"><img src="@@w2-sudut" alt="Anak belajar di meja kamar: lampu belajar, timer, tempat pensil, rak buku, dan HP disimpan di wadah" style="width:1080px;display:block"></div>
{''.join(f'<div class="pin" style="left:{x}px;top:{y}px"><b>{n}</b>{t}</div>' for x, y, n, t in pins)}""", bg=None, foot=False)

# RAB · Tantangan #3 (format seri sama dengan Tantangan #4)
opts = ''.join(f'<div style="display:flex;align-items:center;gap:16px;padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;font:600 30px/1.2 Inter Tight,sans-serif"><b style="flex:0 0 44px;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#E3F0FA;color:#1F7FC4;font:700 22px/1 Inter Tight,sans-serif">{k}</b>{v}</div>' for k, v in [('A', '1 donat'), ('B', '15 donat'), ('C', '24 donat'), ('D', '33 donat')])
single('W2-RAB', 'Minggu 2 Rabu Tantangan 3', 'C', f"""
<div class="abs z" style="left:96px;top:200px;width:480px"><div class="eb">Tantangan Prestama #3</div>
<h1 class="T" style="font-size:86px;font-weight:800;margin-top:20px">Hitung <em>sisa donatnya.</em></h1></div>
<div class="tile abs" style="left:600px;top:150px;width:384px;height:336px;background:#FDEBD3"><img src="@@w3-nisa-mikir" alt="Nisa berpikir menghitung donat" style="position:absolute;width:132%;left:-62px;top:6px"></div>
<div class="glassl abs z" style="left:96px;right:96px;top:540px;padding:40px 44px;background:rgba(255,255,255,.9)">
<div style="font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:16px">Matematika SD · Soal cerita</div>
<p style="font:400 31px/1.55 Inter;padding:24px 28px;background:#FBF8F3;border-radius:20px;margin-bottom:26px">Ibu membeli 4 kotak donat. Setiap kotak berisi 6 donat. Sebanyak 9 donat dibagikan ke tetangga.</p>
<p style="font:700 34px/1.3 'Inter Tight';margin-bottom:18px">Berapa sisa donat Ibu?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">{opts}</div></div>
<div class="abs z" style="left:96px;right:96px;top:1170px;display:flex;align-items:center;justify-content:space-between"><span class="link" style="font-size:28px;font-weight:700;color:#0F4E86">Tulis jawabanmu di komentar 👇</span><span class="eb">Pembahasan: Reels besok</span></div>""", bg='kelas')

# JUM · Kuis tipe anak: 4 kartu kaca di atas set ter-blur
types = [(1, 'Si Banyak Tanya', 'Paham kalau tahu alasannya.', 'w2-mikir', 'Anak SD berpikir sambil memegang dagu'), (2, 'Si Kutu Buku', 'Paling fokus sambil membaca.', 'w2-buku', 'Anak SD berhijab memegang buku'),
         (3, 'Si Aktif', 'Belajar sambil gerak dan praktik.', 'w2-sorak', 'Anak SD bersorak mengangkat tangan'), (4, 'Si Pencerita', 'Gampang ingat lewat cerita dan obrolan.', 'w2-lambai', 'Anak SD melambaikan tangan sambil tersenyum')]
tiles = ''.join(f'<div class="glassl" style="position:relative;height:330px;overflow:hidden;padding:28px 28px;background:rgba(255,255,255,.78)"><span class="T gtb" style="font-size:64px;font-weight:800;letter-spacing:-.015em">{n}</span>'
                f'<h3 style="margin-top:8px;width:210px;font:800 33px/1.05 \'Inter Tight\',sans-serif">{t}</h3><p style="margin-top:10px;width:200px;font:500 22px/1.35 Inter,sans-serif;color:#6E6E73">{d}</p>'
                f'<img src="@@{img}" alt="{alt}" style="position:absolute;right:-26px;bottom:-4px;height:300px"></div>' for n, t, d, img, alt in types)
single('W2-JUM', 'Minggu 2 Jumat Tipe Anak', 'C', f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Kuis Jumat</div>
<h1 class="T" style="font-size:88px;font-weight:800;margin-top:20px">Anak Bunda <em>tipe yang mana?</em></h1></div>
<div class="abs z" style="left:96px;right:96px;top:470px;display:grid;grid-template-columns:1fr 1fr;gap:20px">{tiles}</div>
<div class="abs z link" style="left:96px;right:96px;top:1180px;text-align:center;font-size:30px;font-weight:700;color:#0F4E86">Tulis nomornya di komentar 👇</div>""", bg='kamar', bgh=900)

# MIN · Les online (biru, set ter-blur + overlay)
chk = '<svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#FFFFFF"/><path d="M12 21 L18 27 L29 14" stroke="#1F7FC4" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
single('W2-MIN', 'Minggu 2 Minggu Les Online', 'B', f"""
<div class="abs z" style="left:96px;top:200px;width:888px"><div class="eb">Les privat SD &amp; SMP · Online</div>
<h1 class="T" style="font-size:84px;font-weight:800;margin-top:20px">Di luar Jogja? <em>Tetap bisa les privat.</em></h1></div>
<div class="tile abs" style="left:96px;right:96px;top:470px;height:500px"><img src="@@w2-online" alt="Anak berhijab belajar di depan laptop, kakak tentor melambai dari layar video call" style="margin-top:-24px"></div>
<div class="abs z" style="left:96px;right:96px;top:1000px;display:flex;flex-wrap:wrap;gap:12px 28px;font:600 26px/1.2 'Inter Tight',sans-serif">{''.join(f'<span style="display:inline-flex;align-items:center;gap:10px">{chk}{t}</span>' for t in ['Satu tentor, satu anak', 'Sesuai gaya belajar', 'Cukup laptop/HP &amp; internet'])}</div>
<div class="glass abs z" style="left:96px;right:96px;top:1110px;padding:24px 30px;display:flex;justify-content:space-between;align-items:center"><span style="font:500 24px/1.3 Inter">Konsultasi &amp; pendaftaran<br><span style="opacity:.8">Les ke rumah: Kota Jogja dan sekitarnya</span></span><b style="font:800 32px/1 'Inter Tight'">WA 0857-0226-7143</b></div>""", bg='kamar', foot=False)
