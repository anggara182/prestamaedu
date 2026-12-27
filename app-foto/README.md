# Prestama Foto

Web untuk HP: ambil foto, pilih Story atau Feed, frame terpasang, lalu posting ke Instagram @prestamaedu.id lewat Repliz.

- `public/`: halaman web. Isian formulir tiap jenis konten ada di `public/kinds.js`.
- `public/templates/`: gambar dan posisi teks. Untuk desain baru, jalankan `python3 scripts/pasang-template.py <folder template>`.
- `src/worker.js`: server kecil di Cloudflare Workers. Id akun Prestama dikunci di sini karena workspace Repliz juga berisi akun lain.

## Pasang di Cloudflare

1. Workers & Pages, Create application, GitHub, pilih repo ini. Nama Worker: `prestamaphotomaker`, harus sama dengan `name` di `wrangler.jsonc` di root repo. Root directory biarkan `/`, build command dikosongkan, deploy command `npx wrangler deploy`.
2. Di Settings, Variables and Secrets, tambahkan tiga **Secret**: `PIN` (minimal 6 karakter, sebaiknya campuran huruf dan angka), `REPLIZ_ACCESS_KEY`, `REPLIZ_SECRET_KEY`.

Jangan menaruh kunci atau foto siswa di repo ini karena repo publik. Mengganti `PIN` mengeluarkan semua HP yang sudah masuk.

## Pasang di HP

Buka alamat webnya. Android (Chrome): menu titik tiga, Tambahkan ke layar utama atau Instal. iPhone (Safari): Bagikan, Tambah ke Layar Utama.

## Mengembangkan

`npm install`, lalu `npm test` (Repliz tiruan) atau `npm run dev`. Untuk lokal, isi `.dev.vars` di root repo dengan tiga secret di atas dan `REPLIZ_BASE` ke server tiruan. Tanpa `REPLIZ_BASE`, tombol posting mengirim ke akun sungguhan.
