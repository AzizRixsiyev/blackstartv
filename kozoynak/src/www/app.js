// Black Star Ko'zoynak — ilova mantig'i
const APP_VERSION = 30;
const DEFAULT_SERVER = "https://kozoynak.azizrixsiyev992.workers.dev";
const VERSION_URL = "https://raw.githubusercontent.com/AzizRixsiyev/blackstartv/main/kozoynak/version.json";
const A = window.Android || null;

const LANGS = [
  ["en", "Inglizcha", "🇬🇧"], ["ru", "Ruscha", "🇷🇺"], ["zh", "Xitoycha", "🇨🇳"], ["tr", "Turkcha", "🇹🇷"],
  ["ar", "Arabcha", "🇸🇦"], ["ko", "Koreyscha", "🇰🇷"], ["de", "Nemischa", "🇩🇪"], ["ja", "Yaponcha", "🇯🇵"],
  ["kk", "Qozoqcha", "🇰🇿"], ["tg", "Tojikcha", "🇹🇯"], ["uz", "O'zbekcha", "🇺🇿"],
];
const LN = c => (LANGS.find(l => l[0] === c) || [c, c, ""])[1];
const FL = c => (LANGS.find(l => l[0] === c) || [c, c, "🌐"])[2];

// ---------------- holat ----------------
const ls = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
};
let acc = ls.get("acc", null);          // {token, serial, until, ...}
let info = {};
const server = () => ls.get("server", "") || DEFAULT_SERVER;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function loadInfo() { try { info = A ? JSON.parse(A.info()) : { device: "web-test", perm: {} }; } catch (e) { info = { perm: {} }; } return info; }

function toast(t, ms = 2800) { const el = $("#toast"); el.textContent = t; el.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => el.style.display = "none", ms); }

async function call(path, body = {}) {
  const b = Object.assign({ device: info.device, token: acc && acc.token }, body);
  let r;
  try {
    r = await fetch(server() + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
  } catch (e) { throw new Error("Internet yoki server bilan aloqa yo'q"); }
  let j = {};
  try { j = await r.json(); } catch (e) { }
  if (r.status === 401) { acc = null; ls.set("acc", null); go("activate"); throw new Error(j.msg || "Qayta faollashtiring"); }
  if (!r.ok || j.error) throw new Error(j.msg || "Xato: " + (j.error || r.status));
  return j;
}

// ---------------- ovoz ----------------
let speaking = false;
async function sayUz(text) {
  if (!text) return;
  speaking = true;
  if (A && A.get("srvVoiceOff") !== "1" && acc) {
    try {
      const r = await Promise.race([
        call("/tts", { text: text.slice(0, 1500), lang: "uz", voice: A.get("voice") || "m" }),
        new Promise(res => setTimeout(() => res({ slow: 1 }), 8000)),
      ]);
      if (r.wav) { A.playWav(r.wav); return; }
    } catch (e) { }
  }
  A && A.speak(text, "uz");
}
function say(text, lang) { if (!text) return; if (lang === "uz" || !lang) return sayUz(text); speaking = true; A && A.speak(text, lang); }
function stopSay() { window.pbStopRead && pbStopRead(); speaking = false; A && A.stopSpeak(); }
window.onSpeakEnd = () => { speaking = false; window.pbSpoken && pbSpoken(); };

let listenCb = null;
function listen(lang, cb, far) { listenCb = cb; if (!A) { cb("error", "Faqat telefonda ishlaydi"); return; } if (far && A.listenFar) A.listenFar(lang); else A.listen(lang); }
window.onListen = (kind, text) => { const cb = listenCb; if (kind !== "partial") listenCb = null; cb && cb(kind, text); };

// Gapni yozib serverga yuboradi: {heard, text} qaytaradi
function hear(lang, onStatus, done, far) {
  listen(lang, async (k, t) => {
    if (k === "partial") { onStatus && onStatus(t); return; }
    if (k === "error") { done({ err: t }); return; }
    done({ audio: t });
  }, far);
}
async function askAudio(audio, params) {
  try { return await call("/ai", Object.assign({ audio, audioType: "audio/mp4" }, params)); }
  catch (e) { return { err: e.message }; }
}

let photoCb = null;
function getPhoto(src, mode, cb) {
  photoCb = cb;
  if (!A) return cb(null, "Faqat telefonda ishlaydi");
  if (src === "cam") A.camera(mode); else if (src === "glass") perms("sync", () => A.lastPhoto(mode)); else A.gallery(mode);
}
// Ko'zoynak bilan ishlash holati (rasm olish, fayllarni olish) — alohida sahifa bo'lmasa qisqa xabar
window.onGlassSync = (t, fin) => toast(t, fin ? 6000 : 2500);
window.onPhoto = (mode, b64) => { const cb = photoCb; photoCb = null; cb && cb(b64); };
window.onPhotoError = msg => { const cb = photoCb; photoCb = null; cb && cb(null, msg); };

let permCb = null;
function perms(list, cb) { permCb = cb; A ? A.askPerms(list) : cb && cb(); }
window.onPermsDone = () => { loadInfo(); typeof autoBucket === "function" && autoBucket(); const cb = permCb; permCb = null; cb && cb(); };

// ---------------- navigatsiya ----------------
const stack = [];
let cur = null;
function go(name, arg, replace) {
  if (cur && cur.leave) cur.leave();
  if (cur && !replace && name !== "home") stack.push([cur.name, cur.arg]);
  if (name === "home") stack.length = 0;
  const s = SCREENS[name];
  cur = { name, arg, leave: null };
  $("#title").textContent = s.title || "Black Star Ko'zoynak";
  $("#back").style.display = name === "home" || name === "activate" ? "none" : "block";
  $("#main").innerHTML = "";
  window.scrollTo(0, 0);
  s.render($("#main"), arg, cur);
}
function goBack() {
  if (window.pbBack && pbBack()) return;
  stopSay(); A && A.stopListen();
  if (!stack.length) { if (cur && cur.name !== "home" && cur.name !== "activate") go("home"); else A && A.exit(); return; }
  const [n, a] = stack.pop();
  if (cur && cur.leave) cur.leave();
  cur = null;
  go(n, a, true);
}
window.onBack = goBack;
window.onResumeApp = () => { loadInfo(); status(); if (cur && cur.name === "settings") go("settings", null, true); };

function status() {
  const g = info.glasses;
  let s = `<span class="dot ${g ? "on" : ""}"></span>${g ? "Ulangan" : "Ulanmagan"}`;
  if (acc && acc.until) {
    const d = Math.max(0, Math.ceil((acc.until - Date.now()) / 86400000));
    s += `<br>${d > 0 ? "AI: " + d + " kun" : "AI obuna tugagan"}`;
  }
  $("#st").innerHTML = s;
}

// ---------------- ko'zoynak tugmasi ----------------
window.onGlassButton = n => {
  n = +n;
  if (cur && cur.onButton && cur.onButton(n)) return;
  if (n >= 2) go("translate");
  else go("assistant", { auto: 1 });
};
window.onAutoPhoto = t => { toast("👓 " + t, 9000); };
window.onSosStart = () => toast("🆘 SOS yuborilmoqda...", 6000);
window.onSosCountdown = s => { $("#toast").innerHTML = `🆘 SOS ${s} soniyadan keyin yuboriladi <button class="btn sec" onclick="A.cancelSos()">Bekor qilish</button>`; $("#toast").style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => $("#toast").style.display = "none", 7000); };
window.onSosCancel = () => toast("SOS bekor qilindi");
window.onSosDone = ok => toast(ok === "1" ? "✅ SOS yuborildi" : "❌ SOS yuborilmadi: internetni tekshiring", 6000);

// ---------------- AI rasm rejimlari ----------------
const PHOTO_MODES = {
  photo_translate: { t: "Rasmdan tarjima", i: "📄", hint: "Menyu, yorliq, hujjat yoki yozuvni rasmga oling", lang: true },
  describe: { t: "Nima ko'ryapman?", i: "👁", hint: "Oldingizdagi narsani rasmga oling — ilova ovozda tasvirlab beradi" },
  halal: { t: "Halol tekshiruv", i: "✅", hint: "Mahsulotning tarkibi (ingredientlar) yozilgan joyini rasmga oling" },
  read: { t: "Matnni o'qish", i: "📃", hint: "Kitob, hujjat yoki dori yo'riqnomasini rasmga oling" },
  price: { t: "Narx → so'm", i: "💱", hint: "Chet eldagi narx yorlig'ini rasmga oling" },
  learn: { t: "Til o'rganish", i: "🎓", hint: "Biror narsani rasmga oling — uning chet tilidagi nomini o'rgatadi", lang: true },
};

// ---------------- ekranlar ----------------
const SCREENS = {};

SCREENS.activate = {
  title: "Faollashtirish",
  render(el) {
    el.innerHTML = `
      <div style="text-align:center;margin:20px 0 10px"><div id="logo" style="font-size:64px">👓</div>
      <h2 style="color:var(--gold2);margin:6px 0">Black Star Ko'zoynak</h2>
      <p class="mut">Ko'zoynak qutisidagi seriya raqamini kiriting</p></div>
      <div class="card">
        <label>Seriya raqami</label><input id="ser" autocapitalize="characters" placeholder="Masalan: BS2412345">
        <label>Ismingiz</label><input id="nm" placeholder="Ism">
        <label>Telefon raqamingiz</label><input id="ph" type="tel" placeholder="+998 __ ___ __ __" value="+998">
        <button class="btn" id="go">Faollashtirish</button>
        <p class="mut">Faollashtirilgach: 1 yil kafolat va 1 yil bepul AI xizmatlar (tarjima, rasm tahlili, yordamchi).</p>
      </div>`;
    let taps = 0;
    $("#logo").onclick = () => { if (++taps >= 7) { taps = 0; const s = prompt("Server manzili (faqat xizmat uchun):", server()); if (s) { ls.set("server", s.replace(/\/$/, "")); toast("Saqlandi"); } } };
    $("#go").onclick = async () => {
      const serial = $("#ser").value.trim(), name = $("#nm").value.trim(), phone = $("#ph").value.trim();
      if (serial.length < 4) return toast("Seriya raqamini kiriting");
      $("#go").innerHTML = '<span class="spin"></span>Tekshirilmoqda...';
      try {
        const r = await call("/act", { serial, name, phone });
        acc = r; ls.set("acc", r);
        A && (A.set("server", server()), A.set("token", r.token));
        toast("✅ Faollashtirildi!");
        go("setup", null, true);
      } catch (e) { toast(e.message, 4000); $("#go").textContent = "Faollashtirish"; }
    };
  },
};

SCREENS.setup = {
  title: "Birinchi sozlash",
  render(el) {
    loadInfo();
    const p = info.perm || {};
    const step = (ok, t, d, b) => `<div class="card"><h3>${ok ? "✅" : "⬜"} ${t}</h3><p class="mut">${d}</p>${ok ? "" : b}</div>`;
    el.innerHTML = `
      ${step(info.glasses, "Ko'zoynakni Bluetooth orqali ulang", "Telefon sozlamalari → Bluetooth → ko'zoynak nomini tanlang.", '<button class="btn sec" onclick="A.openSettings(\'bt\')">Bluetooth sozlamalari</button>')}
      ${step(p.RECORD_AUDIO && p.CAMERA && p.ACCESS_FINE_LOCATION && p.BLUETOOTH_CONNECT && p.MEDIA && p.NOTIFY, "Ruxsatlar", "Mikrofon (tarjima), kamera (rasm), joylashuv (SOS, qibla), rasmlar (ko'zoynak rasmlari).", '<button class="btn" id="pm">Ruxsat berish</button>')}
      ${step(acc && acc.linked, "Telegramga ulash", "Rasm va videolaringiz, konspektlar, SOS xabarlari Telegram botga keladi.", '<button class="btn" id="tgl">Telegram botni ochish</button>')}
      ${step(info.service, "Ko'zoynak tugmasini yoqish", "O'ng sensor: 2 marta tegish — yordamchi, uzoq bosish — tarjima. Orqa tugma — yordamchi. Ilova yopiq bo'lsa ham ishlaydi.", '<button class="btn" id="svc">Yoqish</button>')}
      <button class="btn big" onclick="go('home')">Boshlash →</button>`;
    const pm = $("#pm"); if (pm) pm.onclick = () => perms("mic,cam,loc,bt,media,notify", () => go("setup", null, true));
    const tgl = $("#tgl"); if (tgl) tgl.onclick = openBot;
    const svc = $("#svc"); if (svc) svc.onclick = () => perms("bt,loc,notify", () => { A.service(true); setTimeout(() => go("setup", null, true), 800); });
  },
};

async function openBot() {
  try { const r = await call("/status"); acc = Object.assign(acc, r); ls.set("acc", acc); if (r.link) A.openUrl(r.link); else toast("Bot hali sozlanmagan"); }
  catch (e) { toast(e.message); }
}

// ---- Ko'zoynak kamerasi: bosh sahifadan rasm va video ----
const vrec = () => ls.get("vrec") === 1;
let capBusy = false;
function capRun(what) {
  if (!A || !A.glassCapture) return toast("Ilovani yangilang");
  if (capBusy) return toast("Biroz kuting — oldingi buyruq bajarilmoqda");
  perms("sync", () => { capBusy = true; A.glassCapture(what); });
}
function capPhoto() { capRun("photo"); }
function capVideo() { capRun(vrec() ? "vstop" : "vstart"); }
window.onGlassCap = (what, msg) => {
  capBusy = false;
  const ok = !msg.startsWith("❌");
  if (what === "vstart" && ok) ls.set("vrec", 1);
  if (what === "vstop") ls.set("vrec", 0);
  toast(msg, 6000);
  if (cur && cur.name === "home") go("home", null, true);
};

SCREENS.home = {
  title: "Black Star Ko'zoynak",
  render(el) {
    const T = (id, i, t) => `<div class="tile" onclick="go('${id}')"><b>${i}</b>${t}</div>`;
    const P = m => `<div class="tile" onclick="go('photo','${m}')"><b>${PHOTO_MODES[m].i}</b>${PHOTO_MODES[m].t}</div>`;
    el.innerHTML = `
      <div id="upd"></div>
      ${acc && !acc.linked ? '<div class="banner" onclick="openBot()">📲 Telegram botni ulang — rasmlar va SOS xabarlari shu yerga keladi. <b>Ulash →</b></div>' : ""}
      <div class="grid">
        <div class="tile" id="capP" onclick="capPhoto()"><b>📸</b>Rasmga olish</div>
        <div class="tile" id="capV" onclick="capVideo()"><b>${vrec() ? "⏹" : "🎥"}</b>${vrec() ? "Videoni to'xtatish" : "Video olish"}</div>
        ${T("translate", "🗣", "Jonli tarjima")}
        ${T("gsync", "📥", "Ko'zoynakdan olish")}
        ${T("book", "📖", "Kitob tarjimoni")}
        ${T("assistant", "🤖", "Yordamchi")}
        ${P("describe")}
        ${P("halal")}
        ${P("read")}
        ${T("phrases", "💬", "Tayyor iboralar")}
        ${P("learn")}
        ${T("lecture", "🎓", "Dars konspekti")}
        ${T("reminders", "⏰", "Eslatmalar")}
        ${T("lost", "📍", "Ko'zoynagim qayerda")}
        ${T("settings", "⚙️", "Sozlamalar")}
      </div>
      <button class="sos" onclick="sosAsk()">🆘 SOS</button>
`;
    checkUpdate();
  },
};

function sosAsk() {
  if (!confirm("SOS yuborilsinmi? Oilangizga joylashuvingiz ketadi.")) return;
  perms("loc", () => A && A.sos());
}

async function checkUpdate() {
  try {
    const r = await fetch(VERSION_URL + "?t=" + Date.now()).then(r => r.json());
    if (r.versionCode > (info.code || APP_VERSION) && $("#upd")) {
      $("#upd").innerHTML = `<div class="banner">🆕 Yangi versiya ${esc(r.versionName)}: ${esc(r.notes || "")}<button class="btn" onclick="A.openUrl('${esc(r.apk)}')">Yangilash</button></div>`;
    }
  } catch (e) { }
}

// ---- Jonli tarjima ----
SCREENS.translate = {
  title: "Jonli tarjima",
  render(el, arg, me) {
    const other = () => A ? (A.get("otherLang") || "en") : "en";
    const hist = ls.get("trHist", []);
    el.innerHTML = `
      <div class="card" style="padding:10px"><label>Suhbatdosh tili</label>
        <div id="lch">${LANGS.filter(l => l[0] !== "uz").map(l => `<span class="chip ${l[0] === other() ? "on" : ""}" data-l="${l[0]}">${l[2]} ${l[1]}</span>`).join("")}</div></div>
      <div class="row" id="lmode">
        <button class="btn sec" data-m="listen">🎬 Tinglash<br><small>kino, ma'ruza</small></button>
        <button class="btn sec" data-m="talk">🗣 Suhbat<br><small>do'kon, taksi</small></button>
      </div>
      <div class="row"><button class="btn sec" data-m="screen">📺 Telefon ovozi<br><small>YouTube, video, qo'ng'iroqsiz ilovalar</small></button></div>
      <button class="btn big" id="cv" style="background:#1f6f3a;color:#fff">▶ Jonli tarjimani boshlash</button>
      <p class="mut" id="cvh"></p>
      <div class="row">
        <button class="btn big" id="me">🇺🇿 Men gapiraman</button>
        <button class="btn big sec" id="th">${FL(other())} U gapiradi</button>
      </div>
      <p class="mut" id="hint">«Men gapiraman» — o'zbekcha gapiring, tarjima telefon karnayidan baland aytiladi. «U gapiradi» — telefonni suhbatdoshga yaqin tuting, tarjima ko'zoynakda o'zbekcha eshitiladi.</p>
      <div id="conv"></div>
      <button class="btn sec" id="clr" style="margin-top:14px">Suhbatni tozalash</button>`;
    const draw = () => {
      $("#conv").innerHTML = hist.slice(-30).reverse().map(h => `<div class="bub ${h.who}"><div class="src">${FL(h.from)} ${esc(h.src)}</div><div class="tr">${FL(h.to)} ${esc(h.tr)}</div></div>`).join("");
    };
    draw();
    $("#lch").onclick = e => { const l = e.target.dataset.l; if (!l) return; A && A.set("otherLang", l); if (A && A.liveOn && A.liveOn()) { A.liveStop(); setTimeout(() => A.liveStart(l), 400); } go("translate", null, true); };
    $("#clr").onclick = () => { hist.length = 0; ls.set("trHist", hist); draw(); };
    let busy = false;
    const run = who => {
      if (busy) { A && A.doneListen(); return; }
      const from = who === "me" ? "uz" : other(), to = who === "me" ? other() : "uz";
      const b = $(who === "me" ? "#me" : "#th");
      const label = who === "me" ? "🇺🇿 Men gapiraman" : FL(other()) + " U gapiradi";
      stopSay(); busy = true;
      b.classList.add("red"); b.textContent = "🎙 Gapiring... (tugatish uchun bosing)";
      hear(from, st => { $("#hint").textContent = who === "me" ? st : st + " (telefonni suhbatdoshga yaqin tuting)"; }, async r => {
        busy = false; b.classList.remove("red"); b.textContent = label;
        if (r.err) { $("#hint").textContent = r.err; toast(r.err); return; }
        $("#hint").innerHTML = '<span class="spin"></span>Tarjima qilinmoqda...';
        const t = await askAudio(r.audio, { mode: "translate", from, to });
        $("#hint").textContent = "";
        if (t.err || !t.text) return toast(t.err || "Tarjima bo'lmadi");
        if (!t.heard) { $("#hint").textContent = t.text; return; }
        hist.push({ who: who === "me" ? "me" : "th", from, to, src: t.heard, tr: t.text }); ls.set("trHist", hist.slice(-60)); draw();
        if (who === "me" && A && A.speakLoud) A.speakLoud(t.text, to);   // suhbatdosh eshitsin: telefon karnayi
        else say(t.text, to);                                             // sizga: ko'zoynakda o'zbekcha
      }, who !== "me");
    };
    const liveOn = () => !!(A && A.liveOn && A.liveOn());
    const mode = () => (A && A.liveModeGet) ? A.liveModeGet() : "talk";
    const HELP = {
      screen: "📺 <b>Telefon ovozi</b>: telefonda ochilgan video (YouTube, Instagram, kino) ovozi to'g'ridan-to'g'ri olinadi va ko'zoynakda o'zbekcha eshitiladi. Mikrofon kerak emas. Boshlaganda telefon bir marta ruxsat so'raydi — «Начать» ni bosing. Asl ovozni video ilovasining o'zida pasaytirishingiz mumkin. Ayrim ilovalar o'z ovozini berishni taqiqlaydi.",
      listen: "🎬 <b>Tinglash</b>: chet tildagi hamma gap tugmasiz, to'xtovsiz ko'zoynakda o'zbekcha eshitiladi. Telefon jim turadi. Kino, ma'ruza, ekskursiya uchun.",
      talk: "🗣 <b>Suhbat</b>: suhbatdosh gapi tugmasiz ko'zoynakda o'zbekcha eshitiladi. <b>O'zingiz gapirish uchun</b> ko'zoynakni <b>2 marta bosing</b> (yoki «Men gapiraman») va gapiring — tarjima telefon karnayidan aytiladi.",
    };
    const mDraw = () => {
      const m = mode(), on = liveOn();
      $("#lmode").parentElement.querySelectorAll("[data-m]").forEach(b => b.className = "btn " + (b.dataset.m === m ? "" : "sec"));
      if (!on) $("#cvh").innerHTML = HELP[m] + "<br>Ko'zoynakda: <b>uzoq bosish</b> — rejimni almashtirish.";
      $("#me").parentElement.style.display = on && m !== "talk" ? "none" : "";
      $("#th").style.display = on ? "none" : "";
      $("#me").textContent = on ? "🎙 Men gapiraman (2 marta bosish)" : "🇺🇿 Men gapiraman";
      $("#hint").style.display = on ? "none" : "";
    };
    const cvDraw = on => { const c = $("#cv"); if (!c) return; c.textContent = on ? "⏹ Jonli tarjimani to'xtatish" : "▶ Jonli tarjimani boshlash"; c.style.background = on ? "var(--red)" : "#1f6f3a"; mDraw(); };
    $("#lmode").parentElement.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { A && A.liveMode && A.liveMode(b.dataset.m); setTimeout(mDraw, 300); });
    window.onLiveTurn = st => {
      const b = $("#me"); if (!b) return;
      if (st === "listen" || st === "talk") mDraw();
      b.classList.toggle("red", st === "me");
      if (st === "me") b.textContent = "🎙 Gapiring... (tugatish uchun bosing)";
      else if (liveOn()) b.textContent = "🎙 Men gapiraman (2 marta bosish)";
    };
    cvDraw(liveOn());
    $("#cv").onclick = () => {
      if (!A) return;
      if (liveOn()) { A.liveStop(); if (A.convoOn && A.convoOn()) A.convo(false); cvDraw(false); return; }
      perms("mic", () => { A.liveStart(other()); cvDraw(true); $("#cvh").innerHTML = '<span class="spin"></span>Ulanmoqda...'; });
    };
    window.onConvoState = st => cvDraw(st === "1");
    window.onLiveStatus = t => { if (!t) { $("#cvh").textContent = "To'xtatildi"; return; } $("#cvh").innerHTML = t.startsWith("✅") ? '<b style="color:var(--grn)">' + esc(t) + '</b>' : esc(t); };
    window.onConvo = (who, heard, text) => {
      const mine = who === "me";
      hist.push({ who: mine ? "me" : "th", from: mine ? "uz" : other(), to: mine ? other() : "uz", src: heard, tr: text }); ls.set("trHist", hist.slice(-60)); draw();
    };
    $("#me").onclick = () => liveOn() ? A.liveTalk() : run("me");
    $("#th").onclick = () => run("th");
    me.onButton = n => { if (liveOn()) return false; run(n === 2 ? "me" : "th"); return true; };
    if (arg && arg.auto) setTimeout(() => run(arg.auto), 300);
  },
};

// Tarjima: avval kesh (oflayn), keyin server
async function translate(text, from, to) {
  const key = from + ">" + to + ":" + text.trim().toLowerCase();
  const cache = ls.get("trCache", {});
  // tayyor iboralardan qidirish
  for (const c of PHRASES) for (const p of c.items) {
    if (p[from] && p[from].toLowerCase().replace(/[?!.,]/g, "") === text.trim().toLowerCase().replace(/[?!.,]/g, "") && p[to]) return { text: p[to], offline: true };
  }
  try {
    const r = await call("/ai", { mode: "translate", text, from, to });
    cache[key] = r.text;
    const keys = Object.keys(cache); if (keys.length > 500) delete cache[keys[0]];
    ls.set("trCache", cache);
    return { text: r.text };
  } catch (e) {
    if (cache[key]) return { text: cache[key], offline: true };
    return { err: e.message };
  }
}

// ---- Yordamchi ----
SCREENS.assistant = {
  title: "Yordamchi",
  render(el, arg, me) {
    el.innerHTML = `
      <p class="mut" style="text-align:center">Mikrofonni bosib o'zbekcha savol bering</p>
      <button class="mic" id="mic">🎙</button>
      <div class="card"><div class="mut" id="q">Masalan: "Ertaga Toshkentda havo qanday bo'ladi?" yoki "Osh qanday pishiriladi?"</div><div class="out" id="a" style="margin-top:10px"></div></div>
      <div class="row"><input id="tx" placeholder="Yoki yozib so'rang"><button class="btn" id="snd" style="flex:0 0 70px;margin:4px 0 10px">➤</button></div>`;
    const ask = async q => {
      $("#q").textContent = "❓ " + q;
      $("#a").innerHTML = '<span class="spin"></span>O\'ylayapman...';
      try { const r = await call("/ai", { mode: "assistant", text: q }); $("#a").textContent = r.text; sayUz(r.text); }
      catch (e) { $("#a").textContent = e.message; }
    };
    let busy = false;
    const start = () => {
      if (busy) { A && A.doneListen(); return; }
      stopSay(); busy = true; $("#mic").classList.add("on");
      hear("uz", st => { $("#q").textContent = st; }, async r => {
        busy = false; $("#mic").classList.remove("on");
        if (r.err) { $("#q").textContent = r.err; return; }
        $("#q").textContent = "❓ ...";
        $("#a").innerHTML = '<span class="spin"></span>O\'ylayapman...';
        const t = await askAudio(r.audio, { mode: "assistant", from: "uz" });
        if (t.err) { $("#a").textContent = t.err; return; }
        $("#q").textContent = "❓ " + (t.heard || "");
        $("#a").textContent = t.text; sayUz(t.text);
      });
    };
    $("#mic").onclick = start;
    $("#snd").onclick = () => { const t = $("#tx").value.trim(); if (t) { $("#tx").value = ""; ask(t); } };
    me.onButton = n => { if (n === 1) { start(); return true; } return false; };
    if (arg && arg.auto) setTimeout(start, 300);
  },
};

// ---- Rasm bilan ishlovchi rejimlar ----
SCREENS.photo = {
  title: "",
  render(el, mode, me) {
    const m = PHOTO_MODES[mode];
    $("#title").textContent = m.t;
    const tl = () => A ? (A.get("learnLang") || A.get("otherLang") || "en") : "en";
    el.innerHTML = `
      <p class="mut">${m.hint}</p>
      ${m.lang ? `<label>${mode === "learn" ? "O'rganiladigan til" : "Qaysi tilga"}</label><select id="lg">${LANGS.filter(l => mode === "learn" ? l[0] !== "uz" : true).map(l => `<option value="${l[0]}" ${l[0] === (mode === "learn" ? tl() : "uz") ? "selected" : ""}>${l[2]} ${l[1]}</option>`).join("")}</select>` : ""}
      <div class="row"><button class="btn big" id="cam">📷 Kamera</button><button class="btn big sec" id="gl">👓 Ko'zoynak rasmi</button></div>
      <button class="btn sec" id="gal">🖼 Galereyadan tanlash</button>
      <p class="mut">👓 «Ko'zoynak rasmi» ni bosing — ko'zoynak o'zi rasmga oladi, rasm 15–30 soniyada telefonga keladi va tahlil qilinadi. Telefon ko'zoynak Wi-Fi'siga ulanishni so'rasa — «Подключиться». CyanGlasses kerak emas.</p>
      <div class="card" id="res" style="display:none"><img id="img" style="width:100%;border-radius:10px;margin-bottom:10px"><div class="out" id="out"></div>
        <div class="row" style="margin-top:8px"><button class="btn sec" id="rep">🔊 Qayta o'qish</button><button class="btn sec" id="stp">⏹ To'xtatish</button></div>
        ${mode === "learn" ? '<button class="btn" id="pron">🎙 Talaffuzimni tekshir</button><div class="out" id="pr"></div>' : ""}
      </div>`;
    let last = "", word = "";
    const run = src => {
      const to = $("#lg") ? $("#lg").value : "uz";
      if (mode === "learn" && A) A.set("learnLang", to);
      perms(src === "cam" ? "cam" : "media", () => getPhoto(src, mode, async (b64, err) => {
        if (!b64) { if (err) { toast(err, 6000); } return; }
        $("#res").style.display = "block";
        $("#img").src = "data:image/jpeg;base64," + b64;
        $("#out").innerHTML = '<span class="spin"></span>Tahlil qilinmoqda...';
        try {
          const r = await call("/ai", { mode, image: b64, to });
          last = r.text; $("#out").textContent = r.text;
          if (mode === "learn") { word = r.text.split("—")[0].trim(); say(word, to); setTimeout(() => sayUz(r.text.split("—").slice(1).join(" ")), 1800); }
          else if (mode === "photo_translate" && to !== "uz") say(r.text, to);
          else sayUz(r.text);
        } catch (e) { $("#out").textContent = e.message; }
      }));
    };
    $("#cam").onclick = () => run("cam");
    $("#gl").onclick = () => run("glass");
    $("#gal").onclick = () => run("gal");
    $("#rep").onclick = () => last && (mode === "photo_translate" && $("#lg").value !== "uz" ? say(last, $("#lg").value) : sayUz(last));
    $("#stp").onclick = stopSay;
    const pb = $("#pron");
    if (pb) pb.onclick = () => {
      if (!word) return;
      const to = $("#lg").value;
      $("#pr").textContent = "🎙 \"" + word + "\" deb ayting...";
      hear(to, null, async r => {
        if (r.err) { $("#pr").textContent = r.err; return; }
        $("#pr").innerHTML = '<span class="spin"></span>';
        const t = await askAudio(r.audio, { mode: "pron", target: word, to, from: to });
        $("#pr").textContent = t.err || t.text; if (!t.err) sayUz(t.text);
      });
    };
    me.onButton = n => { if (n === 1) { run("glass"); return true; } return false; };
  },
};

// ---- Tayyor iboralar (oflayn) ----
// ---- Ko'zoynakdagi rasm/videoni olish (CyanGlasses'siz) ----
SCREENS.gsync = {
  title: "Ko'zoynakdan olish",
  render(el, arg) {
    const toTg = !A || A.get("glassToTg") !== "0";
    el.innerHTML = `
      <p class="mut">Ko'zoynakda olingan rasm va videolar to'g'ridan-to'g'ri telefonga (galereyada «BlackStar Kozoynak» albomi) va Telegram botga tushadi. CyanGlasses kerak emas.</p>
      <button class="btn big" id="gs" style="background:#1f6f3a;color:#fff">📥 Hozir olish</button>
      <p id="gsh" class="mut"></p>
      <label class="row" style="align-items:center;gap:10px;margin-top:12px"><input type="checkbox" id="gtg" ${toTg ? "checked" : ""} style="flex:0;width:22px;height:22px"> Telegramga ham yuborish</label>
      <div class="card mut" style="margin-top:14px;font-size:14px">
        <b>Qanday ishlaydi:</b><br>
        1. Ilova ko'zoynakka Bluetooth orqali «Wi-Fi'ni yoq» deydi.<br>
        2. Telefon «Ko'zoynakka ulanish» so'rasa — <b>Ulanish</b> ni bosing (internet mobil tarmoqda qoladi).<br>
        3. Yangi fayllar yuklanadi, keyin Telegramga yuboriladi.<br>
        ⚠️ CyanBridge va CyanGlasses ochiq bo'lmasin. Ko'zoynak batareyasi 20% dan past bo'lsa, zaryadga qo'ying.
      </div>`;
    $("#gtg").onchange = e => A && A.set("glassToTg", e.target.checked ? "1" : "0");
    const draw = busy => { const b = $("#gs"); b.disabled = busy; b.textContent = busy ? "⏳ Olinmoqda..." : "📥 Hozir olish"; };
    window.onGlassSync = (t, fin) => { const h = $("#gsh"); if (!h) return toast(t, fin ? 6000 : 2500); if (h) h.innerHTML = esc(t).replace(/\n/g, "<br>"); if (fin) { draw(false); toast(t, 6000); } };
    draw(!!(A && A.glassSyncBusy && A.glassSyncBusy()));
    $("#gs").onclick = () => {
      if (!A || !A.glassSync) return toast("Ilovani yangilang");
      perms("sync", () => { draw(true); $("#gsh").textContent = "Boshlanmoqda..."; A.glassSync(); });
    };
    if (arg && arg.auto) $("#gs").click();
  },
};

SCREENS.phrases = {
  title: "Tayyor iboralar",
  render(el) {
    const lg = () => A ? (A.get("otherLang") || "en") : "en";
    const l = lg() === "uz" ? "en" : lg();
    const ok = PHRASES[0].items[0][l];
    el.innerHTML = `
      <div class="card" style="padding:10px"><div id="lch">${LANGS.filter(x => PHRASES[0].items[0][x[0]] && x[0] !== "uz").map(x => `<span class="chip ${x[0] === l ? "on" : ""}" data-l="${x[0]}">${x[2]} ${x[1]}</span>`).join("")}</div>
      <p class="mut">Internetsiz ishlaydi. Bosing — telefon o'qib beradi.${A && A.ttsHas(l) !== 2 ? " ⚠️ Telefonda bu tilning ovozi o'rnatilmagan: <a href='#' onclick=\"A.openSettings('tts');return false\" style='color:var(--gold)'>o'rnatish</a>" : ""}</p></div>
      ${ok ? PHRASES.map(c => `<div class="card"><h3>${c.cat}</h3>${c.items.map((p, i) => `<div class="phr" data-t="${esc(p[l])}"><div class="o">${esc(p[l])}</div><div class="u">${esc(p.uz)}</div></div>`).join("")}</div>`).join("") : ""}`;
    $("#lch").onclick = e => { const x = e.target.dataset.l; if (x) { A && A.set("otherLang", x); go("phrases", null, true); } };
    el.querySelectorAll(".phr").forEach(d => d.onclick = () => say(d.dataset.t, l));
  },
};

// ---- Dars konspekti ----
SCREENS.lecture = {
  title: "Dars konspekti",
  render(el, arg, me) {
    el.innerHTML = `
      <p class="mut">Dars, ma'ruza yoki uchrashuvni yozib oling (60 daqiqagacha). Tugagach, konspekt tayyorlanadi va Telegramingizga ham yuboriladi.</p>
      <div class="sw"><span>Ko'zoynak mikrofonidan yozish<br><span class="mut">O'chiq bo'lsa — telefon mikrofoni (stolga qo'ysangiz yaxshiroq eshitadi)</span></span><input type="checkbox" id="gm"></div>
      <button class="mic" id="rec">⏺</button>
      <p style="text-align:center;font-size:28px" id="tm">00:00</p>
      <div class="row"><button class="btn sec" id="cancel" style="display:none">Bekor qilish</button></div>
      <div class="card" id="res" style="display:none"><div class="out" id="out"></div><button class="btn sec" id="cp">📋 Nusxa olish</button></div>
      <div id="old"></div>`;
    const old = ls.get("lectures", []);
    const drawOld = () => $("#old").innerHTML = old.length ? `<h3 style="color:var(--gold2)">Oldingi konspektlar</h3>` + old.slice().reverse().map((o, i) => `<div class="card"><div class="mut">${new Date(o.t).toLocaleString("uz")}</div><div class="out" style="max-height:120px;overflow:hidden">${esc(o.text)}</div></div>`).join("") : "";
    drawOld();
    let timer = null;
    const tick = () => { const s = A.recSeconds(); if (s < 0) return; $("#tm").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
    const stop = send => {
      clearInterval(timer); timer = null;
      $("#rec").classList.remove("on"); $("#rec").textContent = "⏺"; $("#cancel").style.display = "none";
      A.recStop(send);
      if (send) { $("#res").style.display = "block"; $("#out").innerHTML = '<span class="spin"></span>Konspekt tayyorlanmoqda... (1-2 daqiqa)'; }
    };
    $("#rec").onclick = () => {
      if (timer) return stop(true);
      perms("mic", () => {
        const err = A.recStart($("#gm").checked);
        if (err) return toast(err);
        $("#rec").classList.add("on"); $("#rec").textContent = "⏹"; $("#cancel").style.display = "block";
        timer = setInterval(tick, 1000);
      });
    };
    $("#cancel").onclick = () => stop(false);
    window.onRecLimit = () => stop(true);
    window.onLecture = (k, t) => {
      if (!$("#out")) return;
      $("#out").textContent = t;
      if (k === "ok") { old.push({ t: Date.now(), text: t }); ls.set("lectures", old.slice(-20)); }
    };
    $("#cp").onclick = () => { try { navigator.clipboard.writeText($("#out").textContent); toast("Nusxa olindi"); } catch (e) { } };
    me.leave = () => { if (timer) stop(false); };
  },
};

// ---- Namoz vaqti va qibla ----
const PRAYERS = [["Fajr", "Bomdod"], ["Sunrise", "Quyosh"], ["Dhuhr", "Peshin"], ["Asr", "Asr"], ["Maghrib", "Shom"], ["Isha", "Xufton"]];
SCREENS.prayer = {
  title: "Namoz vaqti va qibla",
  render(el, arg, me) {
    el.innerHTML = `
      <div class="card"><h3>🕌 Bugungi namoz vaqtlari</h3><div id="pt"><span class="spin"></span>Joylashuv aniqlanmoqda...</div>
        <div class="sw"><span>Namoz vaqtida ovozli eslatish</span><input type="checkbox" id="pn" ${ls.get("prayRemind", false) ? "checked" : ""}></div></div>
      <div class="card"><h3>🧭 Qibla</h3><p class="mut" id="qh">Telefonni tekis ushlang</p>
        <div class="compass"><div class="arrow" id="ar"></div></div>
        <button class="btn sec" id="qs">🔊 Qibla yo'nalishini ovozda ayt</button></div>`;
    let qibla = null, heading = 0;
    perms("loc", () => {
      window.onLocation = async (lat, lon) => {
        if (lat == null) { $("#pt").textContent = "Joylashuv aniqlanmadi. GPS ni yoqing."; return; }
        ls.set("lastGeo", [lat, lon]);
        qibla = bearing(lat, lon, 21.4225, 39.8262);
        $("#qh").textContent = "Qibla: shimoldan " + Math.round(qibla) + "°";
        try {
          const d = new Date();
          const r = await fetch(`https://api.aladhan.com/v1/timings/${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}?latitude=${lat}&longitude=${lon}&method=3&school=1`).then(r => r.json());
          const t = r.data.timings;
          ls.set("prayTimes", t);
          drawTimes(t);
          if (ls.get("prayRemind", false)) setPrayerReminders(t);
        } catch (e) { const t = ls.get("prayTimes", null); if (t) drawTimes(t); else $("#pt").textContent = "Internet yo'q"; }
      };
      A ? A.location() : window.onLocation(41.31, 69.28);
    });
    const drawTimes = t => {
      const now = new Date(), hm = now.getHours() * 60 + now.getMinutes();
      let nextI = PRAYERS.findIndex(p => { const [h, m] = t[p[0]].split(":").map(Number); return h * 60 + m > hm; });
      $("#pt").innerHTML = "<table>" + PRAYERS.map((p, i) => `<tr class="${i === nextI ? "now" : ""}"><td>${p[1]}</td><td>${t[p[0]].slice(0, 5)}</td></tr>`).join("") + "</table>";
    };
    $("#pn").onchange = e => { ls.set("prayRemind", e.target.checked); const t = ls.get("prayTimes", null); if (e.target.checked && t) setPrayerReminders(t); else setPrayerReminders(null); };
    if (A && A.compass(true)) {
      window.onHeading = h => { heading = +h; if (qibla != null) $("#ar").style.transform = `rotate(${qibla - heading}deg)`; };
    } else $("#qh").textContent += " (telefonda kompas yo'q)";
    $("#qs").onclick = () => {
      if (qibla == null) return;
      let d = ((qibla - heading) % 360 + 540) % 360 - 180;
      const t = Math.abs(d) < 10 ? "Qibla to'g'ri oldingizda" : (d > 0 ? "O'ngga " : "Chapga ") + Math.round(Math.abs(d)) + " gradus buriling";
      sayUz(t);
    };
    me.leave = () => A && A.compass(false);
  },
};
function bearing(la1, lo1, la2, lo2) {
  const r = Math.PI / 180, y = Math.sin((lo2 - lo1) * r) * Math.cos(la2 * r);
  const x = Math.cos(la1 * r) * Math.sin(la2 * r) - Math.sin(la1 * r) * Math.cos(la2 * r) * Math.cos((lo2 - lo1) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}
function setPrayerReminders(t) {
  const list = ls.get("reminders", []).filter(r => !r.pray);
  if (t) PRAYERS.filter(p => p[0] !== "Sunrise").forEach((p, i) => {
    const [h, m] = t[p[0]].split(":").map(Number);
    list.push({ id: 150 + i, h, m, text: p[1] + " namozi vaqti kirdi", days: "1234567", on: true, pray: 1 });
  });
  ls.set("reminders", list); A && A.reminders(JSON.stringify(list));
}

// ---- Eslatmalar ----
SCREENS.reminders = {
  title: "Eslatmalar",
  render(el) {
    const list = ls.get("reminders", []);
    const own = list.filter(r => !r.pray);
    const DN = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
    el.innerHTML = `
      ${!info.exact ? '<div class="banner">Eslatmalar aniq vaqtda kelishi uchun ruxsat bering. <button class="btn sec" onclick="A.openSettings(\'exact\')">Ruxsat berish</button></div>' : ""}
      <div class="card"><h3>➕ Yangi eslatma</h3>
        <label>Nima eslatilsin?</label><input id="tx" placeholder="Masalan: Dori ichish vaqti">
        <div class="row"><div><label>Vaqt</label><input id="tm" type="time" value="08:00"></div></div>
        <label>Kunlar</label><div id="dy">${DN.map((d, i) => `<span class="chip on" data-d="${i + 1}">${d}</span>`).join("")}</div>
        <div class="row" style="margin-top:6px"><span class="chip" data-q="Dori ichish vaqti">💊 Dori</span><span class="chip" data-q="Uchrashuv vaqti bo'ldi">🤝 Uchrashuv</span><span class="chip" data-q="Suv iching">💧 Suv</span></div>
        <button class="btn" id="add">Qo'shish</button></div>
      <div id="ls"></div>`;
    $("#dy").onclick = e => e.target.dataset.d && e.target.classList.toggle("on");
    el.querySelectorAll("[data-q]").forEach(c => c.onclick = () => $("#tx").value = c.dataset.q);
    const save = () => { const all = own.concat(list.filter(r => r.pray)); ls.set("reminders", all); A && A.reminders(JSON.stringify(all)); draw(); };
    const draw = () => {
      $("#ls").innerHTML = own.length ? own.map((r, i) => `<div class="card"><div class="sw"><span><b style="font-size:22px;color:var(--gold2)">${String(r.h).padStart(2, "0")}:${String(r.m).padStart(2, "0")}</b> ${esc(r.text)}<br><span class="mut">${r.days === "1234567" ? "Har kuni" : r.days.split("").map(d => DN[d - 1]).join(", ")}</span></span><input type="checkbox" data-i="${i}" ${r.on ? "checked" : ""}></div><button class="btn sec" data-del="${i}">O'chirish</button></div>`).join("") : '<p class="mut">Hali eslatma yo\'q</p>';
      $("#ls").querySelectorAll("[data-i]").forEach(c => c.onchange = () => { own[c.dataset.i].on = c.checked; save(); });
      $("#ls").querySelectorAll("[data-del]").forEach(c => c.onclick = () => { own.splice(+c.dataset.del, 1); save(); });
    };
    draw();
    $("#add").onclick = () => {
      const t = $("#tx").value.trim(), [h, m] = $("#tm").value.split(":").map(Number);
      const days = [...el.querySelectorAll("#dy .chip.on")].map(c => c.dataset.d).join("");
      if (!t || isNaN(h) || !days) return toast("Matn, vaqt va kunni kiriting");
      own.push({ id: own.reduce((x, r) => Math.max(x, r.id + 1), 0) % 140, h, m, text: t, days, on: true });
      $("#tx").value = ""; save(); toast("✅ Qo'shildi");
      perms("notify");
    };
  },
};


// ---- Ko'zoynagim qayerda ----
SCREENS.lost = {
  title: "Ko'zoynagim qayerda",
  render(el) {
    loadInfo();
    const l = (info.lastLoc || "").split(",");
    const has = l.length === 3;
    el.innerHTML = `
      <div class="card"><h3>📍 Oxirgi joy</h3>
      ${has ? `<p>Ko'zoynak telefondan oxirgi marta uzilgan joy:<br><span class="mut">${new Date(+l[2]).toLocaleString("uz")}</span></p>
        <button class="btn" onclick="A.openUrl('https://maps.google.com/?q=${l[0]},${l[1]}')">🗺 Xaritada ko'rish</button>` : `<p class="mut">Hali yozilmagan. Ko'zoynak tugmasi yoqilgan bo'lsa, ko'zoynak telefondan uzilganda joy avtomatik saqlanadi.</p>`}
      </div>
      <div class="card"><h3>Holat</h3><p>${info.glasses ? "✅ Ko'zoynak hozir ulangan" : "⚪ Ko'zoynak hozir ulanmagan"}${info.glassName ? "<br><span class='mut'>" + esc(info.glassName) + "</span>" : ""}</p>
      ${info.service ? "" : '<button class="btn sec" onclick="go(\'settings\')">Ko\'zoynak xizmatini yoqish</button>'}</div>
      <p class="mut">Telegram botda ham «📍 Ko'zoynagim qayerda» tugmasi bor — telefoningiz yonida bo'lmasa ham ko'rasiz.</p>`;
  },
};

// ---- Sozlamalar ----
SCREENS.settings = {
  title: "Sozlamalar",
  render(el) {
    loadInfo();
    const g = k => A ? A.get(k) : "";
    let buckets = {};
    try { buckets = A ? JSON.parse(A.buckets()) : {}; } catch (e) { }
    const bk = g("bucket");
    el.innerHTML = `
      <div class="card"><h3>👓 Ko'zoynak</h3>
        <div class="sw"><span>Ko'zoynak tugmasi va fon xizmati<br><span class="mut">2 marta tegish — yordamchi, uzoq bosish — avto tarjima</span></span><input type="checkbox" id="svc" ${info.service ? "checked" : ""}></div>
        <div class="sw"><span>Tabiiy o'zbek ovozi (internet)<br><span class="mut">O'chiq bo'lsa telefon ovozi</span></span><input type="checkbox" id="sv" ${g("srvVoiceOff") === "1" ? "" : "checked"}></div>
        <div class="sw"><span>Ovoz turi</span><select id="vc" style="width:130px;margin:0"><option value="m">Erkak</option><option value="f" ${g("voice") === "f" ? "selected" : ""}>Ayol</option></select></div>
        <div class="sw"><span>Mening tarjimam qayerdan aytilsin<br><span class="mut">Avto suhbatda o'zbekchadan chet tilga</span></span><select id="mo" style="width:140px;margin:0"><option value="phone">📱 Telefon</option><option value="glasses" ${g("myOut") === "glasses" ? "selected" : ""}>👓 Ko'zoynak</option></select></div>
        <div class="sw"><span>Avto suhbatda tabiiy o'zbek ovozi<br><span class="mut">Chiroyliroq, lekin har gapga +2–3 soniya</span></span><input type="checkbox" id="cn" ${g("convoNatural") === "1" ? "checked" : ""}></div>
        ${!info.battery ? '<button class="btn sec" onclick="A.openSettings(\'battery\')">🔋 Fonda uzilmasligi uchun ruxsat</button>' : ""}
        <button class="btn sec" onclick="A.openSettings('bt')">Bluetooth sozlamalari</button>
      </div>
      <div class="card"><h3>📲 Telegram</h3>
        <p class="mut">${acc && acc.linked ? "✅ Telegram bot ulangan" : "Telegram bot ulanmagan"}</p>
        <button class="btn" id="tg">${acc && acc.linked ? "Botni ochish" : "Telegramga ulash"}</button>
        <div class="sw"><span>Yangi rasm/videolarni avtomatik yuborish</span><input type="checkbox" id="as" ${ls.get("autoSend", false) ? "checked" : ""}></div>
        <label>Ko'zoynak rasmlari saqlanadigan papka</label>
        <select id="bk"><option value="">— Barcha rasmlar —</option>${Object.keys(buckets).sort().map(b => `<option ${b === bk ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>
        <button class="btn sec" id="s5">Oxirgi 5 ta rasmni hozir yuborish</button>
        <div class="sw"><span>Ko'zoynak rasm/videolarini avtomatik olish<br><span class="mut">Ko'zoynakda rasm yoki video olinsa, o'zi telefonga va Telegramga tushadi</span></span><input type="checkbox" id="asy" ${g("autoSyncOff") === "1" ? "" : "checked"}></div>
        <div class="sw"><span>Ko'zoynak rasmlarini avtomatik tahlil qilish<br><span class="mut">Yangi rasm kelishi bilan nima ko'rinayotganini ovozda aytadi (odatda o'chiq)</span></span><input type="checkbox" id="ad" ${g("autoDescribeOn") === "1" ? "checked" : ""}></div>
        <label>Avtomatik tahlil turi</label>
        <select id="pmode">${[["describe", "👁 Nima ko'ryapman"], ["photo_translate", "📄 Yozuvni tarjima"], ["price", "💱 Narx → so'm"], ["halal", "✅ Halol tekshiruv"], ["read", "📖 Matnni o'qish"]].map(([v, t]) => `<option value="${v}" ${(g("photoMode") || "describe") === v ? "selected" : ""}>${t}</option>`).join("")}</select>
      </div>
      <div class="card"><h3>🆘 SOS</h3>
        <p class="mut">SOS bosilganda oilangizga Telegram orqali joylashuvingiz ketadi. Oila a'zolarini botdagi «👨‍👩‍👧 Oila (SOS)» tugmasi orqali qo'shing.</p>
      </div>
      <div class="card"><h3>🛡 Kafolat va obuna</h3><div id="ac"><span class="spin"></span></div></div>
      <div class="card"><h3>Ruxsatlar</h3>${Object.entries(info.perm || {}).map(([k, v]) => `<div class="sw"><span>${({ RECORD_AUDIO: "Mikrofon", CAMERA: "Kamera", ACCESS_FINE_LOCATION: "Joylashuv", BLUETOOTH_CONNECT: "Bluetooth", MEDIA: "Rasmlar", NOTIFY: "Bildirishnomalar" })[k] || k}</span><span>${v ? "✅" : "❌"}</span></div>`).join("")}
        <button class="btn sec" id="pm">Ruxsatlarni berish</button></div>
      <p class="mut" style="text-align:center">Versiya ${esc(info.version || APP_VERSION)} · Seriya ${esc(acc && acc.serial || "-")}</p>`;
    $("#svc").onchange = e => { if (e.target.checked) perms("bt,loc,notify,mic", () => A.service(true)); else A.service(false); };
    $("#sv").onchange = e => A.set("srvVoiceOff", e.target.checked ? "" : "1");
    $("#vc").onchange = e => A.set("voice", e.target.value);
    $("#mo").onchange = e => A.set("myOut", e.target.value);
    $("#cn").onchange = e => { A.set("convoNatural", e.target.checked ? "1" : ""); A.setBool("convoNatural", e.target.checked); };
    $("#tg").onclick = openBot;
    $("#as").onchange = e => { ls.set("autoSend", e.target.checked); A.setBool("autoSend", e.target.checked); if (e.target.checked) perms("media"); };
    $("#bk").onchange = e => A.set("bucket", e.target.value);
    $("#ad").onchange = e => { A.set("autoDescribeOn", e.target.checked ? "1" : ""); A.setBool("autoDescribe2", e.target.checked); if (e.target.checked) perms("media"); };
    $("#asy").onchange = e => { A.set("autoSyncOff", e.target.checked ? "" : "1"); if (e.target.checked) perms("sync"); };
    $("#pmode").onchange = e => A.set("photoMode", e.target.value);
    $("#s5").onclick = () => perms("media", () => { toast("Yuborilmoqda...", 20000); A.sendLatest(5); });
    window.onSendDone = (ok, n) => toast(`✅ ${ok} / ${n} ta yuborildi`);
    $("#pm").onclick = () => perms("mic,cam,loc,bt,media,notify", () => go("settings", null, true));
    call("/status").then(r => {
      acc = Object.assign(acc, r); ls.set("acc", acc); status();
      const dt = t => new Date(t).toLocaleDateString("uz");
      $("#ac").innerHTML = `<p>🛡 Kafolat: <b>${dt(r.warranty)}</b> gacha<br>🤖 AI xizmatlar: <b>${r.active ? dt(r.until) + " gacha (" + r.days + " kun)" : "muddati tugagan"}</b></p><p class="mut">Uzaytirish va kafolat masalalari — Telegram botda.</p>`;
    }).catch(e => $("#ac").textContent = e.message);
  },
};

// ---------------- ishga tushirish ----------------
loadInfo();
if (A && acc) { A.set("server", server()); A.set("token", acc.token); A.setBool("readMsg", ls.get("readMsg", false)); A.setBool("onlyGlasses", ls.get("onlyGlasses", true)); A.setBool("autoSend", ls.get("autoSend", false)); }
status();
setInterval(() => { loadInfo(); status(); }, 5000);
// CyanGlasses ilovasi rasmlarni saqlaydigan papkani avtomatik tanlash
function autoBucket() {
  if (!A || A.get("bucket")) return;
  try { const b = Object.keys(JSON.parse(A.buckets())).find(x => /cyan|glass|aimb|ko.?zoynak/i.test(x) && !/blackstarkozoynak/i.test(x)); if (b) A.set("bucket", b); } catch (e) { }
}
autoBucket();
const pend = A && A.pending ? A.pending() : "";
if (pend === "assistant" && acc) setTimeout(() => go("assistant", { auto: 1 }), 300);
go(acc ? "home" : "activate");
if (acc) call("/status").then(r => { acc = Object.assign(acc, r); ls.set("acc", acc); status(); }).catch(() => { });
if (acc && ls.get("prayRemind", false)) { const t = ls.get("prayTimes", null); if (t) setPrayerReminders(t); }
