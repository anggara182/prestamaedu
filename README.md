# Prestama Daily Post

Template dan aset konten Instagram Prestama Education (les privat SD & SMP, tentor datang ke rumah).

- `src/build.mjs`: sumber desain dan copy seluruh slide (HTML/CSS).
- `src/render.mjs`: me-render setiap slide ke PNG 1080×1350 di `output/`.
- `CAPTIONS.md`: caption untuk tiap post.
- `char/`: rig karakter (diadaptasi dari cast-bank repo wni) dan `render-chars.tsx` yang menghasilkan SVG karakter ke `assets/char/`.

```bash
node src/build.mjs && node src/render.mjs
```

Sistem visual: palet oranye #F39A1E + biru #1F7FC4 (dari logo) di atas cream; wordmark Montserrat 800;
judul Inter Tight bold dengan kata kunci DM Serif Display italic; karakter flat SVG tanpa gambar AI.

Render ulang karakter:

```bash
cd char && npm install && npx esbuild render-chars.tsx --bundle --platform=node --format=cjs --jsx=automatic --outfile=build/render.cjs && node build/render.cjs && cp out/*.svg ../assets/char/
```
