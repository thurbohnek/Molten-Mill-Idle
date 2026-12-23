/* ======================= 5p_late – the look of the Moon and Mars for the future plants (eras 8–14, FUT()) =======================
   White rounded modules seen from the front and slightly above, glass with the process glowing inside, light on the floor.
   RULE OF PLACE: every machine fills the same patch of the screen as its old drawing. What was a flat roof is now a TOP (the upper part)
   and a FRONT face (the lower part), so nothing covers a pad, a ring or a working spot, and every stream, ladle, crane hook and glow
   still meets where it did (the points are read from the same variables as before).
   HOW: laHC() bakes a still body twice – cold and running – and lays the running picture over the cold one by the plant's heat, so glass
   glows up softly and costs one drawImage. Only bubbles, lamps and moving parts are drawn live. Bodies that people can walk behind go
   through lkTall. Shapes come from the Mars buildings (mz… in 5n_mars_build; there heights are given in SCREEN units) and from 5p_look.
   Order: tools · furnace · ladle, ladle car, ladle furnace · caster · scrap yard · supply · control room · electrolysis hall · plasma
   reactor · tank house · hydrogen plant · transfer cars · strip line · spaceport · holograms · maglev · shadow casters. */
const LAE='#49545f',LAO='#f5813a',LAT='#20b2a6',LAC='#4fd8ff',
 LAH=['#fff6cf','#ffc04a','#f2660f'],LAV=['#ffffff','#d9b4ff','#7a4bd6'],LAL=['#d6fff6','#63dccf','#178f8c'],LAG=['#8fa3b3','#5c6e7d','#3b4955'];
/* ---------- tools ---------- */
/* a still picture painted in world coordinates (x0…y1 is the patch it covers) */
const laS=(key,x0,y0,x1,y1,fn)=>lkCache('la'+key,x1-x0,y1-y0,-x0,-y0,fn);
/* cold and running picture; k = how much of the running one shows */
function laHC(key,x0,y0,x1,y1,k,fn,X,Y){X=X||0;Y=Y||0;if(k<.985)lkPut(laS(key+'c',x0,y0,x1,y1,q=>fn(q,0)),X,Y);if(k>.02){const c=laS(key+'h',x0,y0,x1,y1,q=>fn(q,1)),ga=g.globalAlpha;g.globalAlpha=ga*min(1,k);lkPut(c,X,Y);g.globalAlpha=ga}}
/* a white module: footprint x, y, w, d (as the old flat box) rising H screen units. o: p palette, r, ac accent line, rec sunk roof plate, base */
function laBox(q,x,y,w,d,H,o){o=o||{};const p=o.p||MZW,r=min(o.r==null?8:o.r,w/2),yb=y+d,yt=y-H,yf=yb-H,rt=min(r,d/2);
 q.fillStyle=mzLG(q,x,x+w,[p[1],p[1],p[2]]);rr(x,yf-min(d*.5,r+4),w,H+min(d*.5,r+4),min(r,8),q);q.fill();
 if(H>8){q.fillStyle='rgba(44,58,74,.34)';rr(x,yb-min(5,H*.3),w,min(5,H*.3),min(3,r),q);q.fill()}
 if(o.ac){q.fillStyle=o.ac;q.fillRect(x+.6,yb-min(9.5,H*.55),w-1.2,min(3.4,H*.22))}
 if(o.seam){q.strokeStyle='rgba(70,86,104,.2)';q.lineWidth=1;q.beginPath();for(let i=1;i<o.seam;i++){const a=x+w*i/o.seam;q.moveTo(a,yf+3);q.lineTo(a,yb-3)}q.stroke()}
 const k=q.createLinearGradient(x,yt,x+w,yf);k.addColorStop(0,p[0]);k.addColorStop(1,mix(p[0],p[1],.85));q.fillStyle=k;rr(x,yt,w,d,rt,q);q.fill();
 q.fillStyle='rgba(255,255,255,.75)';q.fillRect(x+rt,yf-1,w-rt*2,1.2);q.strokeStyle='rgba(120,140,160,.28)';q.lineWidth=1;rr(x+.5,yt+.5,w-1,d+H-1,rt,q);q.stroke();
 if(o.rec&&d>13){q.fillStyle='#c3cdd6';rr(x+6,yt+4,w-12,d-8,min(5,rt),q);q.fill();q.fillStyle='#d9e0e6';rr(x+6,yt+5.6,w-12,d-9.4,min(5,rt),q);q.fill()}}
/* a glass front: dark frame, what is inside, a glint. c = [top, middle, bottom]; lv = how full (0–1), above it dark glass */
function laGl(q,x,y,w,h,r,c,lv,fr){lv=lv==null?1:lv;q.fillStyle=fr||LAE;rr(x-2,y-2,w+4,h+4,r+2,q);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(x+r,y+h+1.1,w-2*r,.9);
 q.save();rr(x,y,w,h,r,q);q.clip();const b=q.createLinearGradient(0,y,0,y+h);b.addColorStop(0,'#27333d');b.addColorStop(1,'#40505d');q.fillStyle=b;q.fillRect(x,y,w,h);
 if(lv>0){const y0=y+h*(1-lv),k=q.createLinearGradient(0,y0,0,y+h);k.addColorStop(0,c[0]);k.addColorStop(.3,c[1]);k.addColorStop(1,c[2]);q.fillStyle=k;q.fillRect(x,y0,w,h);if(lv<1){q.fillStyle='rgba(255,255,255,.7)';q.fillRect(x,y0,w,1.4)}}
 q.fillStyle='rgba(255,255,255,.2)';const s=min(w,h*1.4);q.beginPath();q.moveTo(x+w*.12,y);q.lineTo(x+w*.12+s*.22,y);q.lineTo(x+w*.12+s*.22-h*.3,y+h);q.lineTo(x+w*.12-h*.3,y+h);q.fill();q.fillStyle='rgba(255,255,255,.34)';rr(x+3,y+2.4,w-6,2,1,q);q.fill();q.restore()}
/* light that lies on the floor beside something that glows */
function laLit(x,y,rx,ry,col,a){if(a<.02||!inView(x,y,max(rx,ry)))return;const s=glowSpr(col),ga=g.globalAlpha;g.globalAlpha=ga*min(1,a);try{g.drawImage(s,x-rx,y-ry,2*rx,2*ry)}catch(e){}g.globalAlpha=ga}
/* a small lamp */
function laLamp(q,x,y,r,col,on){if(on){q.fillStyle=rgba(col,.28);circ(x,y,r*2.1,q);q.fill()}q.fillStyle=on?col:'#8b98a4';circ(x,y,r,q);q.fill();q.fillStyle='rgba(255,255,255,.7)';circ(x-r*.3,y-r*.3,r*.34,q);q.fill()}
/* a run of lamps that come and go */
function laLamps(x,y,n,dx,r,col,on){for(let i=0;i<n;i++)laLamp(g,x+i*dx,y,r,col,on&&(RM||hsh(i*3.1+x+floor(T*2.2))>.2))}
/* rising bubbles in a glass (clipped by the caller's sizes) */
function laBub(x,y,w,h,n,sp,sd,col){if(RM)return;SK.parts(n,sp,sd,T,(f,a,b)=>{g.fillStyle=rgba(col,(1-f)*.75);g.beginPath();g.arc(x+a*w,y-f*h,1.1+b*1.5,0,TAU);g.fill()})}
/* a round white tank with a lit level glass */
function laTank(q,x,y,r,H,o){o=o||{};q.fillStyle='rgba(44,58,74,.55)';q.beginPath();q.ellipse(x,y+2,r+2.5,(r+2.5)*.36,0,0,TAU);q.fill();mzCyl(q,x,y,r,H,o.p||MZW,.36);if(o.ac){mzBand(q,x,y-5,r+.5,3.6,o.ac,.36);if(H>34)mzBand(q,x,y-H+6,r+.5,2.4,o.ac,.36)}
 if(o.dome){mzDome(q,x,y-H,r*.93,o.dome,MZW,1);q.fillStyle=MZG[1];q.fillRect(x-3,y-H-o.dome-5,6,6);q.fillStyle=MZG[0];rr(x-5,y-H-o.dome-7,10,3.4,1.5,q);q.fill()}}
/* a fan seen from the front; the blades turn */
function laFanP(q,x,y,r){q.fillStyle=LAE;circ(x,y,r+2.4,q);q.fill();const k=q.createRadialGradient(x,y,1,x,y,r);k.addColorStop(0,'#5b6b79');k.addColorStop(1,'#2c3843');q.fillStyle=k;circ(x,y,r,q);q.fill();q.strokeStyle='rgba(255,255,255,.65)';q.lineWidth=1.4;q.beginPath();q.arc(x,y,r+1.6,PI*.9,PI*1.7);q.stroke()}
function laFan(x,y,r,sp){const a=RM?.4:T*sp;g.fillStyle='#dfe6ec';for(let i=0;i<5;i++){const b=a+i*TAU/5;g.beginPath();g.moveTo(x,y);g.arc(x,y,r*.88,b,b+.62);g.closePath();g.fill()}g.fillStyle='#9aa7b3';circ(x,y,r*.24);g.fill()}
/* a flat bar or arm lying in the air: its side below, its top above */
function laArmP(q,p,w,H,top,side){const L=o=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]+o):q.moveTo(a[0],a[1]+o));q.stroke()};q.lineCap='round';q.lineJoin='round';q.strokeStyle=side||'#8d99a6';q.lineWidth=w;for(let i=H;i>0;i-=2)L(i);q.strokeStyle=top||'#f2f5f8';L(0);q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=max(1,w*.2);L(-w*.24);q.lineCap='butt';q.lineJoin='miter'}
/* a laid-down plant says so on a plate (its machines stay standing with their lights out) */
function laOff(cx,cy){const t=t_('LAGT NED');g.font=`800 11.5px ${FONT}`;const w=g.measureText(t).width+34;g.fillStyle='rgba(60,76,94,.25)';rr(cx-w/2+1,cy-9,w,22,11);g.fill();g.fillStyle='#fbfcfd';rr(cx-w/2,cy-11,w,22,11);g.fill();g.strokeStyle='#ffb547';g.lineWidth=1.6;g.stroke();laLamp(g,cx-w/2+13,cy,3.2,'#ffb547',1);txt(t,cx+7,cy+.5,11.5,'#4d5b69',800);LOBS.push({x:cx-w/2,y:cy-11,w,h:22})}
/* take over a function in the future eras only; another file's drawing (or the old one) stays for the rest */
function laTake(n,old,f){const p=LK[n];LK[n]=(...a)=>FUT()&&FUTOK?f(...a):p?p(...a):lkOld(n,old,...a)}

/* ---------- melt shop: holding furnace (closed, a drum with a window) and induction furnace (open, in its copper coil) ---------- */
LK.futFurnFloor=(ind,on,ac)=>{const x=F.x,y=F.y,e=era();
 lkPut(laS('ff'+e+ind,x-190,y-170,x+130,y+170,q=>{
  const k=q.createRadialGradient(x,y,40,x,y,124);k.addColorStop(0,'rgba(255,255,255,.75)');k.addColorStop(.8,'rgba(255,255,255,.35)');k.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=k;circ(x,y,124,q);q.fill();
  q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=7;circ(x,y,113,q);q.stroke();q.strokeStyle=rgba(ac,.75);q.lineWidth=3;circ(x,y,113,q);q.stroke();q.strokeStyle=rgba(ac,.35);q.lineWidth=1.4;circ(x,y,102,q);q.stroke();
  q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.5;q.beginPath();for(let i=0;i<24;i++){const a=i*TAU/24;q.moveTo(x+Math.cos(a)*104,y+Math.sin(a)*104);q.lineTo(x+Math.cos(a)*108,y+Math.sin(a)*108)}q.stroke();
  /* two cable channels from the power cabinet */for(const d of[[[x-100,y-126],[x-100,y-86],[x-42,y-28]],[[x-78,y-126],[x-78,y-96],[x-22,y-46]]]){const L=()=>{q.beginPath();d.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke()};q.lineJoin='round';q.strokeStyle='#9aa7b3';q.lineWidth=10;q.save();q.translate(0,1.6);L();q.restore();q.strokeStyle='#ffffff';q.lineWidth=9;L();q.strokeStyle='#b9c5cf';q.lineWidth=5;L()}
  q.globalAlpha=.42;q.font='900 28px '+FONT;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#5b6b7a';q.fillText(ind?'IF-'+(e-9):'HF-'+(e-7),x,y+146);q.globalAlpha=1;
  laBox(q,x-118,y-146,60,24,14,{ac,r:5});for(let i=0;i<3;i++){q.fillStyle='#2b3640';rr(x-111+i*17,y-155,12,8,2,q);q.fill()}}),0,0);
 g.save();g.lineCap='round';g.setLineDash([6,13]);g.lineDashOffset=RM||!on?0:-T*46;g.strokeStyle=rgba(ac,on?1:.4);g.lineWidth=2.4;for(const d of[[[x-100,y-124],[x-100,y-86],[x-42,y-28]],[[x-78,y-124],[x-78,y-96],[x-22,y-46]]]){g.beginPath();d.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}g.restore();
 for(let i=0;i<3;i++){const k=on?(RM?.7:.45+.45*Math.sin(T*(3+i)+i*2)):.15;g.fillStyle=rgba(ac,.95);g.fillRect(x-109+i*17,y-148.6-5*k,8,5*k)}
 if(on&&!RM){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;for(const s of[0,PI]){g.beginPath();g.arc(x,y,113,T*.8+s,T*.8+s+.5);g.stroke()}}};
/* the feeder from the transfer line: an enclosed tube with a glass side that shows what runs in it */
function laFeeder(ind,flow,ac){const x=F.x,y=F.y,ax=694,ay=688,bx=x-50,by=y-30,a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);
 lkPut(laS('fd'+ind+ac,ax-26,by-26,bx+26,ay+34,q=>{q.fillStyle='rgba(40,55,75,.55)';q.fillRect(716,664,5,34);q.fillStyle='#8d99a6';q.fillRect(715,660,4,36);
  q.save();q.translate(ax,ay);q.rotate(a);q.fillStyle='#8794a1';rr(-5,-8,L+10,21,9,q);q.fill();const k=q.createLinearGradient(0,-12,0,10);k.addColorStop(0,'#ffffff');k.addColorStop(1,'#cfd8e0');q.fillStyle=k;rr(-5,-12,L+10,21,9,q);q.fill();q.fillStyle=LAE;rr(2,-6.5,L-4,11,5.5,q);q.fill();{const c=q.createLinearGradient(0,-5,0,4);c.addColorStop(0,'#c4e2ef');c.addColorStop(1,'#7fa3b5');q.fillStyle=c}rr(3.4,-5.2,L-7,8.4,4.2,q);q.fill();
  for(const t of[.04,.5,.92]){q.fillStyle=ac;q.fillRect(L*t,-12,3,20)}q.restore();
  /* the funnel the cars pour into */mzCyl(q,ax,ay+9,14,10,MZW,.5);q.fillStyle='#4a3d36';q.beginPath();q.ellipse(ax,ay-1,10.5,5.2,0,0,TAU);q.fill()}),0,0);
 g.save();g.translate(ax,ay);g.rotate(a);if(ind){const n=floor(L/12),sh=RM?0:(T*40)%12;for(let i=0;i<n;i++){if(S.hm<1||hsh(i*1.7)>clamp(S.hm/hmCap()*3,0,1))continue;g.fillStyle=i%2?'#f1f5f8':'#c2ccd6';g.fillRect((i*12+(flow?sh:0))%(L-14)+5,-4.6,8,7)}}
 else if(flow){g.fillStyle='#ff9a2a';rr(4,-3.6,L-8,5.4,2.7);g.fill();g.strokeStyle='#fff0b8';g.lineWidth=2;g.setLineDash([12,16]);g.lineDashOffset=-T*70;g.beginPath();g.moveTo(6,-1.6);g.lineTo(L-6,-1.6);g.stroke();g.setLineDash([])}g.restore();
 if(!ind&&flow){g.fillStyle='#ffb23a';g.beginPath();g.ellipse(ax,ay-1,9,4.2,0,0,TAU);g.fill()}}
LK.futIndF=()=>{const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),hot=clamp(.25+.75*fk,0,1),on=F.arc>0||fk>.02,ac=facc();
 futFurnFloor(ind,on,ac);laLit(x+6,y+60,130,62,'#ffa03c',.34*fk);laLit(x+62,y+30,70,40,ac,on?.3:0);
 lkTall(y+66,[x-112,y-84,x+96,y+90],()=>{laFeeder(ind,ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring),ac);
  /* the round pedestal stays; the vessel tips in its cradle */
  lkPut(laS('fp'+ind+ac,x-92,y-8,x+92,y+86,q=>{q.fillStyle='rgba(38,52,70,.5)';q.beginPath();q.ellipse(x,y+48,82,33,0,0,TAU);q.fill();mzCyl(q,x,y+45,79,12,MZW,.4);mzBand(q,x,y+42,79.6,3.2,ac,.4);q.fillStyle='#b9c4ce';q.beginPath();q.ellipse(x,y+33,66,26,0,0,TAU);q.fill();q.fillStyle='#7f8d9a';q.beginPath();q.ellipse(x,y+34,58,22,0,0,TAU);q.fill()}),0,0);
  g.save();g.translate(x,y);g.rotate(F.tilt*.25);if(ind)futCrucible(56,fk,hot,on,ac);else futHolder(56,fk,hot,on,ac);g.restore();
  lkPut(laS('fq'+ind+ac,x-92,y-30,x+92,y+86,q=>{/* the cradle's front, over the vessel's foot */
   q.save();q.beginPath();q.rect(x-90,y+34,180,60);q.clip();mzBand(q,x,y+44,60,9,mzLG(q,x-60,x+60,MZG),.4);q.restore();for(const s of[-1,1]){laBox(q,x+s*68-9,y+34,18,12,ind?46:26,{p:ind?MZD:MZW,r:4});q.fillStyle=ac;rr(x+s*68-5,y+(ind?2:18),10,4,2,q);q.fill();mzEye(q,x+s*68,y+(ind?16:28),4,ind?'#d98a45':ac)}}),0,0);
  laLamps(x-22,y+61.5,5,11,2.2,ac,on)});return true};
/* the spout: from the vessel to the point the tap stream leaves from (x+94) */
function laSpout(q,x0,hot,ac){q.fillStyle='#75828f';q.beginPath();q.moveTo(x0,-7);q.lineTo(94,-4);q.lineTo(95,4);q.lineTo(86,9);q.lineTo(x0,18);q.closePath();q.fill();q.fillStyle='#eef2f5';q.beginPath();q.moveTo(x0,-11);q.lineTo(93,-7);q.lineTo(95,-2);q.lineTo(92,4);q.lineTo(x0,10);q.closePath();q.fill();q.fillStyle=ac;q.fillRect(74,-8,4,12);q.fillStyle=hot?'#ff9a2e':'#5d4c43';q.beginPath();q.moveTo(x0,-6);q.lineTo(91,-4);q.lineTo(94,0);q.lineTo(91,2);q.lineTo(x0,4);q.closePath();q.fill();if(hot){q.fillStyle='#ffe9a6';q.fillRect(x0,-2.6,91-x0,2.4)}}
LK.futHolder=(R,fk,hot,on,ac)=>{const tap=F.state==='tapping';
 laHC('ho'+ac,-92,-84,100,72,clamp(fk*4,0,1),(q,h)=>{laSpout(q,40,h,ac);
  /* the finned channel inductors on both sides */for(const s of[-1,1]){laBox(q,s*62-13,14,26,22,20,{p:MZW,r:5,ac});q.strokeStyle='rgba(70,86,104,.5)';q.lineWidth=1.6;q.beginPath();for(let i=0;i<5;i++){q.moveTo(s*62-8+i*4,17);q.lineTo(s*62-8+i*4,26)}q.stroke()}
  mzCyl(q,0,30,53,60,MZW,.4);mzBand(q,0,23,53.6,5,ac,.4);mzBand(q,0,-23,53.6,4,ac,.4);
  q.strokeStyle='rgba(70,86,104,.16)';q.lineWidth=1.2;q.beginPath();for(const a of[-44,-38,38,44]){const c=Math.sqrt(1-a*a/2809)*21;q.moveTo(a,-23+c);q.lineTo(a,18+c)}q.stroke();
  mzDome(q,0,-29,50,32,MZW,1);q.fillStyle='#8b98a4';q.beginPath();q.ellipse(0,-59,13,5,0,0,TAU);q.fill();mzCyl(q,0,-59,11,8,MZW,.38);q.fillStyle=ac;q.beginPath();q.ellipse(0,-67,6,2.4,0,0,TAU);q.fill();
  for(const s of[-1,1])mzEye(q,s*31,-34,4.6,h?'#ffd98a':'#90a0ae')});
 /* the window: the bath behind glass, fuller = higher */
 lkPut(laS('hw',-40,-20,40,36,q=>{q.fillStyle='#fff';rr(-36,-13,72,43,17,q);q.fill();q.strokeStyle='rgba(90,108,126,.5)';q.lineWidth=1;q.stroke();laGl(q,-30,-7,60,31,12,LAH,0)}),0,0);
 if(fk>.02){const y0=24-31*clamp(.14+fk*.86,0,1);g.save();rr(-30,-7,60,31,12);g.clip();g.beginPath();g.moveTo(-32,30);for(let i=-32;i<=32;i+=4)g.lineTo(i,y0+(RM||fk>.97?0:Math.sin(i*.2+T*2)*1.3));g.lineTo(32,30);g.clip();lkPut(laS('hx',-40,-20,40,36,q=>laGl(q,-30,-7,60,31,12,LAH,1)),0,0);laBub(-26,25,52,28,5,.4,3,'#fff6d8');g.restore()}
 if(tap){g.fillStyle='#fff3c0';g.fillRect(44,-3,48,3)}};
LK.futCrucible=(R,fk,hot,on,ac)=>{const ck=F.arc>0?F.arc:0,pu=RM?.6:.6+.4*Math.sin(T*7);
 laHC('cr',-92,-60,100,72,clamp(fk*4,0,1),(q,h)=>{laSpout(q,38,h,LAO);
  /* bus bars from the back, the steel shell, the refractory rim */for(const a of[-24,24]){q.fillStyle='#8a4f22';rr(a-6,-52,13,24,3,q);q.fill();q.fillStyle='#e39a55';rr(a-6,-54,11,24,3,q);q.fill()}
  mzCyl(q,0,32,52,55,['#8d8078','#5a4a42','#33241d'],.42);
  /* the coil in the open: five thick copper turns */for(let i=0;i<5;i++){const yy=28-i*11;mzBand(q,0,yy+2.6,53,8,'rgba(28,20,16,.55)',.42);mzBand(q,0,yy,53.4,7.4,mzLG(q,-53,53,['#ffd9a8','#d98a45','#6f3a15']),.42);q.strokeStyle='rgba(255,240,214,.75)';q.lineWidth=1.3;q.beginPath();q.ellipse(0,yy-6.6,53,22.2,0,PI*.62,PI*.95);q.stroke()}
  q.fillStyle='#d9cfc6';q.beginPath();q.ellipse(0,-25,50,21,0,0,TAU);q.fill();q.strokeStyle='#fff';q.lineWidth=1.4;q.beginPath();q.ellipse(0,-25.6,49,20.4,0,PI*.8,PI*1.75);q.stroke();q.fillStyle='#4a3a33';q.beginPath();q.ellipse(0,-24,42,17,0,0,TAU);q.fill()});
 /* the coil shines in the colour of the era while the power is on */
 if(ck>.03){const ga=g.globalAlpha;g.globalAlpha=ga*min(1,ck*pu)*.6;lkPut(laS('cl'+ac,-64,-50,64,64,q=>{for(let i=0;i<5;i++){const yy=28-i*11;mzBand(q,0,yy+1,55,9.5,rgba(ac,.35),.42);mzBand(q,0,yy-1.6,53.6,4,ac,.42);mzBand(q,0,yy-3,53.7,1.4,'#ffffff',.42)}}),0,0);g.globalAlpha=ga}
 g.save();g.beginPath();g.ellipse(0,-24,42,17,0,0,TAU);g.clip();
 if(fk>.02){const dy=(1-fk)*13;lkPut(laS('cm',-48,-48,48,4,q=>{const k=q.createRadialGradient(-6,-25,2,0,-24,42);k.addColorStop(0,'#fffbe0');k.addColorStop(.4,'#ffcf5a');k.addColorStop(.8,'#fb8a1e');k.addColorStop(1,'#d9480c');q.fillStyle=k;q.beginPath();q.ellipse(0,-24,43,17.6,0,0,TAU);q.fill()}),0,dy);
  g.translate(0,-24+dy);g.scale(1,.4);g.rotate(RM?0:T*(.25+.9*ck));g.lineCap='round';g.lineWidth=3.4;g.strokeStyle='rgba(255,252,224,.6)';g.beginPath();for(let i=0;i<4;i++)for(let k=0;k<=8;k++){const a=i*PI/2+k*.22,r=6+k*3.7;k?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}
 g.restore();
 if(F.solid>.5){const n=min(8,1+floor(F.solid/fcap()*14));for(let i=0;i<n;i++){const a=i*2.1+.4,r=30*Math.sqrt(hsh(i*3.1)),X=Math.cos(a)*r,Y=-26+Math.sin(a)*r*.38+(fk>.02?(1-fk)*11:4);g.save();g.translate(X,Y);g.rotate(Math.sin(a)*.5);g.fillStyle='#7c4a2c';g.fillRect(-8,-1,16,5);g.fillStyle=mix('#d5dde4','#ff9a3d',.3);g.fillRect(-8,-4,16,4);g.restore()}}
 if(ck>.1&&!RM)SK.parts(5,.5,4,T,(f,a,b)=>{g.fillStyle=`rgba(255,236,190,${.55*(1-f)*ck})`;g.beginPath();g.arc((a-.5)*50+Math.sin(f*5+i0(b))*4,-26-f*34,1.2+b*1.4,0,TAU);g.fill()})};
const i0=b=>b*6;

/* ---------- ladle, ladle car, ladle furnace ---------- */
/* a standing ladle: its rim lies round the point the streams hit, the trunnions where the crane hooks take it. It never turns with the
   turret (seen from the front a bucket stays upright); o.tip leans it (the transfer car pouring) */
function laLadleP(q,r,lid){q.fillStyle='rgba(44,58,74,.4)';q.beginPath();q.ellipse(0,r*.4,r*.8,r*.31,0,0,TAU);q.fill();
 for(const s of[-1,1]){q.fillStyle='#8d99a6';rr(s*r*1.07-r*.15,-r*.14,r*.3,r*.28,r*.07,q);q.fill();q.fillStyle='#dfe6ec';rr(s*r*1.07-r*.15,-r*.17,r*.26,r*.22,r*.06,q);q.fill()}
 lkCone(q,0,r*.36,r*.76,r*.97,r*1.16,'#e6ebf0',{k:.38,bands:[[r*.12,r*.1,'#7d8995',.6],[r*.62,r*.2,LAO,.8]],top:'#f4f7f9'});
 q.fillStyle='#8d99a6';rr(-r*.2,r*.2,r*.4,r*.2,r*.06,q);q.fill();q.fillStyle=LAC;q.fillRect(-r*.06,r*.26,r*.12,r*.07);
 if(lid){mzDome(q,0,-r*.38,r*.9,r*.34,MZW,1)}else{q.fillStyle='#84695b';q.beginPath();q.ellipse(0,-r*.36,r*.84,r*.31,0,0,TAU);q.fill();q.fillStyle='#4b3a33';q.beginPath();q.ellipse(0,-r*.33,r*.75,r*.27,0,0,TAU);q.fill()}}
LK.futLadleSK=(q,x,y,r,t,o)=>{o=o||{};const f=o.fill==null?1:o.fill,R=Math.round(r*2)/2,b=R*1.4;q.save();q.translate(x,y);if(o.tip)q.rotate(o.tip);
 lkPut(laS('la'+R+(o.lid?1:0),-b,-b,b,b,c=>laLadleP(c,R,o.lid)),0,0,q);
 if(!o.lid&&f>.02){const k=Math.round(clamp(f,0,1)*8);lkPut(laS('lm'+R+k,-b,-b,b,b,c=>{const u=k/8,yy=-R*.33+R*.1*(1-u),n=c.createRadialGradient(-R*.12,yy-R*.05,R*.04,0,yy,R*.76);n.addColorStop(0,mix('#ffb052','#fffbe2',u));n.addColorStop(.45,mix('#e8691c','#ffc24a',u));n.addColorStop(1,mix('#9c3410','#ee5f12',u));c.save();c.beginPath();c.ellipse(0,-R*.33,R*.75,R*.27,0,0,TAU);c.clip();c.fillStyle=n;c.beginPath();c.ellipse(0,yy,R*.74,R*.265,0,0,TAU);c.fill();c.restore()}),0,0,q);
  if(o.eye!==false){const p=RM?.7:.6+.4*Math.sin(t*3.2);q.fillStyle=`rgba(255,253,230,${.75*f})`;q.beginPath();q.ellipse(r*.2,-r*.36,r*.2*p,r*.075*p,0,0,TAU);q.fill()}
  q.fillStyle=`rgba(120,72,44,${.4*f})`;for(let i=0;i<4;i++){const a=i*1.6+(RM?0:t*.15),d=r*(.3+.26*hsh(i+2));q.beginPath();q.ellipse(Math.cos(a)*d,-r*.33+Math.sin(a)*d*.36,r*.13,r*.04,0,0,TAU);q.fill()}}
 q.restore();return true};
LK.futLadleCar=()=>{const x=CAR.x,y=POS.tap.y,mv=Math.abs(CAR.v)>4,on=mv&&(RM||Math.sin(T*14)>0),lift=CAR.lift||0;
 if(inView(POS.rail.w1,y,60))for(const wy of[y-36,y+36]){const wx=POS.rail.w1+6;lkPut(laS('cs',-9,-22,9,8,q=>{mzCyl(q,0,3,4,12,MZW,.4);q.fillStyle=LAE;circ(0,-12,5.6,q);q.fill()}),wx,wy);g.fillStyle=on?'#ff5a3a':'#8b98a4';circ(wx,wy-12,3.6);g.fill()}
 if(!inView(x,y,90))return true;
 g.strokeStyle='#5d6c7b';g.lineWidth=3;g.beginPath();g.moveTo(POS.rail.x0+12,y+17);g.lineTo(x-38,y+17);g.stroke();
 lkPut(laS('cb',-52,-40,52,34,q=>{q.fillStyle='rgba(38,52,70,.4)';rr(-41,8,86,20,8,q);q.fill();for(const a of[-29,29]){q.fillStyle='#27313b';circ(a,19,7,q);q.fill();q.fillStyle='#a9b6c2';circ(a,19,3,q);q.fill()}
  laBox(q,-43,-18,86,34,9,{r:10,ac:LAO});q.fillStyle='#fff';circ(-29,19,1.4,q);q.fill();circ(29,19,1.4,q);q.fill();q.fillStyle='#b9c4ce';q.beginPath();q.ellipse(0,-3,30,12.5,0,0,TAU);q.fill();q.fillStyle='#8d99a6';q.beginPath();q.ellipse(0,-2,25,10,0,0,TAU);q.fill();q.fillStyle=LAE;rr(-40,9,9,5,2,q);q.fill();rr(31,9,9,5,2,q);q.fill()}),x,y);
 {g.save();const a=CAR.rot/7;g.strokeStyle='#dfe6ec';g.lineWidth=1.4;for(const s of[-29,29]){g.beginPath();g.moveTo(x+s-Math.cos(a)*5,y+19-Math.sin(a)*5);g.lineTo(x+s+Math.cos(a)*5,y+19+Math.sin(a)*5);g.stroke()}g.restore()}
 g.strokeStyle=mix(LAT,LAC,lift);g.lineWidth=2.4;g.beginPath();g.ellipse(x,y-3,27,11,0,0,TAU);g.stroke();
 g.fillStyle=mv?LAC:'#a8dff0';rr(x-39,y+10,7,3,1.4);g.fill();g.fillStyle=mv?'#ff6a4a':LAT;rr(x+32,y+10,7,3,1.4);g.fill();
 mzBall(g,x+35,y-21,3.4,on?['#fff','#7fe6ff','#1597c0']:MZG);if(on&&!RM)laLit(x+35,y-21,14,14,LAC,.6);return true};
const LAF={l:1,t:0};/* how far the ladle furnace's roof is lifted */
LK.futLF=()=>{const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),by=POS.bins.y,nb=2+min(4,floor(lv('lfq')/3)),bins=['#9aa7b3','#dfe6ec','#6f7c89','#3b4550','#ffffff','#d8c79a'];
 {const dt=clamp(T-LAF.t,0,.1);LAF.t=T;LAF.l+=((L?0:1)-LAF.l)*min(1,dt*5);if(RM)LAF.l=L?0:1}
 if(L)drawLadle(L);if(L)laLit(cx,cy+26,70,34,LAC,.45);
 /* alloy bins and the wire feeders */
 lkTall(by-4,[cx-74,by-52,cx+76,by-4],()=>{lkPut(laS('lb'+nb,cx-78,by-56,cx+78,by+24,q=>{for(let i=0;i<nb;i++){const x=cx-70+i*24;laBox(q,x,by-26,20,18,14,{r:5});q.fillStyle=LAE;q.beginPath();q.ellipse(x+10,by-31,6.6,4.4,0,0,TAU);q.fill();q.fillStyle=bins[i];q.beginPath();q.ellipse(x+10,by-30.4,5,3,0,0,TAU);q.fill();q.fillStyle=bins[i];rr(x+4,by-18,12,6,2,q);q.fill()}
   /* the weigh belt that gathers them */q.fillStyle='#8794a1';rr(cx-72,by-7,nb*24+2,8,4,q);q.fill();q.fillStyle='#eef2f5';rr(cx-72,by-9,nb*24+2,7,3.5,q);q.fill();q.fillStyle=LAE;rr(cx-69,by-7.4,nb*24-4,3,1.5,q);q.fill()}),0,0);
  if(L&&!RM)for(let i=0;i<nb;i++){g.fillStyle=bins[i];g.fillRect(cx-68+((i*24+T*40)%(nb*24-6)),by-7.4,5,2.6)}});
 lkPut(laS('lw',cx+44,cy-86,cx+98,cy-26,q=>{for(let i=0;i<2;i++){const x=cx+58+i*26,y=cy-52;laBox(q,x-11,y-8,22,18,18,{r:6,ac:LAT});q.fillStyle=LAE;circ(x,y-3,7.6,q);q.fill();q.fillStyle='#d9e0e6';circ(x,y-3,6,q);q.fill();q.strokeStyle='#8d99a6';q.lineWidth=1;for(const r of[2.6,4.4]){circ(x,y-3,r,q);q.stroke()}}}),0,0);
 for(let i=0;i<2;i++){const x=cx+58+i*26,y=cy-55,a=RM?0:T*(L?3:0)+i;g.strokeStyle=LAO;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*5.6,y+Math.sin(a)*5.6);g.stroke()}
 /* the tower behind the track carries the roof with its three electrodes over the ladle */
 lkTall(cy-20,[cx-48,cy-150,cx+48,cy+16],()=>{const up=LAF.l*20,ry=cy-14-up;
  lkPut(laS('lt',cx-52,min(cy-160,by-4),cx+52,cy-8,q=>{q.fillStyle='rgba(38,52,70,.45)';rr(cx-31,cy-38,66,18,8,q);q.fill();laBox(q,cx-30,cy-46,60,24,96,{r:10,ac:LAT,rec:1});
   /* the front: a lit glass shaft for the electrode masts */laGl(q,cx-19,cy-110,38,62,8,['#4f7f96','#355a6e','#24404f'],1);for(const a of[-9,0,9]){q.fillStyle='#c9d2db';q.fillRect(cx+a-1.6,cy-109,3.2,60)}mzEye(q,cx-21,cy-37,3.6);mzEye(q,cx+21,cy-37,3.6);
   lkPipe(q,[[cx-36,by+2],[cx-36,cy-128],[cx-22,cy-128]],7,'#d3dbe2')}),0,0);
  for(const a of[-9,0,9]){g.fillStyle=L?'#fff':'#e8edf1';rr(cx+a-3,ry-58-Math.abs(a)*.3,6,6,2);g.fill()}
  if(L&&!RM)SK.parts(4,1.3,8,T,(f,a)=>{g.fillStyle=bins[floor(a*nb*.99)];circ(cx-20+f*6,lerp(cy-122,ry-12,f),1.9);g.fill()});
  lkPut(laS('lr',-46,-70,46,24,q=>{/* the arm, the domed water-cooled roof, the collar */q.fillStyle='#8794a1';rr(-7,-34,15,30,5,q);q.fill();q.fillStyle='#e6ebf0';rr(-8,-36,14,30,5,q);q.fill();
   mzCyl(q,0,4,33,5,MZW,.38);mzBand(q,0,3,33.4,2.6,LAT,.38);mzDome(q,0,-2,30,16,MZW,1);q.fillStyle=LAE;q.beginPath();q.ellipse(0,-14,13,4.6,0,0,TAU);q.fill();
   for(const[a,b]of[[0,-3],[-8,1],[8,1]]){q.fillStyle=mzLG(q,a-3.4,a+3.4,['#8b95a0','#4a525b','#1f252b']);q.fillRect(a-3.4,-56+b,6.8,42);q.fillStyle='#e39a55';rr(a-5,-24+b,10,5,2,q);q.fill();q.fillStyle='#f0f3f6';rr(a-5,-48+b,10,6,2,q);q.fill()}}),cx,ry);
  if(L){const fl=RM?.7:.5+.5*Math.abs(Math.sin(T*17));laLit(cx,ry-14,24,12,'#bff2ff',.95*fl);laLit(cx,ry+9,40,13,'#8fe6ff',.9*fl)}
  laLamps(cx-14,cy-27,4,9.4,2,L?LAC:LAT,1)});return true};

/* ---------- continuous caster ---------- */
LK.futCaster=()=>{if(!B_('strang')||!inView(1540,830,320))return true;const n=nStr(),flow=CAST.flow,cx=CUTX(),v=castV(),nOn=flow?min(n,CAST.nOn||n):n,osc=RM?0:Math.sin((CAST.pos||0)*TAU*2.2),y0=TD.y0,y1=TD.y1,ac='#ff7f6a';
 const l0=lv('endless')&&B_('strang')?n-nOn:0,run=i=>i<n&&flow&&laneOn(i,n,nOn);
 lkPut(laS('cg'+n,1470,y0-30,1776,1012,q=>{/* the slab with one shallow bay per strand */
  laBox(q,1484,y0-12,168,y1-y0+22,4,{r:8});for(let i=0;i<8;i++){const y=SY(i);q.fillStyle=i<n?'#c6d0d9':'#dbe2e8';rr(1490,y-15,156,30,6,q);q.fill();q.fillStyle='rgba(60,76,94,.22)';q.fillRect(1492,y-15,152,2);if(i<n)for(let rx=1574;rx<1648;rx+=9){q.fillStyle='#8896a3';rr(rx,y-9,4.6,18,2,q);q.fill();q.fillStyle='#e4eaef';q.fillRect(rx+1,y-8,1.5,16)}else{q.fillStyle='#eef2f5';rr(1499,y-8,66,16,8,q);q.fill();laLamp(q,1510,y,2,LAT,0)}}
  /* the cooling bed: a long low tray, its deck under glass */
  laBox(q,1650,664,114,326,9,{r:9,ac});q.fillStyle=LAE;rr(1657,662,100,314,6,q);q.fill();const k=q.createLinearGradient(1657,0,1757,0);k.addColorStop(0,'#59707f');k.addColorStop(1,'#3b4d5a');q.fillStyle=k;rr(1659,664,96,310,5,q);q.fill()}),0,0);
 if(flow)laLit(1600,(SY(l0)+SY(n-1))/2,90,60+19*nOn,'#ff9a3c',.32);
 const step=RM||!bedRun()?0:Math.sin(T*2.4)*2.5;g.strokeStyle='rgba(176,214,230,.5)';g.lineWidth=1.6;g.beginPath();for(let r=0;r<6;r++){const xx=1664+r*17,dy=r%2?step:0;g.moveTo(xx,670+dy);g.lineTo(xx,968+dy)}g.stroke();
 laTurret();laTundish(n);fdShroudPark();
 let sg=null;if(flow){sg=g.createLinearGradient(MCX+11,0,cx,0);sg.addColorStop(0,'#fff3c0');sg.addColorStop(.35,'#ffc04a');sg.addColorStop(.7,'#ff8a24');sg.addColorStop(1,'#f0601a')}
 const off=RM?0:((CAST.pos||0)*v)%9;
 for(let i=0;i<n;i++){const y=SY(i),fl=run(i);
  if(fl){g.fillStyle='rgba(60,30,20,.3)';g.fillRect(1572,y+4,cx-1572,3);g.fillStyle=sg;g.fillRect(1570,y-4.5,cx-1570,9);g.fillStyle='rgba(120,30,0,.14)';for(let xx=1572+off;xx<cx;xx+=9)g.fillRect(xx,y-4.5,1.2,9);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(1570,y-4,cx-1570,1.8)}
  /* the closed spray chamber of this strand: a white module whose glass side shows the strand between its rolls */
  laHC('cc',1484,-26,1576,18,fl?1:0,(q,h)=>{laBox(q,1486,-13,86,27,8,{r:7,ac});laGl(q,1492,-9,74,16,5,LAH,0);if(h){const k=q.createLinearGradient(1492,0,1566,0);k.addColorStop(0,'#fff3c0');k.addColorStop(1,'#ffae3a');q.fillStyle='rgba(255,150,60,.35)';q.fillRect(1492,-9,74,16);q.fillStyle=k;q.fillRect(1492,-4.5,74,9);q.fillStyle='rgba(255,255,255,.5)';q.fillRect(1492,-4,74,2)}for(let a=0;a<6;a++){q.fillStyle='#b9c6d1';circ(1499+a*12,-6.6,2.4,q);q.fill();circ(1499+a*12,6,2.4,q);q.fill()}q.fillStyle='rgba(255,255,255,.28)';q.beginPath();q.moveTo(1500,-9);q.lineTo(1512,-9);q.lineTo(1506,7);q.lineTo(1494,7);q.fill();mzEye(q,1500,-17,2.4,h?LAC:'#90a0ae');q.fillStyle='#8b98a4';rr(1546,-19,16,5,2,q);q.fill();rr(1524,-19,16,5,2,q);q.fill()},0,y);
  if(fl&&!RM)SK.parts(3,.55,9+i,T,(f,a)=>{g.fillStyle=`rgba(235,250,255,${.4*(1-f)})`;circ(1496+a*66,y-14-f*13,2+f*5);g.fill()});
  /* the mould: a white water jacket with a copper lip, straight under the tundish nozzle */
  lkPut(laS('mo'+(fl?1:0),-16,-18,16,18,q=>{laBox(q,-11,-12,22,20,5,{r:5});q.fillStyle='#c27c3e';rr(-7.4,-9.6,14.8,14,2.4,q);q.fill();q.fillStyle='#f0b67c';q.fillRect(-7,-9.6,14,1.6);q.fillStyle=fl?'#ffd36b':'#5a463c';rr(-4.8,-6.4,9.6,9,1.6,q);q.fill();if(fl){q.fillStyle='#fff8d8';circ(0,-2,2.6,q);q.fill()}}),MCX,y+osc*.6);
  if(fl&&CAST.tlev>.02){g.strokeStyle='rgba(255,236,170,.95)';g.lineWidth=2.4;g.beginPath();g.moveTo(TD.x1-6,y);g.lineTo(MCX,y);g.stroke()}
  laLamp(g,MCX-8,y+11,1.8,LAT,fl)}
 const bil=(x,y,w,k)=>{g.fillStyle='rgba(20,28,36,.35)';g.fillRect(x+2,y+4,w,3);SK.billetBar(g,x,y,w,8,k);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y-4,w,1.6)};
 for(const r of CAST.run){if(r.x>cx)bil(r.x-40,SY(r.lane),40,.5);else if(!run(r.lane))bil(max(MCX+100,r.x-40),SY(r.lane),max(0,min(40,r.x-MCX-100)),.55);if(r.dd&&r.x>ARCHX+20)defRing(max(MCX+12,r.x-40),SY(r.lane),min(40,r.x-MCX-12))}
 for(const b of CAST.bed){const k=b.it.hot?clamp(.62-(b.va||0)*.055,.07,.62):.07;bil(1659,b.y-4,96,k);if(b.it.dd)defRing(1658,b.y-4,98)}
 if(elOn()&&flow&&elDiv()<.6){const y=SY(n-1);g.fillStyle=sg;g.fillRect(1572,y-4.5,cx-1572,9)}
 /* the laser gantry: a white beam on two posts, a head per strand that flies with the strand while it cuts */
 {const gb=cx+13,ga=SY(0)-20,gz=SY(n-1)+24;lkPut(laS('lg'+n,-14,-16,14,gz-ga+18,q=>{const h=gz-ga;q.fillStyle='rgba(38,52,70,.25)';q.fillRect(2,2,9,h+6);q.fillStyle=mzLG(q,-5,6,MZW);rr(-5,-10,11,h+10,4,q);q.fill();q.fillStyle='#8d99a6';rr(-5,h-4,11,14,3,q);q.fill();q.fillStyle=LAE;q.fillRect(-.8,-4,2,h-4);q.fillStyle=LAO;q.fillRect(-5,h-5,11,3)}),gb,ga);
  if(flow){g.fillStyle=LAC;const p=RM?.3:(T*.5)%1;g.fillRect(gb-.8,lerp(ga,gz-30,p),2,22)}
  for(let i=0;i<n;i++){const y=SY(i),cut=CAST.cut.find(c=>c.lane===i),ph=cut?cut.t/.6:0,X=cx-4+(cut?ph*10:0),hy=y-15;
   lkPut(laS('lh',-10,-12,30,12,q=>{q.fillStyle='#8d99a6';q.fillRect(0,1,18,4);q.fillStyle='#e6ebf0';q.fillRect(0,-1,18,3.4);laBox(q,-6,-3,13,8,4,{r:3.5});q.fillStyle='#1f2a34';circ(0,2.6,2.6,q);q.fill()}),X,hy);
   if(cut&&ph<.8){const ny=lerp(y-6,y+6,ph/.8);g.strokeStyle='rgba(255,226,170,.95)';g.lineWidth=1.6;g.beginPath();g.moveTo(X,y-6);g.lineTo(X,ny);g.stroke();
    fdAdd(()=>{g.strokeStyle='rgba(120,255,240,.55)';g.lineWidth=4;g.beginPath();g.moveTo(X,hy+3);g.lineTo(X,ny);g.stroke();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.3;g.stroke();glowC(X,ny,18,'#7ff5e8',.9);glowC(X,ny,8,'#ffffff',.9)});
    if(!RM)SK.parts(12,3.2,i*7,T,(ff,a,b)=>{g.fillStyle=`rgba(${200+55*a|0},${240+15*b|0},255,${1-ff})`;circ(X+(a-.2)*16*ff,ny+(b-.5)*6*ff+ff*10,.9+1.1*(1-ff));g.fill()})}
   else laLamp(g,X,hy+2.6,1.5,LAT,run(i))}}
 fdCastTech(n,nOn);return true};
function laTurret(){const x=TUR.x,y=TUR.y,R=TUR.R,two=lv('turret')>0;
 lkPut(laS('tb',-44,-34,48,44,q=>{q.fillStyle='rgba(38,52,70,.45)';q.beginPath();q.ellipse(3,15,37,24,0,0,TAU);q.fill();mzCyl(q,0,12,33,9,MZW,.62);mzBand(q,0,10,33.4,2.6,LAT,.62);q.fillStyle='#b4c0cb';q.beginPath();q.ellipse(0,2,26,15.6,0,0,TAU);q.fill();q.fillStyle='#8c99a6';q.beginPath();q.ellipse(0,3,20,12,0,0,TAU);q.fill()}),x,y);
 for(let s=0;s<2;s++){const a=armA(s),ca=Math.cos(a),sa=Math.sin(a),P=(d,p)=>[x+ca*d-sa*p,y+sa*d+ca*p],live=two||s===CAST.arm;
  laArmP(g,[P(4,0),P(17,0)],13,7,live?'#f4f7f9':'#d3dbe2');laArmP(g,[P(R,-31),P(15,-31),P(15,31),P(R,31)],9,7,live?'#f4f7f9':'#d3dbe2');
  g.strokeStyle=live?(CAST.pour?LAC:LAT):'#a9b6c2';g.lineWidth=1.8;g.lineJoin='round';g.beginPath();[P(R-3,-31),P(15,-31),P(15,31),P(R-3,31)].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();g.lineJoin='miter';
  for(const p of[-31,31]){const q=P(R,p);mzBall(g,q[0],q[1]-1,5,live?MZO:MZG)}if(!live){const q=P(15,0);laLamp(g,q[0],q[1],2.6,'#ffb547',1)}}
 lkPut(laS('tc',-18,-24,18,14,q=>{mzCyl(q,0,3,13,9,MZW,.5);mzDome(q,0,-6,10,9,MZW,1)}),x,y);
 g.strokeStyle=rgba(LAC,.9);g.lineWidth=2;g.setLineDash([4,3]);g.lineDashOffset=-CAST.ang*13;g.beginPath();g.ellipse(x,y-5.6,12,6,0,0,PI);g.stroke();g.setLineDash([]);laLamp(g,x,y-14,2.4,CAST.pour?LAC:LAT,1)}
/* the tundish: a long white trough on its car, a row of glass ports in the lid that show the steel level */
function laTundish(n){const{x0,x1,y0,y1}=TD,lev=CAST.tlev,py=TUR.y,w=x1-x0,fl=RM?.85:.8+.2*Math.sin(T*6);
 lkPut(laS('td'+n,x0-14,y0-42,x1+14,y1+30,q=>{for(const rx of[x0+3,x1-3]){q.fillStyle='#8d99a6';q.fillRect(rx-3,y0-34,6,y1-y0+56);q.fillStyle='#dfe6ec';q.fillRect(rx-2,y0-34,2.4,y1-y0+56)}
  laBox(q,x0+4,y0-30,w-8,13,6,{r:4});q.fillStyle='#7f98a6';rr(x0+9,y0-33,w-18,7,3,q);q.fill();
  laBox(q,x0-7,y0-8,w+14,8,5,{r:4,p:MZG});q.fillStyle='rgba(38,52,70,.3)';rr(x0+3,y0+4,w+6,y1-y0+12,6,q);q.fill();
  q.fillStyle=mzLG(q,x0,x1,[MZW[1],MZW[1],MZW[2]]);rr(x0,y1-24,w,40,7,q);q.fill();q.fillStyle='rgba(44,58,74,.34)';rr(x0,y1+11,w,5,3,q);q.fill();q.fillStyle=LAO;q.fillRect(x0+1,y1+5.5,w-2,3.4);
  const k=q.createLinearGradient(x0,0,x1,0);k.addColorStop(0,'#ffffff');k.addColorStop(.6,'#f1f4f7');k.addColorStop(1,'#c4cfd9');q.fillStyle=k;rr(x0,y0,w,y1-y0,7,q);q.fill();q.fillStyle='rgba(255,255,255,.8)';q.fillRect(x0+5,y1-1,w-10,1.2);
  q.strokeStyle='rgba(90,108,126,.3)';q.lineWidth=1;q.beginPath();for(let a=y0+80;a<y1-20;a+=80){q.moveTo(x0+3,a);q.lineTo(x1-3,a)}q.stroke();
  for(let a=y0+40;a<y1-20;a+=80)if(Math.abs(a-py)>30)laGl(q,x0+8,a-13,w-20,26,6,LAH,0);
  q.fillStyle='#fff';rr(x0+3,py-19,w-12,38,6,q);q.fill();q.strokeStyle=LAT;q.lineWidth=2;rr(x0+4.6,py-17.4,w-15.2,34.8,5,q);q.stroke();q.fillStyle='#4d3c34';rr(x0+7,py-15,w-20,30,4,q);q.fill();
  for(let i=n;i<8;i++){q.fillStyle='#cbd4dc';circ(x1-7,SY(i),3.6,q);q.fill()}}),0,0);
 if(lev>.02){const ga=g.globalAlpha;g.globalAlpha=ga*min(1,(.4+.6*lev)*fl);lkPut(laS('th',x0-4,y0,x1+4,y1,q=>{for(let a=y0+40;a<y1-20;a+=80)if(Math.abs(a-py)>30)laGl(q,x0+8,a-13,w-20,26,6,LAH,1);q.fillStyle='#ffc552';rr(x0+7,py-15,w-20,30,4,q);q.fill();q.fillStyle='#fff3c4';q.beginPath();q.ellipse(PBX,py,8,9,0,0,TAU);q.fill()}),0,0);g.globalAlpha=ga}
 /* a stopper per strand */
 for(let i=0;i<n;i++){const y=SY(i),nx=x1-7,on=lev>.02&&(!CAST.flow||laneOn(i,n,CAST.nOn));lkPut(laS('st'+(on?1:0),-26,-10,10,10,q=>{q.fillStyle=LAE;circ(0,0,5.4,q);q.fill();q.fillStyle=on?'#ffcf5a':'#6f5c51';circ(0,0,4,q);q.fill();mzBall(q,0,-3,3.2,MZW)}),nx,y);if(CAST.flow&&on){g.fillStyle=LAC;circ(nx+.4,y-3,1.2);g.fill()}}}
/* the shroud: from the ladle's gate down into the glowing pouring box (the same end point as before) */
laTake('drawShroud',drawShroud,()=>{if(!B_('strang')||!inView(TD.x0,TUR.y,140))return;const L=LADLES.find(l=>l.state==='cast');if(!L||CAST.rf<1)return;const x=L.x+17,y=L.y+8,bx=PBX,by=TUR.y;
 g.lineCap='round';g.lineJoin='round';for(const[c,w,d]of[['#7d8995',9,1.6],['#f0ece2',6.4,0],['#ffffff',2,-1.4]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y+d);g.lineTo(x+7,y-4+d);g.quadraticCurveTo(bx,y-8+d,bx,by-2+d);g.stroke()}g.lineCap='butt';g.lineJoin='miter';
 mzBall(g,x,y,5,MZG);g.fillStyle=LAE;g.beginPath();g.ellipse(bx,by,5.4,3.6,0,0,TAU);g.fill();if(CAST.pour){g.fillStyle=`rgba(255,${226+25*(RM?.5:Math.sin(T*11))|0},150,.98)`;g.beginPath();g.ellipse(bx,by,3.8,2.6,0,0,TAU);g.fill()}});

/* ---------- robot arms (same joints and tool points) ---------- */
function laArmBase(x,y,r,ac){lkPut(laS('ab'+r+ac,-r-6,-r-10,r+6,r+6,q=>{q.fillStyle='rgba(38,52,70,.4)';q.beginPath();q.ellipse(1.5,3.5,r+2,r*.6,0,0,TAU);q.fill();mzCyl(q,0,2,r,6,MZW,.5);mzBand(q,0,1,r+.4,2.2,ac,.5);mzCyl(q,0,-4,r*.62,4,MZG,.5)}),x,y)}
function laLimb(x,y,ex,ey,tx,ty,w){const E=ey-9;g.strokeStyle='rgba(38,52,70,.2)';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x+3,y+4);g.lineTo(ex+5,ey+5);g.lineTo(tx+2,ty+4);g.stroke();
 for(const[a,b,c,d,u]of[[x,y-8,ex,E,w],[ex,E,tx,ty,w*.76]]){g.strokeStyle='#8a97a4';g.lineWidth=u+1.6;g.beginPath();g.moveTo(a,b+1);g.lineTo(c,d+1);g.stroke();g.strokeStyle='#f6f8fa';g.lineWidth=u;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();g.strokeStyle='#fff';g.lineWidth=u*.3;g.beginPath();g.moveTo(a-1,b-u*.2);g.lineTo(c-1,d-u*.2);g.stroke()}g.lineCap='butt';mzBall(g,x,y-8,w*.62,MZO);mzBall(g,ex,E,w*.58,MZO)}
LK.futArm=(bx,by,tx,ty,hold,col)=>{const[,ex,ey]=libIK(bx,by,tx,ty,28,28);laArmBase(bx,by,12,LAT);laLimb(bx,by,ex,ey,tx,ty,6.6);g.fillStyle='#3b4853';rr(tx-4.5,ty-4,9,5,2);g.fill();if(hold){SK.chunk(g,tx,ty+3,4,.3,hold==='cu'?'#d98544':'#d3dce5')}g.fillStyle='#8d99a6';g.fillRect(tx-4.5,ty,2,5);g.fillRect(tx+2.5,ty,2,5);laLamp(g,tx,ty-5,1.6,col,1)};
LK.futRobotArm=(x,y,a1,a2,L1,L2,col,tool,on)=>{const ex=x+Math.cos(a1)*L1,ey=y+Math.sin(a1)*L1,tx=ex+Math.cos(a1+a2)*L2,ty=ey+Math.sin(a1+a2)*L2;laArmBase(x,y,11,LAT);laLimb(x,y,ex,ey,tx,ty,6);
 if(tool==='weld'){g.fillStyle='#56636f';circ(tx,ty,3.4);g.fill();if(on){g.fillStyle=`rgba(220,250,255,${RM?.8:.6+.4*Math.sin(T*31)})`;circ(tx+Math.cos(a1+a2)*4,ty+Math.sin(a1+a2)*4,3);g.fill()}}
 else if(tool==='grind'){g.fillStyle='#8d99a6';circ(tx,ty,4.4);g.fill();g.strokeStyle='#ffffff';g.lineWidth=1.2;circ(tx,ty,4.4);g.stroke()}
 else{g.fillStyle='#56636f';rr(tx-4,ty-3,8,4,1.5);g.fill();g.fillStyle='#c9d2db';g.fillRect(tx-4,ty,2,4);g.fillRect(tx+2,ty,2,4)}return[tx,ty]};

/* ---------- scrap yard: laser sorting line, two robots, four grade silos ---------- */
const laPieces=(q,x,y,w,h,n,s,col)=>{for(let i=0;i<n;i++)SK.chunk(q,x+hsh(i*3.1+s)*w,y+hsh(i*7.3+s)*h,2.6+hsh(i+s)*2,hsh(i*1.7),col||SK.SCRAPC[i%5])};
LK.futYard=s=>{if(LIB.fr===G.drawN)return true;LIB.fr=G.drawN;const p=POS.y0,x=p.x,y0=p.y-60,u=RM?0:T*LIB.v,p2=POS.y1;if(!inView(x,p.y+200,330))return true;const gy=y0+LIB.dG;
 lkPut(laS('ly'+x+'_'+p.y,x-112,p.y-130,x+116,p.y+140,q=>{
  /* the infeed bunker: a wide white hopper */q.fillStyle='rgba(38,52,70,.35)';rr(x-48,p.y-80,104,18,8,q);q.fill();laBox(q,x-50,p.y-102,100,34,10,{r:10,ac:LAO,seam:4});q.fillStyle='#56636f';rr(x-43,p.y-108,86,27,7,q);q.fill();q.fillStyle='#2e3943';rr(x-41,p.y-105,82,23,6,q);q.fill();laPieces(q,x-35,p.y-99,70,12,34,2);
  /* the belt in its white frame */q.fillStyle='rgba(38,52,70,.28)';rr(x-14,y0+2,38,LIB.L+12,6,q);q.fill();q.fillStyle='#8d99a6';rr(x-17,y0-4,34,LIB.L+14,6,q);q.fill();q.fillStyle='#f4f7f9';rr(x-17,y0-6,34,LIB.L+11,6,q);q.fill();q.fillStyle='#2f3a44';q.fillRect(x-11,y0-5,22,LIB.L+6);
  /* bins: copper left, aluminium right; clean steel at the end */
  for(const[bx,by,k]of[[x-80,p.y+30,0],[x-80,p.y+94,0],[x+80,p.y+30,1],[x+80,p.y+94,1]]){q.fillStyle='rgba(38,52,70,.35)';rr(bx-16,by+8,38,13,6,q);q.fill();laBox(q,bx-18,by-13,36,30,8,{r:7,ac:k?'#7fc4ff':'#ff9a4a'});q.fillStyle='#4a5763';rr(bx-13,by-17,26,21,4,q);q.fill();laPieces(q,bx-9,by-14,18,14,16,bx+by,k?'#d3dce5':'#d98544')}
  laBox(q,x-26,y0+LIB.L+2,52,28,8,{r:7,ac:'#3ddc97'});q.fillStyle='#4a5763';rr(x-20,y0+LIB.L-1,40,18,4,q);q.fill();laPieces(q,x-15,y0+LIB.L+2,30,11,18,5)}),0,0);
 lkPut(laS('lz'+p2.x+'_'+p2.y,p2.x-90,p2.y-130,p2.x+100,p2.y+110,q=>{for(const[k,dx,dy]of[['cu',-40,-50],['al',40,-50],['st',-40,50],['st',40,50]]){const sx=p2.x+dx,sy=p2.y+dy;laTank(q,sx,sy+20,29,34,{ac:LIBC[k],dome:18});laGl(q,sx-6,sy-6,12,27,5,LAH,0);
   q.fillStyle='#8d99a6';q.fillRect(sx+17,sy-14,2,38);q.fillRect(sx+23,sy-16,2,38);for(let i=0;i<7;i++)q.fillRect(sx+17,sy-11+i*5.4,8,1.4)}}),0,0);
 for(const[k,dx,dy]of[['cu',-40,-50],['al',40,-50],['st',-40,50],['st',40,50]]){const f=.35+.45*hsh(dx+dy*3+lv('sort')),h=27*f;g.fillStyle=LIBC[k];rr(p2.x+dx-6,p2.y+dy+21-h,12,h,min(5,h/2));g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(p2.x+dx-4,p2.y+dy+22-h,2,max(0,h-5))}
 /* pieces on the belt; the picked ones are gone */
 const nMax=floor(u/LIB.sp),nMin=Math.ceil((u-LIB.L)/LIB.sp);let flash=null;g.save();g.beginPath();g.rect(x-11,y0-5,22,LIB.L+5);g.clip();g.fillStyle='rgba(255,255,255,.1)';for(let k=0;k<LIB.L;k+=10)g.fillRect(x-11,y0+((k+u)%LIB.L),22,1.4);
 for(let n=nMin;n<=nMax;n++){const d=u-n*LIB.sp,kd=libKind(n);if(kd==='cu'&&d>LIB.dA||kd==='al'&&d>LIB.dB)continue;const X=x+(hsh(n*.7)-.5)*8;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(X+1.4,y0+d+3,5,2.2,0,0,TAU);g.fill();SK.chunk(g,X,y0+d,3.6+hsh(n*2.3)*1.6,hsh(n),kd==='cu'?'#d98544':kd==='al'?'#d3dce5':SK.SCRAPC[n%5]);if(Math.abs(d-LIB.dG)<4)flash={n,kd,d}}g.restore();
 /* the arms */
 for(const[kd,dP,bx,by,bins]of[['cu',LIB.dA,x-48,p.y+62,[[x-80,p.y+30],[x-80,p.y+94]]],['al',LIB.dB,x+48,p.y+66,[[x+80,p.y+30],[x+80,p.y+94]]]]){
  const py=y0+dP,cyc=1.6*LIB.v;let tx=bx+(kd==='cu'?20:-20),ty=by-18,hold=null;
  for(let n=floor((u-dP)/LIB.sp);n>=floor((u-dP-cyc)/LIB.sp);n--){const d=u-n*LIB.sp;if(libKind(n)!==kd||d<dP||d>dP+cyc)continue;const ph=(d-dP)/cyc,b=bins[n&1];if(ph<.5){const k=ease(ph*2);tx=lerp(x,b[0],k);ty=lerp(py,b[1],k)-Math.sin(PI*k)*8;hold=kd}else{const k=ease((ph-.5)*2);tx=lerp(b[0],x,k);ty=lerp(b[1],py-12,k)-Math.sin(PI*k)*8}break}
  if(!hold){for(let n=floor((u-dP)/LIB.sp)+1;n<=floor((u-dP+28)/LIB.sp);n++){if(libKind(n)!==kd)continue;const d=u-n*LIB.sp;if(d<dP-28)continue;const k=ease(clamp((d-(dP-28))/28,0,1));tx=lerp(tx,x,k);ty=lerp(ty,py,k);break}}
  futArm(bx,by,tx,ty,hold,LIBC[kd])}
 /* the laser gate: an arch over the belt; every piece is lit up and named by its colour */
 lkTall(gy+16,[x-40,gy-44,x+40,gy+16],()=>{const n=floor((u-LIB.dG)/LIB.sp),kd=libKind(n);if(!RM){g.fillStyle=rgba('#ff5a78',flash?.34:.13);g.beginPath();g.moveTo(x-5,gy-20);g.lineTo(x+5,gy-20);g.lineTo(x+11,gy+1);g.lineTo(x-11,gy+1);g.fill()}g.fillStyle=rgba('#ff4a6a',flash?1:.55);g.fillRect(x-11,gy-.8,22,1.8);
  lkPut(laS('ga',-46,-50,50,24,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-34,8,24,12,5,q);q.fill();rr(18,8,24,12,5,q);q.fill();for(const s of[-1,1])laBox(q,s*27-9,-2,18,16,26,{r:6,ac:LAO});laBox(q,-37,-26,74,15,12,{r:7});laGl(q,-13,-22,26,8,3.5,LAG,1);mzEye(q,-26,-17,3,'#ff7a90');mzEye(q,26,-17,3,'#ff7a90')}),x,gy);
  g.fillStyle=LIBC[kd];rr(x-11,gy-20.4,22,4.8,2);g.fill();if(flash&&!RM){glowC(x,gy,22,'#ffffff',.9);glowC(x,gy,14,LIBC[flash.kd],.9)}});
 const t=tf(yardT(SRCm.y0||s))+' t';txt(t,x,p.y-118,10,C.ui,800,'center',3);LOBS.push({x:x-26,y:p.y-125,w:52,h:14});return true};

/* ---------- supply strip: converter, cooling skid, argon store; with nothing standing: glowing charging plates in the floor ---------- */
LK.futSupply=()=>{const a=lv('kull')?1:0,b=lv('o2')?1:0,c=lv('kalk')?1:0,run=F.arc>0||F.bath>.5,k=fpul(1,3);
 lkPut(laS('sp'+a+b+c,600,30,1064,206,q=>{q.fillStyle='#93a0ad';rr(620,175,404,12,6,q);q.fill();q.fillStyle='#4c5966';rr(623,177,398,7,3.5,q);q.fill();
  if(a){laBox(q,666,66,98,102,12,{r:12,rec:1,ac:LAO});q.fillStyle='#e8edf1';rr(668,96,94,62,8,q);q.fill();for(let i=0;i<3;i++){laGl(q,677+i*29,104,18,44,5,['#ffe7a8','#ffb547','#c96a1c'],.8)}}
  if(b){laBox(q,786,62,150,98,12,{r:14,rec:1,ac:LAT});q.fillStyle='#e8edf1';rr(788,92,146,56,8,q);q.fill();for(let i=0;i<3;i++)laFanP(q,816+i*45,120,17)}
  if(c){for(let i=0;i<2;i++)laTank(q,956+i*50,112,19,30,{ac:'#6ab0ff',dome:14})}
  if(!a&&!b&&!c)for(let i=0;i<3;i++){const x=680+i*110;q.fillStyle='rgba(38,52,70,.22)';rr(x+2,94,80,60,14,q);q.fill();q.fillStyle='#fdfefe';rr(x,90,80,60,14,q);q.fill();q.fillStyle='#8d99a6';rr(x+5,95,70,50,11,q);q.fill();const n=q.createLinearGradient(0,95,0,145);n.addColorStop(0,'#2e4654');n.addColorStop(1,'#4d6d7d');q.fillStyle=n;rr(x+7,97,66,46,9,q);q.fill();q.strokeStyle='rgba(126,226,232,.6)';q.lineWidth=2;for(const r of[9,16]){q.beginPath();q.ellipse(x+40,120,r*1.5,r,0,0,TAU);q.stroke()}
   q.fillStyle='#fff';q.beginPath();q.moveTo(x+43,109);q.lineTo(x+34,122);q.lineTo(x+40,122);q.lineTo(x+37,132);q.lineTo(x+47,118);q.lineTo(x+41,118);q.closePath();q.fill()}}),0,0);
 if(!a&&!b&&!c)for(let i=0;i<3;i++)laLit(720+i*110,120,44,30,LAC,run?.2+.3*fpul(i*1.2,2):.14);
 if(!RM&&run){const p=(T*150)%370;g.fillStyle=LAC;rr(626+p,179,26,3,1.5);g.fill()}
 if(b)for(let i=0;i<3;i++)laFan(816+i*45,120,16,run?9:2);if(a)laLamp(g,752,62,2.6,run?LAC:LAT,1);if(b)laLamp(g,926,58,2.6,run?LAC:LAT,1);if(c)laLamp(g,1022,104,2.4,'#3ddc97',k>.4);return true};

/* ---------- control room and desks ---------- */
LK.futDesk=(x,y,lab,on,arm,n)=>{if(!inView(x,y,80))return true;const ns=max(1,n||1),hw=max(19,(ns*SEAT+12)/2),gl=on?(RM?.85:.7+.2*Math.sin(T*3.1+x)):.35;
 lkPut(laS('dk'+hw,-hw-8,-22,hw+8,18,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-hw+1,3,2*hw+4,11,6,q);q.fill();laBox(q,-hw,-7,2*hw,16,7,{r:7,ac:LAT});q.fillStyle='#b9c4ce';rr(-hw+4,-11.5,2*hw-8,8,4,q);q.fill();q.fillStyle='#3d4b57';rr(-hw+5,-10.6,2*hw-10,6,3,q);q.fill()}),x,y);
 for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;g.fillStyle=rgba('#2f8fb5',.35+.3*gl);g.strokeStyle=rgba('#c8f5ff',.6+.4*gl);g.lineWidth=1;rr(sx-8.5,y-10.6,17,6.4,2);g.fill();g.stroke();g.fillStyle=rgba('#eafcff',.85*gl);for(let k=0;k<4;k++){const h=1.4+2.8*(on&&!RM?Math.abs(Math.sin(T*1.7+k*1.3+i)):.5);g.fillRect(sx-6+k*2.6,y-5.2-h,1.6,h)}laLamp(g,sx+6,y-7.4,1.2,on?'#3ddc97':'#9aa7b3',on)}
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-5;g.strokeStyle='#8d99a6';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(ax,y-7);g.lineTo(ax+Math.cos(a)*12,y-7+Math.sin(a)*12);g.stroke();g.lineCap='butt';mzBall(g,ax+Math.cos(a)*12,y-7+Math.sin(a)*12,3.2,MZO)}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34});return true};
LK.futCR=()=>{const b=CRB,W=b.x1-b.x0;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return true;
 lkPut(laS('ro',b.x0-14,b.y0-20,b.x1+18,b.y1+24,q=>{const X=b.x0,Y=b.y0;
  /* a raised round-cornered floor with a soft inlay */q.fillStyle='rgba(38,52,70,.25)';rr(X+3,Y+8,W+4,b.y1-Y+4,18,q);q.fill();q.fillStyle='#a9b5c0';rr(X,Y+4,W,b.y1-Y,18,q);q.fill();const k=q.createLinearGradient(X,Y,b.x1,b.y1);k.addColorStop(0,'#fbfdfe');k.addColorStop(1,'#d9e4eb');q.fillStyle=k;rr(X,Y,W,b.y1-Y,18,q);q.fill();q.strokeStyle='rgba(79,200,235,.6)';q.lineWidth=2;rr(X+9,Y+30,W-18,b.y1-Y-39,12,q);q.stroke();
  q.fillStyle='rgba(120,200,225,.14)';q.beginPath();q.ellipse(X+W/2,Y+96,72,44,0,0,TAU);q.fill();q.strokeStyle='rgba(79,200,235,.35)';q.lineWidth=1.5;for(const r of[44,60]){q.beginPath();q.ellipse(X+W/2,Y+96,r*1.2,r*.74,0,0,TAU);q.stroke()}
  /* the screen wall along the north side */laBox(q,X+2,Y+12,W-4,12,17,{r:9,ac:LAC});laGl(q,X+12,Y+9,W-24,10,4,['#1c4a5e','#17394a','#122b39'],1)}),0,0);
 laLit((b.x0+b.x1)/2,b.y0+36,110,22,LAC,.32);
 const wx=b.x0+12,ww=W-24,hy=b.y0+7;g.strokeStyle='#8ff0ff';g.lineWidth=1.2;g.beginPath();for(let i=0;i<=28;i++){const xx=wx+4+i*(ww-8)/28,yy=hy+9-((i%7===2)?5:(i%7===3)?3:0)-1.3*Math.sin(i*.9+(RM?0:T*2));i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();
 for(let i=0;i<6;i++)laLamp(g,wx+8+i*(ww-16)/5,hy+3.4,1.7,i===1?'#ff9a3a':i===3?'#3ddc97':LAC,RM||Math.sin(T*1.7+i)>-.6);
 if(!RM){g.fillStyle='rgba(220,250,255,.5)';g.fillRect(wx+((T*60)%(ww-3)),hy+2,2,10)}
 const k=F.state==='tapping'?1:0;desk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||k>0,G.ctl==='furnace'?1:null,seatsAt('ovn'));desk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',G.crane==='ose'?1:null);
 if(B_('strang'))desk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 for(const d of ctlDesks())if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(24,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+20)/2);g.strokeStyle=rgba(C.good,.9);g.lineWidth=2.5;rr(d.x-hw,d.y-16,2*hw,44,9);g.stroke()}
 /* low glass panes on the sides and the south */
 lkTall(b.y1+2,[b.x0,b.y1-22,b.x1,b.y1+6],()=>lkPut(laS('rg',b.x0-6,b.y0+20,b.x1+6,b.y1+10,q=>{for(const[x,w]of[[b.x0+8,58],[b.x1-66,58]]){q.fillStyle='rgba(150,215,238,.35)';rr(x,b.y1-18,w,18,4,q);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.beginPath();q.moveTo(x+10,b.y1-18);q.lineTo(x+22,b.y1-18);q.lineTo(x+12,b.y1);q.lineTo(x,b.y1);q.fill();q.fillStyle='#fff';rr(x-2,b.y1-20,w+4,3.4,1.7,q);q.fill();q.fillStyle='#c3cdd6';rr(x-2,b.y1-2,w+4,5,2,q);q.fill()}}),0,0));return true};

/* ---------- shared: pipes, belts, fans, plants laid down ---------- */
LK.futPipe=(q,p,w,col,t,o)=>{o=o||{};const L=(a,b)=>{q.beginPath();p.forEach((c,i)=>i?q.lineTo(c[0]+(a||0),c[1]+(b||0)):q.moveTo(c[0]+(a||0),c[1]+(b||0)));q.stroke()};q.lineJoin='round';q.lineCap=o.cap||'round';w=w+1.5;
 q.strokeStyle='rgba(38,52,70,.2)';q.lineWidth=w;L(4,5);q.strokeStyle='#7b8895';q.lineWidth=w+1.4;L(0,.8);q.strokeStyle=mix(col,'#ffffff',.35);q.lineWidth=w;L();
 if(o.flow){q.strokeStyle=o.flow;q.setLineDash(o.dash||[max(3,w),max(6,w*2.4)]);q.lineDashOffset=RM?0:-(t*(o.speed||28));q.lineWidth=max(1.6,w*.5);L();q.setLineDash([])}
 q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=max(1,w*.24);L(-w*.1,-w*.26);q.lineCap='butt';q.lineJoin='miter';return true};
LK.futBelt=(q,x1,y1,x2,y2,w,t,o)=>{o=o||{};const L=hyp(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),c=Math.cos(a),s=Math.sin(a);
 if(o.trestle)for(let d=18;d<L-10;d+=52){const X=x1+c*d,Y=y1+s*d;q.fillStyle='rgba(38,52,70,.2)';q.fillRect(X+2,Y+18,14,4);q.fillStyle='#8d99a6';q.fillRect(X-7,Y,3,20);q.fillRect(X+4,Y,3,20)}
 q.save();q.translate(x1,y1);q.rotate(a);q.fillStyle='rgba(38,52,70,.16)';q.fillRect(4,-w/2+(Math.abs(c)>.4?9:2),L,w+4);
 q.fillStyle='#8492a0';rr(-2,-w/2-3+(c>.2?4:0),L+4,w+6,5,q);q.fill();q.fillStyle='#f6f8fa';rr(-2,-w/2-4,L+4,w+7,5,q);q.fill();q.fillStyle='#8296a4';rr(0,-w/2-.6,L,w,4,q);q.fill();q.fillStyle='#a9c3d0';rr(0,-w/2+.6,L,w-2,4,q);q.fill();
 const off=RM?0:(t*(o.speed||16))%18;q.fillStyle='rgba(255,255,255,.4)';for(let d=-18+off;d<L-2;d+=18)if(d>0)q.fillRect(d,-w/2+1,2,w-3);
 if(o.items)o.items(q,L,w,t);q.fillStyle='rgba(235,250,255,.42)';rr(0,-w/2+.6,L,w*.34,3,q);q.fill();q.restore();return true};
LK.futFan=(q,x,y,r,t,sp)=>{laFanP(q,x,y,r);const a=RM?.4:t*(sp||6);q.fillStyle='#dfe6ec';for(let i=0;i<5;i++){const b=a+i*TAU/5;q.beginPath();q.moveTo(x,y);q.arc(x,y,r*.88,b,b+.6);q.closePath();q.fill()}q.fillStyle='#9aa7b3';circ(x,y,r*.24,q);q.fill();return true};
/* only the electric smelting furnace still gets the old cover: a ribbed white dust hall */
LK.futVeil=(x0,y0,x1,y1,cx,cy)=>{const w=x1-x0,h=y1-y0;lkPut(laS('ve'+x0+','+y0+','+w+','+h,x0-6,y0-8,x1+10,y1+10,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(x0+4,y0+8,w,h,16,q);q.fill();const f=min(46,h*.3);q.fillStyle=mzLG(q,x0,x1,[MZW[1],MZW[1],MZW[2]]);rr(x0,y0,w,h,16,q);q.fill();const k=q.createLinearGradient(0,y0,0,y1-f);k.addColorStop(0,'#eef2f5');k.addColorStop(.35,'#ffffff');k.addColorStop(1,'#dbe3ea');q.fillStyle=k;rr(x0,y0,w,h-f,16,q);q.fill();
  const n=max(3,Math.round(w/52));q.strokeStyle='rgba(90,108,126,.22)';q.lineWidth=3;for(let i=1;i<n;i++){const a=x0+w*i/n;q.beginPath();q.moveTo(a,y0+3);q.lineTo(a,y1-4);q.stroke();q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=1.4;q.beginPath();q.moveTo(a-2,y0+4);q.lineTo(a-2,y1-f);q.stroke();q.strokeStyle='rgba(90,108,126,.22)';q.lineWidth=3}
  for(let i=0;i<n;i++)laGl(q,x0+w*(i+.5)/n-10,y1-f+12,20,12,4,LAG,1);q.fillStyle='#ffb547';q.fillRect(x0+6,y1-8,w-12,3)}),0,0);laOff(cx,min(cy,y1-min(46,h*.3)-18));return true};
LK.futFrame=()=>{};LK.futPlantsTop=()=>{};/* the new plants stand on their own platforms with their own lamps */
/* the platform a plant stands on, with a low glazed parapet at the back */
function laDeck(q,x0,y0,x1,y1,ac){const w=x1-x0,h=y1-y0;q.fillStyle='rgba(38,52,70,.28)';rr(x0+3,y0+8,w+3,h+3,16,q);q.fill();laBox(q,x0,y0+7,w,h-7,7,{r:16,ac});q.fillStyle='#cfd8e0';rr(x0+7,y0+6,w-14,h-14,11,q);q.fill();const k=q.createLinearGradient(0,y0,0,y1);k.addColorStop(0,'#dfe6ec');k.addColorStop(1,'#eff3f6');q.fillStyle=k;rr(x0+8,y0+7.4,w-16,h-15.4,10,q);q.fill();
 q.strokeStyle='rgba(90,108,126,.14)';q.lineWidth=1;q.beginPath();for(let a=x0+44;a<x1-10;a+=36){q.moveTo(a,y0+8);q.lineTo(a,y1-9)}q.stroke()}

/* ---------- molten oxide electrolysis: a row of glass-fronted cells ---------- */
LK.futMOE=()=>{if(!B_('moe')||mbSt('moe')==='gone')return true;const m=P5G.moe;if(!inView((m.yx0+m.hx1)/2,(m.hy0+m.hy1)/2,460))return true;const run=era()===8,mb=mbOn('moe'),live=run&&!mb?MOE.heat:0,n=nCell(),A=P5.an,flow=run&&MOE.rate>.01,ac='#ffb547',fy=1278,cf=1374,W2=m.hx1-m.hx0;
 lkPut(laS('md',m.yx0-24,m.hy0-20,m.hx1+150,m.hy1+30,q=>{laDeck(q,m.yx0-12,m.hy0-10,m.hx1+12,m.hy1+14,mb?'#c9b48a':ac);
  /* the launder and its outlet to the cars */laBox(q,m.hx0+4,m.tapY-9,P5G.A-14-m.hx0-4,14,6,{r:6});q.fillStyle='#a9c3d0';rr(m.hx0+9,m.tapY-10.5,P5G.A-24-m.hx0,6.4,3,q);q.fill();for(const px of[m.hx1+30,m.hx1+80]){q.fillStyle='#8d99a6';q.fillRect(px-3,m.tapY+4,6,14)}},0,0),0,0);
 if(live>.05)laLit((m.hx0+m.hx0+m.pitch*n)/2,cf+14,m.pitch*n*.62,34,'#ff9a2c',.6*live);
 const box=[m.yx0,m.hy0-10,m.hx1,cf];lkTall(cf+2,box,()=>{
  /* west end: two finned transformers and the rectifier */
  lkPut(laS('mt',m.yx0-8,m.hy0-20,m.yx1+30,m.hy1+20,q=>{for(const yy of[m.hy0+6,m.hy0+84]){q.fillStyle='rgba(38,52,70,.3)';rr(m.yx0+2,yy+52,84,18,8,q);q.fill();laBox(q,m.yx0,yy+22,80,44,24,{r:8,ac});for(let k=0;k<6;k++){q.fillStyle='#a9b6c2';q.fillRect(m.yx0+8+k*11.6,yy+44,6,13);q.fillStyle='#e9eef2';q.fillRect(m.yx0+8+k*11.6,yy+44,2,13)}for(const a of[18,40,62]){q.fillStyle='#8a4f22';q.fillRect(m.yx0+a-3,yy-4,6,14);mzBall(q,m.yx0+a,yy-6,5,MZO)}}
   laBox(q,m.yx0,m.hy1-36,80,34,14,{r:8,ac});laGl(q,m.yx0+8,m.hy1-13,64,8,3,LAG,1);
   /* the busbar into the hall */lkPipe(q,[[m.yx1-6,m.hy0+20],[m.hx0+10,m.hy0+20]],7,'#e39a55')}),0,0);
  laLamps(m.yx0+14,m.hy1-9,6,10.5,2,'#3ddc97',flow);
  /* the cells */
  laHC('mc'+n,m.hx0-4,m.hy0-10,m.hx1+6,cf+14,live,(q,h)=>{lkPipe(q,[[m.hx0+6,m.hy0+20],[m.hx1-6,m.hy0+20]],8,'#e39a55');
   for(let i=0;i<12;i++){const x0=m.hx0+10+m.pitch*i,w=m.pitch-6,cx=x0+w/2;if(i>=n){q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.6;q.setLineDash([5,5]);rr(x0+2,fy-20,w-4,cf-fy+18,8,q);q.stroke();q.setLineDash([]);q.fillStyle='rgba(90,108,126,.35)';q.fillRect(cx-6,fy+26,12,2.4);q.fillRect(cx-1.2,fy+21,2.4,12);continue}
    q.fillStyle='rgba(38,52,70,.35)';rr(x0+1,cf-8,w+5,13,6,q);q.fill();lkPipe(q,[[cx,m.hy0+22],[cx,fy-44]],4,'#e39a55');
    laBox(q,x0,fy-22,w,cf-fy+22,30,{r:9,ac});q.fillStyle='#c6d0d9';rr(x0+5,fy-47,w-10,cf-fy-22+18,6,q);q.fill();
    /* anode heads on the lid */for(const a of[-9,0,9]){q.fillStyle=mzLG(q,cx+a-3.6,cx+a+3.6,MZG);rr(cx+a-3.6,fy-54,7.2,34,3,q);q.fill();q.fillStyle='#e39a55';q.fillRect(cx+a-3.6,fy-40,7.2,4)}
    laBox(q,x0,fy+2,w,cf-fy-2,18,{r:9,ac});laGl(q,x0+5.5,fy+3,w-11,cf-fy-17,7,h?['#ffe9a0','#ff9a2a','#e04c0c']:LAH,h?.86:0);
    for(const a of[-8,0,8]){q.fillStyle=h?'#7a3416':'#6d7b87';q.fillRect(cx+a-2.2,fy+4,4.4,34)}if(h){q.fillStyle='#fff6cf';q.fillRect(x0+5.5,cf-20,w-11,6)}else{q.fillStyle='#8d7a6c';q.fillRect(x0+5.5,cf-20,w-11,6)}}});
  if(flow&&live>.3)for(let i=0;i<n;i++){const chg=A.st==='change'&&A.i===i;if(!chg)laBub(m.hx0+17+m.pitch*i,cf-20,m.pitch-20,44,3,.8,i*7.3,'#fffbe6')}
  for(let i=0;i<n;i++)laLamp(g,m.hx0+10+m.pitch*i+(m.pitch-6)/2,cf-5.4,1.9,mb?'#ffb547':flow?'#3ddc97':LAT,!mb||i%3===0);
  /* the robot that changes the anodes: a light bridge on the cell lids */
  if(!mb){if(flow||FMOE.x==null)FMOE.x=run?A.x:m.hx0+60;const busy=flow&&A.st==='change',lift=busy?Math.sin(PI*clamp(A.t/(4/(1+.4*lv('anode'))),0,1)):0;
   if(lift>.05){g.fillStyle='#8d99a6';rr(FMOE.x-5,fy-60-lift*16,10,44,3);g.fill();g.fillStyle='#ff9a3a';rr(FMOE.x-5,fy-26-lift*16,10,10,3);g.fill()}
   lkPut(laS('mr',-22,-36,26,72,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(-6,4,18,60,6,q);q.fill();laBox(q,-7,-16,14,72,8,{r:6});q.fillStyle=LAC;q.fillRect(-1.2,-18,2.4,58);laBox(q,-15,-4,30,24,12,{r:8,ac:LAO});mzEye(q,0,13.4,3.6,LAC)}),FMOE.x,m.hy0+34)}
  if(mb)laOff((m.hx0+m.hx1)/2,cf-44)});
 if(flow){g.fillStyle='#ff9326';rr(m.hx0+11,m.tapY-9.4,W2-16,4.4,2);g.fill();g.fillStyle='#fff0b8';g.fillRect(m.hx0+14,m.tapY-8.6,W2-22,1.4);if(RJ.tapping){g.fillStyle='#ff9326';rr(m.hx1-8,m.tapY-9.4,P5G.A-20-m.hx1+4,4.4,2);g.fill();g.fillStyle='#fff0b8';g.fillRect(m.hx1-6,m.tapY-8.6,P5G.A-24-m.hx1,1.4)}}
 const o=m.o2;SK.pipe(g,[[m.hx1-10,m.hy0+16],[o.x,m.hy0+16],[o.x,o.y-6]],4,'#cfe4f5',T,{flow:flow?LAC:null,speed:24});SK.pipe(g,[[o.x+14,o.y+4],[o.x+o.r+16,o.y+4],[o.x+o.r+16,ZN.moe.y0+12]],4,'#cfe4f5',T,{flow:flow?LAC:null,speed:24});
 lkTall(o.y+22,[o.x-26,o.y-50,o.x+26,o.y+22],()=>{lkPut(laS('mo2',-30,-60,32,32,q=>{laTank(q,0,12,20,32,{ac:'#5fa9df',dome:18});laGl(q,-5,-12,10,22,4,['#dff6ff','#7cc8f2','#3a86c0'],.75)}),o.x,o.y);laLamp(g,o.x+12,o.y+8,1.8,'#3ddc97',flow)});
 lkPut(laS('mk',-946,1262,-880,1324,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(-938,1308,50,11,5,q);q.fill();laBox(q,-940,1284,46,30,10,{r:8,ac});laFanP(q,-917,1296,9.5)}),0,0);laFan(-917,1296,9,flow?8:0);return true};

/* ---------- hydrogen plasma reactor: a violet sun in a glass drum ---------- */
LK.futPLS=()=>{if(!B_('pls')||mbSt('pls')==='gone')return true;const q0=P5G.pls;if(!inView(-1220,1760,460))return true;const run=era()===9,mb=mbOn('pls'),live=run&&!mb?PLS.heat:0,on=run&&PLS.rate>.01,hk=clamp(PLS.rate/max(.01,plsCap()),0,1),ac=mb?'#c9b48a':'#b987f5',R=q0.R,s=q0.silo,c=q0.cond,st=q0.stack,ff=clamp(S.p5.fines/finesCap(),0,1),by=R.y+34,pk=on?live:0;
 SK.pipe(g,[[-1600,1604],[-1600,1640],[-1300,1640],[-1300,R.y+20],[R.x-66,R.y+20]],4.5,'#cfd8e3',T,{flow:on?LAC:null,speed:26});SK.pipe(g,[[c.x0+20,c.y0+20],[c.x0+20,1614],[-1607,1614],[-1607,1580]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:22});
 SK.pipe(g,[[s.x+s.r-4,s.y+14],[R.x-R.r+16,s.y+14],[R.x-R.r+16,R.y+4]],5.5,'#d9cfc8',T,{flow:on?'#c98a6c':null,speed:30});
 lkPut(laS('pt'+ac,R.x+30,q0.tapY-18,P5G.A-4,q0.tapY+24,q=>{laBox(q,R.x+R.r-20,q0.tapY-8,P5G.A-12-(R.x+R.r-20),14,6,{r:6});q.fillStyle='#a9c3d0';rr(R.x+R.r-10,q0.tapY-9.4,P5G.A-22-(R.x+R.r-10),6.4,3,q);q.fill();for(const px of[R.x+R.r+70,R.x+R.r+190]){q.fillStyle='#8d99a6';q.fillRect(px,q0.tapY+5,6,13)}}),0,0);
 if(on&&RJ.tapping){g.fillStyle='#ff9326';rr(R.x+R.r-8,q0.tapY-8.4,P5G.A-26-(R.x+R.r-8),4.4,2);g.fill();g.fillStyle='#fff0b8';g.fillRect(R.x+R.r-4,q0.tapY-7.6,P5G.A-34-(R.x+R.r-4),1.4)}
 /* the ore-fines silo */
 lkTall(s.y+34,[s.x-34,s.y-72,s.x+34,s.y+34],()=>{lkPut(laS('ps'+ac,-46,-96,48,44,q=>{laTank(q,0,22,32,58,{ac,dome:22});laGl(q,-8,-28,16,44,6,LAH,0)}),s.x,s.y);const h=44*ff;g.fillStyle='#b5765a';rr(s.x-8,s.y+16-h,16,h,min(6,h/2));g.fill();g.fillStyle='rgba(255,220,200,.5)';g.fillRect(s.x-5,s.y+17-h,2.4,max(0,h-6))});
 /* the condenser: two big fans and a slim vapour stack */
 lkTall(c.y1+2,[c.x0,1560,c.x1,c.y1],()=>{lkPut(laS('pc'+ac,c.x0-10,1552,c.x1+14,c.y1+16,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(c.x0+2,c.y1-10,c.x1-c.x0+4,18,8,q);q.fill();mzCyl(q,st.x,st.y+22,11,62,MZC,.36);mzBand(q,st.x,st.y-26,11.5,6,ac,.36);q.fillStyle='#5d4a40';q.beginPath();q.ellipse(st.x,st.y-40,8.4,3,0,0,TAU);q.fill();laBox(q,c.x0,c.y0+22,c.x1-c.x0,c.y1-c.y0-22,22,{r:12,ac,rec:1});laFanP(q,c.x0+30,c.y1-28,15);laFanP(q,c.x0+79,c.y1-28,15)}),0,0);laFan(c.x0+30,c.y1-28,14.5,on?9:0);laFan(c.x0+79,c.y1-28,14.5,on?-9:0);
  const sk=on?.35+.6*hk:.1;mzSmoke(st.x,st.y-44,7,64,9,.3,.6*sk,3)});
 laLit(R.x,by+26,R.r*1.7,46,'#b27bff',.62*pk);
 /* the reactor */
 lkTall(by+34,[R.x-R.r,R.y-116,R.x+R.r,by+34],()=>{lkPut(laS('pb'+ac,-100,-134,104,84,q=>{q.fillStyle='rgba(38,52,70,.42)';q.beginPath();q.ellipse(2,42,88,33,0,0,TAU);q.fill();mzCyl(q,0,36,82,20,MZW,.37);mzBand(q,0,28,82.6,4,ac,.37);
    for(let i=-3;i<=3;i++){const a=i*.36,X=Math.sin(a)*76,Y=22+Math.cos(a)*28;laGl(q,X-6,Y-4,12,7,2.6,LAG,1)}
    mzCyl(q,0,16,68,10,MZG,.37);q.fillStyle='#2d2440';q.beginPath();q.ellipse(0,6,60,22,0,0,TAU);q.fill();
    /* the glass drum's dark inside */const k=q.createLinearGradient(-60,0,60,0);k.addColorStop(0,'#6f6a92');k.addColorStop(.4,'#4c456d');k.addColorStop(1,'#2c2745');q.fillStyle=k;q.beginPath();q.ellipse(0,6,60,22,0,0,PI);q.lineTo(-60,-66);q.ellipse(0,-66,60,22,0,PI,TAU);q.closePath();q.fill()}),R.x,R.y);
  const px=R.x,py=R.y-26;if(pk>.05){const fl=RM?.95:.88+.12*Math.sin(T*13),ga=g.globalAlpha;g.save();g.beginPath();g.rect(px-60,R.y-88,120,116);g.clip();g.globalAlpha=ga*pk;g.drawImage(glowSpr('#c08bff'),px-92,py-84,184,168);g.drawImage(glowSpr('#e6d0ff'),px-54*fl,py-50*fl,108*fl,100*fl);g.drawImage(glowSpr('#ffffff'),px-30*fl,py-28*fl,60*fl,56*fl);g.fillStyle='#fff';circ(px,py,12*fl);g.fill();g.globalAlpha=ga;
    /* glowing dust that circles the core */if(!RM)for(let i=0;i<14;i++){const a=T*(.9+hsh(i)*.7)+i*2.4,d=26+hsh(i*3)*26;g.fillStyle=`rgba(244,230,255,${(.35+.5*hsh(i*7))*pk})`;circ(px+Math.cos(a)*d,py+(hsh(i*5)-.5)*70+Math.sin(a)*8,1.3+hsh(i*9)*1.3);g.fill()}g.restore()}
  else if(live>.05){laLit(px,R.y+6,46,17,'#ff8a3a',.8*live)}
  /* the torches: from the head ring in to the core */
  const nt=nTorch();for(let i=0;i<nt;i++){const a=-PI/2+(i+.5)*TAU/nt,sx=px+Math.cos(a)*50,sy=R.y-66+Math.sin(a)*17,tx=lerp(sx,px,.42),ty=lerp(sy+10,py-6,.5);if(pk>.1){g.strokeStyle=`rgba(214,176,255,${.55*pk})`;g.lineWidth=5;g.beginPath();g.moveTo(tx,ty);g.lineTo(px,py);g.stroke();g.strokeStyle=`rgba(255,255,255,${.9*pk})`;g.lineWidth=1.8;g.stroke()}
   g.lineCap='round';g.strokeStyle='#8a97a4';g.lineWidth=7;g.beginPath();g.moveTo(sx,sy);g.lineTo(tx,ty);g.stroke();g.strokeStyle='#eef2f5';g.lineWidth=4.6;g.stroke();g.lineCap='butt';mzBall(g,tx,ty,3.4,pk>.1?['#fff','#d9b4ff','#7a4bd6']:MZG)}
  lkPut(laS('pg'+ac,-72,-136,72,44,q=>{/* the glass in front, the white head */const k=q.createLinearGradient(-60,0,60,0);k.addColorStop(0,'rgba(255,255,255,.42)');k.addColorStop(.18,'rgba(225,235,255,.16)');k.addColorStop(.7,'rgba(180,190,235,.06)');k.addColorStop(1,'rgba(120,120,190,.34)');q.fillStyle=k;q.beginPath();q.ellipse(0,6,61,22.4,0,0,PI);q.lineTo(-61,-66);q.ellipse(0,-66,61,22.4,0,PI,TAU);q.closePath();q.fill();
    q.fillStyle='rgba(255,255,255,.38)';rr(-46,-50,7,58,3.5,q);q.fill();q.fillStyle='rgba(255,255,255,.22)';rr(-34,-46,3.4,62,1.7,q);q.fill();for(const a of[-60,-21,21,60]){const Y=Math.sqrt(max(0,1-a*a/3721))*22.4;q.fillStyle=mzLG(q,a-3,a+3,MZW);q.fillRect(a-2.6,-66+Y,5.2,72)}
    mzBand(q,0,10,62,7,mzLG(q,-62,62,MZW),.37);mzCyl(q,0,-60,65,13,MZW,.37);mzBand(q,0,-63,65.4,3.4,ac,.37);mzDome(q,0,-74,56,34,MZW,1);mzCyl(q,0,-104,13,9,MZW,.38);q.fillStyle=ac;q.beginPath();q.ellipse(0,-113,8,3,0,0,TAU);q.fill();for(const a of[-1,0,1])mzEye(q,a*28,-80+Math.abs(a)*-2,4.6,'#e9d6ff')}),R.x,R.y);
  laLamps(px-30,by+20,7,10,2,mb?'#ffb547':'#d9b4ff',on||mb);if(mb)laOff(R.x,R.y-14)});return true};

/* ---------- electrowinning: three rows of teal glass baths ---------- */
const LAEW={r:-1,k:0};
/* the crews of the plants that are laid down stay at their posts: their desks stay too, with dark screens (they sat on chairs in the open) */
{const p0=LK.drawDesks;LK.drawDesks=()=>{p0?p0():lkOld('drawDesks',drawDesks);if(!FUT())return;for(const r2 of['dri','esf','moe','pls']){if(stOn(r2))continue;const p=postOf(r2);if(p&&inView(p.x,p.y,80)&&helpers.some(h=>h.r===r2&&!h.agv&&h.state==='post'&&!inCab(h)))desk(p.x,p.y,t_('PULT'),false,null,seatsAt(r2))}}}
LK.futEW=()=>{if(!B_('ew'))return true;const w=P5G.ew;if(!inView(-1220,2160,460))return true;const run=era()>=10,live=run?EW.heat:0,hvOn=run&&EW.harv>.01,n=nTankE(),cf=clamp(S.p5.cath/max(1,cathCap()),0,1),hv=P5.hv,W2=w.hx1-w.hx0,tw=(W2-50)/4,th=58,ac='#5cc8e8',l=w.leach,r=w.rect,cq=Math.round(cf*4);
 lkPut(laS('ed',r.x0-24,w.hy0-24,w.hx1+24,w.hy1+30,q=>{laDeck(q,w.hx0-12,w.hy0-10,w.hx1+12,w.hy1+14,ac);q.strokeStyle='#7b8895';q.lineWidth=8;q.beginPath();q.moveTo(r.x1-4,r.y0+44);q.lineTo(w.hx0,r.y0+44);q.stroke();q.strokeStyle='#e39a55';q.lineWidth=5.4;q.beginPath();q.moveTo(r.x1-4,r.y0+43);q.lineTo(w.hx0,r.y0+43);q.stroke()}),0,0);
 SK.pipe(g,[[l.x+l.r-6,l.y+6],[w.hx0+6,l.y+6]],5,'#8fdcd3',T,{flow:live>.1?'#ffffff':null,speed:20});
 lkTall(l.y+36,[l.x-l.r,l.y-28,l.x+l.r,l.y+36],()=>{laHC('el',-52,-40,54,48,live,(q,h)=>{laTank(q,0,20,38,30,{ac:'#38cfc0'});q.fillStyle='#8d99a6';q.beginPath();q.ellipse(0,-10,33,11.6,0,0,TAU);q.fill();const k=q.createLinearGradient(-33,-20,33,0);k.addColorStop(0,h?'#c9fff4':'#cfe5e6');k.addColorStop(1,h?'#2bb5ab':'#8fb5b6');q.fillStyle=k;q.beginPath();q.ellipse(0,-8.6,31,10.4,0,0,TAU);q.fill();laGl(q,-13,5,26,15,5,LAL,h?1:0)},l.x,l.y);
  const a=RM?0:T*2*(EW.rate>.01?live:0);g.save();g.translate(l.x,l.y-9);g.scale(1,.34);g.rotate(a);g.fillStyle='#f6f8fa';rr(-24,-3,48,6,3);g.fill();rr(-3,-24,6,48,3);g.fill();g.restore();mzBall(g,l.x,l.y-12,5,MZG);if(live>.3)laBub(l.x-10,l.y+18,20,11,3,.6,2,'#ffffff')});
 lkTall(r.y1+2,[r.x0,r.y0-14,r.x1,r.y1],()=>{lkPut(laS('er',r.x0-8,r.y0-24,r.x1+14,r.y1+14,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(r.x0+2,r.y1-9,r.x1-r.x0+5,16,7,q);q.fill();laBox(q,r.x0,r.y0+18,r.x1-r.x0,r.y1-r.y0-18,28,{r:11,ac,rec:1});for(let i=0;i<4;i++)laGl(q,r.x0+10+i*20.4,r.y1-39,14,23,4,LAG,1)}),0,0);for(let i=0;i<4;i++){const k=EW.rate>.01&&live>.1?(RM?.7:.55+.4*Math.sin(T*(2+i*.4)+i*2)):.12;g.fillStyle=rgba('#7fe8dc',.95);g.fillRect(r.x0+12+i*20.4,r.y1-18-18*k,10,18*k)}laLamps(r.x0+14,r.y1-6,6,12.6,2,'#3ddc97',EW.rate>.01&&live>.1)});
 /* the baths: open on top with the plates hanging in, a glass front that shows them in the teal liquid */
 for(let row=0;row<3;row++){const nr=clamp(n-row*4,0,4),y0=w.hy0+16+row*(th+18),fb=y0+th;if(live>.05&&nr)laLit(w.hx0+14+nr*(tw+8)/2,fb+8,nr*(tw+8)*.56,18,'#3fd8c8',.5*live);
  lkTall(fb+1,[w.hx0,y0-12,w.hx1,fb],()=>{laHC('ew'+nr+cq,-4,-14,W2,th+12,live,(q,h)=>{for(let i=0;i<4;i++){const x=14+i*(tw+8);if(i>=nr){q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.6;q.setLineDash([5,5]);rr(x+1,3,tw-2,th-6,9,q);q.stroke();q.setLineDash([]);continue}
     q.fillStyle='rgba(38,52,70,.32)';rr(x+2,th-6,tw+4,12,6,q);q.fill();laBox(q,x,5,tw,th-5,10,{r:9,ac:'#38cfc0'});q.fillStyle='#7f8d9a';rr(x+5,0,tw-10,16,5,q);q.fill();const k=q.createLinearGradient(x,0,x+tw,0);k.addColorStop(0,h?'#c4fff3':'#c3dcde');k.addColorStop(1,h?'#37bfb4':'#8fb1b4');q.fillStyle=k;rr(x+6.5,1.6,tw-13,13,4,q);q.fill();
     laGl(q,x+7,26,tw-14,19,5,h?LAL:['#b9d6d8','#8fb7ba','#6a9296'],.92);for(let p=0;p<9;p++){const X=x+13+p*(tw-26)/8,W3=p%2?2.4:2.4+cq*.8;q.fillStyle=p%2?'#4b6a78':h?'#f4fffd':'#dbe5ea';q.fillRect(X-W3/2,27.5,W3,14.5);q.fillStyle='rgba(38,52,70,.35)';q.fillRect(X-W3/2-.6,-4,W3+1.8,12);q.fillStyle=p%2?'#e39a55':'#ffffff';rr(X-W3/2-.8,-6,W3+1.6,12,1.4,q);q.fill()}}},w.hx0,y0);
   if(EW.rate>.01&&live>.3)for(let i=0;i<nr;i++)laBub(w.hx0+24+i*(tw+8),fb-15,tw-20,17,3,.7,i*5.1+row,'#ffffff');for(let i=0;i<nr;i++)laLamp(g,w.hx0+14+i*(tw+8)+tw-9,fb-5,1.8,EW.rate>.01?'#3ddc97':LAT,1);})}
 /* the harvest robot: a white bridge over the row it works on, the trolley pulls the plates. Between two pulls it drives on to the next row and
    the next tank (bridge and trolley used to jump there), and only to rows that have tanks */
 {if(hv.row!==LAEW.r){LAEW.r=hv.row;LAEW.k++}const rows=max(1,Math.ceil(n/4)),D=2.4/(1+.15*lv('harv')),at=k=>{const r2=k%rows,nr=clamp(n-r2*4,1,4);return[r2,w.hx0+14+(k*3%nr+.3+.4*hsh(k*1.7))*(tw+8)]},[r0,xa]=at(LAEW.k),[r1,xb]=at(LAEW.k+1),u=run?ease(clamp((hv.t-.62)/max(.1,D-.66),0,1)):0,busy=hvOn&&hv.t<.6,gy=w.hy0+16+lerp(r0,r1,u)*(th+18)-4,gx=run?lerp(xa,xb,u):w.hx0+60,up=busy?(RM?8:4+8*Math.sin(PI*hv.t/.6)):0;
  lkTall(w.hy0+16+(rows-1)*(th+18)+th+3,[w.hx0,gy-26,w.hx1,gy+16],()=>{
    if(busy)for(let k=0;k<4;k++){g.fillStyle='rgba(38,52,70,.35)';g.fillRect(gx-10+k*6,gy-6-up,4,26);g.fillStyle='#fbfdfe';g.fillRect(gx-11+k*6,gy-7-up,4,26);g.fillStyle='#c3cdd6';g.fillRect(gx-8+k*6,gy-7-up,1,26)}
    lkPut(laS('eb'+W2,-4,-26,W2+4,16,q=>{for(const a of[2,W2-16])laBox(q,a,-4,14,14,12,{r:4});q.fillStyle='#8d99a6';rr(2,-14,W2-4,8,4,q);q.fill();q.fillStyle='#fafbfc';rr(2,-18,W2-4,8,4,q);q.fill();q.fillStyle=LAC;q.fillRect(12,-14.6,W2-24,1.6)}),w.hx0,gy);
    lkPut(laS('et',-20,-34,22,10,q=>{laBox(q,-16,-12,32,14,12,{r:7,ac:LAO});mzEye(q,0,-6,3.6,LAC)}),gx,gy-4)})}
 /* the plate stacker and its belt to the cars */
 const sk=w.stack,sf=clamp(S.rj.hearth/hearthCap(),0,1),ns=Math.round(sf*12);futBelt(g,sk.x+22,w.fill,P5G.A-20,w.fill,12,T,{speed:RJ.tapping?40:0,items:(g2,L,w3,tt)=>{if(!RJ.tapping)return;for(let i=0;i<3;i++){const p=((RM?i/3:tt*.6+i/3)%1)*L;g2.fillStyle='#8d99a6';g2.fillRect(p-6,-3,12,7);g2.fillStyle='#fafcfd';g2.fillRect(p-6,-5,12,6)}}});
 lkTall(sk.y+30,[sk.x-26,sk.y-30,sk.x+26,sk.y+30],()=>{lkPut(laS('es',-34,-44,36,42,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(-24,20,54,14,7,q);q.fill();laBox(q,-26,-14,52,44,7,{r:9,ac});q.fillStyle='#8d99a6';for(const a of[-24,20]){rr(a,-32,4,50,2,q);q.fill()}q.fillStyle='#c6d0d9';rr(-20,-17,40,34,5,q);q.fill()}),sk.x,sk.y);
  for(let i=0;i<ns;i++){const y=sk.y+10-i*3.2;g.fillStyle='#8896a3';rr(sk.x-17,y-9,34,14,2);g.fill();g.fillStyle=i%2?'#f6f9fb':'#dfe6ec';rr(sk.x-17,y-11.4,34,14,2);g.fill()}});return true};

/* ---------- hydrogen direct reduction (it still stands, and runs again for the plasma reactor) ---------- */
LK.futDRI=()=>{if(!B_('h2')||mbSt('dri')==='gone')return true;const P_=P4G,D=S.dri,on=DRI.rate>.01,run=DRI.heat,hr=DRI.h2run,mb=mbOn('dri'),ac=mb?'#c9b48a':'#46cfae',h=P_.hall,n=min(27,4+lv('elyz')),W2=h.x1-h.x0;
 if(inView(-1430,400,240)){const y=P_.rail,k=clamp(D.pel/pelCap(),0,1),p=P_.pile;
  /* the pellet heap in its ring wall */
  lkPut(laS('dw',p.x-132,p.y-84,p.x+138,p.y+88,q=>{q.fillStyle='rgba(38,52,70,.25)';q.beginPath();q.ellipse(p.x+3,p.y+8,128,74,0,0,TAU);q.fill();q.fillStyle='#8f9ca8';q.beginPath();q.ellipse(p.x,p.y+6,126,72,0,0,TAU);q.fill();q.fillStyle='#f8fafb';q.beginPath();q.ellipse(p.x,p.y,126,72,0,0,TAU);q.fill();q.fillStyle='#aab6c1';q.beginPath();q.ellipse(p.x,p.y,118,66,0,0,TAU);q.fill();q.fillStyle='#d3dbe2';q.beginPath();q.ellipse(p.x,p.y+4,116,62,0,0,TAU);q.fill();q.strokeStyle='#46cfae';q.lineWidth=2;q.beginPath();q.ellipse(p.x,p.y+3,126,72,0,.15,PI-.15);q.stroke()}),0,0);
  if(k>.01){const kk=Math.max(1,Math.round(k*10));lkPut(laS('dp'+kk,-126,-90,126,66,q=>{const f=kk/10,rx=24+82*Math.sqrt(f),ry=rx*.5,H=16+34*f;q.fillStyle='rgba(60,30,22,.4)';q.beginPath();q.ellipse(6,8,rx+2,ry,0,0,TAU);q.fill();const c=q.createLinearGradient(-rx,0,rx,0);c.addColorStop(0,'#c98268');c.addColorStop(.35,'#a65c46');c.addColorStop(1,'#582c22');q.fillStyle=c;q.beginPath();q.moveTo(-rx,4);q.quadraticCurveTo(-rx*.42,-H*.7,0,-H);q.quadraticCurveTo(rx*.42,-H*.7,rx,4);q.quadraticCurveTo(rx*.6,ry+4,0,ry+4);q.quadraticCurveTo(-rx*.6,ry+4,-rx,4);q.fill();
    for(let i=0;i<150;i++){const a=hsh(i*1.3)*2-1,b=hsh(i*2.7),X=a*rx*.94*(1-b*.75),Y=ry*Math.sqrt(1-a*a)*(1-b)-H*.96*b+4*(1-b),lt=clamp(.55-a*.5,0,1);mzBall(q,X,Y,2.5+hsh(i)*1.3,[mix('#a8614b','#e7ab92',lt),mix('#6d382a','#b56a52',lt),'#54291f'])}}),p.x,p.y)}
  /* self-driving pellet wagons: the plant is laid down in the future, so they stand empty (the train's clock had stopped, and one could hang in the air, half tipped, with pellets falling for ever) */
  for(let i=0;i<4;i++)lkPut(laS('dv',-46,-34,48,26,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-35,8,76,12,6,q);q.fill();for(const a of[-24,24]){q.fillStyle='#27313b';circ(a,13,6,q);q.fill();q.fillStyle='#a9b6c2';circ(a,13,2.6,q);q.fill()}laBox(q,-37,-12,74,24,9,{r:9,ac:'#46cfae'});q.fillStyle='#56636f';rr(-31,-17.6,62,16,5,q);q.fill()}),REW.x(i),y);
  lkPut(laS('dl',-1300,y-34,-1220,y+26,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-1287,y+10,64,11,6,q);q.fill();for(const a of[-1276,-1242]){q.fillStyle='#27313b';circ(a,y+15,6,q);q.fill();q.fillStyle='#a9b6c2';circ(a,y+15,2.6,q);q.fill()}laBox(q,-1290,y-14,62,28,12,{r:11,ac:LAO});laGl(q,-1256,y+1.4,21,7,3,['#dff6ff','#8fd0ee','#4a93bd'],1)}),0,0);
  const bk=clamp(DRI.rate/max(.01,shaftCap()),0,1);futBelt(g,P_.belt[0][0],P_.belt[0][1],P_.belt[1][0],P_.belt[1][1],12,T,{trestle:true,speed:12+40*bk,items:(g2,L,w2,tt)=>{if(bk<.02)return;const nn=floor(L/12);for(let i=0;i<nn;i++){const q=((RM?i/nn:tt*.1*(.5+bk)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#c9826a':'#9a5644';circ(q,(hsh(i)-.5)*w2*.5,2.6,g2);g2.fill()}}});
  lkPut(laS('df',-1318,376,-1262,432,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(-1304,412,38,12,6,q);q.fill();laBox(q,-1306,396,34,24,12,{r:8,ac:'#46cfae'});mzEye(q,-1289,407,4,LAC)}),0,0)}
 /* the electrolyser hall: rows of glass stacks with rising bubbles */
 if(inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,240)){lkPut(laS('dd'+mb,h.x0-20,h.y0-20,h.x1+24,h.y1+26,q=>laDeck(q,h.x0-6,h.y0-6,h.x1+6,h.y1+10,ac)),0,0);
  for(let r=0;r<3;r++){const y=h.y0+34+r*58,nr=clamp(n-r*9,0,9);if(!nr&&r)lkPut(laS('dz',0,-20,W2,40,q=>{q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.4;q.setLineDash([4,4]);for(let c=0;c<9;c++){rr(21+c*34,-10,26,36,6,q);q.stroke()}}),h.x0,y);
   if(!nr)continue;lkTall(y+30,[h.x0+16,y-22,h.x0+22+nr*34,y+28],()=>{laHC('dh'+nr,0,-28,W2,42,hr>.05&&!mb?1:0,(q,hh)=>{for(let c=0;c<9;c++){const x=20+c*34;if(c>=nr){q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.4;q.setLineDash([4,4]);rr(x+1,-10,26,36,6,q);q.stroke();q.setLineDash([]);continue}q.fillStyle='rgba(38,52,70,.3)';rr(x+1,20,32,11,5,q);q.fill();laBox(q,x,-6,28,34,14,{r:7,ac:'#46cfae'});q.fillStyle='#8d99a6';rr(x+9,-17,10,5,2,q);q.fill();laGl(q,x+5,4-3,18,17,4,hh?['#e2fff8','#7fe8d2','#2f9f97']:LAG,hh?.9:1);q.fillStyle='rgba(30,70,80,.35)';for(let a=1;a<4;a++)q.fillRect(x+5+a*4.5,1,1.2,17)}},h.x0,y);if(hr>.05&&!mb)for(let c=0;c<nr;c++)laBub(h.x0+27+c*34,y+17,14,14,2,.8,c+r*9,'#ffffff')})}}
 SK.pipe(g,[[h.x1+6,140],[-1208,140],[-1208,236],[-1150,236],[-976,236]],4.5,'#cfd8e3',T,{flow:hr>.05?LAC:null,speed:24});
 if(inView(-1170,170,130)){const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1);for(const t of P_.tank.slice(0,nTank()))lkTall(t.y+28,[t.x-30,t.y-38,t.x+30,t.y+26],()=>{lkPut(laS('dt',-44,-48,46,42,q=>{q.fillStyle='rgba(38,52,70,.35)';q.beginPath();q.ellipse(3,24,28,9,0,0,TAU);q.fill();for(const a of[-18,0,18]){q.fillStyle='#8d99a6';q.fillRect(a-2,6,4.4,19)}mzBall(q,0,-5,30,MZW);q.strokeStyle='#5fa9df';q.lineWidth=4;q.beginPath();q.ellipse(0,-5,30,9,0,.08,PI-.08);q.stroke();q.fillStyle='#dfe6ec';rr(-6,-39,12,6,2,q);q.fill();q.font='800 13px '+FONT;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#3f6f97';q.fillText('H₂',0,-13)}),t.x,t.y);g.fillStyle='#33424f';rr(t.x-16,t.y+10,32,5,2.5);g.fill();g.fillStyle=LAC;if(fk>.04){rr(t.x-15,t.y+11,30*fk,3,1.5);g.fill()}});
  if(lv('h2st')>=3){const c=P_.cav;lkPut(laS('dc',c.x-8,c.y-8,c.x+c.w+10,c.y+c.h+12,q=>{q.fillStyle='rgba(255,255,255,.7)';rr(c.x,c.y,c.w,c.h,14,q);q.fill();q.setLineDash([6,5]);q.strokeStyle=LAC;q.lineWidth=2;rr(c.x,c.y,c.w,c.h,14,q);q.stroke();q.setLineDash([]);mzCyl(q,c.x+c.w-17,c.y+c.h/2+6,10,10,MZW,.4);q.fillStyle='#33424f';rr(c.x+9,c.y+c.h/2-4,c.w-42,8,4,q);q.fill()}),0,0);g.fillStyle=LAC;rr(c.x+10,c.y+c.h/2-3,max(4,(c.w-44)*fk),6,3);g.fill()}}
 /* the shaft furnace: a tall white tower with a glass belly where the pellets glow */
 const s=P_.shaft,st=P_.stack,b=P_.bin;
 if(inView(st.x,st.y-40,130))lkTall(st.y+14,[st.x-12,st.y-66,st.x+12,st.y+14],()=>{lkPut(laS('dk2',-26,-78,28,26,q=>{q.fillStyle='rgba(38,52,70,.4)';q.beginPath();q.ellipse(2,12,16,6,0,0,TAU);q.fill();mzCyl(q,0,10,12,70,MZC,.36);mzBand(q,0,-44,12.5,7,'#46cfae',.36);mzBand(q,0,-34,12.5,3,'#46cfae',.36);q.fillStyle='#5d4a40';q.beginPath();q.ellipse(0,-60,9,3.2,0,0,TAU);q.fill()}),st.x,st.y);mzSmoke(st.x,st.y-64,8,80,11,.28,on?.6:.06,7)});
 if(inView(s.x,s.y,170)){laLit(s.x,s.y+44,90,28,'#ff9a4a',.4*run);SK.pipe(g,[[s.x+40,s.y-30],[st.x-14,s.y-30],[st.x-14,st.y+12]],6,'#d5dde4',T);SK.pipe(g,[[s.x-30,s.y+34],[b.x+24,b.y-6]],8,'#d5dde4',T,{flow:on?'#d98a62':null,speed:18});
  lkTall(s.y+44,[s.x-50,s.y-140,s.x+50,s.y+40],()=>{laHC('ds'+ac,-66,-168,68,60,mb?0:clamp(run,0,1),(q,hh)=>{q.fillStyle='rgba(38,52,70,.42)';q.beginPath();q.ellipse(3,28,58,22,0,0,TAU);q.fill();mzCyl(q,0,24,54,16,MZW,.37);mzBand(q,0,17,54.5,3.6,ac,.37);
    /* four legs and the discharge cone */lkCone(q,0,10,22,42,34/OK*.62*1.6,'#cfd8e0',{k:.36});for(const a of[-44,44]){q.fillStyle=mzLG(q,a-4,a+4,MZW);q.fillRect(a-4,-34,8,54)}
    mzCyl(q,0,-20,47,58,MZW,.36);mzBand(q,0,-24,47.5,4,ac,.36);mzBand(q,0,-68,47.5,4,ac,.36);
    laGl(q,-27,-49,54,31,9,LAH,hh?1:0);for(let i=0;i<34;i++){const X=-24+(i%9)*6+(floor(i/9)%2)*3,Y=-22-floor(i/9)*7;if(Y<-46)continue;mzBall(q,X,Y,3.3,hh?['#fff3c8','#ff9a3a','#c23a0c']:['#c99a88','#8a5646','#55342a'])}
    lkCone(q,0,-78,44,24,34,'#e6ebf0',{k:.36});mzCyl(q,0,-99,25,14,MZW,.36);mzBand(q,0,-101,25.4,3,ac,.36);mzDome(q,0,-113,21,16,MZW,1);mzEye(q,-9,-106,3.6);mzEye(q,9,-106,3.6);lkRail(q,-46,-68,46,-68,0,'#8d99a6')},s.x,s.y);laLamps(s.x-25,s.y+34,6,10,2,mb?'#ffb547':'#46cfae',on||mb)})}
 if(inView(b.x,b.y,100)){const fk=clamp(D.bin/binCap(),0,1);lkTall(b.y+26,[b.x-28,b.y-52,b.x+28,b.y+26],()=>{lkPut(laS('dn'+ac,-42,-66,42,38,q=>{laTank(q,0,16,27,44,{ac,dome:18});laGl(q,-7,-20,14,34,5,LAH,0)}),b.x,b.y);const hh=34*fk;g.fillStyle='#e08a5c';rr(b.x-7,b.y+14-hh,14,hh,min(5,hh/2));g.fill()})}
 if(B_('pls')&&mbSt('pls')!=='gone'){const on9=era()===9&&PLS.rate>.01;SK.pipe(g,[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],4.5,'#cfd8e3',T,{flow:on9?LAC:null,speed:26});SK.pipe(g,[[-1607,1580],[-1607,284],[-1596,284],[-1596,262]],4,'#8fc0ea',T,{flow:on9?'#ffffff':null,speed:22})}
 if(mb)lkTall(h.y1+12,null,()=>laOff((h.x0+h.x1)/2,h.y1-22));return true};

/* ---------- transfer cars: they never turn round, they show their side or their end ---------- */
LK.futP5Cars=()=>{const pl=era()>=10;for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),[x,y,a]=tlPt(t.x,onA);if(!inView(x,y,100))continue;const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring,mv=t.st==='go'||t.st==='back',vert=Math.abs(Math.sin(a))>.5,hw=vert?18:56,d=vert?96:28;
  lkPut(laS('tv'+vert,-hw-8,-d/2-26,hw+12,d/2+26,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-hw+2,d/2-6,2*hw+5,16,8,q);q.fill();q.fillStyle='#27313b';for(const b of vert?[-13,13]:[-42,-24,24,42]){circ(b,d/2+5,5.4,q);q.fill();q.fillStyle='#a9b6c2';circ(b,d/2+5,2.2,q);q.fill();q.fillStyle='#27313b'}laBox(q,-hw,-d/2,2*hw,d,9,{r:vert?12:13,ac:LAO});q.fillStyle='#c3cdd6';rr(-hw+7,-d/2-4,2*hw-14,d-10,7,q);q.fill();q.fillStyle='#dfe6ec';rr(-hw+7,-d/2-2.6,2*hw-14,d-11.4,7,q);q.fill()}),x,y);
  for(const s of[-1,1]){g.fillStyle=mv?(s>0?LAC:'#ff6a4a'):LAT;if(vert)rr(x-10,y+(s>0?d/2-5:-d/2-7),20,3,1.5);else rr(x+s*(hw-5)-1.5,y-10,3,14,1.5);g.fill()}
  if(pl){const n2=Math.round(k*8);for(let s2=0;s2<2;s2++){const ox=vert?0:s2?24:-24,oy=vert?(s2?18:-26):-4;for(let i=0;i<n2;i++){g.fillStyle='#8492a0';rr(x+ox-(vert?13:20),y+oy-i*2.6-8,vert?26:40,20,2);g.fill();g.fillStyle=i%2?'#f4f7f9':'#dde4ea';rr(x+ox-(vert?13:20),y+oy-i*2.6-10.4,vert?26:40,20,2);g.fill()}if(n2){g.fillStyle=LAO;g.fillRect(x+ox-1.5,y+oy-n2*2.6-7.8,3,20+n2*2.6-2)}}}
  else futLadleSK(g,x,y-4,24,T,{fill:k,eye:k>.1,tip:pour?.22:0});
  if(pour&&!pl)stream(x+14,y-14,696,684,.55);
  if(t.load>.5){const s2=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s2).width+8,lx=vert?x:min(x,TL.A[2][0]-72),ly=vert?y-76:y-48;LBL.push({k:'tp'+t.i,x:lx-w/2,y:ly,w,h:15,pr:0,ax:lx,f:(qx,qy)=>txt(s2,qx+w/2,qy+7,10,pl?C.ui:C.moltenhi,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping){const[cx,cy]=tlPt(tc.x,true);if(!pl)stream(cx-16,TL.yF-4,cx,cy-8,.55)}return true};

/* ======================= Phase 6: strip line, spaceport, holograms, maglev ======================= */
const laCoilP=(q,r)=>{/* a coil on its side: the round end towards us */q.fillStyle='#66737f';rr(-r*.1,-r,r*1.1,r*2,r*.9,q);q.fill();const k=q.createLinearGradient(-r,-r,r,r);k.addColorStop(0,'#f2f6f9');k.addColorStop(1,'#8996a2');q.fillStyle=k;circ(-r*.12,0,r,q);q.fill();q.strokeStyle='rgba(60,76,94,.45)';q.lineWidth=.9;for(let i=.42;i<.98;i+=.16){circ(-r*.12,0,r*i,q);q.stroke()}q.fillStyle='#2b3640';circ(-r*.12,0,r*.28,q);q.fill();q.fillStyle=LAO;q.fillRect(-r*.2,-r,r*.2,r*.34)};
const laCoil=(x,y,s)=>{const r=Math.round(12*s);lkPut(laS('co'+r,-r-4,-r-4,r+6,r+4,q=>laCoilP(q,r)),x,y)};
LK.neDrawStrip=()=>{if(!B_('strip')||!inView(150,NEG.L.y,980))return;const L=NEG.L,y=L.y,o=NE.strip,run=o.heat,hot=clamp((run-.25)/.5,0,1),on=o.r>.05,v=on?(RM?0:o.pos*4):0,nSt=2+(B_('eroll')?4:0),nC=1+lv('coiler'),ac='#2cc4d6',yb=y+54,xe=L.coil0+L.cdx*3+34;
 /* the line's control room: a white pavilion with a curved glass front */
 {const c=NEG.ctl,w=c.x1-c.x0;if(inView((c.x0+c.x1)/2,(c.y0+c.y1)/2,260))lkTall(c.y1+1,[c.x0,c.y0-16,c.x1,c.y1],()=>{
   lkPut(laS('ct',c.x0-14,c.y0-60,c.x1+22,c.y1+18,q=>{q.fillStyle='rgba(38,52,70,.32)';rr(c.x0+4,c.y1-20,w+6,32,16,q);q.fill();laBox(q,c.x0,c.y0+44,w,c.y1-c.y0-44,56,{r:24,ac});q.fillStyle='#c3cdd6';rr(c.x0+22,c.y0-4,w-44,26,12,q);q.fill();q.fillStyle='#e9eef2';rr(c.x0+22,c.y0-2,w-44,24,12,q);q.fill();for(let i=0;i<4;i++){q.fillStyle='#4a86b8';rr(c.x0+36+i*40,c.y0+2,32,14,3,q);q.fill();q.fillStyle='rgba(200,235,255,.5)';q.fillRect(c.x0+38+i*40,c.y0+4,28,3)}mzMast(q,c.x1-66,c.y0+8,30,13);
     laGl(q,c.x0+16,c.y0+52,w-32,68,14,['#fff4d6','#cfe6ee','#8fb9cb'],1);q.fillStyle='rgba(60,76,94,.3)';q.fillRect(c.x0+16,c.y0+108,w-32,12);
     /* three operators' desks inside */for(let i=0;i<3;i++){const x=c.x0+38+i*62;q.fillStyle='#f6f8fa';rr(x,c.y0+100,46,15,5,q);q.fill();q.fillStyle=ac;q.fillRect(x+3,c.y0+110,40,2);q.fillStyle='#22323e';rr(x+5,c.y0+80,36,17,3,q);q.fill()}
     q.fillStyle='#f6f8fa';q.beginPath();q.ellipse(c.x1-62,c.y0+112,34,7,0,0,TAU);q.fill();q.fillStyle='rgba(120,240,235,.5)';q.beginPath();q.ellipse(c.x1-62,c.y0+110,28,5,0,0,TAU);q.fill();for(let i=1;i<4;i++){q.fillStyle=mzLG(q,c.x0+i*w/4-3,c.x0+i*w/4+3,MZW);q.fillRect(c.x0+i*w/4-2,c.y0+50,4,72)}}),0,0);
   for(let i=0;i<3;i++){const x=c.x0+38+i*62;g.strokeStyle='#7ff5e8';g.lineWidth=1.3;g.beginPath();for(let k=0;k<8;k++){const yy=c.y0+88.5+Math.sin((RM?0:T*2)+k+i)*4*run;k?g.lineTo(x+8+k*4.3,yy):g.moveTo(x+8,yy)}g.stroke()}
   const hx=c.x1-62,hy=c.y0+84,a=RM?0:T*(on?3:.4);laLit(hx,hy,34,34,'#4fe0d8',.5);g.strokeStyle='#d8fffa';g.lineWidth=1.6;for(let k=1;k<5;k++){g.beginPath();g.ellipse(hx,hy,k*4.4,k*4.4,0,a+k,a+k+PI*1.5);g.stroke()}})}
 /* the plate conveyor from the tank house, high over the corridor */
 {const yy=P5G.ew.stack.y,x0=P5G.ew.stack.x+26;futBelt(g,x0,yy,L.mag0+6,yy,13,T,{trestle:true,speed:on?30:0,items:(q,LL,w3,tt)=>{if(!on)return;for(let i=0;i<4;i++){const p=((RM?i/4:tt*.5+i/4)%1)*LL;q.fillStyle='#8d99a6';q.fillRect(p-7,-2,14,7);q.fillStyle='#f6f9fb';q.fillRect(p-7,-4.4,14,7)}}});futBelt(g,L.mag0+4,yy+4,L.mag0+4,y+44,13,T,{speed:on?30:0})}
 /* the platform and the light of the hot strip on it */
 lkPut(laS('sd',L.mag0-18,y-26,xe+22,yb+17,q=>{q.fillStyle='rgba(38,52,70,.25)';rr(L.mag0-12,y+2,xe-L.mag0+30,66,16,q);q.fill();laBox(q,L.mag0-16,y-13,xe-L.mag0+26,77,7,{r:16,ac});q.fillStyle='#d3dbe2';rr(L.mag0-8,y-15,xe-L.mag0+10,62,11,q);q.fill()}),0,0);
 if(hot>.02){laLit((L.cas0+L.cas1)/2,yb+6,220,34,'#ff9a2c',.5*hot);laLit(L.mel.x,yb+4,80,26,'#ff9a2c',.45*hot);laLit(90,yb+2,240,22,'#ff7a2c',.35*hot)}
 /* everything of the line stands on one base line */
 const f=clamp(S.ne.mag/MAGCAP,0,1),np=Math.round(f*14),part=(a,b,h,fn)=>lkTall(yb+2,[a,y-h,b,yb],fn);
 lkTall(yb+1,[L.tun1,y-10,L.coil0,y+10+50],()=>{
  /* the strip between the machines: from orange to steel grey */
  if(hot<.985)lkPut(laS('ss',L.tun1-4,y-8,L.coil0+8,y+11,q=>{const k=q.createLinearGradient(L.cas1,0,L.cool1,0);k.addColorStop(0,'#c3cdd6');k.addColorStop(1,'#a3b0bc');q.fillStyle='#74818d';q.fillRect(L.tun1,y+2,L.coil0-L.tun1,7);q.fillStyle=k;q.fillRect(L.tun1,y-6,L.coil0-L.tun1,9)}),0,0);
  if(hot>.02){const ga=g.globalAlpha;g.globalAlpha=ga*hot;lkPut(laS('sh',L.tun1-4,y-8,L.coil0+8,y+11,q=>{const k=q.createLinearGradient(L.cas0,0,L.cool1,0),c=q.createLinearGradient(L.cas0,0,L.cool1,0);for(const[a,b,d]of[[0,'#fff6cf','#ffb52e'],[.28,'#ffd873','#ff8a1c'],[.45,'#ff9e3a','#e8500f'],[.68,'#e8541c','#a82c0c'],[.86,'#8d5a52','#6b4a48'],[1,'#a3b0bc','#74818d']]){k.addColorStop(a,b);c.addColorStop(a,d)}q.fillStyle=c;q.fillRect(L.tun1,y+2,L.coil0-L.tun1,7);q.fillStyle=k;q.fillRect(L.tun1,y-6,L.coil0-L.tun1,9)}),0,0);g.globalAlpha=ga}
  if(on&&!RM){g.fillStyle='rgba(255,255,255,.4)';for(let k=0;k<10;k++)g.fillRect(L.cas1+((k*85+v*12)%(L.coil0-L.cas1)),y-5.4,12,1.8)}
  });
  /* plate tower */
 part(L.mag0,L.mag1,88,()=>{
  lkPut(laS('sm',L.mag0-8,y-94,L.mag1+18,yb+12,q=>{const w=L.mag1-L.mag0;q.fillStyle='rgba(38,52,70,.35)';rr(L.mag0+2,yb-8,w+6,15,7,q);q.fill();laBox(q,L.mag0,yb-40,w,40,72,{r:12,ac,rec:1});laGl(q,L.mag0+10,yb-64,w-20,50,8,LAG,1)}),0,0);
  for(let i=0;i<np;i++){const yy=yb-17-i*3.3;g.fillStyle='#6f7f8d';g.fillRect(L.mag0+14,yy,w0(L)-8,3);g.fillStyle=i%2?'#ffffff':'#d7dfe6';g.fillRect(L.mag0+14,yy-1.4,w0(L)-8,2.6)}
  {const a=RM||!on?0:Math.sin(T*2.2)*.7;robotArm(L.mag1+3,y-8,-1.5+a,1.7-a*.5,24,20,'#e6ecf0','grip',on)}
  });part(L.mel.x-40,L.tun1,60,()=>{
  /* the induction furnace of the line: a copper-ringed pot on legs that pours into the caster's tundish */
  {const m=L.mel;laHC('sf',m.x-52,y-74,m.x+100,yb+14,hot,(q,h)=>{const x=m.x;q.fillStyle='rgba(38,52,70,.38)';q.beginPath();q.ellipse(x+2,yb-4,46,14,0,0,TAU);q.fill();laBox(q,x-38,yb-26,76,24,12,{r:10,ac});for(const a of[-30,30]){q.fillStyle=mzLG(q,x+a-4,x+a+4,MZG);q.fillRect(x+a-4,y-14,8,44)}
     mzCyl(q,x,y+16,32,42,MZW,.38);for(let i=0;i<3;i++){mzBand(q,x,y+12-i*10,34,6.4,mzLG(q,x-34,x+34,['#ffd9a8','#d98a45','#6f3a15']),.38)}mzBand(q,x,y-20,33,5,ac,.38);q.fillStyle='#d9cfc6';q.beginPath();q.ellipse(x,y-26,32,12,0,0,TAU);q.fill();q.fillStyle='#4a3a33';q.beginPath();q.ellipse(x,y-25.4,27,9.6,0,0,TAU);q.fill();if(h){const k=q.createRadialGradient(x-5,y-26,1,x,y-25,27);k.addColorStop(0,'#fffbe0');k.addColorStop(.5,'#ffc651');k.addColorStop(1,'#ee6a16');q.fillStyle=k;q.beginPath();q.ellipse(x,y-25,26,9,0,0,TAU);q.fill()}
     /* spout → tundish */q.fillStyle='#8d99a6';q.beginPath();q.moveTo(x+26,y-28);q.lineTo(L.tun0+12,y-18);q.lineTo(L.tun0+10,y-10);q.lineTo(x+28,y-15);q.fill();q.fillStyle=h?'#ffb63a':'#5d4c43';q.beginPath();q.moveTo(x+24,y-26);q.lineTo(L.tun0+13,y-17);q.lineTo(L.tun0+11,y-13.6);q.lineTo(x+26,y-19);q.fill();
     laBox(q,L.tun0,yb-24,L.tun1-L.tun0,22,34,{r:7,ac});if(h){q.fillStyle='#ffb63a';q.fillRect(L.tun0+9,y-15,4.6,14);}q.fillStyle='#4a3a33';rr(L.tun0+4,y-2,32,14,4,q);q.fill();q.fillStyle=h?'#ffcf5a':'#7f6d62';rr(L.tun0+6,y,28,10,3,q);q.fill()},0,0);
   if(hot>.2&&!RM){g.fillStyle='rgba(255,252,224,.75)';for(let i=0;i<3;i++){const a=T*1.1+i*2.1;g.beginPath();g.ellipse(m.x+Math.cos(a)*14,y-25+Math.sin(a)*4,4,1.4,0,0,TAU);g.fill()}}}
  });part(L.cas0,L.cas1,96,()=>{
  /* the twin-belt caster: a long white house, both belts and the liquid strip between them behind glass */
  {const x0=L.cas0,x1=L.cas1,w=x1-x0;laHC('sc',x0-8,y-104,x1+20,yb+14,hot,(q,h)=>{q.fillStyle='rgba(38,52,70,.38)';rr(x0+3,yb-10,w+8,18,9,q);q.fill();laBox(q,x0,yb-48,w,48,94,{r:20,ac});q.fillStyle='#c6d0d9';rr(x0+18,y-88+3,w-36,30,10,q);q.fill();q.fillStyle='#dde4ea';rr(x0+18,y-83.4,w-36,28.4,10,q);q.fill();
     for(let i=0;i<3;i++){mzCyl(q,x0+58+i*36,y-62,11,8,MZW,.4);q.fillStyle='#56636f';q.beginPath();q.ellipse(x0+58+i*36,y-70,8,3.2,0,0,TAU);q.fill()}lkPipe(q,[[x0+170,y-62],[x0+250,y-62],[x0+280,y-62]],7,LAO);mzEye(q,x0+194,y-73,4);mzEye(q,x0+216,y-73,4);mzEye(q,x0+238,y-73,4);
     laGl(q,x0+14,y-36,w-28,72,14,['#46596a','#34454f','#46596a'],1);
     /* the glow round the strip, then the strip itself */if(h){const k=q.createLinearGradient(0,y-32,0,y+32);k.addColorStop(0,'rgba(255,140,40,0)');k.addColorStop(.5,'rgba(255,170,60,.75)');k.addColorStop(1,'rgba(255,140,40,0)');q.fillStyle=k;q.fillRect(x0+14,y-32,w-28,64)}
     const s=q.createLinearGradient(x0,0,x1,0);s.addColorStop(0,h?'#fffbe0':'#aab6c1');s.addColorStop(1,h?'#ffb03a':'#8996a2');q.fillStyle=s;q.fillRect(x0+14,y-6,w-28,12);
     for(const a of[-1,1]){const by=y+a*20;q.strokeStyle='#e8edf1';q.lineWidth=4;rr(x0+26,by-12,w-52,24,12,q);q.stroke();q.strokeStyle='rgba(38,52,70,.5)';q.lineWidth=1;rr(x0+28,by-10,w-56,20,10,q);q.stroke()}},0,0);
   for(const s of[-1,1])for(let k=0;k<9;k++){const px=x0+42+k*(w-84)/8,by=y+s*20,a=(RM?0:v*.22)*s;g.fillStyle='#c3cdd6';circ(px,by,8);g.fill();g.fillStyle='#8d99a6';circ(px,by,6);g.fill();g.strokeStyle='#f4f7f9';g.lineWidth=1.8;g.beginPath();g.moveTo(px-Math.cos(a)*5.4,by-Math.sin(a)*5.4);g.lineTo(px+Math.cos(a)*5.4,by+Math.sin(a)*5.4);g.stroke()}
   g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(x0+60,y-36);g.lineTo(x0+104,y-36);g.lineTo(x0+76,y+36);g.lineTo(x0+32,y+36);g.fill();g.beginPath();g.moveTo(x0+190,y-36);g.lineTo(x0+204,y-36);g.lineTo(x0+176,y+36);g.lineTo(x0+162,y+36);g.fill();laLamps(x0+24,yb-13.6,10,(w-48)/9,2,ac,on)}
  });
  /* the rolling stands: white frames with two rolls each */
  for(let i=0;i<nSt;i++){const x=lerp(L.st0,L.st1,nSt===1?.5:i/(nSt-1));part(x-19,x+19,64,()=>{laHC('sr',-26,-76,30,70,hot*clamp(1.2-(x-L.st0)/700,0,1),(q,h)=>{q.fillStyle='rgba(38,52,70,.35)';rr(-17,46,42,13,6,q);q.fill();laBox(q,-19,30,38,24,84,{r:8,ac});laGl(q,-11.5,-28,23,56,7,['#3f4f5b','#33424c','#3f4f5b'],1);if(h){q.fillStyle='rgba(255,140,50,.55)';q.fillRect(-11.5,-11,23,22)}q.fillStyle=h?'#ffa23e':'#aab6c1';q.fillRect(-11.5,-5,23,9);for(const s of[-1,1]){q.fillStyle='#a3b0bc';circ(0,s*13,9.6,q);q.fill();q.fillStyle='#eef2f5';circ(-1.4,s*13-1.4,7.4,q);q.fill();q.fillStyle='#74818d';circ(0,s*13,2.6,q);q.fill()}mzEye(q,0,-46+12,0.1)},x,y);
   const a=RM?0:v*.3;g.strokeStyle='#5d6c7b';g.lineWidth=1.8;for(const s of[-1,1]){g.beginPath();g.moveTo(x+Math.cos(a*s)*3,y+s*13+Math.sin(a*s)*3);g.lineTo(x+Math.cos(a*s)*7,y+s*13+Math.sin(a*s)*7);g.stroke()}laLamp(g,x,y-40+4,2,on?'#3ddc97':ac,1)})}
  /* the cooling tunnel: glass, with curtains of water */
  part(L.cool0,L.cool1,60,()=>{  {const x0=L.cool0,x1=L.cool1,w=x1-x0;lkPut(laS('sk',x0-10,y-76,x1+16,yb+14,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(x0+3,yb-10,w+6,17,8,q);q.fill();laBox(q,x0,y-46+10,w,12,16,{r:9,ac:'#6ab0ff'});lkPipe(q,[[x0+20,y-46],[x1-20,y-46]],6,'#6fb3e6');q.fillStyle='rgba(150,215,240,.26)';q.fillRect(x0+3,y-24,w-6,54);q.fillStyle='rgba(255,255,255,.24)';for(let a=x0+30;a<x1-40;a+=106){q.beginPath();q.moveTo(a+24,y-24);q.lineTo(a+46,y-24);q.lineTo(a+22,y+30);q.lineTo(a,y+30);q.fill()}for(let i=0;i<=4;i++){const a=x0+4+i*(w-8)/4;q.fillStyle=mzLG(q,a-4,a+4,MZW);q.fillRect(a-3.6,y-26,7.2,58)}laBox(q,x0,y+34,w,20,8,{r:8,ac:'#6ab0ff'})}),0,0);
   for(let x=x0+24;x<x1-8;x+=24){if(on){g.strokeStyle='rgba(70,176,240,.7)';g.lineWidth=2.2;g.setLineDash([7,6]);g.lineDashOffset=RM?0:-((T*90+x)%13);g.beginPath();g.moveTo(x,y-28);g.lineTo(x,y-7);g.stroke();g.setLineDash([])}}
   if(on&&!RM)SK.parts(9,.4,31,T,(ff,a)=>{g.fillStyle=`rgba(255,255,255,${.35*(1-ff)})`;circ(x0+20+a*(w-40)+ff*8,y-56-ff*26,3+ff*9);g.fill()})}
  });
  /* the coilers: a round window each, the coil winding behind it */
  part(L.coil0-23,L.coil0+(nC-1)*L.cdx+23,56,()=>{  for(let i=0;i<4;i++){const x=L.coil0+i*L.cdx;if(i>=nC){lkPut(laS('sn',-28,-20,28,70,q=>{q.strokeStyle='rgba(90,108,126,.45)';q.lineWidth=1.8;q.setLineDash([5,5]);rr(-20,4,40,44,10,q);q.stroke()}),x,y);continue}
   lkPut(laS('sw',-30,-66,34,68,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-20,44,48,14,7,q);q.fill();laBox(q,-23,28,46,26,62,{r:12,ac});q.fillStyle=LAE;circ(0,8,19.4,q);q.fill();q.fillStyle='#35444f';circ(0,8,17,q);q.fill();q.strokeStyle='#fff';q.lineWidth=2;q.beginPath();q.arc(0,8,18.6,PI*.95,PI*1.6);q.stroke();q.save();q.translate(1,8);laCoilP(q,13);q.restore()}),x,y);
   const a=RM?0:T*(on?6:0)+i;g.strokeStyle='#33424f';g.lineWidth=2;g.beginPath();g.arc(x-.6,y+8,8.6,a,a+1.3);g.stroke();g.beginPath();g.arc(x-.6,y+8,8.6,a+PI,a+PI+1.3);g.stroke()}});
 /* the way out to Earth's edge */
 {const x=L.chute;futBelt(g,xe-8,y,x+6,y,16,T,{speed:on?24:0});futBelt(g,x,y-6,x,NEG.edge-14,17,T,{speed:on?24:0})}
 for(const c of o.coils){const p=nePath(c);if(p.y>=NEG.edge-1&&p.x>L.chute+10)continue;if(p.x<xe-26)continue;if(p.x<xe+8){/* it rolls out from behind the last coiler */g.save();g.beginPath();g.rect(xe-11,p.y-30,60,60);g.clip();laCoil(p.x,p.y-4,1);g.restore()}else laCoil(p.x,p.y-4,1)}};
const w0=L=>L.mag1-L.mag0-20;
/* Earth's edge: the coil rail, later the maglev tube */
LK.neDrawTrack=()=>{if(!B_('strip'))return;const e=NEG.edge,x0=NEG.L.chute-20,mg=B_('mag'),x1=mg?NEG.hall.x0+40:WW;if(!inView((x0+x1)/2,e,(x1-x0)/2+40))return;const a=max(VX0,x0),b=min(VX1,x1);if(b<=a)return;
 if(!mg){g.fillStyle='#a5b2be';for(let x=Math.ceil(a/16)*16;x<b;x+=16)g.fillRect(x,e-8,6,18);g.fillStyle='#74818d';g.fillRect(a,e-5,b-a,4);g.fillRect(a,e+5,b-a,4);g.fillStyle='#f6f8fa';g.fillRect(a,e-6.4,b-a,2);g.fillRect(a,e+3.6,b-a,2)}
 else{g.fillStyle='#8492a0';g.fillRect(a,e+5,b-a,7);g.fillStyle='#46606e';g.fillRect(a,e-9,b-a,16);g.fillStyle=LAC;g.fillRect(a,e+3,b-a,2)}
 for(const c of NE.strip.coils){const p=nePath(c);if(p.y<e-1||p.x<=NEG.L.chute+10||!inView(p.x,e,40))continue;
  if(mg){if(!RM){g.fillStyle='rgba(150,240,255,.4)';rr(p.x-86,e-3,64,5,2.5);g.fill()}lkPut(laS('tp',-34,-16,38,14,q=>laPodP(q,28,15,1)),p.x,e-1);laCoil(p.x,e-1,.45)}else{lkPut(laS('tq',-26,-14,28,14,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(-18,5,40,7,3,q);q.fill();laBox(q,-20,-4,40,10,4,{r:4,ac:LAO})}),p.x,e);laCoil(p.x,e-9,.8)}}
 if(mg){g.fillStyle='rgba(200,240,252,.24)';g.fillRect(a,e-10,b-a,18);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(a,e-9,b-a,2);g.fillStyle='rgba(255,255,255,.95)';g.fillRect(a,e-11,b-a,1.6);for(let x=Math.ceil(a/110)*110;x<b;x+=110){g.fillStyle='#eef2f5';rr(x-4,e-12,8,24,2.5);g.fill();g.fillStyle='#9aa7b3';g.fillRect(x+2,e-11,2,22)}}};
/* a maglev pod: a white capsule, half length w, height h */
function laPodP(q,w,h,gl){q.fillStyle='rgba(38,52,70,.35)';rr(-w+3,h*.35,2*w,h*.4,h*.2,q);q.fill();const k=q.createLinearGradient(0,-h*.55,0,h*.5);k.addColorStop(0,'#ffffff');k.addColorStop(.55,'#e6ebf0');k.addColorStop(1,'#8d99a6');q.fillStyle=k;rr(-w,-h*.55,2*w,h*1.05,h*.52,q);q.fill();q.fillStyle=LAO;q.fillRect(-w*.7,h*.2,w*1.3,h*.1);q.fillStyle='#2b3b47';q.beginPath();q.ellipse(w*.74,-h*.12,w*.13,h*.24,0,0,TAU);q.fill();q.fillStyle='rgba(180,230,250,.8)';q.beginPath();q.ellipse(w*.72,-h*.18,w*.06,h*.12,0,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.9)';rr(-w*.8,-h*.44,w*1.3,h*.12,h*.06,q);q.fill();
 if(gl){q.fillStyle=LAE;rr(-w*.42,-h*.36,w*.84,h*.5,h*.16,q);q.fill();q.fillStyle='#8fb9cb';rr(-w*.38,-h*.3,w*.76,h*.38,h*.13,q);q.fill()}}

/* ---------- spaceport: a round launch table, a standing rocket, the service tower ---------- */
function laRocketP(q){/* foot at 0,0; about 130 tall; its shadow stays on the table and is drawn there */
 for(const s of[-1,1]){q.fillStyle=s<0?'#c9d2db':'#8d99a6';q.beginPath();q.moveTo(s*14,-30);q.lineTo(s*36,-4);q.lineTo(s*29,-3);q.lineTo(s*14,-16);q.fill();q.fillStyle='#56636f';q.beginPath();q.ellipse(s*33,-2,8,3,0,0,TAU);q.fill()}
 q.fillStyle='#4a5763';q.beginPath();q.moveTo(-9,-18);q.lineTo(9,-18);q.lineTo(13,-7);q.lineTo(-13,-7);q.fill();
 const k=q.createLinearGradient(-22,0,22,0);k.addColorStop(0,'#e4e9ee');k.addColorStop(.25,'#ffffff');k.addColorStop(.6,'#e4e9ee');k.addColorStop(1,'#8996a3');q.fillStyle=k;q.beginPath();q.moveTo(-19,-16);q.quadraticCurveTo(-27,-62,-15,-98);q.quadraticCurveTo(-9,-114,0,-126);q.quadraticCurveTo(9,-114,15,-98);q.quadraticCurveTo(27,-62,19,-16);q.quadraticCurveTo(0,-10,-19,-16);q.fill();
 q.fillStyle=mzLG(q,-14,14,MZO);q.beginPath();q.moveTo(-14.4,-100);q.quadraticCurveTo(-8,-115,0,-127);q.quadraticCurveTo(8,-115,14.4,-100);q.quadraticCurveTo(0,-95,-14.4,-100);q.fill();q.fillStyle=mzLG(q,-23,23,MZO);q.beginPath();q.moveTo(-21.4,-32);q.quadraticCurveTo(0,-26,21.4,-32);q.lineTo(20.6,-25);q.quadraticCurveTo(0,-19,-20.6,-25);q.fill();
 mzEye(q,0,-76,8.6,'#6fc3f2');mzEye(q,0,-54,4.6,'#ffd98a');for(const s of[-1,1]){q.fillStyle=mzLG(q,s*19-7,s*19+7,MZO);q.beginPath();q.moveTo(s*17,-46);q.quadraticCurveTo(s*34,-30,s*32,-10);q.quadraticCurveTo(s*24,-14,s*17,-14);q.fill()}q.strokeStyle='rgba(70,86,104,.2)';q.lineWidth=1;q.beginPath();q.moveTo(-17,-92);q.quadraticCurveTo(0,-86,17,-92);q.stroke()}
/* one rocket at a time on the table. A start leaves it empty; then a rocket comes down – with a landing from the Moon, or by itself in good
   time before the next start (it used to be back from one frame to the next, or came down where one already stood).
   Gives the movement to show {k,t}, or null; LAPT.on = a rocket stands there */
const LAPT={T:-9,v:null,on:1,e:null,run:0,dn:0,s:0,end:-9};
function laPort(){const L=LAPT,P0=NE.port,e=P0.ev;if(T===L.T)return L.v;if(!(T-L.T>=0&&T-L.T<1)){L.on=1;L.run=L.s=0;L.e=e}L.T=T;let v=null;
 if(L.s){const u=(T-L.s)/2.4;if(u>=1){L.s=0;L.on=1;L.e=e}else v={k:'down',t:u*4}}
 else if(e){if(e!==L.e){L.e=e;L.run=(e.k==='up')===!!L.on?1:0;if(L.run){L.on=0;L.dn=e.k==='down'?1:0}}if(L.run)v=e}
 else{if(L.run){L.run=0;L.end=T;if(L.dn)L.on=1}if(!L.on&&(P0.t<3||T-L.end>(B_('moon')?5:1.5))){L.s=T;v={k:'down',t:0}}}
 return L.v=v}
LK.neDrawPort=()=>{const p=NEG.pad,t=NEG.tower;if(B_('lpad'))laPort();if(!B_('lpad')||!inView(p.x,p.y-60,330))return;const ev=laPort(),ac='#7f9cf5';let k=0,u=1;if(ev){u=clamp(ev.t/4,0,1);k=ev.k==='up'?u:1-u}else if(!LAPT.on)k=1;const fy=p.y+26;
 lkPut(laS('ppa',p.x-p.r-16,p.y-p.r-14,p.x+p.r+20,p.y+p.r+24,q=>{const R=p.r;q.fillStyle='rgba(38,52,70,.3)';circ(p.x+5,p.y+10,R+2,q);q.fill();q.fillStyle='#8794a1';q.beginPath();q.ellipse(p.x,p.y+3,R,R-3,0,0,TAU);q.fill();const n=q.createLinearGradient(p.x-R,p.y-R,p.x+R,p.y+R);n.addColorStop(0,'#ffffff');n.addColorStop(1,'#cbd5de');q.fillStyle=n;q.beginPath();q.ellipse(p.x,p.y-5,R,R-5,0,0,TAU);q.fill();q.strokeStyle=ac;q.lineWidth=3;q.beginPath();q.ellipse(p.x,p.y+1,R-.6,R-4,0,.12,PI-.12);q.stroke();
   q.fillStyle='#a9b5c0';q.beginPath();q.ellipse(p.x,p.y-5,R-24,R-29,0,0,TAU);q.fill();const m=q.createRadialGradient(p.x,p.y+20,10,p.x,p.y,R-24);m.addColorStop(0,'#77848f');m.addColorStop(.35,'#b3bec8');m.addColorStop(1,'#d6dee5');q.fillStyle=m;q.beginPath();q.ellipse(p.x,p.y-3,R-26,R-32,0,0,TAU);q.fill();
   /* the landing cross and the flame ducts */q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=6;q.beginPath();q.ellipse(p.x,fy-6,78,62,0,0,TAU);q.stroke();q.strokeStyle=LAO;q.lineWidth=2.4;q.beginPath();q.ellipse(p.x,fy-6,70,55,0,0,TAU);q.stroke();for(let i=0;i<4;i++){const a=i*PI/2+PI/4;q.fillStyle='#fff';q.save();q.translate(p.x+Math.cos(a)*96,p.y-4+Math.sin(a)*90);q.rotate(a);rr(-10,-3,20,6,3,q);q.fill();q.restore()}
   q.fillStyle='#56636f';q.beginPath();q.ellipse(p.x,fy-4,34,16,0,0,TAU);q.fill();q.fillStyle='#2f3a44';q.beginPath();q.ellipse(p.x,fy-3,28,12,0,0,TAU);q.fill()}),0,0);
 for(let i=0;i<16;i++){const a=i/16*TAU,on=RM||((floor(T*4)+i)%4===0);laLamp(g,p.x+Math.cos(a)*(p.r-12),p.y-5+Math.sin(a)*(p.r-16),2.8,i%2?ac:LAO,on)}
 if(ev&&k<.5&&!RM){/* the blast spreads over the table */const b=(1-k*2);laLit(p.x,fy,130,58,'#ffb45a',.9*b);mzSmoke(p.x-46,fy+6,6,34,20,.5,.6*b,1);mzSmoke(p.x+46,fy+6,6,34,20,.5,.6*b,5)}
 /* the service tower with its swing arm */
 lkTall(t.y+t.h,[t.x-8,t.y-96,t.x+t.w+8,t.y+t.h],()=>lkPut(laS('pto',p.x+16,t.y-130,t.x+t.w+22,t.y+t.h+18,q=>{const x=t.x,w=t.w,yb=t.y+t.h,H=176;q.fillStyle='rgba(38,52,70,.35)';rr(x-6,yb-10,w+20,16,7,q);q.fill();laBox(q,x-8,yb-26,w+16,24,16,{r:8,ac});const top=yb-H;
   for(const a of[x,x+w-6]){q.fillStyle=mzLG(q,a,a+6,MZW);q.fillRect(a,top,6,H-28)}q.strokeStyle='#8d99a6';q.lineWidth=2.4;q.beginPath();for(let a=0;a<6;a++){const Y=top+12+a*22;q.moveTo(x+4,Y);q.lineTo(x+w-4,Y+22);q.moveTo(x+w-4,Y);q.lineTo(x+4,Y+22)}q.stroke();q.fillStyle='#e9eef2';for(let a=0;a<4;a++)rr(x-1,top+26+a*32,w+2,4,2,q),q.fill();q.fillStyle='rgba(90,175,223,.55)';rr(x+10,top+8,14,H-44,4,q);q.fill();q.fillStyle='#fff';rr(x+10,top+62,14,16,3,q);q.fill();
   laBox(q,x-5,top-2,w+10,14,12,{r:6,ac:LAO});mzMast(q,x+w-8,top-10,22,8);mzBall(q,x+6,top-20,3.6,['#fff','#ff8a6a','#b0381c'])}),0,0));
 /* the arm to the hatch: it reaches the rocket while that stands there and draws back before the start */
 {const z=ev?ev.k==='up'?1-clamp(ev.t/.45,0,1):clamp((u-.92)/.08,0,1):LAPT.on,ay=t.y+t.h-62,ax=lerp(t.x-24,p.x+19,ease(z));lkTall(fy+5,[p.x,ay-8,t.x+4,ay+12],()=>{g.fillStyle='#8d99a6';rr(ax,ay+4,t.x+2-ax,9,3);g.fill();g.fillStyle='#f6f8fa';rr(ax,ay,t.x+2-ax,9,3);g.fill();g.fillStyle=LAO;g.fillRect(ax,ay+7,12,3)})}
 if(k<.95){const al=1-clamp((k-.55)/.4,0,1),up=k*k*560,Y=fy-6-up;/* the shadow lies on the table: it slides to the right and fades as the rocket climbs */{const w=al*max(0,1-up/330);if(w>.02){g.fillStyle=`rgba(38,52,70,${.38*w})`;g.beginPath();g.ellipse(p.x+6+up*.5,fy-4+up*.19,40+up*.05,12+up*.02,0,0,TAU);g.fill()}}
 lkTall(fy+4,[p.x-36,Y-128,p.x+36,Y],()=>{const ga=g.globalAlpha;g.globalAlpha=ga*al;if(ev){const f=1+(RM?0:.12*Math.sin(T*40)),h=(ev.k==='up'?64:44)*f*min(1,.35+k*3);for(const[w,m,c]of[[13,1,'#ff8a2a'],[8.6,.72,'#ffd35a'],[4.6,.45,'#fffbe6']]){g.fillStyle=c;g.beginPath();g.moveTo(p.x-w,Y-9);g.quadraticCurveTo(p.x-w*.9,Y-9+h*m*.5,p.x,Y-9+h*m);g.quadraticCurveTo(p.x+w*.9,Y-9+h*m*.5,p.x+w,Y-9);g.fill()}}
   lkPut(laS('pro',-46,-134,50,20,q=>laRocketP(q)),p.x,Y);g.globalAlpha=ga})}};

/* ---------- the lunar and the asteroid control room: a round table with a world floating in its light ---------- */
function laRockP(q,R){const k=q.createRadialGradient(-R*.4,-R*.45,R*.1,0,0,R*1.15);k.addColorStop(0,'#fff0d2');k.addColorStop(.35,'#d9a86a');k.addColorStop(.75,'#8a5c3a');k.addColorStop(1,'#41291f');q.fillStyle=k;q.beginPath();for(let i=0;i<=30;i++){const b=i/30*TAU,d=R*(.86+.12*Math.sin(2*b+1)+.07*Math.sin(5*b+2)+.04*Math.sin(9*b));q[i?'lineTo':'moveTo'](Math.cos(b)*d*1.12,Math.sin(b)*d*.86)}q.fill();q.save();q.clip();for(const[a,b,r]of[[-.35,-.2,.2],[.25,.1,.26],[-.1,.45,.16],[.5,-.4,.14],[-.7,.2,.13],[.1,-.55,.12]]){q.fillStyle='rgba(50,28,18,.45)';circ(a*R,b*R,r*R,q);q.fill();q.strokeStyle='rgba(255,232,196,.55)';q.lineWidth=1.3;q.beginPath();q.arc(a*R,b*R,r*R,.2,PI*.9);q.stroke()}q.fillStyle='rgba(235,242,248,.8)';for(let i=0;i<16;i++)q.fillRect((hsh(i)-.5)*1.8*R,(hsh(i*3)-.5)*1.5*R,3+hsh(i*7)*4,1.4);q.restore()}
function laMoonP(q,R){const k=q.createRadialGradient(-R*.4,-R*.45,R*.08,0,0,R);k.addColorStop(0,'#ffffff');k.addColorStop(.45,'#d8e2ec');k.addColorStop(.85,'#8296ab');k.addColorStop(1,'#4f6480');q.fillStyle=k;circ(0,0,R,q);q.fill();q.save();circ(0,0,R,q);q.clip();for(const[a,b,r]of[[-.3,-.3,.24],[.25,-.45,.16],[.35,.05,.28],[-.45,.25,.2],[0,.5,.22],[.65,-.2,.12],[-.7,-.1,.12],[.5,.55,.14]]){q.fillStyle='rgba(78,98,124,.32)';q.beginPath();q.ellipse(a*R,b*R,r*R,r*R*.92,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.6)';q.lineWidth=1.2;q.beginPath();q.arc(a*R,b*R,r*R,.3,PI*.85);q.stroke()}q.restore()}
LK.neDrawHolo=()=>{for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]]){if(!B_(id)||!inView(h.x,h.y,h.r+180))continue;const moon=id==='moon',ac=moon?'#7fb4ff':'#ff9a4a',hc=moon?'#8fd8ff':'#ffc68a',cy=h.y-58,R=48;
 /* a lit carpet in the floor */
 for(const[r,a,w]of[[196,.6,2],[172,.3,5],[132,.5,1.6]]){g.strokeStyle=rgba(ac,a);g.lineWidth=w;g.beginPath();g.ellipse(h.x,h.y+10,r,r*.72,0,0,TAU);g.stroke()}g.fillStyle=ac;g.beginPath();for(let i=0;i<24;i++){const a=i*TAU/24,X=h.x+Math.cos(a)*184,Y=h.y+10+Math.sin(a)*132.5;g.moveTo(X+2,Y);g.arc(X,Y,2,0,TAU)}g.fill();
 if(!RM){g.strokeStyle='#fff';g.lineWidth=3;for(const o of[0,PI]){g.beginPath();g.ellipse(h.x,h.y+10,196,141,0,T*.35+o,T*.35+o+.4);g.stroke()}}
 lkTall(h.y+h.r-14,[h.x-60,h.y-116,h.x+60,h.y+h.r-20],()=>{lkPut(laS('ht'+id,h.x-h.r-12,h.y-60,h.x+h.r+16,h.y+h.r+14,q=>{q.fillStyle='rgba(38,52,70,.42)';q.beginPath();q.ellipse(h.x+3,h.y+46,h.r+1,38,0,0,TAU);q.fill();mzCyl(q,h.x,h.y+36,h.r-10,14,MZG,.42);mzCyl(q,h.x,h.y+22,h.r,24,MZW,.44);mzBand(q,h.x,h.y+15,h.r+.5,4,ac,.44);q.fillStyle='#8d99a6';q.beginPath();q.ellipse(h.x,h.y-2,h.r-12,34.5,0,0,TAU);q.fill();const k=q.createRadialGradient(h.x,h.y,6,h.x,h.y,h.r-14);k.addColorStop(0,moon?'#3f8fc8':'#c97a3a');k.addColorStop(.5,'#20415c');k.addColorStop(1,'#13212e');q.fillStyle=k;q.beginPath();q.ellipse(h.x,h.y,h.r-14,32.6,0,0,TAU);q.fill();q.strokeStyle=rgba(hc,.6);q.lineWidth=1.2;for(const r of[66,48,28]){q.beginPath();q.ellipse(h.x,h.y,r,r*.42,0,0,TAU);q.stroke()}for(let i=-3;i<=3;i++){const X=Math.sin(i*.33)*(h.r-4),Yy=Math.cos(i*.33)*40;laGl(q,h.x+X-8,h.y+3+Yy-4,16,6,2.6,moon?['#dff2ff','#8fd0ff','#4a8fd0']:['#fff0d8','#ffc27a','#d98030'],1)}}),0,0);
  /* the light cone and the world in it */
  lkPut(laS('hc'+id,h.x-76,h.y-130,h.x+76,h.y+30,q=>{const k=q.createLinearGradient(0,h.y+4,0,cy-30);k.addColorStop(0,rgba(hc,.75));k.addColorStop(1,rgba(hc,0));q.fillStyle=k;q.beginPath();q.moveTo(h.x-44,h.y+2);q.quadraticCurveTo(h.x,h.y+20,h.x+44,h.y+2);q.lineTo(h.x+68,cy-20);q.lineTo(h.x-68,cy-20);q.fill();q.drawImage(glowSpr(hc),h.x-74,cy-70,148,140)}),0,0);
  const a=RM?.6:T*.5,bob=RM?0:Math.sin(T*1.1)*2.4,Y=cy+bob;lkPut(laS('hw'+id,-R-14,-R-6,R+14,R+6,q=>moon?laMoonP(q,R):laRockP(q,R)),h.x,Y);
  g.strokeStyle=rgba(hc,.55);g.lineWidth=1.2;if(moon){g.beginPath();for(let i=0;i<4;i++){const w=R*Math.cos(a+i*PI/4);g.moveTo(h.x+Math.abs(w),Y);g.ellipse(h.x,Y,Math.abs(w),R,0,0,TAU)}g.stroke();for(let i=0;i<2+lv('mcell');i++){const b=a+i*.42;if(Math.cos(b)<.05)continue;const X=h.x+Math.sin(b)*R*.86,yy=Y+16+Math.cos(b)*3;laLit(X,yy,8,8,'#ffb547',.9);g.fillStyle='#fff3c8';circ(X,yy,2.4);g.fill()}
   g.strokeStyle='rgba(255,255,255,.85)';g.setLineDash([3,6]);g.lineWidth=1.3;g.beginPath();g.ellipse(h.x,Y,R*1.36,R*.4,-.24,-.35,PI+.35);g.stroke();g.setLineDash([]);const b=RM?1:T*.9;const X=Math.cos(b)*R*1.36,yy=Math.sin(b)*R*.4;if(Math.sin(b)>-.35)mzBall(g,h.x+X*.97+yy*.24,Y-X*.24+yy*.97,3.4,MZW)}
  else for(let i=0;i<2+floor(lv('alas')/7);i++){const b=a*1.2+i*TAU/3,dx=Math.cos(b)*R*1.34,dy=Math.sin(b)*R*.5-8,X=h.x+dx,yy=Y+dy;if(NE.ast.r>.05&&Math.sin(b)>-.4){g.strokeStyle='rgba(255,90,70,.4)';g.lineWidth=4;g.beginPath();g.moveTo(X,yy);g.lineTo(h.x+dx*.5,Y+dy*.5);g.stroke();g.strokeStyle='#fff0ea';g.lineWidth=1.3;g.stroke();laLit(h.x+dx*.5,Y+dy*.5,10,10,'#ffd0a0',1)}mzBall(g,X,yy,4,MZW);g.fillStyle='#5fa9df';g.fillRect(X-9,yy-1,4,2.4);g.fillRect(X+5,yy-1,4,2.4)}
  g.strokeStyle=rgba(hc,.8);g.lineWidth=1.6;const kk=RM?.5:(T*.35)%1;g.beginPath();g.ellipse(h.x,lerp(h.y-2,cy+10,kk),44+kk*18,(44+kk*18)*.34,0,0,TAU);g.globalAlpha*=(1-kk);g.stroke();g.globalAlpha=1});
 /* the two consoles with big wall screens */
 for(const s2 of[-1,1]){const cx=s2<0?h.x-h.r-74:h.x+h.r+30;lkTall(h.y+35,[cx,h.y-52,cx+44,h.y+34],()=>{lkPut(laS('hk'+id,-8,-72,56,48,q=>{q.fillStyle='rgba(38,52,70,.35)';rr(3,26,50,14,7,q);q.fill();laBox(q,0,14,44,20,14,{r:8,ac});q.fillStyle='#8d99a6';rr(18,-4,8,14,2,q);q.fill();laBox(q,-2,-20,48,8,36,{r:7});laGl(q,3,-44+3.6,38,24,4,['#25475a','#1b3646','#152a37'],1);q.fillStyle='#4a5763';rr(5,4,34,8,3,q);q.fill()}),cx,h.y);
   g.strokeStyle=hc;g.lineWidth=1.6;g.beginPath();for(let k=0;k<8;k++){const yy=h.y-28+Math.sin((RM?0:T*1.5)+k*1.1+s2)*7;k?g.lineTo(cx+6+k*4.5,yy):g.moveTo(cx+6,yy)}g.stroke();laLamps(cx+10,h.y+8,4,8,1.7,hc,1)})}}};

/* ---------- maglev terminal: a white station, the pods float in front of it ---------- */
LK.neDrawMag=()=>{if(!B_('mag'))return;const h=NEG.hall,e=NEG.etube,W2=h.x1-h.x0,ac='#3ccf8e';
 if(inView((h.x1+WW)/2,e,(WW-h.x1)/2+60)){const x0=max(VX0,h.x1-20),x1=min(VX1,WW);if(x1>x0){for(let x=Math.ceil(x0/120)*120;x<x1;x+=120)lkPut(laS('mp',-14,4,20,60,q=>{q.fillStyle='rgba(20,60,90,.3)';q.beginPath();q.ellipse(4,50,12,4,0,0,TAU);q.fill();q.fillStyle=mzLG(q,-6,6,MZW);q.fillRect(-5,8,10,42);q.fillStyle='#fff';rr(-10,8,20,7,3,q);q.fill()}),x,e);
   g.fillStyle='#8492a0';g.fillRect(x0,e+9,x1-x0,8);g.fillStyle='#46606e';g.fillRect(x0,e-14,x1-x0,25);g.fillStyle=LAC;g.fillRect(x0,e+6,x1-x0,2.4);
   for(const p of NE.pods){if(p.x<x0-40||p.x>x1+40)continue;if(!RM){g.fillStyle='rgba(159,240,252,.4)';rr(p.x-116,e-3,84,6,3);g.fill()}lkPut(laS('mq',-42,-20,46,20,q=>laPodP(q,36,22,1)),p.x,e-1)}
   g.fillStyle='rgba(200,240,252,.22)';g.fillRect(x0,e-15,x1-x0,26);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(x0,e-12,x1-x0,2.6);g.fillStyle='#fff';g.fillRect(x0,e-16.6,x1-x0,2);for(let x=Math.ceil(x0/60)*60;x<x1;x+=60){g.fillStyle='#eef2f5';rr(x-4,e-18,8,36,3);g.fill();g.fillStyle='#9aa7b3';g.fillRect(x+2,e-17,2,34)}}}
 if(!inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,360))return;
 /* the coil tube comes up from Earth's edge */
 {const x=h.x0+40;g.fillStyle='#46606e';g.fillRect(x-9,h.y1-10,18,NEG.edge-h.y1+4);g.fillStyle=LAC;g.fillRect(x-1,h.y1-10,2,NEG.edge-h.y1+4);g.fillStyle='rgba(200,240,252,.25)';g.fillRect(x-10,h.y1-10,20,NEG.edge-h.y1+4);g.fillStyle='rgba(255,255,255,.85)';g.fillRect(x-10,h.y1-10,2.4,NEG.edge-h.y1+4);g.fillRect(x+8,h.y1-10,1.6,NEG.edge-h.y1+4)}
 lkTall(h.y1+1,[h.x0,h.y0-18,h.x1,h.y1],()=>{
  lkPut(laS('ms',h.x0-2,h.y0-20,h.x1+14,h.y1+16,q=>{q.fillStyle='rgba(38,52,70,.32)';rr(h.x0+4,h.y0+30,W2+6,h.y1-h.y0-18,26,q);q.fill();laBox(q,h.x0,h.y0+20,W2,h.y1-h.y0-20,10,{r:24,ac});q.fillStyle='#dde5eb';rr(h.x0+10,h.y0+18,W2-20,h.y1-h.y0-44,18,q);q.fill();
    /* the station building at the back: a long curved white house with a lit hall */laBox(q,h.x0+8,h.y0+22,W2-16,40,40,{r:20,ac});q.fillStyle='#c6d0d9';rr(h.x0+30,h.y0-10,W2-60,22,10,q);q.fill();q.fillStyle='#e3e9ee';rr(h.x0+30,h.y0-8,W2-60,20,10,q);q.fill();for(let i=0;i<8;i++){q.fillStyle='#4a86b8';rr(h.x0+46+i*56,h.y0-5,44,12,3,q);q.fill();q.fillStyle='rgba(205,238,255,.5)';q.fillRect(h.x0+48+i*56,h.y0-3.4,40,3)}
    laGl(q,h.x0+26,h.y0+28,W2-52,21,7,['#fff4d6','#ffe2a0','#e8b870'],1);q.fillStyle='rgba(70,56,40,.4)';for(let i=0;i<14;i++){const X=h.x0+44+i*33+hsh(i)*10;circ(X,h.y0+38,2.6,q);q.fill();rr(X-3,h.y0+41,6,8,2,q);q.fill()}for(let i=1;i<9;i++){q.fillStyle=mzLG(q,h.x0+26+i*(W2-52)/9-2.6,h.x0+26+i*(W2-52)/9+2.6,MZW);q.fillRect(h.x0+26+i*(W2-52)/9-2.2,h.y0+26,4.4,25)}
    /* the guideway trench */q.fillStyle='#7f8d9a';rr(h.x0+22,e-20,W2-10,46,8,q);q.fill();q.fillStyle='#3a4a56';rr(h.x0+25,e-16,W2-16,40,6,q);q.fill();q.fillStyle='#5a6c7a';q.fillRect(h.x0+28,e+9,W2-22,9)}),0,0);
  g.fillStyle=LAC;g.fillRect(h.x0+30,e+11,W2-26,2.6);if(!RM){g.fillStyle='#e8fdff';const p=(T*220)%(W2-60);rr(h.x0+30+p,e+11,40,2.6,1.3);g.fill()}
  /* three pods float over the track, their hatches open while they load */
  /* a full train of three glides out into the tube and an empty one comes back (the coils vanished and the pods stood still while a pod was already in the tube) */
  const dv=VEH.mag.drive,sh=!(dv>0)?0:560*(dv<1.2?ease(dv/1.2):dv<1.8?1:1-ease(clamp((dv-1.8)/1.2,0,1))),ld=dv>0&&dv<1.8?30:VEH.mag.load,fl=RM?0:Math.sin(T*2)*1.2;if(sh>0){g.save();g.beginPath();g.rect(h.x0+22,e-60,W2-24,100);g.clip()}for(let i=0;i<3;i++){const px=h.x0+110+i*150+sh,n=clamp(ld-i*10,0,10);if(px>h.x1+70)continue;g.fillStyle='rgba(120,235,255,.5)';g.beginPath();g.ellipse(px,e+13,60,4,0,0,TAU);g.fill();
   lkPut(laS('mb',-72,-34,78,40,q=>{q.fillStyle='rgba(10,20,30,.35)';rr(-56,12,116,8,4,q);q.fill();laPodP(q,63,40,0);q.fillStyle=LAE;rr(-46,-16,78,16,5,q);q.fill();q.fillStyle='#22303a';rr(-44,-14,74,12,4,q);q.fill()}),px,e-4+fl);
   for(let k=0;k<n;k++){g.fillStyle='#8a5a34';rr(px-42+k*7.1,e-17+fl,6,9.6,1.4);g.fill();g.fillStyle='#d9a06a';g.fillRect(px-42+k*7.1,e-17+fl,6,2.6)}
   g.fillStyle='#33424f';rr(px-44,e+3.4+fl,74,3.6,1.8);g.fill();if(n){g.fillStyle='#3ddc97';rr(px-44,e+3.4+fl,74*n/10,3.6,1.8);g.fill()}}if(sh>0)g.restore();
   for(let i=0;i<3;i++){const px=h.x0+110+i*150;/* the loading robot on the platform in front */const now=!(dv>0)&&ld>i*10&&ld<i*10+10,a=RM||!now?0:Math.sin(T*2+i);lkPut(laS('ml',-44,-26,48,34,q=>{q.fillStyle='rgba(38,52,70,.3)';rr(-34,14,78,12,6,q);q.fill();laBox(q,-36,-4,72,24,10,{r:9,ac});laGl(q,-28,-10.6,56,8,3,['#dff6ff','#8fd0ee','#4a93bd'],1)}),px,e+70);laArmBase(px,e+59,6,ac);laLimb(px,e+55,px+12+a*12,e+38,px+a*16,e+17,6.4)}
  /* the glass canopy: ribs from the house out over the track */
  lkPut(laS('mc2',h.x0-2,h.y0+54,h.x1+6,e+50,q=>{const y0=h.y0+58,y1=e-38;const k=q.createLinearGradient(0,y0,0,y1);k.addColorStop(0,'rgba(190,232,248,.6)');k.addColorStop(1,'rgba(225,246,253,.28)');q.fillStyle=k;q.beginPath();q.moveTo(h.x0+20,y0);q.lineTo(h.x1-16,y0);q.lineTo(h.x1-4,y1);q.lineTo(h.x0+10,y1);q.fill();q.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++){const X=h.x0+50+i*104;q.beginPath();q.moveTo(X+16,y0);q.lineTo(X+34,y0);q.lineTo(X+20,y1);q.lineTo(X,y1);q.fill()}
    q.strokeStyle='#fff';q.lineWidth=4;for(let i=0;i<=5;i++){const X=lerp(h.x0+20,h.x1-16,i/5),X2=lerp(h.x0+10,h.x1-4,i/5);q.beginPath();q.moveTo(X,y0);q.lineTo(X2,y1);q.stroke();if(i<5||1){q.fillStyle='rgba(38,52,70,.25)';q.fillRect(X2+1,y1+4,3,80);q.fillStyle=mzLG(q,X2-3,X2+3,MZW);q.fillRect(X2-2.4,y1,4.8,84)}}
    q.fillStyle='#8d99a6';rr(h.x0+4,y1+2,W2-4,5,2.5,q);q.fill();q.fillStyle='#fff';rr(h.x0+4,y1-3,W2-4,6,3,q);q.fill();q.fillStyle=ac;q.fillRect(h.x0+14,y1+1.6,W2-26,1.8)}),0,0);
  laLamps(h.x0+30,h.y1-7,12,(W2-60)/11,2,ac,1)})};

/* ---------- cast shadows of what is new here (5o_depth has the rest) ---------- */
DPG.push(A=>{if(!LOOK||!FUT()||!FUTOK||!NE_ON)return;const L=NEG.L,yb=L.y+54;
 if(B_('strip')){const c=NEG.ctl;A(dpBox(c.x0+6,c.y0+50,c.x1-c.x0-12,c.y1-c.y0-54,60));A(dpBox(L.mag0,yb-40,L.mag1-L.mag0,38,84));A(dpCyl(L.mel.x,L.y+36,34,70));A(dpBox(L.cas0+4,yb-46,L.cas1-L.cas0-8,44,96));const n=2+(B_('eroll')?4:0);for(let i=0;i<n;i++)A(dpBox(lerp(L.st0,L.st1,i/(n-1))-17,yb-22,34,20,86));A(dpBox(L.cool0+4,yb-30,L.cool1-L.cool0-8,26,60));for(let i=0;i<=lv('coiler')&&i<4;i++)A(dpBox(L.coil0+i*L.cdx-21,yb-24,42,22,70))}
 if(B_('lpad')){const p=NEG.pad,t=NEG.tower;A(dpCyl(p.x,p.y+2,p.r-3,8));A(dpBox(t.x,t.y+t.h-26,t.w,22,190))}
 for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]])if(B_(id)){A(dpCyl(h.x,h.y+22,h.r-22,40));for(const s of[-1,1])A(dpBox(s<0?h.x-h.r-72:h.x+h.r+32,h.y+16,40,16,72))}
 if(B_('mag')){const h=NEG.hall;A(dpBox(h.x0+6,h.y0+30,h.x1-h.x0-12,h.y1-h.y0-36,30))}});
/* (23.12) the electrolysis hall is built while the old works still runs (era 7, waiting for the holding furnace): it is a new plant, so it
   already has its new drawing then – it was the last machine in the old flat look (seen in Ørjan's screenshot) */
{const p=LK.drawMOE;LK.drawMOE=()=>{if(!FUT()&&B_('moe')&&mbSt('moe')!=='gone')return LK.futMOE();return p?p():lkOld('drawMOE',drawMOE)}}
