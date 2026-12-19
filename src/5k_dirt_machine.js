/* ================= 5k – dirt and wear on machines (dirt v2, agent B) =================
   Every SK.box drawn in the world pass (DIRT_W, set by draw()) gets its own baked wear overlay, clipped to the box's shape and drawn
   with one drawImage right after the box (so labels, gauges and parts drawn on top stay clean).
   What a real melt shop / rolling mill does to its equipment, side-view convention (top = up, gravity runs down the box):
     – dust and ash settle on the top edge and ledges (a light band with a ragged lower edge, specks fading downwards)
     – grime collects towards the bottom (splash, foot traffic, oily dust) with an irregular upper edge, not a gradient wash
     – rust blooms at bolts, corners and seams and runs DOWN in tapered streaks
     – hydraulic oil weeps from fittings and runs down into a dark stain at the base
     – paint chips off at edges and corners (edge-wear mask: corner-biased clusters), bare steel shows, scratches
     – heat tint near the furnace, ladles, pit, caster and reheating furnace (straw → brown → purple → blue, hot side first)
     – mineral tide lines and damp streaks near cooling water
     – soot smudges where the dust is soot/coal
   How much: dust D from the 5c amount model at the box's WORLD position (cleaned by the sweeper), wear A from era × zone × a seeded
   per-object factor (some machines are new, some beaten – different every playthrough), heat H and water Wt from position.
   Every feature has a seeded threshold, so a machine gets dirtier gradually and keeps its own pattern. The look is rebaked only when
   a quantized level changes (a few bakes per frame at most), so a frame costs ~1 drawImage per dirty box.
   Boxes skipped: other canvases, the overlay/UI pass, translucent fills (UI plates), light/white (future plant, glass, labels),
   glowing or red-hot fills, tiny parts (< 10×8), huge backgrounds, and boxes whose size changes every frame (bars, animations). */
let DIRT_W=0;/* 1 while draw() paints the world (set in 5_draw), 0 for the overlay pass (pads, labels, gauges) */
DIRT_ON=true;
const DB={pipes:new Map(),q:[],BUD:.5,cxo:{willReadFrequently:true},scs:new Map(),ok:null,f:0,dn:-1,recs:new Map(),cls:new Map(),px:0,PXMAX:3.0e6,bt:0,nb:0,on:true,NZ:null,SP:null,sc:null,ms:0,n:0,prune:0,zr:null};
/* ---------- deterministic rng ---------- */
function dbRng(a){a|=0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- textures: tileable value-noise mottle and clustered specks (alpha masks), built once ---------- */
function dbTex(){const N=160,mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
 const a=mk(),b=mk(),x=a.getContext('2d'),y=b.getContext('2d');if(!x||!x.createImageData||!x.putImageData)return false;
 const ia=x.createImageData(N,N),ib=y.createImageData(N,N);if(!ia||!ia.data||!ib||!ib.data)return false;
 const R=dbRng(9137),lat=P=>{const v=new Float32Array(P*P);for(let i=0;i<v.length;i++)v[i]=R();return v},L=[[5,lat(5),.5],[10,lat(10),.28],[20,lat(20),.15],[40,lat(40),.07]];
 const vn=(l,px,py)=>{const P=l[0],V=l[1],fx=px/N*P,fy=py/N*P,x0=Math.floor(fx),y0=Math.floor(fy),u=fx-x0,v=fy-y0,s=u*u*(3-2*u),t=v*v*(3-2*v),
  i0=x0%P,j0=y0%P,i1=(x0+1)%P,j1=(y0+1)%P;return(V[j0*P+i0]*(1-s)+V[j0*P+i1]*s)*(1-t)+(V[j1*P+i0]*(1-s)+V[j1*P+i1]*s)*t};
 for(let py=0;py<N;py++)for(let px=0;px<N;px++){let n=0;for(const l of L)n+=vn(l,px,py)*l[2];n=n/1;/* ~0.5 mean */
  const m=Math.max(0,Math.min(1,(n-.32)*2.2));ia.data[(py*N+px)*4+3]=Math.round(255*m*m)}
 x.putImageData(ia,0,0);
 /* specks: clusters of 1–3 px grains, density modulated by the mottle */
 for(let i=0;i<N*N;i++)ib.data[i*4+3]=0;
 for(let k=0;k<2600;k++){let px=Math.floor(R()*N),py=Math.floor(R()*N);const m=ia.data[(py*N+px)*4+3]/255;if(R()>.25+m)continue;const s=R()<.82?1:R()<.8?2:3,al=110+R()*145;
  for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){if(s>1&&R()<.3)continue;const q=(((py+dy)%N)*N+(px+dx)%N)*4+3;ib.data[q]=Math.max(ib.data[q],al)}}
 y.putImageData(ib,0,0);DB.NZ=a;DB.SP=b;return true}
function dbInit(){if(DB.ok!==null)return DB.ok;try{DB.ok=!!dbTex()}catch(e){DB.ok=false}if(!DB.ok)DIRT_ON=false;return DB.ok}
/* ---------- fill classes: what may get dirty, and whether it is paint or bare steel ---------- */
function dbCls(fill){let c=DB.cls.get(fill);if(c!==undefined)return c;c=null;try{let r,g,b,a=1;
  if(typeof fill==='string'&&fill[0]==='#'){[r,g,b]=hx(fill)}else if(typeof fill==='string'&&fill.startsWith('rgb')){const m=fill.match(/[\d.]+/g);if(m){r=+m[0];g=+m[1];b=+m[2];if(m.length>3)a=+m[3]}}
  if(r!=null&&a>=.95){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),lum=(.299*r+.587*g+.114*b)/255,sat=mx?(mx-mn)/mx:0;
   const hot=sat>.6&&b<g*.5&&r>g*1.7;/* heat-table reds/oranges: glowing or cooling metal */
   if(lum<=.66&&mx<240&&!hot){const paint=sat>.32&&lum>.17,hue=paint?Math.round(Math.atan2(1.732*(g-b),2*r-g-b)/1.0472+6)%6:0;
    c={r,g,b,lum,paint,k:(paint?'p'+hue:'n')+Math.round(lum*8),yel:paint&&r>150&&g>110&&b<80}}}}catch(e){c=null}
 if(DB.cls.size>4000)DB.cls.clear();DB.cls.set(fill,c);return c}
/* ---------- the amount model at a world position ---------- */
const DB_DC=[[150,145,136],[66,60,55],[156,78,46],[128,86,52]];/* dust on a machine: ash, soot, oxide, rust (a touch lighter than on the floor) */
function dbZoneRate(x,y){for(const z of ZONES){if(x>=z.x0&&x<z.x1&&y>=z.y0&&y<z.y1){const c=ZDUST[z.id];return c?.55+.45*Math.min(1.2,c[1]):.6}}return .6}
function dbHeat(x,y){if(FUT())return 0;let h=0;const S_=(sx,sy,R,k)=>{const d=hyp(x-sx,y-sy);if(d<R){const v=(1-d/R);h=max(h,v*v*k)}};
 try{S_(F.x,F.y,300,1);S_(POS.tapPad.x,POS.tapPad.y+60,170,.7);S_(POS.pit.x,POS.pit.y,200,.85);S_(POS.slagp.x,POS.slagp.y,140,.6);
  if(B_('lf'))S_(POS.lf.x,POS.lf.y,170,.7);if(B_('strang'))S_(1470,800,210,.6);if(B_('vv'))S_(POS.gjv.x,POS.gjv.y,230,.85);if(!rjClosed())S_(POS.rjF.x,POS.rjF.y,300,.9)}catch(e){}return min(1,h)}
function dbWater(x,y){if(FUT())return 0;let w=0;try{if(B_('tc')&&x>=2916&&x<3140&&y>=316&&y<940)w=.8;for(const q of PUD){const d=hyp(x-q.x,y-q.y),R=q.r+110;if(d<R)w=max(w,(1-d/R)*1.1)}
  if(B_('strang'))w=max(w,.7*max(0,1-hyp(x-1500,y-900)/240))}catch(e){}return min(1,w)}
function dbSample(o){const pts=[[.5,.5],[.15,.2],[.85,.2],[.15,.8],[.85,.8]],d=[0,0,0,0];let n=0;
 for(const[u,v]of pts){const c=gcell(o.wx+(u-.5)*o.w,o.wy+(v-.5)*o.h);if(c<0)continue;for(let k=0;k<4;k++)d[k]+=DU[k][c];n++}
 const tot=d[0]+d[1]+d[2]+d[3];o.D=n?min(1,tot/n*o.dv):0;
 /* dust colour = mix of the kinds */let r=0,g=0,b=0;if(tot>0){for(let k=0;k<4;k++){r+=DB_DC[k][0]*d[k];g+=DB_DC[k][1]*d[k];b+=DB_DC[k][2]*d[k]}r/=tot;g/=tot;b/=tot}else{[r,g,b]=DB_DC[0]}
 o.dc=[r|0,g|0,b|0];o.soot=tot>0?d[1]/tot:0;
 o.A=FUT()?.05*o.av:min(1,(.3+.7*dirt())*dbZoneRate(o.wx,o.wy)*o.av);
 o.H=dbHeat(o.wx,o.wy);o.Wt=dbWater(o.wx,o.wy);
 if(o.H>0){/* side towards the heat */let bx=F.x,by=F.y,bd=1e9;for(const[sx,sy]of[[F.x,F.y],[POS.pit.x,POS.pit.y],[POS.lf.x,POS.lf.y],[1470,800],[POS.gjv.x,POS.gjv.y],[POS.rjF.x,POS.rjF.y],[POS.slagp.x,POS.slagp.y]]){const dd=hyp(o.wx-sx,o.wy-sy);if(dd<bd){bd=dd;bx=sx;by=sy}}
  const dx=bx-o.wx,dy=by-o.wy;o.hs=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0)}
 const q=Math.round(o.D*7),qa=Math.round(o.A*6),qh=Math.round(o.H*4),qw=Math.round(o.Wt*3),dk=o.soot>.5?1:o.dc[0]>o.dc[2]*1.5?2:0;
 const L=q+'.'+qa+'.'+qh+'.'+qw+'.'+dk+'.'+(o.hs|0);o.empty=!q&&!qa&&!qh&&!qw;return L}
/* ---------- bake one object's overlay ---------- */
const cs=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${Math.max(0,Math.min(1,a)).toFixed(3)})`;
/* scratch canvases sized exactly to the bake (drawImage snapshots the whole source canvas: one big shared scratch cost ~1 ms a use) */
function dbScratch(w,h){w=Math.ceil(w);h=Math.ceil(h);const k=w+'x'+h;let s=DB.scs.get(k);if(!s){if(DB.scs.size>24)DB.scs.clear();s=document.createElement('canvas');s.width=w;s.height=h;s.x=s.getContext('2d',DB.cxo);DB.scs.set(k,s)}
 DB.sc=s;const x=s.x;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w,h);return x}
/* a texture (alpha mask) tinted with a colour, optionally faded by a vertical alpha ramp, composited into b */
/* draw into a scratch canvas covering only the region rg=[x0,y0,x1,y1] (box units; default the whole box), break it up with a texture
   (destination-in keeps texture-shaped bits, destination-out punches holes), composite into b at alpha a */
function dbMask(b,o,fn,tex,sc,R,a,mode,ta,rg){const W=o.w,H=o.h,s=o.s,x0=rg?Math.max(0,rg[0]):0,y0=rg?Math.max(0,rg[1]):0,x1=rg?Math.min(W,rg[2]):W,y1=rg?Math.min(H,rg[3]):H;
 if(x1-x0<.5||y1-y0<.5||a<=.004)return;const px=Math.floor(x0*s),py=Math.floor(y0*s),x=dbScratch(Math.ceil(x1*s)-px,Math.ceil(y1*s)-py);x.setTransform(s,0,0,s,-px,-py);fn(x);
 x.globalCompositeOperation=mode||'destination-in';x.globalAlpha=ta==null?1:ta;const k=s*sc,ox=(R()*160)|0,oy=(R()*160)|0;x.setTransform(k,0,0,k,-ox*k-px,-oy*k-py);x.fillStyle=x.createPattern(tex,'repeat');x.fillRect(ox+x0/sc-1,oy+y0/sc-1,(x1-x0)/sc+3,(y1-y0)/sc+3);
 b.save();b.setTransform(1,0,0,1,0,0);b.globalAlpha=Math.max(0,Math.min(1,a));b.drawImage(DB.sc,px,py);b.restore()}
/* a texture tinted with a colour, optionally faded by a vertical ramp (fractions of H) */
function dbTint(b,o,tex,col,a,ramp,sc,R){const W=o.w,H=o.h,rg=ramp?[0,Math.max(0,ramp[0]*H),W,Math.min(H,ramp[1]*H)]:null;
 dbMask(b,o,x=>{if(ramp){const g=x.createLinearGradient(0,ramp[0]*H,0,ramp[1]*H);g.addColorStop(0,cs(col,1));g.addColorStop(1,cs(col,0));x.fillStyle=g}else x.fillStyle=cs(col,1);x.fillRect(0,0,W,H)},tex,sc||1,R,a,'destination-in',1,rg)}
const DB_RUST=[[150,72,30],[124,60,28],[172,94,42],[104,54,30],[140,84,44]];
function dbStreak(b,x,y0,len,wid,col,a,R){const n=6,pts=[];let xx=x;for(let i=0;i<=n;i++){pts.push([xx,y0+len*i/n]);xx+=(R()-.5)*wid*.5}
 const g=b.createLinearGradient(0,y0,0,y0+len);g.addColorStop(0,cs(col,a));g.addColorStop(.35,cs(col,a*.75));g.addColorStop(1,cs(col,0));b.fillStyle=g;
 b.beginPath();for(let i=0;i<=n;i++){const t=i/n,w=wid*(1-t*.75)/2;b[i?'lineTo':'moveTo'](pts[i][0]-w,pts[i][1])}for(let i=n;i>=0;i--){const t=i/n,w=wid*(1-t*.75)/2;b.lineTo(pts[i][0]+w,pts[i][1])}b.closePath();b.fill()}
function* dbBakeG(o){const W=o.w,H=o.h,s=o.s,cw=Math.ceil(W*s),ch=Math.ceil(H*s);
 const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const b=cv.getContext('2d',DB.cxo);const E0=o.empty,done=()=>{if(o.cv)DB.px-=o.cv.width*o.cv.height;o.cv=E0?null:cv;if(o.cv)DB.px+=cw*ch};
 if(E0){done();return}b.setTransform(s,0,0,s,0,0);
 const R=dbRng(o.seed),D=o.D,A=o.A,Hh=o.H,Wt=o.Wt,up=o.up,dc=o.dc,cl=o.cls,P=W+H,ar=W*H,dark=[dc[0]*.3+10,dc[1]*.3+9,dc[2]*.3+8],sm=(v,t,k)=>Math.max(0,Math.min(1,(v-t)*(k||4)));
 b.save();
 yield;
 /* faded, chalky paint on old painted machines */if(cl.paint&&A>.25){b.fillStyle=cs([120,116,108],.1*A);b.fillRect(0,0,W,H)}
 yield;
 /* overall mottle: uneven film of dirt */{const k=(.02+.09*D+.05*A)*(cl.lum>.4?.5:1);if(k>.04)dbTint(b,o,DB.NZ,dark,k,null,.5+R()*.6,R)}
 yield;
 /* heat tint from the hot side: blue/grey burnt edge, purple, brown, straw */
 if(Hh>.05){const hs=o.hs|0,dep=Math.min(hs%2?W:H,14+46*Hh),a=.16+.4*Hh;
  dbMask(b,o,x=>{const g=hs===0?x.createLinearGradient(0,0,0,dep):hs===2?x.createLinearGradient(0,H,0,H-dep):hs===1?x.createLinearGradient(W,0,W-dep,0):x.createLinearGradient(0,0,dep,0);
   g.addColorStop(0,cs([54,62,96],1));g.addColorStop(.22,cs([92,62,98],.85));g.addColorStop(.48,cs([126,82,48],.65));g.addColorStop(.75,cs([196,164,92],.4));g.addColorStop(1,cs([196,164,92],0));x.fillStyle=g;x.fillRect(0,0,W,H)},DB.NZ,.5+R()*.4,R,a);
  if(Hh>.45)dbMask(b,o,x=>{const g=hs===0?x.createLinearGradient(0,0,0,dep*.6):hs===2?x.createLinearGradient(0,H,0,H-dep*.6):hs===1?x.createLinearGradient(W,0,W-dep*.6,0):x.createLinearGradient(0,0,dep*.6,0);
   g.addColorStop(0,'rgba(20,17,15,1)');g.addColorStop(1,'rgba(20,17,15,0)');x.fillStyle=g;x.fillRect(0,0,W,H)},DB.NZ,.35,R,.5*(Hh-.3))}
 yield;
 /* grime towards the bottom with a ragged upper edge (splash, boots, oily dust) */
 if(up){const t0=.42+R()*.22,k=.22*A+.48*D;if(k>.04){
  dbMask(b,o,x=>{const g=x.createLinearGradient(0,H*t0,0,H);g.addColorStop(0,cs(dark,0));g.addColorStop(.55,cs(dark,k*.7));g.addColorStop(1,cs(dark,k*1.25));x.fillStyle=g;x.fillRect(0,H*t0,W,H)},DB.NZ,.5,R,1,'destination-in',1,[0,H*t0,W,H]);
  const g=b.createLinearGradient(0,H*.82,0,H);g.addColorStop(0,cs(dark,0));g.addColorStop(1,cs(dark,k*.7));b.fillStyle=g;b.fillRect(0,H*.82,W,H*.18)}}
 yield;
 /* mineral tide lines and damp near cooling water */
 if(Wt>.05){const n=2+Math.floor(R()*3);for(let i=0;i<n;i++){const th=R()*.7;if(Wt<th)continue;const y=H*(.5+R()*.42),k=sm(Wt,th,3);
   b.fillStyle=cs([34,44,52],.16*k);b.beginPath();b.moveTo(0,y);for(let xx=0;xx<=W;xx+=3)b.lineTo(xx,y+Math.sin(xx*.35+i*2)*1.2+(R()-.5)*.8);b.lineTo(W,H);b.lineTo(0,H);b.closePath();b.fill();
   b.strokeStyle=cs([214,218,206],.3*k);b.lineWidth=.6;b.beginPath();b.moveTo(0,y);for(let xx=0;xx<=W;xx+=3)b.lineTo(xx,y+Math.sin(xx*.35+i*2)*1.2);b.stroke()}
  const m=Math.floor(R()*3);for(let i=0;i<m;i++){const th=R()*.8;if(Wt>th&&up)dbStreak(b,R()*W,H*R()*.3,H*(.3+R()*.5),1+R()*1.5,[220,224,214],.22*sm(Wt,th),R)}}
 yield;
 /* oil: hydraulic weeps from a fitting, running down into a dark stain */
 {const pOil=cl.yel?.75:o.mill?.7:cl.paint?.45:.3,n=R()<pOil?1+(R()<.35?1:0):0;for(let i=0;i<n;i++){const th=.15+R()*.6,x=W*(.1+R()*.8),y=H*(.15+R()*.45),len=(H-y)*(.6+R()*.4),wd=.9+R()*1.6;
   if(!up||A<th)continue;const k=sm(A,th,3);b.fillStyle=cs([24,20,17],.55*k);b.beginPath();b.arc(x,y,wd*.8,0,TAU);b.fill();dbStreak(b,x,y,len,wd*1.3,[22,19,16],.6*k,R);
   if(y+len>H*.9){b.fillStyle=cs([18,16,14],.5*k);b.beginPath();b.ellipse(x+(R()-.5)*2,H,wd*2.5+R()*4,wd*1.6+R()*2.5,0,0,TAU);b.fill()}
   b.strokeStyle=cs([255,255,255],.12*k);b.lineWidth=.4;b.beginPath();b.moveTo(x-wd*.2,y+1);b.lineTo(x-wd*.15,y+len*.6);b.stroke()}}
 yield;
 /* rust: blooms at bolts, corners and seams, streaks running down */
 {const ins=2.2+R()*1.5,src=[];if(W>16){src.push([ins,ins,.25],[W-ins,ins,.3]);if(H>26)src.push([ins,H-ins,.55],[W-ins,H-ins,.6])}
  const nSeam=Math.floor(W/16*(.5+R()));for(let i=0;i<nSeam;i++)src.push([W*(.12+R()*.76),R()<.6?R()*1.5:H*(.2+R()*.4),.2+R()*.65]);
  for(const[x,y,t0]of src){const th=Math.min(.95,t0*.8+R()*.45),bolt=R()<.5;if(A<th)continue;const k=sm(A,th,3),col=DB_RUST[Math.floor(R()*DB_RUST.length)];
   const g=b.createRadialGradient(x,y,0,x,y,2.2+R()*2.5*k);g.addColorStop(0,cs(col,.65*k));g.addColorStop(1,cs(col,0));b.fillStyle=g;b.beginPath();b.arc(x,y,5,0,TAU);b.fill();
   if(bolt){b.fillStyle=cs([30,24,20],.55*k);b.beginPath();b.arc(x,y,.75,0,TAU);b.fill()}
   if(up&&y<H*.8){const len=Math.min(H-y,(H*(.25+R()*.55))*(.5+A*.6));dbStreak(b,x+(R()-.5),y+.8,len,1.4+R()*2.8*k,col,.62*k+.2,R);if(R()<.5)dbStreak(b,x+(R()-.5)*1.5,y+.8,len*.6,.6,col.map(v=>v*.75),.4*k,R)}}}
 yield;
 /* paint chips and worn edges: corner-biased clusters (edge-wear mask) */
 {const nc=Math.round(P/10*(.5+R())),metal=cl.paint?[118,121,124]:[112,62,34];
  for(let c=0;c<nc;c++){const th=.12+R()*.85,e=R(),u=R(),tt=R()<.65?(R()<.5?u*u*.32:1-u*u*.32):R(),m=1+Math.floor(R()*4);
   const side=e<.27?0:e<.62?2:e<.81?1:3;/* 0 top, 1 right, 2 bottom (kicked, scraped), 3 left */
   if(A*(cl.paint?1.15:.8)<th)continue;const k=sm(A*(cl.paint?1.15:.8),th,4);
   let bx=side===0||side===2?tt*W:side===1?W:0,by=side===1||side===3?tt*H:side===2?H:0;
   for(let j=0;j<m;j++){const sz=(.7+R()*2.1)*(.6+k*.7),ix=bx+(R()-.5)*5+(side===3?R()*1.6:side===1?-R()*1.6:0),iy=by+(R()-.5)*(side%2?5:1)+(side===0?R()*1.6:side===2?-R()*1.6:0);
    b.beginPath();const nv=5+Math.floor(R()*3);for(let v=0;v<nv;v++){const a=v/nv*TAU+R()*.5,rr=sz*(.45+R()*.6);b[v?'lineTo':'moveTo'](ix+Math.cos(a)*rr*1.3,iy+Math.sin(a)*rr*.85)}b.closePath();
    b.fillStyle=cs([0,0,0],.3*k);b.save();b.translate(.35,.45);b.fill();b.restore();b.fillStyle=cs(metal,Math.min(1,1.05*k));b.fill();
    if(cl.paint&&sz>1.2&&R()<.6){b.fillStyle=cs(DB_RUST[0],.6*k);b.beginPath();b.arc(ix,iy,sz*.35,0,TAU);b.fill()}}}}
 yield;
 /* worn edges: bare steel polished bright by knocks and hands, in broken runs, corner-biased */
 {const lc=cl.paint?[150,152,150]:[132,134,136],n=Math.round(P/18*(.4+R()));b.lineCap='round';for(let i=0;i<n;i++){const th=.15+R()*.8;if(A<th)continue;const k=sm(A,th,3),side=R()<.3?0:R()<.5?2:R()<.5?1:3,u=R(),t=R()<.6?(R()<.5?u*u*.3:1-u*u*.3):R(),l=(2+R()*9)*(.6+k*.6),ins=.6+R()*.6;
   b.strokeStyle=cs(lc,.45*k+.1);b.lineWidth=.5+R()*.6;b.beginPath();if(side%2===0){const y=side?H-ins:ins,x0=Math.max(0,t*W-l/2);b.moveTo(x0,y);b.lineTo(Math.min(W,x0+l),y+(R()-.5)*.5)}else{const x=side===1?W-ins:ins,y0=Math.max(0,t*H-l/2);b.moveTo(x,y0);b.lineTo(x+(R()-.5)*.5,Math.min(H,y0+l))}b.stroke()}b.lineCap='butt'}
 yield;
 /* scratches: bright metal lines with a dark lip, mostly near-horizontal, low on the box */
 {const n=Math.round(ar/700*(.3+R()));for(let i=0;i<n;i++){const th=.2+R()*.8;if(A<th)continue;const k=sm(A,th,3),x=R()*W,y=H*(.35+R()*.6),l=3+R()*Math.min(16,W*.4),a=(R()-.5)*.7;
  b.lineWidth=.45;b.strokeStyle=cs([196,198,196],.35*k);b.beginPath();b.moveTo(x,y);b.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);b.stroke();
  b.strokeStyle=cs([0,0,0],.22*k);b.beginPath();b.moveTo(x,y+.5);b.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l+.5);b.stroke()}}
 yield;
 /* soot smudges rising from the top where the dust is soot or the box is hot */
 {const sk=o.soot*D+.5*Hh;if(sk>.08){const n=1+Math.floor(R()*2);for(let i=0;i<n;i++){const x=W*(.15+R()*.7),rr=Math.max(4,W*(.12+R()*.2)),g=b.createRadialGradient(x,0,0,x,0,rr*1.6);
   g.addColorStop(0,cs([16,14,13],.62*Math.min(1,sk)));g.addColorStop(1,cs([16,14,13],0));b.fillStyle=g;b.save();b.scale(1,1.4);b.beginPath();b.arc(x,0,rr*1.6,0,TAU);b.fill();b.restore()}}}
 yield;
 /* furnace mouths: soot blown up over the shell above the opening, and a crust of slag and skull around it */
 if(o.p&&o.p.mouth){const k=o.ls,[mx,my,mr]=o.p.mouth.map(v=>v*k),sa=.35+.5*Math.max(A,D);
  dbMask(b,o,x=>{const g=x.createRadialGradient(mx,my-mr*.4,mr*.6,mx,my-mr*.4,mr*2.6);g.addColorStop(0,'rgba(14,12,11,1)');g.addColorStop(1,'rgba(14,12,11,0)');x.fillStyle=g;x.fillRect(0,0,W,H)},DB.NZ,.45,R,sa);
  dbCrust(b,mx,my,mr*1.08,mr*.32,A,R,1)}
 /* torpedo: slag and iron spilled over the mouth, frozen in runs down the shell */
 if(o.kind==='e'){const n=3+Math.floor(R()*5);for(let i=0;i<n;i++){const th=R()*.8;if(A<th*.9)continue;const k=sm(A,th*.9,3),a=(R()-.5)*2.6,x0=W/2+Math.sin(a)*15,y0=H*.225+Math.abs(Math.cos(a))*6,
   col=R()<.6?[92,86,80]:[70,52,44];dbStreak(b,x0,y0,(H-y0)*(.3+R()*.6),2+R()*3,col,.75*k,R);b.fillStyle=cs(col,.8*k);b.beginPath();b.ellipse(x0,y0,2+R()*3,1.5+R()*1.5,R(),0,TAU);b.fill();
   b.fillStyle=cs([150,144,136],.35*k);b.beginPath();b.ellipse(x0-.6,y0-.5,1.2,.6,0,0,TAU);b.fill()}}
 yield;
 /* dust: specks fading downwards over the face, and a settled band on the top edge with a ragged lower edge */
 if(D>.04){dbTint(b,o,DB.SP,dc,.28+.72*D,up?[-.1,.75+.25*D]:null,.5+R()*.35,R);
  if(up){const bh=Math.min(H*.32,.7+D*Math.min(6,H*.18))*(.5+o.dv*.6),nk=4+Math.floor(R()*4),kv=[];for(let i=0;i<=nk;i++)kv.push(R());const c1=R()<.4,c2=R()<.4,jit=[];for(let i=0;i<64;i++)jit.push(R());
   dbMask(b,o,x=>{x.fillStyle=cs(dc,1);
    /* thickness wanders along the edge (smooth 1-D noise), with bare gaps where it slid off */
    x.beginPath();x.moveTo(0,0);let q=0;for(let xx=0;xx<=W;xx+=1){const f=xx/W*nk,i=Math.floor(f),u=f-i,v=kv[i]*(1-u*u*(3-2*u))+kv[Math.min(nk,i+1)]*u*u*(3-2*u),h=bh*Math.max(0,(v-.18)*1.5);x.lineTo(xx,h+(h>0?(jit[q++&63]-.5)*.6:0))}x.lineTo(W,0);x.closePath();x.fill();
    for(let xx=0;xx<W;xx+=2+jit[q++&63]*4){const v=kv[Math.floor(xx/W*nk)];if(v<.35)continue;x.beginPath();x.ellipse(xx,bh*v,1+jit[q++&63]*2,bh*v*(.3+jit[q++&63]*.8),0,0,TAU);x.fill()}
    /* drifts piled in the corners */if(c1){x.beginPath();x.ellipse(0,0,W*.035+D*2.5,bh*1.5,0,0,TAU);x.fill()}if(c2){x.beginPath();x.ellipse(W,0,W*.035+D*2.5,bh*1.5,0,0,TAU);x.fill()}},
    DB.SP,.45,R,Math.min(1,.4+.7*D),'destination-out',.5,[0,0,W,bh*2.6+2]);
   /* the lit lip of the dust layer */b.fillStyle=cs([Math.min(255,dc[0]+40),Math.min(255,dc[1]+40),Math.min(255,dc[2]+38)],.25*D);b.fillRect(0,0,W,Math.min(.8,bh*.4))}}
 b.restore();/* the box's shape, once (cheaper than clipping every layer) */b.globalCompositeOperation='destination-in';b.fillStyle='#000';if(o.kind==='e'){b.beginPath();b.ellipse(W/2,H/2,W/2,H/2,0,0,TAU)}else if(o.p&&o.p.circ){const k=o.ls;b.beginPath();for(const c of o.p.circ){b.moveTo(c[0]*k+c[2]*k,c[1]*k);b.arc(c[0]*k,c[1]*k,c[2]*k,0,TAU)}}else rrPath(b,W,H,o.r);b.fill();
 if(o.p&&o.p.clear){const k=o.ls;b.globalCompositeOperation='destination-out';for(const c of o.p.clear){b.beginPath();b.ellipse(c[0]*k,c[1]*k,c[2]*k,(c[3]||c[2])*k,0,0,TAU);b.fill()}}
 if(o.kind==='e'){/* keep the torpedo's mouth clear */b.globalCompositeOperation='destination-out';b.beginPath();b.ellipse(W/2,H*.225,14,7,0,0,TAU);b.fill()}b.globalCompositeOperation='source-over';done()}
function dbBake(o){const g=dbBakeG(o);while(!g.next().done);}
/* uneven arcs of frozen slag/skull around a circle (x,y,r), growing inwards by up to tk */
function dbCrust(b,x0,y0,r,tk,A,R,sq){const sm=(v,t)=>Math.max(0,Math.min(1,(v-t)*3)),segs=2+Math.floor(R()*3);for(let i=0;i<segs;i++){const th=R()*.7;if(A<th)continue;const k=sm(A,th),a0=R()*TAU,len=(.6+R()*1.6)*(.4+A),N=Math.max(8,Math.round(len*24)),t2=tk*(.5+R()*.6)*(.6+k*.7),
  col=R()<.7?[86,80,74]:[70,56,48],kv=[];for(let n=0;n<=N;n++)kv.push(.55+R()*.45);const P=[];
  for(let n=0;n<=N;n++){const a=a0+len*n/N,ro=r*(1+(R()-.5)*.03);P.push([x0+Math.cos(a)*ro,y0+Math.sin(a)*ro*(sq||1)])}
  for(let n=N;n>=0;n--){const t=n/N,a=a0+len*t,ri=r-t2*Math.sin(PI*t)*kv[n];P.push([x0+Math.cos(a)*ri,y0+Math.sin(a)*ri*(sq||1)])}
  b.fillStyle=cs([0,0,0],.3*k);b.beginPath();P.forEach((p,q)=>b[q?'lineTo':'moveTo'](p[0]+.5,p[1]+.6));b.fill();b.fillStyle=cs(col,.92*k);b.beginPath();P.forEach((p,q)=>b[q?'lineTo':'moveTo'](p[0],p[1]));b.fill();
  for(let n=0;n<N*2;n++){const t=R(),a=a0+len*t,rr=r-t2*Math.sin(PI*t)*R(),c=R()<.5?[124,118,110]:[44,38,34];b.fillStyle=cs(c,.6*k);b.fillRect(x0+Math.cos(a)*rr-.4,y0+Math.sin(a)*rr*(sq||1)-.4,.5+R()*.8,.5+R()*.8)}}}
/* ---------- round tops seen from above (silos, tanks, furnace roofs, stack caps): p.hole clear centre, p.soot [[angle,radius]] sooty
   openings, p.slag [angles] slag build-up at the rim (door, tap hole), p.clear [[x,y,r]] spots kept clean (electrodes), p.lime light dust ---------- */
function* dbBakeC(o){const W=o.w,s=o.s,r=W/2,cw=Math.ceil(W*s);const cv=document.createElement('canvas');cv.width=cw;cv.height=cw;const b=cv.getContext('2d',DB.cxo);b.setTransform(s,0,0,s,s*r,s*r);
 const p=o.p||{},R=dbRng(o.seed),A=o.A,D=o.D,dc=p.lime?[196,190,176]:o.dc,dark=[dc[0]*.3+10,dc[1]*.3+9,dc[2]*.3+8],sm=(v,t,k)=>Math.max(0,Math.min(1,(v-t)*(k||4))),disc=x=>{x.translate(r,r);x.beginPath();x.arc(0,0,r,0,TAU)};
 dbMask(b,o,x=>{disc(x);x.fillStyle=cs(dark,1);x.fill()},DB.NZ,.45+R()*.3,R,.08+.14*A+.1*D);
 yield;
 for(const[a,rr]of p.soot||[]){const x0=Math.cos(a)*rr*r,y0=Math.sin(a)*rr*r,rad=r*(.28+R()*.14);
  dbMask(b,o,x=>{x.translate(r,r);const g=x.createRadialGradient(x0,y0,rad*.2,x0,y0,rad);g.addColorStop(0,'rgba(14,12,11,1)');g.addColorStop(1,'rgba(14,12,11,0)');x.fillStyle=g;x.beginPath();x.arc(x0,y0,rad,0,TAU);x.fill()},DB.NZ,.4,R,.35+.5*Math.max(A,D))}
 yield;
 for(const a of p.slag||[]){const k=Math.min(1,.4+A);for(let i=0;i<14;i++){const aa=a+(R()-.5)*.8,rr=r*(.84+R()*.14),sz=r*(.02+R()*.045)*(.6+k*.6),x=Math.cos(aa)*rr,y=Math.sin(aa)*rr;
   b.fillStyle=cs([0,0,0],.3*k);b.beginPath();b.ellipse(x+.5,y+.6,sz*1.3,sz,aa,0,TAU);b.fill();b.fillStyle=cs(R()<.7?[88,82,76]:[64,50,42],.9*k);b.beginPath();b.ellipse(x,y,sz*1.3,sz,aa,0,TAU);b.fill()}
  dbCrust(b,0,0,r*.97,r*.12,Math.min(1,A+.2),R)}
 yield;
 {const n=8+Math.floor(R()*8);for(let i=0;i<n;i++){const th=R()*.9;if(A<th)continue;const k=sm(A,th,3),a=i/n*TAU+R()*.2,x=Math.cos(a)*r*.93,y=Math.sin(a)*r*.93,col=DB_RUST[Math.floor(R()*DB_RUST.length)];
  const g=b.createRadialGradient(x,y,0,x,y,1.8+2.6*k);g.addColorStop(0,cs(col,.75*k));g.addColorStop(1,cs(col,0));b.fillStyle=g;b.beginPath();b.arc(x,y,5,0,TAU);b.fill()}}
 yield;
 if(D>.04||p.lime){const dd=Math.max(D,p.lime?.35:0);dbMask(b,o,x=>{disc(x);x.fillStyle=cs(dc,1);x.fill()},DB.SP,.5,R,.25+.7*dd);
  dbMask(b,o,x=>{x.translate(r,r);x.fillStyle=cs(dc,1);x.beginPath();x.arc(0,0,r,0,TAU);x.arc(0,0,r*(.9-.1*dd),0,TAU,true);x.fill()},DB.NZ,.35,R,.35+.6*dd)}
 b.setTransform(s,0,0,s,s*r,s*r);b.globalAlpha=1;b.fillStyle='#000';b.globalCompositeOperation='destination-in';b.beginPath();b.arc(0,0,r,0,TAU);b.fill();b.globalCompositeOperation='destination-out';
 if(p.hole){b.beginPath();b.arc(0,0,r*p.hole,0,TAU);b.fill()}for(const c of p.clear||[]){b.beginPath();b.arc(c[0]*o.ls,c[1]*o.ls,c[2]*o.ls,0,TAU);b.fill()}
 if(o.cv)DB.px-=o.cv.width*o.cv.height;o.cv=cv;DB.px+=cw*cw}
/* ---------- conveyor frames (belt-local, x along the belt): grease at every idler station, spillage and rust along both rails;
   the moving belt itself stays clean (a static mark on a running belt would look painted on) ---------- */
function* dbBakeK(o){const W=o.w,H=o.h,s=o.s,cw=Math.ceil(W*s),ch=Math.ceil(H*s);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const b=cv.getContext('2d',DB.cxo);b.setTransform(s,0,0,s,0,0);
 const R=dbRng(o.seed),A=o.A,D=Math.max(o.D,.15),dc=o.dc,rail=x=>{x.fillRect(0,0,W,4.2);x.fillRect(0,H-4.2,W,4.2)};
 dbMask(b,o,x=>{x.fillStyle=cs([112,60,32],1);rail(x)},DB.NZ,.35,R,.25+.45*A);
 yield;
 for(let xx=4+R()*10;xx<W-3;xx+=14+R()*16){if(R()>.35+A*.6)continue;for(const y of[2.2,H-2.2]){if(R()<.35)continue;const rx=1.5+R()*3.5,k=.5+.5*A;
   b.fillStyle=cs([18,16,14],.65*k);b.beginPath();b.ellipse(xx,y,rx,1.3+R()*.9,0,0,TAU);b.fill();b.fillStyle=cs([255,255,255],.12*k);b.fillRect(xx-rx*.5,y-.6,rx*.6,.35)}}
 yield;
 dbMask(b,o,x=>{x.fillStyle=cs(dc,1);rail(x)},DB.SP,.4,R,.35+.6*D);
 b.globalCompositeOperation='destination-in';b.fillStyle='#000';rail(b);b.globalCompositeOperation='source-over';
 if(o.cv)DB.px-=o.cv.width*o.cv.height;o.cv=cv;DB.px+=cw*ch}
/* ---------- pipes: dust lying along the top in patches, grime underneath, rust at flanges and bends with a short run (drawn per frame, few strokes) ---------- */
function dbPipe(g,p,w,col){if(w<3||!p||p.length<2)return;const cl=dbCls(col);if(!cl)return;if(DB.ok===null&&!dbInit())return;if(!DB.ok)return;
 const dn=G.drawN|0;if(dn!==DB.dn){DB.dn=dn;dbFrame()}
 const key=p[0][0].toFixed(0)+','+p[0][1].toFixed(0)+','+p[p.length-1][0].toFixed(0)+','+p.length+','+w;let q=DB.pipes.get(key);
 if(!q){if(DB.pipes.size>500)DB.pipes.clear();const m=g.getTransform();if(!m||m.a==null)return;const mi=p[p.length>>1],wx=((m.a*mi[0]+m.c*mi[1]+m.e)/dpr-cssW/2-shx)/zoom+cam.x,wy=((m.b*mi[0]+m.d*mi[1]+m.f)/dpr-cssH/2-shy)/zoom+cam.y,
   sd=(drand('pipe'+key+'@'+Math.round(wx/8)+','+Math.round(wy/8))*4294967296)|0,R=dbRng(sd),dash=[];for(let i=0;i<6;i++)dash.push(2+R()*14,1+R()*9);
   q={wx,wy,w:w*2,h:w*2,seed:sd,dash,off:R()*40,av:Math.pow(R(),.85)*1.15+.3,dv:.55+R()*.9,nu:0};DB.pipes.set(key,q)}
 if(DB.f>=q.nu){q.nu=DB.f+90+(q.seed&31);dbSample(q)}if(q.D<.04&&q.A<.08)return;const R=dbRng(q.seed),D=q.D,A=q.A,dc=q.dc;
 const path=dy=>{g.beginPath();g.moveTo(p[0][0],p[0][1]+dy);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]+dy)};
 const lc=g.lineCap,lj=g.lineJoin;g.lineCap='round';g.lineJoin='round';
 if(D>.04){g.setLineDash(q.dash);g.lineDashOffset=q.off;path(-w*.3);g.strokeStyle=cs(dc,.3+.6*D);g.lineWidth=Math.max(.8,w*(.22+.18*D));g.stroke();g.setLineDash([])}
 path(w*.28);g.strokeStyle=cs([20,18,16],.12+.2*Math.max(A,D));g.lineWidth=Math.max(.8,w*.3);g.stroke();
 for(let i=0;i<p.length;i++){const th=R()*.9,[x,y]=p[i];if(A<th)continue;const k=Math.min(1,(A-th)*3),col=DB_RUST[Math.floor(R()*DB_RUST.length)];
  g.fillStyle=cs(col,.7*k);g.beginPath();g.arc(x,y,w*.5,0,TAU);g.fill();g.fillStyle=cs(col,.45*k);g.fillRect(x-w*.12,y,w*.24,w*(.8+1.6*A))}
 g.lineCap=lc;g.lineJoin=lj}
function rrPath(b,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));b.beginPath();b.moveTo(r,0);b.arcTo(w,0,w,h,r);b.arcTo(w,h,0,h,r);b.arcTo(0,h,0,0,r);b.arcTo(0,0,w,0,r);b.closePath()}
/* ---------- per frame ---------- */
function dbFrame(){DB.f++;DB.bt=0;DB.nb=0;/* a new mill (new seed): every object gets a new look */const sd=dirtSeed();if(sd!==DB.seed){DB.seed=sd;dirtReset()}if(++DB.prune>=90){DB.prune=0;const f=DB.f;for(const[k,L]of DB.recs){for(let i=L.length-1;i>=0;i--){const o=L[i],age=f-o.f;if(age>(o.cv?2400:40)){if(o.cv)DB.px-=o.cv.width*o.cv.height;L.splice(i,1)}}if(!L.length)DB.recs.delete(k)}
  if(DB.px>DB.PXMAX){const all=[];for(const L of DB.recs.values())for(const o of L)if(o.cv)all.push(o);all.sort((a,b)=>a.f-b.f);for(const o of all){if(DB.px<=DB.PXMAX*.8)break;DB.px-=o.cv.width*o.cv.height;o.cv=null;o.lvl=null}}}}
function dirtBox(g,x,y,w,h,r,fill){if(!DIRT_W||!DB.on)return;const t0=performance.now();try{dbBox(g,x,y,w,h,r,fill)}catch(e){}DB.ms+=performance.now()-t0}
function dbBox(g,x,y,w,h,r,fill){const cl=dbCls(fill);if(cl)dbObj(g,x,y,w,h,r,cl,'b')}
/* one object: find its record (same kind and size, nearest to where it was last frame), keep its amounts fresh, bake, draw */
function dbObj(g,x,y,w,h,r,cl,kind,p){if(DB.ok===null&&!dbInit())return;if(!DB.ok)return;
 const dn=G.drawN|0;if(dn!==DB.dn){DB.dn=dn;dbFrame()}
 const m=g.getTransform&&g.getTransform();if(!m||m.a==null)return;const ls=Math.hypot(m.a,m.b)/(dpr*zoom),ww=w*ls,wh=h*ls;if(ww<10||wh<8||ww*wh>260000)return;
 const cx=x+w/2,cy=y+h/2;let wx=((m.a*cx+m.c*cy+m.e)/dpr-cssW/2-shx)/zoom+cam.x,wy=((m.b*cx+m.d*cy+m.f)/dpr-cssH/2-shy)/zoom+cam.y;
 /* (19.12, Ørjan: "the converter loses its dirt when it tips") a machine that tips, swings or turns keeps ITS dirt: the record is
    no longer keyed by the current orientation (that made a new, unbaked record the moment something turned past ~11°), the
    orientation is fixed when the record is made; p.at = a fixed world anchor for parts that move far (a tilting converter, a
    swung-out roof), and such a record may be drawn more than once a frame (roof + shell ring). */
 const at=p&&p.at;if(at){wx=at[0];wy=at[1]}
 const up=kind==='L'||kind==='C'||kind==='K'||(p&&p.up)||Math.abs(m.b)<.2*Math.abs(m.a)&&m.a>0&&m.d>0;
 const sk0=kind+cl.k+'|'+(p&&p.sz?p.sz:Math.round(ww*2)+'|'+Math.round(wh*2)+'|'+Math.round(r)),/* p.sz: a size that grows/shrinks (a lifted ladle) keeps one record */sk=sk0+(p&&p.sk||'');/* p.sk: a variant of the same object (same pattern: the seed comes from sk0) */
 let L=DB.recs.get(sk);if(!L){L=[];DB.recs.set(sk,L)}let o=null,bd=40;
 for(let i=0;i<L.length;i++){const q=L[i];if(q.f===DB.f&&!(at&&q.at))continue;const d=Math.abs(q.wx-wx)+Math.abs(q.wy-wy);if(d<bd){bd=d;o=q}}
 if(!o){if(L.length>24)return;const sd=drand(sk0+'@'+Math.round(wx/6)+','+Math.round(wy/6)),R=dbRng(sd*4294967296);
  o={kind,p:p||null,at:!!at,ls,mill:wx>1316&&wx<3140&&wy>316&&wy<1236,seed:(sd*4294967296)|0,wx,wy,sx:wx,sy:wy,f:0,seen:0,nu:0,lvl:null,cv:null,w:ww,h:wh,r:r*ls,up,cls:cl,
   dv:.55+R()*.9,av:Math.pow(R(),.85)*1.15+.3,s:Math.max(1,Math.min(2.5,Math.sqrt(90000/(ww*wh))))};L.push(o)}
 o.seen=o.f===DB.f?o.seen:o.f===DB.f-1?o.seen+1:1;o.f=DB.f;o.wx=wx;o.wy=wy;DB.n++;
 if(o.seen<3)return;/* objects whose size flickers (bars, tweens) never settle: never baked */
 if(DB.f>=o.nu||Math.abs(o.sx-wx)+Math.abs(o.sy-wy)>24){o.sx=wx;o.sy=wy;o.nu=DB.f+45+(o.seed&31);const L2=dbSample(o);if(L2!==o.lvlW)o.lvlW=L2}
 if(o.lvl!==o.lvlW&&!o.job){o.job=kind==='L'?dbBakeL(o):kind==='C'?dbBakeC(o):kind==='K'?dbBakeK(o):dbBakeG(o);o.jl=o.lvlW;DB.q.push(o)}
 if(DB.q.length&&DB.bt<DB.BUD)dbWork();
 if(o.cv)g.drawImage(o.cv,x,y,w,h)}
/* ---------- ladles (top view): skull of slag and steel on the lip, slag runs over the rim, heat-tinted and scaled shell, dust ----------
   A ladle is relined every few dozen heats; the skull on the lip and the runs grow with wear A (era × zone × own age). */
function* dbBakeL(o){const W=o.w,s=o.s,r=W/2,cw=Math.ceil(W*s);const cv=document.createElement('canvas');cv.width=cw;cv.height=cw;const b=cv.getContext('2d',DB.cxo);b.setTransform(s,0,0,s,s*r,s*r);
 const R=dbRng(o.seed),A=Math.max(.15,o.A),D=o.D,dc=o.dc,sm=(v,t,k)=>Math.max(0,Math.min(1,(v-t)*(k||4)));
 /* shell: heat tint bands and scale, broken up */
 dbMask(b,o,x=>{x.translate(r,r);const g=x.createRadialGradient(0,0,r*.84,0,0,r);g.addColorStop(0,cs([60,66,104],1));g.addColorStop(.35,cs([96,64,100],.9));g.addColorStop(.7,cs([130,86,50],.7));g.addColorStop(1,cs([186,156,92],.4));
  x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.arc(0,0,r*.84,0,TAU,true);x.fill()},DB.NZ,.4+R()*.3,R,.3+.35*A);
 yield;
 dbMask(b,o,x=>{x.translate(r,r);x.fillStyle=cs([112,60,32],1);x.beginPath();x.arc(0,0,r,0,TAU);x.arc(0,0,r*.85,0,TAU,true);x.fill()},DB.SP,.5,R,.25+.4*A);
 yield;
 /* runs of slag over the rim, cooled grey with a lighter crust */
 {const n=2+Math.floor(R()*6);for(let i=0;i<n;i++){const th=R()*.9;if(A<th)continue;const k=sm(A,th,3),a=R()*TAU,l=r*(.12+R()*.16),w=r*(.05+R()*.08),col=R()<.7?[98,92,86]:[74,58,48];
   b.save();b.rotate(a);b.fillStyle=cs([0,0,0],.3*k);b.beginPath();b.ellipse(r*.86+l/2+.6,.6,l/2+.5,w,0,0,TAU);b.fill();b.fillStyle=cs(col,.85*k);b.beginPath();b.ellipse(r*.86+l/2,0,l/2,w,0,0,TAU);b.fill();
   b.fillStyle=cs([150,144,136],.35*k);b.beginPath();b.ellipse(r*.86+l*.4,-w*.3,l*.3,w*.35,0,0,TAU);b.fill();b.restore()}}
 yield;
 /* skull on the lip: a crust of frozen slag and steel in uneven arcs, thick in the middle, tapering out, with a crumbly inner edge */
 {const segs=2+Math.floor(R()*3);for(let i=0;i<segs;i++){const th=R()*.7;if(A<th)continue;const k=sm(A,th,3),a0=R()*TAU,len=(.5+R()*1.5)*(.4+A),N=Math.max(8,Math.round(len*28)),tk=r*(.05+R()*.07)*(.6+k*.7),
   col=R()<.7?[86,80,74]:[70,56,48],kv=[];for(let n=0;n<=N;n++)kv.push(.55+R()*.45);const P=[];
   for(let n=0;n<=N;n++){const t=n/N,a=a0+len*t,ro=r*(.875+(R()-.5)*.015);P.push([Math.cos(a)*ro,Math.sin(a)*ro])}
   for(let n=N;n>=0;n--){const t=n/N,a=a0+len*t,ri=r*.86-tk*Math.sin(PI*t)*kv[n];P.push([Math.cos(a)*ri,Math.sin(a)*ri])}
   b.fillStyle=cs([0,0,0],.3*k);b.beginPath();P.forEach((p,q)=>b[q?'lineTo':'moveTo'](p[0]+.5,p[1]+.6));b.fill();
   b.fillStyle=cs(col,.92*k);b.beginPath();P.forEach((p,q)=>b[q?'lineTo':'moveTo'](p[0],p[1]));b.fill();
   /* crumbs and glints */for(let n=0;n<N*2;n++){const t=R(),a=a0+len*t,rr=r*.86-tk*Math.sin(PI*t)*R(),x=Math.cos(a)*rr,y=Math.sin(a)*rr,c=R()<.5?[120,114,106]:[44,38,34];
    b.fillStyle=cs(c,.6*k);b.fillRect(x-.4,y-.4,.5+R()*.8,.5+R()*.8)}}}
 yield;
 /* dust settled on the shell */if(D>.05)dbMask(b,o,x=>{x.translate(r,r);x.fillStyle=cs(dc,1);x.beginPath();x.arc(0,0,r,0,TAU);x.arc(0,0,r*.86,0,TAU,true);x.fill()},DB.SP,.45,R,.2+.6*D);
 b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='destination-in';b.fillStyle='#000';b.beginPath();b.arc(cw/2,cw/2,cw/2,0,TAU);b.fill();
 if(o.cv)DB.px-=o.cv.width*o.cv.height;o.cv=cv;DB.px+=cw*cw}
const DB_LAD={r:80,g:79,b:92,lum:.32,paint:false,k:'lad',yel:false},DB_TOR={r:93,g:99,b:108,lum:.38,paint:false,k:'tor',yel:false};
/* hooks on the sketch kit's heavy equipment (SK.box covers the rest) */
const DB_CL={};const dbCl=(k,col)=>DB_CL[k]||(DB_CL[k]=Object.assign({},dbCls(col)||{r:80,g:80,b:84,lum:.32,paint:false,yel:false},{k}));
const dbConvP=s=>s<-.62?.9*Math.sqrt(max(0,1-Math.pow((s+.62)/.38,2))):s<.2?.9:s<.92?lerp(.9,.46,(s-.2)/.72):.5;
const dbBfP=z=>z<40?54:z<80?lerp(54,64,(z-40)/40):z<250?lerp(64,44,(z-80)/170):z<275?lerp(44,30,(z-250)/25):26;
{const ok=g=>DIRT_W&&DIRT_ON&&DB.on&&g===ctx&&!FUT(),wrap=(O,n,f)=>{const f0=O[n];O[n]=function(...a){const r=f0.apply(this,a);if(ok(a[0])){const t0=performance.now();try{f(...a)}catch(e){}DB.ms+=performance.now()-t0}return r}};
 /* vertical cylinders (stacks, shafts, bins): capsule overlay – streaks run down, grime at the foot; the cap drawn next covers the top */
 wrap(SK2,'cyl',(g,x,y,r,z0,z1,c0)=>{if(r<7)return;const cl=dbCls(c0);if(!cl)return;const top=y-z1*OK-r,bot=y-z0*OK+r;dbObj(g,x-r,top,2*r,bot-top,r,cl,'b')});
 /* caps seen from above: dust on top; a dark cap is an open stack or hopper → soot ring round the rim */
 wrap(SK2,'cap',(g,x,y,r,c)=>{if(r<8)return;const cl=dbCls(c);if(!cl)return;const open=cl.lum<.26;dbObj(g,x-r,y-r,2*r,2*r,r,cl,'C',open?{hole:.55,soot:[[0,0]]}:null)});
 wrap(SK,'silo',(g,x,y,r,col)=>{if(r<12)return;const cl=dbCls(col);if(cl)dbObj(g,x-r,y-r,2*r,2*r,r,cl,'C',{hole:.13})});
 wrap(SK,'blowTank',(g,x,y,r)=>{if(r<10)return;dbObj(g,x-r,y-r,2*r,2*r,r,dbCl('blowt','#6a6f77'),'C',{clear:[[r*1.75,r*.25,r*.27]]})});
 /* arc furnace (roof on): soot round the fourth hole and the electrodes, slag at the door and tap side, lime/refractory dust; centre (electrodes, arc) kept clear */
 wrap(SK,'eaf',(g,cx,cy,R,t,rot,o)=>{o=o||{};if(o.open||R<40)return;const A_=Object.assign({tap:PI/2,door:-PI/2,h4:-PI/4,h5:PI/4},o.a||{}),ro=clamp(o.roofOff||0,0,1);
  const cl=dbCl('eaf'+(o.refr?'r':'')+A_.h4.toFixed(1)+A_.door.toFixed(1),o.refr?'#6b625c':'#5b636d'),pp={hole:.34,soot:[[A_.h4,.55],[A_.h5,.55],[0,.2]],slag:[A_.door,A_.tap],lime:!!o.refr,at:[cx,cy]};
  g.save();g.translate(cx,cy);g.rotate(rot||0);
  if(ro<=.02)dbObj(g,-R,-R,2*R,2*R,R,cl,'C',pp);
  else{/* roof swung out for charging: the roof's dirt goes with the roof, the shell ring keeps its own */
   g.save();g.beginPath();g.arc(0,0,R,0,TAU);g.arc(0,0,R*.84,0,TAU,true);g.clip();dbObj(g,-R,-R,2*R,2*R,R,cl,'C',pp);g.restore();
   g.save();g.translate(-R*1.25*ro,-R*.35*ro);g.beginPath();g.arc(0,0,R*.84,0,TAU);g.clip();dbObj(g,-R,-R,2*R,2*R,R,cl,'C',pp);g.restore()}
  g.restore()});
 /* open hearth: soot round the stack */
 wrap(SK,'smFurnace',(g,cx,cy)=>{dbObj(g,cx+132.6-16,cy-149-16,32,32,16,dbCl('smstk','#3c3f45'),'C',{hole:.6,soot:[[0,0]]})});
 /* converter upright: the pear's outline as a union of slices, soot above the mouth, skull round it, the mouth itself clear */
 wrap(SK2,'converter',(g,cx,cy,R,t,o)=>{o=o||{};const tl=o.tilt||0,z0=R*1.15,C=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let s=-1;s<=1.05;s+=.08){const r=dbConvP(s)*R*(s>-.08&&s<.14?1.07:1),y=cy-(z0+s*R)*OK;if(r<1)continue;C.push([cx,y,r]);x0=min(x0,cx-r);x1=max(x1,cx+r);y0=min(y0,y-r);y1=max(y1,y+r)}
  const my=cy-(z0+1.05*R)*OK,rm=R*.44;const pp={circ:C.map(c=>[c[0]-x0,c[1]-y0,c[2]]),clear:[[cx-x0,my-y0,rm*1.02,rm]],mouth:[cx-x0,my-y0,rm*1.12],up:1,at:[cx,cy]},cl=dbCl(o.ld?'ld':'bess',o.ld?'#5d636c':'#5f5048');
  if(Math.abs(tl)<=.04){dbObj(g,x0,y0,x1-x0,y1-y0,0,cl,'b',pp);return}
  /* tilted (SK2.convPt: the axis turns round the trunnions and is foreshortened by OK upright): the upright dirt, turned to the
     axis's screen angle and stretched along it to the axis's screen length */
  const py=cy-z0*OK,ax=Math.sin(tl),ay=Math.cos(tl)*OK,ph=Math.atan2(ax,ay),k=Math.hypot(ax,ay)/OK;
  /* a variant without the skull round the mouth (the mouth is drawn foreshortened when tipped and the ring would not fit it),
     clipped to the real tipped outline so nothing hangs outside the shell */
  g.save();g.beginPath();for(let s=-1;s<=1.05;s+=.08){const r=dbConvP(s)*R*(s>-.08&&s<.14?1.07:1);if(r<1)continue;const q=SK2.convPt(cx,cy,R,tl,s);g.moveTo(q[0]+r,q[1]);g.arc(q[0],q[1],r,0,TAU)}g.clip();
  g.translate(cx,py);g.rotate(ph);g.scale(1,k);g.translate(-cx,-py);dbObj(g,x0,y0,x1-x0,y1-y0,0,cl,'b',{circ:pp.circ,clear:pp.clear,up:1,at:[cx,cy],sk:'T'});g.restore()});
 /* blast furnace shaft and top */
 wrap(SK2,'blastFurnace',(g,cx,cy)=>{const C=[];for(let z=0;z<=300;z+=12)C.push([cx,cy-z*OK,dbBfP(z)]);const x0=cx-64,y0=cy-300*OK-30,y1=cy+56;
  dbObj(g,x0,y0,128,y1-y0,0,dbCl('bf','#5b6068'),'b',{circ:C.map(c=>[c[0]-x0,c[1]-y0,c[2]]),clear:[[46+64,cy+18-y0,6]],mouth:[64,cy-300*OK-y0,15]})});
 wrap(SK2,'cowper',(g,x,y)=>{const top=y-150*OK-28,bot=y+24;dbObj(g,x-24,top,48,bot-top,24,dbCl('cowp','#4a4744'),'b')});
 wrap(SK2,'elFurnace',(g,cx,cy)=>{const ty=cy-74*OK;dbObj(g,cx-78,ty-78,156,156,78,dbCl('elf','#5b636d'),'C',{soot:[[-1.2,.75]],clear:[[0,-30*.9,15],[-26,15*.9,15],[26,15*.9,15]]})});
 wrap(SK,'pipe',(g,p,w,col)=>dbPipe(g,p,w,col));
 wrap(SK,'belt',(g,x1,y1,x2,y2,w)=>{const L=hyp(x2-x1,y2-y1);if(L<30||w<6)return;g.save();g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));dbObj(g,0,-w/2-2.5,L,w+5,0,dbCl('belt','#50555d'),'K');g.restore()});
}
{const L0=SK.ladle,T0=SK2.torpedo;
 SK.ladle=function(g,x,y,r,t,o){L0(g,x,y,r,t,o);if(DIRT_W&&DIRT_ON&&DB.on&&g===ctx&&!FUT()){try{g.save();g.translate(x,y);g.rotate(o&&o.rot||0);dbObj(g,-r,-r,2*r,2*r,r,DB_LAD,'L',o&&o.r0?{sz:'r'+o.r0}:null);g.restore()}catch(e){}}};
 SK2.torpedo=function(g,x,y,L,load,t,o){T0(g,x,y,L,load,t,o);if(DIRT_W&&DIRT_ON&&DB.on&&g===ctx&&!FUT()){try{const yy=y-16*OK;dbObj(g,x-L/2,yy-17,L,34,17,DB_TOR,'e')}catch(e){}}}}
/* bake jobs run layer by layer within a time budget per frame (a big box takes several frames, nothing spikes); the old look stays
   until the new one is complete */
function dbWork(){const t=performance.now();while(DB.q.length&&performance.now()-t<DB.BUD-DB.bt){const o=DB.q[0];
  if(o.f<DB.f-2){o.job=null;DB.q.shift();continue}/* went out of view */
  const r=o.job.next();if(r.done){o.lvl=o.jl;o.job=null;DB.q.shift();DB.nbT=(DB.nbT||0)+1}}const dt=performance.now()-t;DB.bt+=dt;DB.btT=(DB.btT||0)+dt}
/* after the stations: nothing per-object here yet; kept as the hook for top-level grime */
function dirtTopDraw(){}
function dirtReset(){DB.q.length=0;DB.pipes.clear();for(const L of DB.recs.values())for(const o of L)o.cv=null;DB.recs.clear();DB.px=0}
window.__dirtB={DB,on:v=>{DB.on=!!v},reset:dirtReset,bake:dbBake};
