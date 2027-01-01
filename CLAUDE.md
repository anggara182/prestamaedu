# Prestama Education: konten Instagram

Les privat SD & SMP. Tentor datang ke rumah, atau online. Value utama: metode menyesuaikan gaya belajar tiap anak.
Tagline: **Langkah Pasti Menuju Prestasi**. Peran Claude di repo ini: content strategist, copywriter, graphic designer.

## Brand (sudah disetujui)

- Palet dari logo: oranye `#F39A1E`, biru `#1F7FC4`, biru gelap `#0F4E86`, cream `#FBF8F3`, ink `#1D1D1F`.
- Wordmark: PRESTAMA (oranye) di atas EDUCATION (biru), Montserrat 800. Di latar oranye/biru: wordmark dan logo **putih semua**.
- Tipografi: judul Inter Tight 700 rapat (gaya Apple), kata kunci DM Serif Display italic. Teks isi Inter/Inter Tight.
- Kesan: clean, profesional, elegan, well-educated. Hindari props ramai.

## Value pilar (post 03 "Mengapa Prestama")

1. **Privat & personal**: satu tentor fokus pada satu murid, metode sesuai gaya belajarnya.
2. **Tentor berpengalaman**: terbiasa mendampingi beragam karakter murid.
3. **Datang ke rumah**: Kota Jogja dan sekitarnya.
4. **Online dari mana saja**: untuk yang di luar Jogja.

Setiap kali menyebut area layanan Jogja, sebutkan juga opsi online untuk yang di luar Jogja.

## Nada konten

- Selalu positif dan memberdayakan. **Jangan pernah** terkesan mengejek, menyindir, atau menyalahkan orang tua maupun anak
  (tidak ada format "jangan bilang X", tidak ada kalimat merendahkan yang dicoret). Tawarkan hal yang bisa langsung dipraktikkan.

## Karakter

- Rig flat SVG di `char/` (diadaptasi dari cast-bank repo wni), 100% kode, tanpa gambar AI.
- Murid SD (putih-merah, dasi), SMP (putih-biru, celana panjang), kakak tentor berhijab.
- **Karakter berhijab wajib menutup aurat:** kerudung menutup leher sampai dada, lengan panjang, rok panjang, kaki bersepatu.
- Framing bervariasi (close-up, medium, full) dan pose sesuai konteks. Skala konsisten; medium shot menempel ke tepi bawah frame.
- Teks tidak boleh menutupi wajah.
- **Stok karakter (20):** `char/cast.tsx` (tentor, murid SD/SMP seragam/Pramuka/baju rumah, orang tua). `render-cast.tsx` menghasilkan 6 pose × med/full
  ke `char/out-cast/` dan lembar per grup (kanvas page "Karakter"). Set/properti adegan bersama di `char/sets.tsx`.
- **Reels tidak ditampilkan di grid utama** (matikan "tampilkan di grid profil" saat posting). Cover Reels khusus, **warna per pilar**:
  Tips Ngajar = oranye, Bahas Soal = biru, Trik Kilat = putih/cream. File: `output/cover-reels/` (1080×1920, judul besar + karakter).
- **Warna grid selang-seling** (disetujui): dua post berturut-turut tidak boleh sewarna (oranye/cream/biru), dan tiap post
  beda warna dengan post 3 sebelumnya (yang tepat di atasnya di grid). Cover Reels diatur warnanya untuk menjaga pola.
- **Komposisi feed** (dari referensi adrian): karakter/adegan jadi pusat frame (40–60%), judul pendek dan besar, satu properti yang bercerita,
  bingkai brand konsisten (logo atas, tagline/kontak bawah).
- Adegan still real-life (kamar belajar, teras rumah) untuk post feed: `char/render-scenes-w1.tsx` → `assets/char/scene-*.svg`. Dipakai sebagai tile bersudut bulat (radius 36) di bawah judul. Siku duduk di meja pakai `elbows` manual supaya tidak mekar ke samping.

## Reels 3× seminggu

Senin **Tips Ngajar di Rumah**, Kamis **Bahas Soal**, Sabtu **Trik Kilat**. Detail di `PILAR-REELS.md`; komponen bersama `video/src/kit.tsx`;
VO lewat `video/vo/make_vo.py`.

## Template video BAHAS SOAL (Reels + Story) — final, ikuti persis

Referensi: `video/src/BahasSoal01.tsx`, output `output/video/bahas-soal-01.mp4`, detail di `PILAR-BAHAS-SOAL.md`.

1. **Hook** (latar oranye, tanpa subtitle): **jangan kaitkan dengan pilihan A–D.** Pakai mitos/anggapan umum yang dibantah, mis. "Gagasan utama pasti ada di kalimat pertama. Yakin? Belum tentu!" Kata kunci mitos dicoret + cap (BELUM TENTU!/SALAH). Karakter murid boleh.
   **Jangan banyak ruang kosong** (adrian 19 Nov): karakter tampil besar (medium close-up, wajah di bawah blok teks dan di dalam area aman),
   ditambah set parsial dan properti (meja, lembar soal, buku, rak/jendela samar di latar). Contoh: hook Bahas Soal #2 v2 (`char/render-v7-hook02.tsx`).
2. **Soal** (latar terang): kartu soal di atas, pilihan A–D tepat di bawah kartu.
   **Soal cerita:** saat soal dibacakan, tampilkan **adegan cerita beranimasi** sesuai konteks (tokoh bergerak, benda
   muncul/berpindah mengikuti kata VO, chip angka besar). Komponen `video/src/story.tsx` (rig hidup dari `video/src/rig/`,
   salinan `char/Figure.tsx`, `cast.tsx`, `sets.tsx`; kalau rig di `char/` diubah, salin ulang). Panel di atas kartu soal.
3. **Cara 1 · Lihat polanya/gambarnya**: **pakai ilustrasi atau adegan, jangan terasa textbook.** Mis. panel komik per kalimat soal (Dika menyiram, memupuk, …) atau diagram benda nyata. Tanpa karakter "presenter", tanpa keterangan "untuk anak visual". Karakter di dalam ilustrasi cerita boleh.
4. **Cara 2 · Coba langsung**: VO langsung "Cara kedua. …" (tanpa kalimat pengantar). Benda nyata/aktivitas (mis. gelas takar, memberi judul = sampul buku cerita). Hasil di tengah.
   **Penjelasan tetap komprehensif:** sebutkan konsep/istilahnya (mis. rincian vs kesimpulan, paragraf induktif vs deduktif) dengan visual pendukung (diagram sederhana).
5. **Jawaban**: angka hasil besar, pilihan A–D muncul lalu jawaban menyala + confetti, lalu kartu "Trik cepat".
6. **CTA** (latar oranye, tanpa subtitle, elemen minimal, di tengah): "Jawabanmu tadi bener nggak?" (**jangan pakai "hayo"**, pelafalan TTS-nya aneh) → tombol Follow ditekan jadi Following → "biar nggak ketinggalan materi lain". Tentor + murid di bawah, muncul sejak awal CTA. **Tanpa** pill layanan, logo besar, atau slogan.

Aturan teknis:
- 1080×1920, 30 fps, ±55–60 detik, −14 LUFS. Area aman gabungan Reels & Story: konten penting di y 260–1580, sisi kanan bawah bebas untuk ikon Reels. Tidak ada progress bar buatan.
- Header tetap: pill `BAHAS SOAL #N` kiri + wordmark kanan, di y ±270.
- **Subtitle hanya di bagian pembahasan (latar terang)**: gaya Apple (kata muncul dari blur), bold biru gelap `#0F4E86`, tanpa kotak, maks 4 kata per baris, di y ±1495.
- Semua animasi dikunci ke timing kata VO.
- Latar terang: cream polos dengan gradasi halus, tanpa lingkaran dekoratif.
- VO: ai33, suara **Siti** (`elevenlabs_WAotVoK2Yv2ufjocfYYs`), speed 1.05, seluruh naskah satu take. Timing kata via ElevenLabs forced alignment.
  Patuhi antrean ai33 bersama: cek task pending (`/v3/tasks`) sebelum submit, jarak submit ≥15 detik.
- Musik: instrumental ceria, di-duck otomatis di bawah VO. SFX ringan (pop, whoosh, ding).

## Konten feed

- 9 post aktivasi di kanvas Design (page "Post Aktivasi"), sumber di `canvas/` dan `src/build.mjs`.
- Caption di `CAPTIONS.md`. WhatsApp konsultasi & pendaftaran: **0857-0226-7143** (link: wa.me/6285702267143). Area layanan: **Kota Jogja dan sekitarnya** untuk les ke rumah; di luar Jogja lewat les online. Hashtag kota `#LesPrivatJogja`. Data lain yang belum ada tetap placeholder `[...]`, jangan dikarang.
- Klaim/tanggal (mis. jadwal TKA) harus bersumber; tandai bila belum resmi.

## Repliz (penjadwalan)

- Kunci `REPLIZ_ACCESS_KEY`/`REPLIZ_SECRET_KEY` di environment membuka workspace yang juga berisi akun WNI dan akun horor.
  **Jangan pernah menyentuh akun selain Prestama.** Akun Prestama: Instagram **@prestamaedu.id** ("Bimbingan Belajar Prestama", id `6b014746fc43f81b78b16870`, tertaut 21 Nov 2026). Filter selalu by id ini.
- Sebelum menjadwalkan apa pun, kirim usulan jadwal (tanggal, jam, akun) dan tunggu persetujuan.

## Arah desain v2 (disetujui 18 Nov 2026, page "Post Aktivasi v2")

- Gaya Apple: latar set ilustrasi di-blur (depth of field) dengan karakter tajam di depan, gradient lembut, tipografi Inter Tight,
  teks pendukung abu-abu, tanpa bentuk miring/kapsul/neo-brutalist. Sebagian post full-bleed tanpa frame. Feather pakai progressive blur
  (`pblur` di `src/aktivasi_v3.py`), karakter tidak pernah dibuat transparan.
- Biru aksen di atas oranye: gradient `#1E78CC → #1259A6` (bukan navy `#0F4E86`).
- Logo di latar terang: `assets/logo-blue-orange.png` (lampu oranye, buku biru). Latar oranye/biru: logo putih.
- Spasi headline (revisi 18 Nov, user: "rengkat banget dan kepanjangan"): `.T` = letter-spacing 0, line-height 1.05.
  Judul kecil maks −0.015em, angka besar maks −0.015em. Jarak headline → sub-teks minimal ±28 px.
  Headline maksimal 2–3 baris pendek; kalimat panjang dipecah jadi headline singkat + sub-teks abu-abu.
- Kanvas sering diedit langsung oleh user: selalu baca file live sebelum mengubah, lalu edit file live itu (jangan generate ulang menimpa).

## Motion carousel (page "Carousel Motion")

- Video per slide 1080×1350, 24 fps, 7 dtk, loop mulus. **Tanpa transisi**: desain lengkap dari frame pertama, yang bergerak hanya karakter.
- Karakter dianimasikan lewat rig per frame, **animate on 2s** (`video/src/charAnim.tsx`), semua gerak berperiode 7/n dtk.
- Pipeline: `python3 src/motion_carousel.py video/src/slides-pXX.ts <slide.dc.html>...` → komposisi di `video/src/Root.tsx` → render Remotion.
- Sejak 19 Nov karakter carousel memakai **rig v7** (`video/src/rigv7/`, salinan `char/FigureV7.tsx` + cast/poses/sets + adegan Minggu 1)
  dengan gradasi + grain per frame lewat `video/src/rigv7/gradasi.ts` (port JS `char/gradasi.py`; grain = 0,7 × skala tampil, id SVG dibuat unik).
  Gambar statis slide dari `video/public/v7/`. Grain per frame membuat render ±5 menit per slide (4 core).

## Karakter di post (status 19 Nov)

- Board v2 (Aktivasi v2 + Minggu 1 v2) memakai **karakter v7 gradasi + grain** (adrian 19 Nov: "pake yang gradasi + grain, apply ke semua v2").
  Aset final di `char/out-v7g/` (26 file), dibuat oleh `char/build-v7g.sh` dari `out-v7/` + `out-v7w1/`.
- Adegan Minggu 1 (`render-v7-w1.tsx`) tanpa sosok orang tua: penyambut di pintu = kakak berkerudung pink, penenang di adegan PR sulit = kakak berkerudung.
- Rig lama (`Figure.tsx`, aset `out-v3`/`out-w1`) dan v5 tidak dipakai lagi di post. Carousel Motion (P04 + Minggu 1) dan Reels Bahas Soal #2 v2
  sudah ikut v7 (19 Nov). Reels lain (Bahas Soal #1/#3, Tips Ngajar #1, Trik Kilat #1) ikut v7 sejak 21 Nov:
  `kit.tsx`/`BahasSoal01.tsx` memuat karakter dari `video/public/v7char/` (dari `render-v7-chars.tsx`, `render-v7-cast.tsx` + `gradasi.py --grain`),
  adegan cerita `story.tsx` pakai `rigv7` + `shade()` per frame, adegan Minggu 2 dari `render-v7-w2.tsx` (gradasi hanya di tokoh) → `public/v7w2/`.
  CTA Tips Ngajar #1 pakai Kak Dinda (bukan Bunda). Audio tiap Reels diambil dari render lama (−14 LUFS).
- Reels Bahas Soal #2 v2: hook = Zahra medium close-up di balik meja + set kamar parsial berona oranye (`render-v7-hook02.tsx`); karakter statis dari `video/public/v7/`, panel komik Dika dari `char/render-v7-ep02.tsx`
  (gradasi hanya di tokoh, latar rata, lalu `gradasi.py --grain 0.28 --no-gradient`) → `video/public/ep02v7/`. Audio diambil dari render lama (sudah −14 LUFS).

## Karakter v7 · gaya lembut (page "Karakter v7", rig `char/FigureV7.tsx`, dipakai di post)

- Dari referensi adrian (avatar anak berponi bob, 18 Nov): kerangka, pose, dan badan tetap dari rig lama; yang diganti kepala dan tekstur.
- Wajah bulat lebar hampir tanpa dagu, **mata titik hitam + satu kilau** (tanpa putih mata/iris/bulu mata), hidung lengkung kecil,
  mulut kecil (senyum dengan gigi atas), pipi merah muda lembut hanya untuk perempuan, **tanpa garis tepi**, rambut satu bidang tanpa kilau.
- Siswi tanpa kerudung: poni rata + bob (atau kuncir dua, `hairStyle: "kuncir"`). Cowok: poni pendek bergelombang, telinga terlihat.
  Kerudung: tudung bulat dengan jendela wajah oval, bergo pakai pet tipis. Alis hanya tampil kalau dahi terlihat; siswi berponi hanya saat sedih.
- **Tanpa tekstur kuas** (adrian 19 Nov: "gausa pake texture kuasnya"). Filter `Texture` masih ada di `FigureV7.tsx` tapi default mati.
- Dua opsi sedang dibandingkan di page "Karakter v7": baris atas **Rata** (warna datar) dan baris bawah **Gradasi**
  (`char/gradasi.py`: gradasi per bidang, cahaya dari kiri, bayangan keunguan tipis di kanan; lengan/kaki ikut gradasi kiri-kanan).
  Arah cahaya samping dipakai supaya tudung kerudung dan rumbai dada tidak membentuk sambungan.
- Baris ketiga **Gradasi + grain** (`gradasi.py --grain F`): bintik halus monokrom ±4,5%, tanpa mengubah tepi.
  F ≈ 0,7 × piksel-per-unit saat tampil (0,7 untuk lembar 1080 px dan fg Nisa, 0,35 untuk lineup).
- Render: `render-v7.tsx` (close-up, full body, ekspresi), `render-v7-fg.tsx` + `render-v7-lineup.tsx` + `render-v7-extra.tsx` → `char/out-v7/`,
  `render-v7-w1.tsx` (adegan Minggu 1) → `char/out-v7w1/`, lalu `build-v7g.sh` → `char/out-v7g/` (yang diunggah ke kanvas).
- Gaya terpilih untuk post: **gradasi + grain**.

## Karakter v5 (page "Karakter v5", rig `char/FigureV5.tsx`, eksplorasi)

- Gaya flat modern dari referensi adrian (18 Nov): kepala telur + dagu, mata putih + iris cokelat bergradasi + pupil + kilau kecil + garis bulu mata atas tipis,
  hidung garis kecil, senyum bergigi, rambut tebal dengan bidang highlight, bayangan cel, tangan berjari, seragam rapi.
- **Usia karakter: hanya anak (SD), remaja (SMP), dan dewasa muda (kakak tentor). Jangan pakai bapak-bapak/ibu-ibu/kakek** (grup `ortu` di cast tidak dipakai). Tentor tanpa kumis.
- Murid SMP `teen: true` → proporsi remaja (kepala 0.9, kaki 1.14). Tone kulit cenderung cerah (kuning langsat/cerah), sebagian sawo terang.
- Pipi merona + arsir tipis **hanya untuk perempuan**. Kerudung: satu tudung dengan "jendela wajah" oval yang menutup dahi + pita ciput, bayangan lembut ke pipi (bukan garis tepi), telinga & rambut tidak pernah terlihat, rumbai dada terpisah dari baju.

## Rig karakter

- Celana pendek anak laki-laki bertulang (ikut paha). Rok pendek melebar mengikuti kaki.
- Rok panjang berhijab dan rok tentor: kaki tidak digambar (hanya sepatu), ujung rok ikut kaki: aurat selalu tertutup.
- `char/FigureV7.tsx` sumber utama sekarang; salin ke `video/src/rigv7/Figure.tsx` (juga cast/poses2/sets/sets2) setiap ada perubahan.
  `char/Figure.tsx` + `video/src/rigv3/` = rig lama (Reels lama).

## Sosmed kit (page "Sosmed Kit", 21 Nov)

- Foto profil terpilih: **03 · logo cream** (`output/sosmed/03-logo-cream.png`, 1080×1080). Opsi lain + generator: `src/sosmed_kit.py`. Hanya logo redesign (lampu oranye, buku biru).
- Bio: 5 opsi di `output/sosmed/bio.json` (semua ≤150 karakter); link bio `wa.me/6285702267143`. Nama: "Prestama Education · Les Privat SD & SMP".

## Variasi desain feed (wajib, adrian 23 Nov: "desainnya jadi sama semua generic")

- **Jangan satu template untuk satu minggu.** Bingkai tetap (logo kiri atas, eyebrow, footer tagline, grain, palet), tapi komposisi tiap post
  dipilih dari isinya: adegan dengan tokoh beraksi, angka raksasa, benda pahlawan (jam, buku tulis, papan tulis, keranjang HP), kartu level,
  tabel/kamus, papan klip, sticky note, sampul buku, tangga, tipografi raksasa. Bentuk yang sama tidak dipakai dua post berturut-turut.
- Tokoh berdiri sendirian maksimal ±1 dari 4 post; sisanya adegan (meja, berdua, di dalam tile), close-up properti, atau tanpa tokoh.
  Skala tokoh berganti (kecil di samping benda, MCU besar, badan penuh). Satu tokoh tidak tampil besar di dua post berdekatan.
- Judul lebar penuh 2–3 baris, posisi bervariasi (atas, tengah, di bawah adegan). **Gaya tetap v2** (adrian 23 Nov: "samain lah"): kata kunci `<em>` = gradasi
  Inter Tight (biru di cream, biru #1E78CC→#1259A6 di oranye, putih→peach di biru), BUKAN serif italic; `.T` line-height 1.05, letter-spacing 0;
  latar set ilustrasi ter-blur (`page(..., bg='kamar|kelas|ruangtamu|teras|halaman')`: penuh + overlay di oranye/biru, bagian bawah memudar di cream);
  tanpa kapsul (chip/pin/tombol radius 16–22) dan tanpa elemen miring; penanda mitos = ikon X + teks MITOS seperti W1V2.
- Lebih banyak latar cream; oranye/biru penuh jadi selingan. Teks kecil di oranye masuk kartu putih (kontras putih di oranye cuma 2,2:1).
- "Berani sesekali" lewat tipografi/angka raksasa bergradasi, bukan bentuk miring. Maksimal ±1 dari 4 post.
- Kode: `jadwal/feedv3.py` (bingkai + CSS) dan `jadwal/minggu3.py` (isi per post), adegan baru `char/render-v7-w3b.tsx` → `char/out-v7w3b/`,
  render `python3 jadwal/build_v3.py minggu3`. Motion carousel v3: `python3 src/motion_v3.py video/src/slides-w3.ts <dc.html...>`
  (MotionSlide sekarang memuat DM Serif italic + Caveat). Id aset kanvas: `jadwal/canvas-ids-w3.json`.
- Versi pertama Minggu 3 (satu template) disimpan di `jadwal/minggu3_v1.py`, tidak dipakai.
- **Minggu 4 (7–13 Des)** ada di kanvas terpisah "Prestama Minggu 4" (https://claude.ai/artifact/JcidXqdvzUCXxSRu3b16bS) supaya kanvas lama tidak berat. Sumber `jadwal/minggu4.py`, adegan `char/render-v7-w4.tsx` → `char/out-v7w4/`, id aset kanvas baru `jadwal/canvas-ids-w4.json`, draf jadwal `jadwal/JADWAL-MINGGU4.md`.
- **Objek sekolah** (`jadwal/props.py`, 40 objek SVG: alat tulis, buku, tas, kalkulator, jangka, busur, globe, piala, kotak bekal, dll., cahaya dari kiri seperti karakter v7). Pakai `P('nama', x, y, w, rot)`.
  **Tidak semua post diberi objek** (adrian 26 Nov: "sesuaiin aja"): tambahkan hanya kalau objeknya relevan dengan isi post (mis. alat tulis di tips ujian, jam di jadwal); post layanan/kutipan boleh tanpa objek.
- Eksplorasi Minggu 4 (page "Eksplorasi"): adrian memilih arah **C Buku catatan, D Widget, F Flat-lay** (27 Nov: "cdf aja"); A Editorial, B Poster, E Komik, G Vietnam style tidak dilanjutkan. Eksplorasi lanjutan (kuis, rumus, checklist) di `jadwal/eksplor5.py`.
- Minggu 2 versi v2: `jadwal/minggu2v2.py` (aset `char/out-w2v2/`), isi & caption tetap di `posting_plan.py`.

## Jadwal posting IG (mulai 21 Nov 2026)

- 3× sehari **12.00 · 15.00 · 18.30 WIB**, akun Repliz IG @prestamaedu.id saja (`src/repliz_prestama.py`, id akun dikunci di file).
- Rencana + caption final: `jadwal/posting_plan.py` → `jadwal/JADWAL-POSTING.md`. Penjadwal anti-dobel: `jadwal/push_schedule.py` (log `jadwal/repliz-ids.json`).
- Gambar IG harus **JPEG/WebP** (bukan PNG). Ekspor board: `output/posting/*.jpg`. Carousel = type `album`, Reels = type `reel` + cover `customThumbnail` (`output/cover-reels/*.jpg`, `src/cover_reels_v7.py`), `isShareToFeed: false`.
- Tantangan → pembahasan Reels selalu keesokan harinya.
- **Carousel yang punya versi motion WAJIB diupload versi motion** (video 7 dtk per slide, `output/video/carousel-*/`), bukan gambar diam
  (adrian 22 Nov). Carousel tanpa versi motion (05, 08) tetap gambar. Post 04 Gaya belajar terlanjur tayang 22 Nov sebagai gambar diam.

## Post feed 3D (mulai 4 Januari 2027)

- Angga (25 Des 2026): **jangan pakai AI generatif** untuk gambar; karakter 3D dibangun lewat kode dari karakter 2D v7. Gaya dasar tetap v2. Cara kerja di `desain-3d/README.md`.
- Produksi mingguan: adegan `desain-3d/rig3d/minggu5.py`, layout + caption `desain-3d/minggu5.py`, penjadwal anti-dobel `jadwal/push_feed_jan.py` (log `jadwal/repliz-ids.json`).
- Adegan memenuhi kanvas, judul di atas, satu kartu putih di bawah bila perlu. Teks tidak menimpa tokoh atau benda. Sisakan slot untuk dokumentasi asli.
- Konten organik (dokumentasi belajar, testimoni, konsultasi dengan **minpres**, prestasi, hasil dan evaluasi) memakai `desain-3d/template.py`. Isinya wajib asli dan atas izin wali murid.
