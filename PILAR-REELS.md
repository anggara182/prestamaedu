# Pilar Reels Prestama (6× seminggu mulai 4 Januari 2027)

Semua Reels: 1080×1920, 30 fps, aman untuk Reels dan Story (konten penting di y 260–1580, kanan bawah kosong untuk ikon),
VO Siti lewat ai33 satu take, timing kata dari ElevenLabs forced alignment, −14 LUFS.
Pembuka dan CTA berlatar oranye tanpa subtitle; bagian penjelasan berlatar cream dengan subtitle blur ala Apple (biru gelap, maks 4 kata).
Komponen bersama: `video/src/kit.tsx` (header, subtitle, tombol Follow, musik, SFX).

| Hari | Pilar | Label header | Isi | Contoh |
|---|---|---|---|---|
| Senin | **Tips Ngajar di Rumah** | `TIPS NGAJAR #N` | Semi-parenting tapi akademik: cara Bunda menemani anak belajar satu materi. Hook masalah → contoh soal → 3 langkah → ringkasan → CTA simpan + follow | `TipsNgajar01.tsx` (soal cerita) |
| Kamis | **Bahas Soal** | `BAHAS SOAL #N` | Template final di `CLAUDE.md`. Pasangan Tantangan feed hari Rabu | `BahasSoal03.tsx` |
| Sabtu | **Trik Kilat** | `TRIK KILAT #N` | ±35 dtk, satu trik, **3 contoh** demo close-up (penanda ●●●), CTA: coba soal di komentar + follow | `TrikKilat01.tsx` (perkalian 9 pakai jari: 9×3, 9×7, 9×9) |
| Selasa | **Kenapa, Kak?** | `KENAPA, KAK? #N` | Satu pertanyaan IPA yang wajar ditanyakan anak. Hook → lihat dari dekat → sebab → istilah → coba di rumah → CTA tulis pertanyaan | `Reels3D.tsx` `KenapaKak01` (es mengapung) |
| Jumat | **Siap TKA** | `SIAP TKA #N` | Satu soal latihan buatan sendiri (tulis "soal latihan"), tandai yang ditanya → langkah → cek lagi. Jadwal TKA hanya disebut kalau ada sumber resmi | `SiapTka01` (sisa gula) |
| Minggu | **Cerita Les** | `CERITA LES #N` | Cerita tokoh rekaan dengan adegan 3D penuh, caption wajib menyebut "cerita ilustrasi". Testimoni, nilai, dan prestasi nyata hanya dari dokumentasi asli dengan izin | `CeritaLes01` (kertas lipat Dika) |

Warna pembuka/penutup dan cover: Tips Ngajar oranye, Kenapa Kak cream, Bahas Soal biru, Siap TKA oranye, Trik Kilat cream, Cerita Les biru.

Satu tema per minggu menyatukan semuanya (Minggu 2: soal cerita).
Soal cerita (di pilar mana pun) selalu diberi adegan cerita beranimasi saat soalnya dibacakan: `video/src/story.tsx`
(`RaniStory` untuk Tips Ngajar #1, `IbuStory` untuk Bahas Soal #3).
Nada selalu positif: tidak menyalahkan orang tua atau anak. Jangan pakai kata "hayo" di VO (pelafalannya aneh).

## Produksi

```bash
cd video/vo && python3 make_vo.py <folder-episode>   # lines.json + script.txt -> raw.mp3, timing.json, vo.wav
```
Salin `vo.wav` ke `video/public/vo-<ep>.wav` dan `timing.json` ke `video/src/timing-<ep>.json`, daftarkan komposisi di `Root.tsx`, lalu render
dan normalisasi seperti di `README.md`.

### Reels dengan karakter 3D (sejak Januari 2027)

- Tokoh dan properti dibuat dengan kode di Blender (`desain-3d/rig3d/`, tanpa gambar AI). `python reels.py <nama> [draft]` → `video/public/r3d/<nama>/`
  (latar + 10 gambar gerak + 2 gambar kedip), lalu `python3 video/meta_r3d.py`.
- Komponen gaya v2: `video/src/r3d.tsx` (tokoh bergerak, kepala, kartu, pilihan, ajakan). Isi episode: `video/src/Reels3D.tsx`.
- Cek gambar diam: `node stills.mjs <Komposisi>:<detik>,<detik>`; render + normalisasi + cover: `bash render_r3d.sh <Komposisi> <nama-file> <ep>`.
- Kalau kuota forced alignment ElevenLabs habis: `video/vo/align_lokal.py` (MMS lokal, selisih rata-rata 0,013 dtk terhadap ElevenLabs di tk02).

## Kredit ai33 (VO Siti)
| Episode | Kredit |
|---|---|
| Tips Ngajar #1 | 864 |
| Bahas Soal #3 | 807 |
| Trik Kilat #1 | 422 (v1) + 526 (v2, 3 contoh) |
| CTA Bahas Soal tanpa "hayo" (disambung ke #1–#3) | 78 |
| Tips Ngajar #3 · Kenapa Kak #1 · Bahas Soal #5 | 605 · 705 · 664 |
| Siap TKA #1 · Trik Kilat #3 · Cerita Les #1 | 842 · 754 · 665 |
