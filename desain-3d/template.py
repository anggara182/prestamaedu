"""Template konten organik (catatan Angga, 25 Des 2026): belajar, testimoni, konsultasi, prestasi, evaluasi.
python3 template.py -> template/template-<jenis>-<feed|story>-<cream|blue|orange>.png (area foto transparan, tanpa isian),
template/template.json (kotak foto + posisi teks untuk aplikasi foto) dan template/contoh/*.jpg (isian masih [placeholder])."""
import json, os
from build import CSS, D, TOKOH, head, ns, pic, render
WARNA = {'cream': 'C', 'blue': 'B', 'orange': 'O'}
KUAT = {'cream': '#1D1D1F', 'blue': '#FFFFFF', 'orange': '#0B2E52'}; LEMBUT = {'cream': '#55555B', 'blue': '#E3EFF9', 'orange': '#0B2E52'}
KARTU = dict.fromkeys(WARNA, '#1D1D1F'); KARTU2 = dict.fromkeys(WARNA, '#55555B')

def teks(id, label, contoh, x, y, w, size, lh, baris, warna, tebal=700, rata='kiri', min=None):
    return dict(id=id, label=label, contoh=contoh, x=x, y=y, lebar=w, ukuran=size, ukuranMin=min or round(size * .7), tinggiBaris=lh, barisMaks=baris,
                baseline=round(y + (lh - 1.21 * size) / 2 + .96875 * size), tebal=tebal, rata=rata, warna=warna)
def foto(x, y, w, h, r=40, lingkaran=None, ajakan='Taruh foto<br>kegiatan belajar'):
    return dict(x=x, y=y, lebar=w, tinggi=h, sudut=r, lingkaran=lingkaran, ajakan=ajakan)

# ---------- hiasan di atas foto (ikut masuk PNG) ----------
def tokoh(n, kiri, tinggi, H, potong=1.0):
    return f'<img src="{pic(n)}" style="position:absolute;left:{kiri}px;top:{H - tinggi * potong:.0f}px;height:{tinggi}px;filter:drop-shadow(0 18px 30px rgba(10,30,60,.28));z-index:14">'
def kartu(x, y, w, h, r=40, isi='', z=10): return f'<div class="kartu" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;z-index:{z}">{isi}</div>'
def balon(x, y, w, h, ekor, atas=False):  # ekor menunjuk ke foto
    t = f'<svg style="position:absolute;left:{ekor}px;{"top:-54px;transform:scaleY(-1)" if atas else "bottom:-54px"}" width="96" height="58"><path d="M0 0H96C74 8 52 30 26 56C20 60 14 56 16 50C22 30 16 10 0 0Z" fill="#fff"/></svg>'
    return kartu(x, y, w, h, 44, t + '<svg style="position:absolute;left:44px;top:44px" width="104" height="80" viewBox="0 0 104 80"><path d="M46 0C18 8 0 28 0 54C0 70 10 80 24 80C37 80 46 71 46 59C46 47 38 39 27 39H22C24 28 34 18 50 12Z M100 0C72 8 54 28 54 54C54 70 64 80 78 80C91 80 100 71 100 59C100 47 92 39 81 39H76C78 28 88 18 104 12Z" fill="#F39A1E"/></svg>')
def hp(x, y, w, H): return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{H - y + 80}px;border-radius:64px;border:16px solid #0B2E52;box-shadow:0 30px 60px -24px rgba(10,30,60,.5);z-index:9"></div>'
def medali(cx, cy, s):  # aset 1200x1680, 120 px per unit, pusat lubang (600, 1200)
    k = s / 120; return f'<img src="{pic("medali")}" style="position:absolute;left:{cx - 600 * k:.1f}px;top:{cy - 1200 * k:.1f}px;width:{1200 * k:.1f}px;filter:drop-shadow(0 22px 34px rgba(10,30,60,.30));z-index:11">'
def sinar(cx, cy, th): return f'<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 5deg at {cx}px {cy}px,{"rgba(243,154,30,.13)" if th == "cream" else "rgba(255,255,255,.10)"} 0 10deg,transparent 0 20deg);-webkit-mask:radial-gradient(circle at {cx}px {cy}px,#000 30%,transparent 78%)"></div>'
def buku(x, y, w, h, y0, lh, n):  # lembar catatan bergaris, garis pas di bawah tiap baris teks
    g = ''.join(f'<i style="position:absolute;left:44px;right:44px;top:{y0 - y + lh * (i + 1) - 4}px;height:2px;background:#D5E3EE"></i>' for i in range(n))
    c = ''.join(f'<i style="position:absolute;left:{40 + i * (w - 80 - 22) / 9:.0f}px;top:-24px;width:22px;height:54px;border-radius:11px;background:linear-gradient(90deg,#0B2E52,#3D74A8 45%,#0B2E52)"></i><i style="position:absolute;left:{36 + i * (w - 80 - 22) / 9:.0f}px;top:20px;width:30px;height:14px;border-radius:7px;background:#C9D6E2;z-index:-1"></i>' for i in range(10))
    return kartu(x, y, w, h, 32, g + c, 10)
slogan = lambda y, th, rata='left:64px': f'<div style="position:absolute;{rata};top:{y}px;font:600 28px/1 Inter Tight;color:{LEMBUT[th]};z-index:12">Langkah Pasti Menuju Prestasi</div>'
TENGAH = 'left:0;right:0;text-align:center'

# ---------- isi template ----------
def jenis():
    J = {}
    dok = lambda th, H, k, t: tokoh(TOKOH[WARNA[th]][0], k, t, H, .9)
    bel = lambda *a: [teks('keterangan', 'Keterangan', '[Mapel, kelas, rumah atau online]', *a[0], LEMBUT, 500), teks('judul', 'Judul', '[Judul kegiatan belajar]', *a[1], KUAT)]
    J['belajar'] = dict(label='Dokumentasi belajar',
        feed=dict(foto=foto(56, 156, 968, 900), teks=bel((64, 1090, 540, 32, 42, 1), (64, 1142, 540, 56, 62, 2)), hias=lambda th, H: dok(th, H, 610, 520)),
        story=dict(foto=foto(56, 372, 968, 940), teks=bel((64, 1350, 500, 32, 44, 1), (64, 1404, 500, 60, 66, 2)), hias=lambda th, H: dok(th, H, 500, 740)))
    tes = lambda *a: [teks('kutipan', 'Kutipan', '[Tulis kata-kata asli dari wali murid atau murid di sini. Paling enak dibaca kalau dua sampai tiga kalimat.]', *a[0], KARTU), teks('dari', 'Dari siapa', '[Nama panggilan, wali murid atau kelas]', *a[1], 500)]
    aj = 'Taruh foto<br>wali murid<br>atau murid'
    J['testimoni'] = dict(label='Testimoni',
        feed=dict(foto=foto(64, 902, 384, 384, ajakan=aj), teks=tes((108, 306, 864, 70, 82, 6), (488, 1052, 528, 44, 56, 2, KUAT)), hias=lambda th, H: balon(56, 156, 968, 680, 150) + slogan(1246, th, 'left:488px')),
        story=dict(foto=foto(56, 372, 968, 590, ajakan=aj), teks=tes((108, 1166, 864, 56, 66, 5), (108, 1520, 864, 36, 46, 1, KARTU2)), hias=lambda th, H: balon(56, 1030, 968, 566, 150, True) + slogan(1660, th)))
    kon = lambda *a: [teks('judul', 'Judul', 'Ngobrol bareng Minpres', *a[0], KUAT), teks('keterangan', 'Keterangan', '[Topik yang dikonsultasikan wali murid]', *a[1], LEMBUT, 500)]
    aj = 'Taruh screenshot chat.<br>Tutup nama dan nomor<br>wali murid.'
    J['konsultasi'] = dict(label='Konsultasi dengan Minpres',
        feed=dict(foto=foto(80, 386, 628, 964, 48, ajakan=aj), teks=kon((64, 152, 952, 80, 88, 1), (64, 248, 952, 36, 46, 2)), hias=lambda th, H: hp(64, 370, 660, H) + tokoh('minpres', 690, 540, H, .96)),
        story=dict(foto=foto(80, 616, 668, 1304, 48, ajakan=aj), teks=kon((64, 358, 952, 84, 92, 1), (64, 460, 952, 38, 48, 2)), hias=lambda th, H: hp(64, 600, 700, H) + tokoh('minpres', 676, 560, H, .96)))
    pre = lambda capai, *a: [teks('nama', 'Nama siswa', '[Nama siswa]', *a[0], KARTU, rata='tengah'), teks('pencapaian', 'Pencapaian', capai, *a[1], KUAT, rata='tengah', min=72), teks('keterangan', 'Keterangan', '[Ulangan, ujian, atau lombanya, dan tingkatnya]', *a[2], LEMBUT, 500, 'tengah')]
    lingk = lambda cx, cy, s: foto(round(cx - 3.2 * s), round(cy - 3.2 * s), round(6.4 * s), round(6.4 * s), 0, [cx, cy, round(3.2 * s)], 'Taruh foto<br>siswa')
    J['prestasi'] = dict(label='Prestasi siswa',
        feed=dict(foto=lingk(540, 545, 100), teks=pre('[Nilai 100]', (540, 890, 560, 48, 60, 1), (540, 1000, 952, 124, 132, 1), (540, 1146, 860, 36, 46, 2)), hias=lambda th, H: medali(540, 545, 100) + kartu(230, 872, 620, 96, 28, z=12) + slogan(1276, th, TENGAH), latar=lambda th: sinar(540, 545, th)),
        story=dict(foto=lingk(540, 800, 115), teks=pre('[Juara 1]', (540, 1204, 600, 54, 66, 1), (540, 1322, 952, 146, 154, 1), (540, 1488, 860, 38, 48, 2)), hias=lambda th, H: medali(540, 800, 115) + kartu(200, 1184, 680, 106, 30, z=12) + slogan(1660, th, TENGAH), latar=lambda th: sinar(540, 800, th)))
    eva = lambda *a: [teks('judul', 'Judul', '[Hasil belajar bulan ini]', *a[0], KUAT), teks('catatan', 'Catatan', '[Hasil belajar, masukan orang tua, atau kesan murid]', *a[1], KARTU, 500)]
    aj = 'Taruh foto diskusi<br>atau hasil belajar'
    J['evaluasi'] = dict(label='Hasil dan evaluasi belajar',
        feed=dict(foto=foto(56, 262, 968, 574, ajakan=aj), teks=eva((64, 150, 952, 74, 84, 1), (100, 862, 540, 38, 58, 7)), hias=lambda th, H: buku(56, 800, 628, 500, 862, 58, 7) + tokoh('evaluasi', 566, 660, H, .93)),
        story=dict(foto=foto(56, 480, 968, 636, ajakan=aj), teks=eva((64, 358, 952, 80, 90, 1), (100, 1144, 560, 42, 62, 7)), hias=lambda th, H: buku(56, 1070, 648, 540, 1144, 62, 7) + tokoh('evaluasi', 440, 860, H, .93) + slogan(1660, th)))
    return J

def halaman(b, mode, th, isi):
    H = 1920 if mode == 'story' else 1350; f = b['foto']; x, y, w, h, r = f['x'], f['y'], f['lebar'], f['tinggi'], f['sudut']; c = f['lingkaran']
    if c: L = f'M{c[0] - c[2]} {c[1]}A{c[2]} {c[2]} 0 1 0 {c[0] + c[2]} {c[1]}A{c[2]} {c[2]} 0 1 0 {c[0] - c[2]} {c[1]}Z'
    else: b2 = 0 if y + h >= H else r; L = f'M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-b2}A{b2} {b2} 0 0 1 {x+w-b2} {y+h}H{x+b2}A{b2} {b2} 0 0 1 {x} {y+h-b2}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z'  # foto yang keluar kanvas: sudut bawah lurus
    kls = ns['THEME'][WARNA[th]]
    o = f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{"50%" if c else f"{r}px {r}px {0 if y + h >= H else r}px {0 if y + h >= H else r}px"};background:#D5E3EE;display:grid;place-items:center;font:600 40px/1.3 Inter Tight;color:#476783;text-align:center">{f["ajakan"]}</div>' if isi else ''
    o += f'<div class="slide {kls} {"st" if mode == "story" else ""}" style="position:absolute;inset:0;clip-path:path(evenodd,\'M0 0H1080V{H}H0Z {L}\')">{b.get("latar", lambda t: "")(th)}</div>'
    o += head(WARNA[th]).replace('class="hd"', f'class="hd" style="top:{264 if mode == "story" else 58}px;left:64px;right:auto"') + b['hias'](th, H)
    for t in b['teks'] if isi else []:
        kiri = t['x'] - t['lebar'] / 2 if t['rata'] == 'tengah' else t['x']
        o += f'<div class="isi" data-maks="{t["barisMaks"]}" style="position:absolute;left:{kiri}px;top:{t["y"]}px;width:{t["lebar"]}px;font:{t["tebal"]} {t["ukuran"]}px/{t["tinggiBaris"]}px Inter Tight;color:{t["warna"][th]};text-align:{"center" if t["rata"] == "tengah" else "left"};z-index:16">{t["contoh"]}</div>'
    return f'<!doctype html><meta charset="utf-8">{CSS}<body style="background:transparent"><div id="f" style="position:relative;width:1080px;height:{H}px;overflow:hidden" class="{kls}">{o}</div><style>#f{{background:none!important}}</style></body>'

if __name__ == '__main__':
    import sys
    J = jenis(); T = f'{D}/template'; os.makedirs(f'{T}/contoh', exist_ok=True); jobs = []; warna_contoh = {'belajar': 'cream', 'testimoni': 'blue', 'konsultasi': 'cream', 'prestasi': 'blue', 'evaluasi': 'orange'}
    for n, j in J.items():
        for mode, H in (('feed', 1350), ('story', 1920)):
            jobs.append((halaman(j[mode], mode, warna_contoh[n], True), f'{T}/contoh/{n}-{mode}.jpg', H, False))
            if 'contoh' not in sys.argv: jobs += [(halaman(j[mode], mode, th, False), f'{T}/template-{n}-{mode}-{th}.png', H, True) for th in WARNA]
    render(jobs)
    kolom = ''.join(f'<div><b>{j["label"]}</b><img src="contoh/{n}-feed.jpg"><img src="contoh/{n}-story.jpg"></div>' for n, j in J.items())
    render([(f'<!doctype html><meta charset="utf-8">{CSS}<base href="file://{T}/"><style>body{{background:#E9E4DA;width:1080px}}#g{{display:grid;grid-template-columns:repeat(5,1fr);gap:36px;padding:48px;width:2160px;transform:scale(.5);transform-origin:0 0}}#g b{{display:block;font:700 34px/1.15 Inter Tight;color:#1D1D1F;height:88px}}#g img{{display:block;width:100%;margin-bottom:36px;border-radius:14px}}</style><body><div id="g">{kolom}</div></body>', f'{T}/contoh/00-semua-template.jpg', 680, False)], skala=2)
    bersih = lambda b: dict(foto={k: v for k, v in b['foto'].items() if k != 'ajakan' and v is not None}, teks=b['teks'])
    json.dump(dict(satuan='piksel', font='Inter Tight', berkas='template-{jenis}-{mode}-{warna}.png', catatan='y = tepi atas kotak baris pertama; baseline = garis dasar baris pertama; x = titik tengah kalau rata "tengah". Kecilkan font sampai ukuranMin kalau teks melebihi barisMaks.',
        ukuran=dict(feed=[1080, 1350], story=[1080, 1920]), template={n: dict(label=j['label'], feed=bersih(j['feed']), story=bersih(j['story'])) for n, j in J.items()}), open(f'{T}/template.json', 'w'), ensure_ascii=False, indent=1)
