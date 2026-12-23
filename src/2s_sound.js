
/* ---------- ambience + footsteps (18.12.2026) ----------
   A fixed set of shared voices, built once per AudioContext (ambInit, called from initAudio) – no nodes are made per frame.
   About 14 times a second ambTick gathers the running machines near the camera centre; each continuous voice takes its gain,
   filter and pan from the sources of its kind (loudness falls with distance from the camera centre, pan by screen x).
   Short sounds (mill stands, steam puffs, crane bells, clanks, footsteps) are envelopes scheduled on their own shared voice.
   Era character: up to 1910 steam, bells and clanks; 1960–2035 electric hum, buzzers and beeps; from 2040 (era 8) quieter,
   cleaner sine tones. Everything runs through AMB.bus (the menu's Ambience switch, ducked under modals, the map and the menu)
   into the master gain AU.m (Sound on/off); the whole context is suspended while the app is hidden, the sound is off or there is
   nothing to hear (auSync in 2_gfx). A voice that is silent is unplugged at its source (ambGate/ambPut), so its filter, gain
   and pan cost nothing: Web Audio works out every connected node 375 times a second, also at gain 0. */
/* a gate between a source and its filter: on(true) plugs the source in, on(false) unplugs it */
function ambGate(src,to){return{on:false,z:0,set(v){if(v===this.on)return;this.on=v;try{v?src.connect(to):src.disconnect(to)}catch(e){}}}}
/* a gain that follows g with time constant tc; unplugged when it has been 0 for a second (or 9 tc). A voice at rest gets no events */
function ambPut(gt,gain,g,t,tc){if(g>0){gt.z=0;gt.set(true)}else{if(!gt.on)return false;if(!gt.z)gt.z=t;else if(t-gt.z>max(1,9*tc)){gt.set(false);gain.cancelScheduledValues(0);gain.setValueAtTime(0,t);return false}}
 gain.setTargetAtTime(g,t,tc);return true}
const AMB={bus:null,v:null,acc:0,last:0,cr:{},ec:-1,stP:null,stH:new WeakMap(),hT:0,ev:{},mill:-1,puff:0,log:null,nodes:0};
/* base level of each continuous voice at full strength (before AU.m 0.7) */
const AMBH=['thump','bell','step','hstep'];
const AMBV={roar:.085,crack:.055,hum:.05,rumble:.11,hiss:.022,whine:.016};
function ambInit(ac){try{
 const bus=ac.createGain();bus.gain.value=S.ambOff?0:1;bus.connect(AU.m);AMB.bus=bus;
 const pan=g=>{if(ac.createStereoPanner){const p=ac.createStereoPanner();g.connect(p);p.connect(bus);return p}g.connect(bus);return null};
 const voice=(src,ft,f,q)=>{const fl=ac.createBiquadFilter();fl.type=ft;fl.frequency.value=f;fl.Q.value=q||.7;const g=ac.createGain();g.gain.value=0;fl.connect(g);return{fl,g,pn:pan(g),src,t:0,gt:ambGate(src,fl),off:0}};
 const nz=r=>{const s=ac.createBufferSource();s.buffer=AU.nb;s.loop=true;s.playbackRate.value=r;s.start(0,Math.random()*1.5);return s};
 const V={};
 V.roar=voice(nz(.7),'bandpass',380,.7);
 V.crack=voice(nz(1),'highpass',2200,.7);
 V.rumble=voice(nz(.35),'lowpass',160,.8);
 V.hiss=voice(nz(1),'bandpass',4000,.6);
 /* mains hum: a saw + a square an octave up (cleaner sines from 2040 on, see ambEra) */
 {const mix=ac.createGain(),o1=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain();o1.type='sawtooth';o1.frequency.value=50;o2.type='square';o2.frequency.value=100;g2.gain.value=.35;
  o1.connect(mix);o2.connect(g2);g2.connect(mix);o1.start();o2.start();V.hum=voice(mix,'lowpass',420,.7);V.hum.o=[o1,o2]}
 /* crane travel motors: one saw through a narrow band, its pitch follows the speed */
 {const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=180;o.start();V.whine=voice(o,'bandpass',600,3);V.whine.o=[o]}
 /* event voices: thumps / puffs / clanks, crane bell or beep, the player's steps, the helpers' steps */
 V.thump=voice(nz(.5),'lowpass',170,1);
 {const mix=ac.createGain(),o1=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain();o1.type='triangle';o2.type='sine';o1.frequency.value=1200;o2.frequency.value=3300;g2.gain.value=.3;
  o1.connect(mix);o2.connect(g2);g2.connect(mix);o1.start();o2.start();V.bell=voice(mix,'lowpass',5000,.5);V.bell.o=[o1,o2]}
 V.step=voice(nz(1),'bandpass',800,1);V.hstep=voice(nz(.9),'bandpass',900,1);
 AMB.v=V;AMB.duck=-1;AMB.ec=-1;AMB.cr={};AMB.stP=null}catch(e){AMB.v=null}}
/* era character: 0 = steam (1880/1910), 1 = electric (1960–2035), 2 = future (2040+) */
function ambEra(){const e=era(),c=e>=8?2:e>=2?1:0;if(c===AMB.ec)return c;AMB.ec=c;const V=AMB.v;try{
 const[o1,o2]=V.hum.o;if(c===2){o1.type='sine';o2.type='sine';o1.frequency.value=110;o2.frequency.value=220}else{o1.type='sawtooth';o2.type='square';o1.frequency.value=50;o2.frequency.value=100}
 V.whine.o[0].type=c===2?'sine':c===0?'square':'sawtooth'}catch(e){}return c}
/* an envelope on a shared event voice (rate-limited per voice, so a burst never piles up) */
function ambHit(k,p,peak,dec,f,q,ft,dl){const v=AMB.v[k],ac=AU.ac,t=ac.currentTime+(dl||0);if(!dl&&t-v.t<.05)return;v.t=t;
 try{v.gt.set(true);v.off=t+.1+dec*9;/* unplugged again when the hit has died away (ambRest) */const g=v.g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(peak,t,.003);g.setTargetAtTime(0,t+.01,dec);
  if(ft&&v.fl.type!==ft)v.fl.type=ft;if(f)v.fl.frequency.setValueAtTime(f,t);if(q)v.fl.Q.setValueAtTime(q,t);if(v.pn)v.pn.pan.setValueAtTime(p,t)}catch(e){}}
function ambRest(t){const V=AMB.v;for(const k of AMBH){const v=V[k];if(v.gt.on&&t>v.off){v.gt.set(false);try{v.g.gain.cancelScheduledValues(0);v.g.gain.setValueAtTime(0,t)}catch(e){}}}}
/* the camera is the listener: 0…1 by distance, and a pan by screen position */
function ambAt(x,y,R){const vw=cssW/zoom,d=hyp(x-cam.x,y-cam.y),r=(R||1)*(420+.45*vw),a=clamp(1-d/r,0,1);return[a*a,clamp((x-cam.x)/(vw*.5),-1,1)*.55]}
/* nearest point of a polyline to the camera */
function ambNear(p){let bx=p[0][0],by=p[0][1],bd=1e18;for(let i=1;i<p.length;i++){const ax=p[i-1][0],ay=p[i-1][1],dx=p[i][0]-ax,dy=p[i][1]-ay,l=dx*dx+dy*dy,t=l?clamp(((cam.x-ax)*dx+(cam.y-ay)*dy)/l,0,1):0,x=ax+dx*t,y=ay+dy*t,d=(x-cam.x)**2+(y-cam.y)**2;if(d<bd){bd=d;bx=x;by=y}}return[bx,by]}
/* steel underfoot: the chequer-plate walkway over the ladle-car rails, the tapping platform */
function ambMetal(x,y){return(carOn()&&x>POS.rail.w0&&x<POS.rail.w1&&Math.abs(y-CY)<30)||hyp(x-POS.tapPad.x,y-POS.tapPad.y)<44}
/* footsteps: two per walk cycle (the worker's legs swing with sin(walk)), checked every frame */
function ambSteps(c){const V=AMB.v;if(!V)return;
 const st=floor(P.walk/PI);if(AMB.stP==null)AMB.stP=st;
 if(st!==AMB.stP){AMB.stP=st;if(P.moving&&!G.crane){const[a,p]=ambAt(P.x,P.y,.8);if(a>.02){const m=ambMetal(P.x,P.y),n=P.stack.length,hv=n>=8?1:n/8,r=Math.random();
   /* concrete: a soft low scuff; steel plate: brighter, ringing; a heavy stack makes the tread lower and a little firmer; the
      future plants' clean floors are quieter */
   let f=m?1900+r*700:(c===2?1000:620)+r*380,pk=(m?.05:.055)*(.8+.35*Math.random());f*=1-.22*hv;pk*=(1+.15*hv)*(c===2?.7:1);
   ambHit('step',p+(st&1?.05:-.05),pk*a,m?.05:.028,f,m?5:.9)}}}
 /* helpers: very faint, the nearest few, at most one step every 70 ms */
 if(T-AMB.hT<.07)return;
 for(const h of helpers){if(h.agv)continue;const hs=floor(h.walk/PI),o=AMB.stH.get(h);if(o===hs)continue;AMB.stH.set(h,hs);if(o==null||!h.moving)continue;
  const[a,p]=ambAt(h.x,h.y,.55);if(a<.05)continue;AMB.hT=T;const m=ambMetal(h.x,h.y);ambHit('hstep',p,.016*a*(.8+.3*Math.random()),m?.045:.026,m?2000+Math.random()*600:(c===2?1100:700)+Math.random()*400,m?4:.9);break}}
/* every frame from setLoops: steps, and the machine layer at most ~14 times a second */
function ambFrame(){if(!AU.ac||!AMB.v||S.mute)return;const now=performance.now(),dt=AMB.last?min(.25,(now-AMB.last)/1000):0;AMB.last=now;
 const duck=S.ambOff||G.mars?0:(G.modal||G.mapOn||menu.classList.contains('on')||END.on)?.4:1;
 if(duck!==AMB.duck){AMB.duck=duck;AU.sT=now;/* time to ring out before the context may rest */try{AMB.bus.gain.setTargetAtTime(duck,AU.ac.currentTime,.25)}catch(e){}}
 if(!duck){/* off: let the voices ring out, then unplug them */if(AU.idle)return;const t=AU.ac.currentTime;for(const k in AMBV)ambPut(AMB.v[k].gt,AMB.v[k].g.gain,0,t,.15);ambRest(t);return}
 if(AU.idle){AU.idle=false;auSync()}const c=ambEra();ambSteps(c);AMB.acc+=dt;if(AMB.acc<.07)return;const tdt=AMB.acc;AMB.acc=0;ambTick(c,tdt)}
function ambTick(c,tdt){const V=AMB.v,ac=AU.ac,t=ac.currentTime,e=era();
 const A={};for(const k in AMBV)A[k]={e:0,p:0,f:0,w:0};
 const put=(k,x,y,lv,f,R)=>{if(!(lv>0))return 0;const[a,p]=ambAt(x,y,R),v=lv*a;if(v<.002)return v;const q=A[k];q.e+=v*v;q.p+=p*v;q.f+=(f||0)*v;q.w+=v;return v};
 /* --- furnace (melt shop) --- */
 {const typ=ET(),arc=typ==='eaf'?arcVis():typ==='conv'?(convBlow()?F.arc||0:0):F.arc||0,x=F.x,y=F.y;/* (19.12) quiet while the arc furnace waits or charges and while the converter stands waiting (5_draw arcVis/convBlow) */
  if(typ==='eaf'){put('crack',x,y,arc,0,1.1);put('hum',x,y,arc*.9,c===2?900:420,1.1);put('roar',x,y,arc*.5,300,1.1)}
  else if(typ==='conv'){/* the blow: a hard roar (Bessemer rougher, with sparks) */const b=arc*(e===0?1:.85);put('roar',x,y,b,e===0?520:680,1.3);put('hiss',x,y,b*.45,3000,1.1);if(e===0)put('crack',x,y,b*.35,0,1)}
  else if(typ==='sm'){/* the regenerative burner: a whoosh that swells as the flame reverses */const b=(F.state==='tapping'?.3:F.arc>0||F.state==='refine'?.85:.5)*(.75+.25*Math.sin(T*.7));put('roar',x,y,b,260,1.2)}
  else if(!F.stop){/* induction / holding furnace: a clean electric hum */put('hum',x,y,arc>0||F.state==='refine'?.8:.35,c===2?1200:900,1)}}
 /* --- ironworks and the hydrogen-era plants --- */
 if(!rjClosed()&&RJ.rate>0){put('roar',POS.rjF.x,POS.rjF.y,.7,220,1.2);put('hiss',POS.rjF.x+60,POS.rjF.y-120,.35,1800,.8)}
 if(e===7&&ESF.rate>0){put('hum',ESFG.x0/2+ESFG.x1/2,ESFG.cy,.8,500,1.1);put('crack',ESFG.x0/2+ESFG.x1/2,ESFG.cy,.35,0,1)}
 if(DRI.rate>0){put('roar',P4G.shaft.x,P4G.shaft.y,.4,420,1);put('hum',(P4G.hall.x0+P4G.hall.x1)/2,(P4G.hall.y0+P4G.hall.y1)/2,.6,700,1)}
 if(MOE.rate>0){const g=P5G.moe;put('hum',(g.hx0+g.hx1)/2,(g.hy0+g.hy1)/2,.75,600,1.1)}
 if(PLS.rate>0){const R=P5G.pls.R;put('roar',R.x,R.y,.5,900,1);put('hum',R.x,R.y,.5,800,1)}
 if(EW.rate>0){const g=P5G.ew;put('hum',(g.hx0+g.hx1)/2,(g.hy0+g.hy1)/2,.6,500,1.1)}
 /* --- conveyors: roller tables and belts that exist; louder while something rides on them --- */
 for(const[p,on]of ROLLS){if(!on())continue;const[x,y]=ambNear(p);let busy=0;for(const m of movers)if(m.p===p){busy=1;break}put('rumble',x,y,.3+.5*busy,150,.8)}
 if(CS()&&CSB.v>0){const[x,y]=ambNear([[CSG.x0,CSG.y],[CSG.xf,CSG.y]]);put('rumble',x,y,.65,130,1)}
 if(DRI.rate>0){const[x,y]=ambNear(P4G.gal);put('rumble',x,y,.4,170,.8)}
 /* --- caster: spray-chamber hiss and the withdrawal rolls; the quench line hisses too --- */
 if(B_('strang')&&CAST.on){put('hiss',1514,828,.85,4600,1);put('rumble',1542,828,.3,120,.7)}
 if(NODE.tc&&NODE.tc.on()&&NODE.tc.cur)put('hiss',POS.tc.x,POS.tc.y,.6,3400,.9);
 /* --- rolling mill: motor hum while a bar is in, a thump as it enters each stand --- */
 {const n=NODE.vv;if(n&&n.on()&&n.cur){put('hum',POS.vv.x,POS.vv.y,.45,c===2?700:300,1);const s=floor(n.p*6);if(s!==AMB.mill){AMB.mill=s;if(s>=0&&s<6){const sx=2340+s*90,[a,p]=ambAt(sx,600,1.1);if(a>.03)ambHit('thump',p,(c===2?.08:.15)*a,.07,c===0?220:170,1.2,'lowpass')}}}else AMB.mill=-1}
 /* --- cooling fans (wire-rod bed, Consteel off-gas fan) and the floor sweeper --- */
 if(B_('stel')&&stelRun())put('hiss',2900,150,lv('stelmor')?.7:.45,900,.9);
 if(CS())put('hiss',128,212,.35+.4*(CSB.gasK||0),700,.8);
 if(SWEEP.on&&SWEEP.z){put('hiss',SWEEP.x,SWEEP.y,.6,2600,.7);put('rumble',SWEEP.x,SWEEP.y,.3,200,.7)}
 /* --- cranes: travel motors while they move; a bell (steam age) or a travel beep (electric age) as they go --- */
 {let bell=null;for(const cr of CRANES){if(!cr.built())continue;const o=AMB.cr[cr.id],v=o?hyp(cr.x-o.x,cr.y-o.y)/max(.02,tdt):0;AMB.cr[cr.id]={x:cr.x,y:cr.y};
   if(v<8){if(o)o.mv=0;continue}AMB.cr[cr.id].mv=(o&&o.mv||0)+tdt;
   const k=min(1,v/140),a=put('whine',cr.x,cr.y,k*(c===2?.6:1),c===0?120+v*.9:c===2?320+v*1.4:220+v*2.2,1);if(c===0)put('rumble',cr.x,cr.y,k*.4,110,.9);
   if(a>.08&&(!bell||a>bell.a))bell={a,x:cr.x,y:cr.y,mv:AMB.cr[cr.id].mv}}
  if(bell&&c<2&&T-(AMB.ev.bell||-9)>(c===0?3.2:1.4)){AMB.ev.bell=T;const[,p]=ambAt(bell.x,bell.y);const B=V.bell;
   try{const f=c===0?1180:1900;B.o[0].frequency.setValueAtTime(f,t);B.o[1].frequency.setValueAtTime(c===0?f*2.76:f*2,t);B.fl.frequency.setValueAtTime(c===0?5000:2600,t)}catch(e){}
   if(c===0)ambHit('bell',p,.04*bell.a,.3);else{ambHit('bell',p,.022*bell.a,.035);ambHit('bell',p,.022*bell.a,.035,0,0,0,.16)}}}
 /* --- trucks, the train, the ship, the feeder truck: engines while they drive (idling quietly while loading); steam puffs on the
    old train. Positions as drawn in 5_draw (drawTruckV/H, drawTrain, drawShip, drawFeeder): the engine end of each --- */
 {const veh=(v,x,y,R,idle)=>put('rumble',x,y,v.drive>0?.85:idle,c===2?200:110,R);
  veh(VEH.bil1,POS.truck1.x,POS.truck1.y+VEH.bil1.off+85,.9,.12);/* vertical truck: cab at +62…+108 */
  if(B_('stel'))veh(VEH.bil2,POS.truck2.x+VEH.bil2.off+120,POS.truck2.y,.9,.12);/* horizontal truck: cab at +94…+148 */
  if(B_('tog')){const v=VEH.tog,lx=3955+v.off,y=POS.railY;/* locomotive 3900…4010, three wagons back to 3504 */veh(v,lx-200,y,1.3,.25);
   if(c===0&&v.drive>0&&T-AMB.puff>.34){AMB.puff=T;const[a,p]=ambAt(lx,y,1.2);if(a>.03)ambHit('thump',p,.07*a,.09,950,.8,'bandpass')}
   else if(c===0&&v.drive<=0)put('hiss',lx,y,.25,2200,1)}
  if(B_('kai'))veh(VEH.kai,QX+370+VEH.kai.off,QY+180,1.4,.2);/* hull QX+60…+680, QY+120…+240 */
  if(FEED.t>=0){const q=FEEDP[FEED.to];if(q){const t=FEED.t,tOut=feedEnd()-FEED_OUT,mv=t<FEED_IN||t>tOut,dx=t<FEED_IN?(1-ease(t/FEED_IN))*360:t>tOut?ease((t-tOut)/FEED_OUT)*360:0;veh({drive:mv?1:0},q.x+dx,q.y,.9,.3)}}}
 /* --- Phase 6 (5g_new_eras, 2060→2100): clean synth layers --- */
 if(NE_ON&&B_('strip'))ambNE(put,c);
 /* --- the steam age: now and then a clank from the shop floor near a working furnace --- */
 if(c===0&&(ET()==='conv'?convBlow():F.arc>0)&&Math.random()<tdt*.25){const[a,p]=ambAt(F.x+rnd(-200,200),F.y+rnd(-150,150));if(a>.05)ambHit('thump',p,.06*a,.05,900+Math.random()*500,4,'bandpass')}
 /* --- set the voices: energy sum of the sources (capped), the pan and filter of the strongest ones --- */
 const fut=c===2?.6:1,log=AMB.log?{t:+T.toFixed(2),x:Math.round(cam.x),y:Math.round(cam.y)}:null;
 for(const k in AMBV){const q=A[k],v=V[k];let g=q.w>0?AMBV[k]*min(1,Math.sqrt(q.e))*(k==='hum'||k==='whine'?1:fut):0;
  if(k==='crack')g=g>0?(Math.random()<.35?g:g*.15):0;
  try{if(ambPut(v.gt,v.g.gain,g,t,k==='crack'?.02:.15)&&q.w>0){if(v.pn)v.pn.pan.setTargetAtTime(q.p/q.w,t,.2);if(k!=='crack'&&q.f>0)v.fl.frequency.setTargetAtTime(q.f/q.w,t,.2);if(k==='whine')v.o[0].frequency.setTargetAtTime(q.f/q.w*.5,t,.25)}}catch(e){}
  if(log)log[k]=+g.toFixed(4)}
 ambRest(t);
 if(log){AMB.log.push(log);if(AMB.log.length>4000)AMB.log.shift()}}
/* Phase 6: strip casting + endless rolling, maglev terminal, spaceport launches, Moon base, asteroid refinery, solar mirrors
   (geometry NEG and state NE in 5g_new_eras.js; the space plants are heard when the camera looks at them, or at their hologram tables) */
function ambNE(put,c){const L=NEG.L,y=L.y,SL=NE.strip,k=SL.heat||0;
 /* the strip line: induction tundish hum, the belt caster's rumble, laminar-cooling hiss, a soft clean beat from the in-line stands */
 const run=SL.r>.05;put('hum',L.mel.x,y,.35+.45*k,1100,1);if(run){put('rumble',...ambNear([[L.cas0,y],[L.cas1,y]]),.25+.4*k,170,.9);put('hiss',...ambNear([[L.cool0,y],[L.cool1,y]]),.2+.4*k,5200,.9)}
 if(B_('eroll')&&SL.r>0){const[sx,sy]=ambNear([[L.st0,y],[L.st1,y]]);put('hum',sx,sy,.4,700,.9);if(T-(AMB.ev.st||-9)>.42){AMB.ev.st=T;const[a,p]=ambAt(sx,sy,.9);if(a>.03)ambHit('thump',p,.06*a,.06,150,1.1,'lowpass')}}
 /* coils riding to the sea on the rail car (era 11) or whooshing through the feeder tube (era 12+) */
 {let best=null,bd=1e18;for(const cl of SL.coils){if(cl.t<1.6)continue;const q=nePath(cl),d=(q.x-cam.x)**2+(q.y-cam.y)**2;if(d<bd){bd=d;best=q}}if(best){if(best.tube)put('hiss',best.x,best.y,.5,2600,.8);else put('rumble',best.x,best.y,.5,140,.8)}}
 /* maglev terminal: the hall hums; pods whoosh east through the export tube */
 if(B_('mag')){const h=NEG.hall;put('hum',(h.x0+h.x1)/2,(h.y0+h.y1)/2,VEH.mag.drive>0?.6:.3,900,1);for(const pd of NE.pods)put('hiss',pd.x,NEG.etube,.8,1800,.9)}
 /* spaceport: a launch roars and rumbles over the whole band, a landing a bit less */
 if(B_('lpad')){const P0=NEG.pad,ev=NE.port.ev;put('hum',NEG.tower.x,NEG.tower.y,.2,1300,.8);
  if(ev){const u=clamp(ev.t/4.2,0,1),lv0=ev.k==='up'?(u<.15?u/.15:1-u)*1:(1-u)*.6;put('roar',P0.x,P0.y,lv0,ev.k==='up'?170:260,1.8);put('rumble',P0.x,P0.y,lv0,90,1.8)}
  /* landers and tugs on their way home, along the drawn arc (5g neDrawSpace) */
  const M=NEG.moon,A=NEG.ast;for(const f of NE.flights){const u=ease(clamp(f.t/f.d,0,1)),mo=f.src==='moon',sx=mo?M.lpad.x:A.st.x+60,sy=mo?M.lpad.y-110:A.st.y-60,cx=mo?1300:1900,cy=mo?2700:2560,ex=NEG.pad.x,ey=WHMAX+10,w=1-u;
   put('roar',w*w*sx+2*w*u*cx+u*u*ex,w*w*sy+2*w*u*cy+u*u*ey,.45,420,1.1)}}
 /* Moon base: reactors hum, excavators grind (on the lunar vista); a quiet hum at its hologram table on Earth */
 if(B_('moon')){const M=NEG.moon,m=NE.moon;put('hum',M.reac.x0+M.reac.dx,M.reac.y,.3+.4*(m.heat||0),1000,1.2);if(m.dig>0)put('rumble',M.pit.x,M.pit.y,.4,120,1);put('hum',NEG.holoM.x,NEG.holoM.y,.25,1600,.7)}
 /* asteroid refinery: cutting lasers sing, induction melters hum; the solar mirror array shimmers */
 if(B_('ast')){const A=NEG.ast,a=NE.ast;if(a.r>.05)put('whine',A.x,A.y,.7,1400,1.2);put('hum',A.x,A.y,.3+.4*(a.heat||0),1200,1.2);put('hum',NEG.holoA.x,NEG.holoA.y,.25,1600,.7);
  if(B_('smir'))put('hiss',A.mir.x,A.mir.y,.35,7000,1.2)}}
