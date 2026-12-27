{
const { KINDS, MODES, COLORS, STAMP, HASHTAGS } = window, $ = id => document.getElementById(id);
const KEY = 'prestama-foto';
const s = { kind: 'belajar', mode: 'story', color: 'blue', text: {}, caps: {} };
try {
  const old = JSON.parse(localStorage.getItem(KEY)) || {};
  for (const k of ['kind', 'mode', 'color']) if (typeof old[k] === 'string') s[k] = old[k];
  for (const k of ['text', 'caps']) if (old[k] && typeof old[k] === 'object') s[k] = old[k];
  // Simpanan versi pertama, sebelum ada jenis konten.
  if (old.t1 || old.t2) s.text.belajar ??= { judul: old.t1 || '', keterangan: old.t2 || '' };
  if (old.cap) s.caps.belajar ??= old.cap;
  if (s.text.prestasi?.capaian) s.text.prestasi.pencapaian ??= s.text.prestasi.capaian;
} catch {}
for (const [k, list] of [['kind', KINDS], ['mode', MODES], ['color', COLORS]])
  if (!Object.hasOwn(list, s[k])) s[k] = Object.keys(list)[0];
const remember = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const texts = () => s.text[s.kind] ||= { ...KINDS[s.kind].start };
const today = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
let date = today(), dateEdited = false; // tanggal tidak disimpan, supaya besok tidak memakai tanggal kemarin
const longDate = v => {
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};
const caption = () => (s.caps[s.kind] || '').trim();
let book = null;                        // isi templates/template.json
const layout = () => {
  const [width, height] = book.ukuran[s.mode], { foto, teks } = book.template[s.kind][s.mode];
  return { width, height, texts: teks, photo: { x: foto.x, y: foto.y, width: foto.lebar, height: foto.tinggi } };
};

const view = $('view'), ctx = view.getContext('2d');
let photo = null;                       // foto yang sudah dikecilkan
let covers = [], covering = false;      // kotak penutup nama atau nomor, dalam piksel foto
const pos = { zoom: 1, x: .5, y: .5 };  // x dan y: titik foto yang ada di tengah area
const frames = {};

// Lewat fetch dan blob supaya kanvas tetap bisa diekspor di dalam bingkai claude.ai.
function loadFrame() {
  const path = `templates/template-${s.kind}-${s.mode}-${s.color}.webp`;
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

function wrap(text, width) {
  const lines = [];
  for (const word of text.split(/\s+/)) {
    const last = lines.length - 1, joined = last < 0 ? word : lines[last] + ' ' + word;
    if (last >= 0 && ctx.measureText(joined).width <= width) lines[last] = joined;
    else lines.push(word);
  }
  return lines;
}
function clip(lines, max, width) {
  return lines.slice(0, max).map((l, i) => {
    if (!(lines.length > max && i === max - 1) && ctx.measureText(l).width <= width) return l;
    while (l && ctx.measureText(l + '…').width > width) l = l.slice(0, -1);
    return l.trimEnd() + '…';
  });
}
// Nama dan tanggal, rata kanan sejajar logo. Kalau hanya satu yang diisi, letaknya di tengah tinggi logo.
function stamp() {
  const top = STAMP.top[s.mode], base = { x: STAMP.x, lebar: STAMP.width, tinggiBaris: 40, barisMaks: 1, rata: 'kanan', warna: STAMP.ink };
  const name = KINDS[s.kind].named ? '' : (texts().stempel || '').trim(), day = date ? longDate(date) : '';
  const both = name && day;
  return [
    { ...base, id: 'stempel', text: name, ukuran: 34, ukuranMin: 22, tebal: 700, baseline: top + (both ? 24 : 40) },
    { ...base, id: 'tanggal', text: day, ukuran: 28, ukuranMin: 22, tebal: 500, baseline: top + (both ? 58 : 38) }
  ];
}
function drawText(m) {
  for (const t of [...m.texts, ...stamp()]) {
    const text = (t.text ?? texts()[t.id] ?? '').trim();
    if (!text) continue;
    let size = t.ukuran, lines;
    for (; ; size--) {
      ctx.font = `${t.tebal} ${size}px "Inter Tight", sans-serif`;
      lines = wrap(text, t.lebar);
      if (size <= t.ukuranMin || lines.length <= t.barisMaks && lines.every(l => ctx.measureText(l).width <= t.lebar)) break;
    }
    ctx.fillStyle = t.warna[s.color];
    ctx.textAlign = t.rata === 'tengah' ? 'center' : t.rata === 'kanan' ? 'right' : 'left';
    ctx.textBaseline = 'alphabetic';
    const shrink = size / t.ukuran;
    let y = t.baseline, step = t.tinggiBaris;
    if (t.id !== 'catatan') {             // catatan mengikuti garis buku, jadi jarak barisnya tetap
      step *= shrink;
      y = t.barisMaks === 1 ? t.baseline - (t.ukuran - size) * .35 : t.y + (t.baseline - t.y) * shrink;
    }
    for (const line of clip(lines, t.barisMaks, t.lebar)) { ctx.fillText(line, t.x, y); y += step; }
  }
}
// zoom 1 = foto menutup penuh areanya. Di bawah itu, foto terlihat utuh, berguna untuk screenshot chat.
const coverScale = m => Math.max(m.photo.width / photo.width, m.photo.height / photo.height);
const minZoom = m => Math.min(m.photo.width / photo.width, m.photo.height / photo.height) / coverScale(m);
const scaleOf = m => coverScale(m) * pos.zoom;
function keepInside(m) {
  $('zoom').min = minZoom(m);
  pos.zoom = Math.min(3, Math.max(minZoom(m), pos.zoom));
  $('zoom').value = pos.zoom;
  const k = scaleOf(m), hx = Math.min(.5, m.photo.width / 2 / (photo.width * k)), hy = Math.min(.5, m.photo.height / 2 / (photo.height * k));
  pos.x = Math.min(1 - hx, Math.max(hx, pos.x));
  pos.y = Math.min(1 - hy, Math.max(hy, pos.y));
}
// Pojok kiri atas foto pada gambar jadi.
function origin(m) {
  const k = scaleOf(m), p = m.photo;
  return { k, x: p.x + p.width / 2 - pos.x * photo.width * k, y: p.y + p.height / 2 - pos.y * photo.height * k };
}

let turn = 0;
async function draw() {
  if (!book) return false;
  const mine = ++turn, m = layout();
  let frame;
  try { frame = await loadFrame(); }
  catch { if (mine === turn) fail('Frame gagal dimuat. Cek koneksi, lalu muat ulang halaman.'); return false; }
  if (mine !== turn) return false;
  if (view.width !== m.width || view.height !== m.height) { view.width = m.width; view.height = m.height; }
  placeButtons(m);
  ctx.fillStyle = '#BBD9EE';
  ctx.fillRect(0, 0, m.width, m.height);
  if (photo) {
    keepInside(m);
    const o = origin(m), p = m.photo;
    ctx.save();
    ctx.beginPath(); ctx.rect(p.x, p.y, p.width, p.height); ctx.clip();
    ctx.drawImage(photo, o.x, o.y, photo.width * o.k, photo.height * o.k);
    ctx.fillStyle = '#8FB4D0';
    for (const c of covers) ctx.fillRect(o.x + Math.min(c.x, c.x2) * o.k, o.y + Math.min(c.y, c.y2) * o.k, Math.abs(c.x2 - c.x) * o.k, Math.abs(c.y2 - c.y) * o.k);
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
  covers = [];
  setCovering(false);
  if (!dateEdited) $('date').value = date = today();
  $('shot').classList.add('has');
  $('adjust').hidden = $('again').hidden = false;
  $('done').disabled = false;
  draw();
}
for (const id of ['cam', 'gal', 'gal2']) $(id).addEventListener('change', e => usePhoto(e.target));

const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
function fields() {
  const kind = KINDS[s.kind], list = layout().texts;
  $('fields').innerHTML = list.map(t => {
    const attrs = `id="f-${t.id}" data-slot="${t.id}" maxlength="${kind.max[t.id] || 80}" placeholder="${esc(kind.hint?.[t.id] || 'Boleh dikosongkan')}" autocomplete="off"`;
    return `<div><label class="lab" for="f-${t.id}">${esc(t.label)}</label>${t.barisMaks > 2 ? `<textarea ${attrs}></textarea>` : `<input type="text" ${attrs}>`}</div>`;
  }).join('');
  for (const t of list) $('f-' + t.id).value = texts()[t.id] || '';
  $('namewrap').hidden = Boolean(kind.named);
  $('name').value = texts().stempel || '';
  $('date').value = date;
  $('hint').textContent = kind.photoHint;
  $('cap').value = s.caps[s.kind] || '';
  $('cap').placeholder = kind.captionHint;
}
// Tombol foto berada di area foto. Kalau areanya terlalu kecil, tombolnya memakai seluruh pratinjau.
function placeButtons(m) {
  const px = view.clientWidth / m.width, small = m.photo.width * px < 165 || m.photo.height * px < 155, p = small ? { x: 0, y: 0, width: m.width, height: m.height } : m.photo;
  const e = $('empty').style;
  e.left = p.x / m.width * 100 + '%'; e.width = p.width / m.width * 100 + '%';
  e.top = p.y / m.height * 100 + '%'; e.height = p.height / m.height * 100 + '%';
}
function sync() {
  $('capwrap').hidden = !MODES[s.mode].hasCaption;
  remember();
  draw();
}
const radios = (name, items, body) => Object.entries(items).map(([k, v]) =>
  `<label><input type="radio" name="${name}" id="${name}-${k}" value="${k}"${s[name] === k ? ' checked' : ''}>${body(v)}</label>`).join('');
$('kinds').innerHTML = radios('kind', KINDS, v => `<span>${v.label}</span>`);
$('modes').innerHTML = radios('mode', MODES, v => v.label);
$('colors').innerHTML = radios('color', COLORS, v => `<i style="background:${v.swatch}"></i>${v.label}`);
$('kinds').addEventListener('change', e => { s.kind = e.target.value; fields(); sync(); });
$('modes').addEventListener('change', e => { s.mode = e.target.value; sync(); });
$('colors').addEventListener('change', e => { s.color = e.target.value; sync(); });
$('fields').addEventListener('input', e => { texts()[e.target.dataset.slot] = e.target.value; remember(); draw(); });
$('name').addEventListener('input', e => { texts().stempel = e.target.value; remember(); draw(); });
$('date').addEventListener('input', e => { date = e.target.value; dateEdited = true; draw(); });
$('cap').addEventListener('input', e => { s.caps[s.kind] = e.target.value; remember(); });
$('tags').addEventListener('click', () => {
  const now = $('cap').value, have = now.toLowerCase().split(/\s+/);
  const missing = `${HASHTAGS} ${KINDS[s.kind].tag}`.split(' ').filter(h => !have.includes(h.toLowerCase()));
  if (!missing.length) return;
  s.caps[s.kind] = $('cap').value = (now.trimEnd() + (now.trim() ? '\n\n' : '') + missing.join(' ')).slice(0, 2200);
  remember();
});

// Menutup nama, nomor, atau wajah dengan kotak penuh, supaya tidak bisa dibaca balik seperti blur.
function setCovering(on) {
  covering = on;
  $('cover').setAttribute('aria-pressed', on);
  $('cover').textContent = on ? 'Selesai menutup' : 'Tutup nama atau nomor';
  $('uncover').hidden = !covers.length;
  $('guide').textContent = on ? 'Tarik kotak di atas bagian yang mau ditutup.' : 'Geser fotonya di pratinjau untuk mengatur posisi.';
}
$('cover').addEventListener('click', () => {
  setCovering(!covering);
  if (covering) $('shot').scrollIntoView({ block: 'nearest' });
});
$('uncover').addEventListener('click', () => { covers.pop(); setCovering(covering); draw(); });
function photoPoint(e) {
  const m = layout(), o = origin(m), r = view.getBoundingClientRect(), px = m.width / r.width;
  return { x: ((e.clientX - r.left) * px - o.x) / o.k, y: ((e.clientY - r.top) * px - o.y) / o.k };
}

// Geser dengan satu jari, perbesar dengan dua jari atau penggeser.
const touches = new Map();
const spread = () => { const [a, b] = [...touches.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
function setZoom(z) { pos.zoom = z; draw(); }
view.addEventListener('pointerdown', e => {
  if (!photo) return;
  view.setPointerCapture(e.pointerId);
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (covering && touches.size === 1) { const p = photoPoint(e); covers.push({ x: p.x, y: p.y, x2: p.x, y2: p.y }); }
});
view.addEventListener('pointermove', e => {
  const p = touches.get(e.pointerId);
  if (!p) return;
  if (covering) {
    if (touches.size > 1) return;
    const q = photoPoint(e), c = covers.at(-1);
    if (c) { c.x2 = q.x; c.y2 = q.y; draw(); }
    return;
  }
  if (touches.size === 2) {
    const before = spread();
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (before) setZoom(pos.zoom * spread() / before);
    return;
  }
  const m = layout(), k = scaleOf(m), px = m.width / view.getBoundingClientRect().width;
  pos.x -= (e.clientX - p.x) * px / (photo.width * k);
  pos.y -= (e.clientY - p.y) * px / (photo.height * k);
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  draw();
});
for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, e => {
  if (!touches.delete(e.pointerId) || !covering) return;
  const c = covers.at(-1), tiny = c && Math.min(Math.abs(c.x2 - c.x), Math.abs(c.y2 - c.y)) * scaleOf(layout()) < 12;
  if (tiny) covers.pop();               // ketukan, bukan tarikan
  setCovering(true);
  draw();
});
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
  $('consent').textContent = KINDS[s.kind].consent;
  $('captext').textContent = caption();
  $('capout').hidden = !MODES[s.mode].hasCaption || !caption();
  $('share').hidden = Boolean(window.claude) || !navigator.canShare?.({ files: [shareFile()] });
  $('dlg').showModal();
  $('dlg').scrollTop = 0;
});
$('close').addEventListener('click', () => $('dlg').close());

function fileName() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `prestama-${s.kind}-${s.mode}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.jpg`;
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
// Menu Bagikan bawaan HP. Tidak tersedia di dalam claude.ai.
const shareFile = () => new File([result.blob], fileName(), { type: 'image/jpeg' });
$('share').addEventListener('click', async () => {
  try { await navigator.share({ files: [shareFile()] }); }
  catch (e) { if (e.name !== 'AbortError') $('msg').textContent = 'Menu Bagikan tidak bisa dibuka. Simpan gambarnya saja.'; }
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(caption()); $('copy').textContent = 'Caption tersalin'; }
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
  say(signedIn ? `Tayang sebagai ${MODES[s.mode].label} dalam sekitar satu menit.` : 'PIN cukup dimasukkan sekali di HP ini.');
}
$('pinform').addEventListener('submit', async e => {
  e.preventDefault();
  try { await sendJson('api/login', { pin: $('pin').value }); signedIn = true; $('pin').value = ''; showPost(); }
  catch (err) { say(err.status ? err.message : 'Tidak bisa terhubung. Cek koneksi, lalu coba lagi.'); }
});
$('post').addEventListener('click', async () => {
  const mine = ++job, tell = text => { if (mine === job) say(text); };
  const mode = s.mode, words = MODES[s.mode].hasCaption ? caption() : '', blob = result.blob;
  $('post').disabled = $('close').disabled = true;
  let sending = false;
  try {
    tell('Mengunggah gambar.');
    const url = uploaded || (await call('api/upload', { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: blob })).url;
    if (mine !== job) return;
    uploaded = url;
    tell('Mengirim ke Repliz.');
    sending = true;
    const { id } = await sendJson('api/post', { mode, url, caption: words });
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

fetch('templates/template.json')
  .then(r => { if (!r.ok) throw Error(r.status); return r.json(); })
  .then(data => {
    book = data;
    fields();
    sync();
    // Kanvas tidak menunggu font, jadi gambar ulang begitu font siap.
    return Promise.all([500, 700].map(w => document.fonts.load(`${w} 32px "Inter Tight"`))).then(draw, () => {});
  })
  .catch(() => fail('Template gagal dimuat. Cek koneksi, lalu muat ulang halaman.'));
}
