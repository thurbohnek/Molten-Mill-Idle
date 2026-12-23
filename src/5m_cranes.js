/* ================= 5m – overhead travelling (EOT) cranes, top view =================
   Every crane of the works (scrap / charging crane with its lifting magnet, the ore grab crane, the ladle crane, the billet magnet
   crane) is drawn here as a real double-girder overhead crane seen from above:
     – two girders (riveted lattice 1880, riveted plate 1910–1960, welded box girders from 1975 on, white enclosed girders in the
       future plant) with a walkway and handrail on one side and the trolley power (bare wires on insulators, a festoon, a drag
       chain) on the other;
     – end carriages that straddle the runway rails, wheels showing between the side plates, buffers, a long-travel drive,
       a current collector to the conductor along the top runway;
     – the operator cab hanging under one girder at the bottom end (an open platform in 1880, no cab with radio control from 2030,
       none on the robot gantries of the future plant);
     – the trolley (crab) on rails on top of the girders: hoist drum, gearbox, motor and brake, the travel drive, a beacon;
     – rope falls down to the hook block / lifting magnet / grab / billet magnet beam / ladle lifting beam with its two hooks.
   Motion cues: wheels turn while the bridge or trolley travels, the drum turns and the rope on it grows or shrinks while hoisting,
   the hook swings a little after the crane accelerates, beacons flash while the crane travels.
   The static parts (bridge with end carriages and cab, the trolley) are baked into cached canvases per crane × style × dirt level
   (rebuilt when the era, the dirt level, the save's dirt seed or the needed resolution changes): a frame draws one cropped bridge
   image and one trolley image per crane plus a handful of strokes. Wear is baked in with the save's seed (drand, 5c): grease at the
   wheels and the drum, dust on the girder tops, soot on the cranes over the furnace, rust on the old riveted cranes.
   Graphics only: positions, hit areas and the crane logic (3_sim) are untouched. ================= */
/* the runway rails (baked into the floor by 2_gfx / 5e): rail centre lines per crane, used by the floor and the end carriages alike */
function crnRails(id,d){if(LOOK&&LK.crnRails&&!LKX.crnRails)return LK.crnRails(id,d);return id==='ose'?[d.y0-7.5,d.y1+6.5]:id==='mag'?[d.y0-3.5,d.y1+4.5]:[d.y0-5,d.y1+5]}
/* the look of an era: e0 = 1880 (riveted lattice, rope drive), e1 = 1910 (riveted plate, early electric), mid = 1960 (riveted box),
   mod = 1975–1995 (welded yellow box, cab), auto = 2030+ (radio control, no cab), fut = the future plant (era 8+) */
function crnStyle(){if(LOOK&&LK.crnStyle&&!LKX.crnStyle)return LK.crnStyle();const e=era();return e>=8?'fut':e<=0?'e0':e===1?'e1':e===2?'mid':e<=5?'mod':'auto'}
const CRP={/* paint: girder top, girder light edge, dark edge, walkway, rail, end carriage, trim */
 e0:{g:'#3a332d',gl:'#5a5047',gd:'#1a1714',wk:'#5b4630',wl:'#3c2c1c',ec:'#332d28',ecl:'#4e463e',rv:'#776b5e',hr:'#2a2420',tr:'#7d756a',cab:'#4a3826'},
 e1:{g:'#38413d',gl:'#55615b',gd:'#181d1b',wk:'#5a4932',wl:'#3a2e1f',ec:'#2f3633',ecl:'#4a5450',rv:'#7c8780',hr:'#22282a',tr:'#8a8f8c',cab:'#3c4542'},
 mid:{g:'#5d6a61',gl:'#7d8b81',gd:'#2c332f',wk:'#4c524f',wl:'#353a37',ec:'#4b5650',ecl:'#6a766f',rv:'#93a097',hr:'#d0a52a',tr:'#a3aaa6',cab:'#6b736e'},
 mod:{g:'#d8a71e',gl:'#f2c63e',gd:'#7a5d10',wk:'#4a4f56',wl:'#2e3237',ec:'#c99a18',ecl:'#e8bb34',rv:'#a37d14',hr:'#f5c518',tr:'#b8bec6',cab:'#c8ccd0'},
 auto:{g:'#e2b126',gl:'#f7d258',gd:'#82640f',wk:'#565c64',wl:'#363a40',ec:'#d4a31e',ecl:'#f0c440',rv:'#ac8616',hr:'#f5c518',tr:'#c4cad1',cab:'#c8ccd0'},
 fut:{g:'#f3f6f8',gl:'#ffffff',gd:'#a9b6c2',wk:'#dde4ea',wl:'#b9c4ce',ec:'#eef2f5',ecl:'#ffffff',rv:'#cfd8e0',hr:'#20b2a6',tr:'#d4dce3',cab:'#e7ecf1'}};
/* geometry of a crane (x relative to the bridge centre line) */
function crnGeo(c){if(LOOK&&LK.crnGeo&&!LKX.crnGeo)return LK.crnGeo(c);const id=c.id,ose=id==='ose',d=c.d,R=crnRails(id,d);
 return{ose,g0:ose?5:4,g1:ose?12:9,wk:ose?4.5:4,EW:ose?22:18,rt:R[0],rb:R[1],TW:ose?16:12,TT:ose?-14:-11,TB:ose?12:9}}
const CRV={};/* per crane: motion state (velocities, wheel / drum phases, swing) and the cached canvases */
const CRNC={n:0,ms:0,fms:0};/* bakes, bake ms, frame ms of crane drawing (perf test) */
/* the save's dirt seed → a small deterministic rng per crane and part */
const crnRng=k=>dbRng((drand(k)*4294967296)|0);
function crnCv(w,h){if(LOOK&&LK.crnCv&&!LKX.crnCv)return LK.crnCv(w,h);const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c}
/* how dirty the cranes of this era / zone are (0–3, quantised so the bake is redone only now and then) */
function crnDirtLvl(c){if(LOOK&&LK.crnDirtLvl&&!LKX.crnDirtLvl)return LK.crnDirtLvl(c);if(FUT())return 0;let zk=0;try{zk=zoneDirtK({skrap:'skrap',malm:'rj',ose:'ovn',mag:'strang'}[c.id])}catch(e){}
 return Math.round(clamp(dirt()*(.75+.6*zk),0,1)*3)}

/* ---------- small painting kit for the bakes ---------- */
const CK={
 /* a cylinder lying along x (shaded across y) */
 cylX(q,x,y,w,h,col,r){const gr=q.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,mix(col,'#000000',.45));gr.addColorStop(.35,mix(col,'#ffffff',.28));gr.addColorStop(.6,col);gr.addColorStop(1,mix(col,'#000000',.55));
  q.fillStyle=gr;SK.rr(q,x,y,w,h,r==null?1.2:r);q.fill()},
 cylY(q,x,y,w,h,col,r){const gr=q.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,mix(col,'#000000',.45));gr.addColorStop(.35,mix(col,'#ffffff',.28));gr.addColorStop(.6,col);gr.addColorStop(1,mix(col,'#000000',.55));
  q.fillStyle=gr;SK.rr(q,x,y,w,h,r==null?1.2:r);q.fill()},
 /* an electric motor (axis along x): body with cooling fins, fan cowl, terminal box */
 motor(q,x,y,w,h,col,st){CK.cylX(q,x,y,w,h,col,h*.4);q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=.45;q.beginPath();for(let xx=x+w*.3;xx<x+w-1;xx+=1.3){q.moveTo(xx,y+.6);q.lineTo(xx,y+h-.6)}q.stroke();
  q.fillStyle=mix(col,'#000000',.35);SK.rr(q,x,y+.4,w*.24,h-.8,h*.35);q.fill();q.fillStyle=st==='fut'?FPAL.t:'#3a3d42';q.fillRect(x+w*.45,y-1,w*.22,1.4)},
 /* a gearbox: box, ribs, bolts, an oil-level mark */
 gear(q,x,y,w,h,col){q.fillStyle=mix(col,'#000000',.25);SK.rr(q,x,y,w,h,1);q.fill();q.fillStyle=mix(col,'#ffffff',.12);q.fillRect(x+.6,y+.6,w-1.2,h*.35);
  q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=.5;q.beginPath();q.moveTo(x,y+h*.5);q.lineTo(x+w,y+h*.5);q.stroke();q.fillStyle='rgba(0,0,0,.45)';for(const[a,b]of[[.8,.8],[w-1.6,.8],[.8,h-1.6],[w-1.6,h-1.6]])q.fillRect(x+a,y+b,.8,.8)},
 /* a riveted line */
 rivets(q,x0,y0,x1,y1,step,col,r){q.fillStyle=col;const L=hyp(x1-x0,y1-y0),n=Math.max(1,Math.floor(L/step+1e-6));for(let i=0;i<=n;i++){const t=L>0?i*step/L:0;q.fillRect(x0+(x1-x0)*t-r/2,y0+(y1-y0)*t-r/2,r,r)}},
 /* a hazard band (yellow / black diagonal stripes) */
 haz(q,x,y,w,h,s){q.save();q.beginPath();q.rect(x,y,w,h);q.clip();q.fillStyle='#16181c';q.fillRect(x,y,w,h);q.fillStyle='#f5c518';s=s||3;for(let k=-h-w;k<w+h;k+=s*2){q.beginPath();q.moveTo(x+k,y+h);q.lineTo(x+k+s,y+h);q.lineTo(x+k+s+h,y);q.lineTo(x+k+h,y);q.closePath();q.fill()}q.restore()},
 /* a soft blotch (dirt): radial gradient spot */
 spot(q,x,y,r,col,a){const gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));q.fillStyle=gr;q.fillRect(x-r,y-r,r*2,r*2)},
 /* a warning beacon (housing; the light is drawn per frame) */
 beaconBase(q,x,y,st){q.fillStyle='#1d1f23';SK.circ(q,x,y,2.4);q.fill();q.fillStyle=st==='fut'?'#bfeaf7':'#7a4a10';SK.circ(q,x,y,1.6);q.fill()}};

/* ---------- the bridge bake: girders, walkways, trolley power, end carriages, cab ---------- */
function crnBakeBridge(c,st,lvl,s){if(LOOK&&LK.crnBakeBridge&&!LKX.crnBakeBridge)return LK.crnBakeBridge(c,st,lvl,s);const d=c.d,G=crnGeo(c),P=CRP[st],fut=st==='fut',old=st==='e0'||st==='e1';
 const XL=-(G.EW+4),XR=G.EW+9,Y0=G.rt-16,Y1=G.rb+16,cv=crnCv((XR-XL)*s,(Y1-Y0)*s),q=cv.getContext('2d');if(!q)return null;
 q.scale(s,s);q.translate(-XL,-Y0);const{g0,g1,wk,EW,rt,rb}=G,L=rb-rt;
 const R=crnRng('crnB'+c.id+st);
 /* shadows on the floor (the light comes from the upper left) */
 q.fillStyle=fut?'rgba(40,55,70,.16)':'rgba(0,0,0,.17)';for(const sg of[-1,1])q.fillRect(sg*(g0+g1)/2-(g1-g0)/2+7,rt+4,g1-g0,L-8);
 q.fillStyle=fut?'rgba(40,55,70,.05)':'rgba(0,0,0,.09)';q.fillRect(g1+7,rt+4,wk,L-8);
 /* the operator cab: under the girder on the -x side, at the bottom end (it hangs lower, so it is drawn under the girders) */
 if(st!=='auto'&&!fut){const cx0=-g1-8,cx1=-g0+1,cy0=rb-40,cy1=rb-18,cw=cx1-cx0,ch=cy1-cy0;
  SK.shadow(q,(cx0+cx1)/2+8,(cy0+cy1)/2+7,cw*.6,ch*.5,.25);
  if(st==='e0'){/* 1880: an open operator platform with a railing and the control levers */
   q.fillStyle=P.cab;q.fillRect(cx0,cy0,cw,ch);q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=.5;q.beginPath();for(let yy=cy0+2;yy<cy1;yy+=2.2){q.moveTo(cx0,yy);q.lineTo(cx1,yy)}q.stroke();
   q.strokeStyle='#211c18';q.lineWidth=1;q.strokeRect(cx0+.5,cy0+.5,cw-1,ch-1);for(const[a,b]of[[cx0+.5,cy0+.5],[cx1-.5,cy0+.5],[cx0+.5,cy1-.5],[cx1-.5,cy1-.5]]){q.fillStyle='#211c18';q.fillRect(a-1,b-1,2,2)}
   for(let k=0;k<4;k++){q.fillStyle='#16130f';q.fillRect(cx0+3+k*2.6,cy1-6,1.1,3.5);q.fillStyle='#b08a4a';SK.circ(q,cx0+3.5+k*2.6,cy1-6.4,.8);q.fill()}}
  else{const roof=st==='e1'?'#2e2a26':P.cab;
   /* the glazing: the visible bottom and outer faces (the cab hangs below the eye level of a top view) */
   q.fillStyle=st==='mod'?'#1b2430':'#202629';SK.rr(q,cx0-1,cy0+1,cw+1,ch+2.5,1.5);q.fill();
   const gl=st==='e1'?'rgba(150,170,160,.55)':'rgba(120,190,230,.75)';q.fillStyle=gl;q.fillRect(cx0+1,cy1-.2,cw-3,2.2);q.fillRect(cx0-1,cy0+3,1.6,ch-4);
   q.fillStyle='rgba(0,0,0,.5)';for(let xx=cx0+4;xx<cx1-2;xx+=4)q.fillRect(xx,cy1-.2,.6,2.2);
   q.fillStyle=roof;SK.rr(q,cx0,cy0,cw,ch,1.5);q.fill();q.strokeStyle='rgba(0,0,0,.45)';q.lineWidth=.6;SK.rr(q,cx0+.3,cy0+.3,cw-.6,ch-.6,1.5);q.stroke();
   if(st==='e1'){q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=.4;q.beginPath();for(let yy=cy0+2;yy<cy1;yy+=2){q.moveTo(cx0+.5,yy);q.lineTo(cx1-.5,yy)}q.stroke()}
   /* roof window over the driver's seat (he shows through it), an air conditioner and the access ladder from the walkway */
   q.fillStyle='rgba(120,180,215,.35)';SK.rr(q,cx0+2,cy0+ch*.45,cw*.5,ch*.42,1);q.fill();
   if(st==='mod'){CK.gear(q,cx0+cw*.58,cy0+2,cw*.34,ch*.3,'#9aa1a8');q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=.4;q.beginPath();for(let k=0;k<3;k++){q.moveTo(cx0+cw*.6,cy0+3+k*1.6);q.lineTo(cx0+cw*.9,cy0+3+k*1.6)}q.stroke();
    q.fillStyle='#f5c518';q.fillRect(cx0,cy1-1.2,cw,1.2)}
   if(st==='mid'){q.fillStyle='rgba(255,255,255,.08)';q.fillRect(cx0+1,cy0+1,cw-2,1.2)}}
  /* the access ladder / hatch between the cab and the girder walkway */
  q.strokeStyle=old?'#1a1714':'#2a2d31';q.lineWidth=.6;q.beginPath();q.moveTo(cx1-2,cy0-6);q.lineTo(cx1-2,cy0);q.moveTo(cx1-4.5,cy0-6);q.lineTo(cx1-4.5,cy0);for(let yy=cy0-5;yy<cy0;yy+=1.5){q.moveTo(cx1-4.5,yy);q.lineTo(cx1-2,yy)}q.stroke()}
 /* the girders */
 for(const sg of[-1,1]){const a=sg<0?-g1:g0,w=g1-g0,cx=a+w/2;
  if(st==='e0'){/* riveted lattice girder: top chords with the diagonal web between them, the floor shows through */
   q.fillStyle='rgba(0,0,0,.12)';q.fillRect(a,rt,w,L);
   q.strokeStyle=P.gl;q.lineWidth=.9;q.beginPath();const p=5;for(let yy=rt+2,k=0;yy<rb-2;yy+=p,k++){q.moveTo(a+.8,yy);q.lineTo(a+w-.8,yy+p)}q.stroke();
   q.strokeStyle=mix(P.g,'#000000',.3);q.lineWidth=.6;q.beginPath();for(let yy=rt+2;yy<rb-2;yy+=p*2){q.moveTo(a+.5,yy);q.lineTo(a+w-.5,yy)}q.stroke();
   q.fillStyle=P.g;q.fillRect(a,rt,1.6,L);q.fillRect(a+w-1.6,rt,1.6,L);q.fillStyle=P.gl;q.fillRect(a,rt,.6,L);
   CK.rivets(q,a+.8,rt+3,a+.8,rb-3,2.5,P.rv,.5);CK.rivets(q,a+w-.8,rt+3,a+w-.8,rb-3,2.5,P.rv,.5);
   /* gusset plates at the panel points */for(let yy=rt+20;yy<rb-10;yy+=40){q.fillStyle=P.g;q.fillRect(a,yy-2,w,4);CK.rivets(q,a+1.2,yy,a+w-1.2,yy,1.6,P.rv,.5)}}
  else if(fut){/* an enclosed white box girder with a seam pattern and a light strip on the inner face */
   const gr=q.createLinearGradient(a,0,a+w,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,P.g);gr.addColorStop(1,'#c9d3dc');q.fillStyle=gr;SK.rr(q,a,rt,w,L,2);q.fill();
   q.strokeStyle='rgba(96,114,132,.8)';q.lineWidth=.7;SK.rr(q,a+.3,rt+.3,w-.6,L-.6,2);q.stroke();q.strokeStyle='rgba(120,140,160,.22)';q.beginPath();for(let yy=rt+30;yy<rb-10;yy+=40){q.moveTo(a,yy);q.lineTo(a+w,yy)}q.stroke();
   q.fillStyle='rgba(32,178,166,.55)';q.fillRect(sg<0?a+w-1.2:a+.2,rt+6,1,L-12);
   q.fillStyle='rgba(79,216,255,.16)';q.fillRect(sg<0?a+w-2.8:a-1.2,rt+8,4,L-16);q.fillStyle='rgba(79,216,255,.55)';q.fillRect(sg<0?a+w-1.6:a,rt+8,1.2,L-16)}
  else{/* plate / box girder: top flange with light and dark edges; rivet rows (1910–1960) or weld seams (1975 on) */
   q.fillStyle=P.gd;q.fillRect(a,rt,w,L);q.fillStyle=P.g;q.fillRect(a+.5,rt,w-1.3,L);q.fillStyle=P.gl;q.fillRect(a+.5,rt,.9,L);
   if(st==='e1'||st==='mid'){CK.rivets(q,a+1.4,rt+3,a+1.4,rb-3,2.4,P.rv,.45);CK.rivets(q,a+w-1.9,rt+3,a+w-1.9,rb-3,2.4,P.rv,.45);
    /* splice plates with rivet fields and the vertical stiffeners showing as lines */
    for(let yy=rt+60;yy<rb-30;yy+=120){q.fillStyle=mix(P.g,'#ffffff',.08);q.fillRect(a+.5,yy-4,w-1.3,8);for(let k=-3;k<=3;k+=2)CK.rivets(q,a+1.6,yy+k,a+w-2,yy+k,1.6,P.rv,.45)}
    q.fillStyle='rgba(0,0,0,.14)';for(let yy=rt+15;yy<rb-5;yy+=15)q.fillRect(a+.5,yy,w-1.3,.5)}
   else{q.fillStyle='rgba(0,0,0,.16)';for(let yy=rt+80;yy<rb-20;yy+=120)q.fillRect(a+.5,yy,w-1.3,.6);/* butt welds of the girder sections */
    q.fillStyle='rgba(255,255,255,.07)';for(let yy=rt+80;yy<rb-20;yy+=120)q.fillRect(a+.5,yy+.6,w-1.3,.4)}
   /* yellow / black hazard paint at the girder ends (1975 on) */
   if(st==='mod'||st==='auto'){CK.haz(q,a+.5,rt+4,w-1.3,7,2);CK.haz(q,a+.5,rb-11,w-1.3,7,2)}}
  /* the trolley rail on top of the girder: rail head, clips, a polished running line */
  if(!fut){const rx=cx;q.fillStyle='#22252a';q.fillRect(rx-1,rt+6,2,L-12);q.fillStyle=P.tr;q.fillRect(rx-.45,rt+6,.9,L-12);q.fillStyle='rgba(0,0,0,.5)';for(let yy=rt+10;yy<rb-8;yy+=10){q.fillRect(rx-1.7,yy,.7,1.2);q.fillRect(rx+1,yy,.7,1.2)}}
  else{q.fillStyle='#b4c0cb';q.fillRect(cx-.8,rt+6,1.6,L-12);q.fillStyle='rgba(60,205,240,.6)';q.fillRect(cx-.3,rt+6,.6,L-12)}}
 /* the walkway along the +x girder: planks / chequer plate / grating, toe board and handrail with posts */
 {const a=g1,b=g1+wk;
  if(fut){q.fillStyle=P.wk;q.fillRect(a,rt+3,wk,L-6);q.strokeStyle='rgba(120,138,156,.35)';q.lineWidth=.4;q.beginPath();for(let yy=rt+4;yy<rb-3;yy+=2.5){q.moveTo(a,yy);q.lineTo(b,yy)}q.stroke();
   q.strokeStyle='#cfd8e0';q.lineWidth=.9;q.beginPath();q.moveTo(b-.4,rt+3);q.lineTo(b-.4,rb-3);q.stroke()}
  else{q.fillStyle=P.wk;q.fillRect(a,rt+3,wk,L-6);
   if(old){q.strokeStyle=P.wl;q.lineWidth=.45;q.beginPath();for(let yy=rt+4;yy<rb-3;yy+=2.4){q.moveTo(a,yy);q.lineTo(b,yy)}q.stroke();
    for(let yy=rt+6;yy<rb-6;yy+=10){if(hsh((yy-rt)%120*.37)<.55)continue;q.fillStyle='rgba(0,0,0,.18)';q.fillRect(a,yy,wk,.5)}/* plank joints (periodic, so the bridge can be cut into repeating pieces) */}
   else if(st==='auto'){/* open grating */q.fillStyle=P.wl;for(let yy=rt+4;yy<rb-4;yy+=1.6)q.fillRect(a,yy,wk,.6)}
   else{/* chequer plate */q.fillStyle='rgba(255,255,255,.1)';for(let yy=rt+4,k=0;yy<rb-4;yy+=2,k++)for(let xx=a+.5+(k&1)*.9;xx<b-.4;xx+=1.8)q.fillRect(xx,yy,.9,.4)}
   /* toe board + handrail with posts */
   q.fillStyle=old?'#231d18':'rgba(0,0,0,.35)';q.fillRect(b-.8,rt+3,.8,L-6);
   q.strokeStyle=P.hr;q.lineWidth=.8;q.beginPath();q.moveTo(b+.6,rt+3);q.lineTo(b+.6,rb-3);q.stroke();q.fillStyle=P.hr;for(let yy=rt+5;yy<rb-3;yy+=12)q.fillRect(b-.2,yy-.6,1.6,1.2)}}
 /* the -x side: trolley power (bare wires on insulators until 1960, a festoon track from 1975, a drag chain trough in the future) and,
    on the 1880 crane, the square line shaft of the long-travel drive, driven from the rope pulley on the top end carriage */
 {const x=-g1;
  if(st==='e0'||st==='e1'||st==='mid'){for(let yy=rt+14;yy<rb-10;yy+=24){q.fillStyle='#2a2420';q.fillRect(x-3.2,yy-.4,3.2,.8);for(let k=0;k<3;k++){q.fillStyle='#d9d2c4';SK.circ(q,x-1+k*-1.1,yy,.45);q.fill()}}
   q.strokeStyle=st==='mid'?'rgba(160,110,70,.9)':'rgba(170,110,60,.85)';q.lineWidth=.35;q.beginPath();for(let k=0;k<3;k++){q.moveTo(x-1-k*1.1,rt+8);q.lineTo(x-1-k*1.1,rb-8)}q.stroke()}
  else if(!fut){q.fillStyle='#2c3036';q.fillRect(x-2.2,rt+6,1.4,L-12);q.fillStyle='rgba(255,255,255,.18)';q.fillRect(x-2.2,rt+6,.4,L-12)}
  else{q.fillStyle='#dde4ea';q.fillRect(x-3,rt+6,2.6,L-12);q.strokeStyle='rgba(120,138,156,.45)';q.lineWidth=.4;q.strokeRect(x-3,rt+6,2.6,L-12)}
  if(st==='e0'||st==='e1'){/* line shaft of the long-travel drive, with bearing blocks */const sx=g1+wk+2;q.fillStyle='#565048';q.fillRect(sx-.6,rt+4,1.2,L-8);
   for(let yy=rt+20;yy<rb-10;yy+=30){q.fillStyle='#211c18';q.fillRect(sx-1.6,yy-1,3.2,2)}}}
 /* the end carriages, straddling the runway rails: side plates with the wheels between them, buffers, drives, beacons */
 for(const[ry,top]of[[rt,1],[rb,0]]){const y0=ry-6,h=12,wx=G.ose?[-EW+5,-EW+12,EW-12,EW-5]:[-EW+5,EW-5];
  if(!fut){SK.shadow(q,6,ry+5,EW+2,7,.22);
   /* the wheels on the rail (the rail itself is on the floor) */q.fillStyle='#121316';for(const x of wx)SK.rr(q,x-4.2,ry-2.4,8.4,4.8,1.4),q.fill();
   q.fillStyle='rgba(150,155,160,.55)';for(const x of wx)q.fillRect(x-3.6,ry-.5,7.2,1);
   /* the side plates (inner and outer) and the end plates */
   const sp=(yy,hh)=>{q.fillStyle=P.ec;q.fillRect(-EW,yy,EW*2,hh);q.fillStyle=P.ecl;q.fillRect(-EW,yy,EW*2,.7);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-EW,yy+hh-.6,EW*2,.6)};
   sp(y0,3.4);sp(ry+2.6,3.4);q.fillStyle=P.ec;q.fillRect(-EW,y0,2.4,h);q.fillRect(EW-2.4,y0,2.4,h);for(const x of wx){q.fillStyle=mix(P.ec,'#000000',.2);q.fillRect(x-1.6,y0,3.2,h)}/* axle boxes over the wheels */
   if(old||st==='mid'){for(const yy of[y0+1.6,ry+4.3])CK.rivets(q,-EW+2,yy,EW-2,yy,2.4,P.rv,.5)}
   /* buffers on both x ends: hazard striped from 1975, black rubber / timber before */
   for(const sg of[-1,1]){const bx=sg<0?-EW-3:EW;if(st==='mod'||st==='auto')CK.haz(q,bx,ry-2.6,3,5.2,1.5);else{q.fillStyle=st==='e0'?'#4a3826':'#17181a';q.fillRect(bx,ry-2.4,3,4.8)}}
   if(st==='mod'||st==='auto'){CK.haz(q,-EW,top?y0:ry+5,EW*2,1.2,1.5)}
   /* the long-travel drive: geared motor on the +x end of each carriage (1910 on); the 1880 crane has the rope pulley instead */
   const dy=top?ry+6:ry-11;
   if(st==='e0'){if(top){q.fillStyle='#2a2420';SK.circ(q,EW-8,ry-8,4.2);q.fill();q.strokeStyle='#a58b62';q.lineWidth=.6;SK.circ(q,EW-8,ry-8,3.4);q.stroke();q.strokeStyle='#1a1714';q.lineWidth=.5;q.beginPath();for(let k=0;k<6;k++){const an=k/6*TAU;q.moveTo(EW-8,ry-8);q.lineTo(EW-8+Math.cos(an)*3.4,ry-8+Math.sin(an)*3.4)}q.stroke()}
    CK.gear(q,EW-11,dy,6,5,P.ec)}
   else{CK.gear(q,EW-11,dy,5,5,st==='mod'||st==='auto'?'#5b6068':P.ec);CK.motor(q,EW-6,dy+.6,8,3.8,st==='mod'||st==='auto'?'#3f454d':mix(P.ec,'#000000',.1),st);q.fillStyle='#c33a2a';SK.circ(q,EW-6.4,dy+2.5,.9);q.fill()}
   /* beacon on the +x end; a radio receiver with its antenna on the top carriage (2030 on: no cab, remote controlled) */
   CK.beaconBase(q,EW-2.5,top?ry-4:ry+4,st);
   if(st==='auto'&&top){q.fillStyle='#2b2f35';SK.rr(q,-EW+3,ry+6.5,7,4.5,1);q.fill();q.fillStyle='#3ddc97';q.fillRect(-EW+4,ry+7.5,1.2,1.2);q.fillStyle='#f5c518';q.fillRect(-EW+6,ry+7.5,1.2,1.2);
    q.strokeStyle='#15171a';q.lineWidth=.6;q.beginPath();q.moveTo(-EW+8.5,ry+7);q.lineTo(-EW+13,ry+3);q.stroke();q.fillStyle='#15171a';SK.circ(q,-EW+13,ry+3,.8);q.fill()}
   /* current collector to the conductor along the top runway */
   if(top){q.fillStyle='#2a2d31';q.fillRect(-EW+2,ry-10,1.4,5);q.fillStyle=old?'#a0673a':'#d09a2c';q.fillRect(-EW+.8,ry-11.2,3.8,1.6)}}
  else{/* future: a white enclosed carriage with wheel covers, a cyan running light, sensor pods at both ends */
   FK.mod(q,-EW,y0,EW*2,h,4,{seam:0,sha:.12});for(const x of wx){q.fillStyle='#dfe6ec';SK.rr(q,x-4.5,ry-3,9,6,2.4);q.fill();q.strokeStyle='rgba(120,138,156,.5)';q.lineWidth=.5;SK.rr(q,x-4.5,ry-3,9,6,2.4);q.stroke()}
   for(const sg of[-1,1]){q.fillStyle=FPAL.d2;SK.rr(q,sg<0?-EW-2.2:EW-.2,ry-2,2.4,4,1);q.fill();q.fillStyle='#4fd8ff';SK.circ(q,sg<0?-EW-1:EW+1,ry,.7);q.fill()}
   if(top){/* the comms mast of the gantry robot */q.fillStyle='#cfd8e0';SK.circ(q,-EW+5,ry+8,2.4);q.fill();q.fillStyle=FPAL.d2;SK.circ(q,-EW+5,ry+8,1);q.fill()}
   CK.beaconBase(q,EW-2.5,top?ry-4:ry+4,st)}}
 /* cut into pieces: the top end (end carriage), the bottom end (end carriage + cab) and up to three girder pieces of one pattern
    period (120) that repeat along the span; wear is added per piece. Each piece is drawn as a pattern fill of its rectangle
    (drawImage of baked canvases made every frame wait for a full flush of the canvas in Chrome: measured +10–25 ms a frame
    headless; pattern fills of the same pieces cost about nothing). */
 const A=rt+24,Bm=rb-52,PP=120,nV=clamp(Math.floor((Bm-A)/PP),1,3),W=XR-XL,piece=(ya,yb,k)=>{const t=crnCv(W*s,(yb-ya)*s),tq=t.getContext('2d');if(!tq)return null;
   tq.drawImage(cv,0,-(ya-Y0)*s);if(lvl>0&&!fut){tq.save();tq.scale(s,s);tq.translate(-XL,-ya);crnWear(tq,c,st,G,lvl,ya,yb,k);tq.restore()}
   let pat=null;try{pat=g.createPattern(t,'no-repeat')}catch(e){}return{pat:pat&&pat.setTransform?pat:null,c:t,y:ya,h:yb-ya}};
 const top=piece(Y0,A,'t'),bot=piece(Bm,Y1,'b'),mids=[];for(let k=0;k<nV;k++){const m=piece(A+k*PP,A+(k+1)*PP,'m'+k);if(m)mids.push(m)}
 cv.width=cv.height=1;return{top,bot,mids,A,Bm,PP,XL,Y0,s,W}}
/* wear on one piece of the bridge (world coordinates; nothing crosses the piece's top or bottom edge, so the pieces join cleanly) */
function crnWear(q,c,st,G,lvl,ya,yb,key){if(LOOK&&LK.crnWear&&!LKX.crnWear)return LK.crnWear(q,c,st,G,lvl,ya,yb,key);const old=st==='e0'||st==='e1',{g0,g1,wk,EW,rt,rb}=G,L=yb-ya;
 const A=lvl/3,Rw=crnRng('crnW'+c.id+st+key),inY=r=>ya+r+Rw()*max(0,L-2*r);
 /* dust settles on the girder tops and the walkway: specks thinning out in patches */
 for(let i=0,n=Math.round(L*.9*A);i<n;i++){const sg=Rw()<.5?-1:1,a=sg<0?-g1:g0,yy=inY(1),x=Rw()<.18?g1+Rw()*wk:a+Rw()*(g1-g0);
  if(hsh(Math.floor(yy/37)+c.id.length*7)<.3)continue;q.fillStyle=rgba(Rw()<.5?'#9c958a':'#7d7368',.25+.35*Rw());q.fillRect(x,yy,.6+Rw()*.7,.6+Rw()*.7)}
 /* grease at the end-carriage wheels and drives, rust on the old carriages */
 for(const ry of[rt,rb]){if(ry-7<ya||ry+7>yb)continue;for(const x of(G.ose?[-EW+5,-EW+12,EW-12,EW-5]:[-EW+5,EW-5])){if(Rw()<.25*(1-A))continue;CK.spot(q,x+(Rw()-.5)*3,ry+(Rw()-.5)*4,3+Rw()*2.5,'#1a140e',.35*A+.1)}
  if(!(st==='mid'||old))continue;for(let i=0;i<6*A;i++)CK.spot(q,(Rw()-.5)*2*EW,ry+(Rw()-.5)*6,1.5+Rw()*2,'#8a4a24',.35)}
 /* grease and wear along the trolley rails */
 for(const sg of[-1,1]){const cx=sg*(g0+g1)/2;for(let i=0;i<14*A*L/600;i++)CK.spot(q,cx+(Rw()-.5)*1.5,inY(4),1.5+Rw()*2,'#17120c',.25*A)}
 /* soot: the ladle crane works over the tap and the ladles, the scrap crane by the furnace */
 const so=c.id==='ose'?1:c.id==='skrap'?.5:c.id==='malm'?.4:.25;for(let i=0;i<L/28*so*A;i++){const r=4+Rw()*9;CK.spot(q,(Rw()-.5)*2*(g1+1),inY(r),r,'#15120f',(.08+.12*Rw())*A)}
 /* rust on the riveted cranes: blooms at the rivet lines with short runs */
 if(old||st==='mid'){const rk=st==='mid'?.5:1;for(let i=0;i<L/16*rk*A;i++){const sg=Rw()<.5?-1:1,a=sg<0?-g1:g0,x=a+(Rw()<.5?.8:g1-g0-1.2),r=1.2+Rw()*2.2,yy=inY(r+6);
   CK.spot(q,x,yy,r,Rw()<.5?'#8a4a24':'#6b3a1e',.35+.3*Rw());if(Rw()<.4){q.fillStyle=rgba('#7a3f1e',.35);q.fillRect(x-.3,yy,.6,2+Rw()*4)}}}
 /* paint wear on the yellow cranes: chipped edges show dark steel */
 if(st==='mod'||st==='auto'){for(let i=0;i<L/22*A;i++){const sg=Rw()<.5?-1:1,a=sg<0?-g1:g0,x=a+(Rw()<.5?.6:g1-g0-1.4),yy=inY(2);q.fillStyle=rgba('#4a3a20',.35+.3*Rw());q.fillRect(x,yy,.8,.6+Rw()*1.6)}}}

/* ---------- the trolley bake (crab): frame, wheels, hoist drum(s), gearbox, motor and brake, travel drive, beacon ---------- */
function crnBakeTrolley(c,st,lvl,s){if(LOOK&&LK.crnBakeTrolley&&!LKX.crnBakeTrolley)return LK.crnBakeTrolley(c,st,lvl,s);const G=crnGeo(c),P=CRP[st],fut=st==='fut',old=st==='e0'||st==='e1',TW=G.TW,TT=G.TT,TB=G.TB,rx=(G.g0+G.g1)/2;
 const XL=-TW-3,YT=TT-3,W=2*TW+6,H=TB-TT+6,cv=crnCv(W*s,H*s),q=cv.getContext('2d');if(!q)return null;q.scale(s,s);q.translate(-XL,-YT);
 const id=c.id,ose=G.ose,grab=id==='malm';
 /* shadow */q.fillStyle=fut?'rgba(40,55,70,.12)':'rgba(0,0,0,.25)';SK.rr(q,-TW+3,TT+3,TW*2,TB-TT,2);q.fill();
 /* wheels on the girder rails */q.fillStyle='#121316';for(const sg of[-1,1])for(const wy of[TT+2.5,TB-3.5])SK.rr(q,sg*rx-1.6,wy-2.6,3.2,5.2,1),q.fill();
 if(fut){FK.mod(q,-TW,TT,TW*2,TB-TT,5,{seam:0,noSh:1});
  /* enclosed hoist housing with a cooling grille, a sensor dome, LED corners and a drag-chain connection */
  q.fillStyle='#e3e9ee';SK.rr(q,-TW+3,TT+3,TW*2-6,(TB-TT)*.42,3);q.fill();q.strokeStyle='rgba(120,138,156,.35)';q.lineWidth=.4;q.beginPath();for(let xx=-TW+5;xx<TW-4;xx+=1.6){q.moveTo(xx,TT+4.5);q.lineTo(xx,TT+(TB-TT)*.36)}q.stroke();
  FK.dome(q,-TW*.35,TB-6.5,ose?4.5:3.6,null);q.fillStyle=FPAL.d2;SK.rr(q,TW*.15,TB-9,TW*.65,4,1.5);q.fill();q.fillStyle='rgba(79,216,255,.8)';q.fillRect(TW*.2,TB-7.6,TW*.5,1.2);
  q.fillStyle='#cfd8e0';q.fillRect(-TW-2.2,-3,2.2,6);CK.beaconBase(q,TW-3,TT+3,st);return{cv,XL,YT,s}}
 /* the frame: two end beams and two side members on the wheels */
 q.fillStyle=mix(P.g,'#000000',.25);SK.rr(q,-TW,TT,TW*2,TB-TT,1.5);q.fill();q.fillStyle=old?mix(P.g,'#000000',.15):P.g;q.fillRect(-TW,TT,TW*2,3);q.fillRect(-TW,TB-3,TW*2,3);q.fillRect(-TW,TT,2.2,TB-TT);q.fillRect(TW-2.2,TT,2.2,TB-TT);
 q.fillStyle=P.gl;q.fillRect(-TW,TT,TW*2,.6);
 if(st==='mod'||st==='auto'){CK.haz(q,-TW,TT,TW*2,1.6,1.5);CK.haz(q,-TW,TB-1.6,TW*2,1.6,1.5)}
 if(old||st==='mid')for(const yy of[TT+1.5,TB-1.5])CK.rivets(q,-TW+1.5,yy,TW-1.5,yy,2,P.rv,.45);
 /* deck plate */q.fillStyle=old?'#2b2622':'#3a3e44';q.fillRect(-TW+2.2,TT+3,TW*2-4.4,TB-TT-6);
 const drum=(x,y,w,h)=>{/* drum (axis along x) with flanges and grooves; the rope on it is drawn per frame */
  q.fillStyle='#1c1d20';q.fillRect(x-.8,y-.6,w+1.6,h+1.2);CK.cylX(q,x,y,w,h,old?'#5e5a52':'#8d939b',1);q.strokeStyle='rgba(0,0,0,.25)';q.lineWidth=.3;q.beginPath();for(let xx=x+.8;xx<x+w;xx+=.9){q.moveTo(xx,y+.3);q.lineTo(xx-.4,y+h-.3)}q.stroke();
  q.fillStyle='#2a2c30';q.fillRect(x-1,y-.8,1,h+1.6);q.fillRect(x+w,y-.8,1,h+1.6)};
 const rope=(x,y)=>{q.fillStyle='#0b0c0e';SK.rr(q,x-3.2,y-1.6,6.4,3.2,1.2);q.fill()};/* the rope hole in the deck */
 if(ose){/* ladle crane: twin main hoist drums, a central gearbox, two motors with brakes, the auxiliary hoist */
  drum(-TW+3.5,TT+4,TW*1.15,5.2);drum(-TW+3.5,TB-9.4,TW*1.15,5.2);CK.gear(q,TW*.22,TT+4,TW*.38,TB-TT-8,'#4c5157');
  CK.motor(q,TW*.62,TT+4.2,TW*.3,4.4,st==='mod'||st==='auto'?'#3e4450':'#3a3f3c',st);CK.motor(q,TW*.62,TB-8.6,TW*.3,4.4,st==='mod'||st==='auto'?'#3e4450':'#3a3f3c',st);
  q.fillStyle='#7a2b22';q.fillRect(TW*.58,TT+4,1.2,4.8);q.fillRect(TW*.58,TB-8.8,1.2,4.8);/* brake drums */
  rope(-TW*.35,(TT+TB)/2-.5);/* aux hoist */q.fillStyle='#2a2d31';SK.rr(q,-TW+3,(TT+TB)/2-2.4,TW*.5,4.8,1);q.fill();CK.cylX(q,-TW+3.6,(TT+TB)/2-1.6,TW*.36,3.2,'#7d838b',.8)}
 else{const dw=TW*1.1,dy=TT+3.6;
  drum(-TW+3,dy,dw,grab?4:5.6);if(grab)drum(-TW+3,dy+5,dw,4);/* grab: holding and closing drums */
  if(st==='e0'){/* open spur gearing driven from the square shaft: a big gear wheel and a pinion */
   const gx=TW-5,gy=dy+3.5;q.fillStyle='#2c2723';SK.circ(q,gx,gy,4.6);q.fill();q.strokeStyle='#5e554a';q.lineWidth=.7;SK.circ(q,gx,gy,4.1);q.stroke();q.lineWidth=.4;q.beginPath();for(let k=0;k<6;k++){const an=k/6*TAU+.3;q.moveTo(gx,gy);q.lineTo(gx+Math.cos(an)*4,gy+Math.sin(an)*4)}q.stroke();
   q.fillStyle='#3a342e';SK.circ(q,gx-3,gy+5.5,1.8);q.fill();q.strokeStyle='#1a1714';q.lineWidth=.9;q.beginPath();q.moveTo(-TW+2,TB-4);q.lineTo(TW-2,TB-4);q.stroke()}
  else{CK.gear(q,-TW+3+dw+.6,dy-.4,TW*2-dw-6.4,7,'#4c5157');CK.motor(q,1,TB-8.2,TW-3.2,4.2,old?'#3a3f3c':st==='mid'?'#46504a':'#3e4450',st);q.fillStyle='#7a2b22';q.fillRect(-.4,TB-8.4,1.3,4.6);/* brake */
   CK.motor(q,-TW+3,TB-7.6,TW*.5,3.4,old?'#3a3f3c':'#3a4048',st);/* trolley travel drive */}
  rope(grab?-1.5:-1.5,TB-11.6+(grab?2:0))}
 /* trolley power: collector shoes to the wires (until 1960) / festoon clamp (1975 on) on the -x side */
 if(old||st==='mid'){q.fillStyle='#2a2420';q.fillRect(-TW-2.6,-2,2.6,4);q.fillStyle='#a0673a';q.fillRect(-TW-3.2,-2.6,1,5.2)}else{q.fillStyle='#2c3036';q.fillRect(-TW-2,-1.6,2,3.2)}
 /* the magnet's cable reel on the scrap / billet crane (1910 on) */
 if((id==='skrap'||id==='mag')&&st!=='e0'){q.fillStyle='#1f2226';SK.circ(q,TW-3.4,TT+3.2,2.2);q.fill();q.strokeStyle='#d24b3a';q.lineWidth=.6;SK.circ(q,TW-3.4,TT+3.2,1.4);q.stroke()}
 CK.beaconBase(q,id==='skrap'||id==='mag'?-TW+3:TW-3,TT+2.5,st);
 /* wear: grease at the drum and the gearbox, dust on the deck, rust on the old crabs */
 if(lvl>0){const A=lvl/3,Rw=crnRng('crnT'+c.id+st);CK.spot(q,-TW+4+Rw()*TW,TT+8+Rw()*3,3+Rw()*2,'#140f0a',.4*A+.1);CK.spot(q,TW*.4,TT+5,2.5,'#140f0a',.35*A);
  for(let i=0;i<30*A;i++){q.fillStyle=rgba('#9c958a',.3+.3*Rw());q.fillRect(-TW+Rw()*TW*2,TT+Rw()*(TB-TT),.6,.6)}
  if(old||st==='mid')for(let i=0;i<5*A;i++)CK.spot(q,-TW+Rw()*TW*2,TT+Rw()*(TB-TT),1.2+Rw()*1.8,'#8a4a24',.4)}
 return{cv,XL,YT,s}}

/* ---------- caches ---------- */
function crnCache(c){if(LOOK&&LK.crnCache&&!LKX.crnCache)return LK.crnCache(c);const st=crnStyle(),V=CRV[c.id]||(CRV[c.id]={});
 /* resolution: one cache pixel per screen pixel (rounded to ½), never more: drawing a cache that is scaled down costs far more
    than its size suggests (measured: s=2 at zoom 0.8 added ~10 ms a frame, s=3 ~20 ms) */
 /* (23.12) while the zoom changes the bridge keeps the resolution it has; then one crane is baked again per frame */
 const need=clamp(Math.round(dpr*zoom*2)/2,1,4);if(V.s!==need&&(!V.B||zoomCalm()&&CRNC.fr!==ZC.f)){V.s=need;CRNC.fr=ZC.f}
 if(T-(V.dT==null?-99:V.dT)>3||V.dT>T){V.dT=T;V.lvl=crnDirtLvl(c)}
 const key=st+'|'+V.lvl+'|'+V.s+'|'+dirtSeed()+'|'+c.d.y0+','+c.d.y1;
 if(V.key!==key){const t0=performance.now();V.key=key;V.B=crnBakeBridge(c,st,V.lvl,V.s);V.Tr=crnBakeTrolley(c,st,V.lvl,V.s);CRNC.n++;CRNC.ms+=performance.now()-t0}
 return V}
/* one reusable matrix for the pattern transforms (null where DOMMatrix is missing: then the caches are drawn as images) */
function crnM(){if(LOOK&&LK.crnM&&!LKX.crnM)return LK.crnM();if(CRNC.M===undefined)try{CRNC.M=typeof DOMMatrix==='function'?new DOMMatrix():null}catch(e){CRNC.M=null}return CRNC.M}
function crnCacheClear(){if(LOOK&&LK.crnCacheClear&&!LKX.crnCacheClear)return LK.crnCacheClear();for(const k in CRV){CRV[k].key=null}}

/* ---------- motion state: velocities from the positions (graphics only), wheel / drum phases, the swing of the hook ---------- */
function crnMotion(c,V){if(LOOK&&LK.crnMotion&&!LKX.crnMotion)return LK.crnMotion(c,V);const now=performance.now()/1000,dt=V.t==null?0:clamp(now-V.t,0,.1);V.t=now;
 if(V.px==null){V.px=c.x;V.py=c.y;V.ph=c.h;V.vx=0;V.vy=0;V.vh=0;V.wx=0;V.wy=0;V.dr=0;V.sx=0;V.sy=0;V.svx=0;V.svy=0;V.mv=0}
 const dx=c.x-V.px,dy=c.y-V.py,dh=c.h-V.ph;V.px=c.x;V.py=c.y;V.ph=c.h;
 if(Math.abs(dx)>60||Math.abs(dy)>60){V.vx=V.vy=0;V.sx=V.sy=0;V.svx=V.svy=0;return}/* a jump (era change, reset): no swing */
 if(dt>0){const k=min(1,dt*10),vx=dx/dt,vy=dy/dt,ax=(vx-V.vx)/max(dt,.016),ay=(vy-V.vy)/max(dt,.016);V.vx+=(vx-V.vx)*k;V.vy+=(vy-V.vy)*k;V.vh+=(dh/dt-V.vh)*k;
  /* the load swings like a damped pendulum against the crane's acceleration (longer rope: slower, wider) */
  const Lr=.4+(1-c.h),w2=14/Lr,dmp=2.2;if(!RM){V.svx+=(-w2*V.sx-dmp*V.svx-ax*.012)*dt;V.svy+=(-w2*V.sy-dmp*V.svy-ay*.012)*dt;V.sx=clamp(V.sx+V.svx*dt,-3.5,3.5);V.sy=clamp(V.sy+V.svy*dt,-3.5,3.5)}}
 V.wx+=dx;V.wy+=dy;V.dr+=dh;V.mv=Math.abs(V.vx)>3?1:0;V.mt=Math.abs(V.vy)>3?1:0}

/* ---------- per frame ---------- */
function crnDraw(c){if(LOOK&&LK.crnDraw&&!LKX.crnDraw)return LK.crnDraw(c);const d=c.d,x=c.x,y=c.y;if(!inView(x,(d.y0+d.y1)/2,(d.y1-d.y0)/2+40))return;const st=crnStyle(),fut=st==='fut',P=CRP[st],man=G.crane===c.id,busy=c.state&&c.state!=='idle';
 const V=crnCache(c);crnMotion(c,V);const Gm=crnGeo(c),{g0,g1,EW,rt,rb,TW,TT,TB}=Gm,id=c.id,ose=Gm.ose,big=id==='skrap'&&CS(),hl=1-c.h,lod=dpr*zoom>=1.25;
 /* the bridge: one cropped image of the baked bridge */
 const B=V.B;if(B){const M=crnM(),dp=(t,y,h)=>{if(!t)return;const a=max(y,VY0),b=min(y+h,VY1);if(b<=a)return;
   try{if(M&&t.pat){M.a=M.d=1/B.s;M.e=x+B.XL;M.f=y;t.pat.setTransform(M);g.fillStyle=t.pat;g.fillRect(x+B.XL,a,B.W,b-a)}
    else g.drawImage(t.c,0,(a-y)*B.s,t.c.width,(b-a)*B.s,x+B.XL,a,B.W,b-a)/* (no pattern transforms: plain image) */}catch(e){}};
  dp(B.top,B.Y0,B.top&&B.top.h);dp(B.bot,B.Bm,B.bot&&B.bot.h);const nm=B.mids.length;if(nm)for(let i=0,y=B.A;y<B.Bm;i++,y+=B.PP){if(y+B.PP<VY0)continue;if(y>VY1)break;dp(B.mids[(i*2+(i>>2))%nm],y,min(B.PP,B.Bm-y))}}
 /* the gantry robot's light strips along both girders (the soft halo is baked; per frame only a thin bright line while it works,
    and a light that runs along them) */
 if(fut&&(busy||man)){const a=max(rt+8,VY0),b=min(rb-8,VY1);if(b>a){g.fillStyle=man?C.hazard:'#bff4ff';g.fillRect(x-g0-1.1,a,1,b-a);g.fillRect(x+g0+.1,a,1,b-a);
   if(busy&&!RM){const Ln=rb-rt-16,ph=(T*180)%Ln;if(rt+8+ph>a-16&&rt+8+ph<b){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(x-g0-1.2,rt+8+ph,1.4,14);g.fillRect(x+g0,rt+8+ph,1.4,14)}}}}
 /* end-carriage wheels: a mark that runs round as the bridge travels */
 if(lod&&!fut){const wl=8.4,ph=((V.wx%wl)+wl)%wl;g.fillStyle='rgba(200,205,210,.55)';for(const ry of[rt,rb]){if(ry<VY0||ry>VY1)continue;for(const wx of(ose?[-EW+5,-EW+12,EW-12,EW-5]:[-EW+5,EW-5])){const a=x+wx-wl/2+ph;g.fillRect(a,ry-2.2,.8,4.4);g.fillRect(a-wl/2<x+wx-wl/2?a+wl/2:a-wl/2,ry-2.2,.8,4.4)}}}
 /* bridge beacons on the end carriages flash while the bridge travels */
 if(V.mv&&!RM&&st!=='e0'&&st!=='e1'){const on=Math.sin(T*12+x*.01)>0;g.fillStyle=on?(fut?'#4fd8ff':'#ffb020'):(fut?'#2a8fb0':'#6a4a12');for(const[ry,o]of[[rt,-4],[rb,4]])if(ry>VY0-10&&ry<VY1+10){SK.circ(g,x+EW-2.5,ry+o,1.6);g.fill()}}
 /* trolley power: festoon loops (1975 on) / drag chain (future) from the top end to the trolley */
 if(lod&&(st==='mod'||st==='auto'||fut)){const fx=x-g1-1.5,a=rt+8,b=y+TT+2;if(b>a+4){const n=ose?9:7,seg=(b-a)/n;g.strokeStyle=fut?'#b9c4ce':'#15171a';g.lineWidth=fut?1.4:.9;g.beginPath();g.moveTo(fx,a);
   for(let i=0;i<n;i++){const y0=a+i*seg;g.quadraticCurveTo(fx-2.4-min(3,seg*.18),y0+seg/2,fx,y0+seg)}g.stroke();
   if(!fut){g.fillStyle='#3a3e44';for(let i=0;i<=n;i++)g.fillRect(fx-.9,a+i*seg-.6,1.8,1.2)}}}
 /* the hook and its load: hook offset (depth) as before, plus the swing */
 const sx=V.sx||0,sy=V.sy||0,hx=x+sx,my=y+6+10*hl+sy;
 if(id==='ose')crnLadleHook(c,V,st,x,y,hl,sx,sy);
 else{const mr=big?13+3*c.h:9+2.5*c.h;
  SK.shadow(g,hx+3+5*c.h,my+4+6*c.h,mr*1.1,mr*.75,fut?.14:.35);
  /* load first (scrap round the magnet, billets under the magnet beam, ore in the grab) */
  if(c.load>0||(c.pay&&c.pay.length)){for(let i=0;i<10;i++){const a=i/10*TAU,rr2=mr*(.8+.35*hsh(i));if(id==='mag')SK.billetBar(g,hx-14,my-6+i%3*6,28,4,.1);else if(id==='malm'){}else if(id==='skrap'&&st==='e0'){}else SK.chunk(g,hx+Math.cos(a)*rr2,my+Math.sin(a)*rr2,2.5+hsh(i*2)*2.5,hsh(i),SK.SCRAPC[i%4])}}
  /* rope falls from the trolley to the hook block (behind the trolley body, so only the part below it shows) */
  const rc=fut?'#8796a3':'#141518',rw=fut?.9:1.1;
  if(id==='malm'){for(const o of[-3.5,-1.2,1.2,3.5])SK.line(g,x+o,y+TB-8,hx+o*.8,my-4,rc,rw*.9)}
  else if(id==='mag'){for(const o of[-6,-4,4,6])SK.line(g,x+o*.5,y+TB-8,hx+o,my-3,rc,rw*.9)}
  else{SK.line(g,x-2.5,y+TB-8,hx-2.5,my-mr*.35,rc,rw);SK.line(g,x+2.5,y+TB-8,hx+2.5,my-mr*.35,rc,rw)}
  if(id==='malm')crnGrab(c,st,hx,my,mr);else if(id==='mag')crnBeamMag(c,st,hx,my);else if(st==='e0')crnHookTub(c,hx,my,mr);else crnMagnet(c,st,x,y,hx,my,mr,big,TB)}
 /* the trolley */
 const Tr=V.Tr;if(Tr){/* (a pattern fill too, see the bridge) */if(Tr.pat===undefined)try{Tr.pat=g.createPattern(Tr.cv,'no-repeat')}catch(e){Tr.pat=null}const w=Tr.cv.width/Tr.s,h=Tr.cv.height/Tr.s,M=crnM();
  if(M&&Tr.pat&&Tr.pat.setTransform){M.a=M.d=1/Tr.s;M.e=x+Tr.XL;M.f=y+Tr.YT;try{Tr.pat.setTransform(M);g.fillStyle=Tr.pat;g.fillRect(x+Tr.XL,y+Tr.YT,w,h)}catch(e){}}else try{g.drawImage(Tr.cv,x+Tr.XL,y+Tr.YT,w,h)}catch(e){}}
 if(lod&&!fut){/* trolley wheels turn; the drum turns and carries more rope the higher the hook is */
  const rx=(g0+g1)/2,wl=5.2,ph=((V.wy%wl)+wl)%wl;g.fillStyle='rgba(200,205,210,.6)';for(const sg of[-1,1])for(const wy of[TT+2.5,TB-3.5])g.fillRect(x+sg*rx-1.4,y+wy-wl/2+ph,2.8,.6);
  const drums=ose?[[TT+4,5.2],[TB-9.4,5.2]]:id==='malm'?[[TT+3.6,4],[TT+8.6,4]]:[[TT+3.6,5.6]];const dx0=x-TW+(ose?3.5:3),dw=TW*(ose?1.15:1.1),wound=.2+.8*c.h,ww=dw*wound;
  for(const[dy,dh]of drums){const y0=y+dy,x0=dx0+(dw-ww)/2,pp=((V.dr*40)%1.2+1.2)%1.2;g.fillStyle='rgba(20,21,24,.75)';g.fillRect(x0,y0+.4,ww,dh-.8);
   g.strokeStyle='rgba(170,176,184,.55)';g.lineWidth=.35;g.beginPath();for(let xx=x0+pp;xx<x0+ww;xx+=1.2){g.moveTo(xx,y0+.5);g.lineTo(xx+.5,y0+dh-.5)}g.stroke()}}
 if(fut&&busy&&!RM){/* lidar ring under the gantry trolley while it works */const ph=(T*1.4)%1;g.strokeStyle=`rgba(79,216,255,${.4*(1-ph)})`;g.lineWidth=1.2;SK.circ(g,x,my+2,10+ph*26);g.stroke()}
 /* trolley beacon (the glow is added in the light pass, 5c) */
 {const b=crnBeaconPt(c);const on=busy&&!RM&&Math.sin(T*9+c.x*.02)>0;if(busy){g.fillStyle=on?(fut?'#9ff0ff':'#ffd060'):(fut?'#4fd8ff':'#c98018');SK.circ(g,b.x,b.y,1.5);g.fill()}}
 /* while you steer it (kept for the old manual mode) */
 if(man){g.strokeStyle=C.hazard;g.lineWidth=2;g.setLineDash([5,4]);g.lineDashOffset=-T*20;SK.circ(g,x,y,34);g.stroke();g.setLineDash([]);const j=c.job;if(j){const t=c.state==='toPick'||c.state==='idle'?j.from:j.to;if(t){g.strokeStyle='rgba(245,197,24,.8)';g.lineWidth=2;SK.circ(g,t.x,t.y,26+Math.sin(T*6)*3);g.stroke()}}}}
/* where the trolley beacon sits (for the glow pass) */
function crnBeaconPt(c){if(LOOK&&LK.crnBeaconPt&&!LKX.crnBeaconPt)return LK.crnBeaconPt(c);const G=crnGeo(c),TW=G.TW;return{x:c.x+(c.id==='skrap'||c.id==='mag'?-TW+3:TW-3),y:c.y+G.TT+2.5}}
/* the cab driver: where an operator sits in the cab (null: no cab – from 2030 on he walks with the radio remote on the end walkway) */
function crnCabPt(c){if(LOOK&&LK.crnCabPt&&!LKX.crnCabPt)return LK.crnCabPt(c);const st=crnStyle(),G=crnGeo(c);if(st==='fut')return null;if(st==='auto')return{x:c.x+G.g1+2,y:G.rb-16,remote:1};
 return{x:c.x-G.g1-8+(G.g1-G.g0+9)*.3,y:G.rb-40+22*.65}}
function crnDriver(c,col){if(LOOK&&LK.crnDriver&&!LKX.crnDriver)return LK.crnDriver(c,col);const p=crnCabPt(c);if(!p||!inView(p.x,p.y,30))return;
 if(p.remote){/* standing on the walkway with the belly box of the radio remote */g.fillStyle='rgba(0,0,0,.25)';SK.circ(g,p.x+1.5,p.y+2,4);g.fill();g.fillStyle=col;SK.circ(g,p.x,p.y,3.6);g.fill();g.fillStyle='#f8f6ee';SK.circ(g,p.x,p.y-.6,2.6);g.fill();
  g.fillStyle='#2b2f35';g.fillRect(p.x-2,p.y+2.6,4,2.2);g.fillStyle='#ff5a3c';g.fillRect(p.x-.5,p.y+3,1,1);return}
 /* seen through the roof window of the cab */g.fillStyle=col;SK.circ(g,p.x,p.y,2.6);g.fill();g.fillStyle='#f8f6ee';SK.circ(g,p.x,p.y-.8,1.9);g.fill()}

/* ---------- hook gear ---------- */
/* hook block with two sheaves */
function crnBlock(st,x,y,w){if(LOOK&&LK.crnBlock&&!LKX.crnBlock)return LK.crnBlock(st,x,y,w);const fut=st==='fut';g.fillStyle=fut?'#e7ecf1':st==='mod'||st==='auto'?'#d8a71e':'#3a3d42';SK.rr(g,x-w/2,y-2.6,w,5.2,1.2);g.fill();g.strokeStyle=fut?'rgba(120,138,156,.7)':'rgba(0,0,0,.55)';g.lineWidth=.5;SK.rr(g,x-w/2,y-2.6,w,5.2,1.2);g.stroke();
 g.fillStyle=fut?'#9fb0bf':'#1b1c1f';g.fillRect(x-w/2+1.4,y-1.4,1.2,2.8);g.fillRect(x+w/2-2.6,y-1.4,1.2,2.8)}
/* lifting magnet: ribbed disc, junction box, chains to the hook block, the power cable from the trolley's cable reel; a lamp lights
   while the magnet is energised (as before: the charging crane carries the big one) */
function crnMagnet(c,st,tx,ty,x,my,mr,big,TB){if(LOOK&&LK.crnMagnet&&!LKX.crnMagnet)return LK.crnMagnet(c,st,tx,ty,x,my,mr,big,TB);const fut=st==='fut',on=c.load>0;
 /* power cable: a slack curve from the reel to the magnet's junction box */
 const cr=crnGeo(c);g.strokeStyle=fut?'#8796a3':'#0d0e10';g.lineWidth=1.1;g.beginPath();g.moveTo(tx+cr.TW-3.4,ty+cr.TT+5);g.quadraticCurveTo(tx+cr.TW+2+(x-tx),(ty+my)/2+3,x+3,my-1.5);g.stroke();
 if(fut){const gr=g.createRadialGradient(x-mr*.4,my-mr*.4,1,x,my,mr);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#cbd4dc');g.fillStyle=gr;SK.circ(g,x,my,mr);g.fill();
  g.strokeStyle=on?FPAL.c:FPAL.t;g.lineWidth=1.8;SK.circ(g,x,my,mr-1);g.stroke();g.strokeStyle='rgba(120,138,156,.45)';g.lineWidth=.6;for(let i=0;i<6;i++){const a=i/6*TAU;SK.line(g,x+Math.cos(a)*mr*.42,my+Math.sin(a)*mr*.42,x+Math.cos(a)*mr*.8,my+Math.sin(a)*mr*.8,'rgba(120,138,156,.45)',.6)}
  g.fillStyle=FPAL.d2;SK.circ(g,x,my,mr*.36);g.fill();crnBlock(st,x,my-mr*.15,7);if(on&&!RM){g.strokeStyle=`rgba(79,216,255,${.35+.25*Math.sin(T*9)})`;g.lineWidth=2;SK.circ(g,x,my,mr+3);g.stroke()}return}
 const body=st==='e1'?'#2e2b28':'#2a2c31';g.fillStyle=body;SK.circ(g,x,my,mr);g.fill();
 g.strokeStyle=st==='e1'||st==='mid'?'#5a5f58':'#e0b020';g.lineWidth=2.2;SK.circ(g,x,my,mr);g.stroke();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.6;SK.circ(g,x,my,mr-1.3);g.stroke();
 /* cast ribs */g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.1;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.2;g.moveTo(x+Math.cos(a)*mr*.5,my+Math.sin(a)*mr*.5);g.lineTo(x+Math.cos(a)*mr*.9,my+Math.sin(a)*mr*.9)}g.stroke();
 g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.6;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.32;g.moveTo(x+Math.cos(a)*mr*.5,my+Math.sin(a)*mr*.5);g.lineTo(x+Math.cos(a)*mr*.88,my+Math.sin(a)*mr*.88)}g.stroke();
 g.fillStyle='#3f434a';SK.circ(g,x,my,mr*.45);g.fill();
 /* three chains from the lugs on the rim to the hook block */g.strokeStyle='#5d6168';g.lineWidth=.9;g.setLineDash([1.2,.8]);g.beginPath();for(let i=0;i<3;i++){const a=i/3*TAU-PI/2;g.moveTo(x+Math.cos(a)*mr*.78,my+Math.sin(a)*mr*.78);g.lineTo(x,my-mr*.2)}g.stroke();g.setLineDash([]);
 for(let i=0;i<3;i++){const a=i/3*TAU-PI/2;g.fillStyle='#55595f';g.fillRect(x+Math.cos(a)*mr*.78-1,my+Math.sin(a)*mr*.78-1,2,2)}
 crnBlock(st,x,my-mr*.2,7);
 /* junction box and the lamp */g.fillStyle='#55595f';g.fillRect(x+1.5,my+mr*.2,5,3.4);g.fillStyle=on?'#ff5a3c':'#5a2a24';SK.circ(g,x+4,my+mr*.2+1.7,1.2);g.fill();
 if(on&&!RM){g.strokeStyle=`rgba(140,200,255,${.35+.25*Math.sin(T*9)})`;g.lineWidth=2;SK.circ(g,x,my,mr+3);g.stroke()}}
/* 1880: no lifting magnets yet – a ramshorn hook and a chain-slung scrap box */
function crnHookTub(c,x,my,mr){if(LOOK&&LK.crnHookTub&&!LKX.crnHookTub)return LK.crnHookTub(c,x,my,mr);const w=mr*2.1,h=mr*1.6,full=c.load>0;g.fillStyle='#2e2924';g.fillRect(x-w/2,my-h/2,w,h);g.fillStyle='#1b1714';g.fillRect(x-w/2+1.5,my-h/2+1.5,w-3,h-3);
 if(full)for(let q=0;q<9;q++)SK.chunk(g,x+(hsh(q)-.5)*(w-6),my+(hsh(q*3)-.5)*(h-6),2.2+hsh(q*2)*1.6,hsh(q*5),SK.SCRAPC[q%4]);
 g.strokeStyle='#4a443d';g.lineWidth=1;g.strokeRect(x-w/2+.5,my-h/2+.5,w-1,h-1);CK.rivets(g,x-w/2+1,my-h/2+1,x+w/2-1,my-h/2+1,2.5,'#6b6158',.6);
 g.strokeStyle='#5d564e';g.lineWidth=.8;g.setLineDash([1.2,.8]);g.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.moveTo(x+a*(w/2-1),my+b*(h/2-1));g.lineTo(x,my-2)}g.stroke();g.setLineDash([]);
 crnBlock('e0',x,my-4,7);g.strokeStyle='#3a3d42';g.lineWidth=1.6;g.beginPath();g.arc(x+1.2,my-1,2.2,-PI*.7,PI*.6);g.stroke()}
/* the ore grab (clamshell): open while it is lowered to bite and while it dumps, closed when it lifts */
function crnGrab(c,st,x,my,mr){if(LOOK&&LK.crnGrab&&!LKX.crnGrab)return LK.crnGrab(c,st,x,my,mr);const fut=st==='fut',full=c.load>0,s0=c.state;let open=full?(s0==='lower'?1-c.h:0):(s0==='toPick'||s0==='down'||s0==='idle'?1:s0==='up2'?.5:0);open=clamp(open,0,1);
 const w=mr*2.1,h=mr*1.6,gap=open*4.5,col=fut?'#eef2f5':st==='e0'||st==='e1'?'#3a3530':st==='mid'?'#5d6a61':'#d8a71e',dk=mix(col,'#000000',.45);
 for(const sg of[-1,1]){const x0=sg<0?x-w/2-gap:x+gap,ww=w/2;g.fillStyle=dk;SK.rr(g,x0,my-h/2,ww,h,2);g.fill();g.fillStyle=col;SK.rr(g,x0+.6,my-h/2+.6,ww-1.2,h-1.8,2);g.fill();
  /* the shell's stiffening ribs and the teeth along the cutting lip */g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.6;g.beginPath();for(let k=1;k<4;k++){const yy=my-h/2+k*h/4;g.moveTo(x0+1,yy);g.lineTo(x0+ww-1,yy)}g.stroke();
  g.fillStyle='#202226';const lip=sg<0?x0+ww-1:x0;for(let k=0;k<4;k++)g.fillRect(lip,my-h/2+1.5+k*(h-3)/3.4,1,1.6)}
 if(full&&open<.6){for(let i=0;i<7;i++){g.fillStyle=i%2?'#6b3d33':'#4a3a36';SK.circ(g,x+(hsh(i)-.5)*w*.7,my+(hsh(i*3)-.5)*h*.6,1.6+hsh(i*2));g.fill()}}
 /* the head with the closing sheaves and the rods to the shells */g.strokeStyle=fut?'#9fb0bf':'#2a2d31';g.lineWidth=1;g.beginPath();g.moveTo(x-3,my-2);g.lineTo(x-w/2-gap+2,my-h/2+1);g.moveTo(x+3,my-2);g.lineTo(x+w/2+gap-2,my-h/2+1);g.stroke();
 crnBlock(st,x,my-3,8)}
/* the billet magnet beam: a spreader with three rectangular magnets, the cable to its junction box */
function crnBeamMag(c,st,x,my){if(LOOK&&LK.crnBeamMag&&!LKX.crnBeamMag)return LK.crnBeamMag(c,st,x,my);const fut=st==='fut',on=c.pay&&c.pay.length;g.fillStyle=fut?'#dfe6ec':'#2a2c31';SK.rr(g,x-17,my-3,34,5,1.2);g.fill();
 for(const o of[-12,0,12]){g.fillStyle=fut?'#f5f8fa':'#34373d';SK.rr(g,x+o-4,my-5,8,9,1.2);g.fill();g.strokeStyle=fut?(on?FPAL.c:FPAL.t):st==='mod'||st==='auto'?'#e0b020':'#5a5f58';g.lineWidth=1;SK.rr(g,x+o-4,my-5,8,9,1.2);g.stroke();
  g.fillStyle=on?(fut?'#4fd8ff':'#ff5a3c'):(fut?'#9fb0bf':'#5a2a24');g.fillRect(x+o-.8,my-1.2,1.6,1.6)}
 g.strokeStyle=fut?'#8796a3':'#0d0e10';g.lineWidth=.9;g.beginPath();g.moveTo(x+12,my-5);g.quadraticCurveTo(x+16,my-12,x+8,my-16);g.stroke();crnBlock(st,x,my-5,9)}
/* the ladle crane's lifting beam (traverse): a block on the main hoist ropes, the beam, two hanger plates with laminated hooks that
   take the ladle's trunnions. Over a carried ladle the beam sits at the trunnions; empty it hangs lower with the hooks open. */
function crnLadleHook(c,V,st,x,y,hl,sx,sy){if(LOOK&&LK.crnLadleHook&&!LKX.crnLadleHook)return LK.crnLadleHook(c,V,st,x,y,hl,sx,sy);const fut=st==='fut',L=c.pay,carry=!!L&&L.state==='carried',r=26*1.12,tr=r*1.07;
 const bx=carry?L.x:x+sx,by=carry?L.y+1:y+6+10*hl+sy,G=crnGeo(c);
 if(!carry)SK.shadow(g,bx+3+5*c.h,by+4+6*c.h,tr*.9,5,fut?.12:.3);
 const rc=fut?'#8796a3':'#141518';for(const o of[-6,-3,3,6])SK.line(g,x+o,y+G.TB-6,bx+o*.9,by-1,rc,1);
 const col=fut?'#eef2f5':st==='e0'||st==='e1'?'#2f2b27':st==='mid'?'#4f5a53':'#c99a18',dk=fut?'#a9b6c2':'#16171a';
 /* the beam */g.fillStyle=dk;SK.rr(g,bx-tr-2,by-3,2*tr+4,6,1.5);g.fill();g.fillStyle=col;SK.rr(g,bx-tr-1.4,by-2.5,2*tr+2.8,4.4,1.2);g.fill();
 if(st==='mod'||st==='auto'){CK.haz(g,bx-tr-1.4,by-2.5,5,4.4,1.5);CK.haz(g,bx+tr-3.6,by-2.5,5,4.4,1.5)}
 if(st==='e1'||st==='mid'||st==='e0')CK.rivets(g,bx-tr+2,by-.3,bx+tr-2,by-.3,3,mix(col,'#ffffff',.3),.6);
 /* the two hanger plates with their laminated hooks; open (turned out) while no ladle hangs in them */
 for(const sg of[-1,1]){const hx=bx+sg*tr,op=carry?0:2;g.fillStyle=fut?'#dfe6ec':'#2a2c31';g.fillRect(hx-2+sg*op,by-4,4,9);g.fillStyle=fut?'#b9c4ce':'#55595f';for(let k=0;k<3;k++)g.fillRect(hx-1.6+sg*op,by-3+k*2.6,3.2,.6);
  g.strokeStyle=fut?'#8796a3':'#0d0e10';g.lineWidth=1.4;g.beginPath();g.arc(hx+sg*op,by+4.5,2.2,sg<0?-PI*.1:PI*1.1,sg<0?PI*.9:PI*2.1);g.stroke()}
 crnBlock(st,bx,by-1,11)}
/* ---------- the runways (baked into the floor by 2_gfx / 5e): runway beam, rail with clips, hall columns with crane brackets,
   the conductor along the top runway (bare copper wires on insulators until 1960, an enclosed conductor bar from 1975), the drive rope
   of the 1880 crane along the bottom runway. No module state here: the floor may be baked before this file has run. ---------- */
function crnRunway(f,id,stF){if(LOOK&&LK.crnRunway&&!LKX.crnRunway)return LK.crnRunway(f,id,stF);const c=CRN[id];if(!c)return;const st=stF||crnStyle(),fut=st==='fut',old=st==='e0'||st==='e1',R=crnRails(id,c),x0=c.x0-6,w=c.x1-c.x0+12;
 for(const[y,top]of[[R[0],1],[R[1],0]]){
  if(fut){f.fillStyle='#c3ccd4';f.fillRect(x0,y-4.5,w,9);f.fillStyle='#b4c0cb';f.fillRect(x0,y-3,w,6);f.fillStyle='#e7ecf1';f.fillRect(x0,y-1,w,2);f.fillStyle='rgba(60,205,240,.7)';f.fillRect(x0,top?y-3.6:y+2.4,w,1.2);
   for(let x=x0+40;x<x0+w-10;x+=120){f.fillStyle='#dfe6eb';f.fillRect(x-4,top?y-13:y+4.5,8,8.5);f.strokeStyle='rgba(120,138,156,.5)';f.lineWidth=.6;f.strokeRect(x-4,top?y-13:y+4.5,8,8.5)}continue}
  /* hall columns with the crane bracket under the runway beam */
  for(let x=x0+40;x<x0+w-10;x+=120){const cy=top?y-15:y+4.5;f.fillStyle='rgba(0,0,0,.25)';f.fillRect(x-3,cy+2,10,10.5);f.fillStyle=old?'#2c2824':'#2e3238';f.fillRect(x-5,cy,10,10.5);f.fillStyle=old?'#3e3832':'#454b53';f.fillRect(x-5,cy,10,1.2);f.fillStyle='rgba(0,0,0,.4)';f.fillRect(x-.6,cy,1.2,10.5);
   if(old)for(let k=0;k<4;k++){f.fillStyle='#5a5047';f.fillRect(x-4+k*2.6,top?cy+1.6:cy+8.4,.8,.8)}}
  /* runway beam (top flange) */
  f.fillStyle=old?'#1f1c19':'#1c1e22';f.fillRect(x0,y-4.5,w,9);f.fillStyle=old?'#36312b':'#30343a';f.fillRect(x0,y-4.5,w,1);f.fillRect(x0,y+3.5,w,1);
  if(old)for(let x=x0+2;x<x0+w;x+=3){f.fillStyle='#4d453d';f.fillRect(x,y-4,.7,.7);f.fillRect(x,y+3.3,.7,.7)}
  /* rail with its clamps */
  for(let x=x0+4;x<x0+w;x+=14){f.fillStyle='#3d4148';f.fillRect(x,y-2.8,2.4,1.2);f.fillRect(x,y+1.6,2.4,1.2)}
  f.fillStyle='#0f1012';f.fillRect(x0,y-1.6,w,3.2);f.fillStyle=old?'#6e6860':'#7f868f';f.fillRect(x0,y-1,w,2);f.fillStyle='rgba(255,255,255,.18)';f.fillRect(x0,y-1,w,.6);
  if(top){/* the conductor the bridge takes its power from */const cy=y-10.4;
   if(old||st==='mid'){for(let x=x0+10;x<x0+w;x+=36){f.fillStyle='#2a2420';f.fillRect(x-.6,cy-2.6,1.2,5.2);for(let k=0;k<3;k++){f.fillStyle='#d9d2c4';f.fillRect(x-1,cy-1.6+k*1.4,2,.8)}}
    f.fillStyle='rgba(176,112,62,.9)';for(let k=0;k<3;k++)f.fillRect(x0,cy-1.3+k*1.4,w,.4)}
   else{f.fillStyle='#2a2d31';for(let x=x0+8;x<x0+w;x+=24)f.fillRect(x-.6,cy-2.4,1.2,4.8);f.fillStyle='#d09a2c';f.fillRect(x0,cy-1.1,w,2.2);f.fillStyle='rgba(0,0,0,.35)';f.fillRect(x0,cy+.6,w,.5);
    f.fillStyle='#c0392b';for(let x=x0+60;x<x0+w;x+=180)f.fillRect(x,cy-1.1,3,2.2)}}
  else if(st==='e0'){/* the cotton drive rope of the rope-driven crane, on guide pulleys */f.fillStyle='#b9a888';f.fillRect(x0,y+7.5,w,.9);for(let x=x0+20;x<x0+w;x+=60){f.fillStyle='#2a2420';SK.circ(f,x,y+8,1.6);f.fill()}}}}
