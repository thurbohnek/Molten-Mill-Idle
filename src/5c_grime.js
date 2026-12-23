
/* ================= wear, dust and cleaning – the works gets used and dirty, and a cleaning crew makes it fresh again =================
   A coarse grid (GC world px per cell) over the whole map holds
     WEAR  – dark tread where the player, helpers, vehicles and walkers move most
     POL   – bright polish where crane wheels run on their rails
     DU[k] – dust by kind: 0 furnace ash (grey), 1 soot / coal / mill scale (black), 2 iron oxide (red), 3 rust (brown)
   Dust settles in every built hall at a rate set by what the hall does and by the era (the old works are filthy, the future
   plants nearly clean), most along the walls and in hot spots (tap hole, slag pot, ingot pit, under the rolls).
   The grid is painted into a small canvas a few times a minute, scaled up and given grain, and drawn as one image under the
   equipment (plus a faint dust film over the dirtiest halls' equipment). Pads, rings and labels are drawn later and stay clear. */
const GC=24,GX0=WX0,GNX=Math.ceil((WW-WX0)/GC),GNY=Math.ceil(WHMAX/GC),GN=GNX*GNY;
const WEAR=new Float32Array(GN),POL=new Float32Array(GN),DU=[0,1,2,3].map(()=>new Float32Array(GN));
const DUC=[[146,140,130],[34,31,29],[150,66,38],[122,78,46]];
/* id: [dust kind, rate, also film over the equipment] */
const ZDUST={rjsup:[1,1,1],rj:[2,1,1],skrap:[3,.9,0],sup:[0,.85,1],ovn:[0,1.2,1],lf:[0,.5,0],blokk:[1,.6,0],strang:[0,.5,0],salg1:[3,.15,0],
 gjv:[1,.5,0],vv:[1,.8,0],tc:[0,.2,0],stel:[1,.5,0],nett:[0,.3,0],salg2:[3,.15,0],kob:[0,.3,0],utlast:[3,.2,0],cr:[0,.05,0],
 endl:[1,.35,0],qa:[0,.2,0],byp:[0,.35,0],rob:[0,.15,0],dri:[2,.7,1],esf:[0,.6,1],moe:[0,.3,0],pls:[0,.2,0],ew:[0,.1,0]};
const gcell=(x,y)=>{const i=floor((x-GX0)/GC),j=floor(y/GC);return i<0||j<0||i>=GNX||j>=GNY?-1:j*GNX+i};
/* smooth value noise for a patchy look */
const gnoise=(i,j)=>{const f=(a,b)=>hsh(a*12.9898+b*78.233),s=5,x=i/s,y=j/s,x0=floor(x),y0=floor(y),fx=x-x0,fy=y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 return lerp(lerp(f(x0,y0),f(x0+1,y0),u),lerp(f(x0,y0+1),f(x0+1,y0+1),u),v)};
let GZ=null,GHOT=null;
function grimeInit(){if(GZ)return;GZ=[];
 for(const z of ZONES){const c=ZDUST[z.id]||(z.mbp?[0,.2,0]:null);if(!c)continue;const idx=[],w=[];
  for(let y=z.y0+GC/2;y<z.y1;y+=GC)for(let x=z.x0+GC/2;x<z.x1;x+=GC){const k=gcell(x,y);if(k<0)continue;const de=min(x-z.x0,z.x1-x,y-z.y0,z.y1-y);
   idx.push(k);w.push((.3+.7*Math.exp(-de/46))*(.35+gnoise(floor((x-GX0)/GC),floor(y/GC))*1.1))}
  GZ.push({z,kind:c[0],rate:c[1],top:c[2],idx:Int32Array.from(idx),w:Float32Array.from(w)})}
 /* hot spots: burn marks and spatter at the tap hole and slag pot, the ingot pit, oil under the parked trucks, scale under the rolls,
    red dust round the blast furnace */
 const H=[[POS.F.x+92,POS.F.y+30,120,1,2.2,()=>era()<8],[POS.slagp.x,POS.slagp.y,80,1,1.6,()=>slagOn()],[POS.pit.x,POS.pit.y,120,1,1.5,()=>true],
  [POS.truck1.x,POS.truck1.y+20,46,1,.5,()=>true],[POS.truck2.x,POS.truck2.y,60,1,.5,()=>B_('stel')],[-368,570,200,2,1.1,()=>!rjClosed()],
  [2380,600,60,1,1.4,()=>B_('vv')],[2480,600,60,1,1.4,()=>B_('vv')],[2580,600,60,1,1.2,()=>B_('vv')],[2680,600,60,1,1,()=>B_('vv')],[2155,470,70,1,.8,()=>B_('vv')]];
 GHOT=H.map(([x,y,r,kind,rate,on])=>{const idx=[],w=[];for(let yy=y-r;yy<=y+r;yy+=GC)for(let xx=x-r;xx<=x+r;xx+=GC){const d=hyp(xx-x,yy-y);if(d>r)continue;const k=gcell(xx,yy);if(k<0)continue;
   idx.push(k);w.push((1-d/r)*(.4+gnoise(floor((xx-GX0)/GC)+7,floor(yy/GC)+3)))}return{kind,rate,on,idx:Int32Array.from(idx),w:Float32Array.from(w)}})}
const GK=.8/1800;/* a dusty wall in an old hall at full rate goes from clean to ~80 % in half an hour */
const eraDust=()=>FUT()?0:.15+.85*dirt();/* the future plants (5e) stay clean */
const renhK=()=>1-.22*lv('renh');
function dustAdd(L,dt,k){const D=DU[L.kind],idx=L.idx,w=L.w;for(let n=0;n<idx.length;n++){const c=idx[n],tot=DU[0][c]+DU[1][c]+DU[2][c]+DU[3][c];if(tot<1)D[c]+=k*w[n]*(1-tot)}}
function dustTick(dt){grimeInit();if(FUT())futDustFade(dt);const ek=eraDust()*renhK()*GK*dt;
 for(const L of GZ){if(!zoneBuilt(L.z))continue;dustAdd(L,dt,ek*L.rate)}
 for(const H of GHOT){let on=false;try{on=H.on()}catch(e){}if(on)dustAdd(H,dt,ek*H.rate)}GR.dirty=true}
function wearAt(x,y,k){const c=gcell(x,y);if(c<0)return;WEAR[c]+=k*(1-WEAR[c]);const k2=k*.35;
 for(const o of[1,-1,GNX,-GNX]){const d=c+o;if(d>=0&&d<GN)WEAR[d]+=k2*(1-WEAR[d])}}
function polAt(x,y,k){const c=gcell(x,y);if(c<0)return;POL[c]+=k*(1-POL[c])}
/* ---------- render ---------- */
const GR={dirty:true,t:0,mc:null,bg:null,mt:null,tp:null,np:null,S:2,ST:3,nosm:1};
function grimeNoise(){const n=document.createElement('canvas');n.width=n.height=192;const c=n.getContext('2d'),im=c&&c.createImageData&&c.createImageData(192,192);if(!im||!im.data)return n;const d=im.data;
 for(let i=0;i<192*192;i++){const x=i%192,y=floor(i/192),h=hsh(x*3.17+y*91.3),sp=hsh(x*.37+y*1.91+.5)>.9?.35:0;d[i*4]=d[i*4+1]=d[i*4+2]=0;d[i*4+3]=Math.round(255*clamp(.3+.7*h*h-sp+(hsh(floor(x/3)+floor(y/3)*71)>.82?.25:0),0,1))}
 c.putImageData(im,0,0);/* a few scratches */c.globalCompositeOperation='destination-out';c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1;
 for(let k=0;k<26;k++){const x=hsh(k*5.1)*192,y=hsh(k*9.7)*192,a=hsh(k*2.3)*PI,l=10+hsh(k*3.3)*30;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}return n}
function grimePaint(){const W=GNX,H=GNY;if(!GR.mc){GR.mc=document.createElement('canvas');GR.mc.width=W;GR.mc.height=H;GR.mt=document.createElement('canvas');GR.mt.width=W;GR.mt.height=H;
  GR.bg=document.createElement('canvas');GR.bg.width=Math.ceil(W*GC/GR.S);GR.bg.height=Math.ceil(H*GC/GR.S);GR.tp=document.createElement('canvas');GR.tp.width=Math.ceil(W*GC/GR.ST);GR.tp.height=Math.ceil(H*GC/GR.ST);GR.np=grimeNoise()}
 const mc=GR.mc.getContext('2d'),mt=GR.mt.getContext('2d'),im=mc&&mc.createImageData&&mc.createImageData(W,H),it=mt&&mt.createImageData&&mt.createImageData(W,H);
 if(!im||!im.data||!it||!it.data){GR.dirty=false;return}/* no pixel access (headless test canvas) */const d=im.data,e=it.data;
 const top=new Uint8Array(GN);for(const L of GZ||[])if(L.top&&zoneBuilt(L.z))for(const c of L.idx)top[c]=1;
 for(let c=0;c<GN;c++){const d0=DU[0][c],d1=DU[1][c],d2=DU[2][c],d3=DU[3][c],dt=d0+d1+d2+d3,w=WEAR[c],p=POL[c];if(dt<.004&&w<.004&&p<.004)continue;
  let r=0,gg=0,b=0;if(dt>0){r=(d0*DUC[0][0]+d1*DUC[1][0]+d2*DUC[2][0]+d3*DUC[3][0])/dt;gg=(d0*DUC[0][1]+d1*DUC[1][1]+d2*DUC[2][1]+d3*DUC[3][1])/dt;b=(d0*DUC[0][2]+d1*DUC[1][2]+d2*DUC[2][2]+d3*DUC[3][2])/dt}
  const ad=.62*min(1,dt)*(2-min(1,dt)),aw=.46*w*(FUT()?.18:1),ap=.3*p*(FUT()?.4:1);
  /* wear under dust, polish on top */
  let a=ad+aw*(1-ad);let R=a>0?(r*ad+16*aw*(1-ad))/a:0,G_=a>0?(gg*ad+14*aw*(1-ad))/a:0,B=a>0?(b*ad+12*aw*(1-ad))/a:0;
  if(ap>0){const a2=ap+a*(1-ap);R=(196*ap+R*a*(1-ap))/a2;G_=(202*ap+G_*a*(1-ap))/a2;B=(210*ap+B*a*(1-ap))/a2;a=a2}
  d[c*4]=R;d[c*4+1]=G_;d[c*4+2]=B;d[c*4+3]=Math.round(255*min(1,a));
  if(top[c]&&dt>.15){e[c*4]=r;e[c*4+1]=gg;e[c*4+2]=b;e[c*4+3]=Math.round(255*.3*min(1,(dt-.15)*1.4))}}
 mc.putImageData(im,0,0);mt.putImageData(it,0,0);
 for(const[cv2,src]of[[GR.bg,GR.mc],[GR.tp,GR.mt]]){const x=cv2.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,cv2.width,cv2.height);x.imageSmoothingEnabled=true;try{x.imageSmoothingQuality='high'}catch(_){}
  x.drawImage(src,0,0,cv2.width,cv2.height);x.globalCompositeOperation='destination-in';x.fillStyle=x.createPattern(GR.np,'repeat');x.fillRect(0,0,cv2.width,cv2.height);
  /* the film over the equipment keeps clear of the floor rings (pads and labels are drawn later anyway) */
  if(cv2===GR.tp){x.globalCompositeOperation='destination-out';x.fillStyle='#000';const sc=1/GR.ST;for(const[px,py]of ringSpots()){x.beginPath();x.arc((px-GX0)*sc,py*sc,52*sc,0,TAU);x.fill()}}
  x.globalCompositeOperation='source-over'}
 GR.dirty=false}
function ringSpots(){const o=[];for(const k of['tapPad','skip','rjsale','bil1','bil2','tog','kai','slagp','plate','gjvIn','nettIn','kobIn','drop','tapRJ'])if(POS[k])o.push([POS[k].x,POS[k].y]);
 o.push([CLEANP.x,CLEANP.y]);try{for(const s of SRC)o.push([s.x,s.y])}catch(e){}return o}
function grimeBlit(cv2,s,alpha){if(GR.off||(GR.offTop&&cv2===GR.tp))return;const sm=ctx.imageSmoothingEnabled;if(GR.nosm)ctx.imageSmoothingEnabled=false;const x0=max(VX0,WX0),x1=min(VX1,WW),y0=max(VY0,0),y1=min(VY1,WHMAX);if(x1<=x0||y1<=y0)return;
 const ga=ctx.globalAlpha;ctx.globalAlpha=alpha;try{ctx.drawImage(cv2,(x0-GX0)/s,y0/s,(x1-x0)/s,(y1-y0)/s,x0,y0,x1-x0,y1-y0)}catch(e){}ctx.globalAlpha=ga;ctx.imageSmoothingEnabled=sm}
/* DIRT v2 (branch dirt): the blurred grain overlay is gone. The grid above stays as the invisible AMOUNT model (how much dust/wear
   is where, by kind); the look is drawn by 5j (floor decals & tracks), 5k (dirt on machines via SK.box) and 5l (process debris).
   Shared API for them: dirtAt(x,y), zoneDirtK(id), dirtSeed(), drand(key), CLEANCB. */
function drawGrimeFloor(){grimeInit();dirtFloorDraw();debrisDraw();/* 5l */if(!GB.L){drawPuddles();drawWet();return}
 /* 5_draw: they lie between the floor and the shadows */const H=[],W=[];if(!FUT())for(const q of PUD)if(q.p>=.02&&inView(q.x,q.y,q.r))H.push([q.x-q.r-3,q.y-q.r,q.x+q.r+3,q.y+q.r]);if(H.length)gbLate(H,drawPuddles);
 if(WET.length){for(const w of WET)if(inView(w.x,w.y,40))W.push([w.x-42,w.y-42,w.x+42,w.y+42]);if(W.length)gbLate(W,drawWet);else drawWet()}}
function drawGrimeTop(){dirtTopDraw()}
function dirtAt(x,y){const c=gcell(x,y);if(c<0)return null;const d0=DU[0][c],d1=DU[1][c],d2=DU[2][c],d3=DU[3][c];return{d:[d0,d1,d2,d3],dt:min(1,d0+d1+d2+d3),w:WEAR[c],p:POL[c]}}
function zoneDirtK(id){grimeInit();const L=GZ.find(L=>L.z.id===id);return L?zoneGrime(L):0}
function dirtSeed(){if(!S.dirtSeed)S.dirtSeed=1+floor(Math.random()*2147483646);return S.dirtSeed}
/* deterministic per-save random in [0,1) for any key (string or number): stable across frames and reloads, different per save */
function drand(k){let h=dirtSeed()^0x9e3779b9;const s=String(k);for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),0x01000193)}h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return (h>>>0)/4294967296}
const CLEANCB=[];/* fn(x,y,R) called for every cleaned spot (sweeper) */
/* ---------- puddles of cooling water: they spread while the water runs and dry up when the plant stops ---------- */
const PUD=[[2990,700,70,()=>B_('tc')&&!!NODE.tc&&!!NODE.tc.cur],[3070,520,46,()=>B_('tc')],[1560,980,60,()=>B_('strang')&&CAST.flow>0],[1650,1040,40,()=>B_('strang')],
 [760,1060,54,()=>era()>=3&&era()<8],[2700,700,44,()=>B_('vv')&&!!NODE.vv.cur],[-1180,2300,60,()=>B_('ew')],[2560,1180,46,()=>AUTO()&&B_('vv')]].map(([x,y,r,on])=>({x,y,r,on,p:0}));
function puddleTick(dt){for(const q of PUD){let on=false;try{on=q.on()}catch(e){}q.p=clamp(q.p+(on?dt/40:-dt/90),0,1)}}
function drawPuddles(){if(FUT())return;for(const q of PUD){if(q.p<.02||!inView(q.x,q.y,q.r))continue;const r=q.r*(.4+.6*q.p),a=q.p;
 ctx.fillStyle=`rgba(46,62,76,${.42*a})`;ctx.beginPath();ctx.ellipse(q.x,q.y,r,r*.55,0,0,TAU);ctx.fill();
 ctx.beginPath();ctx.ellipse(q.x+r*.35,q.y+r*.12,r*.5,r*.3,.3,0,TAU);ctx.fill();
 ctx.strokeStyle=`rgba(190,215,235,${.3*a})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x-r*.2,q.y-r*.12,r*.5,r*.2,0,PI*1.1,PI*1.7);ctx.stroke();
 /* rings from drips */if(!RM){const ph=((T*.6+q.x*.01)%1+1)%1;/* (x < 0: keep the phase positive, a negative radius threw) */ctx.strokeStyle=`rgba(190,215,235,${.22*a*(1-ph)})`;ctx.beginPath();ctx.ellipse(q.x+r*.1,q.y,4+ph*r*.4,(4+ph*r*.4)*.5,0,0,TAU);ctx.stroke()}}}
/* ---------- the cleaning crew: a sweeper with brushes and a water spray drives lanes over the dirtiest halls ---------- */
const CLEANP={x:1840,y:533,r:36};
const SWEEP={on:false,q:[],z:null,path:null,i:0,s:0,x:0,y:0,a:0,fade:0,v:0};
const WET=[];
const zoneGrime=L=>{let s=0;const n=L.idx.length;if(!n)return 0;for(const c of L.idx)s+=min(1,DU[0][c]+DU[1][c]+DU[2][c]+DU[3][c])+.4*WEAR[c];return s/n};
function dirtiest(n){grimeInit();const seen=new Set();return GZ.filter(L=>zoneBuilt(L.z)&&!L.z.mbp).filter(L=>{if(seen.has(L.z.id))return false;seen.add(L.z.id);return true})
 .map(L=>({L,g:max(zoneGrime(L),dbZone(L.z))})).filter(o=>o.g>.08).sort((a,b)=>b.g-a.g).slice(0,n).map(o=>o.L.z)}
function sweepPath(z){const pts=[],m=40,step=86;let k=0;for(let y=z.y0+m;y<=z.y1-m+1;y+=step,k++){const a=k%2?z.x1-m:z.x0+m,b=k%2?z.x0+m:z.x1-m;pts.push([a,y],[b,y])}return pts}
function startSweep(zs,paid){if(!zs.length)return false;SWEEP.q.push(...zs.filter(z=>!SWEEP.q.includes(z)&&SWEEP.z!==z));if(!SWEEP.on)nextSweep();
 S.tidyT=max(S.tidyT||0,600);if(paid){S.clean=(S.clean|0)+1;toast(zs.length>3?t_('Vaskelaget vasker {0} haller',zs.length):t_('Vaskelaget rydder: {0}',zs.map(z=>t_(z.n).toLowerCase()).join(', ')));toast(t_('Ryddig verk: +3 % inntekt i 10 min'))}return true}
function nextSweep(){const z=SWEEP.q.shift();if(!z){SWEEP.on=false;SWEEP.z=null;return}const p=sweepPath(z);let len=0;for(let i=1;i<p.length;i++)len+=hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
 Object.assign(SWEEP,{on:true,z,path:p,i:1,x:p[0][0],y:p[0][1],a:0,fade:0,v:clamp(len/13,160,420)})}
function cleanAt(x,y){const R=58;for(const f of CLEANCB)f(x,y,R);for(let yy=y-R;yy<=y+R;yy+=GC)for(let xx=x-R;xx<=x+R;xx+=GC){if(hyp(xx-x,yy-y)>R)continue;const c=gcell(xx,yy);if(c<0)continue;
 for(const D of DU)D[c]*=.04;WEAR[c]*=.45;POL[c]*=.7}GR.dirty=true}
function sweepTick(dt){if(!SWEEP.on)return;const p=SWEEP.path;if(SWEEP.i>=p.length){SWEEP.fade-=dt*2;if(SWEEP.fade<=0)nextSweep();return}
 SWEEP.fade=min(1,SWEEP.fade+dt*2);const[tx,ty]=p[SWEEP.i],dx=tx-SWEEP.x,dy=ty-SWEEP.y,d=hyp(dx,dy),st=SWEEP.v*dt;
 if(d>.5){const ta=Math.atan2(dy,dx);let da=((ta-SWEEP.a+PI*3)%TAU)-PI;SWEEP.a+=clamp(da,-6*dt,6*dt)}
 if(d<=st){SWEEP.x=tx;SWEEP.y=ty;SWEEP.i++}else{SWEEP.x+=dx/d*st;SWEEP.y+=dy/d*st}
 cleanAt(SWEEP.x,SWEEP.y);if(!WET.length||hyp(WET[WET.length-1].x-SWEEP.x,WET[WET.length-1].y-SWEEP.y)>14){WET.push({x:SWEEP.x,y:SWEEP.y,a:SWEEP.a,t:T});if(WET.length>260)WET.shift()}}
function drawWet(){if(!WET.length)return;while(WET.length&&T-WET[0].t>9)WET.shift();for(const w of WET){if(!inView(w.x,w.y,40))continue;const k=1-(T-w.t)/9;
 ctx.fillStyle=`rgba(60,80,96,${.22*k})`;ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);ctx.fillRect(-9,-40,18,80);ctx.restore()}}
/* (14.12, Ørjan: "heller dyrere om de er nøye") the crew washes every hall with visible dirt, priced per hall: half the old 3-hall price each, never under that price */
let CLNP={t:-9,zs:[]};const cleanPlan=()=>{if(T-CLNP.t>1){CLNP={t:T,zs:dirtiest(99)}}return CLNP.zs};
const cleanCost=()=>{const b=max(200,(S.rate||0)*30),c=max(b,b*.5*cleanPlan().length);const p=Math.pow(10,floor(Math.log10(c))-1);return Math.ceil(c/p)*p};
/* (18.12, Ørjan) like the pads: walking across the ring never buys – stop on it (about half a second) to pay.
   One wash per visit: step off and on again for the next. (14.12) loaded standing on the ring is not a purchase either. */
function cleanTick(dt){const here=near(P,CLEANP.x,CLEANP.y,CLEANP.r+4);if(G.clnOn===undefined)G.clnOn=here;if(!here)G.clnOn=false;
 G.clnDw=here&&!G.clnOn&&hyp(P.vx,P.vy)<=70&&!goAway(CLEANP.x,CLEANP.y,CLEANP.r)&&G.mode==='play'&&!G.crane?(G.clnDw||0)+dt:0;
 if(G.clnDw>.5){G.clnOn=true;G.clnDw=0;CLNP.t=-9;const zs=cleanPlan(),c=cleanCost();
  if(!zs.length){ftext(t_('Verket er rent'),CLEANP.x,CLEANP.y-50,C.uidim)}else if(S.money<c){ftext(t_('For lite penger ({0})',kr(c)),CLEANP.x,CLEANP.y-50,C.uidim)}
  else{S.money-=c;try{sfx('coin')}catch(e){}ftext('−'+kr(c),CLEANP.x,CLEANP.y-50,C.ui);startSweep(zs,true)}}
 /* the cleaning contract sends the crew to the dirtiest hall by itself */
 if(lv('renh')){S.renhT=(S.renhT||0)+dt;const every=[0,360,180,90][min(3,lv('renh'))];if(S.renhT>=every&&!SWEEP.on){S.renhT=0;startSweep(dirtiest(1),false)}}
 if(S.tidyT>0)S.tidyT=max(0,S.tidyT-dt)}
/* a function declaration: BASEP (core) may call it before this file has run */
function tidyK(){return S&&S.tidyT>0?1.03:1}
function drawCleanRing(){if(!inView(CLEANP.x,CLEANP.y,60))return;padRing(CLEANP.x,CLEANP.y,CLEANP.r,'',SWEEP.on?.25+.25*Math.sin(T*5):0,null,'#3a9ad9');
 txt(t_('VASK'),CLEANP.x,CLEANP.y-7,10.5,C.ui,800);txt(kr(cleanCost()),CLEANP.x,CLEANP.y+9,9,C.hazard,800)}
/* ---------- life: walkers on the gangways in the manned eras, inspection drones in the automated ones, beacons, heat shimmer ---------- */
const GWX=[548,1052,1308,1788,2008,2298,2908,3148,3528],GWY=[308,1124];
const WALK=[];
function walkTick(dt){const n=era()>=7?0:4;while(WALK.length<n)WALK.push({x:GWX[floor(Math.random()*4)],y:GWY[0],tx:0,ty:0,leg:[],stack:[],moving:true,boss:1,col:['#2c3442','#3b3f48','#3a332c','#28313a'][WALK.length%4]});/* (14.12, Ørjan) the walkers are the bosses doing their round */WALK.length=n;
 for(const w of WALK){if(!w.leg.length){const xs=GWX.filter(x=>x>(rjClosed()?20:-760)),tx=xs[floor(Math.random()*xs.length)],ty=GWY[Math.random()<.5?0:1],vx=w.x;
   /* along the cross gangway, then down the side gangway */const yA=GWY.includes(w.y)?w.y:(Math.abs(w.y-GWY[0])<Math.abs(w.y-GWY[1])?GWY[0]:GWY[1]);w.leg=[[vx,yA],[tx,yA],[tx,ty]];if(Math.random()<.4)w.leg.push([tx,ty===GWY[0]?GWY[1]:GWY[0]])}
  const[tx,ty]=w.leg[0],dx=tx-w.x,dy=ty-w.y,d=hyp(dx,dy),st=62*dt;if(d<=st){w.x=tx;w.y=ty;w.leg.shift();w.pause=Math.random()<.35?2+Math.random()*4:0}else if((w.pause||0)>0){w.pause-=dt;w.moving=false;continue}else{w.x+=dx/d*st;w.y+=dy/d*st;w.vx=dx/d;w.vy=dy/d}w.moving=true;w.walk=(w.walk||0)+dt*9;wearAt(w.x,w.y,.012*dt)}}
const DRONE=[];
function droneTick(dt){const n=era()>=7?3:0;while(DRONE.length<n)DRONE.push({x:1200+DRONE.length*500,y:600,tx:0,ty:0,w:0});DRONE.length=n;
 for(const d of DRONE){if(d.w>0){d.w-=dt;continue}const dx=d.tx-d.x,dy=d.ty-d.y,l=hyp(dx,dy);if(l<6||!d.tx){const zs=ZONES.filter(z=>zoneBuilt(z)&&!z.mbp);const z=zs[floor(Math.random()*zs.length)];if(z){d.tx=lerp(z.x0+40,z.x1-40,Math.random());d.ty=lerp(z.y0+40,z.y1-40,Math.random())}d.w=1+Math.random()*3;continue}
  const st=min(l,110*dt);d.x+=dx/l*st;d.y+=dy/l*st}}
function drawDrones(){if(LOOK&&LK.drawDrones&&!LKX.drawDrones)return LK.drawDrones();if(FUT()&&futDrones())return;for(const d of DRONE){if(!inView(d.x,d.y,60))continue;const h=34,x=d.x,y=d.y-h;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(d.x,d.y+4,14,6,0,0,TAU);ctx.fill();
 ctx.strokeStyle='#2a2f36';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-12,y-12);ctx.lineTo(x+12,y+12);ctx.moveTo(x+12,y-12);ctx.lineTo(x-12,y+12);ctx.stroke();
 for(const[a,b]of[[-12,-12],[12,-12],[-12,12],[12,12]]){ctx.fillStyle='rgba(200,210,220,.35)';circ(x+a,y+b,7);ctx.fill()}ctx.fillStyle='#e8ecf0';circ(x,y,6);ctx.fill();
 ctx.fillStyle=(T*2+d.x)%1<.5?'#ff4d3a':'#3ad17a';circ(x,y+6,2);ctx.fill()}}
function beacon(x,y,col,k){if(RM||!inView(x,y,30))return;const ph=(T*2.2+x*.003)%1;glowC(x,y,26,col,.5*k*(ph<.5?1:.25))}
const CRL={};
function lifeTick(dt){walkTick(dt);droneTick(dt);puddleTick(dt);sweepTick(dt);cleanTick(dt);G.dustT=(G.dustT||0)+dt;if(G.dustT>=1){dustTick(G.dustT);G.dustT=0}
 /* wear from feet and wheels, polish on the crane rails */
 if(P.moving)wearAt(P.x,P.y,.03*dt);for(const h of helpers)if(h.moving||hyp(h.vx||0,h.vy||0)>8)wearAt(h.x,h.y,(h.agv?.045:.03)*dt);
 for(const c of CRANES){if(!c.built())continue;const lx=CRL[c.id];CRL[c.id]=c.x;if(lx!=null&&Math.abs(c.x-lx)>.5){polAt(c.x,c.d.y0,.05*dt);polAt(c.x,c.d.y1,.05*dt)}}}
function drawLifeGlow(){for(const c of CRANES){if(!c.built()||CRL[c.id]==null)continue;if(c.state&&c.state!=='idle'){const b=crnBeaconPt(c);beacon(b.x,b.y,FUT()?'#4fd8ff':'#ffb020',1)}}
 if(SWEEP.on&&SWEEP.fade>.5)beacon(SWEEP.x-10,SWEEP.y,'#ffb020',1);if(FEED.t>=0&&FEEDP[FEED.to]){const p=FEEDP[FEED.to];beacon(p.x,p.y-30,'#ffb020',.8)}/* (no feeder truck at the maglev terminal: 5g draws the pods) */
 for(const h of helpers)if(h.agv)beacon(h.x,h.y-8,'#4aa8ff',.6);
 /* heat shimmer over hot metal */if(!RM){if(F.state!=='idle'&&era()<8&&!F.stop){const busy=ET()==='conv'?convBlow():(F.state==='melt'||F.state==='refine')&&F.starve<1.5&&F.waitHM<1.5;shimmer(F.x,F.y-60,110,130,busy?1:.35)};for(const L of LADLES)if(L.steel>0&&L.state!=='carried')shimmer(L.x,L.y-20,40,80,.6);if(PIT.state==='pour'||PIT.state==='solid')shimmer(POS.pit.x,POS.pit.y-20,90,110,.7);if(B_('strang')&&CAST.flow)shimmer(1500,800,80,90,.4)}}
/* (19.12) heat haze: many faint, short wisps that fade as they rise and drift – not four solid wavy stripes */
function shimmer(x,y,w,h,k){if(!inView(x,y-h/2,h))return;ctx.lineWidth=2;ctx.lineCap='round';
 for(let i=0;i<7;i++){const ph=(T*.35+i*.37)%1,x0=x-w/2+w*((i*.618)%1),y0=y-ph*h*.35,len=h*(.45+.25*((i*.41)%1));
  for(let s=0;s<6;s++){const f0=s/6,f1=(s+1)/6,a=.055*k*(1-f0)*(ph<.15?ph/.15:1);if(a<.004)break;ctx.strokeStyle=`rgba(255,205,160,${a.toFixed(3)})`;ctx.beginPath();
   ctx.moveTo(x0+Math.sin(T*4+f0*4+i*2)*5*f0,y0-f0*len);ctx.lineTo(x0+Math.sin(T*4+f1*4+i*2)*5*f1,y0-f1*len);ctx.stroke()}}ctx.lineCap='butt'}
/* ---------- save: the grid at half resolution as bytes, in its own key (the game save stays small) ---------- */
const GKEY='molten.grime';
function grimeSave(){try{const hx=Math.ceil(GNX/2),hy=Math.ceil(GNY/2),A=[WEAR,POL,...DU],b=new Uint8Array(hx*hy*A.length);
 for(let a=0;a<A.length;a++)for(let j=0;j<hy;j++)for(let i=0;i<hx;i++){const c=(j*2)*GNX+i*2;b[(a*hy+j)*hx+i]=Math.round(255*min(1,A[a][c]))}
 let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));localStorage.setItem(GKEY,JSON.stringify({v:1,t:Date.now(),d:btoa(s)}))}catch(e){}}
function grimeLoad(){try{const o=JSON.parse(localStorage.getItem(GKEY)||'null');if(!o||o.v!==1)return;const s=atob(o.d),hx=Math.ceil(GNX/2),hy=Math.ceil(GNY/2),A=[WEAR,POL,...DU];if(s.length!==hx*hy*A.length)return;
 for(let a=0;a<A.length;a++)for(let j=0;j<GNY;j++)for(let i=0;i<GNX;i++)A[a][j*GNX+i]=s.charCodeAt((a*hy+(j>>1))*hx+(i>>1))/255;
 /* dust kept settling while the player was away (up to eight hours) */const away=clamp((Date.now()-(o.t||Date.now()))/1000,0,8*3600);for(let t=away;t>60;t-=300)dustTick(min(300,t));GR.dirty=true}catch(e){}}
function grimeReset(){for(const A of[WEAR,POL,...DU])A.fill(0);WALK.length=0;SWEEP.q.length=0;SWEEP.on=false;WET.length=0;GR.dirty=true;try{localStorage.removeItem(GKEY)}catch(e){}}
