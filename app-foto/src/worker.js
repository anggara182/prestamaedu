// Server kecil Prestama Foto. Kunci Repliz hanya hidup di sini (secret Cloudflare), tidak pernah sampai ke browser.
// Secret yang dibutuhkan: PIN, REPLIZ_ACCESS_KEY, REPLIZ_SECRET_KEY.

// Workspace Repliz berisi akun lain. Id ini sengaja dikunci di kode dan tidak bisa dikirim dari browser.
const ACCOUNT_ID = '6b014746fc43f81b78b16870'; // Instagram @prestamaedu.id
const STORAGE = 'https://storage.repliz.com/';
const TYPES = { story: 'story', feed: 'image' };
const MAX_IMAGE = 8 * 1024 * 1024; // batas gambar Instagram
const SESSION_DAYS = 30;
const MIN_PIN = 6;

class Fail extends Error {
  constructor(status, message, extra = {}) { super(message); this.status = status; this.extra = extra; }
}
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers }
});

const bytes = s => new TextEncoder().encode(s);
async function hmacKey(env) {
  // PIN ikut membentuk kunci, jadi mengganti PIN mengeluarkan semua perangkat.
  return crypto.subtle.importKey('raw', bytes(`${env.PIN}\n${env.REPLIZ_SECRET_KEY}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = s => new Uint8Array((s.match(/../g) || []).map(h => parseInt(h, 16)));

async function newSession(env) {
  const until = String(Date.now() + SESSION_DAYS * 864e5);
  return `${until}.${hex(await crypto.subtle.sign('HMAC', await hmacKey(env), bytes(until)))}`;
}
async function hasSession(request, env) {
  const token = /(?:^|;\s*)sesi=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('Cookie') || '');
  if (!token || Number(token[1]) < Date.now()) return false;
  return crypto.subtle.verify('HMAC', await hmacKey(env), unhex(token[2]), bytes(token[1]));
}
async function samePin(given, env) {
  const key = await hmacKey(env);
  return crypto.subtle.verify('HMAC', key, await crypto.subtle.sign('HMAC', key, bytes(env.PIN)), bytes(given));
}

async function repliz(env, method, path, body) {
  let r;
  try {
    r = await fetch((env.REPLIZ_BASE || 'https://api.repliz.com/public') + path, {
      method,
      headers: {
        Authorization: 'Basic ' + btoa(`${env.REPLIZ_ACCESS_KEY}:${env.REPLIZ_SECRET_KEY}`),
        ...(body && { 'Content-Type': 'application/json' })
      },
      body: body && JSON.stringify(body)
    });
  } catch { throw new Fail(502, 'Repliz tidak bisa dihubungi.', { uncertain: true }); }
  const data = await r.json().catch(() => ({}));
  if (r.ok) return data;
  console.error('repliz', method, path, r.status, data.message);
  if (r.status === 401) throw new Fail(502, 'Kunci Repliz ditolak. Periksa kuncinya di Cloudflare.');
  if (r.status === 402) throw new Fail(502, 'Paket atau penyimpanan Repliz tidak mencukupi.');
  throw new Fail(502, `Repliz menolak permintaan (${r.status}).`, { uncertain: r.status >= 500 });
}

async function login(request, env) {
  const { success } = await env.LOGIN_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
  if (!success) throw new Fail(429, 'Terlalu banyak percobaan. Tunggu satu menit, lalu coba lagi.');
  const { pin } = await request.json().catch(() => ({}));
  if (typeof pin !== 'string' || !await samePin(pin, env)) throw new Fail(401, 'PIN salah.');
  return json({ ok: true }, 200, {
    'Set-Cookie': `sesi=${await newSession(env)}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`
  });
}

async function upload(request, env) {
  if (Number(request.headers.get('Content-Length')) > MAX_IMAGE) throw new Fail(413, 'Gambar terlalu besar.');
  const image = await request.arrayBuffer();
  const head = new Uint8Array(image, 0, Math.min(3, image.byteLength));
  if (image.byteLength > MAX_IMAGE) throw new Fail(413, 'Gambar terlalu besar.');
  if (head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) throw new Fail(400, 'Gambar harus JPEG.');
  const file = await repliz(env, 'POST', '/storage/file/init', {
    filename: `prestama-foto-${Date.now()}.jpg`, size: image.byteLength, mimetype: 'image/jpeg'
  });
  const put = await fetch(file.upload, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: image }).catch(() => null);
  if (!put?.ok) throw new Fail(502, 'Gambar gagal diunggah ke Repliz.');
  await repliz(env, 'POST', `/storage/file/${file.id}/complete`);
  return json({ url: STORAGE + file.key });
}

async function post(request, env) {
  const { mode, url, caption } = await request.json().catch(() => ({}));
  if (!Object.hasOwn(TYPES, mode)) throw new Fail(400, 'Mode tidak dikenal.');
  if (typeof url !== 'string' || !url.startsWith(STORAGE)) throw new Fail(400, 'Alamat gambar tidak dikenal.');
  if (typeof caption !== 'string' || caption.length > 2200) throw new Fail(400, 'Caption terlalu panjang.');
  const made = await repliz(env, 'POST', '/schedule', {
    accountId: ACCOUNT_ID,
    type: TYPES[mode],
    title: '',
    description: mode === 'story' ? '' : caption,
    medias: [{ type: 'image', url, thumbnail: '', alt: '' }],
    scheduleAt: new Date().toISOString(), // Repliz menayangkan jadwal yang sudah lewat dalam sekitar satu menit
    additionalInfo: {},
    replies: []
  });
  return json({ id: made._id || made.id || null });
}

async function status(url, env) {
  const id = url.searchParams.get('id') || '';
  if (!/^[0-9a-f]{24}$/.test(id)) throw new Fail(400, 'Id tidak dikenal.');
  const item = await repliz(env, 'GET', `/schedule/${id}`);
  if (item.accountId !== ACCOUNT_ID) throw new Fail(404, 'Post tidak ditemukan.');
  return json({ status: item.status });
}

async function api(request, env) {
  const url = new URL(request.url), route = `${request.method} ${url.pathname}`;
  const ready = Boolean(env.REPLIZ_ACCESS_KEY && env.REPLIZ_SECRET_KEY && env.PIN?.length >= MIN_PIN);
  if (route === 'GET /api/me') return json({ ready, signedIn: ready && await hasSession(request, env) });
  if (!ready) throw new Fail(503, `Pengaturan di Cloudflare belum lengkap. PIN minimal ${MIN_PIN} karakter.`);
  if (request.method !== 'GET' && request.headers.get('Origin') !== url.origin) throw new Fail(403, 'Permintaan ditolak.');
  if (route === 'POST /api/login') return login(request, env);
  if (!await hasSession(request, env)) throw new Fail(401, 'Masukkan PIN dulu.');
  if (route === 'POST /api/upload') return upload(request, env);
  if (route === 'POST /api/post') return post(request, env);
  if (route === 'GET /api/status') return status(url, env);
  throw new Fail(404, 'Tidak ditemukan.');
}

export default {
  async fetch(request, env) {
    try { return await api(request, env); }
    catch (e) {
      if (e instanceof Fail) return json({ error: e.message, ...e.extra }, e.status);
      console.error(e);
      return json({ error: 'Server bermasalah.', uncertain: true }, 500);
    }
  }
};
