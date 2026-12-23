// Kimyo tajribalari
// ---------- K1: Sham va idish ----------
SIMS.kCandle = {
  title:"Tajriba: idish ostidagi sham",
  html:`<canvas class="simcv" id="kcCv" style="height:230px"></canvas>
    <label class="simlbl">Idish hajmi: <b id="kcV">1 litr</b></label><input type="range" id="kcS" min="1" max="5" value="1" style="width:100%">
    <div class="simbtns"><button id="kcGo">Idishni yopish</button><button id="kcRe">Qaytadan</button></div><div class="simread" id="kcR"></div>`,
  init(){
    const cv=document.getElementById('kcCv'); let {c,w,h}=setupCanvas(cv), raf=0, last=performance.now(), on=false, t=0, o2=21, dead=false;
    const S=document.getElementById('kcS'), R=document.getElementById('kcR'), rate=()=>1.6/(+S.value);
    const reset=()=>{ on=false; t=0; o2=21; dead=false; document.getElementById('kcV').textContent=S.value+' litr'; R.innerHTML='Sham ochiq havoda yonyapti: kislorod yetarli. Idishni yoping.'; };
    const loop=ts=>{ const dt=Math.min(.05,(ts-last)/1000); last=ts;
      if(on&&!dead){ t+=dt; o2-=rate()*dt; if(o2<=16){ o2=16; dead=true; R.innerHTML=`Sham o'chdi. Idishda <b>${S.value} litr</b> havo bor edi. Kislorod 21% dan taxminan 16% ga tushdi: butunlay tugamadi, lekin alangaga yetmay qoldi. Devordagi tomchilar — reaksiyada hosil bo'lgan suv.`; }
        else R.innerHTML=`Kislorod: <b>${o2.toFixed(1)}%</b> · Vaqt: ${t.toFixed(1)} s (tezlashtirilgan)`; }
      c.clearRect(0,0,w,h); const b=h-24, k=.72+.07*(+S.value), jw=110*k, jh=170*k;
      c.strokeStyle=cssVar('--muted'); c.beginPath(); c.moveTo(20,b); c.lineTo(w-20,b); c.stroke();
      c.fillStyle='#f3ead2'; c.fillRect(w/2-11,b-62,22,62); c.strokeStyle='#444'; c.beginPath(); c.moveTo(w/2,b-62); c.lineTo(w/2,b-70); c.stroke();
      if(!dead){ const f=(on?Math.max(.35,(o2-15)/6):1)*(1+.06*Math.sin(ts/70)), fy=b-68, g=c.createRadialGradient(w/2,fy-12*f,1,w/2,fy-12*f,26*f); g.addColorStop(0,'#fff6c8'); g.addColorStop(.5,'#ffb43a'); g.addColorStop(1,'rgba(255,90,20,0)'); c.fillStyle=g; c.beginPath(); c.ellipse(w/2,fy-12*f,11*f,24*f,0,0,7); c.fill(); }
      else { c.strokeStyle='rgba(180,180,190,.6)'; c.beginPath(); for(let i=0;i<30;i++) c.lineTo(w/2+4*Math.sin(i/4+ts/300),b-72-i*1.6); c.stroke(); }
      if(on){ c.strokeStyle='rgba(150,200,255,.9)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(w/2-jw/2,b); c.lineTo(w/2-jw/2,b-jh+22); c.quadraticCurveTo(w/2-jw/2,b-jh,w/2-jw/2+22,b-jh); c.lineTo(w/2+jw/2-22,b-jh); c.quadraticCurveTo(w/2+jw/2,b-jh,w/2+jw/2,b-jh+22); c.lineTo(w/2+jw/2,b); c.stroke(); c.lineWidth=1;
        const n=Math.round((21-o2)*3); c.fillStyle='rgba(120,190,255,.85)'; for(let i=0;i<n;i++){ const s=i%2?1:-1, y=b-jh+30+(i*37%(jh-45)); c.beginPath(); c.arc(w/2+s*(jw/2-5),y,2.4,0,7); c.fill(); } }
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText('O₂',14,20); c.strokeRect(36,10,90,12); c.fillStyle='#5aa9ff'; c.fillRect(36,10,90*o2/21,12);
      raf=requestAnimationFrame(loop); };
    document.getElementById('kcGo').onclick=()=>{ if(dead) reset(); on=true; }; document.getElementById('kcRe').onclick=reset; S.oninput=reset; reset(); raf=requestAnimationFrame(loop);
    simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K2: Aralashmani ajratish ----------
SIMS.kSeparate = {
  title:"Tajriba: temir, qum va tuzni ajrating",
  html:`<canvas class="simcv" id="ksCv" style="height:170px"></canvas>
    <div class="simbtns" id="ksB"><button data-a="mag">🧲 Magnit</button><button data-a="suv">💧 Suv quyish</button><button data-a="fil">Filtrlash</button><button data-a="bug">🔥 Bug'latish</button><button data-a="re">Qaytadan</button></div><div class="simread" id="ksR"></div>`,
  init(){
    const cv=document.getElementById('ksCv'); let {c,w,h}=setupCanvas(cv); const R=document.getElementById('ksR'); let s;
    const P=[]; for(let i=0;i<150;i++) P.push({k:i%3,x:Math.random(),y:Math.random()});
    const COL=['#7d8798','#d9a45a','#ffffff'], NM=['Temir','Qum','Tuz'];
    const box=(x,y,bw,bh,ks,t,water)=>{ c.strokeStyle=cssVar('--muted'); c.strokeRect(x,y,bw,bh); if(water){ c.fillStyle='rgba(80,150,255,.28)'; c.fillRect(x+1,y+bh*.3,bw-2,bh*.7-1); }
      P.forEach(p=>{ if(ks.includes(p.k)){ c.fillStyle=COL[p.k]; c.fillRect(x+4+p.x*(bw-10),y+bh*.55+p.y*(bh*.45-7),4,4); c.strokeStyle='rgba(0,0,0,.35)'; c.strokeRect(x+4+p.x*(bw-10),y+bh*.55+p.y*(bh*.45-7),4,4); } }); c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.textAlign='center'; c.fillText(t,x+bw/2,y+bh+16); c.textAlign='left'; };
    const draw=()=>{ c.clearRect(0,0,w,h); const g=8,bw=(w-5*g)/4,y=14,bh=h-44;
      const main=[0,1,2].filter(k=>!s.out[k]&&!(k===2&&s.wet)); box(g,y,bw,bh,main,s.wet?'Tuzli suv':'Idish',s.wet);
      [0,1,2].forEach((k,i)=>box(g+(i+1)*(bw+g),y,bw,bh,s.out[k]?[k]:[],NM[k],false)); };
    const say=t=>{ R.innerHTML=t; draw(); }, reset=()=>{ s={wet:false,out:[false,false,false]}; say("Uchala modda aralash. Qaysi xossadan boshlaysiz?"); };
    const act={ mag(){ if(s.out[0]) return say("Temir allaqachon ajratilgan."); if(s.wet) { s.out[0]=true; return say("Temir suvdan ham tortib olindi, lekin nam temir tez zanglaydi. Quruq holda ajratgan yaxshiroq."); } s.out[0]=true; say("<b>Magnit</b> temirni tortib oldi. Qum va tuz magnitga befarq."); },
      suv(){ if(s.out[2]) return say("Tuz allaqachon ajratilgan."); if(s.wet) return say("Suv allaqachon quyilgan."); s.wet=true; say("Tuz <b>erib</b>, ko'zdan yo'qoldi. Qum esa tagida qoldi. Tuz yo'qolmadi: suvni tatisangiz, sho'r."); },
      fil(){ if(!s.wet) return say("Quruq aralashmani filtrdan o'tkazib bo'lmaydi: hammasi ustida qoladi. Avval bittasini eritish kerak."); if(!s.out[0]) return say("Filtrda qum va temir birga qoldi. Avval magnit ishlating."); if(s.out[1]) return say("Qum allaqachon ajratilgan."); s.out[1]=true; say("Filtr <b>qumni</b> ushlab qoldi, tuzli suv o'tib ketdi."); },
      bug(){ if(!s.wet) return say("Hozir bug'latadigan suv yo'q."); if(!s.out[1]) return say("Suvni hozir bug'latsangiz, tuz yana qum bilan aralashib qoladi. Avval filtrlang."); s.wet=false; s.out[2]=true; say("Suv <b>bug'</b> bo'lib uchdi, oq tuz qoldi. Uchalasi ajraldi! 🎉 Dengiz ustida Quyosh ham har kuni shu ishni qiladi: tuz qoladi, chuchuk suv ko'tariladi."); }, re:reset };
    document.querySelectorAll('#ksB button').forEach(b=>b.onclick=()=>act[b.dataset.a]()); reset();
  }
};
// ---------- K3: Davriy jadval (1–20) ----------
const KEL=[["H","Vodorod","nm","Eng yengil element. Suv, yulduzlar va sizning tanangizda bor."],["He","Geliy","ng","Tinch gaz. Sharlarni havoga ko'taradi, birinchi marta Quyosh nurida topilgan."],["Li","Litiy","al","Eng yengil metall. Telefoningiz batareyasida."],["Be","Berilliy","er","Yengil va qattiq metall. Kosmik teleskop oynalarida ishlatiladi."],["B","Bor","mt","Issiqqa chidamli shisha tarkibida."],["C","Uglerod","nm","Hayot elementi: ko'mirda ham, olmosda ham, DNKda ham."],["N","Azot","nm","Havoning 78 foizi. Oqsillarning zaruriy qismi."],["O","Kislorod","nm","Nafas va olov elementi. Tanangiz og'irligining 65 foizi."],["F","Ftor","ha","Eng «ochko'z» element. Birikmasi tish emalini mustahkamlaydi."],["Ne","Neon","ng","Tinch gaz. Qizil-to'q sariq reklama chiroqlarida."],["Na","Natriy","al","Suvda shiddatli metall. Osh tuzining yarmi."],["Mg","Magniy","er","Barg xlorofillining markazidagi atom."],["Al","Alyuminiy","mm","Yer po'stida eng ko'p metall. Samolyot, qozon, folga."],["Si","Kremniy","mt","Qum va shisha asosi. Kompyuter chiplari undan."],["P","Fosfor","nm","Suyak, DNK va gugurt qutisining yonida."],["S","Oltingugurt","nm","Sariq kukun. Sarimsoq va piyoz hidi uning birikmalaridan."],["Cl","Xlor","ha","Zaharli gaz, lekin suvni mikroblardan tozalaydi va tuz tarkibida."],["Ar","Argon","ng","«Dangasa» gaz. Havoning qariyb 1 foizi."],["K","Kaliy","al","Asab va yurak ishida zarur. O'rik va bananda ko'p."],["Ca","Kalsiy","er","Suyak, tish, ohak va marmar elementi."]];
const KFAM={al:["Ishqoriy metallar","#e0705a"],er:["Ishqoriy-yer metallari","#e0a04a"],mm:["Boshqa metallar","#8aa0b8"],mt:["Yarim metallar","#7ab08a"],nm:["Nometallar","#5aa0e0"],ha:["Galogenlar","#b07ae0"],ng:["Inert (tinch) gazlar","#d070a8"]};
SIMS.kPtable = {
  title:"Tajriba: birinchi yigirmata element",
  html:`<div id="kpT" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px"></div><div class="simread" id="kpR">Biror katakni bosing. Bir xil rang — bir oila.</div>`,
  init(){
    const pos=[1,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2], row=[1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4], T=document.getElementById('kpT');
    T.innerHTML=KEL.map((e,i)=>`<button data-i="${i}" style="grid-column:${pos[i]};grid-row:${row[i]};background:${KFAM[e[2]][1]};color:#10131f;border:2px solid transparent;border-radius:8px;padding:5px 0;font-weight:700;line-height:1.1;min-width:0"><small style="opacity:.75;font-weight:400;font-size:10px">${i+1}</small><br>${e[0]}</button>`).join('');
    const sh=[2,8,8,2];
    T.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i,e=KEL[i],f=e[2]; let z=i+1,q=[]; for(const m of sh){ if(z<=0)break; q.push(Math.min(z,m)); z-=m; }
      T.querySelectorAll('button').forEach(x=>{ const same=KEL[+x.dataset.i][2]===f; x.style.opacity=same?1:.35; x.style.borderColor=x===b?cssVar('--gold'):'transparent'; });
      document.getElementById('kpR').innerHTML=`<b>${i+1}. ${e[1]} (${e[0]})</b> — ${KFAM[f][0]}<br>${e[3]}<br>Protonlar: ${i+1} · Elektron qavatlari: ${q.join(', ')}`; });
  }
};
// ---------- K4: Atomni yig'ish ----------
SIMS.kShells = {
  title:"Tajriba: atomni yig'ing",
  html:`<canvas class="simcv" id="khCv" style="height:240px"></canvas><label class="simlbl">Elektronlar (va protonlar) soni: <b id="khN">1</b></label><input type="range" id="khS" min="1" max="20" value="1" style="width:100%"><div class="simread" id="khR"></div>`,
  init(){
    const cv=document.getElementById('khCv'); let {c,w,h}=setupCanvas(cv), raf=0; const S=document.getElementById('khS'), sh=[2,8,8,2];
    const q=()=>{ let z=+S.value,r=[]; for(const m of sh){ if(z<=0)break; r.push(Math.min(z,m)); z-=m; } return r; };
    const txt=()=>{ const n=+S.value,e=KEL[n-1],r=q(),v=r[r.length-1]; let f;
      if(e[2]==='ng') f="Tashqi qavat <b>to'la</b>. Tinch: hech kim bilan ishi yo'q.";
      else if(n===1) f="1 ta elektroni bor, to'lishi uchun yana 1 ta kerak. Berishi ham, baham ko'rishi ham mumkin.";
      else if(n===4||n===5) f=`Tashqarida ${v} ta. ${n===4?'Berilliy':'Bor'} kichik atom, elektronlarini ko'pincha <b>baham ko'radi</b>.`;
      else if(v<=3) f=`Tashqarida ${v} ta: ularni <b>berib</b> yuborish oson. Metall fe'li.`; else if(v===4) f="Tashqarida 4 ta: bermaydi ham, olmaydi ham, <b>baham ko'radi</b> — to'rtta bog'.";
      else f=`Tashqarida ${v} ta: yana <b>${8-v} ta olsa</b> to'ladi. Vodorod bilan: ${['','','','','',e[0]+'H₃','H₂'+e[0],'H'+e[0]][v]}.`;
      document.getElementById('khN').textContent=n; document.getElementById('khR').innerHTML=`<b>${e[1]} (${e[0]})</b> · qavatlar: ${r.join(', ')}<br>${f}`; };
    const loop=ts=>{ c.clearRect(0,0,w,h); const x=w/2,y=h/2,r=q(),n=+S.value; c.fillStyle='#d8604a'; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.fillStyle='#fff'; c.font='bold 13px sans-serif'; c.textAlign='center'; c.fillText('+'+n,x,y+5); c.textAlign='left';
      r.forEach((k,i)=>{ const R=36+i*25, last=i===r.length-1; c.strokeStyle=last?cssVar('--gold'):cssVar('--muted'); c.globalAlpha=last?.9:.45; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.globalAlpha=1;
        for(let j=0;j<k;j++){ const a=j/k*Math.PI*2+ts/(1600+i*900)*(i%2?-1:1); c.fillStyle=last?'#ffd76a':'#6ab0ff'; c.beginPath(); c.arc(x+R*Math.cos(a),y+R*Math.sin(a),5,0,7); c.fill(); }
      });
      raf=requestAnimationFrame(loop); };
    S.oninput=txt; txt(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K5: Bog' turi ----------
SIMS.kBond = {
  title:"Tajriba: ikki atom uchrashganda",
  html:`<div class="simbtns" id="kbA"></div><div class="simbtns" id="kbB" style="margin-top:6px"></div><canvas class="simcv" id="kbCv" style="height:170px"></canvas><div class="simread" id="kbR"></div>`,
  init(){
    const EL={Na:["Natriy",.93,1],Mg:["Magniy",1.31,1],H:["Vodorod",2.2,0],C:["Uglerod",2.55,0],O:["Kislorod",3.44,0],Cl:["Xlor",3.16,0]};
    const K={"Cl-Na":["Osh tuzi, NaCl","ovqatimizdagi tuz"],"H-O":["Suv, H₂O","hayot suyuqligi"],"C-O":["Karbonat angidrid, CO₂","nafasimiz bilan chiqadi, barg uni oladi"],"C-H":["Metan, CH₄","oshxonadagi tabiiy gaz"],"H-H":["Vodorod gazi, H₂","eng yengil gaz, yoqilg'i"],"O-O":["Kislorod gazi, O₂","nafasimiz"],"Cl-Cl":["Xlor gazi, Cl₂","zaharli, suvni zararsizlantiradi"],"Cl-H":["Vodorod xlorid, HCl","suvdagi eritmasi oshqozon kislotasi"],"C-C":["Olmos va grafit","faqat ugleroddan"],"Na-Na":["Natriy metalli","yumshoq, tok o'tkazadi"],"Mg-Mg":["Magniy metalli","yengil, qotishmalarda ishlatiladi"],"Mg-O":["Magniy oksid, MgO","juda chidamli, pech g'ishti"],"Na-O":["Natriy oksid, Na₂O","shisha tarkibida"],"Cl-Mg":["Magniy xlorid, MgCl₂","dengiz suvida bor"],"C-Cl":["Tetraxlormetan, CCl₄","zaharli erituvchi, endi kam ishlatiladi"],"Mg-Na":["Metallar aralashmasi","kimyoviy birikma emas"]};
    const cv=document.getElementById('kbCv'); let {c,w,h}=setupCanvas(cv), a='Na', b='Cl', raf=0, t0=performance.now();
    const mk=(id,g,s)=>{ const d=document.getElementById(id); d.innerHTML=Object.keys(EL).map(k=>`<button data-k="${k}" class="${k===g()?'on':''}">${k}</button>`).join(''); d.querySelectorAll('button').forEach(x=>x.onclick=()=>{ s(x.dataset.k); d.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x)); t0=performance.now(); txt(); }); };
    const kind=()=>{ const A=EL[a],B=EL[b],df=Math.abs(A[1]-B[1]); if(A[2]&&B[2]) return 'met'; if(A[2]!==B[2]&&!(a==='H'||b==='H')) return 'ion'; if(A[2]!==B[2]) return 'gid'; return df<.5?'kov':'qut'; };
    const txt=()=>{ const k=kind(), key=[a,b].sort().join('-'), m=K[key], df=Math.abs(EL[a][1]-EL[b][1]).toFixed(2);
      const T={ion:"<b>Ion bog'</b>: elektron to'liq o'tadi, ikki zaryad bir-birini tortadi.",kov:"<b>Kovalent bog'</b>: elektronlar deyarli teng baham ko'riladi.",qut:"<b>Qutbli kovalent bog'</b>: elektronlar umumiy, lekin kuchliroq atom tomonga og'ishgan.",met:"<b>Metall bog'</b>: tashqi elektronlar umumiy «dengiz» bo'lib oqadi.",gid:"<b>Gidrid</b>: bu juftlikda vodorod elektron oladi — kam uchraydigan holat."}[k];
      document.getElementById('kbR').innerHTML=`${EL[a][0]} + ${EL[b][0]}: ${T}<br>Elektromanfiylik farqi: ${df}${m?`<br>Natija: <b>${m[0]}</b> — ${m[1]}.`:''}`; };
    const loop=ts=>{ c.clearRect(0,0,w,h); const p=Math.min(1,(ts-t0)/1400), e=1-Math.pow(1-p,3), k=kind(), y=h/2, d=w*.36-(w*.36-48)*e, x1=w/2-d, x2=w/2+d, s=EL[a][1]-EL[b][1];
      const at=(x,n,col)=>{ c.fillStyle=col; c.globalAlpha=.85; c.beginPath(); c.arc(x,y,40,0,7); c.fill(); c.globalAlpha=1; c.fillStyle='#10131f'; c.font='bold 20px sans-serif'; c.textAlign='center'; c.fillText(n,x,y+7); };
      const pos='#e8a07a', neg='#8ab8f0', neu='#a8d0a8'; let ca=neu,cb=neu,la=a,lb=b;
      if((k==='ion'||k==='gid')&&p>.6){ if(s<0){ ca=pos; cb=neg; } else { ca=neg; cb=pos; } }
      at(x1,la,ca); at(x2,lb,cb); c.font='bold 18px sans-serif'; c.fillStyle=cssVar('--gold');
      if((k==='ion'||k==='gid')&&p>.6){ c.fillText(s<0?'+':'−',x1-24,y-36); c.fillText(s<0?'−':'+',x2+24,y-36); }
      if(k==='qut'&&p>.6){ c.fillText(s<0?'δ+':'δ−',x1-24,y-40); c.fillText(s<0?'δ−':'δ+',x2+24,y-40); }
      c.fillStyle='#ffd76a'; const dot=(x,yy)=>{ c.beginPath(); c.arc(x,yy,5,0,7); c.fill(); };
      if(k==='ion'||k==='gid'){ const f=s<0?x1+34:x2-34, g=s<0?x2-34:x1+34; dot(f+(g-f)*Math.min(1,p*1.5),y-30); }
      else if(k==='met'){ for(let i=0;i<8;i++) dot(w/2+Math.cos(ts/500+i*1.7)*(d+34),y+Math.sin(ts/380+i*2.3)*46); }
      else { const o=Math.max(-20,Math.min(20,-s*14))*e; dot(w/2+o,y-9+4*Math.sin(ts/200)); dot(w/2+o,y+9-4*Math.sin(ts/200)); }
      c.textAlign='left'; raf=requestAnimationFrame(loop); };
    mk('kbA',()=>a,v=>a=v); mk('kbB',()=>b,v=>b=v); txt(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K6: Molekula shakli ----------
SIMS.kShape = {
  title:"Tajriba: molekulalarni aylantiring",
  html:`<div class="simbtns" id="kmB"><button data-m="co2">CO₂</button><button data-m="bf3">BF₃</button><button data-m="ch4">CH₄</button><button data-m="nh3">NH₃</button><button data-m="h2o" class="on">H₂O</button></div><canvas class="simcv" id="kmCv" style="height:240px;touch-action:pan-y"></canvas><div class="simread" id="kmR"></div>`,
  init(){
    const D=Math.PI/180, bent=(ang)=>[[Math.sin(ang/2*D),-Math.cos(ang/2*D),0],[-Math.sin(ang/2*D),-Math.cos(ang/2*D),0]];
    const pyr=(ang)=>{ const st=Math.sin(ang/2*D)*2/Math.sqrt(3), ct=Math.sqrt(1-st*st); return [0,120,240].map(a=>[st*Math.cos(a*D),-ct,st*Math.sin(a*D)]); };
    const T=pyr(109.47);
    const M={co2:{c:['C','#777f8c'],o:['O','#e0605a'],b:[[1,0,0],[-1,0,0]],l:[],t:"<b>Karbonat angidrid, CO₂</b> — to'g'ri chiziq, 180°. Ikki tomoni teng tortadi, shuning uchun molekula qutbsiz va xona haroratida gaz."},
      bf3:{c:['B','#e0a87a'],o:['F','#8ad06a'],b:[0,120,240].map(a=>[Math.cos(a*D),Math.sin(a*D),0]),l:[],t:"<b>Bor ftorid, BF₃</b> — yassi uchburchak, 120°. Uchta bog' bir tekislikda bir-biridan qochgan."},
      ch4:{c:['C','#777f8c'],o:['H','#e8ecf4'],b:[[0,1,0],...T],l:[],t:"<b>Metan, CH₄</b> — tetraedr, 109,5°. To'rtta bog' uch o'lchamda bir xil uzoqlikda."},
      nh3:{c:['N','#5a80e0'],o:['H','#e8ecf4'],b:pyr(107),l:[[0,1,0]],t:"<b>Ammiak, NH₃</b> — past piramida, 107°. Tepadagi sariq bulut — ko'rinmas elektron jufti, u bog'larni pastga itaradi."},
      h2o:{c:['O','#e0605a'],o:['H','#e8ecf4'],b:bent(104.5),l:[[0,.58,.81],[0,.58,-.81]],t:"<b>Suv, H₂O</b> — bukilgan, 104,5°. Ikkita ko'rinmas juft vodorodlarni bir-biriga yaqinlashtiradi. Dengizlar shu burchakka qarz."}};
    const cv=document.getElementById('kmCv'); let {c,w,h}=setupCanvas(cv), m=M.h2o, ry=-.5, rx=.2, drag=null, raf=0, last=performance.now();
    const rot=([x,y,z])=>{ const X=x*Math.cos(ry)+z*Math.sin(ry), Z=-x*Math.sin(ry)+z*Math.cos(ry); return [X,y*Math.cos(rx)-Z*Math.sin(rx),y*Math.sin(rx)+Z*Math.cos(rx)]; };
    const ball=(p,r,col,t)=>{ const s=1+p[2]*.18, x=w/2+p[0]*78*s, y=h/2-p[1]*78*s, g=c.createRadialGradient(x-r*.35*s,y-r*.35*s,1,x,y,r*s); g.addColorStop(0,'#fff'); g.addColorStop(.35,col); g.addColorStop(1,'rgba(20,24,40,.95)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r*s,0,7); c.fill(); c.fillStyle='#10131f'; c.font='bold '+Math.round(13*s)+'px sans-serif'; c.textAlign='center'; c.fillText(t,x,y+5); c.textAlign='left'; };
    const loop=ts=>{ const dt=(ts-last)/1000; last=ts; if(!drag) ry+=dt*.45; c.clearRect(0,0,w,h); const it=[{z:0,f:()=>ball([0,0,0],27,m.c[1],m.c[0])}];
      m.b.forEach(v=>{ const p=rot(v), s=1+p[2]*.18; it.push({z:p[2]*.5,f:()=>{ c.strokeStyle='#aab2c4'; c.lineWidth=7; c.beginPath(); c.moveTo(w/2,h/2); c.lineTo(w/2+p[0]*78*s,h/2-p[1]*78*s); c.stroke(); c.lineWidth=1; }}); it.push({z:p[2],f:()=>ball(p,19,m.o[1],m.o[0])}); });
      m.l.forEach(v=>{ const p=rot(v); it.push({z:p[2]*.6,f:()=>{ const x=w/2+p[0]*40,y=h/2-p[1]*40; c.fillStyle='rgba(255,215,90,.45)'; c.beginPath(); c.ellipse(x,y,26,15,Math.atan2(-p[1],p[0]),0,7); c.fill(); }}); });
      it.sort((a,b)=>a.z-b.z).forEach(o=>o.f()); c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText('Barmoq bilan aylantiring',10,h-10); raf=requestAnimationFrame(loop); };
    cv.onpointerdown=e=>{ drag=[e.clientX,e.clientY]; try{cv.setPointerCapture(e.pointerId)}catch(_){} }; cv.onpointermove=e=>{ if(!drag) return; ry+=(e.clientX-drag[0])/90; rx=Math.max(-1.2,Math.min(1.2,rx+(e.clientY-drag[1])/90)); drag=[e.clientX,e.clientY]; }; cv.onpointerup=cv.onpointercancel=()=>drag=null;
    const R=document.getElementById('kmR'); R.innerHTML=m.t; document.querySelectorAll('#kmB button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#kmB button').forEach(x=>x.classList.toggle('on',x===b)); m=M[b.dataset.m]; R.innerHTML=m.t; });
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
