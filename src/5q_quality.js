/* ================= 5q_quality – smooth on phones: floor bake in slices, memory, adaptive quality (23.12, Ørjan: "it must not lag") =================
   Visual only; nothing here touches positions, economy or the save.
   1. FLOOR JOB. bakeFloor() used to paint the whole works at once (up to 1–3 s when an era changed). Now it only asks for a new floor;
      flPump() paints it in cells of FLW×FLH, nearest the camera first, one or two per frame. The old floor stays until its cell is new.
   2. MEMORY. Caches have a cap in MB; the works' pictures are given back while the player is on Mars, and Mars' while he is on Earth.
   3. QUALITY. QL.rs lowers the canvas resolution (the graphics chip is the bottleneck), QL.fx the effects (the processor is). Decided
      from real frame times over several seconds, remembered on the device (localStorage 'molten.q'), never in the save.
   Owner's meter: ?fps or #fps in the address (or localStorage molten.fps = 1) – only file:, localhost or Studio.dev(true). */

/* ---------------- 1. the floor in cells ---------------- */
const FLW=512,FLH=520,FLC=new Map(),FLJ={g:null,want:1,ready:0,cell:0,n:0,ms:0,mx:0};
/* the cells of the world as it is now: [key, x, y, w, h, group y] – what lies left of the wall or below the hall is not painted */
function flCells(){const o=[];for(const[gy,ye,xe]of[[0,min(WH,WHM),WW],[WHM,WH,OUTX]])for(let y=gy;y<ye;y+=FLH)for(let x=WX0;x<xe;x+=FLW){if(x+FLW<=WXL)continue;o.push([x+'|'+y,x,y,min(FLW,xe-x),min(FLH,ye-y),gy])}return o}
/* one cell; a pixel more to the right and below, so neighbours overlap and no seam shows between them */
function flCell(a){const[k,x,y,w,h,gy]=a;let c=FLC.get(k);if(!c)FLC.set(k,c={cv:document.createElement('canvas'),x,y});c.w=w+1;c.h=h+1;const e=c.cv;if(e.width!==w+1||e.height!==h+1){e.width=w+1;e.height=h+1}const f=e.getContext('2d');c.gen=FLJ.n;if(!f)return c;
 f.setTransform(1,0,0,1,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.setLineDash([]);f.lineCap='butt';f.lineJoin='miter';FLJ.cell=1;const t0=performance.now();
 f.save();try{if(FUT())bakeOn(f,gy,x,y);else lfBake(f,x-WX0,y,w+1,h+1)}catch(err){console.error('floor',err)}finally{FLJ.cell=0;f.restore()}const d=performance.now()-t0;FLJ.ms+=d;if(d>FLJ.mx)FLJ.mx=d;return c}
const flD=a=>{const dx=max(0,a[1]-cam.x,cam.x-a[1]-a[3]),dy=max(0,a[2]-cam.y,cam.y-a[2]-a[4]);return dx*dx+dy*dy};
function*flJob(){const m=lfMat();if(!LFT[m])yield*lfTileG(m);/* the other materials are not needed any more */for(let i=0;i<3;i++)if(i!==m&&LFT[i]){LFT[i].width=LFT[i].height=1;LFT[i]=LFP[i]=null}if(m!==2)NE_PAT=null;
 flowSync();if(FUT()){FPV++;for(const k in FPC)FPC[k].v=-1}yield*lfMaskG();dfInval();yield;FLJ.n++;FLJ.ready=1;
 const L=flCells(),K=new Set(L.map(a=>a[0]));for(const[k,c]of FLC)if(!K.has(k)){c.cv.width=c.cv.height=1;FLC.delete(k)}
 while(L.length){let b=0,bd=1e18;for(let i=0;i<L.length;i++){const d=flD(L[i]);if(d<bd){bd=d;b=i}}const a=L.splice(b,1)[0],c=FLC.get(a[0]);if(!c||c.gen!==FLJ.n)flCell(a);yield}}
/* called every frame; ms = how long it may work (always at least one step) */
function flPump(ms){if(!LOOK)return;if(FLJ.want){FLJ.want=0;FLJ.g=flJob()}if(!FLJ.g)return;const t=performance.now();do{let r;try{r=FLJ.g.next()}catch(e){console.error('floor',e);r={done:true}}if(r.done){FLJ.g=null;break}}while(performance.now()-t<ms)}
LK.bakeFloor=()=>{FLJ.want=1};
/* the floor in view. A cell that is not there yet (start, a jump to the other end) is painted now */
function flDraw(x0,y0,x1,y1){while(!FLJ.ready||!LFT[lfMat()]&&FLC.size===0){if(!FLJ.g&&!FLJ.want)FLJ.want=1;flPump(50)}
 for(const a of flCells()){if(a[1]>=x1||a[1]+a[3]<=x0||a[2]>=y1||a[2]+a[4]<=y0)continue;let c=FLC.get(a[0]);if(!c)c=flCell(a);/* the extra pixel only where a neighbour covers it */const w=a[3]<FLW||a[1]+a[3]===WW?a[3]:c.w,h=a[4]<FLH||a[2]+a[4]===WHM||a[2]+a[4]===WH?a[4]:c.h;ctx.drawImage(c.cv,0,0,w,h,a[1],a[2],w,h)}
 if(WXL>x0){ctx.fillStyle='#14181f';ctx.fillRect(x0,y0,min(x1,WXL)-x0,y1-y0)}}
function flFree(){for(const c of FLC.values())c.cv.width=c.cv.height=1;FLC.clear();FLJ.g=null;FLJ.want=1;FLJ.ready=0}
/* the big canvases of the old bake are not used any more */
fc.width=fc.height=fc2.width=fc2.height=1;for(const t of FT)t.width=t.height=1;FT.length=0;FLREADY=1;

/* ---------------- 2. memory ---------------- */
const cvMB=c=>c&&c.width?c.width*c.height*4/1048576:0;
/* what the caches hold, in MB (the meter shows the sum) */
function qMem(){const o={screen:cvMB(cv),floor:0,tile:0,shadow:0,dirt:DF.mem/1048576,debris:0,machines:LKC.mb||0,people:0,vehicles:0,mars:0};for(const c of FLC.values())o.floor+=cvMB(c.cv);for(const t of LFT)o.tile+=cvMB(t);for(const t of DPM.values())o.shadow+=cvMB(t.cv);
 for(const t of DBX.tiles.values())o.debris+=cvMB(t.cv);for(const c of PPC.values())o.people+=cvMB(c.e);for(const c of VCC.values())o.vehicles+=cvMB(c);for(const s of MZS.values())o.mars+=cvMB(s.c);o.mars+=cvMB(MR_.bg)+cvMB(MR_.wLo)+cvMB(MR_.wOld)+cvMB(MR_.wOldLo)+(mzCS?cvMB(mzCS.bd):0);o.planet=avpMem();;o.screen+=cvMB(GB.cv)+cvMB(SM.cv);let t=0;for(const k in o)t+=o[k];o.sum=t;return o}
/* the works is out of sight on Mars: its pictures go (they come back during the flight home) – and the other way round */
function qLeaveEarth(){flFree();for(let i=0;i<3;i++)if(LFT[i]){LFT[i].width=1;LFT[i]=LFP[i]=null}NE_PAT=null;for(const t of DPM.values())if(t.cv)t.cv.width=1;DPM.clear();dfFlush(true);for(const t of DBX.tiles.values())dbFree(t);lkTrim(0);for(const k in CRV){const V=CRV[k];V.key=null;V.B=V.Tr=null}}
function qLeaveMars(){for(const s of MZS.values())s.c.width=1;MZS.clear();mzPx=0;if(mzCS){mzCS.bd.width=1;mzCS=null}}
{const s0=mrSwap;mrSwap=function(to){s0(to);try{if(to)qLeaveEarth();else qLeaveMars()}catch(e){console.error('mem',e)}}}
/* a new era: the machines of the last one are not drawn any more */
let qEra=-1;function qEraTick(){const e=era();if(e!==qEra){if(qEra>=0)LKC.old=T+4;qEra=e}if(LKC.old&&T>LKC.old){LKC.old=0;lkTrim(-1)}}

/* the pictures of the machines round the screen are baked ahead, a wider ring every sixth frame, instead of many at once in a swipe */
const QW={x:1e9,y:0,m:0,f:0};
function qWarm(){if(!zoomCalm()||J.drag&&QL.fx||++QW.f%6)return 0;if(hyp(cam.x-QW.x,cam.y-QW.y)>90||QW.e!==era()){QW.x=cam.x;QW.y=cam.y;QW.e=era();QW.m=0}const M=QL.fx?160:320;if(QW.m>=M)return 0;return QW.m+=40}

/* ---------------- 3. adaptive quality ---------------- */
const QDPR=[2,1.7,1.45,1.25],QKEY='molten.q';
/* rs 0–3 resolution, fx 0–2 effects; puff = share of the smoke puffs, sh = sharpness of the shadow layer, bk = share of the time for baking dirt */
const QL={rs:0,fx:0,puff:1,sh:1,bk:1,per:16.7,exp:16.7,js:0,slow:0,fps:60,n:0,wait:60,good:0,trial:null,stuck:0,hold:0,I:[],W:[],raf:0,fr:0,hi:false};
try{const o=JSON.parse(localStorage.getItem(QKEY)||'null');if(o){QL.rs=clamp(o.rs|0,0,3);QL.fx=clamp(o.fx|0,0,2);QL.wait=clamp(+o.w||60,60,1800);QL.stuck=o.s&&Date.now()-o.s<864e5?o.s:0}}catch(e){}
/* Battery saver (Settings; a choice for this phone, localStorage 'molten.saver', never in the save): 30 fps (frameGap in 6_main), a smaller
   canvas and the fewest effects. The automatic choice above is kept as it was and comes back when the saver is switched off. */
const QSV={on:false};try{QSV.on=localStorage.getItem('molten.saver')==='1'}catch(e){}
function qSaver(on){on=!!on;if(on===QSV.on)return;QSV.on=on;try{if(on)localStorage.setItem('molten.saver','1');else localStorage.removeItem('molten.saver')}catch(e){}
 qApply();QL.I.length=QL.W.length=0;QL.hold=performance.now()+1500;resize();if(G.mode==='play'&&!G.mapOn)try{draw()}catch(e){}qSaverUi()}
function qSaverUi(){const b=$('mSave');if(!b)return;b.setAttribute('aria-pressed',QSV.on?'true':'false');b.textContent=t_(QSV.on?'På':'Av')}
Object.assign(EN,{'Strømsparing':'Battery saver','30 bilder i sekundet og litt mindre skarpt bilde. Batteriet varer lenger.':'30 frames per second and a slightly less sharp picture. The battery lasts longer.'});
$('mSave').addEventListener('click',()=>{qSaver(!QSV.on);sfx('tick',300)});qSaverUi();
const qCap=()=>QSV.on?min(QDPR[2],QDPR[QL.rs]):QDPR[QL.rs];
function qSet(rs,fx){rs=clamp(rs,0,3);fx=clamp(fx,0,2);const r=rs!==QL.rs;QL.rs=rs;QL.fx=fx;qApply();if(r){resize();/* a new size empties the canvas: paint it again before it is shown */if(G.mode==='play'&&!G.mapOn)try{draw()}catch(e){}}QL.I.length=QL.W.length=0;QL.hold=performance.now()+1500;try{localStorage.setItem(QKEY,JSON.stringify({rs,fx,w:QL.wait,s:QL.stuck}))}catch(e){}}
function qApply(){const f=QSV.on?2:QL.fx;QL.puff=[1,.7,.45][f];QL.sh=[1,.75,.6][f];QL.bk=[1,.6,.4][f]}qApply();
/* every animation frame, also the ones that are skipped: how fast is the screen really? */
function qRaf(now){const d=QL.raf?now-QL.raf:0;QL.raf=now;if(d>3&&d<40){const P=QL.P||(QL.P=[]);P.push(d);if(P.length>=90){P.sort((a,b)=>a-b);QL.per=P[18];QL.P=[];const p=QL.per;
  /* a 90 Hz screen: every second picture is only 45 a second. A phone with time to spare shows them all */
  QL.hi=!QSV.on&&p>9.5&&p<13.6&&QL.rs===0&&QL.fx===0&&QL.js>0&&QL.js<(QL.hi?6:4.5)&&QL.slow<.1;QL.exp=QL.hi?p:p*Math.ceil((1000/60-2)/p-.02)}}}
/* a picture was drawn: iv = ms since the last one, js = ms it took. quiet = nothing to learn from it (30 fps rest, cards, baking) */
function qFrame(iv,js,quiet){const now=performance.now();if(quiet||iv>400||now<QL.hold||document.hidden){if(iv>400||document.hidden)QL.hold=now+3000;return}QL.I.push(iv);QL.W.push(js);if(QL.I.length<240)return;
 const n=QL.I.length,sl=QL.I.filter(v=>v>QL.exp*1.4).length/n,W=QL.W.sort((a,b)=>a-b),md=W[n>>1];QL.slow=sl;QL.js=md;QL.fps=1000*n/QL.I.reduce((a,b)=>a+b,0);QL.I=[];QL.W=[];qStep(sl,md,n)}
function qStep(sl,js){/* one window (about 4 s) is over */
 if(sl>.3){QL.good=0;QL.bad=(QL.bad||0)+1;if(QL.bad<2)return;QL.bad=0;
  /* a step that was tried upwards and failed: back, and wait twice as long before the next try */if(QL.up){QL.up=0;QL.wait=min(1800,QL.wait*2);const u=QL.last;if(u){qSet(u[0],u[1]);return}}
  if(js>QL.exp*.62){/* the processor: fewer effects; a smaller canvas would not help much */if(QL.fx<2)return qSet(QL.rs,QL.fx+1);if(QL.rs<1)return qSet(1,2);return}
  /* the graphics chip – or a phone in power saving that never shows more than 30: then the resolution goes back */
  if(QL.stuck)return;const t=QL.trial;if(!t)QL.trial={sl,rs:QL.rs};else if(QL.rs===3){QL.trial=null;if(sl>t.sl*.8){QL.stuck=Date.now();return qSet(t.rs,QL.fx)}}
  if(QL.rs<3)return qSet(QL.rs+1,QL.fx);if(QL.fx<2&&!QL.stuck)return qSet(3,QL.fx+1);return}
 QL.bad=0;QL.trial=null;if(sl<.05)QL.good+=4;else QL.good=0;if(QL.up&&QL.good>=24)QL.up=0;
 /* calm for a long time: carefully one step up again */
 if(QL.good>=QL.wait&&(QL.rs||QL.fx)&&js<QL.exp*.42){QL.good=0;QL.last=[QL.rs,QL.fx];QL.up=1;if(QL.rs)qSet(QL.rs-1,QL.fx);else qSet(0,QL.fx-1)}}

/* ---------------- the owner's meter ---------------- */
const QM={on:false,el:null,t:0,mx:0};
try{const l=window.location,dev=l.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(l.hostname)||localStorage.getItem('molten.kit.dev')==='1';QM.on=dev&&(/[?#&]fps\b/.test(l.search+l.hash)||localStorage.getItem('molten.fps')==='1')}catch(e){}
function qMeter(now,js,iv){if(!QM.on)return;QM.mx=max(QM.mx,js);QM.wi=max(QM.wi||0,iv<400?iv:0);QM.n=(QM.n||0)+1;QM.s=(QM.s||0)+js;if(now-QM.t<1000)return;if(!QM.el){const e=QM.el=document.createElement('div');e.style.cssText='position:absolute;left:4px;bottom:4px;z-index:99;font:11px/1.35 monospace;color:#9f9;background:rgba(0,0,0,.65);padding:3px 5px;border-radius:4px;pointer-events:none;white-space:pre';stage.appendChild(e)}
 const m=qMem();QM.el.textContent=Math.round(QM.n*1000/(now-QM.t))+' fps  screen '+Math.round(1000/QL.per)+' Hz\nwork '+(QM.s/QM.n).toFixed(1)+' ms  worst '+QM.mx.toFixed(0)+'\nlongest gap '+QM.wi.toFixed(0)+' ms\nquality '+QL.rs+'/'+QL.fx+'  x'+dpr.toFixed(2)+(QL.stuck?' cap':'')+'\npictures '+Math.round(m.sum)+' MB';QM.t=now;QM.mx=QM.wi=QM.n=QM.s=0}
