// Isi formulir tiap jenis konten. Area foto, posisi teks, dan gambarnya ada di templates/ (lihat README).
// Kunci `max` dan `hint` mengikuti id teks di templates/template.json.
window.KINDS = {
  belajar: {
    label: 'Dokumentasi belajar',
    photoHint: 'Foto kegiatan belajar',
    captionHint: 'Ceritakan yang dipelajari hari ini',
    tag: '#BelajarBarengPrestama',
    consent: 'Pastikan orang tua sudah mengizinkan foto anaknya diposting.',
    max: { judul: 40, keterangan: 40 },
    hint: { keterangan: 'Misalnya: Matematika kelas 5, di rumah' }
  },
  testimoni: {
    named: true,
    label: 'Testimoni',
    photoHint: 'Foto wali murid atau murid',
    captionHint: 'Ceritakan konteks testimoninya',
    tag: '#TestimoniPrestama',
    consent: 'Pastikan pemilik testimoni mengizinkan kata-kata, nama, dan fotonya diposting.',
    max: { kutipan: 200, dari: 40 },
    hint: { kutipan: 'Tulis kata-kata aslinya', dari: 'Misalnya: Wali murid kelas 5' }
  },
  konsultasi: {
    label: 'Konsultasi Minpres',
    photoHint: 'Screenshot chat',
    captionHint: 'Ceritakan topik konsultasinya',
    tag: '#TanyaMinpres',
    consent: 'Cek lagi: nama, foto profil, dan nomor wali murid harus sudah ditutup, dan chat ini sudah diizinkan untuk diposting.',
    max: { judul: 30, keterangan: 90 },
    start: { judul: 'Ngobrol bareng Minpres' },
    hint: { keterangan: 'Topik yang dikonsultasikan' }
  },
  prestasi: {
    named: true,
    label: 'Prestasi siswa',
    photoHint: 'Foto siswa',
    captionHint: 'Ceritakan prosesnya dan beri selamat',
    tag: '#PrestasiSiswaPrestama',
    consent: 'Pastikan orang tua sudah mengizinkan foto, nama, dan nilai anaknya diposting.',
    max: { nama: 28, pencapaian: 18, keterangan: 80 },
    hint: { nama: 'Boleh nama panggilan saja', pencapaian: 'Misalnya: Nilai 100 atau Juara 2', keterangan: 'Misalnya: UTS Matematika atau LCC tingkat kota' }
  },
  evaluasi: {
    label: 'Hasil dan evaluasi',
    photoHint: 'Foto diskusi atau catatan',
    captionHint: 'Ceritakan perkembangan dan langkah berikutnya',
    tag: '#EvaluasiBelajar',
    consent: 'Pastikan orang tua sudah mengizinkan foto dan hasil belajar anaknya diposting.',
    max: { judul: 30, catatan: 160 },
    hint: { catatan: 'Hasil belajar, masukan orang tua, atau kesan murid' }
  }
};
window.MODES = {
  story: { label: 'Story', hasCaption: false },   // Story Instagram tidak memakai caption
  feed: { label: 'Feed', hasCaption: true }
};
window.COLORS = {
  blue: { label: 'Biru', swatch: '#1F7FC4' },
  orange: { label: 'Oranye', swatch: '#F39A1E' },
  cream: { label: 'Krem', swatch: '#FBF8F3' }
};
// Nama dan tanggal di kanan atas, sejajar logo. `named: true` = nama sudah punya tempat sendiri di templatenya.
window.STAMP = {
  x: 1016, width: 350, top: { feed: 59, story: 265 },   // tepi atas logo
  ink: { blue: '#FFFFFF', orange: '#0B2E52', cream: '#1D1D1F' }
};
window.HASHTAGS = '#PrestamaEducation #LesPrivatJogja #LesPrivatSD #LesPrivatSMP';
