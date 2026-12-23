/* ================= 5j – floor dirt v2 (agent A): the concrete floor gets used, worn and dirty =================
   No overlay filter: discrete decals baked into 240 px world chunks, driven by the amount model in 5c (DU dust by kind, WEAR
   traffic) and by the age of the works (era). Everything is seeded per save (dirtSeed), so every playthrough looks different.
   Layers, bottom to top (the way a real melt shop / rolling mill floor looks):
     1 the concrete itself – grime packed into the slab joints, hairline cracks running joint to joint, spalled slab corners,
       saw-cut repair patches and steel plates laid over the worst spots (only where wear has been heavy; never over rails,
       bays or markings: a mask read from the baked floor keeps them on plain concrete)
     2 traffic – worn, darkened lanes along the routes people and vehicles really use (WEAR), rubber tyre streaks, skid and
       heel scuffs; WMAX remembers the heaviest wear, so a lane the sweeper washed still shows faintly (permanent wear)
     3 dust – clustered drifts by kind (ash grey, soot black, oxide red, rust brown), piled against the hall walls and into
       the corners, merging into a cover where it is heavy, with loose grains; tyre treads cut clean lanes through it
     4 stains – oil under parked vehicles and hydraulic machines, rust rings and bar marks where steel has lain
     5 after the sweeper – a damp darker sheen for a few minutes, then faint swirl marks from the rotating brushes
   Cost: chunks are baked once and drawn as images (device-pixel aligned, no seams); a chunk is re-baked only when the quantised
   amounts under it change (signature), a few per frame at most. Level of detail by zoom, LRU cache under ~10.5 MB (+ ~1 MB atlases). */
const DF={CW:240,CC:10,M:4,cache:new Map(),pool:[],mem:0,MEMCAP:10.5e6,gen:1,seed:0,atl:null,rr:0,frame:0,wmT:0,ids:0,
 st:{t:0,bake:0,bakes:0,frames:0,maxf:0,stale:0},zs:null,spots:null,mask:null,mok:null,
 urg:new Set(),wmax:new Float32Array(GN),damp:new Float32Array(GN).fill(-1e9)};
DF.CNX=Math.ceil(GNX/DF.CC);DF.CNY=Math.ceil(GNY/DF.CC);
DF.MBX=Math.ceil(GNX*GC/8);DF.MBY=Math.ceil(GNY*GC/8);DF.mask=new Uint8Array(DF.MBX*DF.MBY);DF.mok=new Uint8Array(DF.CNX*DF.CNY);
/* ---------- seeded random and noise (per save) ---------- */
function dfRng(a,b,c){let s=(DF.seed^Math.imul(a|0,0x9E3779B1)^Math.imul((b|0)+0x632BE5AB,0x85EBCA77)^Math.imul((c|0)+0x1B873593,0xC2B2AE35))>>>0;
 return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const dfH=(a,b,c)=>dfRng(a,b,c)();
function dfNoise(x,y,sc,k){const u=x/sc,v=y/sc,i=floor(u),j=floor(v),fx=u-i,fy=v-j,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
 return lerp(lerp(dfH(i,j,k),dfH(i+1,j,k),sx),lerp(dfH(i,j+1,k),dfH(i+1,j+1,k),sx),sy)}
/* how old and used the works is: the old eras are worn, the future plants (≥8) have new, tidy floors */
const dfAge=()=>FUT()?0:clamp(.35+.65*dirt(),0,1);
/* ---------- the per-cell amounts, quantised (the same numbers drive the signature and the bake) ---------- */
function dfPack(c){const d0=DU[0][c],d1=DU[1][c],d2=DU[2][c],d3=DU[3][c],t=d0+d1+d2+d3,qd=Math.round(min(1,t)*12);
 const qw=Math.round(min(1,WEAR[c])*12),qm=Math.round(min(1,DF.wmax[c])*12),age=T-DF.damp[c],dp=age<40?3:age<90?2:age<160?1:0,sw=age<900?1:0;
 let k=0;if(qd>0){k=Math.round(d0/t*4)|Math.round(d1/t*4)<<3|Math.round(d2/t*4)<<6|Math.round(d3/t*4)<<9}
 return qd|qw<<4|qm<<8|dp<<12|sw<<14|k<<15}
/* ---------- zones, hot spots and the plain-concrete mask (refreshed when the floor is re-baked) ---------- */
/* dust as it lies on dark concrete: duller than the airborne colours in 5c */
const DFC=[[116,112,104],[34,32,31],[106,66,50],[94,74,60]];
const DF_OIL={skrap:1,ovn:.55,strang:.8,vv:1,tc:.7,gjv:.6,stel:.8,nett:.6,kob:.8,utlast:1,salg1:1,salg2:1,rj:.5,rjsup:.4,sup:.5,lf:.6,blokk:.5,endl:.8,byp:.6,rob:.4,qa:.3,dri:.4,esf:.5};
const DF_RUST={skrap:1,strang:.6,blokk:.7,salg1:.8,vv:.7,tc:.8,stel:.6,nett:.6,kob:.8,salg2:.8,utlast:1,endl:.5,rj:.3};
const DF_PLATE={skrap:1,ovn:1,rj:1,rjsup:.6,sup:.6,blokk:.8,strang:.6,vv:.7,utlast:.5,lf:.5};
function dfZones(){if(DF.zs)return DF.zs;DF.zs=[];for(const z of ZONES){let on=false;try{on=zoneShown(z)&&!zoneClr(z)}catch(e){}if(!on)continue;
  const zd=ZDUST[z.id];DF.zs.push({z,heavy:zd?zd[1]:.2,oil:DF_OIL[z.id]||0,rust:DF_RUST[z.id]||0,plate:DF_PLATE[z.id]||0})}
 /* places where vehicles stand or wait: oil drips there */
 const sp=[],add=(p,n,R)=>{if(p&&isFinite(p.x)&&isFinite(p.y))sp.push({x:p.x,y:p.y,n,R})};
 try{add(POS.truck1,4,40);if(B_('stel'))add({x:POS.truck2.x+60,y:POS.truck2.y},4,60);for(const p of POS.park||[])add(p,2,26);add(POS.stand,2,24);
  if(B_('tog'))add({x:POS.tog.x+120,y:POS.tog.y},3,70);add({x:POS.F.x+150,y:POS.F.y+60},2,40);add(POS.slagp,2,50);
  if(B_('vv')){add(POS.vv,3,60);add(POS.kb,2,40)}if(B_('strang'))add(POS.strang,2,50);if(B_('kob'))add(POS.kob,2,50)}catch(e){}
 DF.spots=sp;try{DF.rings=ringSpots()}catch(e){DF.rings=[]}
 /* the zone name plates are baked into the floor: keep them clear */
 DF.clear=[];for(const o of DF.zs){try{const p=zonePlate0(o.z);DF.clear.push([p.x-3,p.y-3,plateW(p)+6,p.h+6])}catch(e){}}return DF.zs}
function dfZoneAt(x,y){for(const o of DF.zs)if(x>=o.z.x0&&x<o.z.x1&&y>=o.z.y0&&y<o.z.y1)return o;return null}
const dfNearRing=(x,y,m)=>{for(const p of DF.rings)if(Math.abs(p[0]-x)<52+m&&Math.abs(p[1]-y)<52+m)return true;return false};
/* plain = untouched concrete in the baked floor (not rails, sleepers, bays' walls, zone borders, markings, the future floors) */
function dfPlainPx(r,g,b){return Math.abs(r-55)<21&&Math.abs(g-60)<21&&Math.abs(b-68)<21&&Math.abs((r-55)-(b-68))<22}
function dfMaskChunk(ci,cj){if(ci<0||cj<0||ci>=DF.CNX||cj>=DF.CNY)return;const k=cj*DF.CNX+ci;if(DF.mok[k])return;DF.mok[k]=1;const tm=performance.now();
 const CW=DF.CW,x0=GX0+ci*CW,y0=cj*CW,bx0=ci*CW/8,by0=cj*CW/8,nb=CW/8;
 for(let j=0;j<nb;j++)for(let i=0;i<nb;i++){const q=(by0+j)*DF.MBX+bx0+i;if(q<DF.mask.length)DF.mask[q]=2}
 /* read a half-size copy in a canvas of our own (willReadFrequently): getImageData on the floor tiles themselves would make
    the browser move them off the GPU */
 if(!DF.mcv){DF.mcv=dfCv(CW/2,CW/2);DF.mcx=DF.mcv.getContext('2d',{willReadFrequently:true})}const mc=DF.mcx;
 const read=(cv,sx,sy,wx,wy,w,h)=>{if(w<=0||h<=0||!mc)return;let im;const W2=Math.ceil(w/2),H2=Math.ceil(h/2);
  try{mc.globalCompositeOperation='copy';mc.imageSmoothingEnabled=true;mc.drawImage(cv,sx,sy,w,h,0,0,w/2,h/2);mc.globalCompositeOperation='source-over';im=mc.getImageData(0,0,W2,H2)}catch(e){return}if(!im||!im.data)return;const d=im.data;
  for(let by=0;by<h;by+=8)for(let bx=0;bx<w;bx+=8){let ok=true;for(let yy=1;yy<4&&ok;yy+=2)for(let xx=1;xx<4;xx+=2){const X=(bx>>1)+xx,Y=(by>>1)+yy;if(X>=W2||Y>=H2){ok=false;break}const o=(Y*W2+X)*4;if(!dfPlainPx(d[o],d[o+1],d[o+2])){ok=false;break}}
   const mx=((wx+bx-GX0)>>3),my=((wy+by)>>3);if(mx>=0&&my>=0&&mx<DF.MBX&&my<DF.MBY)DF.mask[my*DF.MBX+mx]=ok?1:2}};
 const wy1=min(y0+CW,WH);
 if(y0<WHM){const ya=y0,yb=min(wy1,WHM);if(FT.length){for(const t of FT){const tx0=GX0+t.x0,a=max(x0,tx0),b=min(x0+CW,tx0+t.width);if(b>a)read(t,a-tx0,ya,a,ya,b-a,yb-ya)}}
  else if(fc.width>1)read(fc,x0-GX0,ya,x0,ya,min(CW,WW-x0),yb-ya)}
 if(wy1>WHM&&x0<OUTX){const ya=max(y0,WHM);read(fc2,x0-WX0,ya-WHM,x0,ya,min(CW,OUTX-x0),wy1-ya)}const dm=performance.now()-tm;if(dm>(DF.st.mkMax||0))DF.st.mkMax=dm}
const dfPlainPt=(x,y)=>{const mx=(x-GX0)>>3,my=y>>3;return mx>=0&&my>=0&&mx<DF.MBX&&my<DF.MBY&&DF.mask[my*DF.MBX+mx]===1};
function dfPlainRect(x0,y0,x1,y1){for(let y=y0;y<=y1+7;y+=8)for(let x=x0;x<=x1+7;x+=8)if(!dfPlainPt(min(x,x1),min(y,y1)))return false;return true}
/* ---------- sprite atlases (regenerated per save seed): dust by kind, oil, rust, scuffs, damp ---------- */
function dfCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function dfShape(r,lob){const n=22,P=[r()*TAU,r()*TAU,r()*TAU],k1=2+floor(r()*3),k2=4+floor(r()*4),J=[];for(let i=0;i<n;i++)J.push((r()-.5)*.14*lob);return{n,P,k1,k2,J,lob}}
function dfBlob(g,cx,cy,R,s,sx,sy){const n=s.n,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,rad=R*(1+.24*s.lob*Math.sin(s.k1*a+s.P[0])+.12*s.lob*Math.sin(s.k2*a+s.P[1])+.06*Math.sin(9*a+s.P[2])+s.J[i]);pts.push([cx+Math.cos(a)*rad*(sx||1),cy+Math.sin(a)*rad*(sy||1)])}
 const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];g.beginPath();let p=m(pts[0],pts[1]);g.moveTo(p[0],p[1]);for(let i=1;i<=n;i++){const a=pts[i%n],q=m(a,pts[(i+1)%n]);g.quadraticCurveTo(a[0],a[1],q[0],q[1])}g.closePath()}
const dfRGB=(c,k)=>`rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`;
function dfAtlas(){const r=dfRng(9001,7,3),A={dust:[[],[],[],[]],oil:[],rust:[],scuff:[],damp:null};
 /* dust: a feathered irregular blob (crisp core, soft rim), pitted, with darker and lighter grains of the same material */
 for(let v=0;v<10;v++){const sh=dfShape(r,v<6?.7:1.1),gr=[];for(let i=0;i<110;i++)gr.push([r(),r(),r(),r()]);
  for(let k=0;k<4;k++){const c=dfCv(64,64),g=c.getContext('2d');if(!g){A.dust[k].push(c);continue}const col=DFC[k];
   for(const[sc,a]of[[1,.2],[.86,.28],[.7,.38],[.52,.5]]){g.fillStyle=`rgba(255,255,255,${a})`;dfBlob(g,32,32,22*sc,sh,v>=6?1.15:1,v>=6?.8:1);g.fill()}
   g.globalCompositeOperation='destination-out';for(let i=0;i<60;i++){const q=gr[i];g.fillStyle=`rgba(0,0,0,${.25+.5*q[2]})`;g.beginPath();g.arc(8+q[0]*48,8+q[1]*48,.5+q[3]*1.3,0,TAU);g.fill()}
   g.globalCompositeOperation='source-in';g.fillStyle=dfRGB(col,1);g.fillRect(0,0,64,64);
   g.globalCompositeOperation='source-atop';for(let i=60;i<110;i++){const q=gr[i];g.fillStyle=dfRGB(col,q[2]<.5?.55:1.3);g.fillRect(6+q[0]*52,6+q[1]*52,.8+q[3]*1.4,.8+q[3]*1.2)}
   /* loose grains just outside the drift */g.globalCompositeOperation='source-over';for(let i=0;i<14;i++){const q=gr[i],a=q[0]*TAU,d=20+q[1]*9;g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${.35+.4*q[2]})`;g.fillRect(32+Math.cos(a)*d,32+Math.sin(a)*d,1+q[3],1+q[3])}
   A.dust[k].push(c)}}
 /* oil: a soaked halo, a dark body with a darker dried rim, a faint rainbow sheen, satellite drips */
 for(let v=0;v<8;v++){const c=dfCv(96,96),g=c.getContext('2d');A.oil.push(c);if(!g)continue;const sh=dfShape(r,.55),R=18+r()*8;
  g.fillStyle='rgba(30,24,18,.22)';dfBlob(g,48,48,R*1.45,sh);g.fill();
  for(const[sc,a]of[[1,.3],[.82,.3],[.6,.3]]){g.fillStyle=`rgba(7,7,9,${a})`;dfBlob(g,48,48,R*sc,sh);g.fill()}
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.4;dfBlob(g,48,48,R,sh);g.stroke();
  const da=r()*TAU;for(let i=0;i<2+floor(r()*4);i++){const d=R*(1.1+i*.32+r()*.2),x=48+Math.cos(da+(r()-.5)*.5)*d,y=48+Math.sin(da+(r()-.5)*.5)*d,rr=1.5+r()*3.5*(1-i*.15);g.fillStyle='rgba(8,8,10,.55)';g.beginPath();g.ellipse(x,y,rr,rr*(.6+r()*.4),r()*PI,0,TAU);g.fill()}
  for(const[col,w]of[['rgba(150,110,190,.16)',2.2],['rgba(100,170,160,.13)',1.6],['rgba(200,170,90,.1)',1.2]]){const a0=r()*TAU,rr=R*(.3+r()*.4);g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(48+(r()-.5)*R*.4,48+(r()-.5)*R*.4,rr,rr*.7,r()*PI,a0,a0+1.2+r()*1.6);g.stroke()}}
 /* rust: rings left by coils / bundles / scrap and straight bar marks from billets and rebar lying on the floor */
 const RC=['112,64,36','128,74,42','92,54,32','118,82,54'];
 for(let v=0;v<10;v++){const c=dfCv(64,64),g=c.getContext('2d');A.rust.push(c);if(!g)continue;g.lineCap='round';
  if(v<6){const n=1+floor(r()*3);for(let i=0;i<n;i++){const cx=32+(r()-.5)*10,cy=32+(r()-.5)*10,R=8+r()*15;g.fillStyle=`rgba(${RC[i%4]},.07)`;g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
    let a=r()*TAU;const end=a+TAU;while(a<end){const l=.6+r()*2.2;g.strokeStyle=`rgba(${RC[floor(r()*4)]},${.22+r()*.3})`;g.lineWidth=.8+r()*1.8;g.beginPath();g.arc(cx,cy,R+(r()-.5)*1.2,a,min(end,a+l));g.stroke();a+=l+.3+r()*1.1}}}
  else{const n=2+floor(r()*4),ang=(r()-.5)*.1,len=36+r()*20;for(let i=0;i<n;i++){const y=32+(i-(n-1)/2)*(4+r()*3),x0=32-len/2+(r()-.5)*6,x1=32+len/2+(r()-.5)*6;g.strokeStyle=`rgba(${RC[floor(r()*4)]},${.3+r()*.3})`;g.lineWidth=1.5+r()*2;
    g.beginPath();g.moveTo(x0,y+x0*ang);g.lineTo(x1,y+x1*ang);g.stroke()}}
  for(let i=0;i<16;i++){g.fillStyle=`rgba(${RC[floor(r()*4)]},${.25+r()*.4})`;g.fillRect(8+r()*48,8+r()*48,.8+r()*1.6,.8+r()*1.6)}}
 /* scuffs: tyre skids while turning, heel and pallet marks */
 for(let v=0;v<8;v++){const c=dfCv(40,40),g=c.getContext('2d');A.scuff.push(c);if(!g)continue;g.lineCap='round';const n=1+floor(r()*3);
  for(let i=0;i<n;i++){const R=10+r()*16,a0=r()*TAU,l=.4+r()*.9,ox=20+(r()-.5)*8-Math.cos(a0+l/2)*R,oy=20+(r()-.5)*8-Math.sin(a0+l/2)*R;g.strokeStyle=`rgba(8,8,10,${.3+r()*.35})`;g.lineWidth=1+r()*2.2;g.beginPath();g.arc(ox,oy,R,a0,a0+l);g.stroke()}
  if(v>=5)for(let i=0;i<4;i++){g.fillStyle=`rgba(8,8,10,${.25+r()*.3})`;g.beginPath();g.ellipse(10+r()*20,10+r()*20,1.5+r()*2.5,.8+r()*1.2,r()*PI,0,TAU);g.fill()}}
 {const c=dfCv(64,64),g=c.getContext('2d');A.damp=c;if(g){const sh=dfShape(r,1);for(const[sc,a]of[[1,.25],[.8,.3],[.6,.35]]){g.fillStyle=`rgba(18,30,42,${a})`;dfBlob(g,32,32,24*sc,sh);g.fill()}}}
 return A}
/* ---------- baking one chunk ---------- */
const DFB={s:1,ox:0,oy:0,g:null};
function dfStamp(img,x,y,rot,sx,sy,a){if(a<=.01)return;const g=DFB.g,s=DFB.s,c=Math.cos(rot)*s,n=Math.sin(rot)*s;g.setTransform(c*sx,n*sx,-n*sy,c*sy,(x-DFB.ox)*s,(y-DFB.oy)*s);g.globalAlpha=min(1,a);g.drawImage(img,-img.width/2,-img.height/2)}
function dfWorld(){const g=DFB.g,s=DFB.s;g.setTransform(s,0,0,s,-DFB.ox*s,-DFB.oy*s);g.globalAlpha=1}
const DFAX=[[1,0],[1,1],[0,1],[-1,1]];
function* dfBakeG(cv,lod,ci,cj){const CW=DF.CW,CC=DF.CC,M=DF.M,s=lod,g=cv.getContext('2d');if(!g)return;DFB.g=g;DFB.s=s;DFB.ox=GX0+ci*CW;DFB.oy=cj*CW;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){dfMaskChunk(ci+a,cj+b);yield}
 let YC=0;const RW=CC+2*M,i0=ci*CC-M,j0=cj*CC-M,Q=new Int32Array(RW*RW);
 for(let j=0;j<RW;j++)for(let i=0;i<RW;i++){const I=i0+i,J=j0+j;Q[j*RW+i]=I<0||J<0||I>=GNX||J>=GNY?0:dfPack(J*GNX+I)}
 const q=(i,j)=>i<0||j<0||i>=RW||j>=RW?0:Q[j*RW+i],AGE=dfAge(),fut=FUT(),wx0=DFB.ox,wy0=DFB.oy,wx1=wx0+CW,wy1=wy0+CW,A=DF.atl;
 const cellX=I=>GX0+I*GC+GC/2,cellY=J=>J*GC+GC/2;
 const dustCol=v=>{const k=v>>15;let w=[k&7,k>>3&7,k>>6&7,k>>9&7],t=w[0]+w[1]+w[2]+w[3];if(!t){w=[1,0,0,0];t=1}let R=0,G=0,B=0;for(let n=0;n<4;n++){R+=DFC[n][0]*w[n];G+=DFC[n][1]*w[n];B+=DFC[n][2]*w[n]}return[R/t,G/t,B/t,w,t]};
 dfWorld();
 /* ---- 1 the concrete: patches & plates (2×2 slab blocks), joints, cracks, spalls ---- */
 if(AGE>0){const S0=24,SL=48;
  const permAt=(x,y)=>{const I=floor((x-GX0)/GC),J=floor(y/GC),v=q(I-i0,J-j0),zo=dfZoneAt(x,y),hv=zo?zo.heavy:.25;return{v,zo,p:AGE*(.12+.3*min(1.2,hv))*(.4+1.2*dfNoise(x,y,300,5))+.9*((v>>8&15)/12)}};
  /* repair patches and steel plates */
  for(let by=floor((wy0-96-S0)/96);by<=floor((wy1-S0)/96);by++)for(let bx=floor((wx0-96-S0)/96);bx<=floor((wx1-S0)/96);bx++){if(++YC>8){YC=0;yield}const X=S0+bx*96,Y=S0+by*96;if(X>wx1||Y>wy1||X+96<wx0||Y+96<wy0)continue;
   const r=dfRng(bx,by,31),u=r(),P=permAt(X+48,Y+48);if(u>P.p*.32)continue;const rp=r(),plate=P.zo&&P.zo.plate&&(P.v>>8&15)>=2&&rp<.25+.5*P.zo.plate;/* plates only where the traffic has been heavy */
   if(plate){const w=36+r()*34,h=30+r()*26,x=X+8+r()*(96-16-w),y=Y+8+r()*(96-16-h),rot=(r()-.5)*.1;if(!dfPlainRect(x-6,y-6,x+w+6,y+h+6)||dfNearRing(x+w/2,y+h/2,w/2))continue;
    g.save();g.translate(x+w/2,y+h/2);g.rotate(rot);const x0=-w/2,y0=-h/2,base=['#4a4642','#44464a','#4b4136','#3f4247'][floor(r()*4)];
    g.fillStyle='rgba(0,0,0,.38)';g.fillRect(x0+1.5,y0+2,w,h);g.fillStyle=base;g.fillRect(x0,y0,w,h);g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();
    for(let i=0;i<4+floor(r()*6);i++){g.fillStyle=`rgba(${120+r()*40|0},${62+r()*20|0},${30+r()*14|0},${.15+r()*.25})`;g.beginPath();g.ellipse(x0+r()*w,y0+r()*h,3+r()*12,2+r()*7,r()*PI,0,TAU);g.fill()}
    const sa=(r()-.5)*.5;g.strokeStyle='rgba(215,215,220,.10)';g.lineWidth=.7;for(let i=0;i<6+floor(r()*8);i++){const cx=x0+r()*w,cy=y0+r()*h,l=6+r()*22;g.beginPath();g.moveTo(cx-Math.cos(sa)*l/2,cy-Math.sin(sa)*l/2);g.lineTo(cx+Math.cos(sa)*l/2,cy+Math.sin(sa)*l/2);g.stroke()}
    const kind=r();if(kind<.35){g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;for(let yy=y0+3;yy<y0+h;yy+=6)for(let xx=x0+3+((yy-y0)/6&1)*3;xx<x0+w;xx+=6){const o=((xx+yy)/3&1)?1:-1;g.beginPath();g.moveTo(xx-1.6,yy-1.6*o);g.lineTo(xx+1.6,yy+1.6*o);g.stroke()}}
    g.restore();g.strokeStyle='rgba(255,255,255,.09)';g.lineWidth=1;g.beginPath();g.moveTo(x0,y0+h);g.lineTo(x0,y0);g.lineTo(x0+w,y0);g.stroke();g.strokeStyle='rgba(0,0,0,.45)';g.beginPath();g.moveTo(x0+w,y0);g.lineTo(x0+w,y0+h);g.lineTo(x0,y0+h);g.stroke();
    if(kind>=.35&&kind<.7){g.fillStyle='#26272a';for(const[a,b]of[[3.5,3.5],[w-3.5,3.5],[3.5,h-3.5],[w-3.5,h-3.5]]){g.beginPath();g.arc(x0+a,y0+b,1.7,0,TAU);g.fill()}g.fillStyle='rgba(255,255,255,.12)';for(const[a,b]of[[3.5,3.5],[w-3.5,3.5],[3.5,h-3.5],[w-3.5,h-3.5]])g.fillRect(x0+a-1,y0+b-1.2,1,1)}
    else if(kind>=.7){g.setLineDash([1.6,1.2]);g.strokeStyle='rgba(170,160,140,.32)';g.lineWidth=1.6;g.strokeRect(x0-.8,y0-.8,w+1.6,h+1.6);g.setLineDash([])}
    g.restore()}
   else{let x,y,w,h;const t=r();if(t<.4){x=X+(r()<.5?0:48);y=Y+(r()<.5?0:48);w=48;h=48}else if(t<.6){x=X;y=Y+(r()<.5?0:48);w=96;h=48}else{w=18+r()*44;h=14+r()*36;x=X+4+r()*(88-w);y=Y+4+r()*(88-h)}
    if(!dfPlainRect(x+1,y+1,x+w-1,y+h-1)||dfNearRing(x+w/2,y+h/2,w/2))continue;const lighter=r()<.6;
    g.fillStyle=lighter?`rgba(150,152,150,${.07+r()*.06})`:`rgba(0,0,0,${.1+r()*.08})`;g.fillRect(x,y,w,h);
    for(let i=0;i<floor(w*h/90);i++){g.fillStyle=r()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.14)';g.fillRect(x+r()*w,y+r()*h,1+r(),1+r())}
    g.strokeStyle='rgba(8,8,10,.38)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1);g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(x+1.5,y+h-1.5);g.lineTo(x+1.5,y+1.5);g.lineTo(x+w-1.5,y+1.5);g.stroke()}}
  /* joints: grime packed into the saw cuts between slabs, broken and uneven */
  if(!fut){const sx0=floor((wx0-S0)/SL)-1,sx1=floor((wx1-S0)/SL)+1,sy0=floor((wy0-S0)/SL)-1,sy1=floor((wy1-S0)/SL)+1;g.lineCap='butt';
   for(let sy=sy0;sy<=sy1;sy++)for(let sx=sx0;sx<=sx1;sx++){if(++YC>8){YC=0;yield}const X=S0+sx*SL,Y=S0+sy*SL;
    for(let side=0;side<2;side++){const r=dfRng(sx,sy,61+side),mx=side?X+SL/2:X+SL,my=side?Y+SL:Y+SL/2;if(mx<wx0-SL||mx>wx1+SL||my<wy0-SL||my>wy1+SL)continue;
     const I=floor((mx-GX0)/GC),J=floor(my/GC),v=q(I-i0,J-j0),qd=(v&15)/12,a=AGE*.07+qd*.42+((v>>8&15)/12)*.1;if(a<.03)continue;const col=dustCol(v);
     let t=0;while(t<SL){const l=6+r()*20,t1=min(SL,t+l);if(r()<.82){const px=side?X+(t+t1)/2:X+SL,py=side?Y+SL:Y+(t+t1)/2;if(dfPlainPt(px,py)){g.strokeStyle=`rgba(${col[0]*.5|0},${col[1]*.5|0},${col[2]*.5|0},${min(.85,a*(.5+r()*.8))})`;g.lineWidth=1.2+r()*2.2*(.4+qd);
        g.beginPath();if(side){g.moveTo(X+t,Y+SL+.5);g.lineTo(X+t1,Y+SL+.5)}else{g.moveTo(X+SL+.5,Y+t);g.lineTo(X+SL+.5,Y+t1)}g.stroke()}}t=t1}}}}
  /* cracks joint to joint, sometimes branching; chipped (spalled) slab corners */
  {const sx0=floor((wx0-S0)/SL),sx1=floor((wx1-S0)/SL),sy0=floor((wy0-S0)/SL),sy1=floor((wy1-S0)/SL);g.lineJoin='round';
   for(let sy=sy0;sy<=sy1;sy++)for(let sx=sx0;sx<=sx1;sx++){if(++YC>8){YC=0;yield}const X=S0+sx*SL,Y=S0+sy*SL,r=dfRng(sx,sy,47),u=r(),u2=r(),P=permAt(X+24,Y+24);
    if(u<P.p*(fut?0:.5)){const e0=floor(r()*4),e1=r()<.6?(e0+2)%4:(e0+1+floor(r()*2)*2)%4,pt=(e,t)=>e===0?[X+t*SL,Y]:e===1?[X+SL,Y+t*SL]:e===2?[X+t*SL,Y+SL]:[X,Y+t*SL];
     const A0=pt(e0,.15+r()*.7),A1=pt(e1,.15+r()*.7),n=7+floor(r()*5),pts=[];let ok=true;
     for(let k=0;k<=n;k++){const t=k/n,px=lerp(A0[0],A1[0],t),py=lerp(A0[1],A1[1],t),dx=A1[1]-A0[1],dy=A0[0]-A1[0],dl=hyp(dx,dy)||1,j=(k&&k<n)?(r()-.5)*7*Math.sin(t*PI):0;const p=[px+dx/dl*j+(k&&k<n?(r()-.5)*1.6:0),py+dy/dl*j];if(!dfPlainPt(p[0],p[1]))ok=false;pts.push(p)}
     if(ok){const a=min(.75,.3+P.p*.5),path=()=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length;k++)g.lineTo(pts[k][0],pts[k][1])};
      g.save();g.translate(.7,.8);g.strokeStyle='rgba(150,156,164,.13)';g.lineWidth=.9;path();g.stroke();g.restore();
      g.strokeStyle=`rgba(10,10,12,${a})`;g.lineWidth=.8+r()*.7;path();g.stroke();
      if(r()<.4){const k=1+floor(r()*(n-2)),p=pts[k],ba=Math.atan2(A1[1]-A0[1],A1[0]-A0[0])+(r()<.5?1:-1)*(.6+r()*.6),L=7+r()*12;let bx=p[0],by=p[1];g.lineWidth=.7;g.beginPath();g.moveTo(bx,by);
       for(let m=0;m<3;m++){bx+=Math.cos(ba+(r()-.5)*.8)*L/3;by+=Math.sin(ba+(r()-.5)*.8)*L/3;if(!dfPlainPt(bx,by))break;g.lineTo(bx,by)}g.stroke()}}}
    if(u2<P.p*.35){const cx=X+(r()<.5?0:SL),cy=Y+(r()<.5?0:SL);if(dfPlainPt(cx,cy)&&dfPlainPt(cx+(cx>X?-6:6),cy+(cy>Y?-6:6))){const n=5+floor(r()*3),R=3+r()*4.5;g.beginPath();
      for(let k=0;k<n;k++){const a=k/n*TAU,rr=R*(.55+r()*.6);if(k)g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);else g.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}g.closePath();
      g.fillStyle='rgba(12,12,14,.32)';g.fill();g.strokeStyle='rgba(160,165,172,.09)';g.lineWidth=.8;g.stroke()}}}}}
 yield;
 /* ---- 2 traffic: darkened lanes, rubber streaks, scuffs (under the dust) ---- */
 const lanes=[];
 for(let j=M-3;j<RW-M+3;j++)for(let i=M-3;i<RW-M+3;i++){if(++YC>8){YC=0;yield}const v=Q[j*RW+i],qw=(v>>4&15)/12,qm=(v>>8&15)/12,w0=max(qw,qm*.45);if(w0<.04)continue;const w=min(1,Math.sqrt(w0)*1.05);
  const I=i0+i,J=j0+j,x=cellX(I),y=cellY(J),r=dfRng(I,J,71);let best=0,bs=-1;for(let k=0;k<4;k++){const d=DFAX[k],sc=max((q(i+d[0],j+d[1])>>4&15),(q(i+d[0],j+d[1])>>8&15)*.45)+max((q(i-d[0],j-d[1])>>4&15),(q(i-d[0],j-d[1])>>8&15)*.45);if(sc>bs){bs=sc;best=k}}
  const ang=Math.atan2(DFAX[best][1],DFAX[best][0]),ca=Math.cos(ang),sa=Math.sin(ang);lanes.push([x,y,best,w,qw]);
  dfStamp(A.dust[1][floor(r()*6)],x+(r()-.5)*6,y+(r()-.5)*6,ang+(r()-.5)*.2,1.15+r()*.4,.5+r()*.2,(fut?.08:.3)*w);dfWorld();
  if(fut){dfTracks(g,x,y,best,(x0,y0,x1,y1,t)=>{if(t.n%3)return;g.strokeStyle=`rgba(210,220,230,${.06*w})`;g.lineWidth=1;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()});continue}
}
 /* ---- 3 dust: heavy cover first, then clustered drifts (piled against walls and corners), then loose grains ---- */
 yield;
 /* patchy: a seeded low-frequency field leaves clean stretches between dirty ones; the walls collect it anyway */
 const cells=[];for(let j=M-3;j<RW-M+3;j++)for(let i=M-3;i<RW-M+3;i++){const v=Q[j*RW+i];if((v&15)===0)continue;const I=i0+i,J=j0+j,x=cellX(I),y=cellY(J),qd=(v&15)/12,zo=dfZoneAt(x,y);
  let wall=null;if(zo){const z=zo.z,ds=[[x-z.x0,PI/2,-1,0],[z.x1-x,PI/2,1,0],[y-z.y0,0,0,-1],[z.y1-y,0,0,1]].sort((a,b)=>a[0]-b[0]);if(ds[0][0]<44)wall=ds}
  const nz=dfNoise(x,y,150,7)*.75+dfNoise(x,y,47,8)*.25;let qe=qd*clamp(nz*1.6-.25,0,1.25);if(wall)qe=max(qe,qd*(1.15-wall[0][0]/90)*(.35+.65*clamp(nz*1.3,0,1)));if(qe>.02)cells.push([i,j,v,qe,wall,x,y,I,J])}
 for(const[i,j,v,qe,wall,x,y,I,J]of cells){if(qe<.62)continue;const r=dfRng(I,J,83),col=dustCol(v);
  const k=dfPick(col[3],col[4],r());dfStamp(A.dust[k][floor(r()*10)],x+(r()-.5)*8,y+(r()-.5)*8,r()*TAU,.85+r()*.35,.85+r()*.35,min(.5,(qe-.55)*1.1))}
 for(const[i,j,v,qe,wall,x,y,I,J]of cells){if(++YC>8){YC=0;yield}const r=dfRng(I,J,89),col=dustCol(v);
  const cx=x+(r()-.5)*10,cy=y+(r()-.5)*10,n=1+floor(qe*3);
  for(let s=0;s<n;s++){const thr=.05+r()*.75,a=clamp((qe-thr)*2.4,0,1)*(.45+.35*r());const kk=dfPick(col[3],col[4],r()),vv=floor(r()*10),sz=(.2+r()*.36)*(.7+.5*qe);
   if(a<.02)continue;if(wall&&r()<.8){const W=wall[0],d=W[0];/* a drift along the wall, pushed into it, thicker in a corner */
    const px=x+W[2]*d*.6+(W[2]?0:(r()-.5)*20),py=y+W[3]*d*.6+(W[3]?0:(r()-.5)*20),corner=wall[1][0]<44;dfStamp(A.dust[kk][vv],px,py,W[1]+(r()-.5)*.25,(1.5+r()*1.2)*sz*(corner?1.2:1),(.5+r()*.35)*sz*(corner?1.5:1),min(.72,a*1.05))}
   else dfStamp(A.dust[kk][vv],cx+(r()-.5)*20,cy+(r()-.5)*20,r()*TAU,sz,sz*(.7+r()*.3),a)}
  if(qe>.1){dfWorld();const m=floor(qe*9);for(let s=0;s<m;s++){const kk=dfPick(col[3],col[4],r()),c=DFC[kk],f=r()<.5?.6:1.3;g.fillStyle=`rgba(${clamp(c[0]*f,0,255)|0},${clamp(c[1]*f,0,255)|0},${clamp(c[2]*f,0,255)|0},${.35+r()*.4})`;const z=.7+r()*1.2;g.fillRect(x+(r()-.5)*26,y+(r()-.5)*26,z,z)}}}
 dfWorld();
 /* tyre treads cut lanes through the dust, then leave a little rubber on top */
 if(!fut){g.globalCompositeOperation='destination-out';for(const[x,y,k,w,qw]of lanes){const I=floor((x-GX0)/GC)-i0,J=floor(y/GC)-j0,qd=(q(I,J)&15)/12;if(qd<.1||qw<.08)continue;
   dfTracks(g,x,y,k,(x0,y0,x1,y1,t)=>{if(t.u>.25+qw*1.4)return;g.strokeStyle=`rgba(0,0,0,${min(.9,.3+qw*1.6)*t.dk})`;g.lineWidth=t.wd+1.4;g.setLineDash([2.4,1.5]);g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
    g.setLineDash([]);g.lineWidth=t.wd*.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()})}g.setLineDash([]);g.globalCompositeOperation='source-over'}
 /* rubber on top: tyre lines on fixed lanes (seeded per lane, not per cell), so they run on unbroken from cell to cell; polish; skid scuffs */
 if(!fut)for(const[x,y,best,w,qw]of lanes){if(++YC>8){YC=0;yield}const I=floor((x-GX0)/GC),J=floor(y/GC),r=dfRng(I,J,73),ang=Math.atan2(DFAX[best][1],DFAX[best][0]),ca=Math.cos(ang),sa=Math.sin(ang);dfWorld();
  const ca2=.7+r()*.3;dfTracks(g,x,y,best,(x0,y0,x1,y1,t)=>{if(t.u>.25+w*1.4||r()<.12)return;g.strokeStyle=`rgba(10,10,12,${(.04+.3*w)*t.dk*ca2})`;g.lineWidth=t.wd;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()});
  g.strokeStyle=`rgba(200,206,214,${.035*w})`;g.lineWidth=.8;for(let k=0;k<2;k++){const o=(r()-.5)*14,L=14+r()*20;g.beginPath();g.moveTo(x-ca*L/2-sa*o,y-sa*L/2+ca*o);g.lineTo(x+ca*L/2-sa*o,y+sa*L/2+ca*o);g.stroke()}
  if(w>.3&&r()<w*.35)dfStamp(A.scuff[floor(r()*8)],x+(r()-.5)*20,y+(r()-.5)*20,r()*TAU,.7+r()*.4,.7+r()*.4,.3+.4*w);dfWorld()}
 yield;
 /* ---- 4 stains: oil (vehicle spots + hydraulic machines), rust rings and bar marks ---- */
 if(AGE>0){const oil=(x,y,r,a,sc)=>{if(dfNearRing(x,y,14))return;dfStamp(A.oil[floor(r()*8)],x,y,r()*TAU,sc*(.8+r()*.3),sc*(.6+r()*.4),a)};
  for(const p of DF.spots){if(p.x<wx0-p.R-60||p.x>wx1+p.R+60||p.y<wy0-p.R-60||p.y>wy1+p.R+60)continue;const r=dfRng(p.x|0,p.y|0,101);
   for(let k=0;k<p.n;k++){const x=p.x+(r()-.5)*p.R*2,y=p.y+(r()-.5)*p.R*1.4,thr=r()*.8,sc=.45+r()*.55,a=clamp((AGE*.85-thr)*2.2,0,.95);oil(x,y,r,a,sc)}}
  for(let j=M-2;j<RW-M+2;j++)for(let i=M-2;i<RW-M+2;i++){if(++YC>8){YC=0;yield}const I=i0+i,J=j0+j,x=cellX(I),y=cellY(J),zo=dfZoneAt(x,y);if(!zo||!(zo.oil||zo.rust))continue;const v=Q[j*RW+i],qd=(v&15)/12,r=dfRng(I,J,113);
   if(r()<.011*zo.oil){const thr=r()*.9,a=clamp((AGE*.7+qd*.4-thr)*2,0,.75);oil(x+(r()-.5)*20,y+(r()-.5)*20,r,a,.3+r()*.45)}
   if(r()<.03*zo.rust){const thr=r()*.9,a=clamp((AGE*.6+qd*.5-thr)*2,0,.85);if(a>.02&&!dfNearRing(x,y,10)){const vv=floor(r()*10);dfStamp(A.rust[vv],x+(r()-.5)*16,y+(r()-.5)*16,vv>=6?floor(r()*2)*PI/2+(r()-.5)*.2:r()*TAU,.7+r()*.6,.7+r()*.6,a*.75)}}}}
 yield;
 /* ---- 5 after the sweeper: damp sheen, then brush swirls ---- */
 for(let j=M-2;j<RW-M+2;j++)for(let i=M-2;i<RW-M+2;i++){const v=Q[j*RW+i],dp=v>>12&3,sw=v>>14&1;if(!dp&&!sw)continue;const I=i0+i,J=j0+j,x=cellX(I),y=cellY(J),r=dfRng(I,J,127);
  if(dp)dfStamp(A.damp,x+(r()-.5)*6,y+(r()-.5)*6,r()*TAU,.75+r()*.3,.75+r()*.3,.07*dp);
  if(sw&&(v&15)<4){dfWorld();g.strokeStyle=`rgba(175,182,190,${.05+.03*dp})`;g.lineWidth=.9;for(let k=0;k<2;k++){const R=9+r()*7,a0=r()*TAU;g.beginPath();g.arc(x+(r()-.5)*14,y+(r()-.5)*14,R,a0,a0+1.4+r()*1.4);g.stroke()}}}
 dfWorld();g.globalCompositeOperation='destination-out';g.fillStyle='#000';for(const[x,y,w,h]of DF.clear||[])if(x<wx1&&x+w>wx0&&y<wy1&&y+h>wy0){SK.rr(g,x,y,w,h,8);g.fill()}g.globalCompositeOperation='source-over';
 g.globalAlpha=1;g.setTransform(1,0,0,1,0,0)}
/* tyre lines of a lane along axis k: a lattice of lines 13 px apart across the lane, each seeded by (axis, line) only */
function dfTracks(g,x,y,k,fn){const d=DFAX[k],l=hyp(d[0],d[1]),ca=d[0]/l,sa=d[1]/l,a=ca*x+sa*y,p=-sa*x+ca*y,h=k&1?17.2:12.2,n0=Math.ceil((p-13)/13),n1=floor((p+13)/13);
 for(let n=n0;n<=n1;n++){const r=dfRng(k,n,151),u=r(),pl=n*13+(r()-.5)*5;if(Math.abs(pl-p)>12.5)continue;const t={u,n:n&0xffff,wd:1.1+r()*1.5,dk:.45+r()*.55};
  fn(ca*(a-h)-sa*pl,sa*(a-h)+ca*pl,ca*(a+h)-sa*pl,sa*(a+h)+ca*pl,t)}}
function dfPick(w,t,u){let a=u*t;for(let n=0;n<4;n++){a-=w[n];if(a<0)return n}return 0}
/* ---------- cache, signatures, level of detail ---------- */
function dfSig(ci,cj){const CC=DF.CC,M=DF.M;let h=DF.gen|0;for(let J=cj*CC-M;J<cj*CC+CC+M;J++){if(J<0||J>=GNY)continue;const b=J*GNX;for(let I=ci*CC-M;I<ci*CC+CC+M;I++){if(I<0||I>=GNX)continue;h=Math.imul(h^dfPack(b+I),16777619)}}return h|0}
function dfGet(ci,cj,lod){const key=(lod*4|0)*100000+cj*1000+ci;return[key,DF.cache.get(key)]}
function dfAlloc(w){for(let i=0;i<DF.pool.length;i++)if(DF.pool[i].width===w)return DF.pool.splice(i,1)[0];DF.mem+=w*w*4;return dfCv(w,w)}
function dfFree(cv){if(DF.pool.length<6)DF.pool.push(cv);else{DF.mem-=cv.width*cv.height*4;cv.width=cv.height=1}}
/* the next coarse chunk to pre-bake: nearest the view first, over the whole works; null when all are there */
function dfPre(cx,cy){if(DF.preAll&&DF.preGen===DF.gen)return null;/* (23.12) full: what would be baked now would only push out what was baked just before – that went round for ever, eight chunks a frame */if(DF.mem+(DF.CW*DF.CW>>2)>DF.MEMCAP*.98)return null;let best=null,bd=1e18;
 for(let cj=0;cj<DF.CNY;cj++)for(let ci=0;ci<DF.CNX;ci++){if(DF.cache.has(dfGet(ci,cj,.25)[0]))continue;const d=hyp(GX0+(ci+.5)*DF.CW-cx,(cj+.5)*DF.CW-cy);if(d<bd){bd=d;best=[ci,cj]}}
 if(!best){DF.preAll=1;DF.preGen=DF.gen;return null}DF.preAll=0;return{key:dfGet(best[0],best[1],.25)[0],ci:best[0],cj:best[1],lod:.25}}
function dfEvict(){if(DF.mem<=DF.MEMCAP)return;/* the coarse layer (lod .25) goes last */const L=[...DF.cache.entries()].filter(([k,e])=>e.used<DF.frame).sort((a,b)=>(a[1].lod===.25)-(b[1].lod===.25)||a[1].used-b[1].used);
 let ev=0;for(const[k,e]of L){if(DF.mem<=DF.MEMCAP*.85||++ev>8)break;/* a few a frame: giving back fifty canvases at once took 10 ms */DF.cache.delete(k);if(e.lod===.25)DF.preAll=0;DF.mem-=e.cv.width*e.cv.height*4;e.cv.width=e.cv.height=1}
 while(DF.mem>DF.MEMCAP*.85&&DF.pool.length){const c=DF.pool.pop();DF.mem-=c.width*c.height*4;c.width=c.height=1}}
function dfFlush(all){DF.gen=(DF.gen+1)|0;DF.zs=null;DF.mok.fill(0);if(all){const kill=c=>{DF.mem-=c.width*c.height*4;c.width=c.height=1};for(const e of DF.cache.values())kill(e.cv);DF.cache.clear();for(const c of DF.pool)kill(c);DF.pool.length=0;if(DF.job){kill(DF.job.cv);DF.job=null}}}
function dfInval(){dfFlush(false)}
function dfWmaxTick(){const W=DF.wmax;for(let c=0;c<GN;c++)if(WEAR[c]>W[c])W[c]=WEAR[c]}
function dirtFloorDraw(){const t0=performance.now();try{dfDraw()}catch(e){if(!DF.err){DF.err=1;console.error(e)}}const dt=performance.now()-t0;const s=DF.st;s.t+=dt;s.frames++;if(dt>s.maxf)s.maxf=dt}
function dfDraw(){const sd=dirtSeed();if(sd!==DF.seed){DF.seed=sd;DF.atl=null;dfFlush(true)}if(!DF.atl){const t=performance.now();DF.atl=dfAtlas();DF.st.atlMs=performance.now()-t}dfZones();DF.frame++;
 if(T-DF.wmT>5||T<DF.wmT){DF.wmT=T;dfWmaxTick()}
 const tr=ctx.getTransform&&ctx.getTransform(),k=tr?tr.a:0,CW=DF.CW;if(!(k>0))return;/* (no transform: a stub canvas in the node tests) */
 const x0=max(VX0,GX0),x1=min(VX1,GX0+GNX*GC),y0=max(VY0,0),y1=min(VY1,GNY*GC);if(x1<=x0||y1<=y0)return;
 const ci0=floor((x0-GX0)/CW),ci1=floor((x1-GX0-.01)/CW),cj0=floor(y0/CW),cj1=floor((y1-.01)/CW),nv=(ci1-ci0+1)*(cj1-cj0+1);
 let lod=k<.42?.25:k<.8?.5:k<1.35?1:1.5;while(lod>.25&&nv*Math.ceil(CW*lod)**2*4>DF.MEMCAP*.9)lod=lod>1?1:lod/2;
 const miss=[],stale=[],cx=(VX0+VX1)/2,cy=(VY0+VY1)/2,RR=DF.rr++;let bare=0;
 for(let cj=cj0;cj<=cj1;cj++)for(let ci=ci0;ci<=ci1;ci++){const[key,e]=dfGet(ci,cj,lod);const d=hyp(GX0+(ci+.5)*CW-cx,(cj+.5)*CW-cy);
  if(!e){let fb=false;for(const l of[1,.5,1.5,.25])if(l!==lod&&dfGet(ci,cj,l)[1]){fb=true;break}
   /* (18.12) nothing at all to show here yet: first a quick coarse chunk (lod .25), the sharp one follows */
   if(!fb){bare++;if(lod>.25){const[k2]=dfGet(ci,cj,.25);miss.push([d-1e5,k2,ci,cj,.25])}}miss.push([d,key,ci,cj,lod])}
  else{e.used=DF.frame;const urg=DF.urg.has(cj*DF.CNX+ci);if((urg?T-e.t>1.5:T-e.t>20)||T<e.t){if(((ci*7+cj*13+RR)%4)===0||urg){const s=dfSig(ci,cj);if(s!==e.sig)stale.push([urg?-1:d,key,e,s])}}}}
 /* bake in slices (a generator) within a time budget: missing chunks nearest the middle first, then changed ones; a bigger budget
    only while much of the screen has nothing to show yet (start, a jump across the map) */
/* (18.12, Ørjan: the dust came in too slowly when swiping) more time while anything on screen is still bare; when nothing on screen
    is missing, the spare time pre-bakes coarse (lod .25) chunks over the whole works, nearest first, and those are kept –
    so a swipe shows dust at once and only sharpens. A coarse chunk is 60×60 px (14 KB): the whole works is about 4 MB. */
 const tb=performance.now(),bud=(bare>nv*.3?6:bare>0?3:miss.length?1.5:1)*QL.bk;miss.sort((a,b)=>a[0]-b[0]);stale.sort((a,b)=>a[0]-b[0]);let mi=0,si=0;
 while(performance.now()-tb<bud){if(!DF.job){let o=null;while(mi<miss.length&&DF.cache.has(miss[mi][1]))mi++;if(mi<miss.length){const m=miss[mi++];o={key:m[1],ci:m[2],cj:m[3],lod:m[4]}}else if(si<stale.length){const m=stale[si++];o={key:m[1],ci:m[2].ci,cj:m[2].cj,lod:m[2].lod}}else o=dfPre(cx,cy);if(!o)break;
   o.sig=dfSig(o.ci,o.cj);o.cv=dfAlloc(Math.ceil(CW*o.lod));o.gen=dfBakeG(o.cv,o.lod,o.ci,o.cj);DF.job=o}
  const J=DF.job;let done=true;const ts=performance.now();try{done=J.gen.next().done}catch(err){if(!DF.err){DF.err=1;console.error(err)}}
  {const d=performance.now()-ts;if(d>(DF.st.slMax||0))DF.st.slMax=d}
  if(done){DF.job=null;const e=DF.cache.get(J.key);if(e){dfFree(e.cv);e.cv=J.cv;e.id=++DF.ids;e.sig=J.sig;e.t=T;e.used=DF.frame;DF.st.stale++}else{DF.cache.set(J.key,{cv:J.cv,id:++DF.ids,ci:J.ci,cj:J.cj,lod:J.lod,sig:J.sig,used:DF.frame,t:T});DF.st.bakes++}DF.urg.delete(J.cj*DF.CNX+J.ci)}}
 DF.st.bake+=performance.now()-tb;dfEvict();
 const vis=[];for(let cj=cj0;cj<=cj1;cj++)for(let ci=ci0;ci<=ci1;ci++){let e=dfGet(ci,cj,lod)[1];if(!e)for(const l of[1,.5,1.5,.25]){if(l===lod)continue;e=dfGet(ci,cj,l)[1];if(e)break}if(e){e.used=DF.frame;vis.push(e)}}
 /* draw at whole device pixels: neighbouring chunks share their edges exactly (no seams) */
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.imageSmoothingEnabled=true;
 for(const e of vis){const wx=GX0+e.ci*CW,wy=e.cj*CW,X0=Math.round(tr.a*wx+tr.e),Y0=Math.round(tr.d*wy+tr.f),X1=Math.round(tr.a*(wx+CW)+tr.e),Y1=Math.round(tr.d*(wy+CW)+tr.f);
  if(X1>X0&&Y1>Y0){if(GB.L)gbPut(e.cv,e.id,1,1,0,0,e.cv.width,e.cv.height,X0,Y0,X1-X0,Y1-Y0);else ctx.drawImage(e.cv,X0,Y0,X1-X0,Y1-Y0)}}
 ctx.restore()}
/* the sweeper washes the floor: the dust under it is gone (5c), the spot is damp for a while and shows brush swirls */
CLEANCB.push((x,y,R)=>{for(let yy=y-R;yy<=y+R;yy+=GC)for(let xx=x-R;xx<=x+R;xx+=GC){if(hyp(xx-x,yy-y)>R)continue;const c=gcell(xx,yy);if(c>=0)DF.damp[c]=T}
 const m=R+DF.M*GC;for(let cj=floor((y-m)/DF.CW);cj<=floor((y+m)/DF.CW);cj++)for(let ci=floor((x-m-GX0)/DF.CW);ci<=floor((x+m-GX0)/DF.CW);ci++)DF.urg.add(cj*DF.CNX+ci)});
/* hooks without touching the shared files: a re-baked floor (build, era) refreshes the mask; save / load / reset keep WMAX */
{const f0=bakeFloor;bakeFloor=function(){const r=f0.apply(this,arguments);dfInval();return r}}
const DFKEY='molten.dirtA';
{const s0=grimeSave;grimeSave=function(){s0.apply(this,arguments);try{const hx=Math.ceil(GNX/2),hy=Math.ceil(GNY/2),b=new Uint8Array(hx*hy);
  for(let j=0;j<hy;j++)for(let i=0;i<hx;i++){const c=(j*2)*GNX+i*2;let m=DF.wmax[c];if(i*2+1<GNX)m=max(m,DF.wmax[c+1]);if(j*2+1<GNY){m=max(m,DF.wmax[c+GNX]);if(i*2+1<GNX)m=max(m,DF.wmax[c+GNX+1])}b[j*hx+i]=Math.round(255*min(1,m))}
  if(!b.some(v=>v)){localStorage.removeItem(DFKEY);return}
  let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));localStorage.setItem(DFKEY,JSON.stringify({v:1,seed:S.dirtSeed||0,d:btoa(s)}))}catch(e){}}}
{const l0=grimeLoad;grimeLoad=function(){l0.apply(this,arguments);try{DF.wmax.fill(0);const o=JSON.parse(localStorage.getItem(DFKEY)||'null');const hx=Math.ceil(GNX/2),hy=Math.ceil(GNY/2);
  if(o&&o.v===1&&o.seed===(S.dirtSeed||0)){const s=atob(o.d);if(s.length===hx*hy)for(let j=0;j<GNY;j++)for(let i=0;i<GNX;i++)DF.wmax[j*GNX+i]=s.charCodeAt((j>>1)*hx+(i>>1))/255}
  dfWmaxTick()}catch(e){}dfFlush(false)}}
{const r0=grimeReset;grimeReset=function(){r0.apply(this,arguments);DF.wmax.fill(0);DF.damp.fill(-1e9);try{localStorage.removeItem(DFKEY)}catch(e){}dfFlush(false)}}
/* test / profiling hook (read only) */
try{window.__dirtFloor={DF,perf:()=>{const s=DF.st;return{frames:s.frames,avgMs:+(s.t/max(1,s.frames)).toFixed(3),maxMs:+s.maxf.toFixed(2),bakes:s.bakes,bakeMs:+s.bake.toFixed(1),stale:s.stale,chunks:DF.cache.size,atlasMs:+(s.atlMs||0).toFixed(1),sliceMax:+(s.slMax||0).toFixed(2),maskMax:+(s.mkMax||0).toFixed(2),memMB:+(DF.mem/1e6).toFixed(2)}},reset:()=>{const s=DF.st;s.t=s.bake=s.maxf=s.slMax=s.mkMax=0;s.frames=s.bakes=s.stale=0},flush:()=>dfFlush(true)}}catch(e){}
