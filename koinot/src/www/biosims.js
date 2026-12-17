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
