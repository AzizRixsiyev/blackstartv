// Black Star Ko'zoynak — server. Cloudflare Worker + KV (binding nomi: KZ).
// Sozlamalar (Worker → Settings → Variables and Secrets):
//   BOT_TOKEN    — mijozlar boti tokeni (@BotFather)
//   BOT_NAME     — bot username, @ siz (masalan BlackStarKozoynakBot)
//   HOOK_SECRET  — ixtiyoriy tasodifiy so'z (webhook himoyasi)
//   GEMINI_KEY   — Google AI Studio API kaliti (tarjima, rasm, ovoz)
//   ADMIN_CHAT   — brak/kafolat murojaatlari tushadigan chat id (sizning guruh yoki o'zingiz)
//   ADMIN_IDS    — admin Telegram id lari, vergul bilan (/serial, /uzaytir buyruqlari uchun)
//   ANY_SERIAL   — "1" bo'lsa ro'yxatda yo'q seriya ham qabul qilinadi (boshlanishiga qulay)
// Webhook: https://<worker>/setup ni bir marta oching.

const DAY = 86400000;
const TRIAL_DAYS = 365;         // hozircha 1 yil bepul
const DAILY_AI = 1000000;       // amalda cheklovsiz (hozircha)
// Modellar ro'yxati: birinchisi yopilgan bo'lsa, keyingisi avtomatik ishlatiladi (MODEL / TTS_MODEL sozlamasi bilan almashtirsa bo'ladi)
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"];
const TTS_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"];
const PAGE_MODELS = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-lite-latest"];
const MODEL = "text", TTS_MODEL = "tts", PAGE_MODEL = "page";

let E = {};

export default {
  async fetch(req, env) {
    E = Object.assign({}, env);
    if (!E.KZ) E.KZ = env.Kz || env.kz;   // ombor nomi har xil yozilgan bo'lsa ham ishlaydi
    if (!E.BOT_NAME && E.BOT_TOKEN) E.BOT_NAME = await botName();
    // admin bot orqali o'zi ro'yxatdan o'tadi: botga "/admin HOOK_SECRET" yozish kifoya
    const adm = await kget("admin");
    if (adm) { E.ADMIN_IDS = [E.ADMIN_IDS, adm.id].filter(Boolean).join(","); if (!E.ADMIN_CHAT) E.ADMIN_CHAT = String(adm.chat); }
    const url = new URL(req.url);
    try {
      if (req.method === "OPTIONS") return cors(new Response(null));
      const p = url.pathname;
      if (p === "/tg" && req.method === "POST") return await tg(req);
      if (p === "/setup") return await setup(url);
      if (p === "/diag" && E.HOOK_SECRET && url.searchParams.get("k") === E.HOOK_SECRET) return await diag();
      if (p === "/version") return json({ ok: 1, v: "2026-12-30a" });
      if (req.method !== "POST") return new Response("Black Star Ko'zoynak serveri ishlayapti");
      const b = await req.json();
      if (p === "/act") return await activate(b);
      const acc = await auth(b);
      if (!acc) return json({ error: "auth", msg: "Ko'zoynak faollashtirilmagan" }, 401);
      if (p === "/status") return json(pub(acc));
      if (p === "/ai") return await ai(acc, b);
      if (p === "/tts") return await tts(acc, b);
      if (p === "/sos") return await sos(acc, b);
      if (p === "/media") return await media(acc, b);
      if (p === "/lost") return await lost(acc, b);
      if (p === "/settings") return await settings(acc, b);
      if (p === "/live") return await live(acc, b);
    } catch (e) {
      return json({ error: "server", msg: String(e && e.message || e) }, 500);
    }
    return json({ error: "404" }, 404);
  },
};

// Bot username ni tokendan o'zi aniqlaydi (BOT_NAME ni qo'lda yozish shart emas)
async function botName() {
  const c = await E.KZ.get("botname");
  if (c) return c;
  try {
    const r = await fetch(`https://api.telegram.org/bot${E.BOT_TOKEN}/getMe`).then(r => r.json());
    if (r.ok && r.result.username) { await E.KZ.put("botname", r.result.username); return r.result.username; }
  } catch (e) { }
  return "";
}

// ---------- yordamchilar ----------
const cors = r => { r.headers.set("access-control-allow-origin", "*"); r.headers.set("access-control-allow-headers", "content-type"); return r; };
const json = (o, s = 200) => cors(new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } }));
const api = (m, body) => fetch(`https://api.telegram.org/bot${E.BOT_TOKEN}/${m}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(r => r.json());
const kget = async k => { const v = await E.KZ.get(k); return v ? JSON.parse(v) : null; };
const kput = (k, o, ttl) => E.KZ.put(k, JSON.stringify(o), ttl ? { expirationTtl: ttl } : undefined);
const rnd = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join(""); };
const clean = (s, n) => String(s || "").trim().slice(0, n);
const today = () => new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10);
const dateTxt = t => new Date(t + 5 * 3600000).toISOString().slice(0, 10).split("-").reverse().join(".");
const btn = (text, data) => ({ text, callback_data: data });
const admins = () => String(E.ADMIN_IDS || "").split(",").map(s => s.trim()).filter(Boolean);

function pub(a) {
  const now = Date.now();
  return {
    serial: a.serial, name: a.name, until: a.until, active: a.until > now,
    days: Math.max(0, Math.ceil((a.until - now) / DAY)),
    linked: !!a.chat, family: (a.family || []).length,
    link: E.BOT_NAME ? `https://t.me/${E.BOT_NAME}?start=${a.code}` : "",
    warranty: a.warranty, settings: a.settings || {},
  };
}

async function auth(b) {
  const d = clean(b.device, 64), t = clean(b.token, 64);
  if (!d || !t) return null;
  const a = await kget("d:" + d);
  return a && a.token === t ? a : null;
}
const save = a => kput("d:" + a.device, a);

// ---------- faollashtirish ----------
async function activate(b) {
  const device = clean(b.device, 64), serial = clean(b.serial, 32).toUpperCase().replace(/\s/g, "");
  if (!device || serial.length < 4) return json({ error: "bad", msg: "Seriya raqamini to'g'ri kiriting" }, 400);
  const s = await kget("s:" + serial);
  if (!s && E.ANY_SERIAL !== "1") return json({ error: "serial", msg: "Bu seriya raqami topilmadi. Qutidagi raqamni tekshiring." }, 400);
  if (s && s.device && s.device !== device) {
    // Boshqa telefonga ko'chirish: eski hisob saqlanadi, telefon almashtiriladi
    const old = await kget("d:" + s.device);
    if (old) {
      old.device = device; old.token = rnd(24);
      await E.KZ.delete("d:" + s.device);
      await save(old); s.device = device; await kput("s:" + serial, s);
      await kput("c:" + old.code, { device });
      if (old.chat) await kput("u:" + old.chat, { device });
      if (old.chat) await api("sendMessage", { chat_id: old.chat, text: "📱 Ko'zoynak hisobingiz yangi telefonga o'tkazildi. Agar bu siz bo'lmasangiz, Yordam tugmasini bosing." });
      return json({ ok: 1, token: old.token, ...pub(old) });
    }
  }
  let a = await kget("d:" + device);
  if (!a) {
    const now = Date.now();
    a = {
      device, serial, token: rnd(24), code: rnd(10),
      name: clean(b.name, 40), phone: clean(b.phone, 20).replace(/[^\d+]/g, ""),
      created: now, until: now + TRIAL_DAYS * DAY, warranty: now + 365 * DAY,
      chat: 0, family: [], settings: {},
    };
    await kput("c:" + a.code, { device });
    await kput("s:" + serial, Object.assign(s || {}, { device, at: now }));
    if (E.ADMIN_CHAT) await api("sendMessage", { chat_id: E.ADMIN_CHAT, text: `🆕 Yangi ko'zoynak faollashtirildi\nSeriya: ${serial}\nMijoz: ${a.name || "-"} ${a.phone || ""}` });
  } else { a.token = rnd(24); }
  await save(a);
  return json({ ok: 1, token: a.token, ...pub(a) });
}

async function settings(a, b) {
  a.settings = Object.assign(a.settings || {}, b.settings || {});
  await save(a);
  return json({ ok: 1, ...pub(a) });
}

// ---------- AI ----------
const LANGS = { uz: "o'zbek (lotin yozuvida)", ru: "rus", en: "ingliz", zh: "xitoy (soddalashtirilgan)", tr: "turk", ar: "arab", ko: "koreys", de: "nemis", ja: "yapon", kk: "qozoq", tg: "tojik" };
const L = c => LANGS[c] || c || "o'zbek";

function prompt(mode, b) {
  const to = L(b.to || "uz"), from = L(b.from || "auto");
  const short = "Javob qisqa bo'lsin, quloqqa o'qib beriladi: ortiqcha belgilar, ro'yxat belgilari, markdown ishlatma.";
  switch (mode) {
    case "translate": return `Quyidagi gapni ${from === "auto" ? "" : from + " tilidan "}${to} tiliga tarjima qil. Faqat tarjimaning o'zini yoz, izohsiz.\n\n${b.text}`;
    case "photo_translate": return `Rasmdagi barcha yozuvlarni ${to} tiliga tarjima qil. Menyu yoki narx bo'lsa, tartib bilan qisqa ayt. Faqat tarjima. ${short}`;
    case "describe": return `Sen ko'zi zaif odamga yordamchisan. Rasmda oldida nima borligini o'zbek tilida 2-4 gapda tasvirlab ber: eng muhim narsa, odamlar, xavf (zina, mashina, chuqur) bo'lsa birinchi ayt. ${short}`;
    case "halal": return `Rasmdagi mahsulot tarkibini (ingredientlarni) o'qi va halollik nuqtai nazaridan o'zbek tilida baho ber. Cho'chqa mahsulotlari, jelatin, alkogol, karmin (E120), E441, E542, E904, E471 kabi kelib chiqishi shubhali qo'shimchalarni alohida ayt. Boshida bitta so'z bilan xulosa: "Halol ko'rinadi", "Shubhali" yoki "Harom tarkib bor". Oxirida qisqa eslatma: aniq hukm uchun halol sertifikatini tekshirish kerak. ${short}`;
    case "price": return `Rasmdagi narx yorlig'idagi narx va valyutani top va o'zbek so'miga aylantir. Taxminiy kurs: 1 USD = ${b.usd || 12800} so'm, 1 EUR = ${b.eur || 13900}, 1 RUB = ${b.rub || 140}, 1 CNY = ${b.cny || 1780}, 1 TRY = ${b.try || 330}, 1 KRW = ${b.krw || 9.2}, 1 AED = ${b.aed || 3490}. Javob: mahsulot nomi (bo'lsa), asl narx va so'mdagi narxi. ${short}`;
    case "read": return `Rasmdagi matnni boshidan oxirigacha aniq o'qib, aynan o'z tilida yozib ber. Agar matn o'zbekcha yoki ruscha bo'lmasa, oxirida o'zbekcha qisqa mazmunini ham qo'sh. Markdown ishlatma.`;
    case "learn": return `Rasmdagi asosiy narsaning nomini ${to} tilida ayt, keyin o'zbekcha ma'nosini va bitta oddiy misol gap (${to} tilida va o'zbekcha tarjimasi). Format: "so'z — ma'nosi. Misol: ...". ${short}`;
    case "pron": return `O'quvchi ${to} tilida "${b.target}" deb aytmoqchi edi, nutqni tanish dasturi "${b.text}" deb eshitdi. O'zbek tilida 1-2 gapda baho ber: to'g'ri aytdimi, xato bo'lsa qanday aytish kerak. ${short}`;
    case "assistant": return `Sen Black Star aqlli ko'zoynagining o'zbek tilidagi ovozli yordamchisisan. Foydalanuvchi savoliga o'zbek tilida qisqa, aniq, foydali javob ber (3-5 gap). Bilmasang, bilmasligingni ayt. ${short}\n\nSavol: ${b.text}`;
    case "lecture": return `Bu dars yoki suhbat yozuvi. O'zbek tilida konspekt yoz: 1) Mavzu bir gapda, 2) Asosiy fikrlar (5-10 ta qisqa band), 3) Muhim sonlar, sanalar, atamalar, 4) Topshiriq yoki kelishuvlar bo'lsa. Oddiy matn, markdown belgilari (#, *) ishlatma, bandlarni "- " bilan boshla.`;
    default: return null;
  }
}

async function useQuota(a) {
  if (a.until < Date.now()) return "Obuna muddati tugagan. Uzaytirish uchun Telegram botdagi \"💳 Obuna\" tugmasini bosing.";
  const k = "q:" + a.device + ":" + today();
  const n = parseInt(await E.KZ.get(k) || "0", 10);
  if (n >= DAILY_AI) return `Bugungi chegara (${DAILY_AI} ta so'rov) tugadi. Ertaga yana ishlaydi.`;
  await E.KZ.put(k, String(n + 1), { expirationTtl: 2 * 86400 });
  return null;
}

async function gemini(parts, kind = MODEL, extra = {}) {
  if (!E.GEMINI_KEY) throw new Error("Serverda GEMINI_KEY sozlanmagan");
  const fixed = kind === TTS_MODEL ? E.TTS_MODEL : E.MODEL;
  let list = fixed && kind !== PAGE_MODEL ? [fixed] : (kind === TTS_MODEL ? TTS_MODELS : kind === PAGE_MODEL ? PAGE_MODELS : MODELS);
  const good = await E.KZ.get("model:" + kind);
  if (good && !fixed) list = [good, ...list.filter(m => m !== good)];
  let last = "AI javob bermadi";
  for (const m of list) {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), kind === TTS_MODEL ? 12000 : kind === PAGE_MODEL ? 45000 : 25000);
    let r, j;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: "POST", signal: ctl.signal, headers: { "content-type": "application/json", "x-goog-api-key": E.GEMINI_KEY },
        body: JSON.stringify(Object.assign({ contents: [{ role: "user", parts }] }, extra)),
      });
      j = await r.json().catch(() => ({}));
    } catch (e) { clearTimeout(tm); last = "AI javob bermadi (vaqt tugadi)"; continue; }
    clearTimeout(tm);
    if (r.status === 400 && extra.generationConfig && extra.generationConfig.thinkingConfig && /thinking/i.test((j.error && j.error.message) || "")) {
      const g = Object.assign({}, extra.generationConfig); delete g.thinkingConfig;
      return await gemini(parts, kind, Object.assign({}, extra, { generationConfig: g }));
    }
    if (r.ok) { if (m !== good) await E.KZ.put("model:" + kind, m); return j; }
    last = (j.error && j.error.message) || last;
    // model yo'q/yopilgan bo'lsa — keyingisini sinaymiz; boshqa xatoda to'xtaymiz
    // model yo'q, yopilgan yoki limiti tugagan (429/503) bo'lsa — keyingisini sinaymiz
    if (kind !== PAGE_MODEL && !(r.status === 404 || r.status === 429 || r.status === 503 || /not (found|available|supported)|no longer|quota|overload/i.test(last))) break;
  }
  throw new Error(last);
}
const textOf = j => ((j.candidates || [])[0]?.content?.parts || []).map(p => p.text || "").join("").trim();

// Kitob tarjimoni: sahifadagi har bir matn bo'lagining joyi va tarjimasi
async function page(a, b) {
  if (!b.image) return json({ error: "image", msg: "Rasm yo'q" }, 400);
  const stop = await useQuota(a);
  if (stop) return json({ error: "quota", msg: stop }, 402);
  const to = L(b.to || "uz"), prev = clean(b.prev, 500);
  const p = `Rasmda kitob sahifasi, hujjat, menyu, yorliq yoki boshqa yozuv bor. Undagi BARCHA o'qiladigan matnni ${to} tiliga to'liq, ravon va ma'nosini buzmay tarjima qil. Hech narsani qisqartirma, tashlab ketma, o'zingdan qo'shma.
Matnni bo'laklarga ajrat: har bir xatboshi (abzas), sarlavha, ro'yxat bandi, menyu qatori yoki jadval katagi - alohida bo'lak. Bo'laklar o'qish tartibida bo'lsin (avval chap sahifa, keyin o'ng sahifa; xitoycha/yaponcha tik yozuvda o'ngdan chapga).
JSON qaytar:
"lang": asl matn tilining ISO kodi (masalan zh, en, ru, ar);
"doc": "book" (kitob, maqola, hujjat), "menu", "label" (yorliq, quti, belgi) yoki "other";
"blocks": massiv, har biri {"b":[ymin,xmin,ymax,xmax], "k":"title"|"body"|"small", "t":"tarjima"}.
"b" - shu bo'lakning barcha qatorlarini to'liq o'rab turgan to'rtburchak, 0 dan 1000 gacha normallashtirilgan. To'rtburchaklar bir-birining ustiga chiqmasin.
Raqam, narx, model nomi va atoqli nomlarni o'zgartirma. Sahifa raqamlarini tashlab ket. O'qib bo'lmaydigan joyni taxmin qilma - tashlab ket. Matn umuman bo'lmasa "blocks" bo'sh bo'lsin.${prev ? `\nOldingi sahifa tarjimasining oxiri (faqat uslub va atamalar bir xil bo'lishi uchun, qayta yozma): "${prev}"` : ""}`;
  const t0 = Date.now();
  const j = await gemini([{ text: p }, { inline_data: { mime_type: "image/jpeg", data: String(b.image).replace(/^data:[^,]+,/, "") } }], PAGE_MODEL,
    { generationConfig: { temperature: 0.2, responseMimeType: "application/json", maxOutputTokens: 24000, thinkingConfig: { thinkingLevel: "low" } } });
  const o = parsePage(textOf(j));
  return json({ ok: 1, ms: Date.now() - t0, ...o });
}

// Javob oxiri uzilib qolsa ham, to'liq kelgan bo'laklar saqlanadi
function parsePage(raw) {
  const txt = String(raw || "").replace(/^\s*```(json)?|```\s*$/g, "");
  let o = null;
  try { o = JSON.parse(txt); } catch (e) { }
  if (Array.isArray(o)) o = o.length && o[0] && o[0].blocks ? o[0] : { blocks: o };
  if (!o) {
    o = { lang: (txt.match(/"lang"\s*:\s*"([^"]+)"/) || [])[1], doc: (txt.match(/"doc"\s*:\s*"([^"]+)"/) || [])[1], blocks: [], cut: 1 };
    for (const m of txt.matchAll(/\{[^{}]*"b"\s*:\s*\[[^\]]*\][^{}]*\}/g)) { try { o.blocks.push(JSON.parse(m[0])); } catch (e) { } }
  }
  const blocks = [];
  for (const x of Array.isArray(o.blocks) ? o.blocks : []) {
    const q = x && (x.b || x.box_2d || x.box), t = String(x && (x.t || x.text) || "").trim();
    if (!t || !Array.isArray(q) || q.length !== 4) continue;
    let [y1, x1, y2, x2] = q.map(v => Math.max(0, Math.min(1000, Number(v) || 0)));
    if (y2 < y1) [y1, y2] = [y2, y1];
    if (x2 < x1) [x1, x2] = [x2, x1];
    if (y2 - y1 < 3 || x2 - x1 < 3) continue;
    blocks.push({ b: [y1, x1, y2, x2], k: ["title", "small"].includes(x.k) ? x.k : "body", t });
  }
  return { lang: String(o.lang || "").toLowerCase().slice(0, 5), doc: String(o.doc || "other"), cut: o.cut ? 1 : 0, blocks };
}

async function ai(a, b) {
  const mode = clean(b.mode, 20);
  if (mode === "page") return await page(a, b);
  const pr = mode === "auto_translate" ? "-" : prompt(mode, b);
  if (!pr) return json({ error: "mode" }, 400);
  const stop = await useQuota(a);
  if (stop) return json({ error: "quota", msg: stop }, 402);
  // Avto suhbat: o'zbekcha bo'lsa — chet tilga, chet tilda bo'lsa — o'zbekchaga
  if (b.audio && mode === "auto_translate") {
    const other = L(b.to || "en");
    const p3 = `Audioda odam gapiryapti — yo o'zbek tilida, yo ${other} tilida. JSON qaytar: "heard" — eshitilgan gap asl tilida aynan; "lang" — "uz" agar o'zbekcha bo'lsa, aks holda "other"; "text" — agar o'zbekcha bo'lsa ${other} tiliga tarjimasi, agar ${other} (yoki boshqa chet til) bo'lsa o'zbek tiliga tarjimasi. Faqat tarjima, izohsiz. Nutq bo'lmasa yoki tushunarsiz shovqin bo'lsa "heard" bo'sh qolsin.`;
    const j = await gemini([{ text: p3 }, { inline_data: { mime_type: clean(b.audioType, 30) || "audio/mp4", data: String(b.audio).replace(/^data:[^,]+,/, "") } }], MODEL,
      { generationConfig: { temperature: 0.1, responseMimeType: "application/json" } });
    let o = {};
    try { o = JSON.parse(textOf(j).replace(/^```(json)?|```$/g, "")); } catch (e) { o = {}; }
    return json({ ok: 1, heard: String(o.heard || ""), lang: o.lang === "uz" ? "uz" : "other", text: String(o.text || "") });
  }
  // Ovozli so'rov: avval eshitganini yozib, keyin vazifani bajaradi (bitta chaqiruvda)
  if (b.audio && ["translate", "assistant", "pron"].includes(mode)) {
    const to = L(b.to || "uz"), from = b.from && b.from !== "auto" ? L(b.from) : "noma'lum";
    const task = mode === "translate" ? `"text" — aytilgan gapning ${to} tilidagi tarjimasi (faqat tarjima, izohsiz).`
      : mode === "assistant" ? `"text" — savolga o'zbek tilida qisqa, foydali javob (3-5 gap, markdown yo'q). Sen Black Star aqlli ko'zoynagining ovozli yordamchisisan.`
      : `"text" — o'quvchi ${to} tilida "${b.target}" deb aytmoqchi edi; talaffuzga o'zbekcha 1-2 gapda baho ber.`;
    const p2 = `Audioda odam gapiryapti (taxminiy tili: ${from}). JSON qaytar: "heard" — eshitilgan gap asl tilida aynan yozilgani; ${task} Agar nutq eshitilmasa, "heard" bo'sh bo'lsin va "text" = "Eshitilmadi, qaytadan gapiring".`;
    const j = await gemini([{ text: p2 }, { inline_data: { mime_type: clean(b.audioType, 30) || "audio/mp4", data: String(b.audio).replace(/^data:[^,]+,/, "") } }], MODEL,
      { generationConfig: { temperature: 0.2, responseMimeType: "application/json" } });
    let o = {};
    try { o = JSON.parse(textOf(j).replace(/^```(json)?|```$/g, "")); } catch (e) { o = { heard: "", text: textOf(j) }; }
    return json({ ok: 1, heard: String(o.heard || ""), text: String(o.text || "Eshitilmadi, qaytadan gapiring") });
  }
  const parts = [{ text: pr }];
  if (b.image) parts.push({ inline_data: { mime_type: "image/jpeg", data: String(b.image).replace(/^data:[^,]+,/, "") } });
  if (b.audio) parts.push({ inline_data: { mime_type: clean(b.audioType, 30) || "audio/mp4", data: String(b.audio).replace(/^data:[^,]+,/, "") } });
  const j = await gemini(parts, MODEL, { generationConfig: { temperature: mode === "translate" ? 0.1 : 0.4 } });
  const text = textOf(j);
  if (mode === "lecture" && a.chat && text) {
    await sendLong(a.chat, "📝 Konspekt\n\n" + text);
  }
  return json({ ok: 1, text });
}

async function sendLong(chat, text) {
  for (let i = 0; i < text.length; i += 3900) await api("sendMessage", { chat_id: chat, text: text.slice(i, i + 3900) });
}

// Xizmat tekshiruvi: qaysi modellar bor va TTS qancha vaqt oladi
async function diag() {
  const lm = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": E.GEMINI_KEY } }).then(r => r.json());
  const names = (lm.models || []).map(m => m.name.replace("models/", ""));
  const tts = names.filter(n => /tts|audio|speech/i.test(n));
  const res = { cached: { text: await E.KZ.get("model:text"), tts: await E.KZ.get("model:tts") }, tts, flash: names.filter(n => /flash/i.test(n) && !/tts/i.test(n)).slice(0, 15), timing: {} };
  for (const m of tts.slice(0, 4)) {
    const t = Date.now();
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": E.GEMINI_KEY },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Salom, qalaysiz?" }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Charon" } } } } }) });
    res.timing[m] = (Date.now() - t) + "ms " + r.status;
  }
  return json(res);
}

// Gemini TTS: PCM 24kHz 16-bit -> WAV
async function tts(a, b) {
  const text = clean(b.text, 1500);
  if (!text) return json({ error: "empty" }, 400);
  const ck = "t:" + (b.lang || "uz") + ":" + await sha(text);
  const cached = await E.KZ.get(ck);
  if (cached) return json({ ok: 1, wav: cached });
  const j = await gemini([{ text }], TTS_MODEL, {
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: b.voice === "f" ? "Kore" : "Charon" } } } },
  });
  const pcm = (j.candidates || [])[0]?.content?.parts?.find(p => p.inlineData || p.inline_data);
  const d = pcm && (pcm.inlineData || pcm.inline_data).data;
  if (!d) return json({ error: "tts" }, 502);
  const wav = pcmToWav(d);
  if (text.length < 300) await E.KZ.put(ck, wav, { expirationTtl: 30 * 86400 });
  return json({ ok: 1, wav });
}
async function sha(s) { const h = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s)); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, "0")).join(""); }
function pcmToWav(b64) {
  const pcm = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const h = new DataView(new ArrayBuffer(44)), rate = 24000;
  const w = (o, s) => [...s].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); h.setUint32(4, 36 + pcm.length, true); w(8, "WAVE"); w(12, "fmt ");
  h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true); h.setUint32(24, rate, true);
  h.setUint32(28, rate * 2, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); w(36, "data"); h.setUint32(40, pcm.length, true);
  const out = new Uint8Array(44 + pcm.length); out.set(new Uint8Array(h.buffer), 0); out.set(pcm, 44);
  let s = ""; for (let i = 0; i < out.length; i += 0x8000) s += String.fromCharCode.apply(null, out.subarray(i, i + 0x8000));
  return btoa(s);
}

// ---------- Jonli tarjima (Gemini Live Translate) ----------
// Ilova kalitni ko'rmaydi: server qisqa muddatli bir martalik token beradi, ilova Google'ga to'g'ridan-to'g'ri ulanadi.
const LIVE_MODEL = "gemini-3.5-live-translate-preview";
async function liveToken(uses) {
  const now = Date.now();
  const body = { uses, expireTime: new Date(now + 30 * 60000).toISOString(), newSessionExpireTime: new Date(now + 2 * 60000).toISOString() };
  let last = "";
  for (const v of ["v1beta", "v1alpha"]) {
    const r = await fetch(`https://generativelanguage.googleapis.com/${v}/auth_tokens`, { method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": E.GEMINI_KEY }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.name) return { token: j.name, api: v };
    last = v + ": " + ((j.error && j.error.message) || r.status);
  }
  throw new Error("Jonli tarjima tokeni olinmadi (" + last + ")");
}
async function live(a, b) {
  const stop = await useQuota(a);
  if (stop) return json({ error: "quota", msg: stop }, 402);
  const t = await liveToken(Math.min(4, Math.max(1, parseInt(b.uses, 10) || 2)));
  return json({ ok: 1, model: E.LIVE_MODEL || LIVE_MODEL, ...t });
}

// ---------- SOS ----------
async function sos(a, b) {
  const lat = Number(b.lat), lon = Number(b.lon);
  const map = isFinite(lat) && lat ? `https://maps.google.com/?q=${lat},${lon}` : "joylashuv aniqlanmadi";
  const who = a.name || "Ko'zoynak egasi";
  const txt = `🆘 SOS! ${who} yordam so'radi.\n📍 ${map}\n📞 ${a.phone || "-"}\n🕒 ${new Date(Date.now() + 5 * 3600000).toISOString().slice(11, 16)}`;
  const chats = [...new Set([...(a.family || []).map(f => f.chat), a.chat].filter(Boolean))];
  let sent = 0;
  for (const c of chats) {
    const r = await api("sendMessage", { chat_id: c, text: txt });
    if (r.ok) sent++;
    if (isFinite(lat) && lat) await api("sendLocation", { chat_id: c, latitude: lat, longitude: lon });
    if (b.photo) await tgFile("sendPhoto", c, "photo", b.photo, "sos.jpg", "image/jpeg", "SOS paytidagi rasm");
    if (b.audio) await tgFile("sendVoice", c, "voice", b.audio, "sos.ogg", "audio/ogg", "SOS ovoz yozuvi");
  }
  return json({ ok: 1, sent, family: (a.family || []).length });
}

async function tgFile(method, chat, field, b64, name, mime, caption) {
  const raw = atob(String(b64).replace(/^data:[^,]+,/, "")), bin = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
  const f = new FormData();
  f.append("chat_id", String(chat));
  if (caption) f.append("caption", caption);
  f.append(field, new Blob([bin], { type: mime }), name);
  return fetch(`https://api.telegram.org/bot${E.BOT_TOKEN}/${method}`, { method: "POST", body: f }).then(r => r.json());
}

// ---------- rasm/video Telegramga ----------
async function media(a, b) {
  if (!a.chat) return json({ error: "nochat", msg: "Avval Telegram botni ulang" }, 400);
  const name = clean(b.name, 80) || "fayl";
  const t = clean(b.type, 10);
  const map = { photo: ["sendPhoto", "photo", "image/jpeg"], video: ["sendVideo", "video", "video/mp4"], doc: ["sendDocument", "document", "application/octet-stream"] };
  const [m, f, mime] = map[t] || map.doc;
  let r = await tgFile(m, a.chat, f, b.data, name, clean(b.mime, 40) || mime, clean(b.caption, 200) || "👓 " + name);
  if (!r.ok && t === "photo") r = await tgFile("sendDocument", a.chat, "document", b.data, name, "image/jpeg", "👓 " + name);
  return json({ ok: r.ok ? 1 : 0, msg: r.description || "" });
}

// ---------- ko'zoynagim qayerda ----------
async function lost(a, b) {
  a.last = { lat: Number(b.lat), lon: Number(b.lon), t: Date.now(), ev: clean(b.ev, 20) };
  await save(a);
  return json({ ok: 1 });
}

// ---------- Telegram bot ----------
async function setup(url) {
  const r = await api("setWebhook", { url: `${url.origin}/tg`, secret_token: E.HOOK_SECRET || undefined, allowed_updates: ["message", "callback_query"] });
  await api("setMyCommands", { commands: [
    { command: "start", description: "Bosh menyu" },
    { command: "kafolat", description: "Kafolat va obuna holati" },
    { command: "qayerda", description: "Ko'zoynagim qayerda" },
    { command: "oila", description: "Oila a'zosini SOS uchun ulash" },
    { command: "yordam", description: "Brak yoki muammo haqida yozish" },
  ] });
  return json(r);
}

const MENU = { keyboard: [[{ text: "📖 Qo'llanma" }, { text: "🛡 Kafolat va obuna" }], [{ text: "📍 Ko'zoynagim qayerda" }, { text: "👨‍👩‍👧 Oila (SOS)" }], [{ text: "⚠️ Brak / muammo" }, { text: "💳 Obuna" }]], resize_keyboard: true };

async function byChat(chat) { const m = await kget("u:" + chat); return m ? await kget("d:" + m.device) : null; }

async function tg(req) {
  if (E.HOOK_SECRET && req.headers.get("x-telegram-bot-api-secret-token") !== E.HOOK_SECRET) return new Response("no", { status: 403 });
  const u = await req.json();
  if (u.callback_query) return await onCb(u.callback_query);
  const m = u.message;
  if (!m) return new Response("ok");
  const chat = m.chat.id, text = (m.text || m.caption || "").trim(), uid = String(m.from.id);
  const say = (t, extra = {}) => api("sendMessage", Object.assign({ chat_id: chat, text: t, reply_markup: MENU }, extra));

  // adminni ulash: /admin <HOOK_SECRET>
  if (text.startsWith("/admin") && E.HOOK_SECRET && text.split(/\s+/)[1] === E.HOOK_SECRET) {
    await kput("admin", { id: uid, chat });
    return await say("✅ Siz admin bo'ldingiz. Mijozlarning brak/muammo xabarlari va yangi faollashtirishlar shu chatga keladi.\n\nBuyruqlar:\n/serial S1 S2 — seriya qo'shish\n/uzaytir SERIYA KUN — obunani uzaytirish\nMijoz xabariga reply qilsangiz — javob mijozga boradi."), new Response("ok");
  }

  // admin buyruqlari
  if (admins().includes(uid)) {
    if (text.startsWith("/serial")) {
      const list = text.split(/\s+/).slice(1).map(s => s.toUpperCase()).filter(s => s.length >= 4);
      for (const s of list) if (!(await kget("s:" + s))) await kput("s:" + s, { added: Date.now() });
      return await say(`✅ ${list.length} ta seriya qo'shildi.`), new Response("ok");
    }
    if (text.startsWith("/uzaytir")) {
      const [, s, d] = text.split(/\s+/);
      const sr = await kget("s:" + String(s || "").toUpperCase());
      const a = sr && sr.device && await kget("d:" + sr.device);
      if (!a) return await say("Topilmadi. Format: /uzaytir SERIYA KUN"), new Response("ok");
      a.until = Math.max(a.until, Date.now()) + (parseInt(d, 10) || 30) * DAY; await save(a);
      if (a.chat) await api("sendMessage", { chat_id: a.chat, text: `✅ Obunangiz ${dateTxt(a.until)} gacha uzaytirildi. Rahmat!` });
      return await say(`✅ ${a.serial}: ${dateTxt(a.until)} gacha`), new Response("ok");
    }
    if (m.reply_to_message && String(chat) === String(E.ADMIN_CHAT)) {
      const mm = /#c(-?\d+)/.exec(m.reply_to_message.text || m.reply_to_message.caption || "");
      if (mm) { await api("sendMessage", { chat_id: mm[1], text: "💬 Black Star yordam:\n" + text }); return new Response("ok"); }
    }
  }
  const isAdminChat = String(chat) === String(E.ADMIN_CHAT);
  if (isAdminChat && chat < 0) return new Response("ok");   // admin guruhida menyu ishlamaydi

  if (text.startsWith("/start")) {
    const code = text.split(/\s+/)[1] || "";
    if (code.startsWith("f_")) {
      const inv = await kget("i:" + code.slice(2));
      const a = inv && await kget("d:" + inv.device);
      if (!a) return await say("Taklif havolasi eskirgan. Ko'zoynak egasidan yangisini so'rang."), new Response("ok");
      a.family = (a.family || []).filter(f => f.chat !== chat).concat([{ chat, name: m.from.first_name || "" }]).slice(-5);
      await save(a); await E.KZ.delete("i:" + code.slice(2));
      if (a.chat) await api("sendMessage", { chat_id: a.chat, text: `👨‍👩‍👧 ${m.from.first_name || "Oila a'zosi"} SOS xabarlarini oladigan bo'ldi.` });
      return await say(`✅ Siz ${a.name || "ko'zoynak egasi"}ning SOS xabarlarini olasiz. U yordam so'rasa, joylashuvi shu yerga keladi.`), new Response("ok");
    }
    if (code) {
      const c = await kget("c:" + code);
      const a = c && await kget("d:" + c.device);
      if (a) {
        a.chat = chat; a.tgName = m.from.first_name || ""; await save(a);
        await kput("u:" + chat, { device: a.device });
        return await say(`✅ Ko'zoynagingiz ulandi!\n\nEndi ko'zoynakda olingan rasm va videolar, dars konspektlari shu yerga keladi.\n\n🛡 Kafolat: ${dateTxt(a.warranty)} gacha\n🎁 Bepul AI xizmatlar: ${dateTxt(a.until)} gacha`), new Response("ok");
      }
    }
    return await say("Assalomu alaykum! Black Star Ko'zoynak botiga xush kelibsiz.\n\nKo'zoynakni ulash uchun telefoningizdagi «Black Star Ko'zoynak» ilovasini oching → Sozlamalar → «Telegramga ulash».\n\nIlova hali yo'qmi? Yuklab olish: https://github.com/AzizRixsiyev/blackstartv/raw/main/kozoynak/BlackStarKozoynak.apk"), new Response("ok");
  }

  const a = await byChat(chat);
  const need = () => say("Avval ko'zoynakni ulang: ilova → Sozlamalar → «Telegramga ulash».");

  if (text === "📖 Qo'llanma" || text === "/qollanma") {
    return await say(GUIDE, { disable_web_page_preview: true }), new Response("ok");
  }
  if (text === "🛡 Kafolat va obuna" || text === "/kafolat") {
    if (!a) return await need(), new Response("ok");
    const left = Math.max(0, Math.ceil((a.until - Date.now()) / DAY));
    return await say(`🛡 Kafolat: ${dateTxt(a.warranty)} gacha\n🔢 Seriya: ${a.serial}\n🤖 AI xizmatlar: ${left > 0 ? dateTxt(a.until) + " gacha (" + left + " kun)" : "muddati tugagan"}\n\nOddiy imkoniyatlar (rasm saqlash, xabar o'qish, SOS, qibla, eslatma) har doim bepul.`), new Response("ok");
  }
  if (text === "📍 Ko'zoynagim qayerda" || text === "/qayerda") {
    if (!a) return await need(), new Response("ok");
    if (!a.last || !a.last.lat) return await say("Hali joylashuv yozilmagan. Ko'zoynak telefondan uzilganda joy avtomatik saqlanadi."), new Response("ok");
    await say(`📍 Ko'zoynak oxirgi marta shu yerda telefondan uzilgan: ${dateTxt(a.last.t)} ${new Date(a.last.t + 5 * 3600000).toISOString().slice(11, 16)}`);
    await api("sendLocation", { chat_id: chat, latitude: a.last.lat, longitude: a.last.lon });
    return new Response("ok");
  }
  if (text === "👨‍👩‍👧 Oila (SOS)" || text === "/oila") {
    if (!a) return await need(), new Response("ok");
    const k = rnd(10); await kput("i:" + k, { device: a.device }, 7 * 86400);
    const fam = (a.family || []).map(f => "• " + (f.name || f.chat)).join("\n") || "hali hech kim yo'q";
    return await say(`👨‍👩‍👧 SOS bosilganda xabar oladiganlar:\n${fam}\n\nOila a'zosini qo'shish uchun unga shu havolani yuboring (7 kun amal qiladi):\nhttps://t.me/${E.BOT_NAME}?start=f_${k}`, { disable_web_page_preview: true }), new Response("ok");
  }
  if (text === "💳 Obuna" || text === "/obuna") {
    const left = a ? Math.max(0, Math.ceil((a.until - Date.now()) / DAY)) : TRIAL_DAYS;
    return await say(`🎁 Hozircha barcha AI xizmatlar (tarjima, rasm tahlili, yordamchi, konspekt) 1 yil bepul.${a ? `\n\nSizda: ${dateTxt(a.until)} gacha (${left} kun).` : ""}\n\nMuddat tugashiga yaqin shu yerda xabar beramiz.`), new Response("ok");
  }
  if (text === "⚠️ Brak / muammo" || text === "/yordam") {
    await kput("w:" + chat, { t: Date.now() }, 3600);
    return await say("Muammoni yozing yoki rasm/video yuboring. Xabaringiz to'g'ridan-to'g'ri xizmat ko'rsatish bo'limiga boradi.", { reply_markup: { force_reply: true } }), new Response("ok");
  }

  // erkin xabar → admin chatga (brak/yordam)
  if (isAdminChat) return new Response("ok");
  if (E.ADMIN_CHAT && (text || m.photo || m.video)) {
    const head = `⚠️ Mijoz murojaati #c${chat}\n👤 ${m.from.first_name || ""} @${m.from.username || "-"}\n${a ? `🔢 ${a.serial} | 📞 ${a.phone || "-"} | kafolat ${dateTxt(a.warranty)} gacha` : "ko'zoynak ulanmagan"}\n\n${text}`;
    await api("sendMessage", { chat_id: E.ADMIN_CHAT, text: head });
    if (m.photo || m.video || m.document) await api("forwardMessage", { chat_id: E.ADMIN_CHAT, from_chat_id: chat, message_id: m.message_id });
    return await say("✅ Qabul qilindi. Tez orada javob beramiz."), new Response("ok");
  }
  return await say("Menyudan tanlang 👇"), new Response("ok");
}

async function onCb(q) {
  await api("answerCallbackQuery", { callback_query_id: q.id });
  return new Response("ok");
}

const GUIDE = `📖 Qisqa qo'llanma

1️⃣ Ko'zoynakni telefonga Bluetooth orqali ulang (Sozlamalar → Bluetooth).
2️⃣ «Black Star Ko'zoynak» ilovasini oching va qutidagi seriya raqamini kiriting.
3️⃣ Rasm va videolar uchun «CyanGlasses» ilovasini ham o'rnating (qutidagi QR-kod) va undagi «Import» tugmasini bosing — rasmlar telefonga, keyin avtomatik Telegramga o'tadi.
4️⃣ Ko'zoynakni boshqarish (o'ng tomon):
 • Old tugma: 1 marta — rasm, 2 marta — video
 • Orqa tugma: 1 marta — yordamchi (birinchi marta «Black Star Ko'zoynak» ni tanlang)
 • Sensor: 2 marta tegish — yordamchi
 • Sensor: uzoq bosish — 🔁 avto tarjima (tugmasiz, uzluksiz), yana uzoq bosish — o'chirish
🆘 SOS — ilovadagi qizil tugma (oilangizga joylashuv ketadi)

Imkoniyatlar:
🗣 Jonli tarjima — 10 dan ortiq til
📷 Rasmdan tarjima, narxni so'mga aylantirish
👁 «Nima ko'ryapman?» — oldingizdagi narsani aytib beradi
✅ Halol tekshiruv — mahsulot tarkibi
📖 Matnni ovozda o'qish
🎓 Dars konspekti va til o'rganish
🕌 Namoz vaqti, qibla
⏰ Dori va uchrashuv eslatmalari
📍 Ko'zoynagim qayerda

Yordam: shu botdagi «⚠️ Brak / muammo» tugmasi.`;
