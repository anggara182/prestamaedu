# Prestama Daily Post

Template dan aset konten Instagram Prestama (Bimbel SD & SMP).

- `src/build.mjs`: sumber desain dan copy seluruh slide (HTML/CSS).
- `src/render.mjs`: me-render setiap slide ke PNG 1080×1350 di `output/`.
- `CAPTIONS.md`: caption untuk tiap post.

```bash
node src/build.mjs && node src/render.mjs
```

Sistem visual: latar cream, oranye, dan navy; judul DM Serif Display; teks Inter;
motif tangga tipis sebagai simbol "langkah".
