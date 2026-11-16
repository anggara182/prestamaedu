// Builds src/posts.html containing every slide of the 9 activation posts.
// Each slide is a 1080x1350 .slide element with id "pXX-YY".
import { writeFileSync } from 'node:fs';

/* ---------- design primitives ---------- */

const TAGLINE = 'Langkah Pasti Menuju Prestasi';
const WA = 'WhatsApp 08xx-xxxx-xxxx'; // TODO: nomor asli

// Thin staircase motif: the "langkah" signature line.
function steps({ x, y, w = 420, n = 4, color = 'var(--orange)', o = 1, star = true }) {
  const sw = w / (n + 0.4), sh = sw * 0.55, h = sh * n + 40;
  let d = `M 4 ${h - 4}`;
  const dots = [];
  for (let i = 0; i < n; i++) {
    const x0 = sw * (i + 1), y0 = h - 4 - sh * i;
    d += ` L ${x0} ${y0} L ${x0} ${y0 - sh}`;
    dots.push([x0, y0 - sh]);
  }
  const [lx, ly] = dots[dots.length - 1];
  d += ` L ${lx + sw * 0.4} ${ly}`;
  const dotSvg = dots.slice(0, -1).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="${color}"/>`).join('');
  const sx = lx + sw * 0.4 + 24, sy = ly;
  const starSvg = star
    ? `<path transform="translate(${sx} ${sy})" d="M0 -22 C3 -6 6 -3 22 0 C6 3 3 6 0 22 C-3 6 -6 3 -22 0 C-6 -3 -3 -6 0 -22Z" fill="${color}"/>`
    : '';
  return `<svg class="motif" style="left:${x}px;top:${y}px;width:${w + 60}px;opacity:${o}" viewBox="-10 -30 ${w + 60} ${h + 40}">
    <path d="${d}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dotSvg}${starSvg}</svg>`;
}

function header(theme) {
  const logo = theme === 'cream' ? 'logo-navy.png' : 'logo-white.png';
  return `<div class="header"><img src="../assets/${logo}" class="logo"/><span class="wordmark">PRESTAMA</span></div>`;
}

function footer(right = '') {
  return `<div class="footer"><span>${TAGLINE}</span><span>${right}</span></div>`;
}

function slide(id, theme, body, { right = '' } = {}) {
  return `<section class="slide ${theme}" id="${id}">${header(theme)}${body}${footer(right)}</section>`;
}

const eyebrow = (t) => `<div class="eyebrow">${t}</div>`;

/* ---------- posts ---------- */
const S = [];

// 01 — Brand hero
S.push(slide('p01-01', 'orange', `
  ${eyebrow('Bimbel SD &amp; SMP &nbsp;·&nbsp; Offline &amp; Online')}
  <h1 class="h-hero">Langkah pasti<br/>menuju <em>prestasi.</em></h1>
  <p class="lead light" style="max-width:520px">Pendampingan belajar yang disesuaikan dengan gaya belajar setiap anak.</p>
  ${steps({ x: 640, y: 960, w: 320, n: 4, color: '#fff', o: 0.95 })}
`));

// 02 — Philosophy
S.push(slide('p02-01', 'cream', `
  ${eyebrow('Filosofi Kami')}
  <h1 class="h-xl">Setiap anak punya <em>caranya sendiri</em> untuk memahami.</h1>
  <div class="rule-list">
    <div><span class="num">01</span><span>Ada yang paham lewat <b>melihat</b>.</span></div>
    <div><span class="num">02</span><span>Ada yang paham lewat <b>mendengar</b>.</span></div>
    <div><span class="num">03</span><span>Ada yang harus <b>mencoba langsung</b>.</span></div>
  </div>
  <p class="lead" style="margin-top:56px">Di Prestama, cara belajar anak adalah titik awal kami.</p>
`));

// 03 — Why Prestama
S.push(slide('p03-01', 'cream', `
  ${eyebrow('Mengapa Prestama')}
  <h1 class="h-xl" style="font-size:88px;margin-bottom:40px">Belajar yang <em>menyesuaikan</em> anak, bukan sebaliknya.</h1>
  <div class="pillars">
    <div class="pillar"><span class="pn">01</span><h3>Metode personal</h3><p>Pendekatan belajar disusun berdasarkan gaya belajar tiap murid.</p></div>
    <div class="pillar"><span class="pn">02</span><h3>Tentor berpengalaman</h3><p>Terbiasa mendampingi beragam karakter murid, dari yang aktif hingga yang pemalu.</p></div>
    <div class="pillar"><span class="pn">03</span><h3>Offline &amp; online</h3><p>Belajar di kelas Prestama atau dari rumah, dengan pendampingan yang sama.</p></div>
  </div>
`));

// 04 — Learning styles carousel
S.push(slide('p04-01', 'orange', `
  ${eyebrow('Kenali Gaya Belajar Anak')}
  <h1 class="h-hero" style="font-size:132px">Anak Anda belajar dengan cara <em>yang mana?</em></h1>
  <div class="swipe">Geser untuk mengenali &nbsp;→</div>
  ${steps({ x: 600, y: 900, w: 360, n: 3, color: '#fff', o: 0.9 })}
`, { right: '1 / 5' }));

const styles = [
  ['Visual', 'Belajar lewat melihat',
    ['Mudah mengingat lewat gambar, warna, dan diagram', 'Senang mencatat dan membuat coretan', 'Lebih fokus jika materi ditunjukkan, bukan hanya dijelaskan', 'Mudah terdistraksi oleh hal yang berantakan'],
    ['Gunakan peta pikiran dan stabilo warna', 'Tempel ringkasan materi di meja belajar']],
  ['Auditori', 'Belajar lewat mendengar',
    ['Mudah mengingat apa yang didengar', 'Senang bercerita dan berdiskusi', 'Sering membaca dengan bersuara', 'Mudah terganggu oleh suara bising'],
    ['Minta anak menjelaskan ulang materi dengan kata-katanya', 'Ubah hafalan menjadi irama atau lagu']],
  ['Kinestetik', 'Belajar lewat bergerak & mencoba',
    ['Sulit duduk diam terlalu lama', 'Lebih paham setelah mencoba langsung', 'Senang merakit, menyusun, dan bergerak', 'Sering memakai gerakan tangan saat bicara'],
    ['Gunakan benda nyata seperti koin atau balok saat berhitung', 'Beri jeda gerak singkat setiap 20–25 menit']],
];
styles.forEach(([name, sub, traits, tips], i) => {
  S.push(slide(`p04-0${i + 2}`, 'cream', `
    <div class="style-head"><span class="bignum">0${i + 1}</span><div><h1 class="h-l">${name}</h1><div class="sub">${sub}</div></div></div>
    <div class="label">Ciri-cirinya</div>
    <ul class="checks">${traits.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="tipbox"><div class="label" style="margin:0 0 18px">Cara mendampingi di rumah</div>
      ${tips.map((t) => `<p>— ${t}</p>`).join('')}</div>
  `, { right: `${i + 2} / 5` }));
});

S.push(slide('p04-05', 'navy', `
  ${eyebrow('Langkah Selanjutnya')}
  <h1 class="h-xl">Belum yakin? <em>Kenali bersama kami.</em></h1>
  <p class="lead light" style="max-width:820px">Tentor Prestama membantu memetakan gaya belajar anak sebelum menyusun langkah belajarnya.</p>
  <div class="cta">Konsultasi via ${WA}</div>
  ${steps({ x: 560, y: 930, w: 380, n: 3, color: 'var(--orange)' })}
`, { right: '5 / 5' }));

// 05 — Approach carousel
S.push(slide('p05-01', 'cream', `
  ${eyebrow('Pendekatan Kami')}
  <h1 class="h-hero" style="color:var(--ink)">Kenali dulu,<br/><em>baru ajari.</em></h1>
  <p class="lead" style="max-width:700px">Empat langkah yang kami jalani bersama setiap murid.</p>
  <div class="swipe dark">Geser &nbsp;→</div>
  ${steps({ x: 540, y: 880, w: 420, n: 4 })}
`, { right: '1 / 2' }));

S.push(slide('p05-02', 'cream', `
  ${eyebrow('Empat Langkah Prestama')}
  <div class="timeline">
    <div class="tl"><span class="dot"></span><span class="tn">01</span><div><h3>Mengenali</h3><p>Memetakan gaya belajar dan kemampuan awal murid.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">02</span><div><h3>Merancang</h3><p>Menyusun langkah belajar yang sesuai dengan kebutuhannya.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">03</span><div><h3>Mendampingi</h3><p>Tentor mengajar dengan metode yang paling cocok, di kelas maupun online.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">04</span><div><h3>Mengevaluasi</h3><p>Perkembangan dipantau dan dikomunikasikan kepada orang tua.</p></div></div>
  </div>
`, { right: '2 / 2' }));

// 06 — Challenge
S.push(slide('p06-01', 'cream', `
  ${eyebrow('Tantangan Prestama &nbsp;·&nbsp; Matematika SD')}
  <h1 class="h-l" style="margin-bottom:44px">Bisa jawab dalam<br/><em>30 detik?</em></h1>
  <div class="qcard">
    <p class="q">Ibu membeli 2½ kg gula, lalu memakai ¾ kg untuk membuat kue. Berapa sisa gula Ibu?</p>
    <div class="opts"><div><b>A</b>1½ kg</div><div><b>B</b>1¾ kg</div><div><b>C</b>2¼ kg</div><div><b>D</b>1¼ kg</div></div>
  </div>
  <p class="lead small" style="margin-top:44px">Tulis jawaban di kolom komentar. Pembahasan lengkap di Story besok.</p>
`));

// 07 — Tutors
S.push(slide('p07-01', 'navy', `
  ${eyebrow('Tentor Prestama')}
  <h1 class="h-xl">Berpengalaman mendampingi <em>beragam karakter</em> murid.</h1>
  <div class="chips">
    <span>Yang aktif dan sulit diam</span><span>Yang pemalu</span><span>Yang cepat bosan</span><span>Yang butuh waktu lebih</span>
  </div>
  <p class="lead light" style="margin-top:56px;max-width:820px">Setiap murid mendapat pendampingan yang sesuai dengan dirinya.</p>
`));

// 08 — TKA carousel
S.push(slide('p08-01', 'navy', `
  ${eyebrow('Info Pendidikan &nbsp;·&nbsp; SD &amp; SMP')}
  <h1 class="h-hero" style="font-size:150px">TKA 2027<br/><em>sudah dekat.</em></h1>
  <p class="lead light" style="max-width:760px">Jadwal, mata uji, dan kegunaannya untuk SPMB jalur prestasi.</p>
  <div class="swipe">Geser &nbsp;→</div>
  ${steps({ x: 560, y: 900, w: 380, n: 3, color: 'var(--orange)' })}
`, { right: '1 / 2' }));

S.push(slide('p08-02', 'cream', `
  ${eyebrow('Tes Kemampuan Akademik 2027')}
  <table class="sched">
    <tr><td>Pendaftaran</td><td>6 Jan – 7 Feb 2027</td></tr>
    <tr><td>Simulasi</td><td>1 – 4 Feb 2027</td></tr>
    <tr><td>Ujian SMP/MTs</td><td>29 Mar – 4 Apr 2027</td></tr>
    <tr><td>Ujian SD/MI</td><td>5 – 11 Apr 2027</td></tr>
  </table>
  <div class="infogrid">
    <div><div class="label">Mata uji</div><p>Matematika &amp; Bahasa Indonesia</p></div>
    <div><div class="label">Kegunaan</div><p>Nilai dipakai di SPMB jalur prestasi; bobot berbeda tiap daerah</p></div>
  </div>
  <p class="note">Jadwal sementara berdasarkan pemberitaan media. Pantau informasi resmi Kemendikdasmen.</p>
`, { right: '2 / 2' }));

// 09 — Programs + CTA
S.push(slide('p09-01', 'orange', `
  ${eyebrow('Program Belajar SD &amp; SMP')}
  <h1 class="h-xl" style="color:#fff">Di kelas atau dari rumah, <em>langkahnya tetap pasti.</em></h1>
  <div class="modes">
    <div class="mode"><div class="label">Kelas Offline</div><h3>Tatap muka</h3><p>Belajar langsung bersama tentor di kelas Prestama.</p></div>
    <div class="mode"><div class="label">Kelas Online</div><h3>Dari rumah</h3><p>Pendampingan tentor yang sama, tanpa perlu berangkat.</p></div>
  </div>
  <div class="cta light">Konsultasi &amp; pendaftaran: ${WA}</div>
`));

/* ---------- page ---------- */
const css = `
@import url('../fonts/fonts.css');
:root{--ink:#15233F;--muted:#5A6478;--cream:#FAF5EC;--paper:#FFFFFF;--line:#E7DDCB;--orange:#F28C1B;--orange-d:#D96F06;--tint:#FDEBD3;}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#ddd;font-family:Inter,sans-serif}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;padding:200px 96px 150px;margin:0 0 40px;-webkit-font-smoothing:antialiased}
.slide.cream{background:var(--cream);color:var(--ink)}
.slide.orange{background:radial-gradient(120% 90% at 85% 10%,#F9A846 0%,#F28C1B 55%,#E57A0C 100%);color:#fff}
.slide.navy{background:radial-gradient(120% 90% at 85% 0%,#1E3158 0%,#15233F 60%,#101B33 100%);color:#fff}
.header{position:absolute;top:72px;left:96px;right:96px;display:flex;align-items:center;gap:18px}
.logo{height:52px}
.wordmark{font:600 22px/1 Inter;letter-spacing:.32em}
.footer{position:absolute;left:96px;right:96px;bottom:72px;display:flex;justify-content:space-between;padding-top:24px;border-top:1.5px solid currentColor;font:500 20px/1 Inter;letter-spacing:.08em;opacity:.7}
.eyebrow{font:600 22px/1.2 Inter;letter-spacing:.22em;text-transform:uppercase;color:var(--orange-d);margin-bottom:36px}
.orange .eyebrow{color:#fff;opacity:.92}
.navy .eyebrow{color:var(--orange)}
h1{font-family:'DM Serif Display',serif;font-weight:400;letter-spacing:-.015em}
h1 em{font-style:italic}
.cream h1 em{color:var(--orange-d)}
.orange h1 em{color:var(--ink)}
.navy h1 em{color:var(--orange)}
.h-hero{font-size:168px;line-height:.96;margin-bottom:48px}
.h-xl{font-size:104px;line-height:1.02;margin-bottom:56px}
.h-l{font-size:92px;line-height:1}
.lead{font:400 34px/1.5 Inter;color:var(--muted)}
.lead.light{color:rgba(255,255,255,.88)}
.lead.small{font-size:28px}
.rule-list>div{display:flex;align-items:baseline;gap:28px;padding:30px 0;border-top:1.5px solid var(--line);font:400 36px/1.3 Inter}
.rule-list>div:last-child{border-bottom:1.5px solid var(--line)}
.rule-list b{font-weight:600}
.num,.pn,.tn{font:italic 400 34px/1 'DM Serif Display';color:var(--orange-d)}
.pillars{display:grid;gap:0}
.pillar{display:grid;grid-template-columns:90px 1fr;column-gap:24px;padding:28px 0;border-top:1.5px solid var(--line)}
.pillar:last-child{border-bottom:1.5px solid var(--line)}
.pillar .pn{grid-row:span 2;font-size:44px}
.pillar h3{font:600 38px/1.2 Inter;margin-bottom:10px}
.pillar p{font:400 28px/1.45 Inter;color:var(--muted)}
.swipe{position:absolute;left:96px;bottom:200px;font:600 24px/1 Inter;letter-spacing:.14em;text-transform:uppercase}
.swipe.dark{color:var(--ink)}
.motif{position:absolute;z-index:0}
.style-head{display:flex;align-items:center;gap:40px;margin:0 0 56px}
.bignum{font:italic 400 200px/.8 'DM Serif Display';color:var(--orange)}
.sub{font:500 30px/1.3 Inter;color:var(--muted);margin-top:14px}
.label{font:600 20px/1 Inter;letter-spacing:.2em;text-transform:uppercase;color:var(--orange-d);margin:0 0 22px}
.checks{list-style:none;margin-bottom:48px}
.checks li{position:relative;padding:20px 0 20px 48px;border-top:1.5px solid var(--line);font:400 32px/1.4 Inter}
.checks li:last-child{border-bottom:1.5px solid var(--line)}
.checks li:before{content:'';position:absolute;left:4px;top:36px;width:14px;height:14px;border-radius:50%;background:var(--orange)}
.tipbox{background:#fff;border-radius:28px;padding:40px 44px;box-shadow:0 18px 40px rgba(21,35,63,.07)}
.tipbox p{font:500 30px/1.5 Inter;color:var(--ink)}
.cta{display:inline-block;margin-top:24px;padding:28px 44px;border-radius:999px;background:var(--orange);color:#fff;font:600 28px/1 Inter}
.cta.light{background:#fff;color:var(--ink);margin-top:52px}
.timeline{position:relative;margin-top:20px}
.timeline:before{content:'';position:absolute;left:11px;top:30px;bottom:60px;width:2px;background:var(--line)}
.tl{position:relative;display:grid;grid-template-columns:24px 80px 1fr;column-gap:28px;align-items:start;padding:0 0 64px}
.tl .dot{width:24px;height:24px;border-radius:50%;background:var(--cream);border:4px solid var(--orange);margin-top:12px;z-index:1}
.tl .tn{font-size:52px}
.tl h3{font:400 60px/1 'DM Serif Display';margin-bottom:14px}
.tl p{font:400 30px/1.45 Inter;color:var(--muted)}
.qcard{background:#fff;border-radius:32px;padding:60px 56px;box-shadow:0 22px 50px rgba(21,35,63,.08)}
.q{font:500 40px/1.45 Inter;margin-bottom:48px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.opts div{display:flex;align-items:center;gap:22px;padding:26px 30px;border:1.5px solid var(--line);border-radius:20px;font:500 34px/1 Inter}
.opts b{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--tint);color:var(--orange-d);font:600 26px/1 Inter}
.chips{display:flex;flex-wrap:wrap;gap:18px}
.chips span{padding:22px 34px;border:1.5px solid rgba(255,255,255,.35);border-radius:999px;font:500 30px/1 Inter}
.sched{width:100%;border-collapse:collapse;margin-bottom:56px}
.sched td{padding:30px 0;border-top:1.5px solid var(--line);font:400 32px/1.2 Inter}
.sched tr:last-child td{border-bottom:1.5px solid var(--line)}
.sched td:last-child{text-align:right;font:400 40px/1 'DM Serif Display'}
.infogrid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:44px}
.infogrid>div{background:#fff;border-radius:24px;padding:36px;box-shadow:0 18px 40px rgba(21,35,63,.06)}
.infogrid p{font:500 28px/1.4 Inter}
.note{font:italic 400 22px/1.4 Inter;color:var(--muted)}
.modes{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.mode{background:rgba(255,255,255,.96);color:var(--ink);border-radius:28px;padding:44px 40px}
.mode h3{font:400 54px/1 'DM Serif Display';margin-bottom:16px}
.mode p{font:400 27px/1.45 Inter;color:var(--muted)}
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S.join('\n')}</body></html>`;
writeFileSync(new URL('./posts.html', import.meta.url), html);
console.log(`built ${S.length} slides`);
