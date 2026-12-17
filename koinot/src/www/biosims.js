// Biologiya kitobi tajribalari

// ---------- B1: Tirikmi? ----------
SIMS.life = {
  title:"Tajriba: tirikmi yoki yo'qmi? Belgilar bo'yicha tekshiring",
  html:`<div class="simbtns" id="lfP"></div>
    <table class="tbl" id="lfT" style="margin-top:10px"></table>
    <div class="simread" id="lfR"></div>`,
  init(){
    const SIGNS=["Hujayradan tuzilgan","Moddalar almashinuvi (oziqlanadi, energiya sarflaydi)","O'sadi","Ta'sirga javob beradi","Ko'payadi","Irsiy yozuvni avlodga o'tkazadi"];
    const IT={
      "Tosh":[0,0,0,0,0,0,"Hech bir belgi yo'q. Jonsiz."],
      "Olov":[0,1,1,0,1,0,"Yoqilg'i «yeydi», kattalashadi, uchqundan yangi olov chiqadi. Lekin hujayrasi va irsiy yozuvi yo'q. Jonsiz."],
      "Tuz kristali":[0,0,1,0,0,0,"Eritmada o'sadi, lekin bu shunchaki zarralarning yopishishi. Jonsiz."],
      "Robot":[0,1,0,1,0,0,"Elektr sarflaydi, to'siqni sezib buriladi. Lekin uni odam yasagan, o'zi o'smaydi va ko'paymaydi. Jonsiz."],
      "Virus":[0,0,0,0,1,1,"Irsiy yozuvi bor va ko'payadi, lekin faqat begona hujayra ichida. O'zi oziqlanmaydi. Chegarada!"],
      "Bakteriya":[1,1,1,1,1,1,"Barcha belgilar bor. Bitta hujayrali to'liq tirik mavjudot."],
      "Bug'doy doni":[1,1,1,1,1,1,"Hozir «uxlab» yotibdi, lekin nam tuproqda uyg'onadi. Hamma belgilar bor. Tirik."]
    };
    const P=document.getElementById('lfP'), T=document.getElementById('lfT'), R=document.getElementById('lfR');
    P.innerHTML=Object.keys(IT).map((k,i)=>`<button data-k="${k}" class="${i==0?'on':''}">${k}</button>`).join('');
    const show=k=>{ const v=IT[k];
      T.innerHTML=`<tr><th>Belgi</th><th>${k}</th></tr>`+SIGNS.map((s,i)=>`<tr><td>${s}</td><td style="text-align:center;font-size:1.1em">${v[i]?'✅':'—'}</td></tr>`).join('');
      const n=v.slice(0,6).reduce((a,b)=>a+b,0);
      R.innerHTML=`<b>${n} / 6 belgi.</b> ${v[6]}`; };
    P.querySelectorAll('button').forEach(b=>b.onclick=()=>{ P.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(b.dataset.k); });
    show("Tosh");
  }
};

// ---------- B2: Hujayra xaritasi ----------
SIMS.cell = {
  title:"Tajriba: hujayra qismlarini bosing",
  html:`<svg id="clSvg" viewBox="0 0 400 300" style="width:100%;display:block;background:var(--card2);border-radius:12px;margin:10px 0;cursor:pointer">
    <g data-k="mem"><ellipse cx="200" cy="150" rx="185" ry="135" fill="#2b5e4a" fill-opacity=".35" stroke="#7fd3a8" stroke-width="6"/></g>
    <g data-k="er"><path d="M120 95 q20 -20 40 0 t40 0 M115 112 q22 -20 45 0 t45 0 M118 210 q20 18 40 0 t40 0" fill="none" stroke="#c9a3e0" stroke-width="7" stroke-linecap="round"/></g>
    <g data-k="nuc"><circle cx="200" cy="150" r="48" fill="#5b4aa8" stroke="#b6a8ff" stroke-width="4"/><circle cx="212" cy="140" r="13" fill="#2d2266"/></g>
    <g data-k="mito"><g transform="translate(300 105) rotate(25)"><ellipse rx="34" ry="16" fill="#d9773a" stroke="#ffc08a" stroke-width="3"/><path d="M-24 0 q6 -10 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#ffc08a" stroke-width="2.5"/></g>
      <g transform="translate(95 200) rotate(-20)"><ellipse rx="30" ry="14" fill="#d9773a" stroke="#ffc08a" stroke-width="3"/><path d="M-20 0 q5 -9 10 0 t10 0 t10 0 t10 0" fill="none" stroke="#ffc08a" stroke-width="2.5"/></g></g>
    <g data-k="golgi"><path d="M275 190 q30 -15 55 5 M272 202 q32 -15 60 5 M270 214 q34 -15 64 5" fill="none" stroke="#e8c547" stroke-width="7" stroke-linecap="round"/></g>
    <g data-k="lys"><circle cx="150" cy="245" r="11" fill="#e05a7a"/><circle cx="250" cy="250" r="9" fill="#e05a7a"/></g>
    <g data-k="rib" fill="#ffffff"><circle cx="120" cy="85" r="3.5"/><circle cx="160" cy="80" r="3.5"/><circle cx="200" cy="88" r="3.5"/><circle cx="140" cy="125" r="3.5"/><circle cx="185" cy="122" r="3.5"/><circle cx="130" cy="222" r="3.5"/><circle cx="170" cy="225" r="3.5"/><circle cx="270" cy="150" r="3.5"/><circle cx="90" cy="150" r="3.5"/><circle cx="310" cy="160" r="3.5"/></g>
    </svg>
    <div class="simread" id="clR">Rasmdagi istalgan qismni bosing.</div>`,
  init(){
    const D={
      mem:["Membrana — darvozabon","Hujayrani o'rab turadi va nimani kiritish, nimani chiqarishni hal qiladi. Unda maxsus «eshiklar» — oqsil kanallar bor."],
      nuc:["Yadro — kutubxona","DNK kitobi shu yerda saqlanadi. Hujayraning barcha ko'rsatmalari shu kitobdan o'qiladi."],
      mito:["Mitoxondriya — elektr stansiyasi","Ovqat va kisloroddan hujayra ishlatadigan energiya «tangasi» — ATF ni ishlab chiqaradi. Yurak va mushak hujayralarida ular minglab."],
      rib:["Ribosomalar — zavodlar","DNKdan kelgan ko'rsatma bo'yicha aminokislotalarni ulab, oqsil yasaydi. Bitta hujayrada milliontagacha bor."],
      er:["Endoplazmatik to'r — sex","Yangi yasalgan oqsillarni ishlov berib, Goldjiga jo'natadigan naychalar tarmog'i."],
      golgi:["Goldji apparati — pochta","Tayyor mahsulotni saralaydi, qadoqlaydi va hujayraning kerakli joyiga yoki tashqariga jo'natadi."],
      lys:["Lizosoma — tozalash xizmati","Eskirgan qismlar va kirib kelgan mikroblarni parchalab, qayta ishlashga beradi."]
    };
    const R=document.getElementById('clR');
    document.querySelectorAll('#clSvg g[data-k]').forEach(g=>g.addEventListener('click',e=>{ e.stopPropagation();
      document.querySelectorAll('#clSvg g[data-k]').forEach(x=>x.style.opacity=.45); g.style.opacity=1;
      const [t,d]=D[g.dataset.k]; R.innerHTML=`<b>${t}.</b> ${d}`; }));
  }
};

// ---------- B3: Kodon o'qish ----------
SIMS.codon = {
  title:"Tajriba: gemoglobin genini o'qing",
  html:`<div class="simbtns" id="cdP"><button data-m="0" class="on">Sog'lom gen</button><button data-m="1">A → T mutatsiya</button><button data-m="2">«Jim» mutatsiya</button></div>
    <div id="cdS" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0;font-family:monospace"></div>
    <div class="simread" id="cdR"></div>`,
  init(){
    const AA={ATG:"Metionin (boshlash)",GTG:"Valin",CAT:"Gistidin",CAC:"Gistidin",CTG:"Leytsin",ACT:"Treonin",CCT:"Prolin",GAG:"Glutamat",AAG:"Lizin"};
    const SEQ=[["ATG","GTG","CAT","CTG","ACT","CCT","GAG","GAG","AAG"],
               ["ATG","GTG","CAT","CTG","ACT","CCT","GTG","GAG","AAG"],
               ["ATG","GTG","CAC","CTG","ACT","CCT","GAG","GAG","AAG"]];
    const S=document.getElementById('cdS'), R=document.getElementById('cdR');
    const MSG=["Bu inson gemoglobini (beta-globin) genining boshlanishi. Hujayra uni uchtadan o'qiydi va har bir kodonga mos aminokislotani zanjirga ulaydi.",
      "Yettinchi kodonda bitta harf o'zgardi: GAG → GTG. Endi glutamat o'rniga valin keladi. Uch milliard harfdan bittasi! Shu o'zgarish o'roqsimon hujayrali kamqonlikka sabab bo'ladi.",
      "Uchinchi kodonda harf o'zgardi: CAT → CAC. Lekin ikkala kodon ham gistidinni bildiradi. Oqsil o'zgarmadi — bunday mutatsiya «jim» deyiladi."];
    const ref=SEQ[0];
    const show=m=>{ S.innerHTML=SEQ[m].map((c,i)=>{ const ch=c!==ref[i];
      return `<div style="text-align:center;padding:6px 8px;border-radius:8px;background:var(--card2);border:1px solid ${ch?'#e0605a':'var(--line)'}"><div style="font-size:1.05em;letter-spacing:1px">${c.split('').map((x,j)=>x!==ref[i][j]?`<b style="color:#e0605a">${x}</b>`:x).join('')}</div><div style="font-family:system-ui;font-size:.72em;opacity:.85;color:${ch&&AA[c]!==AA[ref[i]]?'#e0605a':'inherit'}">${AA[c]}</div></div>`; }).join('');
      R.innerHTML=MSG[m]; };
    document.querySelectorAll('#cdP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#cdP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.m); });
    show(0);
  }
};

// ---------- B4: Ferment va harorat ----------
SIMS.enzyme = {
  title:"Tajriba: harorat fermentning ishiga qanday ta'sir qiladi?",
  html:`<canvas class="simcv" id="enCv" style="height:220px"></canvas>
    <label class="simlbl">Harorat: <b id="enT">37 °C</b></label><input type="range" id="enS" min="0" max="60" value="37" style="width:100%">
    <div class="simread" id="enR"></div>`,
  init(){
    const cv=document.getElementById('enCv'); let {c,w,h}=setupCanvas(cv);
    const act=T=> T<=37 ? Math.exp(-Math.pow((T-37)/16,2)) : (T<=41 ? 1-((T-37)/4)*0.25 : Math.max(0,0.75*Math.exp(-Math.pow((T-41)/3.5,2))));
    const S=document.getElementById('enS'), TT=document.getElementById('enT'), R=document.getElementById('enR');
    const draw=()=>{ const T=+S.value, x0=36, x1=w-12, y0=h-26, y1=14;
      c.clearRect(0,0,w,h); c.strokeStyle=cssVar('--line'); c.lineWidth=1;
      c.beginPath(); c.moveTo(x0,y1); c.lineTo(x0,y0); c.lineTo(x1,y0); c.stroke();
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif';
      for(let t=0;t<=60;t+=10){ const x=x0+t/60*(x1-x0); c.fillText(t+'°',x-8,y0+16); }
      c.save(); c.translate(12,(y0+y1)/2); c.rotate(-Math.PI/2); c.fillText('ish tezligi',-28,0); c.restore();
      c.strokeStyle=cssVar('--gold'); c.lineWidth=2.5; c.beginPath();
      for(let t=0;t<=60;t+=0.5){ const x=x0+t/60*(x1-x0), y=y0-act(t)*(y0-y1); t===0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
      const x=x0+T/60*(x1-x0), y=y0-act(T)*(y0-y1);
      c.fillStyle='#e0605a'; c.beginPath(); c.arc(x,y,6,0,7); c.fill();
      TT.textContent=T+' °C';
      const p=Math.round(act(T)*100);
      let m = T<20?"Sovuqda molekulalar sekin harakatlanadi va ferment sekin ishlaydi. Shakli buzilmagan: isitilsa, yana tiklanadi.":
              T<35?"Ferment ishlayapti, lekin to'liq kuchda emas.":
              T<=38?"Tana harorati — eng qulay sharoit. Ferment to'liq kuch bilan ishlaydi.":
              T<=41?"Isitma. Ferment hali ishlayapti, lekin oqsil shakli bo'shasha boshladi.":
              T<=45?"Xavfli zona! Oqsil shakli buzilmoqda (denaturatsiya). Ish keskin pasaydi.":
              "Oqsil shakli butunlay buzildi — xuddi qaynagan tuxum oqi kabi. Sovitilsa ham qaytib tiklanmaydi.";
      R.innerHTML=`Ish tezligi: <b>${p}%</b>. ${m}`; };
    S.oninput=draw; draw();
  }
};

// ---------- B5: Bo'linish ----------
SIMS.divide = {
  title:"Tajriba: bitta hujayradan butun tanagacha",
  html:`<canvas class="simcv" id="dvCv" style="height:230px"></canvas>
    <div class="simbtns"><button id="dv1">÷ Bo'linish</button><button id="dv10">+10 bo'linish</button><button id="dv0">↺ Boshidan</button></div>
    <div class="simread" id="dvR"></div>`,
  init(){
    const cv=document.getElementById('dvCv'); let {c,w,h}=setupCanvas(cv);
    let n=0;
    const fmt=v=>{ if(v<1e6) return v.toLocaleString('ru-RU').replace(/,/g,' ');
      const u=[[1e12,'trillion'],[1e9,'milliard'],[1e6,'million']]; for(const [k,s] of u) if(v>=k) return (v/k).toFixed(v/k<10?1:0).replace('.',',')+' '+s; };
    const NOTE=[[0,"Hayot bitta hujayradan boshlanadi."],[10,"O'nta bo'linish — mingdan ortiq hujayra."],[20,"Yigirmata bo'linish — milliondan ortiq."],[30,"O'ttizta — milliarddan ortiq."],[40,"Qirqta — trilliondan ortiq."],[45,"Tanadagi hujayralar soniga (≈ 37 trillion) yetdik!"],[46,"Endi tanadan ham oshdi. Sog'lom hujayralar shu yerda to'xtashni biladi."]];
    const draw=()=>{ c.clearRect(0,0,w,h); const N=Math.pow(2,n), show=Math.min(N,512);
      const cols=Math.ceil(Math.sqrt(show*w/h)), rows=Math.ceil(show/cols), s=Math.min((w-20)/cols,(h-20)/rows), r=Math.max(1.5,s*0.42);
      const ox=(w-cols*s)/2, oy=(h-rows*s)/2;
      c.fillStyle='#7fd3a8';
      for(let i=0;i<show;i++){ const x=ox+(i%cols+.5)*s, y=oy+(Math.floor(i/cols)+.5)*s; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
      if(N>512){ c.fillStyle='rgba(0,0,0,.55)'; c.fillRect(0,h/2-22,w,44); c.fillStyle='#fff'; c.font='bold 16px sans-serif'; c.textAlign='center'; c.fillText('… va yana '+fmt(N-512)+' ta',w/2,h/2+6); c.textAlign='left'; }
      let note=''; for(const [k,t] of NOTE) if(n>=k) note=t;
      document.getElementById('dvR').innerHTML=`Bo'linishlar: <b>${n}</b> · Hujayralar: <b>${fmt(N)}</b> (2<sup>${n}</sup>). ${note}`; };
    document.getElementById('dv1').onclick=()=>{ if(n<50){ n++; draw(); } };
    document.getElementById('dv10').onclick=()=>{ n=Math.min(50,n+10); draw(); };
    document.getElementById('dv0').onclick=()=>{ n=0; draw(); };
    draw();
  }
};

// ---------- B6: Fotosintez ----------
SIMS.photo = {
  title:"Tajriba: nur rangi va kuchi bargga qanday ta'sir qiladi?",
  html:`<div class="simbtns" id="phC"><button data-c="red" class="on">Qizil nur</button><button data-c="blue">Ko'k nur</button><button data-c="green">Yashil nur</button><button data-c="white">Quyosh (oq)</button></div>
    <canvas class="simcv" id="phCv" style="height:220px"></canvas>
    <label class="simlbl">Nur kuchi: <b id="phL">50%</b></label><input type="range" id="phS" min="0" max="100" value="50" style="width:100%">
    <label class="simlbl">Havodagi CO₂: <b id="phK">odatdagi</b></label><input type="range" id="phCO" min="1" max="3" value="1" step="1" style="width:100%">
    <div class="simread" id="phR"></div>`,
  init(){
    const cv=document.getElementById('phCv'); let {c,w,h}=setupCanvas(cv);
    const EFF={red:1,blue:0.9,green:0.25,white:0.85}, COL={red:'#ff5a4a',blue:'#4a8cff',green:'#5ad16a',white:'#fff4c8'};
    let col='red', bub=[], raf=0, acc=0, last=performance.now();
    const S=document.getElementById('phS'), K=document.getElementById('phCO');
    const rate=()=>{ const I=+S.value/100, co=+K.value; const sat=0.35*co; return EFF[col]*Math.min(I, sat)/Math.min(1,0.35*3)*1; };
    const txt=()=>{ document.getElementById('phL').textContent=S.value+'%'; document.getElementById('phK').textContent=['','odatdagi','2 barobar','3 barobar'][+K.value];
      const r=rate(), I=+S.value/100, lim = I>0.35*(+K.value) ? " Nur yetarli, endi <b>CO₂ yetishmayapti</b> — CO₂ ni oshirib ko'ring." : "";
      document.getElementById('phR').innerHTML=`Kislorod chiqishi: <b>${Math.round(r*100)}</b> birlik.`+(col==='green'?" Yashil nurni barg deyarli qaytaradi, shuning uchun ish sekin.":"")+lim; };
    const loop=ts=>{ const dt=Math.min(.05,(ts-last)/1000); last=ts; c.clearRect(0,0,w,h);
      const I=+S.value/100; c.globalAlpha=0.15+0.5*I; c.fillStyle=COL[col];
      for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(20+i*w/6,0); c.lineTo(50+i*w/6,0); c.lineTo(w/2+10,h/2); c.lineTo(w/2-10,h/2); c.fill(); }
      c.globalAlpha=1; c.fillStyle='#2f8f4e'; c.beginPath(); c.ellipse(w/2,h*0.62,w*0.28,h*0.2,-0.2,0,7); c.fill();
      c.strokeStyle='#1d5a33'; c.lineWidth=2; c.beginPath(); c.moveTo(w/2-w*0.26,h*0.68); c.lineTo(w/2+w*0.26,h*0.56); c.stroke();
      acc+=rate()*dt*12; while(acc>1){ acc--; bub.push({x:w/2+(Math.random()-.5)*w*0.4,y:h*0.6,v:30+Math.random()*30}); }
      c.fillStyle='rgba(200,230,255,.85)'; bub=bub.filter(b=>{ b.y-=b.v*dt; c.beginPath(); c.arc(b.x,b.y,3.5,0,7); c.fill(); return b.y>-5; });
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText('O₂ pufakchalari',10,h-10);
      raf=requestAnimationFrame(loop); };
    document.querySelectorAll('#phC button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#phC button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); col=b.dataset.c; txt(); });
    S.oninput=txt; K.oninput=txt; txt(); raf=requestAnimationFrame(loop);
    simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B7: Unish ----------
SIMS.sprout = {
  title:"Tajriba: urug'ni undiring",
  html:`<div class="simbtns" id="spT"><button data-k="w">💧 Suv</button><button data-k="t">🌡 Iliqlik</button><button data-k="a">💨 Havo</button></div>
    <canvas class="simcv" id="spCv" style="height:240px"></canvas>
    <label class="simlbl">Kun: <b id="spD">0</b></label><input type="range" id="spS" min="0" max="14" value="0" style="width:100%">
    <div class="simbtns"><button id="spR">↻ Tuvakni yonboshlatish</button></div>
    <div class="simread" id="spM"></div>`,
  init(){
    const cv=document.getElementById('spCv'); let {c,w,h}=setupCanvas(cv);
    const on={w:false,t:false,a:true}; let tilt=false;
    const S=document.getElementById('spS');
    const draw=()=>{ const d=+S.value, ok=on.w&&on.t&&on.a, g=ok?Math.max(0,d-2)/12:0;
      document.getElementById('spD').textContent=d;
      c.clearRect(0,0,w,h); const soil=h*0.45;
      c.fillStyle='#6b4a2b'; c.fillRect(0,soil,w,h-soil); if(on.w){ c.fillStyle='rgba(80,140,255,.18)'; c.fillRect(0,soil,w,h-soil); }
      const sx=w/2, sy=soil+40;
      c.fillStyle='#d9b35b'; c.beginPath(); c.ellipse(sx,sy,14,9,tilt?1.2:0,0,7); c.fill();
      if(g>0){ c.lineCap='round';
        const rootLen=g*(h-soil-50), shootLen=Math.min(1,g*1.2)*(soil+20);
        c.strokeStyle='#f3ead7'; c.lineWidth=3; c.beginPath(); c.moveTo(sx,sy);
        if(tilt){ c.quadraticCurveTo(sx+30,sy,sx+30,sy+Math.max(10,rootLen)); } else c.lineTo(sx,sy+rootLen); c.stroke();
        c.strokeStyle='#5ad16a'; c.lineWidth=4; c.beginPath(); c.moveTo(sx,sy);
        if(tilt){ c.quadraticCurveTo(sx-30,sy,sx-30,sy-shootLen); } else c.lineTo(sx,sy-shootLen); c.stroke();
        if(sy-shootLen<soil-10){ const tx=tilt?sx-30:sx, ty=sy-shootLen; c.fillStyle='#5ad16a';
          c.beginPath(); c.ellipse(tx-12,ty+4,12,5,-0.5,0,7); c.fill(); c.beginPath(); c.ellipse(tx+12,ty+4,12,5,0.5,0,7); c.fill(); } }
      const miss=[!on.w&&'suv',!on.t&&'iliqlik',!on.a&&'havo'].filter(Boolean);
      document.getElementById('spM').innerHTML = !ok ? `Urug' uyg'onmayapti: <b>${miss.join(', ')}</b> yetishmayapti. U kutishda davom etadi.` :
        d<=2 ? "Urug' suv ichib bo'rtmoqda, ichida fermentlar uyg'onmoqda." :
        g<0.4 ? "Birinchi bo'lib ildizcha chiqdi va pastga yo'l oldi."+(tilt?" Urug' yonboshlagan bo'lsa ham, ildiz pastga, poya yuqoriga buriladi.":"") :
        "Poya yorug'likka chiqib, birinchi barglarini yozdi. Endi o'simlik o'zini fotosintez bilan boqadi."; };
    document.querySelectorAll('#spT button').forEach(b=>{ b.classList.toggle('on',on[b.dataset.k]); b.onclick=()=>{ on[b.dataset.k]=!on[b.dataset.k]; b.classList.toggle('on',on[b.dataset.k]); draw(); }; });
    document.getElementById('spR').onclick=()=>{ tilt=!tilt; draw(); };
    S.oninput=draw; draw();
  }
};

// ---------- B8: Nasos va daraxt ----------
SIMS.xylem = {
  title:"Tajriba: so'ruvchi nasos va daraxt — suvni qancha baland ko'tarish mumkin?",
  html:`<canvas class="simcv" id="xyCv" style="height:260px"></canvas>
    <label class="simlbl">Balandlik: <b id="xyH">5 m</b></label><input type="range" id="xyS" min="1" max="130" value="5" style="width:100%">
    <div class="simread" id="xyR"></div>`,
  init(){
    const cv=document.getElementById('xyCv'); let {c,w,h}=setupCanvas(cv);
    const S=document.getElementById('xyS');
    const draw=()=>{ const H=+S.value, top=16, bot=h-24, sc=(bot-top)/130, y=v=>bot-v*sc;
      c.clearRect(0,0,w,h); c.fillStyle=cssVar('--muted'); c.font='11px sans-serif';
      for(let m=0;m<=130;m+=20){ c.fillText(m+' m',4,y(m)+4); c.strokeStyle=cssVar('--line'); c.beginPath(); c.moveTo(36,y(m)); c.lineTo(w-6,y(m)); c.stroke(); }
      // nasos
      const px=w*0.35, pw=14, pump=Math.min(H,10.3);
      c.strokeStyle='#9aa3c0'; c.strokeRect(px-pw/2,y(H),pw,y(0)-y(H));
      c.fillStyle='#4a8cff'; c.fillRect(px-pw/2+2,y(pump),pw-4,y(0)-y(pump));
      c.fillStyle=cssVar('--text'); c.fillText('Nasos',px-16,h-6);
      // daraxt
      const tx=w*0.72, tree=Math.min(H,120);
      c.fillStyle='#6b4a2b'; c.fillRect(tx-6,y(H),12,y(0)-y(H));
      c.fillStyle='#4a8cff'; c.fillRect(tx-2,y(tree),4,y(0)-y(tree));
      c.fillStyle='#2f8f4e'; c.beginPath(); c.arc(tx,y(H),16,0,7); c.fill();
      c.fillStyle=cssVar('--text'); c.fillText('Daraxt',tx-18,h-6);
      c.strokeStyle='#e0605a'; c.setLineDash([4,4]); c.beginPath(); c.moveTo(36,y(10.3)); c.lineTo(w-6,y(10.3)); c.stroke(); c.setLineDash([]);
      document.getElementById('xyH').textContent=H+' m';
      document.getElementById('xyR').innerHTML = H<=10 ? "Ikkalasi ham suvni yetkazdi." :
        H<=120 ? `Nasos <b>10,3 m</b> da to'xtadi: havo bosimi bundan yuqoriga itara olmaydi (qizil chiziq). Daraxt esa suvni tepadan tortadi va <b>${H} m</b> ga yetkazdi.` :
        "Bu balandlikda daraxt ham qiynaladi: olimlar hisobicha, eng baland daraxt chegarasi 120–130 m atrofida."; };
    S.oninput=draw; draw();
  }
};

// ---------- B9: Ari ko'zi ----------
SIMS.beeview = {
  title:"Tajriba: gulga inson va ari ko'zi bilan qarang",
  html:`<div class="simbtns" id="bvP"><button data-v="0" class="on">👁 Inson ko'zi</button><button data-v="1">🐝 Ari ko'zi (UB)</button></div>
    <svg id="bvSvg" viewBox="0 0 300 300" style="width:100%;max-width:340px;display:block;margin:10px auto;background:var(--card2);border-radius:12px"></svg>
    <div class="simread" id="bvR"></div>`,
  init(){
    const svg=document.getElementById('bvSvg'), R=document.getElementById('bvR');
    const draw=v=>{ let s=`<defs><radialGradient id="uvg"><stop offset="0" stop-color="#2a1a4a"/><stop offset=".45" stop-color="#3b2a6a"/><stop offset=".46" stop-color="#d8c8ff"/><stop offset="1" stop-color="#efe6ff"/></radialGradient></defs>`;
      for(let i=0;i<8;i++){ const a=i*45; s+=`<ellipse cx="150" cy="80" rx="32" ry="68" fill="${v?'url(#uvg)':'#f2c731'}" transform="rotate(${a} 150 150)" ${v?'':'stroke="#d9a81e"'}/>`;
        if(v) s+=`<line x1="150" y1="40" x2="150" y2="110" stroke="#2a1a4a" stroke-width="3" transform="rotate(${a} 150 150)"/>`; }
      s+=`<circle cx="150" cy="150" r="26" fill="${v?'#1a0f33':'#7a4a12'}"/>`;
      if(v) s+=`<text x="150" y="292" text-anchor="middle" font-size="12" fill="#d8c8ff">markazga qarab yo'l ko'rsatkichi — shira shu yerda</text>`;
      svg.innerHTML=s;
      R.innerHTML = v ? "Ari ultrabinafsha nurni ko'radi. Gulbarglar ichki qismi UB nurni yutadi va ari uchun qorong'i «nishon» hosil bo'ladi: chiziqlar shirani ko'rsatadi. Bu naqsh shaklda tasvirlandi: haqiqiy naqsh har bir gulda boshqacha." :
        "Inson ko'zi uchun gul bir tekis sariq. Hech qanday naqsh ko'rinmaydi."; };
    document.querySelectorAll('#bvP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#bvP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); draw(+b.dataset.v); });
    draw(0);
  }
};

// ---------- B10: Ari raqsi ----------
SIMS.waggle = {
  title:"Tajriba: gulzorni tanlang — ari qanday raqs tushadi?",
  html:`<canvas class="simcv" id="wgCv" style="height:260px"></canvas>
    <label class="simlbl">Gulzorning Quyoshga nisbatan burchagi: <b id="wgA">0°</b></label><input type="range" id="wgS" min="-150" max="150" value="40" step="10" style="width:100%">
    <label class="simlbl">Masofa: <b id="wgD">1 km</b></label><input type="range" id="wgM" min="0.2" max="4" value="1" step="0.2" style="width:100%">
    <div class="simread" id="wgR"></div>`,
  init(){
    const cv=document.getElementById('wgCv'); let {c,w,h}=setupCanvas(cv); let raf=0, t0=performance.now();
    const A=document.getElementById('wgS'), M=document.getElementById('wgM');
    const loop=ts=>{ const ang=+A.value*Math.PI/180, dist=+M.value, t=(ts-t0)/1000;
      c.clearRect(0,0,w,h); const mid=w/2;
      // chap: dala
      const fx=w*0.25, fy=h*0.72;
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText('Dala (yuqoridan)',8,16); c.fillText('Uya devori',mid+8,16);
      c.fillStyle='#f2c731'; c.beginPath(); c.arc(fx,30,12,0,7); c.fill(); c.fillText('Quyosh',fx+16,34);
      c.fillStyle='#8a6a3a'; c.fillRect(fx-8,fy-8,16,16);
      const r=Math.min(h*0.55, 30+dist*28), gx=fx+Math.sin(ang)*r, gy=fy-Math.cos(ang)*r;
      c.strokeStyle=cssVar('--line'); c.setLineDash([4,4]); c.beginPath(); c.moveTo(fx,fy); c.lineTo(fx,30); c.stroke(); c.setLineDash([]);
      c.strokeStyle=cssVar('--gold'); c.beginPath(); c.moveTo(fx,fy); c.lineTo(gx,gy); c.stroke();
      c.fillStyle='#e05a9a'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(gx+Math.cos(i*1.26)*7,gy+Math.sin(i*1.26)*7,4,0,7); c.fill(); }
      // o'ng: raqs
      c.strokeStyle=cssVar('--line'); c.strokeRect(mid+6,24,w-mid-12,h-32);
      const cx=mid+(w-mid)/2, cy=h/2+8, L=50;
      c.fillStyle=cssVar('--muted'); c.fillText('↑ yuqori = Quyosh',cx-50,40);
      const dx=Math.sin(ang), dy=-Math.cos(ang), per=1.2+dist*0.8, ph=(t%(per*2))/(per*2);
      c.strokeStyle='rgba(217,179,91,.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(cx-dx*L,cy-dy*L); c.lineTo(cx+dx*L,cy+dy*L); c.stroke();
      const nx=-dy, ny=dx;
      for(const sd of [1,-1]){ c.beginPath(); for(let i=0;i<=30;i++){ const q=i/30, x=cx+dx*L*Math.cos(Math.PI*q)+nx*sd*L*0.7*Math.sin(Math.PI*q), y=cy+dy*L*Math.cos(Math.PI*q)+ny*sd*L*0.7*Math.sin(Math.PI*q); i?c.lineTo(x,y):c.moveTo(x,y);} c.stroke(); }
      let bx,by; const side=ph<0.5?1:-1, p=(ph%0.5)*2;
      if(p<0.5){ const q=p*2, wig=Math.sin(q*70)*4; bx=cx-dx*L+dx*2*L*q+nx*wig; by=cy-dy*L+dy*2*L*q+ny*wig; }
      else { const q=(p-0.5)*2; bx=cx+dx*L*Math.cos(Math.PI*q)+nx*side*L*0.7*Math.sin(Math.PI*q); by=cy+dy*L*Math.cos(Math.PI*q)+ny*side*L*0.7*Math.sin(Math.PI*q); }
      c.fillStyle='#f2c731'; c.beginPath(); c.ellipse(bx,by,7,5,Math.atan2(dy,dx),0,7); c.fill(); c.fillStyle='#222'; c.fillRect(bx-2,by-2,4,4);
      c.lineWidth=1;
      document.getElementById('wgA').textContent=(+A.value>0?'o\'ngga ':+A.value<0?'chapga ':'')+Math.abs(+A.value)+'°';
      document.getElementById('wgD').textContent=dist.toFixed(1).replace('.',',')+' km';
      document.getElementById('wgR').innerHTML=`Ari devorda tik yuqoriga nisbatan <b>${Math.abs(+A.value)}°</b> ${+A.value>0?'o\'ngga':+A.value<0?'chapga':''} og'ib raqs tushadi. Silkinish taxminan <b>${dist.toFixed(1).replace('.',',')} soniya</b> davom etadi (sxema soddalashtirilgan).`;
      raf=requestAnimationFrame(loop); };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B11: Magnit kompas ----------
SIMS.magcompass = {
  title:"Tajriba: qush magnit maydonga qarab kenglikni qanday biladi?",
  html:`<canvas class="simcv" id="mcCv" style="height:250px"></canvas>
    <label class="simlbl">Kenglik: <b id="mcL">41° shimol (Toshkent)</b></label><input type="range" id="mcS" min="-80" max="80" value="41" step="1" style="width:100%">
    <div class="simread" id="mcR"></div>`,
  init(){
    const cv=document.getElementById('mcCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('mcS');
    const draw=()=>{ const lat=+S.value, inc=Math.atan(2*Math.tan(lat*Math.PI/180)); c.clearRect(0,0,w,h);
      const ex=w*0.3, ey=h/2, R=Math.min(w*0.22,h*0.38);
      c.fillStyle='#1f4f7a'; c.beginPath(); c.arc(ex,ey,R,0,7); c.fill();
      c.strokeStyle='rgba(255,255,255,.25)'; for(let k=1;k<=3;k++){ c.beginPath(); c.ellipse(ex+R*0.9*k/3*0,ey,R*0.35*k,R*1.05,0,0,7); }
      for(const s of [1,-1]) for(const k of [1.3,1.7,2.2]){ c.beginPath(); c.ellipse(ex+s*R*k*0.55,ey,R*k*0.55,R*k*0.75,0,0,7); c.stroke(); }
      const a=lat*Math.PI/180, bx=ex+Math.cos(a)*R, by=ey-Math.sin(a)*R;
      c.fillStyle='#f2c731'; c.beginPath(); c.arc(bx,by,5,0,7); c.fill();
      // zoom
      const zx=w*0.75, zy=h/2, zr=Math.min(w*0.2,h*0.38);
      c.strokeStyle=cssVar('--line'); c.beginPath(); c.arc(zx,zy,zr,0,7); c.stroke();
      c.fillStyle='#6b4a2b'; c.fillRect(zx-zr,zy+8,zr*2,4); c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('yer sathi',zx-zr+4,zy+26);
      c.fillText('shimol →',zx+zr-50,zy-zr+14);
      const d=lat>=0?1:-1, ang=-inc; c.strokeStyle='#e0605a'; c.lineWidth=3; c.beginPath();
      c.moveTo(zx-Math.cos(inc)*zr*0.8, zy-Math.sin(inc)*zr*0.8*-1*-1); c.lineTo(zx+Math.cos(inc)*zr*0.8, zy+Math.sin(inc)*zr*0.8); c.stroke(); c.lineWidth=1;
      c.fillStyle='#f2c731'; c.beginPath(); c.arc(zx,zy,6,0,7); c.fill();
      const deg=Math.round(Math.abs(inc*180/Math.PI));
      const nm = lat===41?' (Toshkent)':Math.abs(lat)<3?' (ekvator)':'';
      document.getElementById('mcL').textContent=Math.abs(lat)+'° '+(lat>0?'shimol':lat<0?'janub':'')+nm;
      document.getElementById('mcR').innerHTML=`Maydon chizig'i yer sathiga <b>${deg}°</b> burchak ostida ${lat>0?'pastga':lat<0?'yuqoriga':'parallel'} kiradi. `+
        (Math.abs(lat)<5?"Ekvatorda chiziq deyarli yotiq.":Math.abs(lat)>65?"Qutbga yaqin: chiziq deyarli tik. Qush «qutbga yaqinman» deb biladi.":"Qush shu burchakni sezib, qaysi kenglikda ekanini biladi.");
    };
    S.oninput=draw; draw();
  }
};

// ---------- B12: Tuya va odam ----------
SIMS.camel = {
  title:"Tajriba: issiq cho'lda suvsiz — tuya va odam (soddalashtirilgan model)",
  html:`<canvas class="simcv" id="cmCv" style="height:220px"></canvas>
    <label class="simlbl">Suvsiz kunlar: <b id="cmD">0</b></label><input type="range" id="cmS" min="0" max="10" value="0" step="0.5" style="width:100%">
    <div class="simread" id="cmR"></div>`,
  init(){
    const cv=document.getElementById('cmCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('cmS');
    const draw=()=>{ const d=+S.value, hu=Math.min(30,d*7), ca=Math.min(30,d*3);
      c.clearRect(0,0,w,h); const x0=110, x1=w-20, y=[60,140], max=30;
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif';
      for(const [i,nm,v,lim] of [[0,'🧍 Odam',hu,12],[1,'🐪 Tuya',ca,27]]){
        c.fillStyle=cssVar('--text'); c.font='15px sans-serif'; c.fillText(nm,10,y[i]+6);
        c.fillStyle=cssVar('--card'); c.fillRect(x0,y[i]-14,x1-x0,28);
        const col = v>=lim ? '#e0605a' : v>=lim*0.7 ? '#e0a03a' : '#3fb67a';
        c.fillStyle=col; c.fillRect(x0,y[i]-14,(x1-x0)*v/max,28);
        const lx=x0+(x1-x0)*lim/max; c.strokeStyle='#e0605a'; c.setLineDash([4,3]); c.beginPath(); c.moveTo(lx,y[i]-20); c.lineTo(lx,y[i]+20); c.stroke(); c.setLineDash([]);
        c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('xavfli chegara',lx-30,y[i]+32);
        c.fillStyle='#fff'; c.font='bold 12px sans-serif'; c.fillText(Math.round(v)+'%',x0+6,y[i]+5);
      }
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('Yo\'qotilgan tana suvi',x0,h-10);
      document.getElementById('cmD').textContent=d.toString().replace('.',',');
      document.getElementById('cmR').innerHTML = hu<12 ? "Ikkalasi ham chidamoqda." :
        ca<27 ? `Odam xavfli chegaradan o'tdi (≈12%). Tuya esa atigi <b>${Math.round(ca)}%</b> suv yo'qotdi: u terlamaydi, harorati ko'tarilishiga yo'l qo'yadi, buyragi va ichagi suvni tejaydi.` :
        "Tuya ham chegaraga yetdi, lekin bunga odamdan bir necha barobar ko'p vaqt ketdi. (Raqamlar issiq yoz sharoiti uchun taxminiy.)"; };
    S.oninput=draw; draw();
  }
};

// ---------- B13: Ekotizim ----------
SIMS.eco = {
  title:"Tajriba: o't, bug'u va bo'ri — muvozanatni kuzating",
  html:`<canvas class="simcv" id="ecCv" style="height:240px"></canvas>
    <div class="simbtns"><button id="ecW" class="on">🐺 Bo'rilar bor</button><button id="ecR">↺ Qaytadan</button></div>
    <div class="simread" id="ecT"></div>`,
  init(){
    const cv=document.getElementById('ecCv'); let {c,w,h}=setupCanvas(cv);
    let G,Dr,W,wolves,hist,raf=0,acc=0,last=performance.now();
    let off=0;
    const reset=()=>{ G=0.7; Dr=0.25; W=0.2; wolves=true; off=0; hist=[]; const b=document.getElementById('ecW'); b.classList.add('on'); b.textContent="🐺 Bo'rilar bor"; };
    const step=()=>{ const dt=0.05;
      const dG=0.5*G*(1-G)-G*Dr, dD=G*Dr-0.3*Dr-(wolves?2*Dr*W:0), dW=wolves?(Dr*W-0.2*W):-0.5*W;
      G=Math.max(0.01,G+dG*dt); Dr=Math.max(0.005,Dr+dD*dt); W=Math.max(0,W+dW*dt); if(!wolves) off++;
      hist.push([G,Dr,W]); if(hist.length>w-40) hist.shift(); };
    const draw=()=>{ c.clearRect(0,0,w,h); const x0=30,y0=h-20,y1=24;
      const cols=['#5ad16a','#d9a05b','#9aa3c0'], names=["O't","Bug'u","Bo'ri"], k2=[1,2,4];
      for(let k=0;k<3;k++){ c.strokeStyle=cols[k]; c.lineWidth=2; c.beginPath();
        hist.forEach((v,i)=>{ const x=x0+i, y=y0-Math.min(1,v[k]*k2[k])*(y0-y1); i?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke();
        c.fillStyle=cols[k]; c.font='12px sans-serif'; c.fillText(names[k],x0+6+k*60,16); }
      c.lineWidth=1; };
    const loop=ts=>{ acc+=Math.min(.1,(ts-last)/1000); last=ts; while(acc>0.02){ acc-=0.02; step(); }
      draw(); const T=document.getElementById('ecT');
      T.innerHTML = wolves ? "Bo'rilar bor: uch tur ham o'z o'lchovida turibdi, o't yeb bitirilmaydi." :
        off<250 ? "Bo'rilar yo'q: bug'ular tez ko'paymoqda, o't keskin kamaymoqda…" :
        "Yangi holat: bug'ular ko'p, o't esa avvalgidan ikki barobar kam. Daraxt nihollari ham yeb bitiriladi — tizim kambag'allashdi. Bo'rilarni qaytarib ko'ring.";
      raf=requestAnimationFrame(loop); };
    document.getElementById('ecW').onclick=e=>{ wolves=!wolves; e.target.classList.toggle('on',wolves); e.target.textContent=wolves?"🐺 Bo'rilar bor":"🚫 Bo'rilar olib tashlandi"; if(wolves&&W<0.05) W=0.08; };
    document.getElementById('ecR').onclick=reset;
    reset(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B14: Tana qavatlari ----------
SIMS.levels = {
  title:"Tajriba: tanani qavatma-qavat oching",
  html:`<div class="simbtns" id="lvP"><button data-i="0" class="on">Hujayra</button><button data-i="1">To'qima</button><button data-i="2">A'zo</button><button data-i="3">Tizim</button><button data-i="4">Tana</button></div>
    <div id="lvV" style="font-size:64px;text-align:center;margin:14px 0;line-height:1.2"></div>
    <div class="simread" id="lvR"></div>`,
  init(){
    const D=[["🔬","<b>Hujayra</b> — yurak mushagi hujayrasi. Uzunligi ≈ 0,1 mm. Ichida minglab mitoxondriya: u to'xtamay ishlashi uchun ko'p energiya kerak."],
      ["🧶","<b>To'qima</b> — yurak mushak to'qimasi. Hujayralar bir-biriga maxsus «tugmalar» bilan ulangan va elektr signali ulardan bir zumda o'tadi, shuning uchun hammasi birga qisqaradi."],
      ["🫀","<b>A'zo</b> — yurak. Unda mushak, nerv, biriktiruvchi va qoplovchi to'qimalar birga ishlaydi."],
      ["🩸","<b>Tizim</b> — qon aylanish tizimi: yurak, arteriyalar, venalar, kapillyarlar va qon. Uzunligi o'n minglab kilometr bo'lgan tomirlar tarmog'i."],
      ["🧍","<b>Tana</b> — o'nga yaqin tizim birgalikda: qon aylanish nafas bilan, nafas mushak bilan, mushak nerv bilan bog'liq. Birortasi to'xtasa, boshqalari ham ishlay olmaydi."]];
    const show=i=>{ document.getElementById('lvV').textContent=D[i][0]; document.getElementById('lvR').innerHTML=D[i][1]; };
    document.querySelectorAll('#lvP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#lvP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.i); });
    show(0);
  }
};

// ---------- B15: Teri termostati ----------
SIMS.skin = {
  title:"Tajriba: tashqi harorat o'zgarganda teri qanday javob beradi?",
  html:`<canvas class="simcv" id="skCv" style="height:200px"></canvas>
    <label class="simlbl">Tashqi harorat: <b id="skT">22 °C</b></label><input type="range" id="skS" min="-10" max="45" value="22" style="width:100%">
    <div class="simread" id="skR"></div>`,
  init(){
    const cv=document.getElementById('skCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('skS'); let raf=0,t=0,last=performance.now();
    const loop=ts=>{ t+=(ts-last)/1000; last=ts; const T=+S.value; c.clearRect(0,0,w,h);
      const hot=Math.max(0,(T-26)/19), cold=Math.max(0,(18-T)/28);
      c.fillStyle='#e8b89a'; c.fillRect(0,40,w,40); c.fillStyle='#d9907a'; c.fillRect(0,80,w,70); c.fillStyle='#f2dba0'; c.fillRect(0,150,w,h-150);
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('epidermis',6,56); c.fillText('derma',6,96); c.fillText("yog' qavati",6,166);
      const vw=4+hot*10-cold*3; c.strokeStyle='#c0392b'; c.lineWidth=Math.max(1.5,vw); c.beginPath(); c.moveTo(0,118); for(let x=0;x<=w;x+=10) c.lineTo(x,118+Math.sin(x/30)*6); c.stroke(); c.lineWidth=1;
      for(let i=0;i<5;i++){ const x=w*(i+0.5)/5; c.strokeStyle='#6a8ec9'; c.beginPath(); c.moveTo(x,140); c.lineTo(x,40); c.stroke();
        if(hot>0.05){ const ph=(t*1.5+i*0.37)%1; c.fillStyle='rgba(120,180,255,'+(1-ph)+')'; c.beginPath(); c.arc(x,40-ph*30*hot-2,3+hot*2,0,7); c.fill(); } }
      if(cold>0.3){ for(let i=0;i<14;i++){ const x=(i+0.5)*w/14; c.fillStyle='#e8b89a'; c.beginPath(); c.arc(x,40,3,0,7); c.fill(); } }
      document.getElementById('skT').textContent=T+' °C';
      document.getElementById('skR').innerHTML = T>=30 ? "Issiq! Teri tomirlari kengaydi (qon yuzaga yaqinlashib, issiqlikni chiqaradi) va ter bezlari ishladi: bug'langan ter tanani sovitadi." :
        T<=10 ? "Sovuq! Tomirlar toraydi — issiqlik ichkarida saqlanmoqda. Teri «g'oz terisi» bo'ldi, mushaklar titrashi mumkin." :
        "Qulay harorat: teri tomirlari o'rtacha, ter deyarli yo'q.";
      raf=requestAnimationFrame(loop); };
    S.oninput=()=>{}; raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B16: Naycha va tayoq ----------
SIMS.tube = {
  title:"Tajriba: bir xil materialdan yaxlit tayoq va naycha — qaysi biri mustahkam?",
  html:`<canvas class="simcv" id="tbCv" style="height:200px"></canvas>
    <label class="simlbl">Naycha ichining kengligi: <b id="tbL">0%</b></label><input type="range" id="tbS" min="0" max="90" value="0" step="5" style="width:100%">
    <div class="simread" id="tbR"></div>`,
  init(){
    const cv=document.getElementById('tbCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('tbS');
    const draw=()=>{ const k=+S.value/100, R0=40; // material maydoni bir xil: R^2 - r^2 = R0^2, r = k*R
      const R=R0/Math.sqrt(1-k*k), r=k*R, I=(Math.pow(R,4)-Math.pow(r,4))/Math.pow(R0,4);
      c.clearRect(0,0,w,h); const sc=Math.min(1,70/R);
      const cx1=w*0.25, cx2=w*0.7, cy=h/2;
      c.fillStyle='#e8dcc0'; c.beginPath(); c.arc(cx1,cy,R0*sc,0,7); c.fill();
      c.beginPath(); c.arc(cx2,cy,R*sc,0,7); c.fill(); c.fillStyle=cssVar('--card2'); c.beginPath(); c.arc(cx2,cy,r*sc,0,7); c.fill();
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText('Yaxlit tayoq',cx1-34,h-8); c.fillText('Naycha (suyak)',cx2-40,h-8);
      document.getElementById('tbL').textContent=Math.round(k*100)+'%';
      document.getElementById('tbR').innerHTML=`Material miqdori ikkalasida bir xil. Naychaning egilishga chidamliligi yaxlit tayoqnikidan <b>${I.toFixed(1).replace('.',',')} barobar</b> ko'p. `+(k>0.8?"Lekin juda yupqa devor yon zarbada ezilishi mumkin — suyak devori shuning uchun o'rtacha qalinlikda.":"Material markazdan chetga surilgani sari mustahkamlik oshadi.");
    };
    S.oninput=draw; draw();
  }
};

// ---------- B17: Bitseps richagi ----------
SIMS.lever = {
  title:"Tajriba: qo'lda yuk — bitseps qancha kuch sarflaydi?",
  html:`<canvas class="simcv" id="lvCv" style="height:200px"></canvas>
    <label class="simlbl">Qo'ldagi yuk: <b id="lvW">5 kg</b></label><input type="range" id="lvS" min="0" max="20" value="5" style="width:100%">
    <div class="simread" id="lvR2"></div>`,
  init(){
    const cv=document.getElementById('lvCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('lvS');
    const draw=()=>{ const m=+S.value, Fy=m*9.8, Fm=Fy*34/4; c.clearRect(0,0,w,h);
      const ex=60, ey=h*0.6, len=w-120;
      c.strokeStyle='#e8dcc0'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(ex,ey); c.lineTo(ex+len,ey); c.stroke();
      c.beginPath(); c.moveTo(ex,ey); c.lineTo(ex,ey-110); c.stroke(); c.lineWidth=1;
      c.fillStyle=cssVar('--gold'); c.beginPath(); c.arc(ex,ey,9,0,7); c.fill(); c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('tirsak',ex-16,ey+24);
      const mx=ex+len*4/34; c.strokeStyle='#e0605a'; c.lineWidth=Math.min(14,2+Fm/150); c.beginPath(); c.moveTo(mx,ey-6); c.lineTo(ex+6,ey-105); c.stroke(); c.lineWidth=1;
      c.fillStyle='#e0605a'; c.fillText('bitseps',mx+6,ey-50);
      c.fillStyle='#6a7590'; const bw=18+m*1.5; c.fillRect(ex+len-bw/2,ey+8,bw,bw*0.8); c.fillStyle='#fff'; c.fillText(m+' kg',ex+len-12,ey+8+bw*0.5);
      c.fillStyle=cssVar('--muted'); c.fillText('4 sm',ex+10,ey+40); c.fillText('34 sm',ex+len/2,ey+40);
      document.getElementById('lvW').textContent=m+' kg';
      document.getElementById('lvR2').innerHTML=`Yuk og'irligi: <b>${Math.round(Fy)} N</b>. Bitseps kuchi: <b>${Math.round(Fm)} N</b> — bu ${Math.round(Fm/9.8)} kg yukning og'irligiga teng (${(34/4).toFixed(1).replace('.',',')} barobar ko'p). Evaziga qo'l uchi mushakdan 8,5 barobar tez harakatlanadi.`; };
    S.oninput=draw; draw();
  }
};

// ---------- B18: Yurak ----------
SIMS.heart = {
  title:"Tajriba: yurak qancha ish qiladi?",
  html:`<canvas class="simcv" id="htCv" style="height:180px"></canvas>
    <label class="simlbl">Yurak urishi: <b id="htB">70</b> marta/daqiqa</label><input type="range" id="htS" min="40" max="180" value="70" style="width:100%">
    <div class="simread" id="htR"></div>`,
  init(){
    const cv=document.getElementById('htCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('htS'); let raf=0,t=0,last=performance.now(),trace=[];
    const loop=ts=>{ const dt=(ts-last)/1000; last=ts; const bpm=+S.value; t+=dt*bpm/60; c.clearRect(0,0,w,h);
      const ph=t%1, beat=ph<0.12?Math.sin(ph/0.12*Math.PI):0, sc=1+0.12*beat;
      c.save(); c.translate(70,h/2); c.scale(sc,sc); c.font='64px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('❤️',0,0); c.restore();
      let v=0; if(ph<0.04) v=-0.15; else if(ph<0.07) v=1; else if(ph<0.1) v=-0.35; else if(ph>0.3&&ph<0.45) v=0.25*Math.sin((ph-0.3)/0.15*Math.PI);
      trace.push(v); if(trace.length>w-150) trace.shift();
      c.strokeStyle='#3fb67a'; c.lineWidth=2; c.beginPath(); trace.forEach((y,i)=>{ const x=140+i, yy=h/2-y*55; i?c.lineTo(x,yy):c.moveTo(x,yy); }); c.stroke(); c.lineWidth=1;
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.textAlign='left'; c.fillText('EKG (sxema)',146,16);
      raf=requestAnimationFrame(loop); };
    const txt=()=>{ const b=+S.value, sv=b>120?0.1:0.07, perMin=b*sv, day=b*1440;
      document.getElementById('htB').textContent=b;
      document.getElementById('htR').innerHTML=`Daqiqasiga <b>${perMin.toFixed(1).replace('.',',')} litr</b> qon. Bir kunda <b>${day.toLocaleString('ru-RU')}</b> urish va <b>${Math.round(perMin*1440).toLocaleString('ru-RU')} litr</b> qon (shu tezlikda bo'lsa). `+(b<60?"Sportchilarda tinch holatda shunday sekin urish uchraydi.":b<=100?"Tinch holat uchun me'yor oralig'i.":"Jismoniy zo'riqishda yurak tezlashadi va har urishda ko'proq qon haydaydi."); };
    S.oninput=txt; txt(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B19: Sentrifuga ----------
SIMS.centrifuge = {
  title:"Tajriba: qonni sentrifugada aylantiring",
  html:`<canvas class="simcv" id="cfCv" style="height:240px"></canvas>
    <div class="simbtns"><button id="cfGo">⟳ Aylantirish</button><button id="cfR">↺ Qaytadan</button></div>
    <div class="simread" id="cfT">Probirkada yangi olingan qon. «Aylantirish»ni bosing.</div>`,
  init(){
    const cv=document.getElementById('cfCv'); let {c,w,h}=setupCanvas(cv); let p=0, run=false, raf=0, last=performance.now();
    const draw=()=>{ c.clearRect(0,0,w,h); const tx=w/2-20, ty=20, tw=40, th=h-50;
      const s=Math.min(1,p);
      const plasma=0.55*s, buffy=0.01*s;
      c.fillStyle='#9e1b1b'; c.fillRect(tx,ty,tw,th);
      if(s>0){ c.fillStyle='#f2d27a'; c.fillRect(tx,ty,tw,th*plasma); c.fillStyle='#f4f1ea'; c.fillRect(tx,ty+th*plasma,tw,Math.max(2,th*buffy)); c.fillStyle='#8b0f0f'; c.fillRect(tx,ty+th*(plasma+buffy),tw,th*(1-plasma-buffy)); }
      c.strokeStyle=cssVar('--muted'); c.strokeRect(tx,ty,tw,th);
      if(s>=1){ c.fillStyle=cssVar('--text'); c.font='12px sans-serif';
        c.fillText('Plazma ≈ 55%',tx+tw+12,ty+th*0.27); c.fillText('Oq qatlam <1%',tx+tw+12,ty+th*0.56+4); c.fillText('Eritrotsitlar ≈ 45%',tx+tw+12,ty+th*0.8); } };
    const loop=ts=>{ const dt=(ts-last)/1000; last=ts; if(run){ p+=dt*0.5; if(p>=1){ p=1; run=false;
        document.getElementById('cfT').innerHTML="Qon uch qavatga ajraldi. Eng og'ir — eritrotsitlar pastga cho'kdi. Ularning ulushi <b>gematokrit</b> deyiladi (erkaklarda ≈ 40–50%, ayollarda ≈ 36–46%). Yupqa oq qatlam — leykotsit va trombotsitlar."; } }
      draw(); raf=requestAnimationFrame(loop); };
    document.getElementById('cfGo').onclick=()=>{ if(p<1){ run=true; document.getElementById('cfT').textContent='Aylanmoqda…'; } };
    document.getElementById('cfR').onclick=()=>{ p=0; run=false; document.getElementById('cfT').textContent="Probirkada yangi olingan qon. «Aylantirish»ni bosing."; };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B20: Nafas ----------
SIMS.breath = {
  title:"Tajriba: tinch holat va yugurishda nafas",
  html:`<div class="simbtns" id="brP"><button data-m="0" class="on">🧘 Tinch</button><button data-m="1">🚶 Yurish</button><button data-m="2">🏃 Yugurish</button></div>
    <canvas class="simcv" id="brCv" style="height:180px"></canvas>
    <div class="simread" id="brR"></div>`,
  init(){
    const M=[[15,0.5,"Tinch holat"],[22,1.0,"Tez yurish"],[40,2.0,"Yugurish"]];
    const cv=document.getElementById('brCv'); let {c,w,h}=setupCanvas(cv); let m=0,raf=0,t=0,last=performance.now();
    const loop=ts=>{ const dt=(ts-last)/1000; last=ts; const [f,vt]=M[m]; t+=dt*f/60; c.clearRect(0,0,w,h);
      const s=0.5-0.5*Math.cos(t*2*Math.PI), sc=0.75+0.25*s*Math.min(1,vt/1.2+0.4);
      for(const sd of [-1,1]){ c.save(); c.translate(w/2+sd*42,h/2+10); c.scale(sc,sc); c.fillStyle='#e58a9a'; c.beginPath(); c.ellipse(0,0,36,58,sd*0.15,0,7); c.fill(); c.restore(); }
      c.strokeStyle='#e8dcc0'; c.lineWidth=6; c.beginPath(); c.moveTo(w/2,8); c.lineTo(w/2,h/2-30); c.stroke(); c.lineWidth=1;
      c.strokeStyle='#d9a05b'; c.lineWidth=4; c.beginPath(); c.moveTo(w/2-90,h-14+(-s*10)); c.quadraticCurveTo(w/2,h-40-s*0,w/2+90,h-14+(-s*10)); c.stroke(); c.lineWidth=1;
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('diafragma',w/2+96,h-12);
      raf=requestAnimationFrame(loop); };
    const txt=()=>{ const [f,vt,nm]=M[m], V=f*vt, O2=V*0.05;
      document.getElementById('brR').innerHTML=`<b>${nm}:</b> daqiqasiga ${f} marta × ${vt.toString().replace('.',',')} litr = <b>${V} litr</b> havo. Undan taxminan <b>${O2.toFixed(2).replace('.',',')} litr</b> kislorod qonga o'tadi (kirishda 21%, chiqishda ≈ 16%). `+(m==2?"Mushaklar ko'p kislorod so'raydi, qondagi CO₂ ortadi va nafas markazi nafasni keskin tezlashtiradi.":""); };
    document.querySelectorAll('#brP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#brP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); m=+b.dataset.m; txt(); });
    txt(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B21: Ovqat safari ----------
SIMS.digest = {
  title:"Tajriba: ovqatning tanadagi safari",
  html:`<canvas class="simcv" id="dgCv" style="height:230px"></canvas>
    <label class="simlbl">Ovqatdan keyin o'tgan vaqt: <b id="dgT">0 soat</b></label><input type="range" id="dgS" min="0" max="48" value="0" step="0.5" style="width:100%">
    <div class="simread" id="dgR"></div>`,
  init(){
    const cv=document.getElementById('dgCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('dgS');
    const ST=[[0,0.05,"Og'iz","Tishlar maydalaydi, so'lak kraxmalni parchalay boshlaydi."],[0.05,3,"Oshqozon","Kislota mikroblarni o'ldiradi, oqsillar parchalanmoqda. Ovqat bo'tqaga aylandi."],[3,8,"Ingichka ichak","Jigar o't suyuqligini, oshqozon osti bezi fermentlarini quydi. Oziq moddalar qonga so'rilmoqda."],[8,40,"Yo'g'on ichak","Suv qayta so'rilmoqda, bakteriyalar tolalarni qayta ishlamoqda."],[40,99,"Chiqish","Hazm bo'lmagan qoldiq tanadan chiqdi. Safar tugadi."]];
    const draw=()=>{ const t=+S.value; c.clearRect(0,0,w,h);
      const pts=[[w*0.5,10],[w*0.5,50],[w*0.62,70],[w*0.55,95],[w*0.35,105],[w*0.65,120],[w*0.35,135],[w*0.65,150],[w*0.4,165],[w*0.2,165],[w*0.2,110],[w*0.8,110],[w*0.8,190],[w*0.5,215]];
      c.strokeStyle='#d98a7a'; c.lineWidth=10; c.lineJoin='round'; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke(); c.lineWidth=1;
      let k=ST.findIndex(s=>t>=s[0]&&t<s[1]); if(k<0) k=4; const [a,b,nm,txt]=ST[k];
      const frac=[0,0.08,0.3,0.65,1][k]+Math.min(1,(t-a)/(b-a||1))*([0.08,0.3,0.65,1,1][k]-[0,0.08,0.3,0.65,1][k]);
      let L=0; const seg=[]; for(let i=1;i<pts.length;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d; }
      let r=frac*L, i=0; while(i<seg.length-1&&r>seg[i]){ r-=seg[i]; i++; } const q=Math.min(1,r/seg[i]);
      const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*q, y=pts[i][1]+(pts[i+1][1]-pts[i][1])*q;
      c.fillStyle='#f2c731'; c.beginPath(); c.arc(x,y,7,0,7); c.fill();
      document.getElementById('dgT').textContent=t.toString().replace('.',',')+' soat';
      document.getElementById('dgR').innerHTML=`<b>${nm}.</b> ${txt}`; };
    S.oninput=draw; draw();
  }
};

// ---------- B22: Buyrak ----------
SIMS.kidney = {
  title:"Tajriba: ichgan suv va buyrak javobi",
  html:`<div id="kdBox" style="display:flex;gap:14px;align-items:center;margin:12px 0"><div id="kdCup" style="width:70px;height:110px;border-radius:0 0 14px 14px;border:2px solid var(--line);position:relative;overflow:hidden"><div id="kdFill" style="position:absolute;bottom:0;left:0;right:0"></div></div><div id="kdTxt" style="flex:1"></div></div>
    <label class="simlbl">Bir kunda ichilgan suyuqlik: <b id="kdL">2 litr</b></label><input type="range" id="kdS" min="0.5" max="4" value="2" step="0.25" style="width:100%">
    <div class="simread" id="kdR"></div>`,
  init(){
    const S=document.getElementById('kdS');
    const draw=()=>{ const v=+S.value, urine=Math.max(0.4,v-0.9), col = urine<0.8?'#c98a1a':urine<1.3?'#e3b23c':urine<2?'#efd77a':'#f4eec2';
      const f=document.getElementById('kdFill'); f.style.height=Math.min(100,urine/3.2*100)+'%'; f.style.background=col;
      document.getElementById('kdL').textContent=v.toString().replace('.',',')+' litr';
      document.getElementById('kdTxt').innerHTML=`Filtrlangan: <b>≈ 180 l</b><br>Qayta so'rilgan: <b>≈ ${(180-urine).toFixed(1).replace('.',',')} l</b><br>Siydik: <b>≈ ${urine.toFixed(1).replace('.',',')} l</b>`;
      document.getElementById('kdR').innerHTML = urine<0.8 ? "Suv kam: buyrak suvni tejayapti, siydik quyuq va to'q rangli. Tana chanqoq signalini bermoqda." :
        urine<2 ? "Me'yor: siydik och sariq rangda. Buyrak suv va tuz muvozanatini ushlab turibdi." :
        "Ko'p suv: buyrak ortiqchasini chiqarib, siydikni suyultirdi. (Raqamlar soddalashtirilgan; ter va nafas bilan ham suv chiqadi.)"; };
    S.oninput=draw; draw();
  }
};

// ---------- B23: Qon qandi ----------
SIMS.glucose = {
  title:"Tajriba: ovqatdan keyin qon qandi va insulin",
  html:`<canvas class="simcv" id="glCv" style="height:220px"></canvas>
    <div class="simbtns"><button id="glEat">🍞 Ovqat yeyish</button><button id="glDb">💉 Insulin ishlaydi</button><button id="glR">↺</button></div>
    <div class="simread" id="glT"></div>`,
  init(){
    const cv=document.getElementById('glCv'); let {c,w,h}=setupCanvas(cv);
    let G,I,gut,ok,hist,raf=0,acc=0,last=performance.now();
    const reset=()=>{ G=5; I=1; gut=0; hist=[]; };
    ok=true; reset();
    const step=()=>{ const dt=0.05; const absorb=gut*0.25; gut-=absorb*dt*1.0;
      const target=ok?1+Math.max(0,(G-5))*1.6:0.15; I+=(target-I)*dt*0.9;
      G+= (absorb*dt*1.2) - (G>3?(I*0.09*(G-3.5))*dt:0) - (ok?0:0.004*dt*G) + (G<4.2? (4.6-G)*0.2*dt:0);
      hist.push([G,I]); if(hist.length>w-50) hist.shift(); };
    const draw=()=>{ c.clearRect(0,0,w,h); const x0=36,y0=h-20,y1=12, gy=v=>y0-(v/16)*(y0-y1);
      c.fillStyle='rgba(63,182,122,.15)'; c.fillRect(x0,gy(5.5),w-x0,gy(3.9)-gy(5.5));
      c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; for(const v of [4,8,12,16]) c.fillText(v,8,gy(v)+3);
      c.fillText('mmol/l',4,y1+2);
      c.strokeStyle='#e0605a'; c.lineWidth=2; c.beginPath(); hist.forEach((v,i)=>{ const y=gy(v[0]); i?c.lineTo(x0+i,y):c.moveTo(x0+i,y); }); c.stroke();
      c.strokeStyle='#4a8cff'; c.beginPath(); hist.forEach((v,i)=>{ const y=y0-(v[1]/10)*(y0-y1); i?c.lineTo(x0+i,y):c.moveTo(x0+i,y); }); c.stroke(); c.lineWidth=1;
      c.fillStyle='#e0605a'; c.fillText('qon qandi',x0+8,y1+12); c.fillStyle='#4a8cff'; c.fillText('insulin',x0+70,y1+12); c.fillStyle='#3fb67a'; c.fillText('me\'yor oralig\'i',x0+120,y1+12); };
    const loop=ts=>{ acc+=Math.min(.1,(ts-last)/1000); last=ts; while(acc>0.03){ acc-=0.03; step(); } draw();
      document.getElementById('glT').innerHTML = !ok ? (G>9?"<b>Insulin ishlamayapti:</b> qand hujayralarga kira olmayapti va qonda to'planmoqda — qandli diabetning mohiyati shu.":"Insulin o'chirildi. Endi ovqat yeb ko'ring.") :
        (G>7?"Ovqatdan keyin qand ko'tarildi — oshqozon osti bezi insulin chiqarmoqda (ko'k chiziq).":"Qand me'yor oralig'ida. Insulin uni hujayralarga joylab, muvozanatni tikladi.");
      raf=requestAnimationFrame(loop); };
    document.getElementById('glEat').onclick=()=>{ gut+=12; };
    document.getElementById('glDb').onclick=e=>{ ok=!ok; e.target.textContent=ok?'💉 Insulin ishlaydi':'⛔ Insulin ishlamaydi'; e.target.classList.toggle('on',!ok); };
    document.getElementById('glR').onclick=()=>{ reset(); };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B24: Xotira ----------
SIMS.memory = {
  title:"Tajriba: qisqa muddatli xotirangizni sinang",
  html:`<div id="mmShow" style="font-size:2rem;letter-spacing:6px;text-align:center;min-height:56px;margin:12px 0;font-family:monospace"></div>
    <input id="mmIn" inputmode="numeric" autocomplete="off" placeholder="Raqamlarni shu yerga yozing" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:var(--text);font-size:1.1rem;display:none">
    <div class="simbtns" style="margin-top:8px"><button id="mmGo">▶ Boshlash</button><button id="mmOk" style="display:none">✓ Tekshirish</button></div>
    <div class="simread" id="mmR">Ekranda raqamlar 3 soniya ko'rinadi. Keyin ularni yozing. Har to'g'ri javobda raqam bittaga ko'payadi.</div>`,
  init(){
    let n=4, cur='', tm=null; const Sh=document.getElementById('mmShow'), In=document.getElementById('mmIn'), Go=document.getElementById('mmGo'), Ok=document.getElementById('mmOk'), R=document.getElementById('mmR');
    const start=()=>{ cur=Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); Sh.textContent=cur; In.style.display='none'; Ok.style.display='none'; Go.style.display='none';
      tm=setTimeout(()=>{ Sh.textContent='• '.repeat(n).trim(); In.value=''; In.style.display='block'; Ok.style.display='block'; In.focus(); }, 3000); };
    Go.onclick=start;
    Ok.onclick=()=>{ const good=In.value.replace(/\D/g,'')===cur; Sh.textContent=cur;
      if(good){ R.innerHTML=`✅ To'g'ri! <b>${n}</b> ta raqamni esladingiz. Endi ${n+1} ta.`; n++; } else { R.innerHTML=`Natija: <b>${n-1}</b> ta raqam. Ko'pchilik odamlar bir qarashda 5–9 ta raqamni eslab qoladi. Raqamlarni guruhlab (masalan, 3-3-2) eslab ko'ring — miya guruhlarni osonroq saqlaydi.`; n=4; }
      In.style.display='none'; Ok.style.display='none'; Go.style.display='block'; Go.textContent='▶ Keyingisi'; };
    simStop=()=>clearTimeout(tm);
  }
};

// ---------- B25: Illyuziya ----------
SIMS.illusion = {
  title:"Tajriba: qaysi chiziq uzunroq?",
  html:`<svg id="ilSvg" viewBox="0 0 320 180" style="width:100%;display:block;background:var(--card2);border-radius:12px;margin:10px 0"></svg>
    <div class="simbtns"><button id="ilA">Yuqoridagi uzun</button><button id="ilB">Pastdagi uzun</button><button id="ilC">Teng</button></div>
    <div class="simread" id="ilR">Ikki gorizontal chiziqni solishtiring va javob bering.</div>`,
  init(){
    const S=document.getElementById('ilSvg'); let show=false;
    const draw=()=>{ const L=60,Rr=260, st='stroke="#f1d48c" stroke-width="4" stroke-linecap="round"';
      let s=`<line x1="${L}" y1="55" x2="${Rr}" y2="55" ${st}/><line x1="${L}" y1="55" x2="${L+22}" y2="35" ${st}/><line x1="${L}" y1="55" x2="${L+22}" y2="75" ${st}/><line x1="${Rr}" y1="55" x2="${Rr-22}" y2="35" ${st}/><line x1="${Rr}" y1="55" x2="${Rr-22}" y2="75" ${st}/>`;
      s+=`<line x1="${L}" y1="135" x2="${Rr}" y2="135" ${st}/><line x1="${L}" y1="135" x2="${L-22}" y2="115" ${st}/><line x1="${L}" y1="135" x2="${L-22}" y2="155" ${st}/><line x1="${Rr}" y1="135" x2="${Rr+22}" y2="115" ${st}/><line x1="${Rr}" y1="135" x2="${Rr+22}" y2="155" ${st}/>`;
      if(show) s+=`<line x1="${L}" y1="20" x2="${L}" y2="170" stroke="#e0605a" stroke-dasharray="4 4"/><line x1="${Rr}" y1="20" x2="${Rr}" y2="170" stroke="#e0605a" stroke-dasharray="4 4"/>`;
      S.innerHTML=s; };
    const ans=k=>{ show=true; draw(); document.getElementById('ilR').innerHTML=(k==='C'?"✅ To'g'ri! ":"Ko'pchilik shunday deydi, lekin… ")+"Ikkala chiziq <b>aynan bir xil</b> uzunlikda (qizil chiziqlar bilan tekshiring). Uchlaridagi «qanotlar» miyani chalg'itadi: u chiziqlarni uzoq-yaqinlik belgisi deb talqin qiladi. Bu Myuller-Layer illyuziyasi (1889)."; };
    document.getElementById('ilA').onclick=()=>ans('A'); document.getElementById('ilB').onclick=()=>ans('B'); document.getElementById('ilC').onclick=()=>ans('C');
    draw();
  }
};

// ---------- B26: Homila ----------
SIMS.fetus = {
  title:"Tajriba: haftama-hafta o'sish",
  html:`<div id="ftV" style="text-align:center;margin:12px 0"><div id="ftC" style="display:inline-block;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffd6c9,#e8a08f);transition:all .3s"></div></div>
    <label class="simlbl">Hafta: <b id="ftW">8</b></label><input type="range" id="ftS" min="4" max="40" value="8" style="width:100%">
    <div class="simread" id="ftR"></div>`,
  init(){
    const D=[[4,"≈ 2 mm (ko'knor donidek)","","Embrion bachadon devoriga joylashdi, nerv naychasi shakllanmoqda."],[6,"≈ 5 mm (guruch donidek)","","Yurak ura boshladi — UZIda ko'rish mumkin."],[8,"≈ 1,6 sm (malinadek)","≈ 1 g","Barcha asosiy a'zolarning asosi tayyor bo'lmoqda, qo'l-oyoq kurtaklari bor."],[10,"≈ 3 sm (uzum donasidek)","≈ 4 g","Embrion davri tugadi — endi u homila. Barmoqlar ajraldi."],[12,"≈ 5–6 sm (limondek)","≈ 15 g","Reflekslar paydo bo'ldi: barmoqlarini qisadi."],[16,"≈ 11–12 sm (avokadodek)","≈ 100 g","Barmoq izlari shakllanmoqda."],[20,"≈ 25 sm (bananday, boshdan tovongacha)","≈ 300 g","Ona harakatlarini seza boshlaydi. Bola tovushlarni eshita boshlaydi."],[24,"≈ 30 sm","≈ 600 g","O'pka yetila boshladi, lekin hali o'zi nafas ololmaydi."],[28,"≈ 37 sm","≈ 1 kg","Ko'zini ochib-yumadi, uyqu va uyg'oqlik davrlari bor."],[32,"≈ 42 sm","≈ 1,7 kg","Miya juda tez o'smoqda, teri ostida yog' to'planmoqda."],[36,"≈ 47 sm","≈ 2,6 kg","O'pka deyarli tayyor."],[40,"≈ 50 sm","≈ 3,3 kg","Tug'ilishga tayyor!"]];
    const S=document.getElementById('ftS');
    const draw=()=>{ const wk=+S.value; let d=D[0]; for(const x of D) if(wk>=x[0]) d=x; const sz=Math.round(8+wk*4);
      const C=document.getElementById('ftC'); C.style.width=sz+'px'; C.style.height=(sz*1.15)+'px';
      document.getElementById('ftW').textContent=wk;
      document.getElementById('ftR').innerHTML=`<b>${d[0]}-hafta atrofi:</b> bo'yi ${d[1]}${d[2]?', vazni '+d[2]:''}. ${d[3]}<br><span style="opacity:.7;font-size:.85em">Doira o'lchami sxematik; raqamlar o'rtacha.</span>`; };
    S.oninput=draw; draw();
  }
};

// ---------- B27: Uyqu sikllari ----------
SIMS.sleep = {
  title:"Tajriba: tun bo'yi uyqu bosqichlari",
  html:`<canvas class="simcv" id="slCv" style="height:200px"></canvas>
    <label class="simlbl">Uyqu davomiyligi: <b id="slH">7,5 soat</b></label><input type="range" id="slS" min="3" max="10" value="7.5" step="0.5" style="width:100%">
    <div class="simread" id="slR"></div>`,
  init(){
    const cv=document.getElementById('slCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('slS');
    const stage=t=>{ const cyc=Math.floor(t/1.5), p=(t%1.5)/1.5, deepW=Math.max(0.05,0.45-cyc*0.1), remW=Math.min(0.4,0.1+cyc*0.07);
      if(p<0.15) return 1; if(p<0.15+deepW) return 3; if(p<1-remW-0.08) return 2; if(p<1-remW) return 1; return 0; };
    const draw=()=>{ const H=+S.value; c.clearRect(0,0,w,h); const x0=60,x1=w-10,y=[30,70,110,150], nm=['REM','Yengil','O\'rta','Chuqur'];
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; nm.forEach((n,i)=>c.fillText(n,4,y[i]+4));
      c.strokeStyle=cssVar('--line'); for(const yy of y){ c.beginPath(); c.moveTo(x0,yy); c.lineTo(x1,yy); c.stroke(); }
      let rem=0, deep=0; c.lineWidth=2.5; c.beginPath();
      for(let i=0;i<=400;i++){ const t=H*i/400, s=stage(t), xx=x0+(x1-x0)*i/400, yy=[y[0],y[1],y[2],y[3]][s]; if(s==0) rem++; if(s==3) deep++;
        c.strokeStyle=cssVar('--gold'); i?c.lineTo(xx,yy):c.moveTo(xx,yy); }
      c.stroke(); c.lineWidth=1;
      for(let k=1;k<=Math.floor(H/1.5);k++){ const xx=x0+(x1-x0)*(k*1.5/H); c.strokeStyle='rgba(224,96,90,.5)'; c.setLineDash([3,3]); c.beginPath(); c.moveTo(xx,18); c.lineTo(xx,h-30); c.stroke(); c.setLineDash([]); }
      for(let hr=0;hr<=H;hr++){ c.fillStyle=cssVar('--muted'); c.fillText(hr+'s',x0+(x1-x0)*hr/H-6,h-10); }
      const cyc=H/1.5, full=Math.floor(cyc);
      document.getElementById('slH').textContent=H.toString().replace('.',',')+' soat';
      document.getElementById('slR').innerHTML=`<b>${full}</b> ta to'liq sikl${cyc%1>0.01?' va to\'liq bo\'lmagan sikl':''}. REM ≈ <b>${Math.round(rem/4)}%</b>, chuqur uyqu ≈ <b>${Math.round(deep/4)}%</b>. `+(H<7?"Kattalar uchun kam: tunning oxiridagi REM qismi ayniqsa qisqardi.":"Chuqur uyqu tunning boshida, REM oxirida ko'proq. (Sxema soddalashtirilgan.)"); };
    S.oninput=draw; draw();
  }
};

// ---------- B28: Immun javob ----------
SIMS.immune = {
  title:"Tajriba: birinchi va ikkinchi yuqtirish",
  html:`<canvas class="simcv" id="imCv" style="height:220px"></canvas>
    <div class="simbtns" id="imP"><button data-m="1" class="on">1-marta yuqtirish</button><button data-m="2">2-marta (xotira bor)</button></div>
    <div class="simread" id="imR"></div>`,
  init(){
    const cv=document.getElementById('imCv'); let {c,w,h}=setupCanvas(cv);
    const run=m=>{ const delay=m==1?6:1.5, out=[]; let B=1, A=0;
      for(let d=0;d<=14;d+=0.05){ A = d<delay?0:Math.min(1,(d-delay)/(m==1?3:1)); const g=1.4-4*A; B=Math.max(0.0001,B*Math.exp(g*0.05)); out.push([d,B,A]); } return out; };
    const draw=m=>{ const D=run(m); c.clearRect(0,0,w,h); const x0=36,x1=w-10,y0=h-24,y1=14, X=d=>x0+d/14*(x1-x0), Y=b=>y0-Math.min(1,Math.log10(b+1)/5)*(y0-y1);
      c.fillStyle='rgba(224,96,90,.12)'; c.fillRect(x0,Y(1000),x1-x0,Y(1)-Y(1000)<0?0:y0-Y(1000)); 
      c.strokeStyle='#e0605a'; c.setLineDash([4,4]); c.beginPath(); c.moveTo(x0,Y(1000)); c.lineTo(x1,Y(1000)); c.stroke(); c.setLineDash([]);
      c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; c.fillText('kasallik belgilari chegarasi',x0+4,Y(1000)-4);
      for(let d=0;d<=14;d+=2) c.fillText(d+'-kun',X(d)-12,h-8);
      c.strokeStyle='#e0a03a'; c.lineWidth=2; c.beginPath(); D.forEach((p,i)=>{ i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])); }); c.stroke();
      c.strokeStyle='#4a8cff'; c.beginPath(); D.forEach((p,i)=>{ const y=y0-p[2]*(y0-y1)*0.9; i?c.lineTo(X(p[0]),y):c.moveTo(X(p[0]),y); }); c.stroke(); c.lineWidth=1;
      c.fillStyle='#e0a03a'; c.fillText('mikroblar soni',x0+4,y1+8); c.fillStyle='#4a8cff'; c.fillText('immun javob',x0+90,y1+8);
      const peak=Math.max(...D.map(p=>p[1]));
      document.getElementById('imR').innerHTML = m==1 ? `Birinchi uchrashuv: immun tizimi bir haftacha «o'rganadi». Mikroblar shu vaqtda ko'payib, belgilar chegarasidan oshadi — odam kasal bo'ladi. Keyin antitelalar ularni yengadi va xotira qoladi.` :
        `Ikkinchi uchrashuv: xotira hujayralari bir-ikki kunda javob beradi. Mikroblar chegaraga yetmaydi — odam ko'pincha kasal bo'lganini sezmaydi ham. Vaksina aynan shu holatni yaratadi.`; };
    document.querySelectorAll('#imP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#imP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); draw(+b.dataset.m); });
    draw(1);
  }
};

// ---------- B29: Zemmelveys ----------
SIMS.semmel = {
  title:"Tajriba: Vena shifoxonasi, 1846–1848",
  html:`<canvas class="simcv" id="smCv" style="height:220px"></canvas>
    <div class="simbtns" id="smP"><button data-y="0" class="on">1846 (qo'l yuvishdan oldin)</button><button data-y="1">1848 (qo'l yuvishdan keyin)</button></div>
    <div class="simread" id="smR"></div>`,
  init(){
    const cv=document.getElementById('smCv'); let {c,w,h}=setupCanvas(cv);
    const V=[[11.4,2.7],[1.3,1.3]];
    const draw=y=>{ c.clearRect(0,0,w,h); const base=h-30, sc=(h-60)/12, bw=Math.min(90,w*0.22);
      [['Shifokorlar bo\'limi',V[y][0],'#e0605a'],['Doyalar bo\'limi',V[y][1],'#4a8cff']].forEach(([n,v,col],i)=>{ const x=w*(0.3+i*0.4)-bw/2;
        c.fillStyle=col; c.fillRect(x,base-v*sc,bw,v*sc); c.fillStyle=cssVar('--text'); c.font='bold 14px sans-serif'; c.textAlign='center'; c.fillText(v.toString().replace('.',',')+'%',x+bw/2,base-v*sc-6);
        c.font='11px sans-serif'; c.fillStyle=cssVar('--muted'); c.fillText(n,x+bw/2,base+16); });
      c.textAlign='left';
      document.getElementById('smR').innerHTML = y==0 ? "Shifokorlar murda yorishdan to'g'ri tug'ruqqa kelardi. Ularning bo'limida onalarning <b>11,4%</b> i (har to'qqiz onadan biri) tug'ruq isitmasidan vafot etgan, doyalar bo'limida esa 2,7%." :
        "1847-yil mayidan qo'llar xlorli suvda yuvila boshlandi. 1848-yilga kelib shifokorlar bo'limida o'lim <b>1,3%</b> ga tushdi. (Raqamlar Zemmelveys ma'lumotlari asosida, yaxlitlangan.)"; };
    document.querySelectorAll('#smP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#smP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); draw(+b.dataset.y); });
    draw(0);
  }
};

// ---------- B30: Jamoa immuniteti ----------
SIMS.herd = {
  title:"Tajriba: emlanganlar ulushi va kasallik tarqalishi",
  html:`<canvas class="simcv" id="hdCv" style="height:260px"></canvas>
    <label class="simlbl">Emlanganlar: <b id="hdL">50%</b></label><input type="range" id="hdS" min="0" max="98" value="50" step="2" style="width:100%">
    <div class="simbtns"><button id="hdGo">▶ Kasallikni boshlash</button></div>
    <div class="simread" id="hdR">Kulrang — himoyasiz, ko'k — emlangan. Bitta bemor (qizil) jamoaga kiradi.</div>`,
  init(){
    const cv=document.getElementById('hdCv'); let {c,w,h}=setupCanvas(cv); const N=20, M=12, S=document.getElementById('hdS');
    let g=[], raf=0, t=0, run=false, last=0;
    const setup=()=>{ g=[]; const v=+S.value/100; for(let i=0;i<N*M;i++) g.push(Math.random()<v?'v':'s'); g[Math.floor(N*M/2)+N/2]='i'; draw(); document.getElementById('hdL').textContent=S.value+'%'; };
    const draw=()=>{ c.clearRect(0,0,w,h); const cw=w/N, ch=h/M, r=Math.min(cw,ch)*0.32;
      g.forEach((s,i)=>{ const x=(i%N+0.5)*cw, y=(Math.floor(i/N)+0.5)*ch; c.fillStyle={s:'#7d8597',v:'#4a8cff',i:'#e0605a',r:'#e8c547'}[s]; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }); };
    const step=()=>{ const nx=g.slice(); let any=false;
      g.forEach((s,i)=>{ if(s!=='i') return; any=true; const x=i%N, y=Math.floor(i/N);
        for(let k=0;k<4;k++){ const nxp=x+Math.floor(Math.random()*5)-2, nyp=y+Math.floor(Math.random()*5)-2; if(nxp<0||nyp<0||nxp>=N||nyp>=M) continue; const j=nyp*N+nxp; if(g[j]==='s') nx[j]='i'; }
        nx[i]='r'; });
      g=nx; return any; };
    const loop=ts=>{ if(!run) return; if(ts-last>350){ last=ts; const any=step(); draw();
        const sick=g.filter(s=>s==='r'||s==='i').length, sus=g.filter(s=>s!=='v').length;
        if(!any){ run=false; document.getElementById('hdR').innerHTML=`Tarqalish to'xtadi. Kasal bo'lganlar: <b>${sick}</b> ta (himoyasizlarning ${Math.round(sick/Math.max(1,sus)*100)}%). `+(+S.value>=85?"Emlanganlar ko'p — mikrob yangi «uy» topa olmadi: jamoa immuniteti ishladi.":+S.value>=60?"Tarqalish qisman to'xtadi. Ulushni yana oshirib ko'ring.":"Emlanganlar kam — kasallik jamoa bo'ylab tarqaldi."); return; } }
      raf=requestAnimationFrame(loop); };
    S.oninput=()=>{ run=false; setup(); };
    document.getElementById('hdGo').onclick=()=>{ setup(); run=true; last=0; document.getElementById('hdR').textContent="Kasallik tarqalmoqda… (sariq — kasal bo'lib tuzalganlar)"; raf=requestAnimationFrame(loop); };
    setup(); simStop=()=>{ run=false; cancelAnimationFrame(raf); };
  }
};

// ---------- B31: Isitma termostati ----------
SIMS.fever = {
  title:"Tajriba: isitma qanday boshlanib, qanday tugaydi?",
  html:`<canvas class="simcv" id="fvCv" style="height:220px"></canvas>
    <div class="simbtns"><button id="fvI">🦠 Infeksiya</button><button id="fvC">✅ Kasallik yengildi</button><button id="fvR">↺</button></div>
    <div class="simread" id="fvT"></div>`,
  init(){
    const cv=document.getElementById('fvCv'); let {c,w,h}=setupCanvas(cv);
    let T=37, SP=37, hist=[], raf=0, acc=0, last=performance.now();
    const step=()=>{ const dt=0.05; T+=(SP-T)*0.6*dt; hist.push([T,SP]); if(hist.length>w-50) hist.shift(); };
    const draw=()=>{ c.clearRect(0,0,w,h); const x0=40,y0=h-20,y1=14, Y=v=>y0-(v-36)/(41-36)*(y0-y1);
      c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; for(const v of [36,37,38,39,40,41]) c.fillText(v+'°',8,Y(v)+3);
      c.strokeStyle='#4a8cff'; c.setLineDash([5,4]); c.beginPath(); hist.forEach((p,i)=>{ i?c.lineTo(x0+i,Y(p[1])):c.moveTo(x0+i,Y(p[1])); }); c.stroke(); c.setLineDash([]);
      c.strokeStyle='#e0605a'; c.lineWidth=2.5; c.beginPath(); hist.forEach((p,i)=>{ i?c.lineTo(x0+i,Y(p[0])):c.moveTo(x0+i,Y(p[0])); }); c.stroke(); c.lineWidth=1;
      c.fillStyle='#e0605a'; c.fillText('tana harorati',x0+6,y1+6); c.fillStyle='#4a8cff'; c.fillText('miyadagi «belgilangan» harorat',x0+86,y1+6); };
    const loop=ts=>{ acc+=Math.min(.1,(ts-last)/1000); last=ts; while(acc>0.03){ acc-=0.03; step(); } draw();
      const d=SP-T, tx = Math.abs(d)<0.15 ? (SP>37.5?"Harorat yangi darajaga yetdi: titroq to'xtadi. Isitmada ko'p mikroblar sekin ko'payadi, immunitet tez ishlaydi.":"Harorat me'yorda.") :
        d>0 ? "<b>Titroq!</b> Miya termostatni yuqoriga surdi va tana o'zini «sovqotgan» deb hisoblaydi: mushaklar titrab issiqlik chiqaradi, teri tomirlari torayadi." :
        "<b>Ter!</b> Kasallik yengildi, termostat joyiga qaytdi. Tana endi «issiq»: ter chiqib, harorat pasaymoqda.";
      document.getElementById('fvT').innerHTML=tx; raf=requestAnimationFrame(loop); };
    document.getElementById('fvI').onclick=()=>{ SP=39.2; };
    document.getElementById('fvC').onclick=()=>{ SP=37; };
    document.getElementById('fvR').onclick=()=>{ T=37; SP=37; hist=[]; };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B32: Ko'chma og'riq ----------
SIMS.referred = {
  title:"Tajriba: a'zoni tanlang — og'rig'i qayerda sezilishi mumkin?",
  html:`<div class="simbtns" id="rfP"><button data-k="heart" class="on">Yurak</button><button data-k="app">Ko'richak</button><button data-k="gall">O't pufagi</button><button data-k="kid">Buyrak</button></div>
    <svg id="rfSvg" viewBox="0 0 200 300" style="width:100%;max-width:260px;display:block;margin:10px auto;background:var(--card2);border-radius:12px"></svg>
    <div class="simread" id="rfR"></div>`,
  init(){
    const D={heart:{o:[[105,105,10]],p:[[118,92,16],[150,130,12],[160,160,10],[95,62,10]],t:"Yurak xuruji og'rig'i ko'krak o'rtasida siquvchi bo'lib, ko'pincha <b>chap qo'l, chap yelka, jag' yoki orqaga</b> tarqaladi. Bunday og'riqda darhol tez yordam chaqiring!"},
      app:{o:[[84,192,8]],p:[[100,160,12],[84,195,12]],t:"Ko'richak yallig'lanishi ko'pincha <b>kindik atrofida</b> boshlanib, bir necha soatda <b>qorinning o'ng pastki qismiga</b> ko'chadi."},
      gall:{o:[[84,140,8]],p:[[84,140,12],[62,92,12]],t:"O't pufagi og'rig'i qorinning o'ng yuqori qismida va ko'pincha <b>o'ng kurak yoki yelka</b>da sezilishi mumkin."},
      kid:{o:[[125,160,9]],p:[[132,150,13],[118,215,12]],t:"Buyrak (masalan, tosh) og'rig'i <b>bel yon tomonida</b> boshlanib, <b>qorinning pastki qismi va chovga</b> tarqalishi mumkin."}};
    const S=document.getElementById('rfSvg');
    const body=`<circle cx="100" cy="38" r="22" fill="#c9a48a"/><rect x="70" y="62" width="60" height="110" rx="20" fill="#c9a48a"/><rect x="40" y="66" width="22" height="100" rx="11" fill="#c9a48a" transform="rotate(8 51 66)"/><rect x="138" y="66" width="22" height="100" rx="11" fill="#c9a48a" transform="rotate(-8 149 66)"/><rect x="74" y="168" width="22" height="110" rx="11" fill="#c9a48a"/><rect x="104" y="168" width="22" height="110" rx="11" fill="#c9a48a"/>`;
    const show=k=>{ const d=D[k]; S.innerHTML=body+d.p.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e0605a" fill-opacity=".55"/>`).join('')+d.o.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#4a8cff" stroke-width="3"/>`).join('');
      document.getElementById('rfR').innerHTML=`<span style="color:#4a8cff">● a'zo</span> · <span style="color:#e0605a">● og'riq sezilishi mumkin bo'lgan joy</span><br>${d.t} <span style="opacity:.7">Sxema soddalashtirilgan; tashxisni faqat shifokor qo'yadi.</span>`; };
    document.querySelectorAll('#rfP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#rfP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(b.dataset.k); });
    show('heart');
  }
};

// ---------- B33: Tomir va xavf omillari ----------
SIMS.artery = {
  title:"Tajriba: xavf omillari tomirga qanday ta'sir qiladi? (soddalashtirilgan ko'rgazma)",
  html:`<div class="simbtns" id="arP"><button data-k="smoke">🚬 Chekish</button><button data-k="salt">🧂 Ko'p tuz</button><button data-k="sit">🛋 Harakatsizlik</button><button data-k="sugar">🍰 Ko'p shakar, ortiqcha vazn</button><button data-k="bp">⬆ Yuqori bosim</button></div>
    <canvas class="simcv" id="arCv" style="height:170px"></canvas>
    <label class="simlbl">Yillar: <b id="arY">20</b></label><input type="range" id="arS" min="20" max="70" value="20" style="width:100%">
    <div class="simread" id="arR"></div>`,
  init(){
    const cv=document.getElementById('arCv'); let {c,w,h}=setupCanvas(cv); const on={}; const S=document.getElementById('arS');
    const draw=()=>{ const n=Object.values(on).filter(Boolean).length, age=+S.value; const narrow=Math.min(0.85,((age-20)/50)*(0.12+n*0.16));
      c.clearRect(0,0,w,h); const cy=h/2, R=55;
      c.fillStyle='#b8404a'; c.fillRect(10,cy-R,w-20,2*R); c.fillStyle='#7a1f28'; c.fillRect(10,cy-R,w-20,10); c.fillRect(10,cy+R-10,w-20,10);
      c.fillStyle='#e8c547'; const pw=w*0.4; c.beginPath(); c.ellipse(w/2,cy-R+10,pw/2,R*narrow,0,0,Math.PI); c.fill(); c.beginPath(); c.ellipse(w/2,cy+R-10,pw/2,R*narrow*0.8,0,Math.PI,2*Math.PI); c.fill();
      const lvl=narrow<0.2?'past':narrow<0.45?'o\'rtacha':narrow<0.7?'yuqori':'juda yuqori';
      document.getElementById('arY').textContent=age;
      document.getElementById('arR').innerHTML=`Tomir ${Math.round(narrow*100)}% ga toraygan, xavf darajasi: <b>${lvl}</b>. `+(n===0?"Xavf omillari yo'q bo'lsa ham, yosh bilan tomirlar biroz o'zgaradi, lekin sekin.":`Tanlangan omillar: ${n} ta. Ular bir-birini kuchaytiradi.`)+` <span style="opacity:.7">Bu haqiqiy xavf hisoblagichi emas.</span>`; };
    document.querySelectorAll('#arP button').forEach(b=>b.onclick=()=>{ on[b.dataset.k]=!on[b.dataset.k]; b.classList.toggle('on',on[b.dataset.k]); draw(); });
    S.oninput=draw; draw();
  }
};

// ---------- B34: Ichimliklardagi qand ----------
SIMS.sugar = {
  title:"Tajriba: ichimlikdagi qand — necha choy qoshiq?",
  html:`<div class="simbtns" id="sgP"><button data-i="0" class="on">Shirin gazli ichimlik 0,33 l</button><button data-i="1">Meva sharbati 0,25 l</button><button data-i="2">Choy, 2 qoshiq shakar</button><button data-i="3">Energetik 0,5 l</button><button data-i="4">Suv</button></div>
    <div id="sgV" style="display:flex;flex-wrap:wrap;gap:6px;margin:14px 0;min-height:44px"></div>
    <div class="simread" id="sgR"></div>`,
  init(){
    const D=[["Shirin gazli ichimlik (0,33 l)",35],["Meva sharbati (0,25 l)",24],["Choy, 2 qoshiq shakar bilan",8],["Energetik ichimlik (0,5 l)",55],["Suv",0]];
    const show=i=>{ const [n,g]=D[i], tsp=Math.round(g/4); document.getElementById('sgV').innerHTML=tsp?Array.from({length:tsp},()=>'<span style="font-size:28px">🥄</span>').join(''):'<span style="font-size:28px">💧</span>';
      document.getElementById('sgR').innerHTML=`<b>${n}:</b> ≈ ${g} g qand ≈ <b>${tsp} choy qoshiq</b>. JSST tavsiyasi — kuniga 25 g (≈ 6 qoshiq) dan kam erkin qand. `+(g>25?`Bitta ichimlik tavsiyadan <b>${Math.round(g/25*100)}%</b> ni tashkil qiladi.`:g>0?"Bu chegaradan kam, lekin kun davomida boshqa shirinliklar ham qo'shiladi.":"Eng yaxshi tanlov."); };
    document.querySelectorAll('#sgP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#sgP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.i); });
    show(0);
  }
};

// ---------- B35: Mutatsiyalar to'planishi ----------
SIMS.mutation = {
  title:"Tajriba: yillar davomida mutatsiyalar to'planishi (soddalashtirilgan model)",
  html:`<div class="simbtns" id="mtP"><button data-s="0" class="on">🚭 Chekmaydi</button><button data-s="1">🚬 Chekadi</button></div>
    <div id="mtV" style="display:flex;gap:8px;margin:14px 0;justify-content:center"></div>
    <label class="simlbl">Yosh: <b id="mtY">20</b></label><input type="range" id="mtS" min="20" max="80" value="20" style="width:100%">
    <div class="simread" id="mtR"></div>`,
  init(){ let sm=0; const S=document.getElementById('mtS');
    const draw=()=>{ const age=+S.value, rate=sm?0.11:0.055, n=Math.min(6,Math.floor((age-20)*rate+0.5));
      document.getElementById('mtV').innerHTML=Array.from({length:6},(_,i)=>`<div style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:18px;background:${i<n?'#e0605a':'var(--card2)'};border:1px solid var(--line)">${i<n?'✗':'✓'}</div>`).join('');
      document.getElementById('mtY').textContent=age;
      document.getElementById('mtR').innerHTML=`Hujayra naslida himoya genlaridan <b>${n} tasi</b> buzilgan. `+(n<3?"Hujayra hali nazorat ostida.":n<5?"Xavf ortmoqda: tormozlar zaiflashdi.":"Ko'p himoya buzildi — saraton boshlanish ehtimoli yuqori.")+` ${sm?"Chekish mutatsiyalarni taxminan ikki barobar tez to'playdi (modelda).":""} <span style="opacity:.7">Haqiqatda bu tasodifiy jarayon; ko'pchilik hujayralarni immunitet yo'q qiladi.</span>`; };
    document.querySelectorAll('#mtP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#mtP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); sm=+b.dataset.s; draw(); });
    S.oninput=draw; draw();
  }
};

// ---------- B36: Allergik reaksiya ----------
SIMS.allergy = {
  title:"Tajriba: allergik reaksiya qanday kechadi va qachon xavfli?",
  html:`<div class="simbtns" id="alP"><button data-k="0" class="on">🌼 Gul changi</button><button data-k="1">🥜 Yeryong'oq (og'ir allergiya)</button><button data-k="2">🐝 Ari chaqishi</button></div>
    <div id="alT" style="margin:12px 0"></div>`,
  init(){
    const D=[[["0 daq","Chang burunga tushdi, IgE antitelalar uni tanidi."],["1–5 daq","Semiz hujayralar gistamin chiqardi: aksirish, burun oqishi, ko'z qichishi."],["Soatlar","Belgilar chang bilan aloqa davom etguncha saqlanadi."],["✅","Odatda xavfli emas. Shifokor buyurgan antigistamin dorilar yordam beradi."]],
      [["0 daq","Bir bo'lak yeryong'oq yeyildi."],["2–10 daq","Lab va tomoq qichishi, shish, toshma."],["10–30 daq","⚠ Nafas qisilishi, tovush xirillashi, bosh aylanishi — bu ANAFILAKSIYA."],["🚑","Zudlik bilan adrenalin (agar shifokor buyurgan bo'lsa) va TEZ YORDAM — 103!"]],
      [["0 daq","Ari chaqdi."],["Daqiqalar","Ko'pchilikda faqat joyida og'riq va shish — bu odatiy."],["⚠","Agar butun tanada toshma, nafas qisilishi yoki yuz shishsa — bu og'ir allergiya."],["🚑","Bunday holatda darhol tez yordam — 103."]]];
    const show=k=>{ document.getElementById('alT').innerHTML=D[k].map(([t,x])=>`<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)"><b style="min-width:72px;color:var(--gold)">${t}</b><span>${x}</span></div>`).join('')+`<p class="tag" style="margin-top:8px">Sxema umumiy; har bir holatni shifokor baholaydi.</p>`; };
    document.querySelectorAll('#alP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#alP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.k); });
    show(0);
  }
};

// ---------- B37: Punnet kvadrati ----------
SIMS.punnett = {
  title:"Tajriba: ota-ona holatiga qarab farzandlar ehtimoli",
  html:`<div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><div style="flex:1">Ota:<div class="simbtns" id="pnF"><button data-v="AA">Sog'lom</button><button data-v="Aa" class="on">Tashuvchi</button><button data-v="aa">Kasal</button></div></div>
    <div style="flex:1">Ona:<div class="simbtns" id="pnM"><button data-v="AA">Sog'lom</button><button data-v="Aa" class="on">Tashuvchi</button><button data-v="aa">Kasal</button></div></div></div>
    <div id="pnG" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:14px 0;text-align:center"></div>
    <div class="simread" id="pnR"></div>`,
  init(){ let F='Aa', M='Aa';
    const lab=g=>g==='AA'?['🟢','sog\'lom']:g==='aa'?['🔴','kasal']:['🟡','tashuvchi'];
    const draw=()=>{ const kids=[]; let h=`<div></div><div><b>${M[0]}</b></div><div><b>${M[1]}</b></div>`;
      for(const f of F){ h+=`<div><b>${f}</b></div>`; for(const m of M){ const g=[f,m].sort().join(''); kids.push(g); const [e,t]=lab(g); h+=`<div style="padding:10px;border-radius:10px;background:var(--card2)">${e}<br><small>${g} · ${t}</small></div>`; } }
      document.getElementById('pnG').innerHTML=h;
      const c=k=>kids.filter(x=>x===k).length*25;
      document.getElementById('pnR').innerHTML=`Har bir farzand uchun: sog'lom <b>${c('AA')}%</b>, tashuvchi <b>${c('Aa')}%</b>, kasal <b>${c('aa')}%</b>. <span style="opacity:.75">A — sog'lom gen, a — buzilgan gen (retsessiv). Ehtimol har bir homiladorlik uchun alohida.</span>`; };
    const bind=(id,set)=>document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); set(b.dataset.v); draw(); });
    bind('pnF',v=>F=v); bind('pnM',v=>M=v); draw();
  }
};

// ---------- B38: Nafas mashqi ----------
SIMS.breathe = {
  title:"Mashq: sekin nafas (2–3 daqiqa)",
  html:`<div style="display:grid;place-items:center;height:240px"><div id="brC" style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#7fd3a8,#2f8f4e);transition:all 1s linear;display:grid;place-items:center;color:#fff;font-weight:700"></div></div>
    <div class="simbtns"><button id="brGo">▶ Boshlash</button><button id="brSt">■ To'xtatish</button></div>
    <div class="simread" id="brT">Doira kattalashganda burun orqali sekin nafas oling (4 soniya), kichraygada og'iz orqali sekin chiqaring (6 soniya).</div>`,
  init(){ const C=document.getElementById('brC'); let tm=null, ph=0, n=0;
    const tick=()=>{ if(ph===0){ C.style.transition='all 4s ease-in-out'; C.style.width=C.style.height='200px'; C.textContent='Nafas oling'; tm=setTimeout(()=>{ph=1;tick();},4000); }
      else { C.style.transition='all 6s ease-in-out'; C.style.width=C.style.height='90px'; C.textContent='Chiqaring'; tm=setTimeout(()=>{ph=0;n++; document.getElementById('brT').innerHTML=`Nafaslar: <b>${n}</b>. Daqiqasiga 6 nafas — yurak urishi sekinlashib, tana tinchlanadi.`; tick();},6000); } };
    document.getElementById('brGo').onclick=()=>{ clearTimeout(tm); ph=0; tick(); };
    document.getElementById('brSt').onclick=()=>{ clearTimeout(tm); C.style.transition='all .5s'; C.style.width=C.style.height='90px'; C.textContent=''; };
    simStop=()=>clearTimeout(tm);
  }
};

// ---------- B39: Qarish va harakat ----------
SIMS.aging = {
  title:"Tajriba: yosh bo'yicha mushak kuchi (soddalashtirilgan egri chiziq)",
  html:`<canvas class="simcv" id="agCv" style="height:220px"></canvas>
    <label class="simlbl">Yosh: <b id="agY">40</b></label><input type="range" id="agS" min="0" max="90" value="40" style="width:100%">
    <div class="simread" id="agR"></div>`,
  init(){
    const cv=document.getElementById('agCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('agS');
    const f=(a,act)=>{ if(a<25) return 100*Math.pow(a/25,0.8); const d=act?0.006:0.013; return 100*Math.exp(-d*(a-25)*(1+(a>60?(a-60)/60:0))); };
    const draw=()=>{ const A=+S.value; c.clearRect(0,0,w,h); const x0=36,x1=w-10,y0=h-22,y1=12, X=a=>x0+a/90*(x1-x0), Y=v=>y0-v/100*(y0-y1);
      c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; for(let a=0;a<=90;a+=15) c.fillText(a,X(a)-6,h-6);
      for(const [act,col] of [[1,'#3fb67a'],[0,'#e0605a']]){ c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); for(let a=1;a<=90;a++){ const y=Y(f(a,act)); a>1?c.lineTo(X(a),y):c.moveTo(X(a),y); } c.stroke(); }
      c.lineWidth=1; c.strokeStyle=cssVar('--gold'); c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(A),y1); c.lineTo(X(A),y0); c.stroke(); c.setLineDash([]);
      c.fillStyle='#3fb67a'; c.fillText('muntazam harakat',x0+6,y1+10); c.fillStyle='#e0605a'; c.fillText('harakatsiz',x0+120,y1+10);
      const a=Math.round(f(A,1)), b=Math.round(f(A,0)); let eq=0; for(let x=25;x<=90;x++) if(f(x,0)<=a){ eq=x; break; }
      document.getElementById('agY').textContent=A;
      document.getElementById('agR').innerHTML = A<25 ? "O'sish davri: kuch yildan-yilga ortadi — «zaiflikdan kuchga»." :
        `Harakat qiluvchi: <b>${a}%</b>, harakatsiz: <b>${b}%</b> (eng yuqori kuchga nisbatan). `+(eq&&eq<A?`Harakat qiluvchi ${A} yoshli odamning kuchi harakatsiz odamning taxminan ${eq} yoshidagi kuchiga teng.`:"")+` <span style="opacity:.7">Egri chiziqlar tushuntirish uchun soddalashtirilgan.</span>`; };
    S.oninput=draw; draw();
  }
};

// ---------- B40: Tibbiyot tarixi ----------
SIMS.medhist = {
  title:"Xronologiya: tibbiyot tarixining asosiy bosqichlari",
  html:`<div class="simbtns" id="mhP"></div><div class="simread" id="mhR" style="margin-top:12px"></div>`,
  init(){
    const D=[["Mil. avv. V asr","Gippokrat","Kasallikni xudolar g'azabi emas, tabiiy sabablar bilan izohlashga urindi; shifokor qasamyodi."],
      ["IX–X asr","Ar-Roziy","Chechak va qizamiqni farqladi; Bag'dod kasalxonasi uchun joyni go'sht bo'laklari eng sekin chirigan joyga qarab tanlagani rivoyat qilinadi."],
      ["XI asr","Ibn Sino","«Tib qonunlari»: yuqumli kasalliklar, karantin, dori sinash qoidalari. 600 yil Yevropada darslik."],
      ["XIII asr","Ibn an-Nafis","Qonning o'pka orqali kichik aylanishini tasvirladi."],
      ["1628","Garvey","Qon aylanishining to'liq tavsifi."],
      ["1796","Jenner","Birinchi vaksina — chechakka qarshi (30-dars)."],
      ["1846–1867","Morton, Lister","Og'riqsizlantirish va antiseptika — zamonaviy jarrohlik (45-dars)."],
      ["1880-yillar","Paster, Kox","Mikroblar nazariyasi isbotlandi (29-dars)."],
      ["1895","Rentgen","Tanaga ichidan qarash (42-dars)."],
      ["1928","Fleming","Penitsillin — antibiotiklar davri (44-dars)."],
      ["1953","Uotson, Krik, Franklin","DNK tuzilishi (3-dars)."],
      ["2003","Inson genomi","DNK matni o'qib chiqildi."]];
    const P=document.getElementById('mhP'); P.innerHTML=D.map((d,i)=>`<button data-i="${i}" class="${i==2?'on':''}">${d[0]}</button>`).join('');
    const show=i=>document.getElementById('mhR').innerHTML=`<b>${D[i][0]} — ${D[i][1]}.</b> ${D[i][2]}`;
    P.querySelectorAll('button').forEach(b=>b.onclick=()=>{ P.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.i); });
    show(2);
  }
};

// ---------- B41: Tahlil qog'ozi ----------
SIMS.labsheet = {
  title:"Tajriba: namunaviy tahlil qog'ozi — qatorni bosing",
  html:`<table class="tbl" id="lbT" style="cursor:pointer"></table><div class="simread" id="lbR">Har bir qatorni bosib, ko'rsatkich nimani bildirishini o'qing. (Namuna — haqiqiy bemor emas.)</div>`,
  init(){
    const D=[["Gemoglobin","142 g/l","130–170",0,"Eritrotsitlardagi kislorod tashuvchi oqsil (19-dars). Kam bo'lsa — kamqonlik bo'lishi mumkin."],
      ["Leykotsitlar","11,2 ×10⁹/l","4,0–9,0",1,"Oq qon hujayralari (28-dars). Biroz ko'p — ko'pincha infeksiya yoki yallig'lanish belgisi; shifokor belgilar bilan birga baholaydi."],
      ["Trombotsitlar","250 ×10⁹/l","150–400",0,"Qon ivishida qatnashadi (19-dars)."],
      ["Glyukoza (och qoringa)","5,9 mmol/l","3,9–5,5",1,"Qon qandi (34-dars). 5,6–6,9 oraliq — oldingi holat bo'lishi mumkin; takroriy tekshiruv va shifokor kerak."],
      ["ALT","28 U/l","< 41",0,"Jigar fermenti (22-dars). Jigar hujayralari shikastlanganda oshadi."],
      ["Kreatinin","88 mkmol/l","62–106",0,"Buyrak filtrlash ishining ko'rsatkichi (22-dars)."],
      ["Umumiy xolesterin","5,6 mmol/l","< 5,2",1,"Yurak-qon tomir xavfi bilan bog'liq (33-dars). Fraksiyalari (LDL, HDL) bilan birga baholanadi."]];
    const T=document.getElementById('lbT');
    T.innerHTML=`<tr><th>Ko'rsatkich</th><th>Natija</th><th>Me'yor</th></tr>`+D.map((d,i)=>`<tr data-i="${i}"><td>${d[0]}</td><td style="${d[3]?'color:#e0605a;font-weight:700':''}">${d[1]}${d[3]?' *':''}</td><td>${d[2]}</td></tr>`).join('');
    T.querySelectorAll('tr[data-i]').forEach(r=>r.onclick=()=>{ T.querySelectorAll('tr').forEach(x=>x.style.background=''); r.style.background='var(--card2)'; const d=D[+r.dataset.i];
      document.getElementById('lbR').innerHTML=`<b>${d[0]}:</b> ${d[4]} <span style="opacity:.7">Me'yorlar laboratoriyaga qarab farq qiladi; natijani faqat shifokor baholaydi.</span>`; });
  }
};

// ---------- B42: Tibbiy tasvir usullari ----------
SIMS.imaging = {
  title:"Tajriba: usulni tanlang — nimaga asoslangan va nimani yaxshi ko'radi?",
  html:`<div class="simbtns" id="igP"><button data-k="0" class="on">Rentgen</button><button data-k="1">KT</button><button data-k="2">UZI</button><button data-k="3">MRT</button></div>
    <canvas class="simcv" id="igCv" style="height:120px"></canvas><div class="simread" id="igR"></div>`,
  init(){
    const D=[["Rentgen nurlari (elektromagnit to'lqin)","suyaklar, o'pka, tishlar",0.1,"bor"],["Ko'p rentgen suratidan kompyuter quradigan kesimlar","jarohat, insult, ichki qon ketish, o'smalar — tez",8,"bor"],["Yuqori chastotali tovush aks-sadosi","yurak, qorin a'zolari, homila, tomirlar",0,"yo'q"],["Kuchli magnit maydon va radio to'lqinlar","miya, orqa miya, bo'g'im, mushak, yumshoq to'qimalar",0,"yo'q"]];
    const cv=document.getElementById('igCv'); let {c,w,h}=setupCanvas(cv);
    const show=k=>{ const [ph,good,dose,ion]=D[k]; c.clearRect(0,0,w,h);
      const items=[["Ko'krak rentgeni",0.1],["Qorin KT",8],["Yillik tabiiy fon",2.4]]; const mx=10, x0=120;
      items.forEach(([n,v],i)=>{ const y=16+i*34; c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText(n,6,y+12); c.fillStyle=i==2?'#9aa3c0':'#e0a03a'; c.fillRect(x0,y,Math.max(2,(w-x0-40)*v/mx),16); c.fillStyle=cssVar('--text'); c.fillText(v.toString().replace('.',',')+' mZv',x0+Math.max(2,(w-x0-40)*v/mx)+4,y+12); });
      document.getElementById('igR').innerHTML=`<b>Asosi:</b> ${ph}.<br><b>Yaxshi ko'radi:</b> ${good}.<br><b>Ionlashtiruvchi nurlanish:</b> ${ion}${dose?` (≈ ${dose.toString().replace('.',',')} mZv)`:''}.`; };
    document.querySelectorAll('#igP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#igP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.k); });
    show(0);
  }
};

// ---------- B43: Dori miqdori ----------
SIMS.dose = {
  title:"Tajriba: dorini qanday ichish qondagi miqdoriga ta'sir qiladi?",
  html:`<div class="simbtns" id="dsP"><button data-m="0" class="on">Har 8 soatda</button><button data-m="1">Dozani unutish</button><button data-m="2">Ikki dozani birdan</button></div>
    <canvas class="simcv" id="dsCv" style="height:220px"></canvas><div class="simread" id="dsR"></div>`,
  init(){
    const cv=document.getElementById('dsCv'); let {c,w,h}=setupCanvas(cv);
    const sim=m=>{ const doses=m==0?[0,8,16,24,32,40]:m==1?[0,8,24,32,40]:[0,8,16,16,24,32,40]; const out=[]; const k=Math.log(2)/6;
      for(let t=0;t<=48;t+=0.25){ let C=0; for(const d of doses) if(t>=d){ const dt=t-d; C+=10*(Math.exp(-k*dt)-Math.exp(-1.5*dt)); } out.push([t,C]); } return out; };
    const draw=m=>{ const D=sim(m); c.clearRect(0,0,w,h); const x0=30,x1=w-8,y0=h-20,y1=10, X=t=>x0+t/48*(x1-x0), Y=v=>y0-Math.min(v,26)/26*(y0-y1);
      c.fillStyle='rgba(63,182,122,.15)'; c.fillRect(x0,Y(16),x1-x0,Y(7)-Y(16)); c.fillStyle='rgba(224,96,90,.12)'; c.fillRect(x0,y1,x1-x0,Y(16)-y1);
      c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; for(let t=0;t<=48;t+=8) c.fillText(t+'s',X(t)-6,h-6);
      c.fillStyle='#3fb67a'; c.fillText('davolovchi oraliq',x0+4,Y(16)+12); c.fillStyle='#e0605a'; c.fillText('zararli',x0+4,y1+10);
      c.strokeStyle=cssVar('--gold'); c.lineWidth=2.5; c.beginPath(); D.forEach((p,i)=>{ i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])); }); c.stroke(); c.lineWidth=1;
      document.getElementById('dsR').innerHTML=["Muntazam ichilganda qondagi miqdor bir necha dozadan keyin davolovchi oraliqqa kirib, shu yerda saqlanadi.","Doza unutilganda miqdor oraliqdan pastga tushadi — dori bir muddat ishlamaydi. Unutilgan dozani keyingisi bilan qo'shib ichish ham xavfli; yo'riqnomaga yoki shifokorga qarang.","Ikki dozani birdan ichganda miqdor zararli zonaga chiqadi. Paratsetamol kabi dorilarda bu jigarga jiddiy zarar berishi mumkin."][m]+` <span style="opacity:.7">Grafik namunaviy (yarim yemirilish davri 6 soat).</span>`; };
    document.querySelectorAll('#dsP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#dsP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); draw(+b.dataset.m); });
    draw(0);
  }
};

// ---------- B44: Qarshilik ----------
SIMS.resist = {
  title:"Tajriba: kursni oxirigacha olib borish va erta to'xtatish",
  html:`<div class="simbtns" id="rsP"><button data-m="0" class="on">To'liq kurs</button><button data-m="1">Erta to'xtatish</button></div>
    <canvas class="simcv" id="rsCv" style="height:220px"></canvas>
    <label class="simlbl">Kun: <b id="rsD">0</b></label><input type="range" id="rsS" min="0" max="14" value="0" style="width:100%">
    <div class="simread" id="rsR"></div>`,
  init(){
    const cv=document.getElementById('rsCv'); let {c,w,h}=setupCanvas(cv); let m=0; const S=document.getElementById('rsS');
    const model=(m,day)=>{ let s=1e6, r=1000; for(let d=0;d<day;d++){ const on=m==0?d<7:d<3;
        if(on){ s*=0.1; r*=0.7; } else if(m==0){ s*=0.3; r*=0.3; } else { s*=2.5; r*=2.5; const t=s+r; if(t>1e6){ s*=1e6/t; r*=1e6/t; } }
        if(s<1) s=0; if(r<1) r=0; } return [s,r]; };
    const draw=()=>{ const d=+S.value; const [s,r]=model(m,d); c.clearRect(0,0,w,h);
      const tot=s+r, n=Math.min(300,Math.round(Math.log10(tot+1)*45)), fr=tot?r/tot:0;
      for(let i=0;i<n;i++){ const rx=Math.sin(i*12.9898)*43758.5453, ry=Math.sin(i*78.233)*12543.17; const x=10+(rx-Math.floor(rx))*(w-20), y=10+(ry-Math.floor(ry))*(h-20); c.fillStyle=i<n*fr?'#e0605a':'#7fd3a8'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
      document.getElementById('rsD').textContent=d;
      const fmt=v=>v<1?'0':v<1000?Math.round(v):v<1e6?(v/1000).toFixed(0)+' ming':(v/1e6).toFixed(1).replace('.',',')+' mln';
      document.getElementById('rsR').innerHTML=`Sezgir (yashil): <b>${fmt(s)}</b>, chidamli (qizil): <b>${fmt(r)}</b>. `+(d==0?"Boshida chidamlilar juda kam — mingdan bittasi.":m==0?(d>=7?"To'liq kurs va immunitet birgalikda bakteriyalarni, chidamlilarini ham, yengdi.":"Antibiotik sezgirlarni tez, chidamlilarni sekin o'ldirmoqda."):(d>=4?"Kurs erta to'xtatildi: qolgan bakteriyalar orasida chidamlilar ulushi oshdi va ular qayta ko'paymoqda.":"Dastlabki kunlarda ahvol yaxshilanadi — shuning uchun ko'pchilik dorini erta to'xtatadi."))+` <span style="opacity:.7">Model soddalashtirilgan; kurs davomiyligini faqat shifokor belgilaydi.</span>`; };
    document.querySelectorAll('#rsP button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#rsP button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); m=+b.dataset.m; draw(); });
    S.oninput=draw; draw();
  }
};

// ---------- B45: Jarohat bitishi ----------
SIMS.wound = {
  title:"Tajriba: jarohat kunma-kun qanday bitadi?",
  html:`<canvas class="simcv" id="wdCv" style="height:180px"></canvas>
    <label class="simlbl">Vaqt: <b id="wdD">0</b></label><input type="range" id="wdS" min="0" max="12" value="0" style="width:100%">
    <div class="simread" id="wdR"></div>`,
  init(){
    const cv=document.getElementById('wdCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('wdS');
    const T=[["Daqiqalar",0,"Qon to'xtashi: tomirlar torayadi, trombotsitlar tiqin hosil qiladi, fibrin to'ri uni mustahkamlaydi."],["1-kun",1,"Yallig'lanish: qizarish va shish; neytrofillar mikroblarni yutmoqda."],["3-kun",3,"Makrofaglar o'lik to'qimani tozalamoqda va qurilish signallarini bermoqda."],["1-hafta",5,"Qurilish: yangi kapillyarlar o'smoqda, kollagen to'qilmoqda, chetlar tortilmoqda."],["2-hafta",10,"Teri qavati yopildi. Chandiq hali bo'sh — asl mustahkamlikning kichik qismi."],["1-oy",20,"Chandiq kuchaymoqda (taxminan 40–50%)."],["3-oy",50,"Qayta shakllanish: kollagen tartibga solinmoqda (≈ 70%)."],["1 yil",80,"Chandiq oqardi va mustahkamlandi — eng ko'pi asl terining ≈ 80%."]];
    const steps=[0,0,1,1,2,3,3,4,5,6,6,7,7];
    const draw=()=>{ const v=+S.value, k=steps[v], [lbl,str,txt]=T[k]; c.clearRect(0,0,w,h);
      c.fillStyle='#e8b89a'; c.fillRect(0,40,w,50); c.fillStyle='#d9907a'; c.fillRect(0,90,w,60);
      const gap=Math.max(0,24*(1-k/4)); c.fillStyle=k<1?'#8b0f0f':k<3?'#b8404a':'#e8a090'; c.fillRect(w/2-gap/2-2,40,gap+4,k<4?90:0);
      if(k>=4){ c.fillStyle=k>=7?'#f1dcd0':'#e8a5a0'; c.fillRect(w/2-3,40,6,k>=6?20:40); }
      c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('Mustahkamlik:',8,h-14); c.fillStyle='#3fb67a'; c.fillRect(100,h-24,(w-120)*str/100,12); c.strokeStyle=cssVar('--line'); c.strokeRect(100,h-24,w-120,12);
      document.getElementById('wdD').textContent=lbl; document.getElementById('wdR').innerHTML=`<b>${lbl}:</b> ${txt}`; };
    S.oninput=draw; draw();
  }
};

// ---------- B46: YO'R sur'ati ----------
SIMS.cpr = {
  title:"Tajriba: ko'krakni bosish sur'atini his qiling — tugmani ritm bilan bosing",
  html:`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button id="cpB" style="flex:1;min-width:150px;height:110px;border-radius:18px;font-size:20px;font-weight:700;background:var(--card2);color:var(--text);border:2px solid var(--gold)">BOSING</button>
    <div style="flex:1;min-width:140px;text-align:center"><div style="font-size:42px;font-weight:800" id="cpN">—</div><div style="opacity:.7">bosish/daqiqa</div></div></div>
    <div class="simbtns" style="margin-top:10px"><button id="cpM">Metronom (110): yoqish</button></div>
    <canvas class="simcv" id="cpCv" style="height:40px;margin-top:6px"></canvas><div class="simread" id="cpR">Ko'krakni bosish kabi tugmani tez-tez bosing (kamida 10 marta). To'g'ri sur'at: daqiqasiga 100–120.</div>`,
  init(){
    const T=[]; const B=document.getElementById('cpB'), N=document.getElementById('cpN'), R=document.getElementById('cpR'), M=document.getElementById('cpM');
    const cv=document.getElementById('cpCv'); let {c,w,h}=setupCanvas(cv); let met=false, last=0, raf;
    const tap=()=>{ const t=performance.now(); T.push(t); while(T.length>10) T.shift(); B.style.transform='scale(.94)'; setTimeout(()=>B.style.transform='',90);
      if(T.length>=4){ const r=Math.round(60000*(T.length-1)/(T[T.length-1]-T[0])); N.textContent=r; N.style.color=r<100?'#e0a03a':r>120?'#e0605a':'#3fb67a';
        R.innerHTML=r<100?"<b>Sekin.</b> Qon miyaga yetarli bosim bilan yetib bormaydi — tezroq bosing.":r>120?"<b>Juda tez.</b> Yurak orasida qonga to'lishga ulgurmaydi — biroz sekinroq.":"<b>To'g'ri sur'at!</b> Endi shu ritmni daqiqalab, charchamasdan ushlab turish kerak — har 2 daqiqada bosuvchini almashtiring."; } };
    B.addEventListener('pointerdown',e=>{e.preventDefault();tap();});
    M.onclick=()=>{ met=!met; M.textContent='Metronom (110): '+(met?"o'chirish":'yoqish'); M.classList.toggle('on',met); last=performance.now(); };
    const loop=t=>{ c.clearRect(0,0,w,h); if(met){ const ph=((t-last)%545)/545; c.fillStyle=cssVar('--gold'); c.globalAlpha=1-ph; c.beginPath(); c.arc(w/2,h/2,6+14*(1-ph),0,7); c.fill(); c.globalAlpha=1; } raf=requestAnimationFrame(loop); };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};

// ---------- B47: Ichimliklardagi qand ----------
SIMS.sugar = {
  title:"Tajriba: ichimlikda qancha qand bor?",
  html:`<div class="simbtns" id="sgP"></div><canvas class="simcv" id="sgCv" style="height:170px"></canvas><div class="simread" id="sgR"></div>`,
  init(){
    const D=[["Gazli ichimlik 0,5 l",53],["Energetik 0,45 l",49],["Qadoqli sharbat 0,33 l",33],["Shirin choy (2 qoshiq)",8],["Ayron / kefir",0],["Suv",0]];
    const P=document.getElementById('sgP'); P.innerHTML=D.map((d,i)=>`<button data-i="${i}" class="${i?'':'on'}">${d[0]}</button>`).join('');
    const cv=document.getElementById('sgCv'); let {c,w,h}=setupCanvas(cv);
    const show=i=>{ const g=D[i][1], sp=Math.round(g/4); c.clearRect(0,0,w,h); const x0=10,x1=w-10, X=v=>x0+v/60*(x1-x0);
      c.fillStyle='#e0a03a'; c.fillRect(x0,30,Math.max(2,X(g)-x0),36);
      [[25,'#3fb67a',"25 g — yaxshi chegara"],[50,'#e0605a',"50 g — eng ko'pi"]].forEach(([v,col,t])=>{ c.strokeStyle=col; c.setLineDash([4,3]); c.beginPath(); c.moveTo(X(v),18); c.lineTo(X(v),80); c.stroke(); c.setLineDash([]); c.fillStyle=col; c.font='10px sans-serif'; c.fillText(t,Math.min(X(v)-40,w-110),v==25?14:94); });
      for(let k=0;k<sp;k++){ const cx=16+(k%13)*Math.min(24,(w-20)/13), cy=118+Math.floor(k/13)*24; c.fillStyle='#f4f1e8'; c.fillRect(cx-7,cy-7,14,14); c.strokeStyle='#bbb'; c.strokeRect(cx-7,cy-7,14,14); }
      document.getElementById('sgR').innerHTML=`<b>${D[i][0]}:</b> ≈ ${g} g qand — ${sp} choy qoshiq (kubiklar). `+(g>=50?"Bitta ichimlik kunlik eng ko'p me'yordan oshdi.":g>=25?"Bitta ichimlik kunlik yaxshi chegaradan oshdi.":g>0?"Me'yor ichida, lekin kun davomida qo'shilib boradi.":"Qo'shilgan qand yo'q.")+` <span style="opacity:.7">Raqamlar taxminiy, brendga qarab farq qiladi — yorliqqa qarang.</span>`; };
    P.querySelectorAll('button').forEach(b=>b.onclick=()=>{ P.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); show(+b.dataset.i); });
    show(0);
  }
};

// ---------- B48: Ro'za va yoqilg'i ----------
SIMS.fasting = {
  title:"Tajriba: ovqatdan keyin soat sayin tana qaysi yoqilg'iga o'tadi?",
  html:`<canvas class="simcv" id="fsCv" style="height:172px"></canvas><label class="simlbl">Oxirgi ovqatdan beri: <b id="fsD">0</b> soat</label><input type="range" id="fsS" min="0" max="24" value="0" style="width:100%"><div class="simread" id="fsR"></div>`,
  init(){
    const cv=document.getElementById('fsCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('fsS');
    const mix=t=>{ const food=Math.max(0,1-t/4); const gly=t<2?0.1:Math.max(0.05,Math.min(0.6,0.6-(t-10)*0.04))*(t<4?t/4:1); const fat=Math.max(0.05,Math.min(0.75,0.05+t*0.035)); const ket=t<12?0:Math.min(0.25,(t-12)*0.025); const s=food+gly+fat+ket; return [food/s,gly/s,fat/s,ket/s]; };
    const col=['#e0a03a','#d97ab0','#7fd3a8','#7ab0e0'], nm=['Ovqatdan glyukoza','Jigar glikogeni','Yog\'','Ketonlar'];
    const draw=()=>{ const t=+S.value; c.clearRect(0,0,w,h);
      for(let x=0;x<w-10;x++){ const tt=x/(w-10)*24, m=mix(tt); let y=120; m.forEach((v,i)=>{ c.fillStyle=col[i]; c.fillRect(5+x,y-v*110,1,v*110); y-=v*110; }); }
      const X=5+t/24*(w-10); c.strokeStyle=cssVar('--text'); c.lineWidth=2; c.beginPath(); c.moveTo(X,6); c.lineTo(X,124); c.stroke(); c.lineWidth=1;
      c.font='10px sans-serif'; nm.forEach((n,i)=>{ const lx=6+(i%2)*(w/2), ly=138+Math.floor(i/2)*14; c.fillStyle=col[i]; c.fillRect(lx,ly,10,10); c.fillStyle=cssVar('--muted'); c.fillText(n,lx+14,ly+9); });
      c.fillStyle=cssVar('--muted'); [0,6,12,18,24].forEach(v=>c.fillText(v+'s',5+v/24*(w-24),132));
      document.getElementById('fsD').textContent=t;
      document.getElementById('fsR').innerHTML=t<4?"Ovqat hazm bo'lmoqda: asosiy yoqilg'i — ovqatdan kelgan glyukoza; ortig'i glikogen va yog' bo'lib saqlanmoqda.":t<12?"Jigar glikogeni qon qandini bir me'yorda ushlab turibdi, yog' ulushi asta oshmoqda. Ramazonda kunning katta qismi shu bosqichda.":t<18?"Glikogen kamaydi, tana ko'proq yog' yoqmoqda, jigar keton hosil qila boshladi. Hujayralarda «ichki tozalash» kuchayishi mumkin.":"Yog' va ketonlar asosiy yoqilg'iga aylanmoqda. Bunday uzoq ochlik hamma uchun ham mos emas — ayniqsa dori ichadiganlar uchun."; 
      document.getElementById('fsR').innerHTML+=` <span style="opacity:.7">Grafik sxematik; vaqtlar odamga qarab farq qiladi.</span>`; };
    S.oninput=draw; draw();
  }
};

// ---------- B49: Da'voni tekshirish ----------
SIMS.claimcheck = {
  title:"Tajriba: da'voni baholang — ishonchlimi yoki shubhali?",
  html:`<div id="ccQ" class="simread" style="font-size:16px;min-height:70px"></div>
    <div class="simbtns"><button id="ccY">✅ Ishonchli</button><button id="ccN">⚠️ Shubhali</button><button id="ccNx">Keyingisi ›</button></div>
    <div class="simread" id="ccR"></div><div class="simread" id="ccS" style="opacity:.7"></div>`,
  init(){
    const D=[["«Bu o't barcha kasalliklarni, hatto saratonni ham davolaydi! Shifokorlar yashiryapti!»",0,"«Hamma kasallikka davo» va «yashiryapti» — ikkita klassik aldov belgisi. Dalil yo'q, faqat hikoyalar."],
      ["«Ko'plab nazoratli tadqiqotlarga ko'ra, chekishni tashlash yurak xurujlari xavfini kamaytiradi.»",1,"Ko'plab tadqiqotlar va tizimli sharhlar bilan tasdiqlangan — ishonchli dalil."],
      ["«Qo'shnim shu suvni ichib, qandli diabetdan butunlay qutuldi, endi insulin kerakmas.»",0,"Bitta hikoya — eng zaif dalil. Insulinni o'zboshimchalik bilan to'xtatish hayot uchun xavfli."],
      ["«Vaksinalar ko'plab kasalliklardan o'limni keskin kamaytirgan.»",1,"Millionlab odamdagi kuzatuv va nazoratli tadqiqotlar bilan tasdiqlangan (30-dars)."],
      ["«Tabiiy mahsulot, shuning uchun hech qanday zarari yo'q — xohlagancha iching.»",0,"«Tabiiy» — «zararsiz» degani emas: ko'p zaharlar tabiiy; har qanday faol modda dozaga bog'liq (43-dars)."],
      ["«Faqat bugun! 70% chegirma! Ikki kunda 10 kilo ozing!»",0,"Shoshiltirish, katta va'da, tez natija — reklama, dalil emas. Tez ozish ko'pincha suv va mushak hisobiga."],
      ["«Antibiotiklar gripp virusiga ta'sir qilmaydi.»",1,"To'g'ri: antibiotiklar bakteriyalarga qarshi, viruslarga emas (44-dars)."]];
    let i=0, sc=0, n=0, done=false; const Q=document.getElementById('ccQ'), R=document.getElementById('ccR'), S=document.getElementById('ccS');
    const show=()=>{ Q.innerHTML=D[i][0]; R.innerHTML=''; done=false; S.textContent=`Natija: ${sc} / ${n}`; };
    const ans=a=>{ if(done) return; done=true; n++; const ok=a===D[i][1]; if(ok) sc++; R.innerHTML=(ok?'<b style="color:#3fb67a">To\'g\'ri.</b> ':'<b style="color:#e0605a">Unday emas.</b> ')+D[i][2]; S.textContent=`Natija: ${sc} / ${n}`; };
    document.getElementById('ccY').onclick=()=>ans(1); document.getElementById('ccN').onclick=()=>ans(0);
    document.getElementById('ccNx').onclick=()=>{ i=(i+1)%D.length; show(); };
    show();
  }
};

// ---------- B50: Umr ko'rish davomiyligi ----------
SIMS.lifespan = {
  title:"Tajriba: dunyo bo'yicha o'rtacha umr ko'rish davomiyligi",
  html:`<canvas class="simcv" id="lsCv" style="height:200px"></canvas><label class="simlbl">Yil: <b id="lsD">1800</b></label><input type="range" id="lsS" min="0" max="6" value="0" style="width:100%"><div class="simread" id="lsR"></div>`,
  init(){
    const D=[[1800,29,"Go'daklar o'limi juda yuqori: bolalarning taxminan uchdan biri besh yoshga yetmagan."],[1900,32,"Mikroblar nazariyasi, gigiyena va toza suv boy mamlakatlarda o'z ta'sirini ko'rsata boshladi."],[1950,46,"Antibiotiklar va vaksinalar keng tarqalmoqda."],[1970,57,"Vaksinatsiya dasturlari butun dunyoga yoyildi; 1980-yilda chechak yo'q qilindi."],[2000,66,"Go'daklar o'limi keskin kamaydi, tug'ruq xavfsizlashdi."],[2019,73,"Endi asosiy o'lim sabablari — yuqumli bo'lmagan kasalliklar: yurak, insult, saraton, diabet."],[2023,73,"Pandemiya yillaridagi pasayishdan keyin ko'rsatkich tiklandi. Eng uzoq hujjatlashtirilgan umr esa hamon 122 yil."]];
    const cv=document.getElementById('lsCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('lsS');
    const draw=()=>{ const k=+S.value; c.clearRect(0,0,w,h); const x0=30,x1=w-10,y0=h-22,y1=10, X=y=>x0+(y-1800)/(2023-1800)*(x1-x0), Y=v=>y0-v/125*(y0-y1);
      c.strokeStyle='#e0605a'; c.setLineDash([4,3]); c.beginPath(); c.moveTo(x0,Y(122)); c.lineTo(x1,Y(122)); c.stroke(); c.setLineDash([]); c.fillStyle='#e0605a'; c.font='10px sans-serif'; c.fillText('Eng uzoq umr — 122 yil',x0+4,Y(122)+12);
      c.fillStyle=cssVar('--muted'); [0,25,50,75,100].forEach(v=>c.fillText(v,4,Y(v)+3)); [1800,1850,1900,1950,2000].forEach(y=>c.fillText(y,X(y)-12,h-6));
      c.strokeStyle=cssVar('--gold'); c.lineWidth=2.5; c.beginPath(); D.slice(0,k+1).forEach((d,i)=>{ i?c.lineTo(X(d[0]),Y(d[1])):c.moveTo(X(d[0]),Y(d[1])); }); c.stroke(); c.lineWidth=1;
      D.slice(0,k+1).forEach(d=>{ c.fillStyle=cssVar('--gold'); c.beginPath(); c.arc(X(d[0]),Y(d[1]),3.5,0,7); c.fill(); });
      document.getElementById('lsD').textContent=D[k][0]; document.getElementById('lsR').innerHTML=`<b>${D[k][0]}: ≈ ${D[k][1]} yil.</b> ${D[k][2]} <span style="opacity:.7">Our World in Data / JSST ma'lumotlari, yaxlitlangan.</span>`; };
    S.oninput=draw; draw();
  }
};
