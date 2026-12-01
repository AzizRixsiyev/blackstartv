// 3–10-darslar uchun tajribalar
function loopAnim(fn){ let raf=0, last=performance.now(), alive=true;
  const f=(ts)=>{ if(!alive) return; const dt=Math.min(.05,(ts-last)/1000); last=ts; fn(dt); raf=requestAnimationFrame(f); };
  raf=requestAnimationFrame(f); simStop=()=>{ alive=false; cancelAnimationFrame(raf); }; }
function fmt(n){ return n.toLocaleString('ru-RU',{maximumFractionDigits:0}).replace(/,/g,' '); }

// 3: Siz qancha yo'l bosdingiz?
SIMS.speed = {
  title:"Tajriba: dars ochilganidan beri qancha yo'l bosdingiz?",
  html:`<table class="tbl" id="spT"><tr><th>Harakat</th><th>Bosib o'tilgan yo'l</th></tr>
    <tr><td>Yer o'qi atrofida (Toshkent)</td><td id="sp1">0</td></tr>
    <tr><td>Quyosh atrofida</td><td id="sp2">0</td></tr>
    <tr><td>Galaktika markazi atrofida</td><td id="sp3">0</td></tr></table>
    <p class="simread" id="spR"></p>
    <h3 style="font-size:1rem;margin-top:16px">Tezlik kalkulyatori</h3>
    <div class="row"><span>Yo'l (km)</span><input type="number" id="spS" value="300" class="num"></div>
    <div class="row"><span>Vaqt (soat)</span><input type="number" id="spH" value="4" class="num"></div>
    <div class="simread" id="spV"></div>`,
  init(){
    const t0=performance.now();
    loopAnim(()=>{ const t=(performance.now()-t0)/1000;
      document.getElementById('sp1').textContent=fmt(t*0.349)+' km';
      document.getElementById('sp2').textContent=fmt(t*30)+' km';
      document.getElementById('sp3').textContent=fmt(t*230)+' km';
      document.getElementById('spR').innerHTML=`O'tgan vaqt: <b>${Math.floor(t)} s</b>. Siz esa bu vaqt ichida bir joyda o'tirgandek his qildingiz.`; });
    const calc=()=>{ const s=+document.getElementById('spS').value, h=+document.getElementById('spH').value;
      document.getElementById('spV').innerHTML = h>0 ? `v = ${s} ÷ ${h} = <b>${(s/h).toFixed(1)} km/soat</b> (${(s/h/3.6).toFixed(1)} m/s)` : 'Vaqt 0 dan katta bo\'lishi kerak.'; };
    document.getElementById('spS').oninput=calc; document.getElementById('spH').oninput=calc; calc();
  }
};

// 4: Inersiya — shayba
SIMS.puck = {
  title:"Tajriba: shaybani turtib yuboring",
  html:`<div class="simbtns" id="pkB"><button data-m="0.5">Asfalt</button><button data-m="0.12" class="on">Muz</button><button data-m="0">Koinot (ishqalanishsiz)</button></div>
    <canvas class="simcv" id="pkCv" style="height:160px"></canvas>
    <div class="simread" id="pkR"></div><button class="btn" id="pkGo">➜ Turtish</button>`,
  init(){
    const cv=document.getElementById('pkCv'); let {c,w,h}=setupCanvas(cv);
    let mu=0.12, x=30, v=0, dist=0; const R=document.getElementById('pkR');
    document.querySelectorAll('#pkB button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#pkB button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); mu=+b.dataset.m; v=0; x=30; dist=0; });
    document.getElementById('pkGo').onclick=()=>{ v=6; x=30; dist=0; };
    loopAnim(dt=>{
      if(v>0){ v=Math.max(0, v-mu*9.8*dt*0.6); x+=v*dt*40; dist+=v*dt; if(x>w+20) x=-20; }
      R.innerHTML = v>0 ? `Tezlik: ${v.toFixed(2)} m/s · yo'l: ${dist.toFixed(1)} m` + (mu===0?' — <b>hech narsa uni to\'xtatmayapti</b>':'')
                        : (dist>0?`To'xtadi. Bosib o'tgan yo'li: <b>${dist.toFixed(1)} m</b>. Uni ishqalanish to'xtatdi.`:'«Turtish»ni bosing.');
      c.clearRect(0,0,w,h); c.fillStyle=mu===0?'#0b1020':(mu>0.3?'#555b66':'#cfe8f5'); c.globalAlpha=.35; c.fillRect(0,h/2,w,h/2); c.globalAlpha=1;
      c.beginPath(); c.ellipse(x,h/2+6,18,7,0,0,7); c.fillStyle='#222'; c.fill(); c.strokeStyle=cssVar('--gold'); c.stroke();
    });
  }
};

// 5: Arava — F = m·a
SIMS.cart = {
  title:"Tajriba: aravani itaring",
  html:`<div class="simbtns" id="ctB"><button data-m="20" class="on">Bo'sh arava (20 kg)</button><button data-m="100">To'la arava (100 kg)</button></div>
    <canvas class="simcv" id="ctCv" style="height:150px"></canvas>
    <label class="simlbl">Itarish kuchi: <b id="ctF">100 N</b></label><input type="range" id="ctS" min="20" max="300" value="100" step="10">
    <div class="simread" id="ctR"></div><button class="btn" id="ctGo">➜ 3 soniya itarish</button>`,
  init(){
    const cv=document.getElementById('ctCv'); let {c,w,h}=setupCanvas(cv);
    let m=20, F=100, x=0, v=0, t=0, run=false; const R=document.getElementById('ctR');
    document.querySelectorAll('#ctB button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#ctB button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); m=+b.dataset.m; run=false; x=0; v=0; t=0; });
    const S=document.getElementById('ctS'); S.oninput=()=>{ F=+S.value; document.getElementById('ctF').textContent=F+' N'; };
    document.getElementById('ctGo').onclick=()=>{ x=0; v=0; t=0; run=true; };
    loopAnim(dt=>{
      const a=F/m;
      if(run){ t+=dt; if(t>=3){ t=3; run=false; } v=a*t; x=a*t*t/2; }
      R.innerHTML=`a = F / m = ${F} / ${m} = <b>${a.toFixed(1)} m/s²</b>` + (t>0?` · ${t.toFixed(1)} s da tezlik ${v.toFixed(1)} m/s, yo'l ${x.toFixed(1)} m`:'');
      c.clearRect(0,0,w,h); const px=20+Math.min(x,  (w-90)/4)*4;
      c.fillStyle=cssVar('--line'); c.fillRect(0,h-20,w,3);
      c.fillStyle=cssVar('--gold'); c.fillRect(px,h-60,60,32); if(m>50){ c.fillStyle='#8b5a2b'; c.fillRect(px+5,h-78,50,20); }
      c.fillStyle='#333'; c.beginPath(); c.arc(px+12,h-24,7,0,7); c.arc(px+48,h-24,7,0,7); c.fill();
    });
  }
};

// 6: Ikki konkichi
SIMS.skaters = {
  title:"Tajriba: ikki konkichi bir-birini itaradi",
  html:`<div class="simbtns" id="skB"><button data-m="1">Teng massa</button><button data-m="2" class="on">Ota (80 kg) va bola (40 kg)</button><button data-m="4">Odam va qayiq (4:1)</button></div>
    <canvas class="simcv" id="skCv" style="height:150px"></canvas>
    <div class="simread" id="skR"></div><button class="btn" id="skGo">⇄ Itarish</button>`,
  init(){
    const cv=document.getElementById('skCv'); let {c,w,h}=setupCanvas(cv);
    let k=2, xa=w/2-14, xb=w/2+14, va=0, vb=0; const R=document.getElementById('skR');
    const reset=()=>{ xa=w/2-14; xb=w/2+14; va=0; vb=0; };
    document.querySelectorAll('#skB button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#skB button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); k=+b.dataset.m; reset(); });
    document.getElementById('skGo').onclick=()=>{ reset(); const p=60; va=-p/k; vb=p; };
    loopAnim(dt=>{
      xa+=va*dt; xb+=vb*dt; if(xa<-30||xb>w+30){ va*=0; vb*=0; }
      R.innerHTML=`Kuchlar teng, lekin tezliklar teskari: katta massa <b>${k} barobar sekinroq</b> ketadi. (m₁·v₁ = m₂·v₂)`;
      c.clearRect(0,0,w,h); c.fillStyle='#cfe8f5'; c.globalAlpha=.3; c.fillRect(0,h/2,w,h/2); c.globalAlpha=1;
      const ra=10+6*Math.sqrt(k), rb=10;
      c.fillStyle=cssVar('--gold'); c.beginPath(); c.arc(xa,h/2-ra+10,ra,0,7); c.fill();
      c.fillStyle='#4a90d9'; c.beginPath(); c.arc(xb,h/2,rb,0,7); c.fill();
    });
  }
};

// 7: Nyuton to'pi
SIMS.cannon = {
  title:"Tajriba: tog' cho'qqisidan to'p otib ko'ring (Nyuton to'pi)",
  html:`<canvas class="simcv" id="cnCv" style="height:320px"></canvas>
    <label class="simlbl">Otish tezligi: <b id="cnV">6,0 km/s</b></label><input type="range" id="cnS" min="2" max="12" value="6" step="0.2">
    <div class="simread" id="cnR"></div><button class="btn" id="cnGo">💥 Otish</button>`,
  init(){
    const cv=document.getElementById('cnCv'); let {c,w,h}=setupCanvas(cv);
    const cx=w/2, cy=h/2+10, Rp=Math.min(w,h)*0.26, RE=6371, sc=Rp/RE, GM=398600;
    let vk=6, x,y,vx,vy, trail=[], state='', tm=0; const R=document.getElementById('cnR');
    const S=document.getElementById('cnS'); S.oninput=()=>{ vk=+S.value; document.getElementById('cnV').textContent=vk.toFixed(1).replace('.',',')+' km/s'; };
    const fire=()=>{ x=0; y=RE+300; vx=vk; vy=0; trail=[]; state='fly'; tm=0; };
    document.getElementById('cnGo').onclick=fire;
    loopAnim(dt=>{
      if(state==='fly'||state==='orbit'){
        for(let i=0;i<200;i++){ const r=Math.hypot(x,y), a=-GM/(r*r*r), d=2; vx+=a*x*d; vy+=a*y*d; x+=vx*d; y+=vy*d; tm+=d;
          if(r<RE){ state='hit'; break; }
          if(r>RE*4.5){ const en=(vx*vx+vy*vy)/2-GM/r; if(en>=0){ state='esc'; break; } } }
        trail.push([x,y]); if(trail.length>900) trail.shift();
        if(tm>5400*1.2 && state==='fly' && vk<11.2) state='orbit';
      }
      R.innerHTML = state==='hit' ? `To'p Yerga tushdi. Tezlik yetmadi.` :
        state==='esc' ? `<b>To'p Yerning tortishidan chiqib, koinotga ketdi</b> (11,2 km/s dan tez).` :
        state==='orbit' ? `<b>To'p Yerni aylanib, orbitaga chiqdi!</b> Oy ham xuddi shunday «tushib» turadi.` :
        state==='fly' ? 'Uchmoqda…' : 'Taxminan 7,9 km/s da to\'p orbitaga chiqadi. Sinab ko\'ring.';
      c.clearRect(0,0,w,h);
      c.beginPath(); c.arc(cx,cy,Rp,0,7); c.fillStyle='#2f6db3'; c.fill(); c.fillStyle='#3fb67a'; c.globalAlpha=.5; c.beginPath(); c.arc(cx-15,cy-10,Rp*.5,0,7); c.fill(); c.globalAlpha=1;
      c.fillStyle='#8a7350'; c.beginPath(); c.moveTo(cx-14,cy-Rp+2); c.lineTo(cx,cy-Rp-18); c.lineTo(cx+14,cy-Rp+2); c.fill();
      c.beginPath(); trail.forEach((p,i)=>{ const X=cx+p[0]*sc, Y=cy-p[1]*sc; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.strokeStyle=cssVar('--gold'); c.stroke();
      if(trail.length){ const p=trail[trail.length-1]; c.beginPath(); c.arc(cx+p[0]*sc, cy-p[1]*sc, 4, 0, 7); c.fillStyle=cssVar('--gold2'); c.fill(); }
    });
  }
};

// 8: Tormoz yo'li
SIMS.brake = {
  title:"Tajriba: mashinaning tormoz yo'li",
  html:`<div class="simbtns" id="brB"><button data-m="0.7" class="on">Quruq asfalt</button><button data-m="0.4">Ho'l</button><button data-m="0.2">Qor</button><button data-m="0.1">Muz</button></div>
    <canvas class="simcv" id="brCv" style="height:140px"></canvas>
    <label class="simlbl">Tezlik: <b id="brV">60 km/soat</b></label><input type="range" id="brS" min="20" max="120" value="60" step="10">
    <div class="simread" id="brR"></div><button class="btn" id="brGo">🛑 Tormoz!</button>`,
  init(){
    const cv=document.getElementById('brCv'); let {c,w,h}=setupCanvas(cv);
    let mu=0.7, kmh=60, x=0, v=0, run=false; const R=document.getElementById('brR');
    const dist=()=>{ const vs=kmh/3.6; return vs*vs/(2*mu*9.8); };
    const show=()=>{ R.innerHTML=`d = v² / (2·μ·g) = <b>${dist().toFixed(1)} m</b>`; };
    document.querySelectorAll('#brB button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#brB button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); mu=+b.dataset.m; run=false; x=0; show(); });
    const S=document.getElementById('brS'); S.oninput=()=>{ kmh=+S.value; document.getElementById('brV').textContent=kmh+' km/soat'; run=false; x=0; show(); };
    document.getElementById('brGo').onclick=()=>{ x=0; v=kmh/3.6; run=true; };
    show();
    loopAnim(dt=>{
      if(run){ for(let i=0;i<4;i++){ const d=dt/4*1.5; v=Math.max(0,v-mu*9.8*d); x+=v*d; } if(v<=0) run=false; }
      const maxD=Math.max(60, dist()*1.1), scale=(w-80)/maxD;
      c.clearRect(0,0,w,h); c.fillStyle='#555b66'; c.fillRect(0,h-44,w,34);
      c.strokeStyle='#fff'; c.setLineDash([10,10]); c.beginPath(); c.moveTo(0,h-27); c.lineTo(w,h-27); c.stroke(); c.setLineDash([]);
      for(let m=0;m<=maxD;m+=20){ c.fillStyle=cssVar('--muted'); c.font='10px sans-serif'; c.fillText(m+' m',20+m*scale,h-50); }
      const px=20+x*scale; c.fillStyle='#d0443c'; c.fillRect(px-36,h-66,36,18); c.fillRect(px-28,h-78,20,12);
      c.fillStyle='#222'; c.beginPath(); c.arc(px-28,h-46,5,0,7); c.arc(px-8,h-46,5,0,7); c.fill();
    });
  }
};

// 9: Suzadimi, cho'kadimi?
SIMS.float = {
  title:"Tajriba: suzadimi yoki cho'kadimi?",
  html:`<div class="simbtns" id="flA"><button data-r="600" class="on">Yog'och</button><button data-r="917">Muz</button><button data-r="1030">Tuxum</button><button data-r="7870">Temir</button><button data-r="300">Kema (o'rtacha)</button></div>
    <div class="simbtns" id="flB" style="margin-top:6px"><button data-r="1000" class="on">Chuchuk suv</button><button data-r="1100">Sho'r suv</button><button data-r="1240">O'lik dengiz</button></div>
    <canvas class="simcv" id="flCv" style="height:200px"></canvas><div class="simread" id="flR"></div>`,
  init(){
    const cv=document.getElementById('flCv'); let {c,w,h}=setupCanvas(cv);
    let rb=600, rl=1000, y=40; const R=document.getElementById('flR');
    const bind=(id,set)=>document.querySelectorAll(id+' button').forEach(b=>b.onclick=()=>{ document.querySelectorAll(id+' button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); set(+b.dataset.r); y=40; });
    bind('#flA',v=>rb=v); bind('#flB',v=>rl=v);
    loopAnim(dt=>{
      const lvl=h*0.4, sz=40, frac=Math.min(1,rb/rl);
      const target = rb<rl ? lvl - sz + frac*sz : h-sz-6;
      y += (target-y)*Math.min(1,dt*3);
      R.innerHTML = rb<rl ? `Jism zichligi ${rb} < suyuqlik ${rl} → <b>suzadi</b>. Suvga botgan qismi: <b>${Math.round(frac*100)}%</b>`
                          : `Jism zichligi ${rb} ≥ suyuqlik ${rl} → <b>cho'kadi</b>`;
      c.clearRect(0,0,w,h); c.fillStyle='#4a90d9'; c.globalAlpha=.3+ (rl-1000)/1000; c.fillRect(0,lvl,w,h-lvl); c.globalAlpha=1;
      c.fillStyle= rb>5000?'#7d838f':(rb===1030?'#f3e7cf':(rb===917?'#d8f0ff':'#b07a45'));
      if(rb===1030){ c.beginPath(); c.ellipse(w/2,y+sz/2,sz/2.6,sz/2,0,0,7); c.fill(); } else c.fillRect(w/2-sz/2,y,sz,sz);
    });
  }
};

// 10: Energiya tepaligi
SIMS.ramp = {
  title:"Tajriba: energiya bir turdan boshqasiga o'tadi",
  html:`<canvas class="simcv" id="rpCv" style="height:230px"></canvas>
    <div class="row"><span>Ishqalanish (energiya issiqlikka o'tadi)</span><label class="sw"><input type="checkbox" id="rpF"><i></i></label></div>
    <div class="simread" id="rpR"></div><button class="btn" id="rpGo">↻ Sharni tepadan qo'yib yuborish</button>`,
  init(){
    const cv=document.getElementById('rpCv'); let {c,w,h}=setupCanvas(cv);
    const top=30, bot=h-70, L=w-40; let u=0.02, dir=1, heat=0, fric=false; const R=document.getElementById('rpR');
    const hOf=u=>Math.pow(2*u-1,2), X=u=>20+u*L, Y=u=>bot-(bot-top)*hOf(u);
    document.getElementById('rpF').onchange=e=>fric=e.target.checked;
    document.getElementById('rpGo').onclick=()=>{ u=0.02; dir=1; heat=0; };
    loopAnim(dt=>{
      for(let i=0;i<10;i++){ const d=dt/10;
        let ke=Math.max(0, 1-hOf(u)-heat), sp=Math.sqrt(2*ke);
        if(fric) heat=Math.min(1-hOf(u), heat+0.05*sp*d);
        const slope=4*(2*u-1)*(bot-top)/L, du=dir*Math.max(sp,0.02)*0.45*d/Math.sqrt(1+slope*slope);
        const nu=u+du;
        if(nu<0||nu>1|| 1-hOf(nu)-heat<0){ dir=-dir; } else u=nu;
      }
      const pe=hOf(u), ht=heat, ke=Math.max(0,1-pe-ht);
      R.innerHTML=`Potensial: <b>${Math.round(pe*100)}%</b> · Kinetik: <b>${Math.round(ke*100)}%</b> · Issiqlik: <b>${Math.round(ht*100)}%</b> — jami doim 100%`;
      c.clearRect(0,0,w,h);
      c.beginPath(); for(let k=0;k<=100;k++){ const q=k/100; k?c.lineTo(X(q),Y(q)):c.moveTo(X(q),Y(q)); } c.strokeStyle=cssVar('--gold'); c.lineWidth=3; c.stroke(); c.lineWidth=1;
      c.beginPath(); c.arc(X(u),Y(u)-9,9,0,7); c.fillStyle='#4a90d9'; c.fill();
      const bw=(w-40)/3-8, by=h-30; [[pe,'#9b6bd6','Potensial'],[ke,'#3fb67a','Kinetik'],[ht,'#e0605a','Issiqlik']].forEach((b,i)=>{
        const bx=20+i*(bw+12); c.fillStyle=cssVar('--line'); c.fillRect(bx,by,bw,10); c.fillStyle=b[1]; c.fillRect(bx,by,bw*Math.min(1,b[0]),10);
        c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText(b[2],bx,by-4); });
    });
  }
};
