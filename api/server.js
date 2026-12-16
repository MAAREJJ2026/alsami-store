'use strict';
// «متجر السامي العقارية» — خدمة حالة الشقق.
// مفتوحة بدون تسجيل دخول (طلب المالك): أي أحد عنده الرابط يقدر يغيّر حالة الشقة، وكل تغيير ينكتب في السجل بالوقت والاسم.
// البيانات في قاعدة بيانات المنصة، داخل schema مستقلة اسمها store، وما تلمس أي جدول ثاني.
const express = require('express');
const { Pool } = require('pg');

const PORT = Number(process.env.PORT) || 10000;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 3,
  idleTimeoutMillis: 30000,
  ssl: process.env.DATABASE_SSL ? { rejectUnauthorized: false } : undefined,
});
pool.on('error', (e) => console.error('pg pool error:', e.message));

const EXTRA = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const originOk = (o) => !o || EXTRA.includes(o)
  || o === 'https://alsami-store.onrender.com'
  || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);

const UNIT_RE = /^(it|nh|sv|rb|ms)-[A-Za-z0-9]{1,8}-(?:[0-9]{1,2}|R)-[A-Za-z0-9]{1,8}$/;
const TYPE_RE = /^(it|nh|sv|rb|ms)-[A-Za-z0-9-]{1,24}$/;
const PROJ_RE = /^(it|nh|sv|rb|ms)$/;
const PLAN_RE = /^(p50|p30|wafi|i24)$/;
const PRICE_KEYS = ['base', 'p50', 'p30', 'wafi', 'i24'];

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g, ' ').trim().slice(0, max);

// ---------- قاعدة البيانات ----------
let ready = null;
async function migrate() {
  await pool.query(`
    CREATE SCHEMA IF NOT EXISTS store;
    CREATE TABLE IF NOT EXISTS store.units (
      id TEXT PRIMARY KEY,
      s TEXT NOT NULL CHECK (s IN ('r','s')),
      note TEXT NOT NULL DEFAULT '',
      by_name TEXT NOT NULL DEFAULT '',
      at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS store.log (
      id BIGSERIAL PRIMARY KEY,
      unit_id TEXT NOT NULL,
      prev TEXT NOT NULL,
      next TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      by_name TEXT NOT NULL DEFAULT '',
      at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS store_log_at ON store.log (at DESC);
    CREATE TABLE IF NOT EXISTS store.kv (
      k TEXT PRIMARY KEY,
      v JSONB NOT NULL,
      by_name TEXT NOT NULL DEFAULT '',
      at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
}
function whenReady() {
  if (!ready) {
    ready = (async () => {
      for (let i = 0; ; i++) {
        try { await migrate(); console.log('store schema ready'); return; } catch (e) {
          console.error('migrate failed:', e.message);
          if (i >= 5) { ready = null; throw e; }
          await new Promise((r) => setTimeout(r, 3000));
        }
      }
    })();
  }
  return ready;
}

// رقم نسخة يتغير مع كل حفظ، عشان الصفحات تسأل «فيه جديد؟» بدون ما تحمّل كل شي
let version = String(Date.now());
const bump = () => { version = String(Date.now()) + Math.random().toString(36).slice(2, 6); };

// ---------- حد بسيط للطلبات لكل عنوان ----------
const hits = new Map();
function limited(ip, max, windowMs) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) { hits.set(ip, arr); return Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000)); }
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k);
  return 0;
}

// ---------- التطبيق ----------
const app = express();
app.set('trust proxy', 2);
app.disable('x-powered-by');
app.use((req, res, next) => {
  const o = req.headers.origin;
  if (o && originOk(o)) {
    res.set('Access-Control-Allow-Origin', o);
    res.set('Vary', 'Origin');
    res.set('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '86400');
  }
  res.set('X-Content-Type-Options', 'nosniff');
  if (req.method === 'OPTIONS') return res.sendStatus(o && originOk(o) ? 204 : 403);
  if (req.method !== 'GET' && o && !originOk(o)) return res.status(403).json({ error: 'origin' });
  if (req.method !== 'GET') {
    const wait = limited(req.ip || 'x', 150, 10 * 60 * 1000);
    if (wait) { res.set('Retry-After', String(wait)); return res.status(429).json({ error: 'too many', retry: wait }); }
  }
  next();
});
app.use(express.json({ limit: '64kb' }));

app.get('/healthz', (req, res) => res.type('text').send('ok'));
app.get('/', (req, res) => res.type('text').send('alsami-store api'));

app.get('/api/state', async (req, res) => {
  try {
    await whenReady();
    if (req.query.v && req.query.v === version) { await pool.query('SELECT 1'); return res.sendStatus(204); }
    const [u, kv] = await Promise.all([
      pool.query('SELECT id, s, note, by_name, at FROM store.units'),
      pool.query('SELECT k, v FROM store.kv'),
    ]);
    const units = {}, prices = {}, sched = {};
    let settings = {};
    for (const r of u.rows) units[r.id] = { s: r.s, note: r.note, by: r.by_name, at: r.at };
    for (const r of kv.rows) {
      if (r.k === 'settings') settings = r.v;
      else if (r.k.startsWith('price:')) prices[r.k.slice(6)] = r.v;
      else if (r.k.startsWith('sched:')) sched[r.k.slice(6)] = r.v;
    }
    res.set('Cache-Control', 'no-store');
    res.json({ v: version, units, prices, sched, settings });
  } catch (e) { console.error('state:', e.message); res.status(503).json({ error: 'db' }); }
});

app.post('/api/units', async (req, res) => {
  const b = req.body || {};
  const ids = Array.isArray(b.ids) ? [...new Set(b.ids.map(String))] : [];
  const s = String(b.s || '');
  if (!ids.length || ids.length > 40 || !ids.every((id) => UNIT_RE.test(id)) || !['a', 'r', 's'].includes(s)) return res.status(400).json({ error: 'bad request' });
  const note = s === 'a' ? '' : clean(b.note, 120), by = clean(b.by, 40);
  const expect = b.expect && typeof b.expect === 'object' ? b.expect : null, batch = b.batch === true;
  let client;
  try {
    await whenReady();
    client = await pool.connect();
    await client.query('BEGIN');
    for (const id of [...ids].sort()) await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', ['store:' + id]);
    const cur = await client.query('SELECT id, s, note, by_name, at FROM store.units WHERE id = ANY($1)', [ids]);
    const prev = Object.fromEntries(cur.rows.map((r) => [r.id, r.s]));
    if (expect) {
      const changed = ids.filter((id) => expect[id] != null && (prev[id] || 'a') !== expect[id]);
      if (changed.length) {
        await client.query('ROLLBACK');
        const now = {};
        for (const id of changed) { const r = cur.rows.find((x) => x.id === id); now[id] = r ? { s: r.s, note: r.note, by: r.by_name, at: r.at } : { s: 'a' }; }
        return res.status(409).json({ error: 'changed', units: now });
      }
    }
    for (const id of ids) {
      if (batch && prev[id] === 's') continue;
      const p = prev[id] || 'a';
      if (s === 'a') await client.query('DELETE FROM store.units WHERE id = $1', [id]);
      else await client.query(`INSERT INTO store.units (id, s, note, by_name, at) VALUES ($1,$2,$3,$4,now())
        ON CONFLICT (id) DO UPDATE SET s = EXCLUDED.s, note = EXCLUDED.note, by_name = EXCLUDED.by_name, at = now()`, [id, s, note, by]);
      if (p !== s || (s !== 'a' && note)) await client.query('INSERT INTO store.log (unit_id, prev, next, note, by_name) VALUES ($1,$2,$3,$4,$5)', [id, p, s, note, by]);
    }
    await client.query('COMMIT');
    bump();
    res.json({ ok: true, v: version });
  } catch (e) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    if (!res.headersSent) { console.error('units:', e.message); res.status(503).json({ error: 'db' }); }
  } finally { if (client) client.release(); }
});

async function putKv(k, v, by) {
  await whenReady();
  await pool.query(`INSERT INTO store.kv (k, v, by_name, at) VALUES ($1,$2,$3,now())
    ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v, by_name = EXCLUDED.by_name, at = now()`, [k, JSON.stringify(v), by]);
  await pool.query('INSERT INTO store.log (unit_id, prev, next, by_name) VALUES ($1,$2,$3,$4)', [k, '', 'edit', by]);
  bump();
}

app.put('/api/price/:tk', async (req, res) => {
  const tk = String(req.params.tk), src = (req.body || {}).price || {}, out = {};
  if (!TYPE_RE.test(tk)) return res.status(400).json({ error: 'bad type' });
  for (const k of PRICE_KEYS) {
    if (src[k] == null || src[k] === '') continue;
    const n = Math.round(Number(src[k]));
    if (!Number.isFinite(n) || n < 50000 || n > 50000000) return res.status(400).json({ error: 'bad price' });
    out[k] = n;
  }
  if (!Object.keys(out).length) return res.status(400).json({ error: 'price required' });
  try { await putKv('price:' + tk, out, clean((req.body || {}).by, 40)); res.json({ ok: true, v: version }); }
  catch (e) { console.error('price:', e.message); res.status(503).json({ error: 'db' }); }
});

app.put('/api/settings', async (req, res) => {
  const src = (req.body || {}).settings || {}, by = clean((req.body || {}).by, 40);
  const MAX = { phone: 30, fal: 30, ad: 40, offer: 80 };
  let client;
  try {
    await whenReady();
    client = await pool.connect();
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', ['store:settings']);
    const r = await client.query("SELECT v FROM store.kv WHERE k = 'settings'");
    const out = { ...((r.rows[0] && r.rows[0].v) || {}) };
    for (const k of Object.keys(MAX)) if (Object.prototype.hasOwnProperty.call(src, k)) out[k] = clean(src[k], MAX[k]);
    if (src.wafi && typeof src.wafi === 'object') {
      out.wafi = { ...(out.wafi || {}) };
      for (const [k, v] of Object.entries(src.wafi).slice(0, 20)) if (/^(it|nh|sv|rb|ms)(-[A-Za-z0-9]{1,8})?$/.test(k)) out.wafi[k] = clean(v, 30);
    }
    await client.query(`INSERT INTO store.kv (k, v, by_name, at) VALUES ('settings',$1,$2,now())
      ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v, by_name = EXCLUDED.by_name, at = now()`, [JSON.stringify(out), by]);
    await client.query('INSERT INTO store.log (unit_id, prev, next, by_name) VALUES ($1,$2,$3,$4)', ['settings', '', 'edit', by]);
    await client.query('COMMIT');
    bump();
    res.json({ ok: true, v: version });
  } catch (e) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    console.error('settings:', e.message); res.status(503).json({ error: 'db' });
  } finally { if (client) client.release(); }
});

app.put('/api/sched/:pid', async (req, res) => {
  const pid = String(req.params.pid), src = (req.body || {}).sched || {}, out = {};
  if (!PROJ_RE.test(pid)) return res.status(400).json({ error: 'bad project' });
  for (const [k, arr] of Object.entries(src)) {
    if (!PLAN_RE.test(k) || !Array.isArray(arr)) continue;
    out[k] = arr.slice(0, 8).map((x) => ({ l: clean(x && x.l, 40), p: Math.round(Number(x && x.p) * 10) / 10 }))
      .filter((x) => x.l && x.p > 0 && x.p <= 100);
  }
  try { await putKv('sched:' + pid, out, clean((req.body || {}).by, 40)); res.json({ ok: true, v: version }); }
  catch (e) { console.error('sched:', e.message); res.status(503).json({ error: 'db' }); }
});

app.get('/api/log', async (req, res) => {
  const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 200));
  try {
    await whenReady();
    const r = await pool.query('SELECT unit_id, prev, next, note, by_name, at FROM store.log ORDER BY id DESC LIMIT $1', [limit]);
    res.set('Cache-Control', 'no-store');
    res.json({ rows: r.rows });
  } catch (e) { console.error('log:', e.message); res.status(503).json({ error: 'db' }); }
});

app.use((req, res) => res.status(404).json({ error: 'not found' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => { const st = err && err.status >= 400 && err.status < 500 ? err.status : 500; if (st === 500) console.error('error:', err && err.message); res.status(st).json({ error: st === 413 ? 'too large' : st === 500 ? 'server' : 'bad request' }); });

const server = app.listen(PORT, () => { console.log('alsami-store api on', PORT); whenReady().catch(() => {}); });
const stop = () => { server.close(() => pool.end().finally(() => process.exit(0))); setTimeout(() => process.exit(0), 8000).unref(); };
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
process.on('unhandledRejection', (e) => console.error('unhandled:', e && e.message));
