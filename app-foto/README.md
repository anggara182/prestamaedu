# Prestama Foto

Web untuk HP: ambil foto, pilih Story atau Feed, frame terpasang, lalu posting ke Instagram @prestamaedu.id lewat Repliz.

- `public/`: halaman web. Ganti desain frame dengan menimpa PNG di `public/frames/`, lalu sesuaikan posisi teks di `public/frames.js`.
- `src/worker.js`: server kecil di Cloudflare Workers. Id akun Prestama dikunci di sini karena workspace Repliz juga berisi akun lain.

## Pasang di Cloudflare

1. Workers & Pages, Create application, GitHub, pilih repo ini. Nama Worker: `prestamaphotomaker` (harus sama dengan `name` di `wrangler.jsonc`). Root directory: `app-foto`. Build command dikosongkan, deploy command `npx wrangler deploy`.
2. Di Settings, Variables and Secrets, tambahkan tiga **Secret**: `PIN` (minimal 6 karakter, sebaiknya campuran huruf dan angka), `REPLIZ_ACCESS_KEY`, `REPLIZ_SECRET_KEY`.

Jangan menaruh kunci di repo ini karena repo publik. Mengganti `PIN` mengeluarkan semua HP yang sudah masuk.

## Mengembangkan

`npm install`, lalu `npm test` (Repliz tiruan) atau `npm run dev`. Untuk lokal, isi `.dev.vars` dengan tiga secret di atas dan `REPLIZ_BASE` ke server tiruan. Tanpa `REPLIZ_BASE`, tombol posting mengirim ke akun sungguhan.
