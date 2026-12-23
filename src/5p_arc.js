/* ======================= 5p_arc – the electric steelworks (eras 3–5, and what still stands of it in 6–7) in the look of 5p_look =======================
   Everything keeps the old anchor points, because the glow pass, the sparks and the streams in 5_draw / 5c use them:
     furnace centre F · tap nose F.x+103,−11 (bottom tap, eras 4–6) / F.x+133,−29 (spout, era 3; see eaStream0), turned by tilt·.25 round F · the arcs show at F.y−30 (roof centre)
     slag over the door sill at F.x, down to F.y+96 and the chute · conveyor surface y 600 · a ladle's mouth lies at L.y−6
     tundish pouring box PBX/TUR.y · mould and strand rows SY(i) · ladle furnace arcs at POS.lf
   So a machine's TOP lies where the flat drawing lay, and its front face goes down from there.
   Still bodies are baked (eaC → lkCache) with their dirt painted on in the same bake (eaDirt); only moving, glowing and filled parts are drawn live. */
const eaOn=()=>{const e=era();return e>=3&&e<8};
/* take over an old draw function in the eras where `on()` holds; whatever another file has put there before stays for the other eras */
function eaTake(n,old,on,fn){const prev=LK[n];LK[n]=(...a)=>{if(on(...a))return fn(...a);if(prev)return prev(...a);return lkOld(n,old,...a)}}
/* colours per era: a warm brown 1975 shop, a blue-grey 1985 shop, a light modern one */
const eaP=()=>{const e=era();return e===3?{sh:'#93796a',lo:'#5d5049',roof:'#a48d7c',st:'#7e7a74',wall:'#8b9080',acc:'#d9a032',tube:0}:e===4?{sh:'#8496a8',lo:'#555e6a',roof:'#93a5b6',st:'#737d89',wall:'#8f9a9c',acc:'#eab52c',tube:1}:{sh:'#a3b1be',lo:'#5f6b78',roof:'#b3c0cb',st:'#83909c',wall:'#a9b4ba',acc:'#f2b82e',tube:1}};
/* ---------- dirt: the amounts of 5c (dust on the spot, wear by era and hall), in five steps per body ---------- */
const eaDL=new Map();
function eaLvl(id,x,y){let o=eaDL.get(id);if(o&&T>=o.t&&T-o.t<o.d&&o.e===era())return o.l;let l=0;try{const c=dirtAt(x,y);l=Math.round(4*min(1,.75*(c?c.dt:0)+.5*(.3+.7*dirt())*dbZoneRate(x,y)))}catch(e){}
 if(o&&o.e===era()&&Math.abs(o.l-l)<1)l=o.l;eaDL.set(id,{t:T,d:1.5+hsh(x*.3+y)*1.5,e:era(),l});return l}
/* painted over what is already in the bake (source-atop): film, grime at the foot, dust on top, rust runs, soot */
function eaDirt(q,x,y,w,h,l,sd,o){if(!l)return;o=o||{};const k=l/4,R=dbRng((sd*7919|0)^(typeof dirtSeed==='function'?dirtSeed():1));q.save();q.globalCompositeOperation='source-atop';
 q.fillStyle=`rgba(58,46,36,${.1*k})`;q.fillRect(x,y,w,h);
 const g1=q.createLinearGradient(0,y+h*.45,0,y+h);g1.addColorStop(0,'rgba(38,29,22,0)');g1.addColorStop(1,`rgba(34,26,20,${.5*k})`);q.fillStyle=g1;q.fillRect(x,y+h*.45,w,h*.55);
 const n=Math.round(w*h/420*k);for(let i=0;i<n;i++){const px=x+R()*w,py=y+R()*h*(.35+.65*R()),r=.5+R()*1.5;q.fillStyle=R()<.55?`rgba(52,42,34,${.2+.3*k})`:`rgba(190,172,148,${.12+.22*k})`;q.beginPath();q.ellipse(px,py,r*1.6,r,0,0,TAU);q.fill()}
 const m=Math.round((w/26)*k*(o.rust==null?1:o.rust));for(let i=0;i<m;i++){const px=x+w*(.04+.92*R()),py=y+h*(.2+R()*.5),len=(5+R()*h*.32),wd=1.2+R()*2.4,c=R()<.6?'132,68,32':'70,50,38',g2=q.createLinearGradient(0,py,0,py+len);g2.addColorStop(0,`rgba(${c},${.55*k+.1})`);g2.addColorStop(1,`rgba(${c},0)`);q.fillStyle=g2;q.beginPath();q.moveTo(px-wd/2,py);q.lineTo(px+wd/2,py);q.lineTo(px+wd*.15,py+len);q.lineTo(px-wd*.15,py+len);q.fill()}
 for(const s of o.soot||[]){const g3=q.createRadialGradient(s[0],s[1],1,s[0],s[1],s[2]);g3.addColorStop(0,`rgba(20,15,13,${.3+.5*k})`);g3.addColorStop(1,'rgba(20,15,13,0)');q.fillStyle=g3;q.beginPath();q.arc(s[0],s[1],s[2],0,TAU);q.fill()}
 q.restore()}
/* a baked body: key (what it is), its place for the dirt, the canvas box and the painter */
function eaC(id,wx,wy,x0,y0,w,h,fn,o){const l=o&&o.clean?0:eaLvl(id,wx,wy),e=era();return lkCache('ea|'+id+'|'+e+'|'+l+'|'+(l?S.dirtSeed|0:0),w,h,-x0,-y0,q=>{fn(q);if(l)eaDirt(q,x0,y0,w,h,l,hsh(wx*.7+wy*1.3)*999,o)})}
/* ---------- small parts ---------- */
const eaCu='#d08b4e';
const eaBolt=(q,x,y,r)=>{q.fillStyle='rgba(20,18,18,.5)';q.beginPath();q.arc(x+.4,y+.6,r,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.beginPath();q.arc(x-.2,y-.2,r*.6,0,TAU);q.fill()};
/* yellow-black stripes with a little light on them */
function eaHaz(q,x,y,w,h){q.save();lkRR(q,x,y,w,h,min(2,h/2));q.clip();q.fillStyle='#f3bf2c';q.fillRect(x,y,w,h);q.fillStyle='#2a2622';for(let s=-h;s<w+h;s+=11){q.beginPath();q.moveTo(x+s,y+h);q.lineTo(x+s+5.5,y+h);q.lineTo(x+s+5.5+h,y);q.lineTo(x+s+h,y);q.fill()}q.fillStyle='rgba(255,255,255,.25)';q.fillRect(x,y,w,max(.8,h*.22));q.restore()}
/* a cable or hose hanging in the air */
function eaHose(q,x0,y0,cx,cy,x1,y1,w,col){const P_=()=>{q.beginPath();q.moveTo(x0,y0);q.quadraticCurveTo(cx,cy,x1,y1)};q.lineCap='round';P_();q.strokeStyle=lkL(col,-.55);q.lineWidth=w+1.6;q.stroke();P_();q.strokeStyle=col;q.lineWidth=w;q.stroke();q.save();q.translate(-w*.16,-w*.18);P_();q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=max(.8,w*.24);q.stroke();q.restore();q.lineCap='butt'}
/* a round bar or roller lying along x / a hot bar with its own light */
function eaBar(q,x,y,w,h,k,col){const c=k>.12?heat(k):col||'#5d636b',gr=q.createLinearGradient(0,y-h/2,0,y+h/2);if(k>.12){gr.addColorStop(0,heat(min(1,k+.12)));gr.addColorStop(.35,c);gr.addColorStop(1,heat(max(.2,k-.2)))}else{gr.addColorStop(0,lkL(c,.4));gr.addColorStop(.4,c);gr.addColorStop(1,lkL(c,-.5))}q.fillStyle=gr;q.fillRect(x,y-h/2,w,h)}
/* scrap that looks like scrap: beams, plates, pipes, turnings and bales, lit from the left */
const eaSC=['#8b8f96','#a5673f','#6e7680','#8a5a3c','#b8bdc4','#7a4b34','#5f676f'];
function eaScrap(q,x,y,s,a,b,hot,dim){let c=eaSC[floor(b*6.99)];if(dim)c=lkL(c,-dim);if(hot)c=hot;const t=floor(a*97)%6;q.save();q.translate(x,y);q.rotate((a-.5)*2.6);
 q.fillStyle='rgba(12,10,10,.4)';q.fillRect(-s,-s*.3+1.6,s*2,s*.9);
 if(t===0){/* H beam */q.fillStyle=lkL(c,-.35);q.fillRect(-s*1.2,-s*.38,s*2.4,s*.76);q.fillStyle=c;q.fillRect(-s*1.2,-s*.38,s*2.4,s*.24);q.fillStyle=lkL(c,.3);q.fillRect(-s*1.2,-s*.38,s*2.4,s*.1);q.fillStyle=lkL(c,-.1);q.fillRect(-s*1.2,s*.16,s*2.4,s*.22)}
 else if(t===1){/* pipe */const g1=q.createLinearGradient(0,-s*.34,0,s*.34);g1.addColorStop(0,lkL(c,.15));g1.addColorStop(.3,lkL(c,.4));g1.addColorStop(1,lkL(c,-.45));q.fillStyle=g1;q.fillRect(-s*1.1,-s*.34,s*2.2,s*.68);q.fillStyle=lkL(c,-.6);q.beginPath();q.ellipse(s*1.1,0,s*.16,s*.34,0,0,TAU);q.fill()}
 else if(t===2){/* bale of thin sheet */q.fillStyle=lkL(c,-.3);lkRR(q,-s*.8,-s*.55,s*1.6,s*1.2,1.5);q.fill();q.fillStyle=lkL(c,.1);lkRR(q,-s*.8,-s*.55,s*1.6,s*.8,1.5);q.fill();q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=.8;q.beginPath();q.moveTo(-s*.6,-s*.3);q.lineTo(-s*.1,-s*.42);q.lineTo(s*.2,-s*.18);q.lineTo(s*.65,-s*.36);q.stroke()}
 else{/* plate cuttings */q.fillStyle=lkL(c,-.4);q.beginPath();q.moveTo(-s,-s*.3);q.lineTo(s*.7,-s*.5);q.lineTo(s,s*.4);q.lineTo(-s*.6,s*.62);q.fill();q.fillStyle=c;q.beginPath();q.moveTo(-s,-s*.42);q.lineTo(s*.7,-s*.62);q.lineTo(s,s*.2);q.lineTo(-s*.6,s*.42);q.fill();q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=.8;q.beginPath();q.moveTo(-s*.6,s*.42);q.lineTo(-s,-s*.42);q.lineTo(s*.7,-s*.62);q.stroke()}
 q.restore()}

/* =================================== THE ARC FURNACE ===================================
   Local frame: 0,0 = F. The vessel stands on its tilting platform: foot of the shell y 46, sill 24, rim −17, roof centre −35. */
const EAR=90,EAK=.36;
/* the furnace's floor plate with the cradle it rocks on (does not tilt) */
function eaBase(q,P_){lkCyl(q,0,43,99,12,'#565c64',{k:.5,top:'#474c54'});
 q.save();q.beginPath();q.ellipse(0,35.5,97,48,0,0,TAU);q.clip();q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=1;q.beginPath();for(let x=-96;x<98;x+=8){q.moveTo(x,-14);q.lineTo(x,86)}q.stroke();q.strokeStyle='rgba(255,255,255,.07)';q.beginPath();for(let y=-8;y<86;y+=8){q.moveTo(-98,y);q.lineTo(98,y)}q.stroke();
 /* the dark opening the vessel sits in */const g1=q.createRadialGradient(0,50,40,0,50,92);g1.addColorStop(0,'rgba(12,8,7,.95)');g1.addColorStop(.72,'rgba(16,11,9,.75)');g1.addColorStop(1,'rgba(16,11,9,0)');q.fillStyle=g1;q.beginPath();q.ellipse(0,48,92,38,0,0,TAU);q.fill();q.restore();
 /* yellow edge */q.strokeStyle='#e2b02c';q.lineWidth=2.4;q.beginPath();q.ellipse(0,36,95,46,0,.1*PI,.42*PI);q.stroke();q.beginPath();q.ellipse(0,36,95,46,0,.58*PI,.9*PI);q.stroke();
 /* rocker cradles left and right */for(const s of[-1,1]){lkBox(q,s*60-15,62,30,13,20,'#6a727c',{r:3});q.fillStyle='#2b2f35';for(let i=0;i<4;i++)q.fillRect(s*60-11+i*6.4,66,3.2,7)}}
/* the shell: dished lower part, sill ring, water-cooled panels (bricks in 1975), rim, slag door, tap side */
function eaShell(q,P_){const e=era();
 /* tap side: the long spout of 1975 or the balcony of a bottom-tapping furnace */
 if(e===3){q.fillStyle='#4a3a32';q.beginPath();q.moveTo(76,-10);q.lineTo(134,-34);q.lineTo(134,-20);q.lineTo(80,26);q.fill();const g0=q.createLinearGradient(0,-24,0,18);g0.addColorStop(0,'#a37a60');g0.addColorStop(1,'#53392c');q.fillStyle=g0;q.beginPath();q.moveTo(80,0);q.lineTo(134,-27);q.lineTo(134,-20);q.lineTo(84,24);q.fill();q.fillStyle='#2b1a14';q.beginPath();q.moveTo(78,-9);q.lineTo(133,-33);q.lineTo(133,-27);q.lineTo(80,0);q.fill()}
 else{const g0=q.createLinearGradient(70,0,114,0);g0.addColorStop(0,lkL(P_.lo,.35));g0.addColorStop(.5,P_.lo);g0.addColorStop(1,lkL(P_.lo,-.45));q.fillStyle=g0;q.beginPath();q.moveTo(70,-14);q.lineTo(102,-16);q.quadraticCurveTo(115,-15,115,-7);q.lineTo(112,4);q.quadraticCurveTo(101,27,72,40);q.fill();
  q.fillStyle=lkL(P_.sh,.1);q.beginPath();q.moveTo(70,-20);q.lineTo(101,-20);q.quadraticCurveTo(116,-18,115,-11);q.quadraticCurveTo(112,-4,72,-2);q.fill();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1.2;q.beginPath();q.moveTo(90,-19.4);q.lineTo(101,-19.4);q.quadraticCurveTo(113,-18,114,-12);q.stroke();
  q.fillStyle='#c4ad84';q.beginPath();q.ellipse(103,-11.6,7,4.6,0,0,TAU);q.fill();q.fillStyle='#2a1912';q.beginPath();q.ellipse(103,-11.2,4.4,2.8,0,0,TAU);q.fill()}
 /* lower shell with its plates and bolts */
 lkCone(q,0,54,70,92,34,P_.lo,{k:EAK});q.strokeStyle='rgba(0,0,0,.28)';q.lineWidth=1.2;for(let i=1;i<12;i++){const a=i/12*PI,c=Math.cos(a),s=Math.sin(a);q.beginPath();q.moveTo(c*70,54+s*70*EAK);q.lineTo(c*92,33+s*92*EAK);q.stroke();for(const t of[.25,.75])eaBolt(q,lerp(c*70,c*92,t)+3,lerp(54+s*25,33+s*33,t),1.1)}
 /* sill ring, then the upper shell */
 lkCyl(q,0,36,95,8,lkL(P_.st,.05),{k:EAK});
 lkCyl(q,0,31,90,72,P_.sh,{k:EAK});
 const N=20,ytop=y=>31-y*OK;for(let i=0;i<N;i++){const a=i/N*PI,b=(i+1)/N*PI,ca=Math.cos(a)*90.2,cb=Math.cos(b)*90.2,sa=Math.sin(a)*32.4,sb=Math.sin(b)*32.4,panel=(z0,z1,m)=>{q.beginPath();q.moveTo(lerp(ca,cb,m),ytop(z0)+lerp(sa,sb,m));q.lineTo(lerp(cb,ca,m),ytop(z0)+lerp(sb,sa,m));q.lineTo(lerp(cb,ca,m),ytop(z1)+lerp(sb,sa,m));q.lineTo(lerp(ca,cb,m),ytop(z1)+lerp(sa,sb,m));q.closePath()};
  if(P_.tube){panel(8,66,.06);q.fillStyle='rgba(16,26,40,.2)';q.fill();q.strokeStyle='rgba(255,255,255,.34)';q.lineWidth=.8;q.stroke();
   for(let z=13;z<64;z+=7){q.beginPath();q.moveTo(lerp(ca,cb,.12),ytop(z)+lerp(sa,sb,.12));q.lineTo(lerp(cb,ca,.12),ytop(z)+lerp(sb,sa,.12));q.strokeStyle='rgba(10,18,28,.38)';q.lineWidth=2.6;q.stroke();q.strokeStyle='rgba(255,255,255,.34)';q.lineWidth=1;q.translate(0,-1);q.stroke();q.translate(0,1)}}
  else for(let z=6,j=0;z<64;z+=9,j++)if((i+j)%1===0){q.save();panel(z,z+7.4,j%2?.06:.04);q.fillStyle=hsh(i*3+j*7)>.5?'rgba(150,66,38,.42)':'rgba(70,36,26,.38)';q.fill();q.restore()}}
 /* cooling-water header round the sill, rim ring */
  if(P_.tube){q.strokeStyle='#2f6ea8';q.lineWidth=3.4;q.beginPath();q.ellipse(0,32,94,33.6,0,.07*PI,.4*PI);q.stroke();q.beginPath();q.ellipse(0,32,94,33.6,0,.6*PI,.93*PI);q.stroke();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1;q.beginPath();q.ellipse(0,31,94,33.6,0,.6*PI,.93*PI);q.stroke()}
 lkCyl(q,0,-12.6,94,7,P_.st,{k:EAK,top:lkL(P_.st,.1)});for(let i=1;i<14;i++){const a=i/14*PI;eaBolt(q,Math.cos(a)*94,-14.6+Math.sin(a)*33.8,1.3)}
 /* conveyor-fed: the steel hood in the left side where the scrap goes in */
 if(e>=5){lkBox(q,-107,10,30,13,56,lkL(P_.st,.05),{r:4,top:lkL(P_.st,.2)});eaHaz(q,-106,-9,28,4);for(const x of[-102,-83])for(const y of[2,17])eaBolt(q,x,y,1.4)}
 /* slag door in the front: frame, dark opening, the lifted door above it */
 q.fillStyle=lkL(P_.st,-.28);lkRR(q,-25,25,50,45,4);q.fill();q.fillStyle=lkL(P_.st,.18);lkRR(q,-25,24,50,4,2);q.fill();q.fillStyle='#160d0a';lkRR(q,-17,34,34,32,3);q.fill();
 q.strokeStyle='rgba(255,255,255,.25)';q.lineWidth=1;q.beginPath();q.moveTo(-24.4,67);q.lineTo(-24.4,27);q.stroke();for(const s of[-1,1])for(const y of[32,45,58])eaBolt(q,s*21,y,1.3)}
/* the slag stream's sway and half width: one and the same on the lip and in the chute, or it breaks where they meet */
const eaSlW=yy=>RM?0:Math.sin(yy*.05+T*1.3)*.8,eaSlH=yy=>7+.9*Math.sin(yy*.13+T*1.7);
/* the slag lip from the sill down to the edge of the floor plate */
function eaLip(q){q.fillStyle='#3a302a';q.beginPath();q.moveTo(-17,65);q.lineTo(17,65);q.lineTo(13,97);q.lineTo(-13,97);q.fill();const g1=q.createLinearGradient(-17,0,17,0);g1.addColorStop(0,'#8a7768');g1.addColorStop(.16,'#5c4c42');g1.addColorStop(.17,'#211713');g1.addColorStop(.83,'#1b120f');g1.addColorStop(.84,'#4a3c34');g1.addColorStop(1,'#33291f');q.fillStyle=g1;q.beginPath();q.moveTo(-15,64);q.lineTo(15,64);q.lineTo(12,96);q.lineTo(-12,96);q.fill()}
/* the roof: flanged ring, shallow cooled dome, refractory centre with three electrode holes. Anchor = rim centre */
const EAE=[[-16,-4],[16,-4],[0,7]];/* electrodes round the roof centre (two behind, one in front) */
function eaRoof(q,P_){lkCyl(q,0,2,90,5,lkL(P_.st,-.06),{k:EAK,top:P_.roof});
 const g1=q.createRadialGradient(-34,-22,6,0,-6,92);g1.addColorStop(0,lkL(P_.roof,.5));g1.addColorStop(.42,P_.roof);g1.addColorStop(1,lkL(P_.roof,-.42));q.fillStyle=g1;q.beginPath();q.ellipse(0,-1.4,87,31.3,0,0,TAU);q.fill();
 /* the dome bulges: rings creep up towards the centre */
 const R_=[[80,-3],[70,-6],[60,-9.4],[50,-12.6],[41,-15.4]];
 for(const[r,y]of R_){if(P_.tube){q.strokeStyle='rgba(18,28,40,.3)';q.lineWidth=5;q.beginPath();q.ellipse(0,y,r,r*EAK,0,0,TAU);q.stroke();q.strokeStyle=lkL(P_.roof,.1);q.lineWidth=3.2;q.beginPath();q.ellipse(0,y-.8,r,r*EAK,0,0,TAU);q.stroke();q.strokeStyle='rgba(255,255,255,.45)';q.lineWidth=1.1;q.beginPath();q.ellipse(0,y-1.8,r,r*EAK,0,PI*.8,PI*1.75);q.stroke()}
  else{q.strokeStyle='rgba(60,34,24,.35)';q.lineWidth=1.2;q.beginPath();q.ellipse(0,y,r,r*EAK,0,0,TAU);q.stroke()}}
 q.strokeStyle=P_.tube?'rgba(24,34,46,.35)':'rgba(60,34,24,.35)';q.lineWidth=1.6;for(let i=0;i<14;i++){const a=i/14*TAU+.22;q.beginPath();q.moveTo(Math.cos(a)*36,-17+Math.sin(a)*36*EAK);q.lineTo(Math.cos(a)*86,-1.4+Math.sin(a)*86*EAK);q.stroke()}
 /* refractory centre piece */lkCyl(q,0,-14,33,6,'#c9b592',{k:EAK,top:'#dccaa6'});for(const[x,y]of EAE){q.fillStyle='#8f7d60';q.beginPath();q.ellipse(x,-18+y*.8,9.4,4.6,0,0,TAU);q.fill();q.fillStyle='#1a100c';q.beginPath();q.ellipse(x,-18+y*.8,7.8,3.6,0,0,TAU);q.fill()}
 /* lifting lugs */for(const s of[-1,1]){lkBox(q,s*52-5,-18,10,6,12,P_.acc,{r:2})}
 /* fourth hole with its elbow (the conveyor-fed furnace sends its gas back through the tunnel) / fifth hole for lime */
 if(era()<5){lkCyl(q,-52,-2,14,8,P_.st,{k:.42,top:lkL(P_.st,.2)})}if(era()>3){lkCyl(q,38,-9,9,7,P_.st,{k:.42,open:'#1a100c'})}}
/* the transformer house behind the furnace: floor anchor = its front edge centre */
function eaTrafo(q,P_,big,tier){const w=big?166:148,x=-w/2,h=52;
 /* cooling fins at both ends */
 for(const s of[-1,1])for(let i=0;i<(big?4:3);i++)lkBox(q,s>0?w/2+1+i*4.6:-w/2-5-i*4.6,-31,3.6,24,36,'#7d868c',{r:1.4});
 lkBox(q,x,-40,w,40,h,P_.wall,{r:5,top:lkL(P_.wall,.14)});
 /* wall panels, door, windows, sign */
 q.strokeStyle='rgba(20,24,28,.16)';q.lineWidth=1.2;q.beginPath();for(let a=x+14;a<w/2-4;a+=13){q.moveTo(a,-30);q.lineTo(a,-3)}q.stroke();q.fillStyle='rgba(20,18,18,.28)';q.fillRect(x+2,-4,w-4,3);
 q.fillStyle='#4b5a60';lkRR(q,x+9,-24,15,24,2);q.fill();q.fillStyle='rgba(255,255,255,.22)';lkRR(q,x+10,-23,6,21,1);q.fill();lkWin(q,x+33,-24,13,8);if(big)lkWin(q,w/2-24,-24,13,8);
 q.fillStyle='#ffd23c';q.beginPath();q.moveTo(w/2-40,-26);q.lineTo(w/2-31.5,-11);q.lineTo(w/2-48.5,-11);q.closePath();q.fill();q.fillStyle='#2a2320';q.beginPath();q.moveTo(w/2-39,-23);q.lineTo(w/2-42.6,-16.6);q.lineTo(w/2-40,-16.6);q.lineTo(w/2-41.4,-12);q.lineTo(w/2-36.6,-18.4);q.lineTo(w/2-39.4,-18.4);q.fill();
 /* on the roof: oil tank, fans, insulators */const yr=-h*OK;
 {const y=yr-26,g1=q.createLinearGradient(0,y-8,0,y+8);g1.addColorStop(0,'#dfe5e6');g1.addColorStop(.4,'#a3adb0');g1.addColorStop(1,'#525b5f');q.fillStyle='rgba(0,0,0,.25)';lkRR(q,x+18,y+4,56,9,4);q.fill();q.fillStyle=g1;lkRR(q,x+14,y-8,56,16,8);q.fill();q.fillStyle='rgba(0,0,0,.2)';q.fillRect(x+30,y-8,2,16);q.fillRect(x+52,y-8,2,16)}
 const nf=big?3:2;for(let i=0;i<nf;i++){const fx=w/2-22-i*27;lkCyl(q,fx,yr-15,11,7,'#8d979b',{k:.5,top:'#5a6468',open:'#20262a'})}
 for(let i=-1;i<=1;i++){for(let j=0;j<4;j++){q.fillStyle=j%2?'#b06a4c':'#8f5038';q.beginPath();q.ellipse(i*27,-22-j*3.2,6-j*.4,2.6,0,0,TAU);q.fill()}q.fillStyle=eaCu;lkRR(q,i*27-4,-38,8,6,1.6);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(i*27-3,-37.4,5,1.2)}
 if(tier>1)lkPipe(q,[[x+4,-34,70],[w/2-4,-34,70]],5,'#7d8f9c')}
/* what the furnace shows */
const EAPAN={v:0,t:0,s:0,u:0},eaSlE=to=>{const d=T-EAPAN.u;EAPAN.u=T;return EAPAN.s=d<0||d>1?to:EAPAN.s+clamp(to-EAPAN.s,-d*1.6,d*1.6)};/* the slag swells up and dies down */
function eaFurnace(){const x=F.x,y=F.y;if(!inView(x,y-30,260))return;const e=era(),P_=eaP(),a=(F.tilt||0)*.25,arc=arcVis(),fl=RM?.7:.5+.5*Math.abs(Math.sin(T*21)*Math.cos(T*6.7+.4)),ro=e<5?clamp(F.roof||0,0,1):0,tap=F.state==='tapping'&&F.tapT>.6,big=e>=4,
  bath=clamp(F.bath/fcap(),0,1),slag=e>=5?(CSB.slk||0):eaSlE(slagOn()&&F.solid>0&&!F.stop&&!(F.ch&&E_().ch==='bucket')?1:0),tr=min(2,floor(lv('power')/5)),hotK=max(bath,F.solid>0?.35:0);
 const up=ro>0?ease(min(1,ro/.35))*24:0,sw=ro>0?ease(clamp((ro-.25)/.75,0,1)):0,rx=34*sw,ry=-17-up-64*sw;
 lkPut(eaC('base',x,y+70,-106,-20,212,124,q=>eaBase(q,P_)),x,y);
 /* bucket furnaces have no chute: the slag drops from the lip into a flat pan on the floor (it used to end in the air) */
 if(e<5){lkPut(eaC('span',x,y+106,-30,-14,60,34,q=>{lkBox(q,-24,-6,48,18,8,'#5b5049',{r:4});q.fillStyle='#1c1411';lkRR(q,-20,-8.6,40,12,3);q.fill();for(const s of[-1,1])lkBox(q,s*26-3,-2,6,7,7,'#7a8088',{r:2})},{soot:[[0,-2,20]]}),x,y+106);const k=EAPAN.v=clamp(EAPAN.v+(slag>.02?1:-1)*clamp(T-EAPAN.t,0,.2)*(slag>.02?1.2:.35),0,1);EAPAN.t=T;
  if(k>.02){g.save();lkRR(g,x-20,y+97.4,40,12,3);g.clip();const q=g.createRadialGradient(x,y+102,1,x,y+102,20);q.addColorStop(0,rgba('#ffd27a',k));q.addColorStop(.55,rgba('#ff8a2c',.95*k));q.addColorStop(1,rgba('#8a2f10',.9*k));g.fillStyle=q;g.fillRect(x-20,y+97,40,13);for(let i=0;i<6;i++){g.fillStyle=`rgba(70,34,20,${.5*k})`;g.beginPath();g.ellipse(x+(hsh(i*3.1)-.5)*32,y+100+hsh(i*5.7)*7,2.6+hsh(i)*2,1.2,0,0,TAU);g.fill()}g.restore()}}
 /* the transformer house and, over it, the heavy flexible cables */
 lkTall(y-131,[x-108,y-206,x+108,y-128],()=>lkPut(eaC('trafo'+(big?2:1)+tr,x,y-150,-110,-92,220,96,q=>eaTrafo(q,P_,big,tr)),x,y-131));
 g.save();g.translate(x,y);g.rotate(a);
 const open=ro>.02;
 lkPut(eaC('shell',x,y+20,-110,-52,250,142,q=>eaShell(q,P_),{soot:[[0,22,24],[-70,-14,16]]}),0,0);
 if(open){/* the glowing pot */g.save();g.beginPath();g.ellipse(0,-17,84,30,0,0,TAU);g.clip();let q=g.createLinearGradient(0,-48,0,14);q.addColorStop(0,mix('#3a1a10','#ff9a3a',.35+.6*hotK));q.addColorStop(1,mix('#1a0c08','#8a2c0c',.4+.6*hotK));g.fillStyle=q;g.fillRect(-90,-50,180,70);
  q=g.createRadialGradient(-16,0,4,0,0,80);q.addColorStop(0,mix('#6a2412','#fff0b8',hotK));q.addColorStop(.5,mix('#4a180d','#ffa437',hotK));q.addColorStop(1,mix('#260d08','#d2440f',hotK));g.fillStyle=q;const by=6-10*bath;g.beginPath();g.ellipse(0,by,80,27,0,0,TAU);g.fill();
  const n=Math.round(30*clamp(F.solid/fcap()+.02,0,1));for(let i=0;i<n;i++){const t=hsh(i*3.3)*TAU,r=Math.sqrt(hsh(i*7.1));eaScrap(g,Math.cos(t)*62*r,by-2+Math.sin(t)*19*r,5+4*hsh(i),hsh(i*2.7),hsh(i*5.9),hsh(i*1.9)>.5?heat(.4+.3*hsh(i)):0)}g.restore();
  g.strokeStyle='rgba(255,196,120,.5)';g.lineWidth=1.4;g.beginPath();g.ellipse(0,-17,84,30,0,.05*PI,.95*PI);g.stroke()}
 /* the arcs' light leaks out between roof and shell */
 if(!open&&(arc>0||tap||bath>.05)){const k=arc>0?.45+.5*fl*arc:.28;g.strokeStyle=rgba('#ffb45a',k);g.lineWidth=2.2;g.beginPath();g.ellipse(0,-13.6,91,32.8,0,.04*PI,.96*PI);g.stroke()}
 /* slag door: light and flames inside, the sill */
 {const k=clamp((arc>0?.55+.45*fl:.3)+(slag?.2:0),0,1),hk=bath>.02||F.solid>0?1:0;if(hk){const q=g.createLinearGradient(0,38,0,66);q.addColorStop(0,rgba('#ff8a2a',.55*k));q.addColorStop(1,rgba('#ffe2a0',.95*k));g.fillStyle=q;lkRR(g,-16,38,32,28,3);g.fill()}
  /* the door leaf hangs over the upper half */lkBox(g,-19,27,38,5,18,P_.st,{r:2.5});g.fillStyle='rgba(20,24,30,.3)';for(let i=0;i<5;i++)g.fillRect(-15+i*6.6,23.5,3,7);
  lkPut(eaC('lip',x,y+80,-20,60,40,40,eaLip),0,0);
  if(slag>.02){/* foaming slag creeps over the sill and down the lip */const wv=yy=>eaSlW(y+yy),ed=m=>{g.beginPath();for(let yy=60;yy<=97;yy+=4)g.lineTo(wv(yy)-(yy<66?13:eaSlH(y+yy))*m*(.6+.4*slag),yy);for(let yy=97;yy>=60;yy-=4)g.lineTo(wv(yy)+(yy<66?13:eaSlH(y+yy))*m*(.6+.4*slag),yy);g.closePath()};ed(1);g.fillStyle=rgba('#9a3410',.95*slag);g.fill();ed(.66);const q=g.createLinearGradient(0,60,0,97);q.addColorStop(0,rgba('#fff0c0',slag));q.addColorStop(1,rgba('#ff9a34',slag));g.fillStyle=q;g.fill();
   for(let i=0;i<9;i++){const u=((i*.113+(RM?0:T*.45))%1),yy=62+u*34;g.fillStyle=i%3?rgba('#7a2f12',.55*slag):rgba('#fff6d8',.7*slag);g.beginPath();g.ellipse(wv(yy)+(hsh(i*3.7)-.5)*9,yy,1.4+hsh(i)*1.6,1+hsh(i),0,0,TAU);g.fill()}}}
 /* burners and lances in the wall: copper blocks with a blue-white tongue at the joint while they burn */
 if(e>=4){const n=lv('lans')>=2?4:2,A=[.2*PI,.8*PI,.32*PI,.68*PI];for(let i=0;i<n;i++){const c=Math.cos(A[i])*91,s=14+Math.sin(A[i])*32.5;lkBox(g,c-5.5,s-3,11,6,12,i===1&&lv('kull')?'#4a4f57':eaCu,{r:2});if(arc>0){const f=.6+.4*(RM?.5:Math.sin(T*31+i*2.3));g.fillStyle=rgba('#cfe6ff',.8*f);g.beginPath();g.ellipse(c,s-8.4,3.4,1.8,0,0,TAU);g.fill()}}}
 /* the tap */
 if(e===3){if(tap){const q=g.createLinearGradient(78,0,134,0);q.addColorStop(0,'#fff0b0');q.addColorStop(1,'#ffb23a');g.fillStyle=q;g.beginPath();g.moveTo(80,-8);g.lineTo(133.6,-31.6);g.lineTo(133.6,-27.6);g.lineTo(82,-2);g.fill();g.strokeStyle='rgba(150,50,10,.5)';g.lineWidth=1;g.beginPath();g.moveTo(82,-2);g.lineTo(133.6,-27.6);g.stroke()}}
 else if(tap){g.fillStyle='#fff0b4';g.beginPath();g.ellipse(103,-11.4,5,3.2,0,0,TAU);g.fill()}
 g.restore();
 /* roof, electrodes, masts and duct: between the people */
 const roofC=eaC('roof',x,y-20,-94,-44,188,80,q=>eaRoof(q,P_),{rust:.6,soot:[[-52,-10,24],[0,-18,30]]});
 const R_=()=>{g.save();g.translate(x,y);g.rotate(a);lkPut(roofC,rx,ry);g.restore()};if(!open)R_();
 lkTall(y-62,open?[x-80,y-210,x+130,y-52]:[x-52,y-136,x+52,y-60],()=>{if(open)R_();g.save();g.translate(x,y);g.rotate(a);eaMasts(P_,arc,fl,rx,ry+17,open);g.restore()});
 if(e<5)eaDuct(x,y,a,P_,arc,open,rx,ry);
 if(e>3&&lv('kalk'))lkTall(y-61,null,()=>{/* lime chute into the fifth hole, from the weigh hopper at the end of the belt; its lower part swings out of the way before the roof opens */const w=ease(clamp(ro*5,0,1));g.fillStyle='#4a515a';for(const d of[114,131])g.fillRect(x+d,y-106,3,40);lkCone(g,x+124,y-96,6,13,26,'#97a1ab',{k:.42,open:'#3a352e'});lkPipe(g,[[x+124,y-94],[x+lerp(110,122,w),y-78],[x+lerp(46,120,w),y-lerp(58,70,w)],[x+lerp(38,119,w),y-lerp(30,52,w)]],7,'#97a1ab')})}
/* three electrode columns: masts behind the vessel, copper-clad arms, clamps, graphite. ox/oy = how far the roof has moved */
function eaMasts(P_,arc,fl,ox,oy,open){const mx=[-37,37,0],top=-124;
 /* cables from the transformer to the mast heads */if(true)for(let i=0;i<3;i++){const s=RM||!arc?0:Math.sin(T*1.6+i*1.7)*2.2*arc,x0=[-27,27,0][i],x1=mx[i]+ox,y1=top+oy+6;for(const d of[-3.4,3.4])eaHose(g,x0+d,-165,(x0+x1)/2+s+d*2.4,max(-165,y1)+26,x1+d,y1,4.6,'#2b2d33')}
 /* the swing column at the back and its beam: it lifts roof, masts and electrodes together and turns them aside for a bucket */
 lkCyl(g,86,-34,10,104,lkL(P_.st,-.12),{k:.4,bands:[[0,8,P_.acc],[92,10,P_.acc]]});lkPipe(g,[[86,-100],[40+ox,-86+oy],[-40+ox,-86+oy]],9,lkL(P_.st,-.1));
 for(let i=0;i<3;i++){const jy=RM?0:Math.sin(T*9+i*2.1)*.9*arc,ex=EAE[i][0]+ox,ey=-35+EAE[i][1]*.8+oy,ax=mx[i]+ox,ay=top+oy+jy,cy=ey-52+jy+(open?-6:0);
  /* mast */{const q=g.createLinearGradient(ax-7,0,ax+7,0);q.addColorStop(0,lkL(P_.st,.45));q.addColorStop(.4,P_.st);q.addColorStop(1,lkL(P_.st,-.5));g.fillStyle=q;lkRR(g,ax-7,ay-3,14,78,2);g.fill();g.fillStyle='rgba(0,0,0,.22)';for(let yy=ay+12;yy<ay+72;yy+=11)g.fillRect(ax-7,yy,14,1.6)}
 }
 for(let i=0;i<3;i++){const jy=RM?0:Math.sin(T*9+i*2.1)*.9*arc,ex=EAE[i][0]+ox,ey=-35+EAE[i][1]*.8+oy,ax=mx[i]+ox,ay=top+oy+jy,cy=ey-52+jy+(open?-6:0);
  /* the electrode: graphite, red-hot where it goes into the roof */
  {const q=g.createLinearGradient(ex-6,0,ex+6,0);q.addColorStop(0,'#7b7f88');q.addColorStop(.3,'#a2a7b0');q.addColorStop(.55,'#4c4f57');q.addColorStop(1,'#1f2126');g.fillStyle=q;lkRR(g,ex-5.6,cy-26,11.2,ey-cy+27+(open?10:0),2.4);g.fill();g.fillStyle='#c7ccd4';g.beginPath();g.ellipse(ex,cy-25,5.4,2,0,0,TAU);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(ex-5.6,cy-13,11.2,1.3);g.fillRect(ex-5.6,cy+20,11.2,1.3);
   if(open||arc>0||F.bath>0){const k=open?.8:.35+.55*arc*fl,yb=ey+(open?10:0),q2=g.createLinearGradient(0,yb-26,0,yb);q2.addColorStop(0,'rgba(255,90,20,0)');q2.addColorStop(1,rgba('#ffb060',k));g.fillStyle=q2;g.fillRect(ex-5.6,yb-26,11.2,26)}}
  /* arm: a copper-clad box beam from the mast to the clamp */
  {const w0=5.4,w1=6.6;g.fillStyle='#6b3a1c';g.beginPath();g.moveTo(ax-w0,ay+7);g.lineTo(ex-w1,cy+7);g.lineTo(ex+w1,cy+7);g.lineTo(ax+w0,ay+7);g.fill();const q=g.createLinearGradient(min(ax,ex)-7,0,max(ax,ex)+7,0);q.addColorStop(0,'#f2bd86');q.addColorStop(.5,eaCu);q.addColorStop(1,'#a8632f');g.fillStyle=q;g.beginPath();g.moveTo(ax-w0,ay-1);g.lineTo(ax+w0,ay-1);g.lineTo(ex+w1,cy+1);g.lineTo(ex-w1,cy+1);g.fill();g.strokeStyle='rgba(255,240,215,.6)';g.lineWidth=1.2;g.beginPath();g.moveTo(ax-w0+1,ay);g.lineTo(ex-w1+1,cy);g.stroke()}
  /* mast head and clamp */lkBox(g,ax-8,ay-8,16,9,9,P_.st,{r:2});lkBox(g,ex-9.5,cy-4,19,8,12,eaCu,{r:3,front:'#b06a34'});
  if(arc>0&&!open){if(i===0){g.globalCompositeOperation='lighter';g.globalAlpha=.34*arc*fl;g.drawImage(glowSpr('#bfaaff'),-54,-88,108,108);g.globalAlpha=1;g.globalCompositeOperation='source-over'}const q=g.createRadialGradient(ex,ey,0,ex,ey,13);q.addColorStop(0,`rgba(246,248,255,${.95*arc*fl})`);q.addColorStop(.4,`rgba(206,190,255,${.5*arc*fl})`);q.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=q;g.beginPath();g.ellipse(ex,ey,13,7,0,0,TAU);g.fill()}}}
/* off-gas elbow on the fourth hole, a gap that sucks in air, and the fixed cooled duct (eras 3–4) */
function eaDuct(x,y,a,P_,arc,open,rx,ry){const c=Math.cos(a),s=Math.sin(a),hx=-52,hy=-24,q=(u,v)=>[x+u*c-v*s,y+u*s+v*c];
 lkTall(y-60,[x-136,y-150,x-54,y-70],()=>{/* the fixed part: a cooled leg standing on the floor, open towards the elbow */
  lkCyl(g,x-116,y-78,17,74,P_.st,{k:.4,bands:[[4,5,lkL(P_.st,-.2)],[34,4,lkL(P_.st,-.2)],[64,8,P_.acc]],dome:14,top:lkL(P_.st,.1)});
  lkPipe(g,[[x-114,y-113],[x-91,y-105]],19,lkL(P_.roof,-.05))});
 lkTall(y-59,null,()=>{const o=q(hx+rx,hy+17+ry),m=q(hx-13+rx,hy-30+ry+17),n=q(hx-33+rx,hy-80+ry+17+0);const e0=q(hx-31+rx,-97+(ry+17));lkPipe(g,[[o[0],o[1]],[o[0]-1,o[1]-34],[e0[0]+1,e0[1]-3]],21,P_.roof);
  if(arc>0&&!open){g.fillStyle=rgba('#ffb060',.25+.4*F.flick*arc);g.beginPath();g.ellipse(e0[0]-3,e0[1]-3,4,9,.3,0,TAU);g.fill()}if(arc>0&&!open)lkSmoke(e0[0]-4,e0[1]-6,0,.35*arc,'#cfc6bd',6,.4)})}
eaTake('drawFurnace',drawFurnace,()=>eaOn()&&ET()==='eaf',eaFurnace);
/* (23.12) the tap stream (5_draw) leaves the hole that is drawn here – spout or nose, higher than the ladle's mouth – so the steel falls and never climbs */
const eaStream0=stream;stream=(x0,y0,x1,y1,w)=>{if(eaOn()&&ET()==='eaf'&&F.state==='tapping'&&F.L&&x1===F.L.x&&y1===F.L.y-6){const a=(F.tilt||0)*.25,c=Math.cos(a),s=Math.sin(a),u=era()===3?133:103,v=era()===3?-29.4:-11.4;x0=F.x+u*c-v*s;y0=F.y+u*s+v*c}eaStream0(x0,y0,x1,y1,w)};

/* =================================== SCRAP: yard heap, sprites for the conveyor =================================== */
const EASP=new Map();
/* a small piece of scrap, baked: v 0…15 (shape and colour), hot 0…8 (0 cold), dim in the shadow of the hood */
function eaPiece(v,hot,dim){const k=v*100+hot*2+(dim?1:0);let c=EASP.get(k);if(c)return c;c=document.createElement('canvas');c.width=c.height=40;const q=c.getContext('2d');if(q){q.scale(2,2);q.translate(10,10);eaScrap(q,0,0,4.6+hsh(v*3.3)*1.6,hsh(v*7.7),hsh(v*4.1),hot?heat(.2+hot*.065):0,dim?.45:0)}EASP.set(k,c);return c}
/* the scrap layer on the conveyor between xa and xb (same amounts and temperatures as the simulation) */
function eaLayer(xa,xb,yc,w,lanes,dim){const sp=5.4,cap=csCap(),pos=CSB.pos,o=((pos%sp)+sp)%sp,k0=floor(pos/sp),n=Math.ceil((xb-xa)/sp)+2;
 for(let i=-1;i<n;i++){const x=xa+i*sp+o;if(x<xa+2||x>xb-2)continue;const ci=csI(x),d=clamp(CSB.m[ci]/cap,0,1);if(d<.015)continue;const key=i-k0,tc=CSB.tc[ci],hk=tc<280?0:clamp((tc-280)/600,0,1),dq=CSB.m[ci]>1e-6?CSB.d[ci]/CSB.m[ci]:0;
  for(let l=0;l<lanes;l++){const h=hsh(key*3.17+l*11.31);if(h>d*1.15)continue;const a=hsh(key*5.13+l*2.37),b=hsh(key*1.7+l*7.9),yy=yc+((l+.5)/lanes-.5)*w*.86+(b-.5)*w*.14-d*2;
   if(dq>.01&&hsh(key*7.7+l*3.1)<dq){g.fillStyle=hk>.05&&b<.7?heat(.25+.45*hk):DRIC[floor(a*3.99)];SK.circ(g,x+(a-.5)*3,yy,2+a*1.2);g.fill();g.fillStyle='rgba(255,255,255,.3)';SK.circ(g,x+(a-.5)*3-.6,yy-.7,.8);g.fill();continue}
   const hot=hk>0&&b<hk*1.6+.1?clamp(1+Math.round((hk*7)*(.75+.35*a)),1,8):0,z=(17+a*4)*(d>.6?1.1:1);g.drawImage(eaPiece(floor(a*15.99),hot,dim&&!hot),x+(a-.5)*2-z/2,yy-z/2,z,z)}}}
/* the scrap heap: a mound built of pieces, small and dark at the foot, lit on the left */
const EAYC={};
function eaYard(s){if(!s.open()||!inView(s.x,s.y,170))return;const n=min(170,Math.round(yardT(s)*2.2)),q=n<20?n:Math.round(n/6)*6;let c=EAYC[s.id];if(!c)c=EAYC[s.id]={cv:document.createElement('canvas'),k:''};
 const key=q+'|'+era();if(c.k!==key){c.k=key;c.cv.width=440;c.cv.height=560;const f=c.cv.getContext('2d');if(f){f.setTransform(2,0,0,2,0,0);const ox=110,oy=150,k=min(1,.4+q/150),fy=oy+34,rx=84*k,ry=62*k,H=112*k,sil=()=>{f.beginPath();for(let i=0;i<=40;i++){const a=i/40*PI,w=.95+.05*Math.sin(i*1.9)+.03*Math.sin(i*4.3);f.lineTo(ox+Math.cos(a)*rx*w,fy+Math.sin(a)*ry*w)}for(let i=0;i<=30;i++){const u=i/30,x=ox-rx*.95+u*rx*1.9,t=1-Math.abs(u*2-1);f.lineTo(x,fy+8-max(ry*.86*Math.sqrt(max(0,1-Math.pow(u*2-1,2))),H*OK*.94*Math.pow(t,.85)))}f.closePath()};
  if(q>4){const g1=f.createLinearGradient(ox-rx,fy-H*.6,ox+rx*.8,fy+ry);g1.addColorStop(0,'#5d5650');g1.addColorStop(.5,'#3b3532');g1.addColorStop(1,'#1f1b1a');f.fillStyle=g1;sil();f.fill()}
  const L=[],m=Math.round(q*3.1);for(let i=0;i<m;i++){const a=hsh(i*2.1+s.x)*TAU,r=Math.pow(hsh(i*5.3+s.y),.64),u=Math.cos(a)*r,w=Math.sin(a)*r,z=H*Math.pow(1-r,.85)*(.92+.16*hsh(i*9.1));L.push([ox+u*rx*.97,fy+w*ry*.95-z*OK,(4.6+hsh(i*1.7)*5.6)*(1.1-.25*(1-r)),hsh(i*3.1),hsh(i*4.7),u*.85+(1-r)*-.2+w*.18,w])}
  L.sort((a,b)=>a[6]-b[6]);for(const p of L)eaScrap(f,p[0],p[1],p[2],p[3],p[4],0,clamp(.14+p[5]*.5,0,.62));
  /* warm light over the top left, dark towards the right foot */f.globalCompositeOperation='source-atop';const g2=f.createLinearGradient(ox-80,oy-120,ox+84,oy+96);g2.addColorStop(0,'rgba(255,224,172,.36)');g2.addColorStop(.45,'rgba(255,220,170,0)');g2.addColorStop(1,'rgba(14,9,8,.52)');f.fillStyle=g2;f.fillRect(0,0,220,280);f.globalCompositeOperation='source-over'}}
 g.drawImage(c.cv,s.x-110,s.y-150,220,280);txt(tf(yardT(s))+' t',s.x,s.y+112,10,C.ui,800,'center',3);LOBS.push({x:s.x-26,y:s.y+105,w:52,h:14})}
eaTake('drawYard',drawYard,s=>eaOn()&&s.kind!=='ore',eaYard);

/* =================================== SCRAP BUCKETS (eras 3–4) =================================== */
/* a clamshell bucket: anchor = its old centre; mouth centre 0,−11; bottom 0,+17 */
function eaBucketQ(q,f,sd){lkCone(q,0,17,25,29,45,era()===3?'#8a6b52':'#7b8794',{k:.42,bands:[[3,5,'#5a5f67',1.5],[34,7,'#e3ad2b',2]],open:'#191412'});
 q.strokeStyle='rgba(16,12,10,.55)';q.lineWidth=2;q.beginPath();q.moveTo(0,28);q.lineTo(0,1);q.stroke();lkBox(q,-7,17,14,5,9,'#565d66',{r:2});for(const s of[-1,1]){lkBox(q,s*31-5,-2,10,7,13,'#60676f',{r:2});q.fillStyle='#d5dae0';q.beginPath();q.arc(s*31,-5,2.6,0,TAU);q.fill()}
 q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=1.2;for(const s of[-1,1]){q.beginPath();q.moveTo(s*13,24);q.lineTo(s*15,-1);q.stroke()}
 const n=Math.round(f*22);if(n){q.save();q.beginPath();q.rect(-30,-60,60,50+11*.42);q.ellipse(0,-11,23.5,9.4,0,0,TAU);q.clip();for(let i=0;i<n;i++){const a=hsh(i*3+sd)*TAU,r=Math.sqrt(hsh(i*7+sd));eaScrap(q,Math.cos(a)*18*r,-9-f*7*(1-r)+Math.sin(a)*6.5*r,4+hsh(i*2)*3,hsh(i*5.1+sd),hsh(i*2.3+sd),0,.1)}q.restore()}}
const eaBucket=(f,sd,x,y)=>{const k=Math.round(clamp(f,0,1)*8);lkPut(eaC('bk'+k+'_'+sd,POS.drop.x,POS.drop.y,-42,-34,84,68,q=>eaBucketQ(q,k/8,sd)),x,y)};
function eaCharge(){const cx=POS.drop.x,cy=POS.drop.y;if(!inView(cx+150,cy,320))return;const bt=bucketT();for(let i=1;i>=0;i--){const x=cx+(i?70:0),y=cy+(i?-6:0);dpC(x,y+14,26,40);eaBucket((S.chg-i*bt)/bt,i,x,y)}
 txt(t_('KURV'),cx,cy+5,10.5,C.ui,800,'center',3)}
eaTake('drawCharge',drawCharge,()=>eaOn()&&E_().ch==='bucket',eaCharge);
/* the crane carries the bucket in over the open vessel, the bottom opens, the scrap falls into the bath */
function eaFlight(){if(!F.ch||E_().ch!=='bucket')return;const c=F.ch,k=clamp(c.t/c.dur,0,1),cx=POS.drop.x,cy=POS.drop.y,fx=POS.F.x,fy=POS.F.y-66,e2=ease(min(1,k*2.2)),out=clamp((k-.69)/.15,0,1)/* up and away before the roof comes back */,bx=lerp(cx+20,fx,e2),by=lerp(cy,fy,e2)-Math.sin(PI*min(1,k*2.2))*24-ease(out)*150,op=k>.42?clamp((k-.42)/.12,0,1):0,ey=op*9;if(out>=1)return;
 dpC(bx+40,by+110,27,2);
 lkTall(POS.F.y-20,null,()=>{g.save();g.globalAlpha=1-clamp((out-.55)/.45,0,1);
  /* ropes, hook block, bail */{const q=g.createLinearGradient(0,by-150,0,by-40);q.addColorStop(0,'rgba(24,22,24,0)');q.addColorStop(1,'rgba(24,22,24,1)');g.fillStyle=q;g.fillRect(bx-7,by-150,2,112);g.fillRect(bx+5,by-150,2,112)}
  g.strokeStyle='#4a4f57';g.lineWidth=4;g.beginPath();g.moveTo(bx-31,by-6-ey);g.quadraticCurveTo(bx-26,by-32,bx,by-34);g.quadraticCurveTo(bx+26,by-32,bx+31,by-6-ey);g.stroke();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.2;g.stroke();lkBox(g,bx-10,by-40,20,8,14,'#e9b42e',{r:3});
  /* falling scrap */if(k>.44&&k<.72){for(let q=0;q<26;q++){const u=(k-.44)/.17-hsh(q*1.9)*.55;if(u<0||u>1)continue;const x=bx+(hsh(q)-.5)*(34+u*40),y=lerp(by+22,POS.F.y-4+(hsh(q*3)-.5)*14,u*u);eaScrap(g,x,y,4+3*hsh(q*7),hsh(q*2.7)+u*.6,hsh(q*4.3),0,0)}}
  if(op<=0)eaBucket(.95,3,bx,by);else{/* the two shells hang on one hinge in the middle of the mouth and swing apart at the bottom */const C_=eaC('bk'+(k<.5?5:0)+'_3',POS.drop.x,POS.drop.y,-42,-34,84,68,q=>eaBucketQ(q,k<.5?5/8:0,3));for(const s of[-1,1]){g.save();g.translate(bx,by-11);g.rotate(-s*.32*op);g.beginPath();g.rect(s<0?-44:-.5,-40,44.5,90);g.clip();lkPut(C_,0,11,g);g.restore()}}
  /* flames and dust when it lands in the hot heel */if(k>.52&&k<.86&&!RM){const u=(k-.52)/.34;for(let i=0;i<9;i++){const h=hsh(i*3.7),v=(u*1.5+h*.5)%1;const r=(v<.45?13:16)+v*24,ga=g.globalAlpha;g.globalAlpha=ga*(v<.45?.5:.4)*(1-u)*min(1,(1-v)*3);if(v<.45)g.globalCompositeOperation='lighter';g.drawImage(glowSpr(v<.45?'#ff9a30':'#8a7c70'),POS.F.x+(h-.5)*120+v*12-r,POS.F.y-18-v*62-r,2*r,2*r);g.globalCompositeOperation='source-over';g.globalAlpha=ga}}
  g.restore()})}
eaTake('drawBucketFlight',drawBucketFlight,()=>eaOn()&&ET()==='eaf',eaFlight);

/* =================================== LADLES =================================== */
/* the ladle: mouth centre 0,−8 (the tap stream ends at −6), foot 0,+19 */
function eaLadleQ(q){lkCone(q,0,19,21.5,27,43,'#76808c',{k:EAK,bands:[[2,4,'#5a626d',1.6],[15,5,'#8d97a3',2],[33,5,'#8d97a3',2]],top:'#9aa2ab'});
 /* bolts and the ribs between the two stiffening rings */q.fillStyle='rgba(16,18,22,.3)';for(const x of[-17,-6,6,17])q.fillRect(x-1,1+Math.sqrt(1-x*x/729)*9,2,9);
 /* lining, frozen steel on the lip */lkPut0(q);q.strokeStyle='#6b5a4e';q.lineWidth=3.4;q.beginPath();q.ellipse(0,-7.7,24.4,8.2,0,0,TAU);q.stroke();q.fillStyle='#1b1210';q.beginPath();q.ellipse(0,-7.4,23,7.4,0,0,TAU);q.fill();q.fillStyle='rgba(130,70,48,.5)';q.beginPath();q.ellipse(0,-9.6,22,5.6,0,PI,TAU);q.fill();
 q.fillStyle='#4d443e';for(const[x,w,h]of[[-14,4,9],[4,5,12],[17,3,7]]){const y=-7.7+Math.sqrt(max(0,1-x*x/640))*8.4;q.beginPath();q.moveTo(x-w,y);q.quadraticCurveTo(x-w*.4,y+h*1.2,x,y+h);q.quadraticCurveTo(x+w*.5,y+h*.9,x+w,y);q.fill()}}
function lkPut0(){}
/* trunnion i (±1) of a ladle whose lifting axis points along angle th on the floor */
function eaTrun(x,y,sc,th,i){const px=x+Math.cos(th)*i*30*sc,py=y+1+Math.sin(th)*i*30*.34*sc;lkBox(g,px-5.5*sc,py-1,11*sc,6*sc,11*sc,'#59616c',{r:2});g.fillStyle='#cdd3da';g.beginPath();g.arc(px,py-.5,2.8*sc,0,TAU);g.fill()}
/* how high a ladle stands in the turret's fork (the arm lifts it, so the shroud and the tundish get room under it) */
const EALIFT=36;
function eaRaise(L){const c=CRm.ose,car_=L.state==='carried',on=car_?(c.state==='lower'&&L.next==='tur'||c.state==='up'&&L.eaZ>.5/* lifted out of the fork first, then down to travelling height */?1:0):L.arm!=null?1:0,t=T;if(L.eaZ==null||L.eaT==null||t<L.eaT||t-L.eaT>1)L.eaZ=on;else{const d=(t-L.eaT)*2.6;L.eaZ+=clamp(on-L.eaZ,-d,d)}L.eaT=t;return ease(L.eaZ)*EALIFT}
/* the low car under a ladle by the tap (before the ladle car): it stays on the floor and fades when the crane takes the ladle, and is there when one is set down */
function eaTapCar(L,car_,hk,ir){const put=(x,y,a)=>{g.save();g.globalAlpha*=a;if(ir)irCar(x,y,66,52,irD('lad'+L.i,990+L.i*40,700,50,50));else lkPut(eaC('lcar0',x,y,-40,-14,80,62,q=>{lkBox(q,-34,4,68,34,14,'#5c646e',{r:4});eaHaz(q,-33,32,66,4);for(const w of[-24,24]){lkBallT(q,w,40,0,5,'#3a3f46')}}),x,y);g.restore()};
 if(carOn()){L.eaCar=null;return}if(!car_){const on=L.state==='park'||L.state==='filling'||L.state==='await'&&hyp(L.x-POS.tap.x,L.y-POS.tap.y)<30;L.eaCar=on?[L.x,L.y]:null;if(on)put(L.x,L.y,1);return}
 if(hk>.98)return;const c=CRm.ose,to=c.job&&c.job.to;if(c.state==='lower'){if(L.next==='park'&&to)put(to.x,to.y,1-hk)}else if(L.eaCar)put(L.eaCar[0],L.eaCar[1],1-hk)}
function eaLadle(L){if(!inView(L.x,L.y,110))return;const car_=L.state==='carried',up=eaRaise(L),x=L.x,y=L.y-up,hk=car_?ease(clamp(CRm.ose.h,0,1)):0/* 0 standing … 1 high in the crane: size, shadow and light follow it, nothing jumps */,sc=1+.12*hk,ir=era()<3,f=L.sm>0?clamp(L.steel/L.sm,0,1):0,has=L.steel>.01;
 dpC(x+44*hk,lerp(L.y+12,y+28,hk),25+2*hk,lerp(42+28*up/EALIFT,2,hk));
 eaTapCar(L,car_,hk,ir);if(ir&&L.steel>.05)irGlow(x,L.y+22,70,26,C.moltend,.3*f*(1-hk));
 /* the crane's trunnions sit left and right; the turret carries it by two seats of their own that lie across the arm */
 const th=L.arm!=null&&!car_?armA(L.arm)+PI/2:0,s0=Math.sin(th)>=0?-1:1,two=Math.abs(Math.sin(th))>.3;if(two)eaTrun(x,y,sc,th,s0);
 /* the ironworks' riveted ladle stays itself everywhere; its dirt belongs to the ladle, not to the place it is at */if(ir)irLadle(x,y,26*sc,has?max(.15,f):0,L.i,irD('lad'+L.i,990+L.i*40,700,50,50));else{g.save();g.translate(x,y);g.scale(sc,sc);lkPut(eaC('ladle'+L.i%3,990+L.i*40,700,-34,-20,68,52,eaLadleQ,{rust:1.4,soot:[[0,-6,26]]}),0,0);
 if(has){const k=max(.2,f),yy=-3.6-4*k,q=g.createRadialGradient(-6,yy-1,1,0,yy,22);q.addColorStop(0,'#fff4c8');q.addColorStop(.5,'#ffb23c');q.addColorStop(1,'#d8480e');g.save();g.beginPath();g.ellipse(0,-7.4,22.6,7.2,0,0,TAU);g.clip();g.fillStyle=q;g.beginPath();g.ellipse(0,yy,22.4,7,0,0,TAU);g.fill();
  /* slag skin drifting, the bright eye where the gas comes up */for(let i=0;i<7;i++){const a=i*.9+(RM?0:T*.14),r=.35+.55*hsh(i+2);g.fillStyle=`rgba(104,66,44,${.42+.2*hsh(i)})`;g.beginPath();g.ellipse(Math.cos(a)*r*19,yy+Math.sin(a)*r*5.6,4.6,1.7,0,0,TAU);g.fill()}
  if(L.state==='lf'||L.state==='cast'){const p=RM?.8:.7+.3*Math.sin(T*3.2);g.fillStyle=rgba('#fffbe6',.9*p);g.beginPath();g.ellipse(5,yy-1,5*p+1,2,0,0,TAU);g.fill()}g.restore();
  /* the light on the lip */g.strokeStyle='rgba(255,196,110,.75)';g.lineWidth=1.5;g.beginPath();g.ellipse(0,-7.6,24.6,8.4,0,PI*1.02,PI*1.98);g.stroke()}
 g.restore();eaTrun(x,y,sc,0,-1);eaTrun(x,y,sc,0,1)}if(two)eaTrun(x,y,sc,th,-s0);
 if(L.steel>.05&&L.state!=='filling'){const t=tf(L.steel)+' t';ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+8;LBL.push({k:'L'+L.i,x:x-w/2,y:y-(L.state==='lf'?96:ir?50:42),w,h:16,pr:0,f:(lx,ly)=>txt(t,lx+w/2,ly+8,11,C.moltenhi,800,'center',3)})}}
eaTake('drawLadle',drawLadle,()=>eaOn(),L=>{if(!eaWaitLF(L))eaLadle(L)});

/* =================================== LADLE FURNACE =================================== */
function eaLFbins(q,nb){const cols=['#8f99a6','#d3dae1','#6f7a86','#45484e','#e6eaee','#c2b79f'];/* a steel stage with the alloy bins, a weigh hopper under it */
 for(const x of[-74,-26,24,72])if(x<-70+nb*24+6||x<0){q.fillStyle='#4a515a';q.fillRect(x,-24,4,30);q.fillStyle='rgba(255,255,255,.25)';q.fillRect(x,-24,1.2,30)}
 lkBox(q,-76,-22,nb*24+8,24,5,'#6a737d',{z:20,r:2});for(let i=0;i<nb;i++){lkBox(q,-70+i*24,-17,20,16,26,cols[i],{z:26,r:3});q.fillStyle='rgba(20,22,26,.35)';lkRR(q,-66+i*24,-29,12,8,1.5);q.fill();q.fillStyle='#ffd879';q.fillRect(-64+i*24,-27.4,3,2)}
 lkCone(q,0,14,5,13,24,'#7d8791',{k:.4,z:4})}
/* treated, waiting for the crane on the station's own rails: drawn there, or the rails lay across it */
const eaWaitLF=l=>l.state==='await'&&!carOn()&&B_('lf')&&hyp(l.x-POS.lf.x,l.y-POS.lf.y)<4;
function eaLF(){if(!B_('lf')||!inView(POS.lf.x,POS.lf.y,220))return;const cx=POS.lf.x,cy=POS.lf.y,L=LADLES.find(l=>l.state==='lf'),P_=eaP(),nb=2+min(4,floor(lv('lfq')/3)),yb=POS.bins.y,fl=RM?.8:.55+.45*Math.abs(Math.sin(T*17)*Math.cos(T*5.3));
 if(!carOn())SK.rail(g,cx-70,cx+70,cy,40);
 lkTall(yb+4,[cx-76,yb-46,cx+76,yb+6],()=>lkPut(eaC('lfb'+nb,cx,yb,-82,-50,166,76,q=>eaLFbins(q,nb)),cx,yb));
 if(L)eaLadle(L);else{const w=LADLES.find(eaWaitLF);if(w)eaLadle(w)}
 /* the roof comes down on the ladle; without one, and when the crane comes for it, it hangs well above */
 const oc=CRm.ose,lift=L&&oc.job&&oc.job.L===L&&(oc.state==='down'||oc.state==='toPick'&&hyp(oc.x-cx,oc.y-cy)<150),h=EALFH.v=lerp(EALFH.v,L&&!lift?0:30,min(1,abs0(T-EALFH.t)*(lift?12:7)));EALFH.t=T;const ry=cy-2-h;
 if(L&&h<4){g.strokeStyle=rgba('#ffc46a',.5+.5*fl);g.lineWidth=3;g.beginPath();g.ellipse(cx,cy+1.6,31,11.4,0,.02*PI,.98*PI);g.stroke()}
 /* gantry feet stand on both sides of the track */
 lkPut(eaC('lfroof',cx,cy,-44,-40,88,60,q=>{lkCyl(q,0,2,33,8,P_.st,{k:EAK,top:P_.roof});const q1=q.createRadialGradient(-12,-10,2,0,-3,32);q1.addColorStop(0,lkL(P_.roof,.5));q1.addColorStop(.5,P_.roof);q1.addColorStop(1,lkL(P_.roof,-.42));q.fillStyle=q1;q.beginPath();q.ellipse(0,-4,31,11,0,0,TAU);q.fill();
  for(const[r,y]of[[27,-6],[21,-8.4]]){q.strokeStyle='rgba(16,26,40,.35)';q.lineWidth=3.6;q.beginPath();q.ellipse(0,y,r,r*EAK,0,0,TAU);q.stroke();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1;q.beginPath();q.ellipse(0,y-1.4,r,r*EAK,0,PI*.85,PI*1.75);q.stroke()}
  lkCyl(q,0,-7,16,5,'#cbb793',{k:EAK,top:'#dfcda9'});for(const[x,y]of[[-7,-11.6],[7,-11.6],[0,-8.4]]){q.fillStyle='#1a100c';q.beginPath();q.ellipse(x,y,4.6,2.1,0,0,TAU);q.fill()}
  lkCyl(q,24,-2,6,9,P_.st,{k:.4})}),cx,ry);
 lkTall(cy-20,[cx-56,cy-112,cx+30,cy-24],()=>{/* mast at the left, three arms across, electrodes down into the roof */
  const mx=cx-46,j=i=>RM||!L?0:Math.sin(T*9+i*2.2)*.7;lkCyl(g,mx,cy-26,9,122,P_.st,{k:.4,bands:[[0,10,P_.acc],[60,4,lkL(P_.st,-.25)],[108,8,P_.acc]]});
  for(let i=0;i<3;i++){const ex=cx+[-7,7,0][i],ey=ry+[-11.6,-11.6,-8.4][i],ay=ry-[66,56,45][i]+j(i);{const q=g.createLinearGradient(ex-4,0,ex+4,0);q.addColorStop(0,'#8f949d');q.addColorStop(.4,'#4e5159');q.addColorStop(1,'#202227');g.fillStyle=q;lkRR(g,ex-3.6,ay-12,7.2,ey-ay+13,1.6);g.fill();if(L){const q2=g.createLinearGradient(0,ey-16,0,ey);q2.addColorStop(0,'rgba(255,100,30,0)');q2.addColorStop(1,rgba('#ffc070',.75*fl));g.fillStyle=q2;g.fillRect(ex-3.6,ey-16,7.2,16)}}
   const q=g.createLinearGradient(0,ay-3,0,ay+4);q.addColorStop(0,'#f2bd86');q.addColorStop(.45,eaCu);q.addColorStop(1,'#8f5127');g.fillStyle=q;lkRR(g,mx-3,ay-3,ex-mx+9,7,2);g.fill();lkBox(g,ex-5.5,ay-1,11,5,9,eaCu,{r:2});
   eaHose(g,mx-6,ay+1,mx-19-i*3,ay+30,mx-10+i*2,cy-28,3.4,'#2b2d33')}});
 /* alloy chute from the weigh hopper to the roof, alloys sliding down it while a ladle is treated */
 lkTall(cy-40,null,()=>{lkPipe(g,[[cx+1,yb+14],[cx+8,yb+60],[cx+24,cy-46],[cx+24,ry-5]],6,'#98a3ad');if(L)SK.parts(5,1.4,8,T,(f,a)=>{const y=lerp(yb+30,cy-50,f);g.fillStyle='#ffe2a0';g.globalAlpha=.5;SK.circ(g,cx+3+(y-yb-14)/140*20,y,1.3);g.fill();g.globalAlpha=1})});
 /* wire feeders: two reels in their stands */
 for(let i=0;i<2;i++){const x=cx+58+i*26,y=cy-52;dpC(x,y+8,9,20);lkBox(g,x-9,y+7,18,8,6,'#5a626c',{r:2});g.fillStyle='#2b2f35';g.beginPath();g.arc(x+1.4,y+.8,11,0,TAU);g.fill();const q=g.createRadialGradient(x-4,y-5,1,x,y,11);q.addColorStop(0,'#f6d27a');q.addColorStop(.6,'#c98f3a');q.addColorStop(1,'#7a5220');g.fillStyle=q;g.beginPath();g.arc(x,y,10,0,TAU);g.fill();g.strokeStyle='rgba(60,34,10,.4)';g.lineWidth=1;for(const r of[8,6]){g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}g.fillStyle='#d9dee4';g.beginPath();g.arc(x,y,4,0,TAU);g.fill();const a=RM?0:T*(L?3:0)+i;SK.line(g,x,y,x+Math.cos(a)*9,y+Math.sin(a)*9,'#4a3a22',1.6)}}
const EALFH={v:0,t:0},abs0=v=>max(0,min(.2,Math.abs(v)));
eaTake('drawLF',drawLF,()=>era()<8,eaLF);

/* =================================== LADLE CAR (only when no other file has drawn it) =================================== */
function eaCar(){if(!carOn())return;const x=CAR.x,y=POS.tap.y,mv=Math.abs(CAR.v)>4,rot=CAR.rot/7,on=mv&&(RM||Math.sin(T*14)>0);
 if(inView(POS.rail.w1,y,60))for(const wy of[y-36,y+36]){const wx=POS.rail.w1+6;lkCyl(g,wx,wy+3,3.4,16,'#8d959f',{k:.4});g.fillStyle='#2a2d33';SK.circ(g,wx,wy-9,5);g.fill();g.fillStyle=on?'#ff5a34':'#7a2a1c';SK.circ(g,wx,wy-9,3.6);g.fill();g.fillStyle='rgba(255,255,255,.5)';SK.circ(g,wx-1.1,wy-10.2,1);g.fill();if(on&&!RM){g.fillStyle='rgba(255,74,42,.25)';SK.circ(g,wx,wy-9,10);g.fill()}}
 if(!inView(x,y,90))return;g.strokeStyle='#17181b';g.lineWidth=2.6;g.beginPath();g.moveTo(POS.rail.x0+12,y+20);g.lineTo(x-38,y+20);g.stroke();dpB(x-42,y+4,84,26,14);
 lkPut(eaC('lcar',990,y,-52,-30,104,66,q=>{/* deck between the rails, ends with buffers and stripes, the lifting table */
  lkBox(q,-44,-13,88,40,16,'#626b76',{r:5,top:'#59616b'});eaHaz(q,-43,-23+.5,7,38);eaHaz(q,36,-22.5,7,38);q.fillStyle='rgba(12,10,10,.45)';q.beginPath();q.ellipse(0,1,30,15,0,0,TAU);q.fill();lkCyl(q,0,2,25,3,'#8d96a1',{k:.5,top:'#7b838d'});
  for(const w of[-30,30]){q.fillStyle='#1d1f23';q.beginPath();q.arc(w,24,7,0,TAU);q.fill();q.fillStyle='#8d959f';q.beginPath();q.arc(w,24,5,0,TAU);q.fill()}for(const s of[-1,1])lkBox(q,s*47-3,8,6,8,9,'#3b4048',{r:2});lkBox(q,31,-14,10,8,10,'#d9a02c',{r:2})}),x,y);
 const c=Math.cos(rot)*4,d=Math.sin(rot)*4;g.strokeStyle='#3a3f47';g.lineWidth=1.5;g.beginPath();for(const w of[-30,30]){g.moveTo(x+w-c,y+24-d);g.lineTo(x+w+c,y+24+d);g.moveTo(x+w-d,y+24+c);g.lineTo(x+w+d,y+24-c)}g.stroke();
 g.fillStyle=on?'#ffc23c':'#7a5414';SK.circ(g,x+36,y-22,3.4);g.fill();if(on&&!RM){g.fillStyle='rgba(255,176,32,.28)';SK.circ(g,x+36,y-22,9);g.fill()}}
if(!LK.drawLadleCar)eaTake('drawLadleCar',drawLadleCar,eaOn,eaCar);

/* =================================== SUPPLY: oxygen, carbon, lime =================================== */
/* a belt on trestles between two points: shadow, legs, side girder in light, running belt */
function eaBelt(x0,y0,x1,y1,w,z,sp,items){const L=hyp(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),c=eaP();g.fillStyle='#454c55';for(let i=1;i<L/54;i++){const t=i*54/L,x=lerp(x0,x1,t),y=lerp(y0,y1,t);g.fillRect(x-w*.7,y,2.6,z*OK);g.fillRect(x+w*.7-2.6,y,2.6,z*OK)}
 g.save();g.translate(x0,y0);g.rotate(a);const v=Math.abs(Math.sin(a))>.6;g.fillStyle=lkL(c.st,-.45);g.fillRect(-3,-w/2-4,L+6,w+8);g.fillStyle=lkL(c.st,.25);g.fillRect(-3,w/2+1,L+6,3);g.fillStyle=v?lkL(c.st,-.2):c.st;g.fillRect(-3,-w/2-4,L+6,3);
 g.fillStyle='#2c2f35';g.fillRect(-2,-w/2-1,L+4,w+2);const off=RM?0:(T*sp)%9;g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;g.beginPath();for(let q=-9+off;q<L;q+=9){if(q<0)continue;g.moveTo(q,-w/2+1);g.lineTo(q+w*.25,0);g.lineTo(q,w/2-1)}g.stroke();if(items)items(g,L,w,T);g.restore()}
function eaSupply(){if(!inView(800,170,380))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,lim=F.lim,sp=s=>u(s)>.01?16+50*u(s):0,conv=ET()==='conv',P_=eaP();
 /* lime and dolomite: day silos on legs, dosing boxes, the inclined belt to the weigh hopper at the furnace */
 if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6)),on=u('kalk')>.02,it=(q,L,w,t)=>{if(u('kalk')<.01)return;const m=max(6,floor(L/18));for(let i=0;i<m;i++){const p=((RM?i/m:t*.1*(.4+u('kalk'))*140/L+i/m)%1)*L,yy=(hsh(i)-.5)*w*.5;q.fillStyle=i%2?'#d6b796':'#f1ecdf';SK.circ(q,p,yy,2.2);q.fill();q.fillStyle='rgba(255,255,255,.5)';SK.circ(q,p-.6,yy-.6,.8);q.fill()}};
  if(conv){const h=e5();eaBelt(984,132,h.x+4,h.y-4,10,10,sp('kalk'),it)}else eaBelt(984,132,926,496,10,12,sp('kalk'),it);
  const c=eaC('kalk'+n+(on?1:0),984,100,-62,-70,124,110,q=>{for(let i=0;i<n;i++){const x=-36+i*36;for(const d of[-11,9]){q.fillStyle='#4a515a';q.fillRect(x+d,14,2.6,17)}lkCone(q,x,20,5,14,14,'#8a939d',{k:.4});lkCyl(q,x,11,15,46,i%2?'#cdb094':'#ece8dd',{k:.38,bands:[[4,3,i%2?'#a98a6c':'#c9c3b4'],[36,4,'#4f8fc8']],dome:12});lkCyl(q,x,-24,3,6,'#6b737c',{k:.4});lkBox(q,x-8,22,16,8,9,'#5a626c',{r:2});q.fillStyle=on?'#6be39b':'#59616b';q.fillRect(x-4,26,8,2.6)}},{rust:.6});lkPut(c,984,100);if(lim==='kalk')limTag(928,58,112,72)}
 /* oxygen: vacuum-insulated tank, ambient vaporisers with frost, valve skid, hose */
 if(lv('o2')){const m=min(8,2+floor(lv('o2')/3)),fl=u('o2')>.01;const ip=conv?lanceTop():{x:POS.F.x+58,y:POS.F.y-32}/* behind the edge of the roof */;
  lkPipe(g,[[842,150],[880,150],[880,224]],6,'#6fa8e8');if(fl){g.setLineDash([4,9]);g.lineDashOffset=RM?0:-T*sp('o2');g.strokeStyle='rgba(244,251,255,.85)';g.lineWidth=2;g.beginPath();g.moveTo(848,149);g.lineTo(879,149);g.lineTo(879,220);g.stroke();g.setLineDash([])}
  eaHose(g,880,250,924,310,ip.x,ip.y,4.6,'#6fa8e8');if(fl){g.setLineDash([2,6]);g.lineDashOffset=RM?0:-T*30;g.strokeStyle='#f4fbff';g.lineWidth=1.8;g.beginPath();g.moveTo(880,250);g.quadraticCurveTo(924,310,ip.x,ip.y);g.stroke();g.setLineDash([])}
  lkPut(eaC('lox'+m,850,110,-68,-66,160,124,q=>{for(let i=0;i<m;i++){const x=9+(i%4)*19,y=-32+floor(i/4)*24;lkBox(q,x,y,15,13,28,'#d3dee8',{r:2,front:'#b4c4d2'});q.strokeStyle='rgba(70,96,122,.5)';q.lineWidth=1.2;q.beginPath();for(let k=3;k<14;k+=3){q.moveTo(x+k,y-4);q.lineTo(x+k,y+12)}q.stroke();q.fillStyle='rgba(255,255,255,.75)';lkRR(q,x,y+7,15,6,2);q.fill()}
   for(const d of[-22,16]){q.fillStyle='#59616b';q.fillRect(-30+d,16,5,22)}lkCyl(q,-30,26,25,64,'#eef3f7',{k:.36,bands:[[6,4,'#4f8fd8'],[52,5,'#4f8fd8']],dome:20});txt0(q,'O₂',-31,12,14,'#2f6fb4');q.strokeStyle='#8f99a4';q.lineWidth=1.6;q.beginPath();for(const d of[-3,3]){q.moveTo(-10+d,36);q.lineTo(-10+d,-6)}for(let yy=-4;yy<36;yy+=5){q.moveTo(-13,yy);q.lineTo(-7,yy)}q.stroke()},{rust:.4}),850,110);
  if(!RM)for(let i=0;i<min(4,m);i++){const v=(T*.3+i*.27)%1;g.fillStyle=`rgba(255,255,255,${.22*(1-v)})`;g.beginPath();g.arc(866+(i%4)*19+v*6,92-v*12,4+v*6,0,TAU);g.fill()}
  lkPut(eaC('vskid',880,235,-28,-24,56,52,q=>{lkBox(q,-22,-9,44,26,18,'#4a5561',{r:4});for(let i=0;i<3;i++){const x=-13+i*13;q.fillStyle='#6fa8e8';lkRR(q,x-5,-15,10,5,2);q.fill();q.strokeStyle='#e2503a';q.lineWidth=2;q.beginPath();q.ellipse(x,-17,4.4,2.2,0,0,TAU);q.stroke()}lkWin(q,-16,8,10,5);q.fillStyle='#f4f6f8';q.beginPath();q.arc(11,10,3.6,0,TAU);q.fill();q.strokeStyle='#2a2d33';q.lineWidth=1;q.beginPath();q.moveTo(11,10);q.lineTo(13,8);q.stroke()}),880,235);
  if(lim==='o2')limTag(786,56,150,104)}
 /* carbon: silo, blow tank, pneumatic pipe to the injector behind the vessel */
 if(lv('kull')){const fl=u('kull')>.01,ip={x:POS.F.x-64,y:POS.F.y-28};
  lkPipe(g,conv?[[748,164],[748,262]]:[[748,164],[748,262],[ip.x-6,ip.y-30],[ip.x,ip.y]],7,'#4b5058');if(fl&&!conv){g.setLineDash([2,6]);g.lineDashOffset=RM?0:-T*sp('kull')*1.4;g.strokeStyle='#0f0f11';g.lineWidth=2.4;g.beginPath();g.moveTo(748,164);g.lineTo(748,262);g.lineTo(ip.x-6,ip.y-30);g.lineTo(ip.x,ip.y);g.stroke();g.setLineDash([])}
  lkPut(eaC('csilo',710,110,-46,-62,104,112,q=>{for(const d of[-20,14]){q.fillStyle='#59616b';q.fillRect(-10+d,16,5,26)}lkCone(q,-10,32,7,24,20,'#5f666f',{k:.38});lkCyl(q,-10,20,25,50,'#6a717b',{k:.36,bands:[[4,3,'#4d535b'],[38,5,P_.acc]],dome:13,top:'#7b838d'});lkPipe(q,[[-8,30],[22,30],[36,34]],6,'#7b838d');lkCyl(q,38,46,12,26,'#7d8791',{k:.4,dome:9,bands:[[3,3,'#5a626c']]});q.fillStyle='#e2503a';q.beginPath();q.arc(38,20,3,0,TAU);q.fill()},{soot:[[-10,20,34]]}),710,110);
  if(lim==='kull')limTag(666,58,98,110)}}
function txt0(q,t,x,y,s,c){q.font=`800 ${s}px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillStyle=c;q.fillText(t,x,y)}
eaTake('drawSupply',drawSupply,eaOn,eaSupply);

/* =================================== SLAG, ELECTRODES =================================== */
function eaLoader(x,y,dir,lift,full){dpB(x-22,y-6,44,18,26);g.save();g.translate(x,y);g.scale(dir,1);for(const w of[-13,13]){g.fillStyle='#1b1c1f';g.beginPath();g.arc(w,11,8.6,0,TAU);g.fill();g.fillStyle='#8d959f';g.beginPath();g.arc(w,11,3.6,0,TAU);g.fill()}
 lkBox(g,-24,-4,38,14,16,'#f0b429',{r:4});lkBox(g,-12,-6,18,12,16,'#3c444e',{z:16,r:3,top:'#f0b429'});lkWin(g,-9,-14,12,8);g.fillStyle='#4a515b';g.save();g.translate(10,0);g.rotate(-.5*lift);g.fillRect(0,-2,16,5);lkBox(g,14,-6,13,20,10,'#8d959f',{r:2});if(full)for(let i=0;i<5;i++)eaScrap(g,20+(hsh(i)-.5)*7,-10+i*3,3.4,hsh(i*3),hsh(i*7),i%2?'#6b5a4e':'#4a4440',0);g.restore();g.restore()}
function eaOvnSide(){if(!inView(780,900,320))return;const x=POS.pot.x,y=POS.pot.y,f=clamp(S.pot/potMax(),0,1),sy=POS.slagp;
 if(slagOn()){for(let i=0;i<9;i++){const a=i/9*TAU,px=sy.x+Math.cos(a)*56,py=sy.y+Math.sin(a)*36,r=8+hsh(i*3)*4;g.fillStyle='rgba(10,8,8,.35)';g.beginPath();g.ellipse(px+5,py+4,r*1.25,r*.6,0,0,TAU);g.fill();const q=g.createLinearGradient(px-r,py-r,px+r,py+r);q.addColorStop(0,'#a59c92');q.addColorStop(.5,'#6d655e');q.addColorStop(1,'#36302c');g.fillStyle=q;poly(SHAPES[i&7].map(p=>[p[0]*r+px,p[1]*r*.95+py]),0);g.fill()}
  if(CS())drawCsSlag();else{lkCone(g,x,y+18,19,30,40,'#6f757d',{k:.42,bands:[[4,4,'#565c64',1.5],[31,6,'#8b929b',2]],open:'#1a1310'});for(const s of[-1,1])lkBox(g,x+s*33-5,y+2,10,6,10,'#59616b',{r:2});
   if(f>0){const k=f;g.save();g.beginPath();g.ellipse(x,y-6.8,23.4,9.8,0,0,TAU);g.clip();const yy=y-2-5*k,q=g.createRadialGradient(x-6,yy,2,x,yy,24);q.addColorStop(0,mix('#8a4a22','#ffd070',k));q.addColorStop(1,mix('#3a2018','#cf4a12',k));g.fillStyle=q;g.beginPath();g.ellipse(x,yy,22,9,0,0,TAU);g.fill();for(let i=0;i<7;i++){const a=hsh(i)*TAU,r=hsh(i*3);g.fillStyle='rgba(58,40,32,.6)';g.beginPath();g.ellipse(x+Math.cos(a)*17*r,yy+Math.sin(a)*6*r,4.6,2,0,0,TAU);g.fill()}g.restore()}
   if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=4;g.beginPath();g.ellipse(x,y+2,40,32,0,0,TAU);g.stroke()}
   if(F.SB){const k=F.SB.t/6,p=k<.4?{x:lerp(sy.x,x-52,ease(k/.4)),y:lerp(sy.y,y+20,ease(k/.4))}:k<.6?{x:x-52,y:y+20}:{x:lerp(x-52,sy.x,ease((k-.6)/.4)),y:lerp(y+20,sy.y,ease((k-.6)/.4))};eaLoader(p.x,p.y,k<.6?1:-1,k>.4&&k<.6?Math.sin(PI*(k-.4)/.2):0,k>.5)}}
  txt(t_('SLAGG')+' '+S.pot+'/'+potMax(),x,y+46,10,f>=1?C.danger:f>.6?C.hazard:C.ui,800,'center',3);LOBS.push({x:x-38,y:y+39,w:76,h:14})}
 if(isEAF()){const x=POS.rack.x,y=POS.rack.y,n=clamp(Math.ceil(S.elek-.001),0,12);lkPut(eaC('rack'+n,x,y,-46,-46,92,80,q=>{lkBox(q,-37,-12,74,34,16,'#4e5c6b',{r:4,top:'#2a3038'});eaHaz(q,-36,14,72,4);for(let i=0;i<12;i++){const cx=-27+(i%6)*10.8,cy=-10+floor(i/6)*13;q.fillStyle='#14171b';q.beginPath();q.ellipse(cx,cy,4.8,2.6,0,0,TAU);q.fill();if(i<n){lkCyl(q,cx,cy,4.2,30,'#565a63',{k:.46,top:'#8f959f'});q.fillStyle='#1c1e22';q.beginPath();q.ellipse(cx,cy-18.6,1.9,.9,0,0,TAU);q.fill()}}}),x,y);dpB(x-36,y-12,72,34,18);
  txt(t_('ELEKTRODER')+' '+Math.round(S.elek)+'/12',x,y-37,9.5,S.elek<2?C.danger:C.ui,800,'center',3);LOBS.push({x:x-46,y:y-44,w:92,h:14})}}
eaTake('drawOvnSide',drawOvnSide,eaOn,eaOvnSide);
/* conveyor-fed furnace: the slag runs over the lip, down the chute into a concrete pit */
function eaCsSlag(){const x=POS.F.x,p=SLAGP,k=CSB.slk||0,f=clamp(S.pot/potMax(),0,1),c0=POS.F.y+96,px0=p.x-p.w/2,py0=p.y-p.h/2,c1=py0+10;if(!inView(x,(c0+p.y)/2,140))return;const m=Math.round(f*10);
 lkPut(eaC('spit'+m,p.x,p.y,-58,-50,116,96,q=>{const f=m/10,w=p.w,h=p.h;lkBox(q,-w/2-4,-h/2+2,w+8,h+6,12,'#8a8378',{r:6,top:'#a39a8d'});q.save();lkRR(q,-w/2+5,-h/2+1,w-10,h-14,4);q.clip();q.fillStyle='#1c1714';q.fillRect(-60,-50,120,100);const gw=q.createLinearGradient(0,-h/2,0,-h/2+16);gw.addColorStop(0,'#6a6056');gw.addColorStop(1,'#2a231e');q.fillStyle=gw;q.fillRect(-60,-h/2,120,13);
   const hr=min(1,.35+f*.8),n=floor(16+70*f),L=[];for(let i=0;i<n;i++){const a=hsh(i*1.3)*TAU,r=Math.sqrt(hsh(i*4.1))*hr;L.push([Math.cos(a)*w*.42*r,2+Math.sin(a)*h*.34*r-(1-r)*14*f,3.4+hsh(i*2.9)*4,i])}L.sort((a,b)=>a[1]-b[1]);q.fillStyle='#38302b';q.beginPath();q.ellipse(0,3-4*f,w*.44*hr,h*.36*hr,0,0,TAU);q.fill();
   for(const[a,b,r,i]of L){const l=(a/w+.5);q.fillStyle='rgba(8,6,6,.5)';q.beginPath();q.ellipse(a+1.4,b+1.6,r*1.1,r*.7,0,0,TAU);q.fill();q.fillStyle=lkL(i%3?'#6b625a':'#575049',.22-l*.5);q.beginPath();q.ellipse(a,b,r*1.1,r*.72,hsh(i)*3,0,TAU);q.fill();q.fillStyle='rgba(255,240,220,.16)';q.beginPath();q.ellipse(a-r*.3,b-r*.25,r*.5,r*.24,0,0,TAU);q.fill()}q.restore();eaHaz(q,-w/2-3,-h/2-4.6,w+6,4)}),p.x,p.y);
 if(k>.05){g.save();lkRR(g,px0+6,py0+2,p.w-12,p.h-16,4);g.clip();for(let i=0;i<11;i++){const a=hsh(i*5.3),b=hsh(i*7.1),r=5+a*6;g.fillStyle=heat(clamp(.42+.4*b*k,0,1));g.beginPath();g.ellipse(p.x+(a-.5)*34,py0+15+b*16*(.6+f),r*1.2,r*.62,0,0,TAU);g.fill()}g.globalCompositeOperation='lighter';g.globalAlpha=.6*k;g.drawImage(glowSpr('#ff8a2a'),p.x-40,py0-18,80,70);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.restore()}
 if(f>=1){g.strokeStyle=rgba(C.danger,.6+.4*Math.sin(T*8));g.lineWidth=3;lkRR(g,px0-7,py0-9,p.w+14,p.h+20,8);g.stroke()}
 /* the chute stands on legs and ends over the pit */
 lkPut(eaC('chute',x,(c0+c1)/2,-24,-54,48,112,q=>{const h=c1-c0,y=-h/2;for(const yy of[y+20,y+62])for(const s of[-1,1]){q.fillStyle='#454b54';q.fillRect(s*13-1.6,yy,3.2,16)}const g1=q.createLinearGradient(-15,0,15,0);g1.addColorStop(0,'#a3927f');g1.addColorStop(.17,'#6a5a4e');g1.addColorStop(.18,'#1e1512');g1.addColorStop(.82,'#1a110e');g1.addColorStop(.83,'#574a40');g1.addColorStop(1,'#3a312a');q.fillStyle=g1;q.fillRect(-14,y,28,h+4);q.fillStyle='#4a3f37';q.fillRect(-14,y+h+4,28,5)}),x,(c0+c1)/2);
 if(k>.02){const wv=eaSlW,ww=yy=>(yy>c1+4?1-(yy-c1-4)*.03:1)*eaSlH(yy)*(.6+.4*k),ed=d=>{g.beginPath();for(let yy=c0-3;yy<=c1+16;yy+=4)g.lineTo(x+wv(yy)-ww(yy)*d,yy);for(let yy=c1+16;yy>=c0-3;yy-=4)g.lineTo(x+wv(yy)+ww(yy)*d,yy);g.closePath()};
  ed(1);g.fillStyle=rgba('#a23a12',.95*k);g.fill();ed(.68);const q=g.createLinearGradient(0,c0,0,c1);q.addColorStop(0,rgba('#ff9a34',.98*k));q.addColorStop(.5,rgba('#ff8a2c',.95*k));q.addColorStop(1,rgba('#f06a1c',.95*k));g.fillStyle=q;g.fill();
  const sp=RM?0:T*22,L=c1-c0+8;for(let i=0;i<15;i++){const yy=c0-2+((i*7.3+sp)%L),a=hsh(i*3.3+floor((i*7.3+sp)/L));g.fillStyle=a>.5?rgba('#6e2c14',.65*k):rgba('#fff3cc',.6*k);g.beginPath();g.ellipse(x+wv(yy)+(a-.5)*ww(yy)*1.1,yy,1.3+a*2,.9+a*.9,0,0,TAU);g.fill()}
  if(!RM){SK.parts(8,1.3,41,T,(ff,a,b)=>{g.strokeStyle=`rgba(255,${200+40*a|0},120,${(1-ff)*k})`;g.lineWidth=1.3;const sx=x+(a-.5)*10+(a-.5)*34*ff,sy=c0+6+b*(c1-c0)-ff*18+ff*ff*24;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-(a-.5)*4,sy-3);g.stroke()});lkSmoke(x+12,c0+40,0,.55*k,'#c9b8a8',6,.3)}}
 if(F.SB){const sy=POS.slagp,kk=F.SB.t/6,q=kk<.4?{x:lerp(sy.x,p.x-76,ease(kk/.4)),y:lerp(sy.y,p.y+4,ease(kk/.4))}:kk<.6?{x:p.x-76,y:p.y+4}:{x:lerp(p.x-76,sy.x,ease((kk-.6)/.4)),y:lerp(p.y+4,sy.y,ease((kk-.6)/.4))};eaLoader(q.x,q.y,kk<.6?1:-1,kk>.4&&kk<.6?Math.sin(PI*(kk-.4)/.2):0,kk>.5)}}
eaTake('drawCsSlag',drawCsSlag,eaOn,eaCsSlag);

/* =================================== CONTINUOUS CASTER =================================== */
const eaCastOn=()=>era()<8;
/* fork prongs of the turret: front = the ones that pass in front of the ladle (drawn after the ladles, in drawShroud) */
function eaFork(front){const x=TUR.x,y=TUR.y-28,R=TUR.R,two=lv('turret')>0,P_=eaP();for(let s=0;s<2;s++){const a=armA(s),ca=Math.cos(a),sa=Math.sin(a),live=two||s===CAST.arm,P=(d,p)=>[x+ca*d-sa*p,y+sa*d*.92+ca*p*.56],col=live?P_.acc:'#8a8272';
  for(const p of[-31,31]){const isF=ca*p>0||Math.abs(ca)<.02&&p>0;if(isF!==front)continue;const A=P(8,p*.35),B=P(17,p),C_=P(R+3,p);g.lineJoin='round';g.lineCap='round';const pth=()=>{g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.lineTo(C_[0],C_[1])};
   g.save();g.translate(0,5);pth();g.strokeStyle=lkL(col,-.55);g.lineWidth=9.5;g.stroke();g.restore();pth();g.strokeStyle=col;g.lineWidth=9;g.stroke();g.save();g.translate(-.6,-2.6);pth();g.strokeStyle=lkL(col,.5);g.lineWidth=1.8;g.stroke();g.restore();
   /* the saddle the trunnion rests in */lkBox(g,C_[0]-5.5,C_[1]-3,11,7,9,'#59616c',{r:2});g.lineCap='butt';g.lineJoin='miter'}}}
function eaTurret(){const x=TUR.x,y=TUR.y,P_=eaP();lkPut(eaC('turret',x,y,-40,-50,80,92,q=>{lkCyl(q,0,10,33,10,'#565e68',{k:.5,top:'#4a515a'});for(let i=0;i<10;i++){const a=i/10*TAU;eaBolt(q,Math.cos(a)*28,4+Math.sin(a)*14,1.5)}lkCyl(q,0,6,22,42,P_.st,{k:.46,bands:[[4,4,lkL(P_.st,-.25)],[30,9,'#454c56',2]]});}),x,y);
 /* slewing ring: teeth turn with the arms */g.fillStyle='#c9d0d8';for(let i=0;i<20;i++){const a=CAST.ang+i/20*TAU;if(Math.sin(a)<-.05)continue;g.fillRect(x+Math.cos(a)*24-1,y-15+Math.sin(a)*11,2,4.5)}
 eaFork(false);lkCyl(g,x,y-24,13,9,P_.acc,{k:.5,top:lkL(P_.acc,.15)});g.fillStyle='#4a4238';for(let i=0;i<6;i++){const a=CAST.ang+i/6*TAU;g.beginPath();g.ellipse(x+Math.cos(a)*9,y-29.6+Math.sin(a)*4.5,1.3,.9,0,0,TAU);g.fill()}
 for(let s=0;s<2;s++)if(!(lv('turret')>0||s===CAST.arm)){const a=armA(s);g.fillStyle='#e2503a';circ(x+Math.cos(a)*17,y-29+Math.sin(a)*14,3.2);g.fill()}}
eaTake('drawTurret',drawTurret,eaCastOn,eaTurret);
/* the tundish on its car: its lid lies where the flat drawing had it, the front end goes down to the rails. Anchor TD.x0,TD.y0 */
function eaTundQ(q,n,P_){const w=TD.x1-TD.x0,h=TD.y1-TD.y0;
 for(const x of[5,w-5]){q.fillStyle='#2a2d33';q.fillRect(x-3,-34,6,h+62);q.fillStyle='#b8c0ca';q.fillRect(x-1.4,-34,2,h+62)}
 lkBox(q,-7,-2,w+14,10,10,'#59616c',{r:3});
 /* overflow box */lkBox(q,4,-18,w-8,18,22,'#9a7a66',{r:4});q.fillStyle='#2a1a14';lkRR(q,9,-28,w-18,9,2);q.fill();
 lkBox(q,0,18,w,h,29,P_.st,{r:7,top:'#a98a74',front:P_.sh});
 /* lid sections with lifting lugs */q.fillStyle='rgba(20,12,10,.4)';lkRR(q,3.5,3.5,w-6,h-6,5);q.fill();const ys=[4,78,137,169,238,h-4];for(let i=0;i<ys.length-1;i++){if(i===2)continue;const y0=ys[i],y1=ys[i+1];const g1=q.createLinearGradient(0,0,w,0);g1.addColorStop(0,lkL(P_.st,.42));g1.addColorStop(.5,lkL(P_.st,.12));g1.addColorStop(1,lkL(P_.st,-.2));q.fillStyle=g1;lkRR(q,4,y0+1,w-8,y1-y0-2.6,3);q.fill();q.strokeStyle='rgba(255,255,255,.45)';q.lineWidth=1;q.beginPath();q.moveTo(5,y1-4);q.lineTo(5,y0+2);q.lineTo(w-6,y0+2);q.stroke();for(const y of[y0+10,y1-11]){q.fillStyle='rgba(0,0,0,.3)';lkRR(q,w/2-5,y+1.5,10,4,2);q.fill();q.fillStyle=P_.acc;lkRR(q,w/2-5,y,10,3.6,1.8);q.fill()}}
 /* front end: bolted plate, stripes, wheels */for(const x of[7,w-7])for(const y of[h+5,h+14])eaBolt(q,x,y,1.4);eaHaz(q,3,h+15,w-6,3.4);
 for(const x of[5,w-5]){q.fillStyle='#1b1c20';q.beginPath();q.ellipse(x,h+21,3.6,6,0,0,TAU);q.fill();q.fillStyle='#8d959f';q.beginPath();q.ellipse(x,h+21,1.6,3,0,0,TAU);q.fill()}
 /* the pouring box: thick brick rim, open */const py=TUR.y-TD.y0;lkBox(q,3,py-14+6,31,30,10,'#c9ad84',{r:3,top:'#d8c098'});q.fillStyle='#20130e';lkRR(q,7,py-11,22,20,2);q.fill()
}
function eaTundish(n){const{x0,x1,y0,y1}=TD,lev=CAST.tlev,py=TUR.y,w=x1-x0,fl=RM?.8:.75+.25*Math.sin(T*9);lkPut(eaC('tund'+n,x0+w/2,y0+140,-14,-44,w+28,y1-y0+92,q=>eaTundQ(q,n,eaP()),{rust:.7,soot:[[16,TUR.y-y0,34]]}),x0,y0);
 if(lev>.05){/* hot seams between the lid sections */g.strokeStyle=rgba('#ff9a3a',.35+.45*lev*fl);g.lineWidth=1.8;g.beginPath();for(const y of[78,238]){g.moveTo(x0+5,y0+y);g.lineTo(x1-6,y0+y)}g.stroke()}
 if(lev>.02){g.save();lkRR(g,x0+7,py-11,22,20,2);g.clip();const yy=py+3-8*lev,q=g.createRadialGradient(x0+17,yy+5,1,x0+17,yy+5,16);q.addColorStop(0,heat(.98));q.addColorStop(1,heat(.62+.2*lev*fl));g.globalAlpha=.4+.6*lev;g.fillStyle=q;g.fillRect(x0+7,yy-4,22,26);g.globalAlpha=1;g.restore()}
 /* one nozzle per strand with its stopper gear; unused ones are plugged */
 for(let i=0;i<8;i++){const y=SY(i),nx=x1-8,dn=y>py?1:-1,on=i<n;if(Math.abs(y-py)<17&&i===3)0;
  if(on){const hot=lev>.02&&(!CAST.flow||laneOn(i,n,CAST.nOn));g.fillStyle='#2b1c16';g.beginPath();g.ellipse(nx,y,5.6,4.2,0,0,TAU);g.fill();if(hot){g.globalAlpha=.4+.6*lev;g.fillStyle=heat(.6+.38*lev*fl);g.beginPath();g.ellipse(nx,y,4.4,3.1,0,0,TAU);g.fill();g.globalAlpha=1}
   const by=y+10*dn;SK.line(g,nx,y-6,x0+12,by-9,'#3a3f47',3.4);SK.line(g,nx,y-6.8,x0+12,by-9.8,'#cfd5dc',1.3);SK.line(g,nx,y-7,nx,y,'#8d959f',2.6);if(!(i===3||i===4)||n<4)lkBox(g,x0+7,by-3,9,7,9,'#5d7287',{r:2});g.fillStyle=hot?'#6be39b':'#e2503a';g.beginPath();g.arc(x0+11.5,by-6,1.3,0,TAU);g.fill()}
  else{g.fillStyle='#8f959d';g.beginPath();g.ellipse(nx,y,4.4,3.2,0,0,TAU);g.fill();g.fillStyle='#c2c8cf';g.beginPath();g.ellipse(nx-.6,y-.8,2.6,1.5,0,0,TAU);g.fill()}
  /* the tube at the side that leads the steel into the mould */lkBox(g,x1-2,y+1,6,5,7,on?'#d5bf97':'#777d85',{r:1.5})}}
eaTake('drawTundish',drawTundish,eaCastOn,eaTundish);
/* the ceramic shroud from the ladle's slide gate into the pouring box, then the front prongs of the turret */
function eaShroud(){if(!B_('strang')||!inView(TD.x0,TUR.y,170))return;const Lc=LADLES.find(l=>l.state==='cast');
 if(Lc&&CAST.rf>=1){const z=eaRaise(Lc),tx=Lc.x+23,ty=Lc.y-z+24,bx=PBX-5,by=TUR.y+2;if(z>EALIFT*.8){const q=g.createLinearGradient(tx-4,0,tx+7,0);q.addColorStop(0,'#fffaf0');q.addColorStop(.5,'#ddd3c0');q.addColorStop(1,'#8f8472');g.strokeStyle='#5e564a';g.lineWidth=9;g.lineCap='butt';g.beginPath();g.moveTo(tx,ty);g.lineTo(bx,by);g.stroke();g.strokeStyle=q;g.lineWidth=7;g.stroke();
   lkBox(g,tx-8,ty-3,14,6,7,'#59616c',{r:2});if(CAST.pour){const k=RM?.8:.75+.25*Math.sin(T*11);g.fillStyle=rgba('#fff0b0',k);g.beginPath();g.ellipse(bx,by+1,6.4,3,0,0,TAU);g.fill();g.fillStyle=rgba('#ffb040',.5*k);g.beginPath();g.ellipse(bx,by+1.6,9.6,4.6,0,0,TAU);g.fill()}}}
 eaFork(true)}
eaTake('drawShroud',drawShroud,eaCastOn,eaShroud);
function eaShroudPark(){const on=LADLES.some(l=>l.state==='cast')&&CAST.rf>=1,x=SHM.x,y=SHM.y,c=eaP().acc;lkCyl(g,x,y+3,7,14,'#59616c',{k:.45});const ty=y-7;lkPipe(g,on?[[x,ty],[x+13,ty-9]]:[[x,ty],[x-10,ty-4]],4.6,c);if(on)return;const q=g.createLinearGradient(x-19,0,x-10,0);q.addColorStop(0,'#fffaf0');q.addColorStop(1,'#a89c86');g.fillStyle=q;lkRR(g,x-18,ty-5,7.6,25,3);g.fill();lkBox(g,x-20,ty-3,12,5,6,'#59616c',{r:2})}
eaTake('drawShroudPark',drawShroudPark,eaCastOn,eaShroudPark);
/* caster beds under the strands. Anchor 1480, SY(0) */
const EACX=1480;
function eaCastUnder(q,n,P_){const X=x=>x-EACX,y0=TD.y0-SY(0),y1=TD.y1-SY(0);
 /* spray chamber pit, run-out bed */q.fillStyle='#15181d';lkRR(q,X(1484),y0-8,60,y1-y0+16,4);q.fill();const g0=q.createLinearGradient(X(1484),0,X(1544),0);g0.addColorStop(0,'rgba(70,120,160,.28)');g0.addColorStop(1,'rgba(30,50,70,.1)');q.fillStyle=g0;q.fillRect(X(1486),y0-4,56,y1-y0+8);
 lkBox(q,X(1544),y0+2+5,110,y1-y0-4,8,'#4b525c',{r:4,top:'#33383f'});
 for(let i=0;i<8;i++){const y=i*38;if(i<n){q.fillStyle='#191b1f';q.fillRect(X(1486),y-9,166,18);q.fillStyle='rgba(255,255,255,.12)';q.fillRect(X(1486),y+8.4,166,1.2);for(let r=1572;r<1650;r+=10){const g1=q.createLinearGradient(X(r),0,X(r)+6,0);g1.addColorStop(0,'#c6ccd4');g1.addColorStop(.4,'#838b95');g1.addColorStop(1,'#33383f');q.fillStyle=g1;q.fillRect(X(r),y-8,6,16)}}}
 /* cooling bed: a sunk deck in a raised frame */const b0=668-SY(0);lkBox(q,X(1650),b0-2+7,115,332,11,P_.st,{r:5});q.fillStyle='#1e2126';lkRR(q,X(1655),b0+3,105,319,3);q.fill();const g2=q.createLinearGradient(0,b0,0,b0+14);g2.addColorStop(0,'rgba(0,0,0,.6)');g2.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g2;q.fillRect(X(1655),b0+3,105,12)}
/* what stands over and between the strands */
function eaCastOver(q,n,P_){const X=x=>x-EACX,wt='#6d8aa6';
 lkBox(q,X(1486),-18+4,56,8,12,P_.st,{r:3});
 for(let i=0;i<8;i++){const y=i*38;if(i>=n){/* not bought: covered mould place, plates over the pit */lkBox(q,X(MCX)-11,y-5,22,20,7,'#4d545e',{r:3});q.strokeStyle='rgba(255,255,255,.13)';q.lineWidth=1.6;q.beginPath();q.moveTo(X(MCX)-6,y-6);q.lineTo(X(MCX)+6,y+7);q.moveTo(X(MCX)+6,y-6);q.lineTo(X(MCX)-6,y+7);q.stroke();lkGrate(q,X(1488),y-14,162,32,'#3a4048');continue}
  /* spray chamber: header housing between two strands with feed pipe and inspection windows */
  lkBox(q,X(1488),y+13,52,12,9,P_.sh,{r:3});lkPipe(q,[[X(1490),y+13.5],[X(1538),y+13.5]],3.4,'#4f93cc');for(let k=0;k<4;k++){q.fillStyle='#1f5d92';q.beginPath();q.arc(X(1496)+k*12,y+13.4,2,0,TAU);q.fill()}
  /* withdrawal unit: frame, two driven rolls over the strand, motor in front */
  for(const r of[WSX+6,WSX+20]){lkBox(q,X(r)-4,y-9,8,4,8,'#5a626d',{r:1.5});const g1=q.createLinearGradient(X(r)-5,0,X(r)+5,0);g1.addColorStop(0,'#e3e8ed');g1.addColorStop(.35,'#a4acb6');g1.addColorStop(1,'#3d434b');q.fillStyle=g1;lkRR(q,X(r)-4.6,y-12,9.2,22,2.4);q.fill()}
  lkBox(q,X(WSX)-1,y+12,28,8,13,P_.st,{r:2.5});lkBox(q,X(WSX)+6,y+19,14,5,11,wt,{r:3})}
}
function eaCastFlow(n,flow){return flow?min(n,CAST.nOn||n):n}
function eaCaster(){if(!B_('strang')||!inView(1540,830,340))return;const n=nStr(),flow=CAST.flow,cx=CUTX(),v=castV(),nOn=eaCastFlow(n,flow),P_=eaP(),osc=RM?0:Math.sin((CAST.pos||0)*TAU*2.2);
 lkPut(eaC('castU'+n,1560,830,-6,-40,300,360,q=>eaCastUnder(q,n,P_),{rust:.4}),EACX,SY(0));
 /* walking beams (they walk only with billets on them) */const step=RM||!bedRun()?0:Math.sin(T*2.4)*2.5;for(const sh of[1,0]){g.strokeStyle=sh?'rgba(0,0,0,.5)':'#7b838d';g.lineWidth=sh?3.4:2.2;g.beginPath();for(let r=0;r<6;r++){const xx=1662+r*18,dy=(r%2?step:0)+sh*1.6;g.moveTo(xx,674+dy);for(let yy=674;yy<986;yy+=10){g.lineTo(xx+3,yy+5+dy);g.lineTo(xx,yy+10+dy)}}g.stroke()}
 drawTurret();drawTundish(n);drawShroudPark();
 let sg=null,sh=null;if(flow){sg=g.createLinearGradient(MCX+11,0,cx,0);sg.addColorStop(0,heat(1));sg.addColorStop(.3,heat(.84));sg.addColorStop(.62,heat(.7));sg.addColorStop(1,heat(.6))}
 const off=RM?0:((CAST.pos||0)*v)%9;
 const strand=y=>{/* light on the bed, the bar with a lit upper edge and a dark lower one */g.globalCompositeOperation='lighter';g.globalAlpha=.3;g.drawImage(glowSpr('#ff7a22'),MCX,y-19,cx-MCX+30,38);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=sg;g.fillRect(MCX+8,y-5,cx-MCX-8,10);g.fillStyle='rgba(255,250,225,.42)';g.fillRect(MCX+8,y-4.4,cx-MCX-8,2.4);g.fillStyle='rgba(110,20,0,.36)';g.fillRect(MCX+8,y+2.6,cx-MCX-8,2.4);g.fillStyle='rgba(90,24,6,.13)';for(let xx=1540+off;xx<cx;xx+=9)g.fillRect(xx,y-5,1.2,10)};
 for(let i=0;i<n;i++)if(flow&&laneOn(i,n,nOn)){const y=SY(i);strand(y)}
 /* billets: cut pieces on the run-out; the uncut tails when a strand stands */
 for(const r of CAST.run){const L=min(40,r.x-MCX-12),x=max(MCX+12,r.x-40);if(r.x>cx)eaBar(g,r.x-40,SY(r.lane),40,10,.54);else if(!(flow&&laneOn(r.lane,n,nOn)))eaBar(g,x,SY(r.lane),L,10,.57);if(r.dd&&r.x>ARCHX+20)defRing(x,SY(r.lane),L)}
 if(elOn()&&flow&&elDiv()<.6){/* the endless strand runs on past the cutter */eaBar(g,cx-2,SY(n-1),1652-cx,10,.6)}
 lkPut(eaC('castO'+n,1540,830,-24,-40,200,350,q=>eaCastOver(q,n,P_),{rust:.6}),EACX,SY(0));
 const mc=eaC('mould',MCX,830,-14,-18,28,40,q=>{lkBox(q,-11.5,-3,23,20,12,'#5f7790',{r:4});q.fillStyle='#4a2a16';lkRR(q,-8,-8,16,16,2);q.fill();const g1=q.createLinearGradient(-8,-8,8,8);g1.addColorStop(0,'#ffcf9c');g1.addColorStop(.5,'#cc7e42');g1.addColorStop(1,'#8a4d22');q.fillStyle=g1;lkRR(q,-7.4,-7.8,14.8,14.8,2);q.fill();q.fillStyle='#23140e';q.fillRect(-4.8,-4.8,9.6,9.6);q.fillStyle='#6fb2ec';lkRR(q,-13,4,5,4,1.5);q.fill()},{clean:1});
 const roll=RM?0:(((CAST.pos||0)*v*.25)%4);
 for(let i=0;i<n;i++){const y=SY(i),fl=flow&&laneOn(i,n,nOn),o=osc*.45;lkPut(mc,MCX,y+o);if(fl){g.fillStyle=heat(.92+.08*(RM?.5:Math.sin(T*13+i)));g.fillRect(MCX-4.4,y-4.4+o,8.8,8.8);g.fillStyle='rgba(255,255,240,.6)';g.fillRect(MCX-3.4,y-3.4+o,4,3)}
  if(fl&&CAST.tlev>.02){/* the open stream from the metering nozzle into the mould */g.lineCap='round';g.strokeStyle='#ffb441';g.lineWidth=4;g.beginPath();g.moveTo(TD.x1+3,y-1.4);g.quadraticCurveTo(MCX-4,y-3,MCX,y+o);g.stroke();g.strokeStyle='#fff6d0';g.lineWidth=1.8;g.stroke();g.lineCap='butt'}
  if(fl){/* the driven rolls turn: a light line wanders over them */g.fillStyle='rgba(20,22,26,.34)';for(const r of[WSX+6,WSX+20]){const yy=y-11+((roll*5)%20);g.fillRect(r-4.4,yy,8.8,1.6);g.fillRect(r-4.4,y-11+((roll*5+10)%20),8.8,1.6)}
   /* spray on the strand */if(!RM){g.fillStyle='rgba(214,238,255,.42)';g.beginPath();for(let k=0;k<4;k++){const hx=1496+k*12;g.moveTo(hx,y+9);g.lineTo(hx-4,y+3);g.lineTo(hx+4,y+3)}g.fill()}}}
 /* steam from the spray water */
 if(flow){const l0=lv('endless')?n-nOn:0;if(RM){g.fillStyle='rgba(235,240,245,.18)';for(let i=0;i<nOn;i++){SK.circ(g,1508,SY(l0+i)-14,9);g.fill()}}else SK.parts(12+nOn*3,.5,9,T,(f,a,b)=>{const y=SY(l0+floor(b*nOn*.999));const r=5+f*17;g.globalAlpha=.5*(1-f)*min(1,f*6);g.drawImage(glowSpr('#eef3f7'),1490+a*48+f*8-r,y-4-f*26-r,2*r,2*r);g.globalAlpha=1})}
 /* cooling bed: the billets walk across and cool from orange to grey */
 for(const b of CAST.bed){const k=b.it.hot?clamp(.64-(b.va||0)*.055,.1,.64):.1;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(1660,b.y+3,97,3.4);eaBar(g,1658,b.y,98,8,k,'#747b84');g.fillStyle=k>.12?heat(max(.2,k-.12)):'#4a5058';g.fillRect(1753,b.y-4,3,8);if(b.it.dd)defRing(1658,b.y,98)}
 /* cutters: hydraulic shear, or the torch cutting machine on its rails */
 const tor=lv('torch'),cc=eaC(tor?'torch':'shear',1620,830,-30,-36,60,62,q=>{if(tor){for(const y of[-15,17]){q.fillStyle='#22252b';q.fillRect(-24,y,48,3.4);q.fillStyle='#b8c0ca';q.fillRect(-24,y,48,1.2)}lkBox(q,-7,14,14,5,19,P_.st,{r:2});lkBox(q,-7,-12,14,30,7,P_.acc,{z:12,r:3});q.fillStyle='rgba(40,34,20,.35)';for(let y=-22;y<4;y+=6)q.fillRect(-5,y,10,1.6);lkBox(q,-5,-10,10,8,10,'#5a6470',{z:18,r:2})}
   else{lkBox(q,-10,12,20,8,16,P_.st,{r:3});lkBox(q,-10,-14,20,30,10,P_.acc,{z:14,r:3});eaHaz(q,-9,15,18,4);lkCyl(q,0,2,5,8,'#d5dae0',{z:24,k:.45})}},{rust:.5});
 for(let i=0;i<n;i++){const y=SY(i),cut=CAST.cut.find(c=>c.lane===i),ph=cut?cut.t/.6:0;if(!tor){const dn=cut&&ph<.5?Math.sin(PI*ph*2)*3:0;lkPut(cc,cx,y+dn);if(cut&&ph<.3){g.fillStyle=`rgba(255,250,220,${1-ph/.3})`;g.fillRect(cx+9,y-7,5,14)}}
  else{const X=cx-6+(cut?ph*10:0);lkPut(cc,X,y);eaHose(g,X-3,y-20,X-14,y-26,X-20,y-16,1.8,'#d6513c');eaHose(g,X+1,y-20,X-10,y-30,X-23,y-15,1.8,'#3f8fd0');const ny=cut&&ph<.8?lerp(y-6,y+6,ph/.8):y-7;g.strokeStyle='#6a727c';g.lineWidth=2;g.beginPath();g.moveTo(X+5,ny-5);g.lineTo(X+9,ny-3);g.stroke();g.fillStyle='#e09a58';circ(X+9.4,ny-1,2.6);g.fill();
   if(cut&&ph<.8){g.fillStyle='rgba(255,255,235,.95)';circ(X+9.4,ny+1.6,2.6);g.fill();if(!RM)SK.parts(10,3,i*7,T,(ff,a,b)=>{g.fillStyle=`rgba(255,${190+60*a|0},${90+80*b|0},${1-ff})`;SK.circ(g,X+9.4+(a-.3)*12*ff,ny+2+ff*17,1+1.3*(1-ff));g.fill()})}}}
 drawCastTech(n,nOn)}
eaTake('drawCaster',drawCaster,eaCastOn,eaCaster);
/* casting tech: tundish heating, stirring coils, speed marks, slag camera, inspection arch and grinder, the superheat tag */
function eaCastTech(n,nOn){if(!B_('strang')||!AUTO()||!inView(1540,830,340))return;const flow=CAST.flow,P_=eaP();
 if(lv('tdheat')){const hk=[0,.5,.8,1][lv('tdheat')],gl=RM?.6:.5+.3*Math.sin(T*7),c=eaC('tdh',1440,820,-26,-30,52,50,q=>{lkBox(q,-19,-10,38,26,14,'#5a636e',{r:4});for(let k=0;k<5;k++)lkPipe(q,[[-15,-14.6+k*5],[15,-14.6+k*5]],3,eaCu)},{clean:1});for(const yy of[TD.y0+44,TD.y1-44]){lkPut(c,1440,yy);if(CAST.tm>.1){g.globalCompositeOperation='lighter';g.globalAlpha=gl*hk*.7;g.drawImage(glowSpr('#ff8a20'),1416,yy-22,48,34);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}eaHose(g,TD.x1-6,TD.y1-36,TD.x1+8,TD.y1-20,TD.x1+3,TD.y1+22,3.2,'#2b2d33')}
 if(lv('ems'))for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);g.lineWidth=5;g.strokeStyle='#31485f';SK.rr(g,MCX-14,y-13,28,27,6);g.stroke();g.lineWidth=2.6;g.strokeStyle=on?rgba('#6fb4ff',RM?.95:.7+.3*Math.sin(T*10+i)):'#4f6f92';SK.rr(g,MCX-14,y-14,28,27,6);g.stroke();g.strokeStyle='#e0a060';g.lineWidth=1.4;g.beginPath();for(let k=-8;k<=8;k+=5.3){g.moveTo(MCX-16.4,y+k);g.lineTo(MCX-11.6,y+k);g.moveTo(MCX+11.6,y+k);g.lineTo(MCX+16.4,y+k)}g.stroke()}
 if(lv('hss')){g.fillStyle='#ffd23c';for(let i=0;i<n;i++){const y=SY(i)+15.4;for(let k=0;k<lv('hss');k++){const x=WSX+8+k*6;g.beginPath();g.moveTo(x,y-2.6);g.lineTo(x+4,y);g.lineTo(x,y+2.6);g.fill()}}}
 if(lv('slagdet')){const cx=1386,cy=880,Lc=LADLES.find(l=>l.state==='cast'),slag=Lc&&Lc.sm>0&&Lc.steel/Lc.sm<.08&&Lc.steel>.01;lkCyl(g,cx,cy+18,3.4,26,'#8d959f',{k:.4});lkBox(g,cx-8,cy-1,16,8,11,'#dfe5ea',{r:3});g.fillStyle='#14171c';circ(cx+4,cy+3,3);g.fill();g.fillStyle='#6fb4ff';circ(cx+3.4,cy+2.2,1.1);g.fill();g.fillStyle=slag?'#ff4a3a':'#5fe08d';circ(cx-4,cy+3,1.8);g.fill();
  if(Lc&&CAST.rf>=1){const z=eaRaise(Lc),gx=Lc.x+21,gy=Lc.y-z+26;g.fillStyle=rgba(slag?'#ff4a3a':'#ffd36b',slag?.35:.14);g.beginPath();g.moveTo(cx+5,cy+3);g.lineTo(gx-6,gy-2);g.lineTo(gx+7,gy+7);g.closePath();g.fill()}}
 if(lv('insp')){const y0=TD.y0-12,y1=TD.y1+10,z=22*OK;for(const y of[y0,y1])lkBox(g,ARCHX-6,y-4,12,9,22,P_.st,{r:2.5});const q=g.createLinearGradient(ARCHX-5,0,ARCHX+5,0);q.addColorStop(0,lkL(P_.st,.5));q.addColorStop(.5,P_.st);q.addColorStop(1,lkL(P_.st,-.35));g.fillStyle='rgba(0,0,0,.3)';g.fillRect(ARCHX+3,y0,7,y1-y0);g.fillStyle=q;lkRR(g,ARCHX-4.5,y0-z-4,9,y1-y0+8,3);g.fill();
  for(let i=0;i<n;i++){const y=SY(i),on=flow&&laneOn(i,n,nOn);lkBox(g,ARCHX-7,y-9,14,7,8,'#dfe5ea',{r:2.5,z:4});g.fillStyle=on?'#7fe8ff':'#4a5460';circ(ARCHX,y-7,2);g.fill();if(on){g.strokeStyle=rgba('#ff3b30',RM?.85:.55+.4*Math.sin(T*16+i));g.lineWidth=1.6;g.beginPath();g.moveTo(ARCHX,y-4);g.lineTo(ARCHX,y+6);g.stroke()}}
  const gb=CAST.bed.find(b=>b.it.dd),rx=1771,ry=946;let a1=-2.4,a2=.6;if(gb){a1=Math.atan2(gb.y-ry,1730-rx)-.25;a2=.5}lkCyl(g,rx,ry+6,11,8,'#59616c',{k:.5});const tp=robotArm(rx,ry,a1,a2,18,16,'#f0b429','grind',!!gb);if(gb&&!RM)SK.parts(8,4,9,T,(f,a,b)=>{g.fillStyle=`rgba(255,${200+50*a|0},120,${1-f})`;SK.circ(g,tp[0]+(a-.5)*14*f,tp[1]+(b-.2)*14*f,1+1.2*(1-f));g.fill()})}
 {const st=shState(),col=st==='ok'?C.good:st==='hot'?C.danger:'#7fb8ff',t=t_('ΔT {0} °C',Math.round(CAST.sh)),x=(TD.x0+TD.x1)/2,y=TD.y0-50;ctx.font=`800 9px ${FONT}`;const w=ctx.measureText(t).width+12;ctx.fillStyle='rgba(16,19,26,.9)';rr(x-w/2,y-7,w,14,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.2;rr(x-w/2+.5,y-6.5,w-1,13,7);ctx.stroke();txt(t,x,y+.5,9,col,800);LOBS.push({x:x-w/2,y:y-7,w,h:14})}}
eaTake('drawCastTech',drawCastTech,eaCastOn,eaCastTech);

/* =================================== THE CONTINUOUS SCRAP CONVEYOR (eras 5–6) ===================================
   The running surface stays at y 600 (±20); under it a trough on legs, so the line is as high as the opening in the furnace wall. */
function eaPanQ(q,L,w,P_){/* anchor: left end, centre line. Outer frame, legs with springs, dark pan */
 for(let x=12;x<L;x+=46){lkBox(q,x-5,w/2+10,10,7,20,'#59616c',{r:2});q.fillStyle='#d9dee4';for(let k=0;k<3;k++)q.fillRect(x-3.6,w/2+5+k*3.4,7.2,1.3)}
 const g1=q.createLinearGradient(0,-w/2-6,0,w/2+14);g1.addColorStop(0,lkL(P_.st,.45));g1.addColorStop(.14,P_.st);g1.addColorStop(.86,lkL(P_.st,.12));g1.addColorStop(.87,lkL(P_.st,-.12));g1.addColorStop(1,lkL(P_.st,-.5));q.fillStyle=g1;lkRR(q,-3,-w/2-6,L+6,w+20,3);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(-2,-w/2-5.6,L+4,1.2);q.fillRect(-2,w/2+4.6,L+4,1);
 q.fillStyle='rgba(18,20,26,.28)';for(let x=6;x<L;x+=15)q.fillRect(x,w/2+6,3,8)}
function eaBeltLine(){const C=CSG,y=C.y,w=C.w,hw=C.hw,osc=csOsc(),P_=eaP();
 if(inView((C.x0+C.xf)/2,y,(C.xf-C.x0)/2+60)){
 /* the drive that shakes the pan: motor, belt guard, turning eccentric weights */
 lkPut(eaC('csdrv',44,y,-22,-46,60,90,q=>{lkBox(q,-17,-16,33,44,26,P_.sh,{r:5});eaHaz(q,-16,18,31,4);lkBox(q,-12,-14,20,12,14,'#4f86bd',{z:26,r:4});for(let i=0;i<4;i++){q.fillStyle='rgba(10,30,56,.3)';q.fillRect(-9+i*4.4,-36,1.6,18)}}),44,y);
 {const cx=44,cy=y+3,a=RM?0:T*18*(CSB.v>.5?1:0);g.fillStyle='#20242a';g.beginPath();g.ellipse(cx,cy,10.5,6,0,0,TAU);g.fill();g.fillStyle='#c6ccd4';g.save();g.translate(cx,cy);g.scale(1,.57);g.beginPath();g.moveTo(0,0);g.arc(0,0,9,a,a+PI*.8);g.fill();g.restore();g.fillStyle='#ffd05a';g.beginPath();g.ellipse(cx,cy,2.2,1.4,0,0,TAU);g.fill()}
 /* open charging section */
 {const xa=C.x0,xb=C.xc,L=xb-xa;lkPut(eaC('cspan',200,y,-8,-30,L+16,78,q=>eaPanQ(q,L,w,P_)),xa,y);
  g.save();g.beginPath();g.rect(xa,y-w/2-8,L,w+16);g.clip();g.fillStyle='#1b1d21';g.fillRect(xa,y-w/2,L,w);const q=g.createLinearGradient(0,y-w/2,0,y-w/2+11);q.addColorStop(0,'rgba(0,0,0,.65)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(xa,y-w/2,L,11);
  /* ribs in the pan show the short stroke */g.fillStyle='rgba(255,255,255,.07)';for(let x=xa-6+osc;x<xb;x+=12)g.fillRect(x,y-w/2,1.6,w);g.fillStyle=lkL(P_.st,.3);for(let x=xa-8+osc;x<xb;x+=24){g.fillRect(x,y-w/2-5,3,5);g.fillRect(x,y+w/2,3,4.6)}g.restore();
  eaLayer(xa+2,xb+2,y+1,w-5,4,0);
  g.fillStyle='rgba(243,191,44,.7)';for(let x=xa;x<xb;x+=16)g.fillRect(x,y-w/2-14,9,2.4);
  for(const d of CSB.drops){const k=(T-d.t)/.55;if(k<0||k>1)continue;const fall=ease(min(1,k*1.6));for(let q=0;q<14;q++){const a=hsh(q*3.1+d.t),b=hsh(q*7.7+d.t);g.drawImage(eaPiece(q,0,0),d.x+(a-.5)*34-10,lerp(y-52,y,fall)+(b-.5)*w*.6-10,20,20)}if(k>.3){g.fillStyle=`rgba(170,158,142,${.3*(1-k)})`;SK.ell(g,d.x,y,18+30*k,10+12*k);g.fill()}}}
 /* dynamic seal: a portal with chain curtains, its fan in front */
 {const xa=C.xc,xb=C.xs,W_=xb-xa;g.fillStyle='#1b1d21';g.fillRect(xa,y-w/2,W_,w);eaLayer(xa-2,xb+4,y+1,w-5,4,.45);
  lkPut(eaC('csseal',363,y,-6,-70,54,118,q=>{lkBox(q,-2,hw-14,W_+4,16,30,P_.st,{r:3});lkBox(q,-2,-hw+16,W_+4,14,24,P_.acc,{z:26,r:4,front:lkL(P_.acc,-.12)});for(const x of[0,W_-5]){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+1,-20,5,36);q.fillStyle=lkL(P_.st,.2);q.fillRect(x,-20,5,34)}eaHaz(q,-1,-11,W_+2,4)}),xa,y);
  g.lineWidth=1.8;for(let x=xa+7;x<xb-5;x+=4){const sw=RM||CSB.v<.5?0:Math.sin(T*7+x)*1.1;g.strokeStyle=x%8<4?'#aab2bc':'#79818b';g.setLineDash([2.4,1.6]);g.beginPath();g.moveTo(x,y-9);g.lineTo(x+sw,y+w/2-6);g.stroke()}g.setLineDash([]);
  lkBox(g,(xa+xb)/2-10,y+hw+4,20,13,14,'#59616c',{r:3});SK.fan(g,(xa+xb)/2,y+hw+2,7.4,T,9)}
 /* preheating tunnel: arched, water-cooled hood sections; the hot layer glows through sight holes and joints */
 {const xa=C.xs,xb=C.xt,TL=xb-xa,ns=7,sw=TL/ns,gk=CSB.gasK,yt=y-hw-14,yb=y+hw;
  lkPut(eaC('cstun',530,y,-6,-60,TL+14,112,q=>{const Y0=yt-y,Y1=hw;/* feet */for(let i=0;i<=ns;i++)lkBox(q,i*sw-6,Y1-5,12,8,9,'#59616c',{r:2});
   const g1=q.createLinearGradient(0,Y0,0,Y1);g1.addColorStop(0,lkL(P_.sh,.02));g1.addColorStop(.13,lkL(P_.sh,.5));g1.addColorStop(.34,lkL(P_.sh,.16));g1.addColorStop(.6,lkL(P_.sh,-.12));g1.addColorStop(1,lkL(P_.sh,-.58));q.fillStyle=g1;lkRR(q,0,Y0,TL,Y1-Y0,7);q.fill();
   /* heat stain towards the furnace */const hg=q.createLinearGradient(0,0,TL,0);hg.addColorStop(0,'rgba(170,96,52,0)');hg.addColorStop(.5,'rgba(176,92,48,.2)');hg.addColorStop(1,'rgba(150,56,26,.48)');q.fillStyle=hg;lkRR(q,0,Y0,TL,Y1-Y0,7);q.fill();
   /* cooling tubes along the arch */for(let o=Y0+9;o<Y1-16;o+=6){q.fillStyle='rgba(16,24,34,.2)';q.fillRect(3,o,TL-6,2);q.fillStyle='rgba(255,255,255,.2)';q.fillRect(3,o-1.2,TL-6,1)}
   /* flanges */for(let i=0;i<=ns;i++){const x=i*sw,g2=q.createLinearGradient(0,Y0-3,0,Y1);g2.addColorStop(0,lkL(P_.st,.1));g2.addColorStop(.14,lkL(P_.st,.6));g2.addColorStop(.5,P_.st);g2.addColorStop(1,lkL(P_.st,-.55));q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x+3,Y0,3,Y1-Y0);q.fillStyle=g2;lkRR(q,x-3.6,Y0-3,7.2,Y1-Y0+3,2.4);q.fill();for(let k=0;k<6;k++)eaBolt(q,x,Y0+5+k*13,1.1)}
   /* sight holes in the side */for(let i=0;i<ns;i++){const x=(i+.5)*sw;q.fillStyle=lkL(P_.st,-.3);lkRR(q,x-9,4,18,14,4);q.fill();q.fillStyle='#1c0f0a';lkRR(q,x-6.4,6.6,12.8,8.8,2.6);q.fill()}
   /* water headers */lkPipe(q,[[4,Y1-9],[TL-4,Y1-9]],5,'#3f7fbb');lkPipe(q,[[4,Y1-2.6],[TL-4,Y1-2.6]],4,'#78aee0')},{rust:.7,soot:[[250,-10,60]]}),xa,y);
  for(let i=0;i<ns;i++){const x=xa+(i+.5)*sw,ci=csI(x),d=clamp(CSB.m[ci]/csCap(),0,1),hk=clamp((CSB.tc[ci]-240)/800,0,1)*(.4+.6*d),fl=RM?.8:.75+.25*Math.sin(T*8+i*2);if(hk>.03){g.fillStyle=heat(.3+.6*hk);g.globalAlpha=min(1,.35+hk*1.2)*fl;lkRR(g,x-6.4,y+6.6,12.8,8.8,2.6);g.fill();g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-4.8,y+7.6,3,2);
    const jx=xa+(i+1)*sw;if(i<ns-1){g.fillStyle=rgba('#ff9a40',.8*hk*fl);g.fillRect(jx+3.8,y-30,1.6,46)}}}
  /* gas on its way back to the take-off */{const off=RM?0:(T*46)%26;g.lineWidth=2.2;g.lineCap='round';for(let x=xb-12-off;x>xa+46;x-=26){const k=clamp((csGasT(x)-200)/1000,0,1);g.strokeStyle=rgba(k>.55?'#ffd29a':'#f2ebe2',(.2+.35*k)*gk);g.beginPath();g.moveTo(x+4,y-37);g.lineTo(x-1,y-32);g.lineTo(x+4,y-27);g.stroke()}g.lineCap='butt'}
  /* post-combustion air: fan, manifold and six burners on the ridge */
  {const mx0=C.dx+C.dw/2+22,inj=[];for(let i=0;i<6;i++)inj.push(xa+sw*(1.25+i*.92));lkPut(eaC('csair',530,y-60,-6,-40,270,70,q=>{const o=xa,yy=-hw-24;q.translate(0,60);lkPipe(q,[[mx0-o,yy],[inj[5]-o,yy]],6,'#6fa8e8');for(const x of inj)lkPipe(q,[[x-o,yy],[x-o,yy+13]],4,'#6fa8e8');for(const x of inj)lkCyl(q,x-o,yy+17,5.4,7,'#59616c',{k:.5});lkBox(q,mx0-o-13,yy-8,22,14,18,'#59616c',{r:4})}),xa,y-60);SK.fan(g,mx0-2,y-hw-34,7.4,T,10);
   for(const x of inj){const fl=RM?.7:.55+.45*Math.sin(T*13+x);g.fillStyle=rgba('#ffca6a',(.35+.6*fl)*gk);g.beginPath();g.ellipse(x,y-hw-11.6,3.4,1.9,0,0,TAU);g.fill()}
   if(gk>.42){g.setLineDash([3,10]);g.lineDashOffset=RM?0:-T*30;g.strokeStyle='rgba(240,250,255,.8)';g.lineWidth=1.8;g.beginPath();g.moveTo(mx0+10,y-hw-25);g.lineTo(inj[5],y-hw-25);g.stroke();g.setLineDash([])}}
  if(!RM&&gk>.3)SK.parts(5,.5,21,T,(f,a)=>{g.fillStyle=`rgba(255,184,110,${.09*(1-f)*gk})`;SK.circ(g,xb-20-a*110,y-46-f*16,6+f*11);g.fill()})}
 /* connecting car: the telescopic end on its own carriage, in through the side of the shell */
 {const xa=C.xt,xb=C.xf-26,wc=w-8;lkPut(eaC('cscar',700,y,-10,-34,72,72,q=>{const L=xb-xa;lkBox(q,-4,wc/2+4,L+6,12,16,P_.st,{r:3});for(const x of[6,30]){q.fillStyle='#1d1f23';q.beginPath();q.arc(x,wc/2+17,5,0,TAU);q.fill();q.fillStyle='#8d959f';q.beginPath();q.arc(x,wc/2+17,2.4,0,TAU);q.fill()}q.fillStyle=lkL(P_.st,.2);q.fillRect(-4,-wc/2-7,L+4,7);eaHaz(q,-3,wc/2-1,24,5);q.fillStyle='#17181b';q.fillRect(-2,-wc/2,L+2,wc-1);lkPipe(q,[[-2,-wc/2-4],[L-2,-wc/2-4]],3.4,'#3f7fbb')}),xa,y);
  eaLayer(xa,xb+4,y,wc-4,3,0);
  /* the opening glows on the scrap */const tg=clamp(CSB.feed/max(1,beltRate()),0,1);g.globalCompositeOperation='lighter';g.globalAlpha=.3+.4*tg;g.drawImage(glowSpr('#ff8a2a'),xb-30,y-30,56,56);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
 /* off-gas duct from the take-off box up to the drop-out box */
 if(inView(C.dx,(C.gy+y)/2,(y-C.gy)/2+60)){const y1=y-hw-14,L=y1-C.gy+16;
  lkPut(eaC('csduct',C.dx,430,-32,-28,68,L+54,q=>{for(let yy=30;yy<L-30;yy+=74)for(const s of[-1,1])lkBox(q,s*22-4,yy,8,10,30,'#59616c',{r:2});const g1=q.createLinearGradient(-17,0,17,0);g1.addColorStop(0,lkL(P_.sh,.08));g1.addColorStop(.24,lkL(P_.sh,.55));g1.addColorStop(.52,P_.sh);g1.addColorStop(1,lkL(P_.sh,-.58));q.fillStyle=g1;q.fillRect(-17,-24,34,L+18);
   const g2=q.createLinearGradient(-20,0,20,0);g2.addColorStop(0,lkL(P_.st,.1));g2.addColorStop(.24,lkL(P_.st,.6));g2.addColorStop(.52,P_.st);g2.addColorStop(1,lkL(P_.st,-.6));for(let yy=8;yy<L-6;yy+=38){q.fillStyle='rgba(0,0,0,.25)';q.fillRect(-17,yy+6,34,3);q.fillStyle=g2;lkRR(q,-19.6,yy,39.2,6,2);q.fill()}
   /* expansion joint */const m=L/2;for(let k=0;k<5;k++){q.fillStyle=k%2?'#4a4f57':'#7a8089';lkRR(q,-20.4,m-12+k*5,40.8,5.4,2.4);q.fill()}q.fillStyle='rgba(255,255,255,.2)';q.fillRect(-14,m-12,5,25);
   /* take-off box on the first tunnel section */lkBox(q,-25,L-8,50,20,16,P_.st,{r:4});q.fillStyle='rgba(20,24,30,.25)';for(let k=0;k<5;k++)q.fillRect(-19+k*8.6,L+3,4,6)},{rust:.7,soot:[[0,L-20,40]]}),C.dx,C.gy);
  if(!RM){g.setLineDash([5,12]);g.lineDashOffset=-T*60;g.lineCap='round';g.strokeStyle=`rgba(255,238,220,${.16+.22*CSB.gasK})`;g.lineWidth=3;g.beginPath();g.moveTo(C.dx+3,y1);g.lineTo(C.dx+3,C.gy);g.stroke();g.setLineDash([]);g.lineCap='butt'}}
 drawCsGas()}
eaTake('drawBeltLine',drawBeltLine,eaOn,eaBeltLine);
/* gas cleaning: drop-out box → bag filter → fan → stack */
function eaCsGas(){const C=CSG;if(!inView(250,150,320))return;const P_=eaP();
 lkPut(eaC('csgas',260,170,-190,-160,390,270,q=>{/* anchor 260,170 */const X=v=>v-260,Y=v=>v-170;
  /* bag filter: eight compartments in two rows, hoppers and screw under */for(const x of[178,232,286,328]){q.fillStyle='#4a515a';q.fillRect(X(x),Y(214),5,24)}for(let i=0;i<4;i++)lkCone(q,X(192+i*41),Y(236),5,18,22,'#7d8791',{k:.35});
  lkBox(q,X(170),Y(148),170,72,58,P_.sh,{z:16,r:5});for(let i=1;i<4;i++){q.fillStyle='rgba(18,24,32,.24)';q.fillRect(X(170+i*42.5)-1,Y(177),2,32)}for(let i=0;i<4;i++)lkWin(q,X(182+i*42),Y(183),18,7,i%2);q.fillStyle=P_.acc;q.fillRect(X(171),Y(200),168,3.4);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=X(174+i*41.5),y=Y(105+j*35);lkBox(q,x,y+5,37,29,8,lkL(P_.st,.2),{r:3});for(let r=0;r<4;r++)lkPipe(q,[[x+4,y+5+r*6.4],[x+30,y+5+r*6.4]],2.4,'#8b96a2')}
  lkRail(q,X(171),Y(176),X(339),Y(176),0,P_.acc);
  /* duct from the drop-out box */lkPipe(q,[[X(384),Y(196)],[X(338),Y(196)]],18,lkL(P_.sh,-.05));
  /* drop-out box, brick-lined, with its dust hopper */for(const x of[376,428]){q.fillStyle='#4a515a';q.fillRect(X(x),Y(236),5,24)}lkBox(q,X(371),Y(202),66,42,62,'#a96a50',{z:8,r:5,top:'#bb7c60'});q.strokeStyle='rgba(60,24,12,.25)';q.lineWidth=1;for(let y=204;y<238;y+=6){q.beginPath();q.moveTo(X(372),Y(y));q.lineTo(X(436),Y(y));q.stroke()}for(const x of[372,392,413,433])lkBox(q,X(x)-2,Y(243),5,2,60,P_.st,{z:8,r:1});lkCyl(q,X(404),Y(184),13,6,P_.st,{k:.5,open:'#241612'});
  /* fan and stack */lkPipe(q,[[X(174),Y(212)],[X(140),Y(212)]],14,lkL(P_.sh,-.05));lkBox(q,X(112),Y(214),34,16,8,'#59616c',{r:3});lkCyl(q,X(128),Y(216),18,15,P_.st,{k:.5});lkBox(q,X(119),Y(228),20,8,12,'#4f86bd',{r:3});
  lkPipe(q,[[X(116),Y(208)],[X(94),Y(208)]],12,lkL(P_.sh,-.05));
  lkCone(q,X(88),Y(210),17,12,232,'#dfe3e6',{k:.36,bands:[[0,10,P_.st,3],[150,16,'#d9543a'],[182,16,'#d9543a'],[214,18,'#d9543a']],open:'#1d1a1a'});q.strokeStyle='rgba(60,66,74,.5)';q.lineWidth=1.4;q.beginPath();for(const d of[-2.4,2.4]){q.moveTo(X(94)+d,Y(212));q.lineTo(X(92)+d,Y(74))}for(let y=78;y<210;y+=6){q.moveTo(X(90),Y(y));q.lineTo(X(97),Y(y))}q.stroke()},{soot:[[-172,-140,26]]}),260,170);
 SK.fan(g,128,206.6,9,T,14);if(!RM){/* pulse valves blink as they clean the bags */const i=floor(T*1.6)%8;g.fillStyle='#ffd95a';circ(174+(i%4)*41.5+33,110+floor(i/4)*35+(floor(T*8)%4)*6.4,2);g.fill();lkSmoke(89,210,236,.35+.65*clamp(CSB.gasK||0,0,1),'#dfe3e8',9,.2)}}
eaTake('drawCsGas',drawCsGas,eaOn,eaCsGas);

/* =================================== CONTROL ROOM AND DESKS =================================== */
/* an operator desk: console with a slanted top, one lit screen per seat, lever; same place and labels as the old desk() */
function eaDesk(x,y,lab,on,arm,n){if(!inView(x,y,80))return;const hw=max(19,((n||1)*SEAT+12)/2),ns=max(1,n||1),new_=era()>3;dpB(x-hw,y-6,2*hw,16,17);
 lkPut(eaC('desk'+hw+(new_?1:0),x,y,-hw-8,-24,2*hw+16,46,q=>{lkBox(q,-hw,-3,2*hw,14,12,new_?'#c3cbd3':'#8d9484',{r:4,front:new_?'#79838e':'#646a5e'});q.fillStyle='rgba(16,20,26,.22)';q.fillRect(-hw+3,5.4,2*hw-6,1.6);for(let i=0;i<ns;i++){const sx=(i-(ns-1)/2)*SEAT;q.fillStyle='#20262d';lkRR(q,sx-9,-9.6,13.4,9.8,2);q.fill();q.fillStyle='#39424c';lkRR(q,sx+5.4,-7.6,5,6,1.4);q.fill()}},{rust:.2}),x,y);
 const gl=on?(RM?.85:.75+.2*Math.sin(T*3.1+x)):.3;for(let i=0;i<ns;i++){const sx=x+(i-(ns-1)/2)*SEAT;g.fillStyle=rgba('#7fe0ff',gl);lkRR(g,sx-7.8,y-8.4,11,7.4,1.2);g.fill();g.fillStyle=rgba('#0f2b3a',.55);g.fillRect(sx-6.4,y-4.4-(on?1.5*Math.sin(T*2+i):0),3,1.4);g.fillRect(sx-2.4,y-5.6,4,1.2);g.fillStyle=rgba(on?'#6be39b':'#97a0aa',on?.95:.6);g.fillRect(sx+6.4,y-6.6,3,1.6);g.fillStyle='#e2b02c';g.fillRect(sx+6.4,y-4,3,1.4)}
 g.fillStyle=on&&!RM&&Math.sin(T*7+x)>0?'#ffd95a':'#8a7434';circ(x+hw-4.6,y+6.4,2);g.fill();
 if(arm!=null){const a=-PI/2+arm*.9,ax=x+hw-5;g.lineCap='round';SK.line(g,ax,y-6,ax+Math.cos(a)*13,y-6+Math.sin(a)*13,'#dfe4ea',3);g.lineCap='butt';lkBallT(g,ax+Math.cos(a)*13,y-6+Math.sin(a)*13,0,3.4,'#e84d3a')}
 txt(lab,x,y+18,10,C.ui,800,'center',2.5);LOBS.push({x:x-hw-3,y:y-12,w:2*hw+6,h:34})}
function eaDesks(){const au=AUTO();if(au&&CRm.mag.built()){const p=POSTS.strang;eaDesk(p.x,p.y,t_('KRANPULT'),G.crane==='mag'||CRm.mag.state!=='idle',G.crane==='mag'?1:null)}
 for(const r in POSTS){const p=postOf(r);if(!(lv(HIRE[r].id)||au&&r!=='rj')||!stOn(r==='rj'?'rj':r)||!inView(p.x,p.y,80))continue;const at=helpers.filter(h=>h.r===r&&!h.agv&&h.state==='post'&&!inCab(h));
  if(!(au&&CRPOST[r]))eaDesk(p.x,p.y,t_(au?(r==='skrap'?'KRANPULT':'PULT'):postCrane(r)&&helpers.some(h=>h.r===r&&inCab(h))?'KRANFØRER':'OPERATØR'),at.length>0||(au&&r==='skrap'&&G.crane==='skrap'),au&&r==='skrap'&&G.crane==='skrap'?1:null,seatsAt(r))}
 if(lv('operator')&&stOn('ovn')){const k=F.state==='tapping'?1:F.state==='ready'&&tapLadle()?clamp((F.opT||0)/tapReact(),0,1):0;eaDesk(TAPDESK.x,TAPDESK.y,t_('TAPPER'),F.state==='ready'||F.state==='tapping',k)}}
eaTake('drawDesks',drawDesks,eaOn,eaDesks);
/* the control room: a carpeted floor with low glazed walls and the big mimic wall at the back */
function eaCR(){if(!AUTO())return;const b=CRB;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,220))return;const W_=b.x1-b.x0,H_=b.y1-b.y0,wl='#c9d1d8';
 lkPut(eaC('cr',(b.x0+b.x1)/2,(b.y0+b.y1)/2,-14,-40,W_+28,H_+60,q=>{const g1=q.createLinearGradient(0,0,W_,H_);g1.addColorStop(0,'#46586a');g1.addColorStop(1,'#2c3947');q.fillStyle=g1;lkRR(q,0,0,W_,H_,10);q.fill();q.fillStyle='rgba(255,255,255,.03)';for(let i=0;i<8;i++)for(let j=0;j<7;j++)if((i+j)%2)q.fillRect(6+i*24,20+j*20,24,20);
   const g2=q.createRadialGradient(W_/2,20,8,W_/2,30,130);g2.addColorStop(0,'rgba(127,224,255,.24)');g2.addColorStop(1,'rgba(127,224,255,0)');q.fillStyle=g2;q.fillRect(2,2,W_-4,H_-4);
   /* side walls: sills with glass on top */for(const x of[0,W_-6]){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+5,24,5,H_-24);lkBox(q,x,24,6,H_-24,14,wl,{r:2});q.fillStyle='rgba(170,220,245,.28)';q.fillRect(x+1.4,14,3.2,H_-40)}
   /* back wall that carries the screens */lkBox(q,-3,20,W_+6,9,36,wl,{r:4});q.fillStyle='#161c24';lkRR(q,8,6.5,W_-16,20.5,3.5);q.fill();
   /* front sill with a doorway in the middle */for(const x of[0,W_*.68])lkBox(q,x,H_-1,W_*.32,6,12,wl,{r:2.5})},{rust:.2}),b.x0,b.y0);
 /* the mimic wall: the plant as a lit diagram */const wx=b.x0+11,wy=b.y0+8,ww=W_-22,tw=ww/6;for(let i=0;i<6;i++){const x=wx+i*tw,on=RM?.85:.7+.3*Math.sin(T*1.7+i),c=i===1?'#ff9a3a':i===3?'#5fe08d':'#7fe0ff';g.fillStyle=rgba(c,.2+.12*on);lkRR(g,x+1,wy,tw-2,17.4,2);g.fill();g.fillStyle=rgba(c,.6+.4*on);
  if(i===1){const h=13*clamp(F.bath/fcap(),.05,1);g.fillRect(x+5,wy+15.4-h,7,h);g.fillRect(x+15,wy+4,tw-20,2);g.fillRect(x+15,wy+9,(tw-20)*.6,2)}else if(i===3||i===5){g.strokeStyle=rgba(c,.6+.4*on);g.lineWidth=1.5;g.beginPath();for(let k=0;k<=8;k++){const px=x+4+k*(tw-8)/8,py=wy+9+Math.sin(k*1.3+(RM?0:T*2)+i)*4.4;k?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}else{for(let k=0;k<4;k++)g.fillRect(x+4,wy+3+k*4,(tw-8)*(.35+.6*hsh(i*3+k+floor((RM?0:T)*.5))),1.8)}}
 const k=F.state==='tapping'?1:0;eaDesk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||k>0,G.ctl==='furnace'?1:null,seatsAt('ovn'));eaDesk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',G.crane==='ose'?1:null);if(B_('strang'))eaDesk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 for(const d of ctlDesks()){if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(24,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+20)/2);g.strokeStyle=rgba(C.good,.9);g.lineWidth=2.5;rr(d.x-hw,d.y-14,2*hw,42,8);g.stroke()}}}
eaTake('drawCR',drawCR,eaOn,eaCR);

/* =================================== MEASURING ROBOT AT THE SLAG DOOR =================================== */
function eaTRob(){if(!CS())return;const b=TROBP;if(!inView(b.x,b.y,100))return;const p=tRobPose();
 lkPut(eaC('trob',b.x,b.y,-24,-52,72,96,q=>{lkBox(q,14,-32,30,18,16,'#59616c',{r:3});for(let i=0;i<4;i++){lkCyl(q,20+i*6,-24,2.4,18,'#d9b47a',{k:.5,z:12});}lkBox(q,18,18,26,18,14,'#7a6a5e',{r:3});q.fillStyle='#1c1512';lkRR(q,21,11,20,13,2);q.fill();for(let i=0;i<3;i++){q.fillStyle='#5a4030';q.fillRect(23+i*5.4,13+i*2,9,3)}lkCyl(q,0,6,16,14,'#59616c',{k:.5,bands:[[2,4,'#f2b82e',1]]});lkCyl(q,0,-2,10,9,'#f08434',{k:.5})}),b.x,b.y);dpC(b.x,b.y,14,34);
 const L1=30,L2=28,by=b.y-10,dx=p.x-b.x,dy=p.y-by,dd=clamp(hyp(dx,dy),4,L1+L2-1),ba=Math.atan2(dy,dx),ca=Math.acos(clamp((L1*L1+dd*dd-L2*L2)/(2*L1*dd),-1,1)),ea=ba+ca,ex=b.x+Math.cos(ea)*L1,ey=by+Math.sin(ea)*L1;
 lkPipe(g,[[b.x,by],[ex,ey]],11,'#f08434');lkPipe(g,[[ex,ey],[p.x,p.y]],8.6,'#f7994c');for(const[x,y,r]of[[b.x,by,5.6],[ex,ey,5]])lkBallT(g,x,y,0,r,'#6a727c');
 const la=p.a,ll=34+p.ext*30,tx=p.x+Math.cos(la)*ll,ty=p.y+Math.sin(la)*ll;lkPipe(g,[[p.x,p.y],[tx,ty]],4,'#aab3bd');if(p.probe>0){const pl=9*min(1,p.probe);g.lineCap='round';SK.line(g,tx,ty,tx+Math.cos(la)*pl,ty+Math.sin(la)*pl,p.burnt?'#4a2e1c':'#e0bb82',5);g.lineCap='butt'}lkBallT(g,p.x,p.y,0,4.4,'#6a727c');
 if(TROB.show>0&&TROB.n>0){const s=TROB.val+' °C',a=clamp(TROB.show/.6,0,1);ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(s).width+12;LBL.push({k:'trob',x:b.x+18,y:b.y-60,w,h:17,pr:0,ax:b.x,f:(lx,ly)=>{ctx.globalAlpha=a;ctx.fillStyle='rgba(14,17,23,.92)';rr(lx,ly,w,17,8);ctx.fill();ctx.strokeStyle=rgba(C.moltenhi,.8);ctx.lineWidth=1.2;rr(lx+.5,ly+.5,w-1,16,8);ctx.stroke();txt(s,lx+w/2,ly+9,11,C.moltenhi,800);ctx.globalAlpha=1}})}}
if(!LK.drawTRob)eaTake('drawTRob',drawTRob,eaOn,eaTRob);

/* =================================== CAST SHADOWS for the new bodies (5o: groups 2 furnace + supply, 3 ladle furnace + pit, 4 caster) =================================== */
{const O=DPG.slice(),wrap=(i,on,fn)=>{const old=O[i];if(old)DPG[i]=A=>{if(LOOK&&on())fn(A);else old(A)}},el=(x,y,rx,ry,z,r1)=>[dpRing(x,y,rx,ry,0),dpRing(x,y,rx*(r1||1),ry*(r1||1),z)];
wrap(1,eaOn,A=>{for(const s of SRC){if(!s.yard||!s.open()||s.kind==='ore')continue;const n=min(170,yardT(s)*2.2),k=min(1,.4+n/150);if(n>4)A([dpRing(s.x,s.y+34,82*k,60*k,0),dpRing(s.x,s.y+34,30*k,20*k,86*k)])}});
wrap(2,()=>eaOn()&&isEAF(),A=>{const x=F.x,y=F.y,b=era()>=4;A(el(x,y+42,98,48,12));A(el(x,y+50,90,36,100));A(dpBox(x-(b?83:74),y-171,b?166:148,40,52));A(dpCyl(x+86,y-34,10,100));for(const d of[-37,0,37])A(dpCyl(x+d,y-50,7,118));if(!CS())A(dpCyl(x-116,y-78,17,80));eaSupSh(A)});
wrap(3,()=>B_('lf')&&era()<8,A=>{const p=POS.pit,k=POS.koklag,c=POS.lf,n=2+min(4,floor(lv('lfq')/3));A(dpBox(p.x-120,p.y-84,240,168,14));A(dpBox(k.x-60,k.y-30,120,64,18));A(dpCyl(c.x-46,c.y-26,9,118));A([dpRect(c.x-76,POS.bins.y-22,n*24+8,24,24),dpRect(c.x-76,POS.bins.y-22,n*24+8,24,48)])});
wrap(4,()=>B_('strang')&&era()<8,A=>{const n=nStr();A(el(TUR.x,TUR.y+10,33,16,10));A(el(TUR.x,TUR.y+6,20,10,44));A(dpBox(TD.x0,TD.y0+18,TD.x1-TD.x0,TD.y1-TD.y0,29));A(dpBox(TD.x0+4,TD.y0-18,TD.x1-TD.x0-8,18,22));A(dpBox(1486,SY(0)-14,58,SY(n-1)-SY(0)+40,8));A(dpBox(1650,672,115,332,11))});
function eaSupSh(A){if(lv('kalk')){const n=min(3,1+floor(lv('kalk')/6));for(let i=0;i<n;i++)A(el(948+i*36,116,14,6,66))}if(lv('o2')){A(el(820,136,25,9,82));const m=min(8,2+floor(lv('o2')/3));for(let i=0;i<m;i++)A(dpBox(859+(i%4)*19,78+floor(i/4)*24,15,13,28));A(dpBox(858,226,44,26,18))}if(lv('kull')){A(el(700,142,24,9,86));A(el(748,156,12,5,34))}}
/* the conveyor line, the off-gas duct and the gas cleaning had no shadows of their own */
DPG.push(A=>{if(!LOOK||!CS()||era()>7)return;const C=CSG,y=C.y;A(dpBox(C.x0-3,y-14,C.xc-C.x0,46,22));A(dpBox(C.xc-2,y-18,C.xs-C.xc+4,54,40));A(dpBox(C.xs,y-hwS,C.xt-C.xs,2*hwS,30));A(dpBox(C.dx-17,C.gy,34,y-34-C.gy,34));A(dpBox(170,148,170,72,78));A(dpBox(371,202,66,42,70));A(dpProf(88,210,[[0,17],[232,12]]));A(dpBox(110,206,36,24,24));A(dpBox(750,780,100,72,10));A(dpBox(882,694,30,18,16))});}
const hwS=30;
