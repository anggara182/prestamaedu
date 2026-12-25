// Semua hal tentang frame ada di sini. Untuk ganti desain: timpa PNG di frames/ (ukuran sama)
// lalu sesuaikan angka di bawah kalau posisi tulisannya berubah. Satuan: piksel pada gambar jadi.
window.FRAMES = {
  modes: {
    story: {
      label: 'Story', width: 1080, height: 1920,
      photoHeight: 1420,               // tinggi area foto, sisanya tertutup pita
      hasCaption: false,               // Story Instagram tidak memakai caption
      text: { x: 72, top: 1424, width: 936, lines: 2, size: 66, minSize: 44, lineHeight: 1.05, align: 'left' }
    },
    feed: {
      label: 'Feed', width: 1080, height: 1350,
      photoHeight: 1262,
      hasCaption: true,
      text: { x: 1008, top: 1243, width: 560, lines: 1, size: 32, minSize: 24, lineHeight: 1.2, align: 'right', second: true }
    }
  },
  colors: {
    blue:   { label: 'Biru',   swatch: '#1F7FC4', ink: '#FFFFFF' },
    orange: { label: 'Oranye', swatch: '#F39A1E', ink: '#12294A' },
    cream:  { label: 'Krem',   swatch: '#FBF8F3', ink: '#12294A' }
  },
  file: (mode, color) => `frames/frame-${mode}-${color}.png`,
  hashtags: '#PrestamaEducation #LesPrivatJogja #LesPrivatSD #LesPrivatSMP'
};
