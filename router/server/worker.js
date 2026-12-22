// Router Yordamchi — masofaviy yordam serveri (Cloudflare Worker + D1)
// Bog'lamalar: D1 -> DB, maxfiy o'zgaruvchi (Secret) -> TECH_KEY
const TECH_HTML = __TECH_HTML__;
const TTL = 30 * 60 * 1000; // sessiya 30 daqiqa

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS } });

async function init(db) {
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS s (code TEXT PRIMARY KEY, secret TEXT, ip TEXT, created INTEGER, phone INTEGER, tech INTEGER, ended INTEGER DEFAULT 0)'),
    db.prepare('CREATE TABLE IF NOT EXISTS m (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT, dir TEXT, rid TEXT, body TEXT, ts INTEGER)'),
  ]);
}
function rnd(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
function eq(a, b) { if (!a || !b || a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (url.pathname === '/' || url.pathname === '/usta') return new Response(TECH_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    if (!url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    if (!env.DB) return json({ error: 'D1 (DB) ulanmagan' }, 500);
    await init(env.DB);
    const db = env.DB, now = Date.now();
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
    const p = (k) => body[k] ?? url.searchParams.get(k);
    const code = String(p('code') || '');

    async function sess() {
      const s = await db.prepare('SELECT * FROM s WHERE code = ?').bind(code).first();
      if (!s || s.ended || now - s.created > TTL) return null;
      return s;
    }

    switch (url.pathname) {
      // --- Mijoz telefoni ---
      case '/api/session': {
        await db.prepare('DELETE FROM s WHERE created < ?').bind(now - TTL).run();
        await db.prepare('DELETE FROM m WHERE ts < ?').bind(now - TTL).run();
        let c = '';
        for (let t = 0; t < 5; t++) {
          const r = rnd(4); c = String(((r[0] << 24 | r[1] << 16 | r[2] << 8 | r[3]) >>> 0) % 900000 + 100000);
          if (!(await db.prepare('SELECT 1 FROM s WHERE code = ?').bind(c).first())) break;
        }
        const secret = [...rnd(16)].map((x) => x.toString(16).padStart(2, '0')).join('');
        await db.prepare('INSERT INTO s (code, secret, ip, created, phone, tech) VALUES (?,?,?,?,?,0)').bind(c, secret, String(body.ip || ''), now, now).run();
        return json({ code: c, secret, ttl: TTL });
      }
      case '/api/poll': {
        const s = await sess(); if (!s || !eq(s.secret, String(p('secret')))) return json({ ended: true });
        await db.prepare('UPDATE s SET phone = ? WHERE code = ?').bind(now, code).run();
        const rows = (await db.prepare("SELECT id, rid, body FROM m WHERE code = ? AND dir = 'q' ORDER BY id LIMIT 20").bind(code).all()).results || [];
        if (rows.length) await db.prepare("DELETE FROM m WHERE code = ? AND dir = 'q' AND id <= ?").bind(code, rows[rows.length - 1].id).run();
        return json({ tech: s.tech && now - s.tech < 15000, left: TTL - (now - s.created), q: rows.map((r) => ({ rid: r.rid, req: JSON.parse(r.body) })) });
      }
      case '/api/reply': {
        const s = await sess(); if (!s || !eq(s.secret, String(p('secret')))) return json({ ended: true });
        await db.prepare("INSERT INTO m (code, dir, rid, body, ts) VALUES (?, 'r', ?, ?, ?)").bind(code, String(body.rid), JSON.stringify(body.res || {}), now).run();
        return json({ ok: true });
      }
      case '/api/end': {
        const s = await db.prepare('SELECT * FROM s WHERE code = ?').bind(code).first();
        const okPhone = s && eq(s.secret, String(p('secret')));
        const okTech = env.TECH_KEY && eq(String(p('key')), env.TECH_KEY);
        if (okPhone || okTech) await db.prepare('UPDATE s SET ended = 1 WHERE code = ?').bind(code).run();
        return json({ ok: true });
      }
      // --- Usta ---
      case '/api/join':
      case '/api/q':
      case '/api/results': {
        if (!env.TECH_KEY || !eq(String(p('key')), env.TECH_KEY)) return json({ error: 'Usta kaliti noto\'g\'ri' }, 403);
        const s = await sess(); if (!s) return json({ error: 'Kod topilmadi yoki muddati tugagan', ended: true }, 404);
        await db.prepare('UPDATE s SET tech = ? WHERE code = ?').bind(now, code).run();
        if (url.pathname === '/api/join') return json({ ok: true, ip: s.ip, left: TTL - (now - s.created), phoneOnline: now - s.phone < 15000 });
        if (url.pathname === '/api/q') {
          await db.prepare("INSERT INTO m (code, dir, rid, body, ts) VALUES (?, 'q', ?, ?, ?)").bind(code, String(body.rid), JSON.stringify(body.req || {}), now).run();
          return json({ ok: true });
        }
        const rows = (await db.prepare("SELECT id, rid, body FROM m WHERE code = ? AND dir = 'r' ORDER BY id LIMIT 20").bind(code).all()).results || [];
        if (rows.length) await db.prepare("DELETE FROM m WHERE code = ? AND dir = 'r' AND id <= ?").bind(code, rows[rows.length - 1].id).run();
        return json({ phoneOnline: now - s.phone < 15000, r: rows.map((r) => ({ rid: r.rid, res: JSON.parse(r.body) })) });
      }
    }
    return json({ error: 'not found' }, 404);
  },
};

