# Rework desain + karakter 3D (25 Des 2026, menunggu persetujuan Angga)

Arahan Angga: jangan pakai AI generatif, pakai karakter 2D yang sudah ada sebagai dasar; gaya post lama lebih disukai daripada percobaan pertama.

- `rig3d/rig.py`: karakter v7 (`char/FigureV7.tsx`, `cast.tsx`) dibangun ulang sebagai geometri 3D lewat kode (SDF ke mesh, dirender Blender Cycles).
  Tokoh: laila, dinda, nisa, tari, dimas, aisyah, zahra, fajar. Pose = posisi tangan, arah kepala, arah mata, mulut. Kerudung selalu membungkus leher sampai dada.
- `rig3d/adegan.py`: adegan per post. `python adegan.py <nama> [draft]`, hasil ke `aset3d/`. Butuh Python 3.13 + `pip install bpy scikit-image scipy`.
  Draft selesai kurang dari 1 menit, kualitas akhir sekitar 2 sampai 9 menit per gambar di 4 core.
- `build.py`: layout v2 dari `jadwal/feedv3.py`, teks lebih besar, adegan 3D memenuhi kanvas. Hasil ke `hasil/`, bingkai foto organik transparan ke `frame/`.

## Template konten organik (`template.py`, dari catatan Angga 25 Des)

`python3 template.py` membuat `template/template-<jenis>-<feed|story>-<cream|blue|orange>.png` (area foto transparan, tanpa isian), `template/template.json`
(kotak foto dan posisi teks, dipakai aplikasi foto), dan `template/contoh/*.jpg`. PNG tidak masuk git; salinannya di folder proyek `template-organik/`.

| Jenis | Isi dari catatan | Yang diisi |
|---|---|---|
| belajar | dokumentasi kegiatan belajar | foto, keterangan, judul |
| testimoni | testimoni wali murid atau murid | foto, kutipan, dari siapa |
| konsultasi | chat atau konsultasi wali murid dengan minpres (Kak Dinda) | screenshot, judul, topik |
| prestasi | nilai 100, UTS, UAS, TKA, dan lomba tingkat apa pun | foto siswa, nama, pencapaian, keterangan |
| evaluasi | hasil belajar, masukan orang tua, diskusi, kesan murid | foto, judul, catatan |

Isinya selalu dari dokumentasi asli dan atas izin wali murid. Nama dan nomor di screenshot chat ditutup. Jangan mengarang kutipan, nama, atau nilai.

## Post feed mingguan (`minggu5.py`)

`rig3d/minggu5.py <nama> [draft]` merender adegan ke `aset3d/m5-*.png`; `python3 minggu5.py` menyusun 9 post (15 gambar) untuk 4–10 Januari 2027 ke `hasil-minggu5/`,
lengkap dengan `caption-dan-jadwal.md` dan `00-grid.jpg` (tampilan profil). Slot yang kosong disisakan untuk dokumentasi asli.
Jadwal TKA 2027 di post 04: taklimat media Pusat Asesmen Pendidikan 23 Des 2026 (detikEdu, 27 Des 2026). Cek ulang sebelum tayang 6 Januari.
