/* 5l – process debris and spills v2 (agent C): what the processes leave on the floor.
   Real plants: shredded scrap bits, turnings and wire ends round the scrap piles and where the bucket/box is loaded; carryback of
   coal, coke, lime and ore that drops off the return run of the belts and piles up under the idlers and at the hoppers; slag and
   steel spatter (small glassy beads, splashes with fingers) and scorched floor round the tap, the slag pot and the teeming pit;
   blue-black mill scale flakes that spall off at the descaler, the roll stands and on the cooling beds; slag beads and red oxide
   from the torch cut-off; spilled pellets at the DRI yard; tide marks and rust rings where the quench and spray water runs.
   Model: every SITE (a process spot) has a few CLUSTERS. A cluster has a level L (what the process has dropped, event-driven:
   tap, pour, cut, charge, belt running, rolling...) and P (stains: burns, rust and water rings – they fade only partly when swept).
   What shows = L (+ some from the dust amount model dirtAt, so it also builds up offline and with dustTick) × the era.
   Each cluster owns a seeded list of decals (drand per save: every playthrough differs) ordered so piles grow outward; the level
   only says how many of them show. Decals are baked into 128 px world tiles (append-only while they grow, rebaked when swept),
   so a frame is a handful of drawImage calls. Saved as two base-36 chars per cluster (S.dbr). */
const DBX={TS:64,sites:[],cl:[],tiles:new Map(),sig:'',S:null,lastT:null,uT:0,svT:0,hot:[],prev:{},K:2,CAP:10*1048576,perf:{n:0,ms:0,max:0,bakes:0,bakeMs:0},off:false};
const dxRng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ---------- decal recipes: [type, weight, size min, size max] ---------- */
const DBR={
 scrap:{cf:.5,sp:1.3,L:[['bit',6,1.6,4.6],['turn',1.1,2,4],['rod',1.1,4,9],['plate',1,2.5,5],['wire',.7,5,11],['speck',1.2,4,9]],S:[['rust',3,5,14],['oil',1,4,9]],n:46,m:4},
 lime:{L:[['grain',4,.6,1.7],['powder',2.2,4,11],['speck',2,4,10]],S:[['limecake',3,6,16]],n:52,m:3,pal:'lime'},
 coal:{L:[['grain',5,.6,1.9],['coke',2,1,2.4],['speck',2.4,4,10],['powder',1.2,4,10]],S:[['soot',3,6,16]],n:52,m:3,pal:'coal'},
 ore:{L:[['grain',5,.7,2.2],['speck',2.2,4,10],['powder',1.2,5,12]],S:[['redstain',3,7,18]],n:48,m:3,pal:'ore'},
 pellet:{L:[['pellet',7,1.4,2.3],['speck',1.5,4,9],['powder',.8,5,12]],S:[['redstain',3,7,18]],n:56,m:3,pal:'ore'},
 spatter:{ps:.4,L:[['bead',8,.5,1.6],['splash',2,2,4.6],['lump',1,1.8,3.6],['skull',.35,4,8]],S:[['burn',4,6,18],['crust',1.5,6,14]],n:70,m:5,cf:.2,sp:1.6},
 slag:{cf:.45,sp:1.3,L:[['lump',5,1.8,5.5],['bead',3,.6,1.6],['speck',2,5,10],['splash',.8,2,4]],S:[['crust',3,8,20],['burn',2,6,16]],n:50,m:5},
 scale:{cf:.4,sp:1.3,L:[['flake',7,1,3.4],['speck',3,4,10],['curl',.8,2,4]],S:[['soot',2.5,6,16],['rust',1,5,12]],n:60,m:3},
 torch:{cf:.35,sp:1.2,L:[['bead',6,.5,1.5],['flake',2,1,2.6],['speck',3,4,9],['splash',.6,1.6,3]],S:[['scorch',3,8,18],['redstain',2,6,14]],n:50,m:4},
 water:{ps:1.1,cf:.2,sp:1.2,L:[['flake',2,1,2.6],['speck',2,4,9]],S:[['wring',4,8,22],['rring',3,6,18],['wet',2,8,20]],n:20,m:7}};
const DBP={lime:['#e9e5d8','#d8d1bf','#f3f1ea','#c9b79a'],coal:['#141414','#1f1e21','#2a2826','#101012'],ore:['#6b3d33','#7a4434','#5a3329','#8a4a3a'],
 scrap:['#6b4a36','#7a5238','#5b5f66','#4a4d52','#8a5a3a','#3f3a36','#9a6a44','#6e7177'],steel:['#8d959e','#77818c','#9c9076','#66768f','#a3a9b0'],
 slag:['#6d6a66','#5c5955','#7d7a74','#4f4c49'],bead:['#151416','#232225','#2d2b2e','#3a2a22'],scale:['#1d2025','#262a31','#2c3038','#22201f']};
/* ---------- shape helpers (bake time only) ---------- */
function dbBlob(g,x,y,rx,ry,a,R,n,j){const c=Math.cos(a),s=Math.sin(a),P=[];for(let i=0;i<n;i++){const t=i/n*TAU,k=1-j+2*j*R();P.push([Math.cos(t)*rx*k,Math.sin(t)*ry*k])}
 g.beginPath();for(let i=0;i<=n;i++){const p=P[i%n],q=P[(i+1)%n],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,X=x+mx*c-my*s,Y=y+mx*s+my*c;if(!i)g.moveTo(X,Y);else g.quadraticCurveTo(x+p[0]*c-p[1]*s,y+p[0]*s+p[1]*c,X,Y)}g.closePath()}
function dbPoly(g,x,y,r,a,R,n,j){g.beginPath();for(let i=0;i<n;i++){const t=a+i/n*TAU+(R()-.5)*.6,k=r*(1-j+j*R());const X=x+Math.cos(t)*k,Y=y+Math.sin(t)*k;if(!i)g.moveTo(X,Y);else g.lineTo(X,Y)}g.closePath()}
const dbPick=(a,R)=>a[floor(R()*a.length)%a.length];
/* one decal: {t type, x,y, s size, a angle, v seed, p palette} */
function dbDraw(g,d){const R=dxRng(d.v),x=d.x,y=d.y,s=d.s,a=d.a;
 switch(d.t){
 case'bit':{/* a shredded scrap fragment: torn polygon, shadow, lit upper edge */const col=dbPick(DBP.scrap,R),n=4+floor(R()*3);
  g.fillStyle='rgba(0,0,0,.38)';dbPoly(g,x+.7,y+.9,s,a,dxRng(d.v),n,.55);g.fill();g.fillStyle=col;dbPoly(g,x,y,s,a,dxRng(d.v),n,.55);g.fill();
  g.strokeStyle='rgba(255,236,210,.22)';g.lineWidth=.45;g.beginPath();g.moveTo(x-s*.7,y-s*.2);g.lineTo(x+s*.2,y-s*.6);g.stroke();
  if(R()<.45){g.fillStyle='rgba(140,70,30,.45)';dbBlob(g,x+(R()-.5)*s,y+(R()-.5)*s,s*.35,s*.25,R()*PI,R,5,.4);g.fill()}break}
 case'turn':{/* machining turnings / swarf: a springy curl of bright steel */const col=dbPick(DBP.steel,R),n=3+floor(R()*3),r0=s*.35;
  const wob=R()*3;for(const[o,c,w]of[[.5,'rgba(0,0,0,.3)',.7],[0,col,.45]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();let px=0,py=0;
   for(let k=0;k<=n*10;k++){const t=k/10,ang=a+t*TAU*.9,rr=r0*(1+.35*Math.sin(t*3+wob)),cx=x+t*s*.45*Math.cos(a+.6)+o,cy=y+t*s*.45*Math.sin(a+.6)+o;px=cx+Math.cos(ang)*rr;py=cy+Math.sin(ang)*rr*.55;if(!k)g.moveTo(px,py);else g.lineTo(px,py)}g.stroke()}
  break}
 case'rod':{/* a rebar / bar end: ribbed short rod */const l=s,c=Math.cos(a),sn=Math.sin(a),w=.9+R()*.8;
  g.lineCap='round';g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=w+.6;g.beginPath();g.moveTo(x-c*l/2+.7,y-sn*l/2+.9);g.lineTo(x+c*l/2+.7,y+sn*l/2+.9);g.stroke();
  g.strokeStyle=R()<.6?'#6b4532':'#5e6168';g.lineWidth=w;g.beginPath();g.moveTo(x-c*l/2,y-sn*l/2);g.lineTo(x+c*l/2,y+sn*l/2);g.stroke();
  g.strokeStyle='rgba(230,210,190,.25)';g.lineWidth=.35;g.beginPath();g.moveTo(x-c*l/2-sn*w*.25,y-sn*l/2+c*w*.25-.2);g.lineTo(x+c*l/2-sn*w*.25,y+sn*l/2+c*w*.25-.2);g.stroke();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.3;for(let k=1;k<l/1.6;k++){const q=-l/2+k*1.6;g.beginPath();g.moveTo(x+c*q-sn*w*.5,y+sn*q+c*w*.5);g.lineTo(x+c*(q+.5)+sn*w*.5,y+sn*(q+.5)-c*w*.5);g.stroke()}g.lineCap='butt';break}
 case'wire':{/* a bent wire end or banding strap */g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.9;const pts=[[0,0]];let ang=a;for(let k=0;k<4;k++){ang+=(R()-.5)*1.6;const p=pts[pts.length-1];pts.push([p[0]+Math.cos(ang)*s/4,p[1]+Math.sin(ang)*s/4])}
  for(const[o,c,w]of[[.7,'rgba(0,0,0,.3)',.9],[0,R()<.5?'#8d939b':'#5d6066',.55]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(x+p[0]+o,y+p[1]+o):g.moveTo(x+p[0]+o,y+p[1]+o));g.stroke()}break}
 case'plate':{/* a flame-cut plate offcut: sharp rectangle, scorched edge */g.save();g.translate(x,y);g.rotate(a);const w=s*(1.1+R()*.8),h=s*(.5+R()*.5);
  g.fillStyle='rgba(0,0,0,.4)';g.fillRect(-w/2+.8,-h/2+1,w,h);g.fillStyle=R()<.5?'#5a5d63':'#6a4a38';g.fillRect(-w/2,-h/2,w,h);
  g.fillStyle='rgba(30,20,15,.6)';g.fillRect(w/2-.7,-h/2,.7,h);g.fillStyle='rgba(255,240,220,.16)';g.fillRect(-w/2,-h/2,w,.45);g.restore();break}
 case'grain':{/* a grain of coal / ore / lime: tiny facetted lump */const pal=DBP[d.p]||DBP.coal,col=dbPick(pal,R);
  if(d.p!=='lime'){g.fillStyle='rgba(0,0,0,.35)';dbPoly(g,x+.4,y+.5,s,a,dxRng(d.v+1),4+floor(R()*2),.5);g.fill()}
  g.fillStyle=col;dbPoly(g,x,y,s,a,dxRng(d.v+1),4+floor(R()*2),.5);g.fill();
  if(s>1){g.fillStyle=d.p==='coal'?'rgba(170,180,200,.35)':d.p==='lime'?'rgba(255,255,255,.5)':'rgba(255,200,170,.18)';g.fillRect(x-s*.4,y-s*.45,s*.4,s*.25)}break}
 case'coke':{/* coke: grey porous lump */g.fillStyle='rgba(0,0,0,.35)';dbPoly(g,x+.5,y+.6,s,a,dxRng(d.v),6,.4);g.fill();g.fillStyle=R()<.5?'#4b4a4a':'#5c5a57';dbPoly(g,x,y,s,a,dxRng(d.v),6,.4);g.fill();
  g.fillStyle='#262524';for(let k=0;k<3;k++){g.beginPath();g.arc(x+(R()-.5)*s,y+(R()-.5)*s,.25+R()*.3,0,TAU);g.fill()}break}
 case'pellet':{/* an iron-ore pellet: a round ball, lit from the top left */const red=d.p!=='dri',col=red?(R()<.5?'#8a4a3a':'#7a4232'):(R()<.5?'#5d5f63':'#4e5054');
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x+.6,y+.8,s,s*.85,0,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.arc(x,y,s,0,TAU);g.fill();
  g.fillStyle=red?'rgba(255,190,150,.35)':'rgba(220,230,240,.35)';g.beginPath();g.arc(x-s*.35,y-s*.38,s*.38,0,TAU);g.fill();break}
 case'powder':{/* fine spill: overlapping soft lobes, a few lighter grains at the rim */const pal=DBP[d.p]||DBP.coal,col=pal[0],A=d.p==='lime'?.1:d.p==='coal'?.13:.1;
  g.fillStyle=rgba(col,A);for(let k=0;k<4;k++){dbBlob(g,x+(R()-.5)*s*.8,y+(R()-.5)*s*.6,s*(.4+R()*.5),s*(.25+R()*.35),a+R(),R,7,.35);g.fill()}
  g.fillStyle=rgba(col,A*3);for(let k=0;k<10;k++){const t=R()*TAU,r=s*(.5+R()*.6);g.fillRect(x+Math.cos(t)*r,y+Math.sin(t)*r*.7,.5,.5)}break}
 case'speck':{/* dust specks: a scatter of single tiny grains */const pal=d.p==='lime'?DBP.lime:d.p==='ore'?DBP.ore:d.p==='scrap'?['#4a3a30','#6b4a36','#2a2826']:d.p==='slag'?DBP.slag:['#16181b','#24272c','#3a2a22'];
  for(let k=0;k<14;k++){const t=R()*TAU,r=s*Math.sqrt(R());g.fillStyle=dbPick(pal,R);const z=.35+R()*.5;g.fillRect(x+Math.cos(t)*r,y+Math.sin(t)*r*.8,z,z)}break}
 case'bead':{/* a solidified droplet of slag or steel: glassy black with a highlight */g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x+.35,y+.45,s,0,TAU);g.fill();
  g.fillStyle=dbPick(DBP.bead,R);g.beginPath();g.ellipse(x,y,s,s*(.8+R()*.2),a,0,TAU);g.fill();if(s>.7){g.fillStyle='rgba(210,220,235,.5)';g.beginPath();g.arc(x-s*.35,y-s*.35,s*.28,0,TAU);g.fill()}break}
 case'splash':{/* a splash that froze on the floor: blob with fingers thrown outward and droplets at their tips */const col=dbPick(DBP.bead,R),n=4+floor(R()*5);
  g.fillStyle=col;for(let k=0;k<n;k++){const t=a+(R()-.5)*2.4,l=s*(1.2+R()*1.8),w=s*(.18+R()*.2),c=Math.cos(t),sn=Math.sin(t);
   g.beginPath();g.moveTo(x-sn*w,y+c*w);g.lineTo(x+c*l,y+sn*l);g.lineTo(x+sn*w,y-c*w);g.closePath();g.fill();g.beginPath();g.arc(x+c*(l+s*.3),y+sn*(l+s*.3),s*(.1+R()*.15),0,TAU);g.fill()}
  dbBlob(g,x,y,s*.75,s*.6,a,R,7,.35);g.fill();g.strokeStyle='rgba(190,200,215,.28)';g.lineWidth=.35;g.beginPath();g.arc(x,y,s*.5,PI*1.1,PI*1.6);g.stroke();break}
 case'lump':{/* a slag lump: grey, vesicular (gas pores) */g.fillStyle='rgba(0,0,0,.4)';dbPoly(g,x+.8,y+1,s,a,dxRng(d.v),6,.45);g.fill();g.fillStyle=dbPick(DBP.slag,R);dbPoly(g,x,y,s,a,dxRng(d.v),6,.45);g.fill();
  g.fillStyle='rgba(30,28,26,.7)';for(let k=0;k<2+s;k++){g.beginPath();g.arc(x+(R()-.5)*s*1.1,y+(R()-.5)*s*1.1,.2+R()*.35,0,TAU);g.fill()}
  g.fillStyle='rgba(255,250,240,.14)';g.fillRect(x-s*.5,y-s*.55,s*.6,s*.25);break}
 case'skull':{/* a flat skull of frozen steel/slag (skimmed or spilled): irregular sheet with a rough rim */g.fillStyle='rgba(0,0,0,.35)';dbBlob(g,x+.8,y+1,s,s*.7,a,dxRng(d.v),9,.3);g.fill();
  g.fillStyle='#3a3836';dbBlob(g,x,y,s,s*.7,a,dxRng(d.v),9,.3);g.fill();g.strokeStyle='rgba(120,115,110,.5)';g.lineWidth=.5;dbBlob(g,x,y,s*.8,s*.55,a,dxRng(d.v),9,.3);g.stroke();
  g.fillStyle='rgba(120,60,30,.35)';dbBlob(g,x+s*.2,y,s*.4,s*.25,a,R,6,.4);g.fill();break}
 case'flake':{/* mill scale: a thin angular blue-black flake with a bluish sheen on one edge */const c=Math.cos(a),sn=Math.sin(a),w=s*(.4+R()*.5),q=[[-s,-w*.5],[s*.3,-w],[s,w*.3],[-s*.2,w]].map(([u,v])=>[x+u*c-v*sn,y+u*sn+v*c]);
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0]+.4,p[1]+.5):g.moveTo(p[0]+.4,p[1]+.5));g.fill();
  g.fillStyle=dbPick(DBP.scale,R);g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();
  g.strokeStyle=R()<.5?'rgba(110,135,170,.55)':'rgba(150,140,160,.4)';g.lineWidth=.35;g.beginPath();g.moveTo(q[0][0],q[0][1]);g.lineTo(q[1][0],q[1][1]);g.stroke();break}
 case'curl':{/* a curled scale strip */g.strokeStyle='#22252b';g.lineWidth=.8;g.beginPath();g.arc(x,y,s*.6,a,a+PI*(1+R()));g.stroke();g.strokeStyle='rgba(110,135,170,.4)';g.lineWidth=.3;g.beginPath();g.arc(x,y,s*.6,a,a+PI*.6);g.stroke();break}
 /* ---- stains (under the loose bits) ---- */
 case'rust':{g.fillStyle=`rgba(${120+floor(R()*30)},${58+floor(R()*16)},28,${.16+R()*.1})`;dbBlob(g,x,y,s,s*(.5+R()*.4),a,R,8,.35);g.fill();g.fillStyle='rgba(150,72,30,.12)';dbBlob(g,x+s*.2,y,s*.5,s*.3,a,R,6,.4);g.fill();break}
 case'oil':{g.fillStyle=`rgba(8,8,10,${.18+R()*.12})`;dbBlob(g,x,y,s,s*.7,a,R,9,.3);g.fill();g.strokeStyle='rgba(120,110,160,.12)';g.lineWidth=.6;dbBlob(g,x,y,s*.7,s*.45,a,R,8,.3);g.stroke();break}
 case'soot':{g.fillStyle=`rgba(12,12,14,${.12+R()*.1})`;for(let k=0;k<3;k++){dbBlob(g,x+(R()-.5)*s*.6,y+(R()-.5)*s*.4,s*(.5+R()*.5),s*(.3+R()*.3),a+R(),R,8,.35);g.fill()}break}
 case'limecake':{g.fillStyle=`rgba(225,220,205,${.1+R()*.08})`;for(let k=0;k<3;k++){dbBlob(g,x+(R()-.5)*s*.6,y+(R()-.5)*s*.4,s*(.5+R()*.5),s*(.3+R()*.3),a+R(),R,8,.35);g.fill()}
  g.strokeStyle='rgba(240,236,225,.18)';g.lineWidth=.5;dbBlob(g,x,y,s*.9,s*.6,a,R,8,.3);g.stroke();break}
 case'redstain':{g.fillStyle=`rgba(${110+floor(R()*30)},50,32,${.13+R()*.09})`;for(let k=0;k<3;k++){dbBlob(g,x+(R()-.5)*s*.6,y+(R()-.5)*s*.4,s*(.5+R()*.5),s*(.3+R()*.3),a+R(),R,8,.35);g.fill()}break}
 case'burn':{/* scorched concrete: black core, brown-straw halo, crisp-ish rim */const gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,'rgba(6,5,4,.5)');gr.addColorStop(.45,'rgba(20,14,10,.32)');gr.addColorStop(.8,'rgba(70,45,25,.16)');gr.addColorStop(1,'rgba(90,65,35,0)');
  g.fillStyle=gr;dbBlob(g,x,y,s,s*(.7+R()*.3),a,R,10,.22);g.fill();g.strokeStyle='rgba(15,10,8,.2)';g.lineWidth=.5;dbBlob(g,x,y,s*.55,s*.4,a,R,8,.3);g.stroke();break}
 case'scorch':{/* a torch / spark scorch streak: elongated, darkest at the start */g.save();g.translate(x,y);g.rotate(a);const gr=g.createLinearGradient(-s,0,s,0);gr.addColorStop(0,'rgba(10,8,6,.45)');gr.addColorStop(.6,'rgba(50,30,18,.2)');gr.addColorStop(1,'rgba(80,50,25,0)');
  g.fillStyle=gr;dbBlob(g,0,0,s,s*.32,0,R,9,.25);g.fill();g.restore();break}
 case'crust':{/* a thin grey slag/lime crust worked into the floor */g.fillStyle=`rgba(150,146,138,${.1+R()*.08})`;dbBlob(g,x,y,s,s*(.5+R()*.4),a,R,10,.3);g.fill();g.strokeStyle='rgba(180,175,165,.14)';g.lineWidth=.5;dbBlob(g,x,y,s*.95,s*.55,a,R,10,.3);g.stroke();break}
 case'wring':{/* a dried water tide mark: pale mineral ring, darker damp inside */const ry=s*(.45+R()*.3);g.fillStyle='rgba(30,40,48,.12)';dbBlob(g,x,y,s*.9,ry*.9,a,dxRng(d.v),10,.15);g.fill();
  g.strokeStyle=`rgba(215,220,212,${.22+R()*.14})`;g.lineWidth=.6+R()*.6;g.setLineDash([s*(.3+R()*.8),s*(.05+R()*.25),s*(.2+R()*.5),s*(.04+R()*.15)]);dbBlob(g,x,y,s,ry,a,dxRng(d.v),10,.15);g.stroke();g.setLineDash([]);g.strokeStyle='rgba(200,206,198,.1)';g.lineWidth=1.6;dbBlob(g,x+.4,y+.3,s*1.02,ry*1.02,a,dxRng(d.v),10,.15);g.stroke();if(R()<.6){g.lineWidth=.4;g.strokeStyle='rgba(215,220,212,.12)';dbBlob(g,x,y,s*.7,ry*.7,a,R,9,.2);g.stroke()}break}
 case'rring':{/* rust ring left by a wet billet end / pipe / drum */g.strokeStyle=`rgba(${140+floor(R()*30)},${66+floor(R()*16)},30,${.28+R()*.14})`;g.lineWidth=.8+R();g.beginPath();const st=R()*TAU;g.ellipse(x,y,s*.6,s*.6*(.6+R()*.3),a,st,st+PI*(1.2+R()*.8));g.stroke();
  g.fillStyle='rgba(140,70,30,.08)';g.beginPath();g.ellipse(x,y,s*.55,s*.35,a,0,TAU);g.fill();break}
 case'wet':{g.fillStyle=`rgba(20,28,36,${.2+R()*.12})`;dbBlob(g,x,y,s,s*(.4+R()*.3),a,R,9,.3);g.fill();g.strokeStyle='rgba(140,170,190,.1)';g.lineWidth=.5;dbBlob(g,x,y,s*.95,s*.4,a,R,9,.3);g.stroke();break}
 }}
/* ---------- sites: where each process drops its debris ---------- */
/* cluster generators: spots around a centre (ring), along a line (belt, roll line), in a rect (bed) */
function dbSites(){const L=[],e=era(),fut=FUT(),Ec=E_();
 const site=(id,kind,on,cls,o)=>L.push(Object.assign({id,kind,on,cls,r:0,act:()=>0},o||{}));
 const ring=(x,y,r0,r1,n,rx,ry,w)=>{const o=[];for(let i=0;i<n;i++){const t=(i+.3+.4*Math.sin(i*2.1))/n*TAU,r=lerp(r0,r1,(i*.618)%1);o.push({x:x+Math.cos(t)*r,y:y+Math.sin(t)*r*(ry||1),rx:rx||22,ry:(rx||22)*.75,w:w==null?1-.5*(r-r0)/max(1,r1-r0):w})}return o};
 const line=(pts,step,off,rx,ry)=>{const o=[];for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],l=hyp(b[0]-a[0],b[1]-a[1]),n=max(1,Math.round(l/step)),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
   for(let k=0;k<n;k++){const t=(k+.5)/n;for(const sd of off)o.push({x:lerp(a[0],b[0],t)+nx*sd,y:lerp(a[1],b[1],t)+ny*sd,rx:rx||step*.55,ry:ry||10,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),w:1})}}return o};
 const rect=(x0,y0,x1,y1,nx,ny,rx,ry)=>{const o=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)o.push({x:lerp(x0,x1,(i+.5)/nx),y:lerp(y0,y1,(j+.5)/ny),rx:rx||(x1-x0)/nx*.6,ry:ry||(y1-y0)/ny*.6,w:1});return o};
 const spot=(x,y,rx,ry,w)=>[{x,y,rx,ry:ry||rx*.7,w:w==null?1:w}];
 if(!fut){
  /* scrap yard: bits, turnings and wire round each pile, more on the side the crane swings over */
  try{for(const s of SRC){if(!s.yard)continue;if(s.kind==='ore')site('ore_'+s.id,'ore',()=>s.open()&&!rjGone(),ring(s.x,s.y,96,150,6,26,.95));
   else{const d=POS.drop,l=hyp(d.x-s.x,d.y-s.y),cl=ring(s.x,s.y,92,150,7,28,1);/* bits dropped from the magnet on the way to the bucket */if(l<420)for(let k=1;k<4;k++){const f=k/4;cl.push({x:lerp(s.x,d.x,f)+(hsh(k+s.x)-.5)*30,y:lerp(s.y,d.y,f)+(hsh(k*3+s.y)-.5)*30,rx:24,ry:18,w:.5})}
   site('yard_'+s.id,'scrap',()=>s.open(),cl,{yard:s})}}}catch(_){}
  /* charging: scrap falls beside the box / bucket and on the way into the furnace */
  if(Ec.ch==='belt'&&typeof CS==='function'&&CS()){const y=CSG.y;site('cs','scrap',()=>true,line([[CSG.x0+20,y],[CSG.xs,y]],52,[-CSG.w/2-9,CSG.w/2+9],26,8),{r:.004,act:()=>clamp(S.chg/chgCap(),0,1)})}
  else if(Ec.ch!=='none'&&Ec.ch!=='plate'){const d=POS.drop;site('drop','scrap',()=>true,ring(d.x+30,d.y,40,90,6,24,.8),{drop:1})}
  /* the tap: spatter and burns round the ladle under the tap, a little at the slag door */
  site('tap','spatter',()=>e<8,ring(POS.tap.x,POS.tap.y,34,96,8,22,.9).concat(spot(POS.tap.x-46,POS.tap.y+6,20,14,.7)),{tap:1});
  if(slagOn()){site('slagdoor','slag',()=>slagOn(),ring(SLAGP.x,SLAGP.y,46,84,6,22,.7),{pot:1});site('slagyard','slag',()=>slagOn(),ring(POS.slagp.x,POS.slagp.y,62,104,6,26,.7),{yardSlag:1})}
  /* furnace surroundings: a little of everything (bits from charging, beads from the door) */
  site('furn','spatter',()=>e<8,ring(POS.F.x,POS.F.y,108,150,6,24,.9),{r:.0012,act:()=>F.state==='melt'||F.state==='refine'?1:0});
  /* the teeming pit: beads and splashes round the moulds, scale where the ingots are stripped */
  {const p=POS.pit;site('pit','spatter',()=>e<8,ring(p.x,p.y,128,160,9,24,.62),{pit:1})}
  /* continuous caster: torch / shear cut-off, wet scale sludge under the spray chamber, scale on the cooling bed */
  if(B_('strang')){const cx=CUTX(),n=nStr(),cl=[];for(let i=0;i<n;i++){cl.push({x:cx+10,y:SY(i)+4,rx:16,ry:8,w:1,lane:i,ang:0})}
   site('cut','torch',()=>B_('strang'),cl,{cut:1});
   site('spray','water',()=>B_('strang'),[{x:1610,y:TD.y0-12,rx:34,ry:10,w:1},{x:1610,y:TD.y1+14,rx:34,ry:12,w:1},{x:1560,y:TD.y1+26,rx:20,ry:12,w:.6}],{r:.0016,act:()=>CAST.flow?1:0});
   site('cbed','scale',()=>B_('strang'),line([[1648,680],[1648,1000],[1770,1000],[1770,680]],64,[10],22,7),{r:.0012,act:()=>CAST.flow?1:0})}
  if(B_('vv')){/* the reheat furnace's discharge + descaler: primary scale comes off in sheets */
   site('desc','scale',()=>B_('vv'),[{x:2292,y:560,rx:16,ry:14,w:1},{x:2292,y:640,rx:16,ry:14,w:1},{x:2290,y:600,rx:12,ry:30,w:.8}],{r:.004,act:()=>NODE.gjv.cur||NODE.vv.cur?1:0});
   const st=[];for(const[x,k]of STANDS){st.push({x:x+(hsh(x)-.5)*8,y:600+(k==='H'?-38:38),rx:16,ry:10,w:1,ang:0});st.push({x,y:600+(k==='H'?44:-44),rx:12,ry:8,w:.6,ang:0})}
   for(let x=2316;x<2636;x+=44)st.push({x,y:600+(hsh(x*.7)<.5?-18:18),rx:20,ry:7,w:.8,ang:0});site('mill','scale',()=>B_('vv'),st,{r:.003,act:()=>NODE.vv.cur?1:0});
   site('kb','scale',()=>B_('vv'),line([[2646,430],[2646,786],[2892,786],[2892,430]],58,[12],26,8),{r:.0012,act:()=>rate('o:vv')>.01?1:0})}
  if(B_('tc'))site('tc','water',()=>B_('tc'),[{x:2940,y:640,rx:26,ry:16,w:1},{x:3020,y:642,rx:30,ry:14,w:1},{x:3100,y:636,rx:24,ry:16,w:.8},{x:3010,y:560,rx:30,ry:12,w:.7},{x:3120,y:600,rx:16,ry:22,w:.6}],{r:.003,act:()=>NODE.tc.cur?1:0});
  if(B_('stel'))site('stel','scale',()=>B_('stel'),[{x:2650,y:176,rx:26,ry:9,w:1},{x:2650,y:124,rx:26,ry:9,w:.8},{x:2712,y:170,rx:22,ry:8,w:.7},{x:2900,y:196,rx:60,ry:8,w:.5}],{r:.0024,act:()=>NODE.stel.cur?1:0});
  /* supplies: lime carryback under the inclined belt and round the silos, coal/carbon round the silo and blow tank */
  if(lv('kalk')){const h5=e1Belt();site('lime','lime',()=>lv('kalk')>0,line(h5,58,[12,-12],24,9).concat(ring(984,112,18,40,4,18,.7)),{r:.003,act:()=>clamp(rate('s:kalk')/max(1e-6,supCap('kalk')*60),0,1)>.02?1:0})}
  if(lv('kull'))site('coal','coal',()=>lv('kull')>0,ring(700,100,34,52,4,18,.8).concat(ring(748,154,18,34,3,14,.8)),{r:.0024,act:()=>clamp(rate('s:kull')/max(1e-6,supCap('kull')*60),0,1)>.02?1:0});
  /* the ironworks: ore and coke at the skip, iron and slag spatter along the cast-house runners */
  if(!rjGone()){site('skip','ore',()=>!rjClosed()&&!rjGone(),ring(POS.skip.x,POS.skip.y-10,30,64,5,20,.8),{r:.003,act:()=>RJ.rate>.01?1:0});
   site('rjtap','spatter',()=>!rjClosed()&&!rjGone(),line([[-220,590],[-200,604],[-150,640],[-112,668]],36,[14,-14],18,9),{rjtap:1})}
  /* hydrogen DRI: pellets off the train tipping, round the pile, under the belt to the shaft */
  if(B_('h2')&&mbSt('dri')!=='gone'){const P_=P4G;site('pelyard','pellet',()=>B_('h2'),line([[-1600,P_.rail+24],[-1260,P_.rail+24]],60,[0],30,9).concat(ring(P_.pile.x,P_.pile.y,150,180,6,26,.64)),{r:.002,act:()=>DRI.pelIn>.01?1:0});
   site('pelbelt','pellet',()=>B_('h2'),line(P_.belt,50,[13,-13],22,8),{r:.002,act:()=>DRI.rate>.01?1:0})}
  if(B_('esf')&&mbSt('esf')!=='gone'){site('esftap','spatter',()=>B_('esf'),ring(ESFG.tapX,ESFG.cy,26,70,6,18,.8),{r:.003,act:()=>era()===7&&ESF.rate>.01?1:0});
   site('esfslag','slag',()=>B_('esf'),ring(ESFG.slag.x,ESFG.slag.y,26,70,6,20,.8),{r:.002,act:()=>era()===7&&ESF.rate>.01?1:0})}}
 return L}
/* the lime belt's path (SM era: via the box rack; later straight up to the roof's 5th hole) */
function e1Belt(){if(era()===1)return[[960,150],[548,150],[548,516]];const h=e5();return[[984,128],[h.x+4,h.y-4]]}
/* the flow arrows (5h) are guidance: keep the loose debris off them */
function dbOnFlow(x,y){const L=DBX.flow;if(!L)return false;for(let i=0;i<L.length;i+=4){const ax=L[i],ay=L[i+1],bx=L[i+2],by=L[i+3],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,k=clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1);
 if(hyp(ax+dx*k-x,ay+dy*k-y)<17)return true}return false}
/* ---------- build clusters + their decals (seeded per save) ---------- */
function dbBuild(){const keep=new Map();for(const c of DBX.cl)keep.set(c.key,[c.L,c.P]);const same=DBX.S0===S;DBX.S0=S;DBX.sites=dbSites();DBX.cl=[];DBX.tiles.clear();DBX.flow=[];try{for(const f of FLOW.paths)for(let i=1;i<f.p.length;i++)DBX.flow.push(f.p[i-1][0],f.p[i-1][1],f.p[i][0],f.p[i][1])}catch(_){}
 for(const s of DBX.sites){const rc=DBR[s.kind];s.cls.forEach((c,i)=>{c.site=s;c.layer=0;c.key=s.id+'#'+i;c.L=0;c.P=0;c.nl=0;c.ns=0;
  const area=c.rx*c.ry/(22*16),N=max(8,Math.round(rc.n*min(2.2,max(.5,area)))),M=max(1,Math.round(rc.m*min(2,max(.6,area))));c.N=N;c.M=M;c.dec=null;
  c.vw=.35+.65*drand(c.key+'w');/* this cluster's own degree: some spots stay tidy, some get filthy */
  const pad=12;c.bx0=c.x-c.rx*2-pad;c.bx1=c.x+c.rx*2+pad;c.by0=c.y-c.ry*2-pad;c.by1=c.y+c.ry*2+pad;
  DBX.cl.push(c);const T0=DBX.TS;for(let ty=floor(c.by0/T0);ty<=floor(c.by1/T0);ty++)for(let tx=floor(c.bx0/T0);tx<=floor(c.bx1/T0);tx++){const k=c.layer+','+tx+','+ty;let t=DBX.tiles.get(k);
   if(!t){t={k,layer:c.layer,x0:tx*T0,y0:ty*T0,cv:null,K:0,cls:[],full:true,pend:new Set(),drawn:new Map(),seen:0};DBX.tiles.set(k,t)}t.cls.push(c)}})}
 if(same)for(const c of DBX.cl){const k=keep.get(c.key);if(k){c.L=k[0];c.P=k[1]}}/* a rebuild (new plant, new layout) keeps what lies on the floor */
 else dbLoad()}
function dbDecals(c){if(c.dec)return c.dec;const rc=DBR[c.site.kind],R=dxRng(floor(drand(c.key)*4294967296)),pal=rc.pal||(c.site.kind==='pellet'?(era()>=6?'ore':'ore'):'scrap');
 const pick=list=>{let s=0;for(const q of list)s+=q[1];let u=R()*s;for(const q of list){u-=q[1];if(u<=0)return q}return list[0]};
 const cf=rc.cf==null?.6:rc.cf,sp=rc.sp||1.15,ang=c.ang||0,ca=Math.cos(ang),sa=Math.sin(ang);
 /* 2–4 sub-centres: where a lump fell and burst, where the belt drips most */
 const subs=[];const ns=2+floor(R()*3);for(let i=0;i<ns;i++)subs.push([(R()-.5)*c.rx*1.2,(R()-.5)*c.ry*1.2]);
 const mk=(list,n,stain)=>{const o=[];for(let i=0;i<n;i++){const q=pick(list);let u,v;
   let x,y,dn,tr=0;do{if(!stain&&R()<cf){const sc=subs[floor(R()*subs.length)];u=sc[0]+(R()+R()-1)*c.rx*.45;v=sc[1]+(R()+R()-1)*c.ry*.45}else{u=(R()+R()+R()-1.5)*c.rx*sp;v=(R()+R()+R()-1.5)*c.ry*sp}
    x=c.x+u*ca-v*sa;y=c.y+u*sa+v*ca;dn=hyp(u/c.rx,v/c.ry)}while(c.layer===0&&dbOnFlow(x,y)&&++tr<5);if(tr>=5)continue;
   o.push({t:q[0],x,y,s:lerp(q[2],q[3],Math.pow(R(),1.6)),a:R()*TAU,v:floor(R()*2147483647),p:pal,o:dn*(.55+R()*.9)})}
  /* piles grow outward: near the centre first */o.sort((a,b)=>a.o-b.o);return o};
 c.dec={l:mk(rc.L,c.N,false),s:mk(rc.S,c.M,true)};
 if(c.site.kind==='pellet'&&era()>=7)for(const d of c.dec.l)if(d.t==='pellet'&&drand(d.v)<.5)d.p='dri';
 return c.dec}
/* ---------- amounts ---------- */
/* (23.12, Ørjan: "it says clean, it does not look clean") the wash only looked at the dust. Spills count too: how dirty a hall is by the
   worst heap that shows in it (0 = nothing worth a wash; from about a third of a full heap it counts, .08 is the wash's limit) */
function dbZone(z){let m=0;for(const c of DBX.cl){if(c.nl<3&&c.ns<1||c.x<z.x0-40||c.x>z.x1+40||c.y<z.y0-40||c.y>z.y1+40)continue;m=max(m,c.L,c.P*.7)}return FUT()||m<.3?0:.08+m*.3}
/* everything swept away at once (new game; the preview's button) */
{const r0=grimeReset;grimeReset=function(){r0.apply(this,arguments);for(const c of DBX.cl)c.L=c.P=0;DBX.hot.length=0;DBX.force=1}}
const dbEraK=()=>FUT()?.04:.4+.6*dirt();
function dbDep(s,amt,x,y,R){if(!s||amt<=0)return;const k=amt*dbEraK()*(1-.18*lv('renh'));
 for(const c of s.cls){let w=c.w*c.vw;if(x!=null){const d=hyp(c.x-x,c.y-y);w*=Math.exp(-d/(R||60))}c.L=min(1,c.L+k*w*(.6+.8*Math.random()));c.P=min(1,c.P+k*w*(DBR[s.kind].ps||.22)*Math.random())}}
function dbCounts(){const fut=FUT(),cap=fut?.08:1;
 for(const c of DBX.cl){let on=false;try{on=c.site.on()}catch(_){}let nl=0,ns=0;
  if(on){const da=dirtAt(c.x,c.y),amb=da?da.dt*.45*c.vw:0,a=clamp(c.L+amb,0,1)*cap;nl=floor(c.N*Math.pow(a,.85));ns=floor(c.M*clamp(c.P+amb*.5,0,1)*cap+.15*(a>.3))}
  if(nl!==c.nl||ns!==c.ns){const grow=nl>=c.nl&&ns===c.ns;for(const t of dbTilesOf(c)){if(grow)t.pend.add(c);else t.full=true}c.nl=nl;c.ns=ns}}}
function dbTilesOf(c){if(c.tl)return c.tl;const o=[],T0=DBX.TS;for(let ty=floor(c.by0/T0);ty<=floor(c.by1/T0);ty++)for(let tx=floor(c.bx0/T0);tx<=floor(c.bx1/T0);tx++){const t=DBX.tiles.get(c.layer+','+tx+','+ty);if(t)o.push(t)}return c.tl=o}
/* ---------- events: watch the plant's state and drop debris where something happened ---------- */
function dbTick(dt){const pv=DBX.prev,by=id=>DBX.sites.find(s=>s.id===id);
 for(const s of DBX.sites){if(!s.r)continue;let a=0;try{a=s.on()?s.act():0}catch(_){}if(a>0)dbDep(s,s.r*a*dt)}
 /* tap: spatter while the stream runs (most round the ladle), a burst when the tap hole opens; a few fresh beads glow */
 if(F.state==='tapping'&&F.L){const s=by('tap');dbDep(s,.05*dt,F.L.x,F.L.y,70);if(Math.random()<dt*14)dbHot(F.L.x,F.L.y,60);
  if(pv.fs!=='tapping')dbDep(s,.06,F.L.x,F.L.y,90)}
 pv.fs=F.state;
 /* charging: a full box / bucket leaves bits and turnings where it was loaded */
 if(F.ch&&pv.ch!==F.ch){dbDep(by('drop'),.05);dbDep(by('furn'),.02)}pv.ch=F.ch;
 if(pv.chg!=null&&S.chg>pv.chg+.01)dbDep(by('drop'),.006*min(20,S.chg-pv.chg));pv.chg=S.chg;
 /* scrap yards: each lift and drop from the magnet sheds bits */
 for(const s of DBX.sites)if(s.yard){let t=0;try{t=yardT(s.yard)}catch(_){}const k='y'+s.id;if(pv[k]!=null&&Math.abs(t-pv[k])>.05)dbDep(s,.004*min(30,Math.abs(t-pv[k])));pv[k]=t}
 /* slag: pouring slag into the pot splashes, the truck tipping spills */
 if(pv.pot!=null){if(S.pot>pv.pot){dbDep(by('slagdoor'),.035*(S.pot-pv.pot));if(Math.random()<.5)dbHot(SLAGP.x,SLAGP.y,50)}else if(S.pot<pv.pot)dbDep(by('slagyard'),.05)}pv.pot=S.pot;
 /* teeming: beads round the moulds while pouring; stripping knocks off scale */
 if(PIT.state==='pour'){dbDep(by('pit'),.03*dt,POS.pit.x,POS.pit.y,120);if(Math.random()<dt*8)dbHot(POS.pit.x,POS.pit.y,90)}
 if(PIT.state==='strip'&&pv.pit!=='strip')dbDep(by('pit'),.02);pv.pit=PIT.state;
 /* strand cut-off: every cut leaves slag beads and oxide under the torch (a shear only a few flakes) */
 if(B_('strang')){const s=by('cut');for(const c of CAST.cut)if(!c._db){c._db=1;if(s){const cl=s.cls.find(q=>q.lane===c.lane);if(cl){const k=(lv('torch')?.05:.025)*dbEraK();cl.L=min(1,cl.L+k*(.6+.8*Math.random())*cl.vw);cl.P=min(1,cl.P+k*.3*Math.random())}
   if(lv('torch')&&Math.random()<.6)dbHot(CUTX()+10,SY(c.lane)+4,14)}}}
 /* blast furnace cast: iron and slag spatter along the runners */
 if(typeof RJ!=='undefined'&&RJ.tapping)dbDep(by('rjtap'),.02*dt)}
/* fresh hot beads: glow orange, then cool (the baked decal shows the cold bead) */
function dbHot(x,y,R){if(RM||DBX.hot.length>60)return;const a=Math.random()*TAU,r=R*Math.sqrt(Math.random());DBX.hot.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.8,t:T,s:.6+Math.random()*1.2})}
/* ---------- tiles ---------- */
const dbExt=d=>d.t==='splash'?d.s*3.6:d.t==='rod'||d.t==='wire'?d.s*.6:d.t==='turn'?d.s*1.3:d.t==='speck'||d.t==='powder'?d.s*1.3:d.s*1.2+1;
function dbBB(t,d){const r=dbExt(d)+1,b=t.bb;b[0]=min(b[0],d.x-r);b[1]=min(b[1],d.y-r);b[2]=max(b[2],d.x+r);b[3]=max(b[3],d.y+r)}
function dxBake(t,full){const K=DBX.K,W=Math.ceil(DBX.TS*K);if(!t.cv||t.cv.width!==W){t.cv=t.cv||document.createElement('canvas');t.cv.width=t.cv.height=W;full=true}
 const g=t.cv.getContext&&t.cv.getContext('2d');if(!g){t.full=false;t.pend.clear();return}t.K=K;g.setTransform(K,0,0,K,-t.x0*K,-t.y0*K);
 if(full){g.clearRect(t.x0,t.y0,DBX.TS,DBX.TS);t.drawn.clear();t.bb=[1e9,1e9,-1e9,-1e9];for(const c of t.cls){if(!c.nl&&!c.ns)continue;const D=dbDecals(c);for(let i=0;i<min(c.ns,D.s.length);i++){dbDraw(g,D.s[i]);dbBB(t,D.s[i])}}
  for(const c of t.cls){if(!c.nl)continue;const D=dbDecals(c);for(let i=0;i<min(c.nl,D.l.length);i++){dbDraw(g,D.l[i]);dbBB(t,D.l[i])}t.drawn.set(c,c.nl)}t.full=false}
 else for(const c of t.pend){const D=dbDecals(c),n0=t.drawn.get(c)||0;for(let i=n0;i<min(c.nl,D.l.length);i++){dbDraw(g,D.l[i]);dbBB(t,D.l[i])}t.drawn.set(c,c.nl)}
 t.pend.clear();t.any=t.cls.some(c=>c.nl||c.ns);
 /* hand the tile to the GPU once as an ImageBitmap (a plain canvas would be uploaded again on every blit) */
 t.ver=(t.ver||0)+1;if(t.any&&typeof createImageBitmap==='function'){const v=t.ver;try{createImageBitmap(t.cv).then(bm=>{if(t.ver!==v||!t.cv){bm.close&&bm.close();return}if(t.bm&&t.bm.close)t.bm.close();t.bm=bm;t.bmv=v}).catch(()=>{})}catch(_){}}}
function dbHot1(h,a){ctx.fillStyle=SK.heat(.95-a*.8);ctx.globalAlpha=1-a*a;ctx.beginPath();ctx.arc(h.x,h.y,h.s,0,TAU);ctx.fill();if(a<.4){ctx.globalAlpha=.25*(1-a/.4);ctx.beginPath();ctx.arc(h.x,h.y,h.s*3,0,TAU);ctx.fill()}}
function dbHotDraw(){for(const h of DBX.hot){const a=(T-h.t)/7;if(a<1&&a>=0&&inView(h.x,h.y,10))dbHot1(h,a)}ctx.globalAlpha=1}
function debrisDraw(){const hot=[];if(DBX.off)return;const t0=performance.now();
 if(DBX.S!==S||DBX.sig!==dbSig()){DBX.S=S;DBX.sig=dbSig();DBX.prev={};DBX.hot.length=0;dbBuild();DBX.perf.builds=(DBX.perf.builds||0)+1}
 const dt=DBX.lastT==null?0:clamp(T-DBX.lastT,0,.5);DBX.lastT=T;if(dt>0&&G.mode==='play')dbTick(dt);
 DBX.uT-=dt;if(DBX.uT<=0||DBX.force){DBX.uT=.3;DBX.force=0;dbCounts()}
 DBX.svT+=dt;if(DBX.svT>3){DBX.svT=0;dbSave()}
 /* bake resolution follows the zoom: sharp close up, light when the whole works is in view */
 const zd=zoom*dpr,want=[1,1.25,1.5,1.75,2,2.5,3].find(L=>L>=zd*.92)||3;if(want!==DBX.K&&(zoomCalm()||want>DBX.K*2||want<DBX.K/2)){DBX.K=want;for(const t of DBX.tiles.values())t.full=true}
 /* baked at about the screen's own scale: blit without filtering (crisper, and much cheaper on a software renderer) */
 DBX.sm=Math.abs(DBX.K/max(.01,zd)-1)>.2;
 /* zoomed far out the bits are below a pixel: leave the look to the floor layer (and save the many tile blits) */
 DBX.bud=performance.now()+1.2;if(zd>=.62)dbLayer(0);
 /* memory: at most DBX.CAP tile canvases; the ones seen longest ago give theirs back (rebaked from the seeds when needed) */
 if((DBX.gcT=(DBX.gcT||0)+dt)>2){DBX.gcT=0;const L=[...DBX.tiles.values()].filter(t=>t.cv);for(const t of L)if(T-t.seen>30)dbFree(t);
  const M=L.filter(t=>t.cv).sort((a,b)=>a.seen-b.seen);let by=0;for(const t of M)by+=t.cv.width*t.cv.height*4;for(const t of M){if(by<=DBX.CAP)break;if(t.seen>=T)continue;by-=t.cv.width*t.cv.height*4;dbFree(t)}}
 /* hot beads */
 if(DBX.hot.length){for(let i=DBX.hot.length-1;i>=0;i--){const h=DBX.hot[i],a=(T-h.t)/7;if(a>=1||a<0){DBX.hot.splice(i,1);continue}if(!inView(h.x,h.y,10))continue;if(GB.L){hot.push([h.x-8,h.y-8,h.x+8,h.y+8]);continue}dbHot1(h,a)}
  if(hot.length)gbLate(hot,dbHotDraw);ctx.globalAlpha=1}
 const ms=performance.now()-t0;DBX.perf.n++;DBX.perf.ms+=ms;DBX.perf.max=max(DBX.perf.max,ms)}
function dbFree(t){if(t.bm&&t.bm.close)t.bm.close();t.bm=null;t.cv=null;t.full=true;t.drawn.clear()}
function dbLayer(ly){const TS=DBX.TS,sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=!!DBX.sm;try{dbLayer2(ly,TS)}finally{ctx.imageSmoothingEnabled=sm}}
function dbLayer2(ly,TS){
 for(const t of DBX.tiles.values()){if(t.layer!==ly||t.x0+TS<VX0||t.x0>VX1||t.y0+TS<VY0||t.y0>VY1)continue;
  if(t.full||t.pend.size){if(!t.cv&&!t.cls.some(c=>c.nl||c.ns)){t.full=false;t.pend.clear();t.any=false;continue}
   if(performance.now()<DBX.bud||!t.cv){const b0=performance.now();dxBake(t,t.full);DBX.perf.bakes++;DBX.perf.bakeMs+=performance.now()-b0}}
  if(t.cv&&t.any){t.seen=T;const src=t.bm&&t.bmv===t.ver?t.bm:t.cv,b=t.bb,x0=max(t.x0,floor(b[0])),y0=max(t.y0,floor(b[1])),x1=min(t.x0+TS,Math.ceil(b[2])),y1=min(t.y0+TS,Math.ceil(b[3])),k=src.width/TS;
   /* only the part of the tile that has something on it */if(x1>x0&&y1>y0)if(GB.L)gbPut(src,t.ver,0,DBX.sm?1:0,(x0-t.x0)*k,(y0-t.y0)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0);else try{ctx.drawImage(src,(x0-t.x0)*k,(y0-t.y0)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0)}catch(_){}}}}
const dbSig=()=>{let s=era()+'|'+FLOW.key+'|'+E_().ch+'|'+(B_('strang')?nStr()+':'+CUTX():'')+'|'+(lv('kalk')>0)+(lv('kull')>0)+'|'+['vv','tc','stel','h2','esf'].map(k=>B_(k)?1:0).join('');try{s+='|'+SRC.filter(q=>q.yard).map(q=>q.id+q.x+','+q.y).join(';')}catch(_){}return s};
/* ---------- the sweeper picks the loose debris up; burns and rings fade only partly ---------- */
CLEANCB.push((x,y,R)=>{for(const c of DBX.cl){if(hyp(c.x-x,c.y-y)>R+max(c.rx,c.ry))continue;c.L*=.06;c.P*=.8}DBX.force=1});
/* ---------- save: two base-36 digits per cluster (loose, stains) in S.dbr, rebuilt from the seed on load ---------- */
function dbSave(){if(!S||!DBX.cl.length)return;const o={};for(const c of DBX.cl){const id=c.site.id;o[id]=(o[id]||'')+Math.round(c.L*35).toString(36)+Math.round(c.P*35).toString(36)}
 S.dbr=Object.keys(o).map(k=>k+'='+o[k]).join(',')}
function dbLoad(){const v=S&&S.dbr;if(typeof v!=='string')return;const m={};for(const p of v.split(',')){const i=p.indexOf('=');if(i>0)m[p.slice(0,i)]=p.slice(i+1)}
 for(const st of DBX.sites){const q=m[st.id];if(!q)continue;st.cls.forEach((c,k)=>{if(q.length>=k*2+2){c.L=parseInt(q[k*2],36)/35||0;c.P=parseInt(q[k*2+1],36)/35||0}})}}
/* test / debug helpers */
window.__debris={DBX,dbDep,dbCounts,draw:()=>debrisDraw(),tick:dt=>dbTick(dt),sig:()=>dbSig(),perf:()=>{const p=DBX.perf,o={frames:p.n,avgMs:+(p.ms/max(1,p.n)).toFixed(3),maxMs:+p.max.toFixed(2),bakes:p.bakes,bakeMs:+p.bakeMs.toFixed(1),tiles:DBX.tiles.size,canvases:[...DBX.tiles.values()].filter(t=>t.cv).length,
  mb:+([...DBX.tiles.values()].reduce((a,t)=>a+(t.cv?t.cv.width*t.cv.height*4:0),0)/1048576).toFixed(2),clusters:DBX.cl.length,builds:p.builds|0};p.builds=0;p.n=0;p.ms=0;p.max=0;p.bakes=0;p.bakeMs=0;return o},
 /* run every site as if busy for sec seconds (events as an average rate) */
 sim:sec=>{for(let t=0;t<sec;t++)for(const s of DBX.sites){let on=false;try{on=s.on()}catch(_){}if(!on)continue;dbDep(s,s.r||(s.tap?.004:s.pit?.003:s.cut?.004:s.rjtap?.003:s.pot?.002:s.yardSlag?.0015:.0025))}DBX.force=1},
 sites:()=>DBX.sites.map(s=>({id:s.id,kind:s.kind,n:s.cls.length,on:(()=>{try{return s.on()}catch(_){return'err'}})(),L:+(s.cls.reduce((a,c)=>a+c.L,0)/s.cls.length).toFixed(3),vis:s.cls.reduce((a,c)=>a+c.nl,0)}))};
