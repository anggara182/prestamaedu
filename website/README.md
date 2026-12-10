# Website Prestama Education

Landing page publik: satu file `index.html` + `assets/`, tanpa build.

- Nomor WA, pesan pembuka, dan Instagram ada di `index.html` (cari `6285729269143`).
- Deploy ke Netlify: drag & drop folder `website/` ke app.netlify.com/drop, atau sambungkan repo dengan
  base directory `website` (config di `netlify.toml`).
- Setelah punya domain, ganti `og:image` jadi URL absolut (mis. `https://prestama.id/assets/og-image.png`) supaya preview link di WhatsApp muncul.

Website ini terpisah dari aplikasi invoice/manajemen internal. Jangan taruh data murid, rekening, atau tautan app internal di sini.
