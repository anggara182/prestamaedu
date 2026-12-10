# Website Prestama Education

Landing page publik: satu file `index.html` + `assets/`, tanpa build.

- Nomor WA admin `6285702267143` (0857-0226-7143), pesan pembuka, dan Instagram ada di `index.html`. Semua tombol WhatsApp langsung membuka chat.
- Logo SVG di `assets/logo-*.svg` (hasil vektor dari logo PNG, wordmark Montserrat 800 sudah jadi outline). Karakter v7 di `assets/char/` (dari branch dailypost).
- Deploy ke Netlify: drag & drop folder `website/` ke app.netlify.com/drop, atau sambungkan repo dengan
  base directory `website` (config di `netlify.toml`).
- Setelah punya domain, ganti `og:image` jadi URL absolut (mis. `https://prestama.id/assets/og-image.png`) supaya preview link di WhatsApp muncul.

Website ini terpisah dari aplikasi invoice/manajemen internal. Jangan taruh data murid, rekening, atau tautan app internal di sini.
