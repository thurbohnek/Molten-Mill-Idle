/* ======================= 5p_look – the look of the Moon and Mars, for the whole works: the shared drawing kit =======================
   STYLE (one light, one view, everywhere):
   · VIEW: from the front, slightly above. A thing stands on its footprint (same x, y, size as before) and rises UP the screen: a point
     at height z is drawn at y − z·OK (OK=.62). You always see the FRONT face (towards the viewer) and the TOP, never only a roof.
   · LIGHT from the left, a little behind: top and left lit, right side dark, a thin bright edge top-left. Cast shadows go right and a
     little down – drawn by 5o_depth (its casters must fit the new heights).
   · MATERIAL: smooth gradients, few and clear details: rivets, seams, windows with warm light, hazard bands, pipes with highlights.
     Rounded, solid, friendly. No thin grey outlines round everything, no flat rectangles.
   · CALM: big clear shapes; detail where something happens (glow, steam, moving parts).
   KIT (g = any 2D context; all sizes in world units; z = height above the floor)
     lkBox(g,x,y,w,d,h,col,o)  a box: footprint x,y (top-left on the floor), w wide, d deep, h high. o:{z,r,top,front,stripe,win:[[fx,fy,fw,fh,lit]…]}
     lkCyl(g,x,y,rx,h,col,o)   an upright cylinder, foot centre x,y. o:{z,ry,bands:[[z,h,col]…],dome,rim}
     lkCone(g,x,y,r0,r1,h,col,o)  tapered (hopper, stack, furnace shaft)
     lkDome(g,x,y,r,h,col)     lkBallT(g,x,y,z,r,col)  a round tank
     lkPipe(g,pts,w,col,o)     pts [[x,y,z]…] a pipe in the air with highlight; o.legs puts supports under it
     lkWin(g,x,y,w,h,lit)      a window with warm light   lkGrate, lkStairs, lkRail
     lkMelt(g,x,y,rx,ry,k)     glowing melt seen in an opening
     lkSmoke(x,y,z,k,col)      soft smoke/steam puffs (live only)
     lkTall(yBase,box,fn)      the tall part of a machine: drawn BETWEEN the people by its base line, half see-through when the
                               player stands behind it. box=[x0,y0,x1,y1] on the screen side (world units)
     lkCache(key,w,h,ax,ay,fn) → lkPut(c,x,y): a still body baked once at 2×; fn(q) draws with the anchor at 0,0
   lkPrints/lkPrint/lkTrack: footprints and wheel tracks on the floor (5p_floor owns how they look). */
const lkY=(y,z)=>y-z*OK;
/* lighter / darker; takes and gives hex, so shades can be made from shades */
const lkHex=new Map();function lkL(c,k){const key=c+k;let v=lkHex.get(key);if(v)return v;let r,g2,b;if(c[0]==='#'){const n=parseInt(c.length===4?c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c.slice(1,7),16);r=n>>16;g2=n>>8&255;b=n&255}else{const m=c.match(/[\d.]+/g);r=+m[0];g2=+m[1];b=+m[2]}const t=k>=0?255:0,a=Math.min(1,Math.abs(k)),f=x=>Math.round(x+(t-x)*a).toString(16).padStart(2,'0');v='#'+f(r)+f(g2)+f(b);if(lkHex.size>4000)lkHex.clear();lkHex.set(key,v);return v}
const LKC=new Map();
function lkCache(key,w,h,ax,ay,fn){let c=LKC.get(key);if(c){c.u=T;return c}const e=document.createElement('canvas');e.width=Math.ceil(w*2);e.height=Math.ceil(h*2);const q=e.getContext('2d');c={e,w,h,ax,ay};if(q){q.scale(2,2);q.translate(ax,ay);fn(q)}c.u=T;c.mb=e.width*e.height*4/1048576;LKC.mb=(LKC.mb||0)+c.mb;LKC.set(key,c);if(LKC.mb>LKMAX)lkTrim(LKMAX*.8);return c}
/* (23.12) at most LKMAX MB of still bodies: what has not been drawn for the longest time goes first, never what was drawn in the last
   second and a half. mb 0 = everything, −1 = all that is not in use now (a new era) */
const LKMAX=30;function lkTrim(mb){const cut=mb===0?1e18:mb<0?T-6:T-1.5;for(const[k,c]of[...LKC].sort((a,b)=>a[1].u-b[1].u)){if(mb>0&&LKC.mb<=mb||c.u>cut&&c.u<=T)break;LKC.delete(k);LKC.mb-=c.mb;c.e.width=c.e.height=1}if(!LKC.size)LKC.mb=0}
const lkPut=(c,x,y,g2)=>(g2||ctx).drawImage(c.e,x-c.ax,y-c.ay,c.w,c.h);
/* tall parts, collected while the machines are drawn, shown among the people */
const LKT=[];let LKPY=0;
function lkFrame(){LKT.length=0}
function lkTall(y,box,fn){if(box&&(box[2]<VX0||box[0]>VX1||box[3]<VY0||box[1]>VY1))return;const p=P,hid=box&&p.y<y-2&&p.x>box[0]+6&&p.x<box[2]-6&&p.y>box[1]+14&&p.y-44<box[3];LKT.push({y,fn:()=>{if(hid){ctx.save();ctx.globalAlpha=.42;fn();ctx.restore()}else fn()}})}
function lkTallIn(ents){for(const t of LKT)ents.push([t,0,0,0,3])}
function lkRR(q,x,y,w,h,r){r=max(0,min(r,w/2,h/2));q.beginPath();q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()}
function lkBox(q,x,y,w,d,h,col,o){o=o||{};const z=o.z||0,r=o.r==null?4:o.r,H=h*OK,yt=y-z*OK-H,yf=y+d-z*OK-H;
 /* front */const f=q.createLinearGradient(x,0,x+w,0),fc=o.front||lkL(col,-.18);f.addColorStop(0,lkL(fc,.1));f.addColorStop(.55,fc);f.addColorStop(1,lkL(fc,-.34));q.fillStyle=f;lkRR(q,x,yf-r,w,H+r,r);q.fill();
 {const s=q.createLinearGradient(0,yf,0,yf+H);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.3)');q.fillStyle=s;lkRR(q,x,yf-r,w,H+r,r);q.fill()}
 if(o.stripe){q.fillStyle=o.stripe;q.fillRect(x+1,yf+H*.62,w-2,max(2.5,H*.1))}
 if(o.win)for(const a of o.win)lkWin(q,x+a[0]*w,yf+a[1]*H,a[2]*w,a[3]*H,a[4]);
 /* top */const tc=o.top||lkL(col,.16),t=q.createLinearGradient(x,yt,x+w*.8,yt+d);t.addColorStop(0,lkL(tc,.28));t.addColorStop(.6,tc);t.addColorStop(1,lkL(tc,-.12));q.fillStyle=t;lkRR(q,x,yt,w,d,r);q.fill();
 q.strokeStyle='rgba(255,255,255,.42)';q.lineWidth=1.3;q.beginPath();q.moveTo(x+.8,yt+d-r);q.lineTo(x+.8,yt+r);q.quadraticCurveTo(x+.8,yt+.8,x+r,yt+.8);q.lineTo(x+w-r,yt+.8);q.stroke();
 q.strokeStyle='rgba(255,255,255,.2)';q.beginPath();q.moveTo(x+r*.6,yf);q.lineTo(x+w-r*.6,yf);q.stroke()}
function lkSide(q,x,rx,col){const k=q.createLinearGradient(x-rx,0,x+rx,0);k.addColorStop(0,lkL(col,.06));k.addColorStop(.2,lkL(col,.42));k.addColorStop(.48,col);k.addColorStop(1,lkL(col,-.58));return k}
function lkCone(q,x,y,r0,r1,h,col,o){o=o||{};const z=o.z||0,k=o.k||.36,y0=y-z*OK,y1=y0-h*OK,R=max(r0,r1);q.fillStyle=lkSide(q,x,R,col);q.beginPath();q.ellipse(x,y0,r0,r0*k,0,0,PI);q.lineTo(x-r1,y1);q.ellipse(x,y1,r1,r1*k,0,PI,0,true);q.closePath();q.fill();
 for(const b of o.bands||[]){const t=b[0]/h,u=(b[0]+b[1])/h,ra=lerp(r0,r1,t)+(b[3]||1.5),rb=lerp(r0,r1,u)+(b[3]||1.5),ya=y0-b[0]*OK,yb=y0-(b[0]+b[1])*OK;q.fillStyle=lkSide(q,x,ra,b[2]||lkL(col,-.2));q.beginPath();q.ellipse(x,ya,ra,ra*k,0,0,PI);q.lineTo(x-rb,yb);q.ellipse(x,yb,rb,rb*k,0,PI,0,true);q.closePath();q.fill()}
 if(o.dome){lkDome(q,x,y1,r1,o.dome,o.top||col,k)}else{const t=q.createLinearGradient(x-r1,y1,x+r1,y1);const tc=o.top||lkL(col,.2);t.addColorStop(0,lkL(tc,.3));t.addColorStop(1,lkL(tc,-.18));q.fillStyle=t;q.beginPath();q.ellipse(x,y1,r1,r1*k,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.35)';q.lineWidth=1.2;q.beginPath();q.ellipse(x,y1,r1-.6,r1*k-.6,0,PI*.75,PI*1.75);q.stroke();if(o.open){q.fillStyle=o.open;q.beginPath();q.ellipse(x,y1,r1*.78,r1*k*.78,0,0,TAU);q.fill()}}}
const lkCyl=(q,x,y,r,h,col,o)=>lkCone(q,x,y,r,r,h,col,o);
function lkDome(q,x,y,r,h,col,k){k=k||.36;const H=h*OK,t=q.createRadialGradient(x-r*.45,y-H*.75,r*.08,x,y-H*.2,r*1.15);t.addColorStop(0,lkL(col,.62));t.addColorStop(.4,lkL(col,.12));t.addColorStop(1,lkL(col,-.5));q.fillStyle=t;q.beginPath();q.ellipse(x,y,r,r*k,0,0,PI);q.bezierCurveTo(x-r,y-H*1.3,x+r,y-H*1.3,x+r,y);q.closePath();q.fill()}
function lkBallT(q,x,y,z,r,col){const Y=y-z*OK,t=q.createRadialGradient(x-r*.38,Y-r*.42,r*.06,x,Y,r);t.addColorStop(0,lkL(col,.75));t.addColorStop(.45,lkL(col,.1));t.addColorStop(1,lkL(col,-.55));q.fillStyle=t;q.beginPath();q.arc(x,Y,r,0,TAU);q.fill()}
function lkPipe(q,p,w,col,o){o=o||{};const S=()=>{q.beginPath();p.forEach((a,i)=>{const X=a[0],Y=a[1]-(a[2]||0)*OK;if(!i)q.moveTo(X,Y);else if(i<p.length-1){const b=p[i+1];q.arcTo(X,Y,b[0],b[1]-(b[2]||0)*OK,w*1.3)}else q.lineTo(X,Y)})};
 if(o.legs)for(const a of p){if((a[2]||0)<10)continue;q.fillStyle='#3a3f47';q.fillRect(a[0]-2,a[1]-a[2]*OK,4,a[2]*OK)}
 q.lineCap='round';q.lineJoin='round';q.strokeStyle=lkL(col,-.5);q.lineWidth=w;S();q.stroke();q.strokeStyle=col;q.lineWidth=w*.72;q.save();q.translate(-w*.08,-w*.1);S();q.stroke();q.strokeStyle='rgba(255,255,255,.45)';q.lineWidth=max(1,w*.2);q.translate(-w*.12,-w*.14);S();q.stroke();q.restore();q.lineCap='butt';q.lineJoin='miter'}
function lkWin(q,x,y,w,h,lit){q.fillStyle='#232a32';lkRR(q,x-1.4,y-1.4,w+2.8,h+2.8,2.4);q.fill();const k=q.createLinearGradient(x,y,x,y+h);if(lit===0){k.addColorStop(0,'#5d7285');k.addColorStop(1,'#33424f')}else{k.addColorStop(0,'#fff0bd');k.addColorStop(1,'#ffb64a')}q.fillStyle=k;lkRR(q,x,y,w,h,1.6);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x+w*.12,y+1,max(1,w*.16),h-2)}
function lkMelt(q,x,y,rx,ry,k){k=k==null?1:k;q.fillStyle='#17100d';q.beginPath();q.ellipse(x,y,rx+2.5,ry+2,0,0,TAU);q.fill();const t=q.createRadialGradient(x-rx*.2,y,1,x,y,rx);t.addColorStop(0,mix('#5a1c10','#fff3c4',k));t.addColorStop(.5,mix('#3a120c','#ffae3a',k));t.addColorStop(1,mix('#240b08','#e2480e',k));q.fillStyle=t;q.beginPath();q.ellipse(x,y,rx,ry,0,0,TAU);q.fill()}
function lkGrate(q,x,y,w,d,col){q.fillStyle=col||'#3b4149';lkRR(q,x,y,w,d,3);q.fill();q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=1;q.beginPath();for(let a=x+5;a<x+w-2;a+=6){q.moveTo(a,y+2);q.lineTo(a,y+d-2)}q.stroke();q.strokeStyle='rgba(255,255,255,.22)';q.beginPath();q.moveTo(x+2,y+1);q.lineTo(x+w-2,y+1);q.stroke()}
function lkRail(q,x0,y0,x1,y1,z,col){const n=max(1,Math.round(hyp(x1-x0,y1-y0)/22));q.strokeStyle=col||'#f2c22e';q.lineWidth=2;q.beginPath();for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),y=lerp(y0,y1,i/n)-z*OK;q.moveTo(x,y);q.lineTo(x,y-15)}for(const h of[15,8]){q.moveTo(x0,y0-z*OK-h);q.lineTo(x1,y1-z*OK-h)}q.stroke()}
function lkStairs(q,x,y,w,h,n){n=n||max(3,Math.round(h/9));for(let i=n;i>0;i--){const Y=y-(i/n)*h*OK+ (n-i)*0;q.fillStyle=i%2?'#7d858f':'#686f79';q.fillRect(x,Y,w,h*OK/n+1);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x,Y,w,1.2)}}
/* soft puffs: deterministic by time, nothing to store */
function lkSmoke(x,y,z,k,col,r,sp){if(k<=.02||RM)return;const Y=y-z*OK;r=r||12;for(let i=0;i<6;i++){const u=(T*(sp||.22)+i/6+hsh(i+x*.01)*.3)%1,s=r*(.5+u*2.1);ctx.fillStyle=rgba(col||'#d8d8d8',.22*k*(1-u)*min(1,u*6));ctx.beginPath();ctx.arc(x+Math.sin(i*2.1+T*.4)*r*.35+u*r*1.6,Y-u*r*5,s,0,TAU);ctx.fill()}}
/* default prints (5p_floor draws the real ones) */
function lkPrints(){if(LK.prints)LK.prints()}
