# Sistem desain website Prestama

Ringkasan token dan aturan yang dipakai `index.html`. Ubah di `:root` dulu, bukan nilai mentah di komponen.

## Warna (60-30-10)
- 60%: cream `#FBF8F3` dan putih (latar section terang, kartu).
- 30%: biru brand, gradient `#1E78CC → #1259A6`, biru gelap `#0F4E86`.
- 10%: oranye `#F39A1E` untuk aksi (tombol WhatsApp) dan kata kunci.
- Kata kunci di latar biru/oranye: cream `#FFE7BF`.

## Tipografi
- Judul: Inter Tight 700, letter-spacing 0, line-height 1.05, skala fluid `clamp()`.
- Kata kunci judul: DM Serif Display italic (aksen premium, sesuai brand feed).
- Isi: Inter, 16–17.5px fluid, panjang baris maks `--measure` (62ch).
- Wordmark: Montserrat 800.

## Bentuk & spasi
- `--r-card` 28px, `--r-pill` 999px. Spasi section `--s-section`, judul → konten `--s-head` 52px.
- Flat sebagai default. Liquid glass hanya di nav, chip rumus hero, dan dialog pilih admin.

## Gerak
- Easing `--ease` (keluar lembut), `--ease-pop` (bubble chat). Durasi `--d-fast/.2s`, `--d-base/.35s`, `--d-slow/.8s`.
- Hero: mesh gradient Paper Shaders (`assets/js/hero-shader.js`, dibundel lokal dari `@paper-design/shaders@0.0.84`),
  pelan, berhenti saat hero di luar layar, diam total bila `prefers-reduced-motion`. Tanpa WebGL: gradient CSS tetap tampil.
- Judul h1/h2: kata muncul dari blur (gaya Apple, sama dengan subtitle Reels).
- Foto kartu: clip-path reveal saat masuk layar.
- Langkah "Kenali dulu": timeline yang terisi biru → oranye, titik menyala berurutan.
- Nav naik bayangan setelah scroll.
- Yang tidak dianimasikan: teks isi, harga/catatan, footer, dan semua gerak mati saat reduced motion.

## Aksesibilitas
- Fokus terlihat (outline putih + ring biru), target sentuh ≥44px, kontras teks abu `#5d5d63` di cream lolos AA.
- Teks tidak menutupi wajah karakter/foto.

## Sumber prinsip
design-taste (anti template AI, skala fluid, token gerak, 60-30-10), better-design (token semantik, fokus, spasi konsisten),
superdesign (desain di dalam sistem yang sudah ada, file sistem desain ini), Paper Shaders (mesh gradient hero),
UI Layouts (timeline, clip-path image), Hyperiux (blur text, elevate navbar). Semua ditulis ulang vanilla, tanpa React/Tailwind.
