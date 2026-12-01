"""Post info jadwal ASAS Semester 1 Kota Yogyakarta (dibuat 1 Des 2026, tayang hari ini).
Sumber: Lampiran Kalender Pendidikan TA 2026/2027 SD/Paket A & SMP/Paket B, Dindikpora Kota Yogyakarta
(dindikpora.jogjakota.go.id, lampiran-kaldik-2026-2027-sd-22216.pdf & -smp-22217.pdf).
SMP: 2-4, 7-9 Des Penilaian Sumatif Akhir Semester 1. SD: tanggal sama, tertulis "(kelas VI)". 18 Des laporan hasil belajar. 21-31 Des libur."""
from feedv3 import page, fig
from props import P
from eksplor4 import WG

ASAS = {2, 3, 4, 7, 8, 9}; KEG = {10, 11, 14, 15, 16, 17}; RAPOR = {18}; LIBUR = set(range(21, 32))
def cell(d):
    if d is None: return '<div></div>'
    if d in ASAS: bg, fg, b = '#F39A1E', '#fff', ''
    elif d in RAPOR: bg, fg, b = '#2EB872', '#fff', ''
    elif d in KEG: bg, fg, b = '#E3F0FA', '#0F4E86', ''
    elif d in LIBUR: bg, fg, b = '#F1EDE6', '#9C958A', ''
    else: bg, fg, b = 'transparent', '#1D1D1F', ''
    if d in (6, 13, 20, 27): fg = '#C9443A' if d not in LIBUR else fg
    return f'<div style="height:78px;border-radius:20px;background:{bg};color:{fg};display:grid;place-items:center;font:800 32px/1 Inter Tight,sans-serif">{d}</div>'
# Desember 2026 dimulai Selasa; kolom Sen..Min
days = [None] + list(range(1, 32)); days += [None] * (35 - len(days))
grid = ''.join(cell(d) for d in days)
head = ''.join(f'<div style="text-align:center;font:700 20px/1 Inter;color:#6E6E73">{h}</div>' for h in ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'])
leg = lambda c, t, fgc='#1D1D1F': f'<div style="display:flex;align-items:flex-start;gap:12px;font:700 24px/1.2 Inter Tight,sans-serif;color:{fgc}"><span style="flex:0 0 28px;height:28px;border-radius:8px;background:{c};border:2px solid rgba(15,78,134,.25);margin-top:2px"></span><div>{t}</div></div>'

BODY = WG + f"""
<div class="abs z" style="left:96px;top:190px;width:888px"><div class="eb">Info sekolah · Kota Yogyakarta</div>
<h1 class="T" style="font-size:88px;font-weight:800;margin-top:16px">ASAS Semester 1<br><em>mulai besok.</em></h1></div>
<div class="wg abs z" style="left:72px;width:620px;top:500px;padding:30px 30px 26px">
  <div class="wg-k" style="margin-bottom:18px"><span class="wg-dot" style="background:#F39A1E"></span>Desember 2026</div>
  <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px">{head}{grid}</div>
</div>
<div class="wg abs z" style="left:716px;right:72px;top:500px;padding:28px 26px;display:flex;flex-direction:column;gap:18px">
  <div class="wg-k">Keterangan</div>
  {leg('#F39A1E', 'ASAS<br><span style="font:500 19px Inter;color:#6E6E73">2–4 &amp; 7–9 Des</span>')}
  {leg('#E3F0FA', 'Porsenitas &amp; kegiatan<br><span style="font:500 19px Inter;color:#6E6E73">10–17 Des</span>')}
  {leg('#2EB872', 'Rapor<br><span style="font:500 19px Inter;color:#6E6E73">18 Des</span>')}
  {leg('#F1EDE6', 'Libur semester<br><span style="font:500 19px Inter;color:#6E6E73">21–31 Des</span>')}
</div>
<div class="wg abs z" style="left:72px;right:72px;top:1070px;padding:22px 30px;display:flex;align-items:center;gap:24px">
  <b class="num" style="font-size:44px;color:#F39A1E;white-space:nowrap">SD &amp; SMP</b>
  <div style="font:600 22px/1.4 Inter;color:#6E6E73">Kalender Dindikpora Kota Yogyakarta 2026/2027. Untuk SD, tanggal ASAS tercantum untuk kelas VI. Jadwal tiap sekolah bisa berbeda, cek pengumuman sekolah.</div>
</div>
<div class="abs z" style="left:96px;top:1250px;font:700 30px/1.2 'Inter Tight';color:#fff">Semangat ASAS, pejuang kecil! ✨</div>
{P('weker', 880, 1200, 130, jam=(7, 0), rot=10, z=12)}{P('pensil', 610, 1262, 240, rot=-8, z=12)}"""

CAPTION = """ASAS Semester 1 mulai besok! 📅

Menurut kalender pendidikan Dindikpora Kota Yogyakarta 2026/2027:
📝 ASAS: 2–4 dan 7–9 Desember 2026
🎨 Porsenitas & kegiatan sekolah: 10–11 dan 14–17 Desember
📘 Penerimaan rapor: 18 Desember
🏖️ Libur semester: 21–31 Desember

Untuk SD, tanggal ASAS di kalender tercantum untuk kelas VI. Jadwal tiap sekolah bisa sedikit berbeda, jadi cek juga pengumuman dari sekolah si kecil ya.

Semangat menemani si kecil belajar minggu ini 💪 Simpan post ini sebagai pengingat 📌

📲 Butuh teman belajar jelang ujian? Konsultasi WhatsApp 0857-2926-9143 (link di bio)
📍 Les privat ke rumah: Kota Jogja dan sekitarnya · 💻 Di luar Jogja? Bisa online

Sumber: Lampiran Kalender Pendidikan TA 2026/2027 SD & SMP, Dinas Pendidikan, Pemuda, dan Olahraga Kota Yogyakarta.

#PrestamaEducation #ASAS #InfoSekolahJogja #LesPrivatJogja"""

POSTS = [dict(kind='image', slug='ASAS Semester 1', boards=[('ASAS-0112', page('ASAS Semester 1 Kota Yogyakarta', 'B', BODY, bg='kelas', foot=False))], caption=CAPTION)]
