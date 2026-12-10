# Website Prestama Education

Landing page publik: satu file `index.html` + `assets/`, tanpa build.

- Dua nomor WA (`6285729269143`, `6285702267143`), pesan pembuka, dan Instagram ada di `index.html`. Tombol "Konsultasi" membuka pilihan Admin 1 / Admin 2.
- Logo SVG di `assets/logo-*.svg` (hasil vektor dari logo PNG, wordmark Montserrat 800 sudah jadi outline). Karakter v7 di `assets/char/` (dari branch dailypost).
- Deploy ke Netlify: drag & drop folder `website/` ke app.netlify.com/drop, atau sambungkan repo dengan
  base directory `website` (config di `netlify.toml`).
- Setelah punya domain, ganti `og:image` jadi URL absolut (mis. `https://prestama.id/assets/og-image.png`) supaya preview link di WhatsApp muncul.

Website ini terpisah dari aplikasi invoice/manajemen internal. Jangan taruh data murid, rekening, atau tautan app internal di sini.
