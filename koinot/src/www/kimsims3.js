// Kimyo tajribalari — III bo'lim (14–19)
// ---------- K14: Eruvchanlik ----------
SIMS.kSolve = {
  title:"Tajriba: suvga qancha sig'adi?",
  html:`<div class="simbtns" id="kslB"></div><canvas class="simcv" id="kslCv" style="height:210px"></canvas><label class="simlbl">Harorat: <b id="kslTl"></b></label><input type="range" id="kslT" min="0" max="100" value="20" style="width:100%"><label class="simlbl">100 g suvga solindi: <b id="kslMl"></b></label><input type="range" id="kslM" min="0" max="500" step="5" value="60" style="width:100%"><div class="simread" id="kslR"></div>`,
  init(){
    const Q=[["Osh tuzi",[35.7,36,36.6,37.3,38.4,39.2],'#fff',100],["Shakar",[179,204,238,287,362,487],'#f6e6c4',500],["Selitra",[13,32,64,110,169,246],'#cfe0ff',300]];
    const cv=document.getElementById('kslCv'); let {c,w,h}=setupCanvas(cv), i=0; const B=document.getElementById('kslB'),T=document.getElementById('kslT'),M=document.getElementById('kslM'); B.innerHTML=Q.map((q,j)=>`<button data-j="${j}">${q[0]}</button>`).join('');
    const S=(a,t)=>{ const k=Math.min(4,Math.floor(t/20)); return a[k]+(a[k+1]-a[k])*(t-k*20)/20; };
    const draw=()=>{ const q=Q[i],t=+T.value,m=+M.value,s=S(q[1],t),un=Math.max(0,m-s),dis=Math.min(m,s); c.clearRect(0,0,w,h); const bx=16,bw=w*.34,by=26,bh=h-52; c.fillStyle=`rgba(${80+t},150,${255-t},.28)`; c.fillRect(bx,by+18,bw,bh-18);
      for(let k=0;k<dis/q[3]*90;k++){ c.fillStyle=q[2]; c.globalAlpha=.75; c.beginPath(); c.arc(bx+7+(k*53%97)/97*(bw-14),by+26+(k*31%89)/89*(bh-34),1.7,0,7); c.fill(); } c.globalAlpha=1;
      const n=Math.min(130,un/q[3]*180); for(let k=0;k<n;k++){ const col=k%16,row=Math.floor(k/16); c.fillStyle=q[2]; c.strokeStyle='rgba(0,0,0,.4)'; const x=bx+4+col*(bw-10)/16,y=by+bh-7-row*6; c.fillRect(x,y,6,6); c.strokeRect(x,y,6,6); }
      c.strokeStyle='#a8c8f0'; c.lineWidth=2.5; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke(); c.lineWidth=1;
      const gx=bx+bw+42,gw=w-gx-10,gy=h-26,gh=h-50,X=v=>gx+v/100*gw,Y=v=>gy-v/q[3]*gh; c.strokeStyle=cssVar('--muted'); c.beginPath(); c.moveTo(gx,20); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke(); c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; [0,50,100].forEach(v=>c.fillText(v+'°',X(v)-8,gy+13)); [0,.5,1].forEach(f=>c.fillText(Math.round(q[3]*f),gx-24,Y(q[3]*f)+3));
      c.strokeStyle=cssVar('--gold'); c.lineWidth=2.5; c.beginPath(); for(let v=0;v<=100;v+=5) c.lineTo(X(v),Y(S(q[1],v))); c.stroke(); c.lineWidth=1; c.fillStyle=un>0?'#e0605a':'#3fb67a'; c.beginPath(); c.arc(X(t),Y(Math.min(m,q[3])),6,0,7); c.fill();
      document.getElementById('kslTl').textContent=t+' °C'; document.getElementById('kslMl').textContent=m+' g'; document.getElementById('kslR').innerHTML=`Eridi: <b>${Math.round(dis)} g</b>`+(un>.5?` · tubida: <b>${Math.round(un)} g</b><br>Eritma to'yindi. ${i===0?"Tuzga isitish deyarli yordam bermaydi: chiziq deyarli tekis.":"Isitsangiz, yana sig'adi. Keyin sovitsangiz, ortiqchasi kristall bo'lib chiqadi."}`:"<br>Hammasi erib ketdi, yana joy bor."); };
    const pick=j=>{ i=j; M.max=Q[j][3]; if(+M.value>Q[j][3]) M.value=Q[j][3]; B.querySelectorAll('button').forEach((b,x)=>b.classList.toggle('on',x===j)); draw(); }; B.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.j)); T.oninput=M.oninput=draw; pick(0);
  }
};
// karam indikatori rangi
function kKaram(p){ const S=[[1,[214,30,60]],[3,[226,70,110]],[5,[176,70,150]],[7,[120,80,180]],[8.5,[70,110,190]],[10,[50,150,150]],[12,[70,170,90]],[13.5,[200,200,60]]]; if(p<=S[0][0]) return S[0][1]; for(let i=1;i<S.length;i++) if(p<=S[i][0]){ const f=(p-S[i-1][0])/(S[i][0]-S[i-1][0]); return S[i][1].map((v,k)=>Math.round(S[i-1][1][k]+(v-S[i-1][1][k])*f)); } return S[S.length-1][1]; }
// ---------- K15: Neytrallanish ----------
SIMS.kNeutral = {
  title:"Tajriba: karam suvini tinchlantiring",
  html:`<canvas class="simcv" id="kneCv" style="height:210px"></canvas><div class="simbtns"><button id="kneA">🍋 Kislota tomchisi</button><button id="kneB">🧼 Ishqor tomchisi</button><button id="kneQ">Topshiriq</button></div><div class="simread" id="kneR"></div>`,
  init(){
    const cv=document.getElementById('kneCv'); let {c,w,h}=setupCanvas(cv), n=0, made=0, D=[], raf=0, last=performance.now(), col=[120,80,180], msg="Binafsha — neytral. Kislota yoki ishqor tomizing.", fl=0;
    const pH=()=>n===0?7:n>0?-Math.log10(n*1e-3):14+Math.log10(-n*1e-3), R=()=>{ document.getElementById('kneR').innerHTML=`H⁺ ortiqcha: <b>${Math.max(0,n)}</b> · OH⁻ ortiqcha: <b>${Math.max(0,-n)}</b> · hosil bo'lgan suv: <b>${made}</b><br>${msg}`; };
    const drop=s=>{ D.push({y:0,s}); }, land=s=>{ if(n*s<0){ made++; fl=1; } n+=s; msg=n===0?"<b>Neytral!</b> Kislota ham, ishqor ham qolmadi: suv va tuz.":n>0?"Kislotali: proton (H⁺) ortiqcha.":"Ishqoriy: OH⁻ ortiqcha."; R(); };
    const loop=ts=>{ const dt=Math.min(.05,(ts-last)/1000); last=ts; const t=kKaram(pH()); col=col.map((v,i)=>v+(t[i]-v)*.08); c.clearRect(0,0,w,h); const bx=w/2-70,by=62,bw=140,bh=h-78; c.fillStyle=`rgb(${col.map(Math.round)})`; c.globalAlpha=.85; c.fillRect(bx,by+20,bw,bh-20); c.globalAlpha=1;
      const m=Math.abs(n); c.font='bold 13px sans-serif'; c.fillStyle='#fff'; c.textAlign='center'; for(let i=0;i<Math.min(m,24);i++) c.fillText(n>0?'H⁺':'OH⁻',bx+20+(i%5)*25+4*Math.sin(ts/300+i),by+44+Math.floor(i/5)*22+3*Math.cos(ts/260+i*2)); if(fl>0){ fl-=dt; c.globalAlpha=Math.max(0,fl); c.fillText('H₂O',w/2,by+12); c.globalAlpha=1; }
      c.strokeStyle='#a8c8f0'; c.lineWidth=2.5; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke(); c.lineWidth=1; D=D.filter(d=>{ d.y+=190*dt; c.fillStyle=d.s>0?'#ffe15a':'#8fe0c8'; c.beginPath(); c.arc(w/2+(d.s>0?-22:22),d.y+6,6,0,7); c.fill(); if(d.y>by+14){ land(d.s); return false; } return true; }); c.textAlign='left'; raf=requestAnimationFrame(loop); };
    document.getElementById('kneA').onclick=()=>{ if(n+D.length<20) drop(1); }; document.getElementById('kneB').onclick=()=>{ if(n-D.length>-20) drop(-1); }; document.getElementById('kneQ').onclick=()=>{ D=[]; made=0; n=(3+Math.floor(Math.random()*7))*(Math.random()<.5?1:-1); msg="Noma'lum eritma berildi. Uni aniq <b>neytral</b> holatga keltiring: bir tomchi ham ortiq bo'lmasin."; R(); };
    R(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K16: pH shkalasi ----------
SIMS.kPh = {
  title:"Tajriba: pH bo'ylab sayohat",
  html:`<canvas class="simcv" id="kphCv" style="height:170px"></canvas><label class="simlbl">pH: <b id="kphL"></b></label><input type="range" id="kphS" min="0" max="140" value="70" style="width:100%"><div class="simread" id="kphR"></div>`,
  init(){
    const Q=[[1.8,"Oshqozon shirasi","oziqni parchalaydi, mikrobni o'ldiradi"],[2.2,"Limon sharbati","nordon, lekin foydali"],[2.6,"Kola","shakar nordonligini yashiradi"],[2.9,"Sirka","5–9 foizli"],[4.3,"Pomidor","yengil nordon"],[4.6,"Qatiq","bakteriyalar kislotasi sutni ivitgan"],[5.1,"Qahva va teri yuzasi","teri pardasi mikroblarga qarshi"],[5.6,"Toza yomg'ir","karbonat angidrid erigan"],[6.6,"Sut","deyarli neytral"],[7,"Toza suv","25 darajada, neytral"],[7.4,"Qon","7,35–7,45 — qat'iy qo'riqlanadi"],[8.1,"Dengiz suvi","karbonat buferi"],[8.4,"Choy sodasi eritmasi","kuchsiz ishqor"],[9.8,"Kir sovuni","yog'ni sovunlaydi"],[11.5,"Nashatir spirti","bug'i o'tkir"],[12.5,"Oqartirgich va ohakli suv","teri va ko'zga xavfli"],[13.7,"Quvur tozalagich","kuchli ishqor: juda xavfli!"]];
    const cv=document.getElementById('kphCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('kphS'), rgb=p=>`rgb(${kKaram(p)})`;
    const draw=()=>{ const p=+S.value/10; let b=Q[0]; Q.forEach(q=>{ if(Math.abs(q[0]-p)<Math.abs(b[0]-p)) b=q; }); c.clearRect(0,0,w,h); const x0=16,x1=w-16,X=v=>x0+v/14*(x1-x0),y=104; for(let v=0;v<14;v+=.1){ c.fillStyle=rgb(v); c.fillRect(X(v),y,X(.1)-x0+1,22); } c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; c.textAlign='center'; for(let v=0;v<=14;v++) c.fillText(v,X(v),y+36); c.fillText("nordon",X(2),y+52); c.fillText("neytral",X(7),y+52); c.fillText("ishqoriy",X(12),y+52);
      Q.forEach(q=>{ c.fillStyle=q===b?cssVar('--gold'):cssVar('--muted'); c.beginPath(); c.arc(X(q[0]),y-7,q===b?5:2.5,0,7); c.fill(); }); c.strokeStyle='#fff'; c.lineWidth=2; c.strokeRect(X(p)-2,y-3,4,28); c.lineWidth=1; c.fillStyle=rgb(p); c.beginPath(); c.arc(w/2,44,30,0,7); c.fill(); c.fillStyle='#fff'; c.font='bold 17px sans-serif'; c.fillText(p.toFixed(1).replace('.',','),w/2,50); c.textAlign='left';
      const d=Math.abs(7-p), k=Math.pow(10,d), t=k<1000?Math.round(k):k<1e6?Math.round(k/1000)+' ming':(k/1e6).toFixed(k<1e7?1:0).replace('.',',')+' million'; document.getElementById('kphL').textContent=p.toFixed(1).replace('.',','); document.getElementById('kphR').innerHTML=`Eng yaqini: <b>${b[1]}</b> (pH ${String(b[0]).replace('.',',')}) — ${b[2]}.<br>`+(d<.05?"Neytral: H⁺ va OH⁻ teng.":p<7?`Toza suvdan <b>${t}</b> marta nordonroq.`:`Protoni toza suvdagidan <b>${t}</b> marta kam.`); };
    S.oninput=draw; draw();
  }
};
// ---------- K17: Alanga rangi ----------
SIMS.kFlame = {
  title:"Tajriba: alangadagi barmoq izi",
  html:`<div class="simbtns" id="kflB"></div><canvas class="simcv" id="kflCv" style="height:220px"></canvas><div class="simbtns"><button id="kflQ">🕵 Noma'lum kukun</button></div><div class="simread" id="kflR">Tuzni tanlang: sim uchidagi kukun alangaga tutiladi.</div>`,
  init(){
    const Q=[["Natriy",[255,200,40],[589],"sariq","osh tuzi, soda"],["Kaliy",[190,130,240],[404,766],"och binafsha","selitra, kul"],["Stronsiy",[235,40,50],[461,606,640,675],"to'q qizil","mushaklarda"],["Bariy",[150,225,80],[455,493,524,553],"sarg'ish-yashil","mushaklarda, zaharli"],["Mis",[40,200,150],[465,511,522,578],"ko'k-yashil","kuporos"],["Kalsiy",[240,110,50],[422,555,622],"g'isht-qizil","ohak, gips"]];
    const cv=document.getElementById('kflCv'); let {c,w,h}=setupCanvas(cv), sel=-1, sec=-1, raf=0, col=[90,140,255]; const B=document.getElementById('kflB'), R=document.getElementById('kflR'); B.innerHTML=Q.map((q,i)=>`<button data-i="${i}">${q[0]}</button>`).join('');
    const wl=l=>{ let r=0,g=0,b=0; if(l<440){ r=(440-l)/60; b=1; } else if(l<490){ g=(l-440)/50; b=1; } else if(l<510){ g=1; b=(510-l)/20; } else if(l<580){ r=(l-510)/70; g=1; } else if(l<645){ r=1; g=(645-l)/65; } else r=1; return `rgb(${[r,g,b].map(v=>Math.round(255*Math.max(0,Math.min(1,v))))})`; };
    const loop=ts=>{ const cur=sec>=0?sec:sel, t=cur>=0?Q[cur][1]:[90,140,255]; col=col.map((v,i)=>v+(t[i]-v)*.08); const k=col.map(Math.round).join(','); c.clearRect(0,0,w,h); const x=w/2,y=140; c.fillStyle='#6a7490'; c.fillRect(x-9,y,18,30); c.fillRect(x-26,y+26,52,6); for(let i=0;i<3;i++){ const s=1-i*.27, j=3*Math.sin(ts/90+i*2); c.fillStyle=`rgba(${i===2?'255,255,255':k},${.35+i*.2})`; c.beginPath(); c.moveTo(x-20*s,y); c.bezierCurveTo(x-34*s,y-50*s,x-8+j,y-70*s,x+j,y-112*s); c.bezierCurveTo(x+8+j,y-70*s,x+34*s,y-50*s,x+20*s,y); c.fill(); }
      if(cur>=0){ c.strokeStyle='#c8d0e4'; c.lineWidth=2; c.beginPath(); c.moveTo(x+110,y-30); c.lineTo(x+8,y-46); c.stroke(); c.lineWidth=1; c.fillStyle='#fff'; c.beginPath(); c.arc(x+6,y-46,4,0,7); c.fill(); }
      const sy=h-34; c.fillStyle='#05070f'; c.fillRect(12,sy,w-24,22); if(cur>=0) Q[cur][2].forEach(l=>{ c.fillStyle=wl(l); c.fillRect(12+(l-390)/390*(w-24)-1.5,sy,3,22); }); c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText("Prizmadagi chiziqlar",12,sy-6); raf=requestAnimationFrame(loop); };
    B.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i, q=Q[i];
      if(sec>=0 && i!==sec){ R.innerHTML=`${q[0]} emas: uning alangasi ${q[3]}. Yana qarang.`; return; }
      const win=sec>=0; sec=-1; sel=i; B.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
      R.innerHTML=(win?'<b>Topdingiz!</b> 🎉 ':'')+`<b>${q[0]}</b>: ${q[3]} alanga. Qayerda uchraydi: ${q[4]}.`; });
    document.getElementById('kflQ').onclick=()=>{ let n; do n=Math.floor(Math.random()*6); while(n===sel); sec=n; sel=-1; B.querySelectorAll('button').forEach(x=>x.classList.remove('on')); R.innerHTML="Laboratoriyaga noma'lum kukun keldi. Rangiga qarab, qaysi metall tuzi ekanini toping."; };
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K18: Suv tozalash ----------
SIMS.kFilter = {
  title:"Tajriba: ariq suvini ichimlik suviga aylantiring",
  html:`<canvas class="simcv" id="kfiCv" style="height:200px"></canvas><div class="simbtns" id="kfiB"><button data-a="al">Alyuminiy tuzi, tindirish</button><button data-a="fi">Qum va ko'mir filtri</button><button data-a="cl">Xlor</button><button data-a="ich">🥛 Ichish mumkinmi?</button><button data-a="re">Qaytadan</button></div><div class="simread" id="kfiR"></div>`,
  init(){
    const cv=document.getElementById('kfiCv'); let {c,w,h}=setupCanvas(cv), s, v={l:1,m:1}, raf=0; const R=document.getElementById('kfiR'), P=[]; for(let i=0;i<90;i++) P.push([Math.random(),Math.random(),Math.random()*6.3]);
    const reset=()=>{ s={l:1,m:1,fl:0,clog:0,st:[]}; R.innerHTML="Loyqa suv: loy, hid va ko'rinmas mikroblar bor. Tartibni o'zingiz tanlang."; };
    const loop=ts=>{ v.l+=(s.l-v.l)*.04; v.m+=(s.m-v.m)*.04; c.clearRect(0,0,w,h); const bx=20,by=20,bw=w*.52,bh=h-40; const L=v.l; c.fillStyle=`rgba(${Math.round(90+60*L)},${Math.round(170-50*L)},${Math.round(240-170*L)},${.35+.45*L})`; c.fillRect(bx,by+14,bw,bh-14); const n=L*90; for(let i=0;i<n;i++){ const p=P[i], sink=s.fl?1:0; c.fillStyle='rgba(120,80,30,.8)'; const y=by+22+((p[1]*(bh-32)+ts/(sink?18:900)*(.4+p[0]))%(bh-32)); c.beginPath(); c.arc(bx+6+p[0]*(bw-12),y,sink?4:2,0,7); c.fill(); }
      if(s.fl){ c.fillStyle='rgba(110,75,35,.9)'; c.fillRect(bx,by+bh-10,bw,10); } c.strokeStyle='#a8c8f0'; c.lineWidth=2.5; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke(); c.lineWidth=1;
      const mx=bx+bw+(w-bx-bw)/2, my=h/2, r=Math.min(52,(w-bx-bw)/2-10); c.fillStyle='#e8f2ff'; c.beginPath(); c.arc(mx,my,r,0,7); c.fill(); c.save(); c.clip(); const k=Math.round(v.m*14); for(let i=0;i<k;i++){ const a=P[i][2]+ts/900*(i%2?1:-1); c.fillStyle='#4a9a4a'; c.beginPath(); c.ellipse(mx+(P[i][0]-.5)*r*1.6,my+(P[i][1]-.5)*r*1.6,7,3.5,a,0,7); c.fill(); } c.restore(); c.strokeStyle=cssVar('--gold'); c.lineWidth=3; c.beginPath(); c.arc(mx,my,r,0,7); c.stroke(); c.lineWidth=1; c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.textAlign='center'; c.fillText('Mikroskopda',mx,my+r+16); c.textAlign='left'; raf=requestAnimationFrame(loop); };
    const act={ al(){ if(s.fl) return R.innerHTML="Tindirish allaqachon qilingan."; if(s.l<.3){ s.fl=1; return R.innerHTML="Suv allaqachon tiniq, tindirishga hojat qolmagan."; } s.fl=1; s.l=.25; s.m=.7; R.innerHTML="Loy zarralari yopishib, parcha bo'lib <b>cho'kdi</b>. Suv ancha tiniqlashdi, lekin mikroskopga qarang."; },
      fi(){ if(!s.fl){ s.clog++; s.l=Math.max(.45,s.l-.3); return R.innerHTML="Loyqa suv filtrni darrov <b>tiqib qo'ydi</b>. Avval tindirish kerak edi."; } s.l=0; s.m=Math.min(s.m,.35); R.innerHTML="Qum mayda zarralarni, ko'mir hidni ushladi. Suv <b>billurdek tiniq</b>! Lekin mikroblar hali bor."; },
      cl(){ if(s.l>.2) { s.m=Math.min(s.m,.5); return R.innerHTML="Xlorning ko'pi loyga <b>sarflanib ketdi</b>, mikroblar loy ichida yashirinib qoldi. Avval suvni tiniqlashtiring."; } s.m=0; R.innerHTML="Mikroskopda hech narsa qimirlamayapti. Ozgina qolgan xlor quvurda ham himoya qiladi."; },
      ich(){ R.innerHTML=s.l>.2?"Yo'q! Suv hali loyqa.":s.m>.05?"<b>Yo'q!</b> Ko'zga top-toza, lekin 1854-yilda London suvi ham shunday tiniq edi. Zararsizlantiring yoki qaynating.":"<b>Ha!</b> 🎉 Loy, hid va mikroblar yo'q. (Haqiqiy inshootda yana o'nlab ko'rsatkich tekshiriladi.)"; }, re:reset };
    document.querySelectorAll('#kfiB button').forEach(b=>b.onclick=()=>act[b.dataset.a]()); reset(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K19: Bufer ----------
SIMS.kBuffer = {
  title:"Tajriba: suv va qonga bir xil kislota",
  html:`<canvas class="simcv" id="kbuCv" style="height:220px"></canvas><div class="simbtns"><button id="kbuA">+ Kislota tomchisi</button><button id="kbuB">+ Ishqor tomchisi</button><button id="kbuN">🌬 Tez nafas</button><button id="kbuRe">Qaytadan</button></div><div class="simread" id="kbuR"></div>`,
  init(){
    const cv=document.getElementById('kbuCv'); let {c,w,h}=setupCanvas(cv), a, co, V=[7,7.4], raf=0; const R=document.getElementById('kbuR'), W=()=>a===0?7:a>0?-Math.log10(a*1e-3):14+Math.log10(-a*1e-3), Bp=()=>6.1+Math.log10(Math.max(.5,24-a)/co), f=x=>x.toFixed(2).replace('.',',');
    const say=()=>{ const b=Bp(); R.innerHTML=`Tomchilar: ${a>0?a+' kislota':a<0?-a+' ishqor':'0'} · Suv: <b>pH ${f(W())}</b> · Qon: <b>pH ${f(b)}</b><br>`+(a===0&&co===1.2?"Ikkalasiga bir xil tomchi tushadi. Boshlang.":b<6.8||b>7.8?"<b>Bufer zaxirasi tugadi</b> — hayot uchun xavfli chegara.":b<7.35?"Qon biroz nordonlashdi. Miya nafasni tezlashtiradi: «Tez nafas»ni bosing.":b>7.45?"Qon biroz ishqoriylashdi. Tana nafasni sekinlashtiradi.":"Suv qulab tushdi, qon esa me'yorda."); };
    const loop=()=>{ V[0]+=(W()-V[0])*.08; V[1]+=(Bp()-V[1])*.08; c.clearRect(0,0,w,h); [["Oddiy suv",[90,160,250]],["Qon",[200,40,50]]].forEach((q,i)=>{ const x=w*(i?.74:.26), top=40, bh=90, p=V[i]; c.fillStyle=`rgba(${q[1]},.6)`; c.fillRect(x-42,top+14,84,bh-14); c.strokeStyle='#a8c8f0'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x-42,top); c.lineTo(x-42,top+bh); c.lineTo(x+42,top+bh); c.lineTo(x+42,top); c.stroke(); c.lineWidth=1; c.textAlign='center'; c.fillStyle=cssVar('--muted'); c.font='13px sans-serif'; c.fillText(q[0],x,24); c.fillStyle='#fff'; c.font='bold 21px sans-serif'; c.fillText(f(p),x,top+62); const y=top+bh+36, x0=x-w*.21, L=w*.42; for(let k=0;k<60;k++){ c.fillStyle=`rgb(${kKaram(k/60*14)})`; c.fillRect(x0+k*L/60,y,L/60+1,12); } if(i){ c.strokeStyle='#fff'; c.strokeRect(x0+7.35/14*L-2,y-3,5,18); } const px=x0+Math.max(0,Math.min(14,p))/14*L; c.fillStyle=cssVar('--gold'); c.beginPath(); c.moveTo(px,y-2); c.lineTo(px-6,y-13); c.lineTo(px+6,y-13); c.fill(); c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; c.fillText('0',x0,y+25); c.fillText('7',x0+L/2,y+25); c.fillText('14',x0+L,y+25); c.textAlign='left'; }); raf=requestAnimationFrame(loop); };
    const reset=()=>{ a=0; co=1.2; say(); }; document.getElementById('kbuA').onclick=()=>{ if(a<23) a++; say(); }; document.getElementById('kbuB').onclick=()=>{ if(a>-23) a--; say(); }; document.getElementById('kbuN').onclick=()=>{ co=Math.max(.5,co-.1); say(); if(Bp()<=7.45&&Bp()>=7.35&&a>0) R.innerHTML+=" <b>Nafas yordam berdi:</b> karbonat angidrid chiqib, pH qaytdi."; }; document.getElementById('kbuRe').onclick=reset; reset(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
