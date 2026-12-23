/* ======================= 5p_move – everything that moves goods, in the look of the Moon and Mars (all eras) =======================
   Lorries, feeder truck, trains (steam → maglev), ore train, ship and quay, sweeper, drones, overhead cranes with their runways.
   See 5p_look.js for the style. Visual only: every place, footprint, load point and moment is the one of 5m_vehicles / 5m_cranes / 5e / 5f.
   HOW: · bodies are baked once (mvS, a picture in local coordinates); live are only wheels, lamps, steam, cargo pieces and ropes.
        · mvSt() = style: 0 steam age, 1 mid-century, 2 modern, 3 electric, 4 future.  dirt: vWear (5m) steps × vGrime over the bake.
        · vehicles stand on the floor with their FRONT edge where the old top view had its lower edge and rise up the screen from there.
        · CRANES: the bridge is MVH screen units up. Runway (rail on columns), bridge and shadow are put in the queue early in the frame
          (mvCranesEarly, called from drawSweeper – the first thing drawn on the floor): the runway stands among the people, the bridge
          comes over them but UNDER a carried ladle; hook gear, load and trolley come last (LK.crnDraw), so nothing hides the goods. */
const mvSt=()=>FUT()?4:vSty(),mvS=(key,x0,y0,x1,y1,fn)=>lkCache('mv'+key,x1-x0,y1-y0,-x0,-y0,fn);
const mvR=(q,x,y,w,h,r,c)=>{q.fillStyle=c;lkRR(q,x,y,w,h,r);q.fill()},mvC=(q,x,y,r,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,TAU);q.fill()};
const mvVG=(q,y0,y1,...c)=>{const k=q.createLinearGradient(0,y0,0,y1);c.forEach((a,i)=>k.addColorStop(i/(c.length-1),a));return k};
/* a cylinder lying along x (boiler, drum, tank) */
function mvTube(q,x,y,w,r,col,rr_){q.fillStyle=mvVG(q,y-r,y+r,lkL(col,.16),lkL(col,.5),lkL(col,.08),lkL(col,-.2),lkL(col,-.6));lkRR(q,x,y-r,w,2*r,rr_==null?2:rr_);q.fill()}
/* a wheel seen from the side; st 0 = spoked iron */
function mvWheel(q,x,y,r,st,col){if(st===0){mvC(q,x,y,r,'#1d1613');mvC(q,x,y,r*.82,col||'#8e3322');mvC(q,x,y,r*.68,'#2a1c17');mvC(q,x,y,r*.24,'#d9b46a')}
 else{mvC(q,x,y,r,'#15171b');q.strokeStyle='rgba(255,255,255,.22)';q.lineWidth=1;q.beginPath();q.arc(x,y,r-.8,PI*.95,PI*1.6);q.stroke();mvC(q,x,y,r*.6,col||'#aab1b9');mvC(q,x-r*.1,y-r*.1,r*.46,lkL(col||'#aab1b9',.25));mvC(q,x,y,r*.2,'#4a5058')}}
/* what turns on it (live) */
function mvTurn(x,y,r,ph,st,col){g.strokeStyle=col||(st===0?'#c05a3e':'rgba(40,46,54,.8)');g.lineWidth=st===0?1.5:1.3;const n=st===0?4:3,k=st===0?.78:.5;g.beginPath();for(let i=0;i<n;i++){const a=ph/r+i*PI/n,c=Math.cos(a)*r*k,s=Math.sin(a)*r*k;g.moveTo(x-c,y-s);g.lineTo(x+c,y+s)}g.stroke()}
function mvUnder(q,x,y,w,h){q.fillStyle='rgba(8,6,8,.42)';lkRR(q,x,y,w,h,min(h/2,8));q.fill()}
const mvHaz=(q,x,y,w,h)=>SK.hazardBar(q,x,y,w,h);
function mvDirt(q,x0,y0,w,h,A,key,o){if(A>0)vGrime(q,x0,y0,w,h,A*.8,vSeed(key),Object.assign({rust:.7},o||{}))}

/* =================================== CARGO =================================== */
/* a tied bundle of bars / a billet / long bars on a wagon: each piece with round ends and light on top */
const mvBundle=()=>mvS('bundle',-2,-10,56,8,q=>{const c=lkL(C.rebar,.04);q.fillStyle='rgba(0,0,0,.35)';lkRR(q,0,1,54,6,3);q.fill();for(const[y,n]of[[2.6,0],[-.6,1],[-3.8,2],[-6.2,3]]){const i=n>1?2.5:n?1:0;q.fillStyle=mvVG(q,y-2,y+2.4,lkL(c,.42),c,lkL(c,-.5));lkRR(q,i,y-2,52-2*i,4.2,2);q.fill();mvC(q,51-i,y,1.7,lkL(c,.5))}
 for(const x of[10,26,42]){q.fillStyle='#eef1f4';lkRR(q,x-1.4,-8.4,2.8,12.8,1.2);q.fill();q.fillStyle='rgba(40,46,54,.35)';q.fillRect(x+.6,-7,.8,11)}});
const mvBillet=()=>mvS('billet',-1,-8,30,7,q=>{q.fillStyle='rgba(0,0,0,.35)';q.fillRect(1,3,28,3);q.fillStyle=mvVG(q,-1,5,'#6d757f','#3d434b');lkRR(q,0,-1.4,28,6,1);q.fill();q.fillStyle=mvVG(q,-6.4,-1,'#b7bfc8','#89929c');lkRR(q,0,-6,28,5,1);q.fill();q.fillStyle='rgba(255,255,255,.55)';q.fillRect(1,-6,26,.9);q.fillStyle='#d98a4a';q.fillRect(24.6,-1,2,5)});
const mvBars=(L,id)=>mvS('bars'+id,-1,-6,L+2,5,q=>{const c=lkL(C.rebar,.04);q.fillStyle='rgba(0,0,0,.3)';lkRR(q,0,0,L,4,2);q.fill();for(const y of[1,-2.4]){q.fillStyle=mvVG(q,y-1.9,y+2,lkL(c,.42),c,lkL(c,-.5));lkRR(q,0,y-1.9,L,3.9,1.9);q.fill()}for(const f of[.2,.5,.8]){q.fillStyle='#eef1f4';lkRR(q,f*L-1.3,-4.6,2.6,8,1);q.fill()}});

/* =================================== LORRIES =================================== */
const MVTC=['#476a4c','#4d7d57','#2f77c4','#e9eef2','#f2f5f8'],MVDK=14;/* how far the deck lies above its old flat place */
const mvAx=s=>s===0?[-108,48,122]:s===1?[-122,-98,46,128]:[-126,-102,42,s===4?116:112];
/* side view along x, nose at +x (L = TRK_H of 5m) */
function mvLorryH(q,s,A){const{b0,b1,bw,c0,c1,cw}=TRK_H,len=b1-b0,cl=c1-c0,col=MVTC[s],rw=s===0?11:9.5,fut=s===4,yw=bw-rw+2;
 mvUnder(q,b0+4,bw-12,c1-b0-6,15);lkBox(q,b0+10,-bw+10,c1-b0-20,2*bw-20,8,fut?'#8794a1':'#2b2e33',{z:9,r:2});
 if(s===3||s===4){/* battery box between the axles */lkBox(q,-74,bw-22,90,20,11,fut?'#dfe6ec':'#46525e',{z:5,r:3});q.fillStyle=fut?FPAL.c:'#35e0cf';q.fillRect(-68,bw-6.6,78,1.8)}
 else if(s===2)mvTube(q,-60,bw-7,46,5.5,'#a9b1ba',5);else if(s===1)lkBox(q,-50,bw-14,40,12,9,'#3b4046',{z:5,r:2});
 for(const x of mvAx(s))mvWheel(q,x,yw,rw,s,fut?'#dfe6ec':s===3?'#cdd5dc':undefined);
 /* deck */const dc=s===0?'#7a5a3c':s===1?'#6f6353':fut?'#c9d4dd':'#6d757f';
 lkBox(q,b0,-bw,len,2*bw,7,dc,{z:16,r:3,front:s===0?'#5c402a':s===1?'#4a5057':fut?'#eef2f5':'#454c54'});
 {const y0=-bw-MVDK+2,h=2*bw-5;q.save();lkRR(q,b0+2,y0,len-4,h,2);q.clip();if(s<2){for(let i=0;i<10;i++){q.fillStyle=i%2?'rgba(255,220,170,.07)':'rgba(0,0,0,.1)';q.fillRect(b0,y0+i*7,len,7);q.fillStyle='rgba(20,10,4,.4)';q.fillRect(b0,y0+i*7,len,.9);q.fillRect(b0+40+hsh(i*3)*150,y0+i*7,.9,7)}}
  else{for(let x=b0+8;x<b1;x+=9){q.fillStyle='rgba(255,255,255,.12)';q.fillRect(x,y0,1.4,h);q.fillStyle='rgba(0,0,0,.14)';q.fillRect(x+1.4,y0,1.2,h)}}q.restore()}
 if(s<2)for(let x=b0+8;x<b1-6;x+=s===0?32:38){lkBox(q,x,bw-3,4,3,s===0?12:9,s===0?'#3a2b20':'#34383e',{z:18,r:1})}
 else{q.fillStyle=fut?FPAL.t:'#f0b429';for(let x=b0+12;x<b1-8;x+=26)q.fillRect(x,bw-MVDK+1.6,9,2.2);if(!fut){q.fillStyle='#d9442f';q.fillRect(b0+.6,bw-MVDK+1.2,4,3)}}
 /* headboard */lkBox(q,b1-7,-bw+1,6,2*bw-2,s===0?16:20,s===0?'#5c402a':fut?'#ffffff':s===3?'#59646f':'#434950',{z:22,r:2});
 /* cab */if(s===0){lkBox(q,c0,-cw,cl,2*cw,24,col,{z:9,r:4});q.fillStyle='#d9b46a';q.fillRect(c0+3,cw-19,cl-6,1.4);q.fillRect(c0+3,cw-9,cl-6,1.4);
   for(const[x,y]of[[c0+2,-cw+3],[c1-7,-cw+3]]){q.fillStyle='#4a3524';q.fillRect(x,y-59*OK,3,28)}
   lkCyl(q,c1-17,4,12,38,'#3b3735',{z:30,bands:[[4,3,'#c9a24a'],[30,3,'#c9a24a']],top:'#55504c'});
   for(const x of[c0+2,c1-7]){q.fillStyle='#5e4530';q.fillRect(x,cw-4-59*OK,3.4,24)}
   lkBox(q,c0-3,-cw-1,cl+4,2*cw+2,4,'#cdbd97',{z:60,r:5});q.strokeStyle='rgba(70,50,24,.3)';q.lineWidth=1;q.beginPath();for(let x=c0+4;x<c1-2;x+=8){q.moveTo(x,-cw-37);q.lineTo(x,cw-39)}q.stroke();/* the chimney comes through the canopy */mvC(q,c1-17,2-64*OK,6.4,'#8f7d55');lkCone(q,c1-17,2,4.6,4,34,'#2b2826',{z:66,bands:[[29,5,'#c9a24a',1.6]],open:'#0c0a09'});
   lkBallT(q,c1-1,cw-12,14,3.4,'#f0cf7a')}
 else if(s===1){lkBox(q,c0+24,-cw+8,cl-25,2*cw-14,24,col,{z:13,r:7});q.fillStyle='rgba(10,24,14,.35)';for(let i=0;i<5;i++)q.fillRect(c0+30+i*3.6,cw-20,1.6,8);
   /* wing over the front wheel */q.fillStyle=lkSide(q,128,17,lkL(col,-.22));q.beginPath();q.moveTo(111,cw-3);q.quadraticCurveTo(113,cw-17,128,cw-17);q.quadraticCurveTo(144,cw-17,146,cw-3);q.closePath();q.fill();mvWheel(q,128,yw,rw,1);
   lkBox(q,c0,-cw+1,27,2*cw-2,46,col,{z:12,r:7});lkWin(q,c0+5,cw-33,16,11,0);q.strokeStyle='rgba(10,24,14,.4)';q.lineWidth=1;lkRR(q,c0+3,cw-35,20,27,3);q.stroke();q.fillStyle='#dfe4e8';q.fillRect(c0+5,cw-18,5,1.6);
   q.fillStyle='rgba(255,255,255,.6)';q.fillRect(c0+2,cw-19.6,22,1.2);lkBox(q,c1-2,-cw+4,4,2*cw-6,6,'#d5dadf',{z:9,r:1.5});lkBallT(q,c1-3,cw-10,16,4,'#fff0b8')}
 else{const H=fut?50:54;lkBox(q,c0,-cw,cl,2*cw,H,col,{z:9,r:fut?12:7});const yf=cw-(9+H)*OK;
   if(!fut){/* wind deflector */lkBox(q,c0+3,-cw+7,cl-22,2*cw-14,9,lkL(col,.1),{z:9+H,r:6})}
   else{lkRR(q,c0+6,yf-44,cl-20,34,8);q.fillStyle=mvVG(q,yf-44,yf-8,'#36566b','#16232e');q.fill();q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(c0+12,yf-42);q.lineTo(c0+20,yf-42);q.lineTo(c0+13,yf-12);q.lineTo(c0+8,yf-12);q.fill()}
   if(fut){/* a glass nose, no driver */q.fillStyle='#22303c';q.beginPath();q.moveTo(c0+16,yf+5);q.lineTo(c1-1,yf+5);q.lineTo(c1-.6,yf+18);q.lineTo(c0+22,yf+18);q.closePath();q.fill();q.fillStyle='rgba(127,240,255,.55)';q.fillRect(c0+24,yf+15,cl-28,1.6);q.fillStyle=FPAL.t;q.fillRect(c0+2,cw-10,cl-4,2.4)}
   else{lkWin(q,c0+26,yf+5,20,11,0);q.strokeStyle='rgba(8,18,34,.35)';q.lineWidth=1;lkRR(q,c0+23,yf+3,26,27,3);q.stroke();q.fillStyle='rgba(8,18,34,.45)';q.fillRect(c0+25.5,yf+20,5,1.6);
    lkBox(q,c1-9,cw-1,4,3,13,'#23272c',{z:38,r:1.5});q.fillStyle=s===3?'#2ec4a6':'#ffffff';q.beginPath();q.moveTo(c0+1,yf+21);q.lineTo(c0+21,yf+16);q.lineTo(c0+21,yf+20);q.lineTo(c0+1,yf+26);q.closePath();q.fill();
    q.fillStyle='#2a2e34';lkRR(q,105,cw-15,28,13,6);q.fill();mvWheel(q,112,yw,rw,s,s===3?'#cdd5dc':undefined)}
   if(fut)mvWheel(q,116,yw,rw,4,'#dfe6ec');lkBox(q,c1-2,-cw+4,4,2*cw-7,7,fut?'#dfe6ec':'#2c3036',{z:7,r:2});
   if(s===2){lkCyl(q,c0-5,cw-8,3,52,'#c3cad1',{z:20,open:'#1a1a1a'})}
   lkBox(q,c0+16,-7,12,8,4,'#30343a',{z:(fut?9:18)+H,r:2})}
 mvDirt(q,b0-4,-110,c1-b0+10,150,s===4?0:A,'trkh',{rust:s<2?1:.4,soot:s===0?[[c1-17,-40,16]]:[],film:[[b0,-bw-MVDK,len,2*bw]]})}
/* the same lorry seen from the front (nose towards the viewer, +y): L = TRK_V */
function mvLorryV(q,s,A){const{b0,b1,bw,c0,c1,cw}=TRK_V,len=b1-b0,cl=c1-c0,col=MVTC[s],fut=s===4;
 mvUnder(q,-bw+2,b0+16,2*bw-4,c1-b0-14);for(const y of s===0?[-84,44]:[-90,-64,42])for(const u of[-1,1]){mvR(q,u*(bw-1)-4,y-11,8,22,3,'#141619');q.fillStyle='rgba(255,255,255,.12)';q.fillRect(u*(bw-1)-3,y-10,6,1.4);if(s===0)mvR(q,u*(bw+1)-1.5,y-9,3,18,1.5,'#8e3322')}
 const dc=s===0?'#7a5a3c':s===1?'#6f6353':fut?'#c9d4dd':'#6d757f';lkBox(q,-bw,b0,2*bw,len,7,dc,{z:16,r:3,front:'#3c4249'});
 {const y0=b0-MVDK+2,x0=-bw+3,w=2*bw-6;q.save();lkRR(q,x0,y0,w,len-4,2);q.clip();if(s<2)for(let i=0;i<11;i++){q.fillStyle=i%2?'rgba(255,220,170,.07)':'rgba(0,0,0,.1)';q.fillRect(x0+i*7,y0,7,len);q.fillStyle='rgba(20,10,4,.4)';q.fillRect(x0+i*7,y0,.9,len);q.fillRect(x0+i*7,y0+20+hsh(i*3)*120,7,.9)}
  else for(let y=y0+5;y<y0+len;y+=9){q.fillStyle='rgba(255,255,255,.12)';q.fillRect(x0,y,w,1.4);q.fillStyle='rgba(0,0,0,.14)';q.fillRect(x0,y+1.4,w,1.2)}q.restore();
  /* side boards: the left inner face is in shade, the right one lit */const bc=s===0?'#6a4a31':s===1?'#4a5057':fut?'#f2f5f8':'#4c535b';for(const u of[-1,1]){q.fillStyle=u<0?lkL(bc,.22):lkL(bc,-.12);lkRR(q,u<0?-bw:bw-4,b0-MVDK-5,4,len+2,1.6);q.fill();q.fillStyle='rgba(255,255,255,.35)';q.fillRect(u<0?-bw:bw-4,b0-MVDK-4,1,len);q.fillStyle='rgba(0,0,0,.22)';if(u<0)q.fillRect(-bw+4,b0-MVDK,3,len)}
  if(!fut)for(let y=b0+4;y<b1-8;y+=26)for(const u of[-1,1]){mvR(q,u*(bw-2)-2.4,y-MVDK-9,4.8,9,1.2,s===0?'#33261c':s===1?'#30343a':'#e9ab22')}}
 /* tail: the board nearest the ring */lkBox(q,-bw,b0,2*bw,3,8,s===0?'#6a4a31':fut?'#ffffff':'#59616a',{z:22,r:1.5});
 const pl=(z,h)=>c1-(z+h)*OK;
 if(s===0){lkBox(q,-cw,c0,2*cw,cl,24,col,{z:9,r:5});q.fillStyle='#d9b46a';q.fillRect(-cw+4,pl(9,20),2*cw-8,1.5);q.fillRect(-cw+4,pl(9,5),2*cw-8,1.5);for(const u of[-1,1]){q.fillStyle='#4a3524';q.fillRect(u*(cw-4)-1.6,c0+2-60*OK,3.2,24)}
  lkCyl(q,0,c0+22,14,38,'#3b3735',{z:30,bands:[[4,3,'#c9a24a'],[30,3,'#c9a24a']],top:'#55504c'});mvC(q,0,c0+22-48*OK+4,5,'#c9a24a');mvC(q,0,c0+22-48*OK+4,3.8,'#f3efe2');q.strokeStyle='#b03020';q.lineWidth=1;q.beginPath();q.moveTo(0,c0+22-48*OK+4);q.lineTo(2,c0+22-48*OK+1.6);q.stroke();
  for(const u of[-1,1]){q.fillStyle='#5e4530';q.fillRect(u*(cw-4)-1.8,c1-6-60*OK,3.6,25)}
  lkBox(q,-cw-1,c0-2,2*cw+2,cl-2,4,'#cdbd97',{z:60,r:5});q.strokeStyle='rgba(70,50,24,.3)';q.lineWidth=1;q.beginPath();for(let x=-cw+7;x<cw;x+=9){q.moveTo(x,c0-40);q.lineTo(x,c1-46)}q.stroke();mvC(q,0,c0+20-64*OK,7,'#8f7d55');lkCone(q,0,c0+20,5,4.4,36,'#2b2826',{z:66,bands:[[31,5,'#c9a24a',1.6]],open:'#0c0a09'});
  for(const u of[-1,1]){mvR(q,u*24-5,c1-7,10,13,3,'#1d1613');mvR(q,u*24-5,c1-7,3,13,1.5,'#8e3322');mvC(q,u*(cw-6),pl(9,12),4.2,'#c9a24a');mvC(q,u*(cw-6),pl(9,12),3,'#fff2c4')}}
 else if(s===1){for(const u of[-1,1])mvR(q,u*27-6,c1-10,12,14,3,'#141619');lkBox(q,-cw+2,c0,2*cw-4,24,46,col,{z:12,r:8});{const y=c0+24-55*OK;for(const u of[-1,1])lkWin(q,u<0?-26:2,y,24,12,0)}
  for(const u of[-1,1]){q.fillStyle=lkSide(q,u*27,12,lkL(col,-.18));q.beginPath();q.moveTo(u*27-12,c1-3);q.quadraticCurveTo(u*27-12,c1-22,u*27,c1-22);q.quadraticCurveTo(u*27+12,c1-22,u*27+12,c1-3);q.closePath();q.fill()}
  lkBox(q,-18,c0+20,36,cl-20,26,col,{z:12,r:8});mvR(q,-12,pl(12,22),24,14,4,'#d5dadf');q.fillStyle='#3a4046';for(let i=0;i<7;i++)q.fillRect(-10+i*3,pl(12,20),1.6,11);
  for(const u of[-1,1]){mvC(q,u*27,c1-14,5,'#dfe4e8');mvC(q,u*27,c1-14,3.8,'#fff2c4')}lkBox(q,-cw+1,c1-3,2*cw-2,5,6,'#d5dadf',{z:7,r:2})}
 else{const H=fut?50:56,yf=pl(9,H);for(const u of[-1,1])mvR(q,u*27-6,c1-8,12,13,3,'#141619');lkBox(q,-cw,c0,2*cw,cl,H,col,{z:9,r:fut?14:8});
  if(fut){lkRR(q,-cw+7,yf-40,2*cw-14,32,9);q.fillStyle=mvVG(q,yf-40,yf-8,'#36566b','#16232e');q.fill();q.fillStyle='rgba(255,255,255,.3)';q.beginPath();q.moveTo(-20,yf-39);q.lineTo(-10,yf-39);q.lineTo(-18,yf-9);q.lineTo(-26,yf-9);q.fill();mvR(q,-cw+5,yf+4,2*cw-10,14,6,'#1c2933');q.fillStyle='rgba(255,255,255,.22)';q.beginPath();q.moveTo(-22,yf+4);q.lineTo(-10,yf+4);q.lineTo(-17,yf+18);q.lineTo(-28,yf+18);q.fill();q.fillStyle=FPAL.t;q.fillRect(-cw+3,yf+22,2*cw-6,2.2)}
  else{/* roof fairing, windscreen, grille, bumper */lkBox(q,-cw+7,c0+3,2*cw-14,24,9,lkL(col,.1),{z:9+H,r:8});mvR(q,-cw+3,yf+3.4,2*cw-6,14,4,'#1b232b');q.fillStyle=mvVG(q,yf+4,yf+17,'#8fb7d2','#38556a');lkRR(q,-cw+5,yf+4.6,2*cw-10,11.6,3);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.beginPath();q.moveTo(-22,yf+4.6);q.lineTo(-13,yf+4.6);q.lineTo(-19,yf+16);q.lineTo(-28,yf+16);q.fill();q.fillStyle='#20262c';q.fillRect(-1,yf+4.6,1.6,11.6);
   if(s===2){mvR(q,-17,yf+19.4,34,8,2,'#20262d');q.fillStyle='#8d99a5';for(let i=0;i<3;i++)q.fillRect(-15,yf+21+i*2.4,30,1)}else{q.fillStyle='#2ec4a6';lkRR(q,-20,yf+22,40,2.6,1.3);q.fill()}for(const u of[-1,1]){q.strokeStyle='#23272c';q.lineWidth=2;q.beginPath();q.moveTo(u*(cw-1),yf+3);q.lineTo(u*(cw+3.4),yf+5);q.stroke();mvR(q,u*(cw+3.4)-2.2,yf+4,4.4,12,1.6,'#23272c')}q.fillStyle='#ffb84a';for(let i=-2;i<3;i++)q.fillRect(i*13-2,yf-.6,4,1.6)}
  lkBox(q,-cw,c1-4,2*cw,6,8,fut?'#dfe6ec':'#30353b',{z:6,r:3});for(const u of[-1,1]){mvR(q,u*28-7,c1-13.6,14,5.4,2.4,'#fff6d8')}}
 mvDirt(q,-bw-6,b0-22,2*bw+12,c1-b0+24,s===4?0:A,'trkv',{rust:s<2?1:.4,film:[[-bw,b0-MVDK,2*bw,len]]})}
/* what lies on it: the whole load on the way out, only what was left over on the way back (it came back full and emptied when it stopped) */
const mvCargo=v=>v.drive>0&&v.drive<1.5?v.cap:v.load;
const mvTrkH=(id,m)=>{const s=mvSt(),A=vWear('trk'+id);return mvS('lh'+s+'|'+A+id,-160,-112,160,44,q=>mvLorryH(q,s,A))},mvTrkV=()=>{const s=mvSt(),A=vWear('trkv');return mvS('lv'+s+'|'+A,-50,-134,50,116,q=>mvLorryV(q,s,A))};
/* live on the side view: wheels, lamps, beacon, exhaust; n = bundles on the deck */
function mvLiveH(s,ph,st,n){const yw=TRK_H.bw-(s===0?11:9.5)+2;for(const x of mvAx(s))mvTurn(x,yw,s===0?11:9.5,ph,s);const b=mvBundle();for(let i=0;i<n;i++)lkPut(b,-140+(i%4)*56,-26+floor(i/4)*20-MVDK);
 const t=RM?0:T,bl=RM||t*2.6%1<.5;vLamp(TRK_H.b0+1,TRK_H.bw-MVDK+3,1.9,'#ff3b30',st.tail||st.brake,st.brake?1:.5);if(st.head){vLamp(TRK_H.c1,s===0?18:s===1?22:20,2.2,s===4?'#dff8ff':'#fff3c8',1,1.3);laLit(TRK_H.c1+36,30,46,16,s===4?'#bff4ff':'#ffe6a8',.5)}if(st.ind)vLamp(TRK_H.c0+3,TRK_H.cw-9,1.5,'#ffa020',bl,1);
 if(s>=2){const on=st.beacon&&(RM||Math.sin(t*9)>0),z=s===4?63:76;vLamp(TRK_H.c0+22,-6-z*OK-1,2.4,s===4?FPAL.c:'#ffb020',on,1.4)}
 if(s===0)vPuffs(TRK_H.c1-17,2-101*OK,'#dedbd4',4,2.6,44,5,15,.55,st.mv?-22:8);else if(s===2&&st.mv)vPuffs(TRK_H.c0-5,TRK_H.cw-8-73*OK,'#8e8a84',3,1.2,24,3,9,.35,-14)}
LK.drawTruckH=(cx,cy,v)=>{const s=mvSt(),o=v.off;if(o<500)dpB(cx-148+o,cy-30,290,66,42);if(s===4)fdChargeBay(cx-146,cy-48,306,96,false);
 lkTall(cy+36,[cx-150+o,cy-74,cx+150+o,cy+38],()=>{g.save();g.beginPath();g.rect(cx-160,cy-140,WW,220);g.clip();g.translate(cx+o,cy);g.globalAlpha*=1-clamp(o/700,0,.9);lkPut(mvTrkH('h'),0,0);mvLiveH(s,o,truckState(v),mvCargo(v));g.restore()})};
LK.drawTruckV=(cx,cy,v)=>{const s=mvSt(),o=v.off,st=truckState(v);if(o<400)dpB(cx-37,cy-106+o,74,212,38);if(s===4)fdChargeBay(cx-50,cy-116,100,268,true);
 lkTall(cy+106+o,null,()=>{g.save();g.beginPath();g.rect(cx-60,cy-140,120,WH);g.clip();g.translate(cx,cy+o);g.globalAlpha*=1-clamp(o/500,0,.9);lkPut(mvTrkV(),0,0);
  /* billets lie on the deck behind the cab */const b=mvBillet(),n=mvCargo(v);for(let i=0;i<n;i++)lkPut(b,-30+(i%2)*32,-96+floor(i/2)*24-MVDK+4);
  const c1=TRK_V.c1,t=RM?0:T;if(st.head){for(const u of[-1,1])vLamp(u*(s===0?32:28),c1-(s===0?13:s===1?14:11),2.4,s===4?'#dff8ff':'#fff3c8',1,1.4);laLit(0,c1+24,40,22,s===4?'#bff4ff':'#ffe6a8',.55)}
  if(st.ind)vLamp(-34,c1-11,1.6,'#ffa020',RM||t*2.6%1<.5,1);if(s>=2)vLamp(0,TRK_V.c0+18-(s===4?59:74)*OK,2.4,s===4?FPAL.c:'#ffb020',st.beacon&&(RM||Math.sin(t*9)>0),1.4);
  if(st.mv&&!RM){/* tread on the side wheels */g.fillStyle='rgba(190,196,204,.35)';const k=((o*.8)%6+6)%6;for(const y of s===0?[-84,44]:[-90,-64,42])for(const u of[-1,1])for(let i=-1;i<2;i++)g.fillRect(u*(TRK_V.bw+1.4)-1.4,y+i*6+k-3,2.8,1)}
  if(s===0)vPuffs(0,TRK_V.c0+20-103*OK,'#dedbd4',4,2.6,46,5,15,.55,8);else if(s<3&&st.mv)vPuffs(-TRK_V.cw+4,TRK_V.c0-40,'#8e8a84',3,1.2,24,3,9,.35,-6);g.restore()})};
LK.drawFeeder=()=>{if(FEED.t<0)return;const p=FEEDP[FEED.to];if(!p||!inView(p.x,p.y,500))return;const t=FEED.t,tOut=feedEnd()-FEED_OUT,s=mvSt(),out=t>tOut,
 dx=t<FEED_IN?(1-ease(t/FEED_IN))*360:out?ease((t-tOut)/FEED_OUT)*360:0,left=FEED.cap-FEED.n,mv=t<FEED_IN||out,X=p.x+dx+(out?60:0);dpB(X-148,p.y-30,290,66,42);
 lkTall(p.y+36,[X-150,p.y-74,X+150,p.y+38],()=>{g.save();g.beginPath();g.rect(QX,0,WW-QX,WH);g.clip();g.translate(X,p.y);if(!out)g.scale(-1,1);lkPut(mvTrkH('f'),0,0);
  mvLiveH(s,out?dx:-dx,{mv,tail:mv,brake:t<FEED_IN&&t>FEED_IN*.75,ind:out&&t-tOut<1,head:true,beacon:!mv},left);g.restore()});
 /* the bundle in the air */if(t>=FEED_IN&&FEED.n<FEED.cap){const f=clamp(((t-FEED_IN)%FEED_STEP)/FEED_STEP,0,1),e=ease(f),x=lerp(p.x-40,p.tx,e),y=lerp(p.y-10,p.ty,e)-Math.sin(PI*e)*70;
  lkTall(1e4,null,()=>{if(s===4){g.strokeStyle=rgba(FD.TE,.35*(1-Math.abs(e-.5)));g.lineWidth=5;g.beginPath();g.moveTo(p.x-40,p.y-10);g.quadraticCurveTo((p.x-40+p.tx)/2,min(p.y,p.ty)-90,x,y);g.stroke()}lkPut(mvBundle(),x-26,y)})}};

/* =================================== TRAINS =================================== */
const MVLC=['#3c6b48','#c04a2e','#c43a30','#2f77c4'],MVWK=11;
/* side view: x 0…110 (nose at +x), wheels on the rail at y +22 */
function mvLoco(q,s,A){const W=110;mvUnder(q,2,12,W-2,14);
 if(s===0){const c=MVLC[0];lkBox(q,0,-15,105,32,5,'#26272a',{z:13,r:2});
  for(const x of[8,20,96])mvWheel(q,x,16.5,5.5,0);for(const x of[52,66,80])mvWheel(q,x,13.5,8.5,0,'#b03a28');
  /* tender full of coal */lkBox(q,0,-18,27,36,22,c,{z:17,r:3});q.strokeStyle='#d9b46a';q.lineWidth=1;lkRR(q,3,-2,21,8.6,2);q.stroke();mvR(q,3,-39,21,29,3,'#17130f');for(let i=0;i<46;i++){const x=5+hsh(i*3.1)*17,y=-36+hsh(i*5.7)*24,r=1.4+hsh(i*1.9)*1.9;mvC(q,x,y-2,r,i%3?'#262322':'#3a3634');mvC(q,x-r*.3,y-2-r*.35,r*.35,'rgba(255,255,255,.28)')}
  /* boiler, smokebox, dome, chimney */lkBox(q,46,-15,56,30,4,'#33353a',{z:18,r:2});mvTube(q,44,-14,48,13.5,c,3);for(const x of[54,67,80]){mvTube(q,x-1,-14,2.6,13.9,'#d9b46a',1)}mvTube(q,89,-14,15,14,'#3a3a3e',4);mvC(q,101,-14,1.6,'#d9b46a');
  lkBallT(q,73,-14,20,5.6,'#e2bb5a');lkCyl(q,60,-14,2.6,8,'#d9b46a',{z:20});lkCone(q,95,-20,4.6,6.2,26,'#2a2a2d',{z:9,bands:[[21,5,'#d9b46a',1]],open:'#0a0908'});
  /* running-board rail, cab */q.strokeStyle='#e9d9a8';q.lineWidth=1.2;q.beginPath();q.moveTo(48,-4);q.lineTo(100,-4);q.stroke();lkBox(q,29,-18,18,35,36,c,{z:17,r:3});lkWin(q,33,-10,10,9,1);q.strokeStyle='#d9b46a';q.lineWidth=1;lkRR(q,31.4,2,13.4,5,1.4);q.stroke();lkBox(q,26.5,-20,23,39,3,'#2c2e31',{z:53,r:4});
  lkBox(q,102,-17,4,34,9,'#c03a28',{z:10,r:1.5});for(const y of[-11,12])mvTube(q,105,y-9,5,2.6,'#8a9099',1.4);lkBallT(q,105,14,26,3,'#fff0b8')}
 else if(s===1){const c=MVLC[1];lkBox(q,0,-20,W,40,6,'#33363b',{z:12,r:2});for(const x of[14,30,80,96])mvWheel(q,x,16,6.4,1);lkBox(q,8,14,28,4,5,'#3e4248',{z:7,r:1.5});lkBox(q,74,14,28,4,5,'#3e4248',{z:7,r:1.5});
  lkBox(q,7,-12,66,24,26,c,{z:18,r:5});q.fillStyle='rgba(30,8,4,.42)';for(let x=12;x<46;x+=3.4)q.fillRect(x,-12,1.7,9);q.fillStyle='#ffd27a';q.fillRect(8,-1.2,64,2.2);for(const x of[20,38]){mvC(q,x,-27,6.4,'#2a2d31');mvC(q,x,-27,4.4,'#4a5058')}lkCyl(q,55,-1,3.4,8,'#34373c',{z:44,open:'#0a0a0a'});
  lkBox(q,73,-17,20,34,42,c,{z:18,r:4});lkWin(q,77,-17,12,10,1);q.fillStyle='#ffd27a';q.fillRect(74,3.8,18,2.2);lkBox(q,71,-19,24,37,3,lkL(c,-.35),{z:60,r:4});lkBox(q,93,-11,12,22,24,c,{z:18,r:4});
  q.strokeStyle='#f3c63a';q.lineWidth=1.4;q.beginPath();q.moveTo(3,0);q.lineTo(72,0);for(let x=3;x<74;x+=17){q.moveTo(x,8);q.lineTo(x,0)}q.moveTo(94,0);q.lineTo(107,0);q.moveTo(107,8);q.lineTo(107,0);q.stroke();mvHaz(q,W-5,8.6,5,3.6);mvHaz(q,0,8.6,5,3.6);lkBallT(q,104,9,26,2.6,'#fff0b8')}
 else{const c=MVLC[s];for(const x of[15,30,80,95])mvWheel(q,x,16,6.4,2);lkBox(q,7,13,31,5,5,'#30343a',{z:6,r:2});lkBox(q,72,13,31,5,5,'#30343a',{z:6,r:2});lkBox(q,42,8,26,10,7,s===3?'#4a5a69':'#3a4047',{z:5,r:2});
  /* body with a sloping nose */const zt=(12+42)*OK,yt=20-zt;lkBox(q,0,-20,94,40,42,c,{z:12,r:5,top:'#a9b2bb'});q.fillStyle=mvVG(q,yt-40,20-7.4,lkL(c,.3),c,lkL(c,-.3));q.beginPath();q.moveTo(88,yt-39);q.lineTo(93,yt-39);q.quadraticCurveTo(105,-24,109,-14);q.lineTo(109,10);q.quadraticCurveTo(109,12.6,105,12.6);q.lineTo(88,12.6);q.closePath();q.fill();
  /* windscreen seen along the slope, side window, stripe */q.fillStyle='#1c2731';q.beginPath();q.moveTo(93.6,yt-34);q.quadraticCurveTo(101,yt-22,104,yt-6);q.lineTo(97,yt-3);q.lineTo(93.6,yt-3);q.closePath();q.fill();q.fillStyle='rgba(190,226,250,.6)';q.beginPath();q.moveTo(95,yt-30);q.lineTo(98,yt-24);q.lineTo(96,yt-6);q.lineTo(95,yt-6);q.fill();lkWin(q,80,yt+5,10,9,1);
  q.fillStyle=s===2?'#f3c63a':'#ffffff';q.beginPath();q.moveTo(1,3.4);q.lineTo(108.6,3.4);q.lineTo(109,7.4);q.lineTo(1,7.4);q.closePath();q.fill();q.fillStyle='rgba(0,0,0,.36)';for(let x=8;x<70;x+=16){lkRR(q,x,yt+5,11,10,1.4);q.fill()}q.fillStyle='rgba(255,255,255,.16)';for(let x=8;x<70;x+=16)for(let i=0;i<3;i++)q.fillRect(x+1,yt+7+i*3,9,1);
  /* roof gear */if(s===2)for(const x of[14,40]){mvC(q,x,yt-19,9,'#5c656e');mvC(q,x,yt-19,7.4,'#262a2f');q.strokeStyle='#7f8993';q.lineWidth=1.2;q.beginPath();for(let a=0;a<4;a++){q.moveTo(x-Math.cos(a*.785)*7,yt-19-Math.sin(a*.785)*7);q.lineTo(x+Math.cos(a*.785)*7,yt-19+Math.sin(a*.785)*7)}q.stroke();if(x===40)lkCyl(q,58,yt+4,3.6,8,'#3a3f45',{open:'#0a0a0a'})}
  else{lkBox(q,38,yt-23,22,14,6,'#d4dbe1',{r:2});for(const x of[10,30])for(const y of[-26,-12]){lkCyl(q,x,yt+y,2,6,'#a8643c')}q.strokeStyle='#30363d';q.lineWidth=2;q.beginPath();q.moveTo(10,yt-22);q.lineTo(30,yt-32);q.lineTo(14,yt-41);q.moveTo(10,yt-16);q.lineTo(30,yt-32);q.stroke();q.strokeStyle='#cfd6dd';q.lineWidth=2.4;q.beginPath();q.moveTo(14,yt-50);q.lineTo(14,yt-33);q.stroke()}
  lkBox(q,105,-13,5,28,6,'#2c3036',{z:8,r:2})}
 mvDirt(q,-2,-60,W+6,84,A,'L0',{rust:s===0?.4:.6,soot:s===0?[[95,-42,15]]:s===1?[[55,-26,12]]:[]})}
function mvWagon(q,s,A,w){const W=120;mvUnder(q,3,12,W-6,13);for(const x of s===0?[22,98]:[12,28,92,108])mvWheel(q,x,16.4,s===0?7:5.8,s===0?0:1);if(s>0)for(const x of[8,88])lkBox(q,x,13,24,4,4,'#33373d',{z:8,r:1.5});
 const wood=s===0,dc=s===0?'#7c5b3c':s===1?'#7a6a57':'#7b8590',fr=s===0?'#5e4029':s===1?'#8a4632':s===3?'#3b6ea8':'#4d565f';lkBox(q,0,-20,W,40,7,dc,{z:12,r:2,front:fr});
 {const y0=-20-MVWK;q.save();lkRR(q,2,y0+1,W-4,38,2);q.clip();for(let x=2,i=0;x<W;x+=s<2?6.5:15,i++){q.fillStyle=i%2?'rgba(255,224,180,.08)':'rgba(0,0,0,.09)';q.fillRect(x,y0,s<2?6.5:15,40);q.fillStyle='rgba(0,0,0,.32)';q.fillRect(x,y0,.9,40)}q.restore()}
 if(wood){/* boards round the load: the far one is seen from inside */lkBox(q,0,-20,W,3,10,'#6b4a30',{z:19,r:1});lkBox(q,0,-19,3,38,10,'#7d593a',{z:19,r:1});lkBox(q,W-3,-19,3,38,10,'#6b4a30',{z:19,r:1});lkBox(q,0,17,W,3,8,'#8a6340',{z:14,r:1});q.fillStyle='rgba(30,16,8,.35)';q.fillRect(1,9.4,W-2,1);q.fillStyle='#2c2521';for(const x of[4,40,77,113])q.fillRect(x,5.4,3,9)}
 else{for(let x=6;x<W-3;x+=s===1?18:26){lkBox(q,x,-20,3,3,12,'#363a40',{z:19,r:1});lkBox(q,x,17.4,3.4,3,s===1?9:6,s===1?'#363a40':'#e9ab22',{z:14,r:1})}if(s>1)for(const x of[4,W-14]){q.fillStyle='#f2f4f6';q.fillRect(x,9.6,10,1.8)}}
 q.fillStyle='#2a2d31';q.fillRect(W-1,10,8,3);q.fillRect(-7,10,8,3);mvDirt(q,-2,-42,W+4,66,A,'W'+w,{rust:1.1,film:[[2,-31,W-4,38]]})}
/* the future: white self-propelled wagons floating over the guideway */
function mvMag(q,lead){const E=lead?138:120;q.fillStyle='rgba(44,58,74,.34)';lkRR(q,3,14,E-6,12,6);q.fill();q.fillStyle=rgba(FD.TE,.45);lkRR(q,8,15.6,E-20,4,2);q.fill();const H=15;
 if(lead){/* streamlined nose */q.fillStyle=mvVG(q,-12,20,'#ffffff','#dde4ea','#8d99a6');q.beginPath();q.moveTo(104,-20-H);q.quadraticCurveTo(136,-20-H,139,2);q.quadraticCurveTo(140,15,124,16);q.lineTo(104,16);q.closePath();q.fill();q.fillStyle='#1c2933';q.beginPath();q.moveTo(114,-29);q.quadraticCurveTo(131,-26,134,-8);q.quadraticCurveTo(126,-3,116,-3);q.closePath();q.fill();q.fillStyle='rgba(160,230,255,.6)';q.beginPath();q.moveTo(117,-26);q.quadraticCurveTo(125,-24,128,-15);q.lineTo(119,-13);q.closePath();q.fill()}
 laBox(q,0,-20,lead?116:120,36,H,{r:9,ac:FD.TE,seam:4});mvR(q,6,-30,108,30,5,'#aebbc6');q.fillStyle=mvVG(q,-29,0,'#7e8c99','#c6d1da');lkRR(q,7,-28,106,28,4);q.fill();for(let x=18;x<112;x+=16){q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x,-28,1.6,28)}q.fillStyle='rgba(255,255,255,.95)';q.fillRect(7,.2,106,1.4)}
function mvGuide(){if(!zoneShown(ZN.utlast))return;const y=POS.railY,rx=ZN.utlast.x0+10,w=WW-rx;if(!inView((rx+WW)/2,y,w/2+20))return;
 lkPut(mvS('guide',0,-30,w,34,q=>{laBox(q,0,-22,w,44,8,{r:4});q.fillStyle='#8593a0';q.fillRect(4,-20,w-8,5);q.fillRect(4,4,w-8,5);q.fillStyle='#eef3f6';q.fillRect(4,-20.6,w-8,1.4);q.fillRect(4,3.4,w-8,1.4);mvR(q,4,-11,w-8,11,2,'#5b6a78');q.fillStyle='#34424e';q.fillRect(4,-9,w-8,7);q.fillStyle='rgba(60,80,100,.2)';for(let x=60;x<w;x+=60)q.fillRect(x,14,1.4,8)}),rx,y);
 const ph=RM?0:(T*1.2)%1,a=max(rx+30,rx+30+60*Math.ceil((VX0-rx-30)/60)),b=min(WW-10,VX1);for(let x=a;x<b;x+=60){g.fillStyle=rgba(FD.TE,.35+.6*Math.max(0,Math.sin((x/240-ph)*TAU)));lkRR(g,x-7,y-7.4,14,3.6,1.8);g.fill()}}
LK.drawTrain=()=>{const s=mvSt(),y=POS.railY;if(s===4)mvGuide();if(!B_('tog')||!inView(QX+300,y,700))return;const v=VEH.tog,d=v.drive,mv=d>0&&(d<1.2||d>1.8),lx=3900,ld=mvCargo(v),t=RM?0:T,off=v.off;
 if(off<900){dpB(lx-396+off,y-16,388,38,24);dpB(lx+off,y-16,s===4?4:106,38,s===4?20:44)}
 const al=()=>{g.beginPath();g.rect(0,y-120,WW,220);g.clip();g.translate(off,0);g.globalAlpha*=1-clamp(off/1400,0,.6)};
 lkTall(y+22,null,()=>{g.save();al();const bars=mvBars(104,'w'),dk=s===4?11:MVWK;for(let w=2;w>=0;w--){const wx=lx-132-w*132;if(wx+off>VX1||wx+140+off<VX0)continue;
   if(s===4){const lead=w===0,bo=RM?0:Math.sin(T*2.2+w)*.7;lkPut(mvS('mag'+lead,-4,-40,146,30,q=>mvMag(q,lead)),wx,y+bo);if(w<2){g.fillStyle=rgba(FD.TE,.8);g.fillRect(wx-12,y+2,12,3)}if(lead){vLamp(wx+134,y+4,2,'#f4fbff',true,mv?1.8:.8);if(mv)laLit(wx+170,y+12,44,14,'#bff4ff',.5)}}
   else{const A=vWear('W'+w);lkPut(mvS('wg'+s+'|'+A+w,-8,-46,130,28,q=>mvWagon(q,s,A,w)),wx,y);for(const x of s===0?[22,98]:[12,28,92,108])mvTurn(wx+x,y+16.4,s===0?7:5.8,off,s===0?0:1)}
   {const n=clamp(ld-w*8,0,8);if(n)lkPut(mvS('wl'+n,-1,-7,107,36,q=>{for(let i=0;i<n;i++)lkPut(bars,0,i*4.1,q)}),wx+8,y-16-dk)}}g.restore()});
 if(s===4)return;
 lkTall(y+22.5,[lx+off,y-58,lx+110+off,y+24],()=>{g.save();al();const A=vWear('L0');lkPut(mvS('lo'+s+'|'+A,-6,-66,122,28,q=>mvLoco(q,s,A)),lx,y);
  if(s===0){for(const x of[8,20,96])mvTurn(lx+x,y+16.5,5.5,off,0);for(const x of[52,66,80])mvTurn(lx+x,y+13.5,8.5,off,0);/* coupling and piston rods */const a=off/8.5,cx=Math.cos(a)*4.6,cy=Math.sin(a)*4.6;g.strokeStyle='#5d636b';g.lineWidth=3.4;g.beginPath();g.moveTo(lx+52+cx,y+13.5+cy);g.lineTo(lx+80+cx,y+13.5+cy);g.stroke();g.strokeStyle='#dfe4e9';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(lx+80+cx,y+13.5+cy);g.lineTo(lx+98,y+12);g.stroke();for(const x of[52,66,80])mvC(g,lx+x+cx,y+13.5+cy,1.5,'#d9b46a');
   vPuffs(lx+95,y-46,mv?'#c9c6c0':'#e6e3dc',mv?7:4,mv?1:2.8,mv?60:46,4,mv?17:13,mv?.7:.45,mv?-30:8);if(d>0&&d<.6)vPuffs(lx+100,y+16,'#ffffff',3,.7,14,3,9,.5,10);vLamp(lx+105,y-2,1.8,'#ffd27a',d>0,1)}
  else{for(const x of s===1?[14,30,80,96]:[15,30,80,95])mvTurn(lx+x,y+16,6.4,off,1);if(s<3)vPuffs(lx+(s===1?55:58),y-34,'#8f8b86',mv?4:2,mv?1:2.2,mv?34:22,3,mv?11:7,mv?.4:.22,mv?-18:4);vLamp(lx+(s===1?105:108),y+(s===1?-7:1),2.2,'#fff3c8',true,mv?1.6:.7);if(mv)laLit(lx+146,y+12,44,14,'#ffe6a8',.5);
   if(s===3&&mv&&!RM&&(t*7%1)<.12){g.fillStyle='rgba(180,220,255,.95)';SK.circ(g,lx+14,y-56,2);g.fill()}}
  vLamp(lx-394+2,y+8,1.6,'#ff3b30',d>0||s>0,.6);g.restore()})};

/* ---------------- the ore train at the blast furnace ---------------- */
function mvOreW(q,s,A,i){mvUnder(q,-37,8,76,11);for(const x of[-25,25])mvWheel(q,x,11,5.6,s===0?0:1);lkBox(q,-38,-14,76,28,5,'#3a3431',{z:7,r:2});
 const c=s===0?'#80593a':'#96593f';/* the tub: far wall inside, dark floor, near wall */lkBox(q,-39,-15,78,3,15,lkL(c,-.35),{z:12,r:1.5});mvR(q,-37,-24,74,24,2,'#2a1b16');q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-37,-24,74,7);for(const u of[-1,1])lkBox(q,u<0?-39:36,-14,3,27,15,c,{z:12,r:1.5});lkBox(q,-39,11,78,4,15,c,{z:12,r:2});
 q.fillStyle='rgba(20,8,4,.4)';if(s===0){for(const y of[2.6,6])q.fillRect(-38,y-.6,76,.9);q.fillStyle='#2b2420';for(const x of[-36,-13,11,33])q.fillRect(x,-1.4,3,9)}else for(const x of[-26,-9,8,24]){q.fillStyle='rgba(255,220,190,.25)';q.fillRect(x,-1,1,8.4);q.fillStyle='rgba(20,8,4,.4)';q.fillRect(x+1,-1,1.6,8.4)}
 q.fillStyle='#6f757c';q.fillRect(38,6,8,2.6);mvDirt(q,-42,-30,88,48,A,'orew'+i,{rust:1.3,dc:[150,78,46]})}
const mvHeap=()=>mvS('oreheap',-40,-26,40,8,q=>{const P=()=>{q.beginPath();q.moveTo(-36,1);q.quadraticCurveTo(-26,-15,-8,-18);q.quadraticCurveTo(14,-19,36,1);q.quadraticCurveTo(0,6,-36,1);q.closePath()};const k=q.createLinearGradient(-30,-16,26,6);k.addColorStop(0,'#b2694c');k.addColorStop(.5,'#7d4534');k.addColorStop(1,'#46251d');q.fillStyle=k;P();q.fill();q.save();P();q.clip();for(let i=0;i<70;i++){const x=-34+hsh(i*3.7)*68,y=-18+hsh(i*7.3)*21,r=1.6+hsh(i*1.7)*2.4;mvC(q,x+.6,y+.8,r,'rgba(30,12,8,.45)');mvC(q,x,y,r,['#8a4c39','#6b3a2d','#a35f45','#7a4334'][i%4]);mvC(q,x-r*.35,y-r*.4,r*.36,'rgba(255,220,190,.35)')}q.restore()});
function mvShunt(q,s,A){mvUnder(q,-36,9,74,12);if(s===0){const c='#8e3329';lkBox(q,-37,-13,72,27,5,'#26272a',{z:11,r:2});for(const x of[-20,2,20])mvWheel(q,x,10.5,7,0,'#b03a28');mvTube(q,-20,-13,50,11.5,c,3);for(const x of[-6,8])mvTube(q,x,-13,2.4,11.9,'#d9b46a',1);mvTube(q,20,-13,13,12,'#3a3a3e',3);/* saddle tank side */lkBox(q,-18,3,32,8,12,c,{z:16,r:3});q.strokeStyle='#d9b46a';q.lineWidth=1;lkRR(q,-15.6,-4.4,27,5,1.4);q.stroke();
   lkBallT(q,0,-14,17,4.4,'#e2bb5a');lkCone(q,26,-17,4,5.4,24,'#2a2a2d',{z:9,bands:[[19,5,'#d9b46a',1]],open:'#0a0908'});lkBox(q,-37,-14,18,28,32,c,{z:15,r:3});lkWin(q,-33,-10.6,10,8,1);lkBox(q,-39,-16,22,32,3,'#2c2e31',{z:47,r:4});lkBox(q,33,-14,4,28,8,'#c03a28',{z:8,r:1.5})}
 else{const c='#e3a81f';lkBox(q,-37,-15,74,30,6,'#33363b',{z:10,r:2});for(const x of[-22,22])mvWheel(q,x,10.6,6.4,1);lkBox(q,-34,-9,42,19,20,c,{z:16,r:4});q.fillStyle='rgba(50,30,0,.4)';for(let x=-29;x<-4;x+=3.6)q.fillRect(x,-8,1.8,7);lkCyl(q,-4,0,2.6,8,'#34373c',{z:36,open:'#0a0a0a'});lkBox(q,8,-14,19,28,34,c,{z:16,r:4});lkWin(q,12,-13,11,8,1);lkBox(q,6,-16,23,31,3,'#8f6a12',{z:50,r:4});mvHaz(q,-37,5.4,5,3.4);mvHaz(q,32,5.4,5,3.4)}
 mvDirt(q,-40,-46,80,64,A,'shunt',{rust:.5,dc:[150,78,46],soot:s===0?[[26,-34,12]]:[]})}
const mvOreF={};
LK.drawOreTrain=()=>{const y=POS.oreTrainY,cl=rjClosed();if(!inView(-450,y,340))return;const full=yardT(SRCm.ore)>=oreYardCap()-1,cyc=RJ.trainT%12,w=cl||full?-1:floor(cyc/4),tp=clamp((cyc%4)/3,0,1),tipK=w<0?0:Math.sin(PI*tp),s=min(1,vSty()),dm=mvOreF.t==null||T<mvOreF.t||T-mvOreF.t>1?1:(T-mvOreF.t)*2.2;mvOreF.t=T;/* only the three wagons that stand at the yard are tipped (4 and 5 poured onto the bare floor) */
 for(let i=0;i<5;i++){const x=-700+i*96,tip=i===w?tipK:0;/* how full: runs out while it tips, stays empty on the way down, and is loaded again softly */const to=cl||i<w||i===w&&tp>.45?0:1;let hf=mvOreF[i]==null?to:mvOreF[i];hf+=clamp(to-hf,-dm,dm);mvOreF[i]=hf;if(!inView(x,y,80))continue;const A=vWear('orew'+i);dpB(x-36,y-10-tip*10,74,24,26);
  /* the tipper lifts the near side: the tub leans towards the yard */g.save();g.translate(x,y-tip*14);if(tip>.01)g.transform(1,0,-tip*.06,1-tip*.08,0,0);lkPut(mvS('ow'+s+'|'+A+i,-46,-34,50,22,q=>mvOreW(q,s,A,i)),0,0);if(tip<.05){for(const u of[-25,25])mvTurn(u,11,5.6,0,s===0?0:1)}
  if(hf>.02){g.save();g.beginPath();g.rect(-37,-46,74,45);g.clip();lkPut(mvHeap(),0,-3+(1-hf)*24);g.restore()}g.restore();
  if(tip>.02){g.fillStyle='#8d949c';for(const u of[-30,30])g.fillRect(x+u-2,y+12-tip*14,4,tip*14)}
  if(tip>.2&&hf>.05){const sx=x,sy=y-26;SK.parts(10,2,i*5,T,(ff,a)=>{g.fillStyle=a>.5?'#8a4c39':'#5e3529';SK.circ(g,sx+(a-.5)*50,lerp(sy,POS.ore.y+120,ff),3);g.fill();g.fillStyle='rgba(255,220,190,.3)';SK.circ(g,sx+(a-.5)*50-1,lerp(sy,POS.ore.y+120,ff)-1,1.1);g.fill()})}}
 if(inView(-193,y,60)){const A=vWear('shunt');dpB(-228,y-10,70,24,34);lkTall(y+16,[-230,y-46,-156,y+18],()=>{lkPut(mvS('sh'+s+'|'+A,-44,-52,44,24,q=>mvShunt(q,s,A)),-193,y);for(const x of s===0?[-20,2,20]:[-22,22])mvTurn(-193+x,y+10.5,s===0?7:6.4,0,s===0?0:1);
  if(!cl){if(s===0)vPuffs(-167,y-38,'#d6d2ca',4,3,40,4,12,.4,6);else vPuffs(-197,y-28,'#8f8b86',2,2.4,20,3,7,.2,4)}if(s>0)vLamp(-176,y-35,1.8,'#ffb020',!cl&&(RM||Math.sin(T*6)>0),1)})}};

/* =================================== SHIP AND QUAY =================================== */
const MVFB=16;/* the deck lies this far above the water line */
function mvHullP(q,s,dx,dy,k){const f=s===4;q.beginPath();q.moveTo(24+dx,dy+k);q.lineTo(500,dy+k);q.bezierCurveTo(574,dy+2+k,616,dy+32,628+dx,dy+60);q.bezierCurveTo(616,dy+88,574,dy+118-k,500,dy+120-k);q.lineTo(24+dx,dy+120-k);if(f){q.arcTo(dx,dy+120-k,dx,dy+96,24);q.lineTo(dx,dy+24);q.arcTo(dx,dy+k,24+dx,dy+k,24)}else{q.bezierCurveTo(4+dx,dy+120-k,dx-4,dy+100,dx-4,dy+60);q.bezierCurveTo(dx-4,dy+20,4+dx,dy+k,24+dx,dy+k)}q.closePath()}
function mvShipB(q,s,A){const HC=['#2a2d33','#8f3430','#a83a2e','#a83a2e','#eef2f5'][s],DK=['#98785a','#7d4638','#8a4a3a','#8a4a3a','#dbe3e9'][s],BT=s===4?FD.TE:s===0?'#8e3b2a':'#d9dde1',f=s===4;
 /* reflection and the hull side, layer by layer up to the deck */q.fillStyle='rgba(4,18,34,.42)';mvHullP(q,s,6,10,0);q.fill();for(let i=0;i<=MVFB;i++){const u=i/MVFB;const k=q.createLinearGradient(0,0,630,0),c=i<4?BT:i>MVFB-2?lkL(HC,.4):lkL(HC,-.34+.3*u);k.addColorStop(0,lkL(c,.12));k.addColorStop(.75,c);k.addColorStop(1,lkL(c,-.3));q.fillStyle=k;mvHullP(q,s,0,-i,0);q.fill()}
 q.fillStyle='rgba(255,255,255,.85)';if(!f)for(const x of[540,548,556])q.fillRect(x,96,1.6,5);/* draught marks */
 q.save();q.translate(0,-MVFB);
 /* bulwark and deck */q.fillStyle=lkL(HC,f?.0:.3);mvHullP(q,s,0,0,0);q.fill();q.save();mvHullP(q,s,5,0,5);q.fillStyle=mvVG(q,0,120,lkL(DK,.14),DK,lkL(DK,-.1));q.fill();q.clip();q.fillStyle='rgba(20,10,8,.3)';q.fillRect(0,5,640,5);
 if(s===0)for(let y=8;y<118;y+=5){q.fillStyle='rgba(40,22,10,.28)';q.fillRect(0,y,640,.9)}else for(let x=40;x<600;x+=24){q.fillStyle=f?'rgba(80,100,120,.14)':'rgba(0,0,0,.12)';q.fillRect(x,0,1,120)}
 q.restore();
 /* holds: a raised coaming with the dark hold inside */const CO=['#6a5036','#4d565f','#66727e','#66727e','#f4f7f9'][s];for(let h=0;h<5;h++){const x=60+h*96;lkBox(q,x-5,18,94,86,9,CO,{r:4});const y0=18-9*OK+4;mvR(q,x,y0,84,76,3,f?'#8fa0ae':'#15171b');q.fillStyle=mvVG(q,y0,y0+22,f?'rgba(50,70,90,.5)':'rgba(0,0,0,.7)','rgba(0,0,0,0)');q.fillRect(x,y0,84,22);q.fillStyle=f?'rgba(255,255,255,.3)':'rgba(255,255,255,.07)';for(let i=1;i<6;i++)q.fillRect(x+i*14,y0+4,1.4,70);
  if(s===2||s===3){lkBox(q,x-4,6,92,8,5,'#e0a92e',{r:2})}if(f){mvR(q,x,106,84,7,2,'#234a72');q.strokeStyle='rgba(150,205,250,.5)';q.lineWidth=.8;q.beginPath();for(let i=1;i<8;i++){q.moveTo(x+i*10.5,106);q.lineTo(x+i*10.5,113)}q.stroke()}}
 /* foredeck: windlass, rail */if(f){lkBox(q,556,34,44,48,14,'#f4f7f9',{r:12});mvR(q,566,38,22,20,7,'#1c2933');q.fillStyle='rgba(160,230,255,.5)';q.fillRect(569,40,5,16);mvR(q,560,72,36,5,2.4,FD.TE)}
 else{lkBox(q,546,34,26,52,7,s===0?'#7b5b3d':'#5b636c',{r:4});for(const y of[48,70])mvTube(q,550,y-6,18,5,'#8d949c',3);q.strokeStyle='#3a3e44';q.lineWidth=2;q.setLineDash([3,2]);q.beginPath();q.moveTo(570,46);q.lineTo(600,46);q.moveTo(570,68);q.lineTo(602,70);q.stroke();q.setLineDash([])}
 /* rail along the near side */q.strokeStyle=f?'rgba(140,156,172,.9)':s===0?'#5b4330':'#e9ecef';q.lineWidth=1.2;q.beginPath();q.moveTo(26,110);q.lineTo(500,110);for(let x=26;x<=500;x+=18){q.moveTo(x,117);q.lineTo(x,110)}q.stroke();
 /* the house aft */if(s===0){lkBox(q,8,26,46,66,20,'#dfd4bd',{r:4});for(let i=0;i<3;i++)lkWin(q,14+i*13,83,8,5.4,1);lkBox(q,12,34,38,44,18,'#8a6442',{z:20,r:3});lkWin(q,17,59,11,6,1);lkWin(q,34,59,11,6,1);lkBox(q,9,31,44,50,3,'#efe6d2',{z:38,r:3})}
 else if(!f){lkBox(q,5,14,52,94,24,'#f0efe9',{r:5});for(let i=0;i<4;i++)lkWin(q,10+i*11.4,98,7,5,1);lkBox(q,9,26,46,70,22,'#f7f6f1',{z:24,r:4});for(let i=0;i<4;i++)lkWin(q,13+i*10.4,71,7,5,1);lkBox(q,14,34,42,52,18,'#ffffff',{z:46,r:4});mvR(q,18,49,36,6,1.6,'#1d2933');q.fillStyle='rgba(180,220,245,.55)';for(let i=0;i<4;i++)q.fillRect(20+i*8.6,50,6,3.4);lkBox(q,10,30,48,60,2.6,'#d9dee2',{z:64,r:4});if(s>1){mvR(q,1,96,17,6,3,'#f07a26');q.fillStyle='rgba(255,255,255,.5)';q.fillRect(3,97,12,1.4)}}
 q.restore();mvDirt(q,-2,-74,634,206,f?0:A,'ship',{rust:s===0?.35:.6,dust:.3})}
/* what stands up from the deck, in front of the holds' far edge: funnel, masts, derricks (baked over the cargo) */
function mvShipTop(q,s,A){q.save();q.translate(0,-MVFB);const FC=['#c9713a','#34455c','#28508c','#28508c'][s];
 if(s===0){lkCone(q,30,58,8.6,8,64,FC,{z:41,k:.42,bands:[[46,10,'#1b1a1a',.8]],open:'#0b0908'})}else if(s<4){lkBox(q,14,50,24,18,26,FC,{z:66,r:7});q.fillStyle='#f3f1ea';q.fillRect(14.6,68-84*OK,22.8,3.4);q.fillStyle='#d04436';q.fillRect(14.6,68-79*OK,22.8,3);mvR(q,20,50-92*OK+4,12,9,4,'#101113')}
 const mast=(x,y,h,c,w)=>{q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.ellipse(x+2,y+1,w+2.4,2.4,0,0,TAU);q.fill();lkCone(q,x,y,w,w*.7,h,c)};
 for(const mx of[150,342,534]){if(mx>540)continue;if(s===0){mast(mx,62,118,'#b98c5a',3.2);const ty=62-104*OK;q.lineWidth=3;q.strokeStyle='#8a6440';q.lineCap='round';for(const u of[-1,1]){q.beginPath();q.moveTo(mx,56);q.lineTo(mx+u*36,20);q.stroke()}q.lineCap='butt';q.strokeStyle='rgba(30,22,16,.7)';q.lineWidth=1;q.beginPath();for(const u of[-1,1]){q.moveTo(mx,ty);q.lineTo(mx+u*36,20)}q.moveTo(mx,ty);q.lineTo(mx-46,110);q.moveTo(mx,ty);q.lineTo(mx+46,110);q.stroke()}
  else if(s===1){for(const y of[40,84])mast(mx,y,84,'#efe3bb',3.6);lkPipe(q,[[mx,40,80],[mx,84,80]],4,'#efe3bb');q.lineWidth=2.6;q.strokeStyle='#e0d2a4';for(const u of[-1,1]){q.beginPath();q.moveTo(mx,76);q.lineTo(mx+u*38,40);q.stroke()}q.strokeStyle='rgba(30,30,36,.6)';q.lineWidth=.9;q.beginPath();for(const u of[-1,1]){q.moveTo(mx,84-80*OK);q.lineTo(mx+u*38,40)}q.stroke()}
  else if(s<4){lkCyl(q,mx,64,7,44,'#f0efe9',{bands:[[4,5,'#d04436',.6]]});lkBox(q,mx-10,52,20,18,16,'#f0efe9',{z:44,r:4});mvR(q,mx+1,70-57*OK,7,6,1.4,'#1d2933');q.strokeStyle='#8a5e14';q.lineWidth=6;q.beginPath();q.moveTo(mx-4,26);q.lineTo(mx-62,8);q.stroke();q.strokeStyle='#f0b838';q.lineWidth=4;q.stroke();q.strokeStyle='rgba(30,30,36,.75)';q.lineWidth=1;q.beginPath();q.moveTo(mx-60,8);q.lineTo(mx-60,30);q.stroke();mvR(q,mx-63,30,6,5,1.5,'#3a3f45')}}
 if(s===2||s===3){/* radar mast on the bridge */q.strokeStyle='#c9cfd5';q.lineWidth=2;q.beginPath();q.moveTo(46,-8);q.lineTo(46,-24);q.stroke()}
 if(s===4)for(const x of[150,342,534]){/* rigid wing sails, seen from the side */const y=62,h=150*OK;lkCyl(q,x,y,8,8,'#c3cdd6');q.fillStyle='rgba(20,34,50,.18)';q.beginPath();q.ellipse(x+3,y+2,13,3.6,0,0,TAU);q.fill();const k=q.createLinearGradient(x-15,0,x+15,0);k.addColorStop(0,'#ffffff');k.addColorStop(.35,'#f3f6f8');k.addColorStop(1,'#a9b6c3');q.fillStyle=k;q.beginPath();q.moveTo(x-13,y-5);q.lineTo(x-11,y-h+8);q.quadraticCurveTo(x-9,y-h,x-2,y-h);q.quadraticCurveTo(x+8,y-h+2,x+10,y-h+14);q.lineTo(x+14,y-5);q.quadraticCurveTo(x,y,x-13,y-5);q.fill();
   q.strokeStyle='rgba(80,98,116,.28)';q.lineWidth=1;q.beginPath();for(let i=1;i<5;i++){const v=y-5-i*(h-10)/5;q.moveTo(x-12.6,v);q.lineTo(x+13-i*.5,v)}q.stroke();q.fillStyle=FD.TE;q.beginPath();q.moveTo(x-11.6,y-h+22);q.lineTo(x+11,y-h+26);q.lineTo(x+11.4,y-h+32);q.lineTo(x-11.8,y-h+28);q.closePath();q.fill()}
 q.restore();if(s<4&&A)mvDirt(q,0,-110,560,200,A*.7,'shipt',{rust:.5,dust:.2,soot:[[s?26:30,s?-58:-26,14]]})}
/* the quay wall down to the water, with fenders, bollards and a ladder */
function mvQuay(){const w=WW-QX;if(!inView(QX+w/2,QY+4,w/2+20))return;const s=mvSt(),f=s===4;lkPut(mvS('quay'+s,0,-26,w,26,q=>{const c=f?'#dfe6ec':s===0?'#7d7266':'#8b8f93';if(f){q.fillStyle='#e9eff3';q.fillRect(0,-22,w,22);q.fillStyle='rgba(255,255,255,.9)';q.fillRect(0,-22,w,1.6)}
  q.fillStyle=mvVG(q,0,17,lkL(c,.1),lkL(c,-.2),lkL(c,-.62));q.fillRect(0,-1,w,18);q.fillStyle='rgba(8,24,40,.35)';q.fillRect(0,17,w,7);q.fillStyle=lkL(c,.42);q.fillRect(0,-2,w,2);
  if(s===0){q.fillStyle='rgba(20,14,10,.4)';for(let j=0;j<3;j++){q.fillRect(0,4+j*4.6,w,1);for(let x=(j%2)*13;x<w;x+=26)q.fillRect(x,j*4.6,1,4.6)}}else{q.fillStyle=f?'rgba(80,100,120,.25)':'rgba(0,0,0,.25)';for(let x=70;x<w;x+=70)q.fillRect(x,0,1.4,17)}
  for(let x=36;x<w;x+=70){if(f){mvR(q,x-13,3,26,9,4.5,'#5b6a78');mvR(q,x-13,3,26,3.4,1.7,'#8fa0ae')}else if(s===0)lkBox(q,x-4,1,8,3,24,'#5c4029',{z:-22,r:1.5});else{mvC(q,x,9,7.4,'#17191c');mvC(q,x,9,3.4,'#4a4e54');q.strokeStyle='rgba(255,255,255,.25)';q.lineWidth=1;q.beginPath();q.arc(x,9,6.4,PI,PI*1.6);q.stroke()}}
  for(let x=71;x<w;x+=140){const y=-9;q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.ellipse(x+4,y+1,9,3.4,0,0,TAU);q.fill();const k=f?'#f2f5f8':'#4b525b';lkCyl(q,x,y,4.4,9,k);lkCone(q,x,y,7,5.6,4,k,{z:9});if(f)mvR(q,x-4.4,y-4,8.8,1.6,.8,FD.TE)}
  {const x=212;q.strokeStyle=f?'#8d99a6':'#d8a72a';q.lineWidth=1.6;q.beginPath();q.moveTo(x,-4);q.lineTo(x,18);q.moveTo(x+9,-4);q.lineTo(x+9,18);for(let y=0;y<18;y+=4){q.moveTo(x,y);q.lineTo(x+9,y)}q.stroke()}}),QX,QY);if(f)fdStrip(QX+6,QY-3,WW-14,QY-3,true,0)}
LK.drawShip=()=>{mvQuay();if(!B_('kai')||!inView(QX+400,QY+150,500))return;const v=VEH.kai,s=mvSt(),bob=RM?0:Math.sin(T*.9)*1.2,d=v.drive,mv=d>0&&(d<1.2||d>1.8),t=RM?0:T,A=vWear('ship'),sk=s===3?2:s,dk=MVFB+6;
 g.save();g.beginPath();g.rect(QX,QY,WW-QX,WH-QY);g.clip();g.translate(QX+60+v.off,QY+120+bob);
 /* water along the side, mooring lines or a wake */g.strokeStyle=`rgba(224,240,248,${RM?.3:.24+.12*Math.sin(t*1.7)})`;g.lineWidth=2.4;g.beginPath();g.moveTo(20,122.5);g.lineTo(500,122.5);g.quadraticCurveTo(590,120,630,64);g.stroke();
 if(mv&&!RM){const k=d<1.2?1:-1;for(let i=0;i<6;i++){const u=(t*.45+i/6)%1,x=(k>0?-6:632)-k*u*130;g.strokeStyle=`rgba(236,247,252,${.5*(1-u)})`;g.lineWidth=2.4;g.beginPath();g.ellipse(x,62,6+u*12,22+u*38,0,k>0?PI*.6:-PI*.4,k>0?PI*1.4:PI*.4);g.stroke()}}
 else if(v.off<1){g.strokeStyle='rgba(40,30,22,.8)';g.lineWidth=1.5;for(const[a,b]of[[40,11],[500,431]]){g.beginPath();g.moveTo(a,-12);g.quadraticCurveTo((a+b)/2,-52,b,-132-bob);g.stroke()}}
 lkPut(mvS('ship'+sk+'|'+A,-10,-78,646,140,q=>mvShipB(q,sk,A)),0,0);
 const bb=mvBars(72,'s'),ld=mvCargo(v);for(let h=0;h<5;h++){const n=clamp(ld-h*8,0,8);if(n)lkPut(mvS('sl'+n,-1,-10,75,66,q=>{for(let i=0;i<n;i++){lkPut(bb,0,i*8.4+1,q);lkPut(bb,0,i*8.4-3,q)}}),66+h*96,30-dk)}
 lkPut(mvS('shipt'+sk+'|'+A,0,-114,564,92,q=>mvShipTop(q,sk,A)),0,0);
 vLamp(596,s===4?26:30,2,'#ff3b30',true,1.1);vLamp(18,100,2,'#3ad17a',true,1.1);
 if(s===4){fdStrip(40,107,500,107,true,.5)}else{vLamp(150,s===0?-26:-6,1.8,'#fffbe8',true,1);if(s>1&&!RM){/* radar turns */const c=Math.cos(t*2.4);g.strokeStyle='#e9edf0';g.lineWidth=2.6;g.beginPath();g.moveTo(46-8*c,-41);g.lineTo(46+8*c,-41);g.stroke()}
  if(s===0)vPuffs(30,-26,'#6a645e',6,mv?1.4:2.6,60,7,22,.55,-18);else vPuffs(26,-58,s===1?'#8a8580':'#b5b3ae',4,2.2,36,5,14,s===1?.35:.18,-10)}g.restore()};

/* =================================== SWEEPER AND DRONES =================================== */
/* four pictures by the way it drives: r, l, d (towards you), u; white and round in the future */
function mvSweepB(q,f,w){const c=f?'#eff3f6':'#f0b429',c2=f?'#ffffff':'#f6f4ee',gl='#22303b',ac=f?FD.TE:'#3a6ea8';
 if(w==='r'||w==='l'){if(w==='l')q.scale(-1,1);mvUnder(q,-34,12,64,10);lkBox(q,-36,-18,46,36,24,c,{z:7,r:9});for(let i=0;i<4;i++){q.fillStyle='rgba(60,40,0,.3)';if(!f)q.fillRect(-30+i*5,4,2,7)}q.fillStyle=ac;q.fillRect(-35,-.6,44,2.6);if(!f)mvHaz(q,-34,11,30,3);
  lkBox(q,6,-18,24,36,36,c2,{z:7,r:9});lkRR(q,11,-6,17,11,3.4);q.fillStyle=gl;q.fill();q.fillStyle='rgba(180,225,250,.65)';q.beginPath();q.moveTo(13,-5);q.lineTo(19,-5);q.lineTo(15,4);q.lineTo(13,4);q.fill();for(const x of[-24,16])mvWheel(q,x,16,6.6,1,f?'#dfe6ec':undefined);lkBox(q,28,-18,5,36,5,'#4a5159',{z:4,r:2});lkCyl(q,-24,0,5,7,'#c9d0d6',{z:31})}
 else{const u=w==='u';mvUnder(q,-19,6,38,24);for(const s of[-1,1])mvR(q,s*17-4,12,8,16,2.6,'#15171b');lkBox(q,-18,-28,36,34,u?34:22,u?c2:c,{z:7,r:9});if(u){lkBox(q,-18,0,36,28,24,c,{z:7,r:9});q.fillStyle='rgba(60,40,0,.32)';for(let i=0;i<4;i++)q.fillRect(-10,13+i*2.6,20,1.4);if(!f)mvHaz(q,-16,24,32,3);for(const s of[-1,1])mvC(q,s*14,17,2,'#ff4d3a')}
  else{lkBox(q,-18,4,36,24,36,c2,{z:7,r:9});mvR(q,-15,4.4,30,11,3.6,gl);q.fillStyle='rgba(180,225,250,.65)';q.beginPath();q.moveTo(-12,5);q.lineTo(-4,5);q.lineTo(-9,15);q.lineTo(-13,15);q.fill();q.fillStyle=ac;q.fillRect(-17,18,34,2.4);for(const s of[-1,1])mvC(q,s*12,22.4,2,'#fff3c8');lkBox(q,-19,27,38,4,5,'#4a5159',{z:3,r:2})}}
 if(!f)mvDirt(q,-40,-52,80,90,vWear('swp')*.5,'swp',{rust:.1,dust:.5})}
function mvSweep(){if(!SWEEP.on||SWEEP.fade<=0||!inView(SWEEP.x,SWEEP.y,90))return;const f=FUT(),x=SWEEP.x,y=SWEEP.y,c=Math.cos(SWEEP.a),s=Math.sin(SWEEP.a),w=Math.abs(c)>=Math.abs(s)?(c>=0?'r':'l'):s>0?'d':'u',t=RM?0:T,A=vWear('swp'),h=w==='r'||w==='l',dx=w==='r'?1:w==='l'?-1:0,dy=w==='d'?1:w==='u'?-1:0;dpB(x-(h?32:16),y-(h?12:24),h?62:34,h?28:48,30);
 lkTall(y+18,null,()=>{g.save();g.globalAlpha*=SWEEP.fade;g.translate(x,y);
  const br=()=>{for(const k of[-1,1]){const bx=h?dx*31:k*15,by=h?k*13+4:dy*(w==='d'?30:24);g.save();g.translate(bx,by);g.scale(1,.5);g.fillStyle=f?'rgba(150,170,190,.5)':'rgba(70,52,30,.6)';circ(0,0,12);g.fill();g.strokeStyle=f?'#8d99a6':'#b08a4c';g.lineWidth=1.8;g.beginPath();for(let i=0;i<9;i++){const a=t*14*k+i*TAU/9;g.moveTo(Math.cos(a)*3,Math.sin(a)*3);g.lineTo(Math.cos(a+.3)*12,Math.sin(a+.3)*12)}g.stroke();g.fillStyle=f?'#f2f5f8':'#4a5159';circ(0,-3,4.4);g.fill();g.restore()}};
  if(w==='u')br();lkPut(mvS('sw'+(f?1:0)+w+A,-44,-56,44,38,q=>mvSweepB(q,f,w)),0,0);if(w!=='u')br();
  if(h)for(const u of[-24,16])mvTurn(dx*u,16,6.6,t*SWEEP.v*dx,1);const on=RM||Math.sin(t*10)>0,lx=h?dx*17:0,ly=h?-30:w==='u'?-46:-14;vLamp(lx-5,ly,2.2,f?FPAL.c:'#ffb020',on,1.1);vLamp(lx+5,ly,2.2,f?FPAL.c:'#ffb020',!on||RM,1.1);
  if(!RM)for(let k=0;k<8;k++){const u=(T*2.4+k/8)%1,j=(hsh(k*3.3+floor(T*2.4+k/8))-.5);g.fillStyle=`rgba(214,234,248,${.5*(1-u)})`;circ(dx*(38+u*17)+(h?0:j*38),(h?j*26+8:dy*(36+u*15)),1.4+u*2.6);g.fill()}g.restore()})}
/* drones: a rounded body under four turning rotors, high over its own shadow */
LK.drawDrones=()=>{const f=FUT();for(const d of DRONE){if(!inView(d.x,d.y,70))continue;const x=d.x,y=d.y-34+(RM?0:Math.sin(T*2.6+d.x)*1.5),t=RM?0:T;ctx.fillStyle=f?'rgba(40,55,70,.18)':'rgba(0,0,0,.28)';ell(d.x+26,d.y+11,15,6);ctx.fill();
 if(d.w>0){/* the scan: a cone of light down to the floor */const k=ctx.globalAlpha,c=mvS('dcone'+f,-22,-6,22,46,q=>{q.fillStyle=mvVG(q,0,38,rgba(f?FPAL.c:'#8fe3a8',.42),rgba(f?FPAL.c:'#8fe3a8',.06));q.beginPath();q.moveTo(-3,0);q.lineTo(3,0);q.lineTo(18,37);q.ellipse(0,37,18,7,0,0,PI);q.closePath();q.fill()});lkPut(c,x,y+4,ctx);ctx.globalAlpha=k;const ph=RM?.6:(T*1.2+d.x*.01)%1;ctx.strokeStyle=rgba(f?FPAL.c:'#8fe3a8',.7*(1-ph));ctx.lineWidth=1.4;ell(d.x,d.y+7,4+ph*15,(4+ph*15)*.4);ctx.stroke()}
 lkPut(mvS('drone'+f,-26,-20,26,16,q=>{for(const[a,b]of[[-15,-7],[15,-7],[-15,5],[15,5]]){q.strokeStyle=f?'#8d99a6':'#2b3036';q.lineWidth=3.4;q.beginPath();q.moveTo(0,-2);q.lineTo(a,b);q.stroke();q.strokeStyle=f?'#eef2f5':'#5b636c';q.lineWidth=1.6;q.stroke();lkCyl(q,a,b+2,2.6,7,f?'#dfe6ec':'#4a5159')}
  lkBallT(q,0,-1,0,8,f?'#f2f5f8':'#f0b429');mvR(q,-5.4,-.6,10.8,4.6,2.3,'#1c2933');mvC(q,2.4,1.6,1.4,'#8fe0ff');q.fillStyle='rgba(255,255,255,.7)';q.beginPath();q.ellipse(-3,-5.4,2.4,1.2,-.4,0,TAU);q.fill()}),x,y,ctx);
 for(const[a,b]of[[-15,-7],[15,-7],[-15,5],[15,5]]){ctx.fillStyle=f?'rgba(214,234,244,.5)':'rgba(214,220,226,.34)';ell(x+a,y+b-3,8.6,3.2);ctx.fill();const c=Math.cos(t*31+a),s=Math.sin(t*31+a)*.36;ctx.strokeStyle=f?'rgba(120,140,160,.75)':'rgba(30,34,40,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+a-8*c,y+b-3-8*s);ctx.lineTo(x+a+8*c,y+b-3+8*s);ctx.stroke()}
 ctx.fillStyle=(T*2+d.x)%1<.5?(f?FPAL.c:'#ff4d3a'):'#3ad17a';circ(x-7,y,1.6);ctx.fill()}};

/* =================================== OVERHEAD CRANES =================================== */
const mvH=id=>id==='mag'?93:id==='malm'?40:52/* the billet crane is higher: its rail passes between the SALE and CLEAN rings */,MVX={skrap:[70,214,356,498],ose:[944,1180,1420,1590,1758],mag:[1612,1794,2020,2110],malm:[-704,-570,-436]};/* mvH = height of the bridge on the screen; where the columns stand (clear of ways and lorries) */
const mvG=c=>c.id==='ose'?{g0:9,w:7.5,E:24,T:18}:{g0:7,w:6.5,E:20,T:14.5};
/* the far rail of the billet crane ends over the reheating furnace: no column through its roof there, a brace from the last column instead */
const mvCols=(id,top)=>id==='mag'&&top?MVX.mag.filter(x=>x<2100):MVX[id];
const mvAl={};/* how solid each bridge is drawn: it fades while the player is under it */
/* 5o draws the bridge's shadow at a fixed 34 to the right: too near for this height. An empty size keeps it away; ours is below */
LK.crnGeo=()=>({ose:false,g0:0,g1:-2,wk:0,EW:0,rt:0,rb:0,TW:0,TT:0,TB:0});
LK.crnBeaconPt=c=>({x:c.x+mvG(c).T-5,y:c.y-mvH(c.id)-24});
LK.crnCabPt=c=>{const MVH=mvH(c.id),st=crnStyle(),G=mvG(c);if(st==='fut')return null;return st==='auto'?{x:c.x+G.g0+G.w+3,y:c.d.y1-MVH-22,remote:1}:{x:c.x-G.g0-G.w-9,y:c.d.y1-MVH+18}};
/* on the floor the runway leaves only the feet of its columns */
LK.crnRunway=(f,id,stF)=>{const c=CRN[id];if(!c)return;const k=CRm[id];if(!k||!k.built())return;const fut=(stF||crnStyle())==='fut';for(const y of crnRails(id,c))for(const x of mvCols(id,y<c.y0)){f.fillStyle=fut?'rgba(60,80,100,.2)':'rgba(0,0,0,.35)';SK.ell(f,x+3,y+1,13,6);f.fill();f.fillStyle=fut?'#c3cdd6':'#33373d';SK.rr(f,x-9,y-5,18,9,2);f.fill();f.fillStyle=fut?'#eef2f5':'#565d66';SK.rr(f,x-9,y-6,18,7,2);f.fill()}};
/* the rail beam on its columns; floor line y=0 */
function mvRunQ(q,id,st,lvl,top){const MVH=mvH(id),c=CRN[id],P=CRP[st],x0=c.x0-22,x1=c.x1+22,fut=st==='fut',old=st==='e0'||st==='e1',col=fut?'#e9eef2':old?'#5a4a3e':st==='mid'?'#66756c':'#59636e';
 if(id==='mag'&&top){const x=2025;q.fillStyle=lkL(col,-.3);q.beginPath();q.moveTo(x,-MVH+38);q.lineTo(x,-MVH+30);q.lineTo(x+52,-MVH+8);q.lineTo(x+66,-MVH+8);q.fill();q.strokeStyle=lkL(col,.2);q.lineWidth=1.2;q.beginPath();q.moveTo(x,-MVH+30.4);q.lineTo(x+52,-MVH+8.4);q.stroke()}
 for(const x of mvCols(id,top)){/* column: two flanges with a web, or lattice */lkBox(q,x-5,-3,10,5,MVH/OK-8,col,{r:1.5});if(old||st==='mid'){q.strokeStyle='rgba(15,10,8,.4)';q.lineWidth=1.2;q.beginPath();for(let y=-4;y>-MVH+8;y-=9){q.moveTo(x-3.4,y);q.lineTo(x+3.4,y-8);q.moveTo(x+3.4,y);q.lineTo(x-3.4,y-8)}q.stroke()}else{q.fillStyle='rgba(0,0,0,.2)';q.fillRect(x-1,-MVH+8,2,MVH-9);if(!fut)mvHaz(q,x-5,-9,10,5);else{q.fillStyle=FD.TE;q.fillRect(x-4,-9,8,2)}}
  /* bracket */q.fillStyle=lkL(col,-.3);q.beginPath();q.moveTo(x-13,-MVH+8);q.lineTo(x+13,-MVH+8);q.lineTo(x+5,-MVH+17);q.lineTo(x-5,-MVH+17);q.closePath();q.fill()}
 lkBox(q,x0,-4,x1-x0,6,10,col,{z:(MVH-8)/OK,r:1.5});const yt=-MVH-2.4;if(old||st==='mid')CK.rivets(q,x0+4,-MVH+5.4,x1-4,-MVH+5.4,7,lkL(col,.35),1.3);
 q.fillStyle=fut?'#8d99a6':'#22252a';q.fillRect(x0+2,yt,x1-x0-4,3);q.fillStyle=fut?'#ffffff':'#c3cad1';q.fillRect(x0+2,yt-.4,x1-x0-4,1.3);for(const x of[x0,x1-7])lkBox(q,x,-3,7,5,12,fut?'#dfe6ec':'#d8a72a',{z:MVH/OK,r:1.5});if(fut){q.fillStyle=rgba(FD.TE,.8);q.fillRect(x0+4,-MVH+5,x1-x0-8,1.6)}
 mvDirt(q,x0,-MVH-12,x1-x0,MVH+14,fut?0:lvl/3,'run'+id,{rust:old?1:.4})}
/* the bridge: two girders running away from the viewer, walkway with rail, a carriage with wheels at each end, the driver's cab.
   Local: x 0 = centre line, y 0 = the far rail (screen height of the rail's top) */
/* baked short (MVBL long); its middle piece of 130 repeats along the span: patterns go up in 130 (5, 10, 26) */
const MVBL=330,MVBA=90,MVBP=130;
function mvBridgeQ(q,c,st,lvl){const G=mvG(c),P=CRP[st],L=MVBL,{g0,w,E}=G,fut=st==='fut',top=-13,old=st==='e0'||st==='e1';
 const gird=a=>{const y0=top-4,y1=L+top+4,yf=y1+12;const k=q.createLinearGradient(a,0,a+w,0),b=fut?'#eef2f5':P.g;k.addColorStop(0,lkL(b,fut?1:.42));k.addColorStop(.3,lkL(b,fut?.5:.14));k.addColorStop(.72,b);k.addColorStop(1,lkL(b,-.34));
  if(st==='e0'){/* lattice: you see through it */q.strokeStyle=lkL(b,.1);q.lineWidth=1.7;q.beginPath();for(let y=y0+4;y<y1-8;y+=10){q.moveTo(a+1,y);q.lineTo(a+w-1,y+10);q.moveTo(a+w-1,y);q.lineTo(a+1,y+10)}q.stroke();q.fillStyle=lkL(b,.34);q.fillRect(a,y0,1.8,y1-y0);q.fillStyle=lkL(b,-.12);q.fillRect(a+w-1.8,y0,1.8,y1-y0);CK.rivets(q,a+.9,y0+4,a+.9,y1-4,5,'#b5a08a',.9)}
  else{q.fillStyle=k;lkRR(q,a,y0,w,y1-y0,2);q.fill();if(st==='e1'||st==='mid'){CK.rivets(q,a+1.6,y0+4,a+1.6,y1-4,5,lkL(b,.5),1);CK.rivets(q,a+w-1.6,y0+4,a+w-1.6,y1-4,5,lkL(b,.2),1)}else{q.fillStyle='rgba(0,0,0,.16)';for(let y=y0+120;y<y1-60;y+=130)q.fillRect(a,y,w,1)}}
  /* the trolley's rail */q.fillStyle=fut?'#93a1ae':'#2b2e33';q.fillRect(a+w/2-1.2,y0+4,2.4,y1-y0-8);q.fillStyle=fut?'#ffffff':'#ccd3d9';q.fillRect(a+w/2-.8,y0+4,1,y1-y0-8);
  /* its near end */q.fillStyle=mvVG(q,y1-2,yf,lkL(b,-.12),lkL(b,-.5));lkRR(q,a,y1-3,w,yf-y1+3,1.5);q.fill();if(st==='mod'||st==='auto'){mvHaz(q,a,y0+10,w,8);mvHaz(q,a,y1-3,w,8)}if(fut){q.fillStyle=FD.TE;q.fillRect(a+1,y1+3,w-2,2)}};
 const car=y=>{/* end carriage on its two wheels */for(const u of[-1,1]){mvWheel(q,u*(E-7),y-3.6,5,1,fut?'#dfe6ec':old?'#6a5a4c':undefined)}lkBox(q,-E,y-9,2*E,13,11,fut?'#f2f5f8':P.ec,{z:6,r:3});if(st==='mod'||st==='auto'){mvHaz(q,-E+1,y-4.6,8,4);mvHaz(q,E-9,y-4.6,8,4)}else if(fut){q.fillStyle=FD.TE;q.fillRect(-E+3,y-4,2*E-6,1.8)}else CK.rivets(q,-E+4,y-3,E-4,y-3,5,P.rv,1.2);for(const u of[-1,1])mvR(q,u*(E+1.6)-2,y-6,4,5,1.4,fut?'#8d99a6':'#1b1d20')};
 car(0);
 /* walkway on the right with its handrail, power line on the left */if(st!=='e0'||c.id==='ose'){const a=g0+w,yb=L+top+2;q.fillStyle=fut?'rgba(214,224,232,.9)':old?'#6a5138':'#4b525a';q.fillRect(a,top,4.6,yb-top);q.fillStyle='rgba(0,0,0,.28)';for(let y=top+3;y<yb;y+=5)q.fillRect(a,y,4.6,1.2);q.strokeStyle=fut?'#aebbc7':old?'#8a7358':'#f3c63a';q.lineWidth=1.1;q.beginPath();q.moveTo(a+5,top-8);q.lineTo(a+5,yb-8);for(let y=top;y<yb;y+=26){q.moveTo(a+5,y);q.lineTo(a+5,y-8)}q.stroke()}
 q.fillStyle=fut?'#c9d3dc':'#25282d';q.fillRect(-g0-w-2.6,top+4,1.6,L-6);
 gird(-g0-w);gird(g0);
 if(st==='e1'||st==='mid'||st==='mod'){/* the cab hangs under the left girder at the near end */const x=-g0-w-20,yb=L+22,cc=st==='e1'?'#4c5a53':st==='mid'?'#7c8a80':'#e9edf0';q.fillStyle='#2b2e33';q.fillRect(x+5,L-10,2.4,10);q.fillRect(x+15,L-10,2.4,10);lkBox(q,x,yb-16,22,16,38,cc,{r:4});mvR(q,x+2.4,yb-20,17.2,11.4,2.6,'#20272e');q.fillStyle=mvVG(q,yb-20,yb-9,'#a9d2ea','#4d7893');lkRR(q,x+3.6,yb-19,14.8,9,1.8);q.fill();if(st==='mod')mvHaz(q,x+1,yb-4.4,20,3)}
 else if(st==='e0'){const x=-g0-w-19,yb=L+18;lkBox(q,x,yb-14,20,14,4,'#6e5236',{r:1.5});lkRail(q,x+1,yb,x+19,yb,3,'#b48a5a');q.fillStyle='#3a2c20';q.fillRect(x+2,L-12,2,yb-L+4);q.fillRect(x+16,L-12,2,yb-L+4)}
 car(L);if(!fut)mvDirt(q,-E-3,top-12,2*E+6,L+46,lvl/3,'crn'+c.id,{rust:old?1.1:.35})}
function mvBridgePut(s,x,y,L){const cut=(a,h,to)=>{if(y+to+h<VY0||y+to>VY1)return;g.drawImage(s.e,0,(a+40)*2,s.w*2,h*2,x-46,y+to,s.w,h)};cut(-40,40+MVBA,-40);const e=L-(MVBL-MVBA-MVBP);for(let t=MVBA;t<e;t+=MVBP){const h=min(MVBP,e-t);cut(MVBA-1,h+1,t-1)}cut(MVBA+MVBP,MVBL-MVBA-MVBP+30,e)}
/* the trolley: hoist drum, gearbox and motor on a frame; origin = middle of its foot on the girders */
function mvTrolleyQ(q,c,st,lvl){const T_=mvG(c).T,P=CRP[st],fut=st==='fut',old=st==='e0'||st==='e1',b=fut?'#f4f7f9':P.g;for(const u of[-1,1])for(const y of[-6,8])mvR(q,u*(T_-4)-2.4,y-3,4.8,6,2,'#17191c');
 if(fut){lkBox(q,-T_,-11,2*T_,20,13,'#f2f5f8',{z:2,r:7});mvR(q,-T_+4,1.6,2*T_-8,5,2.4,'#1c2933');q.fillStyle=FPAL.c;q.fillRect(-T_+7,3.2,2*T_-14,1.8);mvR(q,-T_+5,-15,2*T_-16,9,3,'#c3cdd6');q.fillStyle='#8d99a6';for(let x=-T_+7;x<T_-13;x+=3)q.fillRect(x,-14,1.2,7);lkCyl(q,T_-5,-4,2.8,5,'#8d99a6',{z:15});return}
 lkBox(q,-T_,-11,2*T_,21,6,b,{z:2,r:2});if(st==='mod'||st==='auto')mvHaz(q,-T_+.6,5.2,2*T_-1.2,3.4);else CK.rivets(q,-T_+3,6.8,T_-3,6.8,4,lkL(b,.5),1.1);
 const dw=T_*1.15;mvR(q,-T_+2,-14,2.6,14,1,'#2a2d32');mvR(q,-T_+3.4+dw,-14,2.6,14,1,'#2a2d32');mvTube(q,-T_+4,-7.4,dw,6,old?'#8b8076':'#aab2bb',1);if(c.id==='ose'){mvTube(q,-T_+4,1.4,dw,3.6,'#8d959e',1)}
 lkBox(q,T_-10.5,-8,9,12,11,old?'#5b6a61':'#4f7fb0',{z:8,r:2.4});q.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<4;i++)q.fillRect(T_-9+i*2,-6.4,.9,5);lkCyl(q,T_-5,-8,2,4,'#34383d',{z:19});mvDirt(q,-T_-2,-22,2*T_+4,34,lvl/3,'tr'+c.id,{rust:old?1:.3})}
const mvLvl=c=>{const V=CRV[c.id]||(CRV[c.id]={});if(V.mvT==null||T-V.mvT>3||V.mvT>T){V.mvT=T;V.mvL=crnDirtLvl(c)}return V.mvL};
/* early in the frame: the shadow far to the right, runways and bridges in the queue */
function mvCranesEarly(){const sh=dpLook().cr;let any=0;ctx.beginPath();const R=(x,y,w,h)=>ctx.rect(x,y,w,h);
 for(const c of CRANES){if(!c.built())continue;const st=crnStyle(),d=c.d,[rt,rb]=crnRails(c.id,d),G=mvG(c),lvl=mvLvl(c),MVH=mvH(c.id),fut=st==='fut',z=dpH(MVH/OK),ox=z*DPX,oy=z*DPY;
  if(DPK&&inView(c.x+ox,(rt+rb)/2+oy,(rb-rt)/2+60)){any=1;const x=c.x+ox;R(x-G.g0-G.w,rt+oy,G.w,rb-rt);R(x+G.g0,rt+oy,G.w+4,rb-rt);R(x-G.E,rt+oy-6,2*G.E,12);R(x-G.E,rb+oy-6,2*G.E,12);if(!(c.pay&&c.id==='ose'))R(x-G.T,c.y+oy-9,2*G.T,20)}
  for(const y of[rt,rb])if(y+20>VY0&&y-MVH-20<VY1&&d.x1+30>VX0&&d.x0-30<VX1){const top=y===rt,s=mvS('run'+c.id+st+lvl+(top?'t':''),d.x0-26,-MVH-16,d.x1+26,6,q=>mvRunQ(q,c.id,st,lvl,top));lkTall(y+1,null,()=>lkPut(s,0,y))}
  if(inView(c.x,(rt+rb)/2-MVH,(rb-rt)/2+60)&&c.x>VX0-40&&c.x<VX1+40){const u=Math.abs(P.x-c.x)<30&&P.y>rt-MVH&&P.y-44<rb-MVH+20?.5:1,a=mvAl[c.id]=mvAl[c.id]==null?u:mvAl[c.id]+clamp(u-mvAl[c.id],-.05,.05),s=mvS('br'+c.id+st+lvl,-46,-40,46,MVBL+30,q=>mvBridgeQ(q,c,st,lvl));lkTall(1e5+c.x*.001,null,()=>{const x=c.x,cut=c.id==='mag'?clamp((62-Math.abs(x-CLEANP.x))/8,0,1):0,yc=CLEANP.y+CLEANP.r,under=c.id==='ose'&&LADLES.find(l=>l.state!=='carried'&&Math.abs(l.x-x)<3&&Math.abs(l.y-c.y)<3),draw=(k,y0,y1)=>{g.save();
   /* the ladle it is taking or has just set down stays in front of the girders, as when it hangs in the crane */if(under){const X=under.x,Y=under.y-(under.eaZ&&!fut?ease(under.eaZ)*EALIFT:0);g.beginPath();g.rect(x-60,rt-MVH-60,120,rb-rt+160);g.moveTo(X-27,Y-8);g.ellipse(X,Y-8,27,9.5,0,PI,0);g.lineTo(X+21,Y+20);g.ellipse(X,Y+19,21,8,0,0,PI);g.closePath();g.clip('evenodd')}
   if(y0!=null){g.beginPath();g.rect(x-50,y0,100,y1-y0);g.clip()}g.globalAlpha*=k;mvBridgePut(s,x,rt-MVH,rb-rt);g.restore()};
   /* the billet crane parks over the CLEAN ring: there its girders are only a hint, so the price can be read */if(cut>0){draw(a*(1-.76*cut),rt-MVH-60,yc);draw(a,yc,rb+60)}else draw(a)})}}
 if(any){ctx.fillStyle=sh;ctx.fill()}}
LK.drawSweeper=()=>{mvCranesEarly();mvSweep()};
/* how high (screen) the thing under the hook is held when the hook is all the way down: in the bucket's mouth, over the pan, on the heap */
function mvBase(c){const s=c.state,to=s==='toDrop'||s==='lower'||s==='rise';if(c.id==='skrap'&&to)return CS()?20:E_().ch==='bucket'?15:4;if(c.id==='malm')return to?4:0;if(c.id==='mag')return to?0:6;return 0}
const mvRope=(x0,y0,x1,y1,st,w)=>{g.strokeStyle=st==='fut'?'#7f8f9d':'#17181b';g.lineWidth=w||1.5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=.6;g.beginPath();g.moveTo(x0-.4,y0);g.lineTo(x1-.4,y1);g.stroke()};
/* hook block: two sheaves in a housing */
const mvBlock=(st,x,y,w)=>lkPut(mvS('hb'+st+w,-w/2-3,-9,w/2+3,9,q=>{lkBox(q,-w/2,-2,w,5,10,st==='fut'?'#eef2f5':st==='mod'||st==='auto'?'#eab02a':st==='mid'?'#7c8a80':'#5b5048',{r:2.4});for(const u of[-1,1]){mvC(q,u*(w/2-3.4),-.2,2.3,st==='fut'?'#8d99a6':'#1b1d20');mvC(q,u*(w/2-3.4),-.2,1,'#c3cad1')}}),x,y);
LK.crnDraw=c=>{const d=c.d,x=c.x,y=c.y,V=CRV[c.id]||(CRV[c.id]={});crnMotion(c,V);if(!inView(x,y-40,130))return;const st=crnStyle(),fut=st==='fut',id=c.id,sx=V.sx||0,sy=(V.sy||0)*.5,busy=c.state&&c.state!=='idle',hl=1-c.h,G=mvG(c),MVH=mvH(id),ty=y-MVH-11,big=id==='skrap'&&CS();
 const ry=ty+6;/* the ropes leave the trolley here */
 if(id==='ose')mvLadleHook(c,st,x,ry,hl,sx,sy);
 else{const base=mvBase(c),hx=x+sx,my=y+7-base*hl-c.h*24+sy,s0=y+6;/* my = underside of the gear */
  if(DPK){const k=(s0-my)/OK;dpC(hx,s0,big?14:10,2+max(0,k))}
  if(id==='malm')mvGrab(c,st,x,ry,hx,my);else if(id==='mag')mvBeam(c,st,x,ry,hx,my);else if(st==='e0')mvTub(c,x,ry,hx,my);else mvMagnet(c,st,x,ry,hx,my,big)}
 lkPut(mvS('tr'+id+st+mvLvl(c),-24,-28,24,14,q=>mvTrolleyQ(q,c,st,mvLvl(c))),x,ty);
 if(!fut){/* rope on the turning drum */const dw=G.T*1.15,ww=dw*(.35+.6*c.h),x0=x-G.T+4+(dw-ww)/2,p=((V.dr*30)%2.4+2.4)%2.4;g.strokeStyle='rgba(28,24,22,.75)';g.lineWidth=1;g.beginPath();for(let a=x0+p;a<x0+ww;a+=2.4){g.moveTo(a,ty-12.6);g.lineTo(a+.7,ty-2)}g.stroke()}
 {const b=LK.crnBeaconPt(c),on=busy&&(RM||Math.sin(T*9+x*.02)>0);vLamp(b.x,b.y+(fut?2:0),2,fut?'#4fd8ff':'#ffb020',on,1.3)}};
/* a clump of scrap that hangs together: baked in three sizes */
const mvClump=(w,k)=>mvS('clump'+w+'|'+k+(era()<3?0:1),-30,-14,30,26,q=>{const n=10+k*7,L=[];for(let i=0;i<n;i++){const a=hsh(i*3.3+w)*TAU,r=Math.sqrt(hsh(i*5.7));L.push([Math.cos(a)*r*w*1.05,Math.abs(Math.sin(a))*r*(7+k*3.4),4+hsh(i*1.9)*3.6,i])}L.sort((a,b)=>b[1]-a[1]);for(const p of L){if(era()>=3)eaScrap(q,p[0],p[1],p[2]*1.25,hsh(p[3]*3.1),hsh(p[3]*4.7),0,clamp(p[1]*.02-.05,0,.3));else{SK.chunk(q,p[0]+.8,p[1]+1,p[2],hsh(p[3]),'#1f1b1a');SK.chunk(q,p[0],p[1],p[2],hsh(p[3]),lkL(SK.SCRAPC[p[3]%4],.18))}}});
const mvLoadK=c=>{const m=max(1,craneLift());return clamp(Math.ceil(c.load/m*3),1,3)};
function mvMagnet(c,st,x,ry,hx,my,big){const r=big?17:12,h=big?14:11,on=c.load>0,fut=st==='fut',yb=my-(on?6:0),yt=yb-h*OK,hy=yt-13;mvRope(x-3,ry,hx-3,hy,st);mvRope(x+3,ry,hx+3,hy,st);
 /* the cable hangs in a loop */g.strokeStyle=fut?'#8d99a6':'#101113';g.lineWidth=1.7;g.beginPath();g.moveTo(x+8,ry);g.quadraticCurveTo(x+r+9,(ry+yt)/2+6,hx+r*.45,yt-1);g.stroke();
 if(on)lkPut(mvClump(r,mvLoadK(c)),hx,yb+3);
 g.strokeStyle=fut?'#7f8f9d':'#3d4249';g.lineWidth=1.8;g.beginPath();for(const[a,b]of[[-.72,0],[.72,0],[0,.3]]){g.moveTo(hx,hy+3);g.lineTo(hx+a*r,yt+b*r*.7)}g.stroke();
 lkPut(mvS('mg'+st+r,-r-4,-h-8,r+4,r*.42+3,q=>{const b=fut?'#f2f5f8':st==='e1'?'#5b534b':'#4b535d';lkCyl(q,0,0,r,h,b,{bands:[[1,3,fut?FD.TE:st==='mod'||st==='auto'?'#eab02a':'#8b9399',1]],top:lkL(b,.12)});const y=-h*OK;q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=1;q.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.2;q.moveTo(Math.cos(a)*r*.42,y+Math.sin(a)*r*.15);q.lineTo(Math.cos(a)*r*.9,y+Math.sin(a)*r*.32)}q.stroke();lkCyl(q,0,y,r*.36,4,lkL(b,-.1))}),hx,yb);
 if(on&&!RM){g.strokeStyle=`rgba(150,210,255,${.5+.3*Math.sin(T*9)})`;g.lineWidth=2;g.beginPath();g.ellipse(hx,yb+1,r+2,(r+2)*.36,0,0,PI);g.stroke()}
 vLamp(hx+r*.5,yt+1,1.7,on?'#ff5a3c':'#3ad17a',true,on?1.3:.5);mvBlock(st,hx,hy,14)}
/* 1880: a riveted tub on chains */
function mvTub(c,x,ry,hx,my){const hy=my-27;mvRope(x-2.6,ry,hx-2.6,hy,'e0');mvRope(x+2.6,ry,hx+2.6,hy,'e0');g.strokeStyle='#2c2723';g.lineWidth=1.6;g.beginPath();for(const u of[-1,1]){g.moveTo(hx,hy+2);g.lineTo(hx+u*13,my-14)}g.stroke();
 lkPut(mvS('tub',-18,-18,18,6,q=>{lkCone(q,0,-1,10.5,14.5,20,'#7a6353',{k:.42,bands:[[2,3,'#4e4037',1.2],[15,4,'#4e4037',1.2]],open:'#17110e'});irRiv(q,0,-1,11,12.6,.42,12)}),hx,my);if(c.load>0)lkPut(mvClump(10,1),hx,my-17);mvBlock('e0',hx,hy,12)}
/* the ore grab: two shells on a head, open while it goes down to bite or lets go */
function mvGrab(c,st,x,ry,hx,my){const full=c.load>0,s0=c.state,fut=st==='fut';let op=full?(s0==='lower'?1-c.h:0):(s0==='toPick'||s0==='down'||s0==='idle'?1:s0==='up2'?.5:0);op=clamp(op,0,1);/* the shells close and open, they do not jump */{const V=CRV[c.id],d=T-(V.gT||0);V.gT=T;op=V.gO=V.gO==null||d<0||d>.6?op:V.gO+clamp(op-V.gO,-d*5,d*5)}const hy=my-30,a=op*.5;for(const o of[-4,-1.4,1.4,4])mvRope(x+o,ry,hx+o,hy,st,1.2);
 if(full&&op<.7)lkPut(mvS('grabore',-16,-8,16,8,q=>{for(let i=0;i<26;i++){const u=hsh(i*3.7)*2-1,y=-hsh(i*5.1)*5*(1-u*u),r=1.8+hsh(i)*1.8;mvC(q,u*13+.5,y+.7,r,'rgba(30,12,8,.5)');mvC(q,u*13,y,r,['#8a4c39','#6b3a2d','#a35f45'][i%3])}}),hx,my-13);
 const sh=mvS('grab'+st,-20,-20,4,18,q=>{const b=fut?'#eef2f5':st==='e0'||st==='e1'?'#5b5048':st==='mid'?'#7c8a80':'#eab02a';q.fillStyle=lkSide(q,-8,12,b);q.beginPath();q.moveTo(0,-1);q.lineTo(-16,-1);q.quadraticCurveTo(-17,10,-5,14.5);q.lineTo(0,14.5);q.closePath();q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(-16,-1,16,1.4);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(-11,1,1.4,9);q.fillRect(-5.4,1,1.4,12);q.fillStyle='#22252a';q.beginPath();q.moveTo(-5,13);q.lineTo(-3.4,17);q.lineTo(-1.6,14);q.lineTo(0,17);q.lineTo(0,13);q.fill()});
 if(full&&s0==='lower'&&op>.2)SK.parts(12,3.4,7,T,(f,u,v)=>{mvC(g,hx+(u-.5)*12,my-3+f*13,1.4+v*1.4,v>.5?'#8a4c39':'#6b3a2d')});/* the ore runs out of the open shells */
 for(const u of[-1,1]){g.save();g.translate(hx,my-15);g.scale(u,1);g.rotate(a);lkPut(sh,0,0);g.strokeStyle='#2c3036';g.lineWidth=2.2;g.beginPath();g.moveTo(-13,0);g.lineTo(-3,-13+op*2);g.stroke();g.restore()}
 mvBlock(st,hx,hy+4,16)}
/* billets hang under a beam with three magnets */
function mvBeam(c,st,x,ry,hx,my){const n=c.pay?min(6,c.pay.length):0,on=n>0,fut=st==='fut',yb=my-(on?9:0),yt=yb-8;mvRope(x-3,ry,hx-7,yt-9,st);mvRope(x+3,ry,hx+7,yt-9,st);const bl=mvBillet();for(let i=n-1;i>=0;i--)lkPut(bl,hx-14,yb+6.5+floor(i/3)*5.4+(i%3)*2.2-2);
 lkPut(mvS('bm'+st,-22,-14,22,6,q=>{lkBox(q,-19,-3,38,6,7,fut?'#f2f5f8':st==='mod'||st==='auto'?'#eab02a':'#6b767f',{z:7,r:2});for(const o of[-13,0,13]){lkBox(q,o-4.6,-3,9.2,7,8,fut?'#dfe6ec':'#4b535d',{r:1.6})}}),hx,yb);for(const o of[-13,0,13])vLamp(hx+o,yb+1.4,1.3,on?(fut?'#4fd8ff':'#ff5a3c'):'#7f8a94',on,1);
 g.strokeStyle=fut?'#7f8f9d':'#2c3036';g.lineWidth=1.8;g.beginPath();g.moveTo(hx-15,yb-9);g.lineTo(hx,yt-10);g.lineTo(hx+15,yb-9);g.stroke();mvBlock(st,hx,yt-9,14)}
/* the ladle beam: over the mouth, with two arms down to the ladle's trunnions (screen ±31–34 beside L.x, at L.y) */
function mvLadleHook(c,st,x,ry,hl,sx,sy){const L=c.pay,carry=!!L&&L.state==='carried',fut=st==='fut',tr=eaOn()?33.6:31;let bx=x+sx,by=c.y+sy-c.h*20,op=0;
 if(carry){bx=L.x;by=L.y-(L.eaZ&&!fut?ease(L.eaZ)*EALIFT:0)}else{const l=c.job&&c.job.L;op=1.5+4.5*c.h;if(l&&l.arm!=null&&l.eaZ&&!fut)by-=ease(l.eaZ)*EALIFT*hl;if(DPK)dpB(bx-tr,c.y-3,2*tr,7,42/OK)}
 const Y=by-31;for(const o of[-7,-3,3,7])mvRope(x+o*.8,ry,bx+o,Y-6,st,1.3);
 const col=fut?'#eef2f5':st==='e0'||st==='e1'?'#6b5a4c':st==='mid'?'#7c8a80':'#eab02a',arm=mvS('larm'+st,-8,-32,8,8,q=>{lkBox(q,-3.6,-1,7.2,4,42,lkL(col,-.12),{r:1.6});q.fillStyle='rgba(0,0,0,.25)';q.fillRect(-.6,-22,1.2,18);/* the hook's claw round the trunnion */q.strokeStyle=fut?'#5b6a78':'#23262b';q.lineWidth=3.6;q.lineCap='round';q.beginPath();q.arc(0,-1,4.6,-.1,PI*1.05);q.stroke();q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=1;q.beginPath();q.arc(0,-1,5.4,PI*.35,PI*.95);q.stroke()});
 for(const u of[-1,1]){g.save();g.translate(bx+u*(tr+op),by);g.scale(u,1);lkPut(arm,0,0);g.restore()}
 lkPut(mvS('lbeam'+st+tr,-tr-12,-14,tr+12,10,q=>{lkBox(q,-tr-7,-3,2*tr+14,7,11,col,{r:2.6});if(st==='mod'||st==='auto'){mvHaz(q,-tr-6,-1.6,10,5);mvHaz(q,tr-4,-1.6,10,5)}else if(fut){q.fillStyle=FD.TE;q.fillRect(-tr,1,2*tr,1.8)}else CK.rivets(q,-tr-2,1,tr+2,1,6,lkL(col,.5),1.5)}),bx,Y);mvBlock(st,bx,Y-6,20)}
/* the driver behind the cab's window; with radio control he stands at the end of the walkway */
LK.crnDriver=(c,col)=>{const p=LK.crnCabPt(c);if(!p||!inView(p.x,p.y,40))return;const[rt,rb]=crnRails(c.id,c.d),MVH=mvH(c.id);if(p.remote){lkPut(mvS('rem'+col,-8,-20,8,6,q=>{mvR(q,-4.6,-7,9.2,10,3.4,lkL(col,0));mvC(q,0,-10,4.4,'#e9b48c');q.fillStyle='#f6f4ee';q.beginPath();q.arc(0,-11,4.8,PI,0);q.fill();mvR(q,-3.6,-3,7.2,3.4,1,'#2b2f35')}),p.x,p.y);return}
 const X=c.x-mvG(c).g0-mvG(c).w-9,Y=rb-MVH+(crnStyle()==='e0'?8:9);g.save();if(crnStyle()!=='e0'){lkRR(g,X-7.4,Y-6,14.8,9,1.8);g.clip()}lkPut(mvS('drv'+col,-8,-10,8,10,q=>{mvR(q,-5,0,10,9,3.4,lkL(col,0));mvC(q,0,-2,3.8,'#e9b48c');q.fillStyle='#f6f4ee';q.beginPath();q.arc(0,-2.8,4.2,PI,0);q.fill()}),X,Y+1);g.restore()};

/* =================================== SHADOWS OF WHAT STANDS STILL =================================== */
DPG.push(A=>{if(!LOOK)return;for(const c of CRANES){if(!c.built())continue;const z=mvH(c.id)/OK,d=c.d;for(const y of crnRails(c.id,d)){const r=dpRect(d.x0-22,y-2,d.x1-d.x0+44,4,z);A([r,r.map(p=>[p[0]+.01,p[1]])]);for(const x of mvCols(c.id,y<d.y0))A(dpBar(x,y,0,x,y,z,3.5))}}});


