"""Post feed 4-10 Januari 2027 (9 post, 15 gambar). python3 minggu5.py -> hasil-minggu5/*.jpg, caption-dan-jadwal.md, 00-grid.jpg
Adegan: rig3d/minggu5.py. Layout: gaya v2 dari build.py."""
import json, os
from build import CSS, D, bg, judul, page, render, teduh
O = f'{D}/hasil-minggu5'; os.makedirs(O, exist_ok=True)
A = lambda n: 'm5-' + n
kartu = lambda x, y, w, isi, pad='30px 38px', extra='': f'<div class="kartu abs z" style="left:{x}px;top:{y}px;width:{w}px;padding:{pad};{extra}">{isi}</div>'
bawah = lambda b, isi, pad='30px 38px': f'<div class="kartu abs z" style="left:64px;right:64px;bottom:{b}px;padding:{pad}">{isi}</div>'
geser = lambda t, c, y=1262: f'<div class="abs z" style="left:96px;top:{y}px;font:600 34px/1 Inter Tight;color:{c}">{t}</div>'
terang = teduh('rgba(253,250,244,.9)', 500)
B = {}

B['01'] = [page('O', bg(A('halo')) + judul('Minggu pertama sekolah', 'Halo,<br><em>semester dua.</em>', size=112), foot=False)]

pin = lambda i, j, tips, tanya: page('C', bg(A(f'peta{i}')) + terang + judul(f'Pin {i} dari 3', j, size=98) + bawah(64, f'<div style="font:500 34px/1.38 Inter;color:#3A3A3F">{tips}</div><div style="font:700 38px/1.28 Inter Tight;color:#1F7FC4;margin-top:14px">{tanya}</div>'), pg=f'{i+1}/4', foot=False)
B['02'] = [page('C', bg(A('peta0')) + terang + judul('Untuk orang tua', 'Rapor kemarin,<br><em>jadikan peta.</em>', size=112) + f'<div class="abs z" style="left:96px;right:96px;top:1136px;font:600 44px/1.3 Inter Tight;color:#1D1D1F">Tiga hal yang bisa dicari bareng anak<br><span style="color:#6E6E73;font-weight:500">buat memulai semester dua.</span></div>', pg='1/4', foot=False),
    pin(1, 'Yang <em>sudah kuat.</em>', 'Cari mapel yang nilainya paling stabil.', '“Apa yang bikin kamu suka pelajaran ini?”'),
    pin(2, 'Yang <em>mulai naik.</em>', 'Naik sedikit pun layak dirayakan.', '“Waktu itu kamu belajarnya gimana?”'),
    pin(3, 'Yang <em>mau ditemani.</em>', 'Pilih satu mapel dulu, sisanya menyusul.', '“Bagian mana yang mau kita kerjakan bareng?”')]

ops = ''.join(f'<div class="kartu" style="padding:22px 0;display:flex;flex-direction:column;align-items:center;gap:8px;border-radius:22px"><b style="font:700 28px/1 Inter Tight;color:#C96F00">{a}</b><b style="font:800 54px/1 Inter Tight;color:#0F4E86">{b}</b></div>' for a, b in [('A', 15), ('B', 16), ('C', 18), ('D', 20)])
B['03'] = [page('B', bg(A('kubus-soal')) + judul('Tantangan Matematika SD', 'Ada berapa<br><em>kubus?</em>', size=124) +
    f'<div class="abs z" style="left:64px;right:64px;top:1096px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px">{ops}</div><div class="abs z" style="left:64px;right:64px;top:1262px;display:flex;justify-content:space-between;font:600 30px/1 Inter Tight;color:#fff"><span>Lapisan bawah terisi penuh, ya</span><span>Pembahasan besok 18.30</span></div>', foot=False)]

tg = lambda a, b: f'<div><div style="font:500 28px/1.25 Inter;color:#55555B">{a}</div><b style="display:block;font:800 42px/1.2 Inter Tight;color:#0F4E86;margin-top:4px">{b}</b></div>'
B['04'] = [page('C', bg(A('kalender')) + terang + judul('Info untuk SD dan SMP', 'Pendaftaran TKA<br><em>dibuka hari ini.</em>', size=98) +
    bawah(92, '<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 36px">' + tg('Pendaftaran', '6 Jan – 7 Feb') + tg('Simulasi', '1 – 4 Feb') + tg('Ujian SMP/MTs', '29 Mar – 1 Apr') + tg('Ujian SD/MI', '5 – 8 Apr') + '</div>', '28px 38px') +
    '<div class="abs z" style="left:0;right:0;bottom:44px;text-align:center;font:500 25px/1 Inter;color:#55555B">Jadwal 2027 dari Kemendikdasmen. Tanyakan caranya ke sekolah, ya.</div>', foot=False)]

pt = lambda n: json.load(open(f'{D}/aset3d/m5-{n}.json')); uk = lambda x, y, t: f'<div class="uk" style="left:{x}px;top:{y}px;transform:translate(0,-50%);font-size:42px;padding:14px 22px;white-space:nowrap">{t}</div>'
L, R = pt('kubus-lapis'), pt('kubus-atas')
hasil = lambda a, c: bawah(64, f'<div style="display:flex;justify-content:space-between;align-items:center"><b style="font:800 62px/1 Inter Tight;color:#0F4E86">{a}</b><span style="font:500 30px/1.3 Inter;color:#55555B;text-align:right">{c}</span></div>')
B['05'] = [page('O', bg(A('kubus-buka')) + judul('Pembahasan tantangan', 'Ada berapa<br><em>kubus?</em>', size=124) + bawah(64, '<b style="font:700 42px/1.25 Inter Tight;color:#1D1D1F">Ada dua cara menghitungnya.</b> <span style="font:500 42px/1.25 Inter Tight;color:#55555B">Geser, yuk →</span>'), pg='1/4', foot=False),
    page('O', bg(A('kubus-lapis')) + judul('Cara 1', 'Hitung <em>per lapis.</em>', size=108) + uk(L['L2'][0] + 60, L['L2'][1], '3 kubus') + uk(L['L1'][0] + 60, L['L1'][1], '6 kubus') + uk(L['L0'][0] + 84, L['L0'][1] - 30, '9 kubus') + hasil('9 + 6 + 3 = 18', 'Mulai dari<br>lapisan bawah'), pg='2/4', foot=False),
    page('O', bg(A('kubus-atas')) + judul('Cara 2', 'Lihat <em>dari atas.</em>', size=108) + ''.join(uk(890, R[f'B{i}'][1], f'= {n}') for i, n in enumerate((8, 6, 4))) + hasil('8 + 6 + 4 = 18', 'Angka = tinggi<br>tiap tumpukan'), pg='3/4', foot=False),
    page('O', bg(A('kubus-jawab')) + judul('Jawabannya C', '<em>18 kubus.</em>', size=152) + bawah(64, '<b style="font:700 38px/1.3 Inter Tight;color:#1F7FC4">Trik cepat</b><div style="font:600 38px/1.32 Inter Tight;color:#1D1D1F;margin-top:6px">Tulis tinggi tiap tumpukan dari atas, lalu jumlahkan semuanya.</div>'), pg='4/4', foot=False)]

lk = lambda n, t: f'<div style="display:flex;gap:18px;align-items:center"><b style="font:800 64px/1 Inter Tight;color:#F39A1E">{n}</b><span style="font:600 31px/1.22 Inter Tight;color:#1D1D1F">{t}</span></div>'
B['06'] = [page('C', bg(A('jejak')) + terang + judul('Coba di rumah', 'Kamarmu<br>berapa <em>langkah?</em>', size=98) + bawah(64, '<div style="display:grid;grid-template-columns:.8fr 1.1fr 1fr;gap:26px">' + lk(1, 'Tebak<br>dulu') + lk(2, 'Ukur pakai<br>langkah kaki') + lk(3, 'Cek pakai<br>meteran') + '</div>', '32px 36px'), foot=False)]

NP = [('Mama', 'Merkurius'), ('Vina', 'Venus'), ('Bawa', 'Bumi'), ('Mangga', 'Mars'), ('Jeruk', 'Jupiter'), ('Semangka', 'Saturnus'), ('Untuk', 'Uranus'), ('Nenek', 'Neptunus')]
lab = ''.join(f'<div class="abs z" style="left:{165 + 250 * (i % 4) - 125}px;top:{(738, 1128)[i // 4]}px;width:250px;text-align:center"><b style="font:800 44px/1.1 Inter Tight;color:#fff"><span style="color:#FFB547">{a[0]}</span>{a[1:]}</b><div style="font:500 29px/1.3 Inter;color:#D5E6F5">{b}</div></div>' for i, (a, b) in enumerate(NP))
B['07'] = [page('B', bg(A('planet')) + judul('IPAS · Urutan dari Matahari', '8 planet,<br><em>satu kalimat.</em>', size=108) + lab + '<div class="abs z" style="left:0;right:0;bottom:52px;text-align:center;font:500 25px/1 Inter;color:#B9D2E8">Ukuran dan jaraknya tidak sesuai skala</div>', foot=False)]

B['08'] = [page('C', f'<div class="tile abs z" style="left:56px;top:156px;width:968px;height:776px"><img src="file://{D}/aset3d/m5-les.png"></div>' + judul('Les privat SD &amp; SMP', 'Satu tentor,<br><em>satu murid.</em>', top=976, size=88, w=540) +
    '<div class="abs z" style="left:610px;top:982px;width:414px;font:500 31px/1.4 Inter;color:#3A3A3F">Ke rumah untuk Kota Jogja dan sekitarnya. Di luar Jogja? Bisa online.<div style="margin-top:26px;font:500 28px/1.2 Inter;color:#55555B">WhatsApp</div><b style="font:800 50px/1.15 Inter Tight;color:#1F7FC4">0857-0226-7143</b></div>', foot=False)]

B['09'] = [page('O', bg(A('lompat')) + judul('Hari Minggu', 'Minggu pertama,<br><em>selesai!</em>', size=104), foot=False)]

POST = [
 ('01', 'Senin 4 Jan', '15.00', 'Halo, semester dua', 'oranye', '''Selamat datang di semester dua! 🎒

Minggu pertama boleh pelan-pelan. Kenalan dulu sama jadwal, buku, dan teman sebangku yang baru.

Apa yang paling kamu tunggu di semester ini? Ceritakan di komentar 👇''', '#PrestamaEducation #SemesterBaru #SemangatBelajar #AnakSD #LesPrivatJogja'),
 ('02', 'Senin 4 Jan', '18.30', 'Rapor kemarin, jadikan peta', 'cream', '''Rapor bisa jadi peta untuk semester dua 🗺️

Buka lagi bareng si kecil, lalu cari tiga pin ini:

📍 Yang sudah kuat: mapel yang nilainya paling stabil
📍 Yang mulai naik: naik sedikit pun layak dirayakan
📍 Yang mau ditemani: pilih satu mapel dulu

Di tiap slide ada satu pertanyaan yang bisa langsung dipakai untuk ngobrol. Simpan buat nanti malam 📌''', '#PrestamaEducation #TipsOrangTua #SemesterBaru #BelajarDiRumah #LesPrivatJogja'),
 ('03', 'Selasa 5 Jan', '12.00', 'Tantangan: ada berapa kubus?', 'biru', '''Ada berapa kubus di tumpukan ini? 🧊

A. 15
B. 16
C. 18
D. 20

Petunjuk: tidak ada kubus yang melayang, jadi bagian bawahnya selalu terisi walaupun tidak kelihatan.

Tulis jawaban dan caramu menghitung di komentar 👇 Pembahasannya besok pukul 18.30.''', '#PrestamaEducation #TantanganMatematika #MatematikaSD #BangunRuang #BelajarSeru'),
 ('04', 'Rabu 6 Jan', '12.00', 'Pendaftaran TKA dibuka', 'cream', '''Pendaftaran TKA SD dan SMP dibuka hari ini 📅

📝 Pendaftaran: 6 Januari – 7 Februari 2027
💻 Simulasi: 1 – 4 Februari 2027
📘 Ujian SMP/MTs: 29 Maret – 1 April 2027
📗 Ujian SD/MI: 5 – 8 April 2027
📊 Pengumuman hasil: 10 Mei 2027

Tanyakan cara daftarnya ke wali kelas atau sekolah si kecil, ya.

Sumber: Pusat Asesmen Pendidikan, Kemendikdasmen (taklimat media 23 Desember 2026, dimuat detikEdu 27 Desember 2026). Jadwal bisa berubah, jadi ikuti info terbaru dari sekolah.

Simpan dan bagikan ke orang tua lain di grup kelas 📌''', '#PrestamaEducation #TKA2027 #TKASD #TKASMP #InfoSekolah'),
 ('05', 'Rabu 6 Jan', '18.30', 'Pembahasan: ada berapa kubus?', 'oranye', '''Jawabannya C, 18 kubus! 🎉

Cara 1, hitung per lapis:
lapisan bawah 9, tengah 6, atas 3. Jadi 9 + 6 + 3 = 18.

Cara 2, lihat dari atas:
tulis tinggi tiap tumpukan, lalu jumlahkan per baris. 8 + 6 + 4 = 18.

Kamu lebih suka cara yang mana? 1 atau 2? 👇''', '#PrestamaEducation #PembahasanSoal #MatematikaSD #BangunRuang #BelajarSeru'),
 ('06', 'Kamis 7 Jan', '18.30', 'Kamarmu berapa langkah?', 'cream', '''Belajar satuan panjang bisa dimulai dari kamar sendiri 👣

1. Tebak dulu, kira-kira berapa langkah dari ujung ke ujung.
2. Ukur pakai langkah kaki, hitung keras-keras.
3. Cek lagi pakai meteran.

Terus coba bareng kakak atau Ayah. Jumlah langkahnya beda, padahal kamarnya sama. Nah, itu sebabnya kita butuh satuan yang sama untuk semua orang, yaitu meter.

Kamarmu berapa langkah? Tulis di komentar 👇''', '#PrestamaEducation #BelajarSambilBermain #SatuanPanjang #MatematikaSD #BelajarDiRumah'),
 ('07', 'Jumat 8 Jan', '12.00', '8 planet, satu kalimat', 'biru', '''Hafal urutan planet pakai satu kalimat 🪐

"Mama Vina Bawa Mangga, Jeruk, Semangka Untuk Nenek."

Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus. Urutannya dari yang paling dekat dengan Matahari.

Coba bikin kalimat versimu sendiri. Yang paling lucu biasanya paling gampang diingat 😄 Tulis di komentar 👇''', '#PrestamaEducation #IPAS #TataSurya #TipsBelajar #AnakSD'),
 ('08', 'Sabtu 9 Jan', '12.00', 'Satu tentor, satu murid', 'cream', '''Satu tentor, satu murid. Belajarnya mengikuti cara si kecil 🤝

Tentor Prestama mendampingi murid SD dan SMP dengan metode yang disesuaikan dengan gaya belajarnya.

🏠 Ke rumah: Kota Jogja dan sekitarnya
💻 Di luar Jogja? Bisa online dari mana saja

Mau ngobrol dulu soal kebutuhan si kecil? WhatsApp 0857-0226-7143, atau klik link di bio.''', '#PrestamaEducation #LesPrivatJogja #LesPrivatSD #LesPrivatSMP #LesOnline'),
 ('09', 'Minggu 10 Jan', '12.00', 'Minggu pertama selesai', 'oranye', '''Minggu pertama semester dua, selesai! 🙌

Kasih tos buat diri sendiri dulu. Hari ini waktunya istirahat dan main.

Satu hal baru yang kamu pelajari minggu ini apa? 👇

Langkah Pasti Menuju Prestasi ✨''', '#PrestamaEducation #SemangatBelajar #SemesterBaru #LangkahPastiMenujuPrestasi'),
]
nama = lambda k, i: f'{k}.jpg' if len(B[k]) == 1 else f'{k}-{i + 1}.jpg'
if __name__ == '__main__':
    render([(h, f'{O}/{nama(k, i)}', 1350, False) for k, S in B.items() for i, h in enumerate(S)])
    sel = ''.join(f'<img src="file://{O}/{nama(p[0], 0)}">' for p in reversed(POST))  # urutan profil IG: terbaru di kiri atas
    render([(f'<!doctype html><body style="margin:0;background:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:1080px">{sel}</div><style>img{{display:block;width:100%}}</style></body>', f'{O}/00-grid.jpg', 1356, False)])
    md = ['# Post feed 4–10 Januari 2027', '', 'Usulan jadwal, belum masuk Repliz. Akun: Instagram @prestamaedu.id saja. Jamnya tidak bentrok dengan enam Reels di minggu yang sama.', '']
    for k, h, j, t, w, c, tag in POST:
        f = [nama(k, i) for i in range(len(B[k]))]; md += [f'## {h} · {j} WIB · {t}', f'{"Carousel " + str(len(f)) + " slide" if len(f) > 1 else "Satu gambar"}, latar {w} · {f[0]}{" sampai " + f[-1] if len(f) > 1 else ""}', '', c, '', tag, '']
    open(f'{O}/caption-dan-jadwal.md', 'w').write('\n'.join(md))
