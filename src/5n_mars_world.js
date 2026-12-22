/* 5n_mars_world – ground, sky, green stages, dust, storm, flight. See 5n_mars.js. (baseline, to be replaced) */
const MRK=.7,MRSHX=.8,MRSHY=.2;
function mrBg(){if(MR_.bg)return MR_.bg;const c=document.createElement('canvas');c.width=MRW*MRK;c.height=MRH*MRK;MR_.bg=c;const q=c.getContext('2d');if(!q)return c;q.scale(MRK,MRK);const k=q.createLinearGradient(0,0,0,MRSKY);k.addColorStop(0,'#7a4a38');k.addColorStop(1,'#d99a6c');q.fillStyle=k;q.fillRect(0,0,MRW,MRSKY+10);q.fillStyle='#b5623a';q.fillRect(0,MRSKY,MRW,MRH);return c}
const mrQ=()=>{const c=mrBg();return MR_.tq||(MR_.tq=c.getContext('2d'))};
function mrPrint(x,y,a){const q=mrQ();if(!q)return;q.save();q.translate(x,y);q.rotate(a);q.fillStyle='rgba(92,42,24,.5)';q.beginPath();q.ellipse(0,0,5,2.7,0,0,TAU);q.fill();q.fillStyle='rgba(255,214,176,.3)';q.fillRect(-3,2,6,1);q.restore()}
function mrTrack(x,y,a){const q=mrQ();if(!q)return;q.save();q.translate(x,y);q.rotate(a);q.fillStyle='rgba(110,52,30,.16)';for(const s of[-9,6])q.fillRect(-4,s,7,3);q.restore()}
function mrDrawGround(){ctx.drawImage(mrBg(),0,0,MRW,MRH)}
function mrDrawOver(){}
function mrDrawScreen(){}
function mrWorldTick(dt){}
function mrWorldStage(n){MR_.bg=MR_.tq=null}
function mrWorldSite(s){}
function mrTrans(){const t=MR_.tr;if(!t)return;ctx.setTransform(dpr,0,0,dpr,0,0);const k=t.t,a=k<.45?k/.45:k>2.2?clamp((2.7-k)/.5,0,1):1,W=cssW,H=cssH;ctx.globalAlpha=a;ctx.fillStyle='#04060b';ctx.fillRect(0,0,W,H);
 const f=clamp((k-.3)/2.1,0,1),e=ease(f);for(let i=0;i<70;i++){const x=hsh(i)*W,v=.5+hsh(i*3),y=((hsh(i*7)*H+(RM?0:k*v*900))%H);ctx.strokeStyle='rgba(255,255,255,'+(.25+.5*hsh(i*5))+')';ctx.lineWidth=1+hsh(i*2);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-10-40*v*Math.sin(PI*f));ctx.stroke()}
 const ball=(x,y,r,moon)=>{const q=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);if(moon){q.addColorStop(0,'#eceef0');q.addColorStop(1,'#70757d')}else{q.addColorStop(0,'#7fcaff');q.addColorStop(.6,'#2a6ec6');q.addColorStop(1,'#0f3068')}ctx.fillStyle=q;circ(x,y,r);ctx.fill()};
 ball(W/2,H+lerp(-20,240,e),max(1,W*.7*(1-e*.7)),!t.to);ball(W/2,lerp(H*.16,-W*.1,e),lerp(16,W*.75,e*e),t.to);
 const y=H*.56+(RM?0:Math.sin(k*30)*1.5),x=W/2;ctx.save();ctx.translate(x,y);ctx.scale(1.25,1.25);const fl=26+(RM?0:Math.random()*16);const q=ctx.createLinearGradient(0,36,0,36+fl*1.6);q.addColorStop(0,'#fff6c8');q.addColorStop(.4,'#ffab3c');q.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(-12,34);ctx.quadraticCurveTo(0,40+fl*2,12,34);ctx.fill();
 ctx.fillStyle='#aab5c0';ctx.beginPath();ctx.moveTo(-20,8);ctx.lineTo(-40,36);ctx.lineTo(-16,32);ctx.moveTo(20,8);ctx.lineTo(40,36);ctx.lineTo(16,32);ctx.fill();const b=ctx.createLinearGradient(-20,0,20,0);b.addColorStop(0,'#fff');b.addColorStop(1,'#96a3b0');ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(-19,34);ctx.lineTo(-19,-18);ctx.quadraticCurveTo(0,-66,19,-18);ctx.lineTo(19,34);ctx.closePath();ctx.fill();ctx.fillStyle='#ff8a3c';ctx.fillRect(-19,10,38,5);ctx.fillStyle='#23384a';circ(0,-16,8);ctx.fill();ctx.fillStyle='#6fc6ff';circ(-2,-18,4);ctx.fill();ctx.restore();ctx.globalAlpha=1}
