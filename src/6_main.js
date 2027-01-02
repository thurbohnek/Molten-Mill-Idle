
/* ---------- studio kit hooks (stats: what counts as playing, small progress snapshot) ---------- */
{const sk=KIT();if(sk){KIT_ERA=era();
 sk.hooks.isPlaying=()=>G.adAsk?!!(G.modal||G.mapOn||G.adBusy||menu.classList.contains('on')):G.mode==='play'&&!G.calm&&!G.modal&&!G.mapOn&&!menu.classList.contains('on');sk.hooks.canReload=()=>!G.adBusy&&!G.modal;/* (18.12) nor while a card (the double-it offer, What's new) is open *//* never swap the game while a video ad is up */
 /* (2.1.2027, kit 1.4.17) isPlaying is nearly always true here, so a reply to the player's feedback has its own rule: in the plant, with no card, map, menu or video up */
 sk.hooks.canShowReply=()=>G.mode==='play'&&!G.modal&&!G.mapOn&&!G.adBusy&&!G.adWait&&!menu.classList.contains('on')&&!$('eracard').classList.contains('on');
 sk.hooks.replyHold=v=>{G.hold=!!v};/* the plant stands still behind the card */
 sk.hooks.statsInfo=()=>({era:era(),ph:S.ph,heats:S.heats,works:(S.pres&&S.pres.n||0)+1,money:Math.round(S.money||0),lang:LANG,life:Math.round(S.life||0)});
 sk.hooks.compareMetrics=()=>{const t=(sk.play&&sk.play.sec&&sk.play.sec())||0;return[{key:'total',label:tx('Time played'),value:t,text:t>=3600?Math.floor(t/3600)+'h '+Math.floor(t%3600/60)+'m':Math.floor(t/60)+'m'},{key:'era',label:tx('Era reached'),value:era(),text:String(era()+1)},{key:'heats',label:tx('Heats cast'),value:S.heats||0,text:String(S.heats||0)},{key:'life',label:tx('Money earned in total'),value:Math.round(S.life||0),text:kr(S.life||0)}]}}}
/* ---------- start: the game's title card ----------
   The Studio.grane logo intro comes from the studio kit (studio-kit/runtime/05-intro.js, "intro": true in
   studio.config.json) and runs first; the title card starts when it is gone. */
function drawIntro(){ctx.setTransform(dpr,0,0,dpr,0,0);drawTitle(G.introT)}
const kitIntroOn=()=>{try{return !!(window.Studio&&Studio.intro&&Studio.intro.active)}catch(e){return false}};
/* the game's title card, glowing like a fresh tap */
function drawTitle(t){ctx.fillStyle=C.bg;ctx.fillRect(0,0,cssW,cssH);const cx=cssW/2,cy=cssH/2-10,a=clamp(t/.35,0,1)*(1-clamp((t-1.25)/.35,0,1));
 ctx.globalAlpha=a;const fs=min(54,cssW*.13),g=ctx.createRadialGradient(cx,cy,10,cx,cy,cssW*.6);g.addColorStop(0,'rgba(255,122,26,.28)');g.addColorStop(1,'rgba(255,122,26,0)');ctx.fillStyle=g;ctx.fillRect(0,0,cssW,cssH);
 ctx.font=`800 ${fs}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';const lg=ctx.createLinearGradient(0,cy-fs*1.1,0,cy+fs*.4);lg.addColorStop(0,C.moltenhi);lg.addColorStop(1,C.molten);
 ctx.shadowColor='rgba(255,122,26,.7)';ctx.shadowBlur=RM?0:18;ctx.fillStyle=lg;ctx.fillText('MOLTEN',cx,cy-fs*.55);ctx.fillStyle=C.ui;ctx.shadowBlur=0;ctx.fillText('MILL',cx,cy+fs*.45);
 ctx.fillStyle=C.hazard;ctx.fillRect(cx-fs*1.3,cy+fs*1.05,fs*2.6,4);
 txt(tx('IDLE · STEEL TYCOON'),cx,cy+fs*1.05+22,13,C.uidim,800);txt('© 2026 Studio.grane',cx,cssH-30,11,C.uidim,500);ctx.globalAlpha=1}
function endIntro(){if(G.mode!=='intro')return;G.mode='play';stage.classList.remove('intro');/* What's new: once per update, only for players who already had a works (new players just mark it as seen) */whatsNew();try{cv.focus({preventScroll:true})}catch(e){}
 if(G.offline>0)toast(t_('Mens du var borte: +{0}',kr(G.offline)));else if(S.bonusGiven&&!S.heats){toast(t_('Nytt verk! Nå starter du helt fra malmen: masovn, torpedovogner og Bessemer-konverter.'));toast(t_('Startbonus fra forrige verk: +{0}',kr(S.bonusGiven)),true);S.bonusGiven=false;save()}else if(!S.heats&&!S.ph)toast(ERA[0].yr+' · '+t_('Fase 1: Masovn og Bessemer-konverter'),true);
 /* every new game (first start, reset or a new mill) opens with the How to play card */
 if(!S.introSeen&&!S.heats)showStart();
 /* once per player: everything in the plant can be tapped for an explanation */
 if(!S.infoHint){S.infoHint=1;toast(t_('Hold fingeren på en ting for å få en forklaring'));save()}}

/* ---------- input ---------- */
const rel=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{initAudio();if(G.mapOn)return;if(menu.classList.contains('on'))openMenu(false);if(G.mode==='intro'){endIntro();return}if(J.on||G.modal)return;const[x,y]=rel(e);J.on=true;J.virt=false;J.id=e.pointerId;J.ox=J.x=J.lx=x;J.oy=J.y=J.ly=y;J.drag=false;J.lp=false;J.closed=!!INFO.closedKey;J.t0=performance.now();/* a finger on a gliding camera catches it; its speed is kept so a new swipe the same way adds to it */J.fv=G.fling?{x:G.fling.vx,y:G.fling.vy}:null;J.stop=!!G.fling&&Math.hypot(G.fling.vx,G.fling.vy)*zoom>60;G.fling=null;J.vs=[[x,y,J.t0]];/* what is under the finger now (a moving car may have left when the press turns long) */J.hit=G.mode==='play'?hitInfo(cam.x+(x-cssW/2)/zoom,cam.y+(y-cssH/2)/zoom):null;try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
/* swipe = move the world (look around); the player keeps walking where you sent him */
cv.addEventListener('pointermove',e=>{if(!J.on||e.pointerId!==J.id)return;const[x,y]=rel(e);J.x=x;J.y=y;
 if(!J.drag&&!J.lp&&Math.hypot(x-J.ox,y-J.oy)>10){J.drag=true;J.lx=J.ox;J.ly=J.oy}
 if(J.drag&&!G.crane){cam.x-=(x-J.lx)/zoom;cam.y-=(y-J.ly)/zoom;G.free=true;const n=performance.now();J.vs.push([x,y,n]);while(J.vs.length>2&&n-J.vs[0][2]>110)J.vs.shift()}J.lx=x;J.ly=y});
/* fling: let go of a swipe and the camera glides on and slows down slowly; swipe again the same way to go faster.
   One fling glides at most FLING_SCR screen widths (whatever the zoom; FLING_SCR2 when it adds to a fling that was still
   gliding), and when zoomed far out at most FLING_W world units (FLING_W2): a faster fling starts just as fast but slows
   down sooner (f.k), so an ordinary swipe when zoomed out does not throw the camera to the far end of the works (a tester
   at the smallest zoom lost the worker that way). At normal zoom the screen-width limit is the one that counts. */
const FLING_MAX=9000,FLING_K=1.5,FLING_SCR=.7,FLING_SCR2=1.5,FLING_W=600,FLING_W2=1300;
function flingFrom(){const s=J.vs,n=performance.now();if(!s||s.length<2)return;const a=s[0],b=s[s.length-1];if(n-b[2]>90)return;const dt=(b[2]-a[2])/1000;if(dt<.008)return;
 let vx=-(b[0]-a[0])/dt/zoom,vy=-(b[1]-a[1])/dt/zoom;if(Math.hypot(vx,vy)*zoom<250)return;
 let far=min(FLING_SCR*cssW,FLING_W*zoom);if(J.fv&&J.fv.x*vx+J.fv.y*vy>0&&n-J.t0<450){vx+=J.fv.x*.85;vy+=J.fv.y*.85;far=min(FLING_SCR2*cssW,FLING_W2*zoom)}
 const m=Math.hypot(vx,vy)*zoom;if(m>FLING_MAX){vx*=FLING_MAX/m;vy*=FLING_MAX/m}
 const sm=min(m,FLING_MAX);G.fling={vx,vy,k:sm/FLING_K>far?sm/far:FLING_K};G.free=true}
/* tap = walk there (a dotted line shows the way); a tap on a waiting pad next to you buys the next level;
   a tap that only closes an explanation bubble does nothing else */
const pUp=e=>{if(e.pointerId!==J.id)return;if(J.on&&e.type==='pointerup'&&J.drag&&!G.crane)flingFrom();if(J.on&&e.type==='pointerup'&&!J.drag&&!J.lp&&!J.stop){const wx=cam.x+(J.ox-cssW/2)/zoom,wy=cam.y+(J.oy-cssH/2)/zoom;
  const pin=G.pin;if(pin&&Math.hypot(J.ox-pin.x,J.oy-pin.y)<pin.r){G.free=false;buzz(6)}else if(G.mars){if(!MR_.tr&&!J.closed)mrTap(wx,wy)}else if(!J.closed&&!padUnlock(wx,wy)&&!deskTap(wx,wy))goTo(wx,wy)}J.on=false;J.drag=false};cv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',pUp);cv.addEventListener('lostpointercapture',pUp);
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',e=>{const tg=e.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.isContentEditable))return;/* typing in a text field (restore code, feedback) never moves the worker */initAudio();if(G.mode==='intro'&&(e.key===' '||e.key==='Enter'||KM[e.code])){endIntro()}
 if(e.key==='Escape'){if(INFO.on){hideInfo();if(!G.modal&&!G.mapOn&&!menu.classList.contains('on'))return}if(G.modal)closeModal();else if(G.mapOn){openMap(false);try{$('mapBtn').focus()}catch(_){}}else if(menu.classList.contains('on')){openMenu(false);try{mBtn.focus()}catch(_){}}return}
 if(G.modal||menu.classList.contains('on')||G.mapOn)return;if(e.code==='KeyK'){if(!G.mars)toggleCrane();return}if(e.key==='+'||e.code==='Equal'||e.code==='NumpadAdd'){setUZ(UZ*1.15);return}if(e.key==='-'||e.code==='Minus'||e.code==='NumpadSubtract'){setUZ(UZ/1.15);return}if((e.code==='Space'||e.code==='Enter')&&G.mode!=='intro'&&document.activeElement===cv||e.code==='KeyE'){if(G.mars?mrTap(MR_.P.x,MR_.P.y,1):padUnlock()){e.preventDefault();return}}const k=KM[e.code];if(k){keys[k]=1;e.preventDefault()}if(e.code==='KeyM')toggleMute()});
addEventListener('keyup',e=>{const tg=e.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'))return;const k=KM[e.code];if(k)keys[k]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;J.on=false});

/* ---------- save / resize / loop ---------- */
function save(){S.t=Date.now();
 const piles={};for(const k of PRK)piles[k]=PILE[k].map(packIt);
 /* steel in transit is stored safely: ladle steel becomes ingots, the caster run-out and cooling bed become billets, items on roller tables join the next queue */
 /* a ladle under the tap holds the whole heat being tapped (the furnace keeps only its heel), a ladle at the pit what is not poured yet */
 for(const L of LADLES){const st=L.state==='filling'?(F.state==='tapping'&&F.L===L?F.tapAmt:0):L.steel;const n=floor(st/IT());for(let i=0;i<n;i++)piles.ingot.push(packIt({k:'ingot',t:IT(),q:L.q||1}))}
 for(const r of CAST.run)piles.billet.push(packIt({k:'billet',t:r.t,q:r.q}));if(EL.buf+EL.acc>.05)piles.billet.push(packIt({k:'billet',t:EL.buf+EL.acc,q:CAST.q||1}));if(CAST.tm>.05)piles.billet.push(packIt({k:'billet',t:CAST.tm,q:CAST.q||1}));for(const b of CAST.bed)piles.billet.push(packIt(b.it));
 if(PIT.n&&(PIT.state==='solid'||PIT.state==='strip'))for(let i=0;i<PIT.n;i++)piles.ingot.push(packIt({k:'ingot',t:PIT.ingT,q:PIT.L?PIT.L.q:1}));
 else if(PIT.n&&PIT.state==='pour'){const n=floor(PIT.pourTot*PIT.fill/(1+RUNNER)/IT());for(let i=0;i<n;i++)piles.ingot.push(packIt({k:'ingot',t:IT(),q:PIT.L?PIT.L.q:1}))}
 /* what the helpers carry goes back where it came from (they start empty after a reload) */
 const store=Object.assign({},ST),kok=Object.assign({},S.kok,{slots:S.kok.slots+PIT.n,cool:S.kok.cool.slice()});
 for(const h of helpers)for(const it of h.stack){if(isProd(it.k))piles[it.k].push(packIt(it));else if(it.k==='kokk')kok.ready++;else if(it.k==='kokv')kok.cool.push(coolT());else if(store[it.k]!=null&&store[it.k]<storeMax())store[it.k]++}
 const nodes={};for(const id in NODE){const n=NODE[id];nodes[id]=(n.cur?[n.cur]:[]).concat(n.in).map(packIt)}for(const m of movers)nodes[m.to].push(packIt(m.it));
 const cash={};for(const z of TG)if(z.cash)cash[z.id]=z.cash;
 /* liquid råjern in torpedo cars goes back to the hearth; whatever does not fit is cast to pigs */
 let hearth=S.rj.hearth+RJ.pigAcc;for(const c of TORPS)hearth+=c.load;const hc=rjClosed()&&era()<7?0:hearthCap();while(hearth>hc+PIG_T*.5){if(era()>=8){/* Phase 5: liquid steel / plates beyond the outlet: ingots */hearth-=IT();piles.ingot.push(packIt({k:'ingot',t:IT(),q:1}))}else{hearth-=PIG_T;piles.pig.push(packIt({k:'pig',t:PIG_T,q:1}))}}
 const fch=F.ch?(F.ch.hm!=null?F.ch.s+F.ch.hm:F.ch.done?0:F.ch.amt):0;
 const out=Object.assign({},S,{pp:{x:Math.round(P.x),y:Math.round(P.y),stack:P.stack.map(packS)},piles,nodes,store,cash,kok,F:{bath:(F.state==='tapping'?max(0,F.bath-F.tapAmt):F.bath)+(F.hmCh?F.hmCh.amt:0),solid:F.solid+fch,scIn:F.state==='tapping'?0:F.scIn+(F.ch&&F.ch.hm!=null?F.ch.s:0),hmIn:F.state==='tapping'?0:F.hmIn+(F.ch&&F.ch.hm!=null?F.ch.hm:0)+(F.hmCh?F.hmCh.amt:0)}/* a save during tapping stores the bath after the tap, so the new heat starts with nothing charged */,rj:{ore:S.rj.ore,hearth:max(0,hearth)},torp:[]});
 try{const js=JSON.stringify(out);localStorage.setItem(KEY,js);if(Date.now()-_bakT>6e5)backupSave(js)}catch(e){}grimeSave()}
/* save every 15 s, and always when the app is hidden or closed. The listener runs in the capture phase so it fires before the
   kit's cloud upload on hide, which then carries this save instead of one up to 15 s old. */
setInterval(()=>{if(!document.hidden)save()},15000);/* (23.12, battery) not while hidden: nothing changes then, the hide itself saved, and the time away now counts from the hide if the phone closes the app */ /* (12.12, 18.12) the app put away or interrupted = silence. A phone call does not always hide the page: on Android the call screen
   only pauses the app (Capacitor sends 'pause'/'resume' on document), the window loses focus, and on iPhone the audio context goes
   'interrupted'. Any of these mutes at once (master gain to 0, then suspend); the sound comes back only when the page is visible,
   focused and not paused again – a tap in the game while a call goes on does not wake it (initAudio checks AU.hold). */
{const away={hid:false,pause:false,blur:false};const hold=()=>away.hid||away.pause||away.blur;
 const apply=()=>{AU.hold=hold();auSync()};/* 2_gfx: stops or wakes the context (never wakes it while the sound is off) */
 const set=(k,v)=>{if(away[k]===v)return;away[k]=v;apply()};
 /* a tap in the visible game proves it is in front again (some WebViews never send focus or resume back) */
 AU.wake=()=>{if(document.hidden||!hold())return;away.pause=false;away.blur=false;away.hid=false;apply()};
 document.addEventListener('visibilitychange',()=>set('hid',document.hidden));addEventListener('pagehide',()=>set('hid',true));addEventListener('pageshow',()=>set('hid',document.hidden));
 document.addEventListener('pause',()=>set('pause',true));document.addEventListener('resume',()=>set('pause',false));document.addEventListener('freeze',()=>set('pause',true));
 addEventListener('blur',()=>set('blur',true));addEventListener('focus',()=>set('blur',false));
 /* the Sound switch: at once, inside the tap (setLoops does the same a frame later for the M key) */$('mSound').addEventListener('click',()=>{if(!AU.ac){if(!S.mute)initAudio()}else{AU.mu=S.mute;AU.idle=false;auSync()}});
 /* iPhone: a call or Siri interrupts the audio session; when it ends, wake the sound if nothing else holds it */
 AU.onCtx=ac=>{try{ac.addEventListener('statechange',()=>{if(ac.state==='interrupted'){if(AU.m)AU.m.gain.setValueAtTime(0,ac.currentTime)}else if(ac.state==='running'&&(AU.hold||S.mute)){ac.suspend().catch(()=>{})}else if(ac.state==='running'&&AU.m)AU.m.gain.setTargetAtTime(.7,ac.currentTime,.08)/* (23.12) back after an interruption: the gain was left at 0 */})}catch(e){}}}document.addEventListener('visibilitychange',()=>{if(document.hidden){save();G.hidAt=G.adBusy?0:Date.now()}else if(!G.adBusy)backPay();else G.hidAt=0},true);
/* money while away in the same session: the loop stops while the app is in the background, so coming back after more than a minute pays
   what an offline start would have paid (same formula as the offline earnings at start-up) */
function backPay(){const t0=G.hidAt;G.hidAt=0;if(!t0||G.mode!=='play'||G.adBusy)return;const s=(Date.now()-t0)/1000;if(s<=60||helpers.length<2||!(S.rate>0))return;
 const add=floor(S.rate*min(s,offCap())*offShare());if(add<=0)return;S.money+=add;earnAway(add);toast(t_('Mens du var borte: +{0}',kr(add)));save();/* coming back from the background also offers the video to double it (not only a cold start) */try{G.offline=add;G.offAway=s;MON.offerDone=false;S.offPend={a:add,t:Date.now(),w:s};save();offerOffline();offerSoon()}catch(e){}}addEventListener('pagehide',save);
/* resize only when the size really changed (the address bar on phones fires many events; setting cv.width clears the canvas) */
function resize(){const r=stage.getBoundingClientRect(),w=max(200,r.width),h=max(300,r.height),d=min(qCap(),window.devicePixelRatio||1)/* qCap: 2, less on a phone that cannot keep up (5q) */;if(resize.ok&&w===cssW&&h===cssH&&d===dpr)return;resize.ok=1;cssW=w;cssH=h;dpr=d;
 cv.width=Math.round(cssW*dpr);cv.height=Math.round(cssH*dpr);BZ=clamp(min(cssW/400,cssH/1000),.6,1.3);zoom=BZ*UZ;if(typeof setUZ==='function'&&G.mode==='play')try{setUZ(UZ)}catch(e){}}
/* player zoom: pinch, mouse wheel, +/- keys or the menu buttons; remembered per device */
let BZ=1,UZ=1;try{UZ=clamp(+localStorage.getItem('molten.uz')||1,.03,2.6)}catch(e){}
/* zoom out as far as it takes to see the whole works between the top and bottom bars (never less than .45 of the base zoom) */
/* how far out the player may zoom: not below PLAY_ZMIN on screen, where the pads, prices, labels and status chips are still
   drawn (see draw: below it they are left out as pixel noise). A tester zoomed out to ~0.27 saw no pads or prices at all and
   thought there was nothing to do; the map gives the overview of the whole works instead. Big screens (tablets) still
   zoom out further, as far as the whole works fits. */
const PLAY_ZMIN=.5;
function uzMin(){if(G.mars)return min(2.6,mrZmin()/BZ);/* (23.12) Mars has its own limit: below it a pinch used to do nothing for a while */const hb=(HUDM.top||110)+(HUDM.bot||60),fit=min(cssW/(WW-WXL),max(80,cssH-hb)/WH)*.97;return max(min(.45,fit/BZ),.05/BZ)}/* the whole works may be seen at once; below PLAY_ZMIN the pads show as coin markers (drawPadDots) */
function uzSave(){clearTimeout(setUZ.t);setUZ.t=0;if(G.av==='ship')return;/* the ship has its own zoom */try{localStorage.setItem('molten.uz',String(UZ))}catch(e){}}addEventListener('pagehide',uzSave);
function setUZ(v){UZ=clamp(v,uzMin(),2.6);/* (19.12, Ørjan) a little closer: 1.9 → 2.6 */zoom=BZ*UZ;/* (23.12) written at most eight times a second: a storage write per finger move made it jerk */if(!setUZ.t)setUZ.t=setTimeout(uzSave,120);const a=$('mZo'),b=$('mZi');if(a)a.disabled=UZ<=uzMin()+.002;if(b)b.disabled=UZ>=2.59}
/* (18.12, Ørjan) pinch and wheel zoom around the fingers / the mouse: the spot of the works under them stays under them (and two
   fingers moving together pan). The camera then stays where the player put it, as after a swipe; the worker's edge bubble brings it back. */
{let pin=null;const D=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),M=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
 const at=(cx,cy)=>{const r=cv.getBoundingClientRect();return[(cx-r.left-cssW/2)/zoom+cam.x,(cy-r.top-cssH/2)/zoom+cam.y]};
 const keep=(w,cx,cy)=>{const r=cv.getBoundingClientRect();cam.x=w[0]-(cx-r.left-cssW/2)/zoom;cam.y=w[1]-(cy-r.top-cssH/2)/zoom;G.free=true;G.fling=null};
 cv.addEventListener('touchstart',e=>{if(e.touches.length===2&&!G.mapOn&&!END.on){const m=M(e.touches);pin={d:D(e.touches),z:UZ,w:at(m[0],m[1])};J.on=false;G.fling=null;e.preventDefault()}},{passive:false});
 cv.addEventListener('touchmove',e=>{if(pin&&e.touches.length===2){e.preventDefault();setUZ(pin.z*D(e.touches)/max(1,pin.d));const m=M(e.touches);keep(pin.w,m[0],m[1])}},{passive:false});
 const end=e=>{if(e.touches.length<2)pin=null};cv.addEventListener('touchend',end);cv.addEventListener('touchcancel',end);
 cv.addEventListener('wheel',e=>{if(G.mapOn||END.on)return;e.preventDefault();const w=at(e.clientX,e.clientY);setUZ(UZ*Math.exp(-(e.deltaMode===1?e.deltaY*16:e.deltaY)*(e.ctrlKey?.01:.0015)));keep(w,e.clientX,e.clientY)},{passive:false})}
lxStart();applyLangDom();resize();setUZ(UZ);addEventListener('resize',resize);try{new ResizeObserver(resize).observe(stage)}catch(e){}
syncMenu();
let last=performance.now(),lastIn=performance.now();
/* frame pacing (battery; every picture costs the same, so fewer pictures is what saves). Full = 60 fps, or every picture of a 90 Hz screen:
   while the player walks, swipes, steers a crane or pays a pad. 30 fps: REST_MS after the last touch or key when none of that goes on, behind a
   card, the menu or the map (which covers the plant: then it is not drawn at all) and while a video ad is up. Battery saver (5q): always 30.
   A 90 Hz screen with a still camera gets every second picture (45) from 2.5 s after the last touch. */
const REST_MS=6000,GAP30=1000/30-2;
for(const ev of['pointerdown','pointermove','keydown','wheel','touchstart'])addEventListener(ev,()=>{lastIn=performance.now()},{capture:true,passive:true});
/* (23.12, Ørjan: it lagged while a pad filled up) waiting on a pad that is being paid is not resting: the 30 fps step came right then */
const camBusy=()=>!!(G.fling||J.on||G.go||P.moving||keys.l||keys.r||keys.u||keys.d||MR_.tr||AV_.sc||MR_.go||G.mars&&hyp(MR_.P.vx,MR_.P.vy)>12);
function frameGap(now){if(QSV.on)return GAP30;if(G.mode!=='play'||END.on)return QL.hi?5:1000/60-2;if(G.modal||G.mapOn||G.adBusy||menu.classList.contains('on'))return GAP30;
 const full=now-(G.payAt||-1e9)<=2500||camBusy();if(!full&&now-lastIn>REST_MS)return GAP30;return QL.hi&&(full||now-lastIn<2500)?5:1000/60-2}
/* at 30 fps the next picture is asked for by a timer, not on every refresh of the screen: a 120 Hz screen would wake the processor three times
   for nothing. The timer ends well before the refresh that is wanted (33 ms at 60, 90 and 120 Hz) */
const askFrame=()=>requestAnimationFrame(frame);
function nextFrame(now,gap){const w=gap>30?now+22-performance.now():0;if(w>3){QL.raf=0;/* (the screen's speed is only measured when every refresh is seen) */setTimeout(askFrame,w)}else askFrame()}
function frame(now){qRaf(now);let gap=GAP30;try{gap=frameGap(now)}catch(e){console.error(e)}const iv=now-last;if(iv<gap){askFrame();return}nextFrame(now,gap);const dt=min(.05,max(0,iv/1000));last=now;const t0=performance.now();let busy=!!FLJ.g||!!MR_.wJob||!!MR_.tr;
 try{if(G.mode==='intro'){flPump(9);if(kitIntroOn()){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=C.bg;ctx.fillRect(0,0,cssW,cssH)}else{G.introT+=dt;drawIntro();if(G.introT>=1.6)endIntro()}busy=true}
  else{if(!G.dbgPause&&!G.hold&&dt>0)mrFrame(dt);if(!G.mapOn){draw();G.drawN=(G.drawN||0)+1}else busy=true}}catch(err){console.error(err)}
 const js=performance.now()-t0;qFrame(iv,js,busy||gap>30||G.modal||G.dbgPause||END.on||iv>30&&frame.g>30||QL.hi&&gap>QL.per+1);frame.g=gap;qMeter(now,js,iv)}
askFrame();
/* test hook (harmless in production) */
grimeLoad();
/* test/preview helpers (only reachable through the test hook): max out everything open now, or put the next build up */
function devMax(){let tot=0;for(let r=0;r<60;r++){layoutPads();let n=0;
  for(const d of PADS){if(d.kind==='up'){const u=d.u,m=u.max||(u.costs?u.costs.length:0);if(upOpen(u)&&lv(u.id)<m){buy(d);n++}}
   else if(d.kind==='hire'){const h=d.h,m=h.costs.length;if(stOn(d.st)&&(!h.req||h.req())&&lv(h.id)<m){buy(d);n++}}}
  tot+=n;if(!n)break}qT.length=0;toast('Maxed '+tot+' levels');save();return tot}
function devBuild(){const b=nextBuild();if(!b)return false;const d=PAD.build;vis(d);/* (sets the pad's x, y: the build's confetti and text appear there, not at NaN) */buy(d);save();return b.id}
window.__smelt={/* every English text of the tables, for tests/langkeys.js */lxTables:()=>({tab:LTAB.map(q=>q[2]),route:Object.values(RTS).flatMap(r=>r.opts.flatMap(o=>[o[1],o[2]])),pads:PK.flatMap(q=>[q[1],q[2],q[0].price&&/[A-Z]{3}/.test(q[0].price)?q[0].price:'']).filter(Boolean),news:WN_LINES,ix:IX}),openMenu,showBoostCard,tx,thy,LANGS,LX_,LX_MISS,lxPick,lxFill,getLang:()=>LANG,/* tests: every text that goes through the dictionary shows as ⟦text⟧ */lxPseudo(){LX_.zz={h:{name:'zz'},d:{dec:'.',tho:',',plural:'one',k:{},t:new Proxy({},{get:(o,k)=>typeof k==='string'?'⟦'+k+'⟧':undefined,ownKeys:()=>[]})}};setLang('zz')},frameGap,QSV,qSaver,QM,QL,LK,LKX,lkOld,lkCacheClear:()=>lkTrim(0),QL,QM,qSet,qStep,qMem,FLJ,FLC,flPump,setLook:v=>{LOOK=v;lkTrim(0);try{bakeFloor()}catch(e){}},kit:{lkBox,lkCyl,lkCone,lkDome,lkBallT,lkPipe,lkWin,lkMelt,lkGrate,lkRail,lkStairs,lkSmoke},mrOpen,mrWalk:dt=>mrMove(dt),mrBotStep:dt=>{T+=dt;mrSim(dt);mrMove(dt);mrAct(dt);mrEvents(dt)},avBot:dt=>{T+=dt;mrSim(dt);if(G.av)avPlay(dt);else{mrMove(dt);mrAct(dt);mrEvents(dt)}},AV_,avWet,avDry,avpKeep,avpProps,avpPrep,avpMem,AVB,AVCRATE,AVIN,AVS,AVP,AVQ,AVY,AVU,AVD,avS,avFix,avPl,avPlanet,avEnter,avGo,avGoal,avRates,avOrder,avTick,avAway,avOpen,avDoLaunch,avFlyOn,avBuyD,avDCost,avDOk,avPads:()=>avPadList(),avChoose,avGift,avPanel,avCost,avCan,avSpace,avShipDraw,mrSim,closeModal,zoomNow:()=>zoom,drawNow:()=>draw(),hudNow:()=>hud(),MR_,MQ,MRB,MRU,MRX,MRSITES,MRTECH,MRSTAGE,MRPORT,mrS,mrFresh,mrSwap,mrTap,mrTravel,mrGoal,mrFrame,mrLv,mrHas,mrCost,mrRates,mrStep,mrAway,mrLim,mrPopT,mrRoverGo,mrPadList,mrBuilt,mrCheck,mrHit,mrInfo,devMax,devBuild,AU,AMB,get S(){return S},DEF,DEFT,dfl,FEED,feedTo,SWEEP,dustTick,startSweep,dirtiest,DBX,dbZone,cleanAt,SWEEPT:sweepTick,GZL:()=>GZ,CLEANP,WEAR,DU,POL,cleanCost,CLEANP,grimePaint,GR,WALK,DRONE,PUD,gcell,grimeSave,grimeLoad,grimeReset,lifeTick,SELLM,RELP,xRel,sellTag,sellVal,sell,BASEP,VEH,t_,backPay,startEnding,endClose,END,endDone,setLang,get LANG(){return LANG},I18N_MISS,EN,IX,INFO,hitInfo,infoFor,showInfo,hideInfo,tapInfo,KNAME,MN,PNAME,TNAME,TOGN,CASTN,MIXN,RJE,fmt,kr,upSub,upName,padTitle,status_all:()=>ZONES.map(z=>status(z.id)),mapSel:id=>{MSEL=id},mapMode:m=>{MMODE=m},syncMenu,hud,padUnlock,chipLayout,GAUGE,RJ,TORPS,rjEra,rjClosed,hmNeed,hmCap,skipCap,torpCap,hearthCap,rjPow,rjSupCap,scrapMax,scrapMin,usesHM,ET,isEAF,WX0,pileOn,closeRJ,RJE,status_:null,route,addPile,P,F,LADLES,PIT,CAST,NODE,PILE,movers,helpers,SRC,SRCm,TG,TGm,PADS,PAD,SW,BUILDS,UP,UPm,HIRE,ZONES,ZN,CRANES,CRm,G,J,keys,ST,RT,update,draw,endIntro:()=>{/* tests skip the start card unless they ask for it */if(!S.introSeen)S.introSeen=2;endIntro()},endIntro0:endIntro,showStart,navStep,cost,vis,buy,workAvail,count,accepts,freeFor,fcap,capCarry,hcap,presGain,doPrestige,doReset,save,syncHelpers,openPresModal,closeModal,carryTask,goal,demand,recommend,buyTarget,bestTarget,flipSw,val,curUp,padName,padSub,paidKey,status,status0,bottlenecks,rate,flow,furnRate,Rpow,supCap,era,E_,ERA,chgCap,toggleCrane,craneHere,openMap,renderMap,
 build:id=>{const i=BUILDS.findIndex(b=>b.id===id);for(let k=S.ph;k<=i;k++){S.b[BUILDS[k].id]=1;S.ph=k+1;onBuild(BUILDS[k])}},
 hire:(st,n)=>{S.lv[HIRE[st].id]=n;syncHelpers()},setLv:(id,n)=>{const k0=lv('kokup');S.lv[id]=n;syncHelpers();syncLadles();if(id==='kokup')S.kok.ready=max(0,S.kok.ready+n-k0);/* as buying: one mould per level */if(id==='yard2'||id==='magkran'||id==='varm')bakeFloor()},
 collide,SOLIDS:()=>SOLIDS,blockedPt,field,rebuildNav,rebuildSolids,bakeFloor,POS,WW,QX,QY,START:POS.start,SUPN,PR,PRK,ROUTES,startTap,tapLadle,potMax,slotsMax,cam,setZoom:z=>{zoom=z},padLab,zonePlate,plateW,B_,lv,CY,cashAt,prodOn,ROLL,get zoom(){return zoom},ws,nextBuild,nodeRoom,yardT,PADPOS,inZone,SY,layoutPads,padShown,padMaks,padUrgent,upOpen,upAvail,routeWork,POSTS,inCab,postCrane,TAPDESK,UPROW,HIREPOS,padTitle,TUR,armPt,setUZ,CSB,CSG,CSN,TROB:()=>TROB,csSum,csLim,csCap,csX,csI,CSI1,csGasT,craneLift,beltRate,kwh,eraLayout,LAY5,TROBP,CS:()=>({chg:+S.chg.toFixed(1),cap:+chgCap().toFixed(1),v:+CSB.v.toFixed(1),vmax:+CSB.vmax.toFixed(1),feed:+CSB.feed.toFixed(2),pre:Math.round(CSB.pre),lim:csLim(),rob:TROB.n,crane:CRm.skrap.state}),pause:v=>{G.dbgPause=!!v},get RM(){return RM},setRM:v=>{RM=!!v}};
 Object.defineProperties(window.__smelt,{P:{get:()=>P,configurable:true},G:{get:()=>G,configurable:true},WH:{get:()=>WH,configurable:true},WXL:{get:()=>WXL,configurable:true}});Object.assign(window.__smelt,{goTo,planPath,nStrands:nStr,strandRate,billetT,tdCap,castMpm,nextSteelETA,CASTVMIN,CAR,carOn,castDest,casterCap,tapK,tapReact,tapA,onCar,atStand,carWhy,lfTime,oseSpd,gjvRate,vvRate,tcRate,stelRate,nettRate,kobRate,stOn,refineT,tapDur,yardRate,yardCap,AUTO,MBU,MBK,mbOn,mbGeo,mbSolids,mbSync,demolish,restartUnit,restartOK,mbUpkeep,ctlDesks,deskTap,setCtl,CRDESK,CRB,AGVK,nAGV,postOf,payable,eraCard,hideEraCard,opN,kranLoad,closeRJ:closeRJ,MBPLOTS,WHMAX,WH0,mbPadPos,zoneBuilt,zoneShown,zoneClr,futClear,FLOW,flowPaths,flowKey,mbFuture,clrSync,MBPREF,
 /* Phase 5 */scrapUse,urgentIds,FE_ORE,PH2,P5,MOE,PLS,EW,TL,tlPt,tlSet,P5G,OUTX,WHM,P5_PH,OWNP,moeRate,nCell,cellK,anodeAv,o2Val,plsMW,plsCap,finesRate,finesCap,waterK,nTankE,ewRate,ewTot,ewStrip,harvR,cathCap,p5Nom,p5Need,p5Status,p5OvnStatus,plsLim,ewLim,plsNeedH2,startPlasma,p5Flush,P5SOL,rebuildDRI,rebuildX,ownC,mbSt,
 /* Phase 4 */DRI,ESF,P4G,ESFG,CS,ldRun,eraOpen,startESF,rebuildLD,updDRI,updESF,driJoin,driLim,esfLim,elyMW,h2Rate,h2Cap,h2Draw,shaftCap,pelRate,pelCap,binCap,driBelt,driKwhK,esfMW,esfRate,esfKwh,esfDriPer,pelGrade,p4K,torpCap,nTorp,P4_PH,PRES_PH,WXL0,p4Hit,P4SOL,ESFSOL,rsGoal,phaseGoal,eraLayout,
 crnDraw,CRV,CRNC,DPS,DPG,depth:v=>{if(v!=null){DPK=v?1:0;if(FUT())bakeFloor()}return DPK},crnCacheClear,crnStyle,
 toEra:e=>{/* test helper: build up to an era (6 = hydrogen DRI, 7 = electric smelting with the LD restarted, 8 = MOE + holding furnace,
   9 = plasma with the H₂ plant restarted, 10 = electrowinning + induction furnace) */
  const bl=(id)=>{const i=BUILDS.findIndex(b=>b.id===id);for(let k=S.ph;k<=i;k++){S.b[BUILDS[k].id]=1;S.ph=k+1;onBuild(BUILDS[k])}};
  const id=e>=7?'esf':e===6?'h2':['','sm','ld','eaf1','uhp','consteel'][e];if(id&&!B_(id))bl(id);
  if(e>=7&&!ldRun()&&era()<8){if(!mbOn('ld')&&mbSt('ld')!=='gone')mbSync();startESF()}
  if(e>=8)bl('hold');if(e>=9){bl('pls');if(era()===8)startPlasma()}if(e>=10)bl('ind');
  /* Phase 6: 11 = strip casting, 12 = maglev (after endless rolling), 13 = Moon base (after the spaceport), 14 = asteroid refinery */
  if(e>=11)bl('strip');if(e>=12)bl('mag');if(e>=13)bl('moon');if(e>=14)bl('ast')},
 /* Phase 6 */NE,NEG,neRates,neSell,neOut,neVal,neStatus,neUrgent,neSolids,bandOn,spaceOn,WHS,P6_PH,CARRY,ECARD,MN,MEDG,
 /* Phase 3 */shK,defRate,shState,co2t,greenK,cuPct,cuK,twinK,p3K,EL,P3,elRate,bufCap,elDiv,elOn,newOrder,updOrders,ordSold,OCK,ordOn,dhInc,slagK,mkBil,itemVal,hssK,robRate,p3Hit,ordCard,ct:CTAPI});
/* ---------- What's new (v7.15.0, 18.12 – short and without spoilers, as Ørjan wants) ---------- */
const WN_ID='7.19.1',WN_LINES=['Now in 8 more languages (Beta).','You can change the language in Settings.','Bug fixes.']
function whatsNew(){if(S.wn===WN_ID)return;if(!S.heats&&!S.ph){S.wn=WN_ID;save();return}
 let n=0;const go=()=>{if(S.wn===WN_ID)return;if((G.modal||(window.Studio&&Studio.ads&&Studio.ads.busy))&&n++<40){setTimeout(go,1500);return}
  showModal(tx("What's new"),'<ul style="margin:.3em 0 0;padding-left:1.2em;text-align:left">'+WN_LINES.map(l=>'<li style="margin:.35em 0">'+tx(l)+'</li>').join('')+'</ul>','OK',()=>{S.wn=WN_ID;save()}/* seen = OK was pressed */,true,true);$('modal').classList.remove('start')};
 setTimeout(go,2500)}
/* the test hook stays out of the published game and the apps: only file:, localhost (not the apps' own localhost) or Studio.dev(true) */
try{const l=window.location,nat=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
 if(nat||(l&&l.protocol&&l.protocol!=='file:'&&l.protocol!=='about:'&&l.hostname&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(l.hostname)&&localStorage.getItem('molten.kit.dev')!=='1'))delete window.__smelt}catch(e){}
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
</script>

