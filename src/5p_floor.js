/* ================= 5p_floor – the ground of the whole works, and the prints people and wheels leave on it (22.12) =================
   See 5p_look.js for the style. Visual only.
   GROUND. Three materials, each a 960 px tile made once from a height field lit from the left (like the Moon's ground):
     0 packed earth, ash and small stones (eras 0–2) · 1 worn concrete slabs (eras 3–7) · 2 pale polished slabs with inlaid light (8 →)
   Eras 0–7: LK.bakeFloor bakes the same tiles FT / the column canvas fc2 as before, but with its own bake (lfBake): ground, paths
   between the plots, plots with a kerb (old: a course of bricks, later: worn floor paint), then the same fixed things at the same
   places as bakeOn() in 2_gfx (yards, rails, runways, car track, roller tables, bays, quay), with relief. A plot, rail or bay added
   to bakeOn must be added to lfThings too.
   Eras 8 →: the old bake runs, only its tiles are the new material (FK.tiles, nePat).
   DIRT. 5j asks a mask where plain concrete is (cracks, patches, slab joints). It used to read the floor's colour; now the mask is made
   here from the fixed things themselves: lfMask. On the earth floor there is none (earth has no joints and no repair plates).
   PRINTS. LK.prints(), every frame, right above the floor: LP holds them, at most LPMAX, positions are only read. */
const LFN=960,LFT=[];
const lfMat=()=>FUT()?2:era()<=2?0:1;
/* one octave of smooth noise that repeats after LFN px, added to H */
function lfOct(H,n,amp,seed){const N=LFN,r=seeded(seed),v=new Float32Array(n*n);for(let i=0;i<v.length;i++)v[i]=r()-.5;
 const I=new Int32Array(N),J=new Int32Array(N),W=new Float32Array(N);for(let x=0;x<N;x++){const u=x*n/N,i=floor(u),f=u-i;I[x]=i%n;J[x]=(i+1)%n;W[x]=f*f*(3-2*f)}
 for(let y=0;y<N;y++){const a=I[y]*n,b=J[y]*n,t=W[y];for(let x=0,o=y*N;x<N;x++,o++){const i=I[x],j=J[x],s=W[x],p=v[a+i]+(v[a+j]-v[a+i])*s,q=v[b+i]+(v[b+j]-v[b+i])*s;H[o]+=(p+(q-p)*t)*amp}}}
/* (23.12) a generator: the floor job (5q) makes the tile a few ms at a time */
function lfTile(m){if(!LFT[m])for(const _ of lfTileG(m));return LFT[m]}
function*lfTileG(m){if(LFT[m])return;const N=LFN,cv=document.createElement('canvas');cv.width=cv.height=N;const q=cv.getContext('2d'),im=q&&q.createImageData&&q.createImageData(N,N);if(!im||!im.data){LFT[m]=cv;return}
 const H=new Float32Array(N*N),C_=new Float32Array(N*N),d=im.data,r=seeded(311+m*17);
 const bump=(cx,cy,R,h,flat)=>{const k=Math.ceil(R);for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){const e=1-(i*i+j*j*1.5)/(R*R);if(e<=0)continue;H[((cy+j+N)%N)*N+(cx+i+N)%N]+=h*(flat?min(1,e*3):Math.sqrt(e))}};
 let B,sl,cl;
 if(m===0){B=[112,92,74];sl=.085;cl=.3;lfOct(H,10,9,5);yield;lfOct(H,24,5,6);yield;lfOct(H,60,2.6,7);yield;lfOct(H,160,1.5,8);yield;lfOct(H,420,.9,9);yield;
  /* tone: ash and cinder in soft clouds */lfOct(C_,7,.34,21);yield;lfOct(C_,18,.24,22);yield;lfOct(C_,70,.12,23);yield;
  for(let i=0;i<1500;i++){const R=1.2+r()*r()*3.6;bump(floor(r()*N),floor(r()*N),R,R*.75,1)}
  for(let i=0;i<240;i++)bump(floor(r()*N),floor(r()*N),3+r()*7,-1.1-r(),0)}
 else if(m===1){B=[112,110,105];sl=.075;cl=.24;lfOct(H,12,3,5);yield;lfOct(H,80,1.1,7);yield;lfOct(H,300,.75,8);yield;lfOct(C_,6,.26,31);yield;lfOct(C_,15,.24,32);yield;lfOct(C_,48,.16,33);yield;lfOct(C_,200,.07,34);yield;
  for(let i=0;i<900;i++)bump(floor(r()*N),floor(r()*N),.9+r()*1.5,-.8,0)}
 else{B=[205,212,219];sl=.03;cl=.05;lfOct(H,8,2,5);yield;lfOct(C_,5,.5,41);yield;lfOct(C_,13,.4,42)}
 /* slabs: each its own tone and a hair of tilt; the joints are cut in */
 const SL=96,O=24,tone=[],K=N/SL;for(let i=0;i<K*K;i++)tone.push((r()-.5)*(m===1?.09:m===2?.035:0));
 for(let y=0;y<N;y++){if((y&63)===63)yield;for(let x=0,o=y*N;x<N;x++,o++){const l=H[y*N+(x?x-1:N-1)],R=H[y*N+(x<N-1?x+1:0)],u=H[(y?y-1:N-1)*N+x],dn=H[(y<N-1?y+1:0)*N+x];
  let s=1+clamp(((R-l)*.85+(dn-u)*.5)*sl,-.34,.34)+C_[o]*cl,w=0;
  if(m){const a=(x-O+SL)%SL,b=(y-O+SL)%SL;s+=tone[floor(((x-O+N)%N)/SL)+floor(((y-O+N)%N)/SL)*K];
   if(m===1){if(a===0||b===0)s*=.76;else if(a===1||b===1)s*=1.07;else if(a===SL-1||b===SL-1)s*=.93}
   else{/* polished: a lit bevel, and a broad soft sheen running over the floor */if(a===0||b===0)s*=.9;else if(a===1||b===1)s*=1.045;else if(a===SL-1||b===SL-1)s*=.965;s+=.03*Math.sin((x+y*2)/N*TAU*2+Math.sin(x/N*TAU)*1.2)+.012*(1-(a+b)/SL)}}
  const e=C_[o]*(m===0?16:m===1?9:4);d[o*4]=B[0]*s+e;d[o*4+1]=B[1]*s+e*.35;d[o*4+2]=B[2]*s-e*.7;d[o*4+3]=255}}
 q.putImageData(im,0,0);
 if(m===2){/* light inlaid in the floor: a shallow channel, a soft glow, a fine bright line */for(const c of[168,648])for(let v=0;v<2;v++){const F=(o,w,k)=>{q.fillStyle=k;if(v)q.fillRect(0,c+o,N,w);else q.fillRect(c+o,0,w,N)};
   for(const[w,a]of[[34,.045],[22,.06],[12,.09]])F(-w/2,w,`rgba(70,205,240,${a})`);F(-2.5,5,'rgba(255,255,255,.55)');F(-1.5,3,'rgba(84,160,190,.55)');F(-.7,1.4,'rgba(150,238,255,.95)')}
  for(const x of[168,648])for(const y of[168,648]){const k=q.createRadialGradient(x,y,0,x,y,26);k.addColorStop(0,'rgba(190,248,255,.75)');k.addColorStop(.25,'rgba(90,215,245,.3)');k.addColorStop(1,'rgba(90,215,245,0)');q.fillStyle=k;q.fillRect(x-26,y-26,52,52)}}
 LFT[m]=cv}
const LFP=[];function lfPat(m){return LFP[m]||(LFP[m]=ctx.createPattern(lfTile(m),'repeat')||['#6e5b4a','#6c6a66','#cdd4db'][m])}
/* soft round spot (light, soot, wear) */
let LFS=null;function lfSpot(f,x,y,rx,ry,col,a){if(!LFS)LFS={};let s=LFS[col];if(!s){s=LFS[col]=document.createElement('canvas');s.width=s.height=64;const q=s.getContext('2d');if(q){const k=q.createRadialGradient(32,32,0,32,32,32);k.addColorStop(0,rgba(col,1));k.addColorStop(.45,rgba(col,.55));k.addColorStop(1,rgba(col,0));q.fillStyle=k;q.fillRect(0,0,64,64)}}
 f.globalAlpha=a;f.drawImage(s,x-rx,y-ry,rx*2,ry*2);f.globalAlpha=1}
/* points along a rounded frame, every st px: fn(x,y,angle,i) */
function lfWalk(x0,y0,x1,y1,r,st,fn){const w=x1-x0-2*r,h=y1-y0-2*r,q=PI/2*r,S_=[[w,t=>[x0+r+t,y0,0]],[q,t=>[x1-r+Math.sin(t/r)*r,y0+r-Math.cos(t/r)*r,t/r]],[h,t=>[x1,y0+r+t,PI/2]],[q,t=>[x1-r+Math.cos(t/r)*r,y1-r+Math.sin(t/r)*r,PI/2+t/r]],[w,t=>[x1-r-t,y1,PI]],[q,t=>[x0+r-Math.sin(t/r)*r,y1-r+Math.cos(t/r)*r,PI+t/r]],[h,t=>[x0,y1-r-t,PI*1.5]],[q,t=>[x0+r-Math.cos(t/r)*r,y0+r-Math.sin(t/r)*r,PI*1.5+t/r]]];
 const L=2*w+2*h+4*q,n=Math.round(L/st),k=L/n;let i=0,s=0,o=0;for(let j=0;j<n;j++){const d=(j+.5)*k;while(i<7&&d>o+S_[i][0]){o+=S_[i][0];i++}const p=S_[i][1](d-o);if(p[1]>LFY0&&p[1]<LFY1)fn(p[0],p[1],p[2],j,k)}}
/* the edge of a plot: bricks in the early works, worn floor paint later; stakes and rope / chalk while nothing stands there */
function lfEdge(f,z,m,built,X0,X1){const s=ZONES.indexOf(z)*131;
 if(!built){lfWalk(z.x0+2,z.y0+2,z.x1-2,z.y1-2,14,m?12:44,(x,y,a,i,k)=>{if(x<X0-60||x>X1+60)return;
   if(m){if(i%2)return;f.save();f.translate(x,y);f.rotate(a);f.fillStyle=`rgba(236,232,220,${.2+.16*hsh(i+s)})`;f.fillRect(-k*.5,-1.6,k*1.05,3.2);f.restore();return}
   const c=Math.cos(a),n=Math.sin(a);f.strokeStyle='rgba(214,190,150,.5)';f.lineWidth=1.5;f.beginPath();f.moveTo(x,y-5);f.quadraticCurveTo(x+c*k/2,y+n*k/2-1.5,x+c*k,y+n*k-5);f.stroke();
   f.fillStyle='rgba(20,12,8,.3)';f.beginPath();f.ellipse(x+4,y+2,6,2,.3,0,TAU);f.fill();f.fillStyle='#8a6a48';f.fillRect(x-1.7,y-7,3.6,9);f.fillStyle='#c39b6c';f.fillRect(x-1.7,y-7,1.5,9)});return}
 const col=z.rj&&rjClosed()?'#6b625a':z.col;
 if(!m){const A=lkL(mix(col,'#6d5646',.5),0),sh=[lkL(A,-.1),lkL(A,.04),lkL(A,.14),lkL(A,-.03)];f.strokeStyle='rgba(24,14,8,.34)';f.lineWidth=9;SK.rr(f,z.x0+4.5,z.y0+5,z.x1-z.x0-7,z.y1-z.y0-7,14);f.stroke();
  lfWalk(z.x0+3.5,z.y0+3.5,z.x1-3.5,z.y1-3.5,14,13.6,(x,y,a,i,k)=>{if(x<X0-20||x>X1+20)return;const j=hsh(i*1.7+s);f.save();f.translate(x,y);f.rotate(a+(j-.5)*.06);const c=sh[floor(j*3.99)];f.fillStyle=c;SK.rr(f,-k/2+.7,-3.4,k-1.4,6.8,1.6);f.fill();
   f.restore();f.fillStyle='rgba(255,236,206,.26)';f.fillRect(x-(Math.abs(Math.cos(a))>.5?k/2-1.4:3),y-(Math.abs(Math.cos(a))>.5?3.2:k/2-1.2),Math.abs(Math.cos(a))>.5?k-3:1.6,Math.abs(Math.cos(a))>.5?1.6:k-3)})}
 else{const c=lkL(mix(col,'#f1ead8',.18),0);lfWalk(z.x0+3,z.y0+3,z.x1-3,z.y1-3,14,7,(x,y,a,i,k)=>{if(x<X0-20||x>X1+20)return;const w=hsh(floor(i/5)*3.1+s)*.6+hsh(i*1.3+s)*.4;if(w>.9)return;f.save();f.translate(x,y);f.rotate(a);f.fillStyle=rgba(c,.72-.42*w);f.fillRect(-k/2-.3,-2.6,k+.6,5.2-(w>.7?1.6:0));f.restore()})}}
/* a track in the floor: ballast, sleepers with a lit edge, two bright rails. v = vertical */
function lfTrack(f,a,b,c,o){o=o||{};const g2=o.g||8,W=o.w||13,n=b-a;if(n<=0)return;f.save();if(o.v){f.translate(c,a);f.rotate(PI/2)}else f.translate(a,c);
 f.fillStyle=o.bed||'rgba(30,22,17,.34)';SK.rr(f,-3,-W-4,n+6,2*W+8,6);f.fill();const st=o.st||10;
 for(let x=2;x<n-3;x+=st){const h=hsh(x*.7+c);f.fillStyle='rgba(16,10,7,.42)';f.fillRect(x+1.2,-W+1.4,st*.5,2*W);f.fillStyle=o.old?['#5b4c41','#544639','#61513f'][floor(h*2.99)]:['#7a5f48','#6d543f','#86694f'][floor(h*2.99)];f.fillRect(x,-W,st*.5,2*W);f.fillStyle='rgba(255,226,186,.2)';f.fillRect(x,-W,1.3,2*W)}
 for(const y of[-g2,g2]){f.fillStyle='rgba(14,10,8,.5)';f.fillRect(0,y+1.6,n,2.4);f.fillStyle=o.old?'#6b5a50':'#8e8a88';f.fillRect(0,y-1.6,n,3.4);f.fillStyle=o.old?'rgba(255,255,255,.12)':'#dcdad6';f.fillRect(0,y-1.6,n,1.2)}f.restore()}
/* a sunk floor field with a low wall round it (yards) */
function lfBay(f,x,y,w,h,m,o){o=o||{};f.fillStyle=o.fill||(m?'rgba(26,26,28,.42)':'rgba(34,20,12,.4)');SK.rr(f,x,y,w,h,9);f.fill();if(o.off)return;
 const wall=(x0,y0,w0,h0)=>{f.fillStyle='rgba(12,8,6,.42)';SK.rr(f,x0+3,y0+3,w0,h0,2);f.fill();f.fillStyle=m?'#8d8a84':'#7b6049';SK.rr(f,x0,y0,w0,h0,2);f.fill();f.fillStyle=m?'#b5b1a9':'#a5835f';if(w0>h0){f.fillRect(x0+1,y0,w0-2,h0*.5);f.fillStyle='rgba(20,12,8,.4)';for(let a=x0+24;a<x0+w0-4;a+=24)f.fillRect(a,y0,1.2,h0)}else{f.fillRect(x0,y0+1,w0*.5,h0-2);f.fillStyle='rgba(20,12,8,.4)';for(let a=y0+24;a<y0+h0-4;a+=24)f.fillRect(x0,a,w0,1.2)}};
 wall(x-3,y-3,w+6,7);wall(x-3,y-3,7,h+6);wall(x+w-4,y-3,7,h+6);wall(x-3,y+h-4,w+6,7)}
/* a cast floor plate, lying in the ground */
function lfPlate(f,x,y,w,h,m,k){f.fillStyle='rgba(16,10,7,.4)';SK.rr(f,x+1.5,y+2,w,h,3);f.fill();const a=['#6a6462','#726a64','#625f60'][k%3],q=f.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,lkL(a,.16));q.addColorStop(1,lkL(a,-.16));f.fillStyle=q;SK.rr(f,x,y,w,h,3);f.fill();
 f.fillStyle='rgba(255,240,220,.11)';for(let j=y+6,i=0;j<y+h-4;j+=7,i++)for(let u=x+6+(i%2)*4;u<x+w-5;u+=8){f.fillRect(u,j,4,1.4)}f.strokeStyle='rgba(255,238,214,.3)';f.lineWidth=1.2;f.beginPath();f.moveTo(x+1,y+h-3);f.lineTo(x+1,y+2);f.lineTo(x+w-3,y+1);f.stroke();
 f.fillStyle='rgba(20,14,11,.6)';for(const u of[4,w-4])for(const v of[4,h-4]){f.beginPath();f.arc(x+u,y+v,1.5,0,TAU);f.fill()}}
/* old bricks set in the ground, the outline broken */
function lfBricks(f,x,y,nx,ny,s){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const h=hsh(i*3.7+j*11.3+s),e=min(i,nx-1-i,j,ny-1-j);if(h<(e<1?.45:e<2?.16:.03))continue;const X=x+i*15+(j%2)*7.5,Y=y+j*8,c=['#84604c','#785544','#8b684f','#74604f'][floor(hsh(h*91)*3.99)];
  f.fillStyle='rgba(22,12,8,.36)';f.fillRect(X+.8,Y+1,14,7);f.fillStyle=c;f.fillRect(X,Y,13.6,6.6);f.fillStyle='rgba(255,220,186,.2)';f.fillRect(X,Y,13.6,1.3);f.fillRect(X,Y,1.2,6.6)}}
/* ground, wear, plots */
function lfGround(f,m,X0,X1,Y0,Y1){const P0=lfPat(m),e=era(),r=seeded(77+m),W0=WX0;f.fillStyle=P0;f.fillRect(X0,Y0,X1-X0,Y1-Y0);const vis=(x,R)=>x+R>X0&&x-R<X1;
 /* large calm light and shade, so the tile never shows */
 for(let i=0;i<150;i++){const x=W0+r()*(WW-W0),y=r()*WHMAX,R=150+r()*300,t=r(),k=r();if(vis(x,R))lfSpot(f,x,y,R,R*(.5+k*.3),t<.5?(m?'#1e2026':'#2a160c'):(m?'#ffe9c8':'#ffcf94'),t<.5?.17:.11)}
 /* paths: the gangways between the plots, trodden light; cart ruts and tyre lanes in them */
 const lane=(x0,y0,x1,y1,w)=>{f.lineCap='round';for(const[k,a]of[[2.6,.05],[1.7,.07],[1,.1]]){f.strokeStyle=m?`rgba(226,220,206,${a})`:`rgba(226,190,146,${a})`;f.lineWidth=w*k;f.beginPath();f.moveTo(x0,y0);f.lineTo(x1,y1);f.stroke()}
  const v=x0===x1,n=hyp(x1-x0,y1-y0);for(const o of[-5.5,5.5]){f.strokeStyle=m?'rgba(18,18,20,.13)':'rgba(40,22,12,.2)';f.lineWidth=m?3:3.6;f.beginPath();for(let d=0;d<=n;d+=20){const j=o+(hsh(d*.13+x0)-.5)*2.4,X=v?x0+j:x0+d,Y=v?y0+d:y0+j;d?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke();if(!m){f.strokeStyle='rgba(255,224,180,.13)';f.lineWidth=1.3;f.save();f.translate(v?2.4:0,v?0:2.4);f.stroke();f.restore()}}f.lineCap='butt'};
 const xE=min(WW,QX||WW)-10;for(const y of GWY)lane(WXL+20,y,xE,y,16);for(const x of GWX)if(vis(x,60)&&x>WXL)lane(x,30,x,1530,16);
 /* (nothing is laid across the edge of a plot) */const clearOf=(x,y,w,h)=>!ZONES.some(z=>{const a=x+w>z.x0-22&&x<z.x1+22&&y+h>z.y0-22&&y<z.y1+22,b=x>z.x0+12&&x+w<z.x1-12&&y>z.y0+12&&y+h<z.y1-12;return a&&!b});
 /* what has been laid down and lost over the years */
 const N=m?70:150;for(let i=0;i<N;i++){const x=WXL0+20+r()*(xE-WXL0-120),y=40+r()*1480,k=r(),a=r(),b=r();if(!vis(x,190))continue;
  if(!m){if(k<.17){const n=5+floor(a*7),q=4+floor(b*5);if(clearOf(x,y,n*15+8,q*8))lfBricks(f,x,y,n,q,i)}else if(k<.3&&e>0){if(clearOf(x,y,80,60))lfPlate(f,x,y,44+a*30,34+b*20,m,i)}
   else if(k<.62){/* coal and scale */for(let j=0;j<16;j++){const q=hsh(i*7+j)*TAU,d=Math.sqrt(hsh(i*3+j*5))*(14+a*26),s=1+hsh(j*9+i)*2.2,X=x+Math.cos(q)*d*1.4,Y=y+Math.sin(q)*d*.8;f.fillStyle='rgba(20,12,8,.35)';f.fillRect(X+.8,Y+1,s*1.6,s);f.fillStyle=k<.5?'#35302e':'#7a4a34';f.beginPath();f.ellipse(X,Y,s,s*.75,q,0,TAU);f.fill();f.fillStyle='rgba(255,230,200,.25)';f.fillRect(X-s*.5,Y-s*.5,s*.6,.9)}}
   else lfSpot(f,x,y,40+a*50,24+b*26,k<.85?'#241812':'#b9b0a4',k<.85?.3:.2)}
  else if(k<.34){/* a cast-in repair, a shade off */f.fillStyle=a<.5?'rgba(214,208,196,.13)':'rgba(20,20,22,.13)';const X=24+floor((x-24)/96)*96,Y=24+floor((y-24)/96)*96;f.fillRect(X+1,Y+1,a<.25?190:94,b<.4?46:94)}
  else if(k<.64){lfSpot(f,x,y,16+a*20,10+b*13,'#15120f',.42);lfSpot(f,x+22*a,y+9,7,5,'#15120f',.45)}
  else if(k<.82){/* rubber where something heavy turned */f.strokeStyle='rgba(18,17,17,.2)';f.lineWidth=5;for(const o of[0,24]){f.beginPath();f.arc(x,y,70+o,a*TAU,a*TAU+.5+b*.8);f.stroke()}}
  else lfSpot(f,x,y,50+a*60,26+b*30,'#efe6d2',.13)}
 /* soot and heat round the furnaces, trodden ground at the working places */
 for(const[p,R,c,a]of[[POS.F,230,'#1c1310',m?.42:.5],[POS.pit,190,'#1c1310',.3],[rjGone()?null:POS.rjF,240,'#24130d',.42],[POS.tapPad,70,'#ffe2b4',.12],[POS.drop,80,'#ffe2b4',.1],[POS.bil1,80,'#ffe2b4',.12],[POS.plate,70,'#ffe2b4',.12]])if(p&&vis(p.x,R))lfSpot(f,p.x,p.y,R,R*.8,c,a)}
/* the plots: a tint of their colour, stronger along the edge, and the edge itself */
function lfPlots(f,m,X0,X1){const KO=clrKO();for(const z of ZONES){if(!zoneShown(z)||z.ne||z.x1<X0||z.x0>X1)continue;if(zoneClr(z)){lfClear(f,z,KO,m,X0,X1);continue}const built=zoneBuilt(z),w=z.x1-z.x0,h=z.y1-z.y0,cl=z.rj&&rjClosed();
  if(built&&!cl){f.fillStyle=rgba(z.col,m?.045:.045);SK.rr(f,z.x0,z.y0,w,h,16);f.fill();f.save();SK.rr(f,z.x0,z.y0,w,h,16);f.clip();for(const[q,a]of[[46,.035],[26,.045],[14,.05]]){f.strokeStyle=rgba(z.col,a);f.lineWidth=q*2;SK.rr(f,z.x0,z.y0,w,h,16);f.stroke()}f.restore()}
  else{f.fillStyle='rgba(18,12,10,.13)';SK.rr(f,z.x0,z.y0,w,h,16);f.fill()}lfEdge(f,z,m,built,X0,X1)}}
/* a cleared site: gravel, a lawn, low round bushes and benches (same rules as clrBake) */
function lfClear(f,z,K,m,X0,X1){const w=z.x1-z.x0,h=z.y1-z.y0,r=seeded(31+ZONES.indexOf(z)*7),ix0=z.x0+14,iy0=z.y0+40,ix1=z.x1-14,iy1=z.y1-14;f.fillStyle='rgba(206,196,176,.13)';SK.rr(f,z.x0,z.y0,w,h,16);f.fill();
 const lx0=ix0+22,ly0=iy0+18,lx1=ix1-22,ly1=iy1-22,c=22,L=[];if(lx1-lx0>60&&ly1-ly0>60){for(let y=ly0;y<ly1-1;y+=c)for(let x=lx0;x<lx1-1;x+=c){const cw=min(c,lx1-x),ch=min(c,ly1-y);if(!koHit(K,x+cw/2,y+ch/2,14))L.push([x,y,cw,ch])}
  for(const[o,q]of[[3,'rgba(30,24,14,.4)'],[0,'#6d8a4c']]){f.fillStyle=f.strokeStyle=q;f.lineWidth=9;f.lineJoin='round';f.beginPath();for(const a of L)f.rect(a[0]+o,a[1]+o,a[2],a[3]);f.fill();f.stroke()}f.lineJoin='miter';
  for(const a of L)for(let i=0;i<4;i++){const x=a[0]+r()*a[2],y=a[1]+r()*a[3],k=r();if(k<.3)lfSpot(f,x,y,30,18,k<.15?'#a9c06a':'#41602f',.22);else{f.strokeStyle=k<.65?'rgba(176,204,110,.5)':'rgba(44,68,34,.45)';f.lineWidth=1.3;f.beginPath();f.moveTo(x-1.5,y);f.lineTo(x-2.4,y-4);f.moveTo(x+1,y);f.lineTo(x+2,y-4.6);f.stroke()}}}
 lfEdge(f,{x0:z.x0,y0:z.y0,x1:z.x1,y1:z.y1,col:'#a3a08f'},m,true,X0,X1);
 const bush=(x,y,s)=>{if(koHit(K,x,y,s+4))return;f.fillStyle='rgba(18,14,8,.32)';f.beginPath();f.ellipse(x+s*.7,y+s*.35,s*1.2,s*.6,.2,0,TAU);f.fill();for(const[a,b,q]of[[.5,-.1,.7],[-.45,-.05,.75],[0,-.5,.85]])lkBallT(f,x+a*s,y+b*s,0,s*q,'#5d8a45')};
 for(let x=ix0+20;x<=ix1-20;x+=150){bush(x,iy0+4,9+r()*4);bush(x+75,iy1-8,9+r()*4)}for(let y=iy0+60;y<=iy1-60;y+=150){bush(ix0+4,y,9+r()*4);bush(ix1-4,y+75,9+r()*4)}
 const bench=(x,y)=>{if(!koHit(K,x,y,26))lkBox(f,x-22,y-6,44,10,9,'#a87a4c',{r:2})};if(w>300&&h>300){bench(z.x0+w*.3,z.y0+h*.55);bench(z.x0+w*.7,z.y0+h*.55)}else bench(z.x0+w/2,z.y0+h*.6)}
/* the fixed things on the floor: same places and sizes as bakeOn() in 2_gfx */
function lfThings(f,m){const r=seeded(7),cl=rjClosed(),gn=rjGone(),hz=hazPat(f);
 lfBay(f,POS.y0.x-96,POS.y0.y-122,192,244,m);{const p=POS.y1,on=lv('yard2');lfBay(f,p.x-96,p.y-122,192,244,m,{off:!on,fill:on?null:'rgba(24,16,12,.16)'});if(!on){f.font=`800 12px ${FONT}`;f.textAlign='center';f.fillStyle='rgba(255,246,226,.42)';f.fillText(t_('SKRAPHAUG 2'),p.x,p.y)}}
 if(!gn){const p=POS.ore;lfBay(f,p.x-96,p.y-122,192,244,m);lfTrack(f,WXL0+10,WXL0+660,POS.oreTrainY,{g:9,w:17,st:16,old:cl});f.fillStyle='rgba(24,14,9,.26)';SK.rr(f,-236,590,200,70,8);f.fill();SK.rr(f,POS.skip.x-54,POS.skip.y-48,108,96,10);f.fill()}
 const rail=(y,x0,x1)=>lfTrack(f,x0,x1,y,{old:cl});
 if(era()===7){rail(POS.torpA,ESFG.tapX-80,POS.torpX1+70);rail(POS.torpB,ESFG.tapX+60,POS.torpX1-60)}
 else if(era()<5){if(!gn){rail(POS.torpA,-340,POS.torpX1+70);rail(POS.torpB,-340,POS.torpX1-60);if(cl){f.fillStyle='rgba(112,110,105,.4)';f.fillRect(-340,POS.torpA-16,POS.torpX1+410,54)}}}
 else{f.fillStyle='rgba(20,18,18,.26)';f.fillRect(20,CSG.y-34,CSG.xf-20,68);f.fillStyle='rgba(20,18,18,.2)';SK.rr(f,SLAGP.x-60,SLAGP.y-50,120,104,10);f.fill()}
 if(B_('h2')&&mbSt('dri')!=='gone'){const Y=P4G.yard;lfBay(f,Y.x0,Y.y0+40,Y.x1-Y.x0,Y.y1-Y.y0-40,m);lfTrack(f,WX0+10,-1270,P4G.rail,{g:9,w:17,st:16});f.fillStyle='rgba(20,18,18,.2)';f.beginPath();f.arc(P4G.shaft.x,P4G.shaft.y,P4G.shaft.R+30,0,TAU);f.fill()}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;f.fillStyle='rgba(20,18,18,.2)';SK.rr(f,E.x0-110,E.y0-30,E.x1-E.x0+150,E.trafo.y+E.trafo.h+16-(E.y0-30),14);f.fill()}
 if(era()>=8)p5Floor(f);crnRunway(f,'skrap');crnRunway(f,'ose');if(lv('malmkran')&&!cl)crnRunway(f,'malm');if(B_('vv')&&(lv('magkran')||AUTO()))crnRunway(f,'mag');
 /* furnace platform: a ring of laid stone / steel, a little proud of the floor */
 {const F0=POS.F,sm=ET()==='sm',sh=o=>{f.beginPath();if(sm)SK.rr(f,676-o,404-o,250+2*o,394+2*o,14+o);else f.arc(F0.x,F0.y,150+o,0,TAU)};f.save();f.translate(3,4);sh(1);f.fillStyle='rgba(16,10,8,.24)';f.fill();f.restore();sh(0);f.fillStyle=m?'rgba(60,58,57,.2)':'rgba(60,42,32,.2)';f.fill();f.strokeStyle='rgba(16,10,8,.2)';f.lineWidth=5;sh(-4);f.stroke();f.strokeStyle=m?'rgba(206,200,190,.34)':'rgba(206,166,124,.34)';f.lineWidth=5;sh(-3.5);f.stroke();
  if(!sm){f.strokeStyle='rgba(16,10,8,.35)';f.lineWidth=1.5;f.beginPath();for(let i=0;i<40;i++){const a=i/40*TAU,c=Math.cos(a),s=Math.sin(a);f.moveTo(F0.x+c*142,F0.y+s*142);f.lineTo(F0.x+c*150,F0.y+s*150)}f.stroke()}}
 if(slagOn()){const p=POS.slagp;f.fillStyle='rgba(20,12,9,.3)';f.beginPath();f.ellipse(p.x+3,p.y+4,87,59,0,0,TAU);f.fill();f.fillStyle='#3f3732';f.beginPath();f.ellipse(p.x,p.y,84,56,0,0,TAU);f.fill();for(let i=0;i<150;i++){const a=r()*TAU,d=Math.sqrt(r()),s=1.4+r()*2.6,x=p.x+Math.cos(a)*d*80,y=p.y+Math.sin(a)*d*52;f.fillStyle='rgba(12,8,6,.4)';f.fillRect(x+.8,y+1,s*1.6,s);f.fillStyle=r()<.5?'#6e655d':'#544b45';f.beginPath();f.ellipse(x,y,s,s*.75,a,0,TAU);f.fill();f.fillStyle='rgba(255,235,210,.22)';f.fillRect(x-s*.6,y-s*.6,s*.8,1)}}
 /* the ladle car's track bed */
 if(carOn()){const y=POS.tap.y,x0=POS.rail.x0,x1=POS.rail.x1,p0=POS.park[0],p1=POS.park[1];
  f.fillStyle='rgba(14,12,12,.55)';SK.rr(f,p0.x-28,y+30,56,p1.y-y,4);f.fill();f.strokeStyle='rgba(245,197,24,.7)';f.lineWidth=3;SK.rr(f,p0.x-26,y+32,52,p1.y-y-4,3);f.stroke();
  for(const p of[p0,p1]){lkBox(f,p.x-24,p.y-27,8,54,5,'#6d7079',{r:1.5});lkBox(f,p.x+16,p.y-27,8,54,5,'#6d7079',{r:1.5});f.fillStyle='rgba(0,0,0,.4)';f.fillRect(p.x-16,p.y-4,32,8)}
  f.fillStyle='rgba(14,10,8,.4)';f.fillRect(x0+3,y-26,x1-x0,60);f.fillStyle='#26262a';f.fillRect(x0,y-30,x1-x0,60);{const q=f.createLinearGradient(0,y-24,0,y+24);q.addColorStop(0,'#1a1a1e');q.addColorStop(.3,'#2c2c31');q.addColorStop(1,'#36353a');f.fillStyle=q;f.fillRect(x0,y-24,x1-x0,48)}
  f.fillStyle=hz;f.fillRect(x0,y-30,x1-x0,5);f.fillRect(x0,y+25,x1-x0,5);f.fillRect(x0,y-30,5,60);f.fillRect(x1-5,y-30,5,60);f.fillStyle='rgba(255,255,255,.25)';f.fillRect(x0,y-30,x1-x0,1.3);f.fillRect(x0,y+25,x1-x0,1.3);
  SK.rail(f,x0+8,x1-8,y,40);
  {const w0=POS.rail.w0,w1=POS.rail.w1,q=f.createLinearGradient(w0,0,w1,0);q.addColorStop(0,'#6d7078');q.addColorStop(1,'#4a4c53');f.fillStyle=q;f.fillRect(w0,y-30,w1-w0,60);f.fillStyle='rgba(255,255,255,.13)';for(let yy=y-26;yy<y+28;yy+=6)for(let xx=w0+3+((yy/6)&1)*3;xx<w1-2;xx+=6)f.fillRect(xx,yy,3,1.4);
   f.fillStyle='#f5c518';f.fillRect(w0,y-30,4,60);f.fillRect(w1-4,y-30,4,60);f.fillStyle='rgba(20,18,18,.5)';f.fillRect(w0+4,y-21.5,w1-w0-8,2.2);f.fillRect(w0+4,y+19.5,w1-w0-8,2.2)}
  f.fillStyle='#3a3d44';f.fillRect(x0+8,y+16,x1-x0-16,5);
  for(const bx of[x0+7,x1-14])lkBox(f,bx,y-23,7,46,7,'#b03a2c',{r:1.5});
  {const sx=POS.stand.x;lkBox(f,sx-26,y-29,52,9,6,'#7a808a',{r:1.5});lkBox(f,sx-26,y+20,52,9,6,'#7a808a',{r:1.5})}}
 else lfTrack(f,POS.tap.y-40,POS.park[1].y+40,POS.tap.x,{v:1,g:20,w:26,st:14});
 /* roller tables / conveyors */
 for(const[p,on]of ROLLS){if(!on())continue;const pt=()=>{f.beginPath();p.forEach((q,i)=>i?f.lineTo(q[0],q[1]):f.moveTo(q[0],q[1]))},st=(c,w)=>{f.strokeStyle=c;f.lineWidth=w;pt();f.stroke()};f.lineCap='butt';f.lineJoin='miter';f.save();f.translate(3,5);st('rgba(12,9,8,.36)',24);f.restore();st('#4c5058',24);st('#8a9099',22);st('#33363c',18);f.setLineDash([4,5]);st('#6d747e',16);f.lineDashOffset=0;f.setLineDash([1.4,7.6]);st('#c3c8cf',16);f.setLineDash([])}
 /* truck bays */
 {const p=POS.truck1;f.fillStyle='rgba(20,16,14,.4)';SK.rr(f,p.x-48,p.y-110,96,260,4);f.fill();lkBox(f,p.x-48,p.y-116,96,8,6,'#6f6a64',{r:2});f.fillStyle=hz;f.fillRect(p.x-46,p.y-111,92,5)}
 if(B_('stel')){const p=POS.truck2;f.fillStyle='rgba(20,16,14,.4)';SK.rr(f,p.x-140,p.y-46,300,92,4);f.fill();lkBox(f,p.x-146,p.y-46,9,92,6,'#6f6a64',{r:2});f.fillStyle=hz;f.fillRect(p.x-144,p.y-44,5,86)}
 if(zoneShown(ZN.utlast))lfTrack(f,ZN.utlast.x0+10,WW,POS.railY,{g:12,w:23,st:18});
 /* quay and sea */
 {const qy=QY,wg=f.createLinearGradient(0,qy,0,min(WH,WHM));wg.addColorStop(0,C.water2);wg.addColorStop(1,C.water);f.fillStyle=wg;f.fillRect(QX,qy,WW-QX,WH-qy);const dk=f.createLinearGradient(0,qy,0,qy+34);dk.addColorStop(0,'rgba(6,14,24,.5)');dk.addColorStop(1,'rgba(6,14,24,0)');f.fillStyle=dk;f.fillRect(QX,qy,WW-QX,34);
  f.fillStyle='#8a847b';f.fillRect(QX,qy-14,WW-QX,14);f.fillStyle='rgba(255,246,226,.35)';f.fillRect(QX,qy-14,WW-QX,1.5);f.fillStyle=hz;f.fillRect(QX,qy-8,WW-QX,8);for(let x=QX+50;x<WW;x+=140)lkCyl(f,x+7,qy-13,7,10,'#4a4d54',{k:.5});
  f.lineCap='round';for(let i=0;i<34;i++){const x=QX+10+r()*(WW-QX-40),y=qy+20+r()*(WH-qy-30),s=8+r()*14;f.strokeStyle=`rgba(190,226,244,${.07+r()*.12})`;f.lineWidth=2;f.beginPath();f.moveTo(x,y);f.quadraticCurveTo(x+s/2,y-4,x+s,y);f.stroke()}f.lineCap='butt'}
 /* the hall's outer wall */
 const b='#3a332e';f.fillStyle='#14181f';if(WXL>WX0)f.fillRect(WX0,0,WXL-WX0,WH);const wl=(x,y,w,h)=>{f.fillStyle='rgba(12,8,6,.3)';f.fillRect(x+3,y+4,w,h);f.fillStyle=b;f.fillRect(x,y,w,h);f.fillStyle='rgba(255,230,200,.16)';if(w>h)f.fillRect(x,y+h-1.6,w,1.6);else f.fillRect(x+w-1.6,y,1.6,h)};
 wl(WXL,0,WW-WXL,10);wl(WXL,0,10,WH);f.fillStyle=b;f.fillRect(WXL,WH-10,QX-WXL,10);f.fillRect(WW-10,0,10,QY);if(WH>WHM&&!bandOn()){f.fillRect(OUTX,WHM-10,QX-OUTX,10);f.fillRect(OUTX-10,WHM-10,10,WH-WHM+10)}}
function lfPlates(f){f.textBaseline='middle';for(const z of ZONES){if(!zoneShown(z))continue;const p=zonePlate0(z),w=plateW(p,f);f.fillStyle='rgba(14,9,7,.38)';SK.rr(f,p.x+2,p.y+3,w,p.h,10);f.fill();SK.box(f,p.x,p.y,w,p.h,p.col,null,10);f.fillStyle='rgba(255,255,255,.28)';SK.rr(f,p.x+6,p.y+1.5,w-12,3,1.5);f.fill();f.font=`800 11px ${FONT}`;f.textAlign='center';f.fillStyle='#111';f.fillText(p.t,p.x+w/2,p.y+p.h/2+.5)}}
let LFY0=-1e9,LFY1=1e9;
function lfBake(f,sx,oy,w,h){LFY0=oy-60;LFY1=oy+h+60;const m=lfMat(),X0=WX0+sx,X1=X0+w;f.setTransform(1,0,0,1,-X0,-oy);f.globalAlpha=1;lfGround(f,m,X0,X1,oy,oy+h);lfPlots(f,m,X0,X1);lfThings(f,m);flowBake(f);lfPlates(f);f.setTransform(1,0,0,1,0,0);LFY0=-1e9;LFY1=1e9}
/* 5j's mask (8 px cells): 1 = plain ground, 2 = something lies there */
let lfMask=null;
function lfMakeMask(){for(const _ of lfMaskG());}
function*lfMaskG(){const W=DF.MBX,H=DF.MBY,M=new Uint8Array(W*H).fill(2);if(lfMat()!==1){lfMask=M;return}const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d',{willReadFrequently:true});if(!q)return;q.setTransform(1/8,0,0,1/8,-GX0/8,0);try{lfThings(q,1);flowBake(q);lfPlates(q);yield;const im=q.getImageData(0,0,W,H);if(!im||!im.data)return;for(let i=0;i<W*H;i++)M[i]=im.data[i*4+3]<30?1:2}catch(e){}
 /* the plots' painted edges stay whole */for(const z of ZONES)if(zoneShown(z))lfWalk(z.x0+3,z.y0+3,z.x1-3,z.y1-3,14,6,(x,y)=>{const i=(x-GX0)>>3,j=y>>3;if(i>=0&&j>=0&&i<W&&j<H)M[j*W+i]=2});
 for(let i=0;i<W*H;i++)if(floor(i/W)*8>=WH)M[i]=2;lfMask=M}
{const m0=dfMaskChunk;dfMaskChunk=function(ci,cj){if(!LOOK||!lfMask)return m0(ci,cj);if(ci<0||cj<0||ci>=DF.CNX||cj>=DF.CNY)return;const k=cj*DF.CNX+ci;if(DF.mok[k])return;DF.mok[k]=1;const nb=DF.CW/8;for(let j=0;j<nb;j++){const o=(cj*nb+j)*DF.MBX+ci*nb;if(o<DF.mask.length)DF.mask.set(lfMask.subarray(o,min(o+nb,DF.mask.length)),o)}}}
/* the floor itself is painted in cells by 5q_quality (flCell → lfBake above, or bakeOn in the future eras) */
/* the future floor: the same places, the new material */
{const t0=FK.tiles;FK.tiles=function(f,x0,y0,x1,y1){if(!LOOK)return t0(f,x0,y0,x1,y1);f.fillStyle=lfPat(2);f.fillRect(x0,y0,x1-x0,y1-y0)};const n0=nePat;nePat=function(){return LOOK?lfPat(2):n0()}}
{const z0=futZoneBake;futZoneBake=function(f,z){if(!LOOK||!FUTOK||!zoneBuilt(z)||z.rj&&rjClosed())return z0(f,z);const w=z.x1-z.x0,h=z.y1-z.y0;
  /* a soft pool of the plot's colour along its edge, a low white kerb with a lit top, and its light set into the floor */
  f.fillStyle=rgba(z.col,.045);SK.rr(f,z.x0,z.y0,w,h,16);f.fill();f.save();SK.rr(f,z.x0,z.y0,w,h,16);f.clip();for(const[q,a]of[[44,.03],[24,.05],[12,.07]]){f.strokeStyle=rgba(z.col,a);f.lineWidth=q*2;SK.rr(f,z.x0,z.y0,w,h,16);f.stroke()}f.restore();
  f.strokeStyle='rgba(44,62,88,.26)';f.lineWidth=6;SK.rr(f,z.x0+4.5,z.y0+5.5,w-5,h-5,15);f.stroke();f.strokeStyle='#b4c0cc';f.lineWidth=6.4;SK.rr(f,z.x0+2,z.y0+2.6,w-4,h-4,15);f.stroke();f.strokeStyle='#f7fafc';f.lineWidth=4.6;SK.rr(f,z.x0+2,z.y0+1.6,w-4,h-4,15);f.stroke();
  f.strokeStyle=rgba(z.col,.2);f.lineWidth=7;SK.rr(f,z.x0+9.5,z.y0+9.5,w-19,h-19,10);f.stroke();f.strokeStyle=rgba(z.col,.75);f.lineWidth=2.2;SK.rr(f,z.x0+9.5,z.y0+9.5,w-19,h-19,10);f.stroke();f.strokeStyle='rgba(255,255,255,.75)';f.lineWidth=.8;f.stroke();return true}}

/* ================= prints ================= */
const LP=[],LPMAX=340,LPU=[],LPM=new WeakMap();let LPT=0;
/* one boot: pressed into the ground – dark on the lit side, a thin lit rim on the far side */
function lpBoot(){return lkCache('5p-boot',18,14,9,7,q=>{for(const[o,c]of[[1,'rgba(255,232,200,.55)'],[0,'#1c100a']]){q.fillStyle=c;q.beginPath();q.ellipse(2.4,o,4.2,2.9,0,0,TAU);q.ellipse(-4.4,o,2.5,2.2,0,0,TAU);q.fill()}q.fillStyle='rgba(255,226,190,.28)';for(const x of[-5,0,2.2,4.4])q.fillRect(x,-1.8,1,3.6)})}
function lpTyre(){return lkCache('5p-tyre',14,8,7,4,q=>{q.fillStyle='rgba(28,18,12,.55)';q.fillRect(-6,-2.6,12,5.2);q.fillStyle='rgba(12,8,6,.8)';for(let x=-6;x<6;x+=3){q.fillRect(x,-2.6,1.6,2.4);q.fillRect(x+1.4,.2,1.6,2.4)}})}
function lpPuff(){return lkCache('5p-puff',40,40,20,20,q=>{const g2=q.createRadialGradient(-3,-3,1,0,0,19);g2.addColorStop(0,'rgba(236,214,184,.95)');g2.addColorStop(.5,'rgba(214,190,160,.5)');g2.addColorStop(1,'rgba(200,176,146,0)');q.fillStyle=g2;q.fillRect(-20,-20,40,40)})}
const lpAdd=(k,x,y,a,s)=>{if(LP.length>=LPMAX)LP.shift();LP.push({k,x,y,a,s:s||1,t:T})};
/* the ground gives where somebody has gone far enough; a jump (new era, loading) leaves nothing */
function lpWalk(a,step,m,big){if(!a||!isFinite(a.x))return;let q=LPM.get(a);if(!q){LPM.set(a,{x:a.x,y:a.y,f:1});return}const dx=a.x-q.x,dy=a.y-q.y,d=hyp(dx,dy);if(d<step)return;const n=Math.atan2(dy,dx),x0=q.x,y0=q.y;
 if(big&&d<=90){/* a wheel leaves no gaps: one stamp for every step, also when a frame is long */const k=floor(d/step);for(let i=1;i<=k;i++){q.x=x0+dx/d*step*i;q.y=y0+dy/d*step*i;if(inView(q.x,q.y,40))lpAdd(1,q.x,q.y,n,big)}return}
 q.x=a.x;q.y=a.y;if(d>90||!inView(a.x,a.y,40))return;q.f=-q.f;lpAdd(m===2?2:0,a.x-Math.sin(n)*4.6*q.f,a.y+1+Math.cos(n)*3.2*q.f,n);
 if(m<2&&!RM&&(a===P||m===0&&q.f>0)&&LPU.length<46)for(let i=0;i<(a===P&&m===0?2:1);i++)LPU.push({x:a.x-Math.cos(n)*4,y:a.y+2,vx:-Math.cos(n)*10+rnd(-9,9),vy:-Math.sin(n)*5-rnd(3,12),t:T,l:m?.45:.7,s:(m?.28:.42)*(a===P?1.15:.85)})}
LK.prints=function(){const m=lfMat(),dt=T-LPT;if(dt<0||dt>30){LP.length=0;LPU.length=0}LPT=T;
 lpWalk(P,m===2?21:17,m);for(const h of helpers){if(h.agv)lpWalk(h,11,m,11);else if(!inCab(h))lpWalk(h,m===2?24:18,m)}for(const w of WALK)lpWalk(w,18,m);if(lv('operator'))lpWalk(TAPPER,18,m);
 /* the lorries: one stamp for each stretch they roll, at the rear axle */
 for(const[v,x,y,k]of[[VEH.bil1,POS.truck1.x,POS.truck1.y+84,0],[VEH.bil2,POS.truck2.x-92,POS.truck2.y,1]]){let q=LPM.get(v);if(!q)LPM.set(v,q={o:v.off});const go=v.off-q.o,ns=floor(Math.abs(go)/11);if(!ns)continue;const o0=q.o,sg=go<0?-11:11;q.o=o0+sg*ns;if(k&&!B_('stel'))continue;for(let i=1;i<=ns;i++){const of=o0+sg*i;if(of>460)continue;const X=k?x+of:x,Y=k?y:y+of;if(inView(X,Y,60))lpAdd(1,X,Y,k?0:PI/2,31)}}
 const LIFE=m===0?20:m===1?11:1.25,TL_=m===0?24:m===1?13:3.2;let n=0;
 for(let i=0;i<LP.length;i++){const p=LP[i],life=p.k===1?TL_:LIFE,u=(T-p.t)/life;if(u>=1||u<0||p.k===2&&m<2||p.k===0&&m===2)continue;LP[n++]=p;if(!inView(p.x,p.y,40))continue;
  if(p.k===2){if(RM){g.fillStyle=`rgba(70,190,225,${.22*(1-u)})`;ell(p.x,p.y,5,3);g.fill();continue}const r=3.5+u*15,a=(1-u)*(1-u);g.fillStyle=`rgba(120,226,250,${.3*a})`;ell(p.x,p.y,r*.8,r*.46);g.fill();g.strokeStyle=`rgba(40,176,214,${.7*a})`;g.lineWidth=1.5;ell(p.x,p.y,r,r*.58);g.stroke();continue}
  const f=u<.55?1:(1-u)/.45,c=Math.cos(p.a),s=Math.sin(p.a);g.save();g.translate(p.x,p.y);
  if(p.k===0){g.globalAlpha=f*(m===0?.62:.3);g.transform(c,s*.72,-s,c*.72,0,0);lkPut(lpBoot(),0,0)}
  else{g.globalAlpha=f*(m===0?.42:m===1?.24:.12);g.transform(c,s,-s,c,0,0);const t=lpTyre(),w=p.s;lkPut(t,0,-w);lkPut(t,0,w)}g.restore()}
 LP.length=n;let j=0;for(const p of LPU){const u=(T-p.t)/p.l;if(u>=1||u<0)continue;LPU[j++]=p;const r=20*p.s*(.6+u*1.3),k=T-p.t;g.globalAlpha=(m?.2:.38)*(1-u)*min(1,u*8);const c=lpPuff();g.drawImage(c.e,p.x+p.vx*k-r,p.y+p.vy*k-r,2*r,2*r)}LPU.length=j;g.globalAlpha=1};
/* the wet trail of the sweeper: one smooth band that dries from its far end (it was a row of turned rectangles that lay over each other:
   dark fans where it turned round, a ladder of edges everywhere). Old band and new band meet edge to edge, so nothing is darkened twice */
{const o=drawWet;drawWet=function(){if(!LOOK)return o();while(WET.length&&T-WET[0].t>9)WET.shift();const n=WET.length;if(n<2)return;const f=FUT(),B=10;ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
 for(let b=0;b<B;b++){const P_=[];let on=false;for(let i=1;i<n;i++){const w=WET[i],v=WET[i-1],a=min(B-1,floor((T-w.t)/9*B));if(a!==b||hyp(w.x-v.x,w.y-v.y)>90||!inView(w.x,w.y,60)){on=false;continue}if(!on)P_.push([v.x,v.y,0]);P_.push([w.x,w.y,1]);on=true}if(!P_.length)continue;
  const k=1-(b+.5)/B;ctx.beginPath();for(const[x,y,l]of P_)l?ctx.lineTo(x,y):ctx.moveTo(x,y);ctx.lineWidth=64;ctx.strokeStyle=f?`rgba(96,150,180,${.2*k})`:`rgba(24,34,46,${.3*k})`;ctx.stroke();ctx.lineWidth=40;ctx.strokeStyle=f?`rgba(255,255,255,${.2*k})`:`rgba(170,205,230,${.07*k})`;ctx.stroke()}ctx.restore()}}
/* the lamps' light sits on the lamps: the sweeper's on its roof bar, a cart's on its sensor head (both lay on the middle of the machine) */
{const o=drawLifeGlow,b0=beacon;drawLifeGlow=function(){if(!LOOK)return o();beacon=(x,y,c,k)=>{if(c==='#4aa8ff')return;if(SWEEP.on&&x===SWEEP.x-10&&y===SWEEP.y){const c2=Math.cos(SWEEP.a),s=Math.sin(SWEEP.a),h=Math.abs(c2)>=Math.abs(s);return b0(x+10+(h?(c2>=0?17:-17):0),y+(h?-30:s>0?-14:-46),FUT()?'#4fd8ff':c,k*.8)}return b0(x,y,c,k)};
  try{o();for(const h of helpers)if(h.agv&&inView(h.x,h.y,40)){const a=h.ang||0;mrPt(h.x,h.y+4,a,17,0,20.2);if(!RM)glowC(_px,_py,11,FUT()?'#4fd8ff':'#ffb030',Math.sin(T*8+h.gi)>0?.5:.12)}}finally{beacon=b0}}}
