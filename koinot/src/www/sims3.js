// 11–20-darslar uchun tajribalar
function pick(id, cb){ document.querySelectorAll(id+' button').forEach(b=>b.onclick=()=>{ document.querySelectorAll(id+' button').forEach(q=>q.classList.remove('on')); b.classList.add('on'); cb(b.dataset.v, b); }); }
function bars(c, x, y, w, list){ const bw=(w-24)/list.length-8; list.forEach((b,i)=>{ const bx=x+i*(bw+12);
  c.fillStyle=cssVar('--line'); c.fillRect(bx,y,bw,10); c.fillStyle=b[1]; c.fillRect(bx,y,bw*Math.max(0,Math.min(1,b[0])),10);
  c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText(b[2]+' '+Math.round(b[0]*100)+'%',bx,y-4); }); }

// 11: Mayatnik
SIMS.pendulum = {
  title:"Tajriba: mayatnikda energiya almashinuvi",
  html:`<canvas class="simcv" id="pdCv" style="height:260px"></canvas>
    <div class="row"><span>Havo qarshiligi</span><label class="sw"><input type="checkbox" id="pdF"><i></i></label></div>
    <div class="simread" id="pdR"></div><button class="btn" id="pdGo">↻ Qayta qo'yib yuborish</button>`,
  init(){
    const cv=document.getElementById('pdCv'); let {c,w,h}=setupCanvas(cv);
    const L=1, g=9.8, A0=1.0; let th=A0, om=0, heat=0, fric=false; const R=document.getElementById('pdR');
    const Etot=()=>g*L*(1-Math.cos(A0));
    document.getElementById('pdF').onchange=e=>fric=e.target.checked;
    document.getElementById('pdGo').onclick=()=>{ th=A0; om=0; heat=0; };
    loopAnim(dt=>{
      for(let i=0;i<8;i++){ const d=dt/8; const al=-g/L*Math.sin(th); om+=al*d; if(fric){ const k=0.15; const before=0.5*L*L*om*om; om*=(1-k*d); heat+=before-0.5*L*L*om*om; } th+=om*d; }
      const E=Etot(), pe=g*L*(1-Math.cos(th))/E, ke=0.5*L*L*om*om/E, ht=heat/E;
      R.innerHTML=`Jami energiya doim bir xil: potensial + kinetik + issiqlik = <b>${Math.round((pe+ke+ht)*100)}%</b>`;
      c.clearRect(0,0,w,h); const px=w/2, py=20, Lp=h-90;
      const bx=px+Lp*Math.sin(th), by=py+Lp*Math.cos(th);
      c.strokeStyle=cssVar('--muted'); c.beginPath(); c.moveTo(px,py); c.lineTo(bx,by); c.stroke();
      c.fillStyle=cssVar('--gold'); c.fillRect(px-30,py-6,60,6);
      c.beginPath(); c.arc(bx,by,14,0,7); c.fillStyle='#4a90d9'; c.fill();
      bars(c,20,h-22,w-20,[[pe,'#9b6bd6','Potensial'],[ke,'#3fb67a','Kinetik'],[ht,'#e0605a','Issiqlik']]);
    });
  }
};

// 12: Nur safari
SIMS.photon = {
  title:"Tajriba: Quyosh nuri safari",
  html:`<div class="simbtns" id="phB"><button data-v="1.28">Oy (Yerdan)</button><button data-v="500" class="on">Yer</button><button data-v="760">Mars</button><button data-v="14900">Neptun</button></div>
    <canvas class="simcv" id="phCv" style="height:120px"></canvas>
    <div class="simread" id="phR"></div><button class="btn" id="phGo">☀ Nurni yuborish</button>
    <p class="tag">Tezlashtirilgan: haqiqiy vaqt pastda ko'rsatiladi. Masofalar o'rtacha qiymatlarda.</p>`,
  init(){
    const cv=document.getElementById('phCv'); let {c,w,h}=setupCanvas(cv);
    let T=500, name='Yer', t=0, run=false; const R=document.getElementById('phR');
    const fmtT=s=> s<60? s.toFixed(2)+' soniya' : s<3600? Math.floor(s/60)+' daqiqa '+Math.round(s%60)+' soniya' : (s/3600).toFixed(1)+' soat';
    pick('#phB',(v,b)=>{ T=+v; name=b.textContent; run=false; t=0; });
    document.getElementById('phGo').onclick=()=>{ t=0; run=true; };
    loopAnim(dt=>{
      if(run){ t+=dt*T/5; if(t>=T){ t=T; run=false; } }
      R.innerHTML=`${name}gacha: <b>${fmtT(t)}</b>` + (t>=T&&!run?' — yetib keldi!':'') + `<br><span class="tag">To'liq yo'l: ${fmtT(T)}</span>`;
      c.clearRect(0,0,w,h); const gr=c.createRadialGradient(30,h/2,4,30,h/2,34); gr.addColorStop(0,'#fff3b0'); gr.addColorStop(1,'#f5a623');
      c.beginPath(); c.arc(30,h/2,28,0,7); c.fillStyle=gr; c.fill();
      c.beginPath(); c.arc(w-30,h/2,12,0,7); c.fillStyle=name==='Mars'?'#d0643c':(name==='Neptun'?'#5b7fe0':'#4a90d9'); c.fill();
      const x=60+(w-100)*t/T; c.strokeStyle='#fff3b0'; c.lineWidth=3; c.beginPath(); c.moveTo(60,h/2); c.lineTo(x,h/2); c.stroke(); c.lineWidth=1;
      c.beginPath(); c.arc(x,h/2,5,0,7); c.fillStyle='#fff'; c.fill();
    });
  }
};

// 13: Molekulalar raqsi
SIMS.molecules = {
  title:"Tajriba: haroratni o'zgartiring — molekulalarga qarang",
  html:`<canvas class="simcv" id="mlCv" style="height:230px"></canvas>
    <label class="simlbl">Harorat: <b id="mlT">20 °C</b></label><input type="range" id="mlS" min="-273" max="200" value="20">
    <div class="simread" id="mlR"></div>`,
  init(){
    const cv=document.getElementById('mlCv'); let {c,w,h}=setupCanvas(cv);
    const N=40, P=[]; for(let i=0;i<N;i++) P.push({x:Math.random()*w,y:Math.random()*h,a:Math.random()*6.28});
    let T=20; const S=document.getElementById('mlS'), R=document.getElementById('mlR');
    S.oninput=()=>{ T=+S.value; document.getElementById('mlT').textContent=T+' °C'; };
    loopAnim(dt=>{
      const K=T+273.15, sp=Math.sqrt(K)*9;
      R.innerHTML=`Kelvinda: <b>${K.toFixed(0)} K</b>. ` + (K<1?'Mutlaq nol: issiqlik harakati eng kam.': T<0?'Suv bu haroratda muz.': T<100?'Suv suyuq holatda.':'Suv bug\'ga aylanadi.');
      c.clearRect(0,0,w,h);
      const col = T<0?'#7fb2ff':(T<60?'#3fb67a':(T<120?'#f5a623':'#e0605a'));
      P.forEach(p=>{ p.a+= (Math.random()-.5)*0.6; p.x+=Math.cos(p.a)*sp*dt; p.y+=Math.sin(p.a)*sp*dt;
        if(p.x<6||p.x>w-6) p.a=Math.PI-p.a; if(p.y<6||p.y>h-6) p.a=-p.a; p.x=Math.max(6,Math.min(w-6,p.x)); p.y=Math.max(6,Math.min(h-6,p.y));
        c.beginPath(); c.arc(p.x,p.y,6,0,7); c.fillStyle=col; c.fill(); });
    });
  }
};

// 14: Ko'l qishda
SIMS.lake = {
  title:"Tajriba: qishda ko'l qanday muzlaydi?",
  html:`<div class="simbtns" id="lkB"><button data-v="real" class="on">Haqiqiy suv</button><button data-v="fake">Agar muz cho'kkanida…</button></div>
    <canvas class="simcv" id="lkCv" style="height:230px"></canvas>
    <label class="simlbl">Havo harorati: <b id="lkT">−10 °C</b></label><input type="range" id="lkS" min="-25" max="10" value="-10">
    <div class="simread" id="lkR"></div>`,
  init(){
    const cv=document.getElementById('lkCv'); let {c,w,h}=setupCanvas(cv);
    let mode='real', T=-10, ice=0, ft=0; const R=document.getElementById('lkR');
    pick('#lkB',v=>{ mode=v; ice=0; });
    const S=document.getElementById('lkS'); S.oninput=()=>{ T=+S.value; document.getElementById('lkT').textContent=(T>0?'+':'')+T+' °C'; ice=0; };
    loopAnim(dt=>{
      ft+=dt; const target = T<0 ? Math.min(1, (-T)/25*(mode==='real'?0.35:1.0)) : 0;
      ice += (target-ice)*dt*0.8;
      const top=30, H=h-top-10;
      c.clearRect(0,0,w,h); c.fillStyle='#4a90d9'; c.globalAlpha=.45; c.fillRect(0,top,w,H); c.globalAlpha=1;
      c.fillStyle='#e6f4ff';
      if(mode==='real') c.fillRect(0,top,w,H*ice); else c.fillRect(0,top+H*(1-ice),w,H*ice);
      const alive = mode==='real' || ice<0.85;
      const fishY = mode==='real' ? top+H*0.8 : top+H*Math.max(0.15,(1-ice)*0.5);
      for(let i=0;i<3;i++){ const fx=60+i*90+Math.sin(ft+i)*20; c.font='22px sans-serif'; c.globalAlpha=alive?1:.3; c.fillText(alive?'🐟':'💀',fx,fishY+(i%2)*12); c.globalAlpha=1; }
      if(mode==='real'){ c.fillStyle=cssVar('--text'); c.font='11px sans-serif'; c.fillText('tubida +4 °C',w-80,h-16); }
      R.innerHTML = T>=0 ? 'Harorat 0 °C dan yuqori, ko\'l muzlamaydi.' :
        mode==='real' ? '<b>Muz ustida suzadi</b> va qopqoq bo\'lib, ostidagi suvni sovuqdan saqlaydi. Baliqlar tubida +4 °C da tirik.' :
        (alive ? 'Muz tubga cho\'kib, ko\'l pastdan yuqoriga muzlab bormoqda…' : '<b style="color:var(--bad)">Ko\'l to\'liq muzladi — baliqlar halok bo\'ldi.</b> Suvning «istisnosi» bo\'lmaganida shunday bo\'lardi.');
    });
  }
};

// 15: Suv aylanishi
SIMS.rain = {
  title:"Tajriba: Quyosh issiqligini o'zgartiring",
  html:`<canvas class="simcv" id="rnCv" style="height:240px"></canvas>
    <label class="simlbl">Quyosh issiqligi: <b id="rnT">o'rtacha</b></label><input type="range" id="rnS" min="0" max="100" value="50">
    <div class="simread" id="rnR"></div>`,
  init(){
    const cv=document.getElementById('rnCv'); let {c,w,h}=setupCanvas(cv);
    let heat=50, cloud=0.2, vap=[], drops=[], rained=0; const R=document.getElementById('rnR');
    const S=document.getElementById('rnS'); S.oninput=()=>{ heat=+S.value; document.getElementById('rnT').textContent=heat<25?'kuchsiz':heat<70?'o\'rtacha':'kuchli'; };
    loopAnim(dt=>{
      if(Math.random()<heat/100*dt*12) vap.push({x:20+Math.random()*(w*0.45),y:h-40});
      vap.forEach(v=>v.y-=40*dt); vap=vap.filter(v=>{ if(v.y<60){ cloud=Math.min(1,cloud+0.015); return false;} return true; });
      if(cloud>0.55 && Math.random()<cloud*dt*10){ drops.push({x:w*0.5+Math.random()*w*0.4,y:70}); cloud-=0.006; }
      drops.forEach(d=>d.y+=160*dt); drops=drops.filter(d=>{ if(d.y>h-40){ rained++; return false;} return true; });
      c.clearRect(0,0,w,h);
      const gr=c.createRadialGradient(30,28,2,30,28,30); gr.addColorStop(0,'#fff3b0'); gr.addColorStop(1,'#f5a623'); c.beginPath(); c.arc(30,28,14+heat/12,0,7); c.fillStyle=gr; c.fill();
      c.fillStyle='#4a90d9'; c.globalAlpha=.55; c.fillRect(0,h-40,w*0.5,40); c.globalAlpha=1;
      c.fillStyle='#7a8a5a'; c.fillRect(w*0.5,h-40,w*0.5,40);
      const gx=w*0.5; for(let i=0;i<Math.min(30,rained/3);i++){ c.fillStyle='#3fb67a'; c.fillRect(gx+8+i*((w*0.5-16)/30),h-40-6-(i%3)*3,3,8+(i%3)*3); }
      c.fillStyle='#cfd6e6'; c.globalAlpha=.4+cloud*.6; [[0.55,46,30],[0.68,40,36],[0.8,48,28]].forEach(([fx,y,r])=>{ c.beginPath(); c.arc(w*fx,y,r*(0.6+cloud*0.6),0,7); c.fill(); }); c.globalAlpha=1;
      c.fillStyle='#bfe0ff'; vap.forEach(v=>{ c.globalAlpha=.6; c.beginPath(); c.arc(v.x,v.y,2.5,0,7); c.fill(); }); c.globalAlpha=1;
      c.strokeStyle='#7fb2ff'; drops.forEach(d=>{ c.beginPath(); c.moveTo(d.x,d.y); c.lineTo(d.x-2,d.y+8); c.stroke(); });
      R.innerHTML = heat<10 ? 'Issiqlik juda kam: suv bug\'lanmayapti, yomg\'ir yo\'q.' : `Bug'lanish → bulut → yomg'ir. Yerga tushgan tomchilar: <b>${rained}</b>. Qarang, yer qanday ko'karyapti!`;
    });
  }
};

// 16: To'lqin generatori
SIMS.wave = {
  title:"Tajriba: to'lqin hosil qiling",
  html:`<canvas class="simcv" id="wvCv" style="height:180px"></canvas>
    <label class="simlbl">Amplituda: <b id="wvA">50%</b></label><input type="range" id="wvAs" min="10" max="100" value="50">
    <label class="simlbl">Chastota: <b id="wvF">1,0 Gs</b></label><input type="range" id="wvFs" min="2" max="40" value="10">
    <div class="simread" id="wvR"></div>`,
  init(){
    const cv=document.getElementById('wvCv'); let {c,w,h}=setupCanvas(cv);
    let A=0.5, f=1, t=0; const v=1.2; const R=document.getElementById('wvR');
    const As=document.getElementById('wvAs'), Fs=document.getElementById('wvFs');
    As.oninput=()=>{ A=As.value/100; document.getElementById('wvA').textContent=As.value+'%'; };
    Fs.oninput=()=>{ f=Fs.value/10; document.getElementById('wvF').textContent=f.toFixed(1).replace('.',',')+' Gs'; };
    loopAnim(dt=>{
      t+=dt; const lam=v/f; c.clearRect(0,0,w,h);
      c.strokeStyle=cssVar('--line'); c.beginPath(); c.moveTo(0,h/2); c.lineTo(w,h/2); c.stroke();
      c.beginPath(); for(let x=0;x<=w;x+=2){ const X=x/w*4; const y=h/2-A*(h/2-14)*Math.sin(2*Math.PI*(f*t-X/lam)); x?c.lineTo(x,y):c.moveTo(x,y); }
      c.strokeStyle=cssVar('--gold'); c.lineWidth=3; c.stroke(); c.lineWidth=1;
      for(let k=0;k<6;k++){ const x=k*w/5; const y=h/2-A*(h/2-14)*Math.sin(2*Math.PI*(f*t-(x/w*4)/lam)); c.beginPath(); c.arc(x,y,5,0,7); c.fillStyle='#4a90d9'; c.fill(); }
      R.innerHTML=`To'lqin uzunligi λ = v / f = <b>${(lam).toFixed(2)} m</b>. Ko'k nuqtalar faqat yuqori-past tebranadi, yonga ketmaydi: to'lqin moddani emas, energiyani tashiydi.`;
    });
  }
};

// 17: Eshitish chegarasi va chaqmoq masofasi
SIMS.hearing = {
  title:"Tajriba: eshitish chegarangizni sinang",
  html:`<label class="simlbl">Chastota: <b id="hrF">440 Gs</b></label><input type="range" id="hrS" min="0" max="1000" value="400">
    <div class="simbtns"><button id="hrPlay">▶ Tovushni yoqish</button></div>
    <p class="tag">Ovozni past qilib qo'ying. Yuqori chastotalarda tovush «yo'qolgan» joy — sizning eshitish chegarangiz. Yoshga qarab bu chegara pasayadi.</p>
    <h3 style="font-size:1rem;margin-top:16px">Chaqmoq qancha uzoqda?</h3>
    <p class="tag">Chaqmoq chaqnaganda tugmani bosing, momaqaldiroq eshitilganda yana bosing.</p>
    <div class="simbtns"><button id="hrLt">⚡ Chaqmoq / 🔊 Momaqaldiroq</button></div>
    <div class="simread" id="hrR"></div>`,
  init(){
    const S=document.getElementById('hrS'), F=document.getElementById('hrF'), btn=document.getElementById('hrPlay');
    const freq=()=>Math.round(20*Math.pow(1000, S.value/1000)); // 20 Gs … 20 000 Gs
    let ctx=null, osc=null, gain=null;
    const upd=()=>{ const f=freq(); F.textContent=f.toLocaleString('ru-RU')+' Gs'; if(osc) osc.frequency.setValueAtTime(f, ctx.currentTime); };
    S.oninput=upd; upd();
    const stop=()=>{ try{ osc&&osc.stop(); }catch(e){} osc=null; btn.textContent='▶ Tovushni yoqish'; };
    btn.onclick=()=>{
      if(osc){ stop(); return; }
      try{ ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); osc=ctx.createOscillator(); gain=ctx.createGain(); gain.gain.value=0.08;
        osc.type='sine'; osc.frequency.value=freq(); osc.connect(gain).connect(ctx.destination); osc.start(); btn.textContent='■ To\'xtatish'; }
      catch(e){ btn.textContent='Tovush ishlamadi'; }
    };
    let t0=null; const R=document.getElementById('hrR');
    document.getElementById('hrLt').onclick=()=>{
      if(t0===null){ t0=performance.now(); R.innerHTML='Sanayapman… Momaqaldiroqni eshitganda bosing.'; }
      else { const s=(performance.now()-t0)/1000; t0=null; R.innerHTML=`${s.toFixed(1)} soniya × 343 m/s ≈ <b>${(s*0.343).toFixed(1)} km</b> uzoqlikda. Yorug'lik deyarli bir zumda yetadi, tovush esa kechikadi.`; }
    };
    simStop=stop;
  }
};

// 18: Spektr
SIMS.spectrum = {
  title:"Tajriba: to'lqin uzunligi va rang",
  html:`<canvas class="simcv" id="spcCv" style="height:150px"></canvas>
    <label class="simlbl">To'lqin uzunligi: <b id="spcL">550 nm</b></label><input type="range" id="spcS" min="200" max="1100" value="550">
    <div class="simread" id="spcR"></div>`,
  init(){
    const cv=document.getElementById('spcCv'); let {c,w,h}=setupCanvas(cv);
    const S=document.getElementById('spcS'), R=document.getElementById('spcR');
    const rgb=l=>{ let r=0,g=0,b=0;
      if(l>=380&&l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}
      else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else if(l<=750){r=1}
      const f= l<420?0.3+0.7*(l-380)/40 : l>700?0.3+0.7*(750-l)/50 : 1; return [r*f*255,g*f*255,b*f*255].map(Math.round); };
    const name=l=> l<380?'Ultrabinafsha — ko\'zimiz ko\'rmaydi (quyoshda terini qoraytiradi)': l>750?'Infraqizil — ko\'zimiz ko\'rmaydi, lekin issiqlik sifatida sezamiz':
      l<450?'Binafsha':l<495?'Ko\'k':l<570?'Yashil':l<590?'Sariq':l<620?'To\'q sariq':'Qizil';
    const draw=()=>{ const l=+S.value; document.getElementById('spcL').textContent=l+' nm';
      c.clearRect(0,0,w,h);
      for(let x=0;x<w;x++){ const lx=200+x/w*900; const [r,g,b]=rgb(lx); c.fillStyle=(lx<380||lx>750)?cssVar('--card2'):`rgb(${r},${g},${b})`; c.fillRect(x,20,1,50); }
      const px=(l-200)/900*w; c.fillStyle=cssVar('--text'); c.beginPath(); c.moveTo(px,74); c.lineTo(px-7,86); c.lineTo(px+7,86); c.fill();
      c.font='11px sans-serif'; c.fillStyle=cssVar('--muted'); c.fillText('UB',6,14); c.fillText('ko\'rinadigan yorug\'lik',(380-200)/900*w,14); c.fillText('IQ',w-22,14);
      const [r,g,b]=rgb(l); c.fillStyle=(l<380||l>750)?'#222':`rgb(${r},${g},${b})`; c.beginPath(); c.arc(w/2,h-30,22,0,7); c.fill();
      R.innerHTML=`<b>${name(l)}</b>`; };
    S.oninput=draw; draw(); simStop=null;
  }
};

// 19: Ko'r nuqta
SIMS.blindspot = {
  title:"Tajriba: ko'r nuqtangizni toping",
  html:`<canvas class="simcv" id="bsCv" style="height:130px;background:#fff"></canvas>
    <ol class="srclist"><li>Telefonni ko'zingizdan taxminan 30 sm uzoqlikda tuting.</li>
      <li>Chap ko'zingizni yuming va o'ng ko'zingiz bilan <b>chapdagi ✚ belgiga</b> tik qarang.</li>
      <li>Telefonni sekin yaqinlashtiring yoki uzoqlashtiring. Bir joyda o'ngdagi qora doira <b>g'oyib bo'ladi!</b></li></ol>
    <p class="tag">Doira ko'r nuqtaga tushganda miya o'rnini atrofdagi oq rang bilan «to'ldiradi».</p>`,
  init(){
    const cv=document.getElementById('bsCv'); let {c,w,h}=setupCanvas(cv);
    c.fillStyle='#fff'; c.fillRect(0,0,w,h); c.fillStyle='#111'; c.font='bold 30px sans-serif'; c.fillText('✚',30,h/2+10);
    c.beginPath(); c.arc(w-50,h/2,16,0,7); c.fill(); simStop=null;
  }
};

// 20: Prizma va rang aralashtirish
SIMS.prism = {
  title:"Tajriba: prizma va ranglarni aralashtirish",
  html:`<canvas class="simcv" id="prCv" style="height:200px"></canvas>
    <h3 style="font-size:1rem;margin-top:12px">Nurlarni aralashtiring (ekran shunday ishlaydi)</h3>
    <label class="simlbl">Qizil</label><input type="range" id="prR" min="0" max="255" value="255">
    <label class="simlbl">Yashil</label><input type="range" id="prG" min="0" max="255" value="255">
    <label class="simlbl">Ko'k</label><input type="range" id="prB" min="0" max="255" value="0">
    <div class="simread" id="prOut"></div>`,
  init(){
    const cv=document.getElementById('prCv'); let {c,w,h}=setupCanvas(cv);
    const cols=['#ff0000','#ff7f00','#ffff00','#00c000','#00bfff','#0040ff','#8b00ff'];
    let t=0;
    const mix=()=>{ const r=+document.getElementById('prR').value, g=+document.getElementById('prG').value, b=+document.getElementById('prB').value;
      const nm = r>200&&g>200&&b>200?'Oq':r>200&&g>200&&b<60?'Sariq':r>200&&b>200&&g<60?'Pushti (magenta)':g>200&&b>200&&r<60?'Havorang':r<40&&g<40&&b<40?'Qora':'Aralash rang';
      document.getElementById('prOut').innerHTML=`<span style="display:inline-block;width:46px;height:46px;border-radius:10px;vertical-align:middle;margin-right:10px;background:rgb(${r},${g},${b});border:1px solid var(--line)"></span><b>${nm}</b> — qizil + yashil + ko'k nurlar to'liq qo'shilsa, oq nur hosil bo'ladi.`; };
    ['prR','prG','prB'].forEach(id=>document.getElementById(id).oninput=mix); mix();
    loopAnim(dt=>{ t+=dt; c.clearRect(0,0,w,h);
      const px=w*0.45, py=h/2;
      c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(10,py+20); c.lineTo(px-30,py); c.stroke(); c.lineWidth=1;
      c.beginPath(); c.moveTo(px,py-60); c.lineTo(px-50,py+45); c.lineTo(px+50,py+45); c.closePath(); c.fillStyle='rgba(200,220,255,.25)'; c.fill(); c.strokeStyle=cssVar('--muted'); c.stroke();
      cols.forEach((col,i)=>{ c.strokeStyle=col; c.lineWidth=3; c.globalAlpha=.85+.15*Math.sin(t*3+i); c.beginPath(); c.moveTo(px+18,py+4); c.lineTo(w-10, py-40+i*14); c.stroke(); }); c.globalAlpha=1; c.lineWidth=1;
    });
  }
};
