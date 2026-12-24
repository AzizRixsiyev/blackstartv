// Koinot Kitobi — ilova mantig'i
const APP_VERSION=41, APP_VERSION_NAME='0.41';
const AUDIO_BASE='https://raw.githubusercontent.com/AzizRixsiyev/blackstartv/main/koinot/audio/';
const UPDATE_URL='https://raw.githubusercontent.com/AzizRixsiyev/blackstartv/main/koinot/version.json';
const NATIVE = window.Android || null;
// ---------- Javon: kitoblar ----------
let BK=null;            // hozir ochiq kitob
function BOOKLIST(){ return [BOOK_FIZ, BIO, KIM, AST, GEO]; }
function bookById(id){ return BOOKLIST().find(b=>b.id===id); }

const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};

// ---------- Sozlamalar ----------
const S = Object.assign({theme:'dark', font:17, colors:false, remOn:false, remH:20, remM:0}, store.get('settings',{}));
function saveS(){ store.set('settings',S); }
function applyS(){
  document.body.classList.toggle('light', S.theme==='light');
  document.documentElement.style.fontSize = S.font+'px';
  document.body.classList.toggle('colors', !!S.colors);
  const m=document.querySelector('meta[name=theme-color]'); if(m) m.content = S.theme==='light' ? '#efe4cc' : '#0b1020';
  if(NATIVE && NATIVE.setBars) try{ NATIVE.setBars(S.theme==='light'); }catch(e){}
  const tb=document.getElementById('tbColor'); if(tb) tb.classList.toggle('on', !!S.colors);
  const tt=document.getElementById('tbTheme'); if(tt) tt.textContent = S.theme==='light' ? '🌙' : '☀';
}

// ---------- Rangli gaplar ----------
// Har bir gap alohida rangli fonga o'raladi (rasmdagidek). Arabcha matn, formula va jadvallar tegilmaydi.
function colorize(root){
  let k=0;
  root.querySelectorAll('.part p, .part li').forEach(el=>{
    if(el.closest('.name, table, .formula, .simbox, .srcpart') || el.classList.contains('ar') || el.classList.contains('src') || el.querySelector('ul,ol')) return;
    const html=el.innerHTML;
    const pieces=html.split(/(?<=[.!?…](?:[»"”)])?(?:<\/b>)?)\s+(?=(?:<b>)?[«"(A-ZÀ-ÝА-ЯЎҚҒҲOʻ0-9])/u);
    el.innerHTML = pieces.map(p=>`<span class="sn c${(k++)%5}">${p}</span>`).join(' ');
  });
}

// ---------- Navigatsiya ----------
const app=document.getElementById('app'), backBtn=document.getElementById('backBtn'), topTitle=document.getElementById('topTitle'), tools=document.getElementById('tools');
backBtn.onclick=()=>{ history.length>1 ? history.back() : (location.hash=''); };
window.addEventListener('hashchange',route);
document.getElementById('tbColor').onclick=()=>{ S.colors=!S.colors; saveS(); applyS(); rerender(); };
document.getElementById('tbTheme').onclick=()=>{ S.theme = S.theme==='light'?'dark':'light'; saveS(); applyS(); rerender(); };
document.getElementById('tbMinus').onclick=()=>{ S.font=Math.max(13,S.font-1); saveS(); applyS(); };
document.getElementById('tbPlus').onclick=()=>{ S.font=Math.min(28,S.font+1); saveS(); applyS(); };

function rerender(){ const y=window.scrollY; route(true); window.scrollTo(0,y); }
function route(keep){
  stopSpeak(); stopSims(); stopAudio();
  const h=location.hash;
  let m;
  if((m=h.match(/^#dars-(\d+)/))){ location.replace('#fizika/dars-'+m[1]); return; }
  if((m=h.match(/^#(\w+)\/dars-(\d+)/)) && bookById(m[1]) && bookById(m[1]).LESSONS[m[2]]){ BK=bookById(m[1]); showLesson(+m[2]); }
  else if((m=h.match(/^#(\w+)\/xarita-(\d+)/)) && bookById(m[1]) && bookById(m[1]).SECTIONS[m[2]]){ BK=bookById(m[1]); showMap(+m[2]); }
  else if((m=h.match(/^#(\w+)$/)) && bookById(m[1])){ BK=bookById(m[1]); showBook(); }
  else if(h==='#ismlar') showNames();
  else if(h==='#sozlamalar') showSettings();
  else if(h==='#manbalar') showSources();
  else if(h==='#savol') showQA();
  else if(h==='#lugat') showGloss();
  else showShelf();
  if(keep!==true) window.scrollTo(0,0);
}
function setTop(title, back){ topTitle.textContent=title; backBtn.classList.toggle('hidden',!back); }

// ---------- Javon (bosh sahifa) ----------
function bookDone(b){ return Object.keys(store.get(b.done,{})).length; }
function showShelf(){
  setTop('Koinot Kitobi', false);
  let h=`<section class="hero">
    <div class="star">✦</div><h1>Koinot Kitobi</h1><p>Fanlar orqali Allohni tanish</p>
    <div class="ayahline"><div class="ar">سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ</div>
      <div class="tag">«Biz ularga oyatlarimizni ufqlarda va o'zlarida ko'rsatamiz» — Fussilat, 53 (ma'nosi)</div></div>
  </section><div id="updBox"></div>
  <div class="shelf">`;
  const books=BOOKLIST().map(b=>({b,ok:true})).concat(SOON.map(s=>({s,ok:false})));
  for(let i=0;i<books.length;i+=2){
    h+=`<div class="shelfrow">`;
    for(const it of books.slice(i,i+2)){
      if(it.ok){ const b=it.b, d=bookDone(b), av=Object.keys(b.LESSONS).length;
        h+=`<button class="bk" style="--c1:${b.c1};--c2:${b.c2}" onclick="location.hash='${b.id}'">
          <span class="bkic">${b.icon}</span><b>${b.title}</b><small>${b.sub}</small>
          <span class="bkpr"><i style="width:${d/b.total*100}%"></i></span><small>${d} / ${b.total} · ${av<b.total?av+' dars tayyor':'to\'liq'}</small></button>`; }
      else { const s=it.s; h+=`<div class="bk soon" style="--c1:${s.c1};--c2:${s.c2}"><span class="bkic">${s.icon}</span><b>${s.title}</b><small>Tez orada</small></div>`; }
    }
    h+=`</div><div class="plank"></div>`;
  }
  h+=`</div>
  <div class="homebtns"><button onclick="location.hash='ismlar'">✦ Ismlar kolleksiyasi</button>
    <button onclick="location.hash='lugat'">🔤 Lug'at</button>
    <button onclick="location.hash='manbalar'">📚 Manbalar</button>
    <button onclick="location.hash='sozlamalar'">⚙ Sozlamalar</button>
    <button onclick="location.hash='savol'" style="min-width:100%">💬 Ilm va iymon: savol-javob</button></div>
  <footer>Manbalar: Qur'oni Karim; hadislar — hadis.islom.uz; tafakkur usuli — Risola-i Nur.<br>Versiya ${APP_VERSION_NAME} · sinov uchun</footer>`;
  app.innerHTML=h; checkUpdate();
}

// ---------- Kitob sahifasi ----------
function showBook(){
  setTop(BK.title, true);
  const done=store.get(BK.done,{}), nDone=Object.keys(done).length, avail=Object.keys(BK.LESSONS).length;
  let h=`<section class="hero"><div class="star">${BK.icon}</div><h1>${BK.title}</h1><p>${BK.sub}</p>
    ${BK.ayah?`<div class="ayahline"><div class="ar">${BK.ayah[0]}</div><div class="tag">${BK.ayah[1]}</div></div>`:''}</section>
  <div class="progress"><span>O'qildi: ${nDone} / ${BK.total}</span><span>Tayyor darslar: ${avail}</span></div>
  <div class="bar"><i style="width:${nDone/BK.total*100}%"></i></div>`;
  BK.SECTIONS.forEach((s,si)=>{
    h+=`<h2 class="sec">${s.t}</h2>`;
    for(const [n,t,name] of s.l){
      const ok=!!BK.LESSONS[n];
      h+=`<button class="lesson ${ok?'':'locked'} ${done[n]?'done':''}" ${ok?`onclick="location.hash='${BK.id}/dars-${n}'"`:''}>
        <span class="n">${done[n]?'✓':n}</span><span class="t"><b>${t}</b><small>${[name, ok?'':'tez orada'].filter(Boolean).join(' · ')}</small></span></button>`;
    }
    if(BK.SECSUM[si] && s.l.every(x=>BK.LESSONS[x[0]])) h+=`<button class="mapbtn" onclick="location.hash='${BK.id}/xarita-${si}'">🗺 Katta rasm: bo'lim xulosasi</button>`;
  });
  app.innerHTML=h;
}

let updInfo=null;
function checkUpdate(){
  const show=()=>{const b=document.getElementById('updBox'); if(b&&updInfo&&updInfo.versionCode>APP_VERSION)
    b.innerHTML=`<a class="upd" href="${updInfo.apk}">⬇ Yangi versiya ${updInfo.versionName}: ${updInfo.notes||''} — yuklab olish</a>`;};
  if(updInfo){show();return;}
  fetch(UPDATE_URL+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{updInfo=j;show();}).catch(()=>{});
}

// ---------- Dars ----------
function showLesson(n){
  const L=BK.LESSONS[n], X=BK.EXTRAS[n]||{};
  setTop(`${BK.short} · ${n}-dars`, true);
  let h=`<section class="hero" style="padding-top:22px"><p class="tag">${BK.title} · ${n}-dars</p><h1>${L.title}</h1>
     ${BK.AUDIO[n]?`<div class="player"><button id="apPlay">▶</button><div class="apmid"><input type="range" id="apSeek" min="0" max="1000" value="0"><div class="aptime"><span id="apCur">0:00</span><span id="apDur">${'--:--'}</span></div></div><button id="apRate">1×</button></div><p class="tag" id="apNote">🎙 Muallif ovozi</p>`:''}
     <div class="listen"><button id="shareBtn">↗ Ulashish</button></div></section>`;
  L.parts.forEach((p,i)=>{
    const body = p.deep ? `<details class="deep"><summary>${p.h} — ochish</summary>${p.html}</details>` : `<h3>${p.h}</h3>${p.html}`;
    h+=`<div class="part"><div class="lbl">${p.lbl}</div>${body}`;
    const f = X.figs && X.figs[i];
    if(f) h+=`<figure>${FIG[f.svg]}<figcaption>${f.cap}</figcaption></figure>`;
    h+=`</div>`;
    if(X.sim && X.sim.after===i){ const sm=SIMS[X.sim.id]; h+=`<div class="part simbox"><div class="lbl">🔬 Jonli tajriba</div><h3>${sm.title}</h3>${sm.html}</div>`; }
  });
  const P=BK.PLUS[n];
  if(P){
    h+=`<div class="part"><div class="lbl">Qiyos</div><h3>Bu qonun yana qayerda?</h3>${P.qiyos}</div>`;
    h+=`<div class="part"><div class="lbl">Masalalar</div><h3>Hisoblab ko'ring</h3><p class="hint">Avval o'zingiz yechib ko'ring, keyin javobni oching.</p>`+
      P.masala.map((m,i)=>`<div class="masala"><p><b>${i+1}.</b> ${m.q}</p><details><summary>Yechimni ko'rish</summary><p>${m.a}</p></details></div>`).join('')+`</div>`;
  }
  h+=`<div class="part" id="quiz"><div class="lbl">Test</div><h3>O'zingizni sinang</h3>`;
  L.quiz.forEach((q,i)=>{
    h+=`<div class="q" data-i="${i}"><div class="qt">${i+1}. ${q.q}</div>`+
      q.o.map((o,j)=>`<button class="opt" data-j="${j}">${String.fromCharCode(65+j)}) ${o}</button>`).join('')+`</div>`;
  });
  h+=`<div class="score" id="score"></div>
     <h3 style="margin-top:22px">O'ylab ko'r</h3><p>${L.think}</p>
     <textarea id="think" placeholder="Javobingizni shu yerga yozing…"></textarea>
     ${BK.KEY[n]?`<div class="teach"><b>🗣 Birovga tushuntir</b><p>Bugungi darsni o'n yoshli bolaga yoki bir yaqiningizga uch gap bilan aytib bering. Tayanch fikr: <i>${BK.KEY[n]}</i></p></div>`:''}
     <button class="btn" id="finish">Darsni tugatdim ✓</button></div>`;
  app.innerHTML=h;
  if(S.colors) colorize(app);

  const ans={};
  app.querySelectorAll('.q').forEach(qe=>{
    const i=+qe.dataset.i;
    qe.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      if(ans[i]!==undefined) return;
      const j=+b.dataset.j; ans[i]=j;
      qe.querySelectorAll('.opt').forEach(x=>{x.disabled=true; if(+x.dataset.j===L.quiz[i].a) x.classList.add('ok')});
      if(j!==L.quiz[i].a) b.classList.add('bad');
      if(Object.keys(ans).length===L.quiz.length){
        const c=L.quiz.filter((q,k)=>ans[k]===q.a).length;
        document.getElementById('score').textContent=`Natija: ${c} / ${L.quiz.length}`+(c===L.quiz.length?' — barakalla!':'');
      }
    });
  });
  const tk=BK.pre+'think-'+n, ta=document.getElementById('think');
  ta.value=store.get(tk,''); ta.oninput=()=>store.set(tk,ta.value);
  document.getElementById('finish').onclick=()=>{
    const d=store.get(BK.done,{}); const isNew=!d[n]; d[n]=1; store.set(BK.done,d);
    if(isNew) showUnlock(n); else location.hash=BK.id;
  };
  document.getElementById('shareBtn').onclick=()=>shareCard(n);
  if(X.sim) SIMS[X.sim.id].init();
  if(BK.AUDIO[n]) setupAudio(n);
}

// ---------- Ism ochildi ----------
function showUnlock(n){
  const [ar,uz,mn]=BK.NAMES[n];
  const d=document.createElement('div'); d.className='modal';
  d.innerHTML=`<div class="mcard"><div class="tag">Yangi ism ochildi</div>
    <div class="arn">${ar}</div><div class="uzn">${uz}</div><div class="mn">${mn}</div>
    <button class="btn" id="mOk">Kolleksiyaga qo'shildi ✦</button></div>`;
  document.body.appendChild(d);
  d.querySelector('#mOk').onclick=()=>{ d.remove(); location.hash='ismlar'; };
}

// ---------- Ismlar kolleksiyasi ----------
function showNames(){
  setTop('Ismlar kolleksiyasi', true);
  let h=`<section class="hero" style="padding-top:22px"><h1>Asmoul Husno</h1>
    <p>Har bir tugatilgan dars Allohning bitta go'zal ismini ochadi.</p></section>`;
  for(const b of BOOKLIST()){
    const done=store.get(b.done,{});
    h+=`<h2 class="sec">${b.icon} ${b.title} · ${Object.keys(done).length} / ${b.total}</h2><div class="grid">`;
    for(let n=1;n<=b.total;n++){
      const nm=b.NAMES[n], open=!!done[n]&&nm;
      h+= open ? `<div class="ncard open"><div class="arn">${nm[0]}</div><div class="uzn">${nm[1]}</div><div class="mn">${nm[2]}</div><div class="tag">${n}-dars</div></div>`
               : `<div class="ncard"><div class="lock">🔒</div><div class="tag">${n}-dars</div></div>`;
    }
    h+=`</div>`;
  }
  app.innerHTML=h;
}

// ---------- Ilm va iymon: savol-javob ----------
function showQA(){
  setTop('Ilm va iymon', true);
  let h=`<section class="hero" style="padding-top:22px"><h1>Ilm va iymon</h1><p>Eng ko'p beriladigan savollar va ularga ilmiy, xolis javoblar</p></section>
    <div class="part">${QA_INTRO}</div><div class="part qa">`;
  QA.forEach((x,i)=>{ h+=`<details><summary>${i+1}. ${x.q}</summary>${x.a}</details>`; });
  h+=`</div>`;
  app.innerHTML=h; if(S.colors) colorize(app);
}

// ---------- Manbalar sahifasi ----------
function showSources(){
  setTop('Manbalar', true);
  const groups=[
    ["Qur'on va hadis", ['quran','bukhari','muslim','ibnmaja','hadisuz']],
    ["Tafakkur usuli va kalom", ['nursi','gazzoliy','kalom']],
    ["Musulmon olimlarining asarlari", ['fargoniy','haysam','beruniyT','beruniyQ','beruniyJ','ibnsino','xoziniy']],
    ["Musulmon olimlarining asarlari (davomi)", ['farobiy','forisiy']],
    ["Fizika tarixi", ['eratosfen','arximed','galiley','romer','newton','newtonS','newtonO','franklin','kulon','galvani','ersted','joule','lavoisier','mendeleyev','einstein','einsteinSR','rutherford','hubble','b2fh']],
    ["Zamonaviy ilmiy ma'lumotlar", ['codata','bipm','nasa','voyager','maven','planck','usgs','rees','tables','anatomy']],
    ["Jahon tajribasi", ['iium']],
    ["Biologiya va tibbiyot", BIO.BIBKEYS],
    ["Kimyo", KIM.BIBKEYS],
    ["Astronomiya", AST.BIBKEYS],
    ["Geografiya", GEO.BIBKEYS]
  ];
  let h=`<section class="hero" style="padding-top:22px"><h1>Manbalar</h1><p>Darslar tayyorlanishida foydalanilgan kitoblar va manbalar</p></section>`;
  for(const [t,ks] of groups){ h+=`<div class="part srcpart"><h3>${t}</h3><ol class="srclist">${ks.map(k=>`<li>${BIB[k]}</li>`).join('')}</ol></div>`; }
  h+=`<div class="part srcpart"><h3>Darslar bo'yicha</h3>`;
  for(const b of BOOKLIST()) for(let n=1;n<=b.total;n++){ const L=b.LESSONS[n], list=b.SOURCES[n]; if(!L||!list) continue;
    h+=`<p style="margin:14px 0 4px"><b>${b.short}, ${n}-dars. ${L.title}</b></p><ul class="srclist">`+list.map(([k,d])=>`<li>${BIB[k].split(/[.—(]/)[0].trim()}${d?` — ${d}`:''}</li>`).join('')+`</ul>`; }
  h+=`</div><div class="part srcpart"><p class="note" style="border:0;margin:0;padding:0">${SRC_NOTE}</p></div>`;
  app.innerHTML=h;
}

// ---------- Sozlamalar sahifasi ----------
function showSettings(){
  setTop('Sozlamalar', true);
  const pad=v=>String(v).padStart(2,'0');
  app.innerHTML=`<div class="part"><h3>Ko'rinish</h3>
    <div class="row"><span>Rejim</span><div class="seg"><button id="sDark" class="${S.theme!=='light'?'on':''}">🌙 Qorong'i</button><button id="sLight" class="${S.theme==='light'?'on':''}">☀ Yorug'</button></div></div>
    <div class="row"><span>Shrift o'lchami: <b id="fv">${S.font}</b></span></div>
    <input type="range" id="fs" min="13" max="28" value="${S.font}">
    <p class="preview">Koinot — bu ulkan kitob, har bir zarra uning bir harfi.</p>
    <div class="row"><span>Rangli gaplar</span><label class="sw"><input type="checkbox" id="sc" ${S.colors?'checked':''}><i></i></label></div>
    <p class="preview" id="cprev"><span class="sn c0">Har bir gap o'z rangida.</span> <span class="sn c1">O'qish osonlashadi.</span> <span class="sn c2">Ko'z gapdan gapga oson o'tadi.</span></p>
  </div>
  <div class="part"><h3>Kunlik eslatma</h3>
    <p class="tag">Har kuni belgilangan vaqtda «Bugungi tafakkur» xabari keladi.</p>
    <div class="row"><span>Eslatma</span><label class="sw"><input type="checkbox" id="ro" ${S.remOn?'checked':''}><i></i></label></div>
    <div class="row"><span>Vaqti</span><input type="time" id="rt" value="${pad(S.remH)}:${pad(S.remM)}"></div>
    <p class="tag" id="rnote">${NATIVE?'':'Eslatma faqat telefondagi ilovada ishlaydi.'}</p>
  </div>`;
  document.getElementById('sDark').onclick=()=>{S.theme='dark';saveS();applyS();showSettings();};
  document.getElementById('sLight').onclick=()=>{S.theme='light';saveS();applyS();showSettings();};
  const fs=document.getElementById('fs'); fs.oninput=()=>{S.font=+fs.value;document.getElementById('fv').textContent=S.font;saveS();applyS();};
  document.getElementById('sc').onchange=e=>{S.colors=e.target.checked;saveS();applyS();};
  const ro=document.getElementById('ro'), rt=document.getElementById('rt');
  const sync=()=>{ const [hh,mm]=rt.value.split(':').map(Number); S.remOn=ro.checked; S.remH=hh||0; S.remM=mm||0; saveS();
    if(NATIVE&&NATIVE.setReminder){ try{ NATIVE.setReminder(S.remOn,S.remH,S.remM);
      document.getElementById('rnote').textContent = S.remOn ? `Har kuni ${pad(S.remH)}:${pad(S.remM)} da eslatiladi.` : 'Eslatma o\'chirildi.'; }catch(e){} } };
  ro.onchange=sync; rt.onchange=sync;
}

// ---------- Ulashish kartochkasi ----------
function wrapText(c, text, x, y, maxW, lh){
  const words=text.split(' '); let line='', lines=[];
  for(const w of words){ const t=line?line+' '+w:w; if(c.measureText(t).width>maxW && line){ lines.push(line); line=w; } else line=t; }
  if(line) lines.push(line);
  lines.forEach((l,i)=>c.fillText(l,x,y+i*lh)); return y+lines.length*lh;
}
function shareCard(n){
  const L=BK.LESSONS[n], X=(BK.EXTRAS[n]||{}).share; if(!X) return;
  const W=1080,H=1350, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const c=cv.getContext('2d');
  const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#0b1020'); g.addColorStop(1,'#1b2445'); c.fillStyle=g; c.fillRect(0,0,W,H);
  for(let i=0;i<120;i++){ c.fillStyle='rgba(255,255,255,'+(0.15+((i*37)%50)/100)+')'; c.fillRect((i*389)%W,(i*577)%H,2,2); }
  c.strokeStyle='#d9b35b'; c.lineWidth=3; c.strokeRect(40,40,W-80,H-80);
  c.textAlign='center'; c.fillStyle='#d9b35b'; c.font='bold 60px sans-serif'; c.fillText('✦',W/2,150);
  c.font='bold 34px sans-serif'; c.fillText(`${n}-DARS · ${L.title.toUpperCase()}`,W/2,215);
  c.fillStyle='#f1d48c'; c.font='bold 54px sans-serif'; let y=wrapText(c,X.quote,W/2,360,W-200,72);
  c.fillStyle='#ffffff'; c.font='58px "Noto Naskh Arabic", serif'; c.direction='rtl'; y=wrapText(c,X.ar,W/2,y+110,W-180,100); c.direction='ltr';
  c.fillStyle='#c9cfe3'; c.font='36px sans-serif'; y=wrapText(c,X.mean,W/2,y+40,W-200,52);
  c.fillStyle='#d9b35b'; c.font='bold 40px sans-serif'; c.fillText('Koinot Kitobi',W/2,H-140);
  c.fillStyle='#9aa3c0'; c.font='30px sans-serif'; c.fillText(BK.title+' — Allohni tanitadigan fan',W/2,H-92);
  const url=cv.toDataURL('image/png'), text=`${X.quote}\n\n— Koinot Kitobi ilovasi, ${BK.title}, ${n}-dars`;
  if(NATIVE&&NATIVE.shareImage){ NATIVE.shareImage(url.split(',')[1], text); return; }
  cv.toBlob(b=>{ const f=new File([b],`koinot-${n}.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})) navigator.share({files:[f],text}).catch(()=>{});
    else { const a=document.createElement('a'); a.href=url; a.download=`koinot-${n}.png`; a.click(); } });
}

// ---------- Audio (muallif ovozi) ----------
let AUD=null;
function stopAudio(){ if(AUD){ try{ AUD.pause(); }catch(e){} AUD=null; } }
function setupAudio(n){
  const au=new Audio(AUDIO_BASE+BK.AUDIO[n]); au.preload='metadata'; AUD=au;
  const P=document.getElementById('apPlay'), Sk=document.getElementById('apSeek'), C=document.getElementById('apCur'), D=document.getElementById('apDur'), Rt=document.getElementById('apRate'), N=document.getElementById('apNote');
  const f=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'--:--';
  const key=BK.pre+'audpos-'+n, saved=store.get(key,0); let seeking=false;
  au.addEventListener('loadedmetadata',()=>{ D.textContent=f(au.duration); if(saved>5&&saved<au.duration-5){ au.currentTime=saved; } });
  au.addEventListener('timeupdate',()=>{ if(!seeking&&au.duration) Sk.value=au.currentTime/au.duration*1000; C.textContent=f(au.currentTime); if(Math.floor(au.currentTime)%5===0) store.set(key,au.currentTime); });
  au.addEventListener('play',()=>P.textContent='⏸'); au.addEventListener('pause',()=>P.textContent='▶');
  au.addEventListener('ended',()=>{ P.textContent='▶'; store.set(key,0); });
  au.addEventListener('waiting',()=>N.textContent='⏳ Yuklanmoqda…'); au.addEventListener('playing',()=>N.textContent='🎙 Muallif ovozi');
  au.addEventListener('error',()=>N.textContent="Audio yuklanmadi. Internetga ulanganingizni tekshiring.");
  P.onclick=()=>{ au.paused ? au.play().catch(()=>N.textContent="Audio yuklanmadi. Internetga ulanganingizni tekshiring.") : au.pause(); };
  Sk.oninput=()=>{ seeking=true; if(au.duration) C.textContent=f(Sk.value/1000*au.duration); };
  Sk.onchange=()=>{ if(au.duration) au.currentTime=Sk.value/1000*au.duration; seeking=false; };
  const rates=[1,1.25,1.5,0.75]; let ri=0; Rt.onclick=()=>{ ri=(ri+1)%rates.length; au.playbackRate=rates[ri]; Rt.textContent=rates[ri]+'×'; };
}

// ---------- Tinglash ----------
function lessonText(L){
  const tmp=document.createElement('div');
  tmp.innerHTML=L.parts.map(p=>p.h+'. '+p.html.replace(/<p class="ar">[\s\S]*?<\/p>/g,'').replace(/<table[\s\S]*?<\/table>/g,'').replace(/<div class="formula">[\s\S]*?<\/div>/g,'').replace(/<div class="arn">[\s\S]*?<\/div>/g,'')).join(' ');
  return tmp.textContent.replace(/\s+/g,' ').replace(/[«»"]/g,'').trim();
}
function stopSpeak(){ try{ if(NATIVE&&NATIVE.stopSpeak) NATIVE.stopSpeak(); }catch(e){} try{speechSynthesis.cancel()}catch(e){} }
function setupSpeak(L){
  const btn=document.getElementById('spk'), note=document.getElementById('spkNote');
  let speaking=false;
  const reset=()=>{ speaking=false; btn.textContent='▶ Tinglash'; };
  window.onSpeakEnd=reset;
  if(NATIVE && NATIVE.speak){
    btn.onclick=()=>{
      if(speaking){ stopSpeak(); reset(); return; }
      const lang=NATIVE.ttsLang();
      if(lang==='none'){ note.innerHTML="Telefonda ovoz tizimi (TTS) topilmadi. <a href='#' id='ttsSet'>Sozlamalarni ochish</a>"; document.getElementById('ttsSet').onclick=e=>{e.preventDefault();NATIVE.openTtsSettings();}; return; }
      NATIVE.speak(lessonText(L)); speaking=true; btn.textContent='■ To\'xtatish';
      if(lang==='uz') note.textContent='';
      else note.innerHTML=`Telefoningizda o'zbekcha ovoz topilmadi, shuning uchun ${lang==='tr'?'turkcha':lang==='ru'?'ruscha':'standart'} ovoz bilan o'qilmoqda va talaffuz to'g'ri chiqmasligi mumkin. <a href='#' id='ttsSet'>Ovoz sozlamalari</a>`;
      const ts=document.getElementById('ttsSet'); if(ts) ts.onclick=e=>{e.preventDefault();NATIVE.openTtsSettings();};
    };
    return;
  }
  if(!('speechSynthesis' in window)){ btn.disabled=true; note.textContent="Bu qurilmada ovoz funksiyasi yo'q."; return; }
  btn.onclick=()=>{
    if(speaking){ stopSpeak(); reset(); return; }
    const text=lessonText(L), voices=speechSynthesis.getVoices();
    const v=voices.find(x=>/^uz/i.test(x.lang))||voices.find(x=>/^tr/i.test(x.lang))||null;
    const chunks=text.match(/[^.!?]+[.!?]*/g)||[text]; let k=0; speaking=true; btn.textContent='■ To\'xtatish';
    const next=()=>{ if(!speaking||k>=chunks.length){reset();return;}
      const u=new SpeechSynthesisUtterance(chunks[k++]); if(v){u.voice=v;u.lang=v.lang}else{u.lang='uz-UZ'}
      u.rate=.95; u.onend=next; u.onerror=next; speechSynthesis.speak(u); };
    next();
  };
}

applyS(); route();

// ---------- Katta rasm ----------
function showMap(i){
  const s=BK.SECTIONS[i]; setTop('Katta rasm', true);
  let h=`<section class="hero" style="padding-top:22px"><p class="tag">Bo'lim xulosasi</p><h1>${s.t}</h1></section>
    <div class="part"><p>${BK.SECSUM[i]}</p></div><div class="part"><h3>Darslar va tayanch fikrlar</h3>`;
  for(const [n,t,name] of s.l) h+=`<div class="mapitem" onclick="location.hash='${BK.id}/dars-${n}'"><b>${n}. ${t}</b><span class="mapname">${name}</span><p>${BK.KEY[n]}</p></div>`;
  h+=`</div>`;
  if(BK.SECTIONS[i+1]) h+=`<button class="btn" onclick="location.hash='${BK.id}/xarita-${i+1}'">Keyingi bo'lim: ${BK.SECTIONS[i+1].t} →</button>`;
  app.innerHTML=h; if(S.colors) colorize(app); window.scrollTo(0,0);
}
// ---------- Lug'at ----------
function showGloss(){
  setTop("Lug'at", true);
  let h=`<section class="hero" style="padding-top:22px"><h1>Lug'at</h1><p>Kursda uchragan asosiy atamalar</p></section>
   <div class="part"><input id="glq" class="glq" placeholder="Atamani qidirish…"><div id="gll"></div></div>`;
  app.innerHTML=h;
  const draw=()=>{ const q=document.getElementById('glq').value.trim().toLowerCase();
    document.getElementById('gll').innerHTML=GLOSS.concat(BIO.GLOSS,KIM.GLOSS,AST.GLOSS,GEO.GLOSS).sort((x,y)=>x[0].localeCompare(y[0])).filter(g=>!q||g[0].toLowerCase().includes(q)||g[1].toLowerCase().includes(q))
      .map(g=>`<div class="glitem"><b>${g[0]}</b><p>${g[1]}</p></div>`).join('')||'<p class="hint">Topilmadi.</p>'; };
  document.getElementById('glq').oninput=draw; draw(); window.scrollTo(0,0);
}
