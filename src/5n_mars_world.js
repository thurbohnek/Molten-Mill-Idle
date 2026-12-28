/* 5n_mars_world – the ground, the sky, the green stages, dust fog, storm and the flight. See 5n_mars.js.
   HOW THE GROUND IS MADE (nothing here is an image file):
   1. mrwField: a height map of the whole plain (dunes, craters, mesas, the terraced mine, lake basins, the canyon). It is lit from
      the left, long shadows are cast over it, and it is turned into the oblique view of the game, so cliffs really stand up.
      Made once per visit (it is the same at every stage).
   2. mrwBake: colours that map for one stage (0–7) and draws the fine things on top: rocks, paths, places, water, grass, trees.
   Both are generators: they work a few ms per frame (mrwWork), and the new ground fades in over the old one. */
const MRK=.7,MRSHX=.8,MRSHY=.2;
const MRF=.35,MRFY=100,MRFW=1120,MRFH=1015,MRFJ=52,MRYB=MRFY+MRFH/MRF;/* the field: scale, first world y, size, first ground row, last world y */
/* lakes in free places (never on stations, pads, places or paths). f = the stage they fill */
const MRLAKE=[{x:2800,y:800,rx:262,ry:122,s:1.3,f:3},{x:1870,y:2200,rx:285,ry:92,s:4.1,f:3},{x:1720,y:1204,rx:86,ry:37,s:2.2,f:3},{x:1135,y:1905,rx:128,ry:54,s:5.2,f:3},{x:1160,y:1692,rx:104,ry:44,s:2.9,f:3},{x:1960,y:1020,rx:88,ry:37,s:.9,f:4},{x:500,y:1322,rx:76,ry:33,s:4.6,f:3},{x:1866,y:776,rx:98,ry:42,s:1.9,f:3},{x:400,y:2010,rx:165,ry:56,s:.6,f:4}];
const mrwBlob=(l,a)=>l.pd?1+.24*Math.sin(2*a+l.s)+.2*Math.sin(3*a+l.s*2.3)+.09*Math.sin(5*a+l.s*3.1):l.rx<62?1+.07*Math.sin(2*a+l.s)+.05*Math.sin(3*a+l.s*2.3):1+.12*Math.sin(2*a+l.s)+.1*Math.sin(3*a+l.s*2.3)+.05*Math.sin(5*a+l.s*3.1)+.02*Math.sin(9*a+l.s*5)+.005*Math.sin(17*a+l.s*7);
const mrwIn=(l,x,y)=>{const dx=(x-l.x)/l.rx,dy=(y-l.y)/l.ry,d=hyp(dx,dy);return d>1.7?9:d/mrwBlob(l,Math.atan2(dy,dx))};
/* (23.12) the lake at the shipyard AVY is gone, and the eastern river now ends in the great canyon */
/* they keep clear of all stations, pads, places and the straight ways between them. MR_.water = the lakes of the stage that is shown */
const mrwLk=(l,n)=>n<l.f?0:min(1,.8+.1*(n-l.f));
/* river beds: dry at first, a trickle at stage 5, rivers from stage 6 */
const mrwCurve=p=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)],n=max(2,Math.ceil(hyp(c[0]-b[0],c[1]-b[1])/16));for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o};
const MRRIV=[[[2560,300],[2610,390],[2575,480],[2640,570],[2690,700]],[[2770,905],[2715,1010],[2755,1110],[2690,1220],[2735,1340],[2680,1450],[2725,1570],[2775,1680],[2850,1765],[2905,1850],[2925,1950],[2890,2050],[2880,2150]],[[2398,2058],[2330,2062],[2240,2100],[2130,2150]],
 [[-40,850],[20,910],[70,970],[110,1040],[90,1110],[180,1190],[245,1270],[165,1350],[120,1440],[205,1530],[230,1640],[150,1740],[190,1840],[280,1925],[330,1985]],[[1600,2235],[1500,2300],[1420,2270],[1370,2330],[1420,2440],[1360,2560],[1440,2720],[1400,2999]]].map(mrwCurve);
const mrwRW=n=>n<5?0:n===5?6:n===6?12:14;
/* where the base stands: the ground is calm there. [x, y, radius] */
const mrwCalm=()=>{const o=[[MQ.hab.x,MQ.hab.y,250],[MQ.hab.x-170,MQ.hab.y+110,150],[MQ.hab.x+180,MQ.hab.y-40,150],[MQ.sol.x-130,MQ.sol.y,150],[MQ.sol.x+130,MQ.sol.y,150],[MQ.green.x-80,MQ.green.y,125],[MQ.green.x+80,MQ.green.y,125],[MQ.port.x,MQ.port.y,150]];
 for(const k of['land','furn','wat','gar','lab','gas','mir','shl'])o.push([MQ[k].x,MQ[k].y,(MQ[k].r||60)+34]);for(const k of['crate','earth','ore','hop','fe','store','ice','icew','food','eat'])o.push([MQ[k].x,MQ[k].y,70]);
 for(const a of[MRB,MRU])for(const p of a)o.push([p.x,p.y-8,62]);return o};
const MRPATH=[[[420,1770],[560,1690],[600,1560],[640,1450],[700,1290],[850,1090],[1120,1130],[1260,1150],[1400,1100],[1470,1190],[1560,1180],[1700,1110],[1715,1030]],[[640,1450],[820,1480],[1010,1450],[1200,1420],[1400,1350]],[[1400,1100],[1420,1230],[1400,1350]],[[1715,1050],[1830,1170],[1960,1260],[2060,1320],[2150,1345]],[[1960,1260],[1900,1420],[1860,1580]],[[1400,1360],[1560,1520],[1700,1560],[1860,1580],[2060,1680],[2220,1760],[2350,1760]],
 [[1120,1130],[1140,1000],[1180,890],[1300,840],[1400,800],[1500,760],[1600,740],[1700,690],[1745,620],[1860,630],[1985,660],[2090,640]],[[1180,890],[1010,920],[900,1000],[850,1090]],[[640,1070],[740,1100],[850,1090]],[[1180,640],[1200,590],[1230,560],[1380,540],[1520,470]],[[1400,800],[1330,680],[1180,640]],[[640,1450],[700,1620],[730,1740],[760,1840]],[[760,1840],[980,1788],[1200,1794],[1380,1810],[1500,1830],[1680,1850],[1860,1900]],[[1010,1450],[1120,1300],[1120,1130]],[[1985,660],[2050,730],[2110,790]]].map(mrwCurve);
/* flat-topped mountains: x, y of the foot, half width, half depth, height, kind (1 ice, 2 deep red, 3 dark) */
const MRMESA=[[110,268,210,26,92,0],[470,262,150,15,46,0],[880,266,240,22,104,0],[1330,262,130,14,52,2],[1590,264,150,18,78,0],[1900,280,215,30,84,1],[2330,266,190,22,112,0],[2660,262,130,14,50,3],[3070,276,200,26,122,2],
 [2950,392,176,34,84,1],[2965,1112,176,52,64,2],[3060,1050,120,36,92,2],[200,560,150,46,34,3],
 [10,420,96,54,66,0],[-10,820,84,60,60,2],[-20,1560,80,70,54,0],[0,2080,60,40,40,3],[3210,660,96,58,78,0],[3230,1400,90,60,70,3],[3240,1880,104,54,66,0],[700,372,100,18,34,0],[2060,980,64,17,22,3],
 [560,2560,300,60,100,0],[1080,2660,200,50,74,3],[1880,2580,260,56,92,2],[2500,2640,280,64,110,0],[3080,2560,190,60,96,0],[80,2640,240,60,90,2],[1500,2900,500,60,90,0],[2500,2950,500,60,90,3],[500,2930,400,60,90,0]];
/* ---------- the look of the eight stages ---------- */
const MRWP=[
 {pal:[74,42,38,134,58,36,180,88,48,212,134,78,236,184,130],sky:['#7d5140','#c08a64','#eec69a'],hz:[226,176,132],dust:'#dca06c',frost:.95,wet:0,veg:9},
 {pal:[54,34,34,102,48,36,146,74,48,180,112,74,206,154,114],sky:['#7a6058','#bd978a','#ecc9b0'],hz:[218,182,158],dust:'#d3a07c',frost:.32,wet:.55,veg:9},
 {pal:[68,46,42,128,66,46,172,100,64,204,144,98,230,188,144],sky:['#7f97ab','#c3c3bd','#f3dcc0'],hz:[228,206,184],dust:'#dcb48e',frost:.1,wet:.28,veg:9,cl:.55},
 {pal:[70,48,42,126,70,48,168,102,66,200,144,98,228,188,144],sky:['#6d9cc4','#b3cbd4','#f3e0c8'],hz:[220,212,200],dust:'#dcb894',frost:0,wet:.2,veg:9,cl:.75},
 {pal:[70,50,42,124,72,48,164,104,68,196,146,98,226,190,144],sky:['#66a0cb','#aed0dc','#f0e4cc'],hz:[214,216,202],dust:'#e0c8a4',frost:0,wet:.12,veg:.6,vs:.07,g0:[62,78,34],g1:[146,158,66],cl:.8},
 {pal:[74,54,42,128,78,50,166,110,70,198,150,100,226,192,144],sky:['#5b9fd2','#a6d2e6','#eee9d2'],hz:[206,220,208],dust:'#e2d2aa',frost:0,wet:.08,veg:.43,vs:.11,g0:[70,102,42],g1:[164,184,82],cl:.85},
 {pal:[74,56,42,128,80,50,164,112,70,196,150,100,224,192,142],sky:['#4c9bd6','#9ad2ee','#e8efdc'],hz:[196,220,214],dust:'#e2d8b6',frost:0,wet:.05,veg:.29,vs:.12,g0:[44,88,40],g1:[126,168,72],cl:.9},
 {pal:[80,54,42,136,74,46,176,108,68,206,152,100,232,196,146],sky:['#2585dc','#72bff2','#dbf0f6'],hz:[190,222,234],dust:'#e8e0c4',frost:0,wet:0,veg:.17,vs:.12,g0:[46,106,44],g1:[142,196,82],cl:1}];
const mrwRgb=(c,a)=>'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')';
/* two hex colours mixed, as hex (mix() gives rgb(), which hx() cannot read) */
const mrwMix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const mrwCv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c};
/* ---------- 0. a tile of noise all the rest is made of ---------- */
function mrwNoise(){if(MR_.wF)return MR_.wF;const F=new Float32Array(65536);let am=1;for(const[p,sd]of[[4,1],[8,2],[16,3],[32,4],[64,5]]){const L=new Float32Array(p*p),r=seeded(sd*977+5);for(let i=0;i<p*p;i++)L[i]=r()*2-1;const k=p/256;for(let y=0;y<256;y++){const v=y*k,j=v|0,t=v-j,ft=t*t*(3-2*t),a=j*p,b=((j+1)%p)*p;for(let x=0;x<256;x++){const u=x*k,i=u|0,s=u-i,fs=s*s*(3-2*s),i2=(i+1)%p,p0=L[a+i]+(L[a+i2]-L[a+i])*fs,p1=L[b+i]+(L[b+i2]-L[b+i])*fs;F[y*256+x]+=am*(p0+(p1-p0)*ft)}}am*=.55}
 for(let i=0;i<65536;i++)F[i]*=.92;return MR_.wF=F}
function mrwSmp(F,u,v){const iu=Math.floor(u),iv=Math.floor(v),fu=u-iu,fv=v-iv,a=(iv&255)<<8,b=((iv+1)&255)<<8,c=iu&255,d=(iu+1)&255,p=F[a|c],q=F[a|d],r=F[b|c],s=F[b|d],t=p+(q-p)*fu;return t+(r+(s-r)*fu-t)*fv}
const mrwS=(a,b,x)=>{const t=x<=a?0:x>=b?1:(x-a)/(b-a);return t*t*(3-2*t)};
/* how much of the base stands here (0–1), from a coarse grid */
function mrwKeepG(){if(MR_.wK)return MR_.wK;const W=161,H=152,K=new Float32Array(W*H),C=mrwCalm();for(const[x,y,r]of C){const i0=max(0,floor((x-r*1.6)/20)),i1=min(W-1,Math.ceil((x+r*1.6)/20)),j0=max(0,floor((y-r*1.6)/20)),j1=min(H-1,Math.ceil((y+r*1.6)/20));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const v=1-mrwS(r*.85,r*1.5,hyp(i*20-x,(j*20-y)*1.12));if(v>K[j*W+i])K[j*W+i]=v}}
 /* Q = the ground people walk on: paths and round the pads. No grass there */const Q=MR_.wQ=new Float32Array(W*H);for(const a of[MRB,MRU,Object.values(MQ).filter(p=>!p.w&&!(p.r>=0))])for(const p of a)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const o=(Math.round(p.y/20)+j)*W+Math.round(p.x/20)+i,v=1-mrwS(22,58,hyp(i*20,j*20));if(o>=0&&o<W*H&&v>Q[o])Q[o]=v}
 for(const p of MRPATH)for(const[x,y]of p)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const a=Math.round(x/20)+i,b=Math.round(y/20)+j;if(a<0||b<0||a>=W||b>=H)continue;const d=hyp(a*20-x,b*20-y),v=.95*(1-mrwS(16,58,d)),u=1-mrwS(6,40,d);if(v>K[b*W+a])K[b*W+a]=v;if(u>Q[b*W+a])Q[b*W+a]=u}
 /* soften it, or the coarse squares show in the low light */for(let k=0;k<3;k++){const B=K.slice();for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const o=j*W+i;K[o]=(B[o]*4+(B[o-1]+B[o+1]+B[o-W]+B[o+W])*2+B[o-W-1]+B[o-W+1]+B[o+W-1]+B[o+W+1])/16}}
 return MR_.wK=K}
const mrwTrod=(x,y)=>mrwKeep(x,y,MR_.wQ);
function mrwKeep(x,y,Q){const K=Q||MR_.wK||mrwKeepG(),u=clamp(x/20,0,159.9),v=clamp(y/20,0,150.9),i=u|0,j=v|0,a=u-i,b=v-j,o=j*161+i;return(K[o]*(1-a)+K[o+1]*a)*(1-b)+(K[o+161]*(1-a)+K[o+162]*a)*b}
function mrwRivD(x,y){let m=1e9;for(const r of MRRIV)for(const p of r){const dx=p[0]-x,dy=(p[1]-y)*1.3,d=dx*dx+dy*dy;if(d<m)m=d}return Math.sqrt(m)}
/* where no plant may grow: in the water (10 px squares) */
function mrwNoG(x,y){let N=MR_.wNG;if(!N){N=MR_.wNG=new Uint8Array(320*300);for(const l of MRLAKE)for(let j=floor((l.y-l.ry*1.4)/10);j<(l.y+l.ry*1.4)/10;j++)for(let i=floor((l.x-l.rx*1.4)/10);i<(l.x+l.rx*1.4)/10;i++)if(i>=0&&i<320&&mrwIn(l,i*10+5,j*10+5)<1.04)N[j*320+i]=1;for(const R of MRRIV)for(const p of R)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=floor(p[0]/10)+i,b=floor(p[1]/10)+j;if(a>=0&&a<320&&b<300&&hyp(a*10+5-p[0],b*10+5-p[1])<21)N[b*320+a]=1}}return x<0||x>=3200||y>=3000?0:N[floor(y/10)*320+floor(x/10)]}
/* is this open ground, at least r from everything? */
const mrwFree=(x,y,r)=>mrwKeep(x,y)<.12&&hyp(x-AVY.x,y-AVY.y)>AVY.r+30+r&&!MRLAKE.some(l=>mrwIn(l,x,y)<1.02+r/l.ry)&&!MRSITES.some(s=>hyp((s.x-x)/1.25,s.y-y)<78+r)&&hyp((x-MQ.mine.x)/1.55,y-MQ.mine.y)>165+r&&hyp((x-MQ.field.x)/1.5,y-MQ.field.y)>150+r&&mrwRivD(x,y)>18+r;
/* water under this point now (the core may use it) */
function mrWaterAt(x,y){const n=mrS().stage;if(n<3)return false;for(const l of MRLAKE){const k=mrwLk(l,n);if(k&&mrwIn(l,x,y)<k)return true}const w=mrwRW(n);return w>0&&mrwRivD(x,y)<w*.8}
/* ---------- 1. the height map ---------- */
function*mrwField(){const F=mrwNoise(),W=MRFW,N=MRFH-MRFJ,h=new Float32Array(W*N),al=new Uint8Array(W*N),vg=new Uint8Array(W*N),ic=new Uint8Array(W*N),rd=new Uint8Array(W*N);yield;mrwKeepG();yield;
 const wyo=j=>MRFY+(j+MRFJ)/MRF,GY=1.6,s=(u,v)=>mrwSmp(F,u,v);
 for(let j=0;j<N;j++){const wy=wyo(j),gy=wy*GY;for(let i=0;i<W;i++){const wx=i/MRF,o=j*W+i,k=mrwKeep(wx,wy),fr=1-k,tr=k>.02?mrwTrod(wx,wy):0;
   const n1=s(wx*.062+9,gy*.058+40),n2=s(wx*.21+gy*.05,gy*.19-wx*.04+77),n3=s(wx*.021+120,gy*.024+12);let H=n1*13*(1-.86*k)+n2*3.4*(1-.8*k),A=.5+n1*.2+n2*.13-n3*.24;
   /* dunes: a long slope up from the wind, a steep one down, and wind ripples on them */
   const dm=mrwS(.02,.42,n3)*mrwS(.35,1,fr)*(wy<330?.3:1);if(dm>.01){let p=(wx+n1*95+gy*.16+n2*16)/138;p-=Math.floor(p);const c=p<.74?mrwS(0,.74,p):1-mrwS(.74,1,p),am=.35+.65*mrwS(-.5,.4,s(wx*.09+50,gy*.05));H+=dm*c*am*17;A+=dm*(.17+.1*c)}
   const rm=mrwS(-.05,.4,n3+n1*.5+n2*.35)*(1-.95*k);if(rm>0)H+=rm*.33*Math.sin((wx+n2*34+gy*.13+n1*60)*.41);
   h[o]=H;al[o]=clamp(A,0,1)*255;const v=.5+.3*n1*-1+.26*n2+.16*s(wx*.75+gy*.2,gy*.7)-n3*.12+k*.16-tr*.42;vg[o]=clamp(v,0,1)*255}
  if(j%22===21)yield}
 const box=(x,y,rx,ry,f)=>{const i0=max(0,floor((x-rx)*MRF)),i1=min(W-1,Math.ceil((x+rx)*MRF)),j0=max(0,floor((y-ry-MRFY)*MRF)-MRFJ),j1=min(N-1,Math.ceil((y+ry-MRFY)*MRF)-MRFJ);for(let j=j0;j<=j1;j++){const wy=wyo(j);for(let i=i0;i<=i1;i++)f(i/MRF,wy,j*W+i)}};
 const mixA=(o,a,t)=>{al[o]=al[o]+(a*255-al[o])*t};
 /* craters */
 const crater=(x,y,R,fresh)=>box(x,y,R*2.1,R*1.35,(wx,wy,o)=>{const a=Math.atan2(wy-y,wx-x),d=hyp(wx-x,(wy-y)*GY)/R*(1+.06*Math.sin(a*3+x)+.03*Math.sin(a*7+y));if(d>2.1)return;const D=R*.2,rim=R*.085;let q;if(d<1){q=-D+(D+rim)*Math.pow(d,2.6);if(R>60&&d<.2)q+=D*.35*(1-d/.2)}else q=rim*Math.exp(-(d-1)*3.6)*(1+.13*Math.sin(a*11+x+2*Math.sin(a*4))*min(1,(d-1)*3));h[o]=h[o]*(d<1?.25:.25+.75*min(1,(d-1)/1.1))+q;if(d<.75)mixA(o,.3,.5*(1-d));else if(d>1)mixA(o,fresh?.95:.72,.45*Math.exp(-(d-1)*2.4)*(.6+.4*Math.sin(a*13+y)))
   vg[o]=clamp(vg[o]+(d<.8?46*(1-d):0),0,255)});
 {const r=seeded(4211),big=[[2050,1050,0],[2560,1130,74],[640,330,0],[1650,890,0],[2010,1880,0],[2450,1560,0],[1000,2260,66],[640,2270,60],[2120,430,46],[2560,960,42],[1560,1690,50],[330,1330,0],[1720,1980,0],[1650,300,0],[2550,2300,0],[90,1700,0],[300,420,54],[860,470,44],[2470,1660,50],[3090,1880,60],[3080,900,48]];let R=[];for(const b of big)if(b[2])R.push(b);
  for(let i=0,n=0;i<1500&&n<86;i++){const x=r()*3200,y=310+r()*2600,q=6+Math.pow(r(),3.2)*46;if(y<2400?!mrwFree(x,y,q*1.1):false)continue;if(R.some(b=>hyp(b[0]-x,(b[1]-y)*1.5)<(b[2]+q)*1.35))continue;R.push([x,y,q]);n++}
  for(const b of R)crater(b[0],b[1],b[2],b[2]<20)}yield;
 /* the meteorite field: small fresh craters */
 {const S=MRSm.field,r=seeded(77);for(let i=0;i<13;i++){const a=i*2.4,d=20+i*8.5;crater(S.x+Math.cos(a)*d*1.35,S.y+Math.sin(a)*d*.72,9+r()*17,1)}}yield;
 /* basins and river beds */
 for(const l of MRLAKE)box(l.x,l.y,l.rx*1.6,l.ry*1.7,(x,y,o)=>{const v=mrwIn(l,x,y);if(v>1.5)return;const t=1-mrwS(.62,1.12,v);h[o]=h[o]*(.25+.75*mrwS(.9,1.5,v))-t*13;mixA(o,.86,.55*(1-mrwS(.8,1.2,v)));vg[o]=clamp(vg[o]+74*(1-mrwS(1,1.5,v)),0,255)});yield;
 for(const R of MRRIV)for(const p of R)box(p[0],p[1],44,34,(x,y,o)=>{const d=hyp(x-p[0],(y-p[1])*1.3);if(d>44)return;const t=1-mrwS(8,25,d),z=-7*t;if(h[o]>z)h[o]+=(z-h[o])*mrwS(0,1,1-d/44)*.5;mixA(o,.84,.12*t);vg[o]=min(255,vg[o]+(1-d/44)*7)});yield;
 /* the terraced mine */
 {const M=MQ.mine;box(M.x,M.y,300,200,(x,y,o)=>{const a=Math.atan2((y-M.y)*1.5,x-M.x),n=s(x*.25,y*.4),d=hyp((x-M.x)/250,(y-M.y)/163)*(1+.03*Math.sin(a*3+1)+.035*Math.sin(a*5+2)+.05*n);if(d>1.25)return;if(d>1){const e=(d-1)/.25;h[o]=h[o]*mrwS(0,1,e)+5*Math.exp(-(d-1)*16)*(1-e);mixA(o,.35,.6*(1-e));vg[o]*=e;return}
   /* a road winds down through the terraces */const T=min(4.99,(1-d)*7.4),f=T-Math.floor(T),st=Math.floor(T)+mrwS(0,.34,f);h[o]=-st*9+n*1.3;const band=((Math.floor(T)%3)+3)%3;al[o]=clamp((f<.34?.12:.36+band*.07)+n*.12,0,1)*255;rd[o]=f<.34?150:80;vg[o]=0})}yield;
 /* the ice field: pale ice under blown sand */
 {const M=MQ.field;box(M.x,M.y,290,190,(x,y,o)=>{const n=s(x*.22,y*.36+9),n2=s(x*.5+30,y*.9),d=hyp((x-M.x)/240,(y-M.y)/152)+n*.22;if(d>1.1)return;const e=1-mrwS(.72,1.02,d),b=mrwS(-.38,-.05,n2+.35*n+.12*Math.sin((x+y*.6)*.05));h[o]=h[o]*(1-.6*e)-e*5*b;ic[o]=max(ic[o],235*e*b);if(b<.9)mixA(o,.86,.6*e*(1-b));vg[o]*=1-e*.75})}yield;
 /* the canyon */
 {const P=mrwCurve([[2480,2378],[2600,2325],[2720,2262],[2850,2235],[2960,2190],[3070,2172],[3230,2196]]),Q=mrwCurve([[2850,2235],[2880,2160],[2960,2110],[2990,2080]]),Z=mrwCurve([[2960,2190],[2980,2270],[3070,2320],[3090,2370]]),D=new Float32Array(W*N).fill(9);for(const[L,w]of[[P,66],[Q,30],[Z,36]])L.forEach((p,i)=>{const ww=w*(.65+.35*Math.sin(min(1,i/9)*PI/2))*(L===P?1:1-.55*i/L.length);box(p[0],p[1],ww*1.7,ww*1.2,(x,y,o)=>{const d=hyp(x-p[0],(y-p[1])*1.5)/ww;if(d<D[o])D[o]=d});});
  box(2860,2220,420,190,(x,y,o)=>{let d=D[o];if(d>1.6)return;d+=.22*s(x*.4,y*.6)+.1*s(x*1.1,y*1.6);if(d<1){const T=(1-d)*5.4,st=min(4,Math.floor(T)+mrwS(.55,.95,T-Math.floor(T)));h[o]=-st*22+h[o]*.2;rd[o]=170;mixA(o,.5,.6);vg[o]*=.3}else{h[o]*=.4+.6*mrwS(1,1.6,d);mixA(o,.75,.35*(1-(d-1)/.6))}})}yield;
 /* salt flats: level and pale */
 {const S=MRSm.salt;box(S.x,S.y,200,125,(x,y,o)=>{const d=hyp((x-S.x)/175,(y-S.y)/98)+.2*s(x*.2,y*.33);if(d>1.1)return;const e=1-mrwS(.7,1.05,d);h[o]*=1-e*.95;mixA(o,1,e);ic[o]=max(ic[o],e*150);vg[o]*=1-e})}
 /* mountains last, so nothing cuts into them */
 for(const[x,y,rx,ry,H,kd]of MRMESA)box(x,y,rx*1.45,ry*2+20,(wx,wy,o)=>{const n=s(wx*.17+x,wy*.3+y),n2=s(wx*.6+x,wy*.35),d=hyp((wx-x)/rx,(wy-y)/ry)+n*.4+n2*.15;if(d>1.32)return;const e=1.32-d,f=ry<30?.8:1;/* foot of scree, a wall, a ledge, a second wall, the top */
   let z=H*(.2*mrwS(0,.26,e)+.42*mrwS(.2,.36*f,e)+.38*mrwS(.42*f,.56*f,e));z+=n*H*.05+(e>.5?n2*3:n2*2);if(z>h[o]*.6){const t=mrwS(0,.2,e);h[o]=lerp(h[o],max(z,h[o]*.2),t);vg[o]=clamp(vg[o]*(1-.35*t)+(e>.5?18:0),0,255);if(kd===1)ic[o]=max(ic[o],t*(e>.22?245:120));else if(kd===2)rd[o]=max(rd[o],220*t);else if(kd===3)mixA(o,.12,.8*t);else mixA(o,.5,.35*t)}});yield;
 /* a touch of smoothing, or steep edges look like a comb */
 {const b=new Float32Array(W*N);for(let j=0;j<N;j++)for(let i=0;i<W;i++){const o=j*W+i;b[o]=(h[i?o-1:o]+2*h[o]+h[i<W-1?o+1:o])*.25}yield;for(let j=0;j<N;j++){const u=j?-W:0,d=j<N-1?W:0;for(let i=0;i<W;i++){const o=j*W+i;h[o]=(b[o+u]+2*b[o]+b[o+d])*.25}}}yield;
 /* light: the sun stands low in the west. Long shadows are pushed to the right and a little down */
 const sh=new Uint8Array(W*N),fc=new Uint8Array(W*N),sw=new Float32Array(W*N),drop=.62/MRF;
 for(let j=0;j<N;j++){const u=j?-W:0;for(let i=0;i<W;i++){const o=j*W+i;let v=h[o];if(i){const p=sw[o-1]*.76+sw[o-1+u]*.24-drop;if(p>v)v=p}sw[o]=v}if(j%160===159)yield}
 for(let j=0;j<N;j++){const u=j?-W:0,d=j<N-1?W:0;for(let i=0;i<W;i++){const o=j*W+i,hx=(h[i<W-1?o+1:o]-h[i?o-1:o])*MRF*.5,hy=(h[o+d]-h[o+u])*MRF*.5/GY,q=1/Math.sqrt(1+hx*hx*3.2+hy*hy*2.2);let l=(1.45*hx+.62*hy+.56)*q/.56;const c=clamp((sw[o]-h[o]-.4)/3.2,0,1);l=max(0,l)*(1-c*.72);sh[o]=clamp(26+l*92,20,250);fc[o]=clamp((Math.abs(hx)*.5+Math.abs(hy)*GY-.42)*330,0,255)}if(j%120===119)yield}
 /* turn it into the oblique view: every column from the nearest row to the farthest; what stands up hides what is behind */
 const M=W*MRFH,G={sh:new Uint8Array(M),al:new Uint8Array(M),vg:new Uint8Array(M),ic:new Uint8Array(M),rd:new Uint8Array(M),fc:new Uint8Array(M),ht:new Uint8Array(M),hz:new Uint8Array(M),cv:new Uint8Array(M)};
 for(let i=0;i<W;i++){let yb=MRFH,po=-1,ph=0;for(let j=N-1;j>=0;j--){const o=j*W+i,H=h[o],se=j+MRFJ-H*MRF,sy=Math.ceil(se);if(sy<yb){const y0=max(0,sy),n=yb-sy,hz=clamp((1-(j/MRF)/330)*255,0,255);for(let y=yb-1;y>=y0;y--){const p=y*W+i,near=n>1&&po>=0&&(yb-y)<=n*.5?po:o,t=n>1?(yb-y)/n:1;G.sh[p]=sh[near];G.al[p]=al[near];G.vg[p]=vg[near];G.ic[p]=ic[near];G.rd[p]=rd[near];G.fc[p]=n>2?255:fc[near];G.ht[p]=clamp(100+(n>1?ph+(H-ph)*t:H),0,255);G.hz[p]=hz}if(n>1)G.cv[y0*W+i]=1+254*(1-(sy-se));yb=y0;if(yb<=0)break}po=o;ph=H}if(i%80===79)yield}
 {const a=G.sh.slice();for(let o=W+1;o<M-W-1;o++)if(G.fc[o]>70&&a[o]&&a[o-1]&&a[o+1]&&a[o-W]&&a[o+W])G.sh[o]=(a[o]*2+(a[o-1]+a[o+1])*2+a[o-W]+a[o+W]+(a[o-W-1]+a[o-W+1]+a[o+W-1]+a[o+W+1])*.5)/10}yield;
 MR_.wG=G}
/* ---------- 2. one stage in colour ---------- */
function*mrwColor(n,lo){const G=MR_.wG,P=MRWP[n],W=MRFW,q=lo.getContext('2d'),pr=new Uint8Array(256),pg=new Uint8Array(256),pb=new Uint8Array(256),F=mrwNoise();
 for(let i=0;i<256;i++){const t=i/255*4,k=min(3,t|0),f=t-k,a=k*3;pr[i]=lerp(P.pal[a],P.pal[a+3],f);pg[i]=lerp(P.pal[a+1],P.pal[a+4],f);pb[i]=lerp(P.pal[a+2],P.pal[a+5],f)}
 const lr=new Float32Array(256),lg=new Float32Array(256),lb=new Float32Array(256);for(let i=0;i<256;i++){const l=i/118,s=clamp(1-l,0,1),u=max(0,l-1);lr[i]=l*(1-.03*s)+.05*s+u*.06;lg[i]=l+.05*s;lb[i]=l*(1-.12*u)+.17*s*(n>4?1.2:1)}
 const bd=new Float32Array(256),r=seeded(31);let v=1;for(let i=0;i<256;i++){if(i%3===0||r()<.2)v=.74+r()*.6;bd[i]=v}
 const vt=P.veg*255,vk=1/((P.vs||.1)*255),g0=P.g0||[0,0,0],g1=P.g1||[0,0,0],hz=P.hz,im=q.createImageData(W,29);let pv=null;const S=29;/* MRFH = 35 × 29 */
 for(let y0=0;y0<MRFH;y0+=S){const d=im.data;for(let y=0;y<S;y++){const wy=y0+y;for(let x=0;x<W;x++){const o=wy*W+x,p=(y*W+x)*4,sh=G.sh[o];if(!sh){d[p+3]=0;continue}
    const A=G.al[o],V=G.vg[o],fc=G.fc[o]/255;let R=pr[A],Gr=pg[A],B=pb[A];
    if(G.rd[o]){const t=G.rd[o]/255*.75,m=.72+A/255*.6;R+=(188*m-R)*t;Gr+=(70*m-Gr)*t;B+=(40*m-B)*t}
    if(fc>.05){const b=bd[G.ht[o]],w=fc*.85;R*=1+(b-1)*w*.75;Gr*=1+(b-1)*w*1.05;B*=1+(b-1)*w*1.1}
    if(P.wet){const w=clamp((V-128)/52,0,1)*P.wet;R*=1-w*.46;Gr*=1-w*.38;B*=1-w*.26}
    if(vt<255){let t=(V-fc*66-vt)*vk;if(t>0){t=(t>1?1:t);t=t*t*(3-2*t)*.96;const m=clamp((A+V*.5-60)/255,0,1.1);R+=(g0[0]+(g1[0]-g0[0])*m-R)*t;Gr+=(g0[1]+(g1[1]-g0[1])*m-Gr)*t;B+=(g0[2]+(g1[2]-g0[2])*m-B)*t}}
    if(G.ic[o]){let t=G.ic[o]/255;const b=.82+.2*bd[(G.ht[o]*1.7)&255]*(fc>.2?1:.9);t*=.95;R+=(206*b-R)*t;Gr+=(230*b-Gr)*t;B+=(247*min(1.02,b+.05)-B)*t}
    if(P.frost){/* frost lies in the cold shade and far north */const c=clamp((96-sh)/34,0,1)*(1-fc)*clamp((97-G.ht[o])/4,0,1)*P.frost*.85+clamp((V-176+A*.1)/36,0,1)*(1-fc)*P.frost*.46+(wy<175?clamp((175-wy)/70,0,1)*clamp((V-120)/50,0,1)*P.frost*.5:0);if(c>0){R+=(226-R)*c;Gr+=(230-Gr)*c;B+=(244-B)*c}}
    R*=lr[sh];Gr*=lg[sh];B*=lb[sh];const h=G.hz[o]/255*.62;if(h>0){const e=h*h*1.25;R+=(hz[0]-R)*e;Gr+=(hz[1]-Gr)*e;B+=(hz[2]-B)*e}
    d[p]=R;d[p+1]=Gr;d[p+2]=B;d[p+3]=255;if(G.cv[o]&&wy){/* a smooth edge on what stands up */const t=G.cv[o]/255,A2=y?d:pv,z=y?p-W*4:x*4;if(!A2[z+3])d[p+3]=255*t;else{d[p]=A2[z]+(R-A2[z])*t;d[p+1]=A2[z+1]+(Gr-A2[z+1])*t;d[p+2]=A2[z+2]+(B-A2[z+2])*t}}}}
  pv=d.slice((S-1)*W*4);q.putImageData(im,0,y0);yield}}
/* fine gravel: a tile that makes the ground sharp close up */
function mrwGrain(){if(MR_.wT)return MR_.wT;const c=mrwCv(512,512),q=c.getContext('2d'),r=seeded(909);for(let i=0;i<5200;i++){const x=r()*512,y=r()*512,s=.5+r()*r()*1.5;q.fillStyle='rgba(30,10,4,'+(.1+.16*r())+')';q.fillRect(x+s*.7,y+s*.35,s*1.6,s);q.fillStyle='rgba(255,232,200,'+(.1+.2*r())+')';q.fillRect(x,y,s*1.2,s)}
 q.lineWidth=1;for(let i=0;i<150;i++){const x=r()*512,y=r()*512,l=8+r()*20;for(let k=0;k<4;k++){q.strokeStyle=k%2?'rgba(40,14,6,.07)':'rgba(255,226,190,.08)';q.beginPath();q.moveTo(x+k*2.2,y);q.quadraticCurveTo(x+k*2.2+4,y+l*.5,x+k*2.2-1,y+l);q.stroke()}}return MR_.wT=c}
function mrwRock(q,x,y,s,r,c){/* c = base colour [r,g,b] */const n=6+(r()*3|0),a0=r()*TAU,P=[];for(let i=0;i<n;i++){const a=a0+i/n*TAU,d=s*(.78+.34*r());P.push([x+Math.cos(a)*d,y-s*.3+Math.sin(a)*d*.72])}
 q.fillStyle='rgba(38,14,16,.5)';q.beginPath();q.moveTo(x-s*.7,y+s*.35);q.quadraticCurveTo(x+s*1.6,y-s*.35,x+s*2.7,y+s*.55);q.quadraticCurveTo(x+s*1.5,y+s*.95,x-s*.3,y+s*.62);q.fill();
 const pl=(o,f)=>{q.fillStyle=mrwRgb([min(255,c[0]*f),min(255,c[1]*f),min(255,c[2]*f)]);q.beginPath();o.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.fill()};pl(P,.62);const m=[x+s*.12,y-s*.48];
 for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],mx=(a[0]+b[0])/2-x,my=(a[1]+b[1])/2-(y-s*.3),l=(-mx*1.1-my*.75)/s;if(l>-.15)pl([a,b,m],1+l*.62)}}
const mrwPathOf=(l,k,q)=>{q.beginPath();for(let i=0;i<=84;i++){const a=i/84*TAU,d=mrwBlob(l,a)*k,x=l.x+Math.cos(a)*l.rx*d,y=l.y+Math.sin(a)*l.ry*d;i?q.lineTo(x,y):q.moveTo(x,y)}q.closePath()};
const mrwLine=(q,p)=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]))};
/* ---------- plants: sprites, drawn once. [canvas, width, height, foot y] in world px ---------- */
function mrwPlant(k){const Z=MR_.wP||(MR_.wP={});if(Z[k])return Z[k];const K=1.5,r=seeded(300+k*71),con=k<3,bush=k>6,w=bush?56:con?62:96,h=bush?42:con?112:112,c=mrwCv(w*K,h*K),q=c.getContext('2d');q.scale(K,K);const cx=w/2,fy=h-6;
 const G=con?[[22,58,42],[38,86,54],[70,122,66],[124,164,88]]:[[[30,68,34],[58,110,44],[98,150,58],[160,196,88]],[[40,72,28],[78,116,38],[126,156,54],[190,204,92]],[[24,64,40],[44,102,54],[80,142,68],[140,190,98]],[[52,68,28],[104,112,36],[158,150,52],[214,196,96]]][k%4];
 if(con){q.fillStyle='#4a3224';q.fillRect(cx-3,fy-14,6,15);const T=6;for(let i=0;i<T;i++){const t=i/(T-1),y=fy-10-t*(h-34),W=(1-t*.82)*w*.47,H=26-8*t;for(let s=0;s<3;s++){q.fillStyle=mrwRgb(G[s]);q.beginPath();const X=cx-s*W*.16,ww=W*(1-s*.27);q.moveTo(X,y-H);for(let a=0;a<=8;a++){const u=a/8;q.lineTo(X-ww+2*ww*u+(s?-s*1.5:0),y-Math.abs(u-.5)*7+(a%2?3.4:-1.6)-s*3)}q.closePath();q.fill()}
   q.strokeStyle=mrwRgb(G[3],.75);q.lineWidth=1.1;for(let a=0;a<4;a++){const u=r();q.beginPath();q.moveTo(cx-W*u*.85,y-5-r()*5);q.lineTo(cx-W*u*.85-3,y-1-r()*3);q.stroke()}}}
 else{const cw=bush?25:43,ch=bush?15:33,cy=bush?fy-14:fy-62;if(!bush){q.strokeStyle='#4b3526';q.lineCap='round';q.lineWidth=8;q.beginPath();q.moveTo(cx+1,fy-1);q.quadraticCurveTo(cx-2,fy-20,cx+1,cy+8);q.stroke();q.strokeStyle='#85664a';q.lineWidth=2.4;q.beginPath();q.moveTo(cx-2,fy-2);q.quadraticCurveTo(cx-4,fy-20,cx-2,cy+14);q.stroke();q.strokeStyle='#4b3526';q.lineWidth=4;q.beginPath();q.moveTo(cx,fy-24);q.lineTo(cx-18,cy+10);q.moveTo(cx,fy-28);q.lineTo(cx+19,cy+8);q.stroke()}
  const B=[];for(let i=0;i<(bush?15:30);i++){const a=r()*TAU,d=Math.sqrt(r());B.push([cx+Math.cos(a)*d*(cw-9),cy+Math.sin(a)*d*(ch-7),(bush?6:9)+r()*(bush?4:8)])}
  for(let s=0;s<4;s++){for(const b of B){const up=(cy-b[1])/ch*.6+(cx-b[0])/cw*.55;if(s===2&&up<-.35||s===3&&up<.12)continue;const R=b[2]*[1.12,1,.72,.42][s];q.fillStyle=mrwRgb(G[s]);q.beginPath();q.arc(b[0]-s*b[2]*.2,b[1]-s*b[2]*.24+(s?0:3),R,0,TAU);q.fill()}}
  for(let i=0;i<(bush?70:240);i++){const a=r()*TAU,d=Math.sqrt(r()),x=cx+Math.cos(a)*d*cw,y=cy+Math.sin(a)*d*ch,u=(cy-y)/ch*.6+(cx-x)/cw*.55+r()*.5-.25;q.fillStyle=mrwRgb(G[u>.4?3:u>.05?2:u>-.35?1:0],.9);q.beginPath();q.ellipse(x,y,2.1,1.2,r()*3,0,TAU);q.fill()}
  if(k===8)for(let i=0;i<9;i++){q.fillStyle=i%2?'#ffd7e6':'#ffb1c8';circ(cx+(r()-.5)*cw*1.5,cy+(r()-.6)*ch*1.4,1.9,q);q.fill()}}
 return Z[k]=[c,w,h,fy]}
/* where the trees and bushes stand: groves with glades between them */
function mrwTrees(){if(MR_.wR)return MR_.wR;const F=mrwNoise(),r=seeded(616),o=[];for(let i=0;i<9000&&o.length<620;i++){const x=r()*3260-30,y=330+r()*2100,g=mrwSmp(F,x*.055+31,y*.085+8),b=r()<.24;if(g<(b?-.12:.1)+r()*.3)continue;if(!mrwFree(x,y,b?14:24)||mrwKeep(x,y-50)>.4&&!b)continue;{const u=clamp(floor(x*MRF),0,MRFW-1)+MRFW*floor((y-MRFY)*MRF);if(MR_.wG.ic[u]>40||MR_.wG.fc[u]>110||MR_.wG.rd[u]>120)continue}if(o.some(t=>Math.abs(t.x-x)<(b||t.k>6?26:42)&&Math.abs(t.y-y)<(b||t.k>6?13:21)))continue;const f=mrwSmp(F,x*.03+90,y*.045);o.push({x,y,k:b?7+(r()*2|0):f>.05?(r()*3|0):3+(r()*4|0),s:(.72+.3*r())*(.72+.36*(y-300)/2100),e:r()})}
 /* rs = when the city takes this spot (mzRes in the build file). Those trees are not baked: they stand until then */for(const t of o)t.rs=mzRes(t.x,t.y);o.sort((a,b)=>a.y-b.y);return MR_.wR=o}
const mrwHasT=(t,n)=>n>=6?(n>6||t.e<.72):n===5?t.k>6&&t.e<.7:false;
function mrwTreeDraw(q,t){const[c,w,h,fy]=mrwPlant(t.k);q.drawImage(c,t.x-w/2*t.s,t.y-fy*t.s,w*t.s,h*t.s)}
/* ---------- the whole picture of a stage ---------- */
function*mrwBake(n){if(!MR_.wG)yield*mrwField();const P=MRWP[n],lo=mrwCv(MRFW,MRFH);yield*mrwColor(n,lo);const c=mrwCv(MRW*MRK,MRH*MRK),q=c.getContext('2d');q.scale(MRK,MRK);q.imageSmoothingQuality='high';const r=seeded(1201),F=mrwNoise();
 /* sky */
 {const k=q.createLinearGradient(0,0,0,250);k.addColorStop(0,P.sky[0]);k.addColorStop(.55,P.sky[1]);k.addColorStop(1,P.sky[2]);q.fillStyle=k;q.fillRect(0,0,MRW,290);
  const st=[.75,.5,.2,0,0,0,0,0][n];if(st)for(let i=0;i<190;i++){q.globalAlpha=st*(.2+.8*r())*(1-i/300);q.fillStyle='#fff3e0';circ(r()*MRW,r()*150,.5+1.1*r()*r(),q);q.fill()}q.globalAlpha=1;
  /* the small, far sun */const sx=560,sy=92,g0=q.createRadialGradient(sx,sy,2,sx,sy,330);g0.addColorStop(0,'rgba(255,252,240,.95)');g0.addColorStop(.06,n<2?'rgba(214,232,255,.6)':'rgba(255,246,214,.7)');g0.addColorStop(.3,n<2?'rgba(255,226,190,.25)':'rgba(255,244,214,.28)');g0.addColorStop(1,'rgba(255,230,200,0)');q.fillStyle=g0;q.fillRect(sx-330,0,660,290);q.fillStyle='#fffdf4';circ(sx,sy,10,q);q.fill();
  /* the two moons and, as a blue star, the Earth */
  const moon=(x,y,R,sq,a)=>{q.save();q.globalAlpha=a;q.translate(x,y);q.rotate(-.35);q.scale(1,sq);const m=q.createRadialGradient(-R*.4,-R*.3,R*.1,0,0,R*1.05);m.addColorStop(0,'#fff6e8');m.addColorStop(.55,'#c9b3a2');m.addColorStop(1,'#7d665c');q.fillStyle=m;circ(0,0,R,q);q.fill();q.fillStyle='rgba(90,66,58,.4)';for(const[a2,b,d]of[[.3,-.2,.22],[-.2,.35,.16],[.45,.4,.13],[-.45,-.15,.1]]){circ(a2*R,b*R,d*R,q);q.fill()}q.restore()};const ma=n>5?.5:n>2?.7:.95;moon(1180,84,17,.8,ma);moon(1700,52,8,.86,ma);moon(2540,70,13,.8,ma*.9);
  const ex=880,ey=50,ea=[1,.95,.8,.6,.55,.5,.45,.4][n];q.globalAlpha=ea;const eg=q.createRadialGradient(ex,ey,0,ex,ey,20);eg.addColorStop(0,'rgba(200,232,255,1)');eg.addColorStop(.25,'rgba(110,190,255,.6)');eg.addColorStop(1,'rgba(110,190,255,0)');q.fillStyle=eg;q.fillRect(ex-20,ey-20,40,40);q.strokeStyle='rgba(190,226,255,.8)';q.lineWidth=1;q.beginPath();q.moveTo(ex-14,ey);q.lineTo(ex+14,ey);q.moveTo(ex,ey-14);q.lineTo(ex,ey+14);q.stroke();q.fillStyle='#f3fbff';circ(ex,ey,2.4,q);q.fill();q.globalAlpha=1;
  /* two rows of far tablelands in the haze */
  const far=(b,A,s,mx)=>{const col=[lerp(P.pal[6],P.hz[0],mx),lerp(P.pal[7],P.hz[1],mx),lerp(P.pal[8],P.hz[2],mx)];q.fillStyle=mrwRgb(col);q.beginPath();q.moveTo(0,300);let y=b;for(let x=0;x<=MRW+8;x+=8){const v=mrwSmp(F,x*.05+s,s*3),z=mrwS(-.1,.02,v)*.55+mrwS(.2,.3,v)*.45;y=b-A*z-3*mrwSmp(F,x*.4,s);q.lineTo(x,y)}q.lineTo(MRW,300);q.closePath();q.fill();q.fillStyle='rgba(255,240,220,.13)';for(let x=0;x<=MRW;x+=8){const v=mrwSmp(F,x*.05+s,s*3);if(mrwSmp(F,(x-10)*.05+s,s*3)<v-.05)q.fillRect(x-4,b-A,7,A)}};far(236,52,11,.82);far(250,44,63,.62)}yield;
 q.drawImage(lo,0,0,MRFW,(MRH-MRFY)*MRF,0,MRFY,MRW,MRH-MRFY);yield;
 {const p=q.createPattern(mrwGrain(),'repeat');q.save();q.setTransform(1,0,0,1,0,0);q.fillStyle=p;q.globalAlpha=n>4?.7:.9;q.fillRect(0,300*MRK,MRW*MRK,MRH*MRK);q.restore()}yield;
 /* worn paths */
 q.lineCap='round';q.lineJoin='round';{const col=n<5?[238,186,134]:[214,176,126];for(const[w,a]of[[58,.05],[42,.07],[28,.09],[16,.08]]){q.strokeStyle=mrwRgb(col,a);q.lineWidth=w;for(const p of MRPATH){mrwLine(q,p);q.stroke()}}
  for(const p of MRPATH)for(const s of[-7,7]){for(const[dy,cl]of[[0,'rgba(84,34,18,.17)'],[1.8,'rgba(255,226,190,.16)']]){q.strokeStyle=cl;q.lineWidth=2.6;q.setLineDash([5,3.2]);q.beginPath();p.forEach((a,i)=>{const b=p[min(p.length-1,i+1)],z=p[max(0,i-1)],l=hyp(b[0]-z[0],b[1]-z[1])||1,x=a[0]-(b[1]-z[1])/l*s,y=a[1]+(b[0]-z[0])/l*s*.8+dy;i?q.lineTo(x,y):q.moveTo(x,y)});q.stroke()}}q.setLineDash([])}yield;
 /* stones */
 {const base=[lerp(P.pal[3],P.pal[6],.45),lerp(P.pal[4],P.pal[7],.45),lerp(P.pal[5],P.pal[8],.5)],dk=[P.pal[0]*1.25,P.pal[1]*1.25,P.pal[2]*1.25],few=[1,1,1,1,.9,.7,.55,.45][n],o=[];for(let i=0;i<1150;i++){const x=r()*MRW,y=312+r()*(MRH-330),s=1.6+Math.pow(r(),5)*17,u=r(),d=r(),kp=mrwKeep(x,y);if(kp>.25&&s>3.2||kp>.6||u>few&&s<9)continue;if(s>4&&!mrwFree(x,y,s))continue;o.push([x,y,s,d<.3?dk:d<.42?[P.pal[9],P.pal[10],P.pal[11]]:base])}o.sort((a,b)=>a[1]-b[1]);for(let i=0;i<o.length;i++){const s=o[i],z=seeded(i*37+11);mrwRock(q,s[0],s[1],s[2],z,s[3]);if(s[2]>9)for(let k=0;k<3;k++)mrwRock(q,s[0]+(z()-.4)*s[2]*3.4,s[1]+s[2]*(.5+z()*.7),1.5+z()*3,z,s[3]);if(i%240===239)yield}}yield;
 /* the scorched landing place */
 {const L=MQ.land,k=q.createRadialGradient(L.x,L.y,20,L.x,L.y,150);k.addColorStop(0,'rgba(52,24,20,.5)');k.addColorStop(.6,'rgba(70,32,24,.2)');k.addColorStop(1,'rgba(70,32,24,0)');q.fillStyle=k;q.save();q.translate(0,L.y*.25);q.scale(1,.75);q.fillRect(L.x-150,L.y-150,300,300);q.restore();for(let i=0;i<54;i++){const a=r()*TAU,d=66+r()*30,e=d+20+r()*62;q.strokeStyle=i%3?'rgba(250,206,158,.2)':'rgba(70,28,18,.2)';q.lineWidth=1+r()*2.4;q.beginPath();q.moveTo(L.x+Math.cos(a)*d,L.y+Math.sin(a)*d*.75);q.lineTo(L.x+Math.cos(a)*e,L.y+Math.sin(a)*e*.75);q.stroke()}}
 mrwPlaces(q,n,seeded(88),P);yield;
 if(n===1||n===2)mrwMelt(q,n,P);yield;
 yield*mrwWater(q,n,P);
 if(n>3)yield*mrwGreen(q,n,P);
 return[c,lo]}
/* does something of the base stand within r? */
const mrwBusy=(x,y,r)=>[...MRB,...MRU].some(p=>Math.abs(p.x-x)<46+r&&y>p.y-74-r*.5&&y<p.y+36+r*.5)||mrwCalm().some((c,i)=>i>3&&hyp(c[0]-x,c[1]-y)<c[2]*.86+r)||mrwCalm().slice(0,4).some(c=>hyp(c[0]-x,c[1]-y)<c[2]+r);
/* wet streaks down the slopes and small puddles */
function mrwMelt(q,n,P){const r=seeded(515);q.lineCap='round';for(let i=0,k=0;i<900&&k<(n===1?250:90);i++){const x=r()*MRW,y=320+r()*2060;if(mrwKeep(x,y)>.3)continue;k++;const l=26+r()*74,b=(r()-.5)*16;for(const[w,a]of[[5,.1],[2.4,.2]]){q.strokeStyle='rgba(44,20,22,'+a+')';q.lineWidth=w;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+b,y+l*.5,x+b*.4+(r()-.5)*7,y+l);q.stroke()}}
 for(let i=0,k=0;i<700&&k<(n===1?120:60);i++){const x=r()*MRW,y=330+r()*2050,w=14+r()*r()*46,s=r()*9;if(mrwBusy(x,y,w)||MRSITES.some(a=>hyp(a.x-x,a.y-y)<110)||hyp((x-MQ.mine.x)/1.5,y-MQ.mine.y)<190)continue;k++;const l={x,y,rx:w,ry:w*.42,s:s+i,pd:1};for(const[k2,a]of[[2.1,.1],[1.7,.13],[1.38,.17],[1.15,.24]]){q.fillStyle='rgba(44,20,22,'+a+')';mrwPathOf(l,k2,q);q.fill()}const g0=q.createLinearGradient(x,y-w*.45,x,y+w*.45);g0.addColorStop(0,'#33262e');g0.addColorStop(.25,'#566673');g0.addColorStop(.7,'#8fa9ba');g0.addColorStop(1,'#cfdde2');q.fillStyle=g0;mrwPathOf(l,1,q);q.fill();q.strokeStyle='rgba(30,14,16,.4)';q.lineWidth=1;q.stroke();q.strokeStyle='rgba(255,250,240,.8)';q.lineWidth=1.3;q.beginPath();q.moveTo(x-w*.5,y+w*.12);q.lineTo(x+w*.15,y+w*.12);q.stroke()}}
/* lakes and rivers with a wet shore, depth, the sky mirrored in them and the low sun on the left */
function*mrwWater(q,n,P){const rw=mrwRW(n),deep=[[0,0,0],[0,0,0],[0,0,0],[36,78,98],[30,86,104],[28,92,112],[24,98,122],[14,104,150]][n]||[20,80,110],mid=[lerp(deep[0],118,.42),lerp(deep[1],178,.42),lerp(deep[2],190,.45)],sh=n<4?[176,124,84]:n<6?[206,172,122]:[222,198,148];
 const lakes=MRLAKE.map(l=>[l,mrwLk(l,n)]).filter(a=>a[1]>0);
 if(rw)for(const R of MRRIV){for(const[w,cl]of[[rw*2+22,mrwRgb(sh,.35)],[rw*2+11,mrwRgb(sh,.7)],[rw*2+5,'rgba(52,34,28,.55)'],[rw*2,mrwRgb(mid)],[rw*1.25,mrwRgb(deep,.65)]]){q.strokeStyle=cl;q.lineWidth=w;mrwLine(q,R);q.stroke()}q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1.3;q.setLineDash([9,22,4,30]);q.save();q.translate(-rw*.4,-rw*.25);mrwLine(q,R);q.stroke();q.restore();q.setLineDash([])}yield;
 for(const[l,k]of lakes){for(const[m,cl]of[[1.17,'rgba(66,34,24,.16)'],[1.1,mrwRgb(sh,.55)],[1.045,mrwRgb([sh[0]*.72,sh[1]*.68,sh[2]*.66],.85)]]){q.fillStyle=cl;mrwPathOf(l,k*m,q);q.fill()}
  q.save();mrwPathOf(l,k,q);q.fillStyle=mrwRgb(mid);q.fill();q.clip();const y0=l.y-l.ry*k*1.2,y1=l.y+l.ry*k*1.2;for(let i=1;i<=9;i++){q.fillStyle=mrwRgb(deep,.17);mrwPathOf({...l,y:l.y+i*.6},k*(1-i*.075),q);q.fill()}
  /* the sky and the far shore in the water */
  const g0=q.createLinearGradient(0,y0,0,y1);g0.addColorStop(0,'rgba(60,34,30,.42)');g0.addColorStop(.13,'rgba(80,60,56,.16)');g0.addColorStop(.3,mrwRgb(P.hz,.3));g0.addColorStop(.62,mrwRgb(P.hz,.06));g0.addColorStop(1,'rgba(10,40,60,.14)');q.fillStyle=g0;q.fillRect(l.x-l.rx*1.5,y0,l.rx*3,y1-y0);
  const s0=q.createRadialGradient(l.x-l.rx*.55,l.y,4,l.x-l.rx*.55,l.y,l.rx*.7);s0.addColorStop(0,'rgba(255,246,220,.5)');s0.addColorStop(.5,'rgba(255,240,210,.14)');s0.addColorStop(1,'rgba(255,240,210,0)');q.save();q.translate(0,l.y*.6);q.scale(1,.4);q.fillStyle=s0;q.fillRect(l.x-l.rx*1.6,l.y-l.rx,l.rx*2.4,l.rx*2);q.restore();
  const r=seeded(floor(l.x));for(let i=0;i<l.rx*.55;i++){const x=l.x+(r()*2-1)*l.rx*1.1,y=l.y+(r()*2-1)*l.ry,w=(5+r()*22)*(.6+(y-y0)/(y1-y0));q.fillStyle=r()<.6?'rgba(255,255,255,'+(.05+.12*r())+')':'rgba(6,34,52,.13)';q.beginPath();q.ellipse(x,y,w,.9+r()*.8,0,0,TAU);q.fill()}
  q.restore();q.strokeStyle='rgba(255,250,238,.55)';q.lineWidth=2;mrwPathOf(l,k*.992,q);q.stroke();q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=1.4;mrwPathOf(l,k*.94,q);q.stroke();
  /* stones along the shore */const z=seeded(floor(l.y));for(let i=0;i<l.rx*.16;i++){const a=z()*TAU,d=mrwBlob(l,a)*k*(.99+.1*z());mrwRock(q,l.x+Math.cos(a)*l.rx*d,l.y+Math.sin(a)*l.ry*d,2+z()*z()*7,z,[P.pal[3]*.95,P.pal[4]*1.1,P.pal[5]*1.2])}yield}}
/* moss, grass, flowers, bushes, trees */
function*mrwGreen(q,n,P){const G=MR_.wG,r=seeded(733),thr=P.veg*255,at=(x,y)=>{const i=clamp(floor(x*MRF),0,MRFW-1),j=clamp(floor((y-MRFY)*MRF),0,MRFH-1),o=j*MRFW+i;if(mrwNoG(x,y))return-999;return G.vg[o]-G.fc[o]*.26-(G.ic[o]>90?200:0)};
 if(n===4){for(let i=0;i<7000;i++){const x=r()*MRW,y=300+r()*2100,v=at(x,y);if(v<thr+4)continue;const s=1.4+r()*3.6;q.fillStyle='rgba(38,40,16,.3)';q.beginPath();q.ellipse(x+1.8,y+1.1,s*1.2,s*.7,0,0,TAU);q.fill();q.fillStyle=mrwRgb([88+r()*86,108+r()*66,34+r()*36],.9);q.beginPath();q.ellipse(x,y,s,s*.6,0,0,TAU);q.fill();if(i%4===0){q.fillStyle='rgba(222,226,120,.6)';q.beginPath();q.ellipse(x-s*.3,y-s*.22,s*.4,s*.24,0,0,TAU);q.fill()}if(i%1700===0)yield}return}
 /* tufts: all of one colour in one stroke */
 const cols=n===5?['#5f7d30','#86a044','#b0bd5c','#d3cc7c','#738c38']:n===6?['#33662c','#548a38','#85b04a','#b3ca66','#447a32']:['#2f7a34','#55a23e','#8cc750','#c3df72','#418e38'],T=cols.map(()=>[]);for(let i=0;i<15000;i++){const x=r()*MRW,y=300+r()*2100;if(at(x,y)<thr+10+r()*24)continue;T[i%5].push([x,y,r()])}
 for(const sd of[1,0])for(let c=0;c<5;c++){q.strokeStyle=sd?'rgba(20,40,16,.22)':cols[c];q.lineWidth=1.25;q.beginPath();for(const[x,y,e]of T[c]){const h=(4+e*6)*(.75+y/5200);if(sd){q.moveTo(x,y);q.lineTo(x+h*1.1,y+h*.3)}else{q.moveTo(x-1.4,y);q.lineTo(x-3.2,y-h*.7);q.moveTo(x,y);q.lineTo(x+(e-.5)*3,y-h);q.moveTo(x+1.4,y);q.lineTo(x+3.6,y-h*.65)}}q.stroke();yield}
 if(n>5)for(let i=0;i<(n===6?500:1200);i++){const a=r()*MRW,b=310+r()*2080;if(at(a,b)<thr+34||mrwSmp(mrwNoise(),a*.12,b*.2)<.12)continue;const cl=['#fff6e0','#ffd84a','#ff9fb8','#c79bff'][(a/400+b/300|0)%4];for(let k=0;k<4;k++){const x=a+(r()-.5)*22,y=b+(r()-.5)*12;q.fillStyle='rgba(20,50,20,.3)';q.fillRect(x+1,y+.6,3,1.2);q.fillStyle=cl;circ(x,y,1.2+r()*.9,q);q.fill()}}yield;
 const t=mrwTrees().filter(a=>a.rs>90&&mrwHasT(a,n));q.fillStyle='rgba(18,34,26,.36)';for(const a of t){const s=a.s,b=a.k>6,h=(b?26:88)*s,w=(b?20:a.k<3?17:27)*s;q.beginPath();q.moveTo(a.x-3*s,a.y);q.quadraticCurveTo(a.x+h*.35,a.y-w*.32+h*.06,a.x+h*.95,a.y-w*.1+h*.12);q.quadraticCurveTo(a.x+h*1.12,a.y+h*.3,a.x+h*.7,a.y+h*.27);q.quadraticCurveTo(a.x+h*.3,a.y+h*.2,a.x+2*s,a.y+4*s);q.fill()}yield;
 let i=0;for(const a of t){mrwTreeDraw(q,a);if(++i%90===0)yield}}
/* ---------- the ten places, each with its own mark ---------- */
function mrwPlaces(q,n,r,P){const poly=(p,c)=>{q.fillStyle=c;q.beginPath();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();q.fill()};
 /* ice: blue blocks at the foot of the cliffs */
 const shard=(x,y,w,h)=>{poly([[x-w*.4,y+2],[x+h*.9,y+h*.22],[x+h*.7,y+h*.3+4],[x+w*.5,y+5]],'rgba(40,30,60,.3)');const t=x-w*.12;poly([[x-w*.5,y],[x-w*.38,y-h*.62],[t,y-h],[x+w*.06,y+3]],'#e9f8ff');poly([[t,y-h],[x+w*.42,y-h*.55],[x+w*.5,y+1],[x+w*.06,y+3]],'#7db9de');poly([[t,y-h],[x+w*.42,y-h*.55],[x+w*.1,y-h*.42]],'#bfe4f8');q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=1.1;q.beginPath();q.moveTo(t,y-h);q.lineTo(x+w*.06,y+3);q.stroke()};
 {const s=MRSm.cliff;for(let i=0;i<15;i++){const x=s.x-150+i*21+r()*10,m=1-Math.abs(i-7)/10;shard(x,s.y+8+r()*22,13+r()*13,(16+r()*36)*m+6)}}
 {const s=MRSm.polar;q.lineWidth=5;for(let i=0;i<5;i++){q.strokeStyle=i%2?'rgba(96,150,190,.34)':'rgba(255,255,255,.5)';q.beginPath();q.ellipse(s.x+8,s.y+4+i*7,150-i*22,10,0,PI*.05,PI*.95);q.stroke()}for(let i=0;i<9;i++)shard(s.x-128+i*32+r()*8,s.y+12+r()*18,9+r()*8,9+r()*13)}
 /* the red ridge: shining veins of ore */
 {const s=MRSm.ridge;for(let i=0;i<26;i++){const x=s.x-130+r()*260,y=s.y+4+r()*52;mrwRock(q,x,y,4+r()*r()*12,r,i%3?[150,44,30]:[92,52,56]);if(i%3===0){q.fillStyle='rgba(255,214,190,.9)';q.beginPath();q.ellipse(x-2,y-4,2.4,1,-.5,0,TAU);q.fill()}}}
 /* the old probe, half buried */
 {const{x,y}=MRSm.probe;q.fillStyle='rgba(40,16,14,.45)';q.beginPath();q.ellipse(x+44,y+13,74,17,.1,0,TAU);q.fill();q.strokeStyle='#6d6a68';q.lineWidth=4;q.beginPath();q.moveTo(x-16,y-14);q.lineTo(x-34,y+10);q.moveTo(x+16,y-14);q.lineTo(x+36,y+12);q.moveTo(x,y-10);q.lineTo(x+3,y+16);q.stroke();q.fillStyle='#a69c92';for(const[a,b]of[[-35,11],[37,13],[3,17]]){q.beginPath();q.ellipse(x+a,y+b,8,3.4,0,0,TAU);q.fill()}
  poly([[x-26,y-30],[x-14,y-40],[x+18,y-40],[x+27,y-29],[x+22,y-12],[x-20,y-12]],'#8d8074');poly([[x-26,y-30],[x-14,y-40],[x+18,y-40],[x+27,y-29]],'#ded3c4');poly([[x-20,y-12],[x-26,y-30],[x-4,y-30],[x-3,y-12]],'#c8a24e');q.fillStyle='#4a423e';q.fillRect(x+5,y-26,11,8);
  /* a dusty wing on each side */for(const d of[-1,1]){const X=x+d*62;poly([[X-d*32,y-31],[X+d*18,y-37],[X+d*24,y-20],[X-d*28,y-15]],'#39496a');q.strokeStyle='rgba(190,200,220,.5)';q.lineWidth=1;for(let i=1;i<5;i++){q.beginPath();q.moveTo(X-d*(32-i*10),y-31-i*1.2);q.lineTo(X-d*(28-i*10),y-15-i);q.stroke()}poly([[X-d*28,y-15],[X+d*24,y-20],[X+d*12,y-26],[X-d*10,y-22]],mrwRgb([P.pal[9],P.pal[10],P.pal[11]],.8))}
  q.strokeStyle='#cfc4b6';q.lineWidth=2;q.beginPath();q.moveTo(x+4,y-40);q.lineTo(x+10,y-62);q.stroke();q.fillStyle='#efe6da';q.beginPath();q.ellipse(x+12,y-66,15,8.5,-.5,0,TAU);q.fill();q.fillStyle='#b3a698';q.beginPath();q.ellipse(x+13,y-64.5,11,5.6,-.5,0,TAU);q.fill();q.strokeStyle='#f6efe6';q.lineWidth=1.6;q.beginPath();q.moveTo(x+13,y-64);q.lineTo(x+7,y-74);q.stroke();const d0=q.createLinearGradient(0,y+4,0,y+26);d0.addColorStop(0,mrwRgb([P.pal[9],P.pal[10],P.pal[11]],0));d0.addColorStop(1,mrwRgb([P.pal[9],P.pal[10],P.pal[11]],.85));q.fillStyle=d0;q.beginPath();q.ellipse(x-22,y+15,44,11,0,0,TAU);q.fill()}
 /* the lava tube: a dark mouth in black rock */
 {const x=MRSm.cave.x,y=MRSm.cave.y+4;for(let i=0;i<17;i++){const a=PI+i/16*PI;mrwRock(q,x+Math.cos(a)*62,y+8+Math.sin(a)*44,10+r()*8,r,[96,58,50])}const k=q.createLinearGradient(0,y-38,0,y+18);k.addColorStop(0,'#090507');k.addColorStop(.7,'#1c0e10');k.addColorStop(1,'#4a241c');q.fillStyle=k;q.beginPath();q.moveTo(x-55,y+16);q.bezierCurveTo(x-60,y-50,x+58,y-52,x+56,y+16);q.quadraticCurveTo(x,y+27,x-55,y+16);q.fill();q.strokeStyle='rgba(255,196,146,.5)';q.lineWidth=2.4;q.beginPath();q.moveTo(x+55,y+8);q.bezierCurveTo(x+54,y-30,x+22,y-38,x+4,y-37);q.stroke();for(let i=0;i<3;i++){q.fillStyle='rgba(12,6,8,.75)';q.beginPath();q.ellipse(x+100+i*32,y-52+i*7,12-i*2,5.4-i,0,0,TAU);q.fill();q.strokeStyle='rgba(255,206,160,.4)';q.lineWidth=1.3;q.beginPath();q.ellipse(x+100+i*32,y-52+i*7,12-i*2,5.4-i,0,-.9,1.1);q.stroke()}for(let i=0;i<9;i++)mrwRock(q,x-60+r()*130,y+22+r()*18,2+r()*5,r,[104,62,52])}
 /* warm ground: rings of colour round hot water */
 {const s=MRSm.spring,pool=(x,y,R,d)=>{const L={x,y,rx:R,ry:R*.5,s:d};for(const[k,c]of[[1.75,'rgba(120,54,30,.35)'],[1.5,'rgba(196,92,34,.7)'],[1.3,'#e39a3c'],[1.14,'#f0d06a'],[1.02,'#e9efc4'],[.93,'#7fd6cf'],[.72,'#35a9bd'],[.42,'#1b7396']]){q.fillStyle=c;mrwPathOf(L,k,q);q.fill()}q.strokeStyle='rgba(255,255,255,.65)';q.lineWidth=1.6;q.beginPath();q.ellipse(x-R*.3,y-R*.12,R*.3,R*.06,-.1,0,TAU);q.stroke()};pool(s.x-6,s.y+4,54,1.2);pool(s.x+92,s.y-16,20,3);pool(s.x-94,s.y+20,17,4.4);pool(s.x+58,s.y+42,12,2.1)}
 /* iron from the sky */
 {const s=MRSm.field;for(let i=0;i<13;i++){const a=i*2.4,d=20+i*8.5,x=s.x+Math.cos(a)*d*1.35,y=s.y+Math.sin(a)*d*.72+2,z=5+r()*6;mrwRock(q,x,y,z,r,[74,68,78]);q.fillStyle='rgba(236,240,255,.9)';q.beginPath();q.ellipse(x-z*.35,y-z*.6,z*.26,z*.13,-.5,0,TAU);q.fill()}}
 /* salt: a white floor cracked into plates */
 {const s=MRSm.salt;q.lineJoin='round';for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++){const J=(a,b)=>{const u=hsh(a*17+b*31+3)-.5,v=hsh(a*13+b*47+9)-.5;return[s.x+(a+(b&1?.5:0)+u*.62)*27,s.y+(b+v*.6)*20.5]},c=[s.x+(i+.5)*27,s.y+j*20.5+10];if(hyp((c[0]-s.x)/160,(c[1]-s.y)/84)>.84-hsh(i*7+j)*.12)continue;const p=[J(i,j),J(i+1,j),J(i+1,j+1),J(i,j+1)],w=.86+.14*hsh(i*5+j*11);q.fillStyle=mrwRgb([250*w,240*w,230*w],.5);q.beginPath();p.forEach((a,k)=>k?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();q.fill();q.strokeStyle='rgba(150,92,72,.5)';q.lineWidth=2.2;q.stroke();q.save();q.translate(-1.3,-1.1);q.strokeStyle='rgba(255,255,255,.75)';q.lineWidth=1.2;q.stroke();q.restore()}}
 /* the old river bed: round pebbles in the bends */
 {const s=MRSm.river;for(const p of MRRIV[3]){if(Math.abs(p[1]-s.y)>190)continue;for(let k=0;k<7;k++){const a=(r()-.5)*54,b=(r()-.5)*22,z=1.4+r()*3.4;q.fillStyle='rgba(50,20,16,.35)';q.beginPath();q.ellipse(p[0]+a+z*.8,p[1]+b+z*.4,z*1.2,z*.6,0,0,TAU);q.fill();q.fillStyle=mrwRgb([176+r()*50,140+r()*50,116+r()*50]);q.beginPath();q.ellipse(p[0]+a,p[1]+b,z,z*.72,r()*3,0,TAU);q.fill()}if(n<6){q.strokeStyle='rgba(255,226,190,.2)';q.lineWidth=1.4;q.beginPath();q.ellipse(p[0],p[1],20,8,.3,PI*.1,PI*.9);q.stroke()}}}
 /* the canyon: a few layers of haze deep down */
 {const s=MRSm.canyon,k=q.createRadialGradient(s.x,s.y,10,s.x,s.y,210);k.addColorStop(0,'rgba(90,70,120,.2)');k.addColorStop(1,'rgba(90,70,120,0)');q.fillStyle=k;q.fillRect(s.x-210,s.y-90,420,180)}}
/* ---------- the baking queue ---------- */
function mrwStart(n){MR_.wJob={n,g:mrwBake(n),ms:0,mx:0,t0:performance.now()}}
function mrwWork(ms){const j=MR_.wJob;if(!j)return;const t=performance.now();let e=t,p;while(e-t<ms){const a=e;try{p=j.g.next()}catch(x){/* never try again and again: go on with what there is */MR_.wJob=null;MR_.wN=j.n;console.error(x);return}e=performance.now();if(e-a>j.mx)j.mx=e-a;if(p.done)break}j.ms+=e-t;if(!p||!p.done)return;
 MR_.wJob=null;MR_.wInfo={stage:j.n,ms:Math.round(j.ms),longest:Math.round(j.mx)};if(MR_.bg){MR_.wOld=MR_.bg;MR_.wOldLo=MR_.wLo;MR_.wFd=0}MR_.bg=p.value[0];MR_.wLo=p.value[1];MR_.tq=null;MR_.wN=j.n;MR_.wCnt=null;MR_.water=MRLAKE.filter(l=>mrwLk(l,j.n)>0).map(l=>({x:l.x,y:l.y,rx:l.rx*mrwLk(l,j.n),ry:l.ry*mrwLk(l,j.n)}));const q=mrQ();MR_.wPe=[];for(const s of MR_.wSt||[])mrwStamp(q,s)}
function mrBg(){const n=mrS().stage;if(MR_.wN!==n&&(!MR_.wJob||MR_.wJob.n!==n))mrwStart(n);return MR_.bg||null}
const mrQ=()=>{const c=MR_.bg;return c?MR_.tq||(MR_.tq=c.getContext('2d')):null};
/* ---------- footprints and tracks: they stay. A spot that has been stepped on many times takes no more colour ---------- */
function mrwStamp(q,s){if(!q)return;const C=MR_.wCnt||(MR_.wCnt=new Uint8Array(320*240)),i=clamp(floor(s[1]/10),0,319)+320*clamp(floor(s[2]/10),0,239),n=MR_.wN||0,tr=s[0]?1:0;C[i]=min(250,C[i]+(tr?1:2));const a=C[i]>12?0:1-C[i]/15;if(a<=0)return;const gr=n>4&&mrwKeep(s[1],s[2])<.5?.45:1;q.save();q.translate(s[1],s[2]);q.rotate(s[3]);
 if(!tr){q.globalAlpha=a*gr;q.fillStyle='rgba(86,36,22,.42)';q.beginPath();q.ellipse(0,0,5,2.7,0,0,TAU);q.fill();q.fillStyle='rgba(60,22,14,.3)';q.fillRect(-2.6,-1.8,1.2,3.6);q.fillRect(.2,-2,1.2,4);q.fillStyle='rgba(255,222,184,.4)';q.fillRect(-3,2.2,6.4,1)}
 else{q.globalAlpha=a*gr*.8;for(const y of[-9,6]){q.fillStyle='rgba(92,40,24,.22)';q.fillRect(-4.5,y,8.6,3.4);q.fillStyle='rgba(60,24,16,.22)';q.fillRect(-1,y,1.6,3.4);q.fillStyle='rgba(255,222,184,.2)';q.fillRect(-4.5,y+3.4,8.6,.9)}}q.restore()}
function mrwAdd(s){const L=MR_.wSt||(MR_.wSt=[]);L.push(s);if(L.length>640)L.splice(0,L.length-600);/* (23.12) every stamp into the big ground picture made the browser copy all 15 MB of it for the next blit: they are drawn on their own (mrwPendD) and pressed in together, 60 at a time */const P=MR_.wPe||(MR_.wPe=[]);P.push(s);if(P.length>=60){const q=mrQ();if(q)for(const a of P)mrwStamp(q,a);P.length=0}}
function mrwPendD(){const P=MR_.wPe;if(!P||!P.length)return;const C=MR_.wCnt;if(C)MR_.wCnt=C.slice();for(const s of P)if(inView(s[1],s[2],14))mrwStamp(ctx,s);MR_.wCnt=C}
function mrPrint(x,y,a){if(mrWaterAt(x,y)){(MR_.wRp||(MR_.wRp=[])).push([x,y,0]);return}mrwAdd([0,x,y,a])}
function mrTrack(x,y,a){if(mrWaterAt(x,y))return;mrwAdd([1,x,y,a])}
/* ---------- soft sprites ---------- */
function mrwPuff(col,kind){const Z=MR_.wS||(MR_.wS={}),id=col+kind;if(Z[id])return Z[id];const c=mrwCv(256,160),q=c.getContext('2d'),r=seeded(41+kind*13),b=(x,y,R,a,cl)=>{const k=q.createRadialGradient(x,y,0,x,y,R);k.addColorStop(0,rgba(cl||col,a));k.addColorStop(.5,rgba(cl||col,a*.55));k.addColorStop(1,rgba(cl||col,0));q.fillStyle=k;q.fillRect(x-R,y-R,2*R,2*R)};
 if(kind===9){/* a white cloud: flat below, round and lit on the left above */for(let i=0;i<15;i++){const u=i/14,x=48+u*160,R=(24+r()*24)*Math.sin(.35+u*2.45);b(x+5,104-R*.35,R*1.1,.5,'#9fb4c9')}for(let i=0;i<34;i++){const u=r(),x=46+u*160,m=Math.sin(.3+u*2.5),R=12+r()*22*m;b(x,96-r()*44*m,R,.85,'#ffffff')}}
 else for(let i=0;i<30;i++){const a=r()*TAU,d=Math.sqrt(r());b(128+Math.cos(a)*d*72,80+Math.sin(a)*d*36,22+r()*24,.36)}
 return Z[id]=c}
/* the still part of the dust: over the unknown places and along the edges, one small picture stretched over the map */
function mrwHaze(){const n=mrS().stage,m=mrS(),W=200,H=188,c=mrwCv(W,H),q=c.getContext('2d'),im=q.createImageData(W,H),F=mrwNoise(),L=MRSITES.filter(s=>!m.ex[s.id]),un=L.length/MRSITES.length,col=hx(MRWP[n].dust);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i*16+8,y=j*16+8,v=mrwSmp(F,i*.9,j*1.3);let a=0;for(const s of L){const d=hyp((x-s.x)/205,(y-s.y)/138)+v*.34;if(d<1)a=max(a,.94*mrwS(0,.6,1-d))}
   const e=min(x,MRW-x,(2400-y)*1.15+60),b=(.18+.62*un)*mrwS(0,1,1-(e+v*70)/300)*(y<330?mrwS(200,330,y):1);a=1-(1-a)*(1-b*(n>4?.6:1));const o=(j*W+i)*4;im.data[o]=col[0]+v*10;im.data[o+1]=col[1]+v*10;im.data[o+2]=col[2]+v*8;im.data[o+3]=a*255}
 q.putImageData(im,0,0);return c}
const mrwKey=()=>{const e=mrS().ex;let k=mrS().stage+':';for(const s of MRSITES)k+=e[s.id]?1:0;return k};
/* ---------- drawing: the ground, water and shadows of clouds ---------- */
const mrwBlit=(c,lo,a)=>{ctx.globalAlpha=a;const x0=max(0,VX0),x1=min(MRW,VX1),y0=max(0,VY0),y1=min(MRH,VY1);if(y1>y0){const s=MRK;ctx.drawImage(c,x0*s,y0*s,(x1-x0)*s,(y1-y0)*s,x0,y0,x1-x0,y1-y0)}
 if(VY1>MRH&&lo){const y2=min(MRYB,VY1),s=MRF;ctx.drawImage(lo,x0*s,(MRH-MRFY)*s,(x1-x0)*s,(y2-MRH)*s,x0,MRH-.7,x1-x0,y2-MRH+.7)}ctx.globalAlpha=1};
function mrDrawGround(){mrBg();const n=MR_.bg?MR_.wN:mrS().stage,P=MRWP[n];if(!MR_.bg){ctx.fillStyle=mrwRgb(P.pal.slice(6,9));ctx.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);return}
 if(MR_.wOld){mrwBlit(MR_.wOld,MR_.wOldLo,1);mrwBlit(MR_.bg,MR_.wLo,ease(MR_.wFd/2.6))}else mrwBlit(MR_.bg,MR_.wLo,1);mrwPendD();
 /* beyond the map on tall screens: more sky above, a darker plain below */
 if(VY0<0){const k=ctx.createLinearGradient(0,-900,0,0);k.addColorStop(0,mix(P.sky[0],n<2?'#1a0f16':'#123a6c',n<2?.8:.45));k.addColorStop(1,P.sky[0]);ctx.fillStyle=k;ctx.fillRect(VX0,VY0,VX1-VX0,1-VY0);if(n<3){ctx.fillStyle='#fff2e0';for(let i=0;i<70;i++){const y=-hsh(i*3)*620,s=1+2.4*hsh(i*7);ctx.globalAlpha=(.25+.6*hsh(i*5))*min(1,-y/120)*(1-n*.3);ctx.fillRect(hsh(i)*MRW,y,s,s)}ctx.globalAlpha=1}}
 if(VY1>MRH){const k=ctx.createLinearGradient(0,MRH-40,0,MRYB);k.addColorStop(0,'rgba(24,10,12,0)');k.addColorStop(1,'rgba(24,10,12,.92)');ctx.fillStyle=k;ctx.fillRect(VX0,MRH-40,VX1-VX0,MRYB-MRH+40);if(VY1>MRYB){ctx.fillStyle='rgb(24,10,12)';ctx.fillRect(VX0,MRYB-1,VX1-VX0,VY1-MRYB+1)}}
 mrwLive(n,P)}
function mrwLive(n,P){const t=RM?0:T;
 /* clouds in the sky */
 if(P.cl&&VY0<190){const c=mrwPuff('#ffffff',9);for(let i=0;i<22;i++){const far=i<9,w=(far?170:330)*(.7+.7*hsh(i*3)),x=((hsh(i)*3900+t*(far?3:6)*(.7+hsh(i*5)))%3900)-350,y=far?60+hsh(i*7)*92:-560+hsh(i*7)*590;if(!inView(x+w/2,y,w))continue;ctx.globalAlpha=P.cl*(far?.72:.9);ctx.drawImage(c,x,y-w*.26,w,w*(n<4?.34:.52))}ctx.globalAlpha=1}
 if(n>2){/* light on the water: short lines that come and go */
  const g3=[[],[],[]];for(const l of MRLAKE){const k=mrwLk(l,n);if(!k||!inView(l.x,l.y,l.rx*1.3))continue;const N=min(70,floor(l.rx*.26));for(let i=0;i<N;i++){const a=hsh(i+l.s*9)*TAU,d=Math.sqrt(hsh(i*3+l.s))*k*.86,v=.5+.5*Math.sin(t*(1.1+hsh(i*5)*1.5)+i*2.4);if(v<.35)continue;const X=l.x+Math.cos(a)*l.rx*d+Math.sin(t*.35+i)*5,Y=l.y+Math.sin(a)*l.ry*d;g3[Math.cos(a)<-.1?v>.75?2:1:v>.8?1:0].push(X,Y,(4+hsh(i*9)*14)*v)}}
  const w=mrwRW(n);if(w)for(const R of MRRIV)for(let i=2;i<R.length-1;i+=2){const p=R[i];if(!inView(p[0],p[1],20))continue;const b=R[i+1],f=((t*.9+i*.37)%1),X=lerp(p[0],b[0],f),Y=lerp(p[1],b[1],f);g3[1].push(X+Math.sin(i*4)*w*.5,Y+Math.cos(i*4)*w*.25,3.5+w*.25*Math.sin(f*PI))}
  ctx.lineCap='round';ctx.lineWidth=1.6;g3.forEach((o,i)=>{if(!o.length)return;ctx.strokeStyle='rgba(255,255,248,'+[.24,.48,.85][i]+')';ctx.beginPath();for(let k=0;k<o.length;k+=3){ctx.moveTo(o[k]-o[k+2]/2,o[k+1]);ctx.lineTo(o[k]+o[k+2]/2,o[k+1])}ctx.stroke()});ctx.lineCap='butt'}
 if(MR_.wRp)for(const p of MR_.wRp){ctx.strokeStyle='rgba(255,255,255,'+(.6*(1-p[2]))+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(p[0],p[1],6+p[2]*24,3+p[2]*11,0,0,TAU);ctx.stroke()}
 /* the shadows of the clouds glide over the plain */
 if(P.cl){const c=mrwPuff('#1c1826',1);for(let i=0;i<5;i++){const w=620+380*hsh(i*3),x=((hsh(i*11)*4400+t*13*(.8+.5*hsh(i)))%4400)-600,y=380+hsh(i*7)*1900+x*.05;if(!inView(x,y,w*.6))continue;ctx.globalAlpha=.27*P.cl;ctx.drawImage(c,x-w/2,y-w*.28,w,w*.56)}ctx.globalAlpha=1}
 /* grass that moves in the wind, close up */
 if(n>4&&zoom>.42&&!RM){const G=MR_.wG,thr=P.veg*255+26;ctx.lineWidth=1.5;const s=46,o=[[],[]];for(let j=floor(max(470,VY0)/s);j*s<min(MRH-10,VY1);j++)for(let i=floor(max(0,VX0)/s);i*s<min(MRW,VX1);i++){const e=i*131+j*57,x=(i+hsh(e))*s,y=(j+hsh(e+7))*s;if(MR_.wCv&&MR_.wCv[floor(y/46)*70+floor(x/46)])continue;const u=clamp(floor(x*MRF),0,MRFW-1)+MRFW*clamp(floor((y-MRFY)*MRF),0,MRFH-1);if(G.vg[u]-G.fc[u]*.3<thr||G.ic[u]>60||mrwNoG(x,y))continue;o[e&1].push(x,y,(6+6*hsh(e+3))*(.6+y/4200),Math.sin(t*1.9+x*.012-y*.006)*3.4)}
  for(let c=0;c<2;c++){ctx.strokeStyle=c?(n>6?'#a9da64':n>5?'#98bd56':'#c4c76c'):(n>6?'#5da843':n>5?'#4f8237':'#83983f');ctx.beginPath();const L=o[c];for(let k=0;k<L.length;k+=4){const x=L[k],y=L[k+1],h=L[k+2],w=L[k+3];ctx.moveTo(x-3,y);ctx.quadraticCurveTo(x-4,y-h*.5,x-6+w,y-h*.75);ctx.moveTo(x,y);ctx.quadraticCurveTo(x,y-h*.6,x+w,y-h);ctx.moveTo(x+3,y);ctx.quadraticCurveTo(x+4,y-h*.5,x+6+w,y-h*.7)}ctx.stroke()}}
 /* the crowns sway a little */
 if(n>5&&zoom>.5&&!RM)for(const a of mrwTrees()){if(a.k>6||a.rs<90||a.y<VY0||a.y-120>VY1||a.x+50<VX0||a.x-50>VX1||!mrwHasT(a,n))continue;const[c,w,h,fy]=mrwPlant(a.k),d=Math.sin(t*1.3+a.x*.01+a.y*.004)*2,u=c.height*.62;ctx.drawImage(c,0,0,c.width,u,a.x-w/2*a.s+d,a.y-fy*a.s,w*a.s,h*a.s*u/c.height)}}
/* ---------- drawing over everything: dust over the unknown, trees in front of the player, dust devils, light ---------- */
function mrDrawOver(){const n=MR_.wN||0,P=MRWP[n],t=RM?0:T,p=MR_.P,m=mrS();if(!MR_.bg)return;
 if(n>4)for(const a of mrwTrees())if(a.rs>90&&a.y>p.y+4&&a.y<p.y+120&&Math.abs(a.x-p.x)<62&&mrwHasT(a,n)){ctx.globalAlpha=.86;mrwTreeDraw(ctx,a)}ctx.globalAlpha=1;
 const k=mrwKey();if(MR_.wHk!==k){if(MR_.wH&&MR_.wHk[0]===k[0]){MR_.wHo=MR_.wH;MR_.wHf=0}MR_.wH=mrwHaze();MR_.wHk=k}
 const inn=VX0>330&&VX1<MRW-330&&VY1<2090&&!MRSITES.some(s=>inView(s.x,s.y,230)&&(!m.ex[s.id]||MR_.wHo)),hz=(c,a)=>{if(inn)return;/* nothing to see here in the middle */ctx.globalAlpha=a;const x0=max(0,VX0),x1=min(MRW,VX1),y0=max(160,VY0),y1=min(3000,VY1);if(y1>y0)ctx.drawImage(c,x0/16,y0/16,(x1-x0)/16,(y1-y0)/16,x0,y0,x1-x0,y1-y0)};hz(MR_.wH,1);if(MR_.wHo)hz(MR_.wHo,1-ease(MR_.wHf/2.4));
 const pf=mrwPuff(P.dust,2),pl=mrwPuff(mrwMix(P.dust,'#ffffff',.35),3);
 for(const s of MRSITES){if(m.ex[s.id]||!inView(s.x,s.y,260))continue;const i=MRSITES.indexOf(s);for(let q=0;q<5;q++){const a=t*(.16+q*.03)*(q%2?1:-1)+q*1.256+i,w=230+q*22;ctx.globalAlpha=.5;ctx.drawImage(q%2?pf:pl,s.x+Math.cos(a)*68-w/2,s.y+Math.sin(a)*34-w*.3,w,w*.6)}
  /* the radio signal */ctx.globalAlpha=1;const h=max(0,Math.sin(t*2.6+i));glowC(s.x,s.y,54,'#ffd9a0',.35+.4*h);ctx.lineWidth=2.4;for(let q=0;q<3;q++){const f=RM?.3+q*.25:(t*.42+q/3+i*.13)%1;ctx.strokeStyle='rgba(120,46,22,'+.75*(1-f)*min(1,f*5)+')';ctx.beginPath();ctx.ellipse(s.x,s.y,10+f*92,6+f*50,0,0,TAU);ctx.stroke()}
  ctx.fillStyle='#fff7e8';circ(s.x,s.y,4+h*1.6);ctx.fill();txt(tx('Signal {0}',i+1),s.x,s.y+27,12,'#fff1de',800,'center',3.5)}
 ctx.globalAlpha=1;if(MR_.wClr){const c=MR_.wClr,f=c.t/2.4;for(let i=0;i<12;i++){const a=i/12*TAU+.2,d=30+ease(f)*230,w=190+f*150;ctx.globalAlpha=.7*(1-f);ctx.drawImage(i%2?pf:pl,c.x+Math.cos(a)*d*1.3-w/2,c.y+Math.sin(a)*d*.7-w*.3,w,w*.6)}ctx.globalAlpha=1}
 /* steam from the warm ground */
 if(m.ex.spring){const s=MRSm.spring;if(inView(s.x,s.y,180)){const c=mrwPuff('#ffffff',4);for(let i=0;i<8;i++){const f=(t*.16+i/8)%1,o=[[-6,0],[92,-18],[-94,16]][i%3],w=36+f*92;ctx.globalAlpha=.32*Math.sin(f*PI);ctx.drawImage(c,s.x+o[0]+Math.sin(f*5+i)*9+f*20-w/2,s.y+o[1]-f*108-w*.35,w,w*.7)}ctx.globalAlpha=1}}
 const d=MR_.wDv;if(d&&inView(d.x,d.y-80,150)){const pw=mrwPuff(mrwMix(P.dust,'#ffffff',.6),8);const e=min(1,d.t/1.5,(d.d-d.t)/2);ctx.globalAlpha=.24*e;ctx.drawImage(mrwPuff('#3a1a14',1),d.x-20,d.y-16,170,46);for(let i=0;i<13;i++){const f=i/12,w=64+f*f*170+f*34,x=d.x+Math.sin(t*2.2+f*4.4)*f*20,y=d.y-f*196;ctx.globalAlpha=e*(.95-.5*f);ctx.drawImage(i%2?pl:pw,x-w/2+Math.sin(t*9+i*2)*3,y-w*.32,w,w*.62)}ctx.lineWidth=1.8;for(let i=0;i<7;i++){const f=((t*.5+i/7)%1),w=9+f*f*36+f*8,x=d.x+Math.sin(t*2.2+f*4.4)*f*20,a=t*8+i*2;ctx.globalAlpha=e*.5*(1-f);ctx.strokeStyle=i%2?'#ffe4c0':'#a65e38';ctx.beginPath();ctx.ellipse(x,d.y-f*190,w,w*.26,0,a,a+2.6);ctx.stroke()}ctx.globalAlpha=1}}
/* ---------- in front of the picture: drifting dust, the storm, the sun's haze ---------- */
function mrDrawScreen(){if(!MR_.bg)return;const n=MR_.wN||0,P=MRWP[n],W=cssW,H=cssH,t=RM?0:T,s=MR_.storm,e=s?ease(min(1,s.t/3,(s.d-s.t)/4)):0;
 /* warm light from the left */
 {const k=MR_.wGl||(()=>{const c=mrwCv(64,64),q=c.getContext('2d'),a=q.createRadialGradient(0,10,0,0,10,62);a.addColorStop(0,'rgba(255,228,184,.95)');a.addColorStop(.5,'rgba(255,214,166,.3)');a.addColorStop(1,'rgba(255,214,166,0)');q.fillStyle=a;q.fillRect(0,0,64,64);return MR_.wGl=c})();ctx.globalAlpha=n>5?.13:.18;ctx.drawImage(k,0,0,W*.85,H*.7);ctx.globalAlpha=1}
 if(n<4&&!RM){ctx.fillStyle=MRWP[n].dust;const c=n<2?30:18;for(let i=0;i<c;i++){const v=26+50*hsh(i*3),x=((hsh(i)*W*1.4+t*v-cam.x*zoom*(.4+.4*hsh(i*9)))%(W+40)+W+40)%(W+40)-20,y=((hsh(i*7)*H-cam.y*zoom*(.4+.4*hsh(i*9))+Math.sin(t*.7+i)*12)%H+H)%H;ctx.globalAlpha=.2+.4*hsh(i*5);ctx.fillRect(x,y,2.5+3*hsh(i*11),1.4)}ctx.globalAlpha=1}
 if(e<=0)return;const c=mrwPuff(n<3?'#c9834e':mrwMix(P.dust,'#b98a5e',.5),5),b=mrwPuff(n<3?'#74341f':'#96714f',6),l=mrwPuff('#ffd6a4',7);ctx.globalAlpha=.3*e;ctx.fillStyle='#b06a3e';ctx.fillRect(0,0,W,H);
 /* it comes as a wall from the left and rolls through */const fr=s.t<3?(s.t/3)*1.7-.35:9;for(let i=0;i<20;i++){const q=i%3,w=max(W,H*.55)*(.62+.42*hsh(i*3)),v=(90+q*70)*(.8+.4*hsh(i)),x=((hsh(i*5)*2.4*W+t*v)%(W+w*1.2))-w*.9,y=(i%10+.5)/10*H+Math.sin(t*.5+i*2)*22;if((x+w*.5)/W>fr)continue;ctx.globalAlpha=e*[.68,.5,.42][q];ctx.drawImage(q===0?b:q===1?c:l,x,y-w*.3,w,w*.6)}
 ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,226,190,.5)';ctx.globalAlpha=e*.7;ctx.beginPath();for(let i=0;i<34;i++){const v=420+500*hsh(i*3),x=((hsh(i)*W*2+t*v)%(W+160))-80,y=(hsh(i*7)*H+Math.sin(t+i)*20);if(x/W>fr)continue;const L=16+40*hsh(i*9);ctx.moveTo(x,y);ctx.lineTo(x+L,y+L*.1)}ctx.stroke();ctx.globalAlpha=1}
/* ---------- time ---------- */
function mrWorldTick(dt){mrBg();if(MR_.wJob)mrwWork(MR_.bg?7:MR_.tr?26:40);if(MR_.wOld){MR_.wFd+=dt;if(MR_.wFd>2.6){MR_.wOld=MR_.wOldLo=null}}if(MR_.wHo){MR_.wHf+=dt;if(MR_.wHf>2.4)MR_.wHo=null}if(MR_.wClr&&(MR_.wClr.t+=dt)>2.4)MR_.wClr=null;
 const r=MR_.wRp;if(r&&r.length){for(const p of r)p[2]+=dt*1.1;MR_.wRp=r.filter(p=>p[2]<1)}
 if(RM)return;let d=MR_.wDv;if(d){d.t+=dt;d.x+=(34+Math.sin(d.t*.7)*22)*dt;d.y+=Math.sin(d.t*.45+d.d)*15*dt;if(d.t>d.d)MR_.wDv=null}else if((MR_.wN||0)<4&&!MR_.storm){MR_.wDt=(MR_.wDt==null?14:MR_.wDt)-dt;if(MR_.wDt<0){MR_.wDt=rnd(24,60);for(let i=0;i<12;i++){const x=clamp(cam.x+rnd(-1,1)*cssW/zoom*.6,60,MRW-400),y=clamp(cam.y+rnd(-1,1)*cssH/zoom*.45,420,MRH-60);if(mrwKeep(x,y)>.2||mrwKeep(x+200,y)>.6)continue;MR_.wDv={x,y,t:0,d:rnd(11,17)};break}}}}
/* a new stage is baked bit by bit (mrBg sees that the stage has changed) and fades in; on Earth nothing is done until the next visit */
function mrWorldStage(n){MR_.wDt=30}
function mrWorldSite(s){if(G.mars)MR_.wClr={x:s.x,y:s.y,t:0}}
/* ---------- the flight ---------- */
/* a planet: a real ball with land, light from the left and a rim of air. kind 'e' = Earth, 0–7 = Mars at that stage */
function mrwBall(kind){const Z=MR_.wB||(MR_.wB={});if(Z[kind])return Z[kind];for(const k in Z)if(k!=='e')delete Z[k];const R=170,S=400,c=mrwCv(S,S),q=c.getContext('2d'),im=q.createImageData(S,S),d=im.data,F=mrwNoise(),E=kind==='e',P=E?null:MRWP[kind],sea=E?-.2:kind<3?-9:[0,0,0,-.62,-.52,-.46,-.36,-.26][kind],cl=E?.1:kind<2?9:[0,0,.5,.44,.4,.36,.3,.24][kind],cap=E?.86:[.8,.84,.88,.9,.91,.92,.93,.93][kind],air=E||kind>4?[120,196,255]:kind>1?[210,214,220]:[255,186,140];
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=(x-S/2+.5)/R,v=(y-S/2+.5)/R,r2=u*u+v*v,o=(y*S+x)*4;if(r2>1.4)continue;const rr0=Math.sqrt(r2);if(r2>=1){const a=Math.pow(max(0,1-(rr0-1)/.17),2.4)*(E||kind>4?.7:.45)*clamp(.75-u*.55-v*.2,0,1);d[o]=air[0];d[o+1]=air[1];d[o+2]=air[2];d[o+3]=a*255;continue}
  const z=Math.sqrt(1-r2),t=.42,Y=v*Math.cos(t)+z*Math.sin(t)*-.35,lon=Math.atan2(u,z)*(E?52:34)+(E?20:70),lat=Math.asin(clamp(v*.94-u*.2,-1,1))*40,n1=mrwSmp(F,lon,lat*1.1+(E?33:0)),n2=mrwSmp(F,lon*3.1+11,lat*3.4),h=n1+n2*.28;let C;
  if(h<sea){const k=clamp((sea-h)*2,0,1);C=E?[30-k*14,104-k*50,186-k*52]:[34-k*10,112-k*36,150-k*20]}
  else if(E){C=h>.42?[176,152,104]:h>.25?[122,142,74]:[64,124,62]}
  else{const a=clamp(.64+h*.6,0,1)*4,k=min(3,a|0),f=a-k,p=P.pal,j=k*3;C=[lerp(p[j],p[j+3],f)*1.18,lerp(p[j+1],p[j+4],f)*.98,lerp(p[j+2],p[j+5],f)*.86];if(P.g0){const g=mrwS(P.veg-.12,P.veg+.12,.52-h*.42+n2*.2);C=[lerp(C[0],lerp(P.g0[0],P.g1[0],.4),g),lerp(C[1],lerp(P.g0[1],P.g1[1],.4),g),lerp(C[2],lerp(P.g0[2],P.g1[2],.4),g)]}/* the great canyon */const cy=Math.abs(v-.12-u*.16-.05*Math.sin(u*7)+n2*.03);if(cy<.028&&u>-.55&&u<.5){const k2=.55*(1-cy/.028)*(1-Math.abs(u)*1.4);if(k2>0)C=C.map(a2=>a2*(1-k2))}}
  const w=Math.abs(v*.97-u*.18)+n2*.03;if(w>cap){const k=mrwS(cap,cap+.03,w);C=[lerp(C[0],240,k),lerp(C[1],246,k),lerp(C[2],250,k)]}
  const c1=mrwSmp(F,lon*1.5+lat*.5+60,lat*3+90)+mrwSmp(F,lon*4,lat*5)*.25;if(c1>cl){const k=mrwS(cl,cl+.4,c1)*.9;C=[lerp(C[0],252,k),lerp(C[1],253,k),lerp(C[2],255,k)]}
  let L=-u*.74-v*.36+z*.5;const hx1=mrwSmp(F,lon+1.4,lat*1.1+(E?33:0))-n1;if(h>sea)L+=hx1*.55;L=clamp(L*1.75+.12,0,1.3);const rim=Math.pow(1-z,3)*.75*clamp(L+.1,0,1),ed=clamp((1-rr0)*R,0,1);d[o]=min(255,C[0]*L+3+(air[0]-C[0]*L)*rim);d[o+1]=min(255,C[1]*L+4+(air[1]-C[1]*L)*rim);d[o+2]=min(255,C[2]*L+9+(air[2]-C[2]*L)*rim);d[o+3]=255*max(ed,.3)}
 q.putImageData(im,0,0);return Z[kind]=[c,S/2/R]}
function mrTrans(){const t=MR_.tr;if(!t)return;const k=t.t,to=t.to,W=cssW,H=cssH,n=S.mars?S.mars.stage:0,Z=RM?0:1;ctx.setTransform(dpr,0,0,dpr,0,0);
 /* the ground on Mars is made while the ship flies there */
 if(to&&!t.sw){mrBg();mrwWork(14)}if(!to&&t.sw&&MR_.bg){MR_.bg=MR_.tq=MR_.wOld=MR_.wOldLo=MR_.wLo=MR_.wJob=null;MR_.wN=-1}
 const P=MRWP[n],dust=to?P.dust:'#dfe6ea',cover=k<.4?k/.4:k<2.62?1:0,ds=k<2.2?0:k<2.62?ease((k-2.2)/.42):ease((3.36-k)/.74);
 if(cover>0){ctx.globalAlpha=cover;ctx.fillStyle='#05060d';ctx.fillRect(0,0,W,H);
  const nb=ctx.createRadialGradient(W*.7,H*.35,0,W*.7,H*.35,H*.6);nb.addColorStop(0,'rgba(74,52,104,.36)');nb.addColorStop(.6,'rgba(40,40,86,.14)');nb.addColorStop(1,'rgba(40,40,86,0)');ctx.fillStyle=nb;ctx.fillRect(0,0,W,H);
  /* stars; in the middle of the journey they draw out into lines */
  const sp=Math.pow(Math.sin(PI*clamp((k-.35)/1.9,0,1)),2)*Z;for(let i=0;i<120;i++){const v=.25+hsh(i*3),x=hsh(i)*W,y=(hsh(i*7)*H*1.3+Z*(k*60+ease(clamp((k-.3)/2,0,1))*1700)*v)%(H*1.3)-H*.1,b=hsh(i*5),L=sp*95*v;ctx.fillStyle=b>.85?'#ffd9b0':b>.7?'#bcd8ff':'#ffffff';ctx.globalAlpha=cover*(.35+.65*b)*(1-sp*.35);const s=.8+1.5*hsh(i*11)*v;ctx.fillRect(x-s/2,y-L,s,s+L)}
  ctx.globalAlpha=cover;const ball=(kind,x,y,r)=>{const[c,f]=mrwBall(kind),R=r*f*.999;ctx.drawImage(c,x-R,y-R,2*R,2*R)},from=to?'e':n,dest=to?n:'e';
  /* the planet left behind falls away and shrinks */
  {const f=ease(clamp((k-.1)/1.75,0,1)),r=lerp(W*1.05+H*.12,W*.05,Math.pow(f,.62));if(k<2.1)ball(from,lerp(W*.5,W*.2,f),lerp(H+r*.42,H*.86,f),r)}
  /* the one ahead grows: first slowly, then very fast */
  {const f=clamp((k-.5)/2.1,0,1),r=lerp(7,H*1.15,Math.pow(f,4.2))+f*W*.1;ball(dest,lerp(W*.66,W*.5,ease(f)),lerp(H*.2,H*.33+H*.62*Math.pow(f,5),f),r)}
  /* the ship: burns away from home, coasts, turns round and brakes with its engine */
  {const up=ease(clamp(k/.9,0,1)),turn=ease(clamp((k-1.35)/.55,0,1)),x=W*.5+Math.sin(k*1.7)*5*Z,y=lerp(H*.78,H*.56,up)+(k>1.9?-ease((k-1.9)/.7)*H*.1:0),b=k<1.05?1:k<1.25?(1.25-k)/.2:k>1.85?min(1,(k-1.85)/.15):0,j=b*Z,sc=lerp(1.32,1.08,up)*(k>1.9?1-.35*ease((k-1.9)/.7):1);ctx.save();ctx.translate(x+(Math.random()-.5)*2.4*j,y+(Math.random()-.5)*2.4*j);ctx.rotate(turn*PI+.05*Math.sin(k*2.3));ctx.scale(sc,sc);
   if(b>0){const L=(94+(Z?Math.random()*26:10))*b;ctx.globalCompositeOperation='lighter';glowC0(0,58,88*b,'#ff9a3c',.7*b);for(const[w,l,c0,c1]of[[17,1.35,'rgba(255,110,40,.55)','rgba(255,60,20,0)'],[11,1,'rgba(255,190,90,.9)','rgba(255,120,40,0)'],[5.5,.62,'rgba(255,255,240,1)','rgba(190,220,255,0)']]){const q=ctx.createLinearGradient(0,38,0,38+L*l);q.addColorStop(0,c0);q.addColorStop(1,c1);ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(-w,38);ctx.quadraticCurveTo(-w*1.25,38+L*l*.4,0,38+L*l);ctx.quadraticCurveTo(w*1.25,38+L*l*.4,w,38);ctx.fill()}ctx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,50+i*15,4.5-i,2.6,0,0,TAU);ctx.fill()}ctx.globalCompositeOperation='source-over'}
   const pl=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();p.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.fill()};pl([[-17,6],[-36,30],[-36,41],[-16,33]],'#e8edf2');pl([[17,6],[36,30],[36,41],[16,33]],'#6d7a88');pl([[-36,34],[-36,41],[-28,38],[-28,31]],'#ff8a3c');pl([[36,34],[36,41],[28,38],[28,31]],'#c25a1c');pl([[-10,32],[10,32],[13,41],[-13,41]],'#3b434d');
   const bd=ctx.createLinearGradient(-20,0,20,0);bd.addColorStop(0,'#cfd8e0');bd.addColorStop(.22,'#ffffff');bd.addColorStop(.6,'#c3ccd6');bd.addColorStop(1,'#68737f');ctx.fillStyle=bd;ctx.beginPath();ctx.moveTo(-18,34);ctx.lineTo(-19,-14);ctx.bezierCurveTo(-19,-40,-8,-56,0,-64);ctx.bezierCurveTo(8,-56,19,-40,19,-14);ctx.lineTo(18,34);ctx.closePath();ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='rgba(28,34,44,.85)';ctx.fillRect(-22,27,44,8);ctx.fillStyle='#ff8a3c';ctx.fillRect(-22,13,44,5);ctx.fillStyle='rgba(120,46,10,.45)';ctx.fillRect(6,13,16,5);ctx.fillStyle='#ff8a3c';ctx.fillRect(-22,-70,44,19);ctx.fillStyle='rgba(120,46,10,.4)';ctx.fillRect(3,-70,20,19);ctx.strokeStyle='rgba(60,72,86,.35)';ctx.lineWidth=.8;for(const y1 of[-34,4,22]){ctx.beginPath();ctx.moveTo(-20,y1);ctx.lineTo(20,y1);ctx.stroke()}ctx.restore();
   ctx.fillStyle='#4a5664';circ(0,-15,9);ctx.fill();ctx.fillStyle='#16283a';circ(0,-15,7);ctx.fill();ctx.fillStyle='#7fd0ff';ctx.beginPath();ctx.ellipse(-1.6,-17,4.2,3.2,-.5,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';circ(-3,-18.6,1.3);ctx.fill();ctx.restore()}
  ctx.globalAlpha=1}
 /* the landing: the engine blows the dust up in front of us, and it blows away again */
 if(ds>0){const c=mrwPuff(dust,2),l=mrwPuff(mrwMix(dust,'#ffffff',.35),3),out=k>2.62?(k-2.62)/.74:0;ctx.globalAlpha=ds*(k<2.62?1:max(0,1-out*1.5));ctx.fillStyle=dust;ctx.fillRect(0,0,W,H);for(let i=0;i<20;i++){const a=i/20*TAU+hsh(i),d=(.12+hsh(i*3)*.42)*H*(k<2.62?1.25-.25*ds:1+out*1.25),w=H*(.5+.3*hsh(i*7))*(1+out*.5);ctx.globalAlpha=min(1,ds*1.2)*.85;ctx.drawImage(i%2?c:l,W/2+Math.cos(a)*d*.8-w/2,H/2+Math.sin(a)*d-w*.32,w,w*.64)}}
 ctx.globalAlpha=1}
const glowC0=(x,y,r,col,a)=>{const ga=ctx.globalAlpha;ctx.globalAlpha=ga*min(1,a);ctx.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);ctx.globalAlpha=ga};
