/* 5f_fut_down – the downstream half in the future eras (FUT(): era ≥ 8): enclosed white modules with teal light strips,
   a glass caster cut by laser, autonomous electric cargo pods instead of trucks, self-propelled rail wagons on a clean guideway,
   a wind-assisted autonomous ship with rigid wing sails, and holographic sale pads. Same positions, hitboxes and sim as before:
   each draw function in 5_draw.js has a one-line hook `if(FUT()&&futX())return;` at its top. */
const FD={W0:'#f3f7f9',W1:'#cdd7de',W2:'#9fadb8',GL:'#8fc4dc',TE:'#35e0cf',TE2:'#b8fff6',BL:'#6ab0ff',SL:'#56616b'};
/* ---- static art is drawn once into offscreen canvases (phone performance) ---- */
const FDC={};
function fdCache(key,w,h,pad,fn){let c=FDC[key];if(c)return c;c=document.createElement('canvas');const K=2;c.width=Math.max(1,Math.ceil((w+pad*2)*K));c.height=Math.max(1,Math.ceil((h+pad*2)*K));
 const q=c.getContext('2d');if(q){q.scale(K,K);q.translate(pad,pad);try{fn(q)}catch(e){}}c._p=pad;c._w=w+pad*2;c._h=h+pad*2;return FDC[key]=c}
function fdBlit(c,x,y){try{g.drawImage(c,x-c._p,y-c._p,c._w,c._h)}catch(e){}}
/* a white module: soft shadow, light top-down gradient, crisp bevel; o.win = dark glass windows [x,y,w,h] in local coordinates */
function fdBody(q,w,h,o){o=o||{};const r=o.r==null?8:o.r;
 q.fillStyle='rgba(40,55,70,.18)';SK.rr(q,3,5,w,h,r);q.fill();
 const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,o.c0||FD.W0);gr.addColorStop(1,o.c1||FD.W1);q.fillStyle=gr;SK.rr(q,0,0,w,h,r);q.fill();
 q.strokeStyle='rgba(16,26,34,.45)';q.lineWidth=1;SK.rr(q,.5,.5,w-1,h-1,r);q.stroke();
 q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=1;SK.rr(q,1.6,1.6,w-3.2,h-3.2,Math.max(0,r-1.6));q.stroke();
 if(DPK)dpEdge(q,0,0,w,h,r,1);
 for(const d of o.win||[]){const wr=o.wr==null?3:o.wr,wg=q.createLinearGradient(d[0],d[1],d[0]+d[2]*.4,d[1]+d[3]);wg.addColorStop(0,'#c4e6f4');wg.addColorStop(.55,'#9fcde2');wg.addColorStop(1,'#b6def0');q.fillStyle=wg;SK.rr(q,d[0],d[1],d[2],d[3],wr);q.fill();
  q.save();SK.rr(q,d[0],d[1],d[2],d[3],wr);q.clip();q.fillStyle='rgba(255,255,255,.28)';const sw=min(d[2],d[3]);q.beginPath();q.moveTo(d[0]+d[2]*.2,d[1]);q.lineTo(d[0]+d[2]*.2+sw*.3,d[1]);q.lineTo(d[0]+d[2]*.2+sw*.3-d[3]*.6,d[1]+d[3]);q.lineTo(d[0]+d[2]*.2-d[3]*.6,d[1]+d[3]);q.closePath();q.fill();q.restore();
  q.strokeStyle='rgba(60,110,140,.45)';q.lineWidth=1;SK.rr(q,d[0]+.5,d[1]+.5,d[2]-1,d[3]-1,wr);q.stroke()}
 for(const v of o.vent||[]){q.fillStyle='rgba(40,55,66,.28)';for(let i=0;i<v[3];i++)q.fillRect(v[0]+i*4,v[1],2,v[2])}}
function fdMod(key,x,y,w,h,o){fdBlit(fdCache('m'+key+'|'+w+'x'+h,w,h,8,q=>fdBody(q,w,h,o)),x,y)}
/* a teal light strip with a travelling bright pulse */
function fdStrip(x0,y0,x1,y1,on,ph,col){col=col||FD.TE;const L=Math.max(1,hyp(x1-x0,y1-y0));g.lineCap='round';g.strokeStyle=rgba(col,on?.75:.3);g.lineWidth=2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
 if(on&&!RM){const k=((T*.55+(ph||0))%1+1)%1,ux=(x1-x0)/L,uy=(y1-y0)/L,px=lerp(x0,x1,k),py=lerp(y0,y1,k),s=Math.min(16,L*.25);g.strokeStyle=FD.TE2;g.lineWidth=2.2;g.beginPath();g.moveTo(px-ux*s,py-uy*s);g.lineTo(px+ux*s,py+uy*s);g.stroke()}g.lineCap='butt'}
function fdLed(x,y,on,col){col=col||FD.TE;g.fillStyle=on?col:'#3a4650';SK.circ(g,x,y,1.8);g.fill();if(on){g.fillStyle=rgba(col,.25);SK.circ(g,x,y,4);g.fill()}}
/* glass: a faint tint, a white frame and two diagonal reflections */
function fdGlass(x,y,w,h,r,frame){g.fillStyle='rgba(150,230,240,.09)';SK.rr(g,x,y,w,h,r);g.fill();
 g.save();SK.rr(g,x,y,w,h,r);g.clip();g.fillStyle='rgba(255,255,255,.07)';const s=Math.min(w,h);g.beginPath();g.moveTo(x+w*.15,y);g.lineTo(x+w*.15+s*.35,y);g.lineTo(x+w*.15+s*.35-h,y+h);g.lineTo(x+w*.15-h,y+h);g.closePath();g.fill();
 g.beginPath();g.moveTo(x+w*.6,y);g.lineTo(x+w*.6+s*.12,y);g.lineTo(x+w*.6+s*.12-h,y+h);g.lineTo(x+w*.6-h,y+h);g.closePath();g.fill();g.restore();
 if(frame!==false){g.strokeStyle='rgba(235,243,247,.9)';g.lineWidth=frame||3;SK.rr(g,x,y,w,h,r);g.stroke()}}
const fdAdd=fn=>{g.globalCompositeOperation='lighter';try{fn()}finally{g.globalCompositeOperation='source-over'}};

/* ================= continuous caster: glass enclosure, laser cutting ================= */
function futCaster(){if(LOOK&&LK.futCaster&&!LKX.futCaster)return LK.futCaster();if(!B_('strang')||!inView(1540,830,320))return true;const n=nStr(),flow=CAST.flow,cx=CUTX(),v=castV(),nOn=flow?min(n,CAST.nOn||n):n,osc=RM?0:Math.sin((CAST.pos||0)*TAU*2.2);
 const y0=TD.y0,y1=TD.y1;
 /* clean slab under the strand line, cooling bed as a white frame with a dark deck */
 g.fillStyle='#d3dce3';SK.rr(g,1484,y0-12,170,y1-y0+24,8);g.fill();g.strokeStyle='rgba(32,178,166,.5)';g.lineWidth=1;SK.rr(g,1484.5,y0-11.5,169,y1-y0+23,8);g.stroke();
 fdMod('cbed',1652,668,110,326,{r:8,win:[[6,6,98,314]]});
 const step=RM||!bedRun()?0:Math.sin(T*2.4)*2.5;g.strokeStyle='rgba(120,200,210,.35)';g.lineWidth=1.4;g.beginPath();for(let r=0;r<6;r++){const xx=1664+r*17,dy=r%2?step:0;g.moveTo(xx,676+dy);g.lineTo(xx,984+dy)}g.stroke();
 fdStrip(1658,671,1756,671,flow,.1);fdStrip(1658,991,1756,991,flow,.6);
 fdTurret();fdTundish(n);fdShroudPark();
 g.fillStyle=rgba(FD.TE,.6);g.fillRect(TD.x1+1,TD.y0+4,2,TD.y1-TD.y0-8);
 let sg=null;if(flow){sg=g.createLinearGradient(MCX+11,0,cx,0);sg.addColorStop(0,heat(.97));sg.addColorStop(.3,heat(.8));sg.addColorStop(.62,heat(.66));sg.addColorStop(1,heat(.56))}
 const off=RM?0:((CAST.pos||0)*v)%9,l0=lv('endless')&&B_('strang')?n-nOn:0;
 for(let i=0;i<8;i++){const y=SY(i),on=i<n,fl=flow&&laneOn(i,n,nOn);
  if(!on){/* not bought yet: a white blanking plate over the mould position */SK.box(g,MCX-11,y-11,22,22,'#c3ccd3','#7d8a95',4);g.fillStyle='#8f9ca7';g.fillRect(MCX-6,y-1,12,2);SK.box(g,WSX,y-11,26,22,'#c3ccd3',null,4);continue}
  for(let rx=1572;rx<1650;rx+=10){g.fillStyle='#9fb0bd';g.fillRect(rx,y-8,3,16);g.fillStyle='rgba(200,240,245,.25)';g.fillRect(rx,y-8,1,16)}
  if(fl){g.fillStyle=sg;g.fillRect(MCX+10,y-4.5,cx-MCX-10,9);g.fillStyle='rgba(60,20,10,.1)';for(let xx=1540+off;xx<cx;xx+=9)g.fillRect(xx,y-4.5,1,9);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(MCX+10,y-4.5,cx-MCX-10,2)}
  /* mould in a white water jacket, status light on the side */
  const o=osc*.7;SK.box(g,MCX-11,y-11+o*.4,22,22,'#eef3f6','#6f7e8a',5);g.fillStyle='#c27c3e';g.fillRect(MCX-6.5-o*.3,y-6.5-o*.3,13+o*.6,13+o*.6);
  g.fillStyle=fl?heat(.9+.08*(RM?.5:Math.sin(T*13+i))):'#8a7468';g.fillRect(MCX-4.5,y-4.5,9,9);fdLed(MCX-8.5,y-8,fl);
  if(fl&&CAST.tlev>.02){g.strokeStyle='rgba(255,236,170,.95)';g.lineWidth=2;g.beginPath();g.moveTo(TD.x1-8,y);g.lineTo(MCX,y);g.stroke()}
  /* withdrawal unit: white roll housings */
  SK.box(g,WSX,y-13,26,5,'#e6ecf0','#6f7e8a',2);SK.box(g,WSX,y+8,26,5,'#e6ecf0','#6f7e8a',2);
  for(const rx of[WSX+6,WSX+19]){g.fillStyle='#aab6c0';g.fillRect(rx-3,y-8,6,16);g.fillStyle='rgba(0,0,0,.3)';const k=fl&&!RM?(((CAST.pos||0)*v*.25)%4):0;g.fillRect(rx-3,y-8+k*4,6,1.5);g.fillRect(rx-3,y-8+((k*4+8)%16),6,1.5)}}
 /* mist inside the closed spray chamber */
 if(flow&&!RM){g.save();g.beginPath();g.rect(1488,y0-8,82,y1-y0+16);g.clip();SK.parts(10+nOn*2,.55,9,T,(f,a,b)=>{const y=SY(l0+floor(b*nOn*.999));g.fillStyle=`rgba(225,245,250,${.22*(1-f)})`;SK.circ(g,1492+a*70+f*6,y-4-f*12,3+f*7);g.fill()});g.restore()}
 /* the glass enclosure over the spray chamber and the withdrawal units, one pane per strand */
 {const gx=1486,gw=86,gy=SY(0)-18,gh=SY(n-1)-SY(0)+36;fdGlass(gx,gy,gw,gh,7,3);g.strokeStyle='rgba(235,243,247,.75)';g.lineWidth=1.5;for(let i=0;i<n-1;i++){const yy=(SY(i)+SY(i+1))/2;g.beginPath();g.moveTo(gx,yy);g.lineTo(gx+gw,yy);g.stroke()}
  fdStrip(gx+6,gy-1,gx+gw-6,gy-1,flow,0);fdStrip(gx+6,gy+gh+1,gx+gw-6,gy+gh+1,flow,.5)}
 for(const r of CAST.run){if(r.x>cx)SK.billetBar(g,r.x-40,SY(r.lane),40,9,.5);else if(!(flow&&laneOn(r.lane,n,nOn)))SK.billetBar(g,max(MCX+12,r.x-40),SY(r.lane),min(40,r.x-MCX-12),9,.55);if(r.dd&&r.x>ARCHX+20)defRing(max(MCX+12,r.x-40),SY(r.lane),min(40,r.x-MCX-12))}
 for(const b of CAST.bed){const k=b.it.hot?clamp(.62-(b.va||0)*.055,.07,.62):.07;SK.billetBar(g,1658,b.y,98,7,k);if(b.it.dd)defRing(1658,b.y,98)}
 if(elOn()&&flow&&elDiv()<.6){const y=SY(n-1);g.fillStyle=sg||heat(.6);g.fillRect(MCX+10,y-4.5,cx-MCX-10,9)}
 /* laser cutting gantry: a white beam across the strands, one laser head per strand that flies with the strand while it cuts */
 {const gxb=cx+13,ga=SY(0)-20,gb=SY(n-1)+20;SK.shadow(g,gxb+3,(ga+gb)/2+4,6,(gb-ga)/2,.25);SK.box(g,gxb-4,ga,8,gb-ga,'#eef3f6','#6f7e8a',3);fdStrip(gxb,ga+5,gxb,gb-5,flow,.3);
  for(let i=0;i<n;i++){const y=SY(i),cut=CAST.cut.find(c=>c.lane===i),ph=cut?cut.t/.6:0,carX=cx-4+(cut?ph*10:0),hy=y-15;
   g.fillStyle='rgba(200,215,225,.6)';g.fillRect(carX,hy+2,gxb-carX,2);SK.box(g,carX-5,hy-4,11,9,'#f4f8fa','#6f7e8a',3);g.fillStyle='#14202a';SK.circ(g,carX,hy+1,2.4);g.fill();
   if(cut&&ph<.8){const ny=lerp(y-6,y+6,ph/.8);
    g.strokeStyle='rgba(255,210,150,.95)';g.lineWidth=1.4;g.beginPath();g.moveTo(carX,y-6);g.lineTo(carX,ny);g.stroke();/* the glowing kerf */
    fdAdd(()=>{g.strokeStyle='rgba(120,255,240,.55)';g.lineWidth=3.5;g.beginPath();g.moveTo(carX,hy+1);g.lineTo(carX,ny);g.stroke();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.1;g.stroke();glowC(carX,ny,16,'#7ff5e8',.9);glowC(carX,ny,7,'#ffffff',.9)});
    if(!RM)SK.parts(12,3.2,i*7,T,(ff,a,b)=>{g.fillStyle=`rgba(${200+55*a|0},${240+15*b|0},255,${1-ff})`;SK.circ(g,carX+(a-.2)*14*ff,ny+(b-.5)*6*ff+ff*10,.8+1.1*(1-ff));g.fill()})}
   else fdLed(carX,hy+1,flow&&laneOn(i,n,nOn),FD.TE)}}
 fdCastTech(n,nOn);return true}

/* ---- the caster's head in the future look: a white slewing turret with teal arms, a white tundish car with glass lid ports,
   and the casting-tech add-ons (EMS rings, induction lid heaters, IR camera, inspection arch, grinding robot) in the same language.
   Same geometry as drawTurret/drawTundish/drawCastTech (5_draw.js), so the ladles and the stream still land where they did. ---- */
function fdTurret(){const x=TUR.x,y=TUR.y,R=TUR.R,two=lv('turret')>0;
 SK.shadow(g,x+4,y+6,34,31,.18);g.fillStyle='#f3f7f9';circ(x,y,32);g.fill();g.strokeStyle='rgba(120,138,156,.75)';g.lineWidth=1.2;circ(x,y,32);g.stroke();
 g.strokeStyle=rgba('#20b2a6',.55);g.lineWidth=1.4;circ(x,y,28.5);g.stroke();
 g.strokeStyle='#c3ced6';g.lineWidth=3.2;circ(x,y,23);g.stroke();
 g.strokeStyle='#8d9aa7';g.lineWidth=1.1;g.beginPath();for(let i=0;i<28;i++){const a=CAST.ang+i/28*TAU;g.moveTo(x+Math.cos(a)*20.5,y+Math.sin(a)*20.5);g.lineTo(x+Math.cos(a)*25.6,y+Math.sin(a)*25.6)}g.stroke();
 g.lineCap='round';g.lineJoin='round';
 for(let s=0;s<2;s++){const a=armA(s),ca=Math.cos(a),sa=Math.sin(a),P=(d,p)=>[x+ca*d-sa*p,y+sa*d+ca*p],live=two||s===CAST.arm;
  const pth=()=>{g.beginPath();let q=P(R,-31);g.moveTo(q[0],q[1]);q=P(15,-31);g.lineTo(q[0],q[1]);q=P(15,31);g.lineTo(q[0],q[1]);q=P(R,31);g.lineTo(q[0],q[1])};
  const c0=P(4,0),c1=P(17,0);SK.line(g,c0[0],c0[1],c1[0],c1[1],'#8d9aa7',8);SK.line(g,c0[0],c0[1],c1[0],c1[1],'#e6ecf0',4.5);
  pth();g.strokeStyle='rgba(120,138,156,.8)';g.lineWidth=9;g.stroke();pth();g.strokeStyle=live?'#f6f9fb':'#d5dde4';g.lineWidth=6.5;g.stroke();
  pth();g.strokeStyle=live?rgba(CAST.pour?'#4fd8ff':'#20b2a6',.9):'rgba(160,172,184,.7)';g.lineWidth=1.4;g.stroke();
  for(const p of[-31,31]){const q=P(R,p);g.fillStyle='#e9eef2';circ(q[0],q[1],4.6);g.fill();g.strokeStyle='rgba(120,138,156,.8)';g.lineWidth=1;circ(q[0],q[1],4.6);g.stroke();g.fillStyle=live?'#20b2a6':'#a9b6c2';circ(q[0],q[1],2)}
  if(!live){const q=P(15,0);g.fillStyle='#ffb547';circ(q[0],q[1],3);g.fill()}}
 g.lineCap='butt';g.lineJoin='miter';
 g.fillStyle='#ffffff';circ(x,y,13);g.fill();g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1;circ(x,y,13);g.stroke();
 g.strokeStyle=rgba('#4fd8ff',.85);g.lineWidth=2;g.setLineDash([4,3]);g.lineDashOffset=-CAST.ang*13;circ(x,y,10.5);g.stroke();g.setLineDash([]);
 FK.dome(g,x,y,4.6,CAST.pour?'#4fd8ff':'#20b2a6')}
function fdTundish(n){const{x0,x1,y0,y1}=TD,lev=CAST.tlev,py=TUR.y,w=x1-x0,fl=RM?.8:.75+.25*Math.sin(T*9);
 /* guide rails (pale, with a lit line) and the car's end carriages */
 for(const rx of[x0+5,x1-5]){g.fillStyle='#c3ccd5';g.fillRect(rx-2.5,y0-34,5,y1-y0+56);g.fillStyle=rgba('#4fd8ff',.6);g.fillRect(rx-.6,y0-34,1.2,y1-y0+56)}
 for(const by of[y0-10,y1+2]){SK.box(g,x0-7,by,w+14,9,'#eef3f6','#6f7e8a',3);g.fillStyle='#20b2a6';g.fillRect(x0-3,by+3.5,w+6,1.6)}
 /* overflow box: a white tray with a glass lid */
 SK.box(g,x0+4,y0-32,w-8,18,'#eef3f6','#6f7e8a',4);g.fillStyle='#a9d3e6';g.fillRect(x0+8,y0-28,w-16,10);
 SK.shadow(g,x0+w/2+4,(y0+y1)/2+6,w/2+4,(y1-y0)/2+2,.16);
 /* the shell: white, a teal seam inside, the lid in white sections with a glass port per section showing the steel level */
 SK.box(g,x0,y0,w,y1-y0,'#f3f7f9','#6f7e8a',6);g.strokeStyle=rgba('#20b2a6',.55);g.lineWidth=1.2;SK.rr(g,x0+3,y0+3,w-6,y1-y0-6,4);g.stroke();
 g.strokeStyle='rgba(120,138,156,.45)';g.lineWidth=1;g.beginPath();for(let yy=y0+80;yy<y1-20;yy+=80){g.moveTo(x0+4,yy);g.lineTo(x1-4,yy)}g.stroke();
 for(let yy=y0+40;yy<y1-20;yy+=80){if(Math.abs(yy-py)<30)continue;g.fillStyle=lev>.05?heat(.42+.45*lev*fl):'#b8d9e8';SK.rr(g,x0+9,yy-9,w-18,18,4);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;SK.rr(g,x0+9.5,yy-8.5,w-19,17,4);g.stroke()}
 /* pouring box at the shroud: an open window onto the steel, a teal frame */
 const ox=x0+6,ow=20,oy=py-16,oh=32;g.fillStyle='#8a7468';g.fillRect(ox,oy,ow,oh);
 if(lev>.02){g.fillStyle=heat(.55+.4*lev*fl);g.globalAlpha=.35+.65*lev;g.fillRect(ox+1,oy+1,ow-2,oh-2);g.globalAlpha=1}
 g.strokeStyle='#20b2a6';g.lineWidth=1.6;g.strokeRect(ox,oy,ow,oh);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1;g.strokeRect(PBX-6,py-6,12,12);
 /* one nozzle per strand with a slim white stopper actuator; plugged nozzles are pale */
 for(let i=0;i<8;i++){const y=SY(i),nx=x1-8,dn=y>py?1:-1;
  if(i<n){g.fillStyle='#8a7468';circ(nx,y,5);g.fill();if(lev>.02&&(!CAST.flow||laneOn(i,n,CAST.nOn))){g.fillStyle=heat(.6+.38*lev*fl);g.globalAlpha=.4+.6*lev;circ(nx,y,4.2);g.fill();g.globalAlpha=1}
   SK.line(g,nx,y,x0+9,y+7*dn,'#9fb0bd',2.4);SK.box(g,x0+5,dn>0?y+3:y-12,8,9,'#ffffff','#6f7e8a',2);g.fillStyle=CAST.flow&&laneOn(i,n,CAST.nOn)?'#4fd8ff':'#20b2a6';g.fillRect(x0+6.5,dn>0?y+4.5:y-10.5,2,2);
   g.fillStyle='#e9eef2';circ(nx,y,2.4);g.fill()}
  else{g.fillStyle='#dfe6eb';circ(nx,y,4);g.fill();g.strokeStyle='rgba(120,138,156,.7)';g.lineWidth=1;circ(nx,y,4);g.stroke()}}}
function fdShroudPark(){const on=LADLES.some(l=>l.state==='cast')&&CAST.rf>=1,x=SHM.x,y=SHM.y;
 SK.shadow(g,x+2,y+3,8,7,.18);g.fillStyle='#ffffff';circ(x,y,6);g.fill();g.strokeStyle='rgba(120,138,156,.8)';g.lineWidth=1;circ(x,y,6);g.stroke();g.fillStyle='#20b2a6';circ(x,y,2.6);g.fill();
 if(on){SK.line(g,x,y,x+12,y-10,'#8d9aa7',4);SK.line(g,x,y,x+12,y-10,'#f3f7f9',2.2);return}
 SK.line(g,x,y,x-9,y-7,'#8d9aa7',4);SK.line(g,x,y,x-9,y-7,'#f3f7f9',2.2);g.lineCap='round';SK.line(g,x-11,y-8,x-15,y+14,'#9fb0bd',8);SK.line(g,x-11,y-8,x-15,y+14,'#eee9de',5);g.lineCap='butt';g.fillStyle='#e9eef2';circ(x-11,y-8,4);g.fill();g.fillStyle='#20b2a6';circ(x-11,y-8,1.8);g.fill()}
function fdCastTech(n,nOn){if(!B_('strang')||!AUTO()||!inView(1540,830,340))return;const flow=CAST.flow;
 /* tundish heating: two white induction pods on the lid, a warm glow through their glass while they heat */
 if(lv('tdheat')){const hk=[0,.5,.8,1][lv('tdheat')],gl=RM?.6:.5+.3*Math.sin(T*7);for(const yy of[TD.y0+44,TD.y1-44]){SK.box(g,TD.x0+3,yy-14,TD.x1-TD.x0-6,28,'#ffffff','#6f7e8a',5);
   g.strokeStyle=rgba('#20b2a6',.75);g.lineWidth=1.2;for(let k=0;k<5;k++){g.beginPath();g.moveTo(TD.x0+7,yy-10+k*5);g.lineTo(TD.x1-7,yy-10+k*5);g.stroke()}
   if(CAST.tm>.1){g.fillStyle=rgba('#ff9a3c',gl*hk*.65);g.fillRect(TD.x0+6,yy-3,TD.x1-TD.x0-12,6)}}
  g.strokeStyle='#c3ccd5';g.lineWidth=3;g.beginPath();g.moveTo(TD.x1-6,TD.y1-30);g.lineTo(TD.x1+4,TD.y1+12);g.stroke();g.strokeStyle=rgba('#4fd8ff',.7);g.lineWidth=1;g.stroke()}
 /* EMS: a lit ring round every mould */
 if(lv('ems'))for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);g.strokeStyle='rgba(120,138,156,.6)';g.lineWidth=3.6;SK.rr(g,MCX-15,y-15,30,30,6);g.stroke();
  g.strokeStyle=on?rgba('#4fd8ff',RM?.9:.6+.4*Math.sin(T*10+i)):'#d5dde4';g.lineWidth=2.2;SK.rr(g,MCX-15,y-15,30,30,6);g.stroke()}
 /* high-speed strand: teal chevrons */
 if(lv('hss'))for(let i=0;i<n;i++){const y=SY(i);g.fillStyle='#20b2a6';for(let k=0;k<lv('hss');k++){const x=WSX+4+k*7;g.beginPath();g.moveTo(x,y-3);g.lineTo(x+4,y);g.lineTo(x,y+3);g.closePath();g.fill()}}
 /* slag detection: a white IR camera pod on a slim post, a soft cone to the slide gate */
 if(lv('slagdet')){const cx=1386,cy=880,Lc=LADLES.find(l=>l.state==='cast'),slag=Lc&&Lc.sm>0&&Lc.steel/Lc.sm<.08&&Lc.steel>.01;
  SK.line(g,cx,cy,cx,cy+18,'#b9c4ce',3);SK.box(g,cx-7,cy-6,14,10,'#ffffff','#6f7e8a',3);FK.dome(g,cx-5,cy-1,2.6,null);
  g.fillStyle=slag?'#ff4a3a':'#3ddc97';circ(cx+4,cy-4,1.8);g.fill();
  if(Lc&&CAST.rf>=1){const gp=gatePt(Lc);g.fillStyle=rgba(slag?'#ff4a3a':'#4fd8ff',slag?.35:.14);g.beginPath();g.moveTo(cx-6,cy-1);g.lineTo(gp[0]-6,gp[1]-6);g.lineTo(gp[0]+6,gp[1]+6);g.closePath();g.fill()}}
 /* inspection arch: a white gantry with a light strip, a sensor head and a scan line per strand */
 if(lv('insp')){const y0=TD.y0-12,y1=TD.y1+10;SK.box(g,ARCHX-6,y0-9,12,9,'#ffffff','#6f7e8a',3);SK.box(g,ARCHX-6,y1,12,9,'#ffffff','#6f7e8a',3);
  g.fillStyle='rgba(120,138,156,.7)';g.fillRect(ARCHX-4,y0,8,y1-y0);g.fillStyle='#f3f7f9';g.fillRect(ARCHX-3,y0,6,y1-y0);fdStrip(ARCHX,y0+3,ARCHX,y1-3,flow,.7);
  for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);SK.box(g,ARCHX-6,y-13,12,7,'#ffffff','#6f7e8a',2);g.fillStyle=on?'#4fd8ff':'#a9b6c2';circ(ARCHX,y-9.5,1.6);g.fill();
   if(on){g.strokeStyle=rgba('#4fd8ff',RM?.85:.5+.4*Math.sin(T*16+i));g.lineWidth=1.2;g.beginPath();g.moveTo(ARCHX,y-6);g.lineTo(ARCHX,y+6);g.stroke()}}
  /* grinding robot beside the cooling bed: a white arm, teal sparks */
  const gb=CAST.bed.find(b=>b.it.dd),rx=1771,ry=946;let a1=-2.4,a2=.6;if(gb){const tx=1730,ty=gb.y;a1=Math.atan2(ty-ry,tx-rx)-.25;a2=.5}
  const tp=robotArm(rx,ry,a1,a2,18,16,'#eef3f6','grind',!!gb);if(gb&&!RM)SK.parts(8,4,9,T,(f,a,b)=>{g.fillStyle=`rgba(${200+55*a|0},250,255,${1-f})`;SK.circ(g,tp[0]+(a-.5)*14*f,tp[1]+(b-.2)*14*f,1+1.2*(1-f));g.fill()})}
 /* superheat tag above the tundish (same tag as before) */
 {const st=shState(),col=st==='ok'?C.good:st==='hot'?C.danger:'#7fb8ff',t=t_('ΔT {0} °C',Math.round(CAST.sh)),x=(TD.x0+TD.x1)/2,y=TD.y0-50;ctx.font=`800 9px ${FONT}`;const w=ctx.measureText(t).width+12;
  ctx.fillStyle='rgba(16,19,26,.9)';rr(x-w/2,y-7,w,14,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.2;rr(x-w/2+.5,y-6.5,w-1,13,7);ctx.stroke();txt(t,x,y+.5,9,col,800);LOBS.push({x:x-w/2,y:y-7,w,h:14})}}

/* ================= rolling mill: reheating tunnel, stands, cooling bed ================= */
function futGjv(){if(LOOK&&LK.futGjv&&!LKX.futGjv)return LK.futGjv();if(!B_('vv')||!inView(POS.gjv.x,POS.gjv.y,200))return true;const x0=2035,x1=2275,y0=520,h=160,walk=lv('bjelke')>0,busy=!!NODE.gjv.cur;
 fdMod('gjv',x0-6,y0-6,x1-x0+12,h+12,{r:12,win:[[8,14,x1-x0-4,h-16]]});
 /* induction coil bands across the tunnel glow when it heats */
 for(let i=0;i<10;i++){const bx=x0+12+i*24,k=busy?(RM?.6:.45+.35*Math.sin(T*6-i*.7)):.12;g.fillStyle=rgba('#ff9a3c',k*.35);g.fillRect(bx-1.5,y0+9,3,h-18)}
 const q=min(14,nodeQ('gjv')),n=NODE.gjv,pp=n.cur?n.p:0;
 if(walk){const P=1.8,st=RM||!(q||busy)?0:T/P,f=st-floor(st),up=f<.25?ease(f/.25):f<.6?1:f<.8?1-ease((f-.6)/.2):0;g.fillStyle='rgba(140,220,230,.22)';for(let r=0;r<3;r++)g.fillRect(x0+4,y0+24+r*48-(up*2),x1-x0-8,2)}
 for(let i=0;i<q;i++){const x=x1-14-i*16-(walk?0:pp*6);if(x<x0+4)break;g.fillStyle=SK.heat(clamp((x-x0)/(x1-x0)*.9+.05,0,1));g.fillRect(x,y0+12,8,h-24)}
 if(!walk&&q){const rx=x0-40+pp*8;SK.box(g,rx,y0+h/2-8,30,16,'#eef3f6','#6f7e8a',4);fdLed(rx+24,y0+h/2,true)}
 fdGlass(x0+2,y0+8,x1-x0-4,h-16,3,false);
 fdStrip(x0+8,y0-3,x1-8,y0-3,busy,0);fdStrip(x0+8,y0+h+3,x1-8,y0+h+3,busy,.5);
 if(busy&&!RM)SK.parts(8,2.5,y0,T,(f,a)=>{g.fillStyle=`rgba(160,255,240,${.7*(1-f)})`;SK.circ(g,x1+8+f*14,y0+h/2+(a-.5)*30*f,1.4);g.fill()});return true}
function futVV(){if(LOOK&&LK.futVV&&!LKX.futVV)return LK.futVV();if(!B_('vv')||!inView(2600,600,320))return true;const y=600,n=NODE.vv,busy=!!n.cur,loop=RM?12:12+6*Math.sin(T*2.2);
 g.fillStyle='#c3cdd6';g.fillRect(2296,y-10,344,20);g.fillStyle=rgba(FD.TE,.3);g.fillRect(2296,y-10,344,1);g.fillRect(2296,y+9,344,1);
 if(busy){g.lineCap='round';const xs=[2296].concat(STANDS.map(a=>a[0])).concat([2640]);for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],w=max(1.6,7-i*.7);g.beginPath();g.moveTo(a,y);if(a===2484){g.lineTo(2498,y);g.bezierCurveTo(2508,y,2510,y+loop,2512,y+loop);g.bezierCurveTo(2522,y+loop,2526,y,2540,y)}else g.lineTo(b,y);g.strokeStyle=SK.heat(.84-i*.01);g.lineWidth=w;g.stroke()}g.lineCap='butt'}
 STANDS.forEach(([x,k],i)=>{const up=k==='H'?1:-1,my=k==='H'?y+50:y-70;SK.line(g,x,y+up*30,x,y+up*50,'#aeb9c2',2.5);
  /* drive motor: a white capsule with a status ring */SK.box(g,x-11,my,22,20,'#eef3f6','#6f7e8a',8);g.strokeStyle=rgba(FD.TE,busy?.9:.35);g.lineWidth=1.6;SK.circ(g,x,my+10,5);g.stroke();
  const hw=k==='H'?30:15;SK.shadow(g,x+3,y+4,13,hw+4,.3);SK.box(g,x-10,y-hw,20,hw*2,'#eef3f6','#6f7e8a',5);
  g.fillStyle='#7f8d99';if(k==='H')g.fillRect(x-3.5,y-hw+6,7,hw*2-12);else{SK.circ(g,x,y-7,5);g.fill();SK.circ(g,x,y+7,5);g.fill()}
  fdLed(x,y-hw+3,busy)});
 /* glass canopy over the stand row */
 fdGlass(2312,y-34,316,68,10,2);fdStrip(2320,y-36,2620,y-36,busy,0);fdStrip(2320,y+36,2620,y+36,busy,.5);
 /* cooling bed */
 fdMod('vvbed',2650,420,236,362,{r:10,win:[[6,4,224,354]]});
 g.fillStyle='rgba(120,200,210,.22)';for(let x=2662;x<2880;x+=18)g.fillRect(x,426,1.5,350);
 const fl=rate('o:vv'),P=1.2,st=RM||fl<.01?0:T/P,f=st-floor(st),lift=f<.4?ease(f/.4):1,nb=min(18,Math.round(Math.sqrt(fl)*3)+(busy?3:0));
 for(let r=0;r<nb;r++){const yy=770-(r+lift)*19;if(yy<430)continue;g.fillStyle=SK.heat(clamp(.7-r*.04,.1,1));g.fillRect(2658,yy-1.6,222,3.2)}
 fdStrip(2656,417,2880,417,fl>.01||busy,.2);return true}
function futTC(){if(LOOK&&LK.futTC&&!LKX.futTC)return LK.futTC();if(!B_('tc')||!inView(POS.tc.x,POS.tc.y,160))return true;const y=600,busy=!!NODE.tc.cur;
 if(busy)for(let x=2930;x<3126;x+=2){const k=x<2960?.8:x<3060?lerp(.8,.12,clamp((x-2960)/30,0,1)):lerp(.12,.42,clamp((x-3060)/60,0,1));g.fillStyle=SK.heat(k);g.fillRect(x,y-3,2.4,6)}
 fdMod('tc',2946,y-30,128,60,{r:12,win:[[6,6,116,48]]});g.fillStyle='rgba(58,170,220,.38)';g.fillRect(2953,y-23,114,46);
 if(busy){const k=RM?.6:.5+.3*Math.sin(T*5);g.fillStyle=`rgba(255,170,90,${.5*k})`;g.fillRect(2953,y-2,114,4)}
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){g.fillStyle=busy?'#c8f6ff':'#7fb6cc';SK.circ(g,2962+i*14,y-14+j*28,1.8);g.fill()}
 fdGlass(2952,y-24,116,48,3,false);fdStrip(2956,y-32,3064,y-32,busy,0);fdStrip(2956,y+32,3064,y+32,busy,.5);
 if(busy)SK.parts(14,.35,6,T,(f,a)=>{g.fillStyle=`rgba(230,246,250,${.3*(1-f)})`;SK.circ(g,2960+a*100-f*20,y-34-f*40,5+f*12);g.fill()});return true}
function futStel(){if(LOOK&&LK.futStel&&!LKX.futStel)return LK.futStel();if(!B_('stel')||!inView(POS.stel.x+150,150,360))return true;const y=150,busy=!!NODE.stel.cur;
 g.fillStyle=busy?SK.heat(.8):'#9d8d84';g.fillRect(2622,y-2,60,4);
 SK.box(g,2630,y-16,48,32,'#eef3f6','#6f7e8a',8);g.fillStyle=FD.GL;SK.rr(g,2634,y-11,40,22,3);g.fill();for(let i=0;i<6;i++){g.strokeStyle='#aab6c0';g.lineWidth=2;g.beginPath();g.moveTo(2638+i*6,y-8);g.lineTo(2641+i*6,y+8);g.stroke()}fdLed(2672,y-12,busy);
 g.fillStyle=busy?SK.heat(.7):'#9d8d84';g.fillRect(2678,y-1.5,70,3);
 SK.box(g,2688,y-13,48,26,'#eef3f6','#6f7e8a',8);g.fillStyle='rgba(58,170,220,.55)';SK.rr(g,2692,y-9,40,18,3);g.fill();
 fdMod('stm',2800,y-40,200,80,{r:12,win:[[5,5,190,70]]});
 const sr=stelRun();for(let i=0;i<5;i++){const fx=2822+i*40;g.strokeStyle=rgba(FD.TE,busy?.55:.2);g.lineWidth=1.5;SK.circ(g,fx,y,12);g.stroke();const a0=RM||!sr?i:T*(lv('stelmor')?12:6);g.fillStyle='rgba(170,190,205,.5)';for(let k=0;k<3;k++){g.save();g.translate(fx,y);g.rotate(a0+k*TAU/3);SK.ell(g,5,0,5,1.8);g.fill();g.restore()}}
 g.save();g.beginPath();g.rect(2805,y-35,190,70);g.clip();if(busy){const off=RM?0:(T*14)%5;for(let i=-2;i<42;i++){const x=2800+i*5+off;const k=clamp(.62-(x-2800)/200*.55,.08,1);g.strokeStyle=SK.heat(k);g.lineWidth=1.6;SK.ell(g,x,y,22,30,0);g.stroke()}}g.restore();
 fdGlass(2805,y-35,190,70,4,false);fdStrip(2808,y-43,2992,y-43,busy,0);fdStrip(2808,y+43,2992,y+43,busy,.5);
 /* laying head: a white ring with a lit rim */
 SK.shadow(g,2774,y+4,23,23,.3);g.fillStyle='#eef3f6';SK.circ(g,2772,y,22);g.fill();g.strokeStyle='#6f7e8a';g.lineWidth=1;SK.circ(g,2772,y,22);g.stroke();g.fillStyle=FD.GL;SK.circ(g,2772,y,18);g.fill();
 g.strokeStyle=rgba(FD.TE,busy?.85:.3);g.lineWidth=1.6;SK.circ(g,2772,y,20);g.stroke();
 const a0=RM?0:T*14*(busy?1:0);g.strokeStyle=busy?SK.heat(.75):'#a08c80';g.lineWidth=2.2;g.beginPath();for(let s=0;s<=1;s+=.04){const a=a0+s*TAU*1.5,r=3+s*13;s?g.lineTo(2772+Math.cos(a)*r,y+Math.sin(a)*r):g.moveTo(2772+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke();
 /* coil reforming station */
 SK.shadow(g,3042,y+4,23,23,.3);g.fillStyle='#eef3f6';SK.circ(g,3040,y,22);g.fill();g.fillStyle=FD.GL;SK.circ(g,3040,y,15);g.fill();g.strokeStyle=rgba(FD.TE,busy?.85:.35);g.lineWidth=1.6;SK.circ(g,3040,y,18.5);g.stroke();return true}
function futNett(){if(LOOK&&LK.futNett&&!LKX.futNett)return LK.futNett();if(!B_('nett')||!inView(POS.nett.x,POS.nett.y,200))return true;const busy=!!NODE.nett.cur,P=.9,st=RM?.5:T/P,f=st-floor(st),adv=busy?(f<.35?ease(f/.35):1):0,step=16,off=busy?(floor(st)%1000+adv)*step:0;
 const ys=[];for(let i=0;i<8;i++)ys.push(120+i*14);
 SK.coilTop(g,3196,140,15,'#8a7a6a');SK.coilTop(g,3196,196,15,'#8a7a6a');
 SK.box(g,3220,108,24,114,'#eef3f6','#6f7e8a',6);for(let i=0;i<8;i++){g.fillStyle='#aab6c0';g.fillRect(3225,ys[i]-2,14,4)}fdStrip(3232,112,3232,218,busy,.2);
 ys.forEach(y=>{g.fillStyle='#a7774f';g.fillRect(3244,y-1,168,2)});
 for(let x=3330+(off%step);x<3412;x+=step){g.fillStyle='#b98a62';g.fillRect(x-1,ys[0]-6,2,ys[7]-ys[0]+12)}
 /* welding gantry: white with a light strip, one electrode head per wire */
 SK.shadow(g,3322,170,13,66,.3);SK.box(g,3309,94,22,154,'#eef3f6','#6f7e8a',6);fdStrip(3320,99,3320,111,busy,0);fdStrip(3320,232,3320,244,busy,.5);
 const fl=busy&&f>.4&&f<.8;ys.forEach(y=>{SK.box(g,3312,y-4.5,16,9,'#d5dee5','#6f7e8a',3);g.fillStyle=FD.GL;g.fillRect(3317,y-2,6,4);if(fl){const gr=g.createRadialGradient(3320,y,0,3320,y,9);gr.addColorStop(0,'rgba(240,255,255,.98)');gr.addColorStop(1,'rgba(80,240,220,0)');g.fillStyle=gr;SK.circ(g,3320,y,9);g.fill()}});return true}
function futKob(){if(LOOK&&LK.futKob&&!LKX.futKob)return LK.futKob();if(!B_('kob')||!inView(POS.kob.x,POS.kob.y,200))return true;const busy=!!NODE.kob.cur;
 g.fillStyle='#c3cdd6';SK.rr(g,3260,878,160,28,6);g.fill();g.fillStyle='#e6ecf0';g.fillRect(3260,878,160,3);g.fillRect(3260,903,160,3);g.fillStyle='rgba(95,115,135,.4)';for(let x=3266;x<3416;x+=9)g.fillRect(x,882,2.5,20);fdStrip(3266,892,3414,892,busy,.1);
 for(let i=0;i<2;i++){const x=3300+i*80,y=960;SK.shadow(g,x+3,y+4,24,22,.3);g.fillStyle='#eef3f6';SK.circ(g,x,y,22);g.fill();g.strokeStyle='#6f7e8a';g.lineWidth=1;SK.circ(g,x,y,22);g.stroke();
  g.strokeStyle=rgba(FD.TE,busy?.9:.35);g.lineWidth=2;SK.circ(g,x,y,18);g.stroke();
  const a=busy?NODE.kob.p*PI/2*(i?-1:1):0;g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#7f8d99';SK.circ(g,13,0,4);g.fill();g.restore();g.fillStyle='#7f8d99';SK.circ(g,x,y,6);g.fill();fdLed(x,y,busy);
  if(busy){g.strokeStyle=C.rebar;g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(x-40,y);g.lineTo(x,y);g.lineTo(x+Math.cos(a+PI/2)*26,y+Math.sin(a+PI/2)*26);g.stroke();g.lineCap='butt'}}return true}

/* ================= endless casting–rolling line ================= */
function futEndless(){if(LOOK&&LK.futEndless&&!LKX.futEndless)return LK.futEndless();if(!lv('endless')||!B_('strang'))return true;const E=ELG,y=E.y,on=EL.outE>.02||EL.buf>.05,feed=CAST.flow&&elDiv()<.6;
 if(!inView((1652+E.end)/2,(SY(nStr()-1)+y)/2,(E.end-1652)/2+80))return true;
 g.fillStyle='#c3cdd6';g.fillRect(E.bend+10,y-9,E.end-E.bend-10,18);g.fillStyle=rgba(FD.TE,.25);g.fillRect(E.bend+10,y-9,E.end-E.bend-10,1);g.fillRect(E.bend+10,y+8,E.end-E.bend-10,1);
 g.fillStyle='rgba(95,115,135,.4)';for(let x=E.bend+16;x<E.end;x+=12)g.fillRect(x,y-7,3,14);
 const P_=elPts();g.lineJoin='round';g.lineCap='butt';
 const bar=(pts,w,k)=>{g.strokeStyle='#7d8a95';g.lineWidth=w+3;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.strokeStyle=k>0?SK.heat(k):'#9ba6b0';g.lineWidth=w;g.stroke()};
 bar(P_,8,feed?.66:0);
 const lk=clamp(EL.buf/max(.01,bufCap()),0,1),hump=6+30*lk;g.strokeStyle='#7d8a95';g.lineWidth=11;g.beginPath();g.moveTo(E.loop0,y);g.bezierCurveTo(E.loop0+18,y-hump,E.loop1-18,y-hump,E.loop1,y);g.lineTo(E.heat0,y);g.stroke();
 g.strokeStyle=on||feed?SK.heat(.66):'#9ba6b0';g.lineWidth=8;g.stroke();
 for(const x of[E.loop0,E.loop1]){g.fillStyle='#eef3f6';SK.circ(g,x,y+6,5);g.fill();g.fillStyle='#7f8d99';SK.circ(g,x,y+6,2);g.fill()}
 {const mx=(E.loop0+E.loop1)/2;SK.line(g,mx,y-hump,mx,y+20,rgba(FD.TE,.8),1.4);SK.box(g,mx-4,y+18,8,8,'#eef3f6','#6f7e8a',2);fdLed(mx,y+22,true,lk>.85?C.danger:FD.TE)}
 /* induction heater */
 fdMod('elh',E.heat0,y-24,E.heat1-E.heat0,48,{r:10,win:[[5,6,E.heat1-E.heat0-10,36]]});
 g.fillStyle=on?SK.heat(.86):'#9ba6b0';g.fillRect(E.heat0+5,y-4,E.heat1-E.heat0-10,8);
 for(let x=E.heat0+9;x<E.heat1-6;x+=7){g.strokeStyle=on?rgba('#ffb060',RM?.7:.5+.3*Math.sin(T*8+x)):'rgba(194,124,62,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x,y-14);g.lineTo(x+3,y+14);g.stroke()}
 fdGlass(E.heat0+5,y-18,E.heat1-E.heat0-10,36,3,false);fdStrip(E.heat0+8,y-27,E.heat1-8,y-27,on,0);
 const xs=[];for(let i=0;i<E.stN;i++)xs.push(E.st0+i*E.stD);
 for(let i=0;i<=E.stN;i++){const a=i?xs[i-1]:E.heat1,b=i<E.stN?xs[i]:E.q0,w=max(3,7.5-i*.55);g.fillStyle=on?SK.heat(.84-i*.01):'#9ba6b0';g.fillRect(a,y-w/2,b-a,w)}
 xs.forEach((x,i)=>{const H=i%2===0,up=H?-1:1,my=up<0?y-44:y+30;SK.line(g,x,y+up*24,x,y+up*30,'#aeb9c2',2.5);SK.box(g,x-9,my,18,14,'#eef3f6','#6f7e8a',6);g.strokeStyle=rgba(FD.TE,on?.9:.35);g.lineWidth=1.4;SK.circ(g,x,my+7,3.5);g.stroke();
  const hw=H?22:12;SK.shadow(g,x+3,y+4,11,hw+3,.3);SK.box(g,x-8,y-hw,16,hw*2,'#eef3f6','#6f7e8a',4);g.fillStyle='#7f8d99';if(H)g.fillRect(x-3,y-hw+5,6,hw*2-10);else{SK.circ(g,x,y-5,4);g.fill();SK.circ(g,x,y+5,4);g.fill()}});
 /* inline quench */
 g.fillStyle=on?SK.heat(.75):'#9ba6b0';g.fillRect(E.q0,y-3,E.q1-E.q0,6);
 fdMod('elq',E.q0,y-24,E.q1-E.q0,48,{r:12,win:[[5,6,E.q1-E.q0-10,36]]});g.fillStyle='rgba(58,170,220,.38)';g.fillRect(E.q0+6,y-17,E.q1-E.q0-12,34);
 if(on){g.fillStyle='rgba(255,170,90,.4)';g.fillRect(E.q0+6,y-2,E.q1-E.q0-12,4)}
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){g.fillStyle=on?'#c8f6ff':'#7fb6cc';SK.circ(g,E.q0+12+i*15,y-10+j*20,1.7);g.fill()}
 fdGlass(E.q0+5,y-18,E.q1-E.q0-10,36,3,false);fdStrip(E.q0+10,y-27,E.q1-10,y-27,on,.4);
 if(on&&!RM)SK.parts(12,.35,17,T,(f,a)=>{g.fillStyle=`rgba(230,246,250,${.3*(1-f)})`;SK.circ(g,E.q0+8+a*(E.q1-E.q0-16)-f*14,y-28-f*34,4+f*10);g.fill()});
 g.fillStyle=on?SK.heat(.22):'#9ba6b0';g.fillRect(E.q1,y-3,E.bund0-E.q1,6);
 /* laser gauge and laser shear */
 SK.box(g,E.gauge-6,y-20,12,10,'#eef3f6','#6f7e8a',3);SK.box(g,E.gauge-6,y+10,12,10,'#eef3f6','#6f7e8a',3);if(on){g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=1.2;g.beginPath();g.moveTo(E.gauge,y-10);g.lineTo(E.gauge,y+10);g.stroke()}
 SK.shadow(g,E.shear+3,y+4,10,26,.25);SK.box(g,E.shear-9,y-26,18,52,'#eef3f6','#6f7e8a',6);g.fillStyle=FD.GL;g.fillRect(E.shear-5,y-18,10,36);
 const ph=((EL.pos*14)%1+1)%1;if(on){const fk=ph<.18?1-ph/.18:0;if(fk>0)fdAdd(()=>{g.strokeStyle=`rgba(180,255,245,${fk})`;g.lineWidth=2.5;g.beginPath();g.moveTo(E.shear,y-16);g.lineTo(E.shear,y+16);g.stroke();glowC(E.shear,y,14,'#7ff5e8',fk)});else fdLed(E.shear,y-21,true)}
 if(on){const L=40;for(let k=0;k<5;k++){const x=E.shear+12+((k+ph)*L)%(E.bund0-E.shear-14);g.fillStyle=SK.heat(.16);g.fillRect(x,y-2.5,L-8,5)}}
 /* bundler */
 fdMod('elb',E.bund0,y-32,E.bund1-E.bund0,64,{r:10,win:[[6,16,E.bund1-E.bund0-12,32]]});fdStrip(E.bund0+6,y-27,E.bund1-6,y-27,on,.2);
 SK.bundle(g,E.bund0+8,y-8,E.bund1-E.bund0-16,5,[.2,.5,.8],'#4a4f58');if(lv('pass')){SK.box(g,E.bund1-18,y+14,14,12,'#eef3f6','#6f7e8a',2);qrTag(E.bund1-11,y+20,5)}return true}

/* ================= casting-tech room: white server cabinets ================= */
function futCabinet(x,y,w,h,top){if(LOOK&&LK.futCabinet&&!LKX.futCabinet)return LK.futCabinet(x,y,w,h,top);SK.shadow(g,x+w/2+3,y+h/2+4,w*.55,h*.5,.3);fdMod('cab',x,y,w,h,{r:6});g.fillStyle=top||FD.TE;SK.rr(g,x+4,y+4,w-8,6,3);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+6,y+5,w-12,1.5);
 fdStrip(x+6,y+h-4,x+w-6,y+h-4,true,(x%97)/97);return true}

/* ================= by-products: white enclosed plants ================= */
function futByp(){if(LOOK&&LK.futByp&&!LKX.futByp)return LK.futByp();if(!AUTO()||!inView(2720,1360,440))return true;const B=BYPG,y0=B.y0,y1=B.y1,ym=(y0+y1)/2,arc=F.arc>0?F.arc:0;
 {const l=lv('slagmill'),X=B.slag;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else{const run=F.rate>0;
  for(let i=0;i<10;i++){const a=hsh(i)*PI,r=12+hsh(i+5)*22;drawSlag(X.x0+34+Math.cos(a)*r,ym+12-Math.sin(a)*r*.5,7,i)}
  SK.box(g,X.x0+70,ym-26,36,36,'#eef3f6','#6f7e8a',8);g.fillStyle=FD.GL;g.beginPath();g.moveTo(X.x0+77,ym-19);g.lineTo(X.x0+99,ym-19);g.lineTo(X.x0+88,ym+2);g.closePath();g.fill();
  /* enclosed conveyor tube */SK.box(g,X.x0+106,ym-13,26,10,'#dfe6eb','#6f7e8a',5);
  const mx=X.x0+130,mw=82,my=ym-8;SK.shadow(g,mx+mw/2+3,my+6,mw/2+4,18,.3);fdMod('bypm',mx,my-16,mw,32,{r:14,win:[[10,10,mw-20,12]]});
  const ph=RM||!run?0:(T*2)%1;g.fillStyle=rgba(FD.TE,run?.55:.2);for(let k=0;k<6;k++){const x=mx+12+((k+ph)/6)*(mw-26);g.fillRect(x,my-6,2,12)}
  /* cement silo: white with a lit band */
  SK.shadow(g,X.x1-22,ym+6,22,20,.3);g.fillStyle='#eef3f6';SK.circ(g,X.x1-24,ym+2,20);g.fill();g.strokeStyle='#6f7e8a';g.lineWidth=1;SK.circ(g,X.x1-24,ym+2,20);g.stroke();g.strokeStyle=rgba(FD.TE,run?.85:.35);g.lineWidth=2;SK.circ(g,X.x1-24,ym+2,14);g.stroke();g.fillStyle='#cdd7de';SK.circ(g,X.x1-24,ym+2,6);g.fill();
  SK.pipe(g,[[mx+mw,my],[X.x1-44,my],[X.x1-44,ym-14]],4,'#e2e8ec',T,{flow:run?rgba(FD.TE,.9):null});
  fdStrip(X.x0+70,ym+20,X.x1-48,ym+20,run,.3)}}
 {const l=lv('dheat'),X=B.heat;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else{const hx=X.x0+70,hw=60,fo=arc>0?'#ffb030':null,fc=arc>0?'#9cc8ff':null,sp=20+40*arc;
  SK.pipe(g,[[X.x0,ym-20],[hx,ym-20]],7,'#f0d8c8',T,{flow:fo,speed:sp});SK.pipe(g,[[X.x0,ym+20],[hx,ym+20]],7,'#d4e4f2',T,{flow:fc,speed:sp});
  fdMod('bxh',hx,ym-34,hw,68,{r:10,win:[[6,8,hw-12,52]]});for(let k=0;k<9;k++){g.fillStyle=k%2?rgba('#ff8a3c',arc>0?.75:.35):rgba('#5aa8ff',arc>0?.75:.35);g.fillRect(hx+8+k*5.2,ym-24,2.6,48)}
  for(const[k,py]of[[0,ym-22],[1,ym+22]]){const px=hx+hw+30;SK.pipe(g,[[hx+hw,py],[px-12,py]],6,k?'#d4e4f2':'#f0d8c8',T);g.fillStyle='#eef3f6';SK.circ(g,px,py,12);g.fill();g.strokeStyle='#6f7e8a';g.lineWidth=1;SK.circ(g,px,py,12);g.stroke();
   const a0=RM?0:T*(arc>0?8+arc*10:0);g.strokeStyle=rgba(FD.TE,arc>0?.9:.35);g.lineWidth=1.6;g.beginPath();g.arc(px,py,8,a0,a0+PI*1.3);g.stroke()}
  SK.pipe(g,[[hx+hw+42,ym-22],[X.x1-14,ym-22],[X.x1-14,min(WH,WHM)-12]],7,'#f0d8c8',T,{flow:fo,speed:sp});SK.pipe(g,[[hx+hw+42,ym+22],[X.x1-34,ym+22],[X.x1-34,min(WH,WHM)-12]],7,'#d4e4f2',T,{flow:fc,speed:sp})}}
 {const l=lv('co2'),X=B.co2;if(!l)siteBox(X.x0,y0-6,X.x1-X.x0,y1-y0+6);else{const ax=X.x0+34,sx=X.x0+92,by=y1-12,run=arc>0;
  SK2.cyl(g,ax,by,20,0,96,'#c9d3da','#f4f8fa',18);SK2.cap(g,ax,by-96*OK,20,'#e9eff3');SK2.cyl(g,sx,by,15,0,78,'#c3ccd3','#eef3f6',16);SK2.cap(g,sx,by-78*OK,15,'#e2e8ec');
  for(const[cx2,cy2,r2]of[[ax,by-96*OK,20],[sx,by-78*OK,15]]){g.strokeStyle=rgba(FD.TE,run?.85:.35);g.lineWidth=1.6;SK.ell(g,cx2,cy2,r2*.62,r2*.62*OK);g.stroke()}
  SK.pipe(g,[[ax,by-96*OK],[ax,by-104*OK],[sx,by-104*OK],[sx,by-78*OK]],3,'#aeb9c2',T,{flow:run?'#e8fffb':null});
  const cx=X.x0+128,cw=50;fdMod('bco',cx,ym-20,cw,34,{r:8});for(const fx of[cx+16,cx+36]){g.fillStyle=FD.GL;SK.circ(g,fx,ym-3,9);g.fill();const a0=RM?0:T*(run?14:0);g.strokeStyle=rgba(FD.TE,run?.9:.35);g.lineWidth=1.4;g.beginPath();g.arc(fx,ym-3,6,a0,a0+PI*1.4);g.stroke()}
  const tx=X.x0+186,tw=56;SK.shadow(g,tx+tw/2+3,ym+26,tw/2+3,10,.3);g.fillStyle='#f4f8fa';SK.rr(g,tx,ym+10,tw,22,11);g.fill();g.strokeStyle=rgba(FD.TE,.8);g.lineWidth=2;SK.rr(g,tx,ym+10,tw,22,11);g.stroke();
  for(let k=0;k<l;k++){g.fillStyle=FD.TE;SK.rr(g,tx+10+k*12,ym+17,8,8,2);g.fill()}
  SK.pipe(g,[[sx+15,by-30],[cx,by-30],[cx,ym+14-6]],3,'#aeb9c2',T);SK.pipe(g,[[cx+cw,ym],[tx+tw/2,ym],[tx+tw/2,ym+10]],3,'#aeb9c2',T,{flow:run?rgba(FD.TE,.95):null});
  if(run&&!RM)SK.parts(10,.5,41,T,(f,a)=>{g.fillStyle=`rgba(235,248,250,${.24*(1-f)})`;SK.circ(g,ax+(a-.5)*14,by-96*OK-4-f*24,3+f*7);g.fill()})}}
 return true}

/* ================= robot cells: glass walls, white robots ================= */
function futRob(){if(LOOK&&LK.futRob&&!LKX.futRob)return LK.futRob();if(!lv('robot')||!inView(3340,1300,240))return true;const n=NODE.rob,busy=!!n.cur,p=busy?n.p:0,b=ROBG.bend,w=ROBG.weld,RC='#eef3f6';
 for(const c of[b,w]){g.fillStyle='rgba(120,150,170,.12)';SK.rr(g,c.x,c.y,c.w,c.h,8);g.fill()}
 const ty=1200;g.fillStyle='#c3cdd6';g.fillRect(b.x+4,ty-8,b.w-8,16);g.fillStyle='rgba(95,115,135,.4)';for(let x=b.x+8;x<b.x+b.w-6;x+=10)g.fillRect(x,ty-6,2.5,12);
 SK.box(g,b.x+56,ty-22,40,44,'#eef3f6','#6f7e8a',8);g.fillStyle='#7f8d99';SK.circ(g,b.x+76,ty,8);g.fill();g.strokeStyle=rgba(FD.TE,busy?.9:.35);g.lineWidth=1.5;SK.circ(g,b.x+76,ty,10.5);g.stroke();
 if(busy){const a=p*PI/2;g.strokeStyle=C.rebar;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(b.x+20,ty);g.lineTo(b.x+76,ty);g.lineTo(b.x+76+Math.cos(-a)*26,ty+Math.sin(-a)*26);g.stroke();g.lineCap='butt'}
 const sw=RM?0:Math.sin(T*2.2);robotArm(b.x+30,b.y+b.h-14,-1.2+sw*.3,-.9,24,20,RC,'grip',busy);robotArm(b.x+b.w-24,b.y+16,2.0-sw*.3,.9,24,20,RC,'grip',busy);
 const jx=w.x+40,jy=w.y+50,jw=80,jh=50,k=busy?p:0;g.strokeStyle='#d5dee5';g.lineWidth=2.5;g.strokeRect(jx,jy,jw,jh);g.strokeStyle=C.rebar;g.lineWidth=1.4;
 const nl=Math.round(2+k*8);for(let i=0;i<nl;i++){const x=jx+4+i*(jw-8)/9;g.beginPath();g.moveTo(x,jy);g.lineTo(x,jy+jh);g.stroke()}g.beginPath();g.moveTo(jx,jy+jh/2);g.lineTo(jx+jw,jy+jh/2);g.stroke();
 const s2=RM?0:Math.sin(T*3.1);const t1=robotArm(w.x+18,w.y+20,.6+s2*.25,.7,26,22,RC,'weld',busy),t2=robotArm(w.x+w.w-16,w.y+w.h-18,-2.4-s2*.25,.6,26,22,RC,'weld',busy);
 if(busy&&!RM)for(const tp of[t1,t2])SK.parts(6,3,tp[0],T,(f,a,bb)=>{g.fillStyle=`rgba(${200+55*a|0},250,255,${1-f})`;SK.circ(g,tp[0]+(a-.5)*16*f,tp[1]+(bb-.5)*16*f,1+(1-f));g.fill()});
 /* glass walls with lit frames */
 for(const c of[b,w]){g.strokeStyle='rgba(235,243,247,.8)';g.lineWidth=2;SK.rr(g,c.x+1,c.y+1,c.w-2,c.h-2,8);g.stroke();g.fillStyle='rgba(150,230,240,.05)';SK.rr(g,c.x+1,c.y+1,c.w-2,c.h-2,8);g.fill();
  fdStrip(c.x+10,c.y-2,c.x+c.w-10,c.y-2,busy,(c.x%50)/50);for(const[px,py]of[[c.x,c.y],[c.x+c.w,c.y],[c.x,c.y+c.h],[c.x+c.w,c.y+c.h]]){g.fillStyle='#eef3f6';SK.circ(g,px,py,3);g.fill();fdLed(px,py,busy)}}
 g.fillStyle='#c3cdd6';g.fillRect(3420,w.y+w.h,16,1430-(w.y+w.h));g.fillStyle=rgba(FD.TE,.35);g.fillRect(3420,w.y+w.h,1,1430-(w.y+w.h));g.fillRect(3435,w.y+w.h,1,1430-(w.y+w.h));return true}

/* ================= sale and input pads: holographic rings ================= */
const fdAt=(a,x,y)=>a.some(p=>p&&p.x===x&&p.y===y);
function futPad(x,y,r,label,glow,fill,col){if(LOOK&&LK.futPad&&!LKX.futPad)return LK.futPad(x,y,r,label,glow,fill,col);const sale=fdAt([POS.bil1,POS.bil2,POS.tog,POS.kai],x,y);if(!inView(x,y,r+10))return true;
 /* every floor ring is a hologram in the future eras: sale pads teal, inputs blue, the rest in their own colour (the tap ring amber) */
 const inp=fdAt([POS.gjvIn,POS.nettIn,POS.kobIn],x,y)||col==='#3a6ea8',ac=sale?FD.TE:inp?FD.BL:col?mix(col,'#8fe4ff',.55):'#ffb547';
 ctx.fillStyle='rgba(0,0,0,.3)';circ(x+2,y+4,r);ctx.fill();
 ctx.fillStyle='#e9eff3';circ(x,y,r);ctx.fill();ctx.strokeStyle='rgba(16,26,34,.4)';ctx.lineWidth=1;circ(x,y,r-.5);ctx.stroke();
 ctx.fillStyle=glow?mix('#0f1a22',C.molten,glow):'#0f1a22';circ(x,y,r-6);ctx.fill();
 if(fill!=null){ctx.save();circ(x,y,r-6);ctx.clip();ctx.fillStyle=rgba(fill>=1?C.good:fill<.25?C.danger:sale?FD.TE:FD.BL,.3);const h=(r-6)*2*clamp(fill,0,1);ctx.fillRect(x-r,y+r-6-h,2*r,h);ctx.restore()}
 /* the hologram: scan lines, a soft core and three rotating arc segments */
 ctx.save();circ(x,y,r-6);ctx.clip();const gr=ctx.createRadialGradient(x,y,0,x,y,r-6);gr.addColorStop(0,rgba(ac,.28));gr.addColorStop(1,rgba(ac,.04));ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,2*r,2*r);
 ctx.fillStyle=rgba(ac,.08);const so=RM?0:(T*8)%4;for(let yy=y-r+so;yy<y+r;yy+=4)ctx.fillRect(x-r,yy,2*r,1.2);ctx.restore();
 const a0=RM?0:T*.9;ctx.strokeStyle=rgba(ac,.9);ctx.lineWidth=2.2;ctx.lineCap='round';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(x,y,r-3,a0+k*TAU/3,a0+k*TAU/3+1.2);ctx.stroke()}
 ctx.strokeStyle=rgba(ac,.45);ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r-9,-a0*1.4,-a0*1.4+TAU*.7);ctx.stroke();ctx.lineCap='butt';
 txt(label,x,y+1,label.length>5?(label.length>8?8.5:10.5):13,glow?'#fff':'#e6fffb',800);LOBS.push({x:x-r,y:y-r,w:2*r,h:2*r,ring:1});return true}

/* ================= autonomous electric cargo pods (sales trucks, feeder) ================= */
function fdPodV(q){/* local: x −38..38, y −114..108, nose at +y */
 q.fillStyle='rgba(40,55,70,.2)';SK.rr(q,-36,-108,80,222,20);q.fill();
 q.fillStyle='#5d6a76';for(const wy of[-92,-62,44,84]){SK.rr(q,-42,wy-9,6,18,2);q.fill();SK.rr(q,36,wy-9,6,18,2);q.fill()}
 const gr=q.createLinearGradient(-38,0,38,0);gr.addColorStop(0,'#cfd9e0');gr.addColorStop(.25,FD.W0);gr.addColorStop(.75,FD.W0);gr.addColorStop(1,'#c3ced6');q.fillStyle=gr;SK.rr(q,-38,-114,76,222,18);q.fill();
 q.strokeStyle='rgba(16,26,34,.5)';q.lineWidth=1;SK.rr(q,-37.5,-113.5,75,221,18);q.stroke();
 q.fillStyle='#cbdde8';SK.rr(q,-32,-104,64,160,6);q.fill();q.strokeStyle='rgba(60,110,140,.4)';SK.rr(q,-32.5,-104.5,65,161,6);q.stroke();
 q.fillStyle='rgba(16,26,34,.12)';q.fillRect(-30,64,60,1.5);
 q.fillStyle='#14202a';SK.circ(q,0,82,10);q.fill();q.strokeStyle='#aab6c0';q.lineWidth=1.5;SK.circ(q,0,82,10);q.stroke()}
function fdPodH(q){/* local: x −152..150, y −38..38, nose at +x */
 q.fillStyle='rgba(40,55,70,.2)';SK.rr(q,-148,-34,304,80,20);q.fill();
 q.fillStyle='#5d6a76';for(const wx of[-126,-92,62,112]){SK.rr(q,wx-10,-43,20,6,2);q.fill();SK.rr(q,wx-10,37,20,6,2);q.fill()}
 const gr=q.createLinearGradient(0,-38,0,38);gr.addColorStop(0,FD.W0);gr.addColorStop(.7,FD.W0);gr.addColorStop(1,'#c3ced6');q.fillStyle=gr;SK.rr(q,-152,-38,302,76,18);q.fill();
 q.strokeStyle='rgba(16,26,34,.5)';q.lineWidth=1;SK.rr(q,-151.5,-37.5,301,75,18);q.stroke();
 q.fillStyle='#cbdde8';SK.rr(q,-145,-32,236,64,6);q.fill();q.strokeStyle='rgba(60,110,140,.4)';SK.rr(q,-145.5,-32.5,237,65,6);q.stroke();
 q.fillStyle='rgba(16,26,34,.12)';q.fillRect(98,-30,1.5,60);
 q.fillStyle='#14202a';SK.circ(q,122,0,10);q.fill();q.strokeStyle='#aab6c0';q.lineWidth=1.5;SK.circ(q,122,0,10);q.stroke()}
/* the live parts: spinning sensor, light bar, side strips */
function fdPodLights(vert,moving){const a=RM?0:T*(moving?9:3),sx=vert?0:122,sy=vert?82:0;
 g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=2;g.beginPath();g.arc(sx,sy,6.5,a,a+PI*.7);g.stroke();g.fillStyle=FD.TE2;SK.circ(g,sx+Math.cos(a+.35)*3,sy+Math.sin(a+.35)*3,1.5);g.fill();
 if(vert){fdStrip(-28,104,28,104,true,0);fdStrip(-36,-96,-36,96,moving,0);fdStrip(36,-96,36,96,moving,.5);g.fillStyle='rgba(255,90,90,.85)';g.fillRect(-26,-113,12,2);g.fillRect(14,-113,12,2)}
 else{fdStrip(146,-26,146,26,true,0);fdStrip(-136,-37,136,-37,moving,0);fdStrip(-136,37,136,37,moving,.5);g.fillStyle='rgba(255,90,90,.85)';g.fillRect(-151,-26,2,12);g.fillRect(-151,14,2,12)}}
function fdChargeBay(x0,y0,w,h,vert){g.fillStyle='#d3dce3';SK.rr(g,x0,y0,w,h,6);g.fill();g.strokeStyle='rgba(120,138,156,.55)';g.lineWidth=2;SK.rr(g,x0+3,y0+3,w-6,h-6,5);g.stroke();
 g.fillStyle=rgba('#20b2a6',.55);if(vert){for(let yy=y0+14;yy<y0+h-8;yy+=26)g.fillRect(x0+w/2-1,yy,2,12)}else{for(let xx=x0+14;xx<x0+w-8;xx+=26)g.fillRect(xx,y0+h/2-1,12,2)}
 /* charging plate */const px=vert?x0+w/2:x0+w-46,py=vert?y0+h-56:y0+h/2;g.strokeStyle=rgba(FD.TE,RM?.6:.4+.25*Math.sin(T*2.5));g.lineWidth=1.5;SK.rr(g,px-18,py-18,36,36,6);g.stroke();
 g.fillStyle=rgba('#20b2a6',.7);g.beginPath();g.moveTo(px+2,py-9);g.lineTo(px-5,py+1);g.lineTo(px,py+1);g.lineTo(px-2,py+9);g.lineTo(px+5,py-1);g.lineTo(px,py-1);g.closePath();g.fill()}
function futTruckV(cx,cy,v){if(LOOK&&LK.futTruckV&&!LKX.futTruckV)return LK.futTruckV(cx,cy,v);fdChargeBay(cx-50,cy-116,100,268,true);const o=v.off;g.save();g.beginPath();g.rect(cx-60,cy-140,120,WH);g.clip();g.translate(cx,cy+o);g.globalAlpha=1-clamp(o/500,0,.9);
 fdBlit(fdCache('podV',0,0,124,fdPodV),0,0);
 const n=v.drive?v.cap:v.load;for(let i=0;i<n;i++){const r=floor(i/2),c=i%2;SK.billetBar(g,-30+c*32,-96+r*24,28,8,.06)}
 fdPodLights(true,o>1);vFutPodLive(true,v);g.restore();return true}
function futTruckH(cx,cy,v){if(LOOK&&LK.futTruckH&&!LKX.futTruckH)return LK.futTruckH(cx,cy,v);fdChargeBay(cx-146,cy-48,306,96,false);const o=v.off;g.save();g.beginPath();g.rect(cx-160,cy-80,WW,160);g.clip();g.translate(cx+o,cy);g.globalAlpha=1-clamp(o/700,0,.9);
 fdBlit(fdCache('podH',0,0,160,fdPodH),0,0);
 const n=v.drive?v.cap:v.load;for(let i=0;i<n;i++){const r=floor(i/4),c=i%4;SK.bundle(g,-140+c*56,-28+r*20,50,3,[.2,.5,.8],C.rebar)}
 fdPodLights(false,o>1);vFutPodLive(false,v);g.restore();return true}
function futFeeder(){if(LOOK&&LK.futFeeder&&!LKX.futFeeder)return LK.futFeeder();if(FEED.t<0)return true;const p=FEEDP[FEED.to];if(!p||!inView(p.x,p.y,500))return true;/* maglev: 5g draws the pods */const t=FEED.t,tOut=feedEnd()-FEED_OUT;
 const dx=t<FEED_IN?(1-ease(t/FEED_IN))*360:t>tOut?ease((t-tOut)/FEED_OUT)*360:0,left=FEED.cap-FEED.n,out=t>tOut;
 g.save();g.beginPath();g.rect(QX,0,WW-QX,WH);g.clip();g.translate(p.x+dx+(out?60:0),p.y);if(!out)g.scale(-1,1);
 fdBlit(fdCache('podH',0,0,160,fdPodH),0,0);
 for(let i=0;i<left;i++){const r=floor(i/4),c=i%4;SK.bundle(g,-140+c*56,-28+r*20,50,3,[.2,.5,.8],C.rebar)}
 fdPodLights(false,t<FEED_IN||out);
 /* on-board loader arm on the deck while it hands the bundles over */
 if(t>=FEED_IN&&!out){const f=FEED.n<FEED.cap?clamp(((t-FEED_IN)%FEED_STEP)/FEED_STEP,0,1):0;g.fillStyle='#eef3f6';SK.circ(g,40,0,7);g.fill();g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=1.5;SK.circ(g,40,0,7);g.stroke()}
 g.restore();
 if(t>=FEED_IN&&FEED.n<FEED.cap){const f=clamp(((t-FEED_IN)%FEED_STEP)/FEED_STEP,0,1),e=ease(f),x=lerp(p.x-40,p.tx,e),y=lerp(p.y-10,p.ty,e)-Math.sin(PI*e)*70;
  /* a magnetic lift beam carries the bundle */fdAdd(()=>{g.strokeStyle=rgba(FD.TE,.35*(1-Math.abs(e-.5)));g.lineWidth=6;g.beginPath();g.moveTo(p.x-40,p.y-10);g.quadraticCurveTo((p.x-40+p.tx)/2,min(p.y,p.ty)-90,x,y);g.stroke()});
  g.save();g.translate(x,y);SK.bundle(g,-26,-5,52,3,[.2,.5,.8],C.rebar);g.restore()}return true}

/* ================= autonomous self-propelled rail wagons on a guideway ================= */
function fdGuideway(q,w){q.fillStyle='#b9c4ce';q.fillRect(0,0,w,52);q.fillStyle='#d3dbe2';q.fillRect(0,6,w,40);
 q.fillStyle='#dfe6eb';q.fillRect(0,0,w,2.5);q.fillRect(0,49.5,w,2.5);
 q.fillStyle='#8d9aa7';q.fillRect(0,13,w,3.5);q.fillRect(0,36,w,3.5);q.fillStyle='rgba(255,255,255,.55)';q.fillRect(0,13,w,1);q.fillRect(0,36,w,1);
 q.fillStyle='rgba(60,80,100,.14)';for(let x=0;x<w;x+=60)q.fillRect(x,6,1.5,40)}
function fdWagon(q,lead){/* local: x 0..120, y −24..24 */
 q.fillStyle='rgba(40,55,70,.2)';SK.rr(q,3,-20,lead?136:122,48,12);q.fill();
 q.fillStyle='#5d6a76';for(const bx of[16,104]){q.fillRect(bx-10,-28,20,5);q.fillRect(bx-10,23,20,5)}
 const gr=q.createLinearGradient(0,-24,0,24);gr.addColorStop(0,FD.W0);gr.addColorStop(.75,FD.W0);gr.addColorStop(1,'#c3ced6');q.fillStyle=gr;
 q.beginPath();if(lead){q.moveTo(10,-24);q.lineTo(112,-24);q.quadraticCurveTo(136,-22,138,0);q.quadraticCurveTo(136,22,112,24);q.lineTo(10,24);q.arcTo(0,24,0,14,10);q.lineTo(0,-14);q.arcTo(0,-24,10,-24,10)}else SK.rr(q,0,-24,120,48,10);q.closePath();q.fill();
 q.strokeStyle='rgba(16,26,34,.5)';q.lineWidth=1;q.stroke();
 q.fillStyle='#cbdde8';SK.rr(q,6,-19,108,38,5);q.fill();q.strokeStyle='rgba(60,110,140,.4)';SK.rr(q,5.5,-19.5,109,39,5);q.stroke();
 if(lead){q.fillStyle='#14202a';SK.circ(q,126,0,6);q.fill();q.strokeStyle='#aab6c0';q.lineWidth=1.2;SK.circ(q,126,0,6);q.stroke()}}
function futTrain(){if(LOOK&&LK.futTrain&&!LKX.futTrain)return LK.futTrain();const y=POS.railY;
 if(zoneShown(ZN.utlast)){const rx=ZN.utlast.x0+10;if(inView((rx+WW)/2,y,(WW-rx)/2+20)){fdBlit(fdCache('guide',WW-rx,52,2,q=>fdGuideway(q,WW-rx)),rx,y-26);
  /* inset guide lights */const ph=RM?0:(T*1.2)%1;for(let x=rx+30;x<WW-10;x+=60){const k=.35+.5*Math.max(0,Math.sin((x/240-ph)*TAU));g.fillStyle=rgba(FD.TE,k);g.fillRect(x-5,y-1.5,10,3)}}}
 if(!B_('tog')||!inView(QX+300,y,700))return true;const v=VEH.tog,mv=v.off>1;g.save();g.beginPath();g.rect(0,y-80,WW,160);g.clip();g.translate(v.off,0);g.globalAlpha=1-clamp(v.off/1400,0,.6);
 const lx=3900,ld=v.drive?v.cap:v.load;
 for(let w=0;w<3;w++){const wx=lx-132-w*132,lead=w===0;fdBlit(fdCache(lead?'wagL':'wag',140,56,30,q=>{q.translate(0,28);fdWagon(q,lead)}),wx,y-28);
  for(let i=0;i<8;i++){if(w*8+i>=ld)break;SK.bundle(g,wx+8,y-17+i*4.3,104,1,[.2,.5,.8],C.rebar)}
  fdStrip(wx+10,y-23,wx+110,y-23,true,w*.33);fdStrip(wx+10,y+23,wx+110,y+23,true,w*.33+.5);
  if(w<2){g.fillStyle=rgba(FD.TE,.7);g.fillRect(wx-12,y-3,12,6)}/* magnetic coupler between the wagons */
  g.fillStyle='rgba(255,90,90,.8)';g.fillRect(wx,y-14,2,8);g.fillRect(wx,y+6,2,8);
  if(lead){for(const sd of[-1,1])vLamp(wx+137,y+sd*10,1.4,'#f4fbff',true,mv?1.2:.5);/* (5m) head lamps */fdStrip(lx-132+137,y-14,lx-132+137,y+14,true,0);const a=RM?0:T*(mv?9:3);g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=1.6;g.beginPath();g.arc(wx+126,y,4,a,a+PI*.7);g.stroke()}}
 g.restore();return true}

/* ================= wind-assisted autonomous ship and a clean quay ================= */
function fdQuay(q,w){q.fillStyle='#b9c4ce';q.fillRect(0,0,w,24);q.fillStyle='#dfe6eb';q.fillRect(0,0,w,2);q.fillStyle='#e9eff3';q.fillRect(0,18,w,6);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(0,17,w,1);
 for(let x=50;x<w;x+=140){q.fillStyle='rgba(0,0,0,.3)';SK.circ(q,x+9,10,6);q.fill();q.fillStyle='#eef3f6';SK.circ(q,x+7,8,6);q.fill();q.strokeStyle='#6f7e8a';q.lineWidth=1;SK.circ(q,x+7,8,6);q.stroke()}}
function fdHull(q){/* local: x 0..626, y 0..120, bow at +x */
 const P=()=>{q.beginPath();q.moveTo(24,0);q.lineTo(500,0);q.bezierCurveTo(580,2,622,30,628,60);q.bezierCurveTo(622,90,580,118,500,120);q.lineTo(24,120);q.arcTo(0,120,0,96,24);q.lineTo(0,24);q.arcTo(0,0,24,0,24);q.closePath()};
 q.save();q.translate(10,16);P();q.fillStyle='rgba(0,20,40,.3)';q.fill();q.restore();
 P();q.fillStyle='#7f98a8';q.fill();
 q.save();q.translate(6,6);q.scale(.98,.9);P();const gr=q.createLinearGradient(0,0,0,120);gr.addColorStop(0,'#f6f9fb');gr.addColorStop(1,'#d3dce3');q.fillStyle=gr;q.fill();q.restore();
 /* solar decking along both sides of the hatches */
 for(const sy of[12,96]){q.fillStyle='#1c3350';q.fillRect(56,sy,486,10);q.strokeStyle='rgba(140,190,240,.35)';q.lineWidth=.8;for(let x=56;x<542;x+=12){q.beginPath();q.moveTo(x,sy);q.lineTo(x,sy+10);q.stroke()}q.beginPath();q.moveTo(56,sy+5);q.lineTo(542,sy+5);q.stroke()}
 for(let h=0;h<5;h++){const hx=60+h*96;q.fillStyle='#e9eff3';SK.rr(q,hx-3,23,90,74,5);q.fill();q.fillStyle='#cbdde8';SK.rr(q,hx,26,84,68,3);q.fill()}
 /* autonomy pod at the bow: sensors instead of a bridge */
 q.fillStyle='rgba(0,0,0,.25)';SK.rr(q,566,36,44,54,14);q.fill();q.fillStyle='#f4f8fa';SK.rr(q,560,30,44,56,14);q.fill();q.strokeStyle='#6f7e8a';q.lineWidth=1;SK.rr(q,560.5,30.5,43,55,14);q.stroke();
 q.fillStyle='#14202a';SK.rr(q,566,40,10,36,4);q.fill();SK.circ(q,588,58,8);q.fill()}
function fdSail(x,y,a,L){const th=L*.16;g.save();g.translate(x,y);g.rotate(a);
 const P=()=>{g.beginPath();g.moveTo(-L/2,0);g.bezierCurveTo(-L/2,-th,-L*.15,-th*.9,L/2,0);g.bezierCurveTo(-L*.15,th*.9,-L/2,th,-L/2,0);g.closePath()};
 g.restore();g.save();g.translate(x+12,y+18);g.rotate(a);P();g.fillStyle='rgba(0,0,0,.22)';g.fill();g.restore();/* tall sail: a long offset shadow */
 g.save();g.translate(x,y);g.rotate(a);P();const gr=g.createLinearGradient(0,-th,0,th);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#c3ced6');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(16,26,34,.5)';g.lineWidth=1;g.stroke();
 g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=2;g.beginPath();g.moveTo(-L/2+3,-th*.55);g.quadraticCurveTo(-L/2-1,0,-L/2+3,th*.55);g.stroke();
 g.strokeStyle='rgba(16,26,34,.2)';g.lineWidth=1;for(const k of[-.15,.15]){g.beginPath();g.moveTo(L*k,-th*.75);g.lineTo(L*k,th*.75);g.stroke()}
 g.fillStyle='#7f8d99';SK.circ(g,-L*.22,0,3.5);g.fill();g.fillStyle=FD.TE;SK.circ(g,-L*.22,0,1.6);g.fill();g.restore()}
function futShip(){if(LOOK&&LK.futShip&&!LKX.futShip)return LK.futShip();if(inView((QX+WW)/2,QY-12,(WW-QX)/2+20))fdBlit(fdCache('quay',WW-QX,24,2,q=>fdQuay(q,WW-QX)),QX,QY-22);
 if(inView((QX+WW)/2,QY-3,(WW-QX)/2))fdStrip(QX+6,QY-3,WW-14,QY-3,true,0);
 if(!B_('kai')||!inView(QX+400,QY+150,500))return true;const v=VEH.kai,bob=RM?0:Math.sin(T*.9)*1.2,mv=v.off>2;g.save();g.beginPath();g.rect(QX,QY,WW-QX,WH-QY);g.clip();g.translate(QX+60+v.off,QY+120+bob);
 if(mv&&!RM){g.strokeStyle='rgba(235,248,250,.35)';g.lineWidth=2;for(let k=0;k<4;k++){const d=((T*40+k*30)%120);g.beginPath();g.moveTo(-d-10,60-14-d*.35);g.lineTo(-10,60-8);g.moveTo(-d-10,60+14+d*.35);g.lineTo(-10,60+8);g.stroke()}}
 fdBlit(fdCache('hull',640,140,20,fdHull),0,0);
 const ld=v.drive?v.cap:v.load;for(let h=0;h<5;h++){const hx=60+h*96;for(let i=0;i<8;i++){if(h*8+i>=ld)break;SK.bundle(g,hx+6,28+i*8,72,2,[.2,.5,.8],C.rebar)}}
 /* deck-edge light strip and the bow sensor */
 fdStrip(40,5,500,5,true,0);fdStrip(40,115,500,115,true,.5);{const a=RM?0:T*4;g.strokeStyle=rgba(FD.TE,.9);g.lineWidth=1.6;g.beginPath();g.arc(588,58,5.5,a,a+PI*.8);g.stroke()}
 /* rigid wing sails, trimmed to the wind */
 vLamp(48,5,1.6,'#ff3b30',true,.9);vLamp(48,115,1.6,'#3ad17a',true,.9);/* (5m) navigation lights */
 const wa=-1.15+(RM?0:Math.sin(T*.35)*.06);for(const sx of[150,342,544])fdSail(sx,60,wa,92);
 g.restore();return true}
