// Jonli tajribalar (simulyatsiyalar)
const SIMS = {};
let simStop = null;
function stopSims(){ if(simStop){ simStop(); simStop=null; } }

function cssVar(n){ return getComputedStyle(document.body).getPropertyValue(n).trim(); }
function setupCanvas(cv){
  const dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  cv.width = w*dpr; cv.height = h*dpr; const c = cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
  return {c, w, h};
}

// ---------- 1-dars: tosh tashlash ----------
SIMS.fall = {
  title: "Tajriba: toshni turli osmon jismlarida tashlab ko'ring",
  html: `<div class="simbtns" id="fallP">
      <button data-g="9.81" class="on">Yer</button><button data-g="1.62">Oy</button>
      <button data-g="3.71">Mars</button><button data-g="24.79">Yupiter</button></div>
    <canvas class="simcv" id="fallCv" style="height:300px"></canvas>
    <div class="simread" id="fallR">Balandlik: 20 m. «Tashlash»ni bosing.</div>
    <button class="btn" id="fallGo">▶ Tashlash</button>
    <p class="tag">Qonun bir xil: v = g·t. Faqat g ning qiymati har bir osmon jismida o'z o'lchovida.</p>`,
  init(){
    const cv=document.getElementById('fallCv'), R=document.getElementById('fallR');
    let g=9.81, name='Yer', H=20, y=0, v=0, t=0, run=false, raf=0, last=0;
    let {c,w,h}=setupCanvas(cv);
    const draw=()=>{
      c.clearRect(0,0,w,h);
      const top=24, bot=h-30, px=y/H*(bot-top)+top;
      c.strokeStyle=cssVar('--line'); c.lineWidth=1;
      for(let m=0;m<=H;m+=5){ const yy=top+m/H*(bot-top); c.beginPath(); c.moveTo(50,yy); c.lineTo(w-20,yy); c.stroke();
        c.fillStyle=cssVar('--muted'); c.font='11px sans-serif'; c.fillText((H-m)+' m',8,yy+4); }
      c.fillStyle=cssVar('--gold'); c.fillRect(50,bot,w-70,4);
      c.beginPath(); c.arc(w/2, px, 12, 0, 7); c.fillStyle='#8d8f99'; c.fill();
      c.strokeStyle=cssVar('--gold2'); c.stroke();
    };
    const step=(ts)=>{
      if(!run) return; const dt=Math.min(.05,(ts-last)/1000); last=ts;
      t+=dt; v=g*t; y=g*t*t/2;
      if(y>=H){ y=H; t=Math.sqrt(2*H/g); v=g*t; run=false;
        R.innerHTML=`<b>${name}</b>: yerga <b>${t.toFixed(2)} s</b> da tushdi, tezligi <b>${v.toFixed(1)} m/s</b>`; draw(); return; }
      R.innerHTML=`${name}: t = ${t.toFixed(2)} s · v = ${v.toFixed(1)} m/s`;
      draw(); raf=requestAnimationFrame(step);
    };
    document.querySelectorAll('#fallP button').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('#fallP button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
      g=+b.dataset.g; name=b.textContent; run=false; y=0; t=0; draw(); R.textContent=`${name}: g = ${g} m/s². «Tashlash»ni bosing.`;
    });
    document.getElementById('fallGo').onclick=()=>{ cancelAnimationFrame(raf); y=0;t=0;v=0; run=true; last=performance.now(); raf=requestAnimationFrame(step); };
    draw();
    simStop=()=>{ run=false; cancelAnimationFrame(raf); };
  }
};

// ---------- 2-dars: orbita va tortishish o'lchovi ----------
SIMS.orbit = {
  title: "Tajriba: tortishish kuchining o'lchovini o'zgartirib ko'ring",
  html: `<canvas class="simcv" id="orbCv" style="height:320px"></canvas>
    <label class="simlbl">Tortishish kuchi: <b id="orbK">100%</b></label>
    <input type="range" id="orbS" min="40" max="160" value="100" step="5">
    <div class="simread" id="orbR"></div>
    <button class="btn" id="orbGo">↻ Qaytadan boshlash</button>
    <p class="tag">100% — Yerning haqiqiy holati. Kuchni o'zgartirsangiz, orbita buziladi.</p>`,
  init(){
    const cv=document.getElementById('orbCv'), S=document.getElementById('orbS'), K=document.getElementById('orbK'), R=document.getElementById('orbR');
    let {c,w,h}=setupCanvas(cv);
    const cx=w/2, cy=h/2, r0=Math.min(w,h)*0.32;
    let k=1, x,y,vx,vy, trail=[], raf=0, rmin, rmax, state='';
    const GM=1, v0=Math.sqrt(GM/1);
    const reset=()=>{ x=1;y=0;vx=0;vy=v0; trail=[]; rmin=1;rmax=1; state=''; };
    const msg=()=>{
      if(state==='out'){ R.innerHTML='<b style="color:var(--bad)">Yer Quyoshdan uzilib, koinot qorong\'iligiga uchib ketdi.</b> Hayot muzlab qolardi.'; return; }
      if(state==='in'){ R.innerHTML='<b style="color:var(--bad)">Yer Quyoshga qulab tushdi.</b>'; return; }
      const ratio=rmax/rmin;
      if(Math.abs(k-1)<0.001) R.innerHTML='<b style="color:var(--ok)">Orbita deyarli aylana.</b> Quyoshgacha masofa o\'zgarmaydi, harorat mo\'tadil.';
      else if(ratio<1.15) R.innerHTML=`Masofa ${Math.round((ratio-1)*100)}% gacha o'zgaryapti. Fasllar sezilarli kuchaydi.`;
      else R.innerHTML=`<b style="color:var(--bad)">Masofa ${ratio.toFixed(1)} barobar o'zgaryapti.</b> Yoz jazirama, qish qahraton bo'lib, hayot juda qiyinlashardi.`;
    };
    const draw=()=>{
      c.clearRect(0,0,w,h);
      for(let i=0;i<40;i++){ const sx=(i*97%w), sy=(i*53%h); c.fillStyle=cssVar('--muted'); c.globalAlpha=.4; c.fillRect(sx,sy,1.5,1.5); } c.globalAlpha=1;
      c.beginPath(); c.arc(cx,cy,r0,0,7); c.setLineDash([3,5]); c.strokeStyle=cssVar('--line'); c.stroke(); c.setLineDash([]);
      const gr=c.createRadialGradient(cx,cy,2,cx,cy,26); gr.addColorStop(0,'#fff3b0'); gr.addColorStop(1,'#f5a623');
      c.beginPath(); c.arc(cx,cy,20,0,7); c.fillStyle=gr; c.fill();
      c.beginPath(); trail.forEach((p,i)=>{ const X=cx+p[0]*r0, Y=cy-p[1]*r0; i?c.lineTo(X,Y):c.moveTo(X,Y); });
      c.strokeStyle=cssVar('--gold'); c.globalAlpha=.6; c.stroke(); c.globalAlpha=1;
      c.beginPath(); c.arc(cx+x*r0, cy-y*r0, 8, 0, 7); c.fillStyle='#4a90d9'; c.fill();
    };
    const loop=()=>{
      if(!state){
        for(let i=0;i<40;i++){
          const r=Math.hypot(x,y), a=-k*GM/(r*r*r), dt=0.0025;
          vx+=a*x*dt; vy+=a*y*dt; x+=vx*dt; y+=vy*dt;
        }
        const r=Math.hypot(x,y); rmin=Math.min(rmin,r); rmax=Math.max(rmax,r);
        trail.push([x,y]); if(trail.length>600) trail.shift();
        if(r*r0<22) state='in'; else if(r>2.6) state='out';
        msg();
      }
      draw(); raf=requestAnimationFrame(loop);
    };
    S.oninput=()=>{ k=S.value/100; K.textContent=S.value+'%'; reset(); };
    document.getElementById('orbGo').onclick=()=>reset();
    reset(); loop();
    simStop=()=>cancelAnimationFrame(raf);
  }
};
