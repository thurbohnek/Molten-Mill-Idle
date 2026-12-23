/* ================= 5e_fut_plant – the future look of the upstream half of the works (eras ≥ 8, FUT()) =================
   From 2040 on the melt shop, the scrap yard, the supply strip, the old ironworks and the Phase 4/5 plots are drawn as a fully
   enclosed, bright, clean plant: light tiled floors with LED lines, white walls with glass panes and a glowing line, white/teal
   modules with status rings, autonomous gantry robots instead of cab cranes, a laser (LIBS) sorting gate in the scrap yard,
   operators in clean suits with an assistant drone. Same positions, hitboxes and simulation – only the drawing changes.
   Static art goes into offscreen canvases (FPC), rebuilt only when the floor is baked again (every build, so FUT() toggles are seen).
   Hooks in the other files are single lines: `if(FUT()&&futX(...))return;` at the top of the old drawing functions. */
const FPAL={w:'#f5f8fa',p:'#e7ecf1',pd:'#cfd8e0',e:'#a9b6c2',d:'#2b333d',d2:'#3b4550',t:'#20b2a6',t2:'#7fe8dc',c:'#4fd8ff',cd:'#1597c0',
 a:'#ffb547',r:'#ff5a4a',g:'#3ddc97',fl:'#dde3e8',fl2:'#d3dae1',gr:'#c3ccd4'};
const FPC={};/* offscreen sprite cache: key → canvas (cleared by futBake) */
let FPV=0;
/* the floor may be baked before this file has run (a save in a future era loads in 3_sim): FUTOK is a var, so it reads undefined
   until here instead of throwing; the end of this file bakes the floor again */
var FUTOK;/* bumped on every bake: sprites built for an older bake are redrawn */
/* ---------- small drawing kit (takes the context first, like SK) ---------- */
const FK={
 /* a soft drop shadow under a rounded body */
 sh(q,x,y,w,h,r,a){q.fillStyle=`rgba(40,55,70,${a==null?.16:a})`;SK.rr(q,x+3,y+5,w,h,r);q.fill();q.fillStyle=`rgba(40,55,70,${(a==null?.16:a)*.5})`;SK.rr(q,x+1,y+9,w+4,h,r+2);q.fill()},
 /* a white module: shadow, body with a soft top light, a panel seam pattern and a crisp edge */
 mod(q,x,y,w,h,r,o){o=o||{};r=r==null?8:r;if(!o.noSh)FK.sh(q,x,y,w,h,r,o.sha);/* (small parts get a flat fill: no gradient object per frame on phones) */
  if(w*h<2600)q.fillStyle=o.top||'#eef2f5';else{const gr=q.createLinearGradient(x,y,x+w*.3,y+h);gr.addColorStop(0,o.top||FPAL.w);gr.addColorStop(1,o.bot||FPAL.p);q.fillStyle=gr}SK.rr(q,x,y,w,h,r);q.fill();
  if(o.seam!==0){q.save();SK.rr(q,x,y,w,h,r);q.clip();q.strokeStyle='rgba(120,140,160,.18)';q.lineWidth=1;const s=o.seam||22;q.beginPath();if(w>=h)for(let xx=x+s;xx<x+w-4;xx+=s){q.moveTo(xx+.5,y);q.lineTo(xx+.5,y+h)}else for(let yy=y+s;yy<y+h-4;yy+=s){q.moveTo(x,yy+.5);q.lineTo(x+w,yy+.5)}q.stroke();q.restore()}
  q.strokeStyle=o.edge||'rgba(120,138,156,.75)';q.lineWidth=1.2;SK.rr(q,x+.6,y+.6,w-1.2,h-1.2,r);q.stroke();
  q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1;q.beginPath();q.moveTo(x+r,y+1.6);q.lineTo(x+w-r,y+1.6);q.stroke();if(DPK)dpEdge(q,x,y,w,h,r,1)},
 /* a glass skylight / window strip */
 glass(q,x,y,w,h,r){const gr=q.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,'rgba(140,215,245,.75)');gr.addColorStop(.5,'rgba(90,170,215,.6)');gr.addColorStop(1,'rgba(150,225,250,.75)');
  q.fillStyle=gr;SK.rr(q,x,y,w,h,r||2);q.fill();q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=1;q.beginPath();q.moveTo(x+2,y+h-2);q.lineTo(x+min(w,h)*.9,y+2);q.stroke();
  q.strokeStyle='rgba(60,110,140,.45)';SK.rr(q,x+.5,y+.5,w-1,h-1,r||2);q.stroke()},
 /* a light strip: a thin bright line with a soft halo */
 strip(q,x0,y0,x1,y1,col,a,w){a=a==null?1:a;w=w||2;q.lineCap='round';q.strokeStyle=rgba(col,.22*a);q.lineWidth=w*3.2;q.beginPath();q.moveTo(x0,y0);q.lineTo(x1,y1);q.stroke();
  q.strokeStyle=rgba(col,.95*a);q.lineWidth=w;q.stroke();q.strokeStyle=rgba('#ffffff',.7*a);q.lineWidth=max(.6,w*.35);q.stroke();q.lineCap='butt'},
 /* a glowing status ring; spin draws a brighter arc that runs round it (activity) */
 ring(q,x,y,r,col,a,spin,w){w=w||3;q.strokeStyle=rgba(col,.18*a);q.lineWidth=w*3;SK.circ(q,x,y,r);q.stroke();q.strokeStyle=rgba(col,.85*a);q.lineWidth=w;SK.circ(q,x,y,r);q.stroke();
  if(spin!=null){q.strokeStyle=rgba('#ffffff',.85*a);q.lineWidth=w*.7;q.beginPath();q.arc(x,y,r,spin,spin+.9);q.stroke();q.beginPath();q.arc(x,y,r,spin+PI,spin+PI+.9);q.stroke()}},
 /* a small round sensor dome */
 dome(q,x,y,r,col){const gr=q.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,'#cfe6f2');gr.addColorStop(1,'#7fa6bd');q.fillStyle=gr;SK.circ(q,x,y,r);q.fill();
  if(col){q.fillStyle=col;SK.circ(q,x,y,r*.32);q.fill()}},
 /* a plain floor tile field (world coordinates) */
 tiles(f,x0,y0,x1,y1){const r=seeded(Math.round(x0*7+y0*13)|1),T0=48,ox=24;f.fillStyle=FPAL.fl;f.fillRect(x0,y0,x1-x0,y1-y0);
  const i0=floor((x0-ox)/T0),i1=Math.ceil((x1-ox)/T0),j0=floor((y0-ox)/T0),j1=Math.ceil((y1-ox)/T0);f.save();f.beginPath();f.rect(x0,y0,x1-x0,y1-y0);f.clip();
  for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){const x=ox+i*T0,y=ox+j*T0,v=hsh(i*31.7+j*7.3);f.fillStyle=v>.5?`rgba(255,255,255,${(v-.5)*.34})`:`rgba(120,135,150,${(.5-v)*.12})`;f.fillRect(x+1,y+1,T0-2,T0-2)}
  f.strokeStyle=FPAL.gr;f.lineWidth=1;f.beginPath();for(let i=i0;i<=i1;i++){const x=ox+i*T0;f.moveTo(x+.5,y0);f.lineTo(x+.5,y1)}for(let j=j0;j<=j1;j++){const y=ox+j*T0;f.moveTo(x0,y+.5);f.lineTo(x1,y+.5)}f.stroke();
  f.strokeStyle='rgba(255,255,255,.75)';f.beginPath();for(let i=i0;i<=i1;i++){const x=ox+i*T0;f.moveTo(x+1.5,y0);f.lineTo(x+1.5,y1)}for(let j=j0;j<=j1;j++){const y=ox+j*T0;f.moveTo(x0,y+1.5);f.lineTo(x1,y+1.5)}f.stroke();
  /* LED lines in the floor every sixth tile */
  for(let i=i0;i<=i1;i++){const x=ox+i*T0;if(((i%6)+6)%6!==3)continue;f.fillStyle='rgba(60,200,235,.10)';f.fillRect(x-3,y0,6,y1-y0);f.fillStyle='rgba(60,205,240,.55)';f.fillRect(x-.6,y0,1.6,y1-y0)}
  for(let j=j0;j<=j1;j++){const y=ox+j*T0;if(((j%6)+6)%6!==3)continue;f.fillStyle='rgba(60,200,235,.10)';f.fillRect(x0,y-3,x1-x0,6);f.fillStyle='rgba(60,205,240,.55)';f.fillRect(x0,y-.6,x1-x0,1.6)}
  f.restore()},
 /* a guideway (rail track in the clean plant): pale bed, two steel rails, a glowing centre line */
 guide(f,x0,y0,x1,y1){const h=y0===y1,a=min(x0,x1),b=max(x0,x1),c=min(y0,y1),d=max(y0,y1);f.fillStyle=FPAL.pd;if(h)f.fillRect(a,y0-15,b-a,30);else f.fillRect(x0-15,c,30,d-c);
  f.fillStyle='rgba(255,255,255,.6)';if(h){f.fillRect(a,y0-15,b-a,1.5)}else f.fillRect(x0-15,c,1.5,d-c);
  f.fillStyle='#8d9aa7';if(h){f.fillRect(a,y0-9,b-a,2.6);f.fillRect(a,y0+7,b-a,2.6)}else{f.fillRect(x0-9,c,2.6,d-c);f.fillRect(x0+7,c,2.6,d-c)}
  f.fillStyle='rgba(60,205,240,.6)';if(h)for(let x=a+4;x<b;x+=18)f.fillRect(x,y0-.7,9,1.4);else for(let y=c+4;y<d;y+=18)f.fillRect(x0-.7,y,1.4,9)},
 /* a white plinth with a teal edge (the foundation of a module) */
 plinth(f,x,y,w,h,r){f.fillStyle='rgba(255,255,255,.55)';SK.rr(f,x,y,w,h,r||12);f.fill();f.strokeStyle='rgba(32,178,166,.45)';f.lineWidth=1.5;SK.rr(f,x+.75,y+.75,w-1.5,h-1.5,r||12);f.stroke()}};
/* a cached sprite: build(q) draws in world coordinates into a canvas covering x,y,w,h (2 px per world px) */
function fSpr(key,x,y,w,h,build){let c=FPC[key];if(c&&c.v===FPV)return c;c=c||document.createElement('canvas');const K=2;c.width=Math.ceil(w*K);c.height=Math.ceil(h*K);c.v=FPV;c.bx=x;c.by=y;c.bw=w;c.bh=h;
 const q=c.getContext('2d');if(q){q.setTransform(K,0,0,K,-x*K,-y*K);try{build(q)}catch(e){}}FPC[key]=c;return c}
function fBlit(c){if(!inView(c.bx+c.bw/2,c.by+c.bh/2,max(c.bw,c.bh)/2+10))return;try{g.drawImage(c,c.bx,c.by,c.bw,c.bh)}catch(e){}}
const fpul=(k,s)=>RM?.8:.55+.45*Math.sin(T*(s||2.4)+k);

/* ================= floor bake ================= */
/* the base: light tiles with LED lines (replaces the dark concrete; drawn before the zones) */
function futFloor(f,oy){if(LOOK&&LK.futFloor&&!LKX.futFloor)return LK.futFloor(f,oy);if(!FUTOK)return;if(!FLJ.cell){FPV++;for(const k in FPC)FPC[k].v=-1}/* (the floor job does this once) */FK.tiles(f,WX0,oy,WW,oy+(oy?WH-oy:WH))}
/* a zone: a faint tint, then white walls with glass panes and a thin glowing line in the zone colour; plots not yet built get a
   thin dashed line only */
function futZoneBake(f,z){if(!FUTOK)return false;const built=zoneBuilt(z),w=z.x1-z.x0,h=z.y1-z.y0,cl=z.rj&&rjClosed();
 if(!built||cl){f.fillStyle=cl?'rgba(90,105,120,.07)':'rgba(90,105,120,.05)';SK.rr(f,z.x0,z.y0,w,h,16);f.fill();
  f.setLineDash([7,7]);f.strokeStyle=cl?'rgba(110,125,140,.55)':'rgba(110,125,140,.6)';f.lineWidth=1.5;SK.rr(f,z.x0+1,z.y0+1,w-2,h-2,16);f.stroke();f.setLineDash([]);return true}
 f.fillStyle=rgba(z.col,.07);SK.rr(f,z.x0,z.y0,w,h,16);f.fill();
 /* the wall: white, glazed in panes, a hairline edge on both sides */
 f.strokeStyle='rgba(120,138,156,.55)';f.lineWidth=6;SK.rr(f,z.x0+2,z.y0+2,w-4,h-4,15);f.stroke();
 f.strokeStyle=FPAL.w;f.lineWidth=4.4;SK.rr(f,z.x0+2,z.y0+2,w-4,h-4,15);f.stroke();
 f.save();f.setLineDash([34,14]);f.lineDashOffset=7;f.strokeStyle='rgba(110,195,230,.55)';f.lineWidth=2.4;SK.rr(f,z.x0+2,z.y0+2,w-4,h-4,15);f.stroke();f.restore();
 /* the glowing line just inside the wall */
 f.strokeStyle=rgba(z.col,.16);f.lineWidth=6;SK.rr(f,z.x0+8,z.y0+8,w-16,h-16,11);f.stroke();
 f.strokeStyle=rgba(z.col,.9);f.lineWidth=1.8;SK.rr(f,z.x0+8,z.y0+8,w-16,h-16,11);f.stroke();f.strokeStyle='rgba(255,255,255,.6)';f.lineWidth=.6;f.stroke();return true}
/* on top of the old floor pieces of the upstream half: clean bays, guideways, pale crane rails, the furnace platform, the ladle car
   track, plinths under the plants, and a white world edge */
function futFloorTop(f){if(LOOK&&LK.futFloorTop&&!LKX.futFloorTop)return LK.futFloorTop(f);if(!FUTOK)return;
 /* the old ironworks' ore bay, ore-train track and cast-house pits are gone: clean floor again */
 if(!rjGone()){const z=ZN.rj;for(const[x0,y0,x1,y1]of[[POS.ore.x-100,POS.ore.y-126,POS.ore.x+100,POS.ore.y+126],[WXL0+10,POS.oreTrainY-22,WXL0+652,POS.oreTrainY+22],[-238,588,-34,662],[POS.skip.x-56,POS.skip.y-50,POS.skip.x+56,POS.skip.y+50]]){
  const a=max(x0,z.x0+10),b=min(x1,z.x1-10);if(b>a){FK.tiles(f,a,y0,b,y1);f.fillStyle='rgba(90,105,120,.07)';f.fillRect(a,y0,b-a,y1-y0)}}}
 if(!rjGone())FK.tiles(f,WXL0+8,POS.oreTrainY-22,ZN.rj.x0+12,POS.oreTrainY+22);/* the ore track's stub west of the old plot */
 /* scrap bays: white sorting floor with a teal edge */
 for(const p of[POS.y0,POS.y1]){FK.tiles(f,p.x-101,p.y-127,p.x+101,p.y+127);f.fillStyle=rgba(ZN.skrap.col,.07);f.fillRect(p.x-101,p.y-127,202,254);FK.plinth(f,p.x-92,p.y-118,184,236,12)}
 /* crane rails: light steel with a cyan running line */
 crnRunway(f,'skrap','fut');crnRunway(f,'ose','fut');if(B_('vv')&&(lv('magkran')||AUTO()))crnRunway(f,'mag','fut');
 /* furnace platform: a pale disc with two thin rings */
 {const x=POS.F.x,y=POS.F.y;f.fillStyle='rgba(255,255,255,.5)';SK.circ(f,x,y,150);f.fill();f.strokeStyle='rgba(32,178,166,.5)';f.lineWidth=1.5;SK.circ(f,x,y,148);f.stroke();f.strokeStyle='rgba(60,205,240,.35)';f.lineWidth=1;SK.circ(f,x,y,138);f.stroke()}
 /* the ladle car track: a pale trench with glowing edges instead of hazard paint */
 if(carOn()){const y=POS.tap.y,x0=POS.rail.x0,x1=POS.rail.x1,p0=POS.park[0],p1=POS.park[1];
  f.fillStyle=FPAL.p;f.fillRect(p0.x-28,y+30,56,p1.y+30-(y+30));f.strokeStyle='rgba(60,205,240,.75)';f.lineWidth=1.5;f.strokeRect(p0.x-27,y+31,54,p1.y+28-(y+31));
  for(const p of[p0,p1]){f.fillStyle='#c4ced7';f.fillRect(p.x-24,p.y-27,8,54);f.fillRect(p.x+16,p.y-27,8,54);f.fillStyle='rgba(32,178,166,.6)';f.fillRect(p.x-16,p.y-1,32,2)}
  f.fillStyle='#b9c4ce';f.fillRect(x0,y-30,x1-x0,60);f.fillStyle='#cdd6de';f.fillRect(x0,y-24,x1-x0,48);
  for(const yy of[y-27,y+27])FK.strip(f,x0+4,yy,x1-4,yy,FPAL.c,.8,1.4);
  f.fillStyle='#8d9aa7';f.fillRect(x0+8,y-21.5,x1-x0-16,2.6);f.fillRect(x0+8,y+19,x1-x0-16,2.6);
  {const w0=POS.rail.w0,w1=POS.rail.w1;f.fillStyle=FPAL.w;f.fillRect(w0,y-30,w1-w0,60);f.fillStyle='rgba(120,138,156,.18)';for(let yy=y-26;yy<y+28;yy+=6)f.fillRect(w0+4,yy,w1-w0-8,1);
   f.fillStyle=FPAL.t;f.fillRect(w0,y-30,3,60);f.fillRect(w1-3,y-30,3,60)}
  for(const bx of[x0+7,x1-14]){f.fillStyle=FPAL.w;f.fillRect(bx,y-23,7,46);f.fillStyle=FPAL.c;f.fillRect(bx+2,y-20,3,40)}
  {const sx=POS.stand.x;f.fillStyle='#c4ced7';f.fillRect(sx-26,y-29,52,9);f.fillRect(sx-26,y+20,52,9);f.fillStyle='rgba(32,178,166,.7)';f.fillRect(sx-26,y-29,52,1.5);f.fillRect(sx-26,y+20,52,1.5)}}
 /* Phase 5: the transfer line as two guideways, buffer stops in white */
 if(era()>=8&&TL&&TL.A){for(const p of[TL.A,TL.B]){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];FK.guide(f,a[0],a[1]+(i===1?12:0),b[0],b[1])}const c=p[1];f.fillStyle=FPAL.pd;f.fillRect(c[0]-15,c[1]-15,30,30);f.fillStyle='rgba(60,205,240,.6)';f.fillRect(c[0]-.7,c[1]-.7,1.4,1.4)}
  for(const[x,y,v]of[[TL.A[0][0],TL.A[0][1]+18,1],[TL.B[0][0],TL.B[0][1]+18,1],[TL.A[2][0]+10,TL.A[2][1],0]]){f.fillStyle=FPAL.w;if(v)f.fillRect(x-13,y-4,26,8);else f.fillRect(x-4,y-13,8,26);f.fillStyle=FPAL.t;if(v)f.fillRect(x-11,y-1,22,2);else f.fillRect(x-1,y-11,2,22)}}
 /* plinths under the Phase 4/5 plants */
 if(B_('h2')&&mbSt('dri')!=='gone'){const Y=P4G.yard,sh=P4G.shaft;FK.tiles(f,Y.x0-3,Y.y0+37,Y.x1+3,Y.y1+3);FK.tiles(f,WX0+10,P4G.rail-21,-1269,P4G.rail+21);FK.plinth(f,Y.x0,Y.y0+40,Y.x1-Y.x0,Y.y1-Y.y0-40,10);FK.guide(f,WX0+10,P4G.rail,-1270,P4G.rail);
  f.fillStyle='#e4e9ed';SK.circ(f,sh.x,sh.y,sh.R+31);f.fill();f.strokeStyle='rgba(32,178,166,.5)';f.lineWidth=1.5;SK.circ(f,sh.x,sh.y,sh.R+29);f.stroke()}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;FK.plinth(f,E.x0-110,E.y0-30,E.x1-E.x0+150,E.trafo.y+E.trafo.h+16-(E.y0-30),14)}
 if(B_('moe')&&mbSt('moe')!=='gone'){const m=P5G.moe;FK.plinth(f,m.yx0-14,m.hy0-14,m.hx1-m.yx0+28,m.hy1-m.hy0+28,12)}
 if(B_('pls')&&mbSt('pls')!=='gone'){const q=P5G.pls;f.fillStyle='rgba(255,255,255,.55)';SK.circ(f,q.R.x,q.R.y,q.R.r+30);f.fill();f.strokeStyle='rgba(32,178,166,.45)';f.lineWidth=1.5;SK.circ(f,q.R.x,q.R.y,q.R.r+29);f.stroke();FK.plinth(f,q.cond.x0-12,q.cond.y0-12,q.cond.x1-q.cond.x0+24,q.cond.y1-q.cond.y0+24,10)}
 if(B_('ew')){const w=P5G.ew;FK.plinth(f,w.hx0-14,w.hy0-14,w.hx1-w.hx0+28,w.hy1-w.hy0+28,12)}
 /* roller tables / conveyors between the stations: pale steel with light rollers and a teal running line */
 for(const[p,on]of ROLLS){if(!on())continue;const pth=()=>{f.beginPath();p.forEach((q,i)=>i?f.lineTo(q[0],q[1]):f.moveTo(q[0],q[1]))};f.lineCap='butt';f.lineJoin='miter';
  pth();f.strokeStyle='#aab6c1';f.lineWidth=23;f.stroke();pth();f.strokeStyle='#dfe6eb';f.lineWidth=19;f.stroke();pth();f.strokeStyle='#b4c0cb';f.lineWidth=15;f.setLineDash([3,6]);f.stroke();f.setLineDash([]);
  pth();f.strokeStyle='rgba(60,205,240,.6)';f.lineWidth=1.2;f.stroke()}
 /* the world edge: a white wall with a cyan line */
 const wall=(x,y,w,h)=>{f.fillStyle='#e9eef2';f.fillRect(x,y,w,h);f.fillStyle='rgba(120,138,156,.6)';if(w>h){f.fillRect(x,y+h-1,w,1)}else f.fillRect(x+w-1,y,1,h)};
 wall(WXL,0,WW-WXL,10);wall(WXL,0,10,WH);f.fillStyle='rgba(60,205,240,.7)';f.fillRect(WXL+10,8,WW-WXL-10,1.4);f.fillRect(WXL+8,10,1.4,WH-20)}

/* ================= the old ironworks, sealed: white capsules over the closed furnace and its supply plants ================= */
/* the capsules sit exactly on the solids the old plant left (so nothing is walked through and nothing blocks unseen) */
function futRJ(){if(LOOK&&LK.futRJ&&!LKX.futRJ)return LK.futRJ();const el=rjEra();
 fBlit(fSpr('rjF',-414,318,312,356,q=>{
  /* the furnace capsule: a long white hall with a domed roof over the hearth */
  FK.mod(q,-404,360,208,300,26,{seam:24});FK.glass(q,-394,374,10,272,3);
  const x=POS.rjF.x,y=POS.rjF.y,gr=q.createRadialGradient(x-24,y-30,8,x,y,78);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,'#e4eaef');gr.addColorStop(1,'#c9d3dc');
  q.fillStyle='rgba(40,55,70,.18)';SK.circ(q,x+3,y+6,80);q.fill();q.fillStyle=gr;SK.circ(q,x,y,78);q.fill();q.strokeStyle='rgba(120,138,156,.7)';q.lineWidth=1.2;SK.circ(q,x,y,78);q.stroke();
  for(let i=0;i<12;i++){const a=i/12*TAU;q.strokeStyle='rgba(120,138,156,.25)';q.beginPath();q.moveTo(x+Math.cos(a)*26,y+Math.sin(a)*26);q.lineTo(x+Math.cos(a)*76,y+Math.sin(a)*76);q.stroke()}
  q.save();q.beginPath();q.arc(x,y,52,0,TAU);q.arc(x,y,40,0,TAU,true);q.clip();FK.glass(q,x-52,y-52,104,104,52);q.restore();
  FK.mod(q,x-20,y-20,40,40,20,{seam:0,noSh:1});q.fillStyle=FPAL.d2;for(let i=-2;i<=2;i++)q.fillRect(x-12,y+i*5-1,24,2);
  /* the roof unit over the old stack: vents */
  for(let i=0;i<3;i++){const vx=-370+i*44,vy=402;FK.mod(q,vx-16,vy-16,32,32,6,{seam:0,sha:.1});q.fillStyle='#d5dde4';SK.circ(q,vx,vy,11);q.fill();q.strokeStyle='rgba(90,110,130,.5)';q.lineWidth=1;for(let k=0;k<4;k++){const a=k*PI/2+.4;q.beginPath();q.moveTo(vx,vy);q.lineTo(vx+Math.cos(a)*10,vy+Math.sin(a)*10);q.stroke()}}
  /* the old dust catcher: a white silo */
  FK.mod(q,-178,326,56,130,22,{seam:18});FK.dome(q,-150,360,12,null);FK.dome(q,-150,420,12,null)}));
 fBlit(fSpr('rjS'+el+lv('cowper')+'_'+lv('koks'),-724,100,480,150,q=>{
  const m=(x,y,w,h)=>{FK.mod(q,x,y,w,h,8,{seam:16});FK.glass(q,x+6,y+6,w-12,5,2)};
  if(el)m(-480,190,216,46);else if(lv('cowper')){const n=min(4,1+floor(lv('cowper')/5));m(-496,118,48+70*(n-1),146)}else m(-300,200,64,40);
  if(lv('koks')){const n=min(3,1+floor(lv('koks')/6));m(-714,140,44+52*(n-1),96)}}));
 /* standby: amber rings breathing slowly, a faint light strip along the hall */
 const k=fpul(0,1.2);FK.ring(g,POS.rjF.x,POS.rjF.y,84,FPAL.a,.35+.35*k,null,2);FK.strip(g,-200,372,-200,648,FPAL.a,.25+.3*k,1.4);return true}

/* ================= melt shop ================= */
/* (21.12, Ørjan) the two late furnaces no longer look alike, and each era has its own accent colour (the colour of its iron plant).
   HOLDING FURNACE (eras 8–9): a closed, insulated drum vessel under a domed lid; the steel shows only in the inspection window and
   the two channel inductors hang on its north and south sides. INDUCTION FURNACE (era 10 →): an open crucible in a bare frame with
   the copper coil round it in the open, bus bars from a power cabinet, and the bath stirred by the field. Same centre, spout, feeder
   and outline as before (hit areas, ladle car, dirt). */
const FACC={8:'#f2b84b',9:'#c78bff',10:'#4fd8ff',11:'#5fe0a0',12:'#6aa8ff',13:'#ffd76a',14:'#ff8fc7'};
const facc=()=>FACC[era()]||FPAL.c;
/* the floor round the furnace: a painted ring with ticks, cable ducts whose light runs while it works, a big stencil */
function futFurnFloor(ind,on,ac){if(LOOK&&LK.futFurnFloor&&!LKX.futFurnFloor)return LK.futFurnFloor(ind,on,ac);const x=F.x,y=F.y;
 g.fillStyle=rgba(ac,.07);SK.circ(g,x,y,118);g.fill();g.strokeStyle=rgba(ac,.5);g.lineWidth=2;SK.circ(g,x,y,118);g.stroke();
 g.strokeStyle='rgba(90,108,126,.45)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<48;i++){const a=i*TAU/48,r=i%4?112:106;g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*116,y+Math.sin(a)*116)}g.stroke();
 const duct=pts=>{g.lineJoin='round';g.lineCap='round';const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};g.strokeStyle='rgba(90,108,126,.4)';g.lineWidth=9;path();g.stroke();g.strokeStyle='#d8e0e7';g.lineWidth=6.5;path();g.stroke();
  g.save();g.setLineDash([7,11]);g.lineDashOffset=RM||!on?0:-T*46;g.strokeStyle=rgba(ac,on?.95:.4);g.lineWidth=2;path();g.stroke();g.restore();g.lineCap='butt';g.lineJoin='miter'};
 if(ind){duct([[x-92,y-126],[x-92,y-96],[x-34,y-96],[x-34,y-70]]);duct([[x-76,y-126],[x-76,y-108],[x+34,y-108],[x+34,y-70]])}
 else{duct([[x-84,y-126],[x-84,y-92],[x,y-92],[x,y-80]]);duct([[x-100,y-126],[x-100,y+104],[x,y+104],[x,y+82]])}
 g.save();g.globalAlpha=.3;g.font='900 30px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5b6b7a';g.fillText(ind?'IF-'+(era()-9):'HF-'+(era()-7),x,y+146);g.restore();
 /* the power cabinet the ducts come from */
 const cx=x-118,cy=y-152;FK.mod(g,cx,cy,60,30,5,{seam:20,sha:.2});for(let i=0;i<3;i++){g.fillStyle=FPAL.d;SK.rr(g,cx+5+i*18,cy+6,13,9,2);g.fill();const k=on?(RM?.7:.45+.45*Math.sin(T*(5+i)+i*2)):.2;g.fillStyle=rgba(ac,k);g.fillRect(cx+7+i*18,cy+12-6*k,9,6*k)}FK.strip(g,cx+6,cy+24,cx+54,cy+24,ac,on?.9:.4,1.4)}
function futIndF(){if(LOOK&&LK.futIndF&&!LKX.futIndF)return LK.futIndF();const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),hot=clamp(.25+.75*fk,0,1),R=56,on=F.arc>0||fk>.02,ac=facc();
 futFurnFloor(ind,on,ac);
 /* the feeder from the transfer line: a white enclosed chute with a window that shows what runs in it */
 {const ax=694,ay=688,bx=x-58,by=y-26,flow=ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring);
  g.save();g.translate(ax,ay);const a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);g.rotate(a);FK.mod(g,-4,-12,L+8,24,8,{seam:18,sha:.12});
  g.fillStyle='#a9cfe0';SK.rr(g,2,-6,L-4,12,5);g.fill();
  if(ind){const n=floor(L/12),sh=RM?0:(T*40)%12;for(let i=0;i<n;i++){if(S.hm<1||hsh(i*1.7)>clamp(S.hm/hmCap()*3,0,1))continue;g.fillStyle=i%2?'#c9d1d9':'#a9b3bd';g.fillRect((i*12+(flow?sh:0))%(L-10)+3,-4,8,8)}}
  else if(flow){const gr=g.createLinearGradient(0,0,L,0);gr.addColorStop(0,'#ffb030');gr.addColorStop(1,'#ff7a1a');g.fillStyle=gr;SK.rr(g,3,-3.5,L-6,7,3);g.fill()}
  FK.strip(g,6,-10,L-6,-10,flow?ac:FPAL.t,flow?.9:.45,1.2);g.restore()}
 g.save();g.translate(x,y);g.rotate(F.tilt*.25);
 /* the spout east toward the ladle car (under the vessel) */
 g.fillStyle=ind?'#8f9ba7':FPAL.w;g.beginPath();g.moveTo(R-2,-11);g.lineTo(R+24,-5);g.lineTo(R+24,5);g.lineTo(R-2,11);g.closePath();g.fill();g.strokeStyle='rgba(90,108,126,.8)';g.lineWidth=1;g.stroke();
 g.fillStyle=fk>.02?heat(.3+.4*hot):'#8a7468';g.fillRect(R,-3,24,6);
 if(ind)futCrucible(R,fk,hot,on,ac);else futHolder(R,fk,hot,on,ac);
 g.restore();
 FK.ring(g,x,y,R+40,on?ac:FPAL.t,on?.6:.3,on&&!RM?T*1.6:null,2);return true}
/* the closed holding vessel */
function futHolder(R,fk,hot,on,ac){if(LOOK&&LK.futHolder&&!LKX.futHolder)return LK.futHolder(R,fk,hot,on,ac);
 /* channel inductors north and south: finned boxes with a glowing throat into the vessel */
 for(const s of[-1,1]){FK.mod(g,-24,s>0?R-2:-R-24,48,26,6,{seam:0,sha:.2});g.strokeStyle='rgba(90,108,126,.55)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<6;i++){g.moveTo(-17+i*7,s*(R+7));g.lineTo(-17+i*7,s*(R+20))}g.stroke();const k=on?(RM?.7:.55+.35*Math.sin(T*6+s)):.2;g.fillStyle=rgba(ac,k);SK.rr(g,-14,s>0?R:-R-4,28,4,2);g.fill()}
 g.fillStyle='rgba(40,55,70,.22)';SK.circ(g,4,7,R+8);g.fill();
 /* insulated shell: steel ring, clamps, white dome in panels */
 g.fillStyle='#8d9aa7';SK.circ(g,0,0,R+8);g.fill();g.fillStyle='#6d7a87';for(let i=0;i<12;i++){const a=i*TAU/12+.26;g.save();g.rotate(a);SK.rr(g,R+1,-4,9,8,2);g.fill();g.restore()}
 const d=g.createRadialGradient(-18,-22,4,0,0,R+3);d.addColorStop(0,'#ffffff');d.addColorStop(.65,'#e9eef3');d.addColorStop(1,'#bcc8d3');g.fillStyle=d;SK.circ(g,0,0,R+2);g.fill();
 g.strokeStyle='rgba(90,108,126,.38)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+.39;g.moveTo(Math.cos(a)*25,Math.sin(a)*25);g.lineTo(Math.cos(a)*(R+1),Math.sin(a)*(R+1))}g.stroke();
 g.strokeStyle=rgba(ac,.95);g.lineWidth=3.5;SK.circ(g,0,0,R-9);g.stroke();
 /* the inspection window: the bath behind glass, fuller = wider and brighter */
 g.fillStyle='#4a5662';SK.circ(g,0,0,25);g.fill();const w=g.createRadialGradient(-4,-4,1,0,0,20);w.addColorStop(0,heat(.5+.5*hot));w.addColorStop(1,heat(.2+.45*hot));g.fillStyle='#3a2f2b';SK.circ(g,0,0,20);g.fill();
 if(fk>.02){g.save();SK.circ(g,0,0,20);g.clip();g.fillStyle=w;const lv=20-40*clamp(.12+fk*.88,0,1);g.beginPath();g.moveTo(-22,24);for(let i=-22;i<=22;i+=4)g.lineTo(i,lv+(RM||fk>.97?0:Math.sin(i*.3+T*2.4)*1.6));g.lineTo(22,24);g.closePath();g.fill();g.restore()}
 g.strokeStyle='#cfd8e0';g.lineWidth=2.5;SK.circ(g,0,0,21);g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.beginPath();g.arc(0,0,16,PI*1.1,PI*1.45);g.stroke();
 /* two burner / sensor domes on the lid */
 FK.dome(g,-33,-22,6,on?ac:FPAL.t);FK.dome(g,33,22,6,on?ac:FPAL.t)}
/* the open induction crucible */
function futCrucible(R,fk,hot,on,ac){if(LOOK&&LK.futCrucible&&!LKX.futCrucible)return LK.futCrucible(R,fk,hot,on,ac);const ck=F.arc>0?F.arc:0,pu=RM?.6:.6+.4*Math.sin(T*9);
 /* the frame: two dark side beams with tie rods, no housing */
 g.fillStyle='rgba(40,55,70,.22)';SK.rr(g,-R-16,-R-9,2*R+38,2*R+30,12);g.fill();
 for(const s of[-1,1]){g.fillStyle='#3f4c59';SK.rr(g,-R-18,s>0?R+3:-R-17,2*R+36,14,4);g.fill();g.fillStyle='#5d6c7b';g.fillRect(-R-15,s>0?R+4.5:-R-15.5,2*R+30,3);g.fillStyle=ac;for(const bx of[-R-11,R+7]){SK.rr(g,bx,s>0?R+8:-R-11,5,5,1);g.fill()}}
 g.fillStyle='#4c5966';for(const bx of[-R-15,R+9])g.fillRect(bx,-R-4,6,2*R+8);
 /* the coil in the open: three copper turns that light up in the era's colour while the power is on */
 g.fillStyle='#56636f';SK.circ(g,0,0,R+5);g.fill();
 for(let i=0;i<3;i++){const r=R+2-i*5.2;g.strokeStyle='#7d4a22';g.lineWidth=5;SK.circ(g,0,0,r);g.stroke();g.strokeStyle=mix('#d98a45',ac,ck*.75*pu);g.lineWidth=3.2;SK.circ(g,0,0,r);g.stroke();g.strokeStyle='rgba(255,235,205,.7)';g.lineWidth=1;g.beginPath();g.arc(0,0,r+.6,PI*1.05,PI*1.6);g.stroke()}
 /* bus bars into the coil from the north */
 for(const bx of[-34,34]){g.fillStyle='#c77d3a';SK.rr(g,bx-5,-R-16,10,24,2);g.fill();g.fillStyle='rgba(255,235,205,.55)';g.fillRect(bx-3.5,-R-15,2,21)}
 g.fillStyle='#a08a7e';SK.circ(g,0,0,R-13);g.fill();g.strokeStyle='rgba(70,50,40,.5)';g.lineWidth=1;g.stroke();
 const br=R-18,gr=g.createRadialGradient(0,0,2,0,0,br);gr.addColorStop(0,heat(.55+.45*hot));gr.addColorStop(.6,heat(.32+.45*hot));gr.addColorStop(1,heat(.12+.25*hot));g.fillStyle=fk>.02?gr:'#74625a';SK.circ(g,0,0,br);g.fill();
 if(fk<=.02){g.strokeStyle='rgba(200,175,155,.4)';for(let k=1;k<4;k++){SK.circ(g,0,0,br*k/4);g.stroke()}}
 else{/* the field stirs the bath: bright swirls */g.save();g.rotate(RM?0:T*(.25+.9*ck));g.lineCap='round';for(let i=0;i<4;i++){g.strokeStyle=`rgba(255,240,200,${.18+.3*hot})`;g.lineWidth=2.4;g.beginPath();for(let k=0;k<=8;k++){const a=i*PI/2+k*.22,r=5+k*(br-9)/8;k?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}g.lineCap='butt';g.restore()}
 if(F.solid>.5){const n=min(9,1+floor(F.solid/fcap()*14));for(let i=0;i<n;i++){const a=i*2.1+.4,r=(br-9)*Math.sqrt(hsh(i*3.1));g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r*.8);g.rotate(a);g.fillStyle=mix('#a9b3bd','#ff9a3d',.35);g.fillRect(-8,-3,16,6);g.restore()}}}
/* the ladle furnace: a white roof with teal rings, cyan-collared electrodes, white alloy hoppers and wire feeders */
function futLF(){if(LOOK&&LK.futLF&&!LKX.futLF)return LK.futLF();const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),R=44;
 const bins=['#8a8f99','#c9ced6','#6f747c','#2b2b2e','#dfe3e8','#b8b0a0'],nb=2+min(4,floor(lv('lfq')/3));
 for(let i=0;i<nb;i++){const bx=cx-70+i*24,by=POS.bins.y-26;FK.mod(g,bx,by,20,20,5,{seam:0,sha:.12});g.fillStyle=bins[i];SK.circ(g,bx+10,by+10,5);g.fill();g.fillStyle=L?FPAL.c:FPAL.t;g.fillRect(bx+3,by+17,14,1.5)}
 FK.mod(g,cx-12,POS.bins.y+6,24,14,4,{seam:0,sha:.12});
 g.lineCap='round';g.strokeStyle='#c4ced7';g.lineWidth=7;g.beginPath();g.moveTo(cx,POS.bins.y+20);g.lineTo(cx,cy-R*.62-10);g.lineTo(cx-8,cy-R*.62);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=4;g.stroke();g.lineCap='butt';
 if(L)SK.parts(6,1.4,8,T,(f,a)=>{g.fillStyle=bins[floor(a*nb*.99)];SK.circ(g,cx,lerp(POS.bins.y+20,cy-R*.62,f),1.8);g.fill()});
 if(L)drawLadle(L);
 g.fillStyle='rgba(40,55,70,.2)';SK.circ(g,cx+4,cy+6,R);g.fill();
 const gr=g.createRadialGradient(cx-14,cy-16,4,cx,cy,R);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#d5dde4');g.fillStyle=gr;SK.circ(g,cx,cy,R);g.fill();
 g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1.2;SK.circ(g,cx,cy,R);g.stroke();[.84,.66].forEach(r=>{g.strokeStyle=rgba(FPAL.t,.55);g.lineWidth=1.5;SK.circ(g,cx,cy,R*r);g.stroke()});
 g.fillStyle=FPAL.d;SK.circ(g,cx,cy,R*.34);g.fill();
 if(L){const fl=RM?.7:.5+.5*Math.abs(Math.sin(T*17));const g2=g.createRadialGradient(cx,cy,0,cx,cy,R*.4);g2.addColorStop(0,`rgba(240,250,255,${.6+.35*fl})`);g2.addColorStop(.6,'rgba(120,220,255,.3)');g2.addColorStop(1,'rgba(120,220,255,0)');g.fillStyle=g2;SK.circ(g,cx,cy,R*.42);g.fill()}
 [[cx-R*.15,cy],[cx+R*.08,cy-R*.13],[cx+R*.08,cy+R*.13]].forEach(e=>{g.fillStyle=L?FPAL.c:FPAL.t;SK.circ(g,e[0],e[1],4.6);g.fill();g.fillStyle='#1d1e22';SK.circ(g,e[0],e[1],3.2);g.fill()});
 for(let i=0;i<2;i++){const x=cx+R+14+i*26,y=cy-R-8;FK.mod(g,x-11,y-11,22,22,11,{seam:0,sha:.12});g.strokeStyle='#9aa7b3';g.lineWidth=1;SK.circ(g,x,y,6);g.stroke();const a=RM?0:T*(L?3:0)+i;FK.strip(g,x,y,x+Math.cos(a)*9,y+Math.sin(a)*9,FPAL.c,.8,1.2)}
 FK.ring(g,cx,cy,R+8,L?FPAL.c:FPAL.t,L?.6:.3,L&&!RM?T*2.2:null,2);return true}
/* the ladle car: a white chassis with light bars at the ends, a teal lift table and a cyan beacon */
function futLadleCar(){if(LOOK&&LK.futLadleCar&&!LKX.futLadleCar)return LK.futLadleCar();const x=CAR.x,y=POS.tap.y,mv=Math.abs(CAR.v)>4,rot=CAR.rot/7,on=mv&&(RM||Math.sin(T*14)>0);
 if(inView(POS.rail.w1,y,60))for(const wy of[y-36,y+36]){const wx=POS.rail.w1+6;g.fillStyle=FPAL.w;SK.circ(g,wx,wy,5);g.fill();g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1;SK.circ(g,wx,wy,5);g.stroke();g.fillStyle=on?'#ff4a2a':'#c9d1d9';SK.circ(g,wx,wy,3);g.fill()}
 if(!inView(x,y,90))return true;
 g.strokeStyle='#7d8a97';g.lineWidth=2;g.beginPath();g.moveTo(POS.rail.x0+12,y+18);g.lineTo(x-38,y+18);g.stroke();
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const wx=x+a*31,wy=y+b*20;g.fillStyle='#2b333d';SK.rr(g,wx-8,wy-4.5,16,9,3);g.fill();const c=Math.cos(rot);g.strokeStyle='#9fb0bf';g.lineWidth=1.4;g.beginPath();g.moveTo(wx-6*c,wy-3);g.lineTo(wx-6*c,wy+3);g.stroke()}
 FK.mod(g,x-42,y-17,84,34,8,{seam:0,sha:.22});
 FK.strip(g,x-39,y-12,x-39,y+12,FPAL.c,mv?1:.6,2);FK.strip(g,x+39,y-12,x+39,y+12,mv?FPAL.r:FPAL.t,mv?1:.6,2);
 const lift=CAR.lift||0;g.fillStyle='#dfe6ec';SK.circ(g,x,y,22);g.fill();g.strokeStyle=mix(FPAL.t,FPAL.c,lift);g.lineWidth=2.5;SK.circ(g,x,y,19+2*lift);g.stroke();
 FK.dome(g,x+34,y-12,3.6,on?FPAL.c:null);if(on&&!RM){g.fillStyle='rgba(79,216,255,.28)';SK.circ(g,x+34,y-12,8);g.fill()}return true}
/* supply strip: power converter, cooling skid and argon store as white modules – on the solids the old supply plants left */
function futSupply(){if(LOOK&&LK.futSupply&&!LKX.futSupply)return LK.futSupply();const any=lv('kull')||lv('o2')||lv('kalk');
 fBlit(fSpr('sup'+(lv('kull')?1:0)+(lv('o2')?1:0)+(lv('kalk')?1:0),600,40,460,200,q=>{
  /* a floor-flush busbar trench to the furnace (walkable) */
  q.fillStyle='#c9d2db';SK.rr(q,622,176,400,10,5);q.fill();q.fillStyle='rgba(32,178,166,.6)';q.fillRect(626,180.4,392,1.2);
  if(lv('kull')){FK.mod(q,666,60,98,108,10,{seam:20});FK.glass(q,674,68,82,8,3);for(let i=0;i<3;i++){q.fillStyle='#d5dde4';SK.rr(q,676+i*28,88,20,64,4);q.fill();q.fillStyle='rgba(32,178,166,.7)';for(let k=0;k<5;k++)q.fillRect(680+i*28,94+k*11,12,2)}}
  if(lv('o2')){FK.mod(q,786,56,150,104,12,{seam:24});for(let i=0;i<3;i++){const fx=816+i*45,fy=100;q.fillStyle='#d5dde4';SK.circ(q,fx,fy,18);q.fill();q.strokeStyle='rgba(120,138,156,.6)';q.lineWidth=1.2;SK.circ(q,fx,fy,18);q.stroke();SK.circ(q,fx,fy,6);q.stroke()}FK.glass(q,796,134,130,14,4)}
  if(lv('kalk')){FK.mod(q,928,68,112,56,10,{seam:0});for(let i=0;i<2;i++){const tx=938+i*50;const gr=q.createLinearGradient(0,78,0,114);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#cdd6de');q.fillStyle=gr;SK.rr(q,tx,78,42,36,18);q.fill();q.strokeStyle='rgba(120,138,156,.6)';q.lineWidth=1;SK.rr(q,tx,78,42,36,18);q.stroke()}}
  if(!any){/* nothing standing: floor-level charging pads for the power cables */for(let i=0;i<3;i++){FK.plinth(q,680+i*110,90,80,60,10);q.fillStyle='rgba(32,178,166,.4)';for(let k=0;k<4;k++)q.fillRect(692+i*110,104+k*10,56,2)}}}));
 const k=fpul(1,3),run=F.arc>0||F.bath>.5;
 /* power flowing in the trench, status lights on the modules */
 if(!RM&&run){const p=(T*120)%400;g.fillStyle='rgba(79,216,255,.85)';g.fillRect(626+p,179.6,24,2.8)}
 if(lv('kull'))FK.ring(g,750,74,5,run?FPAL.c:FPAL.t,.5+.4*k,null,1.5);if(lv('o2'))FK.ring(g,922,70,5,run?FPAL.c:FPAL.t,.5+.4*k,null,1.5);if(lv('kalk'))FK.ring(g,1028,80,4,FPAL.g,.5+.4*k,null,1.5);
 if(lv('o2')&&!RM)for(let i=0;i<3;i++){const fx=816+i*45,a=T*(run?9:2)+i;g.strokeStyle='rgba(90,110,130,.55)';g.lineWidth=2;for(let b=0;b<3;b++){const aa=a+b*TAU/3;g.beginPath();g.moveTo(fx,100);g.lineTo(fx+Math.cos(aa)*15,100+Math.sin(aa)*15);g.stroke()}}
 return true}

/* ================= scrap yard → laser (LIBS) sorting gate ================= */
/* the infeed bunker drops scrap on a belt; in the gate a laser pulse analyses each piece (a flash, and a tag in the grade colour);
   two robot arms pick copper and aluminium off the belt into their bins, clean steel runs on into the end bin. The second bay
   holds the sorted grades in four silos. It is drawn from the clock (no state), once per frame from whichever yard comes first. */
const LIB={v:34,sp:15,L:150,dG:30,dA:108,dB:122,fr:-1};
const LIBC={cu:'#ff9a4a',al:'#a9d8ff',st:'#3ddc97'};
const libKind=n=>{const h=hsh(n*1.37+.5);return h<.22?'cu':h<.4?'al':'st'};
function libIK(bx,by,tx,ty,L1,L2){const dx=tx-bx,dy=ty-by,d=clamp(hyp(dx,dy),4,L1+L2-.5),a=Math.atan2(dy,dx),c=clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1),a1=a-Math.acos(c);return[a1,bx+Math.cos(a1)*L1,by+Math.sin(a1)*L1]}
function futArm(bx,by,tx,ty,hold,col){if(LOOK&&LK.futArm&&!LKX.futArm)return LK.futArm(bx,by,tx,ty,hold,col);const L1=28,L2=28,[a1,ex,ey]=libIK(bx,by,tx,ty,L1,L2);
 g.fillStyle='rgba(40,55,70,.18)';SK.circ(g,bx+2,by+4,12);g.fill();FK.mod(g,bx-11,by-11,22,22,11,{seam:0,noSh:1});
 g.lineCap='round';g.strokeStyle='rgba(120,138,156,.8)';g.lineWidth=8;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.lineTo(tx,ty);g.stroke();
 g.strokeStyle=FPAL.w;g.lineWidth=6;g.stroke();g.strokeStyle=FPAL.t;g.lineWidth=1.4;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.stroke();g.lineCap='butt';
 g.fillStyle=FPAL.t;SK.circ(g,bx,by,4);g.fill();g.fillStyle=FPAL.d2;SK.circ(g,ex,ey,3.4);g.fill();g.fillStyle='#e8eef3';SK.circ(g,ex,ey,1.6);g.fill();
 g.fillStyle=FPAL.d;SK.circ(g,tx,ty,4);g.fill();if(hold){SK.chunk(g,tx,ty+1,3.4,.3,hold==='cu'?'#c87533':'#b9c4cf')}g.fillStyle=col;SK.circ(g,tx,ty-4.5,1.6);g.fill()}
function futYard(s){if(LOOK&&LK.futYard&&!LKX.futYard)return LK.futYard(s);if(LIB.fr===G.drawN)return true;LIB.fr=G.drawN;const p=POS.y0,x=p.x,y0=p.y-60,u=RM?0:T*LIB.v;
 if(!inView(x,p.y+200,330))return true;
 /* static parts: bunker, belt frame, gate posts, bins, the stock silos in the second bay */
 fBlit(fSpr('lib'+x+'_'+p.y,x-100,p.y-126,200,252,q=>{
  FK.mod(q,x-50,p.y-112,100,44,10,{seam:20});q.fillStyle='#3a434d';SK.rr(q,x-40,p.y-104,80,30,6);q.fill();
  q.fillStyle='rgba(40,55,70,.16)';q.fillRect(x-14,y0-2,32,LIB.L+12);FK.mod(q,x-16,y0-4,32,LIB.L+10,6,{seam:0,noSh:1});q.fillStyle='#2f3842';q.fillRect(x-11,y0,22,LIB.L);
  for(const[bx,by,k]of[[x-80,p.y+30,0],[x-80,p.y+94,0],[x+80,p.y+30,1],[x+80,p.y+94,1]]){FK.mod(q,bx-17,by-17,34,34,7,{seam:0,sha:.14});q.fillStyle='#3a434d';SK.rr(q,bx-12,by-12,24,24,4);q.fill();for(let i=0;i<7;i++)SK.chunk(q,bx-7+hsh(i*2.7+bx)*14,by-6+hsh(i*5.3+by)*12,2.4,hsh(i),k?'#b9c4cf':'#c87533')}
  FK.mod(q,x-24,y0+LIB.L-2,48,30,7,{seam:0,sha:.14});q.fillStyle='#3a434d';SK.rr(q,x-19,y0+LIB.L+3,38,20,4);q.fill();for(let i=0;i<9;i++)SK.chunk(q,x-14+hsh(i*3.1)*28,y0+LIB.L+7+hsh(i*1.3)*12,2.6,hsh(i*.7),SK.SCRAPC[i%5]);
  /* the gate: two posts and a bridge across the belt */
  FK.mod(q,x-36,y0+LIB.dG-15,20,30,6,{seam:0,sha:.22});FK.mod(q,x+16,y0+LIB.dG-15,20,30,6,{seam:0,sha:.22});
  for(const sx of[x-26,x+26]){FK.dome(q,sx,y0+LIB.dG-5,4.2,null);q.fillStyle=FPAL.t;q.fillRect(sx-6,y0+LIB.dG+7,12,2)}
  /* the bunker holds a little clean scrap */
  for(let i=0;i<26;i++)SK.chunk(q,x-34+hsh(i*3.3)*68,p.y-100+hsh(i*7.1)*20,2.6+hsh(i)*2,hsh(i*1.9),SK.SCRAPC[i%5])}));
 const p2=POS.y1;fBlit(fSpr('libS'+p2.x+'_'+p2.y,p2.x-100,p2.y-126,200,252,q=>{
  const gl=[['cu',-40,-50],['al',40,-50],['st',-40,50],['st',40,50]];for(const[k,dx,dy]of gl){const sx=p2.x+dx,sy=p2.y+dy;q.fillStyle='rgba(40,55,70,.18)';SK.circ(q,sx+3,sy+6,32);q.fill();
   const gr=q.createRadialGradient(sx-10,sy-12,4,sx,sy,32);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#d3dbe2');q.fillStyle=gr;SK.circ(q,sx,sy,32);q.fill();q.strokeStyle='rgba(120,138,156,.7)';q.lineWidth=1.2;SK.circ(q,sx,sy,32);q.stroke();
   FK.dome(q,sx,sy,9,null);q.strokeStyle=rgba(LIBC[k],.9);q.lineWidth=2.5;SK.circ(q,sx,sy,24);q.stroke()}}));
 /* the belt's moving pieces, picked ones gone */
 const nMax=floor(u/LIB.sp),nMin=Math.ceil((u-LIB.L)/LIB.sp);let flash=null;
 g.save();g.beginPath();g.rect(x-11,y0,22,LIB.L);g.clip();g.fillStyle='rgba(255,255,255,.08)';for(let k=0;k<LIB.L;k+=8)g.fillRect(x-11,y0+((k+u)%LIB.L),22,1);
 for(let n=nMin;n<=nMax;n++){const d=u-n*LIB.sp,kd=libKind(n);if(kd==='cu'&&d>LIB.dA||kd==='al'&&d>LIB.dB)continue;
  SK.chunk(g,x+(hsh(n*.7)-.5)*8,y0+d,3+hsh(n*2.3)*1.6,hsh(n),kd==='cu'?'#c87533':kd==='al'?'#b9c4cf':SK.SCRAPC[n%5]);if(Math.abs(d-LIB.dG)<4)flash={n,kd,d}}
 g.restore();
 /* the gate: a laser line across the belt, a flash on the piece, and the tag of what it found */
 const gy=y0+LIB.dG;FK.mod(g,x-18,gy-8,36,5,2,{seam:0,noSh:1});FK.strip(g,x-16,gy,x+16,gy,'#ff4a6a',flash&&!RM?1:.4,1.4);
 if(!RM){g.fillStyle=`rgba(255,74,106,${flash?.22:.08})`;g.beginPath();g.moveTo(x-26,gy-5);g.lineTo(x-14,gy-2);g.lineTo(x-14,gy+2);g.closePath();g.fill();g.beginPath();g.moveTo(x+26,gy-5);g.lineTo(x+14,gy-2);g.lineTo(x+14,gy+2);g.closePath();g.fill()}
 if(flash&&!RM){glowC(x,gy,22,'#ffffff',.9);glowC(x,gy,14,LIBC[flash.kd],.9);g.fillStyle='#ffffff';SK.circ(g,x,gy,2.4);g.fill()}
 {const n=floor((u-LIB.dG)/LIB.sp),kd=libKind(n),tx=x+50,ty=gy-6;g.fillStyle='rgba(20,40,60,.72)';SK.rr(g,tx-12,ty-6,24,12,3);g.fill();g.fillStyle=LIBC[kd];g.fillRect(tx-9,ty-2,6,4);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(tx-1,ty-2,8,1.2);g.fillRect(tx-1,ty+.8,5,1.2)}
 /* the robot arms: pick when their grade reaches them, swing to the bin, swing back */
 for(const[kd,dP,bx,by,bins]of[['cu',LIB.dA,x-48,p.y+62,[[x-80,p.y+30],[x-80,p.y+94]]],['al',LIB.dB,x+48,p.y+66,[[x+80,p.y+30],[x+80,p.y+94]]]]){
  const py=y0+dP,cyc=1.6*LIB.v;let tx=bx+(kd==='cu'?20:-20),ty=by-18,hold=null;
  for(let n=floor((u-dP)/LIB.sp);n>=floor((u-dP-cyc)/LIB.sp);n--){const d=u-n*LIB.sp;if(libKind(n)!==kd||d<dP||d>dP+cyc)continue;const ph=(d-dP)/cyc,b=bins[n&1];
   if(ph<.5){const k=ease(ph*2);tx=lerp(x,b[0],k);ty=lerp(py,b[1],k);hold=kd}else{const k=ease((ph-.5)*2);tx=lerp(b[0],x,k);ty=lerp(b[1],py-12,k)}break}
  if(!hold){for(let n=floor((u-dP)/LIB.sp)+1;n<=floor((u-dP+28)/LIB.sp);n++){if(libKind(n)!==kd)continue;const d=u-n*LIB.sp;if(d<dP-28)continue;const k=ease(clamp((d-(dP-28))/28,0,1));tx=lerp(tx,x,k);ty=lerp(ty,py,k);break}}
  futArm(bx,by,tx,ty,hold,LIBC[kd])}
 /* bin and silo lights */
 const lk=fpul(2,2);for(const[bx,by,k]of[[x-80,p.y+30,'cu'],[x-80,p.y+94,'cu'],[x+80,p.y+30,'al'],[x+80,p.y+94,'al']]){g.fillStyle=rgba(LIBC[k],.5+.4*lk);g.fillRect(bx-10,by+13,20,2)}
 for(const[k,dx,dy]of[['cu',-40,-50],['al',40,-50],['st',-40,50],['st',40,50]]){const f=.35+.45*hsh(dx+dy*3+lv('sort'));g.strokeStyle=rgba(LIBC[k],.85);g.lineWidth=3;g.beginPath();g.arc(p2.x+dx,p2.y+dy,28,-PI/2,-PI/2+TAU*f);g.stroke()}
 /* the yard's tonnes, above the bunker */
 const t=tf(yardT(SRCm.y0||s))+' t';txt(t,x,p.y-118,10,C.ui,800,'center',3);LOBS.push({x:x-26,y:p.y-125,w:52,h:14});return true}

/* ================= cranes → autonomous gantry robots ================= */
/* a slim white bridge with a cyan light strip, no cab: a sensor-domed trolley, a white gripper / magnet; same motion */
function futCrane(c){if(LOOK&&LK.futCrane&&!LKX.futCrane)return LK.futCrane(c);crnDraw(c);return true}/* drawn by 5m_cranes.js in its future style: white enclosed girders, robot trolley, no cab */

/* ================= people and vehicles ================= */
/* clean-suit operator: white overall with a band in the route colour, a white helmet with a dark visor; the player has a hovering
   assistant drone, some helpers carry a tablet. (18.12) Like the older eras he faces where he walks (front, back, side), swings
   his arms, has his own skin tone and small differences (helmet antenna, tablet or free hands, a power pack on the back); flat
   shading only (no gradient per frame). */
function futWorker(a,vest,helmet,cap){if(LOOK&&LK.futWorker&&!LKX.futWorker)return LK.futWorker(a,vest,helmet,cap);const x=a.x,y=a.y,bob=a.moving?Math.abs(Math.sin(a.walk))*2:0,sw=a.moving?Math.sin(a.walk)*4:0,me=a===P;
 const L=personLook(a),f=personFace(a),side=f==='l'||f==='r',dirx=f==='l'?-1:1,back=f==='u',carry=a.stack.length>0,band=me?FPAL.t:vest,bandL=me?FPAL.c:mix(vest,'#ffffff',.3);
 shadow(x,y+3,14,7,.22);
 /* legs: white suit, dark soles, a thin band at the knee */
 const lg=(ox,o)=>{g.fillStyle='#c9d2db';rr(x+ox,y-7+o,6,11,3);g.fill();g.fillStyle='#e4eaef';rr(x+ox+.6,y-7+o,3.4,8,1.7);g.fill();g.fillStyle=FPAL.d2;g.fillRect(x+ox,y+2.5+o,6,2);g.fillStyle=band;g.fillRect(x+ox,y-3+o,6,1)};
 if(side){lg(-3+sw*.5*dirx,0);lg(-3-sw*.5*dirx,0)}else{lg(-8,sw*.6);lg(2,-sw*.6)}
 const armY=y-14-bob,arm=ax=>(ay=>{g.fillStyle='#d3dbe2';circ(ax,ay,4);g.fill();g.fillStyle='#f2f5f8';circ(ax-.8,ay-.8,2.6);g.fill();g.fillStyle=band;g.fillRect(ax-3,ay+1.6,6,1.1);g.fillStyle=FPAL.d2;circ(ax,ay+3.4,2.4);g.fill()});
 const sa=carry?-4:sw*.6;
 if(side)arm(x-dirx*2+sw*.5*dirx)(armY);
 /* body: shadow side, white suit, a lit side */
 const bw=side?16:22,bx=x-bw/2,top=y-23-bob;
 g.fillStyle='#b7c2cc';rr(bx,top+2,bw,19,8);g.fill();g.fillStyle='#dfe6ec';rr(bx,top,bw,18,8);g.fill();g.fillStyle='#ffffff';rr(bx+(side&&dirx<0?bw*.35:1.5),top+1,bw*.6,15,7);g.fill();
 g.fillStyle=band;g.fillRect(bx,top+8,bw,2.6);g.fillStyle='rgba(40,55,70,.28)';g.fillRect(bx,top+10.6,bw,.8);
 if(back){/* a slim power pack with a status light */g.fillStyle=FPAL.pd;rr(x-6,top+2,12,12,3);g.fill();g.fillStyle=FPAL.e;g.fillRect(x-6,top+11,12,1.2);g.fillStyle=rgba(L.k%2?FPAL.g:FPAL.c,RM?.9:.6+.35*Math.sin(T*2.5+L.k));g.fillRect(x-3,top+4.5,6,1.6)}
 else if(side){g.fillStyle=bandL;g.fillRect(x+dirx*4-1,top+1,2,7)}
 else{g.fillStyle=bandL;g.fillRect(x-1.2,top+1,2.4,7);g.fillStyle=FPAL.pd;g.fillRect(x+3,top+12,4,3)}
 /* front arms */
 if(side)arm(x+dirx*2-sw*.5*dirx)(armY+(carry?-3:0));else if(carry){arm(x-9)(armY-4);arm(x+9)(armY-4)}else{arm(x-12)(armY+sa*.5);arm(x+12)(armY-sa*.5)}
 if(!me&&!carry&&!back&&L.k%3!==1){/* a tablet in the hand */const tx=side?x+dirx*7:x+14,ty=y-12-bob+(side?0:-sa*.5);g.save();g.translate(tx,ty);g.rotate(side?dirx*.2:-.35);g.fillStyle=FPAL.d;rr(-4,-5,8,10,1.5);g.fill();g.fillStyle=rgba(FPAL.c,RM?.8:.6+.3*Math.sin(T*3+x));g.fillRect(-3,-4,6,8);g.restore()}
 futHead(a,L,x,y-28-bob,f,band,me,0);
 const sway=-a.vx*.012,n=a.stack.length,sp=stackSp(n);
 for(let i=0;i<n;i++){const it=a.stack[i];if(it.age<0)continue;const s=1+max(0,.18-it.age)*3,ix=x+sway*i*(sp/7),iy=y-40-bob-i*sp;g.save();g.translate(ix,iy);g.scale(s,s);drawItem(it,0,0,1);g.restore()}
 if(me){/* the assistant drone: orbits slowly at the shoulder, a cyan eye, its shadow on the floor */
  const ang=RM?-.6:T*.9,dx=Math.cos(ang)*20,dy=Math.sin(ang)*7,hv=RM?0:Math.sin(T*3.1)*2,ddx=x+dx+(n?-14:0),ddy=y-50-bob+dy+hv-(n?min(n,8)*sp*.5:0);
  g.fillStyle='rgba(40,55,70,.16)';ell(x+dx,y+6+dy*.5,7,3);g.fill();
  g.strokeStyle='#9fb0bf';g.lineWidth=1.6;g.beginPath();g.moveTo(ddx-7,ddy-4);g.lineTo(ddx+7,ddy+4);g.moveTo(ddx+7,ddy-4);g.lineTo(ddx-7,ddy+4);g.stroke();
  for(const[p,q]of[[-7,-4],[7,-4],[-7,4],[7,4]]){g.fillStyle='rgba(200,225,240,.45)';ell(ddx+p,ddy+q,4.4,2);g.fill()}
  FK.dome(g,ddx,ddy,4.4,null);g.fillStyle=FPAL.c;circ(ddx+1.6,ddy+.6,1.4);g.fill();
  if(!RM&&a.moving){g.strokeStyle='rgba(79,216,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(ddx,ddy+2);g.lineTo(x,y-20-bob);g.stroke()}}
 if(cap&&n>=cap)txt(t_('MAKS'),x,y-48-n*sp-bob,10,C.hazard,800,'center',3);return true}
/* the clean-suit head: his own skin tone under a white helmet; a dark visor in front (wrapping round the side in profile, a cyan
   glint), the band colour on the crown, a status light on the back; every fourth one has a small antenna */
function futHead(a,L,x,hy,f,band,me,down){const side=f==='l'||f==='r',dirx=f==='l'?-1:1,back=f==='u';
 /* the face, or seen from behind the suit's white hood */g.fillStyle=back?'#e4eaef':L.skin;circ(x+(side?dirx*.8:0),hy,6.5);g.fill();g.fillStyle='rgba(0,0,0,.14)';circ(x+(side?-dirx*2:0),hy+2.2,5);g.fill();
 g.fillStyle='#c9d2db';g.beginPath();g.arc(x,hy-1.4,8.6,PI,0);g.fill();g.fillStyle=FPAL.w;g.beginPath();g.arc(x,hy-2,8.5,PI,0);g.fill();g.fillStyle='#ffffff';rr(x-5.5,hy-9.5,5,2.2,1.1);g.fill();
 g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=.8;g.beginPath();g.arc(x,hy-2,8.5,PI,0);g.stroke();
 if(back){g.fillStyle=rgba(FPAL.c,RM?.8:.55+.3*Math.sin(T*2+L.k));rr(x-4,hy-4.5,8,1.6,.8);g.fill()}
 else{const vy=hy-3+(down?.8:0);g.fillStyle='#1d2a36';if(side){rr(dirx>0?x-1:x-8.2,vy,9.2,4.5,2);g.fill();g.fillStyle=rgba(FPAL.c,.85);g.fillRect(x+dirx*4-1.5,vy+.8,3,1.2)}else{rr(x-7,vy,14,4.5,2);g.fill();g.fillStyle=rgba(FPAL.c,.85);g.fillRect(x-5,vy+.8,4,1.2);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+2,vy+2.4,3,.8)}}
 g.fillStyle=band;if(side)g.fillRect(x-dirx*3-2,hy-10.3,4,1.8);else g.fillRect(x-2,hy-10.3,4,1.8);
 if(!me&&L.k%4===2){g.strokeStyle=FPAL.e;g.lineWidth=1;g.beginPath();g.moveTo(x+(side?-dirx*5:5),hy-8);g.lineTo(x+(side?-dirx*7:7),hy-14);g.stroke();g.fillStyle=band;circ(x+(side?-dirx*7:7),hy-14,1.3);g.fill()}}
/* driverless transport: a sleek white pod with a light bar front and back */
function futAGV(h){if(LOOK&&LK.futAGV&&!LKX.futAGV)return LK.futAGV(h);const x=h.x,y=h.y,a=hyp(h.vx,h.vy)>8?Math.atan2(h.vy,h.vx):(h.ang||0),mv=hyp(h.vx,h.vy)>8;h.ang=a;
 shadow(x+2,y+5,22,8,.2);g.save();g.translate(x,y-4);g.rotate(a);
 for(const xx of[-13,13])for(const sd of[-1,1]){g.fillStyle='#5d6a76';SK.rr(g,xx-4,sd*11.4-1.6,8,3.2,1.2);g.fill();if(mv&&!RM){g.fillStyle='rgba(20,30,40,.5)';g.fillRect(xx+((T*40)%8+8)%8-4.4,sd*11.4-1.6,.8,3.2)}}/* (5m) wheels */
 FK.mod(g,-21,-11,42,22,9,{seam:0,noSh:1});g.fillStyle='#26303a';rr(-10,-6,20,12,4);g.fill();g.fillStyle='rgba(120,200,235,.35)';g.fillRect(-8,-4,7,8);
 g.lineCap='round';g.strokeStyle=rgba(FPAL.c,mv?.95:.55);g.lineWidth=2.4;g.beginPath();g.moveTo(19,-6);g.lineTo(19,6);g.stroke();g.strokeStyle=rgba(FPAL.r,mv?.85:.4);g.beginPath();g.moveTo(-19,-6);g.lineTo(-19,6);g.stroke();g.lineCap='butt';{const a2=RM?0:T*(mv?10:4);g.strokeStyle=rgba(FPAL.c,.9);g.lineWidth=1.2;g.beginPath();g.arc(12,0,3,a2,a2+PI*.8);g.stroke()}/* (5m) spinning lidar */
 g.restore();
 const n=min(h.stack.length,6);for(let i=0;i<n;i++)drawItem(h.stack[i],x,y-8-i*4,.75);return true}
/* an operator at a desk, facing it (and us): a white pod chair behind him, white suit with a band in his colour, hands on the
   desk, the visor down on the screens and a headset mic */
function futSeated(h,col){if(LOOK&&LK.futSeated&&!LKX.futSeated)return LK.futSeated(h,col);const x=h.x,y=h.y,L=personLook(h);shadow(x,y+5,10,5,.2);
 g.fillStyle=FPAL.pd;rr(x-8,y-22,16,22,7);g.fill();g.fillStyle=FPAL.w;rr(x-7,y-21,14,4,2);g.fill();g.fillStyle='#c9d2db';rr(x-9,y-1,18,7,3);g.fill();
 g.fillStyle='#d3dbe2';rr(x-7,y-1,6,7,2.5);g.fill();rr(x+1,y-1,6,7,2.5);g.fill();
 g.fillStyle='#b7c2cc';rr(x-8,y-10,16,13,6);g.fill();g.fillStyle='#e4eaef';rr(x-8,y-12,16,13,6);g.fill();g.fillStyle='#ffffff';rr(x-6.5,y-11,9,10,5);g.fill();
 g.fillStyle=col;g.fillRect(x-8,y-6,16,2.2);g.fillStyle='rgba(40,55,70,.28)';g.fillRect(x-8,y-3.8,16,.8);g.fillStyle=mix(col,'#ffffff',.3);g.fillRect(x-1,y-11,2,5);
 const tw=RM?0:Math.sin(T*6+(h.gi||0)*1.7);
 for(const s of[-1,1]){const hy=y+3-s*tw*.7;g.fillStyle='#c9d2db';rr(x+s*7.6-2.3,y-9,4.6,hy-(y-9),2.3);g.fill();g.fillStyle='#eef2f5';circ(x+s*8,y-8.5,3.1);g.fill();g.fillStyle=col;g.fillRect(x+s*7-2,hy-3.4,4,1);g.fillStyle=FPAL.d2;circ(x+s*7,hy,2.3);g.fill()}
 futHead(h,L,x,y-17,'d',col,0,1);
 g.strokeStyle=FPAL.d2;g.lineWidth=1.1;g.beginPath();g.moveTo(x-7.5,y-17);g.quadraticCurveTo(x-7,y-12,x-3,y-12.5);g.stroke();g.fillStyle=FPAL.c;circ(x-3,y-12.5,1.2);g.fill();return true}
/* a desk with holographic screens floating over it (same size, label and seats as the old desk) */
function futDesk(x,y,lab,on,arm,n){if(LOOK&&LK.futDesk&&!LKX.futDesk)return LK.futDesk(x,y,lab,on,arm,n);if(!inView(x,y,80))return true;const hw=max(19,((n||1)*SEAT+12)/2);shadow(x+2,y+9,hw+3,6,.18);
 FK.mod(g,x-hw,y-8,2*hw,18,5,{seam:0,noSh:1});g.fillStyle=on?FPAL.c:FPAL.t;g.fillRect(x-hw+4,y+7,2*hw-8,1.4);
 const gl=on?(RM?.8:.6+.25*Math.sin(T*3.1+x)):.3,ns=max(1,n||1);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;g.fillStyle=rgba(FPAL.c,.18+.3*gl);g.beginPath();g.moveTo(sx-9,y-6);g.lineTo(sx+7,y-6);g.lineTo(sx+9,y-17);g.lineTo(sx-7,y-17);g.closePath();g.fill();
  g.strokeStyle=rgba(FPAL.c,.5+.4*gl);g.lineWidth=.8;g.stroke();g.fillStyle=rgba('#ffffff',.5*gl);for(let k=0;k<3;k++)g.fillRect(sx-5+k*.6,y-14+k*3,8-k*2,.8);g.fillStyle=rgba(on?FPAL.g:'#9aa7b3',.8);g.fillRect(sx+3,y-15,3,2)}
 if(arm!=null){g.strokeStyle='#9fb0bf';g.lineWidth=2.5;g.lineCap='round';const a=-PI/2+arm*.9,ax=x+hw-5;g.beginPath();g.moveTo(ax,y-4);g.lineTo(ax+Math.cos(a)*12,y-4+Math.sin(a)*12);g.stroke();g.fillStyle=FPAL.c;circ(ax+Math.cos(a)*12,y-4+Math.sin(a)*12,2.6);g.fill();g.lineCap='butt'}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34});return true}
/* the control room: a glass room with a holographic plant mimic floating along its north wall */
function futCR(){if(LOOK&&LK.futCR&&!LKX.futCR)return LK.futCR();const b=CRB;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return true;
 g.fillStyle='rgba(225,240,248,.55)';rr(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0,12);g.fill();
 g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=4;rr(b.x0+1,b.y0+1,b.x1-b.x0-2,b.y1-b.y0-2,12);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=2.6;g.stroke();
 g.save();g.setLineDash([26,10]);g.strokeStyle='rgba(110,195,230,.7)';g.lineWidth=1.6;rr(b.x0+1,b.y0+1,b.x1-b.x0-2,b.y1-b.y0-2,12);g.stroke();g.restore();
 /* the screen wall (the solid along the north wall) with a hologram above it */
 const wx=b.x0+10,wy=b.y0,ww=b.x1-b.x0-20;FK.mod(g,wx,wy,ww,18,5,{seam:0,noSh:1});
 const hy=wy+2;g.fillStyle=rgba(FPAL.c,.14);g.fillRect(wx+4,hy,ww-8,13);
 g.strokeStyle=rgba(FPAL.c,.8);g.lineWidth=1;g.beginPath();g.moveTo(wx+8,hy+9);for(let i=0;i<=24;i++){const xx=wx+8+i*(ww-16)/24;g.lineTo(xx,hy+9-((i%6===2)?5:(i%6===3)?3:0)-1.5*Math.sin(i*.9+(RM?0:T*2)))}g.stroke();
 for(let i=0;i<6;i++){const xx=wx+14+i*(ww-28)/5,on=RM?.8:.5+.5*Math.sin(T*1.7+i);g.fillStyle=rgba(i===1?C.molten:i===3?FPAL.g:FPAL.c,.4+.5*on);circ(xx,hy+4,1.8);g.fill()}
 if(!RM){const sx=wx+4+((T*60)%(ww-8));g.fillStyle='rgba(255,255,255,.6)';g.fillRect(sx,hy,1.4,13)}
 const k=F.state==='tapping'?1:0;
 desk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||k>0,G.ctl==='furnace'?1:null,seatsAt('ovn'));
 desk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',G.crane==='ose'?1:null);
 if(B_('strang'))desk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 for(const d of ctlDesks()){if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(24,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+20)/2);g.strokeStyle=rgba(C.good,.9);g.lineWidth=2.5;rr(d.x-hw,d.y-14,2*hw,42,8);g.stroke()}}return true}
/* transfer cars: white self-driving pods on the guideway, light bars at both ends */
function futP5Cars(){if(LOOK&&LK.futP5Cars&&!LKX.futP5Cars)return LK.futP5Cars();const pl=era()>=10;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),[x,y,a]=tlPt(t.x,onA);if(!inView(x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring,mv=t.st==='go'||t.st==='back';g.save();g.translate(x,y);g.rotate(a);
  FK.mod(g,-56,-17,112,34,12,{seam:28,sha:.2});g.fillStyle='#2b333d';for(const xx of[-40,-24,24,40])for(const yy of[-19,15])SK.rr(g,xx-5,yy,10,4,2),g.fill();
  FK.strip(g,53,-11,53,11,mv?FPAL.c:FPAL.t,mv?1:.55,2);FK.strip(g,-53,-11,-53,11,mv?FPAL.r:FPAL.t,mv?.9:.5,2);
  if(pl){const n=Math.round(k*8);for(let s2=0;s2<2;s2++)for(let i=0;i<n;i++){const ox=s2?6:-46;g.fillStyle=i%2?'#c3ccd5':'#a9b3bd';g.fillRect(ox,-12-i*1.2,40,22);g.strokeStyle='rgba(60,75,90,.35)';g.lineWidth=1;g.strokeRect(ox,-12-i*1.2,40,22)}
   if(n){g.fillStyle=FPAL.t;g.fillRect(-28,-14-n*1.2,3,26);g.fillRect(24,-14-n*1.2,3,26)}}
  else{g.rotate(-a);SK.ladle(g,0,-4,24,T,{fill:k,eye:k>.1,rot:pour?.5:0});g.rotate(a)}
  g.restore();
  if(pour&&!pl)stream(x+14,y-14,696,684,.55);
  if(t.load>.5){const s2=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s2).width+8,vert=Math.abs(Math.sin(a))>.5,lx=vert?x:min(x,TL.A[2][0]-72),ly=vert?y-76:y-48;LBL.push({k:'tp'+t.i,x:lx-w/2,y:ly,w,h:15,pr:0,ax:lx,f:(qx,qy)=>txt(s2,qx+w/2,qy+7,10,pl?C.ui:C.moltenhi,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping){const[cx,cy]=tlPt(tc.x,true);if(!pl)stream(cx-16,TL.yF-4,cx,cy-8,.55)}return true}

/* ================= plants laid down, and the frames of the running plants ================= */
/* a plant laid down where it stands: sealed under a frosted white cover instead of a dark veil */
function futVeil(x0,y0,x1,y1,cx,cy){if(LOOK&&LK.futVeil&&!LKX.futVeil)return LK.futVeil(x0,y0,x1,y1,cx,cy);g.fillStyle='rgba(236,241,245,.8)';SK.rr(g,x0,y0,x1-x0,y1-y0,12);g.fill();g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=1.5;SK.rr(g,x0+.75,y0+.75,x1-x0-1.5,y1-y0-1.5,12);g.stroke();
 g.save();g.beginPath();SK.rr(g,x0,y0,x1-x0,y1-y0,12);g.clip();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=10;for(let s=x0-(y1-y0);s<x1;s+=60){g.beginPath();g.moveTo(s,y1);g.lineTo(s+(y1-y0),y0);g.stroke()}g.restore();
 FK.strip(g,x0+14,y0+6,x1-14,y0+6,FPAL.a,.45,1.2);/* (19.12) laid down: a steady standby light, no pulse */
 txt(t_('LAGT NED'),cx,cy,12,'#5b6b7a',800,'center');LOBS.push({x:cx-50,y:cy-10,w:100,h:20});return true}
/* mothballed plants on the reserve plots: the cold sprite under a frosted cover */
function futMB(){if(LOOK&&LK.futMB&&!LKX.futMB)return LK.futMB();for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const G2=mbGeo(u);if(!G2)continue;const z=G2.z;if(!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,260))continue;
  if(!MBC[u])continue;g.globalAlpha=.42;try{g.drawImage(MBC[u],z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}catch(e){}g.globalAlpha=1;
  g.fillStyle='rgba(236,241,245,.5)';SK.rr(g,z.x0+14,z.y0+40,z.x1-z.x0-28,z.y1-z.y0-54,12);g.fill();
  const r=MBU[u].kind==='sm'?118:132;g.fillStyle='rgba(236,241,245,.72)';SK.circ(g,G2.cx,G2.cy,r);g.fill();g.strokeStyle='rgba(120,138,156,.55)';g.lineWidth=1.5;SK.circ(g,G2.cx,G2.cy,r);g.stroke();
  FK.ring(g,G2.cx,G2.cy,r-8,FPAL.a,.4,null,1.5);
  txt(t_('LAGT NED'),G2.cx,G2.cy+(MBU[u].kind==='sm'?112:116),12,'#5b6b7a',800,'center');LOBS.push({x:G2.cx-50,y:G2.cy+104,w:100,h:22})}return true}
/* the running plants on the left plots get white walls with glass panes, a light strip and a status ring in a corner */
function futFrame(x0,y0,x1,y1,run,col){if(LOOK&&LK.futFrame&&!LKX.futFrame)return LK.futFrame(x0,y0,x1,y1,run,col);if(!inView((x0+x1)/2,(y0+y1)/2,max(x1-x0,y1-y0)/2+20))return;
 g.strokeStyle='rgba(120,138,156,.55)';g.lineWidth=7;SK.rr(g,x0,y0,x1-x0,y1-y0,14);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=5;g.stroke();
 g.save();g.setLineDash([30,12]);g.strokeStyle='rgba(110,195,230,.75)';g.lineWidth=2.6;SK.rr(g,x0,y0,x1-x0,y1-y0,14);g.stroke();g.restore();
 const k=fpul(x0,2);FK.strip(g,x0+16,y0+6,x1-16,y0+6,run?col:FPAL.a,run?.55+.35*k:.4,1.3);
 FK.ring(g,x1-14,y0+14,6,run?FPAL.g:FPAL.a,.6+.3*k,run&&!RM?T*3:null,1.6)}
/* a white bezel round a dark hall body: the dark becomes a tinted glass roof in a white frame */
function futBezel(x0,y0,x1,y1,r){if(LOOK&&LK.futBezel&&!LKX.futBezel)return LK.futBezel(x0,y0,x1,y1,r);if(!inView((x0+x1)/2,(y0+y1)/2,max(x1-x0,y1-y0)/2+20))return;g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=9;SK.rr(g,x0,y0,x1-x0,y1-y0,r);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=7;g.stroke();
 g.strokeStyle=rgba(FPAL.t,.7);g.lineWidth=1.2;SK.rr(g,x0+4,y0+4,x1-x0-8,y1-y0-8,max(2,r-4));g.stroke();
 g.save();SK.rr(g,x0,y0,x1-x0,y1-y0,r);g.clip();const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'rgba(170,225,250,.16)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(170,225,250,.1)');g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);g.restore()}
function futPlantsTop(){if(LOOK&&LK.futPlantsTop&&!LKX.futPlantsTop)return LK.futPlantsTop();const e=era();
 if(B_('moe')&&mbSt('moe')!=='gone'&&!mbOn('moe')){const m=P5G.moe;futFrame(m.yx0-14,m.hy0-14,m.hx1+14,m.hy1+14,MOE.rate>.01,'#f2b84b')}
 if(B_('pls')&&mbSt('pls')!=='gone'&&!mbOn('pls')){const q=P5G.pls;if(inView(q.R.x,q.R.y,q.R.r+20)){g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=9;SK.circ(g,q.R.x,q.R.y,q.R.r+3);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=7;g.stroke();FK.ring(g,q.R.x,q.R.y,q.R.r+12,PLS.rate>.01?'#d08cff':FPAL.t,.6,PLS.rate>.01&&!RM?T*1.3:null,1.6)}
  futFrame(q.silo.x-q.silo.r-24,q.cond.y0-30,q.cond.x1+22,q.R.y+q.R.r+18,PLS.rate>.01,'#d08cff')}
 if(B_('ew')){const w=P5G.ew;futFrame(w.leach.x-w.leach.r-16,w.hy0-14,w.hx1+14,w.hy1+14,EW.rate>.01,'#5cc8e8')}
 if(B_('h2')&&mbSt('dri')==='run'&&e>=8){const h=P4G.hall;futFrame(h.x0-10,h.y0-10,h.x1+10,h.y1+10,DRI.h2run>0||DRI.rate>.01,'#7ad7c2')}}

/* ================= the clean plant: drones, sweeper, no dust ================= */
/* inspection drones: white quads with cyan rotor rings, scanning the floor under them with a faint light cone */
function futDrones(){if(LOOK&&LK.futDrones&&!LKX.futDrones)return LK.futDrones();for(const d of DRONE){if(!inView(d.x,d.y,60))continue;const h=34,x=d.x,y=d.y-h+(RM?0:Math.sin(T*2.6+d.x)*1.5);
 g.fillStyle='rgba(40,55,70,.14)';ell(d.x,d.y+4,13,5.5);g.fill();
 if(!RM&&d.w>0){const ph=(T*1.2+d.x*.01)%1;g.fillStyle=`rgba(79,216,255,${.1*(1-ph)})`;g.beginPath();g.moveTo(x-3,y+4);g.lineTo(d.x-16,d.y+4);g.lineTo(d.x+16,d.y+4);g.closePath();g.fill();
  g.strokeStyle=`rgba(79,216,255,${.45*(1-ph)})`;g.lineWidth=1;ell(d.x,d.y+4,6+ph*16,(6+ph*16)*.42);g.stroke()}
 g.strokeStyle='#b9c4ce';g.lineWidth=2.6;g.beginPath();g.moveTo(x-11,y-11);g.lineTo(x+11,y+11);g.moveTo(x+11,y-11);g.lineTo(x-11,y+11);g.stroke();
 for(const[a,b]of[[-12,-12],[12,-12],[-12,12],[12,12]]){g.fillStyle='rgba(220,235,245,.5)';circ(x+a,y+b,7);g.fill();g.strokeStyle=rgba(FPAL.c,.7);g.lineWidth=1;circ(x+a,y+b,7);g.stroke()}
 FK.dome(g,x,y,6.5,null);g.fillStyle=(T*2+d.x)%1<.5?FPAL.c:FPAL.g;circ(x,y+1,2);g.fill()}return true}
/* the cleaning robot: a low white pod with soft rollers and a mist bar */
function futSweeper(){if(LOOK&&LK.futSweeper&&!LKX.futSweeper)return LK.futSweeper();const x=SWEEP.x,y=SWEEP.y;g.save();g.globalAlpha=SWEEP.fade;g.translate(x,y);g.rotate(SWEEP.a);
 g.fillStyle='rgba(40,55,70,.16)';SK.rr(g,-34,-16,66,40,14);g.fill();FK.mod(g,-34,-20,62,40,14,{seam:0,noSh:1});FK.dome(g,-14,0,7,FPAL.c);
 FK.strip(g,26,-16,26,16,FPAL.c,.9,2);for(const s of[-1,1]){g.fillStyle='#c9d2db';SK.rr(g,22,s*18-4,14,8,4);g.fill();g.save();g.translate(32,s*18);g.rotate((RM?0:T*12)*s);g.fillStyle='rgba(120,140,160,.25)';SK.circ(g,0,0,10);g.fill();g.strokeStyle='rgba(90,110,130,.7)';g.lineWidth=1;g.beginPath();for(let k=0;k<8;k++){const a=k*PI/4;g.moveTo(Math.cos(a)*3,Math.sin(a)*3);g.lineTo(Math.cos(a+.3)*10,Math.sin(a+.3)*10)}g.stroke();g.restore()}/* (5m) turning brushes */
 if(!RM){g.fillStyle='rgba(200,235,255,.4)';for(let k=0;k<6;k++){const ph=(T*3+k/6)%1;circ(40+ph*16,(hsh(k+floor(T*3))-.5)*36,2+ph*3);g.fill()}}
 g.restore();return true}
/* the future plants stay clean: the dust that is left fades away in a few minutes, and nothing new settles */
function futDustFade(dt){const k=Math.exp(-dt/90);for(const D of DU)for(let c=0;c<GN;c++)if(D[c]>0)D[c]*=k}

/* ================= the left plots inside (DRI, molten oxide electrolysis, plasma reactor, electrowinning) =================
   The same machines as drawDRI/drawMOE/drawPLS/drawEW (5_draw.js), redrawn in the white/teal/glass language: white halls with a
   glass roof strip, white cells and stacks with teal lamps, enclosed tube conveyors, white self-driving wagons. Status colours stay:
   hot metal glows, the plasma glows violet, the electrolyte is teal. Static halls are cached (fSpr); only lamps, flows, robots and
   the moving wagons are drawn per frame. Hooks: `if(FUT()&&futDRI())return;` etc. at the top of the old functions. */
/* light helpers for the generic SK parts in the future eras (hooked at the top of SK.pipe / SK.belt / SK.fan in 2_gfx.js) */
function futPipe(g,p,w,col,t,o){if(LOOK&&LK.futPipe&&!LKX.futPipe)return LK.futPipe(g,p,w,col,t,o);o=o||{};g.lineJoin='round';g.lineCap=o.cap||'round';const pp=()=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]))};
 g.save();g.translate(1.5,2.5);pp();g.strokeStyle='rgba(40,55,70,.14)';g.lineWidth=w+2;g.stroke();g.restore();
 pp();g.strokeStyle='rgba(110,128,146,.7)';g.lineWidth=w+1.6;g.stroke();pp();g.strokeStyle=mix(col,'#ffffff',.35);g.lineWidth=w;g.stroke();pp();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=max(.8,w*.28);g.stroke();
 if(o.flow){g.setLineDash(o.dash||[max(2,w*.8),max(5,w*2.2)]);g.lineDashOffset=RM?0:-(t*(o.speed||28));pp();g.strokeStyle=o.flow;g.lineWidth=max(1.2,w*.42);g.stroke();g.setLineDash([])}g.lineCap='butt';return true}
/* a conveyor becomes an enclosed white tube conveyor with a glass slot (the load shows through it) */
function futBelt(g,x1,y1,x2,y2,w,t,o){if(LOOK&&LK.futBelt&&!LKX.futBelt)return LK.futBelt(g,x1,y1,x2,y2,w,t,o);o=o||{};const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1);g.save();g.translate(x1,y1);g.rotate(a);
 g.fillStyle='rgba(40,55,70,.13)';g.fillRect(2,-w/2+3,L,w+4);
 if(o.trestle){g.fillStyle='#c3ccd5';for(let s=10;s<L-4;s+=44)g.fillRect(s,-w/2-5,3,w+10)}
 g.fillStyle='rgba(110,128,146,.75)';g.fillRect(0,-w/2-3,L,w+6);g.fillStyle='#f3f7f9';g.fillRect(0,-w/2-2,L,w+4);
 g.fillStyle='#b5dbec';g.fillRect(0,-w/2+1,L,w-2);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(0,-w/2+1,L,1.2);
 const off=RM?0:(t*(o.speed||16))%18;g.fillStyle='rgba(60,110,140,.22)';for(let s=-18+off;s<L;s+=18)g.fillRect(s,-w/2+1,1.4,w-2);
 if(o.items)o.items(g,L,w,t);g.fillStyle=rgba('#20b2a6',.7);g.fillRect(0,w/2+1.2,L,1);g.restore();return true}
function futFan(g,x,y,r,t,sp){if(LOOK&&LK.futFan&&!LKX.futFan)return LK.futFan(g,x,y,r,t,sp);g.fillStyle='#eef3f6';SK.circ(g,x,y,r);g.fill();g.strokeStyle='rgba(110,128,146,.8)';g.lineWidth=1.2;SK.circ(g,x,y,r);g.stroke();g.strokeStyle=rgba('#20b2a6',.6);g.lineWidth=1;SK.circ(g,x,y,r*.8);g.stroke();
 const a0=RM?0:t*(sp||6);g.fillStyle='#a9b6c2';for(let i=0;i<4;i++){g.save();g.translate(x,y);g.rotate(a0+i*PI/2);SK.ell(g,r*.45,0,r*.42,r*.16);g.fill();g.restore()}FK.dome(g,x,y,r*.2,null);return true}
/* a white vertical tank / silo (seen from above at the game's slant) with a teal band and a lit fill ring */
function fWTank(q,x,y,r,z,top){SK2.cyl(q,x,y,r,0,z,'#cfd8e0','#ffffff',0);const ty=y-z*OK;q.fillStyle=top||'#eef3f6';SK.circ(q,x,ty,r);q.fill();q.strokeStyle='rgba(110,128,146,.7)';q.lineWidth=1;SK.circ(q,x,ty,r);q.stroke();
 q.strokeStyle=rgba('#20b2a6',.55);q.lineWidth=1.4;SK.circ(q,x,ty,r*.78);q.stroke();return ty}
/* a white hall (big module) with a glass skylight strip along the top */
function fHall(q,x0,y0,x1,y1,col){FK.mod(q,x0,y0,x1-x0,y1-y0,12,{seam:0,sha:.14});q.fillStyle='#e3e9ee';SK.rr(q,x0+8,y0+8,x1-x0-16,y1-y0-16,8);q.fill();
 q.strokeStyle='rgba(120,138,156,.35)';q.lineWidth=1;SK.rr(q,x0+8.5,y0+8.5,x1-x0-17,y1-y0-17,8);q.stroke();FK.glass(q,x0+14,y0+3,x1-x0-28,4,2);
 q.strokeStyle=rgba(col,.55);q.lineWidth=1.2;SK.rr(q,x0+4,y0+4,x1-x0-8,y1-y0-8,9);q.stroke()}

/* ---- hydrogen DRI: pellet wagons, enclosed belt, electrolyser hall, H₂ spheres, white shaft furnace, vapour stack ---- */
function futDRI(){if(LOOK&&LK.futDRI&&!LKX.futDRI)return LK.futDRI();if(!B_('h2')||mbSt('dri')==='gone')return true;const P_=P4G,D=S.dri,on=DRI.rate>.01,run=DRI.heat,hr=DRI.h2run;
 if(inView(-1430,400,240)){const y=P_.rail,cyc=DRI.trainT%10,full=D.pel>=pelCap()-1,w=full?-1:floor(cyc/2.2),tipK=full?0:Math.sin(PI*clamp((cyc%2.2)/1.8,0,1));
  for(let i=0;i<4;i++){const x=-1560+i*84,tip=i===w?tipK:0,empty=i<w&&!full;g.save();g.translate(x,y-tip*12);FK.mod(g,-36,-14,72,28,7,{seam:0,sha:.14});g.fillStyle='#cdd6de';SK.rr(g,-31,-9,62,18,4);g.fill();
   if(!empty&&tip<.9)for(let q=0;q<10;q++){g.fillStyle=q%3?'#9a5644':'#7a4436';SK.circ(g,-27+(q%5)*13,-5+floor(q/5)*10-tip*4,4);g.fill()}
   g.fillStyle=FPAL.t;g.fillRect(-32,11,64,1.5);g.restore();
   if(tip>.2){SK.parts(8,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#9a5644':'#7a4436';SK.circ(g,x+(a-.5)*40,lerp(y+16,P_.pile.y-20,ff),3);g.fill()})}}
  FK.mod(g,-1290,y-16,60,32,9,{seam:0,sha:.16});FK.glass(g,-1262,y-11,24,22,4);FK.strip(g,-1286,y+12,-1266,y+12,FPAL.c,.8,1.4);
  {const k=clamp(D.pel/pelCap(),0,1),p=P_.pile,rx=26+110*Math.sqrt(k),ry=rx*.62;if(k>.01){SK.shadow(g,p.x+5,p.y+7,rx,ry,.14);const gr=g.createRadialGradient(p.x-rx*.3,p.y-ry*.4,2,p.x,p.y,rx);gr.addColorStop(0,'#b06a55');gr.addColorStop(.7,'#8a4c3d');gr.addColorStop(1,'#6a3a2f');g.fillStyle=gr;SK.ell(g,p.x,p.y,rx,ry);g.fill();
   const n=floor(40+120*k);for(let i=0;i<n;i++){const a=hsh(i*1.3)*TAU,r=Math.sqrt(hsh(i*2.7))*.92;g.fillStyle=i%3?'#b56a52':'#74402f';SK.circ(g,p.x+Math.cos(a)*r*rx,p.y+Math.sin(a)*r*ry,2.6);g.fill()}}
   /* a light ring marks the stockpile's footprint (a magnetic stacker under the roof) */FK.ring(g,p.x,p.y,max(30,rx+8),FPAL.t,.35,on&&!RM?T*.8:null,1.2)}
  FK.mod(g,-1306,388,34,34,7,{seam:0,sha:.14});FK.dome(g,-1289,405,6,on?FPAL.c:FPAL.t);const bk=clamp(DRI.rate/max(.01,shaftCap()),0,1);
  futBelt(g,P_.belt[0][0],P_.belt[0][1],P_.belt[1][0],P_.belt[1][1],12,T,{trestle:true,speed:12+40*bk,items:(g2,L,w2,tt)=>{if(bk<.02)return;const nn=floor(L/12);for(let i=0;i<nn;i++){const q=((RM?i/nn:tt*.1*(.5+bk)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#9a5644':'#7a4436';SK.circ(g2,q,(hsh(i)-.5)*w2*.5,2.4);g2.fill()}}})}
 /* electrolyser hall (cached), lamps live */
 const h=P_.hall,n=min(27,4+lv('elyz'));if(inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,240)){const W2=h.x1-h.x0;
  fBlit(fSpr('driH'+n,h.x0-6,h.y0-6,W2+16,h.y1-h.y0+18,q=>{fHall(q,h.x0,h.y0,h.x1,h.y1,'#7ad7c2');
   for(let r=0;r<3;r++){const y=h.y0+34+r*58;q.fillStyle=rgba(FPAL.t,.5);q.fillRect(h.x0+16,y+27,W2-32,2);
    for(let c=0;c<9;c++){const i=r*9+c,x=h.x0+22+c*34;if(i>=n){q.strokeStyle='rgba(110,125,140,.45)';q.setLineDash([3,3]);q.lineWidth=1;q.strokeRect(x,y,24,22);q.setLineDash([]);continue}
     FK.mod(q,x,y,24,22,4,{seam:0,sha:.12});q.fillStyle=rgba(FPAL.t,.45);for(let k=0;k<4;k++)q.fillRect(x+4,y+4+k*4.5,16,1.6)}}}));
  for(let i=0;i<n;i++){const r=floor(i/9),c=i%9,x=h.x0+22+c*34,y=h.y0+34+r*58,lamp=hr>.05&&(RM||hsh(i+floor(T*2))>.15);g.fillStyle=lamp?FPAL.g:'#c3ccd5';SK.circ(g,x+20,y+18,2.2);g.fill()}}
 SK.pipe(g,[[h.x1,140],[-1208,140],[-1208,236],[-1150,236],[-990,236]],5,'#cfd8e3',T,{flow:hr>.05?'#4fd8ff':null,speed:24});
 if(inView(-1170,170,120)){const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1);for(const t of P_.tank.slice(0,nTank())){SK.shadow(g,t.x+4,t.y+6,t.r+2,t.r*.8,.14);
   const gr=g.createRadialGradient(t.x-t.r*.35,t.y-t.r*.4,2,t.x,t.y,t.r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,'#e3eaef');gr.addColorStop(1,'#b9c5cf');g.fillStyle=gr;SK.circ(g,t.x,t.y,t.r);g.fill();
   g.strokeStyle=rgba(FPAL.c,.9);g.lineWidth=3;g.beginPath();g.arc(t.x,t.y,t.r+4,-PI/2,-PI/2+TAU*fk);g.stroke();g.fillStyle='rgba(40,60,80,.6)';g.font=`800 9px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('H₂',t.x,t.y)}
  if(lv('h2st')>=3){const c=P_.cav;g.save();g.setLineDash([6,5]);g.strokeStyle=rgba(FPAL.c,.65);g.lineWidth=2;SK.rr(g,c.x,c.y,c.w,c.h,14);g.stroke();g.restore();
   FK.dome(g,c.x+c.w-16,c.y+c.h/2,10,null);g.fillStyle=rgba(FPAL.c,.25+.5*fk);g.fillRect(c.x+10,c.y+c.h/2-3,(c.w-40)*fk,6)}}
 /* the shaft furnace: a white drum, a teal bustle ring, the hot core seen through the top port */
 const s=P_.shaft;if(inView(s.x,s.y,140)){const z=36;SK.shadow(g,s.x+8,s.y+10,s.R+10,s.R*.8,.14);const ty=fWTank(g,s.x,s.y,s.R,z);
  g.strokeStyle=FPAL.t;g.lineWidth=3;SK.circ(g,s.x,ty,s.R-6);g.stroke();
  const gr=g.createRadialGradient(s.x,ty,4,s.x,ty,s.R-10);gr.addColorStop(0,heat(.35+.5*run));gr.addColorStop(.7,heat(.2+.35*run));gr.addColorStop(1,'#c9d3db');g.fillStyle=run>.03?gr:'#d7e0e7';SK.circ(g,s.x,ty,s.R-11);g.fill();
  FK.mod(g,s.x-16,ty-16,32,32,8,{seam:0,sha:.12});for(let q=0;q<6;q++){g.fillStyle=q%2?'#9a5644':'#7a4436';SK.circ(g,s.x-8+(q%3)*8,ty-4+floor(q/3)*8,3);g.fill()}
  SK.pipe(g,[[s.x+30,ty-24],[P_.stack.x-12,P_.stack.y+18]],6,'#d5dde4',T)}
 const st=P_.stack;if(inView(st.x,st.y-60,120)){const top=fWTank(g,st.x,st.y,13,96,'#a9d3e6');
  const sk=on?1:.15;if(RM){g.fillStyle=`rgba(244,248,252,${.35*sk})`;SK.circ(g,st.x+10,top-26,16);g.fill()}else SK.parts(9,.45,77,T,(f,a,b)=>{g.fillStyle=`rgba(225,236,244,${(1-f)*.5*sk})`;SK.circ(g,st.x+f*36+(a-.5)*10,top-8-f*70,7+f*20);g.fill()})}
 const b=P_.bin;if(inView(b.x,b.y,100)){SK.pipe(g,[[s.x-30,s.y+30],[b.x+20,b.y-18]],8,'#d5dde4',T,{flow:on?'#c9774e':null,speed:18});
  const fk=clamp(D.bin/binCap(),0,1),ty=fWTank(g,b.x,b.y,b.r,40,mix('#eef3f6','#d6a487',fk*.7));g.strokeStyle=FPAL.a;g.lineWidth=3;g.beginPath();g.arc(b.x,ty,b.r+4,-PI/2,-PI/2+TAU*fk);g.stroke()}
 if(B_('pls')&&mbSt('pls')!=='gone'){const on9=era()===9&&PLS.rate>.01;SK.pipe(g,[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],5,'#cfd8e3',T,{flow:on9?'#4fd8ff':null,speed:26});
  SK.pipe(g,[[-1607,1580],[-1607,284],[-1596,284],[-1596,240],[P_.hall.x0,240]],4,'#8fc0ea',T,{flow:on9?'#ffffff':null,speed:22})}
 if(mbOn('dri')){mbVeil(h.x0-10,h.y0-14,-790,P_.yard.y1+8,-1180,330)}return true}

/* ---- era 8: molten oxide electrolysis – white rectifier yard, white cell hall, glowing cells, a white anode-change gantry ---- */
const FMOE={x:null};
function futMOE(){if(LOOK&&LK.futMOE&&!LKX.futMOE)return LK.futMOE();if(!B_('moe')||mbSt('moe')==='gone')return true;const m=P5G.moe;if(!inView((m.yx0+m.hx1)/2,(m.hy0+m.hy1)/2,460))return true;
 const run=era()===8,live=run?MOE.heat:0,mb=mbOn('moe'),n=nCell(),A=P5.an,flow=run&&MOE.rate>.01,W2=m.hx1-m.hx0,H2=m.hy1-m.hy0,bt=m.cy0-12,bb=m.cy1+8;
 fBlit(fSpr('moeH'+n,m.yx0-8,m.hy0-8,m.hx1-m.yx0+24,H2+24,q=>{
  /* transformers as white finned modules, the rectifier as a white cabinet with a glass front */
  for(const yy of[m.hy0+6,m.hy0+86]){FK.mod(q,m.yx0,yy,m.yx1-m.yx0,66,8,{seam:12});q.fillStyle=rgba(FPAL.t,.55);for(let k=0;k<7;k++)q.fillRect(m.yx0+5+k*10.5,yy+58,5,6);FK.dome(q,(m.yx0+m.yx1)/2,yy+24,7,null)}
  FK.mod(q,m.yx0,m.hy1-50,m.yx1-m.yx0,46,8,{seam:0});FK.glass(q,m.yx0+6,m.hy1-44,m.yx1-m.yx0-12,14,3);
  fHall(q,m.hx0,m.hy0,m.hx1,m.hy1,'#f2b84b');
  /* busbars along both walls (teal-sheathed), a riser to every cell */
  q.fillStyle='#d5dde4';q.fillRect(m.yx1-4,bt-3,m.hx1-m.yx1-12,6);q.fillRect(m.yx1-4,bb-3,m.hx1-m.yx1-12,6);q.fillStyle=rgba(FPAL.t,.8);q.fillRect(m.yx1-4,bt-.6,m.hx1-m.yx1-12,1.2);q.fillRect(m.yx1-4,bb-.6,m.hx1-m.yx1-12,1.2);
  for(let i=0;i<12;i++){const x0=m.hx0+12+m.pitch*i,w=m.pitch-10,cx=x0+w/2,y0=m.cy0,h=m.cy1-m.cy0;
   if(i>=n){q.save();q.setLineDash([4,4]);q.strokeStyle='rgba(110,125,140,.5)';q.lineWidth=1.5;SK.rr(q,x0,y0,w,h,6);q.stroke();q.restore();SK.line(q,cx-6,y0+h/2,cx+6,y0+h/2,'rgba(110,125,140,.5)',2);SK.line(q,cx,y0+h/2-6,cx,y0+h/2+6,'rgba(110,125,140,.5)',2);continue}
   q.fillStyle='#c3ccd5';q.fillRect(cx-2.5,bt,5,y0-bt);q.fillRect(cx-2.5,y0+h,5,bb-y0-h);
   FK.mod(q,x0,y0,w,h,7,{seam:0,sha:.12});q.fillStyle='#7b6a62';SK.rr(q,x0+5,y0+5,w-10,h-10,4);q.fill()}
  /* the launder along the south wall: a white trough with a glass cover */
  FK.mod(q,m.hx0+10,m.tapY-8,W2-14,16,6,{seam:0,noSh:1});FK.mod(q,m.hx1-4,m.tapY-8,P5G.A-12-m.hx1+4,16,6,{seam:0,noSh:1});
  for(const px of[m.hx1+30,m.hx1+80]){q.fillStyle='#c3ccd5';q.fillRect(px-3,m.tapY+7,6,10)}}));
 for(const yy of[m.hy0+6,m.hy0+86])FK.ring(g,(m.yx0+m.yx1)/2,yy+24,10,flow?FPAL.c:FPAL.t,.5,flow&&!RM?T*2:null,1.4);
 for(let q=0;q<6;q++){g.fillStyle=flow&&(RM||hsh(q+floor(T*3))>.2)?FPAL.g:'#c3ccd5';SK.circ(g,m.yx0+12+q*11,m.hy1-16,2.2);g.fill()}
 for(let i=0;i<n;i++){const x0=m.hx0+12+m.pitch*i,w=m.pitch-10,cx=x0+w/2,y0=m.cy0,h=m.cy1-m.cy0,chg=flow&&A.st==='change'&&A.i===i,on=live*(chg?.15:1);
  if(on>.05){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,heat(.35+.35*on));gr.addColorStop(.5,heat(.55+.35*on));gr.addColorStop(1,heat(.35+.35*on));g.fillStyle=gr;SK.rr(g,x0+6,y0+6,w-12,h-12,4);g.fill()}
  if(!chg){SK.box(g,cx-w*.2,y0+22,w*.4,h-44,'#f6f9fb','#8d9aa7',3);g.fillStyle=FPAL.t;g.fillRect(cx-1.5,y0+10,3,13)}
  if(flow&&on>.3&&!RM)SK.parts(4,.9,i*7.3,T,(f,a2,b2)=>{g.fillStyle=`rgba(210,240,255,${(1-f)*.8})`;SK.circ(g,cx+(a2-.5)*w*.5,y0+h*.7-f*h*.55,1.6+b2*1.6);g.fill()})}
 {const ly=m.tapY;g.fillStyle=flow?'#ff8a2a':'#a99287';g.fillRect(m.hx0+14,ly-2.5,W2-22,5);g.fillStyle=flow&&RJ.tapping?'#ff9a3d':'#a99287';g.fillRect(m.hx1,ly-2.5,P5G.A-16-m.hx1,5);
  if(flow){for(let i=0;i<n;i++){const cx=m.hx0+12+m.pitch*i+(m.pitch-10)/2;g.strokeStyle='rgba(255,154,61,.85)';g.lineWidth=2;g.setLineDash([3,3]);g.beginPath();g.moveTo(cx,m.cy1);g.lineTo(cx,ly-3);g.stroke();g.setLineDash([])}}}
 /* the anode-change gantry: a white bridge with a light strip */
 /* (19.12) anodes wear only under current: with the cells standing warm the gantry parks where it is, nothing is lifted */
 if(!mb){if(flow||FMOE.x==null)FMOE.x=run?A.x:m.hx0+60;const ax=FMOE.x,lift=flow&&A.st==='change'?Math.sin(PI*clamp(A.t/(4/(1+.4*lv('anode'))),0,1)):0,busy=flow&&A.st==='change';
  g.fillStyle='rgba(120,138,156,.6)';g.fillRect(ax-8,m.hy0+6,16,H2-12);g.fillStyle=FPAL.w;g.fillRect(ax-7,m.hy0+6,14,H2-12);FK.strip(g,ax,m.hy0+10,ax,m.hy1-10,FPAL.c,busy?.9:.4,1.2);
  FK.mod(g,ax-14,(m.cy0+m.cy1)/2-16,28,32,7,{seam:0,sha:.2});FK.dome(g,ax,(m.cy0+m.cy1)/2,5,busy?FPAL.c:FPAL.t);
  if(lift>.05){SK.box(g,ax-9,(m.cy0+m.cy1)/2-24-lift*10,18,48,'#f6f9fb','#8d9aa7',3)}}
 const o=m.o2;SK.pipe(g,[[m.hx1-10,m.hy0+16],[o.x,m.hy0+16],[o.x,o.y-o.r]],5,'#d9e6f2',T,{flow:flow?'#4fd8ff':null,speed:24});
 SK.pipe(g,[[o.x+o.r-4,o.y-6],[o.x+o.r+16,o.y-6],[o.x+o.r+16,ZN.moe.y0+12]],5,'#d9e6f2',T,{flow:flow?'#4fd8ff':null,speed:24});
 SK.loxTank(g,o.x,o.y,o.r);FK.mod(g,-940,1276,46,40,8,{seam:0,sha:.14});futFan(g,-917,1296,12,T*(flow?1:0),8);
 if(mb)mbVeil(m.yx0-10,m.hy0-10,m.hx1+60,m.hy1+12,(m.hx0+m.hx1)/2,(m.hy0+m.hy1)/2);return true}

/* ---- era 9: hydrogen plasma reactor – white silo, white reactor ring with the violet plasma, white condenser with fans ---- */
function futPLS(){if(LOOK&&LK.futPLS&&!LKX.futPLS)return LK.futPLS();if(!B_('pls')||mbSt('pls')==='gone')return true;const q=P5G.pls;if(!inView(-1220,1760,460))return true;
 const run=era()===9,live=run?PLS.heat:0,mb=mbOn('pls'),on=run&&PLS.rate>.01,hk=clamp(PLS.rate/max(.01,plsCap()),0,1);
 SK.pipe(g,[[-1600,1604],[-1600,1640],[-1300,1640],[-1300,q.R.y-q.R.r+18]],5,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:26});
 SK.pipe(g,[[q.cond.x0+20,q.cond.y0],[q.cond.x0+20,1614],[-1607,1614],[-1607,1580]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:22});
 const s=q.silo,ff=clamp(S.p5.fines/finesCap(),0,1),sty=fWTank(g,s.x,s.y,s.r,46,mix('#eef3f6','#c9a08a',ff*.8));
 g.strokeStyle=FPAL.a;g.lineWidth=3;g.beginPath();g.arc(s.x,sty,s.r+4,-PI/2,-PI/2+TAU*ff);g.stroke();
 SK.pipe(g,[[s.x+s.r-4,s.y+8],[q.R.x-q.R.r+10,s.y+8],[q.R.x-q.R.r+10,q.R.y-10]],6,'#d9cfc8',T,{flow:on?'#b5826a':null,speed:30});
 const R=q.R;SK.shadow(g,R.x+8,R.y+10,R.r+10,R.r*.8,.14);const ty=fWTank(g,R.x,R.y,R.r,26);
 g.fillStyle='#d7dfe6';SK.circ(g,R.x,ty,R.r-14);g.fill();g.strokeStyle='rgba(110,128,146,.5)';g.lineWidth=1;SK.circ(g,R.x,ty,R.r-14);g.stroke();
 const pk=on?live:0;/* (19.12) the arc burns only while it reduces; standing warm the hearth shows a dull ember, the torches are dark */
 if(pk>.05){const fl=RM?.85:.7+.3*Math.abs(Math.sin(T*17)),gr=g.createRadialGradient(R.x,ty,4,R.x,ty,R.r-16);gr.addColorStop(0,`rgba(250,244,255,${.95*pk*fl})`);gr.addColorStop(.35,`rgba(200,160,255,${.8*pk})`);gr.addColorStop(1,`rgba(150,110,220,${.3*pk})`);g.fillStyle=gr;SK.circ(g,R.x,ty,R.r-16);g.fill()}
 else if(live>.05){g.fillStyle=heat(.2+.25*live);SK.circ(g,R.x,ty,R.r*.45);g.fill()}
 const nt=nTorch();for(let i=0;i<nt;i++){const a=-PI/2+i*TAU/nt,tx=R.x+Math.cos(a)*(R.r-30),tyy=ty+Math.sin(a)*(R.r-30);SK.line(g,R.x+Math.cos(a)*(R.r+6),ty+Math.sin(a)*(R.r+6),tx,tyy,'#b9c4ce',5);SK.line(g,R.x+Math.cos(a)*(R.r+6),ty+Math.sin(a)*(R.r+6),tx,tyy,'#f3f7f9',3);
  g.fillStyle='#ffffff';SK.circ(g,tx,tyy,6);g.fill();g.strokeStyle='rgba(110,128,146,.8)';g.lineWidth=1;SK.circ(g,tx,tyy,6);g.stroke();g.fillStyle=pk>.1?`rgba(210,170,255,${.6+.4*pk})`:'#c9b8e6';SK.circ(g,tx,tyy,3);g.fill()}
 FK.dome(g,R.x,ty,10,pk>.1?'#d08cff':null);
 const tpy=q.tapY;FK.mod(g,R.x+R.r-8,tpy-7,P5G.A-12-(R.x+R.r-8),14,6,{seam:0,noSh:1});g.fillStyle=on&&RJ.tapping?'#ff9a3d':'#a99287';g.fillRect(R.x+R.r-4,tpy-2.5,P5G.A-16-(R.x+R.r-4),5);
 const c=q.cond;SK.pipe(g,[[R.x+R.r*.6,ty-R.r*.5],[c.x0+50,ty-R.r*.5],[c.x0+50,c.y1]],8,'#d5dde4',T,{flow:on?'rgba(255,255,255,.9)':null,speed:30});
 FK.mod(g,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,10,{seam:0});futFan(g,c.x0+30,c.y0+40,16,T*(on?1:0),9);futFan(g,c.x0+76,c.y0+40,16,T*(on?1:0),9);
 const st=q.stack,top=fWTank(g,st.x,st.y,12,70,'#a9d3e6');
 {const sk=on?hk:.12;if(RM){g.fillStyle=`rgba(225,236,244,${.35*sk})`;SK.circ(g,st.x+10,top-22,14);g.fill()}else SK.parts(8,.5,91,T,(f,a2)=>{g.fillStyle=`rgba(225,236,244,${(1-f)*.5*sk})`;SK.circ(g,st.x+f*30+(a2-.5)*8,top-6-f*56,6+f*16);g.fill()})}
 if(mb)mbVeil(s.x-s.r-14,c.y0-24,c.x1+14,R.y+R.r+14,R.x,R.y+R.r+2);return true}

/* ---- era 10+: low-temperature electrowinning – white dissolution tank, white rectifier, a white tank house with teal baths ---- */
function futEW(){if(LOOK&&LK.futEW&&!LKX.futEW)return LK.futEW();if(!B_('ew'))return true;const w=P5G.ew;if(!inView(-1220,2160,460))return true;
 const run=era()>=10,live=run?EW.heat:0,hvOn=run&&EW.harv>.01/* (19.12) the robots lift plates only while they harvest */,n=nTankE(),cf=clamp(S.p5.cath/max(1,cathCap()),0,1),hv=P5.hv,W2=w.hx1-w.hx0,tw=(W2-50)/4,th=58;
 const l=w.leach,lt=fWTank(g,l.x,l.y,l.r,24);g.fillStyle=live>.05?'#5fd0c6':'#a9ddd8';SK.circ(g,l.x,lt,l.r-7);g.fill();
 g.save();g.translate(l.x,lt);g.rotate(RM?0:T*2*(EW.rate>.01?live:0));g.fillStyle='#ffffff';g.fillRect(-l.r+12,-2,2*l.r-24,4);g.restore();FK.dome(g,l.x,lt,5,null);
 SK.pipe(g,[[l.x+l.r,l.y],[w.hx0+10,l.y]],5,'#a9e0da',T,{flow:live>.1?'#ffffff':null,speed:20});
 const r=w.rect;
 fBlit(fSpr('ewH'+n,r.x0-8,w.hy0-8,w.hx1-r.x0+24,w.hy1-w.hy0+24,q=>{
  FK.mod(q,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,9,{seam:0});FK.glass(q,r.x0+8,r.y0+26,r.x1-r.x0-16,r.y1-r.y0-34,4);
  q.fillStyle='#d5dde4';q.fillRect(r.x1-2,r.y0+30,w.hx0-r.x1+12,6);q.fillStyle=rgba(FPAL.t,.8);q.fillRect(r.x1-2,r.y0+32.4,w.hx0-r.x1+12,1.2);
  fHall(q,w.hx0,w.hy0,w.hx1,w.hy1,'#5cc8e8');
  for(let i=0;i<12;i++){const row=floor(i/4),col=i%4,x0=w.hx0+14+col*(tw+8),y0=w.hy0+16+row*(th+18);
   if(i>=n){q.save();q.setLineDash([4,4]);q.strokeStyle='rgba(110,125,140,.5)';q.lineWidth=1.5;SK.rr(q,x0,y0,tw,th,6);q.stroke();q.restore();continue}
   FK.mod(q,x0,y0,tw,th,7,{seam:0,sha:.12});q.fillStyle=rgba(FPAL.t,.7);q.fillRect(x0+3,y0-2,tw-6,2)}}));
 for(let q=0;q<6;q++){g.fillStyle=EW.rate>.01&&live>.1&&(RM||hsh(q+floor(T*3))>.2)?FPAL.g:'#c3ccd5';SK.circ(g,r.x0+14+q*13,r.y0+14,2.2);g.fill()}
 for(let i=0;i<n;i++){const row=floor(i/4),col=i%4,x0=w.hx0+14+col*(tw+8),y0=w.hy0+16+row*(th+18);
  g.fillStyle=live>.05?'#5fd0c6':'#a9ddd8';SK.rr(g,x0+5,y0+5,tw-10,th-10,4);g.fill();
  const lifted=hvOn&&hv.row===row&&hv.t<.6;for(let k=0;k<9;k++){const px=x0+10+k*(tw-20)/8,th2=1.6+2.6*cf;if(lifted&&k%2===0)continue;g.fillStyle=k%2?'#e9eef2':'#b9c4ce';g.fillRect(px-th2/2,y0+8,th2,th-16)}
  if(EW.rate>.01&&live>.3&&!RM)SK.parts(2,.6,i*5.1,T,(f,a2)=>{g.fillStyle=`rgba(240,255,252,${(1-f)*.7})`;SK.circ(g,x0+10+a2*(tw-20),y0+th-10-f*(th-20),1.4);g.fill()})}
 /* harvest gantry: a white bridge with a light strip, a sensor trolley lifting the plates */
 {const gy=w.hy0+16+hv.row*(th+18)+th/2,gx=run?lerp(w.hx0+60,w.hx1-40,(hv.row+hv.t)%1):w.hx0+60,busy=hvOn&&hv.t<.6;
  g.fillStyle='rgba(120,138,156,.6)';g.fillRect(w.hx0+8,gy-8,W2-16,16);g.fillStyle=FPAL.w;g.fillRect(w.hx0+8,gy-7,W2-16,14);FK.strip(g,w.hx0+12,gy,w.hx1-12,gy,FPAL.c,busy?.85:.4,1.2);
  FK.mod(g,gx-14,gy-18,28,36,7,{seam:0,sha:.2});FK.dome(g,gx,gy,5,busy?FPAL.c:FPAL.t);if(busy){for(let k=0;k<4;k++){g.fillStyle='#e9eef2';g.fillRect(gx-10+k*6,gy-24,3,40);g.strokeStyle='rgba(110,128,146,.6)';g.lineWidth=.6;g.strokeRect(gx-10+k*6,gy-24,3,40)}}}
 const sk=w.stack,sf=clamp(S.rj.hearth/hearthCap(),0,1);FK.mod(g,sk.x-25,sk.y-30,50,60,8,{seam:0,sha:.16});const ns=Math.round(sf*12);for(let i=0;i<ns;i++){g.fillStyle=i%2?'#d5dde4':'#b9c4ce';g.fillRect(sk.x-18,sk.y+18-i*3,36,3)}
 futBelt(g,sk.x+25,w.fill,P5G.A-20,w.fill,12,T,{speed:RJ.tapping?40:0,items:(g2,L,w3,tt)=>{if(!RJ.tapping)return;for(let i=0;i<3;i++){const p=((RM?i/3:tt*.6+i/3)%1)*L;g2.fillStyle='#d5dde4';g2.fillRect(p-6,-w3*.35,12,w3*.7);g2.strokeStyle='rgba(110,128,146,.7)';g2.lineWidth=.8;g2.strokeRect(p-6,-w3*.35,12,w3*.7)}}});return true}

/* ================= white ladles, ingot moulds, robot arms, roller tables (shared parts in the future eras) ================= */
/* a ladle: white insulated jacket with a teal band, white trunnions, a sensor pod instead of the slide-gate box; hot steel as before */
function futLadleSK(g,x,y,r,t,o){if(LOOK&&LK.futLadleSK&&!LKX.futLadleSK)return LK.futLadleSK(g,x,y,r,t,o);o=o||{};SK.shadow(g,x+r*.14,y+r*.22,r*1.08,r*.98,.16);g.save();g.translate(x,y);g.rotate(o.rot||0);
 g.fillStyle='#e6ecf0';g.fillRect(-r*1.2,-r*.13,r*.26,r*.26);g.fillRect(r*.94,-r*.13,r*.26,r*.26);g.fillStyle='#20b2a6';g.fillRect(-r*1.2,-r*.05,r*.1,r*.1);g.fillRect(r*1.1,-r*.05,r*.1,r*.1);
 const gr=g.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#cfd8e0');g.fillStyle=gr;SK.circ(g,0,0,r);g.fill();g.strokeStyle='rgba(110,128,146,.8)';g.lineWidth=1.2;SK.circ(g,0,0,r);g.stroke();
 g.strokeStyle=rgba('#20b2a6',.75);g.lineWidth=1.6;SK.circ(g,0,0,r*.93);g.stroke();
 g.fillStyle='#9b857a';SK.circ(g,0,0,r*.84);g.fill();
 SK.box(g,r*.5,r*.5,r*.32,r*.22,'#f6f9fb','#8d9aa7',2);g.fillStyle='#4fd8ff';g.fillRect(r*.56,r*.57,r*.08,r*.08);
 const f=o.fill==null?1:o.fill;
 if(o.lid){g.fillStyle='#f3f7f9';SK.circ(g,0,0,r*.82);g.fill();g.strokeStyle=rgba('#20b2a6',.6);g.lineWidth=1.5;SK.circ(g,0,0,r*.6);g.stroke();FK.dome(g,0,0,r*.18,null)}
 else if(f>.02){const gr2=g.createRadialGradient(-r*.2,-r*.2,r*.05,0,0,r*.76);gr2.addColorStop(0,mix('#8a5a40','#ffe39a',f));gr2.addColorStop(.6,mix('#6a4a3a','#ff8a20',f));gr2.addColorStop(1,mix('#5a4438','#b8400e',f));g.fillStyle=gr2;SK.circ(g,0,0,r*.76);g.fill();
  for(let i=0;i<8;i++){const a=i*.8+(RM?0:t*.12),rr2=r*(.25+.4*hsh(i+2));g.fillStyle=`rgba(120,96,80,${.45*f})`;SK.ell(g,Math.cos(a)*rr2,Math.sin(a)*rr2,r*.17,r*.09,a);g.fill()}
  if(o.eye!==false){const p=RM?.7:.6+.4*Math.sin(t*3.2);const g3=g.createRadialGradient(r*.22,-r*.12,0,r*.22,-r*.12,r*.24*p);g3.addColorStop(0,'rgba(255,250,220,.95)');g3.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=g3;SK.circ(g,r*.22,-r*.12,r*.26);g.fill()}}
 else{g.fillStyle='#8a7468';SK.circ(g,0,0,r*.76);g.fill();g.strokeStyle='rgba(190,160,140,.6)';g.lineWidth=1;for(let k=1;k<4;k++){SK.circ(g,0,0,r*.19*k);g.stroke()}}
 g.restore();return true}
/* an ingot mould: white ceramic-jacketed, a teal hot-top ring; the steel glows inside */
function futMould(g,x,y,S,fill,hot,o){if(LOOK&&LK.futMould&&!LKX.futMould)return LK.futMould(g,x,y,S,fill,hot,o);o=o||{};SK.shadow(g,x+3,y+4,S*1.05,S*.95,.16);SK.box(g,x-S,y-S,S*2,S*2,'#f3f7f9','#7d8a95',3);
 if(o.top!==false){g.strokeStyle=rgba('#20b2a6',.75);g.lineWidth=1.4;g.strokeRect(x-S*.7,y-S*.7,S*1.4,S*1.4)}
 const iw=S*.95;g.fillStyle='#8a7468';g.fillRect(x-iw/2,y-iw/2,iw,iw);
 if(fill>0){const q=iw*(.35+.65*fill);g.fillStyle=heat(clamp(hot,0,1)*.95);g.globalAlpha=.35+.65*fill;g.fillRect(x-q/2,y-q/2,q,q);g.globalAlpha=1}return true}
/* a robot arm: white links with grey joints and a teal ring at the base */
function futRobotArm(x,y,a1,a2,L1_,L2_,col,tool,on){if(LOOK&&LK.futRobotArm&&!LKX.futRobotArm)return LK.futRobotArm(x,y,a1,a2,L1_,L2_,col,tool,on);SK.shadow(g,x+3,y+4,12,10,.14);g.fillStyle='#d5dde4';circ(x,y,11);g.fill();g.fillStyle='#ffffff';circ(x,y,8);g.fill();g.strokeStyle=rgba('#20b2a6',.8);g.lineWidth=1.4;circ(x,y,9.5);g.stroke();
 const ex=x+Math.cos(a1)*L1_,ey=y+Math.sin(a1)*L1_,tx=ex+Math.cos(a1+a2)*L2_,ty=ey+Math.sin(a1+a2)*L2_;g.lineCap='round';
 SK.line(g,x,y,ex,ey,'#9aa7b3',8);SK.line(g,x,y,ex,ey,'#f6f9fb',5.5);SK.line(g,ex,ey,tx,ty,'#9aa7b3',6);SK.line(g,ex,ey,tx,ty,'#ffffff',3.8);g.lineCap='butt';
 g.fillStyle='#c3ccd5';circ(ex,ey,4.2);g.fill();g.fillStyle=on?'#4fd8ff':'#20b2a6';circ(ex,ey,2);g.fill();
 if(tool==='weld'){g.fillStyle='#8d9aa7';circ(tx,ty,3.4);g.fill();if(on){g.fillStyle=`rgba(220,250,255,${RM?.8:.55+.45*Math.random()})`;circ(tx+Math.cos(a1+a2)*4,ty+Math.sin(a1+a2)*4,3);g.fill()}}
 else if(tool==='grind'){g.fillStyle='#b9c4ce';circ(tx,ty,4);g.fill();g.strokeStyle='#ffffff';g.lineWidth=1;circ(tx,ty,4);g.stroke()}
 else{g.fillStyle='#8d9aa7';g.fillRect(tx-3,ty-3,6,6);g.fillStyle='#e9eef2';g.fillRect(tx-4,ty-1,8,2)}
 return[tx,ty]}
/* the ingot casting (teeming) plate: a white platform, pale runner channels that glow while the steel runs, a white trumpet */
function futPit(){if(LOOK&&LK.futPit&&!LKX.futPit)return LK.futPit();const p=POS.pit;if(!inView(p.x,p.y,200))return true;const PW_=240,PH=168,x0=p.x-PW_/2,y0=p.y-PH/2;
 fBlit(fSpr('pitP',x0-6,y0-6,PW_+16,PH+18,q=>{FK.mod(q,x0,y0,PW_,PH,12,{seam:22});q.strokeStyle=rgba(FPAL.t,.5);q.lineWidth=1.2;SK.rr(q,x0+6,y0+6,PW_-12,PH-12,8);q.stroke()}));
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),solidK=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0;
 const hotK=st==='pour'?1:st==='solid'?1-solidK*.5:st==='strip'?.5-.3*min(1,PIT.t/pt.strip):0,lift=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 for(let i=0;i<n;i++){const m=MOULD[i];g.lineCap='round';g.strokeStyle='#b9c4ce';g.lineWidth=7;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+m[0],p.y+m[1]);g.stroke();g.strokeStyle='#e9eef2';g.lineWidth=4.5;g.stroke();
  if(pour||hotK>0){g.strokeStyle=heat(pour?.9*min(1,f*3):hotK*.8);g.lineWidth=3.2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+m[0]*(pour?min(1,f*3):1),p.y+m[1]*(pour?min(1,f*3):1));g.stroke()}g.lineCap='butt'}
 g.fillStyle='#ffffff';circ(p.x,p.y,13);g.fill();g.strokeStyle='rgba(110,128,146,.8)';g.lineWidth=1;circ(p.x,p.y,13);g.stroke();g.strokeStyle=FPAL.t;g.lineWidth=1.6;circ(p.x,p.y,9.5);g.stroke();g.fillStyle=pour?heat(.95):'#8a7468';circ(p.x,p.y,5.5);g.fill();
 for(let i=0;i<MOULD.length&&i<slotsMax();i++){const m=MOULD[i],mx=p.x+m[0],my=p.y+m[1];
  if(i<n){if(lift>0){SK.ingot(g,mx,my,11,hotK*.9);g.globalAlpha=1-lift*.9}SK.mould(g,mx,my-lift*30,17,st==='pour'?f:st==='idle'||st==='prep'?0:1,hotK);g.globalAlpha=1;
   if(st==='solid')SK.parts(4,1.8,i*9+3,T,(ff,a,b)=>{g.fillStyle=`rgba(255,${200+50*a|0},120,${(1-ff)*.9})`;SK.circ(g,mx+(a-.5)*14,my+(b-.5)*14,.8+1.2*(1-ff));g.fill()})}
  else if(i<n+S.kok.slots)SK.mould(g,mx,my,17,0,0);
  else{g.strokeStyle='rgba(110,125,140,.5)';g.setLineDash([3,3]);g.lineWidth=1.5;g.strokeRect(mx-15,my-15,30,30);g.setLineDash([])}}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y0+PH+12,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y0+PH+20,60,4);g.fillStyle=FPAL.c;g.fillRect(p.x-30,y0+PH+20,60*k,4)}
 if(st==='strip'){const k=lift;g.fillStyle='rgba(120,138,156,.7)';g.fillRect(x0-10,y0-21-k*30,PW_+20,12);g.fillStyle=FPAL.w;g.fillRect(x0-10,y0-20-k*30,PW_+20,10);FK.strip(g,x0-6,y0-15-k*30,x0+PW_+6,y0-15-k*30,FPAL.c,.9,1.4)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y0+PH+12,11,C.danger,800,'center',3);return true}
/* the mould store and the hot-mould rack: white racks with a glass top strip */
function futKok(){if(LOOK&&LK.futKok&&!LKX.futKok)return LK.futKok();const p=POS.koklag;if(inView(p.x,p.y,90)){FK.mod(g,p.x-60,p.y-30,120,64,9,{seam:0,sha:.16});FK.glass(g,p.x-54,p.y-27,108,4,2);const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  for(let i=0;i<nr;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y-16+floor(i/6)*18,7.5,0,0,{top:false});
  for(let i=0;i<nc;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y+20,7.5,.8,clamp(cool[i]/coolT(),0,1)*.7,{top:false});
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);for(let i=0;i<n;i++)SK.mould(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*16,7.5,.8,.75,{top:false});labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.molten)}return true}

/* ================= the reveal: era 7 → 8 (2040), the first time the future look is seen in a save =================
   A short light sweep across the screen (2.3 s): ahead of it the old plant is still dimmed, behind it the bright works appear,
   a cyan scan line with a soft white halo leads it. Screen space, a few fills per frame, nothing cached. It waits until the era card
   is closed, plays once per save (S.futRev) and is skipped by any tap; with reduced motion it is not played. Hook: one call at the end
   of draw() (5_draw.js). */
const FREV={t0:-1,D:2.3};
function futReveal(){if(!FUTOK||!FUT()||END.on||G.mode!=='play')return;
 if(S.futRev!==1){if(ecT>0||G.modal||G.mapOn)return;S.futRev=1;if(!RM)FREV.t0=T}
 if(FREV.t0<0)return;const p=(T-FREV.t0)/FREV.D;if(p>=1||p<0){FREV.t0=-1;return}
 const W=cssW,H=cssH,e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,sx=lerp(-.25*W,1.25*W,e),fade=p>.85?(1-p)/.15:1;
 ctx.save();
 /* the old, dim plant ahead of the line */
 ctx.fillStyle=`rgba(18,22,28,${.4*fade})`;ctx.fillRect(max(0,sx),0,W-max(0,sx),H);
 /* the white halo behind the line, brightest at the line */
 const hw=W*.32,gr=ctx.createLinearGradient(sx-hw,0,sx,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.75,`rgba(235,250,255,${.28*fade})`);gr.addColorStop(1,`rgba(255,255,255,${.6*fade})`);
 ctx.fillStyle=gr;ctx.fillRect(sx-hw,0,hw,H);
 /* faint scan grid that the sweep leaves behind */
 ctx.strokeStyle=`rgba(79,216,255,${.22*fade})`;ctx.lineWidth=1;ctx.beginPath();for(let y=(T*40)%24;y<H;y+=24){ctx.moveTo(max(0,sx-hw*1.4),y);ctx.lineTo(sx,y)}ctx.stroke();
 /* the leading scan line */
 ctx.fillStyle=`rgba(79,216,255,${.35*fade})`;ctx.fillRect(sx-7,0,14,H);ctx.fillStyle=`rgba(200,250,255,${.95*fade})`;ctx.fillRect(sx-1.5,0,3,H);
 for(let i=0;i<14;i++){const y=hsh(i*3.7)*H,r=1.2+2.2*hsh(i*1.9),dx=(hsh(i*5.3)-.5)*24;ctx.fillStyle=`rgba(255,255,255,${.85*fade*hsh(i+floor(T*12))})`;SK.circ(ctx,sx+dx,y,r);ctx.fill()}
 ctx.restore()}
document.addEventListener('pointerdown',()=>{if(FREV.t0>=0)FREV.t0=-1},true);

FUTOK=1;if(FUT())try{bakeFloor()}catch(e){}
