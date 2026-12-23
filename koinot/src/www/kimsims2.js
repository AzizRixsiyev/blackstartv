// Kimyo tajribalari — II bo'lim (7–13)
// ---------- K7: Tenglamani tenglashtirish ----------
SIMS.kBalance = {
  title:"Tajriba: tenglamani tekislang",
  html:`<div class="simbtns" id="kqB"></div><div id="kqE" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:12px 0"></div><canvas class="simcv" id="kqCv" style="height:130px"></canvas><div class="simread" id="kqR"></div>`,
  init(){
    const Q=[{n:"Suv",l:[["H₂",{H:2}],["O₂",{O:2}]],r:[["H₂O",{H:2,O:1}]]},{n:"Ammiak",l:[["N₂",{N:2}],["H₂",{H:2}]],r:[["NH₃",{N:1,H:3}]]},{n:"Gaz yonishi",l:[["CH₄",{C:1,H:4}],["O₂",{O:2}]],r:[["CO₂",{C:1,O:2}],["H₂O",{H:2,O:1}]]},{n:"Zang",l:[["Fe",{Fe:1}],["O₂",{O:2}]],r:[["Fe₂O₃",{Fe:2,O:3}]]}];
    const cv=document.getElementById('kqCv'); let {c,w,h}=setupCanvas(cv), q=0, k=[];
    const B=document.getElementById('kqB'), Ee=document.getElementById('kqE'); B.innerHTML=Q.map((x,i)=>`<button data-i="${i}">${x.n}</button>`).join('');
    const sum=(side,off)=>{ const s={}; side.forEach(([_,a],i)=>{ for(const e in a) s[e]=(s[e]||0)+a[e]*k[i+off]; }); return s; };
    const M={H:1,O:16,N:14,C:12,Fe:56}, mass=s=>Object.keys(s).reduce((t,e)=>t+s[e]*M[e],0);
    const render=()=>{ const x=Q[q], one=(m,i)=>`<span style="display:inline-flex;flex-direction:column;align-items:center"><button data-d="1" data-i="${i}" aria-label="ko'paytirish" style="width:38px;height:32px;border-radius:8px;border:1px solid var(--line,#33406b);background:transparent;color:inherit">▲</button><b style="font-size:1.15rem;padding:4px 0"><span style="color:var(--gold)">${k[i]}</span> ${m[0]}</b><button data-d="-1" data-i="${i}" aria-label="kamaytirish" style="width:38px;height:32px;border-radius:8px;border:1px solid var(--line,#33406b);background:transparent;color:inherit">▼</button></span>`;
      Ee.innerHTML=x.l.map((m,i)=>one(m,i)).join('<b>+</b>')+'<b>→</b>'+x.r.map((m,i)=>one(m,i+x.l.length)).join('<b>+</b>');
      Ee.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; k[i]=Math.max(1,Math.min(6,k[i]+ +b.dataset.d)); render(); });
      const A=sum(x.l,0), R=sum(x.r,x.l.length), ok=Object.keys(A).every(e=>A[e]===R[e]), g=k.reduce((a,b)=>{ while(b){ [a,b]=[b,a%b]; } return a; });
      document.getElementById('kqR').innerHTML=Object.keys(A).map(e=>`${e}: <b>${A[e]}</b> ${A[e]===R[e]?'=':'≠'} <b>${R[e]}</b>`).join(' · ')+'<br>'+(ok?(g>1?"Teng! Lekin hamma sonni kichraytirsa bo'ladi.":"<b>Tarozi tekis!</b> 🎉 Bitta ham atom yo'qolmadi."):"Hali teng emas. Formulaga tegmang, faqat oldidagi sonni o'zgartiring.");
      const t=Math.max(-.22,Math.min(.22,(mass(R)-mass(A))/200)), cx=w/2, cy=34, L=w*.32, ys=Math.sin(t)*L, xs=Math.cos(t)*L; c.clearRect(0,0,w,h); c.strokeStyle=ok?'#3fb67a':cssVar('--gold'); c.lineWidth=4; c.beginPath(); c.moveTo(cx-xs,cy-ys); c.lineTo(cx+xs,cy+ys); c.stroke(); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx,h-10); c.moveTo(cx-26,h-10); c.lineTo(cx+26,h-10); c.stroke(); c.lineWidth=1.5; c.textAlign='center'; c.font='13px sans-serif';
      [[cx-xs,cy-ys,mass(A)],[cx+xs,cy+ys,mass(R)]].forEach(([x,y,m])=>{ c.beginPath(); c.moveTo(x,y); c.lineTo(x-34,y+44); c.moveTo(x,y); c.lineTo(x+34,y+44); c.stroke(); c.beginPath(); c.ellipse(x,y+44,38,7,0,0,Math.PI); c.stroke(); c.fillStyle=cssVar('--muted'); c.fillText(m+' g',x,y+40); }); c.textAlign='left'; c.lineWidth=1; };
    const pick=i=>{ q=i; k=Q[i].l.concat(Q[i].r).map(()=>1); B.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i)); render(); };
    B.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.i)); pick(0);
  }
};
// ---------- K8: Mol tarozisi ----------
SIMS.kMole = {
  title:"Tajriba: tarozi — sanagich",
  html:`<div class="simbtns" id="kmoB"></div><label class="simlbl">Tarozida: <b id="kmoG">18 g</b></label><input type="range" id="kmoS" min="1" max="200" value="18" style="width:100%"><canvas class="simcv" id="kmoCv" style="height:120px"></canvas><div class="simread" id="kmoR"></div>`,
  init(){
    const M=[["Suv",18,"molekula","#5aa9ff"],["Osh tuzi",58.5,"NaCl juftligi","#e8ecf4"],["Temir",56,"atom","#8a94a8"],["Oltin",197,"atom","#e8b84a"],["Shakar",342,"molekula","#f4e8d0"]];
    const cv=document.getElementById('kmoCv'); let {c,w,h}=setupCanvas(cv), i=0; const B=document.getElementById('kmoB'), S=document.getElementById('kmoS'); B.innerHTML=M.map((m,j)=>`<button data-j="${j}">${m[0]}</button>`).join('');
    const draw=()=>{ const m=M[i], g=+S.value, n=g/m[1]; c.clearRect(0,0,w,h); const bw=(w-50)/4, full=Math.min(12,n);
      for(let j=0;j<12;j++){ const cw=(w-20-11*6)/12, x=10+j*(cw+6), f=Math.max(0,Math.min(1,full-j)); c.strokeStyle=cssVar('--muted'); c.strokeRect(x,18,cw,72); c.fillStyle=m[3]; c.fillRect(x+1,18+71*(1-f)+.5,cw-2,71*f); } c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText("Har bir ustun — 1 mol",10,h-8);
      const N=n*6.02214, e=Math.floor(Math.log10(N)), mant=(N/Math.pow(10,e)).toFixed(2).replace('.',','), sup=String(23+e).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
      document.getElementById('kmoG').textContent=g+' g'; document.getElementById('kmoR').innerHTML=`${m[0]}: 1 mol = <b>${String(m[1]).replace('.',',')} g</b><br>${g} ÷ ${String(m[1]).replace('.',',')} = <b>${n.toFixed(2).replace('.',',')} mol</b><br>Soni: <b>${mant} · 10${sup}</b> ta ${m[2]}`; };
    const pick=j=>{ i=j; B.querySelectorAll('button').forEach((b,x)=>b.classList.toggle('on',x===j)); draw(); }; B.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.j)); S.oninput=draw; pick(0);
  }
};
// ---------- K9: Issiq va sovuq ----------
SIMS.kHeat = {
  title:"Tajriba: termometr qayerga boradi?",
  html:`<div class="simbtns" id="khtB"></div><canvas class="simcv" id="khtCv" style="height:220px"></canvas><div class="simread" id="khtR"></div>`,
  init(){
    const Q=[["Ohak + suv",95,-65,"Suv qaynab ketdi. Yangi bog'lar eskilaridan mustahkamroq: <b>65 kJ/mol</b> ortiqcha energiya chiqdi."],["Karbamid + suv",6,15,"Stakan muzdek. Kristallni ajratishga ketgan energiya atrofdan olindi: <b>15 kJ/mol</b> yutildi."],["Osh tuzi + suv",19,4,"Deyarli o'zgarish yo'q: uzish va bog'lash bir-biriga juda yaqin (<b>+4 kJ/mol</b>)."],["Kislota + ishqor",48,-57,"Suyultirilgan eritmalar qo'shilib, isidi: suv hosil bo'lib, <b>57 kJ/mol</b> chiqdi."]];
    const cv=document.getElementById('khtCv'); let {c,w,h}=setupCanvas(cv), q=null, T=20, raf=0; const B=document.getElementById('khtB'), R=document.getElementById('khtR'); B.innerHTML=Q.map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join(''); R.innerHTML="Boshlang'ich harorat 20 °C. Birini tanlang.";
    const loop=ts=>{ T+=((q?q[1]:20)-T)*.03; c.clearRect(0,0,w,h); const bx=26,by=70,bw=90,bh=110, hot=Math.max(0,(T-20)/75), cold=Math.max(0,(20-T)/14); c.fillStyle=`rgb(${90+150*hot},${150-60*hot+40*cold},${230-150*hot})`; c.globalAlpha=.6; c.fillRect(bx,by+24,bw,bh-24); c.globalAlpha=1; c.strokeStyle='#a8c8f0'; c.lineWidth=2.5; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke(); c.lineWidth=1;
      if(T>60) for(let i=0;i<7;i++){ const y=(ts/14+i*31)%80; c.globalAlpha=1-y/80; c.strokeStyle='#dfe6f5'; c.beginPath(); c.arc(bx+12+i*11,by+16-y,5,0,7); c.stroke(); } c.globalAlpha=1; if(T<10){ c.fillStyle='#dff0ff'; for(let i=0;i<16;i++){ c.beginPath(); c.arc(bx+(i%2?-4:bw+4),by+30+i*5,1.8,0,7); c.fill(); } }
      const tx=138; c.strokeStyle=cssVar('--muted'); c.strokeRect(tx,26,12,150); const f=Math.max(0,Math.min(1,T/100)); c.fillStyle=T>=20?'#e0605a':'#5aa9ff'; c.fillRect(tx+1,176-150*f,10,150*f); c.beginPath(); c.arc(tx+6,184,11,0,7); c.fill(); c.fillStyle=cssVar('--gold'); c.font='bold 15px sans-serif'; c.fillText(Math.round(T)+' °C',tx-12,16);
      const gx=176,gw=w-gx-12; c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('Energiya',gx,20); if(q){ const y0=120,d=Math.max(-62,Math.min(40,q[2]*.95)), y1=y0+(-d); const col=q[2]<0?'#e0605a':'#5aa9ff'; c.strokeStyle='#c8d0e4'; c.lineWidth=3; c.beginPath(); c.moveTo(gx,y0); c.lineTo(gx+gw*.25,y0); c.bezierCurveTo(gx+gw*.4,y0,gx+gw*.38,40,gx+gw*.5,40); c.bezierCurveTo(gx+gw*.62,40,gx+gw*.6,y1,gx+gw*.75,y1); c.lineTo(gx+gw,y1); c.stroke(); c.strokeStyle=col; c.lineWidth=2; c.setLineDash([4,3]); c.beginPath(); c.moveTo(gx+gw*.88,y0); c.lineTo(gx+gw*.88,y1); c.stroke(); c.setLineDash([]); c.lineWidth=1; c.fillStyle=col; c.font='bold 12px sans-serif'; c.textAlign='right'; c.fillText(q[2]<0?'chiqdi':'yutildi',gx+gw,q[2]<0?y1+18:y1-8); c.textAlign='left'; c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('oldin',gx,y0+16); }
      raf=requestAnimationFrame(loop); };
    B.querySelectorAll('button').forEach(b=>b.onclick=()=>{ q=Q[+b.dataset.i]; T=20; B.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); R.innerHTML=`${q[3]} <span style="opacity:.7">(Harorat miqdorga bog'liq, taxminiy ko'rsatilgan.)</span>`; });
    raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K10: Tezlik ----------
SIMS.kRate = {
  title:"Tajriba: to'qnashuvlarni sanang",
  html:`<canvas class="simcv" id="krtCv" style="height:220px"></canvas><label class="simlbl">Harorat: <b id="krtTl"></b></label><input type="range" id="krtT" min="1" max="10" value="3" style="width:100%"><label class="simlbl">Zarralar soni: <b id="krtNl"></b></label><input type="range" id="krtN" min="8" max="60" step="4" value="24" style="width:100%"><div class="simbtns"><button id="krtRe">Qaytadan boshlash</button></div><div class="simread" id="krtR"></div>`,
  init(){
    const cv=document.getElementById('krtCv'); let {c,w,h}=setupCanvas(cv), P=[], raf=0, last=performance.now(), t=0, hit=0, ok=0, total=0; const T=document.getElementById('krtT'), N=document.getElementById('krtN'), r=6, EA=95;
    const reset=()=>{ P=[]; const n=+N.value; for(let i=0;i<n;i++){ const a=Math.random()*6.28, v=(18+ +T.value*9)*(.4+Math.random()*1.2); P.push({x:10+Math.random()*(w-20),y:10+Math.random()*(h-20),vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:i%2}); } total=n/2; t=hit=ok=0; document.getElementById('krtTl').textContent=['','juda sovuq','sovuq','salqin','iliq','iliq','issiq','issiq','juda issiq','juda issiq','qaynoq'][+T.value]; document.getElementById('krtNl').textContent=n; };
    const loop=ts=>{ const dt=Math.min(.04,(ts-last)/1000); last=ts; const left=P.filter(p=>p.k<2).length; if(left) t+=dt; P.forEach(p=>{ p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.x<r||p.x>w-r){ p.vx*=-1; p.x=Math.max(r,Math.min(w-r,p.x)); } if(p.y<r||p.y>h-r){ p.vy*=-1; p.y=Math.max(r,Math.min(h-r,p.y)); } });
      for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){ const a=P[i],b=P[j]; if(a.dead||b.dead||a.k+b.k!==1) continue; const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy); if(d<2*r&&d>0){ const nx=dx/d,ny=dy/d,rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny; if(rv<=0) continue; hit++; if(rv>EA){ ok++; b.dead=true; a.k=2; a.vx=(a.vx+b.vx)/2; a.vy=(a.vy+b.vy)/2; a.f=1; } else { a.vx-=rv*nx; a.vy-=rv*ny; b.vx+=rv*nx; b.vy+=rv*ny; } } } P=P.filter(p=>!p.dead);
      c.clearRect(0,0,w,h); P.forEach(p=>{ if(p.k===2){ if(p.f>0){ c.fillStyle=`rgba(255,220,100,${p.f*.6})`; c.beginPath(); c.arc(p.x,p.y,22*p.f+6,0,7); c.fill(); p.f-=dt*1.5; } c.fillStyle='#3fb67a'; c.beginPath(); c.arc(p.x-4,p.y,r,0,7); c.arc(p.x+5,p.y,r,0,7); c.fill(); } else { c.fillStyle=p.k?'#e0605a':'#5aa9ff'; c.beginPath(); c.arc(p.x,p.y,r,0,7); c.fill(); } });
      document.getElementById('krtR').innerHTML=`To'qnashuv: <b>${hit}</b> · natijali: <b>${ok}</b> · bajarildi: <b>${Math.round(ok/total*100)}%</b> · ${t.toFixed(0)} s<br><span style="opacity:.8">${ok>=total?"Hammasi birikdi. Haroratni o'zgartirib, vaqtni solishtiring.":hit>8&&ok===0?"To'qnashuv bor, lekin kuchi yetmayapti: faollanish energiyasidan past.":"Yashil juftlik — yetarli kuch bilan urilib, birikkanlar."}</span>`; raf=requestAnimationFrame(loop); };
    T.oninput=N.oninput=reset; document.getElementById('krtRe').onclick=reset; reset(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K11: Katalizator ----------
SIMS.kCatal = {
  title:"Tajriba: dovon va tunnel",
  html:`<canvas class="simcv" id="kctCv" style="height:220px"></canvas><div class="simbtns"><button id="kctB">Katalizator qo'shish</button><button id="kctRe">Hisobni nollash</button></div><div class="simread" id="kctR"></div>`,
  init(){
    const cv=document.getElementById('kctCv'); let {c,w,h}=setupCanvas(cv), on=false, P=[], raf=0, last=performance.now(), t=0, done=0, acc=0, top=1;
    const base=h-60, end=h-26, H=()=>30+110*(1-top), prof=(x,pk)=>{ const u=x/w; const b=base+(end-base)*Math.max(0,Math.min(1,(u-.5)/.25)); const g=Math.exp(-Math.pow((u-.5)/.13,2)); return b-(base-pk)*g; };
    const loop=ts=>{ const dt=Math.min(.04,(ts-last)/1000); last=ts; t+=dt; top+=((on?.42:1)-top)*.06; const pk=30+(base-30)*(1-top); acc+=dt; if(acc>.28){ acc=0; P.push({x:0,e:Math.pow(Math.random(),2.6)*1.22,d:1}); }
      c.clearRect(0,0,w,h); c.strokeStyle=cssVar('--muted'); c.setLineDash([3,4]); if(top<.95){ c.beginPath(); for(let x=0;x<=w;x+=4) c.lineTo(x,prof(x,30)); c.stroke(); } c.setLineDash([]); c.beginPath(); c.moveTo(0,h); for(let x=0;x<=w;x+=4) c.lineTo(x,prof(x,pk)); c.lineTo(w,h); c.closePath(); c.fillStyle=on?'rgba(63,182,122,.28)':'rgba(120,130,160,.28)'; c.fill(); c.strokeStyle=on?'#3fb67a':cssVar('--gold'); c.lineWidth=2.5; c.stroke(); c.lineWidth=1;
      P=P.filter(p=>{ const y=prof(p.x,pk), ht=(base-y)/(base-30); if(p.d>0&&p.x<w/2&&ht>p.e) p.d=-1; if(p.x>=w/2&&!p.ok){ p.ok=true; done++; } p.x+=p.d*70*dt; c.fillStyle=p.ok?'#3fb67a':'#5aa9ff'; c.beginPath(); c.arc(p.x,prof(p.x,pk)-7,6,0,7); c.fill(); return p.x<w+8&&p.x>-8; });
      c.fillStyle=cssVar('--muted'); c.font='12px sans-serif'; c.fillText("Boshlang'ich",8,h-8); c.textAlign='right'; c.fillText('Mahsulot',w-8,h-8); c.textAlign='left';
      document.getElementById('kctR').innerHTML=`O'tganlar: <b>${done}</b> · ${t.toFixed(0)} s · daqiqasiga ≈ <b>${t>3?Math.round(done/t*60):'…'}</b><br>${on?"To'siq pasaydi, oddiy zarralar ham o'tyapti. Boshlanish va oxiri esa o'sha joyda: natija o'zgarmadi.":"Faqat eng kuchli zarralar oshib o'tyapti, ko'pi qaytib tushyapti."}`; raf=requestAnimationFrame(loop); };
    const z=()=>{ t=0; done=0; P=P.filter(p=>!p.ok); }; document.getElementById('kctB').onclick=e=>{ on=!on; e.target.textContent=on?'Katalizatorni olish':"Katalizator qo'shish"; e.target.classList.toggle('on',on); z(); }; document.getElementById('kctRe').onclick=z; raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K12: Muvozanat ----------
SIMS.kEquil = {
  title:"Tajriba: muvozanatni buzing",
  html:`<canvas class="simcv" id="keqCv" style="height:210px"></canvas><div class="simbtns"><button id="keqA">+ Ko'k qo'shish</button><button id="keqB">− Qizilni olish</button><button id="keqH">🔥 Isitish</button><button id="keqRe">Qaytadan</button></div><div class="simread" id="keqR"></div>`,
  init(){
    const cv=document.getElementById('keqCv'); let {c,w,h}=setupCanvas(cv), A, B, hot, H, raf=0, last=performance.now(), acc=0, msg; const kf=.5, kb=()=>hot?.75:.25;
    const reset=()=>{ A=60; B=0; hot=false; H=[]; msg="Hamma zarra ko'k holatda boshlandi. Ko'k ⇌ qizil + issiqlik."; document.getElementById('keqH').classList.remove('on'); };
    const loop=ts=>{ const dt=Math.min(.05,(ts-last)/1000); last=ts; const f=kf*A,b=kb()*B; A+=(b-f)*dt; B+=(f-b)*dt; acc+=dt; if(acc>.08){ acc=0; H.push([A,B]); if(H.length>150) H.shift(); }
      c.clearRect(0,0,w,h); const bw=w*.4, na=Math.round(A), nb=Math.round(B); for(let i=0;i<na+nb;i++){ const col=i%10,row=Math.floor(i/10); c.fillStyle=((i*47)%(na+nb))<na?'#5aa9ff':'#e0605a'; c.beginPath(); c.arc(16+col*(bw-14)/10+2*Math.sin(ts/200+i),18+row*15+2*Math.cos(ts/170+i*2),5,0,7); c.fill(); }
      const gx=bw+28,gw=w-gx-10,gy=h-24,gh=h-44,mx=Math.max(80,A+B); c.strokeStyle=cssVar('--muted'); c.beginPath(); c.moveTo(gx,14); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke(); [0,1].forEach(k=>{ c.strokeStyle=k?'#e0605a':'#5aa9ff'; c.lineWidth=2.5; c.beginPath(); H.forEach((v,i)=>c.lineTo(gx+i/150*gw,gy-v[k]/mx*gh)); c.stroke(); }); c.lineWidth=1; c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText('vaqt →',gx+gw-38,gy+15);
      const eq=Math.abs(f-b)<.8; document.getElementById('keqR').innerHTML=`Ko'k: <b>${na}</b> · Qizil: <b>${nb}</b><br>→ tezligi ${f.toFixed(0)} · ← tezligi ${b.toFixed(0)} ${eq?'— <b>muvozanat</b>: ikkalasi teng, lekin hech biri to\'xtagan emas.':'— muvozanat tomon siljimoqda.'}<br><span style="opacity:.8">${msg}</span>`; raf=requestAnimationFrame(loop); };
    document.getElementById('keqA').onclick=()=>{ if(A+B>125) return; A+=20; msg="Ko'k qo'shildi: tizim ortiqchasini qizilga aylantirmoqda."; }; document.getElementById('keqB').onclick=()=>{ B=Math.max(0,B-20); msg="Qizil olindi: tizim uning o'rnini to'ldirmoqda. Zavodda ammiak shunday olib turiladi."; };
    document.getElementById('keqH').onclick=e=>{ hot=!hot; e.target.classList.toggle('on',hot); msg=hot?"Isitildi: tizim issiqlikni yutadigan tomonga, ko'kka siljidi.":"Sovidi: yana qizil tomonga siljidi."; }; document.getElementById('keqRe').onclick=reset; reset(); raf=requestAnimationFrame(loop); simStop=()=>cancelAnimationFrame(raf);
  }
};
// ---------- K13: Zang ----------
SIMS.kRust = {
  title:"Tajriba: beshta mix, besh sharoit",
  html:`<canvas class="simcv" id="kruCv" style="height:210px"></canvas><label class="simlbl">Kun: <b id="kruD">0</b></label><input type="range" id="kruS" min="0" max="60" value="0" style="width:100%"><div class="simread" id="kruR"></div>`,
  init(){
    const Q=[["Quruq havo",.02,0],["Havosiz suv",.03,1],["Suv + havo",.9,1],["Tuzli suv",1.9,1],["Bo'yalgan",.02,1]], cv=document.getElementById('kruCv'); let {c,w,h}=setupCanvas(cv); const S=document.getElementById('kruS');
    const draw=()=>{ const d=+S.value, cw=w/5; c.clearRect(0,0,w,h); Q.forEach((q,i)=>{ const x=i*cw+cw/2, r=Math.min(1,q[1]*d/60); c.strokeStyle='rgba(170,200,240,.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-cw*.33,18); c.lineTo(x-cw*.33,h-40); c.quadraticCurveTo(x,h-26,x+cw*.33,h-40); c.lineTo(x+cw*.33,18); c.stroke(); c.lineWidth=1; if(q[2]){ c.fillStyle=i===3?'rgba(90,190,190,.28)':'rgba(80,150,255,.25)'; c.fillRect(x-cw*.33+1,76,cw*.66-2,h-116); } if(i===1){ c.fillStyle='rgba(230,200,90,.6)'; c.fillRect(x-cw*.33+1,68,cw*.66-2,8); }
        const g=i===4?'#3f8f5a':`rgb(${150+20*r},${158-70*r},${172-130*r})`; c.fillStyle=g; const mw=9*(1+.25*r); c.fillRect(x-mw/2,46,mw,h-104); c.fillRect(x-9,40,18,7); c.beginPath(); c.moveTo(x-mw/2,h-58); c.lineTo(x,h-44); c.lineTo(x+mw/2,h-58); c.fill(); for(let j=0;j<r*46;j++){ const a=(j*61)%100/100,b=(j*37)%100/100; c.fillStyle=j%3?'#b0561e':'#8a3c12'; c.beginPath(); c.arc(x-7+a*14,48+b*(h-112),1.5+2.2*((j*13)%10)/10,0,7); c.fill(); }
        c.fillStyle=cssVar('--muted'); c.font='10.5px sans-serif'; c.textAlign='center'; const p=q[0].split(' '); c.fillText(p.length>2?p.slice(0,2).join(' '):p[0],x,h-17); c.fillText(p.length>2?p[2]:(p[1]||''),x,h-5); }); c.textAlign='left';
      document.getElementById('kruD').textContent=d; document.getElementById('kruR').innerHTML=d===0?"Kunlarni suring va qaysi mix birinchi zanglashini taxmin qiling.":d<15?"Hali deyarli farq yo'q. Zang shoshmaydi.":d<40?"<b>Suv + havo</b> birga bo'lgan joyda zang boshlandi, <b>tuzli suvda</b> esa tezroq.":"Faqat suv yoki faqat quruq havo yetarli emas: <b>ikkalasi birga</b> kerak. (Ikkinchi idishda qaynatilgan suv ustiga moy quyilgan, havo kirmaydi.) Tuz jarayonni tezlashtirdi, bo'yoq esa to'sdi."; };
    S.oninput=draw; draw();
  }
};
