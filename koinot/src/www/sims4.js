// 21–30-darslar uchun tajribalar

// 21: Quyosh soati
SIMS.sundial = {
  title:"Tajriba: kun davomida soya qanday o'zgaradi?",
  html:`<canvas class="simcv" id="sdCv" style="height:230px"></canvas>
    <label class="simlbl">Vaqt: <b id="sdT">12:00</b></label><input type="range" id="sdS" min="360" max="1140" value="720" step="5">
    <div class="simread" id="sdR"></div>
    <p class="tag">Soddalashtirilgan model: bahor/kuz kuni, Toshkent kengligi (≈ 41°), peshin 12:30 deb olingan.</p>`,
  init(){
    const cv=document.getElementById('sdCv'); let {c,w,h}=setupCanvas(cv);
    const S=document.getElementById('sdS'), R=document.getElementById('sdR'), lat=41.3*Math.PI/180, noon=750;
    const draw=()=>{ const m=+S.value; document.getElementById('sdT').textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
      const H=(m-noon)/60*15*Math.PI/180; const alt=Math.asin(Math.cos(lat)*Math.cos(H));
      const az=Math.atan2(Math.sin(H), Math.cos(H)*Math.sin(lat)); // 0 = janub
      const stick=50, L= alt>0.02 ? stick/Math.tan(alt) : 999;
      const ratio=L/stick, noonRatio=Math.tan(lat);
      c.clearRect(0,0,w,h); const gx=w/2, gy=h-50;
      c.fillStyle=cssVar('--card'); c.fillRect(0,gy,w,50);
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('sharq',6,gy+40); c.fillText("g'arb",w-34,gy+40);
      if(alt>0){ const sx=gx+Math.sin(H)*(w/2-24), sy=gy-12-Math.sin(alt)*(gy-40);
        c.beginPath(); c.arc(sx, sy, 14, 0, 7); c.fillStyle='#f5b942'; c.fill();
        const dir = H>0 ? -1 : 1, Lp=Math.min(L, w/2-10);
        c.fillStyle='rgba(0,0,0,.45)'; c.fillRect(H>0?gx-Lp:gx, gy+2, Lp, 7); }
      c.fillStyle=cssVar('--gold'); c.fillRect(gx-3,gy-stick,6,stick);
      let msg='';
      if(alt<=0.02) msg='Quyosh ufqdan pastda — soya yo\'q, tun.';
      else { msg=`Soya tayoqdan <b>${ratio.toFixed(1)} barobar</b> uzun.`;
        if(Math.abs(m-noon)<10) msg+=' <b>Peshin:</b> soya eng qisqa.';
        else if(m>noon){ if(ratio>=noonRatio+2) msg+=' Hanafiy mazhabi bo\'yicha <b>asr vaqti</b> kirgan.'; else if(ratio>=noonRatio+1) msg+=' Aksar mazhablar bo\'yicha <b>asr vaqti</b> kirgan.'; else msg+=' Peshin vaqti.'; } }
      R.innerHTML=msg; };
    S.oninput=draw; draw(); simStop=null;
  }
};

// 22: Zaryadlar
SIMS.charges = {
  title:"Tajriba: zaryadlarni tanlang",
  html:`<div class="simbtns" id="chA"><button data-v="1" class="on">Chap: +</button><button data-v="-1">Chap: −</button></div>
    <div class="simbtns" id="chB" style="margin-top:6px"><button data-v="1">O'ng: +</button><button data-v="-1" class="on">O'ng: −</button></div>
    <canvas class="simcv" id="chCv" style="height:160px"></canvas><div class="simread" id="chR"></div>
    <button class="btn" id="chGo">↻ Qayta joylash</button>`,
  init(){
    const cv=document.getElementById('chCv'); let {c,w,h}=setupCanvas(cv);
    let qa=1, qb=-1, xa=w*0.3, xb=w*0.7, va=0, vb=0; const R=document.getElementById('chR');
    const reset=()=>{ xa=w*0.3; xb=w*0.7; va=0; vb=0; };
    pick('#chA',v=>{qa=+v;reset();}); pick('#chB',v=>{qb=+v;reset();}); document.getElementById('chGo').onclick=reset;
    loopAnim(dt=>{
      const d=Math.max(30,xb-xa), F=qa*qb*60000/(d*d);
      va-=F*dt; vb+=F*dt; xa+=va*dt*20; xb+=vb*dt*20;
      if(xb-xa<32){ xa=(xa+xb)/2-16; xb=xa+32; va=vb=0; }
      xa=Math.max(20,xa); xb=Math.min(w-20,xb);
      R.innerHTML = qa*qb>0 ? '<b>Bir xil zaryadlar itarishadi.</b>' : '<b>Har xil zaryadlar tortishadi.</b>';
      c.clearRect(0,0,w,h); [[xa,qa],[xb,qb]].forEach(([x,q])=>{ c.beginPath(); c.arc(x,h/2,16,0,7); c.fillStyle=q>0?'#e0605a':'#4a90d9'; c.fill();
        c.fillStyle='#fff'; c.font='bold 20px sans-serif'; c.textAlign='center'; c.fillText(q>0?'+':'−',x,h/2+7); c.textAlign='left'; });
    });
  }
};

// 23: Magnit va kompaslar
SIMS.magnet = {
  title:"Tajriba: magnitni suring — kompaslarga qarang",
  html:`<canvas class="simcv" id="mgCv" style="height:280px;touch-action:none"></canvas>
    <p class="tag">Magnitni barmoq bilan surib yurgizing. Har bir kompas mili magnit maydoni yo'nalishini ko'rsatadi.</p>`,
  init(){
    const cv=document.getElementById('mgCv'); let {c,w,h}=setupCanvas(cv);
    let mx=w/2, my=h/2;
    const mv=e=>{ const r=cv.getBoundingClientRect(); const p=e.touches?e.touches[0]:e; mx=p.clientX-r.left; my=p.clientY-r.top; };
    cv.addEventListener('pointerdown',e=>{ mv(e); cv.onpointermove=mv; }); cv.addEventListener('pointerup',()=>cv.onpointermove=null);
    loopAnim(()=>{
      c.clearRect(0,0,w,h);
      const N=[mx+30,my], S=[mx-30,my];
      for(let y=20;y<h;y+=36) for(let x=20;x<w;x+=36){
        let bx=0,by=0; [[N,1],[S,-1]].forEach(([p,s])=>{ const dx=x-p[0], dy=y-p[1], r=Math.max(12,Math.hypot(dx,dy)); bx+=s*dx/(r*r*r); by+=s*dy/(r*r*r); });
        const a=Math.atan2(by,bx); c.save(); c.translate(x,y); c.rotate(a);
        c.fillStyle='#e0605a'; c.beginPath(); c.moveTo(10,0); c.lineTo(0,-3); c.lineTo(0,3); c.fill();
        c.fillStyle=cssVar('--muted'); c.beginPath(); c.moveTo(-10,0); c.lineTo(0,-3); c.lineTo(0,3); c.fill(); c.restore(); }
      c.fillStyle='#e0605a'; c.fillRect(mx,my-12,36,24); c.fillStyle='#4a90d9'; c.fillRect(mx-36,my-12,36,24);
      c.fillStyle='#fff'; c.font='bold 14px sans-serif'; c.fillText('N',mx+12,my+5); c.fillText('S',mx-24,my+5);
    });
  }
};

// 24: Reaksiya tezligi
SIMS.reflex = {
  title:"Tajriba: reaksiya tezligingizni o'lchang",
  html:`<div id="rxBox" style="height:170px;border-radius:12px;display:grid;place-items:center;font-weight:700;font-size:1.1rem;cursor:pointer;user-select:none;background:var(--card2)">Boshlash uchun bosing</div>
    <div class="simread" id="rxR"></div>`,
  init(){
    const B=document.getElementById('rxBox'), R=document.getElementById('rxR'); let st='idle', t0=0, tm=null, best=null;
    B.onclick=()=>{
      if(st==='idle'||st==='done'){ st='wait'; B.style.background='#c0473f'; B.textContent='Kuting… yashil bo\'lganda bosing'; tm=setTimeout(()=>{ st='go'; t0=performance.now(); B.style.background='#2e8a57'; B.textContent='BOSING!'; }, 1200+Math.random()*2500); }
      else if(st==='wait'){ clearTimeout(tm); st='idle'; B.style.background='var(--card2)'; B.textContent='Erta bosdingiz! Qaytadan bosing'; }
      else if(st==='go'){ const ms=Math.round(performance.now()-t0); st='done'; best=best?Math.min(best,ms):ms; B.style.background='var(--card2)'; B.textContent=ms+' ms — yana bosing';
        R.innerHTML=`Natija: <b>${ms} ms</b> (eng yaxshisi ${best} ms). Shu vaqt ichida ko'z yashil rangni ko'rdi, signal miyaga bordi, miya qaror qildi va buyruq barmog'ingizga yetib keldi. Odatda bu 200–300 ms ni tashkil qiladi.`; }
    };
    simStop=()=>clearTimeout(tm);
  }
};

// 25: Kattalashtirish
SIMS.zoom = {
  title:"Tajriba: tomchidan yadrogacha kattalashtiring",
  html:`<canvas class="simcv" id="zmCv" style="height:240px"></canvas>
    <label class="simlbl">Kattalashtirish: <b id="zmL"></b></label><input type="range" id="zmS" min="0" max="4" value="0" step="1">
    <div class="simread" id="zmR"></div>`,
  init(){
    const cv=document.getElementById('zmCv'); let {c,w,h}=setupCanvas(cv);
    const L=[["Suv tomchisi","≈ 5 mm","Bir tomchida taxminan 1,7 × 10²¹ ta suv molekulasi bor."],
             ["Suv molekulalari","≈ 0,3 nm","Har bir molekula: 1 ta kislorod (qizil) va 2 ta vodorod (oq) atomi."],
             ["Kislorod atomi","≈ 0,1 nm","Atomning deyarli hammasi bo'shliq. Elektronlar «bulut» hosil qiladi."],
             ["Atom yadrosi","≈ 0,000003 nm","Yadro atomdan 100 000 marta kichik, lekin massaning 99,9% i shu yerda."],
             ["Proton va neytronlar","≈ 0,0000008 nm","Kislorod yadrosi: 8 ta proton (qizil) va 8 ta neytron (kulrang)."]];
    const S=document.getElementById('zmS'); let t=0, k=0;
    S.oninput=()=>{ k=+S.value; };
    loopAnim(dt=>{ t+=dt; const [n,sz,info]=L[k]; document.getElementById('zmL').textContent=n+' ('+sz+')'; document.getElementById('zmR').innerHTML=info;
      c.clearRect(0,0,w,h); const cx=w/2, cy=h/2;
      if(k===0){ c.fillStyle='#4a90d9'; c.beginPath(); c.moveTo(cx,cy-80); c.bezierCurveTo(cx+70,cy,cx+60,cy+80,cx,cy+80); c.bezierCurveTo(cx-60,cy+80,cx-70,cy,cx,cy-80); c.fill(); }
      if(k===1){ for(let i=0;i<7;i++){ const x=cx+Math.cos(i*0.9+t*.3)*80*(i%3/2+.3), y=cy+Math.sin(i*1.7+t*.3)*70*(i%2?0.9:0.5);
        c.fillStyle='#e0605a'; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); c.fillStyle='#eee'; c.beginPath(); c.arc(x+14,y+10,9,0,7); c.arc(x-14,y+10,9,0,7); c.fill(); } }
      if(k===2){ const g=c.createRadialGradient(cx,cy,2,cx,cy,100); g.addColorStop(0,'rgba(127,178,255,.9)'); g.addColorStop(1,'rgba(127,178,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,100,0,7); c.fill();
        c.fillStyle='#f5b942'; c.beginPath(); c.arc(cx,cy,2,0,7); c.fill(); c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('yadro shu nuqtada →',cx-120,cy-6); }
      if(k>=3){ const r=k===3?60:90; for(let i=0;i<16;i++){ const a=i*2.39, rr=r*Math.sqrt((i+.5)/16); c.fillStyle=i%2?'#888':'#e0605a'; c.beginPath(); c.arc(cx+Math.cos(a)*rr*0.8, cy+Math.sin(a)*rr*0.8, k===3?11:16, 0, 7); c.fill(); } }
    });
  }
};

// 26: Atom quruvchi
SIMS.atom = {
  title:"Tajriba: atom quruvchi",
  html:`<canvas class="simcv" id="atCv" style="height:260px"></canvas>
    <label class="simlbl">Protonlar soni: <b id="atN">6</b></label><input type="range" id="atS" min="1" max="18" value="6">
    <div class="simread" id="atR"></div>`,
  init(){
    const cv=document.getElementById('atCv'); let {c,w,h}=setupCanvas(cv);
    const E=[["H","Vodorod","Koinotdagi eng ko'p element, Quyoshning yoqilg'isi"],["He","Geliy","Inert gaz, hech narsa bilan reaksiyaga kirmaydi"],["Li","Litiy","Suv bilan shiddatli reaksiyaga kirishadi, telefon batareyalarida"],
      ["Be","Berilliy","Yengil va mustahkam metall"],["B","Bor","O'simliklar uchun muhim mikroelement"],["C","Uglerod","Hayotning asosi: barcha tirik to'qimalarda bor"],["N","Azot","Havoning 78% i"],["O","Kislorod","Nafas olishimiz uchun zarur, havoning 21% i"],
      ["F","Ftor","Tish pastasida, eng faol element"],["Ne","Neon","Inert gaz, reklama chiroqlarida"],["Na","Natriy","Osh tuzining tarkibida"],["Mg","Magniy","Bargdagi yashil xlorofill markazida"],["Al","Alyuminiy","Yengil metall, idish va samolyotlarda"],
      ["Si","Kremniy","Qum va kompyuter mikrosxemalarida"],["P","Fosfor","Suyak va DNK tarkibida"],["S","Oltingugurt","Oqsillar tarkibida"],["Cl","Xlor","Osh tuzining ikkinchi qismi"],["Ar","Argon","Inert gaz, havoning ≈ 1% i"]];
    const S=document.getElementById('atS'); let t=0;
    loopAnim(dt=>{ t+=dt; const n=+S.value, [sym,name,info]=E[n-1]; document.getElementById('atN').textContent=n;
      const sh=[Math.min(n,2), Math.min(Math.max(n-2,0),8), Math.max(n-10,0)];
      document.getElementById('atR').innerHTML=`<b>${sym} — ${name}</b>. ${info}. Qobiqlarda: ${sh.filter(x=>x).join(', ')} ta elektron.`+(sh[sh.filter(x=>x).length-1]===8||n===2?' Tashqi qobiq to\'la — shuning uchun u «tinch» element.':'');
      c.clearRect(0,0,w,h); const cx=w/2, cy=h/2;
      sh.forEach((k,i)=>{ if(!k) return; const r=40+i*38; c.strokeStyle=cssVar('--line'); c.beginPath(); c.arc(cx,cy,r,0,7); c.stroke();
        for(let j=0;j<k;j++){ const a=j/k*6.283+t*(0.8-i*0.2); c.fillStyle='#4a90d9'; c.beginPath(); c.arc(cx+Math.cos(a)*r, cy+Math.sin(a)*r, 5, 0, 7); c.fill(); } });
      c.fillStyle='#e0605a'; c.beginPath(); c.arc(cx,cy,18,0,7); c.fill(); c.fillStyle='#fff'; c.font='bold 15px sans-serif'; c.textAlign='center'; c.fillText(sym,cx,cy+5); c.textAlign='left';
    });
  }
};

// 27: Yulduz ustaxonasi
SIMS.star = {
  title:"Tajriba: ulkan yulduz ichida elementlar yasash",
  html:`<canvas class="simcv" id="stCv" style="height:260px"></canvas>
    <div class="simread" id="stR"></div><button class="btn" id="stGo">▶ Keyingi bosqich</button>`,
  init(){
    const cv=document.getElementById('stCv'); let {c,w,h}=setupCanvas(cv);
    const ST=[["H","#7fb2ff","Yosh yulduz: vodorod yonib, geliyga aylanmoqda."],["He","#f5d76e","Geliy uglerod va kislorodga aylanmoqda."],["C","#e8a33b","Uglerod neon va boshqa elementlarga aylanmoqda."],
      ["O","#e0705a","Kislorod kremniyga aylanmoqda."],["Si","#b05bd6","Kremniy temirga aylanmoqda."],["Fe","#888","Markazda temir to'plandi. Bu yerda birlashish to'xtaydi: temirdan energiya chiqmaydi."],["💥","#fff","O'ta yangi yulduz! Elementlar koinotga sochildi. Ulardan yangi yulduzlar, sayyoralar va… biz yig'ilamiz."]];
    let k=0, t=0, parts=[]; const R=document.getElementById('stR');
    document.getElementById('stGo').onclick=()=>{ k=(k+1)%ST.length; if(k===ST.length-1){ parts=[]; for(let i=0;i<120;i++){ const a=Math.random()*6.28, s=40+Math.random()*120; parts.push([w/2,h/2,Math.cos(a)*s,Math.sin(a)*s,ST[Math.floor(Math.random()*6)][1]]); } } };
    loopAnim(dt=>{ t+=dt; c.clearRect(0,0,w,h); const cx=w/2, cy=h/2; R.innerHTML=ST[k][2];
      if(k===ST.length-1){ parts.forEach(p=>{ p[0]+=p[2]*dt; p[1]+=p[3]*dt; c.fillStyle=p[4]; c.beginPath(); c.arc(p[0],p[1],3,0,7); c.fill(); }); return; }
      for(let i=0;i<=k;i++){ const r=110-i*16; c.fillStyle=ST[i][1]; c.globalAlpha=.85; c.beginPath(); c.arc(cx,cy,r+Math.sin(t*2+i)*2,0,7); c.fill(); }
      c.globalAlpha=1; c.font='bold 12px sans-serif'; c.fillStyle='#111'; c.textAlign='center';
      for(let i=0;i<=k;i++){ c.fillText(ST[i][0], cx, cy-110+i*16+12); } c.textAlign='left';
    });
  }
};

// 28: O'tmishga qarash
SIMS.lookback = {
  title:"Tajriba: osmonga qarab o'tmishni ko'ring",
  html:`<div class="simbtns" id="lbB"><button data-v="1.28">Oy</button><button data-v="500" class="on">Quyosh</button><button data-v="${4.24*31557600}">Proksima Sentavr</button><button data-v="${640*31557600}">Betelgeyze</button><button data-v="${2.5e6*31557600}">Andromeda</button></div>
    <div class="simread" id="lbR" style="margin-top:12px"></div>`,
  init(){
    const R=document.getElementById('lbR'), Y=new Date().getFullYear();
    const show=(s,name)=>{ let t;
      if(s<60) t=`${s} soniya oldin`; else if(s<3600) t=`${Math.floor(s/60)} daqiqa ${Math.round(s%60)} soniya oldin`;
      else { const yrs=s/31557600; t = yrs<1e4 ? `${yrs.toFixed(yrs<10?1:0)} yil oldin — taxminan ${Math.round(Y-yrs)}-yilda` : `${(yrs/1e6).toFixed(1)} million yil oldin`; }
      R.innerHTML=`Siz <b>${name}</b>ni hozirgi holatida emas, nur yo'lga chiqqan paytdagi holatida ko'ryapsiz: <b>${t}</b>.`+(s>3e13?' O\'shanda Yerda hali inson ham yo\'q edi.':''); };
    pick('#lbB',(v,b)=>show(+v,b.textContent)); show(500,'Quyosh'); simStop=null;
  }
};

// 29: Kengayayotgan koinot
SIMS.expand = {
  title:"Tajriba: koinot kengaymoqda — istalgan galaktikani «biz» deb tanlang",
  html:`<canvas class="simcv" id="exCv" style="height:260px"></canvas>
    <div class="simread" id="exR">Galaktikalardan birini bosing.</div><button class="btn" id="exGo">↻ Boshidan</button>`,
  init(){
    const cv=document.getElementById('exCv'); let {c,w,h}=setupCanvas(cv);
    let G=[], sel=0, s=1; const R=document.getElementById('exR');
    const reset=()=>{ G=[]; for(let i=0;i<26;i++) G.push([(Math.random()-.5)*0.9,(Math.random()-.5)*0.9]); s=0.35; sel=0; };
    reset(); document.getElementById('exGo').onclick=reset;
    cv.onclick=e=>{ const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; let best=0,bd=1e9;
      G.forEach((g,i)=>{ const d=Math.hypot(w/2+g[0]*w*s-x, h/2+g[1]*h*s-y); if(d<bd){bd=d;best=i;} }); sel=best; };
    loopAnim(dt=>{ if(s<1.1) s+=dt*0.04; c.clearRect(0,0,w,h); const me=G[sel];
      G.forEach((g,i)=>{ const x=w/2+g[0]*w*s, y=h/2+g[1]*h*s; const mx=w/2+me[0]*w*s, my=h/2+me[1]*h*s;
        if(i!==sel){ c.strokeStyle=cssVar('--line'); c.beginPath(); c.moveTo(mx,my); c.lineTo(x,y); c.stroke(); }
        c.beginPath(); c.ellipse(x,y,i===sel?8:6,i===sel?5:3.5,i,0,7); c.fillStyle=i===sel?'#f5b942':'#cfd6e6'; c.fill(); });
      R.innerHTML='Sariq — «biz». Qaysi galaktikani tanlasangiz ham, qolganlarining hammasi undan uzoqlashadi, uzoqdagilari esa tezroq. Chunki fazoning o\'zi kengaymoqda. Koinotda «markaz» yo\'q.';
    });
  }
};

// 30: Koinot sozlagichi
SIMS.tuning = {
  title:"Tajriba: koinot sozlagichi (soddalashtirilgan model)",
  html:`<label class="simlbl">Tortishish kuchi: <b id="tnG">100%</b></label><input type="range" id="tnGs" min="50" max="150" value="100" step="5">
    <label class="simlbl">Kuchli yadro kuchi: <b id="tnS">100%</b></label><input type="range" id="tnSs" min="90" max="110" value="100" step="1">
    <label class="simlbl">Koinotning kengayish tezligi: <b id="tnE">100%</b></label><input type="range" id="tnEs" min="80" max="120" value="100" step="2">
    <table class="tbl" id="tnT"></table>
    <p class="tag">Bu sifat jihatidan soddalashtirilgan model. Haqiqiy chegaralarni olimlar murakkab hisob-kitoblar bilan baholaydi va bu baholar haqida bahslar ham bor.</p>`,
  init(){
    const g=document.getElementById('tnGs'), s=document.getElementById('tnSs'), e=document.getElementById('tnEs'), T=document.getElementById('tnT');
    const ok='<span style="color:var(--ok)">✓ bor</span>', no='<span style="color:var(--bad)">✗ yo\'q</span>';
    const upd=()=>{ const G=+g.value, St=+s.value, Ex=+e.value;
      document.getElementById('tnG').textContent=G+'%'; document.getElementById('tnS').textContent=St+'%'; document.getElementById('tnE').textContent=Ex+'%';
      const galaxies = Ex>=94&&Ex<=106 && G>=70;
      const stars = galaxies && G>=70 && G<=130 && St>=96;
      const atoms = St>=96 && St<=104;
      const life = stars && atoms && G>=85 && G<=115 && St>=98 && St<=102 && Ex>=98 && Ex<=102;
      T.innerHTML=`<tr><th>Natija</th><th></th></tr>
        <tr><td>Galaktikalar yig'iladimi?</td><td>${galaxies?ok:no}</td></tr>
        <tr><td>Yulduzlar uzoq yonadimi?</td><td>${stars?ok:no}</td></tr>
        <tr><td>Uglerod va kislorod hosil bo'ladimi?</td><td>${atoms?ok:no}</td></tr>
        <tr><td><b>Hayot uchun sharoit</b></td><td>${life?ok:no}</td></tr>`; };
    [g,s,e].forEach(x=>x.oninput=upd); upd(); simStop=null;
  }
};
