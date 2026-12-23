/* ======================= 5p_iron – the look (5p_look.js) of the old ironworks, eras 0–2 =======================
   Blast furnace with skip hoist, hot stoves, coke ovens, torpedo cars, hot-metal station, converters, open hearth, ladles, ingot pit,
   mould store, heaps, supply plants. Only drawing: every place, stream start and stream end is the one of the old drawing
   (convMouth/SK2.convTap, bfTap, the torpedo's mouth, ladle centre = the melt's place, trumpet = pit centre − 4).
   · irReg(name,fn): fn takes over LK.name. If another 5p file sets the same hook, that one is used from era 3 on (irJoin, last line).
   · still bodies: irB(key,x,y,box,fn) bakes once (lkCache) and puts; key carries tier, state and the dirt step.
   · irD(id,x,y,w,h): dirt step 0–4 of a machine from the same amounts as 5k (dust at the spot × era × wear). */
const IR={d:new Map(),own:{},C:{brick:'#a85b3e',brick2:'#86452f',iron:'#7a6a5f',iron2:'#5c514b',steel:'#747d86',steel2:'#545c65',copper:'#c9793f',stone:'#8b8076',sand:'#a88a62',wood:'#8a6238',dark:'#33302f'}};
const irOld=()=>era()<=1,irRailC=()=>irOld()?'#d9a441':'#f2c22e',irIron=()=>irOld()?IR.C.iron:IR.C.steel,irIron2=()=>irOld()?IR.C.iron2:IR.C.steel2;
const irReg=(n,f)=>{IR.own[n]=f;LK[n]=f};
function irD(id,x,y,w,h){let o=IR.d.get(id);if(o&&T-o.t<o.n&&T>=o.t)return o.l;if(!o)IR.d.set(id,o={l:-1,v:0});o.t=T;o.n=2+hsh(id.length*3.1+x*.013+y*.7);
 try{const s={wx:x,wy:y,w:w||80,h:h||80,dv:1,av:1};dbSample(s);o.v=DIRT_ON?clamp(s.A*.42+s.D*.8,0,1)*4:0}catch(e){o.v=1}
 if(o.l<0||Math.abs(o.v-o.l)>.62)o.l=Math.round(o.v);return o.l}
/* x,y anchor on the floor; b=[left,up,right,down] reach around it */
function irB(key,x,y,b,fn){lkPut(lkCache('ir|'+key,b[0]+b[2],b[1]+b[3],b[0],b[1],fn),x,y)}
/* dirt over all that is baked so far: soot from above, rust streaks, dust and splash at the foot */
function irDirt(q,x,y,w,h,l,seed,o){if(!l)return;o=o||{};const A=l/4,R=dbRng(seed*977+13);q.save();q.globalCompositeOperation='source-atop';
 /* o.hole [[x,y,rx,ry]…]: openings (stack top, hopper, fire door) stay clear – dirt lies on the iron, not in the air of a hole */if(o.hole){q.beginPath();q.rect(x-2,y-2,w+4,h+4);for(const c of o.hole){q.moveTo(c[0]+c[2],c[1]);q.ellipse(c[0],c[1],c[2],c[3],0,0,TAU)}q.clip('evenodd')}
 {const k=q.createLinearGradient(0,y+h*.45,0,y+h);k.addColorStop(0,'rgba(38,26,18,0)');k.addColorStop(1,`rgba(34,22,15,${.68*A})`);q.fillStyle=k;q.fillRect(x,y+h*.45,w,h*.55)}
 if(o.soot!==0){const k=q.createLinearGradient(0,y,0,y+h*.4);k.addColorStop(0,`rgba(22,18,17,${.62*A})`);k.addColorStop(1,'rgba(22,18,17,0)');q.fillStyle=k;q.fillRect(x,y,w,h*.4)}
 const n=Math.round((5+w*h/420)*A);for(let i=0;i<n;i++){const X=x+R()*w,Y=y+R()*h*.8,L=6+R()*h*.18,W=1+R()*2.4,k=q.createLinearGradient(0,Y,0,Y+L),c=R()<.6?'134,66,30':'30,24,22';k.addColorStop(0,`rgba(${c},${(.3+.6*R())*A})`);k.addColorStop(1,`rgba(${c},0)`);q.fillStyle=k;q.fillRect(X,Y,W,L)}
 const m=Math.round(w*h/900*A);for(let i=0;i<m;i++){q.fillStyle=`rgba(${R()<.5?'40,32,28':'150,128,104'},${(.1+.2*R())*A})`;q.beginPath();q.ellipse(x+R()*w,y+R()*h,2+R()*9,1.5+R()*4,0,0,TAU);q.fill()}q.restore()}
/* rivets round the front of a cylinder at height z; along a line */
function irRiv(q,x,y,z,r,k,n,col){for(let i=1;i<n;i++){const a=i/n*PI,X=x+Math.cos(a)*r,Y=y-z*OK+Math.sin(a)*r*k;q.fillStyle='rgba(0,0,0,.4)';q.fillRect(X-.7,Y-.2,1.8,1.8);q.fillStyle=col||'rgba(255,236,208,.5)';q.fillRect(X-.9,Y-.9,1.3,1.3)}}
function irRivL(q,x0,y0,x1,y1,st){const n=max(1,Math.round(hyp(x1-x0,y1-y0)/(st||6)));for(let i=0;i<=n;i++){const X=lerp(x0,x1,i/n),Y=lerp(y0,y1,i/n);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(X-.6,Y-.1,1.7,1.7);q.fillStyle='rgba(255,236,208,.48)';q.fillRect(X-.8,Y-.8,1.2,1.2)}}
/* brickwork on a flat face, and round a cylinder */
function irBrick(q,x,y,w,h,s){s=s||4.4;q.save();q.beginPath();q.rect(x,y,w,h);q.clip();for(let j=0;j*s<h;j++)for(let i=-1;i*s*2.2<w;i++){const X=x+i*s*2.2+(j&1?s*1.1:0),Y=y+j*s,v=hsh(i*3.7+j*11.3+x);q.fillStyle=v>.72?'rgba(255,196,150,.16)':v<.3?'rgba(40,10,4,.2)':'rgba(0,0,0,0)';q.fillRect(X,Y,s*2.2-.8,s-.8)}
 q.fillStyle='rgba(46,20,12,.42)';for(let j=1;j*s<h;j++)q.fillRect(x,y+j*s-.8,w,.8);for(let j=0;j*s<h;j++)for(let i=0;i*s*2.2<w+s;i++)q.fillRect(x+i*s*2.2+(j&1?s*1.1:0)-.8,y+j*s,.8,s);q.restore()}
function irBrickC(q,x,y,r0,r1,z0,z1,k,s){s=s||6;const n=Math.round((z1-z0)/s);q.lineWidth=.8;for(let j=0;j<=n;j++){const z=lerp(z0,z1,j/n),r=lerp(r0,r1,j/n);q.strokeStyle='rgba(46,20,12,.45)';q.beginPath();q.ellipse(x,y-z*OK,r,r*k,0,0,PI);q.stroke();if(j===n)break;const m=Math.round(r/3.4);
  for(let i=0;i<=m;i++){const a=(i+(j&1?.5:0))/m*PI;if(a>PI)continue;const X=x+Math.cos(a)*r,Y=y-z*OK+Math.sin(a)*r*k;q.fillStyle='rgba(46,20,12,.4)';q.fillRect(X-.4,Y-s*OK,.8,s*OK);if(hsh(i*7+j*3.3)>.7){q.fillStyle='rgba(255,196,150,.15)';q.fillRect(X,Y-s*OK,r/m*2.6*Math.sin(a),s*OK-.6)}}}}
/* an arched opening with fire behind it: x centre, y foot, w wide, h high (screen); k 0 cold … 1 white hot */
function irArch(q,x,y,w,h,k,rim){const P=(e)=>{const a=w/2+e,t=y-h-e;q.beginPath();q.moveTo(x-a,y+(e?1:0));q.lineTo(x-a,t+a);q.arc(x,t+a,a,PI,0);q.lineTo(x+a,y+(e?1:0));q.closePath()};q.fillStyle=rim||'#4a3a32';P(2.4);q.fill();q.strokeStyle='rgba(255,226,190,.35)';q.lineWidth=.9;P(2.1);q.stroke();
 const f=q.createRadialGradient(x,y-h*.25,.5,x,y-h*.35,max(w,h)*.8);if(k>0){f.addColorStop(0,mix('#7a2a12','#fff6d2',k));f.addColorStop(.4,mix('#5a1c10','#ffb63c',k));f.addColorStop(1,mix('#2a100a','#d8410c',k))}else{f.addColorStop(0,'#2a201c');f.addColorStop(1,'#120d0b')}q.fillStyle=f;P(0);q.fill();
 q.strokeStyle='rgba(0,0,0,.45)';q.lineWidth=1.4;q.beginPath();q.arc(x,y-h+w/2,w/2-.6,PI,0);q.stroke()}
/* a gallery round a cylinder: grating ring with railing (front or back half) */
function irGal(q,x,y,z,r,w,k,front,col){const Y=y-z*OK,R=r+w,a0=front?0:PI,a1=front?PI:TAU;q.fillStyle='#2b2624';q.beginPath();q.ellipse(x,Y+3.4,R,R*k,0,a0,a1);q.ellipse(x,Y+3.4,r-1,(r-1)*k,0,a1,a0,true);q.fill();const t=q.createLinearGradient(x-R,0,x+R,0);t.addColorStop(0,'#a08e7d');t.addColorStop(.4,'#7d6e62');t.addColorStop(1,'#40382f');q.fillStyle=t;q.beginPath();q.ellipse(x,Y,R,R*k,0,a0,a1);q.ellipse(x,Y,r-1,(r-1)*k,0,a1,a0,true);q.fill();
 q.strokeStyle='rgba(0,0,0,.28)';q.lineWidth=.8;const n=Math.round(R/3);q.beginPath();for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);q.moveTo(x+Math.cos(a)*r,Y+Math.sin(a)*r*k);q.lineTo(x+Math.cos(a)*R,Y+Math.sin(a)*R*k)}q.stroke();
 q.strokeStyle=col||irRailC();q.lineWidth=1.5;const m=Math.round(R/7);q.beginPath();for(let i=0;i<=m;i++){const a=lerp(a0,a1,i/m),X=x+Math.cos(a)*(R-1),W=Y+Math.sin(a)*(R-1)*k;q.moveTo(X,W);q.lineTo(X,W-9)}q.stroke();q.lineWidth=1.4;for(const h of[9,5]){q.beginPath();q.ellipse(x,Y-h,R-1,(R-1)*k,0,a0,a1);q.stroke()}}
function irLadder(q,x0,y0,x1,y1,w){const n=Math.round(hyp(x1-x0,y1-y0)/5);w=w||3.4;q.strokeStyle='#2a2422';q.lineWidth=1.8;q.beginPath();for(const s of[-1,1]){q.moveTo(x0+s*w,y0);q.lineTo(x1+s*w,y1)}q.stroke();q.strokeStyle='#c9b8a4';q.lineWidth=1.1;q.beginPath();for(const s of[-1,1]){q.moveTo(x0+s*w-.5,y0);q.lineTo(x1+s*w-.5,y1)}for(let i=1;i<n;i++){const X=lerp(x0,x1,i/n),Y=lerp(y0,y1,i/n);q.moveTo(X-w,Y);q.lineTo(X+w,Y)}q.stroke()}
/* light: additive pools on the floor and on things (live) */
function irGlow(x,y,rx,ry,col,a){if(!(a>.01)||!inView(x,y,rx))return;const o=ctx.globalCompositeOperation,ga=ctx.globalAlpha;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=ga*min(1,a);ctx.drawImage(glowSpr(col),x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=ga;ctx.globalCompositeOperation=o}
const irFl=(s,a)=>RM?1:1-(a||.12)+(a||.12)*Math.sin(T*11+s)*Math.sin(T*6.7+s*2.1);
/* running iron in a channel: pts on the screen, from the start to the share k of the way */
function irRun(p,w,sp){const S_=()=>{g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]))};g.save();g.lineCap='round';g.lineJoin='round';g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,96,20,.16)';g.lineWidth=w*3.4;S_();g.stroke();g.strokeStyle='rgba(255,120,30,.2)';g.lineWidth=w*2;S_();g.stroke();g.globalCompositeOperation='source-over';g.strokeStyle='#e8560f';g.lineWidth=w;S_();g.stroke();g.strokeStyle='#ffb43a';g.lineWidth=w*.62;S_();g.stroke();g.strokeStyle='#fff3c0';g.lineWidth=w*.28;g.setLineDash([w*1.6,w*1.1]);g.lineDashOffset=RM?0:-T*(sp||46);S_();g.stroke();g.setLineDash([]);g.restore()}
/* a channel in a bed of sand (baked) */
function irChan(q,p,w,bed){const S_=(dx,dy)=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0]+dx,a[1]+dy):q.moveTo(a[0]+dx,a[1]+dy))};q.lineCap='round';q.lineJoin='round';q.strokeStyle='rgba(0,0,0,.28)';q.lineWidth=bed+2;S_(1.5,3);q.stroke();q.strokeStyle='#6f573c';q.lineWidth=bed;S_(0,2);q.stroke();q.strokeStyle=IR.C.sand;S_(0,0);q.stroke();q.strokeStyle='rgba(255,232,190,.35)';q.lineWidth=bed*.8;S_(-1,-1.6);q.stroke();q.strokeStyle=IR.C.sand;q.lineWidth=bed*.78;S_(0,0);q.stroke();
 for(let i=1;i<p.length;i++){const L=hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(let k=0;k<L*.9;k++){const t=hsh(k*3.1+i),o=(hsh(k*7.7+i)-.5)*bed*.86;q.fillStyle=hsh(k)>.5?'rgba(70,48,28,.35)':'rgba(255,236,200,.3)';q.fillRect(lerp(p[i-1][0],p[i][0],t)+o*.5,lerp(p[i-1][1],p[i][1],t)+o,1.3,1.1)}}
 q.strokeStyle='#4a3626';q.lineWidth=w+4;S_(0,0);q.stroke();q.strokeStyle='#241914';q.lineWidth=w;S_(0,.8);q.stroke();q.lineCap='butt';q.lineJoin='miter'}
/* a riveted column with a foot plate */
function irCol(q,x,y,h,w,col){const H=h*OK,k=q.createLinearGradient(x-w/2,0,x+w/2,0);col=col||'#4b423c';k.addColorStop(0,lkL(col,.32));k.addColorStop(.4,col);k.addColorStop(1,lkL(col,-.5));q.fillStyle='#2a2421';q.fillRect(x-w/2-2,y-2,w+4,4);q.fillStyle=k;q.fillRect(x-w/2,y-H,w,H);if(w>4)irRivL(q,x,y-H+3,x,y-4,5)}

/* ================= the blast furnace ================= */
const irK=.4;
function irBF(q,l,lit,tier,cold){const C_=IR.C,k=irK,ir=irIron(),ir2=irIron2();
 /* foundation and the back of the ring main */
 lkCyl(q,0,8,88,9,C_.stone,{k:.46,top:'#a0958a'});irBrickC(q,0,8,88,88,0,9,.46,4.5);
 for(const a of[PI*1.16,PI*1.4,PI*1.6,PI*1.84])irCol(q,Math.cos(a)*76,Math.sin(a)*34,64,6);
 const by=-62*OK,ring=(a0,a1)=>{q.lineCap='butt';const E=(w,c,dy)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.ellipse(0,by+dy,84,35,0,a0,a1);q.stroke()};const t=q.createLinearGradient(-90,0,90,0);t.addColorStop(0,'#e0925a');t.addColorStop(.35,'#b56a3a');t.addColorStop(1,'#5a3020');E(14,'#3c2016',1.4);E(12,t,0);const t2=q.createLinearGradient(-90,0,90,0);t2.addColorStop(0,'rgba(255,226,190,.85)');t2.addColorStop(.6,'rgba(255,210,170,.3)');t2.addColorStop(1,'rgba(255,210,170,0)');E(2.4,t2,-3.2)};
 ring(PI,TAU);
 /* the back halves of the galleries */for(const z of[176,120,268])if(z!==120||tier>1)irGal(q,0,0,z,z>260?34:66-22*(z-84)/166,z>260?14:13,k,0);
 /* hearth: brick with iron hoops */
 lkCone(q,0,0,58,56,40,C_.brick,{k,bands:[[3,5,'#4a413c'],[30,5,'#4a413c']]});irBrickC(q,0,0,58,56,9,30,k,5);irRiv(q,0,0,5.5,59.5,k,22);irRiv(q,0,0,32.5,58,k,22);
 for(const a of[.3,.72,1.14,1.57,2,2.42,2.84]){const X=Math.cos(a)*57,Y=Math.sin(a)*57*k-10*OK;if(a<.5)continue;irArch(q,X,Y,7+4*Math.sin(a),8.5,lit?.8:0,'#3a302b')}
 /* bosh: warm from the fire inside */
 lkCone(q,0,0,57,66,44,lit?mix(ir2,'#8a3f22',.5):ir2,{k,z:40,bands:[[36,6,'#4a413c',2]]});irRiv(q,0,0,79,68,k,24);
 if(lit){const t=q.createLinearGradient(0,-38*OK,0,-84*OK);t.addColorStop(0,'rgba(255,110,30,.42)');t.addColorStop(1,'rgba(255,90,20,0)');q.fillStyle=t;q.beginPath();q.ellipse(0,-40*OK,57,57*k,0,0,PI);q.lineTo(-66,-84*OK);q.ellipse(0,-84*OK,66,66*k,0,PI,0,true);q.closePath();q.fill()}
 /* shaft: plate courses with rivets */
 lkCone(q,0,0,66,44,166,lkL(ir,.08),{k,z:84,bands:[[24,3.4,ir2],[58,3.4,ir2],[94,3.4,ir2],[130,3.4,ir2]]});
 for(const z of[86,110,144,180,216,246]){const r=66-22*(z-84)/166;irRiv(q,0,0,z+3,r+1,k,Math.round(r/2.6))}
 q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=1;for(let c=0;c<5;c++){const z0=84+[0,27,61,97,133][c],z1=84+[24,58,94,130,166][c];for(let i=0;i<4;i++){const a=(i+.5+(c&1)*.5)/4.5*PI,r0=66-22*(z0-84)/166,r1=66-22*(z1-84)/166;q.beginPath();q.moveTo(Math.cos(a)*r0,-z0*OK+Math.sin(a)*r0*k);q.lineTo(Math.cos(a)*r1,-z1*OK+Math.sin(a)*r1*k);q.stroke()}}
 /* a copper cooling main up the shaft */
 for(const a of[2.62]){const P_=[];for(const z of[92,170,246]){const r=68-22*(z-84)/166;P_.push([Math.cos(a)*r,Math.sin(a)*r*k,z])}lkPipe(q,P_,4.2,C_.copper)}
 /* galleries: one, then one more per big step */
 const gz=[176,120].slice(0,tier>1?2:1);
 lkCone(q,0,0,44,31,28,ir2,{k,z:250,bands:[[0,4,'#4a413c',2]]});lkCyl(q,0,0,28,24,ir,{k,z:276,bands:[[0,4,C_.copper,2],[18,5,'#4a413c',2.4]],open:'#1a1412'});
 for(const z of gz){const r=66-22*(z-84)/166;irGal(q,0,0,z,r,13,k,1);for(let i=0;i<4;i++){const a=(i+.6)/4.2*PI;q.strokeStyle='#332c28';q.lineWidth=1.8;q.beginPath();q.moveTo(Math.cos(a)*(r+11),-z*OK+Math.sin(a)*(r+11)*k+3);q.lineTo(Math.cos(a)*(r+1),-(z-20)*OK+Math.sin(a)*(r+1)*k);q.stroke()}}
 irGal(q,0,0,268,34,14,k,1);irLadder(q,-31,-84*OK+18,-28,-178*OK+15);irLadder(q,26,-178*OK+14,20,-268*OK+12);
 if(tier>0&&!cold){/* a lamp row on the upper gallery */for(let i=0;i<5;i++){const a=(i+.5)/5*PI,X=Math.cos(a)*47,Y=-268*OK+Math.sin(a)*47*k-11;q.fillStyle='#ffe9a8';q.beginPath();q.arc(X,Y,2,0,TAU);q.fill();q.fillStyle='rgba(255,200,90,.25)';q.beginPath();q.arc(X,Y,5,0,TAU);q.fill()}}
 /* front columns, ring main, tuyere stocks */
 for(const a of[PI*.1,PI*.32,PI*.68,PI*.9])irCol(q,Math.cos(a)*80,Math.sin(a)*38+4,64,7);
 ring(0,PI);
 for(let i=0;i<9;i++){const a=(i+.75)/9.6*PI,x0=Math.cos(a)*84,y0=by+Math.sin(a)*35,x1=Math.cos(a)*58,y1=-34*OK+Math.sin(a)*58*k;lkPipe(q,[[x0*.98,y0+3],[x1,y1]],5,'#a5633a');q.fillStyle='#2b1d17';q.beginPath();q.arc(x1,y1,4,0,TAU);q.fill();q.fillStyle=lit?'#ffc24e':'#3a2a24';q.beginPath();q.arc(x1,y1,2.6,0,TAU);q.fill()}
 for(let i=0;i<12;i++){const a=(i+.5)/12*PI;q.fillStyle='rgba(60,26,14,.55)';q.fillRect(Math.cos(a)*84-1,by+Math.sin(a)*35-5,2,10)}
 /* taphole: an arch with a clay lip */
 irArch(q,46,20,13,17,lit?.75:0,'#5a4032');q.fillStyle=C_.sand;q.beginPath();q.ellipse(50,21,12,4,.25,0,TAU);q.fill();
 irDirt(q,-96,-200,192,250,l,3,{hole:[[0,-300*OK,22,9]]})}
/* the pipes over the furnace top and down to the dust catcher (screen points as before) */
function irTopPipes(q,el){const c='#8d7c70';if(!el){for(const dx of[-16,16])lkPipe(q,[[dx,0,284],[dx,0,346],[18,0,372]],10,c);lkPipe(q,[[18,0,360],[18,0,410],[150,0,410],[150,-134,190]],15,c)
  ;for(const[X,Y]of[[60,-410*OK],[105,-410*OK]]){q.fillStyle='#4a413c';q.fillRect(X-2,Y-9,4,18);irRivL(q,X,Y-7,X,Y+7,4)}q.fillStyle='#4a413c';q.fillRect(9,-392*OK,18,4)}
 else{/* into the side of the dust catcher (it ended in the air under it) */lkPipe(q,[[50,0,96],[50,0,290],[128,0,290]],12,c);q.fillStyle='#4a413c';q.fillRect(121,-290*OK-9,4,18);irRivL(q,123,-290*OK-7,123,-290*OK+7,4)}}
function irDust(q,l){const ir=irIron();for(const s of[-1,1])irCol(q,s*17,5,44,5);lkCone(q,0,0,8,24,26,irIron2(),{z:16});lkCyl(q,0,0,24,62,ir,{z:42,bands:[[0,4,'#4a413c'],[30,3,irIron2()],[56,5,IR.C.copper]]});irRiv(q,0,0,45,25,.36,11);irRiv(q,0,0,75,25,.36,11);lkDome(q,0,-104*OK,24,22,ir);irCol(q,0,8,44,6);irLadder(q,-12,-46*OK+8,-12,-104*OK+7,2.6);irDirt(q,-30,-92,60,105,l,5)}
/* skip bridge: from the ore pit up to the top; pts on the screen */
function irSkipB(q,b,t){const dx=t[0]-b[0],dy=t[1]-b[1],L=hyp(dx,dy),nx=-dy/L,ny=dx/L,at=(k,o,z)=>[lerp(b[0],t[0],k)+nx*o,lerp(b[1],t[1],k)+ny*o+(z||0)];
 /* trestles to the floor */for(const k of[.3,.62]){const p=at(k,0),f=k*(-dy-112);for(const s of[-1,1]){q.strokeStyle='#2a2421';q.lineWidth=5;q.beginPath();q.moveTo(p[0]+s*7,p[1]);q.lineTo(p[0]+s*13,p[1]+f);q.stroke();q.strokeStyle='#76675b';q.lineWidth=2.6;q.beginPath();q.moveTo(p[0]+s*7-.6,p[1]);q.lineTo(p[0]+s*13-.6,p[1]+f);q.stroke()}q.strokeStyle='#4d433c';q.lineWidth=1.8;q.beginPath();for(let i=0;i<3;i++){const a=i/3,c=(i+1)/3,w=u=>7+6*u;q.moveTo(p[0]-w(a),p[1]+f*a);q.lineTo(p[0]+w(c),p[1]+f*c);q.moveTo(p[0]+w(a),p[1]+f*a);q.lineTo(p[0]-w(c),p[1]+f*c)}q.stroke();q.fillStyle='#8b8076';for(const s of[-1,1])q.fillRect(p[0]+s*13-5,p[1]+f-2,10,5)}
 /* girder: lower chord, web, upper chord, sleepers, rails */
 const ln=(o,w,c,z)=>{const a=at(0,o,z),e=at(1,o,z);q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(e[0],e[1]);q.stroke()};
 ln(9,3,'#2a2421',12);q.strokeStyle='#5a4e45';q.lineWidth=2;q.beginPath();const n=16;for(let i=0;i<n;i++){const a=at(i/n,9,2),c=at((i+.5)/n,9,12),e=at((i+1)/n,9,2);q.moveTo(a[0],a[1]);q.lineTo(c[0],c[1]);q.lineTo(e[0],e[1])}q.stroke();
 ln(0,17,'#2f2825');for(let i=0;i<=30;i++){const a=at(i/30,-7),c=at(i/30,7);q.strokeStyle=i%2?'#7a5a38':'#6a4c2f';q.lineWidth=3;q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(c[0],c[1]);q.stroke()}
 ln(-9,3.4,'#8f7d6e');ln(9,3.4,'#6a5c51');ln(-9.8,1,'rgba(255,236,208,.6)');ln(-4,1.7,'#d6cabb');ln(4,1.7,'#d6cabb');
 const a=at(0,-10),e=at(1,-10);q.strokeStyle=irRailC();q.lineWidth=1.3;q.beginPath();for(let i=0;i<=11;i++){const c=at(i/11,-10);q.moveTo(c[0],c[1]);q.lineTo(c[0],c[1]-10)}for(const h of[10,5.5]){q.moveTo(a[0],a[1]-h);q.lineTo(e[0],e[1]-h)}q.stroke()}
/* hot stove */
function irStove(q,l,on){const c=on?'#96806f':'#7c706a';lkCyl(q,0,2,27,8,IR.C.stone,{});lkCyl(q,0,0,24,26,IR.C.brick,{z:8,bands:[[22,4,'#4a413c']]});irBrickC(q,0,0,24,24,9,29,.36,5);lkCyl(q,0,0,23,116,c,{z:34,bands:[[36,3,irIron2()],[74,3,irIron2()],[110,6,IR.C.copper]]});for(const z of[37,72,110])irRiv(q,0,0,z,24,.36,11);
 lkDome(q,0,-150*OK,23.5,34,c);q.fillStyle='#4a413c';q.fillRect(-4,-150*OK-24,8,6);lkCyl(q,0,-150*OK-24+2,5,5,IR.C.copper);
 irGal(q,0,0,112,23,7,.36,1);irLadder(q,11,-34*OK+6,11,-112*OK+7,2.6);irArch(q,-8,0+1,11,14,0,'#3a2a24');q.fillStyle='#4a413c';q.fillRect(12,-48*OK-2,12,8);irDirt(q,-30,-125,60,137,l,7)}
/* coke ovens: one block with two arched doors per step, bunker on top */
function irOven(q,l,lit){lkBox(q,-25,-30,50,48,40,IR.C.brick2,{r:2,top:'#6b5a50'});irBrick(q,-25,18-40*OK,50,40*OK);q.fillStyle='#4a413c';q.fillRect(-26,18-40*OK-2,52,4.5);irRivL(q,-24,18-40*OK,24,18-40*OK,6);q.fillRect(-26,14,52,4);for(const x of[-25,-1.5,22]){q.fillStyle='#4a413c';q.fillRect(x,18-40*OK,3,40*OK);q.fillStyle='rgba(255,236,208,.35)';q.fillRect(x,18-40*OK,.9,40*OK)}
 for(const x of[-12,12])irArch(q,x,14,14,17,lit?.7:0);
 for(const[x,y]of[[-14,-6],[0,-6],[14,-6],[-14,-16],[14,-16]]){lkCyl(q,x,y-40*OK+8,4.5,3,'#5c514b',{open:lit?'#c8501a':'#1a1412'})}
 lkCone(q,0,-14-40*OK,9,16,24,irIron(),{open:'#17120f',bands:[[18,4,irIron2()]]});irDirt(q,-28,-60,56,80,l,11,{hole:[[0,-14-64*OK,12.6,4.6],[-12,6,7,9],[12,6,7,9]]})}
irReg('drawCoke',()=>{const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0,run=rjRun(),cl=rjClosed(),u=rjSupCap('koks')>0?clamp(rate('s:koks')/(rjSupCap('koks')*60),0,1):0,l=irD('koks',-640,200,120,80);
 if(!n){irB('kokh|'+l,-616,196,[60,34,60,34],q=>irHeap(q,46,24,20,70,'koks',5));if(!cl)labFix('koks',t_('KOKS KJØPES INN'),-616,232,10,C.uidim)}
 else{/* the stack stands behind the ovens */const st=()=>{irB('kstk|'+l,-640,182,[16,92,16,12],q=>{lkCyl(q,0,0,12,10,IR.C.stone);lkCone(q,0,0,10,7,104,IR.C.brick,{z:8,bands:[[92,8,'#4a413c'],[40,3,'#4a413c']],open:'#120d0b'});irBrickC(q,0,0,10,8,10,96,.36,5);irDirt(q,-14,-80,28,86,min(4,l+1),2,{hole:[[0,-112*OK,5.6,2.2]]})})};if(cl)st();else lkTall(182,[-660,96,-620,190],st)}
 const lit=run>0&&!cl;for(let i=0;i<n;i++){irB('oven|'+l+'|'+(lit?1:0),-690+i*52,216,[30,72,30,22],q=>irOven(q,l,lit));if(lit){for(const s of[-12,12])irGlow(-690+i*52+s,226,16,14,C.molten,.55*irFl(i*3+s));irGlow(-690+i*52,240,40,12,C.molten,.3);if(!RM)lkSmoke(-690+i*52+14,202,52,.55,'#8d837a',4,.3)}}
 /* the coke bridge: a belt on trestles over the yard; a short belt brings the coke to its head */
 const y0=224,cs=run>0?16+50*u:0,fx=n?-690+(n-1)*52+24:-574;if(fx<-572){irBelt('kf',fx,222,-554,222,cs,(q,L)=>{if(u<.01||!n)return;for(let i=0;i<floor(L/9);i++){const p=((RM?0:T*cs)+i*9)%L;q.fillStyle=i%2?'#3a383a':'#4d494a';SK.circ(q,p,(hsh(i)-.5)*4,2.3);q.fill()}},0)}
 const br=()=>{irB('kbelt|'+irRailC(),-540,y0,[20,8,60,474],q=>{for(let y=40;y<420;y+=74){for(const s of[-1,1]){q.fillStyle='#2a2421';q.fillRect(s*9-2.5,y,5,30);q.fillStyle='#7d6d61';q.fillRect(s*9-2,y,1.6,29);q.fillStyle='#8b8076';q.fillRect(s*9-4,y+28,8,3.5)}q.strokeStyle='#5a4e45';q.lineWidth=1.6;q.beginPath();q.moveTo(-9,y+8);q.lineTo(9,y+26);q.moveTo(9,y+8);q.lineTo(-9,y+26);q.stroke()}
   const S_=(o,w,c)=>{q.strokeStyle=c;q.lineWidth=w;q.lineJoin='round';q.beginPath();q.moveTo(o,0);q.lineTo(o,416);q.lineTo(40+o*.3,440-o*.6);q.stroke()};S_(0,19,'#2a2421');S_(-.5,17,'#7d6d61');S_(0,12,'#211e1d');S_(-8,1,'rgba(255,236,208,.55)');lkBox(q,-13,-4,26,12,16,IR.C.brick2,{r:2});lkBox(q,30,430,22,12,12,irIron2(),{r:2})});
  const pos=d=>d<416?[-540,y0+d]:[-540+(d-416)*.857,y0+416+(d-416)*.514],L=462;g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1;const off=RM?0:T*cs%12;g.beginPath();for(let d=off;d<416;d+=12){g.moveTo(-545,y0+d-2);g.lineTo(-540,y0+d);g.lineTo(-535,y0+d-2)}g.stroke();
  if(n&&u>=.01){const N=27;for(let i=0;i<N;i++){const p=((RM?i/N:T*.08*(.4+u)*140/L+i/N)%1)*L,[X,Y]=pos(p),o=(hsh(i)-.5)*5;g.fillStyle='#0f0e0f';SK.circ(g,X+o,Y+.8,3);g.fill();g.fillStyle=i%2?'#3a383a':'#4d494a';SK.circ(g,X+o-.4,Y-.4,2.4);g.fill()}}};
 if(cl)br();else lkTall(664,[-552,240,-528,640],br)});
irReg('drawCowpers',()=>{const l=irD('cow',-360,220,220,90),cl=rjClosed(),run=rjRun(),on=run>0;if(rjEra()){/* three single-phase transformers */
  for(let i=0;i<3;i++)irB('rjtr|'+l,-450+i*80,236,[38,62,44,14],q=>{lkBox(q,-30,-40,60,44,8,IR.C.stone,{r:2});for(let k=0;k<7;k++)lkBox(q,-29+k*8.6,-8,5,10,26,'#5d6a66',{z:6,r:1});lkBox(q,-27,-36,54,30,34,'#7f8f88',{z:6,r:3});q.fillStyle='#e9b23a';q.beginPath();q.moveTo(0,-15);q.lineTo(7,-3);q.lineTo(-7,-3);q.closePath();q.fill();q.fillStyle='#241c10';q.fillRect(-.9,-11,1.8,5);for(const x of[-14,0,14]){lkCyl(q,x,-22-40*OK,4,5,'#d9c9a8',{});lkCyl(q,x,-22-40*OK,2.4,14,'#b5653a',{z:3})}irDirt(q,-32,-60,64,70,l,17)});
  if(!cl)labFix('mva',Math.round(rjPow()*400)+' MVA',-370,160,9,C.ui);return}
 const lvC=lv('cowper'),n=lvC?min(4,1+floor(lvC/5)):0,act=n?floor((RM?0:T)/5)%n:-1;
 if(!n){/* cold blast: a blowing engine in a brick shed */irB('blow|'+l,-268,240,[44,62,44,10],q=>{lkBox(q,-32,-40,64,40,38,IR.C.brick,{r:2,top:'#7a5a48'});irBrick(q,-32,-38*OK,64,38*OK);lkCyl(q,-20,-26-38*OK,5,22,IR.C.copper,{open:'#1a1412'});q.fillStyle='#4a413c';q.fillRect(-33,-38*OK-2,66,4);lkWin(q,16,-17,10,10,on?1:0);irDirt(q,-34,-62,68,66,l,9)});SK.fan(g,-272,228,10,T,on?10:0);if(!cl)labFix('kaldbl',t_('KALDBLÅST'),-268,254,10,C.uidim)}
 irB('gasm',-300,176,[190,10,170,34],q=>{lkPipe(q,[[150,0],[-180,0]],8,'#8d7c70');for(const X of[-60,30,110]){q.fillStyle='#4a413c';q.fillRect(X-2,-6,4,12);q.fillStyle='#3a322d';q.fillRect(X-1.5,5,3,22)}});
 for(let i=0;i<n;i++){const x=-470+i*70;irB('stove|'+l+'|'+(on?1:0)+irRailC(),x,240,[34,128,34,16],q=>irStove(q,l,on));if(on){if(i===act){irGlow(x+18,212,14,14,C.moltend,.9*irFl(i,.3));g.fillStyle='#ff9a40';SK.circ(g,x+18,212,3);g.fill()}else{irGlow(x-8,234,18,16,C.molten,1*irFl(i*2,.3));irGlow(x-8,248,26,9,C.molten,.35);g.fillStyle='rgba(255,196,90,.9)';SK.circ(g,x-8,236,3.4);g.fill()}}}
 /* gas main along the back (from the dust catcher), hot-blast main in front and down to the ring main */
 const pp=()=>{irB('mains|'+(n?1:0),-300,240,[210,80,170,300],q=>{const G_='#8d7c70';lkPipe(q,[[150,118],[150,-64],[128,-64]],8,G_);if(n){const Y=26;lkPipe(q,[[-190,Y],[86,Y],[86,236],[82,284]],13,'#a5633a');for(let i=0;i<4;i++){if(i>=n)break;const X=-170+i*70;lkPipe(q,[[X+4,8],[X+4,Y]],7,'#a5633a')}for(const X of[-120,-50,30]){q.fillStyle='#5a3020';q.fillRect(X-2,Y-8,4,16)}for(const Z of[70,130]){q.fillRect(78,Z,16,4)}
   for(const[X,Z]of[[-190,Y],[-85,Y],[20,Y],[86,110],[86,180]]){q.fillStyle='#3a322d';q.fillRect(X-2,Z+6,4,18);q.fillStyle='#8b8076';q.fillRect(X-5,Z+23,10,3)}}});
  if(n&&on){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,150,60,.34)';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.setLineDash([12,22]);g.lineDashOffset=RM?0:-T*40;g.beginPath();g.moveTo(-488,266);g.lineTo(-214,266);g.lineTo(-214,476);g.lineTo(-218,520);g.stroke();g.setLineDash([]);g.restore()}};
 if(cl)pp();else{lkTall(480,[-228,170,-140,480],pp)}});
/* ---- electric pig-iron furnace ---- */
function irEl(q,l,lit){const k=irK,c='#6f7a7a';lkCyl(q,0,8,90,9,IR.C.stone,{k:.46});irBrickC(q,0,8,90,90,0,9,.46,4.5);lkCyl(q,0,0,78,22,IR.C.brick,{k,z:4,bands:[[18,4,'#444a4e']]});irBrickC(q,0,0,78,78,5,22,k,5);lkCyl(q,0,0,76,48,c,{k,z:26,top:'#7d8786',bands:[[4,3,'#4f5859'],[24,3,'#4f5859'],[42,7,'#4f5859',3]]});for(const z of[30,52,71])irRiv(q,0,0,z,77,k,30);
 const ty=-74*OK;for(const r of[64,48]){q.strokeStyle='rgba(30,38,40,.45)';q.lineWidth=2;q.beginPath();q.ellipse(0,ty,r,r*k,0,0,TAU);q.stroke()}
 for(let i=0;i<7;i++){const a=(i+.5)/7*PI;if(a<.7)continue;irArch(q,Math.cos(a)*77,Math.sin(a)*77*k-12*OK,8+3*Math.sin(a),9,lit?.6:0,'#3a302b')}
 for(let i=0;i<6;i++){const a=i/6*TAU+.5,x=Math.cos(a)*62,y=ty+Math.sin(a)*62*k;lkCone(q,x,y,4,7,20,'#8b9594',{open:'#241a16'})}
 irArch(q,52,22,14,18,lit?.75:0,'#5a4032');irDirt(q,-96,-60,192,110,l,19)}
const irEE=[[0,-27*.55],[-26,13.5*.55],[26,13.5*.55]];
irReg('drawRJ',()=>{if(rjGone()||!inView(-368,570,560))return;if(FUT()&&futRJ())return;const cl=rjClosed(),run=rjRun(),el=rjEra(),lit=run>0&&!cl,l=irD('rj',RJX,RJY,180,160),X=RJX,Y=RJY,tall=(y,b,f)=>cl?f():lkTall(y,b,f);
 drawOreTrain();drawCoke();drawCowpers();
 const th=SK2.bfTap(X,Y),tx=el?6:0,runr=[[th[0]+tx,th[1]+(el?4:0)],[-200,604],[-150,640],[-112,668]],r2=[[-150,640],[-40,640]];
 /* light on the floor round the furnace, behind everything */
 if(lit)irGlow(X+10,Y+20,190,96,C.moltend,.34*irFl(1,.08));
 irB('runner',-170,620,[100,60,150,66],q=>{const o=p=>p.map(a=>[a[0]+170,a[1]-620]);irChan(q,o(r2),8,20);irChan(q,o(runr),10,26);q.fillStyle='#4a413c';SK.rr(q,48,38,20,12,3);q.fill();irRivL(q,51,40,65,40,5)});
 irB('dust|'+l,-150,426,[34,96,34,18],q=>irDust(q,l));
 if(el){irB('elf|'+l+'|'+(lit?1:0),X,Y,[100,96,100,56],q=>irEl(q,l,lit));
  const ty=Y-74*OK;irEE.forEach(([ex,ey],i)=>{const f=run*irFl(i*2,.35);if(lit){lkMelt(g,X+ex,ty+ey,15,6,.55+.4*f);irGlow(X+ex,ty+ey,34,24,C.molten,.8*f)}});
  for(const[ex,ey]of irEE.slice())irB('elect|'+l,X+ex,Y+ey,[22,146,22,4],q=>{lkCyl(q,0,0,10,136,'#77716c',{z:78,bands:[[12,10,IR.C.copper,3],[62,4,'#4f5859',2],[100,4,'#4f5859',2]]});lkBox(q,-15,-5,30,10,16,'#5d6a66',{z:210,r:2});irDirt(q,-18,-140,36,96,l,4)});
  for(let i=0;i<3;i++){const E=irEE[i];SK.hose(g,-450+i*80,181,-380+i*40,300,X+E[0],Y+E[1]-216*OK,5,'#3a302b',T)}}
 else{irB('bf|'+l+'|'+(lit?1:0)+'|'+min(2,floor(lv('rjsize')/7))+(cl?'c':'')+irRailC(),X,Y,[108,212,108,60],q=>irBF(q,l,lit,min(2,floor(lv('rjsize')/7)),cl));
  if(lit){for(let i=0;i<9;i++){const a=(i+.75)/9.6*PI;irGlow(X+Math.cos(a)*58,Y-34*OK+Math.sin(a)*58*irK,11,11,C.molten,(.5+.5*run)*irFl(i*1.7,.4))}irGlow(X,Y+14,96,34,C.molten,.3*irFl(4))}}
 /* taphole and runners */
 const flow=RJ.tapping&&!cl,fv=irRoll('tap',flow?1:0);if(flow)IR.ov=RJ.overflow;if(fv>.02&&!cl){/* the iron comes and drains away, not all at once */const p=IR.ov?[runr[0],runr[1],runr[2],r2[1]]:runr;g.globalAlpha=fv;irRun(p,8);g.globalAlpha=1}if(flow){irGlow(th[0]+tx,th[1],44,34,C.molten,.9*irFl(8,.2));irGlow(-170,628,90,46,C.moltend,.5);if(!RM)SK.parts(9,1.7,31,T,(f,a,b)=>{g.fillStyle=`rgba(255,${200+50*b|0},130,${1-f})`;const u=(a-.3)*46*f;g.fillRect(th[0]+tx+6+u,th[1]-4-26*b*f+44*f*f,1.8,1.8)})}
 /* pig-casting machine: a chain of moulds between two girders */
 {const x=-40,y0=640,y1=900,mv=RJ.overflow>0&&!cl;irB('pigm',x,y0,[24,24,24,276],q=>{for(let y=30;y<262;y+=58)for(const s of[-1,1]){q.fillStyle='#3a322d';q.fillRect(s*13-2.5,y,5,12)}q.fillStyle='#2a2421';q.fillRect(-14,0,28,262);for(const s of[-1,1]){const k=q.createLinearGradient(s*12-3,0,s*12+3,0);k.addColorStop(0,'#a08e7d');k.addColorStop(1,'#4d433c');q.fillStyle=k;q.fillRect(s*12-3,-2,6,266);irRivL(q,s*12,6,s*12,258,9)}q.fillStyle='#16120f';q.fillRect(-8.6,0,17.2,260)});
  const off=mv&&!RM?(T*40)%16:0;for(let y=y0+off;y<y1-4;y+=16){const k=(y-y0)/(y1-y0),h=mv?clamp(1-k*1.15,0,1):0;g.fillStyle='#4d443e';g.fillRect(x-8,y,16,13);g.fillStyle='#75675b';g.fillRect(x-8,y,16,2);g.fillStyle=h>.03?SK.heat(clamp(.25+h*.75,0,1)):'#2b2623';SK.rr(g,x-5.5,y+3,11,7.5,2);g.fill();if(h>.4){g.fillStyle='rgba(255,246,206,.75)';g.fillRect(x-3.5,y+4.5,6,2)}}
  /* the torpedo tracks cross on a steel deck: the chain runs under them */irB('pigr',x,y0,[20,-36,20,100],q=>{for(const Y of[POS.torpA-y0,POS.torpB-y0]){q.fillStyle='#2a2421';q.fillRect(-15,Y-13,30,27);q.fillStyle='#5a4e45';q.fillRect(-15,Y-13,30,25);irRail(q,-15,14,Y-.5,17)}});
  if(mv){irGlow(x,700,40,90,C.molten,.35);if(!RM)lkSmoke(x,800,6,.7,'#e6e2dc',7,.3)}
  irB('pigh',x,y0,[24,28,24,12],q=>{lkBox(q,-18,-10,36,14,16,irIron2(),{r:2,top:'#4a3a30'});q.fillStyle='#241914';q.fillRect(-14,-17,26,6)});if(mv)irRun([[-60,640],[x-4,632]],5)}
 /* the skip hoist (coke furnace) or the charging belt (electric): in front of the furnace, people walk under it */
 {const top=el?[X-30,Y-128*OK]:[X-24,Y-300*OK],bot=[POS.skip.x+6,POS.skip.y-18],ph=RM?.5:(RJ.skipT*.3)%2,k=ph<1?ph:2-ph,sx=lerp(bot[0],top[0],k),sy=lerp(bot[1],top[1],k);
  tall(626,[bot[0]-6,top[1]-8,top[0],bot[1]],()=>{irB('skipb|'+(el?1:0)+irRailC(),bot[0],bot[1],[30,320,180,30],q=>irSkipB(q,[0,0],[top[0]-bot[0],top[1]-bot[1]]));
   g.strokeStyle='#141110';g.lineWidth=1.1;g.beginPath();g.moveTo(sx,sy-6);g.lineTo(top[0],top[1]-4);g.stroke();
   irB('skipc|'+(ph<1?1:0),sx,sy,[18,24,18,12],q=>{q.fillStyle='#1a1614';for(const s of[-7,7]){SK.circ(q,s,4,3);q.fill()}if(ph<1)irHeapS(q,0,-12,11,7,['#8a4a34','#6b3d33','#a3583c']);q.fillStyle='#6b1f14';q.beginPath();q.moveTo(-13,-12);q.lineTo(13,-12);q.lineTo(9,4);q.lineTo(-9,4);q.closePath();q.fill();const c=q.createLinearGradient(-12,0,12,0);c.addColorStop(0,'#e0683f');c.addColorStop(.5,'#b8432a');c.addColorStop(1,'#6b1f14');q.fillStyle=c;q.beginPath();q.moveTo(-12.4,-11);q.lineTo(12.4,-11);q.lineTo(8.6,3);q.lineTo(-8.6,3);q.closePath();q.fill();q.fillStyle='#f0a070';q.fillRect(-13,-12.4,26,2);irRivL(q,-10,-8,10,-8,5)});
   /* hoist house: winding wheel at the top */if(!el){const wx=top[0]-4,wy=top[1]-10,a=RM?0:RJ.skipT*5;g.strokeStyle='#2a2421';g.lineWidth=3;SK.circ(g,wx,wy,9);g.stroke();g.strokeStyle='#d9a441';g.lineWidth=1.4;SK.circ(g,wx,wy,9);g.stroke();g.beginPath();for(let i=0;i<3;i++){const b=a+i*PI/3;g.moveTo(wx-Math.cos(b)*9,wy-Math.sin(b)*9);g.lineTo(wx+Math.cos(b)*9,wy+Math.sin(b)*9)}g.stroke()}})}
 tall(560,[-320,296,-138,360],()=>{irB('topp|'+(el?1:0)+'|'+l,X,Y,[40,276,174,0],q=>{irTopPipes(q,el);if(el)irDirt(q,30,-194,112,138,l,23);else irDirt(q,-30,-270,200,140,l,23)});
  if(lit&&!el&&!RM&&(T%3)<.5){const u=(T%3)/.5;irGlow(X,Y-300*OK-4,30*u+8,26*u+6,C.molten,.8*(1-u));lkSmoke(X,Y,304,.8*(1-u),'#8a7f78',9,.6)}});
 if(lit&&!RM)lkSmoke(-150,426,116,.35*run,'#c9c2ba',6,.24);
 if(cl){/* closed: grey and dark, as before */g.save();const z0=ZN.rjsup,z1=ZN.rj;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(18,20,24,.42)';g.fillRect(z0.x0,z0.y0,z0.x1-z0.x0,z1.y1-z0.y0);g.restore();g.globalAlpha=.85;SK.box(g,X-60,Y-40,120,28,'rgba(16,19,26,.9)','rgba(255,255,255,.2)',8);txt(t_('NEDLAGT'),X,Y-26,14,C.uidim,800);g.globalAlpha=1}
 else{const t=t_('SKIP')+' '+tf(S.rj.ore)+'/'+skipCap()+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'skip',x:POS.skip.x-w/2,y:POS.skip.y+44,w,h:15,pr:1,ax:POS.skip.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,RJ.starve>1.5?C.danger:C.ui,800,'center',3)})}});

/* ================= torpedo cars (mouth and tilt as SK2.torpedo) ================= */
/* the shell rolls round its long axis when it pours: rivets, rust and slag sit at an angle f on it (0 = top, PI/2 = towards us) and roll along */
function irTorpD(q,L,r,yy,l,ro){const R=dbRng(29977),A=l/4,Y=f=>yy-r*Math.cos(f),g_=q.createLinearGradient(0,yy-r,0,yy+r);g_.addColorStop(.35,'rgba(34,22,15,0)');g_.addColorStop(1,`rgba(34,22,15,${.5*A})`);q.fillStyle=g_;q.fillRect(-L/2,yy-r,L,2*r);
 for(let i=0;i<90;i++){const m=i<22,x=m?(R()-.5)*34:(R()-.5)*L*.94,f0=(m?.55+R()*.5:R()*TAU)+ro,df=m?.3+R()*1.3:.15+R()*R()*1.1,w=m?1.5+R()*3:1+R()*2.2,o=(.3+.55*R())*(.35+.65*A),h=R()*.9,c=m&&i%3?'78,70,64':R()<.6?'134,66,30':'30,24,22';if(h>A)continue;const a=f0%TAU,b=min(PI,a+df);if(a>=PI-.05)continue;const y0=Y(a),y1=Y(b);if(y1-y0<.6)continue;const k=q.createLinearGradient(0,y0,0,y1+.1);k.addColorStop(0,`rgba(${c},${o})`);k.addColorStop(1,`rgba(${c},${m?.25*o:0})`);q.fillStyle=k;q.fillRect(x-w/2,y0,w,y1-y0)}
 for(let i=0;i<44;i++){const x=(R()-.5)*L*.94,f=(R()*TAU+ro)%TAU,w=2+R()*6,h=1.5+R()*3,o=(.1+.22*R())*A,c=R()<.5?'40,32,28':'150,128,104';if(f>PI||A<R()*.8)continue;q.fillStyle=`rgba(${c},${o})`;ell(x,Y(f),w,max(.4,h*Math.sin(f)),q);q.fill()}}
function irTorpB(q,l,ro){ro=ro||0;const L=130,r=18,yy=-16*OK;q.fillStyle='#1d1a19';q.fillRect(-L*.42,-4,L*.84,7);q.fillStyle='#5a5049';q.fillRect(-L*.42,-4,L*.84,1.6);
 for(const s of[-1,1]){const bx=s*L*.32;lkBox(q,bx-20,-7,40,7,10,'#5b4f47',{r:2,z:2});for(const a of[-11,11]){q.fillStyle='#151313';SK.circ(q,bx+a,4,5);q.fill();q.fillStyle='#8f857b';SK.circ(q,bx+a,4,2.8);q.fill();q.fillStyle='#2a2624';SK.circ(q,bx+a,4,1.1);q.fill()}q.fillStyle='#4a413c';q.beginPath();q.moveTo(bx-10,-4);q.lineTo(bx-7,yy+2);q.lineTo(bx+7,yy+2);q.lineTo(bx+10,-4);q.closePath();q.fill()}
 for(const s of[-1,1]){q.fillStyle='#2a2624';SK.circ(q,s*L*.5,yy,6);q.fill();q.fillStyle='#c9793f';SK.circ(q,s*L*.5-.5,yy-.6,4);q.fill()}
 const P=()=>{q.beginPath();q.moveTo(-L/2,yy-5);q.quadraticCurveTo(-L*.4,yy-r,-L*.2,yy-r);q.lineTo(L*.2,yy-r);q.quadraticCurveTo(L*.4,yy-r,L/2,yy-5);q.lineTo(L/2,yy+5);q.quadraticCurveTo(L*.4,yy+r,L*.2,yy+r);q.lineTo(-L*.2,yy+r);q.quadraticCurveTo(-L*.4,yy+r,-L/2,yy+5);q.closePath()};
 const c=irOld()?'#7d6a5e':'#737a80',k=q.createLinearGradient(0,yy-r,0,yy+r);k.addColorStop(0,lkL(c,.36));k.addColorStop(.2,lkL(c,.5));k.addColorStop(.5,c);k.addColorStop(1,lkL(c,-.66));q.fillStyle=k;P();q.fill();q.save();P();q.clip();
 const e=q.createLinearGradient(-L/2,0,L/2,0);e.addColorStop(0,'rgba(255,240,215,.2)');e.addColorStop(.25,'rgba(0,0,0,0)');e.addColorStop(.75,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,.5)');q.fillStyle=e;q.fillRect(-L/2,yy-r,L,2*r);
 for(const x of[-.3,-.16,.16,.3]){q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x*L-2.4,yy-r,5.6,2*r);q.fillStyle=lkL(c,.12);q.fillRect(x*L-2.8,yy-r,4.6,2*r);const b=q.createLinearGradient(0,yy-r,0,yy+r);b.addColorStop(0,'rgba(255,240,215,.4)');b.addColorStop(.4,'rgba(0,0,0,0)');b.addColorStop(1,'rgba(0,0,0,.6)');q.fillStyle=b;q.fillRect(x*L-2.8,yy-r,4.6,2*r);for(let i=0;i<22;i++){const f=(i/22*TAU+ro)%TAU;if(f>.25&&f<PI-.25)irRivL(q,x*L-.4,yy-r*Math.cos(f),x*L-.4,yy-r*Math.cos(f))}}
 const h=q.createRadialGradient(0,yy-r*.5,2,0,yy-r*.3,30);h.addColorStop(0,'rgba(150,60,20,.5)');h.addColorStop(1,'rgba(150,60,20,0)');q.fillStyle=h;q.fillRect(-34,yy-r,68,2*r);if(l)irTorpD(q,L,r,yy,l,ro);q.restore()}
/* turning to pour and back takes a moment */
const irRoll=(i,to)=>{const k='ro'+i,o=IR[k]||(IR[k]={v:to,t:T}),d=clamp(T-o.t,0,.2)*2.6;o.t=T;o.v=RM?to:o.v<to?min(to,o.v+d):max(to,o.v-d);return o.v};
irReg('drawTorps',()=>{G.torpPour=null;if(era()>=8){drawP5Cars();return}const e7=era()===7;if(rjClosed()&&!e7||!inView(e7?-200:220,700,e7?900:700))return;const l=irD('torp',200,700,300,40);
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;const x=t.x,k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring,ro=irRoll(t.i,pour?.9:0),yy=y-16*OK,rb=Math.round(ro*10)/10;
  irB('torp|'+l+(irOld()?1:2)+'|'+rb,x,y,[72,32,72,14],q=>irTorpB(q,l,rb));dpB(x-62,y-12,124,22,30);
  /* wheels turn */{const ph=x/5;g.strokeStyle='rgba(240,226,208,.7)';g.lineWidth=1.1;g.beginPath();for(const s of[-1,1])for(const a of[-11,11]){const X=x+s*41.6+a;g.moveTo(X-Math.cos(ph)*3.6,y+4-Math.sin(ph)*3.6);g.lineTo(X+Math.cos(ph)*3.6,y+4+Math.sin(ph)*3.6)}g.stroke()}
  const my=yy-17*.55*Math.cos(ro)+17*.7*Math.sin(ro),ry=5+3*Math.sin(ro);g.fillStyle='#3a2c25';ell(x,my+1,15,ry+3);g.fill();g.fillStyle='#8f6a50';ell(x,my,14,ry+2);g.fill();g.fillStyle='#2a1a14';ell(x,my,11,ry);g.fill();
  if(t.load>.02){lkMelt(g,x,my+.4,9.5,ry-1.4,.5+.5*min(1,k*2+.3));irGlow(x,my,30+12*k,20,C.molten,.45+.3*k);irGlow(x,y+6,64,18,C.moltend,.22*(.4+k))}
  if(pour&&ro>.6)G.torpPour=[x+9,y-16*OK-17*.55*Math.cos(ro)+17*.7*Math.sin(ro)];
  if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:x-w/2,y:y-48,w,h:15,pr:0,ax:x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.moltenhi,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow){const ty=POS.torpA-16*OK-9;if(e7)stream(ESFG.x1+8,ESFG.cy-26,tc.x,ty,.6);else stream(-112,668,tc.x,ty,.6);irGlow(tc.x,ty,46,36,C.molten,.8*irFl(3,.2))}});

/* ================= ladles: the melt lies where the old round ladle had its centre ================= */
function irLadB(q,l,s){const r=26,c=irOld()?'#7b6659':'#6b727a',H=33;/* foot 13 below, rim 7 above */q.save();q.scale(s,s);
 for(const sg of[-1,1]){q.fillStyle='#241f1d';SK.circ(q,sg*(r+1.5),1,5);q.fill();q.fillStyle='#b08a5c';SK.circ(q,sg*(r+1.5)-.6,.4,3.4);q.fill();q.fillStyle='#4a3a2c';SK.circ(q,sg*(r+1.5),1,1.3);q.fill()}
 lkCone(q,0,13,20.5,r,H,c,{bands:[[1,4,lkL(c,-.25)],[13,4,lkL(c,-.12)],[27,6,lkL(c,-.05),2]],top:'#a98a72'});irRiv(q,0,13,14.5,24,.36,14);irRiv(q,0,13,29.5,27.5,.36,16);
 irDirt(q,-r-6,-18,2*r+12,42,l,31,{soot:0});/* before the mouth: nothing runs over the dark inside */const ry=13-H*OK;q.fillStyle='#8a5a44';ell(0,ry,r-3,(r-3)*.36,q);q.fill();q.fillStyle='#1d1310';ell(0,ry+.6,r-5.5,(r-5.5)*.36,q);q.fill();q.restore()}
/* rot: tipped towards the lip on the right; the melt stays level and gathers at the low side */
function irLadle(x,y,r,fill,id,l,rot){const s=r/26,ry=-7.5*s,B=()=>irB('lad|'+l+'|'+(irOld()?1:2)+'|'+s.toFixed(2),x,y,[38*s,22*s,38*s,24*s],q=>irLadB(q,l,s));
 if(rot>.01){const c=Math.cos(rot),n=Math.sin(rot),mx=x-ry*n,my=y+ry*c;g.save();g.translate(x,y);g.rotate(rot);g.translate(-x,-y);B();g.restore();if(fill>.01){g.save();g.beginPath();g.ellipse(mx,my,20.5*s,20.5*.36*s,rot,0,TAU);g.clip();const X=mx+7*s*rot/.32,Y=my+4.5*s*rot/.32,k=g.createRadialGradient(X,Y,1,X,Y,20*s);k.addColorStop(0,'#fff6d0');k.addColorStop(.55,'#ffb53c');k.addColorStop(1,'#e2520f');g.fillStyle=k;ell(X,Y,20.5*s,8.6*s);g.fill();g.restore();irGlow(mx,my,34*s,24*s,C.molten,.6*irFl(id*3,.1))}return}
 B();if(fill>.01){const f=clamp(fill,0,1),dy=(1-f)*5*s;g.save();ell(x,y+ry+.6,20.5*s,20.5*.36*s);g.clip();
  g.fillStyle='#5a2413';g.fillRect(x-22*s,y+ry-9*s,44*s,18*s);const k=g.createRadialGradient(x-4*s,y+ry+dy,1,x,y+ry+dy,20*s);k.addColorStop(0,mix('#ff9a30','#fff6d0',.4+.6*f));k.addColorStop(.55,mix('#d8540f','#ffb53c',.4+.6*f));k.addColorStop(1,'#e2520f');g.fillStyle=k;ell(x,y+ry+dy,20.5*s,20.5*.36*s);g.fill();
  /* drifting slag skin */for(let i=0;i<5;i++){const a=i*1.3+(RM?0:T*.12)+id,q=(.3+.5*hsh(i+2))*16*s;g.fillStyle='rgba(120,54,24,.5)';ell(x+Math.cos(a)*q,y+ry+dy+Math.sin(a)*q*.36,4.6*s,1.5*s);g.fill()}g.restore();
  irGlow(x,y+ry,34*s,24*s,C.molten,(.35+.3*f)*irFl(id*3,.1))}}
/* a low rail car: footprint w×h round x,y */
function irCar(x,y,w,h,l){irB('car|'+w+'|'+h+'|'+l+irRailC(),x,y,[w/2+8,h/2+6,w/2+8,h/2+8],q=>{for(const a of[-1,1])for(const b of[-1,1]){q.fillStyle='#161413';SK.rr(q,a*w*.34-7,b*(h/2-1)-4+(b>0?2:0),14,8,3);q.fill();q.fillStyle='#8f857b';q.fillRect(a*w*.34-4,b*(h/2-1)-2+(b>0?2:0),8,2)}lkBox(q,-w/2,-h/2+4,w,h-10,12,irOld()?'#6a5a4f':'#5c646c',{r:3});SK.hazardBar(q,-w/2+2,h/2-6-5.4,w-4,4);irDirt(q,-w/2,-h/2-4,w,h,l,37)})}
irReg('drawLadle',L=>{if(FUT())return lkOld('drawLadle',drawLadle,L);if(!inView(L.x,L.y,60))return;const ca=L.state==='carried';if(ca)dpC(L.x+44,L.y+24,27,2);else dpC(L.x,L.y+12,22,40);const f=L.sm>0?clamp(L.steel/L.sm,0,1):0,l=irD('lad'+L.i,L.x,L.y,50,50),
  car=!carOn()&&(L.state==='park'||L.state==='filling'||(L.state==='await'&&hyp(L.x-POS.tap.x,L.y-POS.tap.y)<30));
 if(car)irCar(L.x,L.y,66,52,l);if(!ca&&L.steel>.05)irGlow(L.x,L.y+22,70,26,C.moltend,.3*f);
 irLadle(L.x,L.y,26*(ca?1.12:1),L.steel>.01?max(.15,f):0,L.i,l);
 if(L.steel>.05&&L.state!=='filling'){const t=tf(L.steel)+' t';ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:L.x-w/2,y:L.y-50,w,h:16,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,11,C.moltenhi,800,'center',3)})}});
/* the ladle itself with its hook: at rest it stands on its car; in the air it is drawn after the furnace (drawHMPour), or the gallery cut it off */
function irHML(p,hot,f,l){
 if(p.lift>0){for(const s of[-1,1])irChain(p.x+s*8,p.y-170,p.x+s*8,p.y-44);irB('hook',p.x,p.y,[36,56,36,10],q=>{for(const s of[-1,1]){q.strokeStyle='#2a2421';q.lineWidth=4;q.beginPath();q.moveTo(s*26,-38);q.lineTo(s*28,2);q.stroke();q.strokeStyle='#8f7d6e';q.lineWidth=2;q.stroke()}lkBox(q,-31,-44,62,6,10,irOld()?'#8a5a34':'#d8a71e',{r:2});irRivL(q,-26,-40,26,-40,8)})}
 irLadle(p.x,p.y,24*(1+.12*p.lift),hot?max(.25,f):0,9,l,irRoll('hm',p.pour?.32:0));}
irReg('drawHMStation',()=>{if(FUT())return lkOld('drawHMStation',drawHMStation);if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const p=hmLadlePos(),hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1),l=irD('hm',hp.x,hp.y,60,60),hot=S.hm>.05||p.pour;
 irCar(hp.x,hp.y,62,50,l);dpB(hp.x-31,hp.y-25,62,50,14);if(p.lift>.05)dpC(p.x+40*p.lift,p.y+20*p.lift,25,4);else dpC(p.x,p.y+10,21,38);
 if(hot)irGlow(hp.x,hp.y+22,70,26,C.moltend,.28*(.4+f));
 if(p.lift<=.05)irHML(p,hot,f,l);
 const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;
 LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.moltenhi,800,'center',3)})});
irReg('drawHMPour',()=>{if(!usesHM())return;const p=hmLadlePos();if(p.lift>.05&&!FUT()&&LK.drawHMStation&&inView(p.x,p.y,200))irHML(p,S.hm>.05||p.pour,clamp(S.hm/hmCap(),0,1),irD('hm',POS.hmL.x,POS.hmL.y,60,60));if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220)){stream(G.torpPour[0],G.torpPour[1],p.x-3,p.y-6,.6);irGlow(p.x-3,p.y-6,44,30,C.molten,.7*irFl(5,.2))}
 if(!p.pour||!p.to)return;stream(p.x+16,p.y-8,p.to[0],p.to[1],.75);irGlow(p.to[0],p.to[1],60,48,C.molten,.8*irFl(6,.2))});

/* ================= converters: a riveted pear on trunnions; SK2.convPt gives the axis (mouth at 1.05, LD taphole at .78) =================
   (23.12, Ørjan's film) Everything on the shell has a place on the body: s along the axis (−1 bottom … 1.05 mouth) and a round it (PI/2 = the
   trunnion that faces us). irVq turns a place into a screen point, so rivets, seams, rust, soot and slag turn with the shell, get narrow
   towards the edge and go behind it. The light does not turn: every thin ring gets its colours from the true direction of its surface. */
const irKV=.46,irVL=[-.76,.36,.54],irVN=9;
/* the vessel in four parts: lower shell, trunnion belt, upper shell with the cone, rim: [from, to, radius factor] */
const irVPart=[[-1,-.1,1],[-.1,.16,1.07],[.16,.9,1],[.9,1.05,1.14]];
const irVr=(s,p)=>(p===3?.5:dbConvP(s))*irVPart[p][2];
const irVsl=(s,p)=>p===1||p===3?0:(dbConvP(min(.9,s+.07))-dbConvP(max(-1,s-.07)))/(min(.9,s+.07)-max(-1,s-.07));
/* place → [x, y, how much it faces the viewer (<0 = behind)] */
function irVq(R,tl,s,a,p,rk){const ct=Math.cos(tl),st=Math.sin(tl),r=irVr(s,p)*(rk||1),c=Math.cos(a),d=Math.sin(a),k=irVsl(s,p),n=1/Math.sqrt(1+k*k),z=-k*n;
 return[R*(s*st+c*ct*r),R*(-(1.15+s*ct)*OK+(c*st*OK+d*irKV)*r),(d*n*OK+(z*ct-c*st*n)*irKV)/.772]}
function irSl(R,tl,s,p,rk){const P=[],a=Math.atan2(OK,-Math.sin(tl)*irKV);for(let i=0;i<36;i++)P.push(irVq(R,tl,s,a+i/36*TAU,p,rk));return P}
function irPoly(q,P){q.beginPath();P.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath()}
/* colour of a surface: k = how much it looks at the light; then dirt mixed in */
const irVc=(c,k,m,a)=>{const u=k>.36?min(.5,(k-.36)*.85):max(-.72,(k-.36)*.72),t=u>0?255:0,w=Math.abs(u);return'rgb('+[0,1,2].map(i=>{const v=c[i]+(t-c[i])*w;return Math.round(v+(m[i]*(1+u*.8)-v)*a)}).join()+')'};
/* the marks of a shell, once and for all: every mark has a place, a size and a dirt level where it comes */
function irVMk(ld){const key='vm'+(ld?1:0);if(IR[key])return IR[key];const R=dbRng(ld?43977:41977),L=[],J=[.9,.9,.7,.44,-.1,-.34,-.62];
 for(let i=0;i<170;i++){const j=R()<.5,s=j?J[floor(R()*J.length)]:-.7+R()*1.6,l=.12+R()*R()*.6;L.push({t:0,s,a:R()*TAU,l,w:(1+R()*2.4)/72,c:R()<.6?'134,66,30':'30,24,22',o:.35+.6*R(),h:R()*.9})}
 /* frozen slag that ran over the rim */for(let i=0;i<22;i++)L.push({t:0,s:1.05,a:R()*TAU,l:.08+R()*.34,w:(3+R()*4.5)/72,c:R()<.6?'74,66,60':'52,42,38',o:.6+.35*R(),h:R()*.8});
 for(let i=0;i<130;i++)L.push({t:1,s:-.93+R()*1.94,a:R()*TAU,w:(2+R()*8)/72,l:(1.5+R()*4)/72,c:R()<.55?'40,32,28':'150,128,104',o:.12+.24*R(),h:R()*.9});
 /* grease and rust under the two trunnions */for(const b of[PI/2,PI*1.5])for(let i=0;i<9;i++)L.push({t:0,s:.05-R()*.12,a:b+(R()-.5)*.62,l:.14+R()*.4,w:(1.6+R()*3)/72,c:i%3?'134,66,30':'24,19,17',o:.5+.4*R(),h:R()*.7});
 return IR[key]=L}
function irVMark(q,R,tl,ld,p,A){const[lo,hi]=irVPart[p];for(const m of irVMk(ld)){if(m.h>=A*1.05)continue;const o=m.o*min(1,.35+.65*A)*min(1,(A*1.05-m.h)*5);
  if(m.t){if(m.s<lo||m.s>hi)continue;const c=irVq(R,tl,m.s,m.a,p);if(c[2]<.02)continue;const e=.05,u=irVq(R,tl,m.s,m.a+e,p),v=irVq(R,tl,min(hi,m.s+e),m.a,p),ka=m.w/e/irVr(m.s,p),ks=m.l/e;q.save();q.transform((u[0]-c[0])*ka,(u[1]-c[1])*ka,(v[0]-c[0])*ks,(v[1]-c[1])*ks,c[0],c[1]);q.beginPath();q.arc(0,0,1,0,TAU);q.restore();q.fillStyle=`rgba(${m.c},${(o*min(1,c[2]*4)).toFixed(3)})`;q.fill();continue}
  const sa=min(m.s,hi),sb=max(m.s-m.l,lo);if(sa-sb<.012)continue;const f=irVq(R,tl,(sa+sb)/2,m.a,p)[2];if(f<.02)continue;
  const n=Math.ceil((sa-sb)/.07),E=[],B=[];for(let i=0;i<=n;i++){const s=lerp(sa,sb,i/n),t=(m.s-s)/m.l,w=m.w*(1-t*.6)/2/max(.2,irVr(s,p)),a=m.a+Math.sin(t*4+m.h*9)*.012;E.push(irVq(R,tl,s,a-w,p));B.push(irVq(R,tl,s,a+w,p))}
  const x=irVq(R,tl,m.s,m.a,p),y=irVq(R,tl,m.s-m.l,m.a,p);if(hyp(x[0]-y[0],x[1]-y[1])<.6)continue;const al=o*min(1,f*4),k=q.createLinearGradient(x[0],x[1],y[0],y[1]);k.addColorStop(0,`rgba(${m.c},${al.toFixed(3)})`);k.addColorStop(.4,`rgba(${m.c},${(al*.72).toFixed(3)})`);k.addColorStop(1,`rgba(${m.c},0)`);q.fillStyle=k;irPoly(q,E.concat(B.reverse()));q.fill()}}
function irVes(q,R,tl,ld,hot,o){o=o||{};const A=(o.l||0)/4,ct=Math.cos(tl),st=Math.sin(tl),al=Math.hypot(ct*OK,st),px=ct*OK/al,py=st/al,a0=Math.atan2(OK,-st*irKV),C2=[ld?'#7a828a':'#84695a',ld?'#87909a':'#9c7354',ld?'#7a828a':'#84695a',ld?'#5f676f':'#6a5447'].map(hx),DK=[30,21,16],
  /* the visible half of a ring from edge to edge: where the colour stops lie across the axis */SA=[];for(let i=0;i<irVN;i++){const u=(i/(irVN-1)-.5)*PI;SA.push([.5+Math.sin(u)/2,Math.cos(a0+u),Math.sin(a0+u)])}
 const um=Math.cos(a0)*ct*px+(Math.cos(a0)*st*OK+Math.sin(a0)*irKV)*py,uo=(Math.cos(a0+PI/2)*ct*px+(Math.cos(a0+PI/2)*st*OK+Math.sin(a0+PI/2)*irKV)*py);
 const ring=(s0,s1,p,c,g)=>{const s=(s0+s1)/2,k=irVsl(s,p),n=1/Math.sqrt(1+k*k),z=-k*n,r=irVr(s,p)*R*uo,[mx,my]=[R*s*st,-R*(1.15+s*ct)*OK],G_=q.createLinearGradient(mx-px*r,my-py*r,mx+px*r,my+py*r);
  for(const[u,ca,sa]of SA)G_.addColorStop(u,irVc(c,(ca*ct*n+st*z)*irVL[0]+sa*n*irVL[1]+(ct*z-ca*st*n)*irVL[2],DK,g));/* only the part we can see: from edge to edge of the surface (a cone turned towards us shows more than half) */const e=Math.acos(clamp(-z*ct*irKV/n/Math.hypot(OK,st*irKV),-1,1))+.06,P=[];for(let i=0;i<=18;i++)P.push(irVq(R,tl,s0,a0-e+i/9*e,p));for(let i=18;i>=0;i--)P.push(irVq(R,tl,s1,a0-e+i/9*e,p));irPoly(q,P);q.fillStyle=G_;q.fill()};
 const lid=(s,p,c,g)=>{irPoly(q,irSl(R,tl,s,p));q.fillStyle=irVc(c,(st*irVL[0]+ct*irVL[2])*.55+.16,DK,g);q.fill()},
  riv=(s,p)=>{for(let i=0;i<28;i++){const v=irVq(R,tl,s,i/28*TAU,p,1.008);if(v[2]>.05){const e=min(1,v[2]*3);q.fillStyle=`rgba(0,0,0,${.4*e})`;q.fillRect(v[0]-.5,v[1]-.1,1.8,1.8);q.fillStyle=`rgba(255,236,208,${.5*e})`;q.fillRect(v[0]-.8,v[1]-.8,1.3,1.3)}}},
  seam=(s,p,w,a)=>{q.strokeStyle=`rgba(0,0,0,${a})`;q.lineWidth=w;q.beginPath();let on=0;for(let i=0;i<=72;i++){const v=irVq(R,tl,s,a0-PI+i/72*TAU,p);if(v[2]>0){on?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]);on=1}else on=0}q.stroke()},
  /* soot at the foot and round the mouth, more with the dirt */soil=s=>{const b=clamp((-.05-s)/.95,0,1),m=clamp((s-.35)/.6,0,1);return min(.75,b*(.22+.45*A)+m*m*.5*A+.05*A)};
 /* wind box and blast pipe (Bessemer) under the bottom */
 if(!ld){const T_=(s0,s1,r)=>{const P=[];for(const s of[s0,s1])for(let i=0;i<28;i++){const a=i/28*TAU,c=Math.cos(a),d=Math.sin(a);P.push([R*(s*st+c*ct*r),R*(-(1.15+s*ct)*OK+(c*st*OK+d*irKV)*r)])}irPoly(q,dpHull(P));const w=R*r*uo,x=R*s0*st,y=-R*(1.15+s0*ct)*OK,G_=q.createLinearGradient(x-px*w,y-py*w,x+px*w,y+py*w);for(const[u,ca,sa]of SA)G_.addColorStop(u,irVc([92,74,64],ca*ct*irVL[0]+sa*irVL[1]-ca*st*irVL[2],DK,.15+.35*A));q.fillStyle=G_;q.fill()};T_(-1.16,-.94,.42);T_(-1.04,-.92,.5)}
 for(let p=0;p<4;p++){const[lo,hi]=irVPart[p],n=[24,3,18,2][p],S_=i=>{const u=i/n;return lerp(lo,hi,p?u:u*u*.62+u*.38)};for(let i=0;i<n;i++){const s0=S_(i),s1=S_(i+1);ring(i?s0-.02:s0,s1,p,C2[p],p===3?.45*A:soil((s0+s1)/2))}
  if(p===0){seam(-.62,0,1.1,.3);seam(-.34,0,1.1,.3);seam(-.125,0,3,.22)}else if(p===2){seam(.44,2,1.1,.3);seam(.7,2,1.1,.3);seam(.875,2,3,.2)}else lid(hi,p,C2[p],p===3?.5*A:.3*A);
  irVMark(q,R,tl,ld,p,A);
  if(p===0){riv(-.57,0);riv(-.29,0)}else if(p===1){riv(-.05,1);riv(.11,1);/* the plate that carries the trunnion pin: it turns with the shell */{const a=PI/2,c=irVq(R,tl,.03,a,1),u=irVq(R,tl,.03,a+.05,1),v=irVq(R,tl,.08,a,1),k=.3,U=[(u[0]-c[0])/.05/irVr(.03,1)*k,(u[1]-c[1])/.05/irVr(.03,1)*k],V=[(v[0]-c[0])/.05*k,(v[1]-c[1])/.05*k],at=(b,r)=>[c[0]+(U[0]*Math.cos(b)+V[0]*Math.sin(b))*r,c[1]+(U[1]*Math.cos(b)+V[1]*Math.sin(b))*r],E=r=>{const P=[];for(let i=0;i<28;i++)P.push(at(i/28*TAU,r));return P};
    irPoly(q,E(1.05).map(e=>[e[0]+1,e[1]+1.6]));q.fillStyle='rgba(0,0,0,.35)';q.fill();irPoly(q,E(1));q.fillStyle=irVc(C2[1],.42,DK,.1+.3*A);q.fill();q.strokeStyle='rgba(255,240,220,.3)';q.lineWidth=1;q.stroke();for(let i=0;i<10;i++){const e=at(i/10*TAU,.84);q.fillStyle='rgba(0,0,0,.45)';SK.circ(q,e[0]+.4,e[1]+.6,1.5);q.fill();q.fillStyle='rgba(255,236,208,.55)';SK.circ(q,e[0]-.2,e[1]-.3,1);q.fill()}
    if(A)for(let i=0;i<5;i++){const b=i*2.2+.7,e=at(b,.62+.2*hsh(i)),z=at(b+.3,1.02);q.strokeStyle=i%2?`rgba(24,19,17,${.6*A})`:`rgba(134,66,30,${.7*A})`;q.lineWidth=1.6+2*hsh(i+4);q.beginPath();q.moveTo(e[0],e[1]);q.lineTo(z[0],z[1]);q.stroke()}}}
  else if(p===2){riv(.49,2);riv(.75,2);if(ld)irVTap(q,R,tl,o.tap)}else riv(.97,3)}
 /* fire light on the shoulder */if(hot>0){const m=SK2.convPt(0,0,R,tl,1.05),h=q.createRadialGradient(m[0],m[1],R*.3,m[0],m[1],R*1.1);h.addColorStop(0,`rgba(255,120,30,${.6*hot})`);h.addColorStop(1,'rgba(255,90,20,0)');q.save();q.globalCompositeOperation='source-atop';q.fillStyle=h;q.fillRect(-R*2,-R*3,R*4,R*5);q.restore()}
 /* the mouth: lining, a crust of frozen slag on it, the dark inside */
 if(ct>-.12){const m=SK2.convPt(0,0,R,tl,1.05),E=k=>irSl(R,tl,1.05,3,k*.86);irPoly(q,E(1));q.fillStyle=irVc([138,90,68],st*irVL[0]*.6+.3,DK,.35*A);q.fill();
  if(A){const L=dbRng(ld?7:9);for(let i=0;i<26;i++){const a=L()*TAU,k=.8+L()*.26,z=(1.6+L()*3.4)*(.5+.5*A),h=L(),c=L()<.6?'82,72,64':'46,36,32';if(h>A)continue;const v=irVq(R,tl,1.05,a,3,k*.86);q.save();q.transform(ct,st*OK,0,irKV,v[0],v[1]);q.beginPath();q.ellipse(0,0,z*1.5,z,a+PI/2,0,TAU);q.restore();q.fillStyle=`rgba(${c},.85)`;q.fill()}}
  irPoly(q,E(.82));q.fillStyle='#1b100c';q.fill();if(hot>0){const k=q.createRadialGradient(m[0],m[1],0,m[0],m[1],R*.44);k.addColorStop(0,`rgba(255,246,208,${.95*hot})`);k.addColorStop(.5,`rgba(255,170,60,${.95*hot})`);k.addColorStop(1,`rgba(214,66,12,${.9*hot})`);q.fillStyle=k;q.fill()}}}
/* LD taphole: a short iron collar on the cone, on the shell's surface; it slides onto the place where the stream starts (convTap) as the tap tilt ends */
function irVTap(q,R,tl,tap){const a=.568,s=.78,c=irVq(R,tl,s,a,2),u=irVq(R,tl,s,a+.05,2),v=irVq(R,tl,s+.05,a,2),t=SK2.convTap(0,0,R,tl),w=ease(clamp((tl-.2)/.75,0,1)),x=lerp(c[0],t[0],w),y=lerp(c[1],t[1],w),r=irVr(s,2),E=(k,dx,dy)=>{q.save();q.transform((u[0]-c[0])/.05/r*k,(u[1]-c[1])/.05/r*k,(v[0]-c[0])/.05*k,(v[1]-c[1])/.05*k,x+dx,y+dy);q.beginPath();q.arc(0,0,1,0,TAU);q.restore();q.fill()};if(c[2]<.03&&!tap)return;
 q.fillStyle='rgba(0,0,0,.4)';E(.125,1,1.6);q.fillStyle='#5b524b';E(.112,0,0);q.fillStyle='#3a322d';E(.092,.4,.6);q.fillStyle=tap?'#fff0b8':'#1c1210';E(.068,0,0)}
/* what stands still: foundation, gallery behind, back bearing */
function irConvBack(q,R,ld,l){const w=R*1.36;lkBox(q,-w,-R*.62,2*w,R*1.5,10,IR.C.stone,{r:6,top:'#6f655c'});irBrick(q,-w+3,R*.88-6.2,2*w-6,6.2,3.4);
 /* slag pit under the vessel */q.fillStyle='#2a201b';ell(0,R*.12-6,R*.98,R*.42,q);q.fill();q.strokeStyle='rgba(255,226,190,.25)';q.lineWidth=1.2;ell(0,R*.12-6,R*.98,R*.42,q);q.stroke();
 const z=R*1.28,yb=-R*.74;for(const x of[-1.2,-.4,.4,1.2])irCol(q,x*R,yb+8,z,6);lkBox(q,-R*1.36,yb-8,R*2.72,18,6,irOld()?'#6a5a4f':'#66707a',{z,r:2});lkRail(q,-R*1.34,yb-7,R*1.34,yb-7,z+6,irRailC());
 /* steam and blast mains along the gallery */lkPipe(q,[[-R*1.5,yb+14,8],[-R*1.5,yb+14,z-16],[R*.9,yb+14,z-16]],7,IR.C.copper);irLadder(q,R*1.24,yb+10,R*1.24,yb+8-z*OK);
 for(const x of[-1.1,1.1]){lkWin(q,x*R-4,yb+2-z*OK+9,8,8,1)}irDirt(q,-R*1.55,-R*1.7,R*3.1,R*2.6,l,47)}
/* front bearing stand with the tilting gear on the pin */
function irConvFront(q,R,l){const py=-1.15*R*OK+.5*R,fy=R*.72;for(const s of[-1,1]){q.strokeStyle='#241e1b';q.lineWidth=R*.15;q.beginPath();q.moveTo(s*R*.06,py);q.lineTo(s*R*.36,fy);q.stroke();q.strokeStyle=s<0?'#a08a78':'#5c4e45';q.lineWidth=R*.1;q.beginPath();q.moveTo(s*R*.06,py);q.lineTo(s*R*.36,fy);q.stroke();irRivL(q,s*R*.12,py+R*.24,s*R*.33,fy-4,5)}
 q.strokeStyle='#3a312c';q.lineWidth=3.4;q.beginPath();q.moveTo(-R*.22,lerp(py,fy,.6));q.lineTo(R*.22,lerp(py,fy,.6));q.stroke();for(const s of[-1,1])lkBox(q,s*R*.36-R*.15,fy-5,R*.3,8,7,'#6a5a4f',{r:2});irDirt(q,-R*.6,py,R*1.2,fy-py+6,l,53)}
function irGear(q,x,y,r,a,c){q.save();q.translate(x,y);q.fillStyle='#231d1a';q.beginPath();const n=16;for(let i=0;i<n;i++){const b=a+i/n*TAU,h=TAU/n;q.lineTo(Math.cos(b)*r*1.14,Math.sin(b)*r*1.14);q.lineTo(Math.cos(b+h*.45)*r*1.14,Math.sin(b+h*.45)*r*1.14);q.lineTo(Math.cos(b+h*.5)*r*.96,Math.sin(b+h*.5)*r*.96);q.lineTo(Math.cos(b+h*.95)*r*.96,Math.sin(b+h*.95)*r*.96)}q.closePath();q.fill();const k=q.createLinearGradient(-r,-r,r,r);k.addColorStop(0,lkL(c,.5));k.addColorStop(.5,c);k.addColorStop(1,lkL(c,-.5));q.fillStyle=k;SK.circ(q,0,0,r*.92);q.fill();q.fillStyle='#2a221e';for(let i=0;i<5;i++){const b=a+i/5*TAU;SK.circ(q,Math.cos(b)*r*.56,Math.sin(b)*r*.56,r*.18);q.fill()}q.fillStyle=lkL(c,.25);SK.circ(q,0,0,r*.27);q.fill();q.fillStyle='#231d1a';SK.circ(q,0,0,r*.1);q.fill();q.restore()}
/* the blow: a flame of three tongues inside each other, rising out of the round mouth */
function irFlame(x,y,W,H,s,ld){const tw=RM?0:Math.sin(T*5+s);for(const[k,h,a,b,c]of[[1,1,'rgba(255,120,30,.75)','rgba(255,84,16,.35)','rgba(200,50,10,0)'],[.74,.8,'rgba(255,186,70,.95)','rgba(255,150,40,.7)','rgba(255,110,20,0)'],[.46,.58,'rgba(255,252,232,1)','rgba(255,232,150,.85)','rgba(255,190,70,0)']]){const w=W*k,hh=H*h,g2=g.createLinearGradient(0,y,0,y-hh);g2.addColorStop(0,a);g2.addColorStop(.5,b);g2.addColorStop(1,c);g.fillStyle=g2;const l=tw*w*.3,q=RM?0:Math.sin(T*9+s+k*4)*w*.12;g.beginPath();g.moveTo(x-w*.7,y);g.bezierCurveTo(x-w*1.25+q,y-hh*.38,x-w*.35+l*.4,y-hh*.72,x+l,y-hh);g.bezierCurveTo(x+w*.45+l*.4,y-hh*.7,x+w*1.25+q,y-hh*.36,x+w*.7,y);g.quadraticCurveTo(x,y+w*.42,x-w*.7,y);g.closePath();g.fill()}
 irGlow(x,y-H*.3,W*3.4,H*.9,C.molten,.55*irFl(s,.2))}
function irConv(){const x=F.x,y=F.y,R=convR(),tl=F.tilt,ld=era()===2||era()===7,l=irD('conv',x,y,120,120),hot=F.bath>0||F.solid>0?clamp(.35+.65*(F.bath+F.solid)/fcap(),0,1):0,blow=F.state==='melt'&&F.solid>0&&!F.stop&&!F.ch?1:0,tap=F.state==='tapping'&&tl>.97/* as long as the steel runs */,st=x+'|'+(irOld()?1:2);
 if(hot>0)irGlow(x,y+R*.55,R*2.7,R*1.25,C.moltend,(.2+.32*blow+.2*(tap?1:0))*irFl(2));
 irB('cvb|'+R+'|'+l+irRailC(),x,y,[R*1.6,R*1.9,R*1.6,R*1.1],q=>irConvBack(q,R,ld,l));if(hot>0)irGlow(x,y+R*.1,R*1.1,R*.5,C.molten,.35*hot*irFl(3));
 if(ld)irLance(x,y,R,0);
 const hs=Math.round(hot*4)/4;if(Math.abs(tl)<.004)irB('cv|'+R+'|'+(ld?1:0)+'|'+l+'|'+hs+(tap?'t':''),x,y,[R*1.2,R*1.7,R*1.2,R*.6],q=>irVes(q,R,0,ld,hs,{l,tap}));
 else{g.save();g.translate(x,y);irVesT(R,tl,ld,hs,l,tap);g.restore()}
 irB('cvf|'+R+'|'+l,x,y,[R*.7,R*.5,R*.7,R],q=>irConvFront(q,R,l));irGear(g,x,y-1.15*R*OK+.5*R,R*.23,tl,ld?'#d9a72a':'#c9793f');
 const[mx,my]=convMouth(),rm=R*.44;if(hot>0&&Math.cos(tl)>-.1)irGlow(mx,my,rm*2.1,rm*1.7,C.molten,.6*hot*irFl(6,.18));
 /* the lance goes down into the mouth, in front of its back rim */if(ld&&F.lance>.5&&Math.abs(tl)<.3){const y1=lerp(my-R*1.5,my+R*.15,F.lance),y0=my-R*.7,k=clamp((y1-my+R*.4)/R/.4,0,1);if(y1>y0){for(const[w,c]of[[R*.13,'#3f474e'],[R*.1,'#b7c0c8']]){g.fillStyle=c;g.fillRect(mx-w/2,y0,w,y1-y0)}g.fillStyle='rgba(255,255,255,.75)';g.fillRect(mx-R*.035,y0,R*.025,y1-y0);g.fillStyle=mix('#c9793f','#ffcf6a',k*.8);g.fillRect(mx-R*.065,y1-R*.12,R*.13,R*.12);if(hot>0)irGlow(mx,y1,R*.3,R*.3,C.molten,.7*k*hot)}}
 if(blow&&Math.cos(tl)>.6){irFlame(mx,my,rm*(ld?.86:1.05),R*(ld?1.35:2.4)*irFl(9,.1),1,ld);if(!RM)SK.parts(ld?14:24,1.4,3,T,(f,a,b)=>{const an=-PI/2+(a-.5)*1.9,sp=R*(1.2+1.6*b)*f;g.strokeStyle=`rgba(255,${200+50*a|0},120,${1-f})`;g.lineWidth=1.5;const X=mx+Math.cos(an)*sp,Y=my+Math.sin(an)*sp+f*f*R*1.4;g.beginPath();g.moveTo(X,Y);g.lineTo(X-Math.cos(an)*5,Y-Math.sin(an)*5+2);g.stroke()})}
 if(ld)irLance(x,y,R,1);drawConvCharge()}
/* a tipping vessel: the shell is drawn small once per frame through an off-screen canvas, so the dirt stays inside it */
function irVesT(R,tl,ld,hs,l,tap){const w=R*4,h=R*3.6;let c=IR.cv;if(!c){c=IR.cv=document.createElement('canvas');c.k=''}const W=Math.ceil(w*2),H=Math.ceil(h*2);if(c.width!==W||c.height!==H){c.width=W;c.height=H;c.k=''}const k=[tl.toFixed(3),R,ld,hs,l,tap].join('|');
 if(c.k!==k){const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.setTransform(2,0,0,2,W/2,R*2.6*2);irVes(q,R,tl,ld,hs,{l,tap});c.k=k}g.drawImage(c,-W/4,-R*2.6,W/2,H/2)}
/* LD: the lance on its carriage, on two masts behind the vessel; top and tip as before (the oxygen hose ends at lanceTop) */
function irLance(x,y,R,up){const[mx,my]=SK2.convPt(x,y,R,0,1.05),top=my-R*2.5,low=F.lance||0,tip=lerp(my-R*1.5,my+R*.15,low),f=()=>{irB('mast|'+R,x,y,[R*.9,R*4.3,R*.9,0],q=>{const t=top-y,b=-R*1.35;for(const s of[-1,1]){const X=s*R*.5;q.fillStyle='#2a2f34';q.fillRect(X-4,t,8,b-t);const k=q.createLinearGradient(X-4,0,X+4,0);k.addColorStop(0,'#a8b2ba');k.addColorStop(1,'#4d565e');q.fillStyle=k;q.fillRect(X-3,t,6,b-t)}q.strokeStyle='#69747d';q.lineWidth=2;q.beginPath();for(let Y=b;Y>t+18;Y-=26){q.moveTo(-R*.5,Y);q.lineTo(R*.5,Y-26);q.moveTo(R*.5,Y);q.lineTo(-R*.5,Y-26)}q.stroke();lkBox(q,-R*.62,t-6,R*1.24,12,8,'#d9a72a',{r:2})});
  const L=(w,c)=>{g.fillStyle=c;g.fillRect(mx-w/2,top,w,tip-top)};L(R*.13,'#3f474e');L(R*.1,'#b7c0c8');g.fillStyle='rgba(255,255,255,.75)';g.fillRect(mx-R*.035,top,R*.025,tip-top);g.fillStyle='#c9793f';g.fillRect(mx-R*.065,tip-R*.12,R*.13,R*.12);
  irB('lcar|'+R,mx,top,[R*.5,R*.55,R*.5,R*.2],q=>{lkBox(q,-R*.34,-R*.16,R*.68,R*.18,R*.36,'#4f7fb4',{r:3});SK.hazardBar(q,-R*.3,-R*.1,R*.6,4)});
  /* water and oxygen hoses hang in loops between the carriage and the beam */SK.hose(g,mx+R*.22,top+2,mx+R*.44,top+R*.55,mx+R*.57,top+4,3,'#4f8fd8',T,low>.5?'#f4fbff':null);SK.hose(g,mx-R*.22,top+2,mx-R*.44,top+R*.55,mx-R*.57,top+4,3,'#3a8fd0',T)};const yc=my-R*1.45;if(up){lkTall(y-R*.5,[mx-R*.6,top-R*.5,mx+R*.6,yc],()=>{ctx.save();ctx.beginPath();ctx.rect(mx-R*1.2,top-R,R*2.4,yc-top+R);ctx.clip();f();ctx.restore()})}else f()}
irReg('drawConvCharge',()=>{if(FUT())return lkOld('drawConvCharge',drawConvCharge);const c=F.ch;if(!c||ET()!=='conv')return;const k=c.t/c.dur,[mx,my]=convMouth();
 if(c.s>0&&k>.1&&k<.5){const kk=(k-.1)/.4,mv=ease(min(1,kk*2)),bx=lerp(POS.drop.x+84,mx-36,mv),by=lerp(POS.drop.y,my-34,mv),rot=kk>.5?(kk-.5)*2.4:0,cr=Math.cos(rot),sr=Math.sin(rot),lx=bx+28*cr+14*sr,ly=by+28*sr-14*cr;
  /* the box tips towards the mouth; chains hold it by its two ends */for(const s of[-1,1])irChain(bx+s*14,by-150,bx+s*14*cr+15*sr,by+s*14*sr-15*cr);
  g.save();g.translate(bx,by);g.rotate(rot);irB('sbox|'+(kk<.7?1:0),0,0,[34,26,34,20],q=>irSBox(q,kk<.7?8:0));g.restore();
  if(kk>.55)SK.parts(10,2.5,5,T,(ff,a)=>irBit(g,lerp(lx-8,mx,ff)+(a-.5)*9,lerp(ly,my,ff)-Math.sin(ff*PI)*4,4,a,floor(a*40)))}});
/* a chain from the crane out of the picture: it fades upwards instead of starting in the empty air */
function irChain(x0,y0,x1,y1){const k=g.createLinearGradient(0,y0,0,y1);k.addColorStop(0,'rgba(21,17,15,0)');k.addColorStop(.5,'rgba(21,17,15,1)');g.strokeStyle=k;g.lineWidth=1.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}

/* ================= the open hearth: a brick house lying north–south; doors on the left, spout on the right, checkers at both ends ================= */
const irDoor=i=>F.y-60+i*60;
function irSM(q,l,lit,tier){const C_=IR.C,W=170,H=210,ch=(y0,front)=>{lkBox(q,-102,y0,204,60,front?38:30,C_.brick2,{r:3,top:'#8a5a44'});const f=y0+60;if(front)irBrick(q,-102,f-38*OK,204,38*OK);q.fillStyle='#3f3632';q.fillRect(-103,f-(front?38:30)*OK-2,206,4);
   const yt=y0-(front?38:30)*OK;irBrick(q,-101,yt+2,202,56,4.6);for(const x of[-101,-35,31,97]){q.fillStyle='#4a413c';q.fillRect(x,yt+1,4,58);q.fillStyle='rgba(255,236,208,.35)';q.fillRect(x,yt+1,1.1,58)}
   for(let i=0;i<6;i++){const X=-84+i*33.6+(i>1?1:0)+(i>3?1:0),Y=yt+(front?24:30);q.fillStyle='#33201a';ell(X,Y+1.4,11,6.4,q);q.fill();const c=q.createLinearGradient(X-10,Y,X+10,Y);c.addColorStop(0,'#a59485');c.addColorStop(1,'#4d433c');q.fillStyle=c;ell(X,Y,10,5.6,q);q.fill();q.fillStyle=lit?'#ff9a38':'#1a1210';ell(X,Y,5.4,2.8,q);q.fill();if(lit){q.fillStyle='#ffe09a';ell(X-.6,Y,2.8,1.3,q);q.fill()}}
   if(front){for(let i=0;i<6;i++)irArch(q,-80+i*32,f-2,17,17,lit?.62+.1*hsh(i):0);for(let i=0;i<=6;i++){q.fillStyle='#3f3632';q.fillRect(-98+i*32-1.6+(i===6?2:0),f-38*OK,3.6,38*OK);q.fillStyle='rgba(255,236,208,.3)';q.fillRect(-98+i*32-1.6+(i===6?2:0),f-38*OK,1,38*OK)}}};
 ch(-179,0);for(const x of[-46,46])lkPipe(q,[[x,-132,30],[x,-124,62],[x,-92,58]],22,'#8d6a56');
 /* hearth house: walls, then the vaulted roof with ribs */
 const z=50,yt=-H/2-z*OK,yf=H/2-z*OK;lkBox(q,-W/2,-H/2,W,H,z,C_.brick,{r:5});irBrick(q,-W/2+1,yf,W-2,z*OK);
 const k=q.createLinearGradient(-W/2,0,W/2,0);k.addColorStop(0,'#a45c40');k.addColorStop(.28,'#d48a66');k.addColorStop(.55,'#a4573a');k.addColorStop(1,'#552a1d');q.fillStyle=k;lkRR(q,-W/2+3,yt+2,W-6,H-3,8);q.fill();
 for(let j=0;j<52;j++)for(let i=0;i<9;i++){const v=hsh(i*5.3+j*9.1);if(v>.5){q.fillStyle=v>.78?'rgba(255,206,164,.15)':'rgba(50,14,6,.17)';q.fillRect(-W/2+6+i*17.6+(j&1?8:0),yt+5+j*3.9,15,3)}}
 /* glowing seams between the arches */
 for(let i=0;i<8;i++){const y=yt+12+i*25;if(i<7){const s=q.createLinearGradient(-W/2,0,W/2,0);if(lit){s.addColorStop(0,'rgba(255,90,20,.25)');s.addColorStop(.5,'rgba(255,206,96,.95)');s.addColorStop(1,'rgba(255,90,20,.2)')}else{s.addColorStop(0,'rgba(20,10,8,.3)');s.addColorStop(1,'rgba(20,10,8,.5)')}q.fillStyle='#38160c';lkRR(q,-W/2+22,y+10,W-44,5.6,2.8);q.fill();q.fillStyle=s;lkRR(q,-W/2+24,y+11.2,W-48,3.4,1.7);q.fill()}
  q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-W/2+1,y+3.2,W-2,3);const b=q.createLinearGradient(-W/2,0,W/2,0);b.addColorStop(0,'#8a7a6c');b.addColorStop(.3,'#a8968a');b.addColorStop(1,'#38302b');q.fillStyle=b;q.fillRect(-W/2-1,y-2,W+2,5.6);irRivL(q,-W/2+5,y+.8,W/2-5,y+.8,9)}
 /* buckstays and tie on the front */for(const x of[-78,-26,26,78]){q.fillStyle='#4a413c';q.fillRect(x-3,yf-2,6,z*OK+2);q.fillStyle='rgba(255,236,208,.35)';q.fillRect(x-3,yf-2,1.2,z*OK+2)}
 ch(119,1);for(const x of[-46,46]){lkPipe(q,[[x,84,52],[x,112,62],[x,134,38]],22,'#8d6a56');q.fillStyle='#4a413c';lkRR(q,x-14,134-38*OK-3,28,7,3);q.fill();irRivL(q,x-10,134-38*OK,x+10,134-38*OK,5)}
 /* charging doors: iron hoods on the left side */
 for(let i=0;i<3;i++){const y=-60+i*60;lkBox(q,-W/2-15,y-17,20,34,30,'#5f5a58',{r:3});q.fillStyle='#241a16';q.fillRect(-W/2-15,y+17-30*OK+4,20,13);q.fillStyle=lit?'#ff9a38':'#1a1210';q.fillRect(-W/2-13.5,y+17-30*OK+6,16,9);irRivL(q,-W/2-12,y-15-30*OK+3,-W/2+3,y-15-30*OK+3,5)}
 /* tap spout on the right: its tip where the stream starts */
 lkBox(q,W/2-4,-9,22,18,14,'#7c5a48',{r:2});q.fillStyle='#241914';q.fillRect(W/2-2,-4-6,20,7);
 /* working stage along the front with steps */lkRail(q,-98,179-38*OK-56,98,179-38*OK-56,38,irRailC());
 irDirt(q,-108,-210,216,390,l,59)}
function irSMDraw(){const x=F.x,y=F.y,l=irD('sm',x,y,170,210),hot=clamp(.25+.75*F.bath/fcap(),0,1),fire=F.state!=='tapping',ta=tapA(tapDur()),tap=F.state==='tapping'&&F.tapT>ta&&F.tapT<tapDur()-ta*2/3;/* as long as the steel runs */
 irGlow(x-110,y+10,120,150,C.moltend,.3*irFl(1));irGlow(x,y+190,170,46,C.moltend,.36*irFl(2));
 /* stack beside the back chamber */const sx=x+132.6,sy=y-149;irB('smst|'+l,sx,sy+8,[24,106,24,16],q=>{lkBox(q,-18,-12,36,22,14,IR.C.stone,{r:2});lkCone(q,0,0,15,11,128,IR.C.brick,{z:12,bands:[[50,4,'#4a413c'],[88,4,'#4a413c'],[116,10,'#4a413c']],open:'#120d0b'});irBrickC(q,0,0,15,12,14,126,.36,5.4);irDirt(q,-20,-104,40,112,min(4,l+1),61,{hole:[[0,-140*OK,8.8,3.4]]})});
 irB('sm|'+l,x,y,[114,214,122,192],q=>irSM(q,l,1,0));
 /* the flame wanders to and fro under the roof */{const per=7,ph=RM?.3:(T%14)/14,dir=ph<.5?1:-1,fk=RM?1:min(1,min(ph%.5,.5-ph%.5)*12),k=(fire?.75:.3)*hot;for(let i=0;i<7;i++){const u=(dir>0?i:6-i)/6;irGlow(x,y-105-31+24+i*25,78,17,C.molten,k*(.35+.65*fk*(1-u*.7))*irFl(i*2,.2))}for(let i=0;i<6;i++)irGlow(x-80+i*32,y+168,19,17,dir>0?C.molten:C.moltend,(dir>0?.85:.4)*irFl(i,.15))}
 for(let i=0;i<3;i++){const dy=irDoor(i),op=F.ch&&F.smDoor===i;irGlow(x-100,dy+6,op?70:34,op?44:22,C.molten,(op?1:.5+.3*hot)*irFl(i*5,.2))}
 {g.fillStyle=tap?'#ffb43a':'#3a2018';g.fillRect(x+85,y-5,19,5);if(tap){g.fillStyle='#fff3c0';g.fillRect(x+86,y-4,17,2.4);irGlow(x+96,y-2,50,36,C.molten,.9*irFl(7,.2))}}
 if(!RM)lkSmoke(sx,sy+8,142,.8,'#8d837a',9,.22)}
irReg('drawFurnace',()=>{const t=ET();if(FUT()||t!=='conv'&&t!=='sm')return lkOld('drawFurnace',drawFurnace);if(!inView(F.x,F.y,260))return;t==='conv'?irConv():irSMDraw()});

/* ================= scrap: pieces, heaps, boxes ================= */
const irSC=['#a5562f','#c06a3a','#7d858c','#8d5a42','#69727a','#8d959c','#9c4a30','#7a4a36','#5f747a','#8a6248','#b05a34'];
/* one piece with a lit top: beam, plate, wheel, pipe, crooked bar */
function irBit(q,x,y,s,a,k){const c=irSC[k%irSC.length],t=k%5;q.save();q.translate(x,y);if(t===2){q.fillStyle=lkL(c,-.5);ell(0,.8,s,s*.72,q);q.fill();q.fillStyle=lkL(c,.15);ell(-.3,-.4,s*.94,s*.66,q);q.fill();q.fillStyle='#231c19';ell(-.3,-.2,s*.5,s*.34,q);q.fill();q.strokeStyle='rgba(255,240,220,.45)';q.lineWidth=.8;q.beginPath();q.ellipse(-.3,-.6,s*.8,s*.54,0,PI*.8,PI*1.7);q.stroke();q.restore();return}
 q.rotate((a-.5)*2.4);const L=s*(t===1?1.05:1.45),w=s*(t===1?.8:t===3?.34:.44);q.fillStyle=lkL(c,-.55);q.fillRect(-L+.8,-w+1.6,L*2,w*2);q.fillStyle=c;q.fillRect(-L,-w,L*2,w*2);q.fillStyle=lkL(c,.34);q.fillRect(-L,-w,L*2,max(.9,w*.55));if(t===0){q.fillStyle=lkL(c,-.35);q.fillRect(-L,-.3,L*2,max(.8,w*.4))}else if(t===3){q.fillStyle='#1f1916';q.fillRect(L-1.4,-w+.4,1.4,w*2-.8)}else if(t===1){q.fillStyle='rgba(0,0,0,.35)';for(const u of[-.6,.55])q.fillRect(L*u,-.6,1.2,1.2)}q.restore()}
function irHeapS(q,x,y,rx,h,cols){q.fillStyle=lkL(cols[0],-.35);q.beginPath();q.moveTo(x-rx,y+1);q.quadraticCurveTo(x-rx*.4,y-h*1.5,x,y-h);q.quadraticCurveTo(x+rx*.5,y-h*1.2,x+rx,y+1);q.closePath();q.fill();for(let i=0;i<16;i++){const u=(hsh(i*3.1)-.5)*1.8,Y=y-h*(1-u*u)*hsh(i*7.3);q.fillStyle=lkL(cols[i%cols.length],u<0?.18:-.12);SK.circ(q,x+u*rx,Y,1.7+hsh(i)*1.4);q.fill()}}
/* a real heap: footprint rx×ry on the floor, h high; n lumps */
function irHeap(q,rx,ry,h,n,kind,seed){const scr=kind==='scrap',col=scr?'#6b4a38':kind==='ore'?'#8a4430':'#2b292b',H=h*OK,pr=(u,v)=>{const r2=min(1,u*u+v*v);return[u*rx,v*ry-H*Math.pow(1-r2,.9)]};
 /* body: from the back to the front, lit from the left */
 const E=[];for(let i=0;i<72;i++){const a=i/72*TAU,w=1+.05*Math.sin(a*5+seed)+.035*Math.sin(a*11+seed*2);for(const r of[1,.86,.66,.4]){const p=pr(Math.cos(a)*r,Math.sin(a)*r);E.push([p[0]*(r===1?w:1),p[1]*(r===1&&p[1]>0?w:1)])}}
 const hull=dpHull(E);irPoly(q,hull);const k=q.createLinearGradient(-rx,-ry*.5,rx,ry*.6);k.addColorStop(0,lkL(col,.3));k.addColorStop(.45,col);k.addColorStop(1,lkL(col,-.6));q.fillStyle=k;q.fill();q.save();irPoly(q,hull);q.clip();const k2=q.createLinearGradient(0,ry*.3,0,ry);k2.addColorStop(0,'rgba(0,0,0,0)');k2.addColorStop(1,'rgba(0,0,0,.35)');q.fillStyle=k2;q.fillRect(-rx*1.2,0,rx*2.4,ry*1.2);q.restore();
 const L=[];for(let i=0;i<n;i++){const a=hsh(i*2.1+seed)*TAU,r=Math.pow(hsh(i*5.3+seed*1.7),.58);L.push([Math.cos(a)*r*.98,Math.sin(a)*r*.98,i])}L.sort((a,b)=>a[1]-b[1]);
 for(const[u,v,i]of L){const[x,y]=pr(u,v),c=hsh(i*1.7+seed),sh=clamp(-u*.55-v*.12,-.5,.4);if(scr){irBit(q,x,y,3.4+c*4.6,hsh(i*3.1+seed),floor(hsh(i*9.7+seed)*55));const w=u*.62+v*.3;if(w>.02){q.fillStyle=`rgba(20,8,5,${min(.62,w*.8)})`;SK.circ(q,x,y,8);q.fill()}else if(w<-.25){q.fillStyle='rgba(255,226,190,.1)';SK.circ(q,x,y,7);q.fill()}}
  else{const cc=kind==='ore'?(c>.66?'#a85a3e':c>.33?'#7d3f2e':'#5f4038'):(c>.5?'#3d3a3d':'#262426'),s=(kind==='ore'?2.6:2)+c*3;q.fillStyle=lkL(cc,-.55);SK.circ(q,x+.6,y+1,s);q.fill();q.fillStyle=lkL(cc,sh*.6);SK.circ(q,x,y,s);q.fill();q.fillStyle=`rgba(255,226,200,${.16+max(0,sh)*.6})`;SK.circ(q,x-s*.32,y-s*.36,s*.36);q.fill()}}
 if(scr)for(let i=0;i<5;i++){/* a few big pieces give the heap its shape */const a=(i*1.9+seed)%TAU,r=.2+.13*i,[x,y]=pr(Math.cos(a)*r,Math.sin(a)*r);if(n<40+i*22)break;q.save();q.translate(x,y);if(i%2){q.fillStyle='#2a221e';ell(0,2,13,9.5,q);q.fill();q.fillStyle='#8d959c';ell(0,0,12.5,9,q);q.fill();q.fillStyle='#4a3a32';ell(0,0,9,6.2,q);q.fill();q.strokeStyle='#8d959c';q.lineWidth=2.4;q.beginPath();for(let j=0;j<3;j++){const b=j*PI/3+.3;q.moveTo(-Math.cos(b)*10,-Math.sin(b)*7);q.lineTo(Math.cos(b)*10,Math.sin(b)*7)}q.stroke();q.fillStyle='#b9c1c8';ell(0,0,3,2.2,q);q.fill()}
   else{q.rotate(-.5+i*.35);q.fillStyle='#2a1c16';q.fillRect(-22,-3,45,10);q.fillStyle='#b8623a';q.fillRect(-22,-5,44,10);q.fillStyle='#e09468';q.fillRect(-22,-5,44,2.6);q.fillStyle='#7a3c22';q.fillRect(-22,-1.4,44,3);for(let j=-18;j<20;j+=8){q.fillStyle='rgba(0,0,0,.4)';q.fillRect(j,2.4,1.6,1.6)}}q.restore()}}
irReg('drawYard',s=>{if(FUT())return lkOld('drawYard',drawYard,s);if(!s.open()||!inView(s.x,s.y,170))return;const ore=s.kind==='ore',n=min(170,Math.round(yardT(s)*(ore?1.6:2.2))),Q=n<20?n:Math.round(n/6)*6;
 if(Q>0){const k=min(1,.42+Q/155),h=(ore?62:64)*min(1,.25+Q/150),id=s.id;let c=IR['y'+id];if(!c||c.Q!==Q){c=IR['y'+id]=c||{cv:document.createElement('canvas')};c.cv.width=440;c.cv.height=560;c.Q=Q;const q=c.cv.getContext('2d');q.setTransform(2,0,0,2,220,300);irHeap(q,84*k,100*k,h,ore?Math.round(Q*2.6):Math.round(Q*2.4),ore?'ore':'scrap',(s.x*.07+s.y*.013)%7)}
  g.drawImage(c.cv,s.x-110,s.y-150,220,280)}
 txt(tf(yardT(s))+' t',s.x,s.y+112,10,C.ui,800,'center',3);LOBS.push({x:s.x-26,y:s.y+105,w:52,h:14})});
/* charging box seen from the front: 56 wide, n pieces in it */
function irSBox(q,n,w){w=w||56;const h=w/2;lkBox(q,-w/2,-14,w,14,22,irOld()?'#7a5f4c':'#66707a',{r:2,top:'#241c18'});for(let i=0;i<n;i++)irBit(q,-w/2+7+(i%4)*(w-14)/3.4,-24+floor(i/4)*5+hsh(i)*3,4.4,hsh(i*3),i*7+2);const c=irOld()?'#7a5f4c':'#66707a',k=q.createLinearGradient(-h,0,h,0);k.addColorStop(0,lkL(c,.3));k.addColorStop(.5,c);k.addColorStop(1,lkL(c,-.4));q.fillStyle=k;lkRR(q,-h,-14.5,w,14.5,2);q.fill();q.fillStyle='rgba(255,236,208,.5)';q.fillRect(-h+1,-14.5,w-2,1.3);irRivL(q,-h+4,-11,h-4,-11,7);irRivL(q,-h+4,-3,h-4,-3,7)}
function irRail(q,x0,x1,y,ga){for(let x=x0;x<x1;x+=9){q.fillStyle='#2f2218';q.fillRect(x+.8,y-ga/2-4,4.6,ga+10);q.fillStyle='#7a5b3c';q.fillRect(x,y-ga/2-5,4.6,ga+9);q.fillStyle='rgba(255,226,190,.25)';q.fillRect(x,y-ga/2-5,4.6,1)}for(const s of[-1,1]){const Y=y+s*ga/2;q.fillStyle='#2a2421';q.fillRect(x0,Y,x1-x0,3);q.fillStyle='#cfc3b5';q.fillRect(x0,Y-1,x1-x0,1.8)}}
irReg('drawCharge',()=>{const E=E_(),cx=POS.drop.x,cy=POS.drop.y;if(FUT()||E.ch!=='conv'&&E.ch!=='box')return lkOld('drawCharge',drawCharge);if(!inView(cx+150,cy,320))return;const fk=clamp(S.chg/chgCap(),0,1),l=irD('chg',cx+80,cy,80,60);
 if(E.ch==='conv'){irB('crail',cx,cy,[0,24,210,26],q=>irRail(q,40,200,0,26));const fl=F.ch&&F.ch.s>0&&F.ch.t/F.ch.dur>.1&&F.ch.t/F.ch.dur<.5;irCar(cx+84,cy,70,40,l);if(!fl){const n=Math.round(fk*8);irB('sbx|'+n+(irOld()?1:2),cx+84,cy+12,[34,40,34,8],q=>irSBox(q,n))}return}
 /* open hearth: box rack, track, the charging machine with its peel */
 irB('crail2',cx,cy,[0,24,260,26],q=>irRail(q,40,250,0,26));const nb=nBox(),full=S.chg/boxT;
 for(let i=0;i<min(nb,10);i++){const bx=cx+56+(i%5)*24,by=cy+(i<5?-34:34),f=clamp(full-i,0,1),m=Math.ceil(f*4),lk=f>.5&&lv('kalk')?1:0;irB('bx|'+m+lk,bx,by,[14,30,14,16],q=>{lkBox(q,-11,-8,22,20,16,'#6b5648',{r:2,top:'#241c18'});for(let k=0;k<m;k++)irBit(q,-5+(k%2)*10,-14+floor(k/2)*8,3.8,hsh(i*4+k),i+k*7);if(lk)for(const[a,b]of[[4,-15],[-4,-8]]){q.fillStyle='#8d8674';SK.circ(q,a,b+.8,3);q.fill();q.fillStyle='#f1ecde';SK.circ(q,a,b,2.6);q.fill()}irRivL(q,-8,4,8,4,5)})}
 const c=F.ch,door=F.smDoor>=0?F.smDoor:1,dy=POS.F.y-60+door*60,u=c?clamp(c.t/c.dur,0,1):0,k=Math.sin(PI*clamp((u-.14)/.86,0,1)),mx=lerp(600,664,k),pl=lerp(10,40,k),py=8*min(1,k*2);
 /* the machine drives along its rails to the door and back (it used to jump) */let my=c?dy:cy;{const o=IR.chm||(IR.chm={y:my,t:T}),d=clamp(T-o.t,0,.2)*max(260,c?70/(c.dur*.14):0);o.t=T;if(!RM)my=o.y=o.y<my?min(my,o.y+d):max(my,o.y-d);else o.y=my}
 irB('rv',640,POS.F.y,[22,114,24,118],q=>{for(let y=-110;y<110;y+=10){q.fillStyle='#2f2218';q.fillRect(-19,y+1,38,5);q.fillStyle='#7a5b3c';q.fillRect(-19,y,38,4.4)}for(const s of[-1,1]){q.fillStyle='#2a2421';q.fillRect(s*14-1,-110,3.4,220);q.fillStyle='#cfc3b5';q.fillRect(s*14-1.4,-110,2,220)}});
 /* peel arm */g.fillStyle='#241e1b';g.fillRect(mx+12,my-7+py,pl+4,9);g.fillStyle='#8f8379';g.fillRect(mx+12,my-7+py,pl+4,4);
 if(c){const em=u>.57;/* turned over inside: it comes back empty */irB('pbx'+(em?1:0),mx+18+pl,my+py,[14,26,14,16],q=>{lkBox(q,-10,-10,20,20,14,'#6b5648',{r:2,top:'#241c18'});if(!em)for(let k=0;k<4;k++)irBit(q,-4+(k%2)*8,-14+floor(k/2)*8,3.6,hsh(k),k*7)})}
 irB('chm|'+l,mx-6,my,[30,60,34,30],q=>{for(const a of[-1,1]){q.fillStyle='#171413';SK.rr(q,a*14-6,16,12,8,3);q.fill()}lkBox(q,-21,-20,42,40,16,'#c98f2c',{r:3});SK.hazardBar(q,-19,14,38,4);lkBox(q,-17,-14,24,22,34,'#8a5a34',{z:16,r:3,top:'#a87446'});lkWin(q,-13,-19,16,9,1);lkCyl(q,14,-6,5,22,IR.C.copper,{z:16,dome:10});irDirt(q,-24,-50,50,76,l,67)})});

/* ================= ingot casting ================= */
/* mould standing on x,y (the old square ±S): a tapered cast-iron block with an open top */
function irMouldB(q,S_,top){const h=S_*1.3,d=S_*.86,yt=-S_,yf=yt+d;q.fillStyle='rgba(0,0,0,.35)';lkRR(q,-S_-1.4,S_-3,2*S_+2.8,5.2,2);q.fill();q.fillStyle='#4a413c';lkRR(q,-S_-1,S_-4.6,2*S_+2,5,1.5);q.fill();const c='#6a625e',k=q.createLinearGradient(-S_,0,S_,0);k.addColorStop(0,lkL(c,.12));k.addColorStop(.22,lkL(c,.38));k.addColorStop(.55,c);k.addColorStop(1,lkL(c,-.55));q.fillStyle=k;q.beginPath();q.moveTo(-S_*.93,yf-2);q.lineTo(S_*.93,yf-2);q.lineTo(S_,S_);q.lineTo(-S_,S_);q.closePath();q.fill();const s=q.createLinearGradient(0,yf,0,S_);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(20,8,4,.42)');q.fillStyle=s;q.fillRect(-S_,yf,2*S_,S_-yf);
 for(const u of[.3,.68]){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-S_,lerp(yf,S_,u)+1.4,2*S_,1.4);q.fillStyle='rgba(255,236,208,.2)';q.fillRect(-S_,lerp(yf,S_,u),2*S_,1.4)}
 q.fillStyle='#8a807a';lkRR(q,-S_*.95,yt,S_*1.9,d,2.4);q.fill();q.strokeStyle='rgba(255,240,220,.5)';q.lineWidth=1;q.beginPath();q.moveTo(-S_*.9,yf-1.5);q.lineTo(-S_*.9,yt+1);q.lineTo(S_*.85,yt+1);q.stroke();if(top){q.fillStyle='#b98a5a';lkRR(q,-S_*.72,yt+d*.12,S_*1.44,d*.76,2);q.fill();q.fillStyle='#8d6440';lkRR(q,-S_*.62,yt+d*.2,S_*1.24,d*.62,1.6);q.fill()}q.fillStyle='#150f0d';lkRR(q,-S_*.52,yt+d*.26,S_*1.04,d*.5,1.4);q.fill()}
function irMould(x,y,S_,fill,hot,top){const s=Math.round(S_*2)/2;irB('mld|'+s+(top?1:0),x,y,[s+4,s+4,s+4,s+6],q=>irMouldB(q,s,top));if(fill>0){const d=s*.86,w=s*1.04*(.4+.6*fill),h=d*.5*(.5+.5*fill),Y=y-s+d*.51;g.globalAlpha*=.4+.6*fill;g.fillStyle=SK.heat(clamp(hot,0,1)*.95);lkRR(g,x-w/2,Y-h/2,w,h,1.4);g.fill();if(hot>.35){g.fillStyle=`rgba(255,246,206,${(hot-.35)*.9})`;g.fillRect(x-w*.28,Y-h*.22,w*.4,h*.3)}g.globalAlpha=1;if(hot>.3){/* the iron glows through */g.fillStyle=`rgba(255,80,20,${.16*hot*fill})`;g.fillRect(x-s,y-s+d,2*s,2*s-d);irGlow(x,Y,s*1.6,s*1.3,C.molten,.5*hot*fill)}}}
/* a standing hot ingot */
function irIng(x,y,s,k){const w=s*.98,h=s*1.9,c=SK.heat(clamp(k,0,1)),yt=y-h*.62,k1=g.createLinearGradient(x-w,0,x+w,0);k1.addColorStop(0,lkL(c,.22));k1.addColorStop(.5,c);k1.addColorStop(1,lkL(c,-.38));g.fillStyle='rgba(0,0,0,.35)';lkRR(g,x-w-1,y+h*.5-3,2*w+3,5,2);g.fill();g.fillStyle=k1;g.beginPath();g.moveTo(x-w*.86,yt);g.lineTo(x+w*.86,yt);g.lineTo(x+w,y+h*.5);g.lineTo(x-w,y+h*.5);g.closePath();g.fill();g.fillStyle=lkL(c,.4);lkRR(g,x-w*.86,yt-s*.4,w*1.72,s*.62,2);g.fill();if(k>.3)irGlow(x,y,s*2.8,s*2.6,C.molten,.6*k)}
irReg('drawPit',()=>{if(FUT())return lkOld('drawPit',drawPit);const p=POS.pit;if(!inView(p.x,p.y,200))return;const PW_=240,PH=168,x0=p.x-PW_/2,y0=p.y-PH/2,l=irD('pit',p.x,p.y,200,140);
 const st=PIT.state,n=PIT.n,pour=st==='pour',f=PIT.fill,pt=pitTimes(),hotK=pour?1:st==='solid'?1-PIT.t/pt.solid*.5:st==='strip'?.5-.3*min(1,PIT.t/pt.strip):0,lift=st==='strip'?ease(min(1,PIT.t/(pt.strip*.7))):0;
 /* the pit: a brick rim round a thick iron plate with runners */
 irB('pit|'+l,p.x,p.y,[126,92,130,96],q=>{lkBox(q,-120,-84,240,168,9,IR.C.brick,{r:5,top:'#9a5a42'});irBrick(q,-120,84-9*OK,240,9*OK,3);q.fillStyle='#241c19';lkRR(q,-112,-81,224,154,4);q.fill();const k=q.createLinearGradient(-110,-80,110,80);k.addColorStop(0,'#8a7f77');k.addColorStop(.5,'#645b55');k.addColorStop(1,'#403935');q.fillStyle=k;lkRR(q,-110,-77,220,150,3);q.fill();q.strokeStyle='rgba(255,240,220,.4)';q.lineWidth=1.2;q.beginPath();q.moveTo(-109,72);q.lineTo(-109,-76);q.lineTo(108,-76);q.stroke();
  q.fillStyle='rgba(0,0,0,.2)';for(const x of[-68,-24,24,68])q.fillRect(x,-76,1.6,148);for(const x of[-104,104])irRivL(q,x,-70,x,66,12);irDirt(q,-120,-90,240,180,l,71)});
 /* runners from the trumpet to the moulds */
 g.lineCap='round';for(const[w,c]of[[10,'#2a221e'],[7,'#8a5a44']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<n;i++){const m=MOULD[i];g.moveTo(p.x,p.y+4);g.lineTo(p.x+m[0],p.y+m[1]+6)}g.stroke()}
 if(pour||hotK>0){const k=pour?min(1,f*3):1;for(const[w,c]of[[3.8,SK.heat(pour?.75:hotK*.75)],[1.7,SK.heat(pour?1:hotK*.9)]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<n;i++){const m=MOULD[i];g.moveTo(p.x,p.y+4);g.lineTo(p.x+m[0]*k,p.y+4+(m[1]+2)*k)}g.stroke()}}g.lineCap='butt';
 if(hotK>.3)irGlow(p.x,p.y+10,170,110,C.moltend,.42*hotK*irFl(3,.08));
 const L=[];for(let i=0;i<MOULD.length&&i<slotsMax();i++)L.push(i);L.push(-1);L.sort((a,b)=>(a<0?.5:MOULD[a][1])-(b<0?.5:MOULD[b][1]));
 for(const i of L){if(i<0){irB('trump',p.x,p.y,[18,22,18,18],q=>{lkCyl(q,0,8,14,6,'#5c524c');lkCone(q,0,6,8,8,10,IR.C.brick,{});lkCone(q,0,6,8,13,9,'#c08a5e',{z:8,open:'#150f0d'})});if(pour){lkMelt(g,p.x,p.y-4.6,9,3.2,1);irGlow(p.x,p.y-4,44,34,C.molten,.9*irFl(1,.2))}continue}
  const m=MOULD[i],mx=p.x+m[0],my=p.y+m[1];if(i<n){if(lift>0){irIng(mx,my+4,11,.3+hotK*.7);g.globalAlpha=1-lift*.9}irMould(mx,my-lift*30,17,pour?f:st==='idle'||st==='prep'?0:1,hotK,1);g.globalAlpha=1;
   if(st==='solid')SK.parts(4,1.8,i*9+3,T,(ff,a,b)=>{g.fillStyle=`rgba(255,${200+50*a|0},120,${(1-ff)*.9})`;SK.circ(g,mx+(a-.5)*14,my-10-ff*12+(b-.5)*4,.8+1.2*(1-ff));g.fill()})}
  else if(i<n+S.kok.slots)irMould(mx,my,17,0,0,1);else{g.strokeStyle='rgba(255,236,208,.28)';g.setLineDash([3,3]);g.lineWidth=1.5;g.strokeRect(mx-15,my-13,30,28);g.setLineDash([])}}
 if(st==='prep'){const k=PIT.t/PIT.dur;txt(t_(PIT.kanal?'Kanalstein klar':'Murer kanaler …'),p.x,y0+PH+12,10,C.ui,700,'center',3);g.fillStyle='#262a32';g.fillRect(p.x-30,y0+PH+20,60,4);g.fillStyle=C.hazard;g.fillRect(p.x-30,y0+PH+20,60*k,4)}
 if(st==='strip'){/* the beam hangs in chains and holds the moulds by the back row */const Y=y0-20-lift*30;for(const s of[-1,1])irChain(p.x+s*96,Y-120,p.x+s*96,Y-13);g.strokeStyle=`rgba(21,17,15,${1-lift*.9})`;g.lineWidth=1.6;g.beginPath();for(let i=0;i<n;i++){const m=MOULD[i];if(m[1]>-50)continue;for(const s of[-9,9]){g.moveTo(p.x+m[0]+s,Y+1);g.lineTo(p.x+m[0]+s,p.y+m[1]-15-lift*30)}}g.stroke()}
 if(st==='strip')irB('strp|'+irRailC(),p.x,y0-20-lift*30,[134,16,134,14],q=>{lkBox(q,-130,-6,260,7,12,irOld()?'#7a5a40':'#d8a71e',{r:2});irRivL(q,-124,-1,124,-1,9)});
 if(noMoulds())txt(t_('Mangler kokiller!'),p.x,y0+PH+12,11,C.danger,800,'center',3)});
irReg('drawKok',()=>{if(FUT())return lkOld('drawKok',drawKok);const p=POS.koklag;if(inView(p.x,p.y,90)){const l=irD('kok',p.x,p.y,110,60);irB('kokl|'+l,p.x,p.y,[66,42,66,42],q=>{lkBox(q,-60,-30,120,64,9,irOld()?'#7a5a3c':'#5f676f',{r:3});for(let x=-58;x<58;x+=9.6){q.fillStyle='rgba(0,0,0,.22)';q.fillRect(x,-34,1.2,62)}irDirt(q,-60,-38,120,74,l,73)});
  const nr=min(S.kok.ready,12),cool=S.kok.cool,nc=min(cool.length,6);for(let i=0;i<nr;i++)irMould(p.x-46+(i%6)*18.4,p.y-19+floor(i/6)*18,8,0,0,0);for(let i=0;i<nc;i++){const k=clamp(cool[i]/coolT(),0,1);irMould(p.x-46+(i%6)*18.4,p.y+17,8,.8,k*.7,0);if(k>.2&&!RM&&i%2===0)lkSmoke(p.x-46+(i%6)*18.4,p.y+14,8,.4*k,'#e6ded4',3,.3)}
  labFix('koklag',t_('KOKILLER · {0} klare',S.kok.ready)+(cool.length?' · '+t_('{0} kjøles',cool.length):''),p.x,p.y-42,9.5,C.ui)}
 const k=POS.kokv;if(inView(k.x,k.y,70)&&S.kok.hot){const n=min(S.kok.hot,12);for(let i=0;i<n;i++)irMould(k.x-30+(i%4)*20,k.y-12+floor(i/4)*16,8,.8,.75,0);irGlow(k.x,k.y,60,40,C.moltend,.35);labFix('kokv',t_('{0} varme',S.kok.hot),k.x,k.y+40,10,C.molten)}});
irReg('drawMould',(x,y,s,hot)=>{const S_=8*s;irB('mldi|'+S_.toFixed(1),x,y,[S_+4,S_+4,S_+4,S_+6],q=>irMouldB(q,S_,0));if(hot>0){const Y=y-S_+S_*.43;g.fillStyle=SK.heat(hot*.8);lkRR(g,x-S_*.45,Y-S_*.2,S_*.9,S_*.4,1);g.fill();irGlow(x,Y,S_*1.7,S_*1.4,C.molten,.5*hot)}});

/* ================= supply plants ================= */
function irBelt(k,x0,y0,x1,y1,sp,items,tr){const L=hyp(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);g.save();g.translate(x0,y0);g.rotate(a);const c=lkCache('ir|belt|'+Math.round(L)+k+irRailC(),L+16,34,8,14,q=>{q.fillStyle='#2a2421';q.fillRect(0,-7.5,L,16);q.fillStyle=irOld()?'#7d6d61':'#7d868e';q.fillRect(0,-7.5,L,14);q.fillStyle='rgba(255,240,220,.45)';q.fillRect(0,-7.5,L,1.1);q.fillStyle='#211e1d';q.fillRect(0,-5,L,9.4);if(tr)for(let s=12;s<L-6;s+=26){q.fillStyle='#4a413c';q.fillRect(s,-9,3.4,18);q.fillStyle='#211e1d';q.fillRect(s,-5,3.4,9.4)}for(const e of[0,L]){q.fillStyle='#8f857b';SK.circ(q,e,-.4,4.4);q.fill();q.fillStyle='#2a2421';SK.circ(q,e,-.4,1.6);q.fill()}});g.drawImage(c.e,-8,-14,L+16,34);
 const off=RM?0:T*sp%9;g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;g.beginPath();for(let s=off;s<L-2;s+=9){g.moveTo(s,-4);g.lineTo(s+2.4,0);g.lineTo(s,4)}g.stroke();if(items)items(g,L);g.restore()}
irReg('drawSupply',()=>{if(FUT()||era()>2)return lkOld('drawSupply',drawSupply);if(!inView(800,170,360))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,lim=F.lim,sp=s=>u(s)>.01?16+50*u(s):0,l=irD('sup',850,120,260,90);
 if(lv('kalk')){const cols=['#efe8d8','#cfa27c','#efe8d8'],n=min(3,1+floor(lv('kalk')/6));
  const it=(q,L)=>{if(u('kalk')<.01)return;const N=max(6,floor(L/18));for(let i=0;i<N;i++){const p=((RM?i/N:T*.1*(.4+u('kalk'))*140/L+i/N)%1)*L;q.fillStyle='rgba(0,0,0,.35)';SK.circ(q,p+.4,(hsh(i)-.5)*5+.8,2.3);q.fill();q.fillStyle=i%2?'#d9b48e':'#f4eee0';SK.circ(q,p,(hsh(i)-.5)*5,2.1);q.fill()}};
  if(era()===1){irBelt('a',960,150,548,150,sp('kalk'),it,1);irBelt('b',548,150,548,516,sp('kalk'),it,1);irB('khop',548,523,[22,30,22,16],q=>{lkBox(q,-16,-8,32,18,20,'#6a5a4f',{r:2,top:'#e9e0cc'})})}
  else{const h5=e5();irBelt('c',984,128,h5.x+4,h5.y-4,sp('kalk'),it,1)}
  for(let i=0;i<n;i++)irB('silo|'+(i&1)+'|'+l,948+i*36,104,[20,56,20,22],q=>{for(const s of[-1,1])irCol(q,s*11,9,26,4);lkCone(q,0,2,5,15,14,irIron2(),{z:10});lkCyl(q,0,2,15,38,cols[i],{z:24,bands:[[2,3,'#8b7a68'],[20,2,'#b8a88e'],[34,4,IR.C.copper]]});lkDome(q,0,2-62*OK,15,14,cols[i]);irDirt(q,-18,-54,36,70,l,79)});
  for(let i=0;i<n;i++){g.fillStyle=u('kalk')>.02?'#8dea9e':'#6a5a4f';SK.circ(g,948+i*36,112,2.2);g.fill()}
  if(lim==='kalk')limTag(928,68,112,56)}
 if(lv('o2')){const vr=min(8,2+floor(lv('o2')/3));irB('lox|'+l,820,112,[36,82,36,18],q=>{lkCyl(q,0,2,31,8,IR.C.stone);lkCyl(q,0,0,27,56,'#e6ebf0',{z:8,bands:[[6,4,'#4f8fd8'],[46,4,'#4f8fd8']]});lkDome(q,0,-64*OK,27,24,'#eef2f6');txt2(q,'O₂',0,-18,13,'#2f6fb8');irLadder(q,19,0,19,-64*OK+6,2.4);irDirt(q,-32,-70,64,84,l>1?l-1:0,83)});
  for(let i=0;i<vr;i++)irB('vap',858+(i%4)*19,66+floor(i/4)*24,[2,14,20,22],q=>{for(let k=0;k<3;k++)lkBox(q,k*5,0,4,12,22,'#c3d6e4',{r:1})});
  SK.pipe(g,[[822,126],[822,150],[880,150],[880,222]],6,'#6fa8e8',T,{flow:u('o2')>.01?'#f4fbff':null,speed:sp('o2')});irB('vsk|'+l,880,252,[28,46,28,8],q=>{lkBox(q,-22,-30,44,30,18,'#5c7088',{r:3});for(const x of[-13,0,13]){q.fillStyle='#8b2a1c';SK.circ(q,x,-26,5);q.fill();q.strokeStyle='#e8583c';q.lineWidth=2;SK.circ(q,x,-27,4.4);q.stroke()}lkWin(q,-15,-8,9,5,0);q.fillStyle='#f4eee0';SK.circ(q,12,-5,3.6);q.fill();irDirt(q,-24,-42,48,44,l,89)});
  const ip=ET()==='conv'?lanceTop():injPt(-1);SK.hose(g,880,252,920,300,ip.x,ip.y,4,'#6fa8e8',T,u('o2')>.01?'#f4fbff':null);if(lim==='o2')limTag(786,56,150,104)}
 if(lv('kull')){SK.pipe(g,[[730,96],[748,96],[748,136]],5,'#6a5a4f',T);irB('ksil|'+l,700,116,[36,78,36,18],q=>{lkCyl(q,0,0,30,8,IR.C.stone);lkCyl(q,0,0,27,56,'#5a5452',{z:8,bands:[[4,4,'#3a3432'],[46,4,IR.C.copper]]});lkDome(q,0,-64*OK,27,18,'#5a5452');irDirt(q,-30,-70,60,80,l,97)});irB('ktnk',748,158,[18,42,18,10],q=>{lkCyl(q,0,0,12,24,'#8b8f93',{dome:10,bands:[[4,3,'#c0392b']]})});
  const ip=injPt(-2.05);SK.pipe(g,[[748,164],[748,260],[ip.x-10,ip.y-24],[ip.x,ip.y]],6,'#4a403a',T,{flow:u('kull')>.01?'#0a0a0b':null,dash:[2,4],speed:sp('kull')*1.4});if(lim==='kull')limTag(666,60,98,108)}});
function txt2(q,s,x,y,z,c){q.font=`800 ${z}px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillStyle=c;q.fillText(s,x,y)}
/* slag pot and slag yard (eras with a pot under the furnace; from the arc furnaces on the old drawing takes over) */
irReg('drawOvnSide',()=>{if(era()>2)return lkOld('drawOvnSide',drawOvnSide);if(!slagOn()||!inView(780,900,320))return;const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),l=irD('pot',x,y,60,50),sy=POS.slagp;
 irB('pot|'+l,x,y,[40,30,40,40],q=>{for(const s of[-1,1])irCol(q,s*25,24,26,6);lkCone(q,0,18,17,29,34,'#77665a',{bands:[[4,3,'#4a413c'],[26,7,'#5c514b',2]],top:'#9a8876'});irRiv(q,0,18,29,30,.36,16);irDirt(q,-34,-16,68,52,l,101,{soot:0});q.fillStyle='#1d1512';ell(0,18-34*OK,24,8.6,q);q.fill()});
 if(f>.02){/* lies on the bottom of the pot and rises to the rim */const Y=y+18-34*OK+(1-f)*8;g.save();ell(x,y+18-34*OK,23.4,8.2);g.clip();lkMelt(g,x,Y,22*(.7+.3*f),7.8*(.8+.2*f),.3+.7*f);g.restore();irGlow(x,Y,44,30,C.molten,.6*f)}
 if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=4;circ(x,y,36);g.stroke()}
 const lab=()=>{txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14})};if(!F.SB)lab();
 for(let i=0;i<9;i++){const a=i/9*TAU;irB('slg|'+(i%3),sy.x+Math.cos(a)*56,sy.y+Math.sin(a)*36,[16,16,16,12],q=>{for(let j=0;j<5;j++){const X=(hsh(i%3*9+j)-.5)*15,Y=(hsh(i%3*5+j*3)-.5)*8-(j>2?5:0),r=4+hsh(j+i%3)*3;q.fillStyle='#2b2623';SK.circ(q,X+.8,Y+1.4,r);q.fill();q.fillStyle='#6f665e';SK.circ(q,X,Y,r);q.fill();q.fillStyle='rgba(255,236,214,.3)';SK.circ(q,X-r*.3,Y-r*.35,r*.42);q.fill()}})}
 if(F.SB){const k=F.SB.t/6,p=k<.4?{x:lerp(sy.x,x,ease(k/.4)),y:lerp(sy.y,y+20,ease(k/.4))}:k<.6?{x,y:y+20}:{x:lerp(x,sy.x,ease((k-.6)/.4)),y:lerp(y+20,sy.y,ease((k-.6)/.4))};
  dpB(p.x-24,p.y+2,50,20,20);irB('sbil',p.x,p.y,[34,40,34,26],q=>{for(const a of[-1,1]){q.fillStyle='#171413';SK.circ(q,a*17,17,7);q.fill();q.fillStyle='#a89c90';SK.circ(q,a*17,17,3);q.fill()}lkBox(q,-26,-14,52,28,14,'#d9a030',{r:4});lkBox(q,8,-12,17,22,26,'#e8b84a',{z:14,r:3});lkWin(q,10,-10,13,9,0)});if(k>.4&&k<.85)irB('sbp',p.x-10,p.y-4,[18,18,18,14],q=>{lkCone(q,0,4,9,14,16,'#77665a',{open:'#b8481a'})});lab()/* the count stays readable in front of the truck */}});
/* small stores: open wooden crates */
irReg('drawStore',s=>{if(FUT())return lkOld('drawStore',drawStore,s);if(!s.open()||!inView(s.x,s.y,100))return;const x=s.x,y=s.y,W2=s.store==='elek'?116:96,n=ST[s.store]|0;dpB(x-W2/2,y-30,W2,58,14);
 irB('store|'+W2,x,y,[W2/2+6,44,W2/2+6,36],q=>{const w=W2/2;lkBox(q,-w,-30,W2,58,16,IR.C.wood,{r:3,top:'#5a3f26'});q.fillStyle='#3a2818';lkRR(q,-w+4,-36,W2-8,47,2);q.fill();for(let i=0;i<5;i++){q.fillStyle=i%2?'#6f4e2e':'#7c5834';q.fillRect(-w+5,-35+i*9,W2-10,8.4)}for(const x of[-w,-w/3,w/3,w-5]){q.fillStyle='#a87a48';q.fillRect(x,28-16*OK,5,16*OK);q.fillStyle='rgba(255,236,200,.4)';q.fillRect(x,28-16*OK,1.1,16*OK)}q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-w,28-16*OK*.5,W2,1.2)});
 for(let i=0;i<min(n,16);i++){const lay=floor(i/8),c=i%8,cx=x-W2/2+16+(c%4)*((W2-32)/3),cy=y-16+floor(c/4)*20-lay*5;drawItem({k:s.kind,kk:i%2},cx,cy,1.05)}
 labFix('st'+s.id,t_(({elek:'ELEKTRODER',kanal:'KANALSTEIN',hette:'HETTEPULVER'})[s.store])+' · '+n,x,y-40,9.5,C.ui)});
/* finished goods: a timber pallet on the yellow square, iron pigs and ingots stacked crosswise; the rest as before on the pallet */
function irPig(q,x,y,s,c,hot){q.save();q.translate(x,y);q.scale(s,s);q.fillStyle='rgba(0,0,0,.35)';lkRR(q,-12,-1,26,8,3);q.fill();q.fillStyle=lkL(c,-.45);lkRR(q,-13,-5,26,10,2.4);q.fill();q.fillStyle=c;q.beginPath();q.moveTo(-13,1);q.lineTo(-10.5,-7);q.lineTo(10.5,-7);q.lineTo(13,1);q.closePath();q.fill();q.fillStyle=lkL(c,.32);q.fillRect(-10.5,-7.6,21,3);q.fillStyle='rgba(0,0,0,.35)';for(const i of[-5,2])q.fillRect(i,-7.6,2.4,8.6);q.restore()}
irReg('drawPig',(x,y,s)=>irB('pigi|'+(+s).toFixed(2),x,y,[16*s,12*s,18*s,10*s],q=>irPig(q,0,0,s,'#8f847b')));
function irIngot(q,x,y,s,c){q.save();q.translate(x,y);q.scale(s,s);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-10,1,23,7);q.fillStyle=lkL(c,-.35);q.beginPath();q.moveTo(-12,-3);q.lineTo(10,-4);q.lineTo(10,6);q.lineTo(-12,4.4);q.closePath();q.fill();q.fillStyle=lkL(c,.2);q.beginPath();q.moveTo(-12,-3);q.lineTo(-10,-8.4);q.lineTo(9,-10);q.lineTo(10,-4);q.closePath();q.fill();q.fillStyle='rgba(255,246,232,.55)';q.fillRect(-10,-8.6,18,1.1);q.fillStyle=lkL(c,-.55);q.beginPath();q.moveTo(10,-4);q.lineTo(12.4,-8);q.lineTo(12.4,2.4);q.lineTo(10,6);q.closePath();q.fill();q.restore()}
irReg('drawIngot',(x,y,s,hot)=>{const h=Math.round((hot||0)*8)/8;irB('ingi|'+(+s).toFixed(2)+'|'+h,x,y,[14*s,14*s,16*s,11*s],q=>irIngot(q,0,0,s,h>0?mix('#8a8680',C.molten,h):'#8a8680'))});
irReg('drawOre',(x,y,s,k)=>irB('orei|'+(+s).toFixed(2)+'|'+(k&3),x,y,[14*s,14*s,14*s,10*s],q=>{q.scale(s,s);q.fillStyle='rgba(0,0,0,.3)';ell(1,4,12,5,q);q.fill();for(let i=0;i<9;i++){const a=i*2.4+(k&3),r=i<6?7:i<8?3:0,X=Math.cos(a)*r*1.1,Y=Math.sin(a)*r*.5+1-(i>5?5:0)-(i>7?3:0),c=['#a85a3e','#7d3f2e','#8f4a35'][i%3];q.fillStyle=lkL(c,-.5);SK.circ(q,X+.5,Y+.8,3.9);q.fill();q.fillStyle=c;SK.circ(q,X,Y,3.7);q.fill();q.fillStyle='rgba(255,226,200,.42)';SK.circ(q,X-1.1,Y-1.3,1.3);q.fill()}}));
irReg('drawPileK',k=>{if(FUT()||k!=='pig'&&k!=='ingot')return lkOld('drawPileK',drawPileK,k);const p=PR[k].pile,a=PILE[k];if(!pileOn(k)||!inView(p.x,p.y,80))return;const n=min(a.length,32);
 irB('pal',p.x,p.y,[48,42,48,44],q=>{q.setLineDash([6,5]);q.strokeStyle='rgba(245,197,24,.55)';q.lineWidth=2;lkRR(q,-42,-34,84,68,8);q.stroke();q.setLineDash([]);lkBox(q,-35,-24,70,50,6,IR.C.wood,{r:2});q.fillStyle='rgba(40,20,8,.45)';for(let y=-20;y<22;y+=8)q.fillRect(-35,y,70,1.4)});
 if(n)irB('pst|'+k+n,p.x,p.y,[46,52,46,34],q=>{for(let i=0;i<n;i++){const lay=floor(i/8),c=i%8,x=-22+(c%4)*15,y=-8+floor(c/4)*17-lay*7;if(k==='pig')irPig(q,x+(lay&1?2:-1),y,.78,i%3?'#8f847b':'#a0958b');else irIngot(q,x+(lay&1?1:-1),y+2,.72,i%3?'#8a8680':'#9c9892')}});
 const top=a.length?a[a.length-1]:{k,t:1,q:qLF()},pr=val(top)*BASEP()*gm()/max(.001,top.t),n1=a.length+' '+t_('stk'),n2=krT(pr),pn=t_(PR[k].n);
 ctx.font=`800 9.5px ${FONT}`;let PW=ctx.measureText(pn).width;ctx.font=`700 9px ${FONT}`;PW=Math.ceil(max(88,PW+14,ctx.measureText(n1+' · '+n2).width+14));const hw=PW/2;
 LBL.push({k:'p'+k,x:p.x-hw,y:p.y+38,w:PW,h:30,pr:1,ax:p.x,f:(lx,ly)=>{g.fillStyle='rgba(16,19,26,.9)';SK.rr(g,lx,ly,PW,30,8);g.fill();g.strokeStyle='rgba(245,197,24,.6)';g.lineWidth=1;SK.rr(g,lx+.5,ly+.5,PW-1,29,8);g.stroke();txt(pn,lx+hw,ly+9,9.5,C.ui,800);txt(n1+' · '+n2,lx+hw,ly+21,9.5,C.coin,700)}})});

/* cast shadows of what the old casters (5o) do not know: end chambers, stacks, coke ovens, the bridges in the air */
DPG.push(A=>{if(!LOOK||FUT())return;if(!rjGone()){const el=rjEra(),t=el?[RJX-30,RJY,80]:[RJX-24,RJY,170];A(dpBar(POS.skip.x+6,POS.skip.y-18,4,t[0],t[1],t[2],8));const n=lv('koks')?min(3,1+floor(lv('koks')/6)):0;if(n){A(dpBox(-715,186,50+52*(n-1),48,40));A(dpCyl(-640,182,9,110))}if(!el&&lv('cowper')){A(dpBar(-486,286,16,-214,286,16,6));A(dpBar(-214,286,24,-214,510,24,6))}}
 const x=F.x,y=F.y;if(era()<=2&&ET()==='sm'){A(dpBox(x-102,y-179,204,60,30));A(dpBox(x-102,y+119,204,60,38));A(dpCyl(x+132,y-141,14,130))}
 if(era()<=2&&slagOn())A(dpCyl(POS.pot.x,POS.pot.y+14,20,32));
 if(ET()==='conv'){const R=convR();A(dpBox(x-R*1.36,y-R*.62,R*2.72,R*1.5,10));A(dpBar(x-R*1.3,y-R*.7,R*1.28,x+R*1.3,y-R*.7,R*1.28,5));if(era()!==0)for(const s of[-1,1])A(dpCyl(x+s*R*.5,y-R*.7,4,R*3))}});

/* ================= joining: another 5p file may take the same hook for its eras – eras 0–2 stay here ================= */
/* (23.12, Ørjan's screenshot) a ladle in the caster's turret or in the ladle furnace is always 5p_arc's: those stations are drawn there, and the
   turret lifts it (eaRaise). With this file's ladle it hung below the fork in eras 0–2 */
const irArm=(n,a)=>n==='drawLadle'&&a[0]&&(a[0].arm!=null&&a[0].state!=='carried'||a[0].state==='lf');
queueMicrotask(()=>{for(const n in IR.own){const f=IR.own[n],o=LK[n];if(o&&o!==f)LK[n]=(...a)=>era()<=2&&!irArm(n,a)?f(...a):o(...a)}});
/* a stream that has run out: canvas ignores a line width of 0 and kept the last one, so a thin thread hung from the upright converter
   (and every other furnace) at the end of a tap */
{const s0=stream;stream=function(a,b,c,d,w){if(w>.03)s0(a,b,c,d,w)}}
