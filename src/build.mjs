// Builds src/posts.html: every slide of the 9 activation posts for Prestama Education.
// Each slide is a 1080x1350 .slide element with id "pXX-YY". Render with src/render.mjs.
import { writeFileSync } from 'node:fs';

const TAGLINE = 'Langkah Pasti Menuju Prestasi';
const WA = '[08xx-xxxx-xxxx]'; // TODO: nomor WhatsApp asli

/* ---------- primitives ---------- */
// Aspect ratios (w/h) of each framing's viewBox, see char/render-chars.tsx.
const AR = { full: 680 / 1190, med: 660 / 760, close: 500 / 520, wide: 1360 / 720 };
const frameOf = (name) => name.split('-').pop();

// Character rising from a bottom edge (`bottom` = y of that edge), centred on x.
function char(name, { x, bottom = 1350, h, flip = false, z = 2 }) {
  const w = h * AR[frameOf(name)];
  return `<img class="char" src="../assets/char/${name}.svg" style="left:${x - w / 2}px;top:${bottom - h}px;height:${h}px;z-index:${z};${flip ? 'transform:scaleX(-1);' : ''}"/>`;
}
// Rounded tile that crops a character at its bottom edge.
function tile(name, { x, y, w, h, bg, ch, flip = false, pos = 'center' }) {
  const cw = ch * AR[frameOf(name)];
  const left = pos === 'center' ? (w - cw) / 2 : 0;
  return `<div class="tile" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg}">
    <img src="../assets/char/${name}.svg" style="left:${left}px;top:${h - ch}px;height:${ch}px;${flip ? 'transform:scaleX(-1);' : ''}"/></div>`;
}
const disc = ({ x, y, d, c }) =>
  `<div class="disc" style="left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;background:${c}"></div>`;

function header(theme, page = '') {
  const logo = theme === 'cream' ? 'logo-blue.png' : 'logo-white.png';
  return `<div class="header"><img src="../assets/${logo}" class="logo"/>
    <div class="wm"><span class="wm1">PRESTAMA</span><span class="wm2">EDUCATION</span></div>
    <span class="page">${page}</span></div>`;
}
const footer = () => `<div class="footer">${TAGLINE}</div>`;
const slide = (id, theme, body, { page = '' } = {}) =>
  `<section class="slide ${theme}" id="${id}">${header(theme, page)}${body}${footer()}</section>`;
const eyebrow = (t) => `<div class="eyebrow">${t}</div>`;

const TINT_B = '#E3F0FA', TINT_O = '#FDEBD3';
const S = [];

// 01 — Brand hero
S.push(slide('p01-01', 'orange', `
  ${eyebrow('Les privat SD &amp; SMP')}
  <h1 class="h1" style="font-size:132px">Langkah pasti<br/>menuju <em>prestasi.</em></h1>
  <p class="lead" style="max-width:420px">Tentor datang ke rumah. Cara belajarnya mengikuti anak.</p>
  ${disc({ x: 800, y: 1080, d: 620, c: 'rgba(255,255,255,.18)' })}
  ${char('sd-boy-point-med', { x: 640, h: 600, flip: true })}
  ${char('sd-girl-wave-med', { x: 900, h: 640 })}
`));

// 02 — Philosophy: three tiles, three ways of learning
const t2 = (name, label, sub, x, bg, ch) => `${tile(name, { x, y: 520, w: 280, h: 380, bg, ch })}
  <div class="tlabel" style="left:${x}px"><b>${label}</b><span>${sub}</span></div>`;
S.push(slide('p02-01', 'cream', `
  ${eyebrow('Filosofi kami')}
  <h1 class="h1" style="font-size:104px">Setiap anak punya <em>caranya sendiri.</em></h1>
  ${t2('sd-girl-mindmap-med', 'Visual', 'paham lewat melihat', 96, TINT_B, 420)}
  ${t2('sd-hijab-headphones-close', 'Auditori', 'paham lewat mendengar', 400, TINT_O, 360)}
  ${t2('sd-boy-blocks-med', 'Kinestetik', 'paham lewat mencoba', 704, TINT_B, 420)}
  <p class="lead" style="position:absolute;left:96px;right:96px;top:1086px;font-size:30px">Di Prestama Education, cara belajar anak adalah titik awal kami.</p>
`));

// 03 — Why Prestama
S.push(slide('p03-01', 'cream', `
  ${eyebrow('Mengapa Prestama Education')}
  <h1 class="h1" style="font-size:96px">Les privat yang <em>menyesuaikan</em> anak.</h1>
  <div class="pillars" style="width:540px">
    <div class="pillar"><span class="pn">01</span><div><h3>Privat &amp; personal</h3><p>Satu tentor fokus pada satu murid, dengan metode sesuai gaya belajarnya.</p></div></div>
    <div class="pillar"><span class="pn">02</span><div><h3>Tentor berpengalaman</h3><p>Terbiasa mendampingi beragam karakter murid.</p></div></div>
    <div class="pillar"><span class="pn">03</span><div><h3>Datang ke rumah</h3><p>Anak belajar di tempat paling nyaman baginya. Tersedia juga online.</p></div></div>
  </div>
  ${disc({ x: 880, y: 1150, d: 520, c: TINT_B })}
  ${char('tutor-point-med', { x: 840, h: 640, flip: true })}
`));

// 04 — Learning styles carousel
S.push(slide('p04-01', 'orange', `
  ${eyebrow('Kenali gaya belajar anak')}
  <h1 class="h1" style="font-size:118px">Anak Anda belajar dengan cara <em>yang mana?</em></h1>
  <div class="swipe">Geser untuk mengenali &nbsp;→</div>
  ${disc({ x: 800, y: 1120, d: 560, c: 'rgba(255,255,255,.18)' })}
  ${char('sd-girl-think-med', { x: 790, h: 660 })}
`, { page: '1 / 5' }));

const styles = [
  ['Visual', 'Belajar lewat melihat', 'sd-girl-mindmap-med', TINT_B, 330,
    ['Mudah mengingat lewat gambar, warna, dan diagram', 'Senang mencatat dan membuat coretan', 'Lebih fokus jika materi ditunjukkan', 'Mudah terdistraksi oleh hal yang berantakan'],
    ['Gunakan peta pikiran dan stabilo warna', 'Tempel ringkasan materi di meja belajar']],
  ['Auditori', 'Belajar lewat mendengar', 'sd-hijab-headphones-close', TINT_O, 300,
    ['Mudah mengingat apa yang didengar', 'Senang bercerita dan berdiskusi', 'Sering membaca dengan bersuara', 'Mudah terganggu oleh suara bising'],
    ['Minta anak menjelaskan ulang dengan kata-katanya', 'Ubah hafalan menjadi irama atau lagu']],
  ['Kinestetik', 'Belajar lewat bergerak & mencoba', 'sd-boy-blocks-med', TINT_B, 330,
    ['Sulit duduk diam terlalu lama', 'Lebih paham setelah mencoba langsung', 'Senang merakit, menyusun, dan bergerak', 'Sering memakai gerakan tangan saat bicara'],
    ['Gunakan benda nyata seperti koin atau balok', 'Beri jeda gerak singkat tiap 20–25 menit']],
];
styles.forEach(([name, sub, ch, bg, chh, traits, tips], i) => {
  S.push(slide(`p04-0${i + 2}`, 'cream', `
    <div class="kicker">0${i + 1} / 03</div>
    <h1 class="h1" style="font-size:112px;margin:8px 0 6px">${name}</h1>
    <div class="sub">${sub}</div>
    ${tile(ch, { x: 724, y: 196, w: 260, h: 300, bg, ch: chh })}
    <div class="label" style="margin-top:118px">Ciri-cirinya</div>
    <ul class="checks">${traits.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="tipbox"><div class="label">Cara mendampingi di rumah</div>
      ${tips.map((t) => `<p>${t}</p>`).join('')}</div>
  `, { page: `${i + 2} / 5` }));
});

S.push(slide('p04-05', 'blue', `
  ${eyebrow('Langkah selanjutnya')}
  <h1 class="h1" style="font-size:104px;max-width:880px">Belum yakin? <em>Kenali bersama kami.</em></h1>
  <p class="lead" style="max-width:500px">Tentor Prestama Education membantu memetakan gaya belajar anak sebelum menyusun langkah belajarnya.</p>
  <div class="cta">Konsultasi via WhatsApp<br/><b>${WA}</b></div>
  ${disc({ x: 830, y: 1150, d: 520, c: 'rgba(255,255,255,.12)' })}
  ${char('tutor-wave-med', { x: 820, h: 640 })}
`, { page: '5 / 5' }));

// 05 — Approach carousel
S.push(slide('p05-01', 'cream', `
  ${eyebrow('Pendekatan kami')}
  <h1 class="h1" style="font-size:124px">Kenali dulu,<br/><em>baru ajari.</em></h1>
  <p class="lead" style="max-width:640px">Empat langkah yang kami jalani bersama setiap murid, langsung di rumah.</p>
  ${tile('scene-desk-wide', { x: 96, y: 690, w: 888, h: 470, bg: TINT_B, ch: 470 })}
  <div class="swipe" style="bottom:120px;left:auto;right:96px">Geser &nbsp;→</div>
`, { page: '1 / 2' }));

S.push(slide('p05-02', 'cream', `
  ${eyebrow('Empat langkah Prestama')}
  <div class="timeline">
    <div class="tl"><span class="dot"></span><span class="tn">01</span><div><h3>Mengenali</h3><p>Memetakan gaya belajar dan kemampuan awal murid.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">02</span><div><h3>Merancang</h3><p>Menyusun langkah belajar yang sesuai kebutuhannya.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">03</span><div><h3>Mendampingi</h3><p>Tentor datang ke rumah atau mengajar online, dengan metode yang paling cocok.</p></div></div>
    <div class="tl"><span class="dot"></span><span class="tn">04</span><div><h3>Mengevaluasi</h3><p>Perkembangan dipantau dan dikomunikasikan kepada orang tua.</p></div></div>
  </div>
`, { page: '2 / 2' }));

// 06 — Challenge
S.push(slide('p06-01', 'cream', `
  ${eyebrow('Tantangan Prestama · Matematika SD')}
  <h1 class="h1" style="font-size:84px">Bisa jawab dalam<br/><em>30 detik?</em></h1>
  ${tile('sd-boy-think-close', { x: 764, y: 200, w: 220, h: 220, bg: TINT_O, ch: 230 }).replace('class="tile"', 'class="tile round"')}
  <div class="qcard">
    <p class="q">Ibu membeli 2½ kg gula, lalu memakai ¾ kg untuk membuat kue. Berapa sisa gula Ibu?</p>
    <div class="opts"><div><b>A</b>1½ kg</div><div><b>B</b>1¾ kg</div><div><b>C</b>2¼ kg</div><div><b>D</b>1¼ kg</div></div>
  </div>
  <p class="lead" style="margin-top:36px;font-size:27px">Tulis jawaban di kolom komentar. Pembahasan lengkap di Story besok.</p>
`));

// 07 — Tutors
S.push(slide('p07-01', 'blue', `
  ${eyebrow('Tentor Prestama')}
  <h1 class="h1" style="font-size:100px">Berpengalaman dengan <em>beragam karakter</em> murid.</h1>
  <div class="chips" style="width:560px">
    <span>Yang aktif dan sulit diam</span><span>Yang pemalu</span><span>Yang cepat bosan</span><span>Yang butuh waktu lebih</span>
  </div>
  <p class="lead" style="margin-top:40px;max-width:500px">Setiap murid didampingi sesuai dirinya, langsung di rumah.</p>
  ${disc({ x: 860, y: 1160, d: 520, c: 'rgba(255,255,255,.12)' })}
  ${char('tutor-stand-med', { x: 780, h: 600 })}
  ${char('sd-hijab-book-med', { x: 960, h: 440 })}
`));

// 08 — TKA carousel
S.push(slide('p08-01', 'blue', `
  ${eyebrow('Info pendidikan · SD &amp; SMP')}
  <h1 class="h1" style="font-size:150px">TKA 2027<br/><em>sudah dekat.</em></h1>
  <p class="lead" style="max-width:480px">Jadwal, mata uji, dan kegunaannya untuk SPMB jalur prestasi.</p>
  <div class="swipe">Geser &nbsp;→</div>
  ${disc({ x: 820, y: 1150, d: 560, c: 'rgba(255,255,255,.12)' })}
  ${char('smp-boy-book-med', { x: 700, h: 600 })}
  ${char('sd-girl-book-med', { x: 930, h: 500 })}
`, { page: '1 / 2' }));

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
    <div><div class="label">Kegunaan</div><p>Dipakai di SPMB jalur prestasi; bobot berbeda tiap daerah</p></div>
  </div>
  <p class="note">Jadwal sementara berdasarkan pemberitaan media. Pantau informasi resmi Kemendikdasmen.</p>
`, { page: '2 / 2' }));

// 09 — Home & online + CTA
S.push(slide('p09-01', 'orange', `
  ${eyebrow('Program les privat SD &amp; SMP')}
  <h1 class="h1" style="font-size:88px">Tentor datang ke rumah. <em>Atau online.</em></h1>
  ${tile('scene-desk-wide', { x: 96, y: 452, w: 888, h: 470, bg: 'rgba(255,255,255,.22)', ch: 470 })}
  <div class="modes">
    <div class="mode"><div class="label">Privat di rumah</div><h3>Tentor yang datang</h3><p>Belajar di tempat paling nyaman bagi anak.</p></div>
    <div class="mode"><div class="label">Privat online</div><h3>Dari mana saja</h3><p>Pendampingan tentor yang sama, lewat layar.</p></div>
  </div>
  <div class="cta light">Konsultasi &amp; pendaftaran · <b>WhatsApp ${WA}</b></div>
`));

/* ---------- page ---------- */
const css = `
@import url('../fonts/fonts.css');
:root{--ink:#1D1D1F;--muted:#6B6F76;--cream:#FBF8F3;--line:#E9E2D6;--orange:#F39A1E;--orange-d:#C96F00;--blue:#1F7FC4;--blue-d:#0F4E86;--tintb:#E3F0FA;--tinto:#FDEBD3}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#ddd;font-family:Inter,sans-serif}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;padding:200px 96px 150px;margin:0 0 40px;-webkit-font-smoothing:antialiased}
.slide.cream{background:var(--cream);color:var(--ink)}
.slide.orange{background:radial-gradient(120% 90% at 85% 8%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%);color:#fff}
.slide.blue{background:radial-gradient(120% 90% at 85% 0%,#3497DC 0%,#1F7FC4 55%,#166AAA 100%);color:#fff}
.header{position:absolute;top:70px;left:96px;right:96px;display:flex;align-items:center;gap:14px;z-index:6}
.logo{height:52px}
.wm{display:flex;flex-direction:column;font-family:Montserrat,sans-serif;font-weight:800;line-height:.92;letter-spacing:.01em}
.wm1{font-size:27px;color:var(--orange)}
.wm2{font-size:21.8px;color:var(--blue);letter-spacing:.035em}
.orange .wm1{color:#fff}.orange .wm2{color:var(--blue-d)}
.blue .wm1{color:#FFB547}.blue .wm2{color:#fff}
.page{margin-left:auto;font:600 22px/1 'Inter Tight';opacity:.6}
.footer{position:absolute;left:96px;bottom:66px;font:500 20px/1 'Inter Tight';opacity:.6;z-index:6}
.eyebrow{font:600 28px/1.2 'Inter Tight';color:var(--orange-d);margin-bottom:22px;position:relative;z-index:3}
.orange .eyebrow{color:#fff;opacity:.92}
.blue .eyebrow{color:#FFC266}
.h1{font-family:'Inter Tight',sans-serif;font-weight:700;letter-spacing:-.045em;line-height:.98;margin-bottom:36px;position:relative;z-index:3}
.h1 em{font:italic 400 1.04em/1 'DM Serif Display',serif;letter-spacing:-.01em}
.cream .h1 em{color:var(--blue)}
.orange .h1 em{color:var(--blue-d)}
.blue .h1 em{color:#FFC266}
.lead{font:400 32px/1.42 Inter;letter-spacing:-.01em;color:var(--muted);position:relative;z-index:3}
.orange .lead{color:rgba(255,255,255,.92)}
.blue .lead{color:rgba(255,255,255,.85)}
.char{position:absolute}
.disc{position:absolute;border-radius:50%;z-index:1}
.tile{position:absolute;overflow:hidden;border-radius:36px;z-index:2}
.tile.round{border-radius:50%}
.tile img{position:absolute}
.tlabel{position:absolute;top:920px;width:280px;z-index:3;display:flex;flex-direction:column;gap:6px}
.tlabel b{font:700 38px/1.05 'Inter Tight';letter-spacing:-.03em}
.tlabel span{font:400 22px/1.3 Inter;color:var(--muted);white-space:nowrap}
.pillars{display:flex;flex-direction:column;gap:34px;margin-top:20px;position:relative;z-index:3}
.pillar{display:grid;grid-template-columns:64px 1fr;column-gap:12px}
.pn{font:italic 400 40px/1 'DM Serif Display';color:var(--blue)}
.pillar h3{font:700 36px/1.15 'Inter Tight';letter-spacing:-.03em;margin-bottom:8px}
.pillar p{font:400 26px/1.45 Inter;color:var(--muted)}
.swipe{position:absolute;left:96px;bottom:150px;font:600 26px/1 'Inter Tight';z-index:3}
.cream .swipe{color:var(--blue)}
.kicker{font:600 26px/1 'Inter Tight';color:var(--blue);letter-spacing:.02em}
.sub{font:500 32px/1.3 Inter;color:var(--muted);letter-spacing:-.01em;position:relative;z-index:3}
.label{font:700 21px/1 'Inter Tight';letter-spacing:.07em;text-transform:uppercase;color:var(--orange-d);margin:0 0 14px;position:relative;z-index:3}
.checks{list-style:none;margin-bottom:34px;position:relative;z-index:3}
.checks li{position:relative;padding:20px 0 20px 40px;border-top:1.5px solid var(--line);font:400 31px/1.4 Inter;letter-spacing:-.01em}
.checks li:last-child{border-bottom:1.5px solid var(--line)}
.checks li:before{content:'';position:absolute;left:4px;top:37px;width:12px;height:12px;border-radius:50%;background:var(--orange)}
.tipbox{background:var(--tintb);border-radius:28px;padding:32px 40px;position:relative;z-index:3}
.tipbox .label{color:var(--blue-d)}
.tipbox p{font:500 28px/1.5 Inter;letter-spacing:-.01em}
.tipbox p:before{content:'→  ';color:var(--blue)}
.cta{display:inline-block;margin-top:40px;padding:26px 40px;border-radius:28px;background:var(--orange);color:#fff;font:400 24px/1.4 'Inter Tight';position:relative;z-index:3}
.cta b{font:700 32px/1.3 'Inter Tight';letter-spacing:-.02em}
.cta.light{background:#fff;color:var(--ink);margin-top:24px;padding:22px 32px;font-size:24px}
.cta.light b{font-size:26px;color:var(--blue-d)}
.timeline{position:relative;margin-top:30px}
.timeline:before{content:'';position:absolute;left:11px;top:30px;bottom:60px;width:2px;background:var(--line)}
.tl{position:relative;display:grid;grid-template-columns:24px 76px 1fr;column-gap:28px;align-items:start;padding:0 0 60px}
.tl .dot{width:24px;height:24px;border-radius:50%;background:var(--cream);border:4px solid var(--orange);margin-top:16px;z-index:1}
.tl .tn{font:italic 400 50px/1 'DM Serif Display';color:var(--blue)}
.tl h3{font:700 60px/1 'Inter Tight';letter-spacing:-.04em;margin-bottom:12px}
.tl p{font:400 30px/1.45 Inter;color:var(--muted);letter-spacing:-.01em}
.qcard{background:#fff;border-radius:32px;padding:52px;box-shadow:0 22px 50px rgba(29,29,31,.07);margin-top:56px;position:relative;z-index:3}
.q{font:500 38px/1.42 Inter;letter-spacing:-.015em;margin-bottom:40px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.opts div{display:flex;align-items:center;gap:20px;padding:22px 26px;border:1.5px solid var(--line);border-radius:20px;font:600 34px/1 'Inter Tight';letter-spacing:-.02em}
.opts b{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:var(--tintb);color:var(--blue);font:700 24px/1 'Inter Tight'}
.chips{display:flex;flex-wrap:wrap;gap:14px;position:relative;z-index:3}
.chips span{padding:20px 28px;border-radius:999px;background:rgba(255,255,255,.16);font:500 28px/1 'Inter Tight';letter-spacing:-.01em}
.sched{width:100%;border-collapse:collapse;margin:20px 0 52px}
.sched td{padding:30px 0;border-top:1.5px solid var(--line);font:400 32px/1.2 Inter;letter-spacing:-.01em}
.sched tr:last-child td{border-bottom:1.5px solid var(--line)}
.sched td:last-child{text-align:right;font:700 36px/1 'Inter Tight';letter-spacing:-.03em;color:var(--blue-d)}
.infogrid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:40px}
.infogrid>div{background:var(--tintb);border-radius:24px;padding:36px}
.infogrid .label{color:var(--blue-d)}
.infogrid p{font:600 28px/1.35 'Inter Tight';letter-spacing:-.02em}
.note{font:400 22px/1.4 Inter;color:var(--muted)}
.modes{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:522px;position:relative;z-index:3}
.mode{background:#fff;color:var(--ink);border-radius:28px;padding:30px 32px}
.mode h3{font:700 36px/1.05 'Inter Tight';letter-spacing:-.035em;margin-bottom:10px}
.mode p{font:400 24px/1.4 Inter;color:var(--muted)}
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S.join('\n')}</body></html>`;
writeFileSync(new URL('./posts.html', import.meta.url), html);
console.log(`built ${S.length} slides`);
