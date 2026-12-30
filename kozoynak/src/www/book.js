// 📖 Kitob tarjimoni: tarjima sahifaning o'z joyiga yoziladi, ovozda o'qiladi, PDF bo'ladi.
// Telefon kamerasi jonli ishlaydi: varaq ochilsa, yangi sahifani o'zi sezadi.

// ---------------- sahifalar ombori (ilova yopilsa ham saqlanadi) ----------------
const PB = { pages: [], db: null, loaded: null };
PB.open = () => PB.loaded || (PB.loaded = new Promise(res => {
  try {
    const r = indexedDB.open("kzbook", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("p", { keyPath: "id" });
    r.onerror = () => res();
    r.onsuccess = () => {
      PB.db = r.result;
      const q = PB.db.transaction("p").objectStore("p").getAll();
      q.onsuccess = () => { PB.pages = (q.result || []).sort((a, b) => a.id - b.id); res(); };
      q.onerror = () => res();
    };
  } catch (e) { res(); }
}));
PB.tx = f => { try { if (PB.db) f(PB.db.transaction("p", "readwrite").objectStore("p")); } catch (e) { } };
PB.put = p => { const i = PB.pages.findIndex(x => x.id === p.id); if (i < 0) PB.pages.push(p); else PB.pages[i] = p; PB.pages.sort((a, b) => a.id - b.id); PB.tx(s => s.put(p)); };
PB.del = id => { PB.pages = PB.pages.filter(p => p.id !== id); PB.tx(s => s.delete(id)); };
PB.clear = () => { PB.pages = []; PB.tx(s => s.clear()); };

const pbText = p => p.blocks.map(b => b.t).join("\n\n");
// Ikki tarjima bitta sahifaniki bo'lsa — yuqori (0..1)
function pbSame(a, b) {
  const w = t => new Set(t.toLowerCase().split(/[^\p{L}\p{N}']+/u).filter(x => x.length > 2));
  const x = w(a), y = w(b); if (!x.size || !y.size) return 0;
  let n = 0; x.forEach(v => y.has(v) && n++);
  return n / Math.min(x.size, y.size);
}

// ---------------- chizish: asl yozuvni qog'oz rangi bilan yopib, tarjimani yozish ----------------
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("Rasm ochilmadi")); i.src = src; });

function pbRender(img, blocks, doc) {
  const W = img.naturalWidth || img.width, H = img.naturalHeight || img.height;
  const src = document.createElement("canvas"); src.width = W; src.height = H;
  const sx = src.getContext("2d", { willReadFrequently: true }); sx.drawImage(img, 0, 0);
  const px = sx.getImageData(0, 0, W, H).data;
  const lum = i => (px[i] * 77 + px[i + 1] * 150 + px[i + 2] * 29) >> 8;
  const K = Math.max(1, Math.min(2, 2400 / Math.max(W, H)));
  const cv = document.createElement("canvas"); cv.width = Math.round(W * K); cv.height = Math.round(H * K);
  const g = cv.getContext("2d"); g.imageSmoothingQuality = "high";
  g.drawImage(img, 0, 0, cv.width, cv.height);

  const items = blocks.map(b => {
    const r = { t: b.t.replace(/\s*\n\s*/g, "\n"), k: b.k, y1: b.b[0] / 1000 * H, x1: b.b[1] / 1000 * W, y2: b.b[2] / 1000 * H, x2: b.b[3] / 1000 * W };
    // fon och yoki to'q ekanini aniqlash
    const v = [], st = Math.max(1, Math.floor(Math.sqrt((r.x2 - r.x1) * (r.y2 - r.y1) / 4000)));
    for (let y = r.y1 | 0; y < r.y2; y += st) for (let x = r.x1 | 0; x < r.x2; x += st) if (x < W && y < H) v.push(lum((y * W + x) * 4));
    v.sort((a, b) => a - b);
    const q = f => v[Math.min(v.length - 1, Math.floor(v.length * f))] || 0;
    r.light = q(.5) - q(.04) >= q(.96) - q(.5);
    r.bg = r.light ? q(.7) : q(.3); r.ink = r.light ? q(.03) : q(.97);
    r.mid = (r.bg + r.ink) / 2;
    return r;
  });

  // To'rtburchak chetida asl yozuv kesilib qolgan bo'lsa — biroz kengaytiramiz
  const inky = (r, x1, y1, x2, y2) => {
    let n = 0, c = 0;
    for (let y = Math.max(0, y1 | 0); y < Math.min(H, y2); y++) for (let x = Math.max(0, x1 | 0); x < Math.min(W, x2); x += 2) { c++; const l = lum((y * W + x) * 4); if (r.light ? l < r.mid : l > r.mid) n++; }
    return c ? n / c : 0;
  };
  const hits = (r, x1, y1, x2, y2) => items.some(o => o !== r && o.x1 < x2 && o.x2 > x1 && o.y1 < y2 && o.y2 > y1);
  for (const r of items) {
    if (Math.abs(r.bg - r.ink) < 25) continue;
    const s = Math.max(2, Math.round(Math.max(W, H) / 700)), lim = 9;
    const o = Object.assign({}, r);
    for (let i = 0; i < lim && inky(r, r.x1, r.y1 - s, r.x2, r.y1) > .015 && !hits(r, r.x1, r.y1 - s, r.x2, r.y1); i++) r.y1 -= s;
    for (let i = 0; i < lim && inky(r, r.x1, r.y2, r.x2, r.y2 + s) > .015 && !hits(r, r.x1, r.y2, r.x2, r.y2 + s); i++) r.y2 += s;
    for (let i = 0; i < lim && inky(r, r.x1 - s, r.y1, r.x1, r.y2) > .015 && !hits(r, r.x1 - s, r.y1, r.x1, r.y2); i++) r.x1 -= s;
    for (let i = 0; i < lim && inky(r, r.x2, r.y1, r.x2 + s, r.y2) > .015 && !hits(r, r.x2, r.y1, r.x2 + s, r.y2); i++) r.x2 += s;
    // chekkasi umuman topilmadi (rasm yoki soya) — asl holiga qaytamiz
    if (o.y1 - r.y1 >= lim * s) r.y1 = o.y1; if (r.y2 - o.y2 >= lim * s) r.y2 = o.y2;
    if (o.x1 - r.x1 >= lim * s) r.x1 = o.x1; if (r.x2 - o.x2 >= lim * s) r.x2 = o.x2;
  }

  // 1) fonni tiklash: soya va qog'oz rangi saqlanadi
  for (const r of items) {
    const pad = Math.max(3, Math.max(W, H) / 240);
    const X = Math.max(0, Math.floor(r.x1 - pad)), Y = Math.max(0, Math.floor(r.y1 - pad)), X2 = Math.min(W, Math.ceil(r.x2 + pad)), Y2 = Math.min(H, Math.ceil(r.y2 + pad));
    const w = X2 - X, h = Y2 - Y; if (w < 2 || h < 2) continue;
    const cell = Math.max(10, Math.max(W, H) / 45), nx = Math.max(1, Math.round(w / cell)), ny = Math.max(1, Math.round(h / cell));
    const small = document.createElement("canvas"); small.width = nx; small.height = ny;
    const sg = small.getContext("2d"), im = sg.createImageData(nx, ny);
    for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) {
      const a = [], x0 = X + cx * w / nx, y0 = Y + cy * h / ny, stx = Math.max(1, w / nx / 14), sty = Math.max(1, h / ny / 14);
      for (let y = y0; y < y0 + h / ny; y += sty) for (let x = x0; x < x0 + w / nx; x += stx) { const i = (Math.min(H - 1, y | 0) * W + Math.min(W - 1, x | 0)) * 4; a.push([lum(i), i]); }
      a.sort((p, q) => p[0] - q[0]);
      const s = Math.floor(a.length * (r.light ? .6 : .14)), e = Math.max(s + 1, Math.floor(a.length * (r.light ? .86 : .4)));
      let R = 0, G = 0, B = 0, n = 0;
      for (let i = s; i < e; i++) { const k = a[i][1]; R += px[k]; G += px[k + 1]; B += px[k + 2]; n++; }
      const o = (cy * nx + cx) * 4; im.data[o] = R / n; im.data[o + 1] = G / n; im.data[o + 2] = B / n; im.data[o + 3] = 255;
    }
    sg.putImageData(im, 0, 0);
    g.imageSmoothingEnabled = true;
    // cheti yumshoq o'tadi — yamoq bilinmaydi
    const pw = Math.ceil(w * K), ph = Math.ceil(h * K), pc = document.createElement("canvas"); pc.width = pw; pc.height = ph;
    const pg = pc.getContext("2d"), fe = Math.min(pad * K * .7, pw / 3, ph / 3); pg.imageSmoothingQuality = "high";
    pg.drawImage(small, 0, 0, pw, ph); pg.globalCompositeOperation = "destination-in";
    for (const [x1, y1] of [[pw, 0], [0, ph]]) { const q = pg.createLinearGradient(0, 0, x1, y1), f = fe / (x1 || y1); q.addColorStop(0, "#0000"); q.addColorStop(f, "#000"); q.addColorStop(1 - f, "#000"); q.addColorStop(1, "#0000"); pg.fillStyle = q; pg.fillRect(0, 0, pw, ph); }
    g.drawImage(pc, X * K, Y * K);
  }

  // 2) shrift: matn joyiga sig'adigan eng katta o'lcham, asosiy matnda bir xil
  const face = doc === "book" ? 'Georgia, "Noto Serif", serif' : 'Roboto, "Noto Sans", sans-serif', LH = 1.24;
  const font = (r, s) => `${r.k === "title" ? "700 " : ""}${s}px ${face}`;
  const wrap = (r, s, w) => {
    g.font = font(r, s);
    const out = [];
    for (const par of r.t.split("\n")) {
      let l = "";
      for (const word of par.split(/\s+/)) {
        const n = l ? l + " " + word : word;
        if (g.measureText(n).width <= w) { l = n; continue; }
        if (l) out.push(l);
        l = word;
        if (g.measureText(word).width > w) return null;
      }
      out.push(l);
    }
    return out;
  };
  const fits = (r, s) => { const L = wrap(r, s, r.w); return L && L.length * s * LH <= r.h + s * .25 ? L : null; };
  for (const r of items) {
    // pastdagi va o'ngdagi bo'sh joydan foydalanish (o'zbekcha matn odatda uzunroq)
    let down = H, right = W;
    for (const o of items) if (o !== r) {
      if (o.x1 < r.x2 && o.x2 > r.x1 && o.y1 >= r.y2 - 2) down = Math.min(down, o.y1);
      if (o.y1 < r.y2 && o.y2 > r.y1 && o.x1 >= r.x2 - 2) right = Math.min(right, o.x1);
    }
    r.w = (r.x2 - r.x1) * K; r.h = (r.y2 - r.y1) * K;
    const lineH = r.y2 - r.y1;
    if (r.k !== "body" || lineH < H * .035) r.w = Math.min(r.w * (doc === "book" ? 1.6 : 3), Math.max(r.w, (Math.min(right, W) - r.x1) * K - 8));
    r.maxH = Math.max(r.h, Math.min((down - r.y1) * K - 4, r.h * 1.35));
    const fit = () => { let lo = 5, hi = Math.min(r.h * .95, 90 * K); if (!fits(r, lo)) return lo; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (fits(r, m)) lo = m; else hi = m; } return lo; };
    r.s = fit();
    const good = Math.max(W, H) * K / 130;
    if (r.s < good && r.maxH > r.h) { r.h = r.maxH; r.s = Math.min(good, fit()); }
  }
  const body = items.filter(r => r.k === "body" && r.t.length > 60).map(r => r.s).sort((a, b) => a - b);
  if (body.length > 1) { const m = body[Math.floor(body.length * .4)]; for (const r of items) if (r.k === "body") r.s = Math.min(r.s, m * 1.12); }
  else if (doc !== "book") {   // menyu/yorliq: bir xil balandlikdagi qatorlar — bir xil shrift
    for (const r of items) r.g = r.k === "title" ? null : items.filter(o => o.k !== "title" && Math.abs((o.y2 - o.y1) / (r.y2 - r.y1) - 1) < .25).map(o => o.s).sort((a, b) => a - b);
    const lim = items.map(r => r.g && r.g.length > 2 ? r.g[Math.floor(r.g.length * .25)] * 1.1 : 1e9);
    items.forEach((r, i) => r.s = Math.min(r.s, lim[i]));
  }
  g.textBaseline = "alphabetic";
  for (const r of items) {
    const L = wrap(r, r.s, r.w) || [r.t];
    g.font = font(r, r.s);
    const c = r.light ? Math.min(70, r.ink * .6) : Math.max(215, r.ink);
    g.fillStyle = `rgb(${c},${c},${c})`;
    const mid = r.k === "title" && L.length < 4;
    const top = r.y1 * K + (mid ? Math.max(0, (r.h - L.length * r.s * LH) / 2) : 0);
    L.forEach((l, i) => g.fillText(l, r.x1 * K, top + r.s * (.95 + i * LH), Math.max(r.w, 10)));
  }
  return cv;
}

// ---------------- tarjima ----------------
async function pbTranslate(b64, to, id) {
  const last = PB.pages.filter(p => p.to === to && p.id < id && id - p.id < 1800000).pop();
  const r = await call("/ai", { mode: "page", image: b64, to, prev: last ? pbText(last).slice(-400) : "" });
  if (!r.blocks || !r.blocks.length) throw Object.assign(new Error("Yozuv topilmadi. Yaqinroq va yorug'roq oling"), { none: 1 });
  const same = r.lang === to;
  const im = await loadImg("data:image/jpeg;base64," + b64);
  const cv = same ? null : pbRender(im, r.blocks, r.doc);
  const p = { id, to, lang: r.lang, doc: r.doc, blocks: r.blocks, src: b64, out: cv ? cv.toDataURL("image/jpeg", .82).split(",")[1] : b64, w: cv ? cv.width : im.naturalWidth, h: cv ? cv.height : im.naturalHeight, same };
  // o'sha sahifa qayta olingan bo'lsa — eskisining o'rniga qo'yamiz
  const old = PB.pages.filter(x => x.to === to && Math.abs(x.id - id) < 1800000).slice(-3).find(x => pbSame(pbText(x), pbText(p)) > .55);
  if (old) { p.id = old.id; p.again = 1; }
  PB.put(p);
  return p;
}

// ---------------- ovozda o'qish: bo'lak-bo'lak, keyingisi oldindan tayyorlanadi ----------------
let rdTok = 0, rdNext = null;
window.pbSpoken = () => { const f = rdNext; rdNext = null; f && f(); };
window.pbStopRead = () => { rdTok++; pbSpoken(); };
function pbChunks(t) {
  const out = []; let c = "";
  for (const s of t.replace(/\s+/g, " ").match(/[^.!?…]+[.!?…]*["»”)]*\s*|[.!?…]+\s*/g) || [t]) {
    const lim = out.length ? 480 : 200;
    if (c && (c + s).length > lim) { out.push(c.trim()); c = ""; }
    c += s;
    while (c.length > 900) { const i = c.lastIndexOf(" ", 800) > 0 ? c.lastIndexOf(" ", 800) : 800; out.push(c.slice(0, i)); c = c.slice(i); }
  }
  if (c.trim()) out.push(c.trim());
  return out.filter(x => /[\p{L}\p{N}]/u.test(x));
}
async function pbRead(text, to) {
  stopSay();
  if (!A || !text) return;
  if (to !== "uz") return say(text, to);
  const my = rdTok, parts = pbChunks(text), wav = [];
  const get = i => i < parts.length ? (wav[i] = wav[i] || (A.get("srvVoiceOff") === "1" ? Promise.resolve(null)
    : Promise.race([call("/tts", { text: parts[i], lang: "uz", voice: A.get("voice") || "m" }).then(r => r.wav, () => null), new Promise(r => setTimeout(() => r(null), 20000))]))) : null;
  for (let i = 0; i < parts.length; i++) {
    const cur = get(i); get(i + 1);
    const w = await cur;
    if (my !== rdTok) return;
    await new Promise(res => { rdNext = res; if (w) A.playWav(w); else A.speak(parts[i], "uz"); });
    if (my !== rdTok) return;
  }
}

// ---------------- PDF (har sahifa — tarjima qilingan rasm) ----------------
function pbPdf(pages) {
  const enc = new TextEncoder(), parts = [], off = []; let len = 0;
  const add = x => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (n, f) => { off[n] = len; add(n + " 0 obj\n"); f(); add("\nendobj\n"); };
  add("%PDF-1.4\n"); add(new Uint8Array([37, 226, 227, 207, 211, 10]));
  const N = pages.length;
  obj(1, () => add("<</Type/Catalog/Pages 2 0 R>>"));
  obj(2, () => add(`<</Type/Pages/Count ${N}/Kids[${pages.map((_, i) => 3 + i * 3 + " 0 R").join(" ")}]>>`));
  pages.forEach((p, i) => {
    const a = 3 + i * 3, k = 842 / Math.max(p.w, p.h), w = (p.w * k).toFixed(1), h = (p.h * k).toFixed(1);
    const raw = atob(p.out), jb = new Uint8Array(raw.length); for (let q = 0; q < raw.length; q++) jb[q] = raw.charCodeAt(q);
    const c = `q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
    obj(a, () => add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</XObject<</I ${a + 1} 0 R>>>>/Contents ${a + 2} 0 R>>`));
    obj(a + 1, () => { add(`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jb.length}>>stream\n`); add(jb); add("\nendstream"); });
    obj(a + 2, () => add(`<</Length ${c.length}>>stream\n${c}\nendstream`));
  });
  const x = len, tot = 3 + N * 3;
  add(`xref\n0 ${tot}\n0000000000 65535 f \n`);
  for (let i = 1; i < tot; i++) add(String(off[i]).padStart(10, "0") + " 00000 n \n");
  add(`trailer<</Size ${tot}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  const all = new Uint8Array(len); let o = 0; for (const b of parts) { all.set(b, o); o += b.length; }
  return all;
}
const pbB64 = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };

async function pbSend(pages, st) {
  if (!pages.length) return;
  if (acc && !acc.linked) { try { const r = await call("/status"); acc = Object.assign(acc, r); ls.set("acc", acc); } catch (e) { } }
  if (!acc || !acc.linked) { toast("Avval Telegram botni ulang: bosh sahifadagi «Ulash»", 6000); return; }
  // katta kitob — 5 MB dan bo'laklarga
  const sets = [[]]; let sz = 0;
  for (const p of pages) { const n = p.out.length * .75; if (sz + n > 5e6 && sets[sets.length - 1].length) { sets.push([]); sz = 0; } sets[sets.length - 1].push(p); sz += n; }
  const d = new Date(), day = [d.getDate(), d.getMonth() + 1, d.getFullYear()].map(x => String(x).padStart(2, "0")).join(".");
  for (let i = 0; i < sets.length; i++) {
    st(`📤 PDF yuborilmoqda${sets.length > 1 ? ` ${i + 1}/${sets.length}` : ""}...`);
    const part = sets.length > 1 ? `_${i + 1}-qism` : "";
    const r = await call("/media", { type: "doc", mime: "application/pdf", name: `Kitob_tarjimasi_${day}${part}.pdf`, data: pbB64(pbPdf(sets[i])), caption: `📖 Kitob tarjimasi: ${sets[i].length} sahifa` });
    if (!r.ok) throw new Error(r.msg || "Telegramga yuborilmadi");
  }
  pages.forEach(p => { p.sent = 1; PB.put(p); });
  st(`✅ PDF Telegramga yuborildi: ${pages.length} sahifa`);
}

// ---------------- ko'rish oynasi (kattalashtirish bilan) ----------------
let pbClose = null;                       // ochiq to'liq ekranni yopadi
window.pbBack = () => { if (!pbClose) return false; pbClose(); return true; };
window.onPauseApp = () => { if (pbLive.stopCam) pbLive.stopCam(true); };

function pbZoom(box) {
  let k = 1, x = 0, y = 0, p0 = null; const P = new Map();
  const set = () => { const w = box.clientWidth, h = box.clientHeight; x = Math.max(w * (1 - k), Math.min(0, x)); y = Math.max(h * (1 - k), Math.min(0, y)); [...box.children].forEach(c => { c.style.transformOrigin = "0 0"; c.style.transform = `translate(${x}px,${y}px) scale(${k})`; }); };
  const mid = () => { const a = [...P.values()], b = a[1] || a[0]; return { x: (a[0].x + b.x) / 2, y: (a[0].y + b.y) / 2, d: Math.hypot(a[0].x - b.x, a[0].y - b.y) }; };
  const pos = e => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  let tap = 0;
  box.onpointerdown = e => {
    P.set(e.pointerId, pos(e)); p0 = mid(); try { box.setPointerCapture(e.pointerId); } catch (x) { }
    if (P.size === 1) { const n = Date.now(); if (n - tap < 300) { const q = pos(e); if (k > 1) { k = 1; x = y = 0; } else { k = 2.6; x = q.x * (1 - k); y = q.y * (1 - k); } set(); tap = 0; } else tap = n; }
  };
  box.onpointermove = e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, pos(e)); const m = mid(); if (P.size > 1 && p0.d > 0) { const n = Math.max(1, Math.min(7, k * m.d / p0.d)); x = m.x - (p0.x - x) * n / k; y = m.y - (p0.y - y) * n / k; k = n; } else { x += m.x - p0.x; y += m.y - p0.y; } p0 = m; set(); };
  box.onpointerup = box.onpointercancel = e => { P.delete(e.pointerId); if (P.size) p0 = mid(); };
}

function pbView(p, done) {
  const el = document.createElement("div"); el.className = "pb"; document.body.appendChild(el);
  let tab = "out";
  const close = () => { stopSay(); el.remove(); pbClose = null; done && done(); };
  const draw = () => {
    el.innerHTML = `<div class="top"><div><span class="on">${FL(p.lang)} ${esc(LN(p.lang))} → ${FL(p.to)} ${esc(LN(p.to))}</span></div></div>
      ${tab === "txt" ? `<div class="txt">${esc(pbText(p))}</div>` : `<div class="view"><img src="data:image/jpeg;base64,${p[tab]}"></div>`}
      <div class="bar"><button class="btn sec" data-a="${tab === "out" ? "src" : "out"}">${tab === "out" ? "Asli" : "Tarjima"}</button><button class="btn sec" data-a="txt">Matn</button><button class="btn sec" data-a="say">🔊 O'qish</button><button class="btn sec" data-a="stop">⏹</button><button class="btn sec" data-a="del">🗑</button><button class="btn" data-a="x">Yopish</button></div>`;
    const v = el.querySelector(".view"); if (v) pbZoom(v);
  };
  el.onclick = e => {
    const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
    if (a === "x") close(); else if (a === "say") pbRead(pbText(p), p.to); else if (a === "stop") stopSay();
    else if (a === "del") { if (confirm("Shu sahifa o'chirilsinmi?")) { PB.del(p.id); close(); } }
    else { tab = a; draw(); }
  };
  draw(); pbClose = close;
}

// ---------------- jonli kamera ----------------
const GW = 96, GH = 96;
// Bir tekis yoritilishga bog'liq bo'lmagan kichik nusxa
function pbGrid(v, c) {
  const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(v, 0, 0, GW, GH);
  const d = g.getImageData(0, 0, GW, GH).data, o = new Float32Array(GW * GH); let m = 0;
  for (let i = 0; i < o.length; i++) { o[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) / 256; m += o[i]; }
  m /= o.length; for (let i = 0; i < o.length; i++) o[i] -= m;
  return o;
}
const pbDiff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
function pbSharp(v, c) {           // aniqlik: qo'shni nuqtalar farqi
  const g = c.getContext("2d", { willReadFrequently: true }), w = c.width, h = c.height;
  g.drawImage(v, (v.videoWidth - w) / 2, (v.videoHeight - h) / 2, w, h, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data; let s = 0, n = 0;
  for (let y = 1; y < h - 1; y += 2) for (let x = 1; x < w - 1; x += 2) { const i = (y * w + x) * 4, l = 4 * d[i + 1] - d[i - 3] - d[i + 5] - d[i + 1 - w * 4] - d[i + 1 + w * 4]; s += l * l; n++; }
  return s / n;
}

const pbLive = { stopCam: null };
async function pbCamera(opt) {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 2560 }, height: { ideal: 1920 } } });
  } catch (e) { opt.fail(); return; }
  const el = document.createElement("div"); el.className = "pb"; document.body.appendChild(el);
  el.innerHTML = `<div class="top"><div><div class="on" id="ps">● Tarjimon yoniq</div><div id="pl"></div></div><div id="pn"></div></div>
    <div class="view"><video playsinline muted autoplay></video><img style="display:none"><div class="scan"></div></div>
    <div class="bar"><button class="btn sec" id="pt">🔦</button><button class="btn sec" id="pv">${opt.voice() ? "🔊 Ovoz" : "🔇 Ovozsiz"}</button><button class="btn sec" id="pk">📸 Hozir</button><button class="btn" id="px">Tugatish</button></div>`;
  const q = s => el.querySelector(s), vid = q("video"), over = q(".view img"), scan = q(".scan");
  vid.srcObject = stream; vid.play().catch(() => { });
  const track = stream.getVideoTracks()[0], caps = track.getCapabilities ? track.getCapabilities() : {};
  if (caps.focusMode && caps.focusMode.includes("continuous")) track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => { });
  if (!caps.torch) q("#pt").style.display = "none";
  A && A.keepOn && A.keepOn(true);
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const gc = mk(GW, GH), shc = mk(320, 240), made = new Set();
  let on = true, st = "wait", prev = null, ref = null, calm = 0, moved = 0, jobs = 0, seq = 0, shown = 0, busyShot = false, timer = 0;
  const msg = t => { q("#ps").textContent = t; };
  const count = () => { q("#pn").textContent = made.size ? "📄 " + made.size : ""; };
  const hide = () => { over.style.display = "none"; };

  const shoot = async () => {
    if (busyShot || !vid.videoWidth) return;
    busyShot = true; st = "shown"; moved = 0; hide();
    const my = ++seq, id = Date.now();
    // 3 kadrdan eng aniqi
    let best = -1; const k = Math.min(1, 2048 / Math.max(vid.videoWidth, vid.videoHeight)), full = mk(Math.round(vid.videoWidth * k), Math.round(vid.videoHeight * k));
    for (let i = 0; i < 3; i++) { const s = pbSharp(vid, shc); if (s > best) { best = s; full.getContext("2d").drawImage(vid, 0, 0, full.width, full.height); ref = pbGrid(full, gc); } await new Promise(r => setTimeout(r, 90)); }
    busyShot = false; if (!on) return;
    const b64 = full.toDataURL("image/jpeg", .85).split(",")[1];
    jobs++; scan.style.display = "block"; msg("● Tarjima qilinmoqda...");
    try {
      const p = await pbTranslate(b64, opt.to(), id);
      if (!made.has(p.id) || p.again) made.add(p.id);
      count();
      if (on && my === seq) {
        shown = p.id;
        q("#pl").textContent = `${LN(p.lang)} → ${LN(p.to)}`;
        if (st === "shown") { over.src = "data:image/jpeg;base64," + p.out; over.style.display = "block"; }
        msg(p.same ? "● Bu sahifa shu tilning o'zida" : "● Tarjimon yoniq — varaqlayvering");
        if (opt.voice() && !p.again) pbRead(pbText(p), p.to);
      }
    } catch (e) { if (on && my === seq) { shown = 0; msg("⚠️ " + e.message); } }
    jobs--; if (!jobs) scan.style.display = "none";
  };

  const tick = () => {
    if (!on) return;
    timer = setTimeout(tick, 200);
    if (busyShot || vid.readyState < 2 || !vid.videoWidth) return;
    const f = pbGrid(vid, gc), d = prev ? pbDiff(f, prev) : 99; prev = f;
    if (st === "shown") {
      const r = pbDiff(f, ref);
      moved = d > 6 || r > 15 ? moved + 1 : Math.max(0, moved - .5);
      if (moved >= 2) { st = "move"; calm = 0; hide(); if (!jobs) msg("● Yangi sahifa kutilmoqda..."); }
      return;
    }
    calm = d < 3.2 ? calm + 1 : 0;
    if (calm < 4) return;
    // qo'l o'tib ketgan, sahifa o'zgarmagan bo'lsa — qayta so'ramaymiz
    if (st === "move" && shown && pbDiff(f, ref) < 1.6) { st = "shown"; moved = 0; over.style.display = "block"; msg("● Tarjimon yoniq — varaqlayvering"); return; }
    if (jobs < 2) { calm = 0; shoot(); }
  };
  let torch = false;
  q("#pt").onclick = () => { torch = !torch; track.applyConstraints({ advanced: [{ torch }] }).catch(() => { }); };
  q("#pv").onclick = () => { opt.voice(!opt.voice()); q("#pv").textContent = opt.voice() ? "🔊 Ovoz" : "🔇 Ovozsiz"; if (!opt.voice()) stopSay(); };
  q("#pk").onclick = shoot;
  const stop = quiet => {
    if (!on) return; on = false; clearTimeout(timer);
    stream.getTracks().forEach(t => t.stop()); if (!quiet) stopSay();
    A && A.keepOn && A.keepOn(false);
    el.remove(); pbClose = null; pbLive.stopCam = null;
    opt.done(PB.pages.filter(p => made.has(p.id)));
  };
  q("#px").onclick = () => stop();
  pbClose = pbLive.stopCam = stop;
  pbLive.state = () => ({ st, jobs, made: made.size, shown, over: over.style.display, msg: q("#ps") && q("#ps").textContent });
  tick();
}

// ---------------- sahifa ----------------
SCREENS.book = {
  title: "Kitob tarjimoni",
  render(el, arg, me) {
    const G = (k, d) => A ? (A.get(k) || d) : ls.get(k, d), S = (k, v) => A ? A.set(k, v) : ls.set(k, v);
    const alive = () => cur === me;
    el.innerHTML = `
      <p class="mut">Kitob, hujjat, menyu, yorliq yoki qutini oling — tarjima sahifaning o'z joyida chiqadi va ko'zoynakda o'qib beriladi.</p>
      <label>Qaysi tilga</label><select id="bto">${LANGS.map(l => `<option value="${l[0]}" ${l[0] === G("bookTo", "uz") ? "selected" : ""}>${l[2]} ${l[1]}</option>`).join("")}</select>
      <button class="btn big" id="bcam">📖 Jonli tarjima (kamera)</button>
      <div class="row"><button class="btn sec" id="bgl">👓 Ko'zoynak rasmi</button><button class="btn sec" id="bga">🖼 Galereya</button></div>
      <p class="mut">Telefonni sahifa ustida tuting: tarjima 5–15 soniyada chiqadi. Varaqlasangiz, yangi sahifani o'zi sezadi.</p>
      <p id="bst"></p>
      <div class="card">
        <div class="sw"><span>Ovozda o'qish</span><input type="checkbox" id="bvo" ${G("bookVoice", "1") === "1" ? "checked" : ""}></div>
        <div class="sw"><span>Tugatganda PDF'ni Telegramga yuborish</span><input type="checkbox" id="bau" ${G("bookAuto", "1") === "1" ? "checked" : ""}></div>
      </div>
      <div id="bpg"></div>`;
    const st = (t, spin) => { if (alive() && $("#bst")) $("#bst").innerHTML = (spin ? '<span class="spin"></span>' : "") + esc(t); };
    const list = () => {
      if (!alive() || !$("#bpg")) return;
      const P = PB.pages;
      $("#bpg").innerHTML = !P.length ? "" : `<h3 style="color:var(--gold2);font-size:15px">Sahifalar: ${P.length}</h3>
        <div class="pgs">${P.map((p, i) => `<div data-i="${i}"><img loading="lazy" src="data:image/jpeg;base64,${p.out}"><span>${i + 1}${p.sent ? " ✅" : ""}</span></div>`).join("")}</div>
        <button class="btn" id="bpdf">📄 Hammasini PDF qilib Telegramga</button><button class="btn sec" id="bcl">🗑 Tozalash (yangi kitob)</button>`;
      if (!P.length) return;
      $("#bpg").querySelectorAll("[data-i]").forEach(d => d.onclick = () => pbView(P[+d.dataset.i], list));
      $("#bpdf").onclick = () => send(PB.pages);
      $("#bcl").onclick = () => { if (confirm("Hamma sahifalar o'chirilsinmi?")) { PB.clear(); list(); st(""); } };
    };
    const send = async pages => { try { await pbSend(pages, t => st(t, t.startsWith("📤"))); } catch (e) { st("❌ " + e.message); } list(); };
    const to = () => G("bookTo", "uz");
    const one = src => perms(src === "cam" ? "cam" : "media", () => getPhoto(src, "page", async (b64, err) => {
      if (!b64) { if (err) { st("❌ " + err); toast(err, 6000); } return; }
      st("Tarjima qilinmoqda...", 1);
      try {
        const p = await pbTranslate(b64, to(), Date.now());
        st(""); list();
        if (alive() && !pbClose) pbView(p, list);
        if (G("bookVoice", "1") === "1") pbRead(pbText(p), p.to);
      } catch (e) { st("❌ " + e.message); if (src === "glass") sayUz(e.message); }
    }));
    $("#bto").onchange = e => S("bookTo", e.target.value);
    $("#bvo").onchange = e => S("bookVoice", e.target.checked ? "1" : "0");
    $("#bau").onchange = e => S("bookAuto", e.target.checked ? "1" : "0");
    $("#bcam").onclick = () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return one("cam");
      perms("cam", () => pbCamera({
        to, voice: v => { if (v === undefined) return G("bookVoice", "1") === "1"; S("bookVoice", v ? "1" : "0"); if ($("#bvo")) $("#bvo").checked = v; },
        fail: () => { toast("Jonli kamera ochilmadi — oddiy kamera bilan olamiz"); one("cam"); },
        done: made => { list(); const n = made.filter(p => !p.sent); if (n.length && G("bookAuto", "1") === "1") send(n); },
      }));
    };
    $("#bgl").onclick = () => one("glass");
    $("#bga").onclick = () => one("gal");
    me.onButton = n => { if (n === 1) { one("glass"); return true; } return false; };
    PB.open().then(list);
  },
};
