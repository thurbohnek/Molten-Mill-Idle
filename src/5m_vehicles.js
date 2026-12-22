/* ================= 5m – vehicles (top view): sale trucks, the rebar train, the ship at the quay, the ore train, the ladle car, AGVs,
   the cleaning crew's sweeper, the feeder truck =================
   Each vehicle is drawn as a baked sprite (body, cab, roof detail, wheels, shading and its own seeded wear: dust on roofs, rust streaks
   on old wagons, soot round steam chimneys, chipped paint) plus a few live parts per frame: cargo from the VEH state, turning wheels and
   rods, lights (brake, reverse, indicator, beacon, headlights, navigation lights) and smoke or steam puffs.
   Style by era: 0–1 steam (steam wagon, steam loco, wooden wagons, coal-fired steamer), 2–3 mid-century (bonneted truck, hood diesel,
   steel stake wagons, cargo liner), 4–5 modern (cab-over truck, full-width loco, bulk carrier), 6–7 electric (battery truck, pantograph
   loco). The future eras (8+) keep their own fut* art in 5e/5f; this file adds a few live touches to those too (end of the file).
   Wear follows the machines (5k): era dirt() × a seeded per-vehicle age from drand() (5c), quantized so a sprite is rebaked rarely. */
const VK=2;/* sprite resolution (px per world unit): 2 is sharp at the play zooms and keeps the per-frame drawImage cheap on phones */
const VCC=new Map();
function vCache(key,x0,y0,w,h,fn){let c=VCC.get(key);if(c)return c;if(VCC.size>48)VCC.clear();c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*VK));c.height=Math.max(1,Math.ceil(h*VK));
 const q=c.getContext('2d');if(q&&q.setTransform){q.setTransform(VK,0,0,VK,-x0*VK,-y0*VK);try{fn(q)}catch(e){}}c.x0=x0;c.y0=y0;c.w=w;c.h=h;VCC.set(key,c);return c}
function vBlit(c,x,y){try{g.drawImage(c,x+c.x0,y+c.y0,c.w,c.h)}catch(e){}}
/* style bucket: 0 steam age, 1 mid-century, 2 modern diesel, 3 electric (2030s) */
const vSty=()=>{const e=era();return e<=1?0:e<=3?1:e<=5?2:3};
const vSeed=k=>floor(drand('veh|'+k)*4294967296)|0;
/* wear 0..1, quantized to 5 steps: the era's dirt × this vehicle's own age */
const vWear=k=>Math.round(clamp((.16+.84*dirt())*(.45+1.1*drand('vehA|'+k)),0,1)*4)/4;
/* ---------- bake helpers ---------- */
function vShadow(q,x,y,w,h,r,a){for(const[k,al]of[[3.5,.18],[1.8,.3],[0,.5]]){q.fillStyle=`rgba(0,0,0,${(a*al).toFixed(3)})`;SK.rr(q,x-k,y-k,w+2*k,h+2*k,r+k);q.fill()}}
/* a painted panel: soft gradient across it, dark outline, light top/left edge */
function vPanel(q,x,y,w,h,r,col,o){o=o||{};const gr=o.vert?q.createLinearGradient(x,y,x+w,y):q.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,mix(col,'#ffffff',o.hi==null?.2:o.hi));gr.addColorStop(.45,col);gr.addColorStop(1,mix(col,'#000000',o.lo==null?.32:o.lo));
 q.fillStyle=gr;SK.rr(q,x,y,w,h,r);q.fill();q.strokeStyle='rgba(0,0,0,.5)';q.lineWidth=.8;SK.rr(q,x+.4,y+.4,w-.8,h-.8,r);q.stroke();
 if(o.edge!==false){q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=.7;SK.rr(q,x+1.3,y+1.3,w-2.6,h-2.6,max(0,r-1.2));q.stroke()}}
function vGlass(q,x,y,w,h,r){const gr=q.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,'#4b6678');gr.addColorStop(.5,'#1a2833');gr.addColorStop(1,'#2c4252');q.fillStyle=gr;SK.rr(q,x,y,w,h,r);q.fill();
 q.save();SK.rr(q,x,y,w,h,r);q.clip();q.fillStyle='rgba(210,235,255,.25)';q.beginPath();q.moveTo(x,y+h*.1);q.lineTo(x+w,y+h*.35);q.lineTo(x+w,y+h*.5);q.lineTo(x,y+h*.25);q.closePath();q.fill();q.restore();
 q.strokeStyle='rgba(0,0,0,.55)';q.lineWidth=.6;SK.rr(q,x,y,w,h,r);q.stroke()}
/* a tyre seen from above, peeking out beside the body (local x along the vehicle) */
function vTyre(q,x,y,l,w,col){q.fillStyle=col||'#141518';SK.rr(q,x-l/2,y-w/2,l,w,min(2,w/2));q.fill();q.fillStyle='rgba(255,255,255,.08)';q.fillRect(x-l/2+1,y-w/2+.5,l-2,.8);
 q.fillStyle='rgba(0,0,0,.5)';for(let i=1;i<5;i++)q.fillRect(x-l/2+i*l/5-.3,y-w/2,.6,w)}
function vBolt(q,x,y,r){q.fillStyle='rgba(0,0,0,.45)';SK.circ(q,x+.3,y+.3,r);q.fill();q.fillStyle='rgba(220,220,210,.3)';SK.circ(q,x-.15,y-.15,r*.7);q.fill()}
function vPlanks(q,x,y,w,h,dir,step,base,o){o=o||{};const R=dbRng(o.seed||7);q.save();q.beginPath();q.rect(x,y,w,h);q.clip();
 const n=Math.ceil((dir?w:h)/step);for(let i=0;i<n;i++){q.fillStyle=mix(base,i%3===1?'#000000':'#ffffff',.04+.08*R());if(dir)q.fillRect(x+i*step,y,step,h);else q.fillRect(x,y+i*step,w,step);
  q.fillStyle='rgba(0,0,0,.35)';if(dir)q.fillRect(x+i*step,y,.5,h);else q.fillRect(x,y+i*step,w,.5);
  /* grain and butt joints */q.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<3;k++){const t=R();if(dir)q.fillRect(x+i*step+step*(.2+.6*R()),y+t*h,.35,h*.2);else q.fillRect(x+t*w,y+i*step+step*(.2+.6*R()),w*.2,.35)}
  if(o.joint){q.fillStyle='rgba(0,0,0,.4)';const t=.2+.6*R();if(dir)q.fillRect(x+i*step,y+t*h,step,.5);else q.fillRect(x+t*w,y+i*step,.5,step)}}
 q.restore()}
/* world-space light from the north-west over everything already drawn */
function vLight(q,x0,y0,w,h){q.save();q.globalCompositeOperation='source-atop';const gr=q.createLinearGradient(x0,y0,x0+w*.3,y0+h);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(.55,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.14)');q.fillStyle=gr;q.fillRect(x0,y0,w,h);q.restore()}
/* seeded wear on whatever is drawn (source-atop keeps it on the vehicle): grime blotches, dust specks and a dust film along rims,
   rust spots with streaks, soot, chipped edges. o.dc dust colour, o.rust amount, o.soot [[x,y,r]], o.box [x,y,w,h] chipped edges */
function vGrime(q,x0,y0,w,h,A,seed,o){if(A<.03)return;o=o||{};const R=dbRng(seed),dc=o.dc||[128,120,106];q.save();q.globalCompositeOperation='source-atop';
 const nb=Math.round(3+w*h/700*A);for(let i=0;i<nb;i++){q.fillStyle=cs(o.dark||[30,26,22],(.04+.11*R())*A);q.beginPath();q.ellipse(x0+R()*w,y0+R()*h,3+R()*w*.1,2+R()*h*.16,R()*PI,0,TAU);q.fill()}
 const ns=Math.round(w*h/10*A*(o.dust==null?1:o.dust));for(let i=0;i<ns;i++){const s=.3+R()*.9;q.fillStyle=cs(dc,.1+.32*R());q.fillRect(x0+R()*w,y0+R()*h,s,s)}
 for(const b of o.film||[]){q.strokeStyle=cs(dc,.22*A);q.lineWidth=2.4;q.strokeRect(b[0]+1.2,b[1]+1.2,b[2]-2.4,b[3]-2.4);q.strokeStyle=cs(dc,.12*A);q.lineWidth=5;q.strokeRect(b[0]+2.5,b[1]+2.5,b[2]-5,b[3]-5)}
 if(o.rust){const n=Math.round(o.rust*A*(3+w*h/1100));for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h*.85,col=DB_RUST[floor(R()*DB_RUST.length)];q.fillStyle=cs(col,.25+.4*R());q.beginPath();q.arc(x,y,.5+R()*1.5,0,TAU);q.fill();
  if(R()<.65)dbStreak(q,x,y,3+R()*min(26,h*.4),.8+R()*1.6,col,.18+.3*A,R)}}
 for(const s of o.soot||[]){const gr=q.createRadialGradient(s[0],s[1],0,s[0],s[1],s[2]);gr.addColorStop(0,cs([14,12,11],.6*min(1,A+.35)));gr.addColorStop(.6,cs([14,12,11],.2*min(1,A+.35)));gr.addColorStop(1,cs([14,12,11],0));q.fillStyle=gr;q.fillRect(s[0]-s[2],s[1]-s[2],s[2]*2,s[2]*2)}
 for(const b of o.box||[]){const nc=Math.round(A*(2+(b[2]+b[3])/14));for(let i=0;i<nc;i++){const e=floor(R()*4),t=R(),x=e===0||e===2?b[0]+t*b[2]:e===1?b[0]+b[2]-1.4:b[0]+.3,y=e===1||e===3?b[1]+t*b[3]:e===0?b[1]+.3:b[1]+b[3]-1.4;
  q.fillStyle=cs(o.chip||[168,166,158],.22+.3*R());q.fillRect(x,y,1+R()*2.4,.8+R()*.8)}}
 q.restore()}
/* smoke / steam puffs rising from (x,y); n puffs on a loop of `life` seconds, drifting by dx while rising rise */
function vPuffs(x,y,col,n,life,rise,r0,r1,a,dx,ph0){if(!inView(x,y-rise/2,rise+r1))return;const s=glowSpr(col),ga=g.globalAlpha,t=RM?0:T;
 for(let k=0;k<n;k++){const ph=((t/life+k/n+(ph0||0))%1+1)%1,r=lerp(r0,r1,ph),px=x+dx*ph+Math.sin(t*1.3+k*2.1)*2.5*ph,py=y-rise*ph;g.globalAlpha=ga*min(1,a*1.6)*(1-ph)*(ph<.12?ph/.12:1);try{g.drawImage(s,px-r,py-r,2*r,2*r)}catch(e){}}g.globalAlpha=ga}
function vLamp(x,y,r,col,on,glow){g.fillStyle=on?col:mix(col,'#000000',.62);SK.circ(g,x,y,r);g.fill();if(on&&glow){g.fillStyle=rgba(col,.22*glow);SK.circ(g,x,y,r*3.2);g.fill()}}
/* ================= sale trucks ================= */
/* local frame: nose at +x. b0..b1 bed, bw bed half width; c0..c1 cab, cw cab half width */
const TRK_V={b0:-110,b1:60,bw:40,c0:62,c1:108,cw:38},TRK_H={b0:-150,b1:90,bw:36,c0:94,c1:148,cw:34};
const truckCol=s=>s===0?'#3f5b45':s===3?'#dfe5ea':'#2f6fb5';
function truckAxles(L,s){const len=L.b1-L.b0,cl=L.c1-L.c0;return s===0?[L.b0+len*.2,L.b1-len*.12,L.c0+cl*.55]:[L.b0+len*.12,L.b0+len*.23,L.b1-len*.08,L.c0+cl*(s===1?.68:.55)]}
function truckBake(q,L,s,A,seed){const{b0,b1,bw,c0,c1,cw}=L,len=b1-b0,cl=c1-c0,col=truckCol(s),wl=s===0?20:15;
 vShadow(q,b0+3,-bw+5,c1-b0,2*bw,8,.9);
 /* chassis and the wheels beside it */
 q.fillStyle='#17181b';SK.rr(q,b0+8,-bw*.45,c1-b0-14,bw*.9,3);q.fill();
 for(const ax of truckAxles(L,s)){const hw=ax>c0?cw:bw;for(const sd of[-1,1]){if(s===0){q.fillStyle='#2a1d14';SK.rr(q,ax-wl/2,sd*(hw+.5)-2.6,wl,5.2,1.4);q.fill();q.fillStyle='#7d2a1c';q.fillRect(ax-1.5,sd*(hw+.5)-2.6,3,5.2);q.fillStyle='rgba(200,200,190,.35)';q.fillRect(ax-wl/2+1,sd*(hw+.5)-2.6,wl-2,.7)}
   else{vTyre(q,ax,sd*(hw+.2),wl,6);if(ax<c0&&s>0){vTyre(q,ax,sd*(hw-4.8),wl,4.5,'#0e0f11')}}}}
 /* battery packs on the electric truck, between cab and bed */
 if(s===3){for(const sd of[-1,1]){vPanel(q,b1+1,sd>0?bw-15:-bw+3,c0-b1-2,12,2,'#3a4a5a',{hi:.15});q.fillStyle='#35e0cf';q.fillRect(b1+2,sd>0?bw-9.5:-bw+8.5,c0-b1-4,1)}}
 /* ---- the bed ---- */
 if(s===0){/* wooden deck with side boards, iron straps and stake pockets */
  q.fillStyle='#3b2a1c';SK.rr(q,b0,-bw,len,2*bw,3);q.fill();vPlanks(q,b0+3,-bw+3,len-6,2*bw-6,0,7,'#6e5238',{seed,joint:1});
  q.strokeStyle='#4a3524';q.lineWidth=3;SK.rr(q,b0+1.5,-bw+1.5,len-3,2*bw-3,2.5);q.stroke();q.strokeStyle='rgba(255,226,180,.16)';q.lineWidth=.8;SK.rr(q,b0+.6,-bw+.6,len-1.2,2*bw-1.2,3);q.stroke();
  q.fillStyle='#24201d';for(let x=b0+8;x<b1-4;x+=28){q.fillRect(x,-bw,2.2,4);q.fillRect(x,bw-4,2.2,4);vBolt(q,x+1.1,-bw+2,0.7);vBolt(q,x+1.1,bw-2,.7)}
  for(const[x,y]of[[b0,-bw],[b1-5,-bw],[b0,bw-5],[b1-5,bw-5]]){q.fillStyle='#2b2724';q.fillRect(x,y,5,5)}}
 else if(s===1){/* steel frame, wooden deck, stakes, a headboard rack */
  vPanel(q,b0,-bw,len,2*bw,3,'#41454b',{hi:.12});vPlanks(q,b0+3,-bw+3,len-9,2*bw-6,0,6.5,'#6d6152',{seed,joint:1});
  q.fillStyle='#1b1c1f';for(let x=b0+6;x<b1-8;x+=22){q.fillRect(x,-bw+.5,3,3);q.fillRect(x,bw-3.5,3,3)}
  vPanel(q,b1-6,-bw+1,6,2*bw-2,1.5,'#3c4046',{vert:1});q.fillStyle='rgba(0,0,0,.5)';for(let y=-bw+6;y<bw-4;y+=7)q.fillRect(b1-5.5,y,5,1.2)}
 else{/* flatbed trailer: ribbed steel deck, side rails, twist locks, headboard */
  vPanel(q,b0,-bw,len,2*bw,3,s===3?'#5e6670':'#565d66',{hi:.14});q.fillStyle='#6d747d';SK.rr(q,b0+3,-bw+3,len-10,2*bw-6,1.5);q.fill();
  q.fillStyle='rgba(255,255,255,.08)';for(let y=-bw+5;y<bw-3;y+=4.5)q.fillRect(b0+3,y,len-10,.8);q.fillStyle='rgba(0,0,0,.2)';for(let y=-bw+6.2;y<bw-3;y+=4.5)q.fillRect(b0+3,y,len-10,.5);
  q.fillStyle='#2e3238';q.fillRect(b0,-bw,len,2.4);q.fillRect(b0,bw-2.4,len,2.4);
  q.fillStyle='#d8a91f';for(const[x,y]of[[b0+4,-bw+4],[b0+4,bw-7],[b1-12,-bw+4],[b1-12,bw-7]])q.fillRect(x,y,3,3);
  q.fillStyle='#1c1e22';for(let x=b0+16;x<b1-12;x+=26){q.fillRect(x,-bw-.6,2.6,2.6);q.fillRect(x,bw-2,2.6,2.6)}
  vPanel(q,b1-7,-bw+.5,7,2*bw-1,1.5,'#3a3f46',{vert:1});q.strokeStyle='rgba(0,0,0,.55)';q.lineWidth=.8;for(let y=-bw+4;y<bw-2;y+=6){q.beginPath();q.moveTo(b1-6.5,y);q.lineTo(b1-.5,y+5);q.stroke()}
  /* rear light cluster and reflectors are drawn live; the frames here */q.fillStyle='#202226';for(const sd of[-1,1])SK.rr(q,b0-.8,sd>0?bw-11:-bw+3,2.2,8,1),q.fill()}
 /* ---- the cab ---- */
 if(s===0){/* steam wagon: coal bunker and vertical boiler under a canvas roof; the chimney comes through it */
  vPanel(q,c0,-cw,cl,2*cw,4,col);q.fillStyle='#2b2622';SK.rr(q,c1-6,-cw+5,6,2*cw-10,2);q.fill();
  const rg=q.createLinearGradient(0,-cw,0,cw);rg.addColorStop(0,'#cbbd9c');rg.addColorStop(.5,'#b4a584');rg.addColorStop(1,'#8f8264');q.fillStyle=rg;SK.rr(q,c0+2,-cw+2.5,cl-10,2*cw-5,6);q.fill();
  q.strokeStyle='rgba(60,48,30,.35)';q.lineWidth=.7;for(let x=c0+7;x<c1-9;x+=6){q.beginPath();q.moveTo(x,-cw+3);q.lineTo(x,cw-3);q.stroke()}
  q.strokeStyle='rgba(0,0,0,.45)';q.lineWidth=.8;SK.rr(q,c0+2,-cw+2.5,cl-10,2*cw-5,6);q.stroke();
  const hx=c1-13;q.fillStyle='#1b1a19';SK.circ(q,hx,0,6.2);q.fill();q.strokeStyle='#c9a24a';q.lineWidth=1.3;SK.circ(q,hx,0,5.4);q.stroke();q.fillStyle='#050505';SK.circ(q,hx,0,3.6);q.fill();
  for(const sd of[-1,1]){q.fillStyle='#c9a24a';SK.circ(q,c1-1.5,sd*(cw-3),1.9);q.fill();q.fillStyle='#fff3c4';SK.circ(q,c1-1,sd*(cw-3),.9);q.fill()}}
 else if(s===1){/* bonneted cab: roof and windscreen, long bonnet with louvres, round front wings, chrome grille and bumper */
  const rx=c0+cl*.46;vPanel(q,c0,-cw+2,rx-c0,2*cw-4,5,col);vGlass(q,rx-5.5,-cw+5,5,2*cw-10,1.5);q.fillStyle='rgba(255,255,255,.16)';SK.rr(q,c0+3,-cw+6,rx-c0-10,5,2);q.fill();
  for(const sd of[-1,1]){vPanel(q,c0+cl*.7,sd>0?cw*.4:-cw+1,cl*.28,cw*.6-1,7,mix(col,'#000000',.22));q.fillStyle='#fff1c0';SK.circ(q,c1-5,sd*(cw*.68),2.4);q.fill();q.strokeStyle='#d5d8dc';q.lineWidth=.8;SK.circ(q,c1-5,sd*(cw*.68),2.6);q.stroke()}
  vPanel(q,rx,-cw*.42,c1-3-rx,cw*.84,4,mix(col,'#ffffff',.06),{vert:0});q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=.6;q.beginPath();q.moveTo(rx+2,0);q.lineTo(c1-4,0);q.stroke();
  q.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<4;k++){q.fillRect(rx+4+k*3,-cw*.36,1.6,cw*.18);q.fillRect(rx+4+k*3,cw*.18,1.6,cw*.18)}
  q.fillStyle='#c9ccd0';SK.rr(q,c1-3.5,-cw*.42,3,cw*.84,1);q.fill();q.fillStyle='#3a3d42';for(let y=-cw*.36;y<cw*.38;y+=2.4)q.fillRect(c1-3.2,y,2.4,.9);
  q.fillStyle='#b9bdc3';SK.rr(q,c1-1,-cw+3,2.6,2*cw-6,1.2);q.fill();
  for(const sd of[-1,1]){q.strokeStyle='#26282c';q.lineWidth=1;q.beginPath();q.moveTo(rx-4,sd*(cw-2));q.lineTo(rx-2,sd*(cw+3));q.stroke();q.fillStyle='#202226';SK.rr(q,rx-4.5,sd>0?cw+2:-cw-5,4,3,1);q.fill()}}
 else{/* cab-over: sun visor and windscreen at the front, roof fairing, marker lights, mirrors on arms, exhaust stack behind */
  const cc=col;vPanel(q,c0,-cw,cl,2*cw,6,cc,{hi:.15});
  if(s===3){q.fillStyle='#2a7fd4';q.fillRect(c0+2,-cw+.6,cl-8,1.6);q.fillRect(c0+2,cw-2.2,cl-8,1.6)}
  const fg=q.createLinearGradient(c0,0,c0+cl*.62,0);fg.addColorStop(0,mix(cc,'#000000',.12));fg.addColorStop(.6,mix(cc,'#ffffff',.25));fg.addColorStop(1,mix(cc,'#ffffff',.08));q.fillStyle=fg;SK.rr(q,c0+3,-cw+4,cl*.6,2*cw-8,9);q.fill();
  q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=.6;SK.rr(q,c0+3,-cw+4,cl*.6,2*cw-8,9);q.stroke();
  q.fillStyle='rgba(20,24,30,.55)';SK.rr(q,c0+8,-4,7,8,1.5);q.fill();
  q.fillStyle='#1b2026';q.fillRect(c1-10,-cw+2,2.4,2*cw-4);vGlass(q,c1-7.6,-cw+2.5,5,2*cw-5,1.2);
  q.fillStyle='#e8a92a';for(let k=-2;k<=2;k++){SK.circ(q,c1-11.5,k*cw*.32,.9);q.fill()}
  q.fillStyle='#202328';SK.rr(q,c1-2.6,-cw+1,2.8,2*cw-2,1);q.fill();
  for(const sd of[-1,1]){q.strokeStyle='#2a2d32';q.lineWidth=1.1;q.beginPath();q.moveTo(c1-12,sd*cw);q.lineTo(c1-6,sd*(cw+6));q.stroke();q.fillStyle='#16181b';SK.rr(q,c1-9,sd>0?cw+4.5:-cw-8.5,5,4,1);q.fill();q.fillStyle='rgba(160,200,230,.35)';q.fillRect(c1-8.5,sd>0?cw+5.2:-cw-7.8,4,1)}
  if(s===2){q.fillStyle='#9aa0a7';SK.circ(q,c0-3.5,cw-6,2.6);q.fill();q.fillStyle='#1a1a1a';SK.circ(q,c0-3.5,cw-6,1.4);q.fill()}
  q.fillStyle='#3a2a10';SK.circ(q,c0+cl*.4,0,2.6);q.fill()/* beacon base */}
 vLight(q,b0-6,-bw-10,c1-b0+16,2*bw+22);
 vGrime(q,b0-4,-bw-8,c1-b0+12,2*bw+18,A,seed,{rust:s<=1?1:.3,soot:s===0?[[c1-13,0,14]]:[],film:[[b0,-bw,len,2*bw]],box:[[b0,-bw,len,2*bw],[c0,-cw,cl,2*cw]],dc:s===0?[110,100,90]:[132,124,110]})}
function truckSpr(L,rot,id){const s=vSty(),A=vWear('trk'+id),k='trk|'+id+'|'+s+'|'+A+'|'+rot+'|'+(S.dirtSeed|0);let c=VCC.get(k);if(c)return c;
 const x0=L.b0-12,y0=-L.bw-14,w=L.c1-L.b0+26,h=2*L.bw+28,seed=vSeed('trk'+id);
 if(!rot)return vCache(k,x0,y0,w,h,q=>truckBake(q,L,s,A,seed));
 /* vertical: baked turned a quarter (nose +y) */return vCache(k,-y0-h,x0,h,w,q=>{q.save();q.rotate(PI/2);truckBake(q,L,s,A,seed);q.restore()})}
/* live parts in the truck's local frame: tread on the moving tyres, lights, beacon. ph = distance rolled, st = state */
function truckLive(L,s,ph,st){const{b0,b1,bw,c0,c1,cw}=L,mv=st.mv,t=RM?0:T;
 if(mv&&!RM){g.fillStyle='rgba(0,0,0,.55)';const wl=s===0?20:15;for(const ax of truckAxles(L,s)){const hw=ax>c0?cw:bw;for(let k=0;k<2;k++){const o=((ph*.9+k*wl/2)%wl+wl)%wl-wl/2;for(const sd of[-1,1])g.fillRect(ax+o-.5,sd*(hw+.5)-2.4,1,4.8)}}}
 const blink=RM?1:(t*2.6%1<.5?1:0);
 /* rear: tail / brake / reverse */for(const sd of[-1,1]){const y=sd*(bw-7);if(s===0){vLamp(b0+1,y,1.5,'#ff5a2a',st.tail,.5);continue}
  vLamp(b0+.6,y,1.7,'#ff3b30',st.brake||st.tail,st.brake?1:.45);if(s>=2)vLamp(b0+.6,y-sd*3.4,1.1,'#f5f2e8',st.rev,1);vLamp(b0+.6,y+sd*3.4,1.1,'#ffa020',st.ind&&sd<0&&blink,1)}
 /* front: head lamps, indicators */if(s>0)for(const sd of[-1,1]){vLamp(c1-.2,sd*(cw-5),1.5,'#fff3c8',st.head,.8);vLamp(c1-.6,sd*(cw-1.8),1,'#ffa020',st.ind&&sd<0&&blink,1)}
 if(s>=2){const on=st.beacon&&(RM||Math.sin(t*9)>0);vLamp(c0+(c1-c0)*.4,0,2,'#ffb020',on,1.2)}}
function truckState(v){const d=v.drive,mv=d>0&&(d<1.2||d>1.8);return{mv,tail:d>0,brake:d>2.5||(d>0&&d<.25),rev:d>1.8,ind:d>0&&d<1.2,head:d>0,beacon:d===0&&v.load>0}}
function drawTruckV(cx,cy,v){if(LOOK&&LK.drawTruckV&&!LKX.drawTruckV)return LK.drawTruckV(cx,cy,v);if(v.off<400)dpB(cx-37,cy-112+v.off,74,216,34);if(FUT()&&futTruckV(cx,cy,v))return;const o=v.off,s=vSty();g.save();g.beginPath();g.rect(cx-60,cy-140,120,WH);g.clip();g.translate(cx,cy+o);g.globalAlpha=1-clamp(o/500,0,.9);
 vBlit(truckSpr(TRK_V,1,'v'),0,0);
 const n=v.drive?v.cap:v.load;for(let i=0;i<n;i++){const r=floor(i/2),c=i%2;SK.billetBar(g,-30+c*32,-96+r*24,28,8,.06)}
 g.save();g.rotate(PI/2);truckLive(TRK_V,s,o,truckState(v));g.restore();
 if(s===0)vPuffs(0,TRK_V.c1-13,'#d9d6cf',4,2.6,46,5,15,.55,6);else if(s<3&&v.drive>0&&v.drive<1.4)vPuffs(TRK_V.bw-6,TRK_V.c0-4,'#8e8a84',3,1.2,24,3,9,.35,-4);
 g.restore()}
function drawTruckH(cx,cy,v){if(LOOK&&LK.drawTruckH&&!LKX.drawTruckH)return LK.drawTruckH(cx,cy,v);if(v.off<500)dpB(cx-148+v.off,cy-36,290,72,34);if(FUT()&&futTruckH(cx,cy,v))return;const o=v.off,s=vSty();g.save();g.beginPath();g.rect(cx-160,cy-80,WW,160);g.clip();g.translate(cx+o,cy);g.globalAlpha=1-clamp(o/700,0,.9);
 vBlit(truckSpr(TRK_H,0,'h'),0,0);
 const n=v.drive?v.cap:v.load;for(let i=0;i<n;i++){const r=floor(i/4),c=i%4;SK.bundle(g,-140+c*56,-28+r*20,50,3,[.2,.5,.8],C.rebar)}
 truckLive(TRK_H,s,o,truckState(v));
 if(s===0)vPuffs(TRK_H.c1-13,-4,'#d9d6cf',4,2.6,46,5,15,.55,-8);else if(s===2&&v.drive>0&&v.drive<1.4)vPuffs(TRK_H.c0-3.5,TRK_H.cw-10,'#8e8a84',3,1.2,24,3,9,.35,-12);
 g.restore()}
/* the feeder truck at the shipping yard: in from the east edge, parks beside the train (or above the quay), lifts the bundles over, drives out */
const FEEDP={tog:{x:4090,y:404,tx:3828,ty:300},kai:{x:4090,y:786,tx:3900,ty:1010}};
function drawFeeder(){if(LOOK&&LK.drawFeeder&&!LKX.drawFeeder)return LK.drawFeeder();if(FUT()&&futFeeder())return;if(FEED.t<0)return;const p=FEEDP[FEED.to];if(!p||!inView(p.x,p.y,500))return;const t=FEED.t,tOut=feedEnd()-FEED_OUT,s=vSty();
 const dx=t<FEED_IN?(1-ease(t/FEED_IN))*360:t>tOut?ease((t-tOut)/FEED_OUT)*360:0,left=FEED.cap-FEED.n;
 g.save();g.beginPath();g.rect(QX,0,WW-QX,WH);g.clip();const out=t>tOut;g.translate(p.x+dx+(out?60:0),p.y);if(!out)g.scale(-1,1);/* cab first: west in, turned round and east out */
 vBlit(truckSpr(TRK_H,0,'f'),0,0);
 for(let i=0;i<left;i++){const r=floor(i/4),c=i%4;SK.bundle(g,-140+c*56,-28+r*20,50,3,[.2,.5,.8],C.rebar)}
 const mv=t<FEED_IN||out;truckLive(TRK_H,s,dx,{mv,tail:mv,brake:t<FEED_IN&&t>FEED_IN*.75,rev:false,ind:out&&t-tOut<1,head:true,beacon:!mv});
 if(s===0)vPuffs(TRK_H.c1-13,-4,'#d9d6cf',4,2.6,46,5,15,.55,0);
 g.restore();
 /* the bundle in the air */
 if(t>=FEED_IN&&FEED.n<FEED.cap){const f=clamp(((t-FEED_IN)%FEED_STEP)/FEED_STEP,0,1),e=ease(f),x=lerp(p.x-40,p.tx,e),y=lerp(p.y-10,p.ty,e)-Math.sin(PI*e)*70;
  g.save();g.translate(x,y);SK.bundle(g,-26,-5,52,3,[.2,.5,.8],C.rebar);g.restore()}}
/* ================= the rebar train ================= */
/* loco: local x 0..110 (front at +x), y −24..24; wagons x 0..120, y −22..22 */
const LOCOC=['#2f5a3a','#b5432a','#b8332a','#2c6db0'];
function locoBake(q,s,A,seed){const W=110;vShadow(q,3,-20,W,44,6,.85);
 if(s===0){/* steam: tender with coal, cab, green boiler with brass bands, dome, chimney, buffer beam */
  q.fillStyle='#1c1c1e';SK.rr(q,0,-22,W-4,44,3);q.fill();q.fillStyle='rgba(255,255,255,.08)';q.fillRect(28,-22,74,1.2);
  for(const x of[52,66,80])for(const sd of[-1,1]){q.fillStyle='#1a1410';SK.rr(q,x-6.5,sd*22.5-2.2,13,4.4,1.5);q.fill();q.fillStyle='#7d2a1c';q.fillRect(x-1.2,sd*22.5-2.2,2.4,4.4)}
  for(const x of[8,20])for(const sd of[-1,1]){q.fillStyle='#1a1410';SK.rr(q,x-4.5,sd*22.5-2,9,4,1.2);q.fill()}
  for(const sd of[-1,1]){q.fillStyle='#2a2a2c';SK.rr(q,48,sd>0?13:-21,36,8,4);q.fill();q.fillStyle='rgba(255,255,255,.1)';q.fillRect(50,sd>0?13.6:-20.4,32,1)}
  vPanel(q,0,-20,27,40,3,'#2f5a3a');q.fillStyle='#141210';SK.rr(q,3.5,-15,20,30,2);q.fill();
  {const R=dbRng(seed+5);for(let i=0;i<70;i++){const x=4.5+R()*18,y=-14+R()*28,r=.8+R()*1.6;q.fillStyle=R()<.3?'#3a3a3c':R()<.5?'#262628':'#18181a';SK.circ(q,x,y,r);q.fill();q.fillStyle='rgba(255,255,255,.12)';SK.circ(q,x-r*.3,y-r*.3,r*.35);q.fill()}}
  q.strokeStyle='#d1a23e';q.lineWidth=.6;SK.rr(q,1.5,-18.5,24,37,2.5);q.stroke();
  const cg=q.createLinearGradient(0,-20,0,20);cg.addColorStop(0,'#5d8c66');cg.addColorStop(.5,'#2f5a3a');cg.addColorStop(1,'#1e3a26');q.fillStyle=cg;SK.rr(q,29,-20,18,40,5);q.fill();q.strokeStyle='rgba(0,0,0,.5)';q.lineWidth=.8;SK.rr(q,29,-20,18,40,5);q.stroke();
  q.strokeStyle='rgba(255,255,255,.18)';q.beginPath();q.moveTo(31,-4);q.lineTo(45,-4);q.stroke();
  const bg=q.createLinearGradient(0,-12,0,12);bg.addColorStop(0,'#6f9f78');bg.addColorStop(.35,'#3a6a46');bg.addColorStop(1,'#16301e');q.fillStyle=bg;SK.rr(q,47,-12,44,24,3);q.fill();
  q.strokeStyle='#c9a24a';q.lineWidth=1.1;for(const x of[55,68,81]){q.beginPath();q.moveTo(x,-12);q.lineTo(x,12);q.stroke()}
  const sg=q.createLinearGradient(0,-12,0,12);sg.addColorStop(0,'#3a3a3c');sg.addColorStop(1,'#0e0e10');q.fillStyle=sg;SK.rr(q,89,-12.5,12,25,2);q.fill();
  q.fillStyle='#b13a24';SK.rr(q,101,-21,5,42,1);q.fill();for(const sd of[-1,1]){q.fillStyle='#2a2a2c';q.fillRect(106,sd*14-1.5,3,3);q.fillStyle='#8a8d92';SK.circ(q,109.5,sd*14,2.6);q.fill()}
  const dg=q.createRadialGradient(72,-2,0,73,0,5.2);dg.addColorStop(0,'#f6dc8c');dg.addColorStop(.6,'#c9a24a');dg.addColorStop(1,'#7a5a1c');q.fillStyle=dg;SK.circ(q,73,0,5);q.fill();
  q.fillStyle='#c9a24a';SK.circ(q,58,0,2.4);q.fill();
  q.fillStyle='#101012';SK.circ(q,95,0,5);q.fill();q.strokeStyle='#4a4a4e';q.lineWidth=1.2;SK.circ(q,95,0,5);q.stroke();q.fillStyle='#000';SK.circ(q,95,0,3.2);q.fill();
  vLight(q,-4,-26,W+14,54);vGrime(q,-4,-26,W+14,54,A,seed,{rust:.5,soot:[[95,0,16],[38,0,12]],dc:[96,90,84],box:[[0,-20,27,40],[29,-20,18,40]]})}
 else if(s===1){/* hood diesel: walkway with handrails, long hood with fans, cab, short nose, chevroned ends */
  vPanel(q,0,-22,W,44,3,'#2e3034',{hi:.1});q.strokeStyle='#d8b030';q.lineWidth=.8;for(const sd of[-1,1]){q.beginPath();q.moveTo(4,sd*20.5);q.lineTo(W-4,sd*20.5);q.stroke();for(let x=6;x<W-2;x+=13){q.fillStyle='#d8b030';SK.circ(q,x,sd*20.5,.9);q.fill()}}
  for(const x of[14,30,80,96])for(const sd of[-1,1])vTyre(q,x,sd*23.2,9,3.6);
  const c=LOCOC[1];vPanel(q,8,-13,66,26,3,c);q.fillStyle='rgba(0,0,0,.5)';for(let x=12;x<70;x+=3)q.fillRect(x,-12,1,3.5),q.fillRect(x,8.5,1,3.5);
  for(const fx of[19,35]){q.fillStyle='#1b1c1f';SK.circ(q,fx,0,6.5);q.fill();q.strokeStyle='#555a60';q.lineWidth=.6;for(let a=0;a<TAU;a+=TAU/6){q.beginPath();q.moveTo(fx,0);q.lineTo(fx+Math.cos(a)*5.8,Math.sin(a)*5.8);q.stroke()}SK.circ(q,fx,0,6.2);q.stroke()}
  q.fillStyle='#141414';SK.rr(q,52,-3,6,6,1.5);q.fill();q.fillStyle='#000';SK.circ(q,55,0,1.6);q.fill();
  vPanel(q,74,-18,18,36,4,mix(c,'#ffffff',.08));q.fillStyle='rgba(255,255,255,.18)';SK.rr(q,77,-14,10,28,3);q.fill();vGlass(q,90,-14,2.6,28,1);
  vPanel(q,92,-11,12,22,3,c);q.fillStyle='#fff1c0';SK.circ(q,102,0,1.8);q.fill();
  SK.hazardBar(q,0,-21,4,42);SK.hazardBar(q,W-4,-21,4,42);
  vLight(q,-4,-26,W+10,54);vGrime(q,-4,-26,W+10,54,A,seed,{rust:.6,soot:[[55,0,10]],film:[[8,-13,66,26]],box:[[8,-13,66,26],[74,-18,18,36]]})}
 else{/* full-width body: grey roof with fans and gear, cab with a big windscreen, yellow nose; pantograph on the electric */
  const c=LOCOC[s];for(const x of[16,30,82,96])for(const sd of[-1,1])vTyre(q,x,sd*22.6,10,3.6);
  q.fillStyle=mix(c,'#000000',.25);q.beginPath();q.moveTo(0,-21);q.lineTo(W-12,-21);q.quadraticCurveTo(W,-20,W,0);q.quadraticCurveTo(W,20,W-12,21);q.lineTo(0,21);q.closePath();q.fill();
  q.fillStyle=c;q.fillRect(0,-21,W-12,3.2);q.fillRect(0,17.8,W-12,3.2);
  vPanel(q,2,-17.5,W-22,35,3,'#8b9199',{hi:.15});q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=.6;for(const x of[24,48,70]){q.beginPath();q.moveTo(x,-17);q.lineTo(x,17);q.stroke()}
  if(s===2){for(const fx of[12,36]){q.fillStyle='#2a2d31';SK.circ(q,fx,0,8);q.fill();q.strokeStyle='#62676e';q.lineWidth=.6;for(let r=2;r<8;r+=2){SK.circ(q,fx,0,r);q.stroke()}}
   q.fillStyle='#1e2023';SK.rr(q,52,-5,10,10,2);q.fill();q.fillStyle='#0a0a0a';SK.circ(q,57,0,2.2);q.fill()}
  else{/* electric: roof insulators, the main breaker and a pantograph folded down */
   q.fillStyle='#b9c0c8';SK.rr(q,40,-6,18,12,2);q.fill();for(const x of[12,64])for(const sd of[-1,1]){q.fillStyle='#e2d6b8';SK.circ(q,x,sd*7,1.8);q.fill()}
   q.strokeStyle='#30343a';q.lineWidth=1.2;q.beginPath();q.moveTo(8,-9);q.lineTo(28,0);q.lineTo(8,9);q.moveTo(28,0);q.lineTo(16,0);q.stroke();q.fillStyle='#4a4f56';q.fillRect(4,-11,3,22)}
  vPanel(q,78,-17.5,14,35,3,'#7d838b');
  q.fillStyle=mix(c,'#ffffff',.05);q.beginPath();q.moveTo(92,-20);q.lineTo(W-12,-20);q.quadraticCurveTo(W-1,-19,W-1,0);q.quadraticCurveTo(W-1,19,W-12,20);q.lineTo(92,20);q.closePath();q.fill();
  vGlass(q,94,-15,8,30,3);q.fillStyle='#f2c31c';q.beginPath();q.moveTo(W-5,-14);q.quadraticCurveTo(W,-8,W,0);q.quadraticCurveTo(W,8,W-5,14);q.closePath();q.fill();
  vLight(q,-4,-26,W+10,54);vGrime(q,-4,-26,W+10,54,A,seed,{rust:.25,dust:.8,film:[[2,-17.5,W-22,35]],box:[[2,-17.5,W-22,35]]})}}
function wagonBake(q,s,A,seed){const W=120;vShadow(q,3,-18,W,40,4,.8);
 /* running gear: two axles (steam age) or two bogies */
 const ax=s===0?[22,98]:[12,28,92,108];for(const x of ax)for(const sd of[-1,1]){if(s===0){q.fillStyle='#1a1512';SK.rr(q,x-6,sd*22.6-2,12,4,1.2);q.fill()}else vTyre(q,x,sd*22.5,9,3.4)}
 if(s<2)for(const x of[-2.5,W+2.5])for(const sd of[-1,1]){q.fillStyle='#2a2a2c';q.fillRect(x<0?-1:W-1,sd*14-1.2,2,2.4);q.fillStyle='#7d8086';SK.circ(q,x,sd*14,2.3);q.fill()}
 else{q.fillStyle='#2a2c30';q.fillRect(-3,-2.5,4,5);q.fillRect(W-1,-2.5,4,5)}
 if(s===0){/* wooden open wagon: planked floor, side walls, iron straps and corner plates */
  q.fillStyle='#3d2b1d';SK.rr(q,0,-22,W,44,2);q.fill();vPlanks(q,4,-18,W-8,36,1,6,'#6a4b31',{seed,joint:0});
  const wall=(x,y,w,h)=>{const gr=q.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'#8a6644');gr.addColorStop(1,'#4e3826');q.fillStyle=gr;q.fillRect(x,y,w,h)};wall(0,-22,W,4);wall(0,18,W,4);wall(0,-22,4,44);wall(W-4,-22,4,44);
  q.fillStyle='rgba(255,236,200,.18)';q.fillRect(0,-22,W,.8);q.fillStyle='#26221f';for(const x of[4,40,78,114]){q.fillRect(x,-22,2.2,4);q.fillRect(x,18,2.2,4);vBolt(q,x+1.1,-20,.7);vBolt(q,x+1.1,20,.7)}
  for(const[x,y]of[[0,-22],[W-6,-22],[0,16],[W-6,16]]){q.fillStyle='#2b2724';q.fillRect(x,y,6,6)}
  vLight(q,-4,-26,W+8,52);vGrime(q,-4,-26,W+8,52,A,seed,{rust:1.3,dust:.9,film:[[4,-18,W-8,36]],dc:[120,108,92]})}
 else if(s===1){/* steel stake wagon with a wooden floor */
  vPanel(q,0,-21,W,42,2,'#4a4038',{hi:.1});vPlanks(q,3,-18,W-6,36,1,5.5,'#6b5f50',{seed,joint:1});
  q.fillStyle='#1d1e21';for(let x=6;x<W-4;x+=18){q.fillRect(x,-21.5,3.2,3.2);q.fillRect(x,18.3,3.2,3.2)}
  q.fillStyle='#2d3035';q.fillRect(0,-21,W,1.6);q.fillRect(0,19.4,W,1.6);
  vLight(q,-4,-26,W+8,52);vGrime(q,-4,-26,W+8,52,A,seed,{rust:1,dust:.9,film:[[3,-18,W-6,36]]})}
 else{/* modern flat wagon: steel deck plates, side sills, stanchions, reflective markers */
  vPanel(q,0,-21,W,42,2,s===3?'#56626e':'#5d6672',{hi:.14});q.fillStyle='rgba(0,0,0,.25)';for(let x=10;x<W;x+=20)q.fillRect(x,-19,.6,38);
  q.fillStyle='rgba(255,255,255,.06)';for(let y=-17;y<18;y+=5)q.fillRect(2,y,W-4,.7);
  q.fillStyle='#2b2f35';q.fillRect(0,-21,W,2.2);q.fillRect(0,18.8,W,2.2);
  q.fillStyle='#e0b326';for(let x=8;x<W-4;x+=26){q.fillRect(x,-22,3,3);q.fillRect(x,19,3,3)}
  q.fillStyle='#f3f1e8';for(const x of[2,W-5])for(const sd of[-1,1])q.fillRect(x,sd*18.6-1,3,2);
  vLight(q,-4,-26,W+8,52);vGrime(q,-4,-26,W+8,52,A,seed,{rust:.3,dust:.7,film:[[2,-19,W-4,38]]})}}
function trainSpr(kind,i){const s=vSty(),A=vWear(kind+i),k='trn|'+kind+'|'+i+'|'+s+'|'+A+'|'+(S.dirtSeed|0);let c=VCC.get(k);if(c)return c;const seed=vSeed(kind+i);
 return kind==='L'?vCache(k,-8,-30,126,60,q=>locoBake(q,s,A,seed)):vCache(k,-8,-30,136,60,q=>wagonBake(q,s,A,seed))}
function drawTrain(){if(LOOK&&LK.drawTrain&&!LKX.drawTrain)return LK.drawTrain();if(FUT()&&futTrain())return;if(!B_('tog')||!inView(QX+300,POS.railY,700))return;const v=VEH.tog,y=POS.railY,s=vSty(),d=v.drive,mv=d>0&&(d<1.2||d>1.8),t=RM?0:T;
 g.save();g.beginPath();g.rect(0,y-80,WW,160);g.clip();g.translate(v.off,0);g.globalAlpha=1-clamp(v.off/1400,0,.6);
 const lx=3900,ld=v.drive?v.cap:v.load;
 for(let w=0;w<3;w++){const wx=lx-132-w*132;vBlit(trainSpr('W',w),wx,y);for(let i=0;i<8;i++){if(w*8+i>=ld)break;SK.bundle(g,wx+8,y-18+i*4.6,104,1,[.2,.5,.8],C.rebar)}
  /* couplings */g.fillStyle='#202226';g.fillRect(wx+120,y-1.2,12,2.4)}
 vBlit(trainSpr('L',0),lx,y);
 if(s===0){/* coupling rods and crank pins turn with the driving wheels */const ph=v.off/6+(RM?0:0),dx=3.2*Math.cos(ph),dz=Math.sin(ph);
  for(const sd of[-1,1]){const ry=y+sd*(23.8+.6*dz);g.fillStyle='#c3c7cc';g.fillRect(lx+52+dx,ry-.8,28,1.6);for(const x of[52,66,80]){g.fillStyle='#e0e3e6';SK.circ(g,lx+x+dx,ry,1.2);g.fill()}
   g.fillStyle='#8d9196';g.fillRect(lx+80+dx,y+sd*21.6-.6,16-dx,1.2)}
  vPuffs(lx+95,y-2,mv?'#c9c6c0':'#dedbd4',mv?7:4,mv?1:2.8,mv?60:46,4,mv?17:13,mv?.7:.45,mv?-30:8);
  if(mv||d===0){/* a wisp of steam from the cylinder cocks while it starts */if(d>0&&d<.6)vPuffs(lx+100,y+18,'#ffffff',3,.7,14,3,9,.5,10)}}
 else if(s<=2){if(mv||d===0)vPuffs(lx+(s===1?55:57),y,'#8f8b86',mv?4:2,mv?1:2.2,mv?34:22,3,mv?11:7,mv?.4:.22,mv?-18:4)}
 /* head and tail lights */const on=d>0||s>0;if(s>0){for(const sd of[-1,1]){vLamp(lx+(s===1?103.5:108.5),y+sd*(s===1?5:9),1.4,'#fff3c8',on,mv?1.2:.6);vLamp(lx-394+1,y+sd*15,1.3,'#ff3b30',on,.6)}}
 else{vLamp(lx+107,y+9,1.4,'#ffd27a',on,.8);vLamp(lx-394+1,y+15,1.3,'#ff5a2a',on,.5)}
 if(s===3&&mv){/* pantograph contact sparks now and then */if(!RM&&(t*7%1)<.12){g.fillStyle='rgba(180,220,255,.9)';SK.circ(g,lx+28,y,1.6);g.fill()}}
 g.restore()}
/* ================= the ship at the quay ================= */
/* local: x 0..626 (bow at +x), y 0..120. Hatches at 60+h*96 (84 × 76) keep the bundle positions */
function hullPath(q){q.beginPath();q.moveTo(30,0);q.lineTo(500,0);q.bezierCurveTo(572,2,616,34,628,60);q.bezierCurveTo(616,86,572,118,500,120);q.lineTo(30,120);q.bezierCurveTo(4,120,-4,100,-4,60);q.bezierCurveTo(-4,20,4,0,30,0);q.closePath()}
function shipBake(q,s,A,seed){const HC=s===0?'#1e1f23':C.ship||'#8c2f2a',DK=s===0?'#86705a':s===1?'#6b3b30':'#7a3d2e';
 q.save();q.translate(12,16);hullPath(q);q.fillStyle='rgba(0,16,32,.35)';q.fill();q.restore();
 hullPath(q);const hg=q.createLinearGradient(0,0,0,120);hg.addColorStop(0,mix(HC,'#ffffff',.18));hg.addColorStop(.5,HC);hg.addColorStop(1,mix(HC,'#000000',.35));q.fillStyle=hg;q.fill();
 /* boot topping seen just under the hull side */if(s>0){q.save();hullPath(q);q.clip();q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=2;hullPath(q);q.stroke();q.restore()}
 /* deck inside the bulwark */q.save();q.translate(8,8);q.scale(.975,.867);hullPath(q);q.restore();q.fillStyle=DK;q.fill();
 q.save();q.translate(8,8);q.scale(.975,.867);hullPath(q);q.restore();q.save();q.clip();
 if(s===0)vPlanks(q,0,0,640,120,0,4.2,DK,{seed,joint:1});else{q.fillStyle='rgba(0,0,0,.12)';for(let x=40;x<600;x+=24)q.fillRect(x,0,.6,120);q.fillStyle='rgba(255,255,255,.05)';q.fillRect(0,10,640,1.2);q.fillRect(0,109,640,1.2)}
 q.restore();q.strokeStyle='rgba(255,255,255,.22)';q.lineWidth=1;q.save();q.translate(8,8);q.scale(.975,.867);hullPath(q);q.restore();q.stroke();
 /* hatch coamings around the holds */const CO=s===0?'#4a3a2c':s===1?'#3b3f45':'#566270';
 for(let h=0;h<5;h++){const hx=60+h*96;vPanel(q,hx-4,18,92,84,4,CO,{hi:.22});q.fillStyle='#121416';SK.rr(q,hx,22,84,76,2);q.fill();q.fillStyle='rgba(255,255,255,.05)';for(let y=30;y<96;y+=9)q.fillRect(hx+2,y,80,.7);
  if(s>=2){/* hatch covers stowed at the ends */vPanel(q,hx-4,10,92,8,2,'#d0a63a',{hi:.15});vPanel(q,hx-4,102,92,8,2,'#d0a63a',{hi:.15})}}
 /* masts / cranes in the gaps between the hatches */
 for(const mx of[150,342,534]){if(mx>540&&s<2)continue;if(s===0){q.strokeStyle='#8a6d4a';q.lineWidth=1.6;for(const sd of[-1,1]){q.beginPath();q.moveTo(mx,60);q.lineTo(mx-40,60+sd*26);q.stroke()}
   q.fillStyle='rgba(0,0,0,.35)';SK.circ(q,mx+3,64,4.5);q.fill();q.fillStyle='#b48a56';SK.circ(q,mx,60,4.2);q.fill();q.strokeStyle='#3a2c1c';q.lineWidth=.8;SK.circ(q,mx,60,4.2);q.stroke();
   for(const sd of[-1,1]){q.fillStyle='#2a2522';SK.circ(q,mx+6,60+sd*30,3.2);q.fill();q.fillStyle='#0c0c0c';SK.circ(q,mx+7,60+sd*30,1.8);q.fill()}}
  else if(s===1){for(const sd of[-1,1]){q.fillStyle='rgba(0,0,0,.35)';SK.circ(q,mx+2.5,60+sd*22+3,3.8);q.fill();q.fillStyle='#d8d4c8';SK.circ(q,mx,60+sd*22,3.6);q.fill()}
   q.strokeStyle='#d8d4c8';q.lineWidth=1.6;for(const sd of[-1,1]){q.beginPath();q.moveTo(mx,60+sd*22);q.lineTo(mx-46,60+sd*12);q.stroke()}q.fillStyle='#d8d4c8';q.fillRect(mx-1.5,38,3,44)}
  else{q.fillStyle='rgba(0,0,0,.35)';SK.rr(q,mx-6,52,16,20,3);q.fill();vPanel(q,mx-8,49,16,22,3,'#e6e2d6');q.fillStyle='#1d2228';q.fillRect(mx+4,53,3,6);
   q.strokeStyle='#cfcabc';q.lineWidth=2.4;q.beginPath();q.moveTo(mx,60);q.lineTo(mx-60,72);q.stroke();q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=.6;q.stroke()}}
 /* forecastle: windlass, bollards, the anchor chains */
 vPanel(q,546,30,30,60,6,s===0?'#5a4632':'#4a4e55',{hi:.12});for(const sd of[-1,1]){q.fillStyle='#22252a';SK.circ(q,560,60+sd*14,5);q.fill();q.strokeStyle='#62666d';q.lineWidth=.8;SK.circ(q,560,60+sd*14,5);q.stroke();
  q.strokeStyle='#2a2d31';q.lineWidth=1.4;q.setLineDash([1.6,1]);q.beginPath();q.moveTo(564,60+sd*14);q.lineTo(600,60+sd*30);q.stroke();q.setLineDash([])}
 for(const[x,y]of[[520,12],[520,108],[90,10],[90,110],[300,10],[300,110]]){q.fillStyle='#202226';SK.circ(q,x,y,2.2);q.fill();SK.circ(q,x+5,y,2.2);q.fill()}
 /* superstructure aft */
 if(s===0){vPanel(q,8,30,46,60,5,'#d9d0bd',{hi:.1});q.fillStyle='#7a5a3a';SK.rr(q,12,36,38,48,3);q.fill();vPlanks(q,12,36,38,48,0,3.2,'#8a6a46',{seed:seed+3});
  vPanel(q,40,40,12,40,2,'#e8e2d2');vGlass(q,50,42,2,36,.6);
  for(const sd of[-1,1]){q.fillStyle='rgba(0,0,0,.3)';SK.circ(q,30,60+sd*36,0);q.fill();q.save();q.translate(28,60+sd*37);q.fillStyle='#f0ece2';q.beginPath();q.ellipse(0,0,12,3.6,0,0,TAU);q.fill();q.strokeStyle='#6a5a44';q.lineWidth=.6;q.stroke();q.restore()}
  const fg=q.createLinearGradient(0,50,0,70);fg.addColorStop(0,'#d0763a');fg.addColorStop(1,'#7a3a18');q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.ellipse(29,64,9,10,0,0,TAU);q.fill();q.fillStyle=fg;q.beginPath();q.ellipse(26,60,8.5,9.5,0,0,TAU);q.fill();
  q.fillStyle='#141414';q.beginPath();q.ellipse(26,60,6.5,7.5,0,0,TAU);q.fill();q.fillStyle='#000';q.beginPath();q.ellipse(26,60,4.6,5.6,0,0,TAU);q.fill()}
 else{vPanel(q,4,14,54,92,6,'#e9e7e0',{hi:.1});vPanel(q,14,8,36,104,4,'#f3f1ea',{hi:.08});vGlass(q,46,14,3,92,1);
  q.fillStyle='rgba(0,0,0,.16)';for(let y=20;y<104;y+=8)q.fillRect(8,y,6,2.2);
  const fy=60,FC=s===1?'#2f3a4a':'#1f3d6e';q.fillStyle='rgba(0,0,0,.35)';SK.rr(q,14,fy-6,22,16,5);q.fill();vPanel(q,10,fy-9,22,18,5,FC);q.fillStyle='#f3f1ea';q.fillRect(15,fy-9,4,18);q.fillStyle='#c9362c';q.fillRect(19,fy-9,3,18);q.fillStyle='#0a0a0a';SK.rr(q,24,fy-5,5,10,2);q.fill();
  if(s>=2){q.save();q.translate(-2,60);q.fillStyle='#ef6a1a';SK.rr(q,-6,-5,14,10,4);q.fill();q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=.6;SK.rr(q,-6,-5,14,10,4);q.stroke();q.restore()}
  else for(const sd of[-1,1]){q.save();q.translate(30,60+sd*44);q.fillStyle='#f3f1ea';q.beginPath();q.ellipse(0,0,12,3.4,0,0,TAU);q.fill();q.strokeStyle='#777';q.lineWidth=.6;q.stroke();q.restore()}}
 vLight(q,-10,-6,650,140);
 vGrime(q,-6,0,640,124,A,seed,{rust:s===0?.6:1.2,dust:.35,soot:s===0?[[26,60,18]]:[[22,60,12]],film:[[0,6,620,108]],box:[[0,0,620,120]],dc:[124,110,96]})}
function shipSpr(){const s=min(2,vSty()),A=vWear('ship'),k='ship|'+s+'|'+A+'|'+(S.dirtSeed|0);let c=VCC.get(k);if(c)return c;const seed=vSeed('ship');return vCache(k,-12,-6,660,146,q=>shipBake(q,s,A,seed))}
function drawShip(){if(LOOK&&LK.drawShip&&!LKX.drawShip)return LK.drawShip();if(FUT()&&futShip())return;if(!B_('kai')||!inView(QX+400,QY+150,500))return;const v=VEH.kai,bob=RM?0:Math.sin(T*.9)*1.2,s=min(2,vSty()),d=v.drive,mv=d>0&&(d<1.2||d>1.8),t=RM?0:T;
 g.save();g.beginPath();g.rect(QX,QY,WW-QX,WH-QY);g.clip();g.translate(QX+60+v.off,QY+120+bob);
 /* water against the hull: a lapping foam line, a wake and bow wave when under way */
 g.strokeStyle=`rgba(220,236,245,${RM?.14:.1+.06*Math.sin(t*1.7)})`;g.lineWidth=2.2;g.beginPath();g.moveTo(30,-2.5);g.lineTo(500,-2.5);g.moveTo(30,122.5);g.lineTo(500,122.5);g.stroke();
 if(mv&&!RM){const k=d<1.2?1:-1;g.strokeStyle='rgba(235,245,250,.32)';g.lineWidth=2;for(let i=0;i<5;i++){const dd=((t*38+i*26)%130);g.beginPath();g.moveTo(-6-dd*k*.2-dd,60-10-dd*.3);g.lineTo(-6,60-6);g.moveTo(-6-dd*k*.2-dd,60+10+dd*.3);g.lineTo(-6,60+6);g.stroke()}
  g.strokeStyle='rgba(235,245,250,.4)';g.lineWidth=2.4;g.beginPath();g.moveTo(560,-4);g.quadraticCurveTo(620,10,634,60);g.quadraticCurveTo(620,110,560,124);g.stroke()}
 vBlit(shipSpr(),0,0);
 const ld=v.drive?v.cap:v.load;for(let h=0;h<5;h++){const hx=60+h*96;for(let i=0;i<8;i++){if(h*8+i>=ld)break;SK.bundle(g,hx+6,28+i*8,72,2,[.2,.5,.8],C.rebar)}}
 /* navigation lights: red to port (north), green to starboard, white on the mast; funnel smoke */
 vLamp(48,5,1.6,'#ff3b30',true,.9);vLamp(48,115,1.6,'#3ad17a',true,.9);vLamp(s===0?150:30,60,1.4,'#fffbe8',true,.6);
 if(s===0)vPuffs(26,58,'#5f5a55',6,mv?1.4:2.6,70,7,22,.55,-18);else vPuffs(s===1?26:27,58,s===1?'#8a8580':'#b5b3ae',4,2.2,44,5,14,s===1?.35:.18,-10);
 g.restore()}
/* ================= the ore train at the blast furnace ================= */
function oreWagonBake(q,s,A,seed){vShadow(q,-38,-12,80,30,3,.7);
 for(const x of[-24,24])for(const sd of[-1,1]){if(s===0){q.fillStyle='#1a1512';SK.rr(q,x-6,sd*16-2,12,4,1.2);q.fill()}else vTyre(q,x,sd*16,10,3.4)}
 for(const sd of[-1,1]){q.fillStyle='#6f7277';SK.circ(q,sd*42,-8,2);q.fill();SK.circ(q,sd*42,8,2);q.fill()}
 if(s===0){q.fillStyle='#3d2b1d';SK.rr(q,-40,-15,80,30,2);q.fill();
  const gr=q.createLinearGradient(0,-12,0,12);gr.addColorStop(0,'#2a1e15');gr.addColorStop(.5,'#3a2a1c');gr.addColorStop(1,'#2a1e15');q.fillStyle=gr;q.fillRect(-36,-11,72,22);
  vPlanks(q,-40,-15,80,4,1,8,'#7a5a3c',{seed});vPlanks(q,-40,11,80,4,1,8,'#6a4c32',{seed:seed+1});q.fillStyle='#6a4c32';q.fillRect(-40,-15,4,30);q.fillRect(36,-15,4,30);
  q.fillStyle='#24201d';for(const x of[-38,-14,12,36]){q.fillRect(x,-15,2.2,4);q.fillRect(x,11,2.2,4)}}
 else{vPanel(q,-40,-15,80,30,3,'#6a4a3a',{hi:.15});q.fillStyle='#2a1c16';SK.rr(q,-36,-11,72,22,2);q.fill();
  /* hopper slopes */q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.moveTo(-36,-11);q.lineTo(-12,-3);q.lineTo(-12,3);q.lineTo(-36,11);q.closePath();q.fill();q.beginPath();q.moveTo(36,-11);q.lineTo(12,-3);q.lineTo(12,3);q.lineTo(36,11);q.closePath();q.fill();
  q.fillStyle='rgba(255,255,255,.08)';for(const x of[-20,0,20])q.fillRect(x-1,-15,2,4),q.fillRect(x-1,11,2,4)}
 vLight(q,-44,-20,92,44);vGrime(q,-44,-20,92,44,A,seed,{rust:1.4,dust:1.2,dc:[150,78,46],film:[[-40,-15,80,30]],box:[[-40,-15,80,30]]})}
function oreHeapBake(q,seed){const R=dbRng(seed);const gr=q.createRadialGradient(-4,-3,2,0,0,36);gr.addColorStop(0,'#7a4636');gr.addColorStop(1,'#3e2620');q.fillStyle=gr;q.beginPath();q.ellipse(0,0,35,10,0,0,TAU);q.fill();
 for(let i=0;i<60;i++){const a=R()*TAU,rr=Math.sqrt(R()),x=Math.cos(a)*rr*33,y=Math.sin(a)*rr*9,r=1.2+R()*2.4;q.fillStyle=['#6b3d33','#4a3a36','#7d4a38','#5a3028'][floor(R()*4)];SK.circ(q,x,y,r);q.fill();q.fillStyle='rgba(255,220,200,.14)';SK.circ(q,x-r*.35,y-r*.35,r*.4);q.fill()}}
function shunterBake(q,s,A,seed){/* local −37..37 × −17..17, front at +x */vShadow(q,-34,-13,74,32,4,.8);
 for(const x of[-20,20])for(const sd of[-1,1]){if(s===0){q.fillStyle='#1a1410';SK.rr(q,x-6.5,sd*17.5-2.2,13,4.4,1.4);q.fill();q.fillStyle='#7d2a1c';q.fillRect(x-1.2,sd*17.5-2.2,2.4,4.4)}else vTyre(q,x,sd*17.4,10,3.6)}
 if(s===0){q.fillStyle='#1c1c1e';SK.rr(q,-37,-16,72,32,2);q.fill();
  const cg=q.createLinearGradient(0,-15,0,15);cg.addColorStop(0,'#7a2a22');cg.addColorStop(.5,'#5a1a16');cg.addColorStop(1,'#3a100c');q.fillStyle=cg;SK.rr(q,-36,-15,18,30,4);q.fill();q.strokeStyle='rgba(0,0,0,.5)';q.lineWidth=.8;SK.rr(q,-36,-15,18,30,4);q.stroke();
  const bg=q.createLinearGradient(0,-12,0,12);bg.addColorStop(0,'#9a3a30');bg.addColorStop(.4,'#6a2018');bg.addColorStop(1,'#2a0c08');q.fillStyle=bg;SK.rr(q,-18,-12,46,24,8);q.fill();
  q.strokeStyle='#c9a24a';q.lineWidth=.9;for(const x of[-8,6,18]){q.beginPath();q.moveTo(x,-11);q.lineTo(x,11);q.stroke()}
  q.fillStyle='#c9a24a';SK.circ(q,0,0,3.6);q.fill();q.fillStyle='#101012';SK.circ(q,26,0,4.2);q.fill();q.fillStyle='#000';SK.circ(q,26,0,2.6);q.fill();
  q.fillStyle='#b13a24';q.fillRect(33,-15,3,30);
  vLight(q,-40,-22,80,44);vGrime(q,-40,-22,80,44,A,seed,{rust:.6,soot:[[26,0,13]],dc:[150,78,46]})}
 else{vPanel(q,-37,-16,74,32,3,'#2e3034',{hi:.1});vPanel(q,-33,-10,40,20,3,'#d9a21b');q.fillStyle='rgba(0,0,0,.45)';for(let x=-29;x<4;x+=3)q.fillRect(x,-9,1,3),q.fillRect(x,6,1,3);
  q.fillStyle='#1b1c1f';SK.circ(q,-14,0,5);q.fill();q.fillStyle='#0a0a0a';SK.circ(q,-2,0,1.8);q.fill();
  vPanel(q,8,-14,20,28,3,mix('#d9a21b','#ffffff',.08));q.fillStyle='rgba(255,255,255,.2)';SK.rr(q,11,-10,12,20,3);q.fill();vGlass(q,26,-11,2.4,22,1);
  SK.hazardBar(q,-37,-15,3,30);SK.hazardBar(q,33,-15,3,30);
  vLight(q,-40,-22,80,44);vGrime(q,-40,-22,80,44,A,seed,{rust:.5,dc:[150,78,46],film:[[-33,-10,40,20]],box:[[-33,-10,40,20],[8,-14,20,28]]})}}
function drawOreTrain(){if(LOOK&&LK.drawOreTrain&&!LKX.drawOreTrain)return LK.drawOreTrain();const y=POS.oreTrainY,cl=rjClosed(),full=yardT(SRCm.ore)>=oreYardCap()-1,cyc=RJ.trainT%12,w=cl||full?-1:floor(cyc/2.4),tipK=cl||full?0:Math.sin(PI*clamp((cyc%2.4)/2,0,1)),s=min(1,vSty()),sd0=S.dirtSeed|0;
 const heap=vCache('oreheap',-38,-12,76,24,q=>oreHeapBake(q,vSeed('ore')));
 for(let i=0;i<5;i++){const x=-700+i*96,tip=i===w?tipK:0,empty=cl||(i<w&&!full);if(!inView(x,y,80))continue;const A=vWear('orew'+i);
  const spr=vCache('orew|'+i+'|'+s+'|'+A+'|'+sd0,-46,-22,96,48,q=>oreWagonBake(q,s,A,vSeed('orew'+i)));
  if(tip>0){g.fillStyle='rgba(0,0,0,.25)';SK.rr(g,x-38,y-12,80,30,3);g.fill()}
  g.save();g.translate(x,y-tip*14);vBlit(spr,0,0);if(!empty&&tip<.9){g.globalAlpha*=1-tip*.6;if(i%2){g.scale(-1,1)}vBlit(heap,0,-tip*4)}g.restore();
  if(tip>.2&&i<3){const sx=x,sy=y-20;SK.parts(10,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#6b3d33':'#4a3a36';SK.circ(g,sx+(a-.5)*50,lerp(sy,POS.ore.y+120,ff),3);g.fill()})}}
 if(inView(-193,y,60)){const A=vWear('shunt');vBlit(vCache('shunt|'+s+'|'+A+'|'+sd0,-44,-24,90,50,q=>shunterBake(q,s,A,vSeed('shunt'))),-193,y);
  /* (19.12) with the ironworks closed the shunter stands cold: no exhaust, beacon off */if(!cl){if(s===0)vPuffs(-167,y-2,'#d6d2ca',4,3,40,4,12,.4,6);else vPuffs(-195,y,'#8f8b86',2,2.4,20,3,7,.2,4)}if(s>0)vLamp(-158,y-9,1.2,'#ffb020',!cl&&(RM||Math.sin(T*6)>0),.8)}}
/* ================= the ladle car on its track under the tap ================= */
function lcarBake(q,A,seed){vShadow(q,-42,-14,88,40,5,.8);
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const wx=a*31,wy=b*20;vPanel(q,wx-10,wy-6,20,12,2,'#3a3e44',{hi:.1});q.fillStyle='#0f1013';SK.rr(q,wx-8,wy-4.5,16,9,2);q.fill();q.fillStyle='#d8a91f';q.fillRect(wx-10,wy+(b<0?-6:4.4),20,1.6)}
 vPanel(q,-42,-17,84,34,4,'#4a515c',{hi:.14});
 /* checker plate */q.save();SK.rr(q,-33,-14,66,28,2);q.clip();q.fillStyle='#545b66';q.fillRect(-33,-14,66,28);q.strokeStyle='rgba(255,255,255,.12)';q.lineWidth=.6;
 for(let x=-34;x<34;x+=3.2)for(let y=-14;y<15;y+=3.2){const o=((x+y)/3.2|0)%2;q.beginPath();if(o){q.moveTo(x,y);q.lineTo(x+1.4,y+1.4)}else{q.moveTo(x+1.4,y);q.lineTo(x,y+1.4)}q.stroke()}q.restore();
 q.fillStyle='#2a2f36';q.fillRect(-42,-17,84,2.4);q.fillRect(-42,14.6,84,2.4);
 SK.hazardBar(q,-42,-17,9,34);SK.hazardBar(q,33,-17,9,34);for(const sd of[-1,1])for(const yy of[-10,10]){q.fillStyle='#141414';SK.rr(q,sd>0?42:-45,yy-3,3,6,1);q.fill()}
 /* the table's base, heat tint and spatter around it */
 const hg=q.createRadialGradient(0,0,18,0,0,34);hg.addColorStop(0,'rgba(92,62,98,.35)');hg.addColorStop(.5,'rgba(126,82,48,.25)');hg.addColorStop(1,'rgba(126,82,48,0)');q.fillStyle=hg;q.fillRect(-34,-17,68,34);
 q.fillStyle='#1f2227';SK.circ(q,0,0,24);q.fill();q.fillStyle='#2a2e34';SK.circ(q,0,0,22);q.fill();for(let a=0;a<TAU;a+=TAU/12)vBolt(q,Math.cos(a)*23,Math.sin(a)*23,.8);
 q.fillStyle='#22252b';SK.circ(q,-37,10,6.5);q.fill();q.strokeStyle='#5a6068';q.lineWidth=.8;SK.circ(q,-37,10,6.5);q.stroke();q.fillStyle='#22252b';SK.rr(q,35,-14,5,8,1.5);q.fill();
 vLight(q,-48,-28,96,56);vGrime(q,-48,-28,96,56,A,seed,{rust:.4,dust:.8,dc:[120,112,100],box:[[-42,-17,84,34]],film:[[-33,-14,66,28]]});
 {const R=dbRng(seed+9);q.save();q.globalCompositeOperation='source-atop';for(let i=0;i<28*(.3+A);i++){const a=R()*TAU,r=22+R()*12,x=Math.cos(a)*r*1.3,y=Math.sin(a)*r*.55;q.fillStyle=R()<.5?'rgba(150,150,145,.5)':'rgba(40,30,26,.55)';SK.circ(q,x,y,.5+R()*1.4);q.fill()}q.restore()}}
function drawLadleCar(){if(LOOK&&LK.drawLadleCar&&!LKX.drawLadleCar)return LK.drawLadleCar();if(!carOn())return;if(FUT()&&futLadleCar())return;const x=CAR.x,y=POS.tap.y,mv=Math.abs(CAR.v)>4,rot=CAR.rot/7,on=mv&&(RM||Math.sin(T*14)>0);
 /* warning lights at the walkway crossing flash while the car moves */
 if(inView(POS.rail.w1,y,60))for(const wy of[y-36,y+36]){const wx=POS.rail.w1+6;g.fillStyle='#22252b';SK.circ(g,wx,wy,5);g.fill();g.fillStyle=on?'#ff4a2a':'#5a2018';SK.circ(g,wx,wy,3.2);g.fill();if(on&&!RM){g.fillStyle='rgba(255,74,42,.22)';SK.circ(g,wx,wy,9);g.fill()}}
 if(!inView(x,y,90))return;
 /* trailing cable from the reel to the feed point at the west end of the track */
 g.strokeStyle='#0d0e10';g.lineWidth=2.4;g.beginPath();g.moveTo(POS.rail.x0+12,y+18);g.lineTo(x-38,y+18);g.stroke();
 const A=vWear('lcar');vBlit(vCache('lcar|'+A+'|'+(S.dirtSeed|0),-50,-30,100,62,q=>lcarBake(q,A,vSeed('lcar'))),x,y);
 /* spoke marks on the wheels turn as the car rolls */
 const c=Math.cos(rot);g.strokeStyle='#9aa3ae';g.lineWidth=1.6;g.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const wx=x+a*31,wy=y+b*20;g.moveTo(wx-6*c,wy-3);g.lineTo(wx-6*c,wy+3);g.moveTo(wx+6*Math.sin(rot),wy-3);g.lineTo(wx+6*Math.sin(rot),wy+3)}g.stroke();
 /* the hydraulic table that carries the ladle (it rises under the stand to lift an empty ladle) */
 const lift=CAR.lift||0;g.strokeStyle=mix('#5d6570','#c9a24a',lift);g.lineWidth=3;SK.circ(g,x,y,19+2*lift);g.stroke();
 /* cable reel turns with the wheels */g.strokeStyle='#e0a83a';g.lineWidth=1.4;SK.circ(g,x-37,y+10,3.6);g.stroke();g.strokeStyle='#8a8f96';g.lineWidth=1;g.beginPath();for(let k=0;k<3;k++){const a=-rot*1.7+k*TAU/3;g.moveTo(x-37,y+10);g.lineTo(x-37+Math.cos(a)*5.2,y+10+Math.sin(a)*5.2)}g.stroke();
 g.fillStyle=on?'#ffb020':'#6a4a12';SK.circ(g,x+37,y-10,3.6);g.fill();if(on&&!RM){g.fillStyle='rgba(255,176,32,.25)';SK.circ(g,x+37,y-10,8);g.fill()}}
/* ================= AGVs ================= */
function agvBake(q,A,seed){/* local −21..21 × −12..12, front at +x */
 for(const x of[-13,13])for(const sd of[-1,1])vTyre(q,x,sd*11.6,8,3);
 q.fillStyle='#16181b';SK.rr(q,-22,-9,3,18,1.5);q.fill();SK.rr(q,19,-9,3,18,1.5);q.fill();
 vPanel(q,-20,-11,40,22,5,'#e0b020',{hi:.25});
 q.fillStyle='#2f343b';SK.rr(q,-15,-7.5,30,15,2.5);q.fill();q.fillStyle='rgba(255,255,255,.1)';for(let x=-13;x<14;x+=3.4)q.fillRect(x,-7,1.4,14);q.fillStyle='rgba(0,0,0,.35)';for(let x=-11.6;x<14;x+=3.4)q.fillRect(x,-7,.5,14);
 for(const[x,y]of[[18,-9],[-18,9]]){q.fillStyle='#1a1c20';SK.circ(q,x,y,2.6);q.fill();q.fillStyle='#d83a2a';SK.circ(q,x+(x>0?.6:-.6),y,1);q.fill()}
 SK.hazardBar(q,-20,-11,3,22);
 vLight(q,-24,-14,48,28);vGrime(q,-24,-14,48,28,A,seed,{rust:.15,dust:.6,box:[[-20,-11,40,22]]})}
function drawAGV(h){if(LOOK&&LK.drawAGV&&!LKX.drawAGV)return LK.drawAGV(h);if(FUT()&&futAGV(h))return;const x=h.x,y=h.y,mv=hyp(h.vx,h.vy)>8,a=mv?Math.atan2(h.vy,h.vx):(h.ang||0);h.ang=a;
 shadow(x+2,y+6,22,9,.3);const A=vWear('agv');const spr=vCache('agv|'+A+'|'+(S.dirtSeed|0),-24,-14,48,28,q=>agvBake(q,A,vSeed('agv')));
 ctx.save();ctx.translate(x,y-4);ctx.rotate(a);vBlit(spr,0,0);
 /* status light bar at the front: green under way, amber waiting; tread on the wheels */
 const k=RM?1:.7+.3*Math.sin(T*5+(h.gi||0));g.fillStyle=mv?rgba('#3ad17a',k):rgba('#ffb030',k*.8);g.fillRect(20,-6,1.6,12);
 if(mv&&!RM){g.fillStyle='rgba(0,0,0,.6)';const o=((T*40)%8+8)%8-4;for(const xx of[-13,13])for(const sd of[-1,1])g.fillRect(xx+o-.4,sd*11.6-1.5,.8,3)}
 ctx.restore();
 const n=min(h.stack.length,6);for(let i=0;i<n;i++)drawItem(h.stack[i],x,y-8-i*4,.75);
 const bl=RM?1:(Math.sin(T*8+h.gi)>0?1:.25);ctx.fillStyle=rgba('#ffb030',bl);circ(x,y-16-n*4,2.6);ctx.fill()}
/* ================= the cleaning crew's sweeper ================= */
function sweepBake(q,A,seed){/* local −36..30 × −22..22, front (cab, brushes) at +x */
 for(const x of[-24,14])for(const sd of[-1,1])vTyre(q,x,sd*20.4,11,3.8);
 vPanel(q,-36,-18,44,36,7,'#f2b21b',{hi:.22});
 q.fillStyle='rgba(0,0,0,.22)';SK.rr(q,-32,-13,34,26,6);q.fill();vPanel(q,-31,-12,32,24,6,'#e8a612',{hi:.18});
 q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=.6;for(const x of[-22,-12])q.beginPath(),q.moveTo(x,-11),q.lineTo(x,11),q.stroke();
 q.fillStyle='#d9dde2';SK.circ(q,-26,0,4);q.fill();q.strokeStyle='#5a6068';q.lineWidth=.8;SK.circ(q,-26,0,4);q.stroke();
 vPanel(q,6,-20,22,40,6,'#f6f4ee',{hi:.1});vGlass(q,20,-16,6,32,2);q.fillStyle='rgba(0,0,0,.2)';q.fillRect(8,-19.5,12,1.6);q.fillRect(8,17.9,12,1.6);
 q.fillStyle='#2a2d32';SK.rr(q,10,-5,7,10,2);q.fill();
 for(const sd of[-1,1]){q.fillStyle='#16181b';SK.rr(q,15,sd>0?20:-24,4,4,1);q.fill()}
 q.fillStyle='#3a3d42';q.fillRect(26,-24,4,48);SK.hazardBar(q,-36,-14,3,28);
 vLight(q,-40,-26,74,52);vGrime(q,-40,-26,74,52,A*.6,seed,{dust:.5,box:[[-36,-18,44,36]]})}
function drawSweeper(){if(LOOK&&LK.drawSweeper&&!LKX.drawSweeper)return LK.drawSweeper();if(!SWEEP.on||SWEEP.fade<=0||!inView(SWEEP.x,SWEEP.y,80))return;if(FUT()&&futSweeper())return;const x=SWEEP.x,y=SWEEP.y,t=RM?0:T;ctx.save();ctx.globalAlpha=SWEEP.fade;ctx.translate(x,y);ctx.rotate(SWEEP.a);
 SK.shadow(g,0,6,40,18,.3);const A=vWear('swp');vBlit(vCache('swp|'+A+'|'+(S.dirtSeed|0),-42,-28,78,56,q=>sweepBake(q,A,vSeed('swp'))),0,0);
 /* side brushes, turning */for(const s of[-1,1]){g.save();g.translate(30,s*18);g.rotate(t*14*s);g.fillStyle='rgba(58,47,34,.35)';circ(0,0,12.5);g.fill();g.strokeStyle='#6a5a40';g.lineWidth=1.3;g.beginPath();for(let k=0;k<12;k++){const a=k*PI/6;g.moveTo(Math.cos(a)*3,Math.sin(a)*3);g.lineTo(Math.cos(a+.25)*12.5,Math.sin(a+.25)*12.5)}g.stroke();g.fillStyle='#3a2f22';circ(0,0,4);g.fill();g.restore()}
 /* roof light bar */{const on=RM||Math.sin(t*10)>0;vLamp(13,-8,1.8,'#ffb020',on,1);vLamp(13,8,1.8,'#ffb020',!on||RM,1)}
 /* water spray */if(!RM){g.fillStyle='rgba(200,225,245,.35)';for(let k=0;k<6;k++){const ph=(T*3+k/6)%1;circ(42+ph*16,(hsh(k+floor(T*3))-.5)*40,2+ph*3);g.fill()}}
 ctx.restore()}
/* ================= future eras: a few live touches on the 5e/5f art (clean look kept) ================= */
/* tyre tread on the pods while they drive; brake bar glow when they stop */
function vFutPodLive(vert,v){const d=v.drive,mv=d>0&&(d<1.2||d>1.8);if(mv&&!RM){g.fillStyle='rgba(20,30,40,.55)';const o=((v.off*.9)%20+20)%20-10;
  if(vert){for(const wy of[-92,-62,44,84])for(const sx of[-39,39])g.fillRect(sx-1.5,wy+o*.9-.4,3,.8)}else for(const wx of[-126,-92,62,112])for(const sy of[-40,40])g.fillRect(wx+o-.4,sy-1.5,.8,3)}
 const br=d>2.5||(d>0&&d<.25)||d===0&&v.load>0;g.fillStyle=br?'rgba(255,70,70,.95)':'rgba(255,90,90,0)';if(br){if(vert){g.fillRect(-26,-114,12,2.5);g.fillRect(14,-114,12,2.5)}else{g.fillRect(-152.5,-26,2.5,12);g.fillRect(-152.5,14,2.5,12)}}}
