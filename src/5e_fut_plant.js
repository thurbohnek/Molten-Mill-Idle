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
  q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1;q.beginPath();q.moveTo(x+r,y+1.6);q.lineTo(x+w-r,y+1.6);q.stroke()},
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
function futFloor(f,oy){if(!FUTOK)return;FPV++;for(const k in FPC)FPC[k].v=-1;FK.tiles(f,WX0,oy,WW,oy+(oy?WH-oy:WH))}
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
function futFloorTop(f){if(!FUTOK)return;
 /* the old ironworks' ore bay, ore-train track and cast-house pits are gone: clean floor again */
 if(!rjGone()){const z=ZN.rj;for(const[x0,y0,x1,y1]of[[POS.ore.x-100,POS.ore.y-126,POS.ore.x+100,POS.ore.y+126],[WXL0+10,POS.oreTrainY-22,WXL0+652,POS.oreTrainY+22],[-238,588,-34,662],[POS.skip.x-56,POS.skip.y-50,POS.skip.x+56,POS.skip.y+50]]){
  const a=max(x0,z.x0+10),b=min(x1,z.x1-10);if(b>a){FK.tiles(f,a,y0,b,y1);f.fillStyle='rgba(90,105,120,.07)';f.fillRect(a,y0,b-a,y1-y0)}}}
 /* scrap bays: white sorting floor with a teal edge */
 for(const p of[POS.y0,POS.y1]){FK.tiles(f,p.x-101,p.y-127,p.x+101,p.y+127);f.fillStyle=rgba(ZN.skrap.col,.07);f.fillRect(p.x-101,p.y-127,202,254);FK.plinth(f,p.x-92,p.y-118,184,236,12)}
 /* crane rails: light steel with a cyan running line */
 const crl=(c,a,b)=>{for(const y of[c.y0-a,c.y1+b]){f.fillStyle='#b4c0cb';f.fillRect(c.x0-6,y,c.x1-c.x0+12,6);f.fillStyle='rgba(60,205,240,.7)';f.fillRect(c.x0-6,y+2.4,c.x1-c.x0+12,1.2)}};
 crl(CRN.skrap,8,2);crl(CRN.ose,10,4);if(B_('vv')&&(lv('magkran')||AUTO()))crl(CRN.mag,6,2);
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
 if(B_('h2')&&mbSt('dri')!=='gone'){const Y=P4G.yard;FK.plinth(f,Y.x0,Y.y0+40,Y.x1-Y.x0,Y.y1-Y.y0-40,10);FK.guide(f,WX0+10,P4G.rail,-1270,P4G.rail)}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;FK.plinth(f,E.x0-110,E.y0-30,E.x1-E.x0+150,E.trafo.y+E.trafo.h+16-(E.y0-30),14)}
 if(B_('moe')&&mbSt('moe')!=='gone'){const m=P5G.moe;FK.plinth(f,m.yx0-14,m.hy0-14,m.hx1-m.yx0+28,m.hy1-m.hy0+28,12)}
 if(B_('pls')&&mbSt('pls')!=='gone'){const q=P5G.pls;f.fillStyle='rgba(255,255,255,.55)';SK.circ(f,q.R.x,q.R.y,q.R.r+30);f.fill();f.strokeStyle='rgba(32,178,166,.45)';f.lineWidth=1.5;SK.circ(f,q.R.x,q.R.y,q.R.r+29);f.stroke();FK.plinth(f,q.cond.x0-12,q.cond.y0-12,q.cond.x1-q.cond.x0+24,q.cond.y1-q.cond.y0+24,10)}
 if(B_('ew')){const w=P5G.ew;FK.plinth(f,w.hx0-14,w.hy0-14,w.hx1-w.hx0+28,w.hy1-w.hy0+28,12)}
 /* the world edge: a white wall with a cyan line */
 const wall=(x,y,w,h)=>{f.fillStyle='#e9eef2';f.fillRect(x,y,w,h);f.fillStyle='rgba(120,138,156,.6)';if(w>h){f.fillRect(x,y+h-1,w,1)}else f.fillRect(x+w-1,y,1,h)};
 wall(WXL,0,WW-WXL,10);wall(WXL,0,10,WH);f.fillStyle='rgba(60,205,240,.7)';f.fillRect(WXL+10,8,WW-WXL-10,1.4);f.fillRect(WXL+8,10,1.4,WH-20)}

/* ================= the old ironworks, sealed: white capsules over the closed furnace and its supply plants ================= */
/* the capsules sit exactly on the solids the old plant left (so nothing is walked through and nothing blocks unseen) */
function futRJ(){const el=rjEra();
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
/* the induction holding / induction furnace in an enclosed white module, the bath seen through the open crucible */
function futIndF(){const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),hot=clamp(.25+.75*fk,0,1),R=56,on=F.arc>0||fk>.02;
 /* the feeder from the transfer line: a white enclosed chute with a window that shows what runs in it */
 {const ax=694,ay=688,bx=x-58,by=y-26,flow=ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring);
  g.save();g.translate(ax,ay);const a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);g.rotate(a);FK.mod(g,-4,-12,L+8,24,8,{seam:18,sha:.12});
  g.fillStyle='#26303a';SK.rr(g,2,-6,L-4,12,5);g.fill();
  if(ind){const n=floor(L/12),sh=RM?0:(T*40)%12;for(let i=0;i<n;i++){if(S.hm<1||hsh(i*1.7)>clamp(S.hm/hmCap()*3,0,1))continue;g.fillStyle=i%2?'#c9d1d9':'#a9b3bd';g.fillRect((i*12+(flow?sh:0))%(L-10)+3,-4,8,8)}}
  else if(flow){const gr=g.createLinearGradient(0,0,L,0);gr.addColorStop(0,'#ffb030');gr.addColorStop(1,'#ff7a1a');g.fillStyle=gr;SK.rr(g,3,-3.5,L-6,7,3);g.fill()}
  FK.strip(g,6,-10,L-6,-10,flow?FPAL.c:FPAL.t,flow?.9:.45,1.2);g.restore()}
 g.save();g.translate(x,y);g.rotate(F.tilt*.25);
 /* the housing: white panels, teal yoke pads on the four sides, a light strip on the front */
 FK.mod(g,-R-20,-R-18,2*R+40,2*R+36,22,{seam:0,sha:.2});
 g.strokeStyle='rgba(120,138,156,.35)';g.lineWidth=1;SK.rr(g,-R-12,-R-10,2*R+24,2*R+20,16);g.stroke();
 for(const[a,b,w,h]of[[-R-20,-14,8,28],[R+12,-14,8,28],[-14,-R-18,28,8],[-14,R+10,28,8]]){g.fillStyle=FPAL.t;SK.rr(g,a,b,w,h,3);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(a+1,b+1,w-2,1.5)}
 FK.strip(g,-R+4,R+13,R-4,R+13,on?FPAL.c:FPAL.t,on?.9:.5,1.6);
 /* the crucible mouth: dark rim, teal coil ring, the bath */
 g.fillStyle=FPAL.d;SK.circ(g,0,0,R+2);g.fill();
 const ck=ind&&F.arc>0?F.arc:0;g.save();g.setLineDash([5,3]);g.lineDashOffset=RM?0:-T*14*ck;g.lineWidth=4;g.strokeStyle=mix('#1fa39a','#9ff6ff',.2+.6*ck*(RM?.6:.6+.4*Math.sin(T*9)));SK.circ(g,0,0,R-3);g.stroke();g.restore();
 g.fillStyle='#4a3a34';SK.circ(g,0,0,R-8);g.fill();
 const gr=g.createRadialGradient(-10,-8,4,0,0,R-12);gr.addColorStop(0,heat(.45+.5*hot));gr.addColorStop(.7,heat(.25+.45*hot));gr.addColorStop(1,heat(.1+.2*hot));g.fillStyle=fk>.02?gr:'#3a2a24';SK.circ(g,0,0,R-12);g.fill();
 if(ind&&F.solid>.5){const n=min(9,1+floor(F.solid/fcap()*14));for(let i=0;i<n;i++){const a=i*2.1+.4,r=(R-24)*Math.sqrt(hsh(i*3.1));g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r*.8);g.rotate(a);g.fillStyle=mix('#a9b3bd','#ff9a3d',.35);g.fillRect(-9,-3,18,6);g.restore()}}
 /* the spout east toward the ladle car */
 g.fillStyle=FPAL.w;g.beginPath();g.moveTo(R-2,-11);g.lineTo(R+24,-5);g.lineTo(R+24,5);g.lineTo(R-2,11);g.closePath();g.fill();g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1;g.stroke();
 g.fillStyle=fk>.02?heat(.3+.4*hot):'#2a2220';g.fillRect(R,-3,24,6);
 /* the lid, swung aside: a white disc with a sensor dome */
 g.fillStyle='rgba(40,55,70,.18)';SK.circ(g,-R+7,-R*.62+6,24);g.fill();FK.mod(g,-R-20,-R*.62-24,48,48,24,{seam:0,noSh:1});FK.dome(g,-R+4,-R*.62,8,on?FPAL.c:FPAL.t);
 g.restore();
 /* the status ring round the module (turns while it heats) */
 FK.ring(g,x,y,R+40,on?FPAL.c:FPAL.t,on?.55:.3,on&&!RM?T*1.6:null,2);return true}
/* the ladle furnace: a white roof with teal rings, cyan-collared electrodes, white alloy hoppers and wire feeders */
function futLF(){const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),R=44;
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
function futLadleCar(){const x=CAR.x,y=POS.tap.y,mv=Math.abs(CAR.v)>4,rot=CAR.rot/7,on=mv&&(RM||Math.sin(T*14)>0);
 if(inView(POS.rail.w1,y,60))for(const wy of[y-36,y+36]){const wx=POS.rail.w1+6;g.fillStyle=FPAL.w;SK.circ(g,wx,wy,5);g.fill();g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1;SK.circ(g,wx,wy,5);g.stroke();g.fillStyle=on?'#ff4a2a':'#c9d1d9';SK.circ(g,wx,wy,3);g.fill()}
 if(!inView(x,y,90))return true;
 g.strokeStyle='#7d8a97';g.lineWidth=2;g.beginPath();g.moveTo(POS.rail.x0+12,y+18);g.lineTo(x-38,y+18);g.stroke();
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const wx=x+a*31,wy=y+b*20;g.fillStyle='#2b333d';SK.rr(g,wx-8,wy-4.5,16,9,3);g.fill();const c=Math.cos(rot);g.strokeStyle='#9fb0bf';g.lineWidth=1.4;g.beginPath();g.moveTo(wx-6*c,wy-3);g.lineTo(wx-6*c,wy+3);g.stroke()}
 FK.mod(g,x-42,y-17,84,34,8,{seam:0,sha:.22});
 FK.strip(g,x-39,y-12,x-39,y+12,FPAL.c,mv?1:.6,2);FK.strip(g,x+39,y-12,x+39,y+12,mv?FPAL.r:FPAL.t,mv?1:.6,2);
 const lift=CAR.lift||0;g.fillStyle='#dfe6ec';SK.circ(g,x,y,22);g.fill();g.strokeStyle=mix(FPAL.t,FPAL.c,lift);g.lineWidth=2.5;SK.circ(g,x,y,19+2*lift);g.stroke();
 FK.dome(g,x+34,y-12,3.6,on?FPAL.c:null);if(on&&!RM){g.fillStyle='rgba(79,216,255,.28)';SK.circ(g,x+34,y-12,8);g.fill()}return true}
/* supply strip: power converter, cooling skid and argon store as white modules – on the solids the old supply plants left */
function futSupply(){const any=lv('kull')||lv('o2')||lv('kalk');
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
function futArm(bx,by,tx,ty,hold,col){const L1=28,L2=28,[a1,ex,ey]=libIK(bx,by,tx,ty,L1,L2);
 g.fillStyle='rgba(40,55,70,.18)';SK.circ(g,bx+2,by+4,12);g.fill();FK.mod(g,bx-11,by-11,22,22,11,{seam:0,noSh:1});
 g.lineCap='round';g.strokeStyle='rgba(120,138,156,.8)';g.lineWidth=8;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.lineTo(tx,ty);g.stroke();
 g.strokeStyle=FPAL.w;g.lineWidth=6;g.stroke();g.strokeStyle=FPAL.t;g.lineWidth=1.4;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.stroke();g.lineCap='butt';
 g.fillStyle=FPAL.t;SK.circ(g,bx,by,4);g.fill();g.fillStyle=FPAL.d2;SK.circ(g,ex,ey,3.4);g.fill();g.fillStyle='#e8eef3';SK.circ(g,ex,ey,1.6);g.fill();
 g.fillStyle=FPAL.d;SK.circ(g,tx,ty,4);g.fill();if(hold){SK.chunk(g,tx,ty+1,3.4,.3,hold==='cu'?'#c87533':'#b9c4cf')}g.fillStyle=col;SK.circ(g,tx,ty-4.5,1.6);g.fill()}
function futYard(s){if(LIB.fr===G.drawN)return true;LIB.fr=G.drawN;const p=POS.y0,x=p.x,y0=p.y-60,u=RM?0:T*LIB.v;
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
function futCrane(c){const d=c.d,x=c.x,y=c.y;if(!inView(x,(d.y0+d.y1)/2,(d.y1-d.y0)/2+40))return true;const man=G.crane===c.id,busy=c.state&&c.state!=='idle';
 g.fillStyle='rgba(40,55,70,.08)';g.fillRect(x-6,d.y0,16,d.y1-d.y0);
 const big=c.id==='skrap'&&CS(),hl=1-c.h,my=y+6+10*hl,mr=c.id==='ose'?10:big?13+3*c.h:9+2.5*c.h;
 if(c.id!=='ose'){g.fillStyle='rgba(40,55,70,.16)';SK.circ(g,x+3+5*c.h,my+4+6*c.h,mr*1.05);g.fill();SK.line(g,x-3,y,x-3,my,'#7d8a97',1.1);SK.line(g,x+3,y,x+3,my,'#7d8a97',1.1);
  if(c.load>0||(c.pay&&c.pay.length)){for(let i=0;i<10;i++){const a=i/10*TAU,rr2=mr*(.8+.35*hsh(i));if(c.id==='mag')SK.billetBar(g,x-14,my-6+i%3*6,28,4,.1);else if(c.id==='malm'){g.fillStyle=i%2?'#6b3d33':'#4a3a36';SK.circ(g,x+Math.cos(a)*rr2,my+Math.sin(a)*rr2,3);g.fill()}else SK.chunk(g,x+Math.cos(a)*rr2,my+Math.sin(a)*rr2,2.5+hsh(i*2)*2.5,hsh(i),SK.SCRAPC[i%4])}}
  const gr=g.createRadialGradient(x-mr*.4,my-mr*.4,1,x,my,mr);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#cbd4dc');g.fillStyle=gr;SK.circ(g,x,my,mr);g.fill();
  g.strokeStyle=c.load>0?FPAL.c:FPAL.t;g.lineWidth=1.8;SK.circ(g,x,my,mr-1);g.stroke();g.fillStyle=FPAL.d2;SK.circ(g,x,my,mr*.36);g.fill();
  if(c.load>0&&!RM){g.strokeStyle=`rgba(79,216,255,${.35+.25*Math.sin(T*9)})`;g.lineWidth=2;SK.circ(g,x,my,mr+3);g.stroke()}}
 /* end carriages on the rails */
 for(const ey of[d.y0-12,d.y1+1]){FK.mod(g,x-15,ey,30,11,4,{seam:0,sha:.12});g.fillStyle=busy?FPAL.c:FPAL.t;g.fillRect(x-9,ey+4.5,18,2)}
 /* the bridge: one slim white girder pair with a light strip that runs while it travels */
 g.fillStyle='rgba(120,138,156,.6)';g.fillRect(x-8,d.y0-2,16,d.y1-d.y0+4);g.fillStyle=man?'#fff6d0':FPAL.w;g.fillRect(x-7,d.y0-2,14,d.y1-d.y0+4);
 g.fillStyle='rgba(120,138,156,.25)';for(let yy=d.y0+8;yy<d.y1;yy+=40)g.fillRect(x-7,yy,14,1);
 FK.strip(g,x,d.y0+2,x,d.y1-2,man?C.hazard:FPAL.c,busy||man?.85:.4,1.2);
 if(busy&&!RM){const L=d.y1-d.y0,ph=(T*180)%L;g.fillStyle='rgba(255,255,255,.95)';g.fillRect(x-1,d.y0+ph,2,16)}
 /* the trolley: a rounded white body, a sensor dome, LED corners; a lidar ring on the floor while it moves */
 FK.mod(g,x-13,y-11,26,20,6,{seam:0,sha:.25});FK.dome(g,x,y-1,5.5,busy?FPAL.c:FPAL.t);
 for(const[a,b]of[[-10,-8],[10,-8],[-10,6],[10,6]]){g.fillStyle=busy?FPAL.c:'#9fe9e1';g.fillRect(x+a-1,y+b-1,2,2)}
 if(busy&&!RM){const ph=(T*1.4)%1;g.strokeStyle=`rgba(79,216,255,${.4*(1-ph)})`;g.lineWidth=1.2;SK.circ(g,x,my+2,10+ph*26);g.stroke()}
 if(man){g.strokeStyle=C.hazard;g.lineWidth=2;g.setLineDash([5,4]);g.lineDashOffset=-T*20;SK.circ(g,x,y,34);g.stroke();g.setLineDash([]);const j=c.job;if(j){const t=c.state==='toPick'||c.state==='idle'?j.from:j.to;if(t){g.strokeStyle='rgba(245,197,24,.8)';g.lineWidth=2;SK.circ(g,t.x,t.y,26+Math.sin(T*6)*3);g.stroke()}}}
 return true}

/* ================= people and vehicles ================= */
/* clean-suit operator: white overall with a band in the route colour, a white helmet with a dark visor; the player has a hovering
   assistant drone, helpers carry a tablet */
function futWorker(a,vest,helmet,cap){const x=a.x,y=a.y,bob=a.moving?Math.abs(Math.sin(a.walk))*2:0,sw=a.moving?Math.sin(a.walk)*4:0,me=a===P;
 shadow(x,y+3,14,7,.22);
 g.fillStyle='#c9d2db';rr(x-8,y-6+sw*.6,6,11,3);g.fill();rr(x+2,y-6-sw*.6,6,11,3);g.fill();g.fillStyle=FPAL.d2;g.fillRect(x-8,y+3+sw*.6,6,2);g.fillRect(x+2,y+3-sw*.6,6,2);
 g.fillStyle='#b7c2cc';rr(x-11,y-21-bob,22,19,8);g.fill();
 const gr=g.createLinearGradient(x-11,0,x+11,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#dde4ea');g.fillStyle=gr;rr(x-11,y-23-bob,22,18,8);g.fill();
 g.fillStyle=me?FPAL.t:vest;g.fillRect(x-11,y-15-bob,22,2.6);g.fillStyle=me?FPAL.c:mix(vest,'#ffffff',.3);g.fillRect(x-1.2,y-22-bob,2.4,7);
 g.fillStyle='#e9eef2';circ(x-12,y-14-bob+sw*.3,4);g.fill();circ(x+12,y-14-bob-sw*.3,4);g.fill();
 if(!me&&!a.stack.length){/* a tablet in the right hand */g.save();g.translate(x+14,y-12-bob-sw*.3);g.rotate(-.35);g.fillStyle=FPAL.d;rr(-4,-5,8,10,1.5);g.fill();g.fillStyle=rgba(FPAL.c,RM?.8:.6+.3*Math.sin(T*3+x));g.fillRect(-3,-4,6,8);g.restore()}
 g.fillStyle=C.skin;circ(x,y-28-bob,6.5);g.fill();
 g.fillStyle=FPAL.w;g.beginPath();g.arc(x,y-30-bob,8.5,PI,0);g.fill();g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=.8;g.stroke();
 g.fillStyle='#1d2a36';rr(x-7,y-31-bob,14,4.5,2);g.fill();g.fillStyle=rgba(FPAL.c,.85);g.fillRect(x-5,y-30.2-bob,4,1.2);
 g.fillStyle=me?FPAL.c:vest;g.fillRect(x-2,y-38-bob,4,1.8);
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
/* driverless transport: a sleek white pod with a light bar front and back */
function futAGV(h){const x=h.x,y=h.y,a=hyp(h.vx,h.vy)>8?Math.atan2(h.vy,h.vx):(h.ang||0),mv=hyp(h.vx,h.vy)>8;h.ang=a;
 shadow(x+2,y+5,22,8,.2);g.save();g.translate(x,y-4);g.rotate(a);
 FK.mod(g,-21,-11,42,22,9,{seam:0,noSh:1});g.fillStyle='#26303a';rr(-10,-6,20,12,4);g.fill();g.fillStyle='rgba(120,200,235,.35)';g.fillRect(-8,-4,7,8);
 g.lineCap='round';g.strokeStyle=rgba(FPAL.c,mv?.95:.55);g.lineWidth=2.4;g.beginPath();g.moveTo(19,-6);g.lineTo(19,6);g.stroke();g.strokeStyle=rgba(FPAL.r,mv?.85:.4);g.beginPath();g.moveTo(-19,-6);g.lineTo(-19,6);g.stroke();g.lineCap='butt';
 g.restore();
 const n=min(h.stack.length,6);for(let i=0;i<n;i++)drawItem(h.stack[i],x,y-8-i*4,.75);return true}
/* an operator at a desk, from behind: white suit, a band in his colour, a headset */
function futSeated(h,col){const x=h.x,y=h.y;shadow(x,y+5,10,5,.2);
 g.fillStyle='#c9d2db';rr(x-9,y-4,18,12,5);g.fill();g.fillStyle=FPAL.w;rr(x-8,y-10,16,13,6);g.fill();g.fillStyle=col;g.fillRect(x-8,y-5,16,2);
 const tw=RM?0:Math.sin(T*6+h.gi*1.7);g.fillStyle='#e9eef2';rr(x-10,y-3+tw*.6,5,6,2);g.fill();rr(x+5,y-3-tw*.6,5,6,2);g.fill();
 g.fillStyle='#4a3a30';circ(x,y-11,5);g.fill();g.strokeStyle=FPAL.d2;g.lineWidth=1.3;g.beginPath();g.arc(x,y-11,5.6,PI*1.1,PI*1.9);g.stroke();g.fillStyle=FPAL.c;circ(x-5,y-10,1.4);g.fill();return true}
/* a desk with holographic screens floating over it (same size, label and seats as the old desk) */
function futDesk(x,y,lab,on,arm,n){if(!inView(x,y,80))return true;const hw=max(19,((n||1)*SEAT+12)/2);shadow(x+2,y+9,hw+3,6,.18);
 FK.mod(g,x-hw,y-8,2*hw,18,5,{seam:0,noSh:1});g.fillStyle=on?FPAL.c:FPAL.t;g.fillRect(x-hw+4,y+7,2*hw-8,1.4);
 const gl=on?(RM?.8:.6+.25*Math.sin(T*3.1+x)):.3,ns=max(1,n||1);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;g.fillStyle=rgba(FPAL.c,.18+.3*gl);g.beginPath();g.moveTo(sx-9,y-6);g.lineTo(sx+7,y-6);g.lineTo(sx+9,y-17);g.lineTo(sx-7,y-17);g.closePath();g.fill();
  g.strokeStyle=rgba(FPAL.c,.5+.4*gl);g.lineWidth=.8;g.stroke();g.fillStyle=rgba('#ffffff',.5*gl);for(let k=0;k<3;k++)g.fillRect(sx-5+k*.6,y-14+k*3,8-k*2,.8);g.fillStyle=rgba(on?FPAL.g:'#9aa7b3',.8);g.fillRect(sx+3,y-15,3,2)}
 if(arm!=null){g.strokeStyle='#9fb0bf';g.lineWidth=2.5;g.lineCap='round';const a=-PI/2+arm*.9,ax=x+hw-5;g.beginPath();g.moveTo(ax,y-4);g.lineTo(ax+Math.cos(a)*12,y-4+Math.sin(a)*12);g.stroke();g.fillStyle=FPAL.c;circ(ax+Math.cos(a)*12,y-4+Math.sin(a)*12,2.6);g.fill();g.lineCap='butt'}
 txt(lab,x,y+17,7.5,C.uidim,800,'center',2);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34});return true}
/* the control room: a glass room with a holographic plant mimic floating along its north wall */
function futCR(){const b=CRB;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return true;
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
function futP5Cars(){const pl=era()>=10;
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
function futVeil(x0,y0,x1,y1,cx,cy){g.fillStyle='rgba(236,241,245,.8)';SK.rr(g,x0,y0,x1-x0,y1-y0,12);g.fill();g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=1.5;SK.rr(g,x0+.75,y0+.75,x1-x0-1.5,y1-y0-1.5,12);g.stroke();
 g.save();g.beginPath();SK.rr(g,x0,y0,x1-x0,y1-y0,12);g.clip();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=10;for(let s=x0-(y1-y0);s<x1;s+=60){g.beginPath();g.moveTo(s,y1);g.lineTo(s+(y1-y0),y0);g.stroke()}g.restore();
 FK.strip(g,x0+14,y0+6,x1-14,y0+6,FPAL.a,.35+.25*fpul(x0,1.2),1.2);
 txt(t_('LAGT NED'),cx,cy,12,'#5b6b7a',800,'center');LOBS.push({x:cx-50,y:cy-10,w:100,h:20});return true}
/* mothballed plants on the reserve plots: the cold sprite under a frosted cover */
function futMB(){for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const G2=mbGeo(u);if(!G2)continue;const z=G2.z;if(!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,260))continue;
  if(!MBC[u])continue;try{g.drawImage(MBC[u],z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}catch(e){}
  const r=MBU[u].kind==='sm'?118:132;g.fillStyle='rgba(236,241,245,.72)';SK.circ(g,G2.cx,G2.cy,r);g.fill();g.strokeStyle='rgba(120,138,156,.55)';g.lineWidth=1.5;SK.circ(g,G2.cx,G2.cy,r);g.stroke();
  FK.ring(g,G2.cx,G2.cy,r-8,FPAL.a,.3+.2*fpul(z.x0,1.2),null,1.5);
  txt(t_('LAGT NED'),G2.cx,G2.cy+(MBU[u].kind==='sm'?112:116),12,'#5b6b7a',800,'center');LOBS.push({x:G2.cx-50,y:G2.cy+104,w:100,h:22})}return true}
/* the running plants on the left plots get white walls with glass panes, a light strip and a status ring in a corner */
function futFrame(x0,y0,x1,y1,run,col){if(!inView((x0+x1)/2,(y0+y1)/2,max(x1-x0,y1-y0)/2+20))return;
 g.strokeStyle='rgba(120,138,156,.55)';g.lineWidth=7;SK.rr(g,x0,y0,x1-x0,y1-y0,14);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=5;g.stroke();
 g.save();g.setLineDash([30,12]);g.strokeStyle='rgba(110,195,230,.75)';g.lineWidth=2.6;SK.rr(g,x0,y0,x1-x0,y1-y0,14);g.stroke();g.restore();
 const k=fpul(x0,2);FK.strip(g,x0+16,y0+6,x1-16,y0+6,run?col:FPAL.a,run?.55+.35*k:.4,1.3);
 FK.ring(g,x1-14,y0+14,6,run?FPAL.g:FPAL.a,.6+.3*k,run&&!RM?T*3:null,1.6)}
/* a white bezel round a dark hall body: the dark becomes a tinted glass roof in a white frame */
function futBezel(x0,y0,x1,y1,r){if(!inView((x0+x1)/2,(y0+y1)/2,max(x1-x0,y1-y0)/2+20))return;g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=9;SK.rr(g,x0,y0,x1-x0,y1-y0,r);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=7;g.stroke();
 g.strokeStyle=rgba(FPAL.t,.7);g.lineWidth=1.2;SK.rr(g,x0+4,y0+4,x1-x0-8,y1-y0-8,max(2,r-4));g.stroke();
 g.save();SK.rr(g,x0,y0,x1-x0,y1-y0,r);g.clip();const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'rgba(170,225,250,.16)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(170,225,250,.1)');g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);g.restore()}
function futPlantsTop(){const e=era();
 if(B_('moe')&&mbSt('moe')!=='gone'&&!mbOn('moe')){const m=P5G.moe;futBezel(m.hx0,m.hy0,m.hx1,m.hy1,10)}
 if(B_('ew')){const w=P5G.ew;futBezel(w.hx0,w.hy0,w.hx1,w.hy1,10)}
 if(B_('moe')&&mbSt('moe')!=='gone'&&!mbOn('moe')){const m=P5G.moe;futFrame(m.yx0-14,m.hy0-14,m.hx1+14,m.hy1+14,MOE.rate>.01,'#f2b84b')}
 if(B_('pls')&&mbSt('pls')!=='gone'&&!mbOn('pls')){const q=P5G.pls;if(inView(q.R.x,q.R.y,q.R.r+20)){g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=9;SK.circ(g,q.R.x,q.R.y,q.R.r+3);g.stroke();g.strokeStyle=FPAL.w;g.lineWidth=7;g.stroke();FK.ring(g,q.R.x,q.R.y,q.R.r+12,PLS.rate>.01?'#d08cff':FPAL.t,.6,PLS.rate>.01&&!RM?T*1.3:null,1.6)}
  futBezel(q.cond.x0,q.cond.y0,q.cond.x1,q.cond.y1,8);futFrame(q.silo.x-q.silo.r-24,q.cond.y0-30,q.cond.x1+22,q.R.y+q.R.r+18,PLS.rate>.01,'#d08cff')}
 if(B_('ew')){const w=P5G.ew;futFrame(w.leach.x-w.leach.r-16,w.hy0-14,w.hx1+14,w.hy1+14,EW.rate>.01,'#5cc8e8')}
 if(B_('h2')&&mbSt('dri')==='run'&&e>=8){const h=P4G.hall;futFrame(h.x0-10,h.y0-10,h.x1+10,h.y1+10,DRI.h2run>0||DRI.rate>.01,'#7ad7c2')}}

/* ================= the clean plant: drones, sweeper, no dust ================= */
/* inspection drones: white quads with cyan rotor rings, scanning the floor under them with a faint light cone */
function futDrones(){for(const d of DRONE){if(!inView(d.x,d.y,60))continue;const h=34,x=d.x,y=d.y-h+(RM?0:Math.sin(T*2.6+d.x)*1.5);
 g.fillStyle='rgba(40,55,70,.14)';ell(d.x,d.y+4,13,5.5);g.fill();
 if(!RM&&d.w>0){const ph=(T*1.2+d.x*.01)%1;g.fillStyle=`rgba(79,216,255,${.1*(1-ph)})`;g.beginPath();g.moveTo(x-3,y+4);g.lineTo(d.x-16,d.y+4);g.lineTo(d.x+16,d.y+4);g.closePath();g.fill();
  g.strokeStyle=`rgba(79,216,255,${.45*(1-ph)})`;g.lineWidth=1;ell(d.x,d.y+4,6+ph*16,(6+ph*16)*.42);g.stroke()}
 g.strokeStyle='#b9c4ce';g.lineWidth=2.6;g.beginPath();g.moveTo(x-11,y-11);g.lineTo(x+11,y+11);g.moveTo(x+11,y-11);g.lineTo(x-11,y+11);g.stroke();
 for(const[a,b]of[[-12,-12],[12,-12],[-12,12],[12,12]]){g.fillStyle='rgba(220,235,245,.5)';circ(x+a,y+b,7);g.fill();g.strokeStyle=rgba(FPAL.c,.7);g.lineWidth=1;circ(x+a,y+b,7);g.stroke()}
 FK.dome(g,x,y,6.5,null);g.fillStyle=(T*2+d.x)%1<.5?FPAL.c:FPAL.g;circ(x,y+1,2);g.fill()}return true}
/* the cleaning robot: a low white pod with soft rollers and a mist bar */
function futSweeper(){const x=SWEEP.x,y=SWEEP.y;g.save();g.globalAlpha=SWEEP.fade;g.translate(x,y);g.rotate(SWEEP.a);
 g.fillStyle='rgba(40,55,70,.16)';SK.rr(g,-34,-16,66,40,14);g.fill();FK.mod(g,-34,-20,62,40,14,{seam:0,noSh:1});FK.dome(g,-14,0,7,FPAL.c);
 FK.strip(g,26,-16,26,16,FPAL.c,.9,2);for(const s of[-1,1]){g.fillStyle='#c9d2db';SK.rr(g,22,s*18-4,14,8,4);g.fill()}
 if(!RM){g.fillStyle='rgba(200,235,255,.4)';for(let k=0;k<6;k++){const ph=(T*3+k/6)%1;circ(40+ph*16,(hsh(k+floor(T*3))-.5)*36,2+ph*3);g.fill()}}
 g.restore();return true}
/* the future plants stay clean: the dust that is left fades away in a few minutes, and nothing new settles */
function futDustFade(dt){const k=Math.exp(-dt/90);for(const D of DU)for(let c=0;c<GN;c++)if(D[c]>0)D[c]*=k}

FUTOK=1;if(FUT())try{bakeFloor()}catch(e){}
