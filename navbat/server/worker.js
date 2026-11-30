// Navbat ilovasi — ruxsat (litsenziya) serveri. Cloudflare Worker + KV (LIC).
// Admin bot tokeni: BOT_TOKEN. Webhook o'rnatish: https://<worker>/setup
// BOT_TOKEN va HOOK_SECRET — Worker sozlamalarida (Variables and Secrets) saqlanadi
let BOT_TOKEN = "", HOOK_SECRET = "";
const DAY = 86400000;

export default {
  async fetch(req, env) {
    BOT_TOKEN = env.BOT_TOKEN; HOOK_SECRET = env.HOOK_SECRET;
    const url = new URL(req.url);
    try {
      if (url.pathname === "/tg" && req.method === "POST") return await tg(req, env);
      if (url.pathname === "/req" && req.method === "POST") return await request(req, env);
      if (url.pathname === "/status") return await status(url, env);
      if (url.pathname === "/setup") return await setup(url);
    } catch (e) {
      return json({ error: String(e) }, 500);
    }
    return new Response("Navbat ruxsat serveri ishlayapti");
  },
};

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
const api = (m, body) => fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${m}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(r => r.json());
const fmtPhone = p => { p = String(p || "").replace(/\D/g, ""); return p.length === 12 ? `+${p.slice(0, 3)} ${p.slice(3, 5)} ${p.slice(5, 8)} ${p.slice(8, 10)} ${p.slice(10)}` : p; };
const untilTxt = u => !u ? "cheksiz" : new Date(u + 5 * 3600000).toISOString().slice(0, 10).split("-").reverse().join(".") + " gacha";
const btn = (text, data) => ({ text, callback_data: data });

async function setup(url) {
  const r = await api("setWebhook", { url: `${url.origin}/tg`, secret_token: HOOK_SECRET, allowed_updates: ["message", "callback_query"] });
  return json(r);
}

async function getD(env, d) { const v = await env.LIC.get("d:" + d); return v ? JSON.parse(v) : null; }
async function putD(env, o) { await env.LIC.put("d:" + o.device, JSON.stringify(o)); }

function effective(o) {
  if (!o) return "none";
  if (o.status === "ok" && o.until && o.until < Date.now()) return "expired";
  return o.status; // pending | ok | no | off
}

async function status(url, env) {
  const d = (url.searchParams.get("d") || "").slice(0, 40);
  if (!d) return json({ s: "none" });
  const o = await getD(env, d);
  if (o && o.status === "ok" && Date.now() - (o.seen || 0) > DAY) { o.seen = Date.now(); o.ver = url.searchParams.get("v") || o.ver; await putD(env, o); }
  return json({ s: effective(o), until: o ? o.until || 0 : 0, now: Date.now() });
}

async function request(req, env) {
  const b = await req.json();
  const device = String(b.device || "").slice(0, 40);
  if (!device) return json({ s: "none" }, 400);
  let o = await getD(env, device);
  const st = effective(o);
  if (st === "ok" || st === "off") return json({ s: st, until: o.until || 0 });
  if (o && o.status === "pending" && Date.now() - (o.asked || 0) < 10 * 60000) return json({ s: "pending" });
  o = Object.assign(o || { device, created: Date.now() }, {
    name: String(b.name || "").slice(0, 40), phone: String(b.phone || "").replace(/\D/g, "").slice(0, 15),
    model: String(b.model || "").slice(0, 40), ver: String(b.ver || ""), status: "pending", asked: Date.now(),
  });
  await putD(env, o);
  const admin = await env.LIC.get("admin");
  if (admin) {
    await api("sendMessage", {
      chat_id: +admin,
      text: `🆕 Ruxsat so'rovi — Navbat\n\n👤 ${o.name}\n📱 ${fmtPhone(o.phone)}\n📲 ${o.model}\n🔑 ${device}`,
      reply_markup: { inline_keyboard: [
        [btn("✅ 1 oy", `a:30:${device}`), btn("✅ 1 yil", `a:365:${device}`), btn("✅ Cheksiz", `a:0:${device}`)],
        [btn("❌ Rad etish", `r:${device}`)],
      ] },
    });
  }
  return json({ s: "pending" });
}

async function tg(req, env) {
  if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== HOOK_SECRET) return new Response("no", { status: 403 });
  const u = await req.json();
  let admin = await env.LIC.get("admin");

  if (u.message) {
    const chat = u.message.chat.id, text = (u.message.text || "").trim();
    if (!admin && text.startsWith("/start")) {
      await env.LIC.put("admin", String(chat));
      await api("sendMessage", { chat_id: chat, text: "✅ Siz admin bo'ldingiz. Navbat ilovasiga ruxsat so'rovlari shu yerga keladi.\n\n/list — ruxsat berilganlar\n/kutish — kutayotgan so'rovlar" });
      return new Response("ok");
    }
    if (String(chat) !== admin) { await api("sendMessage", { chat_id: chat, text: "Bu bot faqat egasi uchun." }); return new Response("ok"); }
    if (text === "/list" || text === "/kutish") {
      const want = text === "/list" ? ["ok", "expired", "off"] : ["pending"];
      const keys = await env.LIC.list({ prefix: "d:" });
      let n = 0;
      for (const k of keys.keys) {
        const o = JSON.parse(await env.LIC.get(k.name) || "null");
        const st = effective(o);
        if (!o || !want.includes(st)) continue;
        n++;
        const kb = st === "pending"
          ? [[btn("✅ 1 oy", `a:30:${o.device}`), btn("✅ 1 yil", `a:365:${o.device}`), btn("✅ Cheksiz", `a:0:${o.device}`)], [btn("❌ Rad", `r:${o.device}`)]]
          : st === "off" ? [[btn("♻️ Qayta yoqish", `a:0:${o.device}`)]]
          : [[btn("🚫 Ruxsatni olib qo'yish", `off:${o.device}`)], [btn("➕ 1 oy", `x:30:${o.device}`), btn("➕ 1 yil", `x:365:${o.device}`)]];
        const stt = { ok: "✅ " + untilTxt(o.until), expired: "⌛ muddati tugagan", off: "🚫 o'chirilgan", pending: "⏳ kutmoqda" }[st];
        await api("sendMessage", { chat_id: +admin, text: `👤 ${o.name}\n📱 ${fmtPhone(o.phone)}\n📲 ${o.model}\n${stt}`, reply_markup: { inline_keyboard: kb } });
      }
      if (!n) await api("sendMessage", { chat_id: +admin, text: "Ro'yxat bo'sh." });
      return new Response("ok");
    }
    await api("sendMessage", { chat_id: +admin, text: "/list — ruxsat berilganlar (olib qo'yish, uzaytirish)\n/kutish — kutayotgan so'rovlar" });
    return new Response("ok");
  }

  if (u.callback_query) {
    const cq = u.callback_query, chat = cq.message.chat.id;
    await api("answerCallbackQuery", { callback_query_id: cq.id });
    if (String(chat) !== admin) return new Response("ok");
    const p = cq.data.split(":");
    const dev = p[p.length - 1];
    const o = await getD(env, dev);
    if (!o) return new Response("ok");
    let note = "";
    if (p[0] === "a") { const days = +p[1]; o.status = "ok"; o.until = days ? Date.now() + days * DAY : 0; note = "✅ Ruxsat berildi: " + untilTxt(o.until); }
    else if (p[0] === "x") { const days = +p[1]; const base = Math.max(Date.now(), o.until || 0); o.status = "ok"; o.until = base + days * DAY; note = "➕ Uzaytirildi: " + untilTxt(o.until); }
    else if (p[0] === "r") { o.status = "no"; note = "❌ Rad etildi"; }
    else if (p[0] === "off") { o.status = "off"; note = "🚫 Ruxsat olib qo'yildi"; }
    await putD(env, o);
    await api("editMessageText", { chat_id: chat, message_id: cq.message.message_id, text: `👤 ${o.name}\n📱 ${fmtPhone(o.phone)}\n📲 ${o.model}\n\n${note}` });
    return new Response("ok");
  }
  return new Response("ok");
}
