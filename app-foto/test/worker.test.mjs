// Menguji server dengan Repliz tiruan. Tidak ada permintaan ke Repliz sungguhan.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';

const ORIGIN = 'https://foto.test', ACCOUNT = '6b014746fc43f81b78b16870', ID = 'a'.repeat(24);
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
let env, calls, reply, realFetch;

beforeEach(() => {
  env = { PIN: 'rahasia123', REPLIZ_ACCESS_KEY: 'ak', REPLIZ_SECRET_KEY: 'sk', LOGIN_LIMIT: { limit: async () => ({ success: true }) } };
  calls = [];
  reply = {
    'POST /public/storage/file/init': () => Response.json({ id: 'f1', upload: 'https://put.test/x', key: 'uploads/x.jpg' }),
    'PUT /x': () => new Response(''),
    'POST /public/storage/file/f1/complete': () => Response.json({}),
    'POST /public/schedule': () => Response.json({ _id: ID }),
    [`GET /public/schedule/${ID}`]: () => Response.json({ accountId: ACCOUNT, status: 'success', description: 'x' })
  };
  realFetch = globalThis.fetch;
  globalThis.fetch = async (url, o = {}) => {
    const u = new URL(url), route = `${o.method} ${u.pathname}`;
    calls.push({ route, host: u.host, headers: o.headers, body: o.body });
    return reply[route]();
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

const ask = (method, path, { body, cookie, origin = ORIGIN, headers = {} } = {}) => worker.fetch(new Request(ORIGIN + path, {
  method, body: body && !(body instanceof Uint8Array) ? JSON.stringify(body) : body,
  headers: { ...(origin && { Origin: origin }), ...(cookie && { Cookie: cookie }), ...headers }
}), env);
const signIn = async () => (await ask('POST', '/api/login', { body: { pin: env.PIN } })).headers.get('Set-Cookie').split(';')[0];
const media = 'https://storage.repliz.com/uploads/x.jpg';

test('tanpa pengaturan lengkap, posting ditutup', async () => {
  env.PIN = '123';
  assert.deepEqual(await (await ask('GET', '/api/me')).json(), { ready: false, signedIn: false });
  assert.equal((await ask('POST', '/api/login', { body: { pin: '123' } })).status, 503);
});
test('PIN salah, tanpa sesi, sesi palsu, dan asal lain ditolak', async () => {
  assert.equal((await ask('POST', '/api/login', { body: { pin: 'salah' } })).status, 401);
  assert.equal((await ask('POST', '/api/post', { body: {} })).status, 401);
  assert.equal((await ask('POST', '/api/post', { body: {}, cookie: `sesi=${Date.now() + 1e6}.${'0'.repeat(64)}` })).status, 401);
  assert.equal((await ask('POST', '/api/post', { body: {}, cookie: await signIn(), origin: 'https://lain.test' })).status, 403);
  env.LOGIN_LIMIT.limit = async () => ({ success: false });
  assert.equal((await ask('POST', '/api/login', { body: { pin: env.PIN } })).status, 429);
  assert.equal(calls.length, 0);
});
test('ganti PIN mengeluarkan sesi lama', async () => {
  const cookie = await signIn();
  assert.equal((await (await ask('GET', '/api/me', { cookie })).json()).signedIn, true);
  env.PIN = 'pinbaru99';
  assert.equal((await (await ask('GET', '/api/me', { cookie })).json()).signedIn, false);
});
test('unggah gambar lalu posting feed, akun selalu Prestama', async () => {
  const cookie = await signIn();
  const up = await ask('POST', '/api/upload', { cookie, body: JPEG });
  assert.deepEqual(await up.json(), { url: media });
  assert.equal(calls[1].headers.Authorization, undefined);
  const r = await ask('POST', '/api/post', { cookie, body: { mode: 'feed', url: media, caption: 'Halo', accountId: 'lain' } });
  assert.deepEqual(await r.json(), { id: ID });
  const sent = JSON.parse(calls.at(-1).body);
  assert.equal(sent.accountId, ACCOUNT);
  assert.equal(sent.type, 'image');
  assert.equal(sent.description, 'Halo');
});
test('story dikirim tanpa caption', async () => {
  await ask('POST', '/api/post', { cookie: await signIn(), body: { mode: 'story', url: media, caption: 'Halo' } });
  const sent = JSON.parse(calls.at(-1).body);
  assert.equal(sent.type, 'story');
  assert.equal(sent.description, '');
});
test('masukan yang tidak sah tidak sampai ke Repliz', async () => {
  const cookie = await signIn();
  assert.equal((await ask('POST', '/api/upload', { cookie, body: new Uint8Array([1, 2, 3]) })).status, 400);
  assert.equal((await ask('POST', '/api/post', { cookie, body: { mode: 'toString', url: media, caption: '' } })).status, 400);
  assert.equal((await ask('POST', '/api/post', { cookie, body: { mode: 'feed', url: 'https://lain.test/a.jpg', caption: '' } })).status, 400);
  assert.equal(calls.length, 0);
});
test('gangguan Repliz ditandai belum pasti, penolakan tidak', async () => {
  const cookie = await signIn(), body = { mode: 'feed', url: media, caption: '' };
  reply['POST /public/schedule'] = () => new Response('', { status: 503 });
  assert.equal((await (await ask('POST', '/api/post', { cookie, body })).json()).uncertain, true);
  reply['POST /public/schedule'] = () => Response.json({ message: 'x' }, { status: 400 });
  assert.equal((await (await ask('POST', '/api/post', { cookie, body })).json()).uncertain, false);
});
test('status akun lain tidak bisa dilihat', async () => {
  const cookie = await signIn();
  assert.deepEqual(await (await ask('GET', `/api/status?id=${ID}`, { cookie })).json(), { status: 'success' });
  reply[`GET /public/schedule/${ID}`] = () => Response.json({ accountId: 'lain', status: 'success' });
  assert.equal((await ask('GET', `/api/status?id=${ID}`, { cookie })).status, 404);
});
