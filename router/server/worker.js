// Router Yordamchi — masofaviy yordam serveri (Cloudflare Worker + D1)
// Bog'lamalar: D1 -> DB, maxfiy o'zgaruvchi (Secret) -> TECH_KEY
// Uy qurilmasi (15.12.2026): egasi o'z uyidagi routerni istalgan joydan boshqaradi.
// Uyda turgan telefon ilovasi /api/home/poll qiladi; egasi ulash kodi (okey) bilan /api/home/* orqali ulanadi.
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
    db.prepare('CREATE TABLE IF NOT EXISTS h (hid TEXT PRIMARY KEY, secret TEXT, okey TEXT, ip TEXT, name TEXT, created INTEGER, phone INTEGER, tech INTEGER, fails INTEGER DEFAULT 0, failts INTEGER DEFAULT 0)'),
  ]);
}
function rnd(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
const HOME_IDLE = 60 * 24 * 3600 * 1000; // 60 kun ishlamagan uy qurilmasi o'chiriladi
const KA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function okeyNew() { return [...rnd(10)].map((x) => KA[x % KA.length]).join(''); }
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s).toUpperCase().replace(/[^A-Z0-9]/g, ''))); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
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
      // --- Uy qurilmasi (egasining o'z routeri) ---
      case '/api/home/new': {
        await db.prepare('DELETE FROM h WHERE phone < ?').bind(now - HOME_IDLE).run();
        let hid = '';
        for (let t = 0; t < 5; t++) {
          const r = rnd(4); hid = String(((r[0] << 24 | r[1] << 16 | r[2] << 8 | r[3]) >>> 0) % 90000000 + 10000000);
          if (!(await db.prepare('SELECT 1 FROM h WHERE hid = ?').bind(hid).first())) break;
        }
        const secret = [...rnd(16)].map((x) => x.toString(16).padStart(2, '0')).join('');
        const okey = okeyNew();
        await db.prepare('INSERT INTO h (hid, secret, okey, ip, name, created, phone, tech) VALUES (?,?,?,?,?,?,?,0)')
          .bind(hid, secret, await sha(okey), String(body.ip || ''), String(body.name || '').slice(0, 40), now, now).run();
        return json({ hid, secret, okey });
      }
      case '/api/home/poll':
      case '/api/home/reply':
      case '/api/home/rekey':
      case '/api/home/end': {
        const h = await db.prepare('SELECT * FROM h WHERE hid = ?').bind(code).first();
        if (!h || !eq(h.secret, String(p('secret')))) return json({ ended: true });
        const mc = 'h:' + code;
        if (url.pathname === '/api/home/end') {
          await db.prepare('DELETE FROM h WHERE hid = ?').bind(code).run();
          await db.prepare('DELETE FROM m WHERE code = ?').bind(mc).run();
          return json({ ok: true });
        }
        if (url.pathname === '/api/home/rekey') {
          const okey = okeyNew();
          await db.prepare('UPDATE h SET okey = ?, tech = 0 WHERE hid = ?').bind(await sha(okey), code).run();
          return json({ okey });
        }
        if (url.pathname === '/api/home/reply') {
          await db.prepare("INSERT INTO m (code, dir, rid, body, ts) VALUES (?, 'r', ?, ?, ?)").bind(mc, String(body.rid), JSON.stringify(body.res || {}), now).run();
          return json({ ok: true });
        }
        await db.prepare('UPDATE h SET phone = ?, ip = COALESCE(NULLIF(?, \'\'), ip) WHERE hid = ?').bind(now, String(body.ip || ''), code).run();
        const rows = (await db.prepare("SELECT id, rid, body FROM m WHERE code = ? AND dir = 'q' ORDER BY id LIMIT 20").bind(mc).all()).results || [];
        if (rows.length) await db.prepare("DELETE FROM m WHERE code = ? AND dir = 'q' AND id <= ?").bind(mc, rows[rows.length - 1].id).run();
        return json({ tech: !!(h.tech && now - h.tech < 15000), q: rows.map((r) => ({ rid: r.rid, req: JSON.parse(r.body) })) });
      }
      case '/api/home/join':
      case '/api/home/q':
      case '/api/home/results': {
        const h = await db.prepare('SELECT * FROM h WHERE hid = ?').bind(code).first();
        if (!h) return json({ error: "Uy qurilmasi topilmadi. Ulash kodini tekshiring.", ended: true }, 404);
        if (h.fails >= 20 && now - h.failts < 3600 * 1000) return json({ error: "Ko'p xato urinish. 1 soatdan keyin qayta urinib ko'ring." }, 429);
        if (!eq(h.okey, await sha(p('key') || ''))) {
          await db.prepare('UPDATE h SET fails = CASE WHEN ? - failts > 3600000 THEN 1 ELSE fails + 1 END, failts = ? WHERE hid = ?').bind(now, now, code).run();
          return json({ error: "Ulash kodi noto'g'ri" }, 403);
        }
        const mc = 'h:' + code;
        await db.prepare('UPDATE h SET tech = ?, fails = 0 WHERE hid = ?').bind(now, code).run();
        const online = now - h.phone < 15000;
        if (url.pathname === '/api/home/join') {
          await db.prepare('DELETE FROM m WHERE code = ? AND ts < ?').bind(mc, now - 10 * 60 * 1000).run();
          return json({ ok: true, ip: h.ip, name: h.name, phoneOnline: online, seen: h.phone });
        }
        if (url.pathname === '/api/home/q') {
          await db.prepare("INSERT INTO m (code, dir, rid, body, ts) VALUES (?, 'q', ?, ?, ?)").bind(mc, String(body.rid), JSON.stringify(body.req || {}), now).run();
          return json({ ok: true });
        }
        const rows = (await db.prepare("SELECT id, rid, body FROM m WHERE code = ? AND dir = 'r' ORDER BY id LIMIT 20").bind(mc).all()).results || [];
        if (rows.length) await db.prepare("DELETE FROM m WHERE code = ? AND dir = 'r' AND id <= ?").bind(mc, rows[rows.length - 1].id).run();
        return json({ phoneOnline: online, r: rows.map((r) => ({ rid: r.rid, res: JSON.parse(r.body) })) });
      }
    }
    return json({ error: 'not found' }, 404);
  },
};

