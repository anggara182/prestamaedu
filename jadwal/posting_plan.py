"""Rencana posting IG @prestamaedu.id (disetujui adrian 21 Nov 2026): 3x sehari 12.00/15.00/18.30 WIB, mulai aktivasi 21 Nov 15.00.
Dipakai untuk membuat JADWAL-POSTING.md dan untuk menjadwalkan di Repliz (src/repliz_prestama.py)."""
WA = "📲 Konsultasi & pendaftaran: WhatsApp 0857-2926-9143 (link di bio)"
AREA = "📍 Les privat ke rumah: Kota Jogja dan sekitarnya\n💻 Di luar Jogja? Bisa les privat online dari mana saja"
FOLLOW = "Follow @prestamaedu.id biar nggak ketinggalan materi lainnya."
P = []
def post(when, slug, kind, boards, caption, tags, note=""):
    P.append(dict(when=when, slug=slug, kind=kind, boards=boards, caption=caption.strip() + "\n\n" + tags, note=note))

post("2026-11-21T15:00", "01 · Langkah Pasti", "image", ["V2-Main"], """Setiap anak bisa berprestasi. Yang membedakan adalah langkah yang ditempuh untuk sampai ke sana.

Prestama Education adalah les privat untuk murid SD dan SMP. Tentor kami datang ke rumah di Kota Jogja dan sekitarnya, atau mengajar online untuk yang di luar Jogja, lalu menyusun cara belajar yang mengikuti gaya belajar anak.

Karena langkah yang tepat adalah langkah yang pasti.

Langkah Pasti Menuju Prestasi ✨

""" + WA, "#PrestamaEducation #LesPrivatSD #LesPrivatSMP #LangkahPastiMenujuPrestasi #LesPrivatJogja", "SUDAH TERJADWAL")
post("2026-11-21T18:30", "02 · Filosofi", "image", ["V2-P02"], """Ada anak yang langsung paham saat melihat gambar.
Ada yang perlu mendengar penjelasan terlebih dulu.
Ada juga yang baru benar-benar mengerti setelah mencoba sendiri.

Bukan karena yang satu lebih pintar dari yang lain, melainkan karena cara belajarnya berbeda.

Di Prestama Education, cara belajar anak adalah titik awal kami. Karena belajarnya privat, setiap langkah bisa disesuaikan sepenuhnya untuk si kecil.

Menurut Bunda/Ayah, si kecil lebih cepat paham lewat melihat, mendengar, atau mencoba? Ceritakan di komentar 👇""", "#PrestamaEducation #LesPrivat #GayaBelajarAnak #LesPrivatJogja")
post("2026-11-22T12:00", "07 · Tentor Prestama", "image", ["V2-P07"], """Ada murid yang aktif dan sulit diam. Ada yang pemalu. Ada yang cepat bosan, dan ada yang butuh waktu lebih untuk memahami.

Tentor Prestama Education berpengalaman mendampingi beragam karakter murid. Karena datang langsung ke rumah, tentor bisa mengenal anak di lingkungan yang paling nyaman baginya. Di luar Jogja? Tentor kami juga mendampingi lewat les online.

Si kecil termasuk yang mana? Ceritakan di komentar 👇""", "#PrestamaEducation #TentorPrivat #LesPrivatSD #LesPrivatJogja")
post("2026-11-22T15:00", "03 · Mengapa Prestama", "image", ["V2-P03"], """Les privat yang menyesuaikan anak, bukan sebaliknya.

01 Privat & personal. Satu tentor fokus pada satu murid.
02 Tentor berpengalaman. Terbiasa mendampingi beragam karakter murid.
03 Datang ke rumah. Untuk Kota Jogja dan sekitarnya, anak belajar di tempat paling nyaman baginya.
04 Online dari mana saja. Di luar Jogja? Tetap les privat, lewat layar.

Ingin tahu lebih lanjut? Tim kami siap berdiskusi dengan Ayah dan Bunda.
""" + WA, "#PrestamaEducation #LesPrivatSD #LesPrivatSMP #LesPrivatJogja #LesPrivatOnline")
post("2026-11-22T18:30", "04 · Gaya belajar (carousel 5)", "carousel", ["V2-P04-1", "V2-P04-2", "V2-P04-3", "V2-P04-4", "V2-P04-5"], """Visual, auditori, atau kinestetik?

Mengenali gaya belajar anak membantu Ayah dan Bunda mendampinginya dengan cara yang lebih tepat. Hasilnya, belajar terasa lebih ringan dan anak lebih percaya diri.

Geser untuk mengenali ciri-cirinya dan tips mendampingi di rumah. Simpan post ini agar mudah dibuka lagi 📌

Gaya belajar si kecil yang mana? Ceritakan di kolom komentar.""", "#PrestamaEducation #GayaBelajarAnak #TipsOrangTua #LesPrivatSD")
post("2026-11-23T12:00", "05 · Kenali dulu, baru ajari (carousel 2)", "carousel", ["V2-P05-1", "V2-P05-2"], """Sebelum mengajar, kami mengenal terlebih dulu.

Setiap murid Prestama Education menjalani empat langkah: mengenali, merancang, mendampingi, dan mengevaluasi. Semua bersama satu tentor yang sama, di rumah atau lewat les online, sehingga setiap sesi punya arah yang jelas.

""" + WA, "#PrestamaEducation #LesPrivat #GayaBelajarAnak #LesPrivatJogja", "PERLU DICEK: alur 4 langkah (asesmen di awal, laporan ke orang tua) sesuai proses asli Prestama")
post("2026-11-23T15:00", "08 · TKA 2027 (carousel 2)", "carousel", ["V2-P08-1", "V2-P08-2"], """Tes Kemampuan Akademik (TKA) 2027 untuk SD dan SMP sudah semakin dekat.

Mata uji: Matematika dan Bahasa Indonesia. Nilai TKA juga dapat dipakai sebagai salah satu komponen SPMB jalur prestasi, dengan bobot yang berbeda di tiap daerah.

Simpan jadwalnya dan bagikan kepada sesama orang tua murid kelas 6 dan kelas 9 📌

Jadwal sementara berdasarkan pemberitaan media. Pantau informasi resmi Kemendikdasmen.""", "#PrestamaEducation #TKA2027 #TKASD #TKASMP", "PERLU DICEK: tanggal TKA di slide 2 masih jadwal sementara")
post("2026-11-23T18:30", "06 · Tantangan #1", "image", ["V2-P06"], """Tantangan pertama untuk si kecil! 🧠

Ibu membeli 2½ kg gula, lalu memakai ¾ kg untuk membuat kue. Berapa sisa gula Ibu?

Tulis jawabanmu (A, B, C, atau D) di kolom komentar. Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #LatihanSoal #TKA2027")
post("2026-11-24T12:00", "🎬 Bahas Soal #1", "reel", ["video:bahas-soal-01", "cover:cover-bs01"], """2½ − ¾ = ? Pecahan campuran sering bikin bingung 👀
Ini pembahasan Tantangan #1: ubah dulu ke pecahan biasa, baru dikurangi.

Jawabanmu kemarin bener nggak? Simpan buat latihan TKA, dan follow @prestamaedu.id biar nggak ketinggalan materi lainnya.""", "#BahasSoal #TKA2027 #LesPrivatSD")
post("2026-11-24T15:00", "09 · Datang ke rumah, atau online", "image", ["V2-P09"], """Tidak perlu antar-jemput ke tempat les.

Tentor Prestama Education datang langsung ke rumah, sehingga anak belajar di tempat yang paling nyaman baginya. Lebih fleksibel lagi, tersedia juga les privat online dengan pendampingan tentor yang sama.

Konsultasi dan pendaftaran:
📲 WhatsApp 0857-2926-9143
""" + AREA + "\n\nLangkah Pasti Menuju Prestasi ✨", "#PrestamaEducation #LesPrivatJogja #LesPrivatOnline #LesPrivatSD")
post("2026-11-24T18:30", "W1 · Motivasi 20 menit", "image", ["W1V2-SEN"], """20 menit sehari, lebih nempel dari 3 jam semalam.

Belajar nggak harus lama, yang penting rutin. 20 menit setiap hari bikin materi lebih mudah diingat daripada kebut semalam sebelum ujian.

Si kecil biasanya belajar jam berapa, Bun? Cerita di komentar ya 👇""", "#PrestamaEducation #BelajarRutin #TipsBelajar #LesPrivatJogja")
post("2026-11-25T12:00", "W1 · 5 tanda anak butuh bantuan (carousel 7)", "carousel", [f"W1V2-SEL-{i}" for i in range(1, 8)], """5 tanda anak butuh bantuan belajar (bukan malas).

Kadang yang terlihat seperti malas sebenarnya tanda anak sedang kesulitan. Kenali lima tandanya, lalu cari tahu penyebabnya sebelum menambah jam belajar.

Simpan post ini dan bagikan ke sesama orang tua 📌

Butuh teman diskusi? Konsultasi via WhatsApp 0857-2926-9143.""", "#PrestamaEducation #ParentingBelajar #TipsOrangTua #LesPrivatJogja")
post("2026-11-25T15:00", "W1 · Tantangan #2", "image", ["W1V2-RAB"], """Temukan gagasan utamanya 🧠

Tantangan Bahasa Indonesia untuk persiapan TKA SD.
Baca paragrafnya baik-baik, lalu tulis jawabanmu (A, B, C, atau D) di kolom komentar.

Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #TKA2027 #LatihanSoal")
post("2026-11-25T18:30", "W1 · Mitos vs Fakta (carousel 2)", "carousel", ["W1V2-JUM-1", "W1V2-JUM-2"], """"Les privat cuma untuk anak yang nilainya jelek." Mitos!

Les privat untuk setiap anak yang ingin belajar dengan caranya sendiri: mengejar materi yang tertinggal, menjaga dan menaikkan prestasi, atau persiapan ujian seperti TKA.

Ayah Bunda pernah dengar mitos lain soal les? Tulis di komentar 👇""", "#PrestamaEducation #MitosFakta #LesPrivat #LesPrivatJogja")
post("2026-11-26T12:00", "🎬 Bahas Soal #2", "reel", ["video:bahas-soal-02-v2", "cover:cover-bs02"], """Gagasan utama pasti di kalimat pertama? Belum tentu! 👀
Ini pembahasan Tantangan #2, lengkap dengan paragraf induktif dan deduktif.

Jawabanmu kemarin bener nggak? Simpan buat latihan TKA, dan follow @prestamaedu.id biar nggak ketinggalan materi lainnya.""", "#BahasSoal #TKA2027 #LesPrivatSD")
post("2026-11-26T15:00", "W1 · Kisi-kisi TKA SD (carousel 3)", "carousel", ["W1V2-SAB-1", "W1V2-SAB-2", "W1V2-SAB-3"], """Kisi-kisi TKA SD: apa saja yang diuji?

Matematika: bilangan, geometri dan pengukuran, serta data.
Bahasa Indonesia: fokus pada kemampuan membaca, mulai dari menemukan informasi tersurat sampai menilai gagasan dalam teks.
Masing-masing 60 menit.

Simpan sebagai panduan belajar 📌

Acuan: kisi-kisi TKA SD 2026 (Pusmendik Kemendikdasmen). Pantau pembaruan resmi untuk TKA 2027.""", "#PrestamaEducation #TKA2027 #KisiKisiTKA #LesPrivatSD")
post("2026-11-26T18:30", "W1 · Tentornya yang datang", "image", ["W1V2-MIN"], """Belajar di rumah, tentornya yang datang.

Tanpa antar-jemput, satu tentor fokus pada satu anak, dengan metode yang disesuaikan gaya belajarnya. Tersedia juga les privat online.

Konsultasi & pendaftaran:
📲 WhatsApp 0857-2926-9143
""" + AREA + "\n\nLangkah Pasti Menuju Prestasi ✨", "#PrestamaEducation #LesPrivatJogja #LesPrivatKeRumah #LesPrivatOnline")
post("2026-11-27T12:00", "🎬 Tips Ngajar #1", "reel", ["video:tips-ngajar-01", "cover:cover-tn01"], """Anak sering mentok di soal cerita? Coba temani dengan 3 langkah ini 👇

1. Baca pelan-pelan bersama, lingkari angka dan kata kuncinya.
2. Ajak anak menggambar ceritanya.
3. Baru tulis kalimat matematikanya.

Kalau anak sudah bisa menggambar ceritanya, biasanya ia sudah paham soalnya.
Simpan buat nemenin belajar nanti, dan follow @prestamaedu.id biar nggak ketinggalan tips ngajar lainnya.""", "#TipsNgajar #SoalCerita #PrestamaEducation")
post("2026-11-27T15:00", "W2 · Sudut belajar", "image", ["W2-SEL"], """Sudut belajar yang bikin betah.

Nggak perlu mahal, yang penting terang dan rapi:
1. Lampu terang
2. Timer untuk sesi singkat
3. Alat tulis dalam jangkauan
4. HP diparkir dulu di luar jangkauan
5. Rak buku yang rapi

Sudut belajar si kecil sudah punya yang mana, Bun? Cerita di komentar ya 👇""", "#PrestamaEducation #SudutBelajar #TipsBelajar #LesPrivatJogja")
post("2026-11-27T18:30", "W2 · Tantangan #3", "image", ["W2-RAB"], """Hitung sisa donatnya 🍩

Tantangan Matematika soal cerita untuk persiapan TKA SD.
Baca soalnya baik-baik, lalu tulis jawabanmu (A, B, C, atau D) di kolom komentar.

Pembahasan lengkapnya tayang besok di Reels!""", "#PrestamaEducation #TantanganPrestama #TKA2027 #LatihanSoal")
post("2026-11-28T12:00", "🎬 Bahas Soal #3", "reel", ["video:bahas-soal-03", "cover:cover-bs03"], """Ada kata "sisa", pasti langsung dikurangi? Belum tentu! 👀
Ini pembahasan Tantangan #3: soal cerita dua langkah. Kalikan dulu, baru kurangi.

Jawabanmu kemarin bener nggak? Simpan buat latihan TKA, dan follow @prestamaedu.id biar nggak ketinggalan materi lainnya.""", "#BahasSoal #TKA2027 #LesPrivatSD")
post("2026-11-28T15:00", "W2 · Kuis tipe anak", "image", ["W2-JUM"], """Anak Bunda tipe yang mana?

1. Si Banyak Tanya
2. Si Kutu Buku
3. Si Aktif
4. Si Pencerita

Tulis nomornya di komentar 👇
Apa pun tipenya, cara belajarnya bisa disesuaikan. Itu yang selalu dicari tentor Prestama di setiap sesi.""", "#PrestamaEducation #GayaBelajarAnak #ParentingBelajar #LesPrivatJogja")
post("2026-11-28T18:30", "🎬 Trik Kilat #1", "reel", ["video:trik-kilat-01", "cover:cover-tk01"], """Perkalian 9 pakai jari, bisa banget! ✋🤚
Tekuk jari ke-n, lalu hitung: jari di kiri = puluhan, jari di kanan = satuan.

Sekarang coba 9 × 5, tulis jawabanmu di komentar. Follow @prestamaedu.id biar nggak ketinggalan trik kilat lainnya.""", "#TrikMatematika #Perkalian #PrestamaEducation")
post("2026-11-29T12:00", "W2 · Les online", "image", ["W2-MIN"], """Di luar Jogja? Tetap bisa les privat.

Les privat online bareng Prestama: satu tentor fokus pada satu anak, metode disesuaikan gaya belajarnya, cukup pakai laptop atau HP dan internet.

Konsultasi & pendaftaran:
📲 WhatsApp 0857-2926-9143
""" + AREA + "\n\nLangkah Pasti Menuju Prestasi ✨", "#PrestamaEducation #LesPrivatOnline #LesPrivatJogja #LesPrivatSD")

if __name__ == "__main__":
    DAYS = {"21": "Sab", "22": "Min", "23": "Sen", "24": "Sel", "25": "Rab", "26": "Kam", "27": "Jum", "28": "Sab", "29": "Min"}
    out = ["# Jadwal posting IG @prestamaedu.id", "", "3× sehari 12.00 · 15.00 · 18.30 WIB, mulai Sabtu 21 Nov 2026 15.00. Reels tidak ditampilkan di grid.", ""]
    for p in P:
        d, t = p["when"].split("T"); dd = d[-2:]
        out += [f"## {DAYS[dd]} {int(dd)} Nov · {t} · {p['slug']}", f"_{p['kind']}_" + (f" · ⚠️ {p['note']}" if p["note"] and p["note"] != "SUDAH TERJADWAL" else (" · ✅ sudah terjadwal" if p["note"] else "")), "", p["caption"], "", "---", ""]
    open("/home/user/prestamadailypost/jadwal/JADWAL-POSTING.md", "w").write("\n".join(out))
    print(len(P), max(len(p["caption"]) for p in P))
