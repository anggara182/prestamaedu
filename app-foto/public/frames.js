// Semua hal tentang frame dan jenis konten ada di sini. Satuan: piksel pada gambar jadi.
// Untuk ganti desain umum: timpa berkas di frames/, lalu sesuaikan `photo` dan `box`.
// Untuk template khusus satu jenis konten: isi `templates`, contohnya ada di bawah.
window.FRAMES = {
  modes: {
    story: {
      label: 'Story', width: 1080, height: 1920,
      photo: { x: 54, y: 370, width: 972, height: 1014 },
      box: { x: 64, top: 1416, width: 456, height: 254 },  // berhenti di 1670, di atas tombol Instagram
      textScale: 1.2,
      hasCaption: false                                    // Story Instagram tidak memakai caption
    },
    feed: {
      label: 'Feed', width: 1080, height: 1350,
      photo: { x: 54, y: 154, width: 972, height: 924 },
      box: { x: 64, top: 1108, width: 570, height: 206 },
      textScale: 1,
      hasCaption: true
    }
  },
  colors: {
    blue:   { label: 'Biru',   swatch: '#1F7FC4', ink: '#FFFFFF' },
    orange: { label: 'Oranye', swatch: '#F39A1E', ink: '#1D1D1F' },
    cream:  { label: 'Krem',   swatch: '#FBF8F3', ink: '#1D1D1F' }
  },
  // Teks ditumpuk dari atas ke bawah di dalam `box`. Kalau tidak muat, semuanya mengecil bersama.
  kinds: {
    belajar: {
      label: 'Dokumentasi belajar',
      photoHint: 'Foto kegiatan belajar',
      captionHint: 'Ceritakan yang dipelajari hari ini',
      tag: '#BelajarBarengPrestama',
      slots: [
        { id: 'judul', label: 'Judul', max: 45, size: 46, weight: 700, lines: 2 },
        { id: 'keterangan', label: 'Keterangan', max: 70, size: 30, weight: 500, lines: 2 }
      ]
    },
    testimoni: {
      label: 'Testimoni dan konsultasi',
      photoHint: 'Foto atau screenshot chat dengan Minpres',
      captionHint: 'Ceritakan konteks testimoninya',
      tag: '#TestimoniPrestama',
      slots: [
        { id: 'kutipan', label: 'Kutipan asli', max: 110, size: 36, weight: 700, lines: 4, quote: true },
        { id: 'dari', label: 'Dari siapa', hint: 'Misalnya: wali murid kelas 5', max: 40, size: 28, weight: 500, lines: 1 }
      ]
    },
    prestasi: {
      label: 'Prestasi siswa',
      photoHint: 'Foto siswa, hasil ulangan, atau piala',
      captionHint: 'Ceritakan prosesnya dan beri selamat',
      tag: '#PrestasiSiswaPrestama',
      slots: [
        { id: 'capaian', label: 'Pencapaian', hint: 'Misalnya: Nilai 100 atau Juara 2', max: 24, size: 66, weight: 700, lines: 1 },
        { id: 'keterangan', label: 'Ulangan atau lomba', hint: 'Misalnya: UTS Matematika atau LCC', max: 60, size: 30, weight: 500, lines: 2 },
        { id: 'nama', label: 'Nama siswa', hint: 'Boleh nama panggilan saja', max: 32, size: 32, weight: 700, lines: 1 }
      ]
    },
    evaluasi: {
      label: 'Hasil dan evaluasi',
      photoHint: 'Foto diskusi, catatan, atau screenshot chat',
      captionHint: 'Ceritakan perkembangan dan langkah berikutnya',
      tag: '#EvaluasiBelajar',
      slots: [
        { id: 'judul', label: 'Judul', max: 45, size: 44, weight: 700, lines: 2 },
        { id: 'catatan', label: 'Catatan perkembangan', max: 100, size: 30, weight: 500, lines: 3 }
      ]
    }
  },
  // Template khusus. Hanya yang berbeda dari `modes` yang perlu ditulis, misalnya:
  // prestasi: { story: { file: color => `frames/template-prestasi-story-${color}.webp`, box: { x: 64, top: 1400, width: 600, height: 260 } } }
  templates: {},
  file: (mode, color) => `frames/frame-${mode}-${color}.webp`,
  hashtags: '#PrestamaEducation #LesPrivatJogja #LesPrivatSD #LesPrivatSMP'
};
