"""Minggu 3 (29 Nov 15.00 – 6 Des 2026), tema: membaca & memahami soal. Disetujui adrian 22 Nov (rencana umum)."""
from feedgen import board
WA = "📲 Konsultasi & pendaftaran: WhatsApp 0857-0226-7143 (link di bio)"
AREA = "📍 Les privat ke rumah: Kota Jogja dan sekitarnya\n💻 Di luar Jogja? Bisa les privat online dari mana saja"
COLORS = "OBCB"  # urutan warna grid: tiap post beda dengan sebelumnya dan dengan 3 post sebelumnya
POSTS = []  # dict(when, slug, kind, boards=[(nama, html)] | reel info, caption)
_ci = [0]
def col():
    c = COLORS[_ci[0] % 4]; _ci[0] += 1; return c

def single(when, slug, caption, tags, **kw):
    th = col(); name = 'W3-' + when[5:10].replace('-', '') + when[11:13]
    POSTS.append(dict(when=when, slug=slug, kind='image', boards=[(name, board(slug, th, **kw))], caption=caption.strip() + '\n\n' + tags, th=th))

def carousel(when, slug, caption, tags, slides, motion=True):
    th = col(); base = 'W3-' + when[5:10].replace('-', '') + when[11:13]; n = len(slides)
    bs = [(f'{base}-{i+1}', board(f'{slug} {i+1}/{n}', th, pg=f'{i+1} / {n}', **sl)) for i, sl in enumerate(slides)]
    POSTS.append(dict(when=when, slug=slug, kind='carousel', boards=bs, caption=caption.strip() + '\n\n' + tags, th=th, motion=motion))

def reel(when, slug, video, cover, caption, tags):
    POSTS.append(dict(when=when, slug=slug, kind='reel', video=video, cover=cover, caption=caption.strip() + '\n\n' + tags))

FOLLOW = "follow @prestamaedu.id biar nggak ketinggalan"

single("2026-11-29T15:00", "Tanya bagian yang bikin bingung", """Daripada bertanya "udah paham belum?", coba tanya "bagian mana yang bikin bingung?"

Pertanyaan yang lebih spesifik membantu anak menunjuk kesulitannya, dan Bunda/Ayah jadi tahu harus mulai menjelaskan dari mana.

Pernah coba? Ceritakan di komentar 👇""", "#PrestamaEducation #TipsNgajar #TipsOrangTua #LesPrivatJogja",
       pg="Tips ngajar", head="Tanya *bagian mana* yang bikin bingung.", sub="Lebih jelas daripada “udah paham belum?”", fig="w3-laila-tunjuk", bg="kelas", hsize=92)
single("2026-11-29T18:30", "Satu halaman hari ini", """Satu halaman hari ini lebih baik daripada nol.

Kemajuan kecil yang dilakukan rutin bikin anak merasa "aku bisa", dan rasa itu yang membuatnya mau lanjut besok.

Semangat belajar untuk si kecil minggu depan ✨""", "#PrestamaEducation #SemangatBelajar #LangkahPastiMenujuPrestasi",
       pg="Semangat belajar", head="Satu halaman hari ini, *lebih baik* dari nol.", sub="Kemajuan kecil yang rutin bikin anak percaya diri.", fig="w3-tari-sorak", bg="kamar", hsize=92)

reel("2026-11-30T12:00", "🎬 Tips Ngajar #2", "tips-ngajar-02", "cover-tn02", """Anak susah diajak membaca? Bisa jadi bukan malas 👇

1. Mulai dari bacaan yang ia suka.
2. Baca bergantian, satu paragraf Bunda, satu paragraf anak.
3. Ajak menceritakan ulang bagian paling seru.

Simpan buat nemenin belajar nanti, dan """ + FOLLOW + " tips ngajar lainnya.", "#TipsNgajar #GemarMembaca #PrestamaEducation")
single("2026-11-30T15:00", "Baca bareng 10 menit", """Baca bareng 10 menit sebelum tidur.

Nggak perlu lama. Yang penting rutin dan menyenangkan, supaya membaca terasa seperti waktu santai bersama, bukan tugas.

Si kecil biasanya pilih buku apa sebelum tidur? 👇""", "#PrestamaEducation #GemarMembaca #TipsOrangTua #LesPrivatJogja",
       pg="Tips membaca", head="Baca bareng *10 menit* sebelum tidur.", sub="Rutinitas kecil, kebiasaan membaca tumbuh.", fig="w3-nisa-buku", bg="kamar")
carousel("2026-11-30T18:30", "4 langkah baca soal cerita", """Soal cerita sering terasa sulit karena langsung dihitung sebelum dipahami.

Coba 4 langkah ini bersama si kecil: baca sampai selesai, tandai angka dan kata kuncinya, gambar ceritanya, baru hitung lalu cek lagi.

Simpan post ini untuk latihan di rumah 📌""", "#PrestamaEducation #SoalCerita #TipsBelajar #LesPrivatSD", [
    dict(head="Baca soal cerita dalam *4 langkah*.", sub="Pahami dulu, baru hitung.", fig="w3-nisa-mikir", bg="kelas"),
    dict(num="01", head="Baca *pelan-pelan* sampai selesai.", sub="Jangan berhenti di angka pertama.", fig="w3-nisa-buku", bg="kelas", hsize=84),
    dict(num="02", head="Tandai *angka* dan kata kuncinya.", sub="Misalnya “sisa”, “masing-masing”, “semuanya”.", fig="w3-dimas-mikir", bg="kelas", hsize=84),
    dict(num="03", head="*Gambar* ceritanya.", sub="Kotak, titik, atau garis sederhana sudah cukup.", fig="w3-tari-senyum", bg="kelas", hsize=84),
    dict(num="04", head="Baru *hitung*, lalu cek lagi.", sub="Apakah jawabannya masuk akal dengan ceritanya?", fig="w3-tari-sorak", bg="kelas", hsize=84),
])
single("2026-12-01T12:00", "Puji usahanya", """Puji usahanya, bukan cuma nilainya.

Kalimat seperti "Kamu sabar banget ngerjainnya" atau "Kamu nggak nyerah walau soalnya susah" membuat anak mau mencoba lagi, apa pun hasilnya.

Kalimat pujian favorit Bunda/Ayah apa? 👇""", "#PrestamaEducation #TipsOrangTua #ParentingBelajar #LesPrivatJogja",
       pg="Tips ngajar", head="Puji *usahanya*, bukan cuma nilainya.", sub="“Kamu sabar banget ngerjainnya” bikin anak mau mencoba lagi.", fig="w3-dinda-lambai", bg="ruangtamu")
carousel("2026-12-01T15:00", "5 kebiasaan kecil biar anak suka membaca", """Suka membaca itu tumbuh dari kebiasaan kecil di rumah.

Geser untuk 5 kebiasaan yang bisa langsung dicoba minggu ini. Simpan dan bagikan ke sesama orang tua 📌""", "#PrestamaEducation #GemarMembaca #TipsOrangTua #LesPrivatSD", [
    dict(head="5 kebiasaan kecil biar anak *suka membaca*.", fig="w3-aisyah-buku", bg="kamar", hsize=88),
    dict(num="01", head="Pilih buku sesuai *minatnya*.", sub="Hewan, bola, atau komik, semuanya boleh.", fig="w3-dimas-mikir", bg="kamar", hsize=84),
    dict(num="02", head="Baca *bersama*.", sub="Bergantian satu paragraf, terasa lebih ringan.", fig="w3-nisa-buku", bg="kamar", hsize=84),
    dict(num="03", head="Sediakan *sudut baca*.", sub="Tempat yang terang dan nyaman.", fig="w3-salma-buku", bg="kamar", hsize=84),
    dict(num="04", head="Simpan HP saat *jam baca*.", sub="Biar fokus ke ceritanya.", fig="w3-bayu-senyum", bg="kamar", hsize=84),
    dict(num="05", head="Tanyakan *isi bacaannya*.", sub="“Bagian paling seru yang mana?”", fig="w3-aisyah-dengar", bg="kamar", hsize=84),
])
single("2026-12-01T18:30", "Kuis bacaan favorit", """Si kecil paling suka baca apa?

1. Komik
2. Dongeng
3. Ensiklopedia
4. Majalah anak

Tulis nomornya di komentar 👇 Bacaan apa pun bisa jadi pintu masuk kebiasaan membaca.""", "#PrestamaEducation #GemarMembaca #KuisOrangTua #LesPrivatJogja",
       pg="Kuis", head="Si kecil paling suka *baca apa?*", items=["Komik", "Dongeng", "Ensiklopedia", "Majalah anak"], fig="w3-dimas-mikir", bg="kamar", hsize=92)
single("2026-12-02T12:00", "Jeda 5 menit", """Jeda 5 menit setiap 25 menit belajar.

Minum, peregangan, lalu lanjut lagi. Jeda singkat yang teratur membantu anak tetap segar dan fokus lebih lama.

Simpan sebagai pengingat jadwal belajar 📌""", "#PrestamaEducation #TipsBelajar #BelajarRutin #LesPrivatJogja",
       pg="Tips belajar", head="Jeda *5 menit* tiap 25 menit belajar.", sub="Otak segar lagi, fokus lebih lama.", fig="w3-fajar-santai", bg="kamar")
single("2026-12-02T15:00", "Tantangan #4", """Tantangan Bahasa Indonesia untuk persiapan TKA SD 🧠

Baca kalimatnya baik-baik, lalu tulis jawabanmu (A, B, C, atau D) di kolom komentar.

Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #TKA2027 #LatihanSoal",
       pg="Tantangan Prestama #4", head="Apa arti *kata ini?*", fig="w3-zahra-kaget", bg="kelas", figh=420, figx=690, figtop=110, hsize=84, foot=False,
       extra='''<div class="glassl abs z" style="left:72px;right:72px;top:560px;padding:40px 44px;color:#1D1D1F">
<div style="font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:#C96F00;margin-bottom:16px">Bahasa Indonesia SD · Arti kata</div>
<p style="font:400 31px/1.55 Inter;padding:22px 26px;background:#FBF8F3;border-radius:20px;margin-bottom:24px">Meskipun hujan deras, Bima tetap berangkat ke sekolah. Ia <b>gigih</b> karena tidak mau ketinggalan ujian.</p>
<p style="font:700 34px/1.3 'Inter Tight';letter-spacing:-.02em;margin-bottom:18px">Kata <b>gigih</b> paling tepat berarti …</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font:600 29px/1.2 'Inter Tight'">
<div style="padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;background:#fff"><b style="color:#1F7FC4">A</b>&nbsp; malas</div><div style="padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;background:#fff"><b style="color:#1F7FC4">B</b>&nbsp; pantang menyerah</div>
<div style="padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;background:#fff"><b style="color:#1F7FC4">C</b>&nbsp; terburu-buru</div><div style="padding:16px 20px;border:1.5px solid #E9E2D6;border-radius:18px;background:#fff"><b style="color:#1F7FC4">D</b>&nbsp; sedih</div></div></div>
<div class="abs z" style="left:96px;right:96px;top:1200px;display:flex;justify-content:space-between;align-items:center;font:700 30px 'Inter Tight'"><span>Tulis jawabanmu di komentar \U0001F447</span><span style="padding:12px 22px;border-radius:999px;background:rgba(255,255,255,.92);color:#0F4E86;font-size:24px">Pembahasan: Reels besok</span></div>''')
carousel("2026-12-02T18:30", "Mitos: harus hafal semua rumus", """"Anak harus hafal semua rumus." Mitos!

Rumus lebih mudah diingat kalau anak paham dari mana asalnya. Misalnya luas persegi panjang = panjang × lebar, karena menghitung banyaknya kotak satuan di dalamnya.

Pernah dengar mitos belajar lainnya? Tulis di komentar 👇""", "#PrestamaEducation #MitosFakta #TipsBelajar #LesPrivatSD", [
    dict(head="“Anak harus *hafal* semua rumus.”", sub="Banyak orang tua masih berpikir begitu. Benarkah?", fig="w3-dimas-mikir", bg="kelas", hsize=88),
    dict(head="Pahami *asal rumusnya* dulu.", sub="Luas persegi panjang = panjang × lebar, karena kita menghitung banyaknya kotak satuan di dalamnya.", fig="w3-fajar-tunjuk", bg="kelas", hsize=88),
])
reel("2026-12-03T12:00", "🎬 Bahas Soal #4", "bahas-soal-04", "cover-bs04", """Arti kata sulit harus dicari di kamus? Belum tentu! 👀
Ini pembahasan Tantangan #4: cari petunjuk di sekitar kata, lalu coba ganti dengan pilihan jawaban.

Jawabanmu kemarin bener nggak? Simpan buat latihan TKA, dan """ + FOLLOW + " materi lainnya.", "#BahasSoal #TKA2027 #LesPrivatSD")
single("2026-12-03T15:00", "Tidur cukup", """Anak usia 6–12 tahun dianjurkan tidur 9–12 jam setiap hari.

Tidur yang cukup membantu konsentrasi dan daya ingat, jadi belajar besok lebih mudah masuk.

Sumber: American Academy of Sleep Medicine (2016), dikutip CDC.""", "#PrestamaEducation #TipsBelajar #TipsOrangTua #LesPrivatJogja",
       pg="Info kesehatan belajar", head="Anak 6–12 tahun butuh *9–12 jam* tidur.", sub="Tidur cukup membantu konsentrasi dan daya ingat.", fig="w3-tari-senyum", bg="kamar", hsize=76,
       box="Sumber: American Academy of Sleep Medicine (2016), dikutip CDC.")
single("2026-12-03T18:30", "Les privat SMP", """Les privat SMP bersama Prestama Education.

Satu tentor fokus pada satu murid, dengan cara belajar yang disesuaikan gaya belajarnya.

""" + WA + "\n" + AREA, "#PrestamaEducation #LesPrivatSMP #LesPrivatJogja #LesPrivatOnline",
       pg="Les privat SMP", head="Les privat SMP, *satu tentor* satu murid.", sub="Datang ke rumah di Jogja, atau online dari luar Jogja.", fig="w3-salma-buku", bg="kelas", box="Konsultasi WhatsApp 0857-0226-7143")
single("2026-12-04T12:00", "Menceritakan ulang", """Ajak anak menceritakan ulang bacaannya.

Kalau ia bisa menceritakan dengan kata-katanya sendiri, berarti ia benar-benar paham. Kalau belum, baca lagi bagian yang terlewat bersama-sama.

Simpan tips ini 📌""", "#PrestamaEducation #GemarMembaca #TipsNgajar #LesPrivatJogja",
       pg="Tips membaca", head="Ajak anak *menceritakan ulang* bacaannya.", sub="Kalau bisa menceritakan, berarti ia paham.", fig="w3-zahra-lambai", bg="ruangtamu", hsize=88)
single("2026-12-04T15:00", "3 kata baru", """Tulis 3 kata baru dari bacaan hari ini.

Cari artinya bersama, lalu coba pakai dalam kalimat. Kosakata yang bertambah sedikit demi sedikit membantu anak memahami soal cerita dan teks bacaan.

Kata baru apa yang si kecil temukan minggu ini? 👇""", "#PrestamaEducation #GemarMembaca #TipsBelajar #LesPrivatSD",
       pg="Tips membaca", head="Tulis *3 kata baru* dari bacaan hari ini.", sub="Cari artinya, lalu pakai dalam kalimat.", fig="w3-aisyah-buku", bg="kamar", hsize=88)
carousel("2026-12-04T18:30", "Kisi-kisi TKA SMP", """Kisi-kisi TKA SMP: apa saja yang diuji?

Matematika: bilangan, aljabar, geometri dan pengukuran, serta data dan peluang.
Bahasa Indonesia: fokus pada kemampuan membaca.

Simpan sebagai panduan belajar 📌

Acuan: kerangka asesmen TKA SMP 2026 (Pusmendik Kemendikdasmen). Pantau pembaruan resmi untuk TKA 2027.""", "#PrestamaEducation #TKA2027 #TKASMP #LesPrivatSMP", [
    dict(head="Kisi-kisi TKA SMP: *apa yang diuji?*", sub="Dua mata uji wajib: Matematika dan Bahasa Indonesia.", fig="w3-fajar-tunjuk", bg="kelas", hsize=76),
    dict(head="*Matematika*", items=["Bilangan", "Aljabar", "Geometri dan pengukuran", "Data dan peluang"], fig="w3-fajar-santai", bg="kelas", hsize=96),
    dict(head="*Bahasa Indonesia*", sub="Fokus pada kemampuan membaca: memahami isi teks, menemukan informasi, dan menilai gagasan.", fig="w3-salma-buku", bg="kelas", hsize=96,
         box="Acuan: kerangka asesmen TKA SMP 2026 (Pusmendik). Pantau pembaruan resmi untuk TKA 2027."),
])
single("2026-12-05T12:00", "Pelan-pelan tetap jalan", """Pelan-pelan, tetap jalan.

Setiap anak punya kecepatan belajarnya sendiri. Yang penting terus melangkah, sedikit demi sedikit.

Langkah Pasti Menuju Prestasi ✨""", "#PrestamaEducation #SemangatBelajar #LangkahPastiMenujuPrestasi",
       pg="Semangat belajar", head="Pelan-pelan, *tetap jalan.*", sub="Setiap anak punya kecepatan belajarnya sendiri.", fig="w3-bayu-senyum", bg="halaman", hsize=100)
single("2026-12-05T15:00", "Mulai dari soal termudah", """Mulai dari soal yang paling mudah.

Rasa "aku bisa" di awal membuat anak semangat melanjutkan ke soal yang lebih sulit.

Simpan tips ini untuk sesi belajar berikutnya 📌""", "#PrestamaEducation #TipsBelajar #TipsNgajar #LesPrivatJogja",
       pg="Tips belajar", head="Mulai dari soal yang *paling mudah.*", sub="Rasa bisa di awal bikin anak semangat lanjut.", fig="w3-tari-senyum", bg="kamar", hsize=92)
reel("2026-12-05T18:30", "🎬 Trik Kilat #2", "trik-kilat-02", "cover-tk02", """Kali sebelas tanpa coret-coret? Bisa banget! ⚡
Pisahkan dua angkanya, jumlahkan, lalu taruh hasilnya di tengah. 11 × 23 = 253.

Sekarang coba 11 × 27, tulis jawabanmu di komentar. Follow @prestamaedu.id biar nggak ketinggalan trik kilat lainnya.""", "#TrikMatematika #Perkalian #PrestamaEducation")
single("2026-12-06T12:00", "Les ke rumah atau online", """Les privat ke rumah, atau online.

Satu tentor fokus pada satu anak, dengan metode yang disesuaikan gaya belajarnya.

""" + WA + "\n" + AREA + "\n\nLangkah Pasti Menuju Prestasi ✨", "#PrestamaEducation #LesPrivatJogja #LesPrivatOnline #LesPrivatSD",
       pg="Les privat SD & SMP", head="Les privat ke rumah, *atau online.*", sub="Kota Jogja dan sekitarnya. Di luar Jogja? Bisa online.", fig="w3-laila-lambai", bg="teras", box="Konsultasi WhatsApp 0857-0226-7143")
single("2026-12-06T15:00", "Rekap tips membaca", """Rekap minggu ini: 3 cara bikin anak betah membaca.

1. Mulai dari bacaan yang ia suka.
2. Baca bergantian.
3. Ajak menceritakan ulang.

Mana yang paling cocok untuk si kecil? 👇""", "#PrestamaEducation #GemarMembaca #TipsOrangTua #LesPrivatJogja",
       pg="Rekap minggu ini", head="3 cara bikin anak *betah membaca.*", items=["Mulai dari bacaan yang ia suka", "Baca bergantian", "Ajak menceritakan ulang"], fig="w3-dinda-tunjuk", bg="ruangtamu", hsize=88)
single("2026-12-06T18:30", "Buku favorit si kecil", """Buku favorit si kecil apa?

Tulis judulnya di komentar, siapa tahu jadi rekomendasi bacaan buat teman-temannya 📚""", "#PrestamaEducation #GemarMembaca #RekomendasiBuku #LesPrivatJogja",
       pg="Ngobrol yuk", head="Buku favorit si kecil *apa?*", sub="Tulis judulnya di komentar \U0001F447", fig="w3-aisyah-dengar", bg="kamar", hsize=100)
