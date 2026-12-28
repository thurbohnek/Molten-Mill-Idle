/* ---------- draw ---------- */
let VX0=0,VY0=0,VX1=0,VY1=0;
const inView=(x,y,r)=>x+r>VX0&&x-r<VX1&&y+r>VY0&&y-r<VY1;
const stackSp=n=>n>18?max(3.2,126/n):7;
const g=ctx;
const SKINS=['#e9b48f','#d9a07a','#c68a62','#a8714d','#f1c6a2','#8a5a3c'];
function personLook(a){if(a.look)return a.look;const k=a===P?0:(a.gi!=null?a.gi*7+3:a.r?a.r.length*5:0)+(a.col?a.col.charCodeAt(2):0)+floor(Math.random()*6);return a.look={skin:a===P?C.skin:SKINS[k%SKINS.length],k}}
/* era clothing, shared by walkers and seated operators: o = era()<=1 (shirt, braces, leather apron), m = eras 2–3 (overalls),
   else hi-vis; bosses wear a suit. The person's own colour (vest) is the shirt / overall / vest, so helpers stay easy to tell apart. */
function personTorso(a,x,top,bw,h,side,back,vest,o,m){const g=ctx,bx=x-bw/2;
 g.fillStyle=mix(vest,'#000000',.3);rr(bx,top+2,bw,h+1,8);g.fill();
 g.fillStyle=o?mix(vest,'#efe6d6',.35):vest;rr(bx,top,bw,h,8);g.fill();
 g.fillStyle='rgba(255,255,255,.12)';rr(bx+2,top+1.5,bw*.4,h-5,6);g.fill();
 if(o){/* shirt, braces and a leather apron */g.fillStyle='#6b4a2e';if(!back)rr(x-(side?6:min(8,bw/2-2)),top+5,side?12:min(16,bw-4),h-3,4),g.fill();g.fillStyle='#3a2a1c';if(!side){if(back){g.fillRect(x-5.5,top,1.6,h*.6);g.fillRect(x+3.9,top,1.6,h*.6);g.fillRect(x-5,top+h*.45,10,1.4)}else{g.fillRect(x-6,top,1.6,7);g.fillRect(x+4.4,top,1.6,7)}}}
 else if(a.boss){if(!back){g.fillStyle='#e9ecef';g.beginPath();g.moveTo(x-5,top);g.lineTo(x,top+6);g.lineTo(x+5,top);g.fill();g.fillStyle='#b3362c';g.fillRect(x-1.2,top+3,2.4,9)}}
 else if(m){/* overalls: bib with a pocket in front, straps crossing on the back, a belt line */g.fillStyle=mix(vest,'#ffffff',.18);if(!back&&!side)rr(x-5,top+3,10,7,2),g.fill();g.fillStyle=mix(vest,'#000000',.22);if(back){g.fillRect(x-5,top,2,h*.55);g.fillRect(x+3,top,2,h*.55)}else if(!side){g.fillRect(x-6.5,top,1.6,4);g.fillRect(x+4.9,top,1.6,4)}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(bx,top+h*.67,bw,1.5)}
 else{/* hi-vis: two reflective bands, braces of tape over the shoulders in front, a cross on the back */const b1=top+h*.44,b2=top+h*.72;g.fillStyle='#dfe4ea';g.fillRect(bx,b1,bw,2.6);g.fillRect(bx,b2,bw,2.2);if(!side){if(back){g.save();g.beginPath();rr(bx,top,bw,h,8);g.clip();g.lineWidth=2.4;g.strokeStyle='#dfe4ea';g.beginPath();g.moveTo(x-8,top);g.lineTo(x+8,top+h-2);g.moveTo(x+8,top);g.lineTo(x-8,top+h-2);g.stroke();g.restore()}else{g.fillRect(x-6,top,2.2,b1-top);g.fillRect(x+3.8,top,2.2,b1-top)}}}}
/* the head and its era headgear (walkers, seated operators and crane drivers). down: eyes on a desk in front of him */
function personHead(a,L,x,hy,f,helmet,o,m,down){const g=ctx,side=f==='l'||f==='r',dirx=f==='l'?-1:1,back=f==='u',ey=down?1.1:0;
 g.fillStyle=L.skin;circ(x,hy,7);g.fill();g.fillStyle='rgba(0,0,0,.12)';circ(x+(side?-dirx*2:0),hy+2,6);g.fill();g.fillStyle=L.skin;circ(x+(side?dirx*.8:0),hy-.6,6.4);g.fill();
 if(back){/* the back of the head: hair and ears under the cap or helmet */g.fillStyle=L.k%2?'#3a2a20':'#5a4632';circ(x,hy,7.1);g.fill();g.fillStyle='rgba(255,255,255,.1)';rr(x-3.5,hy-1,3,4,1.5);g.fill();g.fillStyle=L.skin;circ(x-6.6,hy+.4,1.7);g.fill();circ(x+6.6,hy+.4,1.7);g.fill()}
 else{/* eyes (and a nose seen from the side) */g.fillStyle='#24201c';if(side){circ(x+dirx*3.6,hy-.5+ey,1.05);g.fill();g.fillStyle=mix(L.skin,'#000000',.15);circ(x+dirx*6.4,hy+1,1.3);g.fill()}else{circ(x-2.4,hy-.2+ey,1.05);g.fill();circ(x+2.4,hy-.2+ey,1.05);g.fill();if(o&&L.k%3===0){g.fillStyle='#4a3424';rr(x-3,hy+2.6,6,1.6,.8);g.fill()}}}
 if(o){/* a flat cap, or a felt hat for every third man */if(L.k%3===1){g.fillStyle='#2f2a26';g.beginPath();g.ellipse(x,hy-4.8,10,3,0,0,TAU);g.fill();rr(x-6,hy-11,12,7,3);g.fill();g.fillStyle='#4a3f36';g.fillRect(x-6,hy-6,12,1.4)}
  else{g.fillStyle='#5a5148';g.beginPath();g.arc(x,hy-3,7.6,PI,0);g.fill();g.fillStyle='#4a423a';const pk=side?dirx*7:0;g.beginPath();g.ellipse(x+pk,hy-3+(side?0:back?-1:1.5),side?5:7,2.2,0,0,TAU);g.fill()}}
 else{const hc=helmet;g.fillStyle=hc;g.beginPath();g.arc(x,hy-2,8.5,PI,0);g.fill();g.fillStyle=mix(hc,'#000000',.18);if(side){rr(x+(dirx>0?2:-12),hy-3.2,10,2.6,1.3);g.fill()}else{rr(x-10,hy-3.2,20,2.6,1.3);g.fill()}
  g.fillStyle=mix(hc,'#000000',.1);g.fillRect(x-.8,hy-10.3,1.6,7.5);g.fillStyle='rgba(255,255,255,.55)';rr(x-5,hy-9,4,2,1);g.fill()}}
/* which way a person faces: from the walk direction, kept when standing */
function personFace(a){const vx=a.vx||0,vy=a.vy||0;if(a.moving&&Math.abs(vx)+Math.abs(vy)>.05)a.face=Math.abs(vy)>Math.abs(vx)*1.1?(vy<0?'u':'d'):(vx<0?'l':'r');return a.face||'d'}
function drawPerson(a,x,y,bob,sw,vest,helmet){if(LOOK&&LK.drawPerson&&!LKX.drawPerson)return LK.drawPerson(a,x,y,bob,sw,vest,helmet);const g=ctx,L=personLook(a),e=era(),old=e<=1,mid=e===2||e===3,carry=a.stack&&a.stack.length>0;
 const f=personFace(a),side=f==='l'||f==='r',dirx=f==='l'?-1:1,back=f==='u';
 const boot=old?'#3b2a1e':'#22252b',trou=a.boss?'#2a2f38':old?'#4a4036':mid?mix(vest,'#1c2a44',.55):'#2c3340',glove=old?'#7a5634':mid?'#b98b4e':'#e0b400';
 shadow(x,y+3,14,7,.35);
 /* legs and boots */
 const lg=(ox,o)=>{g.fillStyle=trou;rr(x+ox,y-8+o,6,10,2.5);g.fill();g.fillStyle=boot;rr(x+ox-.5,y+o,7,4,2);g.fill();if(!old&&!mid&&!a.boss){g.fillStyle='rgba(235,240,245,.75)';g.fillRect(x+ox,y-4+o,6,1.3)}};
 if(side){lg(-3+sw*.5*dirx,0);lg(-3-sw*.5*dirx,0)}else{lg(-8,sw*.6);lg(2,-sw*.6)}
 /* arms behind the body when walking sideways or away */
 const armY=y-14-bob,arm=(ax,ay,front)=>{g.fillStyle=a.boss?vest:old?mix(vest,'#efe6d6',.45):mix(vest,'#000000',.08);circ(ax,ay,3.8);g.fill();g.fillStyle=a.boss?L.skin:glove;circ(ax,ay+3.2,2.6);g.fill()};
 const sa=carry?-4:sw*.6;
 if(side)arm(x-dirx*2+sw*.5*dirx,armY,0);
 /* body: darker side for volume, then the main colour and the era's clothes */
 personTorso(a,x,y-23-bob,side?16:22,18,side,back,vest,old,mid);
 /* front arms */
 if(side)arm(x+dirx*2-sw*.5*dirx,armY+(carry?-3:0),1);
 else if(carry){arm(x-9,armY-4,1);arm(x+9,armY-4,1)}else{arm(x-12,armY+sa*.5,1);arm(x+12,armY-sa*.5,1)}
 if(a.boss&&!back&&!carry){const cy=armY-1;g.fillStyle='#7a5a36';rr(x+(side?dirx*6:11),cy-6,9,12,1.5);g.fill();g.fillStyle='#f1efe8';g.fillRect(x+(side?dirx*6:11)+1.5,cy-4,6,8.5);g.fillStyle='#9aa1a8';for(let i=0;i<3;i++)g.fillRect(x+(side?dirx*6:11)+2.5,cy-2.5+i*2.5,4-(i>1?1:0),1)}
 personHead(a,L,x,y-28-bob,f,helmet,old,mid,0)}
/* an operator in his chair behind the desk, facing it (and so facing us): the chair back behind him, his arms reaching to the
   keys on the desk, eyes down on the screens; era clothes and headgear as the walkers, the shirt/overall/vest in his own colour */
function drawSeated(h,col){if(LOOK&&LK.drawSeated&&!LKX.drawSeated)return LK.drawSeated(h,col);if(FUT()&&futSeated(h,col))return;const x=h.x,y=h.y,g=ctx,L=personLook(h),e=era(),old=e<=1,mid=e===2||e===3;
 const trou=old?'#4a4036':mid?mix(col,'#1c2a44',.55):'#2c3340',glove=old?'#7a5634':mid?'#b98b4e':'#e0b400',sleeve=old?mix(col,'#efe6d6',.45):mix(col,'#000000',.08),fore=old?mix(col,'#8a8070',.45):mix(col,'#000000',.2);
 shadow(x,y+5,10,5,.3);
 /* the chair: a high back behind him, the seat under him */g.fillStyle='#2a2e35';rr(x-8,y-22,16,22,6);g.fill();g.fillStyle='#454b55';rr(x-7,y-21,14,3,1.5);g.fill();g.fillStyle='#2a2e35';rr(x-9,y-1,18,7,3);g.fill();
 /* thighs toward the desk */g.fillStyle=trou;rr(x-7,y-1,6,7,2.5);g.fill();rr(x+1,y-1,6,7,2.5);g.fill();
 personTorso(h,x,y-12,16,13,0,0,col,old,mid);
 /* forearms down to the desk, hands typing (kept within his seat: the chairs stand SEAT = 22 apart) */const tw=RM?0:Math.sin(T*6+(h.gi||0)*1.7);
 for(const s of[-1,1]){const hy=y+3-s*tw*.7;g.fillStyle=fore;rr(x+s*7.6-2.3,y-9,4.6,hy-(y-9),2.3);g.fill();g.fillStyle=sleeve;circ(x+s*8,y-8.5,3.1);g.fill();g.fillStyle=glove;circ(x+s*7,hy,2.4);g.fill()}
 personHead(h,L,x,y-17,'d','#f8f6ee',old,mid,1)}
/* the crane driver in his cab, seen from the side: he faces the window at the front of the cab, one hand on the lever */
function drawCabDriver(h,c){if(LOOK&&LK.drawCabDriver&&!LKX.drawCabDriver)return LK.drawCabDriver(h,c);const g=ctx,col=ROUTES[h.r].col,L=personLook(h),e=era(),old=e<=1,mid=e===2||e===3;
 g.fillStyle='rgba(159,208,255,.55)';g.fillRect(c.x-10,c.y-7,8,5);
 g.save();g.translate(c.x+4,c.y+1);g.scale(.5,.5);
 g.fillStyle='#1d2026';rr(4,-20,6,20,2.5);g.fill();/* seat back */
 personTorso(h,0,-14,14,13,1,0,col,old,mid);
 const lv=RM?0:Math.sin(T*2.3+(h.gi||0))*1.5;g.fillStyle=old?mix(col,'#efe6d6',.45):col;rr(-9,-9+lv*.3,9,4.5,2.2);g.fill();g.fillStyle=old?'#7a5634':mid?'#b98b4e':'#e0b400';circ(-10,-7+lv*.3,2.6);g.fill();
 g.strokeStyle='#15161a';g.lineWidth=1.6;g.beginPath();g.moveTo(-10,-7+lv*.3);g.lineTo(-12+lv,2);g.stroke();
 personHead(h,L,0,-19,'l','#f8f6ee',old,mid,1);g.restore()}
function drawWorker(a,vest,helmet,cap){if(LOOK&&LK.drawWorker&&!LKX.drawWorker)return LK.drawWorker(a,vest,helmet,cap);if(FUT()&&futWorker(a,vest,helmet,cap))return;const x=a.x,y=a.y,bob=a.moving?Math.abs(Math.sin(a.walk))*2:0,sw=a.moving?Math.sin(a.walk)*4:0;
 /* (18.12) people with more life: they face where they walk (front, back, side), have eyes, swinging arms with gloves,
    boots, shading on the clothes, and dress for their time – flat caps and leather aprons in the early works, blue overalls
    and helmets mid-century, hi-vis with reflective bands from the arc-furnace era. Each person keeps his own skin tone. */
 drawPerson(a,x,y,bob,sw,vest,helmet);
 const sway=-a.vx*.012,n=a.stack.length,sp=stackSp(n);
 for(let i=0;i<n;i++){const it=a.stack[i];if(it.age<0)continue;const s=1+max(0,.18-it.age)*3,ix=x+sway*i*(sp/7),iy=y-40-bob-i*sp;
  ctx.save();ctx.translate(ix,iy);ctx.scale(s,s);drawItem(it,0,0,1);ctx.restore()}
 if(cap&&n>=cap)txt(t_('MAKS'),x,y-48-n*sp-bob,10,C.hazard,800,'center',3)}
/* a static text label on the floor: drawn in the label pass, so it is never drawn under the HUD or across another label */
function labFix(k,t,x,y,fs,col,wt){wt=wt||800;ctx.font=`${wt} ${fs}px ${FONT}`;const w=ctx.measureText(t).width+8,h=fs*1.2+4;LBL.push({k,x:x-w/2,y:y-h/2,w,h,pr:1,ax:null,fix:1,f:(lx,ly)=>txt(t,lx+w/2,ly+h/2,fs,col,wt,'center',3)})}
/* floor rings (drop / sale / station inputs) */
function padRing(x,y,r,label,glow,fill,col){if(FUT()&&futPad(x,y,r,label,glow,fill,col))return;if(!inView(x,y,r+10))return;ctx.fillStyle='rgba(0,0,0,.3)';circ(x+2,y+4,r);ctx.fill();ctx.fillStyle=col||HZ;circ(x,y,r);ctx.fill();ctx.fillStyle=glow?mix('#20242c',C.molten,glow):'#20242c';circ(x,y,r-7);ctx.fill();
 if(fill!=null){ctx.save();circ(x,y,r-7);ctx.clip();ctx.fillStyle=rgba(fill>=1?C.good:fill<.25?C.danger:C.hazard,.35);const h=(r-7)*2*clamp(fill,0,1);ctx.fillRect(x-r,y+r-7-h,2*r,h);ctx.restore()}
 txt(label,x,y+1,label.length>5?(label.length>8?8.5:10.5):13,glow?'#fff':col?C.ui:C.hazard,800);LOBS.push({x:x-r,y:y-r,w:2*r,h:2*r,ring:1})}
/* ---- scrap yards: pile size follows the tonnes lying there ---- */
/* the scrap pile is cached per yard and only redrawn when its size changes noticeably */
const YC={};
function drawYard(s){if(LOOK&&LK.drawYard&&!LKX.drawYard)return LK.drawYard(s);if(FUT()&&s.kind!=='ore'&&futYard(s))return;if(!s.open()||!inView(s.x,s.y,170))return;const n=min(170,Math.round(yardT(s)*(s.kind==='ore'?1.6:2.2))),q=n<20?n:Math.round(n/6)*6;
 let c=YC[s.id];if(!c){c=YC[s.id]={cv:document.createElement('canvas'),n:-1};c.cv.width=440;c.cv.height=520}
 if(c.n!==q){c.n=q;const f=c.cv.getContext('2d');f.setTransform(2,0,0,2,0,0);f.clearRect(0,0,220,260);const ox=110,oy=130;if(DPK&&q>4){const k=min(1,.4+q/150);dpHeap(f,ox,oy,80*k,104*k,s.kind==='ore')}else SK.shadow(f,ox+4,oy+6,82*min(1,.35+q/170),104*min(1,.35+q/170),.25);
  for(let i=0;i<q;i++){const a=hsh(i*2.1+s.x)*TAU,r=Math.sqrt(hsh(i*5.3+s.y))*min(1,.4+q/150),px=ox+Math.cos(a)*80*r,py=oy+Math.sin(a)*106*r,cc=hsh(i*1.7);if(s.kind==='ore'){f.fillStyle=cc>.6?'#4a3a36':cc>.3?'#6b3d33':'#5a4440';SK.circ(f,px,py,3+cc*2.5);f.fill();f.fillStyle='rgba(255,210,190,.18)';SK.circ(f,px-1,py-1,1.2);f.fill()}else SK.chunk(f,px,py,4+cc*6,hsh(i*3.1),SK.SCRAPC[floor(cc*4.99)%5])}}
 g.drawImage(c.cv,s.x-110,s.y-130,220,260);
 txt(tf(yardT(s))+' t',s.x,s.y+112,10,C.ui,800,'center',3);LOBS.push({x:s.x-26,y:s.y+105,w:52,h:14})}
/* ---- charging: chargeringskasser (SM), skrapkurv (EAF/UHP), Consteel trough with preheat tunnel ---- */
function drawCharge(){if(LOOK&&LK.drawCharge&&!LKX.drawCharge)return LK.drawCharge();const E=E_(),cx=POS.drop.x,cy=POS.drop.y;if(E.ch==='none'||E.ch==='plate')return;/* Phase 5: no scrap charging */if(E.ch==='belt'&&CS()){drawBeltLine();return}if(!inView(cx+150,cy,320))return;const fillK=clamp(S.chg/chgCap(),0,1);
 if(E.ch==='conv'){/* converter: one scrap charging box on a rail car between the yard and the vessel */
  SK.rail(g,cx+40,640,cy,26);const fl=F.ch&&F.ch.s>0&&F.ch.t/F.ch.dur>.1&&F.ch.t/F.ch.dur<.5;SK.car(g,cx+84,cy,70,40);
  if(!fl){SK.box(g,cx+56,cy-14,56,28,'#4a5058','#1b1e22',3);const n=Math.round(fillK*8);for(let q=0;q<n;q++)SK.chunk(g,cx+64+(q%4)*13,cy-6+floor(q/4)*11,4,hsh(q),SK.SCRAPC[q%5])}}
 else if(E.ch==='box'){/* box rack + track to the charging machine */SK.rail(g,cx+40,690,cy,26);
  const nb=nBox(),full=S.chg/boxT;for(let i=0;i<min(nb,10);i++){const bx=cx+56+(i%5)*24,by=cy+(i<5?-34:34);const f=clamp(full-i,0,1);SK.box(g,bx-10,by-12,20,24,'#4a5058','#1b1e22',3);if(f>0)for(let k=0;k<Math.ceil(f*4);k++)SK.chunk(g,bx-5+(k%2)*10,by-6+floor(k/2)*12,3.5,hsh(i*4+k),SK.SCRAPC[(i+k)%5]);if(f>.5&&lv('kalk')){g.fillStyle='#e9e4d6';SK.circ(g,bx+4,by-8,2.4);g.fill();SK.circ(g,bx-4,by+6,2);g.fill()}}
  /* chargeringsmaskin on rails, peel reaching into a door */
  const c=F.ch,door=F.smDoor>=0?F.smDoor:1,dy=POS.F.y-60+door*60,k=c?Math.sin(PI*clamp(c.t/c.dur,0,1)):0,mx=lerp(600,664,k),my=lerp(cy,dy,c?1:0);
  SK.railV(g,640,POS.F.y-110,POS.F.y+110,28);SK.box(g,mx-26,my-22,40,44,'#c79a1e','#5a4510',4);SK.hazardBar(g,mx-26,my-22,40,5);g.fillStyle='#55595f';g.fillRect(mx+14,my-4,lerp(10,40,k),8);
  if(c){SK.box(g,mx+18+lerp(10,36,k)-10,my-12,20,24,'#4a5058','#1b1e22',3);for(let q=0;q<4;q++)SK.chunk(g,mx+22+lerp(10,36,k)-10+(q%2)*8,my-6+floor(q/2)*10,3.2,hsh(q),SK.SCRAPC[q])}}
 else if(E.ch==='bucket'){/* two scrap buckets on the charging bay; the crane lifts a full one over the furnace */
  const bt=bucketT();for(let i=0;i<2;i++){const bx=cx+(i?70:0),by=cy+(i?-6:0),f=clamp((S.chg-i*bt)/bt,0,1);SK.shadow(g,bx+3,by+5,30,26,.3);g.fillStyle='#3a3f46';circ(bx,by,28);g.fill();g.strokeStyle='#1b1e22';g.lineWidth=3;circ(bx,by,28);g.stroke();g.fillStyle='#1d1f23';circ(bx,by,22);g.fill();
   for(let k=0;k<Math.round(f*16);k++){const a=hsh(k*3+i)*TAU,r=17*Math.sqrt(hsh(k*7+i));SK.chunk(g,bx+Math.cos(a)*r,by+Math.sin(a)*r,3+hsh(k)*2.5,hsh(k*2),SK.SCRAPC[k%5])}
   g.fillStyle='#55595f';g.fillRect(bx-34,by-5,8,10);g.fillRect(bx+26,by-5,8,10)}
  txt(t_('KURV'),cx,cy+1,10.5,C.ui,800,'center',3)}
 else if(CS())drawBeltLine();
 else{/* Consteel: open charging section → dynamic seal → preheating tunnel → connecting car */
  const x0=262,x1=POS.F.x-86,y=cy,w=30,T0=494;/* scrap lies from the furnace end back as far as the belt is filled */
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0+2,y-w/2+3,x1-x0,w);g.fillStyle='#575c64';g.fillRect(x0,y-w/2-3,x1-x0,w+6);g.fillStyle='#1d1f23';g.fillRect(x0,y-w/2,x1-x0,w);
  g.save();g.beginPath();g.rect(lerp(x1,x0,clamp(fillK*1.15,0,1)),y-40,x1-x0,80);g.clip();SK.troughDraw(g,x0,x1,y,w,T,x=>x<T0?0:clamp(.06+(x-T0)/(x1-T0)*.55,0,.66));g.restore();
  SK.box(g,T0-30,y-w/2-10,28,w+20,'#2a2d33','#0f1012',3);for(let k=0;k<5;k++){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(T0-26+k*4.6,y-w/2-6,1.6,w+12)}SK.fan(g,T0-16,y-w/2-20,9,T,8);
  g.globalAlpha=.8;SK.box(g,T0,y-w/2-12,x1-T0-12,w+24,'#3a3a3e','#161618',4);g.globalAlpha=1;
  const gr=g.createLinearGradient(T0,0,x1-12,0);gr.addColorStop(0,'rgba(255,90,20,0)');gr.addColorStop(1,'rgba(255,110,30,.42)');g.fillStyle=gr;SK.rr(g,T0,y-w/2-12,x1-T0-12,w+24,4);g.fill();
  g.strokeStyle='rgba(164,85,63,.85)';g.lineWidth=2;SK.rr(g,T0+3,y-w/2-9,x1-T0-18,w+18,3);g.stroke();
  for(let i=0;i<6;i++){const sx=T0+16+i*((x1-T0-44)/5);SK.box(g,sx-3,y-w/2-19,6,8,'#8b939e','#2a2d31',1)}

  const sl=RM?0:Math.sin(T*.6)*2.5;g.strokeStyle='#8b939e';g.lineWidth=3;g.strokeRect(x1-14+sl,y-w/2-5,34,w+10);g.fillStyle='#6b7079';g.fillRect(x1-14+sl,y-w/2-5,34,4);g.fillRect(x1-14+sl,y+w/2+1,34,4)}}
function drawBucketFlight(){if(LOOK&&LK.drawBucketFlight&&!LKX.drawBucketFlight)return LK.drawBucketFlight();if(!F.ch||E_().ch!=='bucket')return;const c=F.ch,k=clamp(c.t/c.dur,0,1),cx=POS.drop.x,cy=POS.drop.y,fx=POS.F.x,fy=POS.F.y,e2=ease(min(1,k*2.2)),bx=lerp(cx+20,fx,e2),by=lerp(cy,fy,e2)-Math.sin(PI*min(1,k*2.2))*30,op=k>.42&&k<.75?(k-.42)/.33:k>=.75?1:0;
 SK.line(g,bx-6,by-40,bx-6,by-26,'#15161a',1.5);SK.line(g,bx+6,by-40,bx+6,by-26,'#15161a',1.5);SK.shadow(g,bx+16,by+24,34,30,.35);
 if(op<.9)for(let q=0;q<12;q++)SK.chunk(g,bx+(hsh(q)-.5)*36,by+(hsh(q*3)-.5)*36+op*16,3.6,hsh(q*2),SK.SCRAPC[q%5]);
 g.fillStyle='#3a3f46';g.beginPath();g.arc(bx-op*14,by,30,PI/2,PI*1.5);g.fill();g.beginPath();g.arc(bx+op*14,by,30,-PI/2,PI/2);g.fill();g.strokeStyle='#e0b020';g.lineWidth=2.5;SK.circ(g,bx,by,32);g.stroke();g.fillStyle='#55595f';g.fillRect(bx-36,by-5,8,10);g.fillRect(bx+28,by-5,8,10)
 /* the bail across the bucket on its trunnions and the crane's hook block on the rope falls (5m) */g.strokeStyle='#1d1f23';g.lineWidth=2.6;g.beginPath();g.moveTo(bx-32,by);g.quadraticCurveTo(bx,by-10,bx+32,by);g.stroke();g.strokeStyle='#e0b020';g.lineWidth=1;g.stroke();SK.line(g,bx-3,by-40,bx-3,by-8,'#15161a',1.2);SK.line(g,bx+3,by-40,bx+3,by-8,'#15161a',1.2);crnBlock(crnStyle(),bx,by-6,12)}
const dropRing=()=>padRing(POS.drop.x,POS.drop.y,40,E_().ch==='box'?t_('KASSER'):E_().ch==='bucket'?'':E_().ch==='conv'?t_('SKRAP'):CS()?t_('SJAKT'):t_('BÅND'),0,S.chg/chgCap(),'#8a5a32');
/* ---- the furnace, per era ---- */
const ROT=PI/2;/* local −x (transformer side) faces up toward the supply zone, tap faces right */
/* (19.12, Ørjan: effects only when the process really does it) what the arc furnace shows – the arc light, the oxy-fuel burner and
   lance flames, the arc sparks and the arc's noise – follows the power, not the sim's .25 "warm bath" value: the power is off while the
   roof is swung for a bucket, while the furnace stands (slag pot full) and while it has waited for scrap for more than a moment */
/* arcs drawn and heard only while the power is really on (the sim keeps F.arc at .25 while waiting): not stopped, not tapping,
   roof closed, no bucket being charged; a bucket furnace with nothing to melt is off at once, a conveyor-fed one after 1.5 s starving */
function arcVis(){if(!isEAF()||F.stop||F.state==='tapping'||F.state==='ready'||F.roof>.02)return 0;if(F.ch&&E_().ch==='bucket')return 0;if(F.state==='refine')return F.arc||0;
 if(F.state==='melt'&&F.solid<=1e-6&&(E_().ch!=='belt'||F.starve>1.5))return 0;return F.arc||0}
function furnOpts(){const e=era(),A={tap:-PI/2,door:0,car:PI/2,h4:-2.4-ROT,h5:-.9-ROT},melt=F.solid>0&&!F.stop&&!(F.ch&&E_().ch==='bucket');
 const o={a:A,trafo:e>=4?2:1,arc:arcVis(),tapping:F.state==='tapping'&&F.tapT>.6,slag:slagOn()&&melt,ductAng:-2.4-ROT,duct:92*1.05,smoke:true};
 if(e===3){o.refr=1;o.spout=1;o.h5=false;o.inj=lv('lans')?[]:[];o.roofOff=F.roof;o.bath=clamp(F.bath/fcap(),.15,1);o.scrapIn=clamp(F.solid/fcap(),0,1)}
 if(e>=4){o.inj=lv('lans')>=2?[-2.0-ROT,-2.7-ROT,2.6-ROT,-1.0-ROT]:[-1.0-ROT];o.kullInj=lv('kull')?0:-1;if(lv('kull'))o.inj=[-2.05-ROT].concat(o.inj);o.roofOff=F.roof;o.foam=lv('kull')>0;o.bath=clamp(F.bath/fcap(),.2,1)}
 if(e===5||e===6){o.car=true;o.roofOff=0;o.h4=false}
 return o}
function drawFurnace(){if(LOOK&&LK.drawFurnace&&!LKX.drawFurnace)return LK.drawFurnace();const x=F.x,y=F.y;if(!inView(x,y,260))return;const e=era(),tl=F.tilt;
 if(ET()==='conv'){const E=E_();SK2.converter(g,x,y,convR(),T,{tilt:tl,ld:e===2||e===7,blow:F.state==='melt'&&F.solid>0&&!F.stop&&!F.ch?1:0,lance:F.lance,hot:F.bath>0||F.solid>0?clamp(.35+.65*(F.bath+F.solid)/fcap(),0,1):0,tapping:F.state==='tapping'&&F.tapT>.6});drawConvCharge();return}
 if(ET()==='hold'||ET()==='ind'){drawIndF();return}
 if(ET()==='sm'){SK.smFurnace(g,x,y,T,{heat:clamp(.25+.75*F.bath/fcap(),0,1),door:F.ch?F.smDoor:-1,tapping:F.state==='tapping'&&F.tapT>.6,fire:F.state!=='tapping'});return}
 g.save();g.translate(x,y);g.rotate(tl*.25);SK.eaf(g,0,0,92,T,ROT,furnOpts());g.restore()}
/* supply plants (blue zone) and the pipes / belt that feed the furnace; flow animates with real use */
function drawSupply(){if(LOOK&&LK.drawSupply&&!LKX.drawSupply)return LK.drawSupply();if(!inView(800,170,360))return;if(FUT()&&futSupply())return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0;const lim=F.lim;
 const sp=s=>u(s)>.01?16+50*u(s):0;/* (19.12) an idle belt stands still */
 /* lime / dolomite: day silos → weigh hoppers → inclined belt to the roof 5th hole */
 if(lv('kalk')){const cols=['#e9e4d6','#c9a98a','#e9e4d6'];const n=min(3,1+floor(lv('kalk')/6));for(let i=0;i<3;i++){const sx=948+i*36;if(i<n){SK.silo(g,sx,86,15,cols[i]);SK.box(g,sx-7,106,14,11,'#3b4048','#17191c',2);g.fillStyle=u('kalk')>.02?'#5fd38d':'#565d67';g.fillRect(sx-4,109,8,3)}}
  const kItems=(g2,L,w2,tt)=>{if(u('kalk')<.01)return;const nn=max(6,floor(L/18));for(let i=0;i<nn;i++){const p=((RM?i/nn:tt*.1*(.4+u('kalk'))*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#c9a98a':'#e9e4d6';SK.circ(g2,p,(hsh(i)-.5)*w2*.5,1.8);g2.fill()}};
  if(era()===1){/* SM: lime/limestone went into the charging boxes with the scrap — belt to a hopper over the box rack, no roof feed */
   SK.belt(g,960,150,548,150,10,T,{trestle:true,speed:sp('kalk'),items:kItems});SK.belt(g,548,150,548,516,10,T,{trestle:true,speed:sp('kalk'),items:kItems});
   SK.box(g,532,512,32,22,'#3b4048','#17191c',3);g.fillStyle='#e9e4d6';g.fillRect(537,516,22,5)}
  else{const h5=e5();SK.belt(g,984,128,h5.x+4,h5.y-4,10,T,{trestle:true,speed:sp('kalk'),items:kItems})}
  if(lim==='kalk')limTag(928,68,112,56)}
 /* oxygen: LOX tank + vaporisers → pipe → valve skid → hoses/lances */
 if(lv('o2')){const vr=min(8,2+floor(lv('o2')/3));SK.loxTank(g,820,98,30);for(let i=0;i<vr;i++)SK.vaporiser(g,858+(i%4)*19,66+floor(i/4)*19,15,T,i);
  SK.pipe(g,[[848,150],[880,150],[880,218]],6,'#6fa8e8',T,{flow:u('o2')>.01?'#f4fbff':null,speed:sp('o2')});SK.valveSkid(g,858,218,44,34);
  const ip=ET()==='conv'?lanceTop():injPt(-1.0);SK.hose(g,880,252,920,300,ip.x,ip.y,4,'#6fa8e8',T,u('o2')>.01?'#f4fbff':null);
  if(lv('lans')===1){/* door lance manipulator */SK.box(g,ip.x+6,ip.y-26,22,18,'#4a5058','#111',2);SK.line(g,ip.x+16,ip.y-10,ip.x-14,ip.y+14,'#c9ced6',3)}
  if(lim==='o2')limTag(786,56,150,104)}
 /* carbon: silo → blow tank → pneumatic pipe to the injector in the wall */
 if(lv('kull')){SK.silo(g,700,96,30,'#4a4e55');SK.blowTank(g,748,150,13);SK.pipe(g,[[730,96],[748,96],[748,136]],5,'#55595f',T);
  const ip=injPt(-2.05);SK.pipe(g,[[748,164],[748,260],[ip.x-10,ip.y-24],[ip.x,ip.y]],6,'#2b2b2e',T,{flow:u('kull')>.01?'#0a0a0b':null,dash:[2,4],speed:sp('kull')*1.4});
  if(lim==='kull')limTag(666,60,98,108)}}
const e5=()=>({x:POS.F.x+Math.cos(-.9)*92*.55,y:POS.F.y+Math.sin(-.9)*92*.55});
/* the LD lance carriage: where the oxygen hose ends in the converter eras */
const lanceTop=()=>{const R=convR(),[mx,my]=SK2.convPt(F.x,F.y,R,0,1.05);return{x:mx+R*.3,y:my-R*2.5-R*.12}};
const injPt=a=>({x:POS.F.x+Math.cos(a)*92*.9,y:POS.F.y+Math.sin(a)*92*.9});
/* the limiting plant gets a pulsing red outline (the zone chip already names it, so no extra text) */
function limTag(x,y,w,h){const a=RM?1:.55+.45*Math.sin(T*5);g.save();g.globalAlpha=a;g.strokeStyle='#ff6b5a';g.lineWidth=3;g.setLineDash([8,5]);g.lineDashOffset=RM?0:-T*24;SK.rr(g,x-6,y-6,w+12,h+12,10);g.stroke();g.setLineDash([]);g.restore()}
/* slag pot + slag truck, electrode rack, electrode store */
function drawOvnSide(){if(LOOK&&LK.drawOvnSide&&!LKX.drawOvnSide)return LK.drawOvnSide();if(!inView(780,900,320))return;
 if(slagOn()&&CS()){const x=POS.pot.x,y=POS.pot.y,f=S.pot/potMax();drawCsSlag();txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14});const sy=POS.slagp;for(let i=0;i<9;i++){const a=i/9*TAU;drawSlag(sy.x+Math.cos(a)*56,sy.y+Math.sin(a)*36,10,i)}}
 else if(slagOn()){const x=POS.pot.x,y=POS.pot.y,f=S.pot/potMax();SK.shadow(g,x+4,y+8,34,28,.35);g.fillStyle='#3a3c40';circ(x,y,30);g.fill();g.strokeStyle='#1b1d20';g.lineWidth=3;circ(x,y,30);g.stroke();
  const gr=g.createRadialGradient(x-6,y-6,2,x,y,24);gr.addColorStop(0,mix('#3a3430','#ffb030',f));gr.addColorStop(1,mix('#2a2420','#c2410c',f));g.fillStyle=gr;circ(x,y,24*(.4+.6*f));g.fill();
  if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=4;circ(x,y,36);g.stroke()}
  txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14});
  const sy=POS.slagp;for(let i=0;i<9;i++){const a=i/9*TAU;drawSlag(sy.x+Math.cos(a)*56,sy.y+Math.sin(a)*36,10,i)}
  if(F.SB){const k=F.SB.t/6,p=k<.4?{x:lerp(sy.x,x,ease(k/.4)),y:lerp(sy.y,y+20,ease(k/.4))}:k<.6?{x,y:y+20}:{x:lerp(x,sy.x,ease((k-.6)/.4)),y:lerp(y+20,sy.y,ease((k-.6)/.4))};
   SK.box(g,p.x-26,p.y-18,52,36,'#e0b020','#5a4510',6);g.fillStyle='#16181c';for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.fillRect(p.x+a*22-4,p.y+b*18-4,8,8);if(k>.4&&k<.85){g.fillStyle='#3a3c40';circ(p.x,p.y,14);g.fill()}}}
 if(isEAF()){const x=POS.rack.x,y=POS.rack.y;g.setLineDash([5,4]);g.strokeStyle='#5b8fd0';g.lineWidth=2;SK.rr(g,x-42,y-28,84,56,8);g.stroke();g.setLineDash([]);SK.box(g,x-34,y-20,68,40,'#2b3038','#141619',4);for(let i=0;i<12;i++){const cx=x-26+(i%6)*10.4,cy=y-8+floor(i/6)*16;g.fillStyle=i<S.elek?'#2a2c31':'rgba(255,255,255,.06)';circ(cx,cy,4.4);g.fill();if(i<S.elek){g.fillStyle='#5a5f68';circ(cx-1,cy-1,1.6);g.fill()}}
  txt(t_('ELEKTRODER')+' '+Math.round(S.elek)+'/12',x,y-30,9.5,S.elek<2?C.danger:C.ui,800,'center',3);LOBS.push({x:x-46,y:y-37,w:92,h:14})}}
function drawStore(s){if(LOOK&&LK.drawStore&&!LKX.drawStore)return LK.drawStore(s);if(!s.open()||!inView(s.x,s.y,100))return;const x=s.x,y=s.y;
 const W2=s.store==='elek'?116:96;dpB(x-W2/2,y-30,W2,58,14);SK.box(g,x-W2/2,y-30,W2,58,'#5a4a36','#2a2016',5);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++)g.fillRect(x-W2/2+4+i*(W2-8)/4,y-26,(W2-8)/4-4,50);
 const n=ST[s.store]|0;for(let i=0;i<min(n,16);i++){const lay=floor(i/8),c=i%8,cx=x-W2/2+16+(c%4)*((W2-32)/3),cy=y-14+floor(c/4)*22-lay*5;drawItem({k:s.kind,kk:i%2},cx,cy,1.05)}
 labFix('st'+s.id,t_(({elek:'ELEKTRODER',kanal:'KANALSTEIN',hette:'HETTEPULVER'})[s.store])+' · '+n,x,y-40,9.5,C.ui)}
/* ---- ladles on the ladle car / under the crane ---- */
function drawLadle(L){if(LOOK&&LK.drawLadle&&!LKX.drawLadle)return LK.drawLadle(L);if(!inView(L.x,L.y,60))return;if(L.state==='carried')dpC(L.x+44,L.y+24,27,2);else dpC(L.x,L.y,26,LOOK&&FUT()?26:44);const f=L.sm>0?clamp(L.steel/L.sm,0,1):0,car=!carOn()&&(L.state==='park'||L.state==='filling'||(L.state==='await'&&hyp(L.x-POS.tap.x,L.y-POS.tap.y)<30));
 if(car)SK.car(g,L.x,L.y,66,52);
 const sc=L.state==='carried'?1.12:1;SK.ladle(g,L.x,L.y,26*sc,T,{r0:26,fill:L.steel>.01?max(.15,f):0,eye:L.state==='lf'||L.state==='cast',rot:L.arm!=null&&L.state!=='carried'?armA(L.arm)-PI/2:0});
 if(L.steel>.05&&L.state!=='filling'){const t=tf(L.steel)+' t';ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:L.x-w/2,y:L.y-50,w,h:16,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,11,C.moltenhi,800,'center',3)})}}
/* ---- the ladle car: a low rail car with a hydraulic table, four wheels on the 40 px gauge, a cable reel and a beacon ---- */
function drawLF(){if(LOOK&&LK.drawLF&&!LKX.drawLF)return LK.drawLF();if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,200))return;if(FUT()&&futLF())return;const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),R=44;
 if(!carOn())SK.rail(g,cx-70,cx+70,cy,40);
 /* alloy bins → weigh hopper → chute into the roof */
 const bins=['#8a8f99','#c9ced6','#6f747c','#2b2b2e','#dfe3e8','#b8b0a0'];const nb=2+min(4,floor(lv('lfq')/3));for(let i=0;i<nb;i++)SK.box(g,cx-70+i*24,POS.bins.y-26,20,20,bins[i],'rgba(0,0,0,.5)',2);
 SK.box(g,cx-12,POS.bins.y+6,24,14,'#3b4048','#17191c',2);SK.pipe(g,[[cx,POS.bins.y+20],[cx,cy-R*.62-10],[cx-8,cy-R*.62]],5,'#8a8f96',T);
 if(L)SK.parts(6,1.4,8,T,(f,a)=>{g.fillStyle=bins[floor(a*nb*.99)];SK.circ(g,cx,lerp(POS.bins.y+20,cy-R*.62,f),1.8);g.fill()});
 if(L)drawLadle(L);
 SK.shadow(g,cx+4,cy+6,R,R*.9,.3);g.fillStyle='#5c6f84';SK.circ(g,cx,cy,R);g.fill();[.92,.78,.64].forEach(r=>{g.strokeStyle='rgba(170,190,210,.55)';g.lineWidth=2;SK.circ(g,cx,cy,R*r);g.stroke()});
 g.fillStyle='#bfae92';SK.circ(g,cx,cy,R*.34);g.fill();
 if(L){const fl=RM?.7:.5+.5*Math.abs(Math.sin(T*17));const gr=g.createRadialGradient(cx,cy,0,cx,cy,R*.4);gr.addColorStop(0,`rgba(240,244,255,${.6+.35*fl})`);gr.addColorStop(.6,'rgba(255,140,40,.3)');gr.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gr;SK.circ(g,cx,cy,R*.42);g.fill()}
 const E=[[cx-R*.15,cy],[cx+R*.08,cy-R*.13],[cx+R*.08,cy+R*.13]];E.forEach(e=>{g.fillStyle='#c27a3e';SK.circ(g,e[0],e[1],4.6);g.fill();g.fillStyle='#1d1e22';SK.circ(g,e[0],e[1],3.4);g.fill()});
 /* wire feeder spools */
 for(let i=0;i<2;i++){const x=cx+R+14+i*26,y=cy-R-8;g.fillStyle='#2a2d33';SK.circ(g,x,y,11);g.fill();g.strokeStyle='#8b939e';g.lineWidth=1;for(let k=1;k<3;k++){SK.circ(g,x,y,k*4);g.stroke()}const a=RM?0:T*(L?3:0)+i;SK.line(g,x,y,x+Math.cos(a)*10,y+Math.sin(a)*10,'#f5c518',1.5)}}
/* ---- blokkstøping: bottom plate with up to 12 moulds around the trumpet, runners under the plate ---- */
const MOULD=[];{const xs=[-88,-50,50,88],ys=[-52,0,52];for(const y of ys)for(const x of xs)MOULD.push([x,y])}MOULD.sort((a,b)=>hyp(a[0],a[1])-hyp(b[0],b[1]));
function drawPit(){if(LOOK&&LK.drawPit&&!LKX.drawPit)return LK.drawPit();if(FUT()&&futPit())return;const p=POS.pit;if(!inView(p.x,p.y,200))return;const PW_=240,PH=168,x0=p.x-PW_/2,y0=p.y-PH/2;
 SK.shadow(g,p.x+4,p.y+6,PW_*.52,PH*.52,.3);SK.box(g,x0,y0,PW_,PH,'#565b62','#2a2d31',6);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let x=x0+14;x<x0+PW_;x+=22){g.beginPath();g.moveTo(x,y0+3);g.lineTo(x,y0+PH-3);g.stroke()}
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),solidK=st==='solid'?PIT.t/pt.solid:st==='strip'?1:0;
 const hotK=st==='pour'?1:st==='solid'?1-solidK*.5:st==='strip'?.5-.3*min(1,PIT.t/pt.strip):0,lift=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 for(let i=0;i<n;i++){const m=MOULD[i];g.strokeStyle='#2a2b2f';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+m[0],p.y+m[1]);g.stroke();
  if(pour||hotK>0){g.strokeStyle=heat(pour?.9*min(1,f*3):hotK*.8);g.lineWidth=3.2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+m[0]*(pour?min(1,f*3):1),p.y+m[1]*(pour?min(1,f*3):1));g.stroke()}g.lineCap='butt'}
 g.fillStyle='#4b4f56';circ(p.x,p.y,13);g.fill();g.fillStyle='#b06a3a';circ(p.x,p.y,9);g.fill();g.fillStyle=pour?heat(.95):'#1a1512';circ(p.x,p.y,5.5);g.fill();
 for(let i=0;i<MOULD.length&&i<slotsMax();i++){const m=MOULD[i],mx=p.x+m[0],my=p.y+m[1];
  if(i<n){if(lift>0){SK.ingot(g,mx,my,11,hotK*.9);g.globalAlpha=1-lift*.9}SK.mould(g,mx,my-lift*30,17,st==='pour'?f:st==='idle'||st==='prep'?0:1,hotK);g.globalAlpha=1;
   if(st==='solid')SK.parts(4,1.8,i*9+3,T,(ff,a,b)=>{g.fillStyle=`rgba(255,${200+50*a|0},120,${(1-ff)*.9})`;SK.circ(g,mx+(a-.5)*14,my+(b-.5)*14,.8+1.2*(1-ff));g.fill()})}
  else if(i<n+S.kok.slots)SK.mould(g,mx,my,17,0,0);
  else{g.strokeStyle='rgba(244,241,234,.2)';g.setLineDash([3,3]);g.lineWidth=1.5;g.strokeRect(mx-15,my-15,30,30);g.setLineDash([])}}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y0+PH+12,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y0+PH+20,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,y0+PH+20,60*k,4)}
 if(st==='strip'){const k=lift;g.fillStyle='#3a3f47';g.fillRect(x0-10,y0-20-k*30,PW_+20,10);g.fillStyle=C.hazard;g.fillRect(x0-10,y0-20-k*30,PW_+20,3)}
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y0+PH+12,11,C.danger,800,'center',3)}
function drawKok(){if(LOOK&&LK.drawKok&&!LKX.drawKok)return LK.drawKok();if(FUT()&&futKok())return;const p=POS.koklag;if(inView(p.x,p.y,90)){SK.box(g,p.x-60,p.y-30,120,64,'#3a3e45','#16181c',5);const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);
  for(let i=0;i<nr;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y-16+floor(i/6)*18,7.5,0,0,{top:false});
  for(let i=0;i<nc;i++)SK.mould(g,p.x-46+(i%6)*18.4,p.y+20,7.5,.8,clamp(cool[i]/coolT(),0,1)*.7,{top:false});
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);for(let i=0;i<n;i++)SK.mould(g,k.x-30+(i%4)*20,k.y-12+floor(i/4)*16,7.5,.8,.75,{top:false});labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.molten)}}
/* ---- stranggjuting, top-down: ladle turret → tundish on its car → copper moulds → spray chamber → withdrawal/straightener → torch/shear → run-out → cooling bed ---- */
const TD={x0:1420,x1:1460,y0:670,y1:986},MCX=1474,PBX=1436,WSX=1542;/* tundish shell, mould centre x, shroud impact x, withdrawal units */
const castV=()=>110*(1+.1*lv('caster'));
/* butterfly turret: concrete plinth, slewing ring, two forked lifting arms (the ladles are drawn on top by the ladle pass) */
function drawTurret(){if(LOOK&&LK.drawTurret&&!LKX.drawTurret)return LK.drawTurret();const x=TUR.x,y=TUR.y,R=TUR.R,two=lv('turret')>0;
 SK.shadow(g,x+4,y+6,34,31,.32);g.fillStyle='#4a4e55';circ(x,y,32);g.fill();g.strokeStyle='#2a2c30';g.lineWidth=2;circ(x,y,32);g.stroke();
 g.fillStyle='#24272c';for(let i=0;i<8;i++){const a=i/8*TAU+PI/8;circ(x+Math.cos(a)*28,y+Math.sin(a)*28,1.7);g.fill()}
 g.strokeStyle='#8b939e';g.lineWidth=3.2;circ(x,y,23);g.stroke();
 g.strokeStyle='#4e535b';g.lineWidth=1.3;g.beginPath();for(let i=0;i<28;i++){const a=CAST.ang+i/28*TAU;g.moveTo(x+Math.cos(a)*20.5,y+Math.sin(a)*20.5);g.lineTo(x+Math.cos(a)*25.6,y+Math.sin(a)*25.6)}g.stroke();
 g.lineCap='round';g.lineJoin='round';
 for(let s=0;s<2;s++){const a=armA(s),ca=Math.cos(a),sa=Math.sin(a),P=(d,p)=>[x+ca*d-sa*p,y+sa*d+ca*p],live=two||s===CAST.arm;
  const pth=()=>{g.beginPath();let q=P(R,-31);g.moveTo(q[0],q[1]);q=P(15,-31);g.lineTo(q[0],q[1]);q=P(15,31);g.lineTo(q[0],q[1]);q=P(R,31);g.lineTo(q[0],q[1])};
  /* lifting cylinder from the column to the fork */const c0=P(4,0),c1=P(17,0);SK.line(g,c0[0],c0[1],c1[0],c1[1],'#2a2d31',9);SK.line(g,c0[0],c0[1],c1[0],c1[1],'#9aa2ad',4);
  pth();g.strokeStyle=live?'#5a4510':'#2c2a26';g.lineWidth=9;g.stroke();pth();g.strokeStyle=live?'#c79a1e':'#6b6556';g.lineWidth=5.5;g.stroke();
  for(const p of[-31,31]){const q=P(R,p);g.fillStyle='#1d1f23';circ(q[0],q[1],4.6);g.fill();g.fillStyle=live?'#8b939e':'#4a4e55';circ(q[0],q[1],2.2);g.fill()}
  if(!live){/* parked arm: locking pin, no ladle position until the turret upgrade */const q=P(15,0);g.fillStyle='#d24b3a';circ(q[0],q[1],3);g.fill()}}
 g.lineCap='butt';g.lineJoin='miter';
 g.fillStyle='#3b4048';circ(x,y,13);g.fill();g.strokeStyle=C.hazard;g.lineWidth=2.4;g.setLineDash([4,3]);g.lineDashOffset=-CAST.ang*13;circ(x,y,11.5);g.stroke();g.setLineDash([]);
 g.fillStyle='#6b7079';circ(x,y,5);g.fill()}
/* tundish ("fordeler"): refractory-lined trough with lid on a car on rails; pouring box with dams at the shroud, a stopper per strand, overflow box */
function drawTundish(n){if(LOOK&&LK.drawTundish&&!LKX.drawTundish)return LK.drawTundish(n);const{x0,x1,y0,y1}=TD,lev=CAST.tlev,py=TUR.y,w=x1-x0,fl=RM?.8:.75+.25*Math.sin(T*9);
 for(const rx of[x0+5,x1-5]){g.fillStyle='#24272c';g.fillRect(rx-2.5,y0-34,5,y1-y0+56);g.fillStyle='#9aa2ad';g.fillRect(rx-1,y0-34,2,y1-y0+56)}
 /* car frame and wheels at both ends */
 for(const by of[y0-10,y1+2]){SK.box(g,x0-7,by,w+14,9,'#3d434b','#15171a',2);g.fillStyle='#15171a';for(const rx of[x0+5,x1-5])g.fillRect(rx-3,by-3,6,15)}
 /* overflow / emergency box at the north end */
 SK.box(g,x0+4,y0-32,w-8,18,'#4a3a30','#1b1612',3);g.fillStyle='#2a1d18';g.fillRect(x0+8,y0-28,w-16,10);g.fillStyle='#7a5a48';g.fillRect(x0+w/2-3,y0-16,6,8);
 SK.shadow(g,x0+w/2+4,(y0+y1)/2+6,w/2+4,(y1-y0)/2+2,.3);
 SK.box(g,x0,y0,w,y1-y0,'#5d6168','#1d2024',5);g.fillStyle='#8a6450';SK.rr(g,x0+2.5,y0+2.5,w-5,y1-y0-5,4);g.fill();
 /* lid in sections, lifting lugs on the shell */
 g.fillStyle='#454a52';SK.rr(g,x0+4.5,y0+4.5,w-9,y1-y0-9,3);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;
 for(let yy=y0+80;yy<y1-20;yy+=80){g.beginPath();g.moveTo(x0+5,yy);g.lineTo(x1-5,yy);g.stroke()}
 if(lev>.05){g.strokeStyle=rgba('#ff8a20',.25+.4*lev*fl);g.lineWidth=1.2;g.beginPath();for(let yy=y0+80;yy<y1-20;yy+=80){g.moveTo(x0+8,yy+1.2);g.lineTo(x1-8,yy+1.2)}g.stroke()}
 g.fillStyle='#2a2d31';for(let yy=y0+40;yy<y1;yy+=80){g.fillRect(x0-3,yy-4,3,8);g.fillRect(x1,yy-4,3,8)}
 /* pouring box: lid opening at the shroud, impact pad and two dams that calm the flow */
 const ox=x0+6,ow=20,oy=py-16,oh=32;g.fillStyle='#2a1d18';g.fillRect(ox,oy,ow,oh);
 if(lev>.02){g.fillStyle=heat(.55+.4*lev*fl);g.globalAlpha=.35+.65*lev;g.fillRect(ox+1,oy+1,ow-2,oh-2);g.globalAlpha=1}
 g.fillStyle='#c9b08a';g.fillRect(ox,oy-2,ow,3);g.fillRect(ox,oy+oh-1,ow,3);
 g.strokeStyle='rgba(60,40,30,.8)';g.lineWidth=1.4;g.strokeRect(PBX-6,py-6,12,12);
 /* one nozzle per strand: stopper rod on a lever + mechanism at the inside edge; unused nozzles are plugged */
 for(let i=0;i<8;i++){const y=SY(i),nx=x1-8,dn=y>py?1:-1;
  if(i<n){g.fillStyle='#2a1d18';circ(nx,y,5);g.fill();if(lev>.02&&(!CAST.flow||laneOn(i,n,CAST.nOn))){/* a closed strand's stopper is shut */g.fillStyle=heat(.6+.38*lev*fl);g.globalAlpha=.4+.6*lev;circ(nx,y,4.2);g.fill();g.globalAlpha=1}
   SK.line(g,nx,y,x0+9,y+7*dn,'#1d1f23',2.6);SK.line(g,nx,y,x0+9,y+7*dn,'#9aa2ad',1.2);SK.box(g,x0+5,dn>0?y+3:y-12,8,9,'#3d4756','#14171c',2);g.fillStyle='#d24b3a';g.fillRect(x0+6.5,dn>0?y+4.5:y-10.5,2,2);
   g.fillStyle='#2a2c30';circ(nx,y,2.6);g.fill();g.fillStyle='#8b939e';circ(nx-.7,y-.7,1);g.fill()}
  else{g.fillStyle='#5a5f66';circ(nx,y,4);g.fill();g.strokeStyle='#2a2d31';g.lineWidth=1;circ(nx,y,4);g.stroke()}}}
/* ladle shroud: a ceramic tube from the ladle's slide gate into the pouring box. While attached it is drawn after the ladles
   (it hangs under the gate); otherwise the manipulator holds it parked beside the tundish (drawn in drawCaster). */
const SHM={x:1404,y:902};
function gatePt(L){const a=armA(L.arm==null?CAST.arm:L.arm)-PI/2,c=Math.cos(a),s=Math.sin(a);return[L.x+c*17-s*16,L.y+s*17+c*16]}
function drawShroud(){if(LOOK&&LK.drawShroud&&!LKX.drawShroud)return LK.drawShroud();if(!B_('strang')||!inView(TD.x0,TUR.y,140))return;const Lc=LADLES.find(l=>l.state==='cast');if(!Lc||CAST.rf<1)return;
 const top=gatePt(Lc),bot=[PBX,TUR.y];g.lineCap='round';SK.line(g,top[0],top[1],bot[0],bot[1],'#3a3e45',7.5);SK.line(g,top[0],top[1],bot[0],bot[1],'#ddd8cc',4.6);g.lineCap='butt';
 g.fillStyle='#6b7079';circ(top[0],top[1],4.2);g.fill();g.fillStyle='#2a2d31';circ(bot[0],bot[1],4.4);g.fill();
 if(CAST.pour){g.fillStyle=`rgba(255,${210+35*(RM?.5:Math.sin(T*11))|0},120,.95)`;circ(bot[0],bot[1],2.8);g.fill()}}
function drawShroudPark(){if(LOOK&&LK.drawShroudPark&&!LKX.drawShroudPark)return LK.drawShroudPark();const on=LADLES.some(l=>l.state==='cast')&&CAST.rf>=1,x=SHM.x,y=SHM.y;
 SK.shadow(g,x+2,y+3,8,7,.3);g.fillStyle='#2a2d31';circ(x,y,6);g.fill();g.fillStyle='#c79a1e';circ(x,y,3);g.fill();
 if(on){SK.line(g,x,y,x+12,y-10,'#1d1f23',4);SK.line(g,x,y,x+12,y-10,'#c79a1e',2);return}
 SK.line(g,x,y,x-9,y-7,'#1d1f23',4);SK.line(g,x,y,x-9,y-7,'#c79a1e',2);/* parked shroud in the manipulator fork, collar up */g.lineCap='round';SK.line(g,x-11,y-8,x-15,y+14,'#3a3e45',8);SK.line(g,x-11,y-8,x-15,y+14,'#cfc6b4',5);g.lineCap='butt';g.fillStyle='#6b7079';circ(x-11,y-8,4);g.fill();g.fillStyle='#2a2d31';circ(x-11,y-8,2);g.fill()}
function drawCaster(){if(LOOK&&LK.drawCaster&&!LKX.drawCaster)return LK.drawCaster();if(FUT()&&futCaster())return;if(!B_('strang')||!inView(1540,830,320))return;const n=nStr(),flow=CAST.flow,cx=CUTX(),v=castV(),nOn=flow?min(n,CAST.nOn||n):n,osc=RM?0:Math.sin((CAST.pos||0)*TAU*2.2);/* strands move with the controlled casting speed (CAST.pos); closed strands stand still */
 /* floor: run-out table bed, spray chamber pit, cooling bed */
 g.fillStyle='#1d2025';g.fillRect(1488,TD.y0-6,52,TD.y1-TD.y0+12);
 g.fillStyle='#2a2d33';g.fillRect(1568,TD.y0+2,84,TD.y1-TD.y0-4);
 SK.box(g,1652,668,110,326,'#30343b','#15171a',4);
 const step=RM||!bedRun()?0:Math.sin(T*2.4)*2.5;/* walking-beam cooling bed: fixed and moving notched rails (they walk only with billets on them) */
 g.strokeStyle='#565c65';g.lineWidth=2;g.beginPath();for(let r=0;r<6;r++){const xx=1662+r*18,dy=r%2?step:0;g.moveTo(xx,674+dy);for(let yy=674;yy<988;yy+=10){g.lineTo(xx+3,yy+5+dy);g.lineTo(xx,yy+10+dy)}}g.stroke();
 drawTurret();drawTundish(n);drawShroudPark();
 /* mould water manifold along the mould row */
 g.fillStyle='#2f5f8a';g.fillRect(TD.x1+1,TD.y0+4,3,TD.y1-TD.y0-8);
 /* the strand glow: one gradient from the mould exit to the cutter, shared by all strands */
 let sg=null;if(flow){sg=g.createLinearGradient(MCX+11,0,cx,0);sg.addColorStop(0,heat(.97));sg.addColorStop(.3,heat(.8));sg.addColorStop(.62,heat(.66));sg.addColorStop(1,heat(.56))}
 const off=RM?0:((CAST.pos||0)*v)%9;
 const l0=lv('endless')&&B_('strang')?n-nOn:0;/* first running strand (strands close from the top with the endless line) */
 for(let i=0;i<8;i++){const y=SY(i),on=i<n,fl=flow&&laneOn(i,n,nOn);
  if(!on){/* not bought yet: covered mould position, bare floor */SK.box(g,MCX-11,y-11,22,22,'#2a2d33','#15171a',3);g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();g.moveTo(MCX-7,y-7);g.lineTo(MCX+7,y+7);g.moveTo(MCX+7,y-7);g.lineTo(MCX-7,y+7);g.stroke();
   SK.box(g,WSX,y-12,26,24,'#24272c',null,3);continue}
  /* run-out rollers */
  for(let rx=1572;rx<1650;rx+=10){g.fillStyle='#4f555e';g.fillRect(rx,y-8,4,16);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(rx,y-8,1.4,16)}
  /* strand from the mould through the spray chamber to the cutter, with moving oscillation marks */
  if(fl){g.fillStyle=sg;g.fillRect(MCX+10,y-4.5,cx-MCX-10,9);g.fillStyle='rgba(60,20,10,.1)';for(let xx=1540+off;xx<cx;xx+=9)g.fillRect(xx,y-4.5,1,9);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(MCX+10,y-4.5,cx-MCX-10,2)}
  /* copper mould tube in its water jacket on the oscillating table */
  const o=osc*.7;SK.box(g,MCX-11,y-11+o*.4,22,22,'#3d4756','#14171c',3);g.fillStyle='#b87333';g.fillRect(MCX-7-o*.3,y-7-o*.3,14+o*.6,14+o*.6);g.fillStyle='#e0a070';g.fillRect(MCX-7-o*.3,y-7-o*.3,14+o*.6,2);
  g.fillStyle=fl?heat(.9+.08*(RM?.5:Math.sin(T*13+i))):'#2a1a14';g.fillRect(MCX-4.5,y-4.5,9,9);
  g.fillStyle='#6fa8e8';g.fillRect(MCX-11,y-3,2.5,6);
  if(fl&&CAST.tlev>.02){/* open stream from the metering nozzle into the mould */g.strokeStyle='rgba(255,236,170,.95)';g.lineWidth=2;g.beginPath();g.moveTo(TD.x1-8,y);g.lineTo(MCX,y);g.stroke()}
  /* withdrawal & straightening unit: two driven roll pairs, drive motor below */
  SK.box(g,WSX,y-13,26,5,'#3d4756','#14171c',2);SK.box(g,WSX,y+8,26,5,'#3d4756','#14171c',2);
  for(const rx of[WSX+6,WSX+19]){g.fillStyle='#8b939e';g.fillRect(rx-3,y-8,6,16);g.fillStyle='rgba(0,0,0,.35)';const k=fl&&!RM?(((CAST.pos||0)*v*.25)%4):0;g.fillRect(rx-3,y-8+k*4,6,1.5);g.fillRect(rx-3,y-8+((k*4+8)%16),6,1.5)}
  SK.box(g,WSX+7,y+13,12,6,'#2f5f8a','#14171c',1.5)}
 /* spray chamber: header pipes across the strands with spray fans, steam rising from the cooling water */
 g.fillStyle='#3d434b';g.fillRect(1488,TD.y0-8,52,5);g.fillRect(1488,TD.y1+3,52,5);
 /* water manifolds at both ends, spray headers along each strand with nozzles aimed at it */
 g.fillStyle='#2f5f8a';g.fillRect(1488,TD.y0-4,3,TD.y1-TD.y0+8);g.fillRect(1537,TD.y0-4,3,TD.y1-TD.y0+8);
 for(let i=0;i<n;i++){const y=SY(i);g.fillStyle='#3a6f9e';g.fillRect(1490,y-10,48,2);g.fillRect(1490,y+8,48,2);
  if(flow&&laneOn(i,n,nOn)){g.fillStyle='rgba(190,225,255,.3)';g.beginPath();for(let hx=1496;hx<1536;hx+=12){g.moveTo(hx,y-8);g.lineTo(hx-3,y-4.5);g.lineTo(hx+3,y-4.5);g.closePath();g.moveTo(hx,y+8);g.lineTo(hx-3,y+4.5);g.lineTo(hx+3,y+4.5);g.closePath()}g.fill()}}
 if(flow){if(RM){g.fillStyle='rgba(235,240,245,.18)';for(let i=0;i<nOn;i++){SK.circ(g,1508,SY(l0+i)-14,9);g.fill()}}
  else SK.parts(10+nOn*2,.55,9,T,(f,a,b)=>{const y=SY(l0+floor(b*nOn*.999));g.fillStyle=`rgba(235,240,245,${.3*(1-f)})`;SK.circ(g,1492+a*44+f*6,y-6-f*20,3+f*9);g.fill()})}
 /* billets: cut pieces on the run-out; when the strand has stopped, the uncut tails */
 for(const r of CAST.run){if(r.x>cx)SK.billetBar(g,r.x-40,SY(r.lane),40,9,.5);else if(!(flow&&laneOn(r.lane,n,nOn)))SK.billetBar(g,max(MCX+12,r.x-40),SY(r.lane),min(40,r.x-MCX-12),9,.55);if(r.dd&&r.x>ARCHX+20)defRing(max(MCX+12,r.x-40),SY(r.lane),min(40,r.x-MCX-12))}
 /* cooling bed: billets walk across and cool from orange to grey */
 for(const b of CAST.bed){const k=b.it.hot?clamp(.62-(b.va||0)*.055,.07,.62):.07;SK.billetBar(g,1658,b.y,98,7,k);if(b.it.dd)defRing(1658,b.y,98)}
 /* the endless strand runs on past the cutter (it is not cut) */
 if(elOn()&&flow&&elDiv()<.6){const y=SY(n-1);g.fillStyle=sg||heat(.6);g.fillRect(MCX+10,y-4.5,cx-MCX-10,9)}
 /* cutters: hydraulic shear (old) or torch cutting machine (upgrade) */
 for(let i=0;i<n;i++){const y=SY(i),cut=CAST.cut.find(c=>c.lane===i),ph=cut?cut.t/.6:0,bx=cx;
  if(!lv('torch')){SK.box(g,bx-9,y-16,18,32,'#6b6f76','#1d1f23',2);SK.hazardBar(g,bx-9,y-16,18,4);g.fillStyle='#2a2c30';g.fillRect(bx-1.5,y-11,3,22);if(cut&&ph<.3){g.fillStyle=`rgba(255,250,220,${1-ph/.3})`;g.fillRect(bx-3,y-10,6,20)}}
  else{const carX=bx-6+(cut?ph*10:0);g.fillStyle='#6d6358';g.fillRect(bx-22,y-15,44,1.6);g.fillRect(bx-22,y+13.5,44,1.6);
   SK.box(g,carX-6,y-16,12,32,'#4a5058','#1b1e22',2);SK.hazardBar(g,carX-6,y-16,12,3);SK.line(g,carX-3,y-16,carX-3,y-21,'#d24b3a',1.4);SK.line(g,carX+2,y-16,carX+2,y-21,'#3a8fd0',1.4);
   if(cut&&ph<.8){const ny=lerp(y-6,y+6,ph/.8);g.fillStyle='#b87333';circ(carX+6,ny,2.4);g.fill();if(!RM)SK.parts(10,3,i*7,T,(ff,a,b)=>{g.fillStyle=`rgba(255,${190+60*a|0},${90+80*b|0},${1-ff})`;SK.circ(g,carX+6+(a-.3)*10*ff,ny+ff*16,1+1.2*(1-ff));g.fill()})}
   else{g.fillStyle='#b87333';circ(carX+6,y-6,2);g.fill()}}}
 drawCastTech(n,nOn)}
/* ---- downstream stations ---- */
function nodeQ(id){const n=NODE[id];return n.in.length+(n.cur?1:0)}
function drawGjv(){if(LOOK&&LK.drawGjv&&!LKX.drawGjv)return LK.drawGjv();if(FUT()&&futGjv())return;if(!B_('vv')||!inView(POS.gjv.x,POS.gjv.y,200))return;const x0=2035,x1=2275,y0=520,h=160,walk=lv('bjelke')>0,fl=i=>RM?.7:.5+.5*Math.sin(T*9+i*1.7),busy=!!NODE.gjv.cur;
 SK.shadow(g,(x0+x1)/2+4,y0+h/2+5,(x1-x0)/2+6,h/2+4,.3);SK.box(g,x0-6,y0-6,x1-x0+12,h+12,'#5a5f66','#1c1e22',5);SK.box(g,x0,y0,x1-x0,h,'#2a1d18',null,3);
 for(let i=0;i<10;i++){const bx=x0+12+i*24;[y0-3,y0+h+3].forEach(by=>{g.fillStyle=`rgba(255,${120+80*fl(i)|0},40,${busy?.5+.4*fl(i+2):.25})`;SK.circ(g,bx,by,2.4);g.fill()})}
 const q=min(14,nodeQ('gjv')),n=NODE.gjv,pp=n.cur?n.p:0;
 if(walk){const P=1.8,st=RM||!(q||busy)?0:T/P,f=st-floor(st),up=f<.25?ease(f/.25):f<.6?1:f<.8?1-ease((f-.6)/.2):0;g.fillStyle='rgba(120,130,140,.35)';for(let r=0;r<3;r++)g.fillRect(x0+4,y0+24+r*48-(up*2),x1-x0-8,3)}
 for(let i=0;i<q;i++){const x=x1-14-i*16-(walk?0:pp*6);if(x<x0+4)break;g.fillStyle=SK.heat(clamp((x-x0)/(x1-x0)*.9+.05,0,1));g.fillRect(x,y0+10,8,h-20)}
 if(!walk&&q){const rx=x0-40+pp*8;SK.box(g,rx,y0+h/2-8,30,16,'#4a5058','#111',2)}
 const sp=RM?.6:max(0,Math.sin(T*3));if(busy)SK.parts(8,2.5,y0,T,(f,a)=>{g.fillStyle=`rgba(160,210,255,${.7*(1-f)*sp})`;SK.circ(g,x1+8+f*14,y0+h/2+(a-.5)*30*f,1.5);g.fill()})}
const STANDS=[[2330,'H'],[2366,'V'],[2402,'H'],[2448,'V'],[2484,'H'],[2540,'H'],[2576,'V'],[2612,'H']];
function drawVV(){if(LOOK&&LK.drawVV&&!LKX.drawVV)return LK.drawVV();if(FUT()&&futVV())return;if(!B_('vv')||!inView(2600,600,320))return;const y=600,n=NODE.vv,busy=!!n.cur,loop=RM?12:12+6*Math.sin(T*2.2);
 g.fillStyle='#2a2d33';g.fillRect(2310,y-10,320,20);
 if(busy){g.lineCap='round';const xs=[2296].concat(STANDS.map(a=>a[0])).concat([2640]);for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],w=max(1.6,7-i*.7);g.beginPath();g.moveTo(a,y);if(a===2484){g.lineTo(2498,y);g.bezierCurveTo(2508,y,2510,y+loop,2512,y+loop);g.bezierCurveTo(2522,y+loop,2526,y,2540,y)}else g.lineTo(b,y);g.strokeStyle=SK.heat(.84-i*.01);g.lineWidth=w;g.stroke()}g.lineCap='butt'}
 STANDS.forEach(([x,k])=>{if(k==='H'){SK.line(g,x,y+30,x,y+52,'#5b616a',3);SK.box(g,x-11,y+50,22,20,'#3d4756','#14171c',3)}else{SK.line(g,x,y-30,x,y-52,'#5b616a',3);SK.box(g,x-11,y-70,22,20,'#3d4756','#14171c',3)}
  const hw=k==='H'?30:15;SK.shadow(g,x+3,y+4,13,hw+4,.3);SK.box(g,x-10,y-hw,20,hw*2,'#6b7079','#1d2024',3);if(k==='H'){g.fillStyle='#b9c1cb';g.fillRect(x-4,y-hw+5,8,hw*2-10)}else{g.fillStyle='#b9c1cb';SK.circ(g,x,y-7,5.5);g.fill();SK.circ(g,x,y+7,5.5);g.fill()}});
 /* cooling bed with notched rakes */
 SK.box(g,2650,420,236,362,'#2e3238','#15171a',4);for(let x=2662;x<2880;x+=18){g.fillStyle='#4b5058';g.fillRect(x,424,3,354)}
 const fl=rate('o:vv'),P=1.2,st=RM||fl<.01?0:T/P,f=st-floor(st),lift=f<.4?ease(f/.4):1,nb=min(18,Math.round(Math.sqrt(fl)*3)+(busy?3:0));
 for(let r=0;r<nb;r++){const yy=770-(r+lift)*19;if(yy<430)continue;g.fillStyle=SK.heat(clamp(.7-r*.04,.1,1));g.fillRect(2656,yy-1.6,224,3.2)}}
function drawTC(){if(LOOK&&LK.drawTC&&!LKX.drawTC)return LK.drawTC();if(FUT()&&futTC())return;if(!B_('tc')||!inView(POS.tc.x,POS.tc.y,160))return;const y=600,busy=!!NODE.tc.cur;
 if(busy)for(let x=2930;x<3126;x+=2){const k=x<2960?.8:x<3060?lerp(.8,.12,clamp((x-2960)/30,0,1)):lerp(.12,.42,clamp((x-3060)/60,0,1));g.fillStyle=SK.heat(k);g.fillRect(x,y-3,2.4,6)}
 SK.shadow(g,3010,y+6,70,30,.3);SK.box(g,2950,y-26,120,52,'#3d4756','#14171c',5);g.fillStyle='rgba(58,143,208,.5)';g.fillRect(2954,y-22,112,44);
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){g.fillStyle='#9cc8ff';SK.circ(g,2962+i*14,y-14+j*28,2.2);g.fill()}
 if(busy)SK.parts(14,.35,6,T,(f,a)=>{g.fillStyle=`rgba(230,236,242,${.36*(1-f)})`;SK.circ(g,2960+a*100-f*20,y-30-f*42,5+f*12);g.fill()})}
/* (19.12) the Stelmor fans run (and are heard) while rod is being laid – not while the line waits */
function stelRun(){return!!(NODE.stel&&NODE.stel.cur)||rate('o:stel')>.01}
/* the caster's walking-beam bed steps only while it carries billets or the strands run */
function bedRun(){return CAST.flow||CAST.bed.length>0}
function drawStel(){if(LOOK&&LK.drawStel&&!LKX.drawStel)return LK.drawStel();if(FUT()&&futStel())return;if(!B_('stel')||!inView(POS.stel.x+150,150,360))return;const y=150,busy=!!NODE.stel.cur;
 g.fillStyle=busy?SK.heat(.8):'#3a2018';g.fillRect(2622,y-2,60,4);SK.box(g,2630,y-16,48,32,'#3d4756','#14171c',4);for(let i=0;i<6;i++){g.strokeStyle='#8b939e';g.lineWidth=2;g.beginPath();g.moveTo(2636+i*7,y-10);g.lineTo(2640+i*7,y+10);g.stroke()}
 g.fillStyle=busy?SK.heat(.7):'#3a2018';g.fillRect(2678,y-1.5,70,3);SK.box(g,2690,y-12,44,24,'#2f5f8a','#14171c',4);g.fillStyle='rgba(160,210,255,.4)';g.fillRect(2694,y-8,36,16);
 SK.box(g,2800,y-40,200,80,'#2a2d33','#111',4);{const sr=stelRun();for(let i=0;i<5;i++)SK.fan(g,2822+i*40,y,12,sr?T:0,lv('stelmor')?12:6)}
 g.save();g.beginPath();g.rect(2802,y-40,196,80);g.clip();if(busy){const off=RM?0:(T*14)%5;for(let i=-2;i<42;i++){const x=2800+i*5+off;const k=clamp(.62-(x-2800)/200*.55,.08,1);g.strokeStyle=SK.heat(k);g.lineWidth=1.6;SK.ell(g,x,y,22,34,0);g.stroke()}}g.restore();
 SK.shadow(g,2774,y+4,22,22,.3);g.fillStyle='#4a5058';SK.circ(g,2772,y,21);g.fill();const a0=RM?0:T*14*(busy?1:0);g.strokeStyle=busy?SK.heat(.75):'#5a3a2a';g.lineWidth=2.4;g.beginPath();for(let s=0;s<=1;s+=.04){const a=a0+s*TAU*1.5,r=4+s*14;s?g.lineTo(2772+Math.cos(a)*r,y+Math.sin(a)*r):g.moveTo(2772+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke();
 g.fillStyle='#3a3f46';SK.circ(g,3040,y,22);g.fill();g.strokeStyle='#8b939e';g.lineWidth=1.5;SK.circ(g,3040,y,22);g.stroke()}
function drawNett(){if(LOOK&&LK.drawNett&&!LKX.drawNett)return LK.drawNett();if(FUT()&&futNett())return;if(!B_('nett')||!inView(POS.nett.x,POS.nett.y,200))return;const busy=!!NODE.nett.cur,P=.9,st=RM?.5:T/P,f=st-floor(st),adv=busy?(f<.35?ease(f/.35):1):0,step=16,off=busy?(floor(st)%1000+adv)*step:0;
 const ys=[];for(let i=0;i<8;i++)ys.push(120+i*14);
 SK.coilTop(g,3196,140,15,'#8a7a6a');SK.coilTop(g,3196,196,15,'#8a7a6a');
 SK.box(g,3222,110,20,110,'#3b4048','#111',3);ys.forEach(y=>{g.fillStyle='#a7774f';g.fillRect(3242,y-1,170,2)});
 for(let x=3330+(off%step);x<3412;x+=step){g.fillStyle='#b98a62';g.fillRect(x-1,ys[0]-6,2,ys[7]-ys[0]+12)}
 SK.shadow(g,3320,168,12,64,.3);SK.box(g,3310,96,20,150,'#4a5058','#1d2024',3);SK.hazardBar(g,3310,96,20,5);
 const fl=busy&&f>.4&&f<.8;ys.forEach(y=>{SK.box(g,3312,y-4,16,8,'#2a2d33','#111',2);if(fl){const gr=g.createRadialGradient(3320,y,0,3320,y,8);gr.addColorStop(0,'rgba(235,245,255,.98)');gr.addColorStop(1,'rgba(120,170,255,0)');g.fillStyle=gr;SK.circ(g,3320,y,8);g.fill()}})}
function drawKob(){if(LOOK&&LK.drawKob&&!LKX.drawKob)return LK.drawKob();if(FUT()&&futKob())return;if(!B_('kob')||!inView(POS.kob.x,POS.kob.y,200))return;const busy=!!NODE.kob.cur;
 g.fillStyle='#2a2d33';g.fillRect(3262,880,156,24);g.fillStyle='rgba(255,255,255,.07)';for(let x=3264;x<3418;x+=8)g.fillRect(x,880,3,24);
 for(let i=0;i<2;i++){const x=3300+i*80,y=960;SK.shadow(g,x+3,y+4,24,22,.3);g.fillStyle='#4a5058';SK.circ(g,x,y,22);g.fill();g.strokeStyle='#22262b';g.lineWidth=2;SK.circ(g,x,y,22);g.stroke();
  const a=busy?NODE.kob.p*PI/2*(i?-1:1):0;g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#c9ced6';SK.circ(g,14,0,4);g.fill();g.restore();g.fillStyle='#2a2d33';SK.circ(g,x,y,6);g.fill();
  if(busy){g.strokeStyle=C.rebar;g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(x-40,y);g.lineTo(x,y);g.lineTo(x+Math.cos(a+PI/2)*26,y+Math.sin(a+PI/2)*26);g.stroke();g.lineCap='butt'}}}
function drawPileK(k){if(LOOK&&LK.drawPileK&&!LKX.drawPileK)return LK.drawPileK(k);const p=PR[k].pile,a=PILE[k];if(!pileOn(k)||!inView(p.x,p.y,80))return;const n=min(a.length,32);
 g.fillStyle='rgba(0,0,0,.22)';SK.rr(g,p.x-42,p.y-34,84,68,8);g.fill();g.setLineDash([6,5]);g.strokeStyle='rgba(245,197,24,.45)';g.lineWidth=2;SK.rr(g,p.x-42,p.y-34,84,68,8);g.stroke();g.setLineDash([]);
 for(let i=0;i<n;i++){const lay=floor(i/8),c=i%8,cx=p.x-22+(c%4)*15,cy=p.y-6+floor(c/4)*16-lay*5;
  if(k==='pig')drawPig(cx+4,cy,.75);else if(k==='ingot')SK.ingot(g,cx+4,cy,7,0);else if(k==='billet')SK.billetBar(g,p.x-32,p.y+18-(i%8)*5-lay*2,64,4,.06);else if(k==='coil')SK.coilTop(g,cx+4,cy,8,'#7a6a5c');else if(k==='mesh')drawMesh(p.x,p.y+14-i*3,2.2);else if(k==='bent')drawBent(cx+4,cy,1.3);else if(k==='cage')drawCage(cx+4,cy,1.1);else SK.bundle(g,p.x-30,p.y+12-(i%8)*6-lay*2,60,3,[.15,.5,.85],k==='tcore'?'#3a4350':k==='ebar'?'#4a4f58':C.rebar)}
 if(lv('pass')&&AUTO()&&n&&k!=='pig'&&k!=='ingot')qrTag(p.x+34,p.y-26,6);
 const top=a.length?a[a.length-1]:{k,t:1,q:qLF()},pr=val(top)*BASEP()*gm()/max(.001,top.t),n1=a.length+' '+t_('stk'),n2=krT(pr),pn=t_(PR[k].n);
 ctx.font=`800 9.5px ${FONT}`;let PW=ctx.measureText(pn).width;ctx.font=`700 9px ${FONT}`;PW=Math.ceil(max(88,PW+14,ctx.measureText(n1+' · '+n2).width+14));const hw=PW/2;
 LBL.push({k:'p'+k,x:p.x-hw,y:p.y+38,w:PW,h:30,pr:1,ax:p.x,f:(lx,ly)=>{g.fillStyle='rgba(16,19,26,.9)';SK.rr(g,lx,ly,PW,30,8);g.fill();g.strokeStyle='rgba(245,197,24,.6)';g.lineWidth=1;SK.rr(g,lx+.5,ly+.5,PW-1,29,8);g.stroke();txt(pn,lx+hw,ly+9,9.5,C.ui,800);txt(n1+' · '+n2,lx+hw,ly+21,9.5,C.coin,700)}})}
/* ---- converters: charging animation (scrap box, then the råjern ladle) and the råjern station at the steel plant ---- */
const convR=()=>era()===2||era()===7?72:58;
const convMouth=()=>SK2.convPt(F.x,F.y,convR(),F.tilt,1.05);
function hmLadlePos(){const c=F.ch,hp=POS.hmL;
 if(ET()==='conv'&&c&&c.hm>0){const k=c.t/c.dur;if(k>.36&&k<.95){const[mx,my]=convMouth(),kk=(k-.36)/.59,go=ease(min(1,kk*3)),back=kk>.8?ease((kk-.8)/.2):0,f=go-back;return{x:lerp(hp.x,mx-40,f),y:lerp(hp.y,my-46,f),lift:f,pour:kk>.3&&kk<.8?1:0,to:[mx,my]}}}
 if(ET()==='sm'&&F.hmCh){const h=F.hmCh,k=h.t/h.dur,f=k<.2?ease(k/.2):k>.85?1-ease((k-.85)/.15):1,dx=F.x-85-34,dy=F.y+60;return{x:lerp(hp.x,dx,f),y:lerp(hp.y,dy,f),lift:f,pour:k>.2&&k<.85?1:0,to:[F.x-85-6,F.y+60]}}
 return{x:hp.x,y:hp.y,lift:0,pour:0}}
function drawHMStation(){if(LOOK&&LK.drawHMStation&&!LKX.drawHMStation)return LK.drawHMStation();if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const p=hmLadlePos(),hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1);
 SK.car(g,hp.x,hp.y,62,50);dpB(hp.x-31,hp.y-25,62,50,14);if(p.lift>.05)dpC(p.x+40*p.lift,p.y+20*p.lift,25,4);else dpC(p.x,p.y,24,42);
 if(p.lift>0){SK.line(g,p.x-8,p.y-70,p.x-8,p.y-20,'#15161a',1.5);SK.line(g,p.x+8,p.y-70,p.x+8,p.y-20,'#15161a',1.5);SK.box(g,p.x-16,p.y-80,32,12,'#c79a1e','#5a4510',3)}
 SK.ladle(g,p.x,p.y,24*(1+.12*p.lift),T,{r0:24,fill:S.hm>.05||p.pour?max(.25,f):0,eye:false});
 const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;
 LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.moltenhi,800,'center',3)})}
function drawConvCharge(){if(LOOK&&LK.drawConvCharge&&!LKX.drawConvCharge)return LK.drawConvCharge();const c=F.ch;if(!c||ET()!=='conv')return;const k=c.t/c.dur,[mx,my]=convMouth();
 if(c.s>0&&k>.1&&k<.5){const kk=(k-.1)/.4,mv=ease(min(1,kk*2)),bx=lerp(POS.drop.x+84,mx-36,mv),by=lerp(POS.drop.y,my-34,mv),rot=kk>.5?-(kk-.5)*2.2:0;
  SK.line(g,bx-10,by-60,bx-10,by-12,'#15161a',1.4);SK.line(g,bx+10,by-60,bx+10,by-12,'#15161a',1.4);
  g.save();g.translate(bx,by);g.rotate(rot);SK.box(g,-28,-14,56,28,'#4a5058','#1b1e22',3);if(kk<.7)for(let q=0;q<8;q++)SK.chunk(g,-20+(q%4)*13,-6+floor(q/4)*11,4,hsh(q),SK.SCRAPC[q%5]);g.restore();
  if(kk>.55)SK.parts(10,2.5,5,T,(ff,a)=>SK.chunk(g,lerp(bx-24,mx,ff)+(a-.5)*10,lerp(by,my,ff)+ff*ff*8,3,a,SK.SCRAPC[floor(a*4.99)%5]))}}
function drawHMPour(){if(LOOK&&LK.drawHMPour&&!LKX.drawHMPour)return LK.drawHMPour();if(!usesHM())return;if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220)){const p=hmLadlePos();stream(G.torpPour[0],G.torpPour[1],p.x-3,p.y-2,.6)}
 const p=hmLadlePos();if(!p.pour||!p.to)return;stream(p.x+16,p.y-8,p.to[0],p.to[1],.75)}
/* ---- råjernsverk ---- */
const RJX=POS.rjF.x,RJY=POS.rjF.y;
function rjRun(){return rjClosed()?0:clamp(RJ.rate/max(.01,RJ.rp*.5),0,1)}
function drawCoke(){if(LOOK&&LK.drawCoke&&!LKX.drawCoke)return LK.drawCoke();const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,u=rjSupCap('koks')>0?clamp(rate('s:koks')/(rjSupCap('koks')*60),0,1):0;
 if(!n){for(let i=0;i<26;i++){g.fillStyle=i%2?'#1e1e22':'#2b2b2e';SK.circ(g,-660+hsh(i)*90,170+hsh(i*3)*44,3+hsh(i*5)*3);g.fill()}if(!rjClosed())labFix('koks',t_('KOKS KJØPES INN'),-616,232,10,C.uidim)}
 for(let i=0;i<3;i++){if(i>=n)continue;const x=-690+i*52;SK2.cyl(g,x,214,22,0,80,'#3a3c42','#6a6e76',26);SK2.cap(g,x,214-80*OK,22,'#4a4e55')}
 const items=(g2,L,w2,tt)=>{if(!n||u<.01)return;const nn=max(6,floor(L/16));for(let i=0;i<nn;i++){const p=((RM?i/nn:tt*.08*(.4+u)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#1e1e22':'#3a3a40';SK.circ(g2,p,(hsh(i)-.5)*w2*.5,2.2);g2.fill()}};
 const cs=rjRun()>0?16+50*u:0;/* (19.12) the coke belt stands while the blast furnace does not run (starved or closed) */SK.belt(g,-540,224,-540,640,10,T,{trestle:true,speed:cs,items});SK.belt(g,-540,640,-500,664,10,T,{speed:cs,items})}
function drawCowpers(){if(LOOK&&LK.drawCowpers&&!LKX.drawCowpers)return LK.drawCowpers();if(rjEra()){/* electric furnace: three single-phase transformers instead of hot-blast stoves */
  for(let i=0;i<3;i++){const x=-450+i*80,y=236;SK.box(g,x-28,y-46,56,44,'#8a8a84','rgba(0,0,0,.45)',4);for(let k=0;k<6;k++){g.fillStyle=k%2?'#5c5c56':'#a3a39c';g.fillRect(x-30+k*11,y-4,6,9)}
   g.save();g.translate(x,y-28);g.fillStyle='#f5c518';g.beginPath();g.moveTo(0,-7);g.lineTo(6,5);g.lineTo(-6,5);g.closePath();g.fill();g.fillStyle='#111';g.fillRect(-.8,-3,1.6,5);g.restore()}
  if(!rjClosed())labFix('mva',Math.round(rjPow()*400)+' MVA',-370,178,9,C.ui);return}
 const lvC=lv('cowper'),n=lvC?min(4,1+floor(lvC/5)):0,on=rjRun()>0,act=n?floor((RM?0:T)/5)%n:-1;
 if(!n){SK.box(g,-300,200,64,40,'#4a4f56','#1b1e22',4);SK.fan(g,-268,220,12,T,on?10:0);if(!rjClosed())labFix('kaldbl',t_('KALDBLÅST'),-268,254,10,C.uidim)}
 /* hot-blast main to the bustle pipe, gas main from the dust catcher to the burners */
 SK.pipe(g,[[-150,330],[-150,176],[-480,176]],5,'#55595f',T);
 if(n)SK.pipe(g,[[-490,226],[-214,226],[-214,470],[-262,486]],9,'#7a5a4a',T,{flow:on?'#ffb070':null,speed:30});
 for(let i=0;i<4;i++){const x=-470+i*70;if(i<n)SK2.cowper(g,x,240,T,i===act,on)}}
function drawRJ(){if(LOOK&&LK.drawRJ&&!LKX.drawRJ)return LK.drawRJ();if(rjGone()||!inView(-368,570,560))return;if(FUT()&&futRJ())return;const cl=rjClosed(),run=rjRun(),el=rjEra();
 drawOreTrain();drawCoke();drawCowpers();
 /* dust catcher + downcomer */
 SK2.cyl(g,-150,426,24,0,110,'#55595f','#9aa2ac',28);SK2.cap(g,-150,426-112*OK,22,'#6a7078');
 /* skip incline (or charging belt) to the top */
 const top=el?[RJX-30,RJY-128*OK]:[RJX-24,RJY-300*OK],bot=[POS.skip.x+6,POS.skip.y-18];
 SK.line(g,bot[0]-5,bot[1],top[0]-5,top[1],'#3a3f46',4);SK.line(g,bot[0]+5,bot[1]+3,top[0]+5,top[1]+3,'#3a3f46',4);
 for(let i=1;i<10;i++){const k=i/10;SK.line(g,lerp(bot[0]-5,top[0]-5,k),lerp(bot[1],top[1],k),lerp(bot[0]+5,top[0]+5,k),lerp(bot[1]+3,top[1]+3,k),'#2a2d33',2)}
 {const ph=RM?.5:(RJ.skipT*.3)%2,k=ph<1?ph:2-ph,sx=lerp(bot[0],top[0],k),sy=lerp(bot[1],top[1],k);SK.box(g,sx-9,sy-8,18,14,'#c79a1e','#5a4510',3);if(ph<1){g.fillStyle='#6b3d33';SK.circ(g,sx,sy-5,4);g.fill()}}
 /* cast house runners: iron to the torpedo, overflow to the pig-casting machine */
 const th=SK2.bfTap(RJX,RJY),runr=[[th[0],th[1]],[-200,604],[-150,640],[-112,668]];
 SK.pipe(g,runr,10,'#3b2b24',T,{flow:RJ.tapping&&!RJ.overflow&&!cl?heat(.95):null,dash:[6,4],speed:40,cap:'butt'});
 SK.pipe(g,[[-150,640],[-40,640]],8,'#3b2b24',T,{flow:RJ.overflow>0&&!cl?heat(.95):null,dash:[6,4],speed:40,cap:'butt'});
 /* furnace */
 if(el)SK2.elFurnace(g,RJX,RJY,T,{run,tapping:RJ.tapping});else SK2.blastFurnace(g,RJX,RJY,T,{run,tapping:RJ.tapping,bell:!RM&&(T%3)<.4&&run>0});
 if(!el)SK.pipe(g,[[RJX+18,RJY-366*OK],[RJX+18,RJY-410*OK],[-150,RJY-410*OK],[-150,426-112*OK]],12,'#6a7078',T);
 else SK.pipe(g,[[RJX+50,RJY-150*OK],[RJX+50,RJY-200*OK],[-150,RJY-200*OK],[-150,426-112*OK]],10,'#6a7078',T);
 if(el){/* flexible cables from the transformers to the electrode holders */for(let i=0;i<3;i++){const E=[[0,-27],[-26,13.5],[26,13.5]][i];SK.hose(g,-450+i*80,226,-380+i*40,300,RJX+E[0],RJY+E[1]-222*OK,4,'#141518',T)}}
 /* top gas puffs */
 if(run>0)SK.parts(5,.5,21,T,(f,a)=>{g.fillStyle=`rgba(190,190,195,${.18*(1-f)*run})`;SK.circ(g,-150+(a-.5)*20,426-130*OK-f*40,6+f*12);g.fill()});
 /* pig-casting machine: chain of moulds down to the pig pile */
 {const x=-40,y0=640,y1=900,mv=RJ.overflow>0&&!cl;g.fillStyle='#2a2d33';g.fillRect(x-9,y0,18,y1-y0);const off=mv&&!RM?(T*40)%16:0;
  for(let y=y0+off;y<y1;y+=16){const k=(y-y0)/(y1-y0);g.fillStyle=mv?heat(clamp(.8-k*.9,.05,1)):'#3a3f46';g.fillRect(x-7,y,14,11)}
  SK.box(g,x-14,y0-8,28,12,'#4a5058','#111',2)}
 if(cl){/* closed: desaturate and darken the whole råjernsverk (cheap blend modes, no canvas filter) */g.save();const z0=ZN.rjsup,z1=ZN.rj;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(18,20,24,.42)';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.restore();const a=.85;g.globalAlpha=a;SK.box(g,RJX-60,RJY-40,120,28,'rgba(16,19,26,.9)','rgba(255,255,255,.2)',8);txt(t_('NEDLAGT'),RJX,RJY-26,14,C.uidim,800);g.globalAlpha=1}
 /* malm buffer at the top */
 if(!cl){const t=t_('SKIP')+' '+tf(S.rj.ore)+'/'+skipCap()+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'skip',x:POS.skip.x-w/2,y:POS.skip.y+44,w,h:15,pr:1,ax:POS.skip.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,RJ.starve>1.5?C.danger:C.ui,800,'center',3)})}}
function drawTorps(){if(LOOK&&LK.drawTorps&&!LKX.drawTorps)return LK.drawTorps();G.torpPour=null;if(era()>=8){drawP5Cars();return}const e7=era()===7;if(rjClosed()&&!e7||!inView(e7?-200:220,700,e7?900:700))return;const cl=false;
 for(const t of TORPS){if(cl&&t.i>0)continue;const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring;SK2.torpedo(g,t.x,y,130,k,T,{tilt:pour?.9:0});dpB(t.x-62,y-12,124,22,30);
  if(pour){/* (19.12) from the tilted mouth (same formula as SK2.torpedo), drawn after the ladle station (drawHMPour) */const ro=.9;G.torpPour=[t.x+9,y-16*OK-17*.55*Math.cos(ro)+17*.7*Math.sin(ro)]}
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-48,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.moltenhi,800,'center',3)})}}
 /* tap stream into the car at the cast house */
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow&&!cl){if(e7)stream(ESFG.x1+8,ESFG.cy-26,tc.x,POS.torpA-16*OK-9,.6);else stream(-112,668,tc.x,POS.torpA-16*OK-9,.6)}}
/* ---- mothballed plants on the reserve plots: drawn once, cold, into a sprite that is darkened and greyed ---- */
function mbSprite(u){const G2=mbGeo(u),M=MBU[u],z=G2.z,W2=z.x1-z.x0,H2=z.y1-z.y0,K=2,c=document.createElement('canvas');c.id='ov';c.width=W2*K;c.height=H2*K;const q=c.getContext('2d');
 q.scale(K,K);q.translate(-z.x0,-z.y0);const{cx,cy}=G2;
 q.fillStyle='rgba(0,0,0,.22)';q.beginPath();q.ellipse(cx,cy+8,150,M.kind==='sm'?110:128,0,0,TAU);q.fill();
 if(M.kind==='conv'){if(M.torp){const y=G2.torpY;q.fillStyle='#2b2620';for(let x=z.x0+18;x<z.x0+330;x+=8)q.fillRect(x,y-13,3.4,26);q.fillStyle='#5a4e44';q.fillRect(z.x0+16,y-9,316,2.6);q.fillRect(z.x0+16,y+7,316,2.6);
   SK2.torpedo(q,z.x0+92,y,130,0,0,{tilt:0});SK2.torpedo(q,z.x0+246,y,130,0,0,{tilt:0})}
  SK2.converter(q,cx,cy,M.R,0,{tilt:0,ld:!!M.ld,blow:0,lance:0,hot:0,tapping:false})}
 else if(M.kind==='sm'){q.save();q.translate(cx,cy);q.rotate(-PI/2);q.scale(.8,.8);SK.smFurnace(q,0,0,0,{heat:0,door:-1,tapping:false,fire:false,cold:true});q.restore()}
 else{const A={tap:-PI/2,door:0,car:PI/2,h4:-2.4-ROT,h5:-.9-ROT};SK.eaf(q,cx,cy,80,0,ROT,{a:A,trafo:M.e>=4?2:1,arc:0,tapping:false,slag:false,ductAng:-2.4-ROT,duct:84,smoke:false,refr:M.e===3?1:0,spout:M.e===3?1:0,h5:false,roofOff:0,bath:.2})}
 /* cold and dark: grey it, then darken only where the plant was drawn */
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(70,74,82,.55)';q.fillRect(0,0,c.width,c.height);q.fillStyle='rgba(12,14,18,.35)';q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='source-over';
 /* hazard tape across the access + a stencil on the floor */
 return c}
function drawMB(){if(LOOK&&LK.drawMB&&!LKX.drawMB)return LK.drawMB();if(FUT()&&futMB())return;for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const G2=mbGeo(u);if(!G2)continue;const z=G2.z;if(!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,260))continue;
  if(!MBC[u])continue;try{ctx.drawImage(MBC[u],z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}catch(e){}
  /* stencil + chain: mothballed */const t=t_('LAGT NED');txt(t,G2.cx,G2.cy+(MBU[u].kind==='sm'?112:116),12,'rgba(244,241,234,.42)',800,'center');LOBS.push({x:G2.cx-50,y:G2.cy+104,w:100,h:22})}}
/* ---- the control room (arc-furnace eras): a glazed room by the ladle bay with a mimic wall and the furnace, ladle-crane and caster desks ---- */
function drawCR(){if(LOOK&&LK.drawCR&&!LKX.drawCR)return LK.drawCR();if(!AUTO())return;if(FUT()&&futCR())return;const b=CRB;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return;
 ctx.fillStyle='rgba(20,30,40,.75)';rr(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0,12);ctx.fill();ctx.strokeStyle='rgba(127,224,255,.55)';ctx.lineWidth=2;rr(b.x0+1,b.y0+1,b.x1-b.x0-2,b.y1-b.y0-2,12);ctx.stroke();
 /* the mimic wall: the plant as a lit diagram */
 const wx=b.x0+10,wy=b.y0,ww=b.x1-b.x0-20;ctx.fillStyle='#0d1117';rr(wx,wy,ww,18,4);ctx.fill();
 for(let i=0;i<6;i++){const x=wx+6+i*(ww-12)/6,on=RM?.8:.55+.45*Math.sin(T*1.7+i);ctx.fillStyle=rgba(i===1?C.molten:i===3?'#5fd38d':'#7fe0ff',.35+.5*on);ctx.fillRect(x,wy+4,(ww-12)/6-4,10)}
 const k=F.state==='tapping'?1:0;
 desk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||k>0,G.ctl==='furnace'?1:null,seatsAt('ovn'));
 desk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',G.crane==='ose'?1:null);
 if(B_('strang'))desk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 /* whoever holds a desk gets a ring */
 for(const d of ctlDesks()){if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(24,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+20)/2);ctx.strokeStyle=rgba(C.good,.9);ctx.lineWidth=2.5;rr(d.x-hw,d.y-14,2*hw,42,8);ctx.stroke()}}}
/* ---- automatic transport car (driverless): flat deck, beacon, the load on top ---- */
/* ---- cranes ---- */
/* (the cranes themselves are drawn in 5m_cranes.js: overhead travelling cranes seen from above, per era) */
function drawCraneBridge(c){if(LOOK&&LK.drawCraneBridge&&!LKX.drawCraneBridge)return LK.drawCraneBridge(c);if(!c.built())return;const t0=performance.now();crnDraw(c);CRNC.fms+=performance.now()-t0}
/* ---- vehicles: sale trucks, train, ship, feeder, ore train, ladle car, AGVs and the sweeper are in 5m_vehicles.js ---- */
/* zoomed far out (below PLAY_ZMIN a pad in its real size would be a few pixels): every pad the player can pay for now is drawn
   like the real pad – dark tile, dashed yellow frame, the up-arrow (or build/hire icon) and its price – at a fixed size on screen,
   so the overview shows the same thing as close up. (18.12, Ørjan: "why are they swapped for other yellow icons?")
   Pads that would cover each other on screen merge into one tile with "+n"; the plates with names come back when zooming in. */
function drawPadDots(){const S2=15/zoom,pu=RM?1:.85+.15*Math.sin(T*4),L=[];
 for(const d of PADS){if(d.x<-9000||!vis(d)||!payable(d))continue;let c;try{c=cost(d)}catch(e){continue}const paid=S.paid[paidKey(d)]||0;if(!(c<=S.money+paid+.01)||!inView(d.x,d.y,S2*3))continue;
  let m=null;for(const o of L)if(Math.abs(o.x-d.x)<S2*2.1&&Math.abs(o.y-d.y)<S2*2.1){m=o;break}
  if(m){m.n++;if(c<m.c){m.c=c;m.k=d.kind}}else L.push({x:d.x,y:d.y,c,k:d.kind,n:1})}
 const fs='800 '+(S2*.62)+'px system-ui,sans-serif';
 for(const o of L){const x=o.x,y=o.y,s=S2*pu,bld=o.k==='build';
  ctx.fillStyle='rgba(0,0,0,.4)';rr(x-s+S2*.12,y-s+S2*.16,2*s,2*s,s*.35);ctx.fill();
  ctx.fillStyle=bld?'rgba(14,32,52,.96)':'rgba(22,25,32,.96)';rr(x-s,y-s,2*s,2*s,s*.35);ctx.fill();
  ctx.setLineDash([s*.32,s*.2]);ctx.strokeStyle='#ffd600';ctx.lineWidth=s*.14;rr(x-s,y-s,2*s,2*s,s*.35);ctx.stroke();ctx.setLineDash([]);
  /* icon: up-arrow for upgrades and hires, a small crane hook outline for builds */
  ctx.strokeStyle='#ffd600';ctx.lineWidth=s*.16;ctx.lineCap='round';ctx.beginPath();
  if(bld){ctx.moveTo(x-s*.45,y-s*.1);ctx.lineTo(x,y-s*.55);ctx.lineTo(x+s*.45,y-s*.1);ctx.moveTo(x-s*.3,y-s*.1);ctx.lineTo(x-s*.3,y+s*.05);ctx.lineTo(x+s*.3,y+s*.05);ctx.lineTo(x+s*.3,y-s*.1)}
  else{ctx.moveTo(x-s*.38,y-s*.12);ctx.lineTo(x,y-s*.5);ctx.lineTo(x+s*.38,y-s*.12)}ctx.stroke();ctx.lineCap='butt';
  ctx.fillStyle='#fff';ctx.font=fs;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(kr(o.c),x,y+s*.48);
  if(o.n>1){const bx=x+s*.85,by=y-s*.85,br=S2*.42;ctx.fillStyle='#ffd600';circ(bx,by,br);ctx.fill();ctx.fillStyle='#1a1400';ctx.font='900 '+(S2*.5)+'px system-ui,sans-serif';ctx.fillText('+'+(o.n-1),bx,by+S2*.02)}}
 G.padDots=L.length;if(L.length&&!G.zoHint&&G.mode==='play'){G.zoHint=1;toast(t_('Zoom inn for å se og kjøpe oppgraderinger'))}}
function drawCash(z){if(!z.open()||!z.cash||z.cash<1)return;const cp=cashAt(z),x=cp.x,y=cp.y;if(!inView(x,y,60))return;
 const n=clamp(Math.ceil(Math.log2(z.cash+1)*.9),1,14);shadow(x+2,y+8,22,8,.3);
 for(let i=0;i<n;i++){const yy=y+4-i*3.2,r=(i*1.7)%3-1.5;ctx.fillStyle=i%2?'#3f8f5a':'#4fa86b';ctx.fillRect(x-17+r,yy-5,34,8);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-17+r,yy-5,34,1.5);ctx.fillStyle='#2b6b41';circ(x+r,yy-1,2.4);ctx.fill()}
 const t=kr(z.cash);ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+10,ty=y-n*3.2-14;LOBS.push({x:x-20,y:y-n*3.2-6,w:40,h:n*3.2+16});
 LBL.push({k:'c'+z.id,x:x-w/2,y:ty-8,w,h:16,pr:3,ax:x,f:(lx,ly)=>{txt(t,lx+w/2,ly+8,11,C.coin,800,'center',3)}})}
function star(x,y,r){ctx.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr2=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2)}ctx.closePath()}
/* pad name label: world-space box above the pad (shared by drawing, the label solver and the layout test).
   Row pads (upgrades + hire) are compact: a 48 px tile and a fixed-width label (name on ≤ 2 lines, level/helpers under it). */
const LABC={};
function wrap2(t,mw,fs){ctx.font=`800 ${fs}px ${FONT}`;const W=x=>ctx.measureText(x).width,flat=t.replace(/­/g,'');if(W(flat)<=mw)return[flat];
 let best=null,bw=1e9;for(let i=0;i<t.length;i++){const c=t[i];if(c!==' '&&c!=='­'&&c!=='-')continue;const a=(t.slice(0,i)+(c==='-'?'-':c==='­'?'-':'')).replace(/­/g,''),b=t.slice(i+1).replace(/­/g,'');if(!a||!b)continue;const m=max(W(a),W(b));if(m<bw){bw=m;best=[a,b]}}
 return best&&bw<=mw?best:null}
function padLab(d){const row=d.kind==='up'||d.kind==='hire';
 if(row){const s=24,w=d.lw||74,nm=d.kind==='up'?padTitle(d.u):hName(d.h),sub=padSub(d),key=nm+'|'+w+'|'+sub;let c=LABC[key];
  if(!c){let fs=10,lines=null;for(;fs>=7.5;fs-=.5){lines=wrap2(nm,w-8,fs);if(lines)break}if(!lines){fs=7.5;lines=[nm.replace(/­/g,'')]}
   let sf=9;ctx.font=`600 ${sf}px ${FONT}`;while(ctx.measureText(sub).width>w-6&&sf>7){sf-=.5;ctx.font=`600 ${sf}px ${FONT}`}
   c=LABC[key]={lines,fs,sf,h:lines.length*(fs+1)+sf+8};if(Object.keys(LABC).length>600)for(const k in LABC)delete LABC[k]}
  return{x:d.x-w/2,y:d.y-s-3-c.h-goalLift(d),w,h:c.h,nm,sub,s,lines:c.lines,fs:c.fs,sf:c.sf}}
 const s=d.kind==='build'?34:30,nm=padName(d),sub=padSub(d);
 ctx.font=`800 11px ${FONT}`;let w=ctx.measureText(nm).width;ctx.font=`600 9px ${FONT}`;w=max(w,ctx.measureText(sub).width,60)+16;
 return{x:d.x-w/2,y:d.y-s-34-goalLift(d),w,h:28,nm,sub,s}}
/* (19.12, Ørjan) the goal pad's name plate moves up to make room for the goal arrow, which stays with its tip on the pad */
function goalLift(d){return gCache.x===d.x&&gCache.y===d.y&&!G.crane&&!END.on&&G.mode==='play'?42/zoom:0}
function drawRowLab(L,lx,ly,urg,maks){ctx.fillStyle=urg?'rgba(48,14,12,.94)':'rgba(16,19,26,.9)';rr(lx,ly,L.w,L.h,7);ctx.fill();ctx.strokeStyle=urg?rgba(C.danger,.9):'rgba(255,255,255,.1)';ctx.lineWidth=urg?1.5:1;rr(lx+.5,ly+.5,L.w-1,L.h-1,7);ctx.stroke();
 let y=ly+3.5+(L.fs+1)/2;for(const t of L.lines){txt(t,lx+L.w/2,y,L.fs,maks?C.uidim:C.ui,800);y+=L.fs+1}txt(L.sub,lx+L.w/2,y-(L.fs+1)/2+L.sf/2+1.5,L.sf,maks?C.good:urg?'#ffb0a6':C.uidim,maks?800:600)}
function drawUpPads(){layoutPads();for(const d of PADS){const maks=padMaks(d);if(!maks&&!vis(d)||!inView(d.x,d.y,90))continue;const pres=d.kind==='prestige',bld=d.kind==='build',row=d.kind==='up'||d.kind==='hire';
 if(maks){/* maxed: small dim tile with a check mark, keeps its place in the row */const L=padLab(d);ctx.fillStyle='rgba(22,25,32,.7)';rr(d.x-16,d.y-16,32,32,9);ctx.fill();ctx.strokeStyle=rgba(C.good,.6);ctx.lineWidth=2;rr(d.x-16,d.y-16,32,32,9);ctx.stroke();
  ctx.beginPath();ctx.moveTo(d.x-7,d.y);ctx.lineTo(d.x-2,d.y+5);ctx.lineTo(d.x+8,d.y-6);ctx.stroke();LOBS.push({x:d.x-16,y:d.y-16,w:32,h:32});
  LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:1,ax:null,fix:1,f:(lx,ly)=>drawRowLab(L,lx,ly,false,true)});continue}
 const c=cost(d),paid=S.paid[paidKey(d)]||0,pr=pres?0:paid/max(1,c),aff=pres?presGain()>0:d.kind==='restart'&&!restartOK(d.u)?false:S.money+paid>=c,urg=padUrgent(d),s=bld?34:row?24:30,pl=aff&&!RM?.5+.5*Math.sin(T*6):-1;
 ctx.save();ctx.translate(d.x,d.y);const rd=row?9:12;
 ctx.fillStyle='rgba(0,0,0,.35)';rr(-s+3,-s+4,2*s,2*s,rd);ctx.fill();ctx.fillStyle=bld?'rgba(14,32,52,.95)':pres?'rgba(40,32,10,.94)':urg?'rgba(44,16,14,.95)':'rgba(22,25,32,.94)';rr(-s,-s,2*s,2*s,rd);ctx.fill();
 /* an affordable pad pulses with a ring around its frame; the price and icon stay still (review C4) */if(pl>=0){ctx.strokeStyle=rgba(C.hazard,.25+.45*pl);ctx.lineWidth=2.5;rr(-s-3-2*pl,-s-3-2*pl,2*s+6+4*pl,2*s+6+4*pl,rd+3);ctx.stroke()}
 if(pr>0){ctx.save();rr(-s,-s,2*s,2*s,rd);ctx.clip();ctx.fillStyle=rgba(C.good,.75);ctx.fillRect(-s,s-2*s*pr,2*s,2*s*pr);ctx.restore()}
 if(urg){ctx.strokeStyle=C.danger;ctx.lineWidth=3;rr(-s,-s,2*s,2*s,rd);ctx.stroke()}
 else{ctx.setLineDash(row?[6,4]:[7,5]);ctx.lineDashOffset=RM?0:-T*20;ctx.strokeStyle=aff?C.hazard:bld?'rgba(111,183,255,.75)':'rgba(244,241,234,.5)';ctx.lineWidth=row?2.5:3;rr(-s,-s,2*s,2*s,rd);ctx.stroke();ctx.setLineDash([])}
 if(urg){/* FLASKEHALS badge: red corner dot with a white bar (no text) */ctx.fillStyle=C.danger;circ(s-2,-s+2,6.5);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(s-3,-s-1.5,2,5);ctx.fillRect(s-3,-s+4.5,2,2)}
 /* locked after a purchase: TRYKK on top (instead of the icon), the next price stays below */
 if(d.lock&&aff){/* NESTE only blinks when the next level is affordable */const a=RM?1:.85+.15*Math.sin(T*6);ctx.globalAlpha=a;txt(t_('NESTE'),0,row?-7:-8,row?10:11,C.good,800);ctx.globalAlpha=1}
 else if(row){ctx.save();ctx.translate(0,-7);ctx.scale(.8,.8);icon(d,0,0);ctx.restore()}else icon(d,0,-8);
 const lockR=d.kind==='restart'&&!restartOK(d.u),ct=lockR?t_('LÅST'):kr(Math.ceil(c-paid)),cl=ct.length-(NO_()?3:0);
 txt(pres?(aff?t_('KLAR'):'—'):ct,0,row?12:16,row?(cl>5?8.5:10):(cl>6?10:12),aff?C.hazard:C.ui,800);ctx.restore();
 const L=padLab(d);LOBS.push({x:d.x-s,y:d.y-s,w:2*s,h:2*s});
 if(row)LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:2,ax:null,fix:1,f:(lx,ly)=>drawRowLab(L,lx,ly,urg,false)});
 else LBL.push({k:d.id,x:L.x,y:L.y,w:L.w,h:L.h,pr:2,ax:d.x,f:(lx,ly)=>{ctx.fillStyle=bld?'rgba(14,32,52,.92)':'rgba(16,19,26,.9)';rr(lx,ly,L.w,28,8);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1;rr(lx+.5,ly+.5,L.w-1,27,8);ctx.stroke();txt(L.nm,lx+L.w/2,ly+9,11,C.ui,800);txt(L.sub,lx+L.w/2,ly+21,9,bld?C.prem:C.uidim,600)}})}}
function icon(d,x,y){ctx.save();ctx.translate(x,y);ctx.fillStyle=C.hazard;ctx.strokeStyle=C.hazard;ctx.lineWidth=2.5;ctx.lineCap='round';ctx.lineJoin='round';
 if(d.kind==='hire'){const n=d.h.costs.length,l=lv(d.h.id);for(let i=0;i<n;i++){const hx=-12+i*12;if(i<l){ctx.fillStyle=d.h.col;circ(hx,-4,3.6);ctx.fill();rr(hx-5,1,10,7,3);ctx.fill()}else{ctx.strokeStyle='rgba(244,241,234,.6)';ctx.lineWidth=1.4;ctx.setLineDash([2,2]);circ(hx,-4,3.6);ctx.stroke();rr(hx-5,1,10,7,3);ctx.stroke();ctx.setLineDash([])}}}
 else if(d.kind==='build'){ctx.strokeStyle=C.prem;ctx.lineWidth=2;ctx.strokeRect(-10,-8,20,16);ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(0,5);ctx.moveTo(-5,0);ctx.lineTo(5,0);ctx.stroke()}
 else if(d.kind==='prestige'){star(0,0,11);ctx.fill()}
 else if(d.kind==='demol'){ctx.strokeStyle='#c9ced6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(4,-2);ctx.stroke();ctx.fillStyle='#3a3f46';circ(6,0,6.5);ctx.fill();ctx.strokeStyle=C.hazard;ctx.lineWidth=2;circ(6,0,6.5);ctx.stroke();ctx.fillStyle=C.hazard;ctx.fillRect(-11,6,9,4)}
 else if(d.kind==='restart'){const okR=restartOK(d.u);ctx.strokeStyle=okR?C.good:'rgba(244,241,234,.55)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,1,8,-PI/2+.7,-PI/2-.7+TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(0,1);ctx.stroke();
  if(!okR){ctx.fillStyle='#16181c';rr(4,0,10,8,2);ctx.fill();ctx.strokeStyle=C.hazard;ctx.lineWidth=1.6;rr(4,0,10,8,2);ctx.stroke();ctx.beginPath();ctx.arc(9,0,3,PI,0);ctx.stroke()}}
 else{const id=d.u?d.u.id:'';if(d.u&&d.u.person){ctx.fillStyle='#e84d3a';circ(0,-5,4.5);ctx.fill();rr(-7,1,14,9,4);ctx.fill();ctx.fillStyle='#f8f6ee';ctx.fillRect(-5,-10,10,3);ctx.restore();return}switch(id){case'carry':for(let i=0;i<3;i++)drawScrap(0,6-i*6,6,i,0);break;
  case'speed':case'hspeed':ctx.beginPath();ctx.moveTo(-9,-7);ctx.lineTo(-2,0);ctx.lineTo(-9,7);ctx.moveTo(1,-7);ctx.lineTo(8,0);ctx.lineTo(1,7);ctx.stroke();break;
  case'furnace':ctx.fillStyle=C.molten;circ(0,0,9);ctx.fill();ctx.fillStyle=C.moltenhi;circ(0,0,4.5);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=1.5;circ(0,0,9);ctx.stroke();break;
  case'power':ctx.beginPath();ctx.moveTo(2,-10);ctx.lineTo(-6,1);ctx.lineTo(0,1);ctx.lineTo(-2,10);ctx.lineTo(6,-1);ctx.lineTo(0,-1);ctx.closePath();ctx.fill();break;
  case'kalk':SK.silo(g,0,0,9,'#e9e4d6');break;case'o2':SK.loxTank(g,0,0,10);break;case'kull':SK.silo(g,0,0,9,'#4a4e55');break;case'lans':SK.line(g,-9,7,9,-7,'#c9ced6',3);break;
  case'kokup':case'kokbig':case'kran2':SK.mould(g,0,0,9,0,0);break;case'solid':SK.ingot(g,0,0,8,.4);break;case'kanal':drawBrick(0,0,1.2,1);break;case'hette':drawSack(0,0,1.1,0,C.hette);break;
  case'strands':case'caster':for(let i=0;i<3;i++)SK.billetBar(g,-10,-6+i*6,20,4,.6-i*.15);break;case'torch':ctx.fillStyle='#ffb030';circ(0,0,4);ctx.fill();break;
  case'truck':txt(CUR(),0,0,14,C.hazard,800);break;case'ladle':SK.ladle(g,0,0,9,T,{fill:.8,eye:false});break;case'slagcap':case'slaggbil':drawSlag(0,0,9,2);break;
  case'kran':case'magkran':case'osekran':case'elekkran':ctx.fillStyle='#e0b020';ctx.fillRect(-10,-8,4,16);ctx.fillRect(6,-8,4,16);ctx.fillRect(-10,-2,20,4);break;
  case'yard':case'yard2':case'charge':drawScrap(0,0,9,3,.2);break;case'magnet':ctx.fillStyle='#2a2c31';circ(0,0,9);ctx.fill();ctx.strokeStyle=C.hazard;ctx.lineWidth=2.2;circ(0,0,9);ctx.stroke();ctx.fillStyle='#ff5a3c';circ(0,0,2.4);ctx.fill();ctx.strokeStyle='rgba(140,200,255,.8)';ctx.lineWidth=1.5;circ(0,0,12);ctx.stroke();break;case'lfq':case'lft':drawLeg(0,0,1.1);break;
  default:ctx.beginPath();ctx.moveTo(-8,4);ctx.lineTo(0,-6);ctx.lineTo(8,4);ctx.stroke()}}ctx.restore()}
/* operator desks: idle helpers whose route is covered by a crane / conveyor work here; the tapper has his own desk by TAPP */
const TAPPER={x:TAPDESK.x,y:TAPDESK.y-24,vx:0,stack:[],moving:false,walk:0};
function desk(x,y,lab,on,arm,n){if(inView(x,y,80)){const w=max(19,((n||1)*SEAT+12)/2);dpB(x-w,y-10,2*w,18,15)}if(FUT()&&futDesk(x,y,lab,on,arm,n))return;if(!inView(x,y,80))return;const hw=max(19,((n||1)*SEAT+12)/2);shadow(x+2,y+9,hw+3,6,.3);ctx.fillStyle='#2b2f37';rr(x-hw,y-8,2*hw,18,4);ctx.fill();ctx.fillStyle='#454b55';rr(x-hw,y-10,2*hw,6,3);ctx.fill();
 const gl=on?(RM?.8:.6+.25*Math.sin(T*3.1+x)):.25,ns=max(1,n||1);
 /* one screen per seat */for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;ctx.fillStyle=rgba('#7fe0ff',gl);ctx.fillRect(sx-8,y-6,11,8);ctx.fillStyle=rgba(on?'#5fd38d':'#7d8590',on?.9:.5);ctx.fillRect(sx+4,y-6,5,3)}
 ctx.fillStyle=rgba('#ffcf33',on&&!RM&&Math.sin(T*7+x)>0?.95:.35);circ(x+hw-5,y+3,2);ctx.fill();
 if(arm!=null){ctx.strokeStyle='#c9ced6';ctx.lineWidth=2.5;ctx.lineCap='round';const a=-PI/2+arm*.9,ax=x+hw-5;ctx.beginPath();ctx.moveTo(ax,y-4);ctx.lineTo(ax+Math.cos(a)*12,y-4+Math.sin(a)*12);ctx.stroke();ctx.fillStyle='#e84d3a';circ(ax+Math.cos(a)*12,y-4+Math.sin(a)*12,2.6);ctx.fill();ctx.lineCap='butt'}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34})}
function drawDesks(){if(LOOK&&LK.drawDesks&&!LKX.drawDesks)return LK.drawDesks();const au=AUTO();
 if(au&&CRm.mag.built()){const p=POSTS.strang;desk(p.x,p.y,t_('KRANPULT'),G.crane==='mag'||CRm.mag.state!=='idle',G.crane==='mag'?1:null)}
 for(const r in POSTS){const p=postOf(r);if(!(lv(HIRE[r].id)||au&&r!=='rj')||!stOn(r==='rj'?'rj':r)||!inView(p.x,p.y,80))continue;const at=helpers.filter(h=>h.r===r&&!h.agv&&h.state==='post'&&!inCab(h));
  if(!(au&&CRPOST[r]))desk(p.x,p.y,t_(au?(r==='skrap'?'KRANPULT':'PULT'):postCrane(r)&&helpers.some(h=>h.r===r&&inCab(h))?'KRANFØRER':'OPERATØR'),at.length>0||(au&&r==='skrap'&&G.crane==='skrap'),au&&r==='skrap'&&G.crane==='skrap'?1:null,seatsAt(r));
  }
 if(lv('operator')&&stOn('ovn')){const k=F.state==='tapping'?1:F.state==='ready'&&tapLadle()?clamp((F.opT||0)/tapReact(),0,1):0;desk(TAPDESK.x,TAPDESK.y,t_('TAPPER'),F.state==='ready'||F.state==='tapping',k)}}
function drawSwitches(){for(const s of SW){if(!s.on()||!inView(s.x,s.y,60))continue;LOBS.push({x:s.x-38,y:s.y-24,w:76,h:44});const t=s.id==='drimix'?Math.round(S.drimix*100)+' %':t_(s.id==='pgrade'?(S.pgrade==='bf'?'sw§Masovn':'sw§DR-grad'):s.id==='cast'?CASTN[S.cast]:s.id==='rjsw'?(S.tg.rj?'Stålverk':'Salg'):MIXN[S.mix]);
 ctx.fillStyle='rgba(0,0,0,.35)';rr(s.x-36,s.y-20,74,44,10);ctx.fill();ctx.fillStyle='#173826';rr(s.x-38,s.y-24,76,44,10);ctx.fill();ctx.strokeStyle=C.good;ctx.lineWidth=2.5;rr(s.x-38,s.y-24,76,44,10);ctx.stroke();
 txt(t_(s.lab).toUpperCase(),s.x,s.y-12,9.5,C.ui,800);txt(t,s.x,s.y+6,13,C.good,800);
 /* (19.12) a new choice: a pulsing yellow ring and NEW until the player has looked at it */
 if(S.rtNew&&S.rtNew[s.id]){const k=(T*1.6)%1;ctx.strokeStyle='rgba(245,197,24,'+(1-k)+')';ctx.lineWidth=3;rr(s.x-38-k*14,s.y-24-k*14,76+k*28,44+k*28,10+k*8);ctx.stroke();ctx.fillStyle=C.hazard;const nw=tx('NEW');rr(s.x+18,s.y-34,30,15,6);ctx.fill();txt(nw,s.x+33,s.y-26.5,min(9,34/nw.length),'#111',800)}}}
/* status chips beside every zone name plate: what the station waits for, or FLASKEHALS */
/* status chip beside a zone plate: never runs past the zone edge or under the furnace gauge — shrink to 9px, drop " (…)", then cut with "…" */
function chipLayout(z,txt0){const p=zonePlate(z),pw=plateW(p),x=p.x+pw+6,y=p.y;
 let R=z.x1-8;if(z.id==='ovn'&&y+20>GAUGE.y-22&&y<GAUGE.y+26)R=min(R,GAUGE.x-66);if(z.id==='skrap'&&CS())R=min(R,CSG.dx-CSG.dw/2-8);/* Consteel off-gas duct */let t=txt0,fs=10.5;ctx.font=`800 ${fs}px ${FONT}`;
 while(ctx.measureText(t).width+24>R-x&&fs>9){fs-=.5;ctx.font=`800 ${fs}px ${FONT}`}
 if(ctx.measureText(t).width+24>R-x){const uy=p.y+p.h+4,ux=p.x;let uR=z.x1-8;if(z.id==='ovn'&&uy+20>GAUGE.y-22&&uy<GAUGE.y+26)uR=min(uR,GAUGE.x-66);if(z.id==='skrap'&&CS())uR=min(uR,CSG.dx-CSG.dw/2-8);
  const row=(UPROW[z.id]||{s:[]}).s,hp=HIREPOS[z.id],clear=!row.some(q=>q[1]-70<uy+20&&q[1]+26>uy&&q[0]+40>ux&&q[0]-40<uR)&&!(hp&&hp.y-70<uy+20&&hp.y+26>uy);
  if(clear){let f2=10.5;ctx.font=`800 ${f2}px ${FONT}`;while(ctx.measureText(t).width+24>uR-ux&&f2>9){f2-=.5;ctx.font=`800 ${f2}px ${FONT}`}if(ctx.measureText(t).width+24<=uR-ux)return{x:ux,y:uy,w:ctx.measureText(t).width+24,h:20,t,fs:f2};ctx.font=`800 ${fs}px ${FONT}`}
  t=t.replace(/ \(.*\)$/,'');while(t.length>6&&ctx.measureText(t+'…').width+24>R-x)t=t.slice(0,-1);if(t!==txt0&&!txt0.startsWith(t+' ('))t+='…'}
 return{x,y,w:ctx.measureText(t).width+24,h:20,t,fs}}
/* a chip's text is worked out four times a second */const STQ={};function statusQ(id){let o=STQ[id];if(!o||T-o.t>.25||T<o.t||o.e!==era()||o.l!==LANG)o=STQ[id]={t:T+(o?0:hsh(id.length*3+id.charCodeAt(0))*.12),e:era(),l:LANG,s:status(id)};return o.s}
function drawStatus(){for(const z of ZONES){if(!zoneShown(z)||!inView(z.x0+120,z.y0+20,160))continue;const p=zonePlate(z),pw=plateW(p);LOBS.push({x:p.x,y:p.y,w:pw,h:p.h,chip:PLB&&p.y===PLB.y?1:0});
  /* slid below the goal banner (zonePlate): the plate is drawn live here, the baked one stays under the banner */
  if(PLB&&p.y===PLB.y&&p.y!==z.y0+12){SK.box(ctx,p.x,p.y,pw,p.h,p.col,null,10);txt(p.t,p.x+pw/2,p.y+p.h/2+.5,11,'#111',800)}
  if(!zoneBuilt(z))continue;
  const s=statusQ(z.id);if(!s||!s.lv||!s.t)continue;const col=s.lv===2?C.danger:C.hazard,L=chipLayout(z,s.t),x=L.x,y=L.y,w=L.w,t=L.t,fs=L.fs;
  /* a red chip pulses its frame and dot only: a fading dark chip turned a washed-out grey on the light floor of the future eras */const a=s.lv===2&&!RM?.6+.4*Math.sin(T*5):1;ctx.fillStyle='rgba(16,19,26,.94)';rr(x,y,w,20,10);ctx.fill();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=1.5;rr(x+.5,y+.5,w-1,19,10);ctx.stroke();ctx.fillStyle=col;circ(x+10,y+10,4);ctx.fill();ctx.globalAlpha=1;txt(t,x+16,y+10.5,fs,col,800,'left');LOBS.push({x,y,w,h:20,chip:1})}}
const GAUGE={x:966,y:356};
function drawGauge(){const x=GAUGE.x,y=GAUGE.y,cap=fcap();if(!inView(x,y,80))return;ctx.fillStyle='rgba(14,17,23,.92)';rr(x-60,y-22,120,48,10);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=1;rr(x-60,y-22,120,48,10);ctx.stroke();LOBS.push({x:x-60,y:y-22,w:120,h:48});
 const tc=F.temp>=1600?C.moltenhi:F.temp>=1560?C.molten:C.ui;txt(Math.round(F.temp/5)*5+' °C'/* 5 °C steps: the number does not flicker every frame */,x,y-8,16,tc,800);
 const bath=F.state==='tapping'?max(0,F.bath-F.tapAmt*clamp(F.tapT/3,0,1)):F.bath,stt=t_(F.stop?'STOPP':F.state==='ready'?'KLAR':F.state==='tapping'?'v§TAPPER':F.state==='refine'?(ET()==='sm'?'KOKER':ET()==='conv'?'PRØVE':'VARMER'):F.lim?'FORSYNING':F.ch&&ET()==='conv'?'CHARGERER':F.solid>0?(ET()==='conv'?'BLÅSER':'SMELTER'):ET()==='hold'?(F.rate>.05?'FYLLES':'STÅL?'):ET()==='ind'&&F.starve>1.5?'PLATER?':F.waitHM>1.5?'RÅJERN?':'LADER');
 const fb=clamp(bath/cap,0,1),fs=clamp(F.solid/cap,0,1-fb);ctx.fillStyle='#262a32';rr(x-55,y+6,110,13,5);ctx.fill();ctx.fillStyle=C.molten;rr(x-55,y+6,110*fb,13,5);ctx.fill();if(fs>0){ctx.fillStyle=C.steell;ctx.fillRect(x-55+110*fb,y+6,110*fs,13)}
 txt(stt+' · '+Math.round(bath)+'/'+cap+' t',x,y+12.5,10.5,'#f4f1ea',800,'center',3)/* light text on the bar (was 8 px #111 on #262a32, contrast 1.3:1) */}
/* ---- label pass: name plates, pile plates and ladle tonnage are drawn last, on top of the world.
   Safety net only (the static layout is overlap-free): keep plates inside the screen horizontally and,
   if two still intersect, push the later one up above it. Greedy in a fixed order, so it never jitters. ---- */
const LBL=[],LOFF={},LOBS=[];
function drawLabels(){const vx0=cam.x-cssW/2/zoom,vx1=cam.x+cssW/2/zoom,m=6/zoom,G2=3,done=LOBS.slice();
 const vy0=cam.y-cssH/2/zoom,vy1=cam.y+cssH/2/zoom;if(HUDM.top>0)done.push({x:vx0-400,y:vy0-4000,w:vx1-vx0+800,h:4000+HUDM.top/zoom,hud:1});if(HUDM.bot>0)done.push({x:vx0-400,y:vy1-HUDM.bot/zoom,w:vx1-vx0+800,h:4000,hud:1});{const cr=ctLabelRect();if(cr)done.push(cr)}/* contract card beside the goal bar */
 for(const L of LBL)L.e=L.ax!=null&&(L.ax<vx0||L.ax>vx1)?1:0;
 LBL.sort((a,b)=>a.e-b.e||b.pr-a.pr||a.y-b.y||a.x-b.x);
 let rg=false;/* moving tonnage labels (pr 0: ladles, torpedo cars) also keep off the floor rings */
 const hitAt=(x,y,w,h)=>{for(const o of done){if(o.ring&&!rg)continue;if(x+2<o.x+o.w&&o.x+2<x+w&&y+2<o.y+o.h&&o.y+2<y+h)return o}return null};
 /* a label that had to move is never parked on a floor ring (it may sit over a ring only where it belongs) */
 const ringAt=(x,y,w,h)=>done.some(o=>o.ring&&x+2<o.x+o.w&&o.x+2<x+w&&y+2<o.y+o.h&&o.y+2<y+h);
 for(const L of LBL){let x=L.x;rg=L.pr===0;
  /* row-pad labels never move (the static layout keeps them apart); one that would sit under the HUD is simply not drawn */
  if(L.fix){const o=hitAt(x,L.y,L.w,L.h);if(!o){done.push({x,y:L.y,w:L.w,h:L.h});L.f(x,L.y)}else if(!o.hud&&!o.chip)(G.lblMiss||(G.lblMiss={}))[L.k]=1/* a pad plate hidden by something fixed in the scene (not the HUD, not a status chip that slides with the view): tests/padlabel.js fails on it */;continue}
  if(L.ax!=null){const lo=vx0+m,hi=vx1-m-L.w;if(hi>=lo&&L.ax>vx0-36&&L.ax<vx1+36)x=clamp(x,lo,hi)}
  if(L.e&&hitAt(x,L.y,L.w,L.h))continue;
  {const o=hitAt(x,L.y,L.w,L.h);if(o&&o.hud){delete LOFF[L.k];continue}}/* under the HUD: not drawn (never shoved into the scene) */
  let up=L.y,okU=false;for(let i=0;i<6;i++){const o=hitAt(x,up,L.w,L.h);if(!o){okU=true;break}up=o.y-L.h-G2}
  let y=up;if(up!==L.y){let dn=L.y,okD=false;for(let i=0;i<6;i++){const o=hitAt(x,dn,L.w,L.h);if(!o){okD=true;break}dn=o.y+o.h+G2}if(okD&&(!okU||dn-L.y<L.y-up))y=dn;else if(!okU)y=L.y}
  if(Math.abs(y-L.y)>2*L.h+6||(y===L.y&&hitAt(x,y,L.w,L.h))||(y!==L.y&&ringAt(x,y,L.w,L.h))){delete LOFF[L.k];continue}
  const o=LOFF[L.k]||(LOFF[L.k]={dy:0,t:T}),ty=y-L.y;if(T-o.t>.5)o.dy=ty;o.t=T;o.dy+=(ty-o.dy)*.35;if(Math.abs(ty-o.dy)<.5)o.dy=ty;
  let yy=L.y+o.dy;if(Math.abs(yy-y)>.5&&(hitAt(x,yy,L.w,L.h)||ringAt(x,yy,L.w,L.h))){o.dy=ty;yy=y}/* never glide across another label or pad */
  done.push({x,y:min(y,yy),w:L.w,h:L.h+Math.abs(yy-y)});L.f(x,yy)}
 LBL.length=0;LOBS.length=0}
function bolt(x,y,len){const a=rnd(0,TAU);ctx.beginPath();ctx.moveTo(x,y);let px=x,py=y;for(let i=1;i<=4;i++){px=x+Math.cos(a)*len*i/4+rnd(-5,5);py=y+Math.sin(a)*len*i/4+rnd(-5,5);ctx.lineTo(px,py)}ctx.stroke()}
/* a glow is one ready-made radial sprite per colour, scaled and faded with globalAlpha (no new gradient every frame) */
const GLOWS={};function glowSpr(col){let c=GLOWS[col];if(c)return c;c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');if(g){const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,rgba(col,1));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,128,128)}return GLOWS[col]=c}
function glowC(x,y,r,col,a){if(!inView(x,y,r)||!(a>0))return;const s=glowSpr(col),ga=ctx.globalAlpha;ctx.globalAlpha=ga*min(1,a);try{ctx.drawImage(s,x-r,y-r,r*2,r*2)}catch(e){}ctx.globalAlpha=ga}
function stream(x0,y0,x1,y1,w){if(!(w>.01))return;/* a canvas ignores line width 0: a thread was left hanging */ctx.lineCap='round';ctx.strokeStyle=rgba(C.molten,.9);ctx.lineWidth=9*w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x1)/2,min(y0,y1)-14,x1,y1);ctx.stroke();ctx.strokeStyle=rgba(C.moltenhi,.9);ctx.lineWidth=3.5*w;ctx.setLineDash([10,8]);ctx.lineDashOffset=-T*160;ctx.stroke();ctx.setLineDash([]);ctx.lineCap='butt'}
function drawMovers(){if(LOOK&&LK.drawMovers&&!LKX.drawMovers)return LK.drawMovers();for(const m of movers){const[x,y]=moverPos(m);if(!inView(x,y,30))continue;const it=m.it;
 if(it.k==='billet'||it.k==='rebar'&&m.to==='tc'||m.to==='stel')SK.billetBar(g,x-18,y,36,6,.6);else if(it.k==='coil')SK.coilTop(g,x,y,9,'#7a6a5c');else SK.bundle(g,x-18,y-4,36,3,[.2,.5,.8],it.k==='tcore'?'#3a4350':it.k==='ebar'?'#4a4f58':C.rebar)}}
/* the walk path: a dotted line from the player along the remaining waypoints, and a ring where he stops */
function drawGoPath(){const g=G.go;if(!g||g.crane)return;const a=G.crane?CRm[G.crane]:P;
 ctx.save();ctx.lineCap='round';ctx.setLineDash([2,11]);ctx.lineDashOffset=RM?0:-T*22;ctx.lineWidth=4.5;ctx.strokeStyle='rgba(0,0,0,.35)';
 const path=()=>{ctx.beginPath();ctx.moveTo(a.x,a.y+8);for(let i=g.i;i<g.pts.length;i++)ctx.lineTo(g.pts[i].x,g.pts[i].y+8)};
 path();ctx.stroke();ctx.lineWidth=3.2;ctx.strokeStyle='rgba(255,236,170,.95)';path();ctx.stroke();ctx.setLineDash([]);
 const m=g.pts[g.pts.length-1],k=RM?1:.85+.15*Math.sin(T*6);ctx.strokeStyle='rgba(245,197,24,.95)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y+8,13*k,7*k,0,0,PI*2);ctx.stroke();
 ctx.fillStyle='rgba(245,197,24,.35)';ctx.beginPath();ctx.ellipse(m.x,m.y+8,5,3,0,0,PI*2);ctx.fill();ctx.restore()}
/* ======== Phase 3 drawing: the future downstream ======== */
/* a tiny QR code: the digital product passport on a bundle */
function qrTag(x,y,s){s=s||6;g.fillStyle='#f4f1ea';g.fillRect(x-s/2-1,y-s/2-1,s+2,s+2);g.fillStyle='#14161a';const k=s/3;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if((i*7+j*3+i*j)%3!==1)g.fillRect(x-s/2+i*k,y-s/2+j*k,k,k)}
/* an industrial robot seen from above: base, upper arm, forearm, tool. a1/a2 = joint angles; tool 'grip' | 'weld' | 'grind' */
function robotArm(x,y,a1,a2,L1_,L2_,col,tool,on){if(FUT()&&FUTOK)return futRobotArm(x,y,a1,a2,L1_,L2_,col,tool,on);SK.shadow(g,x+3,y+4,12,10,.3);g.fillStyle='#2a2d33';circ(x,y,11);g.fill();g.fillStyle=col;circ(x,y,8);g.fill();
 const ex=x+Math.cos(a1)*L1_,ey=y+Math.sin(a1)*L1_,tx=ex+Math.cos(a1+a2)*L2_,ty=ey+Math.sin(a1+a2)*L2_;g.lineCap='round';
 SK.line(g,x,y,ex,ey,'#1d1f23',8);SK.line(g,x,y,ex,ey,col,5.5);SK.line(g,ex,ey,tx,ty,'#1d1f23',6);SK.line(g,ex,ey,tx,ty,mix(col,'#ffffff',.25),3.8);g.lineCap='butt';
 g.fillStyle='#2a2d33';circ(ex,ey,4.2);g.fill();g.fillStyle='#8b939e';circ(ex,ey,2);g.fill();
 if(tool==='weld'){g.fillStyle='#3a3f46';circ(tx,ty,3.4);g.fill();if(on){g.fillStyle=`rgba(220,240,255,${RM?.8:.55+.45*Math.random()})`;circ(tx+Math.cos(a1+a2)*4,ty+Math.sin(a1+a2)*4,3);g.fill()}}
 else if(tool==='grind'){g.fillStyle='#6b7079';circ(tx,ty,4);g.fill();g.strokeStyle='#c9ced6';g.lineWidth=1;circ(tx,ty,4);g.stroke()}
 else{g.fillStyle='#3a3f46';g.fillRect(tx-3,ty-3,6,6);g.fillStyle='#c9ced6';g.fillRect(tx-4,ty-1,8,2)}
 return[tx,ty]}
/* a dashed outline where equipment can be bought (nothing built yet) */
function siteBox(x,y,w,h){g.save();g.setLineDash([5,5]);g.strokeStyle='rgba(244,241,234,.18)';g.lineWidth=1.5;SK.rr(g,x,y,w,h,6);g.stroke();g.restore()}
function cabinet(x,y,w,h,top){if(FUT()&&futCabinet(x,y,w,h,top))return;SK.shadow(g,x+w/2+3,y+h/2+4,w*.55,h*.5,.3);SK.box(g,x,y,w,h,'#3b4048','#15171a',4);g.fillStyle=top||'#4a5058';SK.rr(g,x+3,y+3,w-6,8,2);g.fill();
 g.fillStyle='rgba(0,0,0,.25)';for(let yy=y+16;yy<y+h-6;yy+=5)g.fillRect(x+5,yy,w-10,1.5)}
/* ---- casting tech on the caster: tundish heating, slag detection camera, EMS coils, inspection arch + grinding robot ---- */
const ARCHX=1584;
function drawCastTech(n,nOn){if(LOOK&&LK.drawCastTech&&!LKX.drawCastTech)return LK.drawCastTech(n,nOn);if(!B_('strang')||!AUTO()||!inView(1540,830,340))return;const flow=CAST.flow;
 /* tundish heating: two induction channels on the lid, glowing while they heat */
 if(lv('tdheat')){const hk=[0,.5,.8,1][lv('tdheat')],gl=RM?.6:.5+.3*Math.sin(T*7);for(const yy of[TD.y0+44,TD.y1-44]){SK.box(g,TD.x0+3,yy-14,TD.x1-TD.x0-6,28,'#2a2d33','#111',3);
   g.strokeStyle='#b87333';g.lineWidth=1.6;for(let k=0;k<5;k++){g.beginPath();g.moveTo(TD.x0+6,yy-10+k*5);g.lineTo(TD.x1-6,yy-10+k*5);g.stroke()}
   if(CAST.tm>.1){g.fillStyle=rgba('#ff8a20',gl*hk*.7);g.fillRect(TD.x0+6,yy-3,TD.x1-TD.x0-12,6)}}
  /* power cables to the casting-tech room */g.strokeStyle='#1d1f23';g.lineWidth=3;g.beginPath();g.moveTo(TD.x1-6,TD.y1-30);g.lineTo(TD.x1+4,TD.y1+12);g.stroke()}
 /* EMS: stirring coils around every mould */
 if(lv('ems'))for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);g.strokeStyle=on?rgba('#4f8fd8',RM?.9:.6+.4*Math.sin(T*10+i)):'#2f4a68';g.lineWidth=2.4;SK.rr(g,MCX-15,y-15,30,30,5);g.stroke();
  g.strokeStyle='#b87333';g.lineWidth=1;for(let k=-10;k<=10;k+=5){g.beginPath();g.moveTo(MCX-15,y+k);g.lineTo(MCX-13,y+k);g.moveTo(MCX+13,y+k);g.lineTo(MCX+15,y+k);g.stroke()}}
 /* high-speed strand: speed chevrons on the withdrawal units */
 if(lv('hss'))for(let i=0;i<n;i++){const y=SY(i);g.fillStyle=C.hazard;for(let k=0;k<lv('hss');k++){const x=WSX+4+k*7;g.beginPath();g.moveTo(x,y-3);g.lineTo(x+4,y);g.lineTo(x,y+3);g.closePath();g.fill()}}
 /* slag detection: an IR camera on a post aimed at the ladle's slide gate; red while it sees slag and shuts the gate */
 if(lv('slagdet')){const cx=1386,cy=880,Lc=LADLES.find(l=>l.state==='cast'),slag=Lc&&Lc.sm>0&&Lc.steel/Lc.sm<.08&&Lc.steel>.01;
  SK.line(g,cx,cy,cx,cy+18,'#2a2d31',3);SK.box(g,cx-7,cy-6,14,10,'#3d4756','#111',2);g.fillStyle='#14171c';circ(cx-6,cy-1,2.6);g.fill();
  g.fillStyle=slag?'#ff4a3a':'#5fd38d';circ(cx+4,cy-4,1.8);g.fill();
  if(Lc&&CAST.rf>=1){const gp=gatePt(Lc);g.fillStyle=rgba(slag?'#ff4a3a':'#ffd36b',slag?.35:.12);g.beginPath();g.moveTo(cx-6,cy-1);g.lineTo(gp[0]-6,gp[1]-6);g.lineTo(gp[0]+6,gp[1]+6);g.closePath();g.fill()}}
 /* inspection arch: a gantry across the strands with a camera and a laser line per strand */
 if(lv('insp')){const y0=TD.y0-12,y1=TD.y1+10;SK.box(g,ARCHX-5,y0-8,10,8,'#4a5058','#111',2);SK.box(g,ARCHX-5,y1,10,8,'#4a5058','#111',2);
  g.fillStyle='#565c65';g.fillRect(ARCHX-3,y0,6,y1-y0);SK.hazardBar(g,ARCHX-3,y0,6,6);
  for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);SK.box(g,ARCHX-6,y-13,12,7,'#2a2d33','#111',2);g.fillStyle=on?'#7fe0ff':'#3a4350';circ(ARCHX,y-9.5,1.6);g.fill();
   if(on){g.strokeStyle=rgba('#ff3b30',RM?.8:.5+.4*Math.sin(T*16+i));g.lineWidth=1.2;g.beginPath();g.moveTo(ARCHX,y-6);g.lineTo(ARCHX,y+6);g.stroke()}}
  /* grinding robot beside the cooling bed: grinds the flagged billets */
  const gb=CAST.bed.find(b=>b.it.dd),rx=1771,ry=946;let a1=-2.4,a2=.6;if(gb){const tx=1730,ty=gb.y;a1=Math.atan2(ty-ry,tx-rx)-.25;a2=.5}
  const tp=robotArm(rx,ry,a1,a2,18,16,'#e0b020','grind',!!gb);if(gb&&!RM)SK.parts(8,4,9,T,(f,a,b)=>{g.fillStyle=`rgba(255,${200+50*a|0},120,${1-f})`;SK.circ(g,tp[0]+(a-.5)*14*f,tp[1]+(b-.2)*14*f,1+1.2*(1-f));g.fill()})}
 /* superheat tag above the tundish */
 {const st=shState(),col=st==='ok'?C.good:st==='hot'?C.danger:'#7fb8ff',t=t_('ΔT {0} °C',Math.round(CAST.sh)),x=(TD.x0+TD.x1)/2,y=TD.y0-50;ctx.font=`800 9px ${FONT}`;const w=ctx.measureText(t).width+12;
  ctx.fillStyle='rgba(16,19,26,.9)';rr(x-w/2,y-7,w,14,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.2;rr(x-w/2+.5,y-6.5,w-1,13,7);ctx.stroke();txt(t,x,y+.5,9,col,800);LOBS.push({x:x-w/2,y:y-7,w,h:14})}}
/* red ring around a flagged billet */
function defRing(x,y,L){g.strokeStyle=rgba('#ff3b30',RM?.95:.65+.35*Math.sin(T*9));g.lineWidth=2;SK.ell(g,x+L/2,y,L/2+5,8,0);g.stroke()}
/* ---- endless line: the strand from the caster through the loop, induction heater, driven stands, quench, shear and bundler ---- */
function elPts(){const n=nStr(),y0=SY(n-1),E=ELG;return[[1652,y0],[1772,y0],[E.bend,y0+18],[E.bend,E.y-18],[E.bend+18,E.y]]}
function drawEndless(){if(LOOK&&LK.drawEndless&&!LKX.drawEndless)return LK.drawEndless();if(FUT()&&futEndless())return;if(!lv('endless')||!B_('strang'))return;const E=ELG,y=E.y,on=EL.outE>.02||EL.buf>.05,feed=CAST.flow&&elDiv()<.6,v=EL.v,off=RM?0:(EL.pos*30)%9,mv=EL.v>.02;/* (19.12) mv: the stands really roll – during a roll change the loop takes the strand and the stands, quench and gauge stand still */
 if(!inView((1652+E.end)/2,(SY(nStr()-1)+y)/2,(E.end-1652)/2+80))return;
 /* roller bed under the whole line */
 g.fillStyle='#24272c';g.fillRect(E.bend+10,y-9,E.end-E.bend-10,18);g.fillStyle='#4f555e';for(let x=E.bend+16;x<E.end;x+=12)g.fillRect(x,y-8,4,16);
 const P_=elPts();g.lineJoin='round';g.lineCap='butt';
 /* strand from the caster to the loop: glowing when it runs */
 const bar=(pts,w,k)=>{g.strokeStyle='#1a1c20';g.lineWidth=w+3;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.strokeStyle=k>0?SK.heat(k):'#3f4248';g.lineWidth=w;g.stroke()};
 bar(P_,8,feed?.66:0);
 /* loop buffer: the strand bows up as the loop fills */
 const lk=clamp(EL.buf/max(.01,bufCap()),0,1),hump=6+30*lk;g.strokeStyle='#1a1c20';g.lineWidth=11;g.beginPath();g.moveTo(E.loop0,y);g.bezierCurveTo(E.loop0+18,y-hump,E.loop1-18,y-hump,E.loop1,y);g.lineTo(E.heat0,y);g.stroke();
 g.strokeStyle=on||feed?SK.heat(.66):'#3f4248';g.lineWidth=8;g.stroke();
 for(const x of[E.loop0,E.loop1]){g.fillStyle='#2a2d33';circ(x,y+6,5);g.fill();g.fillStyle='#8b939e';circ(x,y+6,2);g.fill()}
 SK.line(g,(E.loop0+E.loop1)/2,y-hump,(E.loop0+E.loop1)/2,y+22,'#565c65',2);g.fillStyle=lk>.85?C.danger:C.hazard;g.fillRect((E.loop0+E.loop1)/2-3,y+18,6,6);
 /* induction heater: copper coils around the bar */
 SK.shadow(g,(E.heat0+E.heat1)/2+3,y+5,(E.heat1-E.heat0)/2+4,26,.3);SK.box(g,E.heat0,y-24,E.heat1-E.heat0,48,'#3b4048','#15171a',5);
 g.fillStyle=on?SK.heat(.86):'#3f4248';g.fillRect(E.heat0,y-4,E.heat1-E.heat0,8);
 for(let x=E.heat0+6;x<E.heat1-4;x+=7){g.strokeStyle='#b87333';g.lineWidth=2.4;g.beginPath();g.moveTo(x,y-16);g.lineTo(x+3,y+16);g.stroke()}
 if(on){g.fillStyle=rgba('#ff8a20',RM?.35:.25+.15*Math.sin(T*8));g.fillRect(E.heat0+3,y-20,E.heat1-E.heat0-6,40)}
 /* the bar through the stands gets thinner; each stand has its own drive motor */
 const xs=[];for(let i=0;i<E.stN;i++)xs.push(E.st0+i*E.stD);
 for(let i=0;i<=E.stN;i++){const a=i?xs[i-1]:E.heat1,b=i<E.stN?xs[i]:E.q0,w=max(3,7.5-i*.55);g.fillStyle=on?SK.heat(.84-i*.01):'#3f4248';g.fillRect(a,y-w/2,b-a,w)}
 xs.forEach((x,i)=>{const H=i%2===0,up=i%2===0?-1:1;SK.line(g,x,y+up*26,x,y+up*32,'#5b616a',3);SK.box(g,x-9,up<0?y-44:y+30,18,14,'#2f5f8a','#14171c',3);g.fillStyle='#14171c';circ(x,up<0?y-37:y+37,3);g.fill();
  if(mv&&!RM){g.fillStyle='rgba(255,255,255,.5)';const a=T*12+i;g.fillRect(x-1+Math.cos(a)*2.5,(up<0?y-37:y+37)-1+Math.sin(a)*2.5,2,2)}
  const hw=H?22:12;SK.shadow(g,x+3,y+4,11,hw+3,.3);SK.box(g,x-8,y-hw,16,hw*2,'#6b7079','#1d2024',3);g.fillStyle='#b9c1cb';if(H)g.fillRect(x-3,y-hw+4,6,hw*2-8);else{SK.circ(g,x,y-5,4);g.fill();SK.circ(g,x,y+5,4);g.fill()}});
 /* inline quench: water box with nozzles and steam */
 g.fillStyle=on?SK.heat(.75):'#3f4248';g.fillRect(E.q0,y-3,E.q1-E.q0,6);
 SK.shadow(g,(E.q0+E.q1)/2+3,y+5,(E.q1-E.q0)/2+3,24,.3);SK.box(g,E.q0,y-22,E.q1-E.q0,44,'#3d4756','#14171c',5);g.fillStyle='rgba(58,143,208,.5)';g.fillRect(E.q0+4,y-18,E.q1-E.q0-8,36);
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){g.fillStyle='#9cc8ff';SK.circ(g,E.q0+10+i*15,y-10+j*20,2);g.fill()}
 if(mv&&!RM)SK.parts(12,.35,17,T,(f,a)=>{g.fillStyle=`rgba(230,236,242,${.34*(1-f)})`;SK.circ(g,E.q0+8+a*(E.q1-E.q0-16)-f*14,y-26-f*36,4+f*10);g.fill()});
 /* laser gauge, flying shear, run-out with cut bars, bundler with QR printer */
 g.fillStyle=on?SK.heat(.22):'#3f4248';g.fillRect(E.q1,y-3,E.bund0-E.q1,6);
 SK.box(g,E.gauge-6,y-20,12,10,'#2a2d33','#111',2);SK.box(g,E.gauge-6,y+10,12,10,'#2a2d33','#111',2);if(mv){g.strokeStyle=rgba('#ff3b30',.8);g.lineWidth=1.2;g.beginPath();g.moveTo(E.gauge,y-10);g.lineTo(E.gauge,y+10);g.stroke()}
 SK.box(g,E.shear-9,y-24,18,48,'#6b6f76','#1d1f23',2);SK.hazardBar(g,E.shear-9,y-24,18,4);g.fillStyle='#2a2c30';g.fillRect(E.shear-1.5,y-18,3,36);
 if(on){const L=40,ph=((EL.pos*14)%1+1)%1;for(let k=0;k<5;k++){const x=E.shear+12+((k+ph)*L)%(E.bund0-E.shear-14);g.fillStyle=SK.heat(.16);g.fillRect(x,y-2.5,L-8,5)}}
 SK.shadow(g,(E.bund0+E.bund1)/2+3,y+6,(E.bund1-E.bund0)/2+4,34,.3);SK.box(g,E.bund0,y-32,E.bund1-E.bund0,64,'#4a5058','#1d2024',5);SK.hazardBar(g,E.bund0,y-32,E.bund1-E.bund0,5);
 SK.bundle(g,E.bund0+8,y-8,E.bund1-E.bund0-16,5,[.2,.5,.8],'#4a4f58');if(lv('pass')){SK.box(g,E.bund1-18,y+14,14,12,'#2a2d33','#111',2);qrTag(E.bund1-11,y+20,5)}}
/* ---- casting-tech room: power and data cabinets for each upgrade (dashed outline until bought) ---- */
function drawQA(){if(LOOK&&LK.drawQA&&!LKX.drawQA)return LK.drawQA();if(!zoneBuilt(ZN.qa)||!inView(2040,1380,300))return;const ids=['tdheat','slagdet','ems','hss','insp'];
 for(let i=0;i<5;i++){const x=QAX[i]-30,y=QAY-34,w=60,h=62,l=lv(ids[i]);if(!l){siteBox(x,y,w,h);continue}cabinet(x,y,w,h,['#b87333','#ff8a20','#4f8fd8',C.hazard,'#7fe0ff'][i]);
  const sx=x+8,sy=y+18,sw=w-16,sh=24;g.fillStyle='#0d1117';g.fillRect(sx,sy,sw,sh);
  if(i===0){/* induction power: output bar */const k=shOn()&&CAST.tm>.1?[0,.5,.8,1][l]:0;g.fillStyle=rgba('#ff8a20',.3+.6*k*(RM?1:.75+.25*Math.sin(T*5)));g.fillRect(sx+3,sy+sh-6,(sw-6)*max(.15,k),3);g.strokeStyle='#b87333';g.lineWidth=1.4;for(let k2=0;k2<4;k2++){g.beginPath();g.arc(sx+sw/2,sy+9,3+k2*2.2,PI,TAU);g.stroke()}}
  else if(i===1){/* IR picture of the stream */const gr=g.createLinearGradient(sx,0,sx+sw,0);gr.addColorStop(0,'#2a1060');gr.addColorStop(.5,'#ff8a20');gr.addColorStop(1,'#2a1060');g.fillStyle=gr;g.fillRect(sx+sw/2-5,sy+2,10,sh-4);const Lc=LADLES.find(l2=>l2.state==='cast'),sl=Lc&&Lc.sm>0&&Lc.steel/Lc.sm<.08&&Lc.steel>.01;if(sl){g.fillStyle='#ffffff';circ(sx+sw/2,sy+sh-6,3);g.fill()}}
  else if(i===2){/* stirring field */const a=RM?0:T*4;g.strokeStyle='#4f8fd8';g.lineWidth=1.2;for(let k2=0;k2<3;k2++){g.beginPath();g.ellipse(sx+sw/2,sy+sh/2,4+k2*4,3+k2*2.5,a+k2,0,TAU);g.stroke()}}
  else if(i===3){/* breakout prediction: mould temperatures as a trace */g.strokeStyle='#5fd38d';g.lineWidth=1.2;g.beginPath();for(let k2=0;k2<=sw;k2+=3){const v=Math.sin(k2*.4+(RM?0:T*3))*4+Math.sin(k2*.13)*3;k2?g.lineTo(sx+k2,sy+sh/2+v):g.moveTo(sx,sy+sh/2+v)}g.stroke()}
  else{/* surface scan of a billet with the defects marked */g.fillStyle='#565c65';g.fillRect(sx+3,sy+8,sw-6,8);const nd=min(4,Math.round(P3.dq*40));for(let k2=0;k2<nd;k2++){g.strokeStyle='#ff3b30';g.lineWidth=1.2;circ(sx+8+k2*8,sy+12,3);g.stroke()}}
  g.fillStyle=rgba('#5fd38d',RM?.9:.5+.4*Math.sin(T*3+i));circ(x+w-8,y+h-8,2.2);g.fill()}}
/* ---- by-product plants: slag → cement, waste heat → district heating, CO₂ capture ---- */
function drawByp(){if(LOOK&&LK.drawByp&&!LKX.drawByp)return LK.drawByp();if(FUT()&&futByp())return;if(!AUTO()||!inView(2720,1360,440))return;const B=BYPG,y0=B.y0,y1=B.y1,ym=(y0+y1)/2,arc=F.arc>0?F.arc:0;
 /* slag → cement: slag heap, crusher, conveyor, rotating ball mill, cement silo */
 {const l=lv('slagmill'),X=B.slag;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else{const run=F.rate>0;
  for(let i=0;i<10;i++){const a=hsh(i)*PI,r=12+hsh(i+5)*22;drawSlag(X.x0+34+Math.cos(a)*r,ym+12-Math.sin(a)*r*.5,7,i)}
  SK.box(g,X.x0+70,ym-26,36,36,'#4a5058','#15171a',4);g.fillStyle='#22252b';g.beginPath();g.moveTo(X.x0+76,ym-20);g.lineTo(X.x0+100,ym-20);g.lineTo(X.x0+90,ym+2);g.closePath();g.fill();
  SK.belt(g,X.x0+106,ym-8,X.x0+130,ym-8,8,T);
  const mx=X.x0+130,mw=82,my=ym-8;SK.shadow(g,mx+mw/2+3,my+6,mw/2+4,18,.3);g.fillStyle='#6b7079';SK.rr(g,mx,my-16,mw,32,10);g.fill();g.strokeStyle='#2a2d31';g.lineWidth=1.5;SK.rr(g,mx,my-16,mw,32,10);g.stroke();
  const ph=RM||!run?0:(T*2)%1;g.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<6;k++){const x=mx+6+((k+ph)/6)*(mw-12);g.fillRect(x,my-15,2,30)}SK.box(g,mx+mw/2-6,my-22,12,6,'#3a3f46','#111',2);
  SK.silo(g,X.x1-24,ym+2,20,'#c9c3b4');if(run&&!RM)SK.parts(8,.6,31,T,(f,a)=>{g.fillStyle=`rgba(210,205,190,${.3*(1-f)})`;SK.circ(g,mx+20+a*40,my-20-f*20,3+f*6);g.fill()});
  SK.pipe(g,[[mx+mw,my],[X.x1-44,my],[X.x1-44,ym-16]],4,'#8b939e',T)}}
 /* district heating: hot and cold pipes, a plate heat exchanger and circulation pumps; the pipes leave toward the town */
 {const l=lv('dheat'),X=B.heat;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else{const hx=X.x0+70,hw=60;
  SK.pipe(g,[[X.x0,ym-20],[hx,ym-20]],7,'#c2410c',T,{flow:arc>0?'#ffb030':null,speed:20+40*arc});SK.pipe(g,[[X.x0,ym+20],[hx,ym+20]],7,'#2f6fb5',T,{flow:arc>0?'#9cc8ff':null,speed:20+40*arc});
  SK.shadow(g,hx+hw/2+3,ym+5,hw/2+4,36,.3);SK.box(g,hx,ym-34,hw,68,'#4a5058','#15171a',4);for(let k=0;k<9;k++){g.fillStyle=k%2?'#c2410c':'#2f6fb5';g.fillRect(hx+6+k*5.6,ym-28,3.6,56)}
  for(const[k,py]of[[0,ym-22],[1,ym+22]]){const px=hx+hw+30;SK.fan(g,px,py,12,T,arc>0?8+arc*10:0);SK.pipe(g,[[hx+hw,py],[px-12,py]],6,k?'#2f6fb5':'#c2410c',T)}
  SK.pipe(g,[[hx+hw+42,ym-22],[X.x1-14,ym-22],[X.x1-14,min(WH,WHM)-12]],7,'#c2410c',T,{flow:arc>0?'#ffb030':null,speed:20+40*arc});SK.pipe(g,[[hx+hw+42,ym+22],[X.x1-34,ym+22],[X.x1-34,min(WH,WHM)-12]],7,'#2f6fb5',T,{flow:arc>0?'#9cc8ff':null,speed:20+40*arc})}}
 /* CO₂ capture: absorber and stripper columns, compressor, CO₂ tank */
 {const l=lv('co2'),X=B.co2;if(!l)siteBox(X.x0,y0-6,X.x1-X.x0,y1-y0+6);else{const ax=X.x0+34,sx=X.x0+92,by=y1-12,run=arc>0;
  SK2.cyl(g,ax,by,20,0,96,'#8b939e','#c9ced6',18);SK2.cap(g,ax,by-96*OK,20,'#b9c1cb');SK2.cyl(g,sx,by,15,0,78,'#7d858f','#b9c1cb',16);SK2.cap(g,sx,by-78*OK,15,'#a7adb7');
  SK.pipe(g,[[ax,by-96*OK],[ax,by-104*OK],[sx,by-104*OK],[sx,by-78*OK]],3,'#565c65',T,{flow:run?'#c9ced6':null});
  const cx=X.x0+128,cw=50;SK.box(g,cx,ym-20,cw,34,'#3b4048','#15171a',4);SK.fan(g,cx+16,ym-3,10,T,run?14:0);SK.fan(g,cx+36,ym-3,10,T,run?14:0);
  const tx=X.x0+186,tw=56;SK.shadow(g,tx+tw/2+3,ym+26,tw/2+3,10,.3);g.fillStyle='#e9eef2';SK.rr(g,tx,ym+10,tw,22,11);g.fill();g.strokeStyle='#4f8fd8';g.lineWidth=2;SK.rr(g,tx,ym+10,tw,22,11);g.stroke();
  for(let k=0;k<l;k++){g.fillStyle='#4f8fd8';g.fillRect(tx+10+k*12,ym+17,8,8)}
  SK.pipe(g,[[sx+15,by-30],[cx,by-30],[cx,ym+14-6]],3,'#565c65',T);SK.pipe(g,[[cx+cw,ym],[tx+tw/2,ym],[tx+tw/2,ym+10]],3,'#4f8fd8',T,{flow:run?'#ffffff':null});
  if(run&&!RM)SK.parts(10,.5,41,T,(f,a)=>{g.fillStyle=`rgba(235,240,245,${.28*(1-f)})`;SK.circ(g,ax+(a-.5)*14,by-96*OK-4-f*24,3+f*7);g.fill()})}}}
/* ---- robot cells: two bending robots at the input table, two welding robots building cages on a jig ---- */
function drawRob(){if(LOOK&&LK.drawRob&&!LKX.drawRob)return LK.drawRob();if(FUT()&&futRob())return;if(!lv('robot')||!inView(3340,1300,240))return;const n=NODE.rob,busy=!!n.cur,p=busy?n.p:0,b=ROBG.bend,w=ROBG.weld;
 for(const c of[b,w]){g.fillStyle='rgba(0,0,0,.18)';SK.rr(g,c.x,c.y,c.w,c.h,8);g.fill();g.save();g.setLineDash([6,4]);g.strokeStyle=rgba(C.hazard,.55);g.lineWidth=2;SK.rr(g,c.x+1,c.y+1,c.w-2,c.h-2,8);g.stroke();g.restore()}
 /* bending table: input rollers, a bar being bent into a shape */
 const ty=1200;g.fillStyle='#24272c';g.fillRect(b.x+4,ty-8,b.w-8,16);g.fillStyle='#4f555e';for(let x=b.x+8;x<b.x+b.w-6;x+=10)g.fillRect(x,ty-7,3,14);
 SK.box(g,b.x+56,ty-22,40,44,'#3b4048','#15171a',4);g.fillStyle='#8b939e';circ(b.x+76,ty,8);g.fill();g.fillStyle='#2a2d33';circ(b.x+76,ty,3);g.fill();
 if(busy){const a=p*PI/2;g.strokeStyle=C.rebar;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(b.x+20,ty);g.lineTo(b.x+76,ty);g.lineTo(b.x+76+Math.cos(-a)*26,ty+Math.sin(-a)*26);g.stroke();g.lineCap='butt'}
 const sw=RM?0:Math.sin(T*2.2);robotArm(b.x+30,b.y+b.h-14,-1.2+sw*.3,-.9,24,20,'#ff8a20','grip',busy);robotArm(b.x+b.w-24,b.y+16,2.0-sw*.3,.9,24,20,'#ff8a20','grip',busy);
 /* welding jig: a cage frame growing, sparks at the welding torches */
 const jx=w.x+40,jy=w.y+50,jw=80,jh=50,k=busy?p:0;g.strokeStyle='#8a6a52';g.lineWidth=2;g.strokeRect(jx,jy,jw,jh);g.strokeStyle=C.rebar;g.lineWidth=1.4;
 const nl=Math.round(2+k*8);for(let i=0;i<nl;i++){const x=jx+4+i*(jw-8)/9;g.beginPath();g.moveTo(x,jy);g.lineTo(x,jy+jh);g.stroke()}g.beginPath();g.moveTo(jx,jy+jh/2);g.lineTo(jx+jw,jy+jh/2);g.stroke();
 const s2=RM?0:Math.sin(T*3.1);const t1=robotArm(w.x+18,w.y+20,.6+s2*.25,.7,26,22,'#e0b020','weld',busy),t2=robotArm(w.x+w.w-16,w.y+w.h-18,-2.4-s2*.25,.6,26,22,'#e0b020','weld',busy);
 if(busy&&!RM)for(const tp of[t1,t2])SK.parts(6,3,tp[0],T,(f,a,bb)=>{g.fillStyle=`rgba(255,${210+40*a|0},150,${1-f})`;SK.circ(g,tp[0]+(a-.5)*16*f,tp[1]+(bb-.5)*16*f,1+(1-f));g.fill()});
 /* finished cages roll out toward the pile */g.fillStyle='#24272c';g.fillRect(3420,w.y+w.h,16,1430-(w.y+w.h));}
/* ---- AI scrap sorting line in the scrap yard: conveyor, camera + laser hood, air jets kick copper into the reject bin ---- */
function drawSort(){if(LOOK&&LK.drawSort&&!LKX.drawSort)return LK.drawSort();if(FUT())return;/* the laser sorting gate (5e) does it */if(!AUTO()||!lv('sort')||!inView((SORTG.x0+SORTG.x1)/2,SORTG.y,240))return;const X=SORTG,y=X.y,sp=RM?0:T*(14+6*lv('sort'));
 SK.belt(g,X.x0,y,X.x1-40,y,18,T,{speed:14+6*lv('sort'),items:(gg,L)=>{for(let i=0;i<14;i++){const x=((i*27+sp)%L);const cu=(i*7)%5===0;if(cu&&x>230)continue;
   SK.chunk(gg,x,(hsh(i)-.5)*8,cu?3.2:4.2,hsh(i+3),cu?'#c87533':SK.SCRAPC[i%5])}}});
 /* camera + laser hood */const hx=X.x0+120;SK.shadow(g,hx+20,y+6,26,20,.3);SK.box(g,hx,y-20,40,40,'#2a2d33','#111',5);g.fillStyle='#14171c';circ(hx+20,y,6);g.fill();g.fillStyle=rgba('#7fe0ff',RM?.9:.6+.4*Math.sin(T*6));circ(hx+20,y,2.4);g.fill();
 g.strokeStyle=rgba('#ff3b30',.7);g.lineWidth=1.2;g.beginPath();g.moveTo(hx+42,y-9);g.lineTo(hx+42,y+9);g.stroke();
 /* air-jet manifold + puffs, copper reject bin */const jx=X.x0+190;SK.box(g,jx,y-14,10,28,'#4a5058','#111',2);if(!RM&&Math.sin(T*9)>.6){g.fillStyle='rgba(220,235,255,.45)';SK.circ(g,jx+16,y-4,6);g.fill()}
 SK.box(g,jx+20,y-17,34,12,'#5a3a24','#111',3);for(let i=0;i<min(6,1+lv('sort')*2);i++)SK.chunk(g,jx+26+i*4,y-11,2.2,i*.3,'#c87533');
 /* clean scrap drops into the bunker at the end */SK.box(g,X.x1-40,y-18,40,36,'#3b4048','#15171a',4);for(let i=0;i<5;i++)SK.chunk(g,X.x1-32+i*6,y-4+(i%2)*6,3.5,i*.2,SK.SCRAPC[i%5])}
/* ---- digital twin in the control room: a hologram table with the plant as a live wireframe ---- */
function drawTwin(){if(LOOK&&LK.drawTwin&&!LKX.drawTwin)return LK.drawTwin();if(!AUTO()||!lv('twin')||!inView(TWINP.x,TWINP.y,90))return;const x=TWINP.x,y=TWINP.y,l=lv('twin'),a=RM?0:T*.8;
 SK.shadow(g,x+3,y+5,30,26,.35);g.fillStyle='#14181f';circ(x,y,28);g.fill();g.strokeStyle=rgba('#7fe0ff',.8);g.lineWidth=2;circ(x,y,28);g.stroke();
 {const gr=g.createRadialGradient(x,y,4,x,y,28);gr.addColorStop(0,'rgba(127,224,255,.35)');gr.addColorStop(1,'rgba(127,224,255,0)');g.fillStyle=gr;circ(x,y,27);g.fill()}
 g.strokeStyle=rgba('#7fe0ff',.3);g.lineWidth=1;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(x-22,y+k*8);g.lineTo(x+22,y+k*8);g.stroke()}
 g.strokeStyle=rgba('#7fe0ff',.55+.2*l/3);g.lineWidth=1.2;for(let k=0;k<l;k++){g.beginPath();g.ellipse(x,y,9+k*4,5+k*2.5,a+k*.6,0,TAU);g.stroke()}
 /* furnace with three electrodes and the strands as light lines */g.fillStyle=rgba(C.molten,F.arc>0?.7:.3);circ(x-6,y-2,4.5);g.fill();for(let k=0;k<3;k++){g.fillStyle='#d6ecff';circ(x-6+Math.cos(a*3+k*2.1)*2,y-2+Math.sin(a*3+k*2.1)*2,.9);g.fill()}
 g.strokeStyle=rgba('#ff8a5a',CAST.flow?.85:.3);g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x+2,y-4+k*3);g.lineTo(x+14,y-4+k*3);g.stroke()}
 /* a twin screen on the room's wall */const b=CRB;g.fillStyle='rgba(127,224,255,.16)';g.fillRect(b.x0+14,b.y0+20,b.x1-b.x0-28,6)}
/* is a pinch / wheel zoom going on? (sprites that depend on the zoom wait until it stands still) */
const PLR={t:-1e9,r:null,c:null};
const ZC={z:0,t:0};const zoomCalm=()=>performance.now()-ZC.t>250;
/* (23.12, battery) THE GROUND IN ONE PICTURE. Floor, dirt, debris and the still shadows are three to four pictures as big as the screen on
   top of each other. While GB.L is a list, those layers put their blits in it (gbPut) instead of drawing; gbFlush() draws them. When two
   frames in a row ask for exactly the same (the camera stands, nothing was baked), they are pressed into one canvas of the screen's
   size, and from then on that one is drawn. Any other picture, version, place or zoom = the layers are drawn one by one again.
   What moves between the layers (puddles, wet floor, hot beads, the flow line's pulses) is handed over with gbLate(boxes, fn): it is drawn
   at its place in the order. Over the finished picture only its boxes are painted anew, layer by layer from the floor up.
   item: [image|null, version, 1 = device pixels, smoothing, sx,sy,sw,sh, dx,dy,dw,dh, colour] */
const GB={L:null,D:[],P:null,tr:null,cv:null,q:null,op:0,k:0,ok:0,hit:0,miss:0,off:0};
function gbPut(im,ver,dev,sm,sx,sy,sw,sh,dx,dy,dw,dh,col){if(sw>0&&sh>0||!im)GB.L.push([im,ver,dev,sm,sx,sy,sw,sh,dx,dy,dw,dh,col])}
/* D: what was handed over, H: only this box (device pixels) */
function gbRun(q,L,t,D,H){let dev=0,d=0;const sm=q.imageSmoothingEnabled,W=()=>{q.setTransform(t.a,t.b,t.c,t.d,t.e,t.f);dev=0};W();
 for(let i=0;i<=L.length;i++){if(D)while(d<D.length&&D[d].m<=i){W();q.imageSmoothingEnabled=sm;D[d++].f()}if(i===L.length)break;const a=L[i];
  if(H){const k=a[2]?1:t.a,X=a[2]?a[8]:a[8]*k+t.e,Y=a[2]?a[9]:a[9]*k+t.f;if(X>H[2]||Y>H[3]||X+a[10]*k<H[0]||Y+a[11]*k<H[1])continue}
  if(a[2]!==dev){if(a[2]){q.setTransform(1,0,0,1,0,0);dev=1}else W()}
  if(!a[0]){q.fillStyle=a[12];q.fillRect(a[8],a[9],a[10],a[11]);continue}q.imageSmoothingEnabled=!!a[3];try{q.drawImage(a[0],a[4],a[5],a[6],a[7],a[8],a[9],a[10],a[11])}catch(e){}}
 q.imageSmoothingEnabled=sm;W()}
/* op: the list starts with the floor and covers the whole screen; else it is a see-through layer over what is drawn already */
const gbStart=op=>{GB.L=[];GB.op=op;GB.D.length=0};
function gbLate(H,f){if(!GB.L){f();return}if(!GB.op){gbFlush();f();return}GB.D.push({m:GB.L.length,H,f})}
function gbFlush(){const L=GB.L;if(!L)return;GB.L=null;const D=GB.D.length?GB.D.splice(0):null;if(!L.length||!ctx.getTransform)return;const t=ctx.getTransform();if(!t||t.a==null)return;const p=GB.P,o=GB.tr,op=GB.op,r=v=>Math.round(v*16),W=cv.width,Hh=cv.height;
 let same=!GB.off&&!!p&&p.length===L.length&&o.op===op&&o.a===t.a&&r(o.e)===r(t.e)&&r(o.f)===r(t.f)&&o.w===W&&o.h===Hh;
 for(let i=0;same&&i<L.length;i++){const a=L[i],b=p[i];for(let k=0;k<13;k++)if(a[k]!==b[k]){same=false;break}}
 if(!same){GB.P=L;GB.tr={a:t.a,e:t.e,f:t.f,op,w:W,h:Hh};GB.k=GB.ok=0;GB.miss++;gbRun(ctx,L,t,D);return}
 /* the boxes to paint anew; many or big ones: then rather everything */let B=[],ar=0;if(D){for(const e of D){let q=e.H.map(h=>[max(0,floor(h[0]*t.a+t.e)),max(0,floor(h[1]*t.a+t.f)),min(W,Math.ceil(h[2]*t.a+t.e)),min(Hh,Math.ceil(h[3]*t.a+t.f))]).filter(h=>h[2]>h[0]&&h[3]>h[1]);
   if(q.length>8)q=[q.reduce((a,b)=>[min(a[0],b[0]),min(a[1],b[1]),max(a[2],b[2]),max(a[3],b[3])])];B=B.concat(q)}for(const b of B)ar+=(b[2]-b[0])*(b[3]-b[1]);if(ar>W*Hh*.35){gbRun(ctx,L,t,D);return}}
 if(!GB.ok){if(++GB.k<2){gbRun(ctx,L,t,D);return}
  if(!GB.cv||GB.cv.width!==W||GB.cv.height!==Hh||GB.cop!==op){if(GB.cv)GB.cv.width=GB.cv.height=1;const c=GB.cv=document.createElement('canvas');c.width=W;c.height=Hh;GB.cop=op;GB.q=c.getContext('2d',{alpha:!op})}
  const q=GB.q;if(!q){GB.off=1;gbRun(ctx,L,t,D);return}q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,Hh);gbRun(q,L,t);GB.ok=1}
 GB.hit++;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(GB.cv,0,0);ctx.restore();
 for(const b of B){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.rect(b[0],b[1],b[2]-b[0],b[3]-b[1]);ctx.clip();gbRun(ctx,L,t,D,b);ctx.restore()}}
function gbFree(){if(GB.cv){GB.cv.width=GB.cv.height=1;GB.cv=GB.q=null}GB.P=null;GB.k=GB.ok=0}
try{window.__ground=GB}catch(e){}/* test hook: .off = 1 draws the layers one by one, .hit / .miss count */
/* what lies outside the works' floor (and a hair under its edge) */
function gbBack(put){const m=12/zoom,x0=cam.x-cssW/2/zoom-m,x1=cam.x+cssW/2/zoom+m,y0=cam.y-cssH/2/zoom-m,y1=cam.y+cssH/2/zoom+m,yb=min(WH,WHM);
 if(x0<WXL)put(x0,y0,min(x1,WXL+4)-x0,y1-y0);if(x1>WW)put(max(x0,WW-4),y0,x1-max(x0,WW-4),y1-y0);if(y0<0)put(x0,y0,x1-x0,min(y1,4)-y0);if(y1>yb)put(x0,max(y0,yb-4),x1-x0,y1-max(y0,yb-4))}
/* the floor's cells (5q) as blits; the same rule for the extra pixel as in flDraw */
function gbFloor(x0,y0,x1,y1){if(!FLJ.ready||!LFT[lfMat()]&&FLC.size===0)return false;const C1=flCells().filter(a=>a[1]<x1&&a[1]+a[3]>x0&&a[2]<y1&&a[2]+a[4]>y0);for(const a of C1)if(!FLC.get(a[0]))return false;
 for(const a of C1){const c=FLC.get(a[0]),w=a[3]<FLW||a[1]+a[3]===WW?a[3]:c.w,h=a[4]<FLH||a[2]+a[4]===WHM||a[2]+a[4]===WH?a[4]:c.h;gbPut(c.cv,c.gen,0,1,0,0,w,h,a[1],a[2],w,h)}
 if(WXL>x0)gbPut(null,0,0,1,0,0,0,0,x0,y0,min(x1,WXL)-x0,y1-y0,'#14181f');return true}
function draw(){ZC.f=(ZC.f|0)+1;qEraTick();if(!G.mars)flPump(G.fling||J.drag?2:4);else if(MR_.tr&&!MR_.tr.to)flPump(12);if(zoom!==ZC.z){ZC.z=zoom;ZC.t=performance.now()}if(G.mars){if(GB.cv)gbFree();mrDraw();return}
 VX0=cam.x-cssW/2/zoom-20;VX1=cam.x+cssW/2/zoom+20;VY0=cam.y-cssH/2/zoom-60;VY1=cam.y+cssH/2/zoom+60;
 ctx.setTransform(dpr,0,0,dpr,0,0);/* the background only where the floor does not cover the whole screen */if(!LOOK){ctx.fillStyle=C.frame;ctx.fillRect(0,0,cssW,cssH)}
 ctx.save();ctx.translate(cssW/2+shx,cssH/2+shy);ctx.scale(zoom,zoom);ctx.translate(-cam.x,-cam.y);DIRT_W=1;/* 5k: world pass */
 const sx0=clamp(VX0,WX0,WW),sy0=clamp(VY0,0,WH),sx1=clamp(VX1,WX0,WW),sy1=clamp(VY1,0,WH);
 {const ya=min(sy1,WHM);if(LOOK){const on=sx1>sx0&&sy1>sy0;GB.L=null;if(on&&(!FUT()||VY1<WHM)){/* (the future eras too, where the band below the works is out of sight) */gbStart(1);gbBack((x,y,w,h)=>gbPut(null,0,0,1,0,0,0,0,x,y,w,h,C.frame));if(!gbFloor(sx0,sy0,sx1,sy1))GB.L=null}
   if(!GB.L){gbBack((x,y,w,h)=>{ctx.fillStyle=C.frame;ctx.fillRect(x,y,w,h)});if(on)flDraw(sx0,sy0,sx1,sy1)}}else if(sx1>sx0&&ya>sy0){if(FT.length){for(const t of FT){const tx0=WX0+t.x0/FS,tx1=tx0+t.width/FS,a=max(sx0,tx0),b=min(sx1,tx1);if(b>a)ctx.drawImage(t,(a-tx0)*FS,sy0*FS,(b-a)*FS,(ya-sy0)*FS,a,sy0,b-a,ya-sy0)}}else ctx.drawImage(fc,(sx0-WX0)*FS,sy0*FS,(sx1-sx0)*FS,(ya-sy0)*FS,sx0,sy0,sx1-sx0,ya-sy0)}
  /* Phase 5: the plot column below 1560 */const xb=min(sx1,OUTX),yb=max(sy0,WHM);if(!LOOK&&WH>WHM&&xb>sx0&&sy1>yb)ctx.drawImage(fc2,(sx0-WX0)*FS,(yb-WHM)*FS,(xb-sx0)*FS,(sy1-yb)*FS,sx0,yb,xb-sx0,sy1-yb)}
 ctx.lineCap='butt';ctx.lineJoin='miter';if(LOOK)lkFrame();
 if(!GB.L)neDrawUnder();/* Phase 6 (5g): the Earth band floor, the sea beside it, the space area */
 flowPulse();/* (5h) light pulses along the flow line (future eras), under machines, pads and labels */
 if(LOOK&&!GB.L&&FUT())gbStart(0);drawGrimeFloor();if(DPK)dpDraw();gbFlush();/* 5o: light and cast shadows, under everything that stands on the floor */if(LOOK)lkPrints();drawSweeper();
 const wm=qWarm();if(wm){VX0-=wm;VX1+=wm;VY0-=wm;VY1+=wm}/* 5q: now and then the machines just outside the screen are drawn too, so that their pictures are ready before they come into view */
 /* floor rings */
 {const L=tapLadle(),tg=F.state==='ready'&&L?.5+.5*Math.sin(T*8):0;padRing(POS.tapPad.x,POS.tapPad.y,38,t_(lv('operator')?'AUTO':'TAPP'),lv('operator')?0:tg)}
 if(!rjClosed())padRing(POS.skip.x,POS.skip.y,40,t_('MALM'),0,S.rj.ore/skipCap(),'#7a4a3a');
 if(TGm.rjsale.open())padRing(POS.rjsale.x,POS.rjsale.y,40,sellTag('dock'));
 {const f=feedTo();padRing(POS.bil1.x,POS.bil1.y,40,sellTag(f||'dock'))}if(B_('stel'))padRing(POS.bil2.x,POS.bil2.y,40,sellTag('dock'));
 /* price relative to the truck (×1.30 = 30 % more than the truck pays) – the ship always shows at least the train's number */
 if(B_('tog'))padRing(POS.tog.x,POS.tog.y,40,sellTag('tog'));if(B_('kai'))padRing(POS.kai.x,POS.kai.y,40,sellTag('kai'));
 if(slagOn())padRing(POS.slagp.x,POS.slagp.y,38,t_('SLAGG'),0,null,'#56524d');drawCleanRing();
 padRing(POS.plate.x,POS.plate.y,36,t_('PLATE'),0,(S.kok.slots+PIT.n)/slotsMax(),'#3a6ea8');
 if(B_('vv'))padRing(POS.gjvIn.x,POS.gjvIn.y,36,t_('EMNER'),0,1-nodeRoom('gjv')/NODE.gjv.cap,'#3a6ea8');
 if(B_('nett'))padRing(POS.nettIn.x,POS.nettIn.y,36,t_('KVEILER'),0,1-nodeRoom('nett')/NODE.nett.cap,'#3a6ea8');
 if(B_('kob'))padRing(POS.kobIn.x,POS.kobIn.y,36,t_('STENGER'),0,1-nodeRoom('kob')/NODE.kob.cap,'#3a6ea8');
 drawMovers();
 for(const s of SRC){if(s.yard)drawYard(s);else if(s.store)drawStore(s)}
 drawRJ();drawDRI();drawESF();drawMOE();drawPLS();drawEW();if(FUT())futPlantsTop();neDraw();drawTorps();drawMB();drawCR();drawTwin();
 mrPort();drawKok();for(const k of PRK)drawPileK(k);
 for(const z of TG)drawCash(z);
 drawSupply();if(E_().ch!=='belt'&&era()<8)dropRing();drawCharge();if(E_().ch==='belt')dropRing();drawPit();drawCaster();drawEndless();drawGjv();drawVV();drawTC();drawStel();drawNett();drawKob();drawQA();drawByp();drawRob();drawSort();drawOvnSide();
 if(inView(POS.truck1.x,POS.truck1.y,300))drawTruckV(POS.truck1.x,POS.truck1.y,VEH.bil1);if(B_('stel')&&inView(POS.truck2.x+200,POS.truck2.y,400))drawTruckH(POS.truck2.x,POS.truck2.y,VEH.bil2);
 drawTrain();drawShip();drawFeeder();
 drawHMStation();drawTRob();drawFurnace();drawBucketFlight();drawHMPour();
 drawLadleCar();for(const L of LADLES)if(L.state!=='lf'&&L.state!=='carried')drawLadle(L);drawShroud();
 drawLF();
 drawGrimeTop();
 drawDesks();
 const ents=[[P,C.vest,C.helmet,capCarry()]];for(const h of helpers)if(inView(h.x,h.y,60)&&!inCab(h))ents.push([h,ROUTES[h.r].col,'#f8f6ee',0,h.agv?1:seated(h)?2:0]);/* the MAX marker is for the player only */
 if(lv('operator'))ents.push([TAPPER,'#e84d3a','#f8f6ee',0]);for(const w of WALK)if(inView(w.x,w.y,40))ents.push([w,w.col,'#f4f2ea',0]);
 drawGoPath();
 if(LOOK)lkTallIn(ents);/* 5p: tall parts of machines stand between the people: who is behind goes behind */ents.sort((a,b)=>a[0].y-b[0].y);for(const e of ents){if(e[4]===3){e[0].fn();continue}if(e[4]===1)drawAGV(e[0]);else if(e[4]===2)drawSeated(e[0],e[1]);else drawWorker(e[0],e[1],e[2],e[3])}
 for(const L of LADLES)if(L.state==='carried')drawLadle(L);
 for(const c of CRANES)drawCraneBridge(c);
 for(const h of helpers)if(!FUT()&&inCab(h)){/* (no cab on the future gantry robots) – the crane driver in the cab under the bridge end (5m) */crnDriver(postCrane(h.r),ROUTES[h.r].col)}
 if(wm){VX0+=wm;VX1-=wm;VY0+=wm;VY1-=wm}ctx.restore();
 /* glow pass */
 /* (23.12) where the banner is, is read from the page five times a second, not every frame (each read makes the browser lay the page out) */PLB=null;try{const n0=performance.now();if(!(n0-PLR.t<200)){PLR.t=n0;PLR.r=null;const gb=$('goal'),r=gb&&gb.offsetParent?gb.getBoundingClientRect():null;if(r&&r.height>0){const cs=getComputedStyle(gb);if(cs.visibility!=='hidden'&&+cs.opacity>.1){PLR.r=r;PLR.c=cv.getBoundingClientRect()}}}const r=PLR.r,c=PLR.c;if(r)PLB={y:cam.y+(r.bottom-c.top+6-cssH/2)/zoom,y0:cam.y+(r.top-c.top-cssH/2)/zoom,x0:cam.x+(r.left-c.left-cssW/2)/zoom,x1:cam.x+(r.right-c.left-cssW/2)/zoom}}catch(e){}
 DIRT_W=0;/* 5k: no dirt on the overlay pass */ctx.setTransform(dpr,0,0,dpr,0,0);ctx.save();ctx.translate(cssW/2,cssH/2);/* overlay text (labels, pads, gauges, status) does not shake with the scene */ctx.scale(zoom,zoom);ctx.translate(-cam.x,-cam.y);
 smBegin();drawEmissions();smEnd();drawDrones();
 ctx.globalCompositeOperation='lighter';drawLifeGlow();
 {const heatK=F.state==='melt'?.15+.6*min(1,F.bath/fcap()):1,av=arcVis(),fk=ET()==='conv'?(convBlow()?F.flick:1):isEAF()?(av>0?F.flick:1):F.flick;glowC(F.x,F.y,170*fk,C.molten,.22*heatK);
  if(av>0&&inView(F.x,F.y,120)){glowC(F.x,F.y,60,C.arc,.2*av*F.flick)}
  if(F.state==='tapping'&&F.L&&inView(F.x,F.y,240)&&F.tapT>tapA(tapDur())){const D=tapDur(),a=tapA(D),r=a*.5,w=F.tapT<a+r?(F.tapT-a)/r:F.tapT>D-a*7/6?max(0,(D-a*2/3-F.tapT)/r):1;glowC(F.L.x,F.L.y,110,C.molten,.4*w);{const sp=ET()==='conv'?(era()===2||era()===7?SK2.convTap(F.x,F.y,convR(),F.tilt):convMouth())/* (19.12) LD taps through the taphole on the cone, Bessemer pours over the mouth */:ET()==='sm'?[F.x+100,F.y]/* SM: end of the spout on the right */:(()=>{/* arc furnace: the EBT nose (R·1.02) or, in 1975, the tip of the long spout (R·1.46), turned with the furnace as it tilts to tap (drawn with rotate(tilt·.25)) */const a=(F.tilt||0)*.25,d=92*(era()===3?1.46:1.02);return[F.x+Math.cos(a)*d,F.y+Math.sin(a)*d]})();stream(sp[0],sp[1],F.L.x,F.L.y-6,max(0,w))}}}
 for(const L of LADLES)if(L.steel>0)glowC(L.x,L.y,90,C.molten,(L.state==='lf'?.1:.26)*(L.steel/max(1,L.sm))+.05);
 if(inView(POS.pit.x,POS.pit.y,200)){const st=PIT.state;if(st==='pour'){const L=PIT.L;if(L){const w=PIT.fill<.08?PIT.fill/.08:PIT.fill>.94?(1-PIT.fill)/.06:1;stream(L.x,L.y+12,POS.pit.x,POS.pit.y-4,w)}glowC(POS.pit.x,POS.pit.y,160,C.molten,.35)}else if(st==='solid'||st==='strip'){glowC(POS.pit.x,POS.pit.y,140,C.molten,.2)}}
 if(B_('strang')&&inView(1500,830,260)){const k=CAST.tlev;if(k>.02)glowC(1450,830,150,C.molten,.14*k);if(CAST.pour)glowC(PBX,TUR.y,46,C.molten,.32);if(CAST.flow)glowC(1520,830,110,C.molten,.08)}
 if(LADLES.some(l=>l.state==='lf')&&inView(POS.lf.x,POS.lf.y,120)){const x=POS.lf.x,y=POS.lf.y-(LOOK?12:0);glowC(x,y,70,C.arc,.14);if(!RM){ctx.strokeStyle=rgba(C.arc,.9);ctx.lineWidth=2;for(let i=0;i<3;i++){const a=-PI/2+i*TAU/3;if(Math.random()<.6)bolt(x+Math.cos(a)*8,y+Math.sin(a)*8,rnd(6,14))}}}
 glowP4();glowP5();neGlow();emSparks();if(NODE.gjv.cur)glowC(POS.gjv.x,POS.gjv.y,130,C.molten,.16);if(NODE.vv.cur)glowC(2470,600,110,C.molten,.14);
 for(const p of parts){if(!inView(p.x,p.y,10))continue;const a=clamp(p.l/p.m,0,1);if(p.sq){ctx.globalCompositeOperation='source-over';ctx.fillStyle=p.c;ctx.globalAlpha=a;ctx.fillRect(p.x-3,p.y-3,6,6);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter'}else{ctx.strokeStyle=rgba(p.c.startsWith('#')?p.c:C.moltenhi,a);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);ctx.stroke()}}
 ctx.globalCompositeOperation='source-over';
 neDrawOver();/* Phase 6: name plates of the plots on Earth and the plants in space */
 /* zoomed far out (only in the ending's camera now: play zoom stops at PLAY_ZMIN), labels, pads and chips would be 1-3 px noise (review D4) */
 /* the ending's camera flight is a cinematic: no pads, prices, chips or labels in it (at 874×402 it flew at zoom ≥ 0.5 and showed them all) */
 if(zoom>=PLAY_ZMIN-.001&&!END.on){drawStatus();drawSwitches();drawUpPads();drawGauge();drawLabels()}else{LBL.length=0;LOBS.length=0;if(!END.on)drawPadDots()}
 for(const f of flyers){let ex,ey;if(f.tg.stack){ex=f.tg.x;ey=f.tg.y-40-f.i*stackSp(f.tg.stack.length)}else{ex=f.tg.x;ey=f.tg.y}const t=ease(min(1,f.t)),x=lerp(f.x0,ex,t),y=lerp(f.y0,ey,t)-Math.sin(PI*t)*40;
  if(!inView(x,y,30))continue;if(f.it)drawItem(f.it,x,y,1);else{ctx.fillStyle=C.coin;circ(x,y,5);ctx.fill();ctx.fillStyle='#c98a00';circ(x,y,2.5);ctx.fill()}}
 for(const t of texts){ctx.globalAlpha=clamp(1.2-t.a,0,1);txt(t.t,t.x,t.y,15,t.c,800,'center',4);ctx.globalAlpha=1}
 ctx.restore();
 /* screen space */
 ctx.setTransform(dpr,0,0,dpr,0,0);
 if(gCache.x!=null&&!G.crane&&!END.on)arrow(gCache.x,gCache.y);
 if(!END.on)drawPin();
 for(const c of coins){const t=ease(min(1,c.t)),x=lerp(c.x0,c.tx,t),y=lerp(c.y0,c.ty,t)-Math.sin(PI*t)*60;ctx.fillStyle=C.coin;circ(x,y,7);ctx.fill();ctx.fillStyle='#fff3b0';circ(x-2,y-2,2.5);ctx.fill();ctx.strokeStyle='#c98a00';ctx.lineWidth=1.5;circ(x,y,7);ctx.stroke()}
 if(G.lvlFx>0&&!RM){ctx.globalAlpha=clamp(G.lvlFx,0,1)*.35;ctx.strokeStyle=C.good;ctx.lineWidth=10;ctx.strokeRect(5,5,cssW-10,cssH-10);ctx.globalAlpha=1}
 if(G.chFx>0&&!RM){ctx.globalAlpha=clamp(G.chFx,0,1)*.4;ctx.strokeStyle=C.hazard;ctx.lineWidth=12;ctx.strokeRect(6,6,cssW-12,cssH-12);ctx.globalAlpha=1}
 mrTrans();futReveal();/* era 7 → 8: the future look's light sweep, once per save (5e) */
 if(false){ctx.fillStyle='rgba(255,255,255,.08)';circ(J.ox,J.oy,JR);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;ctx.stroke();const dx=J.x-J.ox,dy=J.y-J.oy,m=hyp(dx,dy),k=m>JR?JR/m:1;ctx.fillStyle=G.crane?'rgba(224,176,32,.9)':'rgba(245,197,24,.85)';circ(J.ox+dx*k,J.oy+dy*k,22);ctx.fill()}
 else if(!S.moved&&!END.on&&!G.modal&&!(tOn>0)){const a=.6+.4*Math.sin(T*4);ctx.globalAlpha=a;txt(t_('Trykk for å gå · sveip for å se deg rundt'),cssW/2,cssH-80,15,C.ui,800,'center',4);ctx.globalAlpha=1}}
/* goal arrow: above pads and their labels, or at the screen edge pointing the way */
/* where am I: when the player is off screen (after a swipe, or while steering a crane), a small bubble with his
   picture sits at the screen edge and points to him; tap it to bring the camera back */
function drawPin(){G.pin=null;if(G.mode!=='play')return;const pp=G.mars?MR_.P:P,[sx,sy]=ws(pp.x,pp.y-18),R=22,m=R+8,top=max(124,HUDM.top+10)+R*.4,bot=cssH-max(56,HUDM.bot+6)-R*.4;
 if(sx>-6&&sx<cssW+6&&sy>top-30&&sy<bot+40)return;
 const cx0=cssW/2,cy0=(top+bot)/2,dx=sx-cx0,dy=sy-cy0;let t=1e9;
 if(dx>0)t=min(t,(cssW-m-cx0)/dx);else if(dx<0)t=min(t,(m-cx0)/dx);if(dy>0)t=min(t,(bot-cy0)/dy);else if(dy<0)t=min(t,(top-cy0)/dy);
 const bx=cx0+dx*t,by=cy0+dy*t,a=Math.atan2(dy,dx),pu=RM?0:Math.sin(T*4)*1.5;G.pin={x:bx,y:by,r:R+6};
 ctx.save();ctx.translate(bx,by);
 /* pointer toward the player */
 ctx.save();ctx.rotate(a);ctx.fillStyle='#f5c518';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(R+11+pu,0);ctx.lineTo(R-3,-10);ctx.lineTo(R-3,10);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
 /* bubble with the worker: helmet, face, vest */
 ctx.fillStyle='rgba(0,0,0,.35)';circ(1.5,3,R);ctx.fill();ctx.fillStyle='#1b2029';circ(0,0,R);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#f5c518';circ(0,0,R);ctx.stroke();
 ctx.save();circ(0,0,R-2);ctx.clip();
 if(G.mars){/* the astronaut's helmet */ctx.fillStyle='#c5ced8';circ(0,1,R*.72);ctx.fill();ctx.fillStyle='#f3f6f9';circ(-.8,-.4,R*.68);ctx.fill();ctx.fillStyle='#c9862c';ctx.beginPath();ctx.ellipse(0,.5,R*.5,R*.4,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,246,205,.9)';ctx.beginPath();ctx.ellipse(-4,-3,3.4,1.8,-.5,0,TAU);ctx.fill();ctx.restore();ctx.restore();return}
 if(LOOK&&LK.drawPerson){/* the player himself, as on the floor */ctx.scale(1.15,1.15);const o={face:P.face,stack:P.stack,moving:P.moving,vx:P.vx,vy:P.vy};Object.assign(P,{face:'d',stack:[],moving:false,vx:0,vy:0});try{LK.drawPerson(P,0,30,0,0,C.vest,C.helmet)}catch(e){}Object.assign(P,o);try{}catch(e){}ctx.restore();ctx.restore();return}
 /* dressed for the era like the player on the floor: flat cap and shirt with an apron, helmet and overalls/hi-vis, or the clean suit */
 const pe=era(),po=pe<=1,pf=pe>=8;
 ctx.fillStyle=pf?FPAL.w:po?mix(C.vest,'#efe6d6',.35):C.vest;ctx.beginPath();ctx.ellipse(0,R*.78,R*.78,R*.55,0,0,PI*2);ctx.fill();
 if(po){ctx.fillStyle='#6b4a2e';ctx.fillRect(-R*.36,R*.42,R*.72,R*.6);ctx.fillStyle='#3a2a1c';ctx.fillRect(-R*.3,R*.26,2,R*.3);ctx.fillRect(R*.3-2,R*.26,2,R*.3)}
 else{ctx.fillStyle=pf?FPAL.t:'#e9eef2';ctx.fillRect(-R*.42,R*.4,R*.84,3.2);ctx.fillStyle=pf?FPAL.c:'#e9eef2';ctx.fillRect(-1.6,R*.28,3.2,R*.5)}
 ctx.fillStyle=C.skin;circ(0,-1,R*.36);ctx.fill();
 if(po){ctx.fillStyle='#5a5148';ctx.beginPath();ctx.arc(0,-3,R*.38,PI,0);ctx.closePath();ctx.fill();ctx.fillStyle='#4a423a';ell(0,-2.4,R*.38,2.4);ctx.fill()}
 else{ctx.fillStyle=pf?FPAL.w:C.helmet;ctx.beginPath();ctx.arc(0,-3,R*.42,PI,0);ctx.closePath();ctx.fill();ctx.fillRect(-R*.5,-4,R*1,3.2)}
 if(pf){ctx.fillStyle='#1d2a36';rr(-R*.34,-2.2,R*.68,4.6,2);ctx.fill();ctx.fillStyle=FPAL.c;ctx.fillRect(-R*.24,-1.4,R*.2,1.2)}
 else{ctx.fillStyle='#2a2a2a';circ(-3.6,0.5,1.4);ctx.fill();circ(3.6,0.5,1.4);ctx.fill()}
 ctx.restore();ctx.restore()}
const PADT={};function arrow(tx,ty){const[sx,sy]=ws(tx,ty),m=34,top=max(124,HUDM.top+10),bot=cssH-max(56,HUDM.bot+6);/* (19.12, Ørjan) see-through, so nothing under it is hidden */ctx.fillStyle=rgba(C.hazard,.6);ctx.strokeStyle='rgba(17,17,17,.55)';ctx.lineWidth=2.5;ctx.lineJoin='round';
 const isPad=PADS.some(d=>vis(d)&&d.x===tx&&d.y===ty);
 if(sx>m&&sx<cssW-m&&sy>top&&sy<bot){/* (18.12, Ørjan) on a pad the tip sits on the pad's top edge (it hung 86 units up, over the pad above in a row) */const b=RM?0:Math.abs(Math.sin(T*5))*7,y=isPad?sy-24*zoom-18-b:sy-52*zoom-20-b;ctx.beginPath();ctx.moveTo(sx,y+16);ctx.lineTo(sx-14,y);ctx.lineTo(sx-6,y);ctx.lineTo(sx-6,y-14);ctx.lineTo(sx+6,y-14);ctx.lineTo(sx+6,y);ctx.lineTo(sx+14,y);ctx.closePath();ctx.stroke();ctx.fill()}
 else{const cx=clamp(sx,m,cssW-m),cy=clamp(sy,top,bot),a=Math.atan2(sy-cssH/2,sx-cssW/2),p=RM?0:Math.sin(T*6)*3;ctx.save();ctx.translate(cx+Math.cos(a)*p,cy+Math.sin(a)*p);ctx.rotate(a);ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-10,-13);ctx.lineTo(-4,0);ctx.lineTo(-10,13);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}}
/* ======================= Consteel line (era 5), top-down with a light oblique for the tall gas-cleaning plant =======================
   open charging section (oscillating pan conveyor, loaded by the magnet crane) → dynamic seal → preheating tunnel with
   post-combustion air injectors; the off-gas runs back through the tunnel and leaves at its charging end up the duct to the
   drop-out box, bag filter, fan and stack → connecting car into the shell. */
/* pan stroke: a slow forward stroke and a fast return, so the scrap creeps forward */
const csOsc=()=>{if(RM||CSB.v<=.5)return 0;const P=.42,k=(T%P)/P;return k<.75?k/.75*2.6:2.6*(1-(k-.75)/.25)};
const csHeatC=tc=>tc<280?null:heat(clamp(.2+(tc-280)/600*.65,0,.7));
/* the scrap layer between xa and xb, from the tonnes in each conveyor cell; every chunk travels with the conveyor */
function csScrap(xa,xb,yc,w,lanes,dim){const sp=4.6,cap=csCap(),pos=CSB.pos,o=((pos%sp)+sp)%sp,k0=floor(pos/sp),n=Math.ceil((xb-xa)/sp)+2;
 for(let i=-1;i<n;i++){const x=xa+i*sp+o;if(x<xa-1||x>xb+1)continue;const ci=csI(x),d=clamp(CSB.m[ci]/cap,0,1);if(d<.015)continue;const key=i-k0,hc=csHeatC(CSB.tc[ci]);
  const dq=CSB.m[ci]>1e-6?CSB.d[ci]/CSB.m[ci]:0;
  for(let l=0;l<lanes;l++){const h=hsh(key*3.17+l*11.31);if(h>d*1.12)continue;const a=hsh(key*5.13+l*2.37),b=hsh(key*1.7+l*7.9),yy=yc+((l+.5)/lanes-.5)*w*.88+(b-.5)*w*.16;
   /* DRI pellets in the layer (era 6) */if(dq>.01&&hsh(key*7.7+l*3.1)<dq){let col=DRIC[floor(a*3.99)];if(dim)col=mix(col,'#101114',dim);if(hc&&b<.7)col=hc;g.fillStyle=col;SK.circ(g,x+(a-.5)*3,yy,1.8+a*1.2);g.fill();continue}
   const s=2+a*2.6+(d>.6?.8:0);let col=SK.SCRAPC[floor(a*4.99)%5];if(dim)col=mix(col,'#101114',dim);if(hc&&b<clamp((CSB.tc[ci]-280)/160,0,1)*.9+.1)col=heat(clamp(.2+(CSB.tc[ci]-280)/600*.65,0,.7)*(.8+.3*a));SK.chunk(g,x+(a-.5)*2,yy,s,a*2,col)}
  if(d>.55&&hsh(key*9.7)<d-.4){const a=hsh(key*2.9);let col=a>.5?'#8b8f96':'#9a6a45';if(hc)col=hc;SK.chunk(g,x,yc+(a-.5)*w*.5,3.2+a*2,a*1.6,col)}}}
function drawBeltLine(){if(LOOK&&LK.drawBeltLine&&!LKX.drawBeltLine)return LK.drawBeltLine();const C=CSG,y=C.y,w=C.w,hw=C.hw,osc=csOsc();
 if(inView((C.x0+C.xf)/2,y,(C.xf-C.x0)/2+60)){
 /* foundation + trench under the whole line */
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(C.x0-30,y-w/2-9,C.xt-C.x0+34,w+22);
 /* inertial drive at the tail end: motor + eccentric counterweights that shake the pan */
 {const x0=28,x1=C.x0+2;SK.box(g,x0,y-27,x1-x0,54,'#3b4048','#15171a',4);SK.hazardBar(g,x0,y-27,x1-x0,4);g.fillStyle='#2f6fb0';SK.rr(g,x0+5,y-18,15,13,2);g.fill();g.fillStyle='#24548a';g.fillRect(x0+5,y-9,15,3);
  const a=RM?0:T*18*(CSB.v>.5?1:0);for(const[cx,cy]of[[x0+15,y+11]]){g.fillStyle='#22252a';SK.circ(g,cx,cy,8);g.fill();g.fillStyle='#8b939e';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,7,a,a+PI*.8);g.closePath();g.fill()}
  g.fillStyle='#55595f';g.fillRect(x1-6,y-12,8,24)}
 /* open charging section: support legs, frame, pan (side walls with stiffeners, floor plates) and the scrap layer */
 {const xa=C.x0,xb=C.xc;for(let x=xa+14;x<xb;x+=48){g.fillStyle='#24272c';g.fillRect(x-4,y-w/2-11,8,5);g.fillRect(x-4,y+w/2+6,8,5)}
  g.fillStyle='#3a3f46';g.fillRect(xa,y-w/2-7,xb-xa,w+14);
  g.save();g.beginPath();g.rect(xa,y-w/2-8,xb-xa,w+16);g.clip();g.translate(osc,0);
  g.fillStyle='#17191c';g.fillRect(xa-4,y-w/2,xb-xa+8,w);g.fillStyle='rgba(255,255,255,.05)';for(let x=xa-4;x<xb+4;x+=10)g.fillRect(x,y-w/2,1.4,w);
  g.fillStyle='#6b7079';g.fillRect(xa-4,y-w/2-5,xb-xa+8,5);g.fillRect(xa-4,y+w/2,xb-xa+8,5);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(xa-4,y-w/2-5,xb-xa+8,1.2);
  g.fillStyle='#454a52';for(let x=xa;x<xb+4;x+=14){g.fillRect(x,y-w/2-7,2.4,7);g.fillRect(x,y+w/2,2.4,7)}g.restore();
  csScrap(xa+3,xb-1,y,w-4,4,0);
  /* hazard edge lines on the floor beside the open section (no walking on the conveyor) */
  g.fillStyle='rgba(245,197,24,.55)';for(let x=xa;x<xb;x+=16){g.fillRect(x,y-w/2-13,9,2.2);g.fillRect(x,y+w/2+11,9,2.2)}
  /* lifts just dropped by the magnet: chunks falling onto the layer, dust */
  for(const d of CSB.drops){const k=(T-d.t)/.55;if(k<0||k>1)continue;const fall=ease(min(1,k*1.6));for(let q=0;q<12;q++){const a=hsh(q*3.1+d.t),b=hsh(q*7.7+d.t);SK.chunk(g,d.x+(a-.5)*30,lerp(y-30,y,fall)+(b-.5)*w*.6,2.4+a*2.6,a*2,SK.SCRAPC[q%5])}
   if(k>.3){g.fillStyle=`rgba(150,140,128,${.3*(1-k)})`;SK.ell(g,d.x,y,18+30*k,10+12*k);g.fill()}}}
 /* dynamic seal: a portal with heavy chain curtains and a seal fan that keeps false air out of the tunnel */
 {const xa=C.xc,xb=C.xs;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(xa+3,y-hw+9,xb-xa,2*hw-12);SK.box(g,xa,y-hw+6,xb-xa,2*hw-12,'#2d3137','#121316',3);
  g.fillStyle='#17191c';g.fillRect(xa+4,y-w/2,xb-xa-8,w);csScrap(xa+4,xb-4,y,w-4,4,.45);
  for(let x=xa+6;x<xb-4;x+=4.2){const sw=RM||CSB.v<.5?0:Math.sin(T*7+x)*.8;g.strokeStyle='rgba(150,158,168,.75)';g.lineWidth=1.3;g.setLineDash([2,1.6]);g.beginPath();g.moveTo(x,y-w/2-1);g.lineTo(x+sw,y+w/2+1);g.stroke()}g.setLineDash([]);
  g.fillStyle='#4a5058';g.fillRect(xa,y-hw+6,xb-xa,4);g.fillRect(xa,y+hw-10,xb-xa,4);
  SK.pipe(g,[[(xa+xb)/2,y+hw-6],[(xa+xb)/2,y+hw+8]],7,'#5b616a',T);SK.fan(g,(xa+xb)/2,y+hw+16,9,T,9)}
 /* preheating tunnel: one long refractory-lined hood of flanged, water-cooled sections over the conveyor (arched roof, lit from
    the upper left); the off-gas from the furnace runs back through it over the scrap, so the hood is hottest at the furnace end */
 {const xa=C.xs,xb=C.xt,TL=xb-xa,ns=7,sw=TL/ns,y0=y-hw,y1=y+hw;g.fillStyle='rgba(0,0,0,.4)';SK.rr(g,xa+6,y0+8,TL,2*hw,8);g.fill();
  /* foot rails of the hood, and the cooling-water headers along both sides */
  g.fillStyle='#2a2d33';g.fillRect(xa,y0-3,TL,2*hw+6);
  const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,'#7d848d');gr.addColorStop(.32,'#9aa1aa');gr.addColorStop(.5,'#8a9099');gr.addColorStop(.78,'#5c626b');gr.addColorStop(1,'#3e434a');g.fillStyle=gr;SK.rr(g,xa,y0,TL,2*hw,7);g.fill();
  /* heat: the hood darkens and reddens toward the furnace (refractory hot face behind the steel) */
  const hg=g.createLinearGradient(xa,0,xb,0);hg.addColorStop(0,'rgba(120,60,30,0)');hg.addColorStop(.55,`rgba(140,62,30,${.16+.14*CSB.gasK})`);hg.addColorStop(1,`rgba(170,60,22,${.32+.2*CSB.gasK})`);g.fillStyle=hg;SK.rr(g,xa,y0,TL,2*hw,7);g.fill();
  /* arched-roof panel tubes (thin lines along the hood) */
  g.strokeStyle='rgba(20,24,30,.28)';g.lineWidth=1;for(let o=-hw+5;o<hw-3;o+=4.5){g.beginPath();g.moveTo(xa+3,y+o);g.lineTo(xb-3,y+o);g.stroke()}
  /* section flanges with bolts; the joint lets a thin line of the glowing layer show */
  for(let s2=0;s2<=ns;s2++){const jx=xa+s2*sw;g.fillStyle='#30343a';g.fillRect(jx-2.4,y0-2,4.8,2*hw+4);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(jx-2.4,y0-2,1.2,2*hw+4);
   g.fillStyle='#1b1d21';for(let q=y0+4;q<y1-2;q+=9)SK.circ(g,jx,q,1.1),g.fill();
   if(s2>0&&s2<ns){const ci=csI(jx),d=clamp(CSB.m[ci]/csCap(),0,1),hk=clamp((CSB.tc[ci]-300)/900,0,1)*d;if(hk>.03){g.fillStyle=heat(.15+.5*hk);g.fillRect(jx-.8,y-w/2+3,1.6,w-6);g.fillStyle=rgba('#ff7a1a',.22*hk);g.fillRect(jx-4,y-w/2,8,w)}}}
  /* cooling water: supply and return headers along the south side, a hose to every section */
  g.strokeStyle='#2b6aa3';g.lineWidth=3;g.beginPath();g.moveTo(xa+4,y1+5);g.lineTo(xb-4,y1+5);g.stroke();g.strokeStyle='#4f8fd8';g.lineWidth=1.4;g.beginPath();g.moveTo(xa+4,y1+9);g.lineTo(xb-4,y1+9);g.stroke();
  for(let s2=0;s2<ns;s2++){const hx=xa+(s2+.5)*sw;g.strokeStyle='#2b6aa3';g.lineWidth=1.6;g.beginPath();g.moveTo(hx,y1+5);g.quadraticCurveTo(hx+4,y1,hx,y1-4);g.stroke()}
  /* off-gas flowing back toward the takeoff: soft chevrons along the ridge, coloured by the gas temperature */
  {const off=RM?0:(T*46)%26;for(let x=xb-12-off;x>xa+46;x-=26){const gt=csGasT(x),k=clamp((gt-200)/1000,0,1);g.strokeStyle=rgba(k>.55?'#ffc080':'#e8ddd2',(.18+.3*k)*CSB.gasK);g.lineWidth=1.6;g.beginPath();g.moveTo(x+4,y-6);g.lineTo(x-1,y-1);g.lineTo(x+4,y+4);g.stroke()}}
  /* post-combustion: air fan and manifold along the north side, six injectors into the hood (the CO in the gas burns where they blow in) */
  {const mx0=C.dx+C.dw/2+22,inj=[];for(let i=0;i<6;i++)inj.push(xa+sw*(1.25+i*.92));
   SK.pipe(g,[[mx0,y0-12],[inj[5],y0-12]],5,'#6fa8e8',T,{flow:CSB.gasK>.42?'#e8f4ff':null,speed:30});SK.fan(g,mx0-4,y0-26,9,T,10);
   for(const ix of inj){SK.pipe(g,[[ix,y0-12],[ix,y0+4]],3,'#6fa8e8',T);g.fillStyle='#2a2d33';SK.circ(g,ix,y0+6,3.8);g.fill();const fl=RM?.7:.55+.45*Math.sin(T*13+ix);g.fillStyle=rgba('#ffb040',(.3+.55*fl)*CSB.gasK);SK.circ(g,ix,y0+6,2.4);g.fill()}}
  /* heat haze rising off the hot end */
  if(!RM&&CSB.gasK>.3)SK.parts(5,.5,21,T,(f,a)=>{g.fillStyle=`rgba(255,170,90,${.07*(1-f)*CSB.gasK})`;SK.circ(g,xb-20-a*110,y-6-f*14,6+f*10);g.fill()})}
 /* connecting car: the telescopic end of the conveyor on its own carriage, in through the side opening of the shell */
 {const xa=C.xt,xb=C.xf,wc=w-8;g.fillStyle='#6d6358';g.fillRect(xa-14,y-hw+2,36,2.2);g.fillRect(xa-14,y+hw-4,36,2.2);
  SK.box(g,xa-2,y-wc/2-8,xb-xa+2,wc+16,'#3d434b','#15171a',3);SK.hazardBar(g,xa-2,y-wc/2-8,24,4);SK.hazardBar(g,xa-2,y+wc/2+4,24,4);g.fillStyle='#0f1012';for(const sx of[xa+2,xa+16])for(const sy of[-1,1]){g.fillRect(sx,y+sy*(wc/2+10)-3,8,6)}
  g.fillStyle='#1b1d21';g.fillRect(xa,y-wc/2,xb-xa,wc);csScrap(xa,xb,y,wc-2,3,0);
  g.strokeStyle='#2b6aa3';g.lineWidth=2;g.beginPath();g.moveTo(xa,y-wc/2-3);g.lineTo(xb,y-wc/2-3);g.moveTo(xa,y+wc/2+3);g.lineTo(xb,y+wc/2+3);g.stroke();
  g.fillStyle='#8b939e';g.fillRect(xa-18,y+hw-1,20,3.5);g.fillStyle='#c9ced6';g.fillRect(xa-4,y+hw-.5,8,2.5);
  const tg=clamp(CSB.feed/max(1,beltRate()),0,1);if(tg>.05){g.fillStyle=rgba('#ff8a2a',.35*tg);g.fillRect(xb-18,y-wc/2,18,wc)}}}
 /* off-gas duct from the takeoff box at the tunnel's charging end up to the drop-out box */
 if(inView(C.dx,(C.gy+y)/2,(y-C.gy)/2+40)){const x0=C.dx-C.dw/2,x1=C.dx+C.dw/2,y0=C.gy,y1=y-hw+4;
  g.fillStyle='rgba(0,0,0,.32)';g.fillRect(x0+5,y0+6,C.dw,y1-y0);
  for(let yy=y1-30;yy>y0+20;yy-=76){g.fillStyle='#24272c';g.fillRect(x0-7,yy-4,7,8);g.fillRect(x1,yy-4,7,8)}
  const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#9aa2ac');gr.addColorStop(.45,'#6a7078');gr.addColorStop(1,'#3e434a');g.fillStyle=gr;g.fillRect(x0,y0,C.dw,y1-y0);
  g.fillStyle='rgba(0,0,0,.35)';for(let yy=y1-14;yy>y0;yy-=38)g.fillRect(x0-2,yy,C.dw+4,3);
  {const ym=(y0+y1)/2;g.fillStyle='#3a3f46';g.fillRect(x0-3,ym-9,C.dw+6,18);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;for(let q=-7;q<=7;q+=3.5){g.beginPath();g.moveTo(x0-3,ym+q);g.lineTo(x1+3,ym+q);g.stroke()}}
  if(!RM){g.save();g.beginPath();g.rect(x0+6,y0,C.dw-12,y1-y0);g.clip();g.setLineDash([5,9]);g.lineDashOffset=-T*60;g.strokeStyle=`rgba(210,196,182,${.18+.25*CSB.gasK})`;g.lineWidth=3;g.beginPath();g.moveTo(C.dx,y1);g.lineTo(C.dx,y0);g.stroke();g.setLineDash([]);g.restore()}
  /* takeoff box on the first tunnel section */
  SK.box(g,x0-6,y-hw-10,C.dw+12,22,'#555c65','#15171a',3);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x0-6,y-hw-10,C.dw+12,3)}
 drawCsGas()}
/* gas cleaning above the scrap yard: drop-out box (sparks and coarse dust fall out) → bag filter → induced-draught fan → stack */
function drawCsGas(){if(LOOK&&LK.drawCsGas&&!LKX.drawCsGas)return LK.drawCsGas();const C=CSG;if(!inView(270,150,300))return;const H=OK;
 const obox=(x,y0,w,d,z,top,front,edge)=>{const yt=y0-z*H;g.fillStyle='rgba(0,0,0,.33)';g.fillRect(x+6,y0+6,w,d);g.fillStyle=front;g.fillRect(x,yt+d,w,y0+d-(yt+d));g.fillStyle=top;g.fillRect(x,yt,w,d);g.strokeStyle=edge;g.lineWidth=1;g.strokeRect(x+.5,yt+.5,w-1,y0+d-yt-1);return yt};
 /* drop-out box (refractory-lined settling chamber) with its dust hopper and screw */
 {const x=372,y0=200,w=64,d=62,yt=obox(x,y0,w,d,64,'#7c4a3a','#5a3328','#1d1210');g.strokeStyle='rgba(255,210,180,.18)';for(let q=x+8;q<x+w;q+=10){g.beginPath();g.moveTo(q,yt+3);g.lineTo(q,yt+d-3);g.stroke()}
  g.fillStyle='#3a2a24';g.beginPath();g.moveTo(x+12,y0+d-6);g.lineTo(x+w-12,y0+d-6);g.lineTo(x+w/2+5,y0+d+6);g.lineTo(x+w/2-5,y0+d+6);g.closePath();g.fill();
  SK.box(g,x+w+4,y0+d-14,18,16,'#4a5058','#15171a',2);SK.line(g,x+w/2,y0+d+3,x+w+8,y0+d-6,'#8b939e',3)}
 /* duct from the drop-out box into the bag filter */
 SK.pipe(g,[[372,186],[340,186]],16,'#6a7078',T,{flow:'rgba(220,210,200,.6)',speed:26,cap:'butt'});
 /* bag filter: eight compartments with rows of pulse-jet blowpipes on the roof, dust hoppers under */
 {const x=170,y0=140,w=170,d=94,yt=obox(x,y0,w,d,82,'#8b939e','#5b636d','#24272c');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const cx=x+6+i*40,cy=yt+6+j*42;g.fillStyle='#7a828c';g.fillRect(cx,cy,36,38);g.strokeStyle='rgba(0,0,0,.25)';g.strokeRect(cx+.5,cy+.5,35,37);
   for(let r=0;r<5;r++){g.fillStyle='#5b636d';g.fillRect(cx+3,cy+4+r*7,30,2);const on=!RM&&((floor(T*1.6)+i*2+j)%8===0)&&r===floor((T*8)%5);g.fillStyle=on?'#ffd23f':'#2f6fb0';g.fillRect(cx+31,cy+3+r*7,4,4)}}
  g.fillStyle='#3e434a';for(let i=0;i<4;i++){const hx=x+12+i*40;g.beginPath();g.moveTo(hx,y0+d-8);g.lineTo(hx+28,y0+d-8);g.lineTo(hx+18,y0+d+2);g.lineTo(hx+10,y0+d+2);g.closePath();g.fill()}
  SK.hazardBar(g,x,y0+d-12,w,3)}
 /* induced-draught fan (spiral casing + motor) and the stack */
 SK.pipe(g,[[170,214],[146,214]],12,'#6a7078',T,{flow:'rgba(230,230,230,.5)',speed:30,cap:'butt'});
 {const fx=128,fy=212;SK.shadow(g,fx+4,fy+6,22,16,.3);g.fillStyle='#4a5058';SK.circ(g,fx,fy,18);g.fill();g.strokeStyle='#15171a';g.lineWidth=1.5;SK.circ(g,fx,fy,18);g.stroke();SK.fan(g,fx,fy,12,T,14);SK.box(g,fx-10,fy+16,20,12,'#2f6fb0','#15171a',2)}
 SK.pipe(g,[[112,206],[100,206],[100,196]],10,'#6a7078',T);
 {const sx=88,sy=196;SK.shadow(g,sx+14,sy+8,22,12,.3);SK2.cyl(g,sx,sy,14,0,215,'#6b7079','#b3bac3',44);SK2.cap(g,sx,sy-215*H,14,'#4a4f56');g.fillStyle='#15171a';SK.circ(g,sx,sy-215*H,9);g.fill();
  g.fillStyle='#d24b3a';g.fillRect(sx-14,sy-200*H,28,3);g.fillStyle='#f4f1ea';g.fillRect(sx-14,sy-194*H,28,3);
  if(!RM){const pk=.35+.65*clamp(CSB.gasK||0,0,1);/* (19.12) the stack's plume follows the off-gas load */SK.parts(7,.35,31,T,(f,a)=>{g.fillStyle=`rgba(220,224,230,${.16*pk*(1-f)})`;SK.circ(g,sx+f*36+(a-.5)*8,sy-215*H-f*50,6+f*16);g.fill()})}}}
/* slag door → slag chute → slag pit (Consteel: foaming slag runs over the door sill all the time the furnace melts) */
function drawCsSlag(){if(LOOK&&LK.drawCsSlag&&!LKX.drawCsSlag)return LK.drawCsSlag();const x=POS.F.x,yd=POS.F.y+94,p=SLAGP,k=CSB.slk||0,f=clamp(S.pot/potMax(),0,1);if(!inView(x,(yd+p.y)/2,140))return;
 const px0=p.x-p.w/2,py0=p.y-p.h/2;
 /* the pit: concrete walls, slag heap growing toward the full mark, fresh slag glowing where it lands */
 g.fillStyle='rgba(0,0,0,.35)';SK.rr(g,px0+4,py0+6,p.w,p.h,6);g.fill();SK.box(g,px0,py0,p.w,p.h,'#5a5650','#1d1b19',6);g.fillStyle='#211e1b';SK.rr(g,px0+6,py0+6,p.w-12,p.h-12,4);g.fill();
 g.save();SK.rr(g,px0+6,py0+6,p.w-12,p.h-12,4);g.clip();
 /* the heap: a mound that grows toward the full mark; cooled lumps grey-black, the fresh tongue on top still glowing */
 {const hr=min(1,.3+f),mx=p.x,my=py0+20+18*f;const mg=g.createRadialGradient(mx,my,2,mx,my,(p.w-12)*.6*hr);mg.addColorStop(0,'#4a4540');mg.addColorStop(.7,'#2e2b28');mg.addColorStop(1,'rgba(33,30,27,0)');g.fillStyle=mg;SK.ell(g,mx,my,(p.w-14)*.55*hr,(p.h-14)*.6*hr);g.fill();
  const n=floor(10+60*f);for(let i=0;i<n;i++){const a=hsh(i*1.3)*TAU,r=Math.sqrt(hsh(i*4.1))*hr,hx=mx+Math.cos(a)*(p.w-16)*.5*r,hy=my+Math.sin(a)*(p.h-16)*.55*r;drawSlag(hx,hy,2.6+hsh(i*2.9)*3,i)}
  if(k>.05){/* fresh slag spreading from where the chute pours in */for(let i=0;i<9;i++){const a=hsh(i*5.3),b=hsh(i*7.1),r=4+a*5;g.fillStyle=heat(.42+.35*b*k);SK.ell(g,p.x+(a-.5)*26,py0+14+b*14*(.5+f),r,r*.7,a*3);g.fill()}
   const gr=g.createRadialGradient(p.x,py0+16,0,p.x,py0+16,30);gr.addColorStop(0,rgba('#ffb030',.7*k));gr.addColorStop(.5,rgba('#ff6a00',.35*k));gr.addColorStop(1,'rgba(160,40,10,0)');g.fillStyle=gr;SK.circ(g,p.x,py0+16,30);g.fill()}}
 g.restore();
 if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=3;SK.rr(g,px0-4,py0-4,p.w+8,p.h+8,8);g.stroke()}
 g.fillStyle='#f5c518';g.fillRect(px0,py0-3,p.w,3);
 /* chute from the door sill down into the pit */
 const c0=yd+2,c1=py0+10;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-11,c0+2,26,c1-c0);g.fillStyle='#4a4440';g.fillRect(x-12,c0,24,c1-c0);g.fillStyle='#2a2522';g.fillRect(x-9,c0,18,c1-c0);
 /* the flowing tongue: a hot core, crust plates riding on it, sparks and fume */
 if(k>.02){const wv=yy=>RM?0:Math.sin(yy*.05+T*1.3)*.8,ww=yy=>(6.2+.8*Math.sin(yy*.13+T*1.7))*(.6+.4*k);
  const edge=dx=>{g.beginPath();g.moveTo(x+wv(c0)-ww(c0)*dx,c0);for(let yy=c0;yy<=c1+6;yy+=3)g.lineTo(x+wv(yy)-ww(yy)*dx,yy);for(let yy=c1+6;yy>=c0;yy-=3)g.lineTo(x+wv(yy)+ww(yy)*dx,yy);g.closePath()};
  /* dark skin at the edges, hot foamy core in the middle */
  edge(1);g.fillStyle=rgba('#7a2a10',.95*k);g.fill();edge(.68);const gr=g.createLinearGradient(0,c0,0,c1);gr.addColorStop(0,rgba('#ffe0a0',.95*k));gr.addColorStop(.35,rgba('#ffa040',.92*k));gr.addColorStop(1,rgba('#e0601a',.9*k));g.fillStyle=gr;g.fill();
  /* crust flakes and foam bubbles riding down with the flow */
  const sp=RM?0:T*22;for(let i=0;i<16;i++){const L=c1-c0+6,yy=c0+((i*7.3+sp)%L),a=hsh(i*3.3+floor((i*7.3+sp)/L));g.fillStyle=a>.55?rgba('#5a2614',.6*k):rgba('#fff0c0',.5*k);SK.ell(g,x+wv(yy)+(a-.5)*ww(yy)*1.1,yy,1.2+a*1.8,.8+a*.8,a*3);g.fill()}
  if(!RM){SK.parts(8,1.3,41,T,(ff,a,b)=>{g.strokeStyle=`rgba(255,${200+40*a|0},120,${(1-ff)*k})`;g.lineWidth=1.2;const sx=x+(a-.5)*10+(a-.5)*30*ff,sy=c0+6+b*(c1-c0)-ff*18+ff*ff*24;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-(a-.5)*4,sy-3);g.stroke()});
   SK.parts(6,.4,43,T,(ff,a)=>{g.fillStyle=`rgba(170,160,150,${.2*(1-ff)*k})`;SK.circ(g,x+10+ff*30+(a-.5)*10,c0+10-ff*40,5+ff*12);g.fill()})}}
 /* front loader that clears the pit (the slag carrier upgrade) */
 if(F.SB){const sy=POS.slagp,kk=F.SB.t/6,q=kk<.4?{x:lerp(sy.x,p.x-70,ease(kk/.4)),y:lerp(sy.y,p.y+4,ease(kk/.4))}:kk<.6?{x:p.x-70,y:p.y+4}:{x:lerp(p.x-70,sy.x,ease((kk-.6)/.4)),y:lerp(p.y+4,sy.y,ease((kk-.6)/.4))};
  const dir=kk<.6?1:-1,lf=kk>.4&&kk<.6?Math.sin(PI*(kk-.4)/.2):0;g.save();g.translate(q.x,q.y);g.scale(dir,1);
  SK.shadow(g,3,5,26,16,.3);g.fillStyle='#16181c';for(const[a,b]of[[-14,-13],[-14,9],[10,-13],[10,9]])g.fillRect(a-5,b,10,5);SK.box(g,-20,-11,30,22,'#e0b020','#5a4510',4);SK.box(g,-16,-8,12,16,'#2b3038','#111',2);
  g.fillStyle='rgba(159,208,255,.6)';g.fillRect(-14,-6,8,5);g.fillStyle='#6b6f76';g.fillRect(10,-3,8,6);SK.box(g,18,-14,10,28,'#8a7a40','#3a2a10',2);
  if(kk>.5){for(let i=0;i<5;i++)SK.chunk(g,22,-8+i*4,2.4,hsh(i),i%2?'#5a524a':'#3a3632')}g.restore()}}
/* temperature-measuring robot: arm on a pedestal by the slag door, probe magazine and bin for burnt probes */
const TRK={park:[[850,698],-2.2],fetch:[[896,702],-.4],mount:[[896,702],-.4],go:[[828,706],-2.55],in:[[816,700],-2.55],out:[[828,706],-2.55],eject:[[898,750],.6],home:[[850,698],-2.2]};
function tRobPose(){const st=TROB.st,nx=TROBN[st],a=TRK[st],b=st==='park'?TRK.park:TRK[nx],d=TROBD[st]||1,k=st==='park'||st==='mount'?0:ease(clamp(TROB.t/d,0,1));
 const from=st==='in'?TRK.go:a,to=st==='in'?TRK.in:b,kk=st==='in'?(TROB.t<d*.25?ease(TROB.t/(d*.25)):TROB.t>d*.8?1-ease((TROB.t-d*.8)/(d*.2)):1):k;
 const A=st==='in'?from:a,B=st==='in'?to:b;return{x:lerp(A[0][0],B[0][0],kk),y:lerp(A[0][1],B[0][1],kk),a:lerp(A[1],B[1],kk),ext:st==='in'?kk:0,probe:st==='mount'?TROB.t/TROBD.mount:['go','in','out','eject'].indexOf(st)>=0?1:0,burnt:st==='out'||st==='eject'}}
function drawTRob(){if(LOOK&&LK.drawTRob&&!LKX.drawTRob)return LK.drawTRob();if(!CS())return;const b=TROBP;if(!inView(b.x,b.y,90))return;const p=tRobPose();
 /* probe magazine (cardboard tubes) and bin */
 SK.box(g,884,688,26,22,'#3b4048','#15171a',3);for(let i=0;i<4;i++){g.fillStyle='#c9a36a';g.fillRect(887+i*5.6,692,4,14);g.fillStyle='#6b4a2a';g.fillRect(887+i*5.6,692,4,2)}
 SK.box(g,886,740,24,20,'#4a4440','#15171a',3);g.fillStyle='#211e1b';g.fillRect(889,743,18,14);for(let i=0;i<3;i++)SK.chunk(g,893+i*5,750,2.4,i*.4,'#3a2a20');
 /* pedestal + two-link arm (simple inverse kinematics) + lance with the probe */
 SK.shadow(g,b.x+3,b.y+5,20,14,.35);g.fillStyle='#3a3f46';SK.circ(g,b.x,b.y,16);g.fill();SK.hazardBar(g,b.x-16,b.y+10,32,4);g.fillStyle='#e8762a';SK.circ(g,b.x,b.y,11);g.fill();
 const L1=30,L2=28,dx=p.x-b.x,dy=p.y-b.y,dd=clamp(hyp(dx,dy),4,L1+L2-1),ba=Math.atan2(dy,dx),ca=Math.acos(clamp((L1*L1+dd*dd-L2*L2)/(2*L1*dd),-1,1)),ea=ba+ca,ex=b.x+Math.cos(ea)*L1,ey=b.y+Math.sin(ea)*L1;
 g.lineCap='round';g.strokeStyle='#c4581c';g.lineWidth=9;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(ex,ey);g.stroke();g.strokeStyle='#e8762a';g.lineWidth=7;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(ex,ey);g.lineTo(p.x,p.y);g.stroke();
 g.fillStyle='#2a2d33';SK.circ(g,ex,ey,4.5);g.fill();SK.circ(g,b.x,b.y,5);g.fill();
 const la=p.a,ll=34+p.ext*30,tx=p.x+Math.cos(la)*ll,ty=p.y+Math.sin(la)*ll;g.strokeStyle='#8b939e';g.lineWidth=3.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(tx,ty);g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y-1);g.lineTo(tx,ty-1);g.stroke();
 if(p.probe>0){const pl=9*min(1,p.probe);g.strokeStyle=p.burnt?'#3a2416':'#c9a36a';g.lineWidth=4.5;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+Math.cos(la)*pl,ty+Math.sin(la)*pl);g.stroke()}
 g.lineCap='butt';g.fillStyle='#2a2d33';SK.circ(g,p.x,p.y,4);g.fill();
 if(TROB.st==='in'&&TROB.t>TROBD.in*.2&&TROB.t<TROBD.in*.8){g.fillStyle=rgba('#ffb030',.5);SK.circ(g,POS.F.x+4,POS.F.y+92,7);g.fill()}
 /* the reading over the robot while it is fresh */
 if(TROB.show>0&&TROB.n>0){const s=TROB.val+' °C',a=clamp(TROB.show/.6,0,1);ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(s).width+12;LBL.push({k:'trob',x:b.x+18,y:b.y-56,w,h:17,pr:0,ax:b.x,f:(lx,ly)=>{ctx.globalAlpha=a;ctx.fillStyle='rgba(14,17,23,.92)';rr(lx,ly,w,17,8);ctx.fill();ctx.strokeStyle=rgba(C.moltenhi,.8);ctx.lineWidth=1.2;rr(lx+.5,ly+.5,w-1,16,8);ctx.stroke();txt(s,lx+w/2,ly+9,11,C.moltenhi,800);ctx.globalAlpha=1}})}}
/* ---------- Phase 4: the hydrogen DRI plant (era 6 on) and the electric smelting furnace (era 7) ---------- */
const DRIC=['#5f646c','#6d727a','#555a61','#787d84'];
/* DRI pellets riding a belt (local frame of SK.belt): k = how busy the belt is */
const driItems=(k,hot)=>(g2,L,w2,tt)=>{if(k<.02)return;const nn=max(5,floor(L/11));for(let i=0;i<nn;i++){if(hsh(i*3.7)>k+.15)continue;const p=((RM?i/nn:tt*.12*(.5+k)*140/L+i/nn)%1)*L;g2.fillStyle=hot&&i%3===0?'#a5552c':DRIC[i%4];SK.circ(g2,p,(hsh(i)-.5)*w2*.55,2.3);g2.fill()}};
function belts(path,w,k,hot,o){for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];SK.belt(g,a[0],a[1],b[0],b[1],w,T,Object.assign({speed:12+40*k,items:driItems(k,hot)},o||{}))}}
function drawDRI(){if(LOOK&&LK.drawDRI&&!LKX.drawDRI)return LK.drawDRI();if(FUT()&&futDRI())return;if(!B_('h2')||mbSt('dri')==='gone')return;const P_=P4G,D=S.dri,on=DRI.rate>.01,run=DRI.heat,hr=DRI.h2run;
 /* pellet yard: the train on the siding tips its wagons, the pile grows with the stock */
 if(inView(-1430,400,240)){const y=P_.rail,cyc=DRI.trainT%10,full=D.pel>=pelCap()-1,w=full?-1:floor(cyc/2.2),tipK=full?0:Math.sin(PI*clamp((cyc%2.2)/1.8,0,1));
  for(let i=0;i<4;i++){const x=-1560+i*84,tip=i===w?tipK:0,empty=i<w&&!full;g.save();g.translate(x,y-tip*12);SK.box(g,-36,-14,72,28,'#5a4a42','#241a16',3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-32,-10,64,20);
   if(!empty&&tip<.9)for(let q=0;q<10;q++){g.fillStyle=q%3?'#8a4a3a':'#6b3d33';SK.circ(g,-27+(q%5)*13,-5+floor(q/5)*10-tip*4,4);g.fill()}g.restore();
   if(tip>.2){SK.parts(8,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#8a4a3a':'#6b3d33';SK.circ(g,x+(a-.5)*40,lerp(y+16,P_.pile.y-20,ff),3);g.fill()})}}
  SK.box(g,-1290,y-16,60,32,'#2f7a68','#173d34',5);g.fillStyle='#1d2026';g.fillRect(-1262,y-12,26,24);g.fillStyle='#9fd0ff';g.fillRect(-1258,y-8,18,7);
  /* the pellet pile: a mound that grows with the stock, pellets on its surface */
  {const k=clamp(D.pel/pelCap(),0,1),p=P_.pile,rx=26+110*Math.sqrt(k),ry=rx*.62;if(k>.01){SK.shadow(g,p.x+5,p.y+7,rx,ry,.3);const gr=g.createRadialGradient(p.x-rx*.3,p.y-ry*.4,2,p.x,p.y,rx);gr.addColorStop(0,'#9a5644');gr.addColorStop(.7,'#743f32');gr.addColorStop(1,'#4e2b23');g.fillStyle=gr;SK.ell(g,p.x,p.y,rx,ry);g.fill();
   const n=floor(40+120*k);for(let i=0;i<n;i++){const a=hsh(i*1.3)*TAU,r=Math.sqrt(hsh(i*2.7))*.92;g.fillStyle=i%3?'#a05a46':'#5e342a';SK.circ(g,p.x+Math.cos(a)*r*rx,p.y+Math.sin(a)*r*ry,2.6);g.fill()}}}
  /* hopper + inclined belt to the shaft top */
  SK.box(g,-1306,388,34,34,'#3b4048','#15171a',4);const bk=clamp(DRI.rate/max(.01,shaftCap()),0,1);
  SK.belt(g,P_.belt[0][0],P_.belt[0][1],P_.belt[1][0],P_.belt[1][1],12,T,{trestle:true,speed:12+40*bk,items:(g2,L,w2,tt)=>{if(bk<.02)return;const nn=floor(L/12);for(let i=0;i<nn;i++){const q=((RM?i/nn:tt*.1*(.5+bk)*140/L+i/nn)%1)*L;g2.fillStyle=i%2?'#8a4a3a':'#6b3d33';SK.circ(g2,q,(hsh(i)-.5)*w2*.5,2.4);g2.fill()}}})}
 /* electrolyser hall: rows of stacks on busbars; a stack hums (green lamp) while hydrogen is made */
 const h=P_.hall;if(inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,240)){const W2=h.x1-h.x0,H2=h.y1-h.y0;SK.shadow(g,(h.x0+h.x1)/2+6,(h.y0+h.y1)/2+8,W2*.52,H2*.55,.3);
  SK.box(g,h.x0,h.y0,W2,H2,'#2e333b','#14171c',8);g.strokeStyle='rgba(122,215,194,.35)';g.lineWidth=2;SK.rr(g,h.x0+6,h.y0+6,W2-12,H2-12,6);g.stroke();
  const n=min(27,4+lv('elyz'));
  for(let r=0;r<3;r++){const y=h.y0+34+r*58;g.fillStyle='#b8733a';g.fillRect(h.x0+16,y+26,W2-32,4);/* busbar */
   for(let c=0;c<9;c++){const i=r*9+c,x=h.x0+22+c*34;if(i>=n){g.strokeStyle='rgba(244,241,234,.12)';g.setLineDash([3,3]);g.strokeRect(x,y,24,22);g.setLineDash([]);continue}
    SK.box(g,x,y,24,22,'#4a5563','#1b1f25',3);g.fillStyle='#6f7d8e';for(let k=0;k<4;k++)g.fillRect(x+3,y+3+k*5,18,2);
    const lamp=hr>.05&&(RM||hsh(i+floor(T*2))>.15);g.fillStyle=lamp?'#5fd38d':'#2a3a30';SK.circ(g,x+20,y+19,2.2);g.fill()}}}
 /* H₂ pipes: hall → tanks → shaft furnace (flow when the shaft draws) */
 const hk=clamp(DRI.rate/max(.01,shaftCap()),0,1);
 SK.pipe(g,[[h.x1,140],[-1208,140],[-1208,236],[-1150,236],[-990,236]],5,'#cfd8e3',T,{flow:hr>.05?'#9fd8ff':null,speed:24});
 if(inView(-1170,170,120)){const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1);for(const t of P_.tank.slice(0,nTank())){SK.shadow(g,t.x+4,t.y+6,t.r+2,t.r*.8,.3);
   const gr=g.createRadialGradient(t.x-t.r*.35,t.y-t.r*.4,2,t.x,t.y,t.r);gr.addColorStop(0,'#f4f6f8');gr.addColorStop(.6,'#c3cad3');gr.addColorStop(1,'#7d8590');g.fillStyle=gr;SK.circ(g,t.x,t.y,t.r);g.fill();
   g.strokeStyle='#9fd8ff';g.lineWidth=3;g.beginPath();g.arc(t.x,t.y,t.r+4,-PI/2,-PI/2+TAU*fk);g.stroke();g.fillStyle='rgba(20,24,30,.55)';g.font=`800 9px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('H₂',t.x,t.y)}
  if(lv('h2st')>=3){const c=P_.cav;g.save();g.setLineDash([6,5]);g.strokeStyle='rgba(159,216,255,.55)';g.lineWidth=2;SK.rr(g,c.x,c.y,c.w,c.h,14);g.stroke();g.restore();
   g.fillStyle='#15171c';g.beginPath();g.ellipse(c.x+c.w-16,c.y+c.h/2,10,12,0,0,TAU);g.fill();g.fillStyle='rgba(159,216,255,'+(.25+.5*fk)+')';g.fillRect(c.x+10,c.y+c.h/2-3,(c.w-40)*fk,6)}}
 /* the shaft furnace: round shell, bustle ring for the hot reducing gas, charging hopper on top; the core glows while it runs */
 const s=P_.shaft;if(inView(s.x,s.y,140)){const z=36;SK.shadow(g,s.x+8,s.y+10,s.R+10,s.R*.8,.35);SK2.cyl(g,s.x,s.y,s.R,0,z,'#4e535b','#8b939e',12);
  const ty=s.y-z*OK;SK2.cap(g,s.x,ty,s.R,'#5b636d');g.strokeStyle='#b8733a';g.lineWidth=4;SK.circ(g,s.x,ty,s.R-6);g.stroke();/* bustle ring */
  const hot=run;const gr=g.createRadialGradient(s.x,ty,4,s.x,ty,s.R-10);gr.addColorStop(0,heat(.35+.5*hot));gr.addColorStop(.7,heat(.15+.35*hot));gr.addColorStop(1,'#3a3f46');g.fillStyle=gr;SK.circ(g,s.x,ty,s.R-11);g.fill();
  SK.box(g,s.x-16,ty-16,32,32,'#3b4048','#15171a',4);for(let q=0;q<6;q++){g.fillStyle=q%2?'#8a4a3a':'#6b3d33';SK.circ(g,s.x-8+(q%3)*8,ty-4+floor(q/3)*8,3);g.fill()}
  /* top gas → scrubber → stack */SK.pipe(g,[[s.x+30,ty-24],[P_.stack.x-12,P_.stack.y+18]],6,'#7a8088',T)}
 const st=P_.stack;if(inView(st.x,st.y-60,120)){SK2.cyl(g,st.x,st.y,13,0,96,'#6b7079','#c9ced6',30);SK2.cap(g,st.x,st.y-96*OK,13,'#3a3f46');
  /* water vapour, not smoke: white puffs that drift and fade */
  const sk=on?1:.15,top=st.y-96*OK;if(RM){g.fillStyle=`rgba(244,248,252,${.25*sk})`;SK.circ(g,st.x+10,top-26,16);g.fill()}else SK.parts(9,.45,77,T,(f,a,b)=>{g.fillStyle=`rgba(244,248,252,${(1-f)*.42*sk})`;SK.circ(g,st.x+f*36+(a-.5)*10,top-8-f*70,7+f*20);g.fill()})}
 /* the shaft's DRI outlet → hot DRI bin */
 const b=P_.bin;if(inView(b.x,b.y,100)){SK.pipe(g,[[s.x-30,s.y+30],[b.x+20,b.y-18]],8,'#5b616a',T,{flow:on?'#a5552c':null,speed:18});
  SK2.cyl(g,b.x,b.y,b.r,0,40,'#4e535b','#8b939e',14);const fk=clamp(D.bin/binCap(),0,1);SK2.cap(g,b.x,b.y-40*OK,b.r,mix('#5b636d','#a5552c',fk*.6));
  g.strokeStyle='#e0a050';g.lineWidth=3;g.beginPath();g.arc(b.x,b.y-40*OK,b.r+4,-PI/2,-PI/2+TAU*fk);g.stroke()}
 /* era 6: the DRI gallery runs in the gaps between the old plots to the charging conveyor; era 7: down to the ESF bins */
 if(era()===6){const k=clamp(DRI.beltOut/max(.01,driBelt()),0,1);belts(P_.gal,12,k,true,{trestle:true})}
 else if(B_('esf')){const k=era()===7?clamp(ESF.rate/max(.01,esfRate()),0,1):0;belts(P_.feed,12,k,true,{trestle:true})}
 /* Phase 5: H₂ down to the plasma reactor and its condensed water back (once the reactor stands) */
 if(B_('pls')&&mbSt('pls')!=='gone'){const on9=era()===9&&PLS.rate>.01,c=P_.cav;SK.pipe(g,[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],5,'#cfd8e3',T,{flow:on9?'#9fd8ff':null,speed:26});
  SK.pipe(g,[[-1607,1580],[-1607,284],[-1596,284],[-1596,240],[P_.hall.x0,240]],4,'#4f8fd8',T,{flow:on9?'#bfe3ff':null,speed:22})}
 if(mbOn('dri')){const h=P_.hall;mbVeil(h.x0-10,h.y0-14,-790,P_.yard.y1+8,-1180,330)}}
function drawESF(){if(LOOK&&LK.drawESF&&!LKX.drawESF)return LK.drawESF();if(!B_('esf')||mbSt('esf')==='gone')return;const E=ESFG,run=era()===7?ESF.heat:0,on=era()===7&&ESF.rate>.01,cx=(E.x0+E.x1)/2;if(!inView(cx-60,E.cy,340))return;
 /* transformers south of the furnace, busbars up to the electrodes */
 const T6=6,ex=i=>E.x0+(i+.5)*(E.x1-E.x0)/T6;
 for(let i=0;i<3;i++){const x=E.trafo.x0+20+i*((E.trafo.x1-E.trafo.x0-40)/2);SK.box(g,x-30,E.trafo.y,60,E.trafo.h,'#8a8a84','rgba(0,0,0,.45)',4);for(let k=0;k<6;k++){g.fillStyle=k%2?'#5c5c56':'#a3a39c';g.fillRect(x-30+k*10.5,E.trafo.y+E.trafo.h-6,6,8)}
  g.save();g.translate(x,E.trafo.y+12);g.fillStyle='#f5c518';g.beginPath();g.moveTo(0,-6);g.lineTo(5,4);g.lineTo(-5,4);g.closePath();g.fill();g.restore()}
 g.strokeStyle='#b8733a';g.lineWidth=3;for(let i=0;i<T6;i++){g.beginPath();g.moveTo(ex(i),E.y1-6);g.lineTo(ex(i),E.trafo.y);g.stroke()}
 /* the furnace: a long rectangular shell, refractory rim, roof panels; six electrodes in a row along the centre line */
 SK.shadow(g,cx+8,E.cy+10,(E.x1-E.x0)*.52,(E.y1-E.y0)*.62,.35);SK.box(g,E.x0,E.y0,E.x1-E.x0,E.y1-E.y0,'#4e535b','#15171a',14);
 /* (19.12) the closed roof: water-cooled panels with a dull heat tint, not a uniform orange slab – the heat shows at the electrode ports */
 g.fillStyle=run>.05?mix('#3a3f46','#7a2a12',.4*run):'#3a3f46';SK.rr(g,E.x0+8,E.y0+8,E.x1-E.x0-16,E.y1-E.y0-16,10);g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.2;for(let i=1;i<T6;i++){const x=(ex(i-1)+ex(i))/2;g.beginPath();g.moveTo(x,E.y0+8);g.lineTo(x,E.y1-8);g.stroke()}
 for(let i=0;i<T6;i++){const x=ex(i),y=E.cy;if(on&&run>0){const fl=RM?.8:.6+.4*Math.abs(Math.sin(T*15+i*1.7));const gr=g.createRadialGradient(x,y,0,x,y,26);gr.addColorStop(0,`rgba(255,220,150,${.75*run*fl})`);gr.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gr;SK.circ(g,x,y,26);g.fill()}
  g.fillStyle='#2a2d33';SK.circ(g,x,y,15);g.fill();const gr2=g.createRadialGradient(x-4,y-4,1,x,y,12);gr2.addColorStop(0,'#c9ced6');gr2.addColorStop(1,'#5b616a');g.fillStyle=gr2;SK.circ(g,x,y,12);g.fill();
  g.strokeStyle='#c27a3e';g.lineWidth=2;SK.circ(g,x,y,15);g.stroke()}
 /* DRI bins above the furnace with feed chutes */
 for(const x of E.bins){SK.line(g,x,E.binY+14,x,E.y0+10,'#5b616a',5);SK2.cyl(g,x,E.binY,20,0,30,'#4e535b','#8b939e',12);SK2.cap(g,x,E.binY-30*OK,20,mix('#5b636d','#a5552c',clamp(S.dri.bin/binCap(),0,1)*.6))}
 /* slag end (west): a runner into the slag pot; it flows all the time while the furnace runs */
 const sp=E.slag;SK.box(g,sp.x+24,E.cy-6,E.x0-sp.x-24,12,'#3a3530','#15171a',3);SK.ladle(g,sp.x,sp.y,22,T,{fill:on?.6:.2,eye:false});
 if(on){g.strokeStyle=rgba('#ffb030',.85);g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(E.x0,E.cy);g.lineTo(sp.x+10,sp.y-6);g.stroke();g.lineCap='butt'}
 /* hot-metal end (east): the taphole and the runner up to the torpedo car on track A */
 SK.box(g,E.x1-4,E.cy-34,22,40,'#3a3530','#15171a',3);
 if(mbOn('esf'))mbVeil(E.slag.x-30,E.binY-36,E.x1+30,E.trafo.y+E.trafo.h+8,cx,E.cy)}
/* glow pass: shaft core, ESF arcs, slag and iron runners */
function glowP4(){if(B_('h2')&&DRI.rate>.01){const s=P4G.shaft;glowC(s.x,s.y-36*OK,s.R+20,C.molten,.12*DRI.heat)}
 if(B_('esf')&&era()===7&&ESF.rate>.01){const E=ESFG;for(let i=0;i<6;i++){const x=E.x0+(i+.5)*(E.x1-E.x0)/6;glowC(x,E.cy,46,C.arc,.12*ESF.heat)}glowC(E.slag.x,E.slag.y,50,C.molten,.2)}}
/* ---------- Phase 5 drawing (eras 8–10) ---------- */
/* a plant laid down where it stands: a grey veil over it and a stencil (the floor stays) */
function mbVeil(x0,y0,x1,y1,cx,cy){if(FUT()&&futVeil(x0,y0,x1,y1,cx,cy))return;g.fillStyle='rgba(28,31,37,.62)';SK.rr(g,x0,y0,x1-x0,y1-y0,12);g.fill();txt(t_('LAGT NED'),cx,cy,12,'rgba(244,241,234,.5)',800,'center',3);LOBS.push({x:cx-50,y:cy-10,w:100,h:20})}
/* the induction holding furnace (eras 8–9) / induction furnace (era 10): a round crucible in a yoke frame with the copper coil
   showing at the joints, a tilting frame, the pouring spout toward the ladle car and the launder / plate feeder from the west */
function drawIndF(){if(LOOK&&LK.drawIndF&&!LKX.drawIndF)return LK.drawIndF();if(FUT()&&futIndF())return;const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),hot=clamp(.25+.75*fk,0,1),R=56,z=30;
 /* launder (liquid steel) or vibrating feeder (plates) from the transfer line's end into the furnace */
 {const ax=694,ay=688,bx=x-58,by=y-26,flow=ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring);
  g.save();g.translate(ax,ay);const a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);g.rotate(a);SK.box(g,-4,-11,L+8,22,'#4a4f56','#1b1e22',4);
  if(ind){g.fillStyle='#24272c';g.fillRect(0,-7,L,14);const n=floor(L/12),sh=RM?0:(T*40)%12;for(let i=0;i<n;i++){if(S.hm<1||hsh(i*1.7)>clamp(S.hm/hmCap()*3,0,1))continue;g.fillStyle=i%2?'#aab2bc':'#8d959f';g.fillRect((i*12+(flow?sh:0))%L,-5,9,10)}}
  else{g.fillStyle='#2a1d17';g.fillRect(0,-7,L,14);if(flow){const gr=g.createLinearGradient(0,0,L,0);gr.addColorStop(0,'#ffb030');gr.addColorStop(1,'#ff7a1a');g.fillStyle=gr;g.fillRect(0,-4.5,L,9)}}
  g.restore()}
 g.save();g.translate(x,y);g.rotate(F.tilt*.25);
 SK.shadow(g,8,12,R+26,R*.8,.35);
 /* tilting frame (yoke) with hydraulic cylinders */
 SK.box(g,-R-18,-R-14,2*R+36,2*R+28,'#3a3f47','#15171a',8);g.fillStyle='#2a2d33';g.fillRect(-R-26,-12,10,24);g.fillRect(R+16,-12,10,24);g.fillStyle='#8b939e';g.fillRect(-R-24,-4,6,8);g.fillRect(R+18,-4,6,8);
 /* the crucible: steel shell with the copper coil between the yokes */
 SK2.cyl(g,0,0,R,0,z,'#5b616a','#9aa2ac',0);
 g.lineWidth=3;for(let k=0;k<4;k++){const zz=5+k*7;g.strokeStyle=ind&&F.arc>0?mix('#c77d3a','#ffcf8a',(RM?.5:.4+.4*Math.sin(T*9+k))*F.arc):'#b8733a';g.beginPath();g.ellipse(0,-zz*OK,R+1,R*.32,0,.15,PI-.15);g.stroke()}
 for(const a of[0,PI/2,PI,PI*1.5]){const cx=Math.cos(a)*R*.98,cy=Math.sin(a)*R*.32-15*OK;SK.box(g,cx-5,cy-12,10,22,'#2b2f36','#121316',2)}/* the yokes */
 const ty=-z*OK;SK2.cap(g,0,ty,R,'#5d636c');
 /* the induction coil shows as a copper ring round the crucible (it glows a little while it heats) */
 g.save();g.setLineDash([4,3]);g.lineWidth=5;g.strokeStyle=ind&&F.arc>0?mix('#c77d3a','#ffcf8a',.35*F.arc):'#c77d3a';SK.circ(g,0,ty,R-3);g.stroke();g.restore();
 g.fillStyle='#7a5a48';SK.circ(g,0,ty,R-9);g.fill();/* refractory rim */
 const gr=g.createRadialGradient(-10,ty-8,4,0,ty,R-14);gr.addColorStop(0,heat(.45+.5*hot));gr.addColorStop(.7,heat(.25+.45*hot));gr.addColorStop(1,heat(.1+.2*hot));g.fillStyle=fk>.02?gr:'#3a2a24';SK.circ(g,0,ty,R-14);g.fill();
 /* plates sinking into the bath while they melt (era 10) */
 if(ind&&F.solid>.5){const n=min(9,1+floor(F.solid/fcap()*14));for(let i=0;i<n;i++){const a=i*2.1+.4,r=(R-24)*Math.sqrt(hsh(i*3.1));g.save();g.translate(Math.cos(a)*r,ty+Math.sin(a)*r*.8);g.rotate(a);g.fillStyle=mix('#8d959f','#ff9a3d',.35);g.fillRect(-9,-3,18,6);g.restore()}}
 /* pouring spout toward the ladle car (east) */
 g.fillStyle='#4a4f56';g.beginPath();g.moveTo(R-6,ty-10);g.lineTo(R+22,ty-4);g.lineTo(R+22,ty+4);g.lineTo(R-6,ty+10);g.closePath();g.fill();g.fillStyle=fk>.02?heat(.3+.4*hot):'#2a2220';g.fillRect(R-4,ty-3,24,6);
 /* the lid, swung aside on its hinge */
 SK.shadow(g,-R-4,ty-R*.6+6,26,18,.3);g.fillStyle='#6b7079';SK.circ(g,-R+4,ty-R*.62,24);g.fill();g.strokeStyle='#3e434a';g.lineWidth=2;SK.circ(g,-R+4,ty-R*.62,15);g.stroke();
 g.restore()}
/* transfer cars on the Phase 5 line: an open ladle on a self-propelled car (liquid steel) or a flat wagon stacked with plates */
function drawP5Cars(){if(LOOK&&LK.drawP5Cars&&!LKX.drawP5Cars)return LK.drawP5Cars();if(FUT()&&futP5Cars())return;const pl=era()>=10;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),[x,y,a]=tlPt(t.x,onA);if(!inView(x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring;g.save();g.translate(x,y);g.rotate(a);
  SK.shadow(g,3,4,62,20,.3);SK.box(g,-56,-17,112,34,'#3d434b','#1b1e22',4);SK.hazardBar(g,-56,-17,6,34);SK.hazardBar(g,50,-17,6,34);
  g.fillStyle='#16181c';for(const xx of[-40,-24,24,40])for(const yy of[-19,15])g.fillRect(xx-5,yy,10,4);
  if(pl){/* plates in two stacks, strapped */const n=Math.round(k*8);for(let s2=0;s2<2;s2++)for(let i=0;i<n;i++){const ox=s2?6:-46;g.fillStyle=i%2?'#9aa2ac':'#7d858f';g.fillRect(ox,-12+i*.4-i*1.6,40,22);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.strokeRect(ox,-12-i*1.2,40,22)}
   if(n){g.fillStyle='#f5c518';g.fillRect(-28,-14-n*1.2,3,26);g.fillRect(24,-14-n*1.2,3,26)}}
  else{g.rotate(-a);SK.ladle(g,0,-4,24,T,{fill:k,eye:k>.1,rot:pour?.5:0});g.rotate(a)}
  g.restore();
  if(pour&&!pl)stream(x+14,y-14,696,684,.55);
  if(t.load>.5){const s2=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s2).width+8,vert=Math.abs(Math.sin(a))>.5,lx=vert?x:min(x,TL.A[2][0]-72),ly=vert?y-76:y-48;/* (at the melt shop end: left of the launder) */LBL.push({k:'tp'+t.i,x:lx-w/2,y:ly,w,h:15,pr:0,ax:lx,f:(qx,qy)=>txt(s2,qx+w/2,qy+7,10,pl?C.ui:C.moltenhi,800,'center',3)})}}
 /* the plant's outlet into the car at the fill point */
 const tc=castTorp();if(tc&&RJ.tapping){const[cx,cy]=tlPt(tc.x,true);if(!pl)stream(cx-16,TL.yF-4,cx,cy-8,.55)}}
/* ---- era 8: molten oxide electrolysis ---- */
function drawMOE(){if(LOOK&&LK.drawMOE&&!LKX.drawMOE)return LK.drawMOE();if(FUT()&&futMOE())return;if(!B_('moe')||mbSt('moe')==='gone')return;const m=P5G.moe;if(!inView((m.yx0+m.hx1)/2,(m.hy0+m.hy1)/2,460))return;
 const run=era()===8,live=run?MOE.heat:0,mb=mbOn('moe'),n=nCell(),A=P5.an,flow=run&&MOE.rate>.01;
 /* transformer + rectifier yard: two transformers and the rectifier cabinet with its busbars */
 for(const yy of[m.hy0+6,m.hy0+86]){SK.box(g,m.yx0,yy,m.yx1-m.yx0,66,'#8a8a84','rgba(0,0,0,.45)',5);for(let q=0;q<7;q++){g.fillStyle=q%2?'#5c5c56':'#a3a39c';g.fillRect(m.yx0+4+q*10.5,yy+58,6,10)}
  g.save();g.translate((m.yx0+m.yx1)/2,yy+22);g.fillStyle='#f5c518';g.beginPath();g.moveTo(0,-7);g.lineTo(6,5);g.lineTo(-6,5);g.closePath();g.fill();g.restore()}
 SK.box(g,m.yx0,m.hy1-50,m.yx1-m.yx0,46,'#2b3038','#141619',4);for(let q=0;q<6;q++){g.fillStyle=live>.1&&(RM||hsh(q+floor(T*3))>.2)?'#5fd38d':'#2a3a30';SK.circ(g,m.yx0+12+q*11,m.hy1-38,2.4);g.fill()}
 txt('DC',(m.yx0+m.yx1)/2,m.hy1-18,10,'#c9ced6',800,'center');
 /* the hall: open top view, crane rails on both long walls */
 const W2=m.hx1-m.hx0,H2=m.hy1-m.hy0;SK.shadow(g,(m.hx0+m.hx1)/2+6,(m.hy0+m.hy1)/2+8,W2*.52,H2*.56,.28);SK.box(g,m.hx0,m.hy0,W2,H2,'#2a2e35','#121418',8);
 g.strokeStyle='rgba(242,184,75,.32)';g.lineWidth=2;SK.rr(g,m.hx0+5,m.hy0+5,W2-10,H2-10,6);g.stroke();
 g.fillStyle='#22252b';g.fillRect(m.hx0+8,m.hy0+8,W2-16,4);g.fillRect(m.hx0+8,m.hy1-14,W2-16,4);
 /* busbars: from the rectifier along both walls, a riser to every cell */
 const bt=m.cy0-12,bb=m.cy1+8;g.fillStyle='#c77d3a';g.fillRect(m.yx1-4,bt-3,m.hx1-m.yx1-12,6);g.fillRect(m.yx1-4,bb-3,m.hx1-m.yx1-12,6);g.fillStyle='rgba(255,220,170,.35)';g.fillRect(m.yx1-4,bt-3,m.hx1-m.yx1-12,1.5);g.fillRect(m.yx1-4,bb-3,m.hx1-m.yx1-12,1.5);
 /* the cells */
 for(let i=0;i<12;i++){const x0=m.hx0+12+m.pitch*i,w=m.pitch-10,cx=x0+w/2,y0=m.cy0,h=m.cy1-m.cy0;
  if(i>=n){g.save();g.setLineDash([4,4]);g.strokeStyle='rgba(244,241,234,.2)';g.lineWidth=1.5;SK.rr(g,x0,y0,w,h,6);g.stroke();g.restore();g.strokeStyle='rgba(244,241,234,.22)';g.lineWidth=2;SK.line(g,cx-6,y0+h/2,cx+6,y0+h/2,'rgba(244,241,234,.22)',2);SK.line(g,cx,y0+h/2-6,cx,y0+h/2+6,'rgba(244,241,234,.22)',2);continue}
  const chg=run&&A.st==='change'&&A.i===i,on=live*(chg?.15:1);
  g.fillStyle='#b8733a';g.fillRect(cx-3,bt,6,y0-bt);g.fillRect(cx-3,y0+h,6,bb-y0-h);
  SK.box(g,x0,y0,w,h,'#6b737d','#1c2026',6);g.fillStyle='#3a2f2a';SK.rr(g,x0+4,y0+4,w-8,h-8,4);g.fill();
  if(on>.05){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,heat(.35+.35*on));gr.addColorStop(.5,heat(.55+.35*on));gr.addColorStop(1,heat(.35+.35*on));g.fillStyle=gr;SK.rr(g,x0+5,y0+5,w-10,h-10,4);g.fill()}
  /* the anode (inert, light grey) hangs in the bath; during a change it is lifted out by the robot */
  if(!chg){SK.box(g,cx-w*.2,y0+22,w*.4,h-44,'#cfd3d8','#7d858f',3);g.fillStyle='#8b939e';g.fillRect(cx-2,y0+10,4,13)}
  /* oxygen bubbles rising from the anode */
  if(on>.3&&!RM)SK.parts(4,.9,i*7.3,T,(f,a2,b2)=>{g.fillStyle=`rgba(191,227,255,${(1-f)*.75})`;SK.circ(g,cx+(a2-.5)*w*.5,y0+h*.7-f*h*.55,1.6+b2*1.6);g.fill()})}
 /* the launder along the south wall to the tap at the east end, and the elevated runner over the corridor to the car */
 const ly=m.tapY;SK.box(g,m.hx0+10,ly-7,W2-14,14,'#4a4f56','#1b1e22',3);g.fillStyle=flow?'#ff8a2a':'#2a1d17';g.fillRect(m.hx0+14,ly-3,W2-22,6);
 if(flow){for(let i=0;i<n;i++){const cx=m.hx0+12+m.pitch*i+(m.pitch-10)/2;g.strokeStyle='rgba(255,154,61,.85)';g.lineWidth=2;g.setLineDash([3,3]);g.beginPath();g.moveTo(cx,m.cy1);g.lineTo(cx,ly-3);g.stroke();g.setLineDash([])}}
 SK.box(g,m.hx1-4,ly-7,P5G.A-12-m.hx1+4,14,'#4a4f56','#1b1e22',3);g.fillStyle=flow&&RJ.tapping?'#ff9a3d':'#2a1d17';g.fillRect(m.hx1,ly-3,P5G.A-16-m.hx1,6);
 for(const px of[m.hx1+30,m.hx1+80])g.fillStyle='#2b2f36',g.fillRect(px-3,ly+6,6,10);
 /* the anode-change robot: a gantry across the hall that runs along the rails */
 if(!mb){const ax=run?A.x:m.hx0+60,lift=run&&A.st==='change'?Math.sin(PI*clamp(A.t/(4/(1+.4*lv('anode'))),0,1)):0;
  SK.box(g,ax-7,m.hy0+6,14,H2-12,'#e0b020','#5a4510',3);SK.hazardBar(g,ax-7,m.hy0+6,14,5);SK.box(g,ax-14,(m.cy0+m.cy1)/2-16,28,32,'#3b4048','#15171a',4);
  if(lift>.05){SK.box(g,ax-9,(m.cy0+m.cy1)/2-24-lift*10,18,48,'#cfd3d8','#7d858f',3)}}
 /* O₂: header from the cell hoods → compressor → tank → pipeline to the buyer */
 const o=m.o2;SK.pipe(g,[[m.hx1-10,m.hy0+16],[o.x,m.hy0+16],[o.x,o.y-o.r]],5,'#d9e6f2',T,{flow:flow?'#9fd8ff':null,speed:24});
 SK.pipe(g,[[o.x+o.r-4,o.y-6],[o.x+o.r+16,o.y-6],[o.x+o.r+16,ZN.moe.y0+12]],5,'#d9e6f2',T,{flow:flow?'#9fd8ff':null,speed:24});
 SK.loxTank(g,o.x,o.y,o.r);
 SK.box(g,-940,1276,46,40,'#3b4048','#15171a',4);SK.fan(g,-917,1296,12,T*(flow?1:0),8);
 if(mb)mbVeil(m.yx0-10,m.hy0-10,m.hx1+60,m.hy1+12,(m.hx0+m.hx1)/2,(m.hy0+m.hy1)/2)}
/* ---- era 9: hydrogen plasma smelting ---- */
function drawPLS(){if(LOOK&&LK.drawPLS&&!LKX.drawPLS)return LK.drawPLS();if(FUT()&&futPLS())return;if(!B_('pls')||mbSt('pls')==='gone')return;const q=P5G.pls;if(!inView(-1220,1760,460))return;
 const run=era()===9,live=run?PLS.heat:0,mb=mbOn('pls'),on=run&&PLS.rate>.01,hk=clamp(PLS.rate/max(.01,plsCap()),0,1);
 /* H₂ in from the store and the condensed water back to the electrolysers, along the plant fence */
 SK.pipe(g,[[-1600,1604],[-1600,1640],[-1300,1640],[-1300,q.R.y-q.R.r+18]],5,'#cfd8e3',T,{flow:on?'#9fd8ff':null,speed:26});
 SK.pipe(g,[[q.cond.x0+20,q.cond.y0],[q.cond.x0+20,1614],[-1607,1614],[-1607,1580]],4,'#4f8fd8',T,{flow:on?'#bfe3ff':null,speed:22});
 /* ore fines silo + pneumatic feed */
 const s=q.silo,ff=clamp(S.p5.fines/finesCap(),0,1);SK2.cyl(g,s.x,s.y,s.r,0,46,'#5d636c','#a3a9b1',14);SK2.cap(g,s.x,s.y-46*OK,s.r,mix('#5b636d','#7d5c49',ff));
 g.strokeStyle='#e0a050';g.lineWidth=3;g.beginPath();g.arc(s.x,s.y-46*OK,s.r+4,-PI/2,-PI/2+TAU*ff);g.stroke();
 SK.pipe(g,[[s.x+s.r-4,s.y+8],[q.R.x-q.R.r+10,s.y+8],[q.R.x-q.R.r+10,q.R.y-10]],6,'#8a7a6e',T,{flow:on?'#a17760':null,speed:30});
 /* the reactor: a round, refractory-lined vessel; plasma torches around the hollow centre electrode, the arc glows violet-white */
 const R=q.R;SK.shadow(g,R.x+8,R.y+10,R.r+10,R.r*.8,.35);SK2.cyl(g,R.x,R.y,R.r,0,26,'#5b616a','#9aa2ac',13);const ty=R.y-26*OK;
 SK2.cap(g,R.x,ty,R.r,'#6b7079');g.fillStyle='#4b5158';SK.circ(g,R.x,ty,R.r-14);g.fill();
 if(live>.05){const fl=RM?.85:.7+.3*Math.abs(Math.sin(T*17)),gr=g.createRadialGradient(R.x,ty,4,R.x,ty,R.r-16);gr.addColorStop(0,`rgba(250,244,255,${.95*live*fl})`);gr.addColorStop(.35,`rgba(217,184,255,${.75*live})`);gr.addColorStop(1,`rgba(120,80,190,${.25*live})`);g.fillStyle=gr;SK.circ(g,R.x,ty,R.r-16);g.fill()}
 const nt=nTorch();for(let i=0;i<nt;i++){const a=-PI/2+i*TAU/nt,tx=R.x+Math.cos(a)*(R.r-30),tyy=ty+Math.sin(a)*(R.r-30);SK.line(g,R.x+Math.cos(a)*(R.r+6),ty+Math.sin(a)*(R.r+6),tx,tyy,'#8b939e',5);g.fillStyle='#2b2f35';SK.circ(g,tx,tyy,6);g.fill();
  if(live>.1){g.fillStyle=`rgba(243,233,255,${.9*live})`;SK.circ(g,tx,tyy,3);g.fill()}}
 g.fillStyle='#2b2f35';SK.circ(g,R.x,ty,10);g.fill();g.strokeStyle='#c9ced3';g.lineWidth=2;SK.circ(g,R.x,ty,10);g.stroke();
 /* tap: runner from the reactor's east side over the corridor to the car */
 const tpy=q.tapY;SK.box(g,R.x+R.r-8,tpy-7,P5G.A-12-(R.x+R.r-8),14,'#4a4f56','#1b1e22',3);g.fillStyle=on&&RJ.tapping?'#ff9a3d':'#2a1d17';g.fillRect(R.x+R.r-4,tpy-3,P5G.A-16-(R.x+R.r-4),6);
 /* off-gas (steam) → condenser with fans → stack (only water vapour leaves) */
 const c=q.cond;SK.pipe(g,[[R.x+R.r*.6,ty-R.r*.5],[c.x0+50,ty-R.r*.5],[c.x0+50,c.y1]],8,'#7a8088',T,{flow:on?'rgba(244,248,252,.8)':null,speed:30});
 SK.box(g,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,'#3b4048','#15171a',6);SK.fan(g,c.x0+30,c.y0+40,16,T*(on?1:0),9);SK.fan(g,c.x0+76,c.y0+40,16,T*(on?1:0),9);
 const st=q.stack;SK2.cyl(g,st.x,st.y,12,0,70,'#6b7079','#c9ced6',24);SK2.cap(g,st.x,st.y-70*OK,12,'#3a3f46');
 {const top=st.y-70*OK,sk=on?hk:.12;if(RM){g.fillStyle=`rgba(244,248,252,${.25*sk})`;SK.circ(g,st.x+10,top-22,14);g.fill()}else SK.parts(8,.5,91,T,(f,a2)=>{g.fillStyle=`rgba(244,248,252,${(1-f)*.4*sk})`;SK.circ(g,st.x+f*30+(a2-.5)*8,top-6-f*56,6+f*16);g.fill()})}
 if(mb)mbVeil(s.x-s.r-14,c.y0-24,c.x1+14,R.y+R.r+14,R.x,R.y+R.r+2)}
/* ---- era 10: low-temperature electrowinning ---- */
function drawEW(){if(LOOK&&LK.drawEW&&!LKX.drawEW)return LK.drawEW();if(FUT()&&futEW())return;if(!B_('ew'))return;const w=P5G.ew;if(!inView(-1220,2160,460))return;
 const run=era()>=10,live=run?EW.heat:0,n=nTankE(),cf=clamp(S.p5.cath/max(1,cathCap()),0,1),hv=P5.hv;
 /* dissolution tank: ore fines in a hot caustic bath, with an agitator */
 const l=w.leach;SK2.cyl(g,l.x,l.y,l.r,0,24,'#5d6a70','#9fb0b8',12);const lt=l.y-24*OK;SK2.cap(g,l.x,lt,l.r,'#5b636d');g.fillStyle=live>.05?'#3fa8a0':'#2c4a48';SK.circ(g,l.x,lt,l.r-7);g.fill();
 g.save();g.translate(l.x,lt);g.rotate(RM?0:T*2*live);g.fillStyle='#c9ced6';g.fillRect(-l.r+12,-2,2*l.r-24,4);g.restore();g.fillStyle='#2b2f35';SK.circ(g,l.x,lt,5);g.fill();
 SK.pipe(g,[[l.x+l.r,l.y],[w.hx0+10,l.y]],5,'#5fb3ad',T,{flow:live>.1?'#bdf2ec':null,speed:20});
 /* rectifier */const r=w.rect;SK.box(g,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,'#2b3038','#141619',5);for(let q=0;q<6;q++){g.fillStyle=live>.1&&(RM||hsh(q+floor(T*3))>.2)?'#5fd38d':'#2a3a30';SK.circ(g,r.x0+14+q*13,r.y0+14,2.4);g.fill()}txt('DC',(r.x0+r.x1)/2,(r.y0+r.y1)/2+8,10,'#c9ced6',800,'center');
 g.fillStyle='#c77d3a';g.fillRect(r.x1-2,r.y0+30,w.hx0-r.x1+12,6);
 /* the tank house: 3 rows of 4 tanks; iron plates grow on the cathodes (thicker as the cathode stock grows) */
 const W2=w.hx1-w.hx0,H2=w.hy1-w.hy0;SK.box(g,w.hx0,w.hy0,W2,H2,'#2a2e35','#121418',8);g.strokeStyle='rgba(92,200,232,.3)';g.lineWidth=2;SK.rr(g,w.hx0+5,w.hy0+5,W2-10,H2-10,6);g.stroke();
 const tw=(W2-50)/4,th=58;for(let i=0;i<12;i++){const row=floor(i/4),col=i%4,x0=w.hx0+14+col*(tw+8),y0=w.hy0+16+row*(th+18);
  if(i>=n){g.save();g.setLineDash([4,4]);g.strokeStyle='rgba(244,241,234,.2)';g.lineWidth=1.5;SK.rr(g,x0,y0,tw,th,6);g.stroke();g.restore();continue}
  SK.box(g,x0,y0,tw,th,'#4a5a62','#1c2026',6);g.fillStyle=live>.05?'#2f8f88':'#284642';SK.rr(g,x0+4,y0+4,tw-8,th-8,4);g.fill();
  g.fillStyle='#c77d3a';g.fillRect(x0+2,y0-3,tw-4,3);
  const lifted=run&&hv.row===row&&hv.t<.6;for(let k=0;k<9;k++){const px=x0+10+k*(tw-20)/8,th2=1.6+2.6*cf;if(lifted&&k%2===0)continue;g.fillStyle=k%2?'#c4cbd2':'#9aa2ac';g.fillRect(px-th2/2,y0+8,th2,th-16)}
  if(live>.3&&!RM)SK.parts(2,.6,i*5.1,T,(f,a2)=>{g.fillStyle=`rgba(220,250,245,${(1-f)*.5})`;SK.circ(g,x0+10+a2*(tw-20),y0+th-10-f*(th-20),1.4);g.fill()})}
 /* harvest robot: a gantry over the tank rows; it lifts a set of plates and sets them on the stacker */
 {const gy=w.hy0+16+hv.row*(th+18)+th/2,gx=run?lerp(w.hx0+60,w.hx1-40,(hv.row+hv.t)%1):w.hx0+60;SK.box(g,w.hx0+8,gy-8,W2-16,16,'#e0b020','#5a4510',3);SK.hazardBar(g,w.hx0+8,gy-8,W2-16,4);
  SK.box(g,gx-14,gy-18,28,36,'#3b4048','#15171a',4);if(run&&hv.t<.6){for(let k=0;k<4;k++){g.fillStyle='#c4cbd2';g.fillRect(gx-10+k*6,gy-24,3,40)}}}
 /* plate stacker and the roller table to the wagon */
 const sk=w.stack,sf=clamp(S.rj.hearth/hearthCap(),0,1);SK.box(g,sk.x-25,sk.y-30,50,60,'#3b4048','#15171a',5);const ns=Math.round(sf*12);for(let i=0;i<ns;i++){g.fillStyle=i%2?'#aab2bc':'#8d959f';g.fillRect(sk.x-18,sk.y+18-i*3,36,3)}
 SK.belt(g,sk.x+25,w.fill,P5G.A-20,w.fill,12,T,{speed:RJ.tapping?40:0,items:(g2,L,w3,tt)=>{if(!RJ.tapping)return;for(let i=0;i<3;i++){const p=((RM?i/3:tt*.6+i/3)%1)*L;g2.fillStyle='#aab2bc';g2.fillRect(p-6,-w3*.35,12,w3*.7)}}})}
/* glow pass for the Phase 5 plants */
function glowP5(){if(era()===8&&MOE.rate>.01){const m=P5G.moe;for(let i=0;i<nCell();i+=2){const x=m.hx0+12+m.pitch*(i+.5);glowC(x,(m.cy0+m.cy1)/2,60,C.molten,.08*MOE.heat)}glowC(-830,m.tapY,40,C.molten,.15)}
 if(era()===9&&PLS.rate>.01){const R=P5G.pls.R;glowC(R.x,R.y-26*OK,R.r+40,'#c9a0ff',.22*PLS.heat)}
 if(ET()==='hold'||ET()==='ind'){if(TORPS.some(t=>t.st==='pour'&&t.pouring)&&ET()==='hold')glowC(720,656,46,C.molten,.25);if(ET()==='ind'&&F.arc>0)glowC(F.x,F.y-18,90,'#ffb36b',.12*F.arc)}}

/* ---------- emissions: how dirty the works is follows the era. 1880-1960 the plant smokes brown and black, throws sparks and sits
   in a haze; the arc-furnace eras are greyer and cleaner; from 2030 on, what leaves the stacks is mostly water vapour. Puffs are
   drawn from the clock (no particle objects), with one soft sprite per colour. ---------- */
const DIRT=[1,.9,.75,.55,.45,.35,.12,.15,.04,.04,.03];
const dirt=()=>DIRT[clamp(era(),0,DIRT.length-1)];
const SMK={brown:'#a07c58',black:'#5c534c',rust:'#b0683e',grey:'#9a9ca2',light:'#b9bdc3',white:'#eef2f5'};
/* (19.12, Ørjan: "smoke rings that move in time with the flame") smoke is drawn from soft, lumpy cloud sprites (four shapes per colour,
   gaussian falloff – no disc edge), each puff with its own size, speed, sway and turn, and twice as many, overlapping, so the column
   reads as one billowing plume instead of a row of round rings rising in step */
const SMOKES={};function smokeSpr(col,v){const key=col+'|'+v;let c=SMOKES[key];if(c)return c;c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 if(g){let sd=(v+1)*9301;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<7;i++){const a=rnd()*PI*2,d=i?14+rnd()*16:0,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=i?22+rnd()*16:34;
   const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,.55));gr.addColorStop(.45,rgba(col,.32));gr.addColorStop(.75,rgba(col,.1));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,128,128)}}
 return SMOKES[key]=c}
/* (23.12, battery) SMOKE IN A SMALL PICTURE. The puffs are big, soft and lie many deep: two to three times the screen in pixels. They are
   drawn in a canvas of a quarter (zoomed out: half) of the screen's resolution, with the haze under them, and laid over the picture once. */
const SM={on:0,L:[],hz:null,cv:null,q:null};try{window.__smoke=SM}catch(e){}
function smBegin(){SM.on=LOOK&&!SM.off?1:0;SM.L.length=0;SM.hz=null}
function smEnd(){if(!SM.on)return;SM.on=0;const L=SM.L,z=SM.hz,W=cv.width,H=cv.height,k=zoom*dpr,X=x=>(x-cam.x)*k+cssW/2*dpr,Y=y=>(y-cam.y)*k+cssH/2*dpr;
 const haze=()=>{if(z){ctx.fillStyle=z;ctx.fillRect(WXL,0,WW-WXL,WH)}},full=z&&X(WXL)<=0&&X(WW)>=W&&Y(0)<=0&&Y(WH)>=H;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ar=0;for(const p of L){const a=X(p[1]),b=Y(p[2]),r=p[3]*k*1.42;if(a+r<0||a-r>W||b+r<0||b-r>H){p[3]=0;continue}ar+=4*p[3]*p[3]*k*k;x0=min(x0,a-r);x1=max(x1,a+r);y0=min(y0,b-r);y1=max(y1,b+r)}
 const one=(q,o)=>{for(const p of L){if(!p[3])continue;const r=p[3];q.globalAlpha=p[5];q.save();q.translate(p[1],p[2]);q.rotate(p[4]);q.drawImage(p[0],-r,-r,r*2,r*2);q.restore()}q.globalAlpha=1};
 if(full){x0=y0=0;x1=W;y1=H}else{haze();x0=max(0,floor(x0));y0=max(0,floor(y0));x1=min(W,Math.ceil(x1));y1=min(H,Math.ceil(y1))}
 /* few or small puffs: straight on the screen */if(!ar||ar<(x1-x0)*(y1-y0)*.8){if(full)haze();one(ctx);return}
 const s=k>=1.2?.25:.5,bw=Math.ceil((x1-x0)*s)+2,bh=Math.ceil((y1-y0)*s)+2,cw=Math.ceil(W*s)+4,ch=Math.ceil(H*s)+4;
 if(!SM.cv||SM.cv.width!==cw||SM.cv.height!==ch){const c=SM.cv||(SM.cv=document.createElement('canvas'));c.width=cw;c.height=ch;SM.q=c.getContext('2d')}const q=SM.q;if(!q){if(full)haze();one(ctx);return}
 q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,cw,ch);if(full){q.fillStyle=z;q.fillRect(0,0,bw,bh)}q.setTransform(k*s,0,0,k*s,(X(0)-x0)*s+1,(Y(0)-y0)*s+1);one(q);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.imageSmoothingEnabled=true;ctx.drawImage(SM.cv,0,0,bw,bh,x0-1/s,y0-1/s,bw/s,bh/s);ctx.restore()}
function plume(x,y,col,amt,h,n,life,wind){if(amt<.02||!inView(x,y-h/2,h))return;const ga=ctx.globalAlpha,t=RM?0:T,N=Math.round(n*2*QL.puff);if(QL.puff<1)amt=min(1,amt*(1+(1-QL.puff)*.6));
 for(let k=0;k<N;k++){const hk=hsh(x*3.1+k*7.7),hk2=hsh(y+k*13.3),lf=life*(.75+.5*hk),ph=(t/lf+hk2)%1,
   px=x+(wind||28)*ph*h/100+Math.sin(t*(.4+.5*hk)+k*2.3)*(8+14*hk)*ph,py=y-ph*h*(.85+.3*hk2),r=(12+ph*h*.5)*(.75+.5*hk);
  ctx.globalAlpha=ga*min(1,amt*(1-ph)*(ph<.1?ph/.1:1)*.6);const sp=smokeSpr(col,k&3);if(SM.on){SM.L.push([sp,px,py,r,hk*6.28+t*.15*(hk-.5),ctx.globalAlpha]);continue}
  ctx.save();ctx.translate(px,py);ctx.rotate(hk*6.28+t*.15*(hk-.5));ctx.drawImage(sp,-r,-r,r*2,r*2);ctx.restore()}ctx.globalAlpha=ga}
/* (19.12, Ørjan: "strange smoke stripes and that spark on top – was it like that?") a converter only throws sparks and the big
   brown fume while the oxygen (or air) is actually blowing. Standing charged but waiting for hot metal or scrap it is quiet:
   a little heat over the mouth, no sparks. */
function convBlow(){return ET()==='conv'&&!F.stop&&!F.ch&&F.state==='melt'&&F.solid>0&&F.waitHM<1.5&&F.starve<1.5}
/* (19.12, fx review) the blow ends when the charge is refined: in 'refine' the vessel is turned down for a sample (the flame and the
   lance already stop then), so the spark shower and the fume stop with them. The arc furnace's arcs only burn while the power is on:
   melting a charge (roof closed, pot not full) or refining. The sim keeps F.arc at .25 while it waits for scrap, charges a bucket or
   stands with a full slag pot; drawn and heard, that is power off. */
function furnAct(){if(F.stop)return 0;if(ET()==='conv'&&(F.state==='melt'||F.state==='refine'))return convBlow()?1:.12;if(isEAF()&&E_().ch!=='belt'&&(F.state==='melt'||F.state==='refine'))return arcVis()>0?1:.15;return F.state==='melt'||F.state==='refine'?1:F.state==='tapping'?.7:.35}
function drawEmissions(){if(LOOK&&LK.drawEmissions&&!LKX.drawEmissions)return LK.drawEmissions();const e=era(),d=dirt();
 /* haze over the works in the smoky eras */
 if(d>=.4){const c=rgba('#6a5038',.11*d);if(SM.on)SM.hz=c;else{ctx.fillStyle=c;ctx.fillRect(WXL,0,WW-WXL,WH)}}
 /* the steelworks: brown Bessemer smoke, black open-hearth smoke, red-brown LD fume, grey arc-furnace dust; none from 2040 */
 if(e<=7){const a=furnAct()*d*(e===0?1.3:1),col=e===0?SMK.brown:e===1?SMK.black:e===2?SMK.rust:e<=6?SMK.grey:SMK.light;plume(F.x,F.y-90,col,a,e<=2?520:340,e<=2?16:9,e<=2?6:7)}
 /* the ironworks: blast furnace top gas and coke ovens, while it runs */
 if(typeof rjRun==='function'&&rjRun()>0){const r=rjRun()*max(d,.3);plume(RJX,RJY-250,SMK.black,r,420,10,6.5);if(lv('koks'))plume(-640,120,SMK.black,r*1.1,380,9,5.5,40)}
 /* the reheating furnace's stack: soot early, faint later */
 if(B_('vv')&&NODE.gjv.cur)plume(2155,440,d>.5?SMK.black:SMK.grey,.8*d+.03,300,7,7);
 /* ingot pit: fumes while a ladle pours */
 if(PIT.state==='pour')plume(POS.pit.x,POS.pit.y-30,SMK.brown,.7*d,220,6,4);
 /* rolling mill: steam from the roll cooling, in every era */
 if(B_('vv')&&NODE.vv.cur)plume(2470,560,SMK.white,.35,160,6,3.5,20)}
/* sparks wherever liquid or red-hot steel is handled: the converter blow, the tap stream into the ladle, teeming into the ingot
   moulds, the blast-furnace taphole, the strand cut-off (torch or shear), the ladle furnace and the rolls. Old eras throw more,
   but liquid steel always sparks a little. Drawn from the clock in the additive pass, no particle objects. */
function emSparks(){if(RM)return;const d=dirt(),k=.45+.55*d,e=era();
 const shower=(x,y,n,R,col,dir,spr,grav,seed)=>{n=Math.round(n);if(n<1||!inView(x,y,R*1.4))return;dir=dir==null?-PI/2:dir;spr=spr==null?2.2:spr;grav=grav==null?.6:grav;seed=seed||0;
  /* each spark is a short bright streak along its path (head minus a step back), fading as it flies */
  ctx.strokeStyle=col;ctx.lineCap='round';for(let i=0;i<n;i++){const u=T*1.4+i*.618+seed,ph=u%1,a=dir+(hsh(i*7+seed*13+floor(u))-.5)*spr,sp=R*(.6+.6*hsh(i*3+floor(u))),
   p0=max(0,ph-.07),hx=x+Math.cos(a)*sp*ph,hy=y+Math.sin(a)*sp*ph+ph*ph*R*grav,tx=x+Math.cos(a)*sp*p0,ty=y+Math.sin(a)*sp*p0+p0*p0*R*grav;
   ctx.globalAlpha=(1-ph)*.95;ctx.lineWidth=ph<.35?2.6:1.8;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(hx,hy);ctx.stroke()}ctx.globalAlpha=1};
 /* furnace: Bessemer/LD blow from the mouth, arc sparks in the arc-furnace eras */
 if(e<=7&&(F.state==='melt'||F.state==='refine')){if(ET()==='conv'){if(convBlow()){const[mx,my]=convMouth();shower(mx,my,(e===0?64:34)*k,e===0?180:130,C.moltenhi,-PI/2,2.4,.5,1)}}/* (not a return: the tap, teeming, taphole and cutter sparks below still fly while the converter waits) */
  else if(arcVis()>0)shower(F.x,F.y-30,34*k,110,C.moltenhi,-PI/2,PI*1.6,.4,2)}
 /* the tap stream into the ladle */
 if(F.state==='tapping'&&F.L&&F.tapT>tapA(tapDur()))shower(F.L.x,F.L.y-6,46*k,110,C.moltenhi,-PI/2,PI*1.3,.7,3);
 /* teeming into the ingot moulds */
 if(PIT.state==='pour')shower(POS.pit.x,POS.pit.y-4,40*k,100,C.moltenhi,-PI/2,PI*1.4,.7,4);
 /* blast-furnace taphole and runner */
 if(typeof RJ!=='undefined'&&RJ.tapping&&!rjGone()){const tc=castTorp();/* (19.12) at the car's mouth, not under it */if(tc&&!RJ.overflow)shower(tc.x,POS.torpA-16*OK-9,42*k,105,C.molten,-PI/2,PI*1.4,.7,5);else if(RJ.overflow>0)shower(-40,644,30*k,90,C.molten,-PI/2,PI*1.4,.6,4)}
 /* strand cut-off: a torch throws a jet of sparks and slag down the strand; the shear a short burst */
 if(B_('strang'))for(const c of CAST.cut){const y=SY(c.lane),x=CUTX()+6;if(lv('torch')){if(c.t<.6)shower(x,y,30*k+10,85,C.moltenhi,PI/2,1.3,.2,6+c.lane)}else if(c.t<.18)shower(x,y,22*k+6,55,C.molten,0,PI*2,.3,6+c.lane)}
 /* ladle furnace arcs */
 if(LADLES.some(l=>l.state==='lf'))shower(POS.lf.x,POS.lf.y-10,18*k,70,C.arc,-PI/2,PI*1.6,.4,9);
 /* the rolls */
 if(B_('vv')&&NODE.vv.cur)shower(2470,600,16*d+3,60,C.molten,-PI/2,2.2,.6,10)}
