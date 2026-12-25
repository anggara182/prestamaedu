{
const F = window.FRAMES, $ = id => document.getElementById(id);
const KEY = 'prestama-foto';
const s = { mode: 'story', color: 'blue', t1: '', t2: '', cap: '' };
try {
  const old = JSON.parse(localStorage.getItem(KEY)) || {};
  for (const k in s) if (typeof old[k] === 'string') s[k] = old[k];
} catch {}
if (!F.modes[s.mode]) s.mode = 'story';
if (!F.colors[s.color]) s.color = 'blue';
const remember = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

const view = $('view'), ctx = view.getContext('2d');
let photo = null;                       // foto yang sudah dikecilkan
const pos = { zoom: 1, x: .5, y: .5 };  // x dan y: titik foto yang ada di tengah area
const frames = {};

// Lewat fetch dan blob supaya kanvas tetap bisa diekspor di dalam bingkai claude.ai.
function loadFrame(mode, color) {
  const path = F.file(mode, color);
  return frames[path] ||= fetch(path)
    .then(r => { if (!r.ok) throw Error(r.status); return r.blob(); })
    .then(blobToImage)
    .catch(e => { delete frames[path]; throw e; });
}
function blobToImage(blob) {
  return new Promise((ok, no) => {
    const img = new Image(), url = URL.createObjectURL(blob);
    img.onload = () => { ok(img); setTimeout(() => URL.revokeObjectURL(url), 1000); };
    img.onerror = () => { URL.revokeObjectURL(url); no(Error('gambar tidak terbaca')); };
    img.src = url;
  });
}

function fitLines(text, t, weight) {
  for (let size = t.size; ; size -= 2) {
    ctx.font = `${weight} ${size}px "Inter Tight", sans-serif`;
    const lines = [];
    for (const word of text.trim().split(/\s+/)) {
      const last = lines.length - 1, joined = last < 0 ? word : lines[last] + ' ' + word;
      if (last >= 0 && ctx.measureText(joined).width <= t.width) lines[last] = joined;
      else lines.push(word);
    }
    const fits = lines.length <= t.lines && lines.every(l => ctx.measureText(l).width <= t.width);
    if (fits || size <= t.minSize) return { size, lines: fits ? lines : clip(lines, t) };
  }
}
function clip(lines, t) {
  const out = lines.slice(0, t.lines), rest = lines.length > t.lines;
  return out.map((l, i) => {
    const cut = rest && i === out.length - 1;
    if (!cut && ctx.measureText(l).width <= t.width) return l;
    while (l && ctx.measureText(l + '…').width > t.width) l = l.slice(0, -1);
    return l.trimEnd() + '…';
  });
}
function drawText(m) {
  const t = m.text;
  ctx.fillStyle = F.colors[s.color].ink;
  ctx.textAlign = t.align;
  ctx.textBaseline = 'top';
  let y = t.top;
  const parts = [[s.t1, 700]];
  if (t.second) parts.push([s.t2, 500]);
  const used = parts.filter(p => p[0].trim());
  if (t.second && used.length === 1) y += t.size * t.lineHeight / 2;
  for (const [text, weight] of used) {
    const { size, lines } = fitLines(text, t, weight);
    for (const line of lines) { ctx.fillText(line, t.x, y); y += size * t.lineHeight; }
  }
}
const scaleOf = m => Math.max(m.width / photo.width, m.photoHeight / photo.height) * pos.zoom;
function keepInside(m) {
  const k = scaleOf(m), hx = m.width / 2 / (photo.width * k), hy = m.photoHeight / 2 / (photo.height * k);
  pos.x = Math.min(1 - hx, Math.max(hx, pos.x));
  pos.y = Math.min(1 - hy, Math.max(hy, pos.y));
}

let turn = 0;
async function draw() {
  const mine = ++turn, m = F.modes[s.mode];
  let frame;
  try { frame = await loadFrame(s.mode, s.color); }
  catch { if (mine === turn) fail('Frame gagal dimuat. Cek koneksi, lalu muat ulang halaman.'); return false; }
  if (mine !== turn) return false;
  if (view.width !== m.width || view.height !== m.height) { view.width = m.width; view.height = m.height; }
  ctx.fillStyle = '#BBD9EE';
  ctx.fillRect(0, 0, m.width, m.height);
  if (photo) {
    keepInside(m);
    const k = scaleOf(m), w = photo.width * k, h = photo.height * k;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, m.width, m.photoHeight); ctx.clip();
    ctx.drawImage(photo, m.width / 2 - pos.x * w, m.photoHeight / 2 - pos.y * h, w, h);
    ctx.restore();
  }
  ctx.drawImage(frame, 0, 0, m.width, m.height);
  drawText(m);
  return true;
}
function fail(text) { $('err').textContent = text; $('err').hidden = !text; }

async function usePhoto(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  fail('');
  try {
    const img = await blobToImage(file);
    const k = Math.min(1, 2600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    photo = c;
  } catch { fail('Foto ini tidak bisa dibuka. Coba foto berformat JPG atau PNG.'); return; }
  Object.assign(pos, { zoom: 1, x: .5, y: .5 });
  $('zoom').value = 1;
  $('shot').classList.add('has');
  $('adjust').hidden = $('again').hidden = false;
  $('done').disabled = false;
  draw();
}
for (const id of ['cam', 'gal', 'gal2']) $(id).addEventListener('change', e => usePhoto(e.target));

function sync() {
  const m = F.modes[s.mode];
  $('t2wrap').hidden = !m.text.second;
  $('capwrap').hidden = !m.hasCaption;
  remember();
  draw();
}
const radios = (name, items, body) => Object.entries(items).map(([k, v]) =>
  `<label><input type="radio" name="${name}" id="${name}-${k}" value="${k}"${s[name] === k ? ' checked' : ''}>${body(v)}</label>`).join('');
$('modes').innerHTML = radios('mode', F.modes, v => v.label);
$('colors').innerHTML = radios('color', F.colors, v => `<i style="background:${v.swatch}"></i>${v.label}`);
$('modes').addEventListener('change', e => { s.mode = e.target.value; sync(); });
$('colors').addEventListener('change', e => { s.color = e.target.value; sync(); });
for (const k of ['t1', 't2', 'cap']) {
  $(k).value = s[k];
  $(k).addEventListener('input', e => { s[k] = e.target.value; remember(); if (k !== 'cap') draw(); });
}
$('tags').addEventListener('click', () => {
  const missing = F.hashtags.split(' ').filter(h => !s.cap.split(/\s+/).includes(h));
  if (!missing.length) return;
  s.cap = (s.cap.trimEnd() + (s.cap.trim() ? '\n\n' : '') + missing.join(' ')).slice(0, 2200);
  $('cap').value = s.cap;
  remember();
});

// Geser dengan satu jari, perbesar dengan dua jari atau penggeser.
const touches = new Map();
const spread = () => { const [a, b] = [...touches.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
function setZoom(z) { pos.zoom = Math.min(3, Math.max(1, z)); $('zoom').value = pos.zoom; draw(); }
view.addEventListener('pointerdown', e => {
  if (!photo) return;
  view.setPointerCapture(e.pointerId);
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
view.addEventListener('pointermove', e => {
  const p = touches.get(e.pointerId);
  if (!p) return;
  if (touches.size === 2) {
    const before = spread();
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (before) setZoom(pos.zoom * spread() / before);
    return;
  }
  const m = F.modes[s.mode], k = scaleOf(m), px = m.width / view.getBoundingClientRect().width;
  pos.x -= (e.clientX - p.x) * px / (photo.width * k);
  pos.y -= (e.clientY - p.y) * px / (photo.height * k);
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  draw();
});
for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, e => touches.delete(e.pointerId));
$('zoom').addEventListener('input', e => setZoom(+e.target.value));

let result = null, downloads = null;
$('done').addEventListener('click', async () => {
  fail('');
  if (!await draw()) return;
  const blob = await new Promise(r => view.toBlob(r, 'image/jpeg', .92));
  if (!blob) { fail('Gambar gagal dibuat. Coba lagi.'); return; }
  if (result) URL.revokeObjectURL(result.url);
  result = { blob, url: URL.createObjectURL(blob) };
  $('out').src = result.url;
  $('msg').textContent = '';
  resetPost();
  $('captext').textContent = s.cap.trim();
  $('capout').hidden = !F.modes[s.mode].hasCaption || !s.cap.trim();
  $('dlg').showModal();
  $('dlg').scrollTop = 0;
});
$('close').addEventListener('click', () => $('dlg').close());

function fileName() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `prestama-${s.mode}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.jpg`;
}
const canSave = () => { $('save').hidden = false; $('hold').hidden = true; };
if (window.claude?.use) window.claude.use('downloads').then(d => { downloads = d; if (d) canSave(); }, () => {});
else canSave();
$('save').addEventListener('click', async () => {
  if (window.claude?.use) {
    try { await downloads.save({ filename: fileName(), data: result.blob }); $('msg').textContent = 'Gambar tersimpan.'; }
    catch { $('msg').textContent = 'Gambar belum tersimpan. Tekan lama gambarnya untuk menyimpan.'; }
    return;
  }
  const a = document.createElement('a');
  a.href = result.url; a.download = fileName(); a.click();
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(s.cap.trim()); $('copy').textContent = 'Caption tersalin'; }
  catch { getSelection().selectAllChildren($('captext')); $('copy').textContent = 'Salin teks yang ditandai'; }
  setTimeout(() => { $('copy').textContent = 'Salin caption'; }, 2500);
});

// Posting lewat server kecil di src/worker.js. Tanpa server itu, halaman ini tetap bisa menyimpan gambar.
let signedIn = false, uploaded = null, job = 0;
const say = text => { $('postmsg').textContent = text; };
async function call(path, options) {
  const r = await fetch(path, options), data = await r.json().catch(() => null);
  if (!data) throw Object.assign(Error('Server tidak menjawab.'), { uncertain: true });
  if (!r.ok) throw Object.assign(Error(data.error), { status: r.status, uncertain: data.uncertain });
  return data;
}
const sendJson = (path, body) => call(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

async function resetPost() {
  const mine = ++job;
  uploaded = null;
  $('post').disabled = true;
  $('post').hidden = false;
  $('pinform').hidden = true;
  say('Memeriksa sambungan posting.');
  let me = null;
  try { me = await call('api/me'); } catch {}
  if (mine !== job) return;
  if (!me?.ready) {
    say('Posting langsung belum tersambung. Untuk sekarang, simpan gambarnya lalu unggah lewat Instagram.');
    return;
  }
  signedIn = me.signedIn;
  showPost();
}
function showPost() {
  $('pinform').hidden = signedIn;
  $('post').hidden = !signedIn;
  $('post').disabled = !signedIn;
  say(signedIn ? `Tayang sebagai ${F.modes[s.mode].label} dalam sekitar satu menit.` : 'PIN cukup dimasukkan sekali di HP ini.');
}
$('pinform').addEventListener('submit', async e => {
  e.preventDefault();
  try { await sendJson('api/login', { pin: $('pin').value }); signedIn = true; $('pin').value = ''; showPost(); }
  catch (err) { say(err.status ? err.message : 'Tidak bisa terhubung. Cek koneksi, lalu coba lagi.'); }
});
$('post').addEventListener('click', async () => {
  const mine = ++job, tell = text => { if (mine === job) say(text); };
  const mode = s.mode, caption = F.modes[mode].hasCaption ? s.cap.trim() : '', blob = result.blob;
  $('post').disabled = $('close').disabled = true;
  let sending = false;
  try {
    tell('Mengunggah gambar.');
    const url = uploaded || (await call('api/upload', { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: blob })).url;
    if (mine !== job) return;
    uploaded = url;
    tell('Mengirim ke Repliz.');
    sending = true;
    const { id } = await sendJson('api/post', { mode, url, caption });
    $('close').disabled = false;
    tell('Terkirim. Menunggu tayang di Instagram.');
    if (id) await follow(id, mine, tell);
  } catch (err) {
    if (mine !== job) return;
    if (err.status === 401) { signedIn = false; showPost(); say(err.message); return; }
    // Setelah permintaan posting dikirim, jawaban yang hilang belum tentu berarti gagal.
    if (sending && (!err.status || err.uncertain)) {
      say('Belum pasti terkirim. Cek Instagram atau Repliz dulu sebelum mencoba lagi, supaya tidak dobel.');
      return;
    }
    say(`${err.status ? err.message : 'Koneksi terputus.'} Belum ada yang diposting.`);
    $('post').disabled = false;
  } finally { $('close').disabled = false; }
});
$('dlg').addEventListener('cancel', e => { if ($('close').disabled) e.preventDefault(); });
async function follow(id, mine, tell) {
  for (let i = 0; i < 18 && mine === job; i++) {
    await new Promise(r => setTimeout(r, 10000));
    let state;
    try { state = (await call(`api/status?id=${id}`)).status; } catch { continue; }
    if (state === 'success') return tell('Sudah tayang di @prestamaedu.id.');
    if (/err|fail/i.test(state)) return tell('Instagram menolak post ini. Lihat alasannya di Repliz.');
  }
  tell('Sudah dikirim, tetapi belum terlihat tayang. Cek di Repliz atau Instagram.');
}

sync();
Promise.all([500, 700].map(w => document.fonts.load(`${w} 32px "Inter Tight"`))).then(draw, () => {});
}
