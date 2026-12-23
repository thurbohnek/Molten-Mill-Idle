/* ================= 5o_depth – depth and light for the whole works (22.12, Ørjan: "the look of the Moon, everywhere") =================
   One light for everything: high windows to the left and a little behind the viewer's top edge, so every shadow falls to the RIGHT and
   slightly DOWN. Purely visual: no positions, hit areas, solids, saves or economy are read back from here.
   Three layers:
   1. STATIC SHADOWS + LIGHT. dpStatic() lists what stands still as simple solids (casters: circle, box, stack of rings, bar in the air)
      with a height. The list becomes ONE path, so overlapping shadows never add up to a darker blot. It is rendered into small
      off-screen tiles (dpTiles), and a tile is only rendered again when something that throws a shadow on it is built or grows. It is drawn right after the floor and its dirt: under rings, machines, people and labels.
      (Not baked into the floor canvas on purpose: 5j reads the floor's colours to find where dirt may lie, and shadows would fool it.)
      In the early, dark halls the same canvas carries a weak warm light, and the shadows cut holes in it: the floor gets brighter
      where the light falls instead of only darker where it does not.
   2. MOVING SHADOWS: people, ladles, cars, cranes – one path per frame. Draw functions that already know what they show call
      dpC (round) or dpB (box); the shadow is drawn in the next frame (one frame late, never more than a pixel or two).
   3. EDGES: dpEdge() gives boxes a darker right and front face and a lit top/left edge (hooks in SK.box, FK.mod, fdBody).
   To add a new era or plant: add its solids to a dpStatic group (DPG.push(fn) from a file of your own is enough). */
/* var, not const: the hooks in files built before this one (and a floor bake while loading) see undefined = the old look */
var DPK=1;
/* shadow of a point at height 1: px right, px down. Very tall things are shortened, or a blast furnace would shade half the yard */
const DPX=.82,DPY=.31,dpH=z=>z<110?z:110+(z-110)*.45;
const DPS={v:null,t:-1,n:0,ms:0,list:null,cut:[],rec:[],now:[]};
/* ---- casters: {p:[ring,ring,…]} – consecutive rings are joined (convex hull), each ring a list of floor points already moved by its height ---- */
const dpU=[];for(let i=0;i<28;i++)dpU.push([Math.cos(i/28*TAU),Math.sin(i/28*TAU)]);
const dpRing=(x,y,rx,ry,z)=>{const h=dpH(z);return dpU.map(u=>[x+u[0]*rx+h*DPX,y+u[1]*ry+h*DPY])};
const dpRect=(x,y,w,h,z)=>{const k=dpH(z),X=x+k*DPX,Y=y+k*DPY;return[[X,Y],[X+w,Y],[X+w,Y+h],[X,Y+h]]};
/* cylinder / box / mound / stack of rings [[z,r],…] / bar in the air from (x0,y0,z0) to (x1,y1,z1) */
const dpCyl=(x,y,r,z)=>[dpRing(x,y,r,r,0),dpRing(x,y,r,r,z)],dpBox=(x,y,w,h,z)=>[dpRect(x,y,w,h,0),dpRect(x,y,w,h,z)],
 dpMound=(x,y,rx,ry,z)=>[dpRing(x,y,rx,ry,0),dpRing(x,y,rx*.55,ry*.55,z)],dpProf=(x,y,p)=>p.map(q=>dpRing(x,y,q[1],q[1],q[0])),
 dpBar=(x0,y0,z0,x1,y1,z1,w)=>{const a=dpH(z0),b=dpH(z1);return[dpRing(x0+a*DPX,y0+a*DPY,w,w,0),dpRing(x1+b*DPX,y1+b*DPY,w,w,0)]};
/* convex hull (monotone chain): every hull turns the same way, so a nonzero fill of them all is their union */
function dpHull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const H=[],n=P.length,cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 for(let i=0;i<n;i++){while(H.length>1&&cr(H[H.length-2],H[H.length-1],P[i])<=0)H.pop();H.push(P[i])}
 for(let i=n-2,t=H.length+1;i>=0;i--){while(H.length>=t&&cr(H[H.length-2],H[H.length-1],P[i])<=0)H.pop();H.push(P[i])}H.pop();return H}
function dpPath(q,c){for(let i=1;i<c.length;i++){const H=dpHull(c[i-1].concat(c[i]));if(H.length<3)continue;q.moveTo(H[0][0],H[0][1]);for(let k=1;k<H.length;k++)q.lineTo(H[k][0],H[k][1]);q.closePath()}}

/* ================= what stands still ================= */
/* four thin walls round an open room (a solid box would shade the whole floor inside) */
const dpWalls=(A,x0,y0,x1,y1,r,h)=>{DPS.cut.push([x0,y0,x1,y1]);/* the walls are painted on the floor: their own tops stay lit */A(dpBox(x0,y0+r,4,y1-y0-2*r,h));A(dpBox(x1-4,y0+r,4,y1-y0-2*r,h));A(dpBox(x0+r,y0,x1-x0-2*r,4,h));A(dpBox(x0+r,y1-4,x1-x0-2*r,4,h))};
const DPG=[];/* groups: fn(add) – each adds the casters of its part of the works */
const dpTry=(L,f)=>{try{f(L)}catch(e){if(!DPS.err){DPS.err=1;console.error('depth',e)}}};
/* the ironworks (eras 0–2, closed later) */
DPG.push(A=>{if(rjGone())return;const el=rjEra(),fut=FUT();if(fut)return;
 if(el){A(dpProf(RJX,RJY,[[0,76],[74,76]]));for(const[x,y]of[[0,-27],[-26,14],[26,14]])A(dpBar(RJX+x,RJY+y,74,RJX+x,RJY+y,215,12));for(let i=0;i<3;i++)A(dpBox(-478+i*80,190,56,44,34))}
 else{A(dpProf(RJX,RJY,[[0,54],[70,64],[160,54],[250,44],[300,26]]));
  const n=lv('cowper')?min(4,1+floor(lv('cowper')/5)):0;if(!n)A(dpBox(-300,200,64,40,34));for(let i=0;i<n;i++)A(dpProf(-470+i*70,240,[[0,24],[150,24],[172,12]]))}
 A(dpCyl(-150,426,24,112));
 {const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0;for(let i=0;i<n;i++)A(dpCyl(-690+i*52,214,22,82));if(!n)A(dpMound(-616,192,48,24,12))}
 A(dpBar(-540,228,30,-540,640,30,6));A(dpBar(-540,640,30,-500,664,30,6));
 A(dpBox(-49,632,18,268,14))});
/* scrap and ore heaps */
DPG.push(A=>{for(const s of SRC){if(!s.yard||!s.open()||FUT())continue;const n=min(170,yardT(s)*(s.kind==='ore'?1.6:2.2)),k=min(1,.4+n/150);if(n>4)A(dpMound(s.x,s.y,70*k,92*k,14+26*k))}});
/* the furnace and its supply strip */
DPG.push(A=>{const x=F.x,y=F.y,t=ET();
 if(t==='conv'){const R=convR();A(dpProf(x,y,[[R*.3,R*.55],[R*.75,R*.9],[R*1.4,R*.9],[R*2.1,R*.5]]));A(dpBox(x-R*.18,y-6,R*.36,20,R*1.1))}
 else if(t==='sm')A(dpBox(x-85,y-105,170,210,56));else if(t==='eaf')A(dpCyl(x,y,90,52));else{A(dpCyl(x,y,64,62));if(FUT())A(dpBox(x-118,y-152,60,30,34))}
 if(FUT()){if(lv('kull'))A(dpBox(666,60,98,108,44));if(lv('o2'))A(dpBox(786,56,150,104,36));if(lv('kalk'))A(dpBox(928,68,112,56,34));return}
 if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6));for(let i=0;i<n;i++)A(dpCyl(948+i*36,86,15,52))}
 if(lv('o2')){A(dpCyl(820,98,30,56));for(let i=0,n=min(8,2+floor(lv('o2')/3));i<n;i++)A(dpBox(858+(i%4)*19,66+floor(i/4)*19,15,15,26))}
 if(lv('kull')){A(dpCyl(700,96,30,62));A(dpCyl(748,150,13,30))}});
/* ladle furnace, ingot casting, mould store */
DPG.push(A=>{const f=FUT(),p=POS.pit,k=POS.koklag;
 if(B_('lf')){const c=POS.lf;A(dpCyl(c.x,c.y,44,50));for(let i=0,n=2+min(4,floor(lv('lfq')/3));i<n;i++)A(dpBox(c.x-70+i*24,POS.bins.y-26,20,20,34));for(let i=0;i<2;i++)A(dpCyl(c.x+58+i*26,c.y-52,11,18))}
 A(dpBox(p.x-120,p.y-84,240,168,f?16:14));A(dpBox(k.x-60,k.y-30,120,64,18))});
/* caster */
DPG.push(A=>{if(!B_('strang'))return;const n=nStr();A(dpCyl(TUR.x,TUR.y,31,36));A(dpBox(TD.x0,TD.y0,TD.x1-TD.x0,TD.y1-TD.y0,44));A(dpBox(TD.x0+4,TD.y0-32,TD.x1-TD.x0-8,18,30));
 A(dpBox(1486,SY(0)-18,86,SY(n-1)-SY(0)+36,24));A(dpBox(1652,668,110,326,16))});
/* rolling mills and finishing (same plan in every era) */
DPG.push(A=>{if(B_('vv')){A(dpBox(2029,514,252,172,44));for(const[x,k]of STANDS){const h=k==='H'?30:15;A(dpBox(x-10,600-h,20,h*2,32));A(dpBox(x-11,k==='H'?650:530,22,20,20))}A(dpBox(2650,420,236,362,16))}
 if(B_('tc'))A(dpBox(2946,570,128,60,32));
 if(B_('stel')){A(dpBox(2630,134,48,32,26));A(dpBox(2688,137,48,26,22));A(dpCyl(2772,150,22,34));A(dpBox(2800,110,200,80,26));A(dpCyl(3040,150,22,30))}
 if(B_('nett')){A(dpBox(3220,108,24,114,28));A(dpBox(3309,94,22,154,38));A(dpCyl(3196,140,15,16));A(dpCyl(3196,196,15,16))}
 if(B_('kob')){A(dpCyl(3300,960,22,20));A(dpCyl(3380,960,22,20));A(dpBox(3260,878,160,28,16))}});
/* the control room's walls */
DPG.push(A=>{if(AUTO())dpWalls(A,CRB.x0,CRB.y0,CRB.x1,CRB.y1,10,16)});
/* mothballed furnaces on the reserve plots */
DPG.push(A=>{for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const q=mbGeo(u);if(!q)continue;const M=MBU[u];if(M.kind==='conv')A(dpProf(q.cx,q.cy,[[M.R*.3,M.R*.5],[M.R*.75,M.R*.9],[M.R*1.4,M.R*.9],[M.R*2.1,M.R*.5]]));else if(M.kind==='sm')A(dpBox(q.cx-84,q.cy-68,168,136,46));else A(dpCyl(q.cx,q.cy,78,46))}});
/* the plants of eras 6–10 in the west */
DPG.push(A=>{
 if(B_('h2')&&mbSt('dri')!=='gone'){const q=P4G,h=q.hall,s=q.shaft;A(dpBox(h.x0,h.y0,h.x1-h.x0,h.y1-h.y0,42));for(const t of q.tank.slice(0,nTank()))A(dpCyl(t.x,t.y,t.r,54));A(dpProf(s.x,s.y,[[0,s.R],[36,s.R],[130,s.R*.72]]));A(dpCyl(q.stack.x,q.stack.y,12,130));A(dpCyl(q.bin.x,q.bin.y,q.bin.r,50));A(dpMound(q.pile.x,q.pile.y,110,64,30))}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;A(dpBox(E.x0,E.y0,E.x1-E.x0,E.y1-E.y0,44));A(dpBox(E.trafo.x0,E.trafo.y,E.trafo.x1-E.trafo.x0,E.trafo.h,26));for(const x of E.bins)A(dpCyl(x,E.binY,22,50))}
 if(B_('moe')&&mbSt('moe')!=='gone'){const m=P5G.moe;A(dpBox(m.hx0,m.hy0,m.hx1-m.hx0,m.hy1-m.hy0,42));A(dpBox(m.yx0,m.hy0+6,m.yx1-m.yx0,66,34));A(dpBox(m.yx0,m.hy0+86,m.yx1-m.yx0,66,34));A(dpBox(m.yx0,m.hy1-50,m.yx1-m.yx0,46,28));A(dpCyl(m.o2.x,m.o2.y,m.o2.r,56));A(dpBox(-940,1276,46,40,24))}
 if(B_('pls')&&mbSt('pls')!=='gone'){const q=P5G.pls,c=q.cond;A(dpCyl(q.silo.x,q.silo.y,q.silo.r,66));A(dpCyl(q.R.x,q.R.y,q.R.r,52));A(dpBox(c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,38));A(dpCyl(q.stack.x,q.stack.y,12,110))}
 if(B_('ew')){const w=P5G.ew,r=w.rect;A(dpCyl(w.leach.x,w.leach.y,w.leach.r,44));A(dpBox(r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,36));A(dpBox(w.hx0,w.hy0,w.hx1-w.hx0,w.hy1-w.hy0,40))}});
/* the laser sorting yard, and the low glazed walls round the bays (eras 8 →) */
DPG.push(A=>{if(!FUT())return;const p=POS.y0,q=POS.y1,x=p.x,y0=p.y-60;A(dpBox(x-50,p.y-112,100,44,32));A(dpBox(x-16,y0-4,32,160,16));for(const[a,b]of[[-80,30],[-80,94],[80,30],[80,94]])A(dpBox(x+a-17,p.y+b-17,34,34,20));A(dpBox(x-24,y0+148,48,30,20));A(dpBox(x-36,y0+15,20,30,40));A(dpBox(x+16,y0+15,20,30,40));
 for(const[a,b]of[[-40,-50],[40,-50],[-40,50],[40,50]])A(dpCyl(q.x+a,q.y+b,32,50));
 for(const z of ZONES){if(!zoneShown(z)||!zoneBuilt(z)||zoneClr(z)||z.ne||z.rj&&rjClosed())continue;dpWalls(A,z.x0,z.y0,z.x1,z.y1,14,10)}});

/* ================= the static layer ================= */
/* the look: shadow colour, and the light on the floor (early halls only). Nothing here is black: it is a roofed, warm hall */
const dpLook=()=>FUT()?{sh:'rgba(34,52,84,.30)',pen:'rgba(34,52,84,.10)',mv:'rgba(34,52,84,.24)',cr:'rgba(34,52,84,.13)',lit:null}:{sh:'rgba(9,7,10,.46)',pen:'rgba(9,7,10,.16)',mv:'rgba(9,7,10,.38)',cr:'rgba(9,7,10,.24)',lit:'rgba(255,206,146,.03)',win:'rgba(255,206,140,.062)'};
/* hulls are kept per caster (by its shape), so a growing heap costs one hull and not two hundred */
const dpHC=new Map();function dpHullsOf(c){let k='';for(const r of c){const p=r[0],q=r[r.length>>1];k+=(p[0]*8|0)+','+(p[1]*8|0)+','+(q[0]*8|0)+','+(q[1]*8|0)+','+r.length+';'}
 let o=dpHC.get(k);if(o)return o;const H=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,h=17;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619);
 for(let i=1;i<c.length;i++){const P=dpHull(c[i-1].concat(c[i]));if(P.length<3)continue;H.push(P);for(const p of P){if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}}
 if(dpHC.size>900)dpHC.clear();dpHC.set(k,o={H,x0,y0,x1,y1,h});return o}
/* one path for hulls (a Path2D where there is one, else straight on the canvas) */
function dpHPath(q,L){for(const o of L)for(const H of o.H){q.moveTo(H[0][0],H[0][1]);for(let k=1;k<H.length;k++)q.lineTo(H[k][0],H[k][1]);q.closePath()}}
function dpSync(){/* twice a second: has anything been built, moved or piled up? */if(DPS.list&&Math.abs(T-DPS.t)<.5&&T>=DPS.t)return;DPS.t=T;DPS.cut=[];const L=[];for(const f of DPG)dpTry(c=>L.push(dpHullsOf(c)),f);
 DPS.list=L;DPS.n2=(DPS.n2|0)+1;const s=era()+'|'+WXL+'|'+WH+'|'+bandOn()+'|'+DPS.cut.join(';');let h=5381;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);DPS.gh=h}
/* sunlight through the high windows of the old halls: slanted panes on the floor, long in the direction of the light */
function dpWin(q,col){const v=DPS.v,GW=520,GH=370,pw=44,ph=30,gp=5,sl=DPY/DPX;q.fillStyle=col;q.beginPath();
 for(let j=floor((v.y-160)/GH);j*GH<v.y+v.h;j++)for(let i=floor((v.x-300)/GW)-1;i*GW<v.x+v.w;i++){const x0=i*GW+(j&1?GW/2:0)+60,y0=j*GH+70;
  for(let a=0;a<4;a++)for(let b=0;b<3;b++){const x=x0+a*(pw+gp),y=y0+b*(ph+gp)+a*(pw+gp)*sl;q.moveTo(x,y);q.lineTo(x+pw,y+pw*sl);q.lineTo(x+pw,y+pw*sl+ph);q.lineTo(x,y+ph);q.closePath()}}q.fill()}
/* (23.12, performance) the still layer lives in square tiles of DPT px, a few sharpness levels, kept while they are used. Panning only
   renders the new edge (one tile a frame ahead of the view), and a heap that grows only its own tiles; before, the whole view with a
   margin was rendered again each time. A tile knows the hash of what falls on it. */
const DPT=256,DPL=[1,.7,.5,.35,.25,.18],DPM=new Map();
function dpTHash(t){let h=DPS.gh;const A=t.x-5,B=t.y-5,C1=t.x+t.w+5,D1=t.y+t.w+5;for(const o of DPS.list)if(o.x1>A&&o.x0<C1&&o.y1>B&&o.y0<D1)h=Math.imul(h^o.h,16777619);return h}
function dpTRender(t,h){const s=t.s,v=DPS.v={x:t.x,y:t.y,w:t.w,h:t.w};if(!t.cv){t.cv=document.createElement('canvas');t.cv.width=t.cv.height=DPT}t.h=h;t.n2=DPS.n2;
 const q=t.cv.getContext('2d');if(!q)return;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,DPT,DPT);q.setTransform(s,0,0,s,-v.x*s,-v.y*s);
 const K=dpLook(),x0=WXL,x1=WW,yb=min(WH,WHM),L=DPS.list.filter(o=>o.x1>t.x-5&&o.x0<t.x+t.w+5&&o.y1>t.y-5&&o.y0<t.y+t.w+5);t.any=!!(K.lit||L.length);if(!t.any)return;
 /* only on the works' own floor */
 q.save();q.beginPath();q.rect(x0,0,x1-x0,yb);if(WH>WHM)q.rect(x0,yb-1,OUTX-x0,WH-yb+1);if(bandOn())q.rect(OUTX-1,WHM,WW-OUTX+1,NEG.y1-WHM);q.clip();
 let pa=null;if(L.length&&typeof Path2D==='function'){pa=new Path2D();dpHPath(pa,L)}
 const pt=how=>{if(!L.length)return;if(pa)q[how](pa);else{q.beginPath();dpHPath(q,L);q[how]()}};
 if(K.lit){q.fillStyle=K.lit;q.fillRect(v.x,v.y,v.w,v.h);dpWin(q,K.win);q.globalCompositeOperation='destination-out';q.fillStyle='#000';pt('fill');q.globalCompositeOperation='source-over'}
 q.lineJoin='round';q.strokeStyle=K.pen;q.lineWidth=4.5;pt('stroke');q.globalCompositeOperation='destination-out';q.fillStyle='rgba(0,0,0,1)';pt('fill');q.globalCompositeOperation='source-over';q.fillStyle=K.sh;pt('fill');
 if(DPS.cut.length){q.globalCompositeOperation='destination-out';q.strokeStyle='#000';q.lineWidth=5;for(const c of DPS.cut){if(c[2]<t.x-5||c[0]>t.x+t.w+5||c[3]<t.y-5||c[1]>t.y+t.w+5)continue;SK.rr(q,c[0]+2,c[1]+2,c[2]-c[0]-4,c[3]-c[1]-4,15);q.stroke()}q.globalCompositeOperation='source-over'}
 q.restore();DPS.n++}
function dpTGet(l,i,j){const k=l*1e6+(j+200)*1000+i+200;let t=DPM.get(k);if(!t){const s=DPL[l],w=DPT/s;t={k,l,s,w,x:i*w,y:j*w,h:null,n2:-1,u:0,cv:null,any:false};DPM.set(k,t)}return t}
/* give back what has not been on screen for the longest time (cap in tiles; a tile is 1/4 MB) */
function dpFree(cap){if(DPM.size<=cap)return;const L=[...DPM.values()].sort((a,b)=>a.u-b.u);for(const t of L){if(DPM.size<=cap||t.u>=DPS.fr-2)break;if(t.cv)t.cv.width=t.cv.height=1;DPM.delete(t.k)}}
function dpTiles(vw,vh){const fr=DPS.fr=(DPS.fr|0)+1,want=clamp(zoom*dpr*.55,.18,1)*(typeof QL!=='undefined'?QL.sh:1);let l=DPL.length-1;while(l>0&&DPL[l]<want*.9)l--;
 /* while a pinch is going on the level that is there stays, unless it is far too coarse */if(DPS.lv!=null&&DPS.lv!==l&&!zoomCalm()&&DPL[DPS.lv]>=want*.6&&DPL[DPS.lv]<=want*1.7)l=DPS.lv;DPS.lv=l;
 const w=DPT/DPL[l],bx=Math.max(cam.x-vw/2-4,WXL),ex=Math.min(cam.x+vw/2+4,WW),by=Math.max(cam.y-vh/2-4,0),ey=Math.min(cam.y+vh/2+4,WH);if(ex<=bx||ey<=by)return;
 const i0=floor(bx/w),i1=floor((ex-.01)/w),j0=floor(by/w),j1=floor((ey-.01)/w),tr=ctx.getTransform&&ctx.getTransform();
 const chk=t=>{if(t.n2!==DPS.n2){t.n2=DPS.n2;t.nh=dpTHash(t)}return t.h==null||t.nh!==t.h};let late=2,n=0;
 const sm=ctx.imageSmoothingEnabled;ctx.save();ctx.imageSmoothingEnabled=true;if(tr)ctx.setTransform(1,0,0,1,0,0);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=dpTGet(l,i,j);t.u=fr;n++;if(chk(t)&&(t.h==null||late-->0))dpTRender(t,t.nh);if(!t.any)continue;
  if(tr){/* whole device pixels: neighbouring tiles share their edge exactly */const X0=Math.round(tr.a*t.x+tr.e),Y0=Math.round(tr.d*t.y+tr.f),X1=Math.round(tr.a*(t.x+w)+tr.e),Y1=Math.round(tr.d*(t.y+w)+tr.f);ctx.drawImage(t.cv,X0,Y0,X1-X0,Y1-Y0)}else ctx.drawImage(t.cv,t.x,t.y,w,w)}
 ctx.restore();ctx.imageSmoothingEnabled=sm;
 /* one tile a frame just outside the view, so that a swipe finds them ready */
 if(late===2&&zoomCalm()){const g=60/DPL[l]*.5,a0=floor(max(bx-g,WXL)/w),a1=floor((min(ex+g,WW)-.01)/w),b0=floor(max(by-g,0)/w),b1=floor((min(ey+g,WH)-.01)/w);out:for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){if(i>=i0&&i<=i1&&j>=j0&&j<=j1)continue;const t=dpTGet(l,i,j);t.u=fr-1;if(t.h==null){chk(t);dpTRender(t,t.nh);break out}}}
 if((fr&15)===0||DPM.size>n*2+24)dpFree(max(24,Math.round(n*1.5)))}
function dpDraw(){if(!DPK)return;const t0=performance.now();try{dpDraw2()}catch(e){if(!DPS.err){DPS.err=1;console.error('depth',e)}}DPS.ms+=performance.now()-t0}
function dpDraw2(){dpSync();dpTiles(cssW/zoom,cssH/zoom);
 /* what moves: one path */
 const L=DPS.now=DPS.rec;DPS.rec=[];ctx.beginPath();
 const man=a=>{if(!inView(a.x,a.y,60))return;const n=a.stack?a.stack.length:0;dpPath(ctx,[dpRing(a.x,a.y+2,8,4,0),dpRing(a.x,a.y+2,8,6,30+min(60,n*5))])};
 man(P);for(const h of helpers)if(!inCab(h)&&!h.agv)man(h);if(lv('operator'))man(TAPPER);for(const w of WALK)man(w);
 for(const c of L)dpPath(ctx,c);
 ctx.fillStyle=dpLook().mv;ctx.fill();
 /* the crane bridges high up: both girders and the trolley as a weaker shadow beside the crane */
 ctx.beginPath();for(const c of CRANES){if(!c.built())continue;const q=crnGeo(c),d=c.d,o=34;if(!inView(c.x+o,(d.y0+d.y1)/2,(d.y1-d.y0)/2+60))continue;
  const R=(x,y,w,h)=>{ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath()},w=q.g1-q.g0+2;R(c.x+o-q.g1-1,d.y0,w,d.y1-d.y0-4);R(c.x+o+q.g0-1,d.y0,w,d.y1-d.y0-4);R(c.x+o-q.TW,c.y+4,2*q.TW,26)}
 ctx.fillStyle=dpLook().cr;ctx.fill()}
/* recorded by the draw functions (world pass only) for the next frame */
const dpC=(x,y,r,z)=>{if(DPK&&DIRT_W&&DPS.rec.length<160)DPS.rec.push(dpCyl(x,y,r,z))},dpB=(x,y,w,h,z)=>{if(DPK&&DIRT_W&&DPS.rec.length<160)DPS.rec.push(dpBox(x,y,w,h,z))};

/* ================= edges: a darker right and front face, a lit top and left edge – inside the old outline ================= */
function dpSub(q,x,y,w,h,r){r=max(0,min(r,w/2,h/2));q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()}
function dpEdge(q,x,y,w,h,r,fut){const m=min(w,h);if(m<16)return;const f=clamp(m*.13,2.5,9),e=f*.6;
 q.fillStyle=fut?'rgba(58,82,112,.24)':'rgba(6,5,8,.32)';q.beginPath();dpSub(q,x+.5,y+.5,w-1,h-1,r);dpSub(q,x+.5,y+.5,w-1-e,h-1-f,r);q.fill('evenodd');
 q.strokeStyle=fut?'rgba(255,255,255,.9)':'rgba(255,232,200,.30)';q.lineWidth=1.3;const k=max(1,min(r,m/2));q.beginPath();q.moveTo(x+1.4,y+h-f-k);q.lineTo(x+1.4,y+k);q.arcTo(x+1.4,y+1.4,x+k,y+1.4,k);q.lineTo(x+w-e-k,y+1.4);q.stroke()}
/* contact shadows: the old blobs under big machines step back now that they cast a real shadow */
function dpCt(r){return r>58?.3:r>24?.5:.75}
/* a heap's body under its lumps: lit from the left, dark on the right */
function dpHeap(f,x,y,rx,ry,ore){const G2=f.createRadialGradient(-.42,-.4,.05,-.1,-.08,1.12);G2.addColorStop(0,ore?'#8a5a4b':'#62666d');G2.addColorStop(.5,ore?'#5c3b33':'#42454b');G2.addColorStop(1,ore?'#2e1e1b':'#23252a');f.save();f.translate(x,y);f.scale(rx,ry);f.fillStyle=G2;f.beginPath();
 for(let i=0;i<=40;i++){const a=i/40*TAU,k=.93+.05*Math.sin(a*5+1)+.04*Math.sin(a*9+rx);f.lineTo(Math.cos(a)*k,Math.sin(a)*k)}f.fill();f.restore();
 for(let i=0;i<150;i++){const a=hsh(i*3.3+rx)*TAU,r=Math.sqrt(hsh(i*7.9+ry))*.92,u=Math.cos(a)*r,w=Math.sin(a)*r,k=u*.6+w*.5;f.fillStyle=k<-.1?'rgba(255,226,196,.13)':k>.25?'rgba(0,0,0,.24)':'rgba(0,0,0,.13)';SK.circ(f,x+u*rx,y+w*ry,1.6+hsh(i*1.3)*2.6);f.fill()}}
