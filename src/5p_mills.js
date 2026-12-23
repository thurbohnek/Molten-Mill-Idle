/* ======================= 5p_mills – the look of the Moon and Mars for everything after the caster, all eras =======================
   Reheating furnace · rolling mill and cooling bed · water quench · wire-rod mill · mesh welding · cut & bend · endless line ·
   casting-tech cabinets · by-products · robot cells · scrap sorting. See 5p_look.js for the style.
   RULES: every machine fills the same patch of the screen as its old drawing (upper part = top, lower part = front), so no pad, ring or
   working spot is covered. The hot steel runs on exactly the old lines: the pass line y=600 (mill, quench), y=150 (wire rod),
   ELG.y (endless), the same heat colours, steps and speeds – all read from the same NODE/EL/CAST values.
   HOW: one drawing per machine for all eras. mlP() gives the paint: brown riveted iron (1880–1960), mill green and blue (1975–85), light
   blue-grey (1995–2035) and white rounded modules (FUT). Still bodies are baked with their dirt (eaC in 5p_arc); live are only the steel,
   turning parts, lamps and steam. No gradients are made per frame. */
const MLP=[{b:'#93715a',b2:'#6f5546',st:'#a3968a',dk:'#403731',mo:'#6d7a5e',ac:'#d9a032',wa:'#5f8494',pi:'#a98a4e',cu:'#c77f42'},
 {b:'#7f9a88',b2:'#5d7367',st:'#a4adb4',dk:'#373d44',mo:'#44749f',ac:'#eab52c',wa:'#4d8bb5',pi:'#d2a53a',cu:'#cf8a4b'},
 {b:'#a9b8c4',b2:'#74838f',st:'#b9c3cb',dk:'#3a434d',mo:'#3f80ba',ac:'#f2b82e',wa:'#4a9bd0',pi:'#e0b140',cu:'#d59050'},
 {f:1,b:'#eef2f5',b2:'#cfd8df',st:'#b4c0ca',dk:'#4a5763',mo:'#dfe6ec',ac:'#20b2a6',wa:'#5bbfe6',pi:'#dfe6ec',cu:'#d99a62'}];
const mlP=()=>MLP[FUT()&&FUTOK?3:era()<=2?0:era()<=4?1:2];
/* baked body in world coordinates; the box x0…y1 is the patch it covers */
const mlB=(id,x0,y0,x1,y1,fn,o)=>{const P=mlP();lkPut(eaC('ml'+id,(x0+x1)/2,(y0+y1)/2,x0,y0,x1-x0,y1-y0,q=>fn(q,P),P.f?{clean:1}:o),0,0)};
/* a baked part with its own anchor (0,0), put at x, y */
const mlS=(id,b,x,y,fn)=>{const P=mlP();lkPut(eaC('ms'+id,x,y,-b[0],-b[1],b[0]+b[2],b[1]+b[3],q=>fn(q,P),P.f?{clean:1}:{rust:.6}),x,y)};
/* a box: back edge y of the footprint, w wide, d deep, H SCREEN units high */
function mlBox(q,P,x,y,w,d,H,c,o){o=o||{};if(P.f)laBox(q,x,y,w,d,H,{r:o.r==null?6:o.r+2,ac:o.ac===0?0:o.ac||0,p:c===P.dk?MZD:c===P.st||c===P.b2?MZG:MZW,rec:o.rec});
 else{lkBox(q,x,y,w,d,H/OK,c,{r:o.r==null?3:o.r});if(o.ac){q.fillStyle=o.ac;q.fillRect(x+1,y+d-min(8,H*.5),w-2,3)}if(o.riv&&era()<=2){irRivL(q,x+4,y+d-H+4,x+w-4,y+d-H+4,o.riv);irRivL(q,x+4,y+d-4,x+w-4,y+d-4,o.riv)}}}
const mlLG=(q,x0,y0,x1,y1,c)=>{const k=q.createLinearGradient(x0,y0,x1,y1);c.forEach((a,i)=>k.addColorStop(i/(c.length-1),a));return k};
/* a cylinder lying along the line (axis left–right), its right end closed by a face */
function mlLie(q,x0,x1,y,r,c,o){o=o||{};q.fillStyle=mlLG(q,0,y-r,0,y+r,[lkL(c,.15),lkL(c,.5),c,lkL(c,-.25),lkL(c,-.55)]);q.beginPath();q.ellipse(x0,y,r*.32,r,0,PI*.5,PI*1.5);q.lineTo(x1,y-r);q.ellipse(x1,y,r*.32,r,0,-PI/2,PI/2);q.closePath();q.fill();
 if(o.fin){q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=1;q.beginPath();for(let x=x0+4;x<x1-3;x+=o.fin){q.moveTo(x,y-r+1);q.lineTo(x,y+r-1)}q.stroke()}
 for(const b of o.bands||[]){q.fillStyle=mlLG(q,0,y-r-1.5,0,y+r+1.5,[lkL(b[2],.2),lkL(b[2],.45),b[2],lkL(b[2],-.5)]);rr(b[0],y-r-1.5,b[1],2*r+3,1.5,q);q.fill()}
 if(o.face!==0){q.fillStyle=lkL(c,-.18);q.beginPath();q.ellipse(x1,y,r*.32,r,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=1;q.beginPath();q.ellipse(x1,y,r*.32,r,0,PI*.6,PI*1.6);q.stroke()}}
/* an upright cylinder, foot at x,y, H screen units high */
const mlCyl=(q,P,x,y,r,H,c,o)=>P.f?mzCyl(q,x,y,r,H,c===P.dk?MZD:c===P.st||c===P.b2?MZG:MZW,.36):lkCyl(q,x,y,r,H/OK,c,o);
/* a ball bearing or a roll end, seen from the end */
function mlEnd(q,x,y,r,c){const k=q.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);k.addColorStop(0,lkL(c,.6));k.addColorStop(.55,c);k.addColorStop(1,lkL(c,-.45));q.fillStyle='rgba(0,0,0,.4)';circ(x+.6,y+1,r+.8,q);q.fill();q.fillStyle=k;circ(x,y,r,q);q.fill();q.fillStyle=lkL(c,-.5);circ(x,y,r*.28,q);q.fill()}
/* light round something hot (a stretched soft spot; costs one drawImage) */
function mlGlow(x0,y0,x1,y1,a,col){if(a<.02)return;const ga=g.globalAlpha;g.globalAlpha=ga*min(1,a);try{g.drawImage(glowSpr(col||'#ff7a1e'),x0,y0,x1-x0,y1-y0)}catch(e){}g.globalAlpha=ga}
/* a hot bar on the pass line: heat k as before, a light upper edge, a glow under it */
function mlBar(x0,x1,y,w,k,gl){if(x1<=x0)return;if(k>.4&&gl!==0)mlGlow(x0-8,y-w-9,x1+8,y+w+13,(k-.32)*.95);g.fillStyle=SK.heat(k);g.fillRect(x0,y-w/2,x1-x0,w);if(w>2.4){g.fillStyle=k>.5?'rgba(255,248,214,.5)':'rgba(255,255,255,.22)';g.fillRect(x0,y-w/2,x1-x0,w*.32);g.fillStyle='rgba(60,10,0,.28)';g.fillRect(x0,y+w/2-w*.22,x1-x0,w*.22)}}
/* soft steam */
function mlSteam(x0,x1,y,n,rate,seed,h,r,a){if(RM)return;const s=glowSpr('#ffffff'),ga=g.globalAlpha;SK.parts(n,rate,seed,T,(f,u,b)=>{const R=r*(.55+f*1.7),X=x0+u*(x1-x0)+(b-.35)*26*f,Y=y-f*h;g.globalAlpha=ga*a*min(1,f*7)*(1-f);g.drawImage(s,X-R,Y-R,2*R,2*R)});g.globalAlpha=ga}
/* a roller table: rails, rollers and a front face; y = pass line */
function mlTab(q,P,x0,x1,y,hw,st,H){H=H||6;q.fillStyle=mlLG(q,0,y+hw,0,y+hw+H,[lkL(P.b2,-.05),lkL(P.b2,-.5)]);q.fillRect(x0,y+hw-1,x1-x0,H+1);q.fillStyle=P.f?'#93a1ad':'#231f1e';q.fillRect(x0,y-hw,x1-x0,2*hw);
 for(let x=x0+4;x<x1-3;x+=st||11){q.fillStyle=mlLG(q,x-3,0,x+3,0,[lkL(P.st,-.2),lkL(P.st,.4),P.st,lkL(P.st,-.55)]);q.fillRect(x-2.8,y-hw+2,5.6,2*hw-3)}
 for(const s of[-1,1]){q.fillStyle=s<0?lkL(P.b,.12):P.b;q.fillRect(x0,y+s*hw-1.6,x1-x0,3.2);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x0,y+s*hw-1.6,x1-x0,1)}
 for(let x=x0+16;x<x1-8;x+=44){q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x,y+hw+1.6,3,H-1.6)}}
/* pipe with a bright edge (points on the screen) and what flows in it */
function mlFlow(p,w,col,sp){g.strokeStyle=col;g.lineWidth=max(1.4,w*.4);g.lineJoin='round';g.setLineDash([w,w*2.2]);g.lineDashOffset=RM?0:-T*sp;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke();g.setLineDash([])}
const mlPipe=(q,p,w,c)=>lkPipe(q,p.map(a=>[a[0],a[1],0]),w,c);
const mlLamp=(x,y,on,col)=>laLamp(g,x,y,1.9,col||(mlP().f?LAC:'#5fd38d'),on);
/* turning mark on something round */
function mlSpin(x,y,r,a,col,n){g.strokeStyle=col;g.lineWidth=max(1.1,r*.2);g.beginPath();for(let i=0;i<(n||3);i++){const b=a+i*TAU/(n||3);g.moveTo(x+Math.cos(b)*r*.34,y+Math.sin(b)*r*.34);g.lineTo(x+Math.cos(b)*r*.84,y+Math.sin(b)*r*.84)}g.stroke()}
/* a pump: volute in front, motor behind */
function mlPump(q,P,x,y,r,c){mlBox(q,P,x-r,y+r*.35,r*2,r*.75,3,P.dk,{r:1.5});mlLie(q,x-r*.2,x+r*1.5,y-r*.1,r*.62,P.mo,{fin:3.4});mlEnd(q,x-r*.25,y,r*.86,c||P.wa)}
const mlHaz=(q,x,y,w,h)=>SK.hazardBar(q,x,y,w,h);

/* ================= reheating furnace: walking beams or pusher; you look in through the raised fire doors ================= */
const MLG={x0:2035,x1:2275,ya:578,yb:626};
function mlGjvBody(q,P){const{x0,x1,ya,yb}=MLG,X=x0-6,W=x1-x0+12;mlBox(q,P,X,632,W,54,118,P.b,{r:P.f?10:4});
 /* roof: cross girders, the hot-air duct with its lagging, roof burners */
 if(P.f){q.fillStyle='#c9d3db';rr(X+10,521,W-20,40,9,q);q.fill();q.fillStyle='#dfe6eb';rr(X+10,523,W-20,38,9,q);q.fill();for(let i=0;i<5;i++){const x=x0+24+i*48;mzCyl(q,x,550,14,8,MZW,.4);mzDome(q,x,542,12,9,MZG,1)}}
 else{for(let i=0;i<=5;i++){const x=x0+i*48;q.fillStyle='rgba(0,0,0,.28)';q.fillRect(x-1,516,6,52);q.fillStyle=lkL(P.b2,.1);q.fillRect(x-3,514,5,54);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x-3,514,1.2,54)}
  q.fillStyle='rgba(0,0,0,.25)';rr(x0+16,543,W-44,9,4,q);q.fill();mlLie(q,x0+16,x1-22,534,10,lkL(P.st,-.05),{bands:[0,1,2,3,4].map(i=>[x0+30+i*42,4,P.b2])});
  for(let i=0;i<5;i++){const x=x0+24+i*48;mlPipe(q,[[x,543],[x,558]],5,P.pi);lkCyl(q,x,563,6,7,P.dk,{top:lkL(P.dk,.25)})}}
 /* the hearth behind the doors */
 q.save();if(P.f){rr(x0,ya-2,x1-x0,yb-ya+5,10,q);q.clip()}q.fillStyle='#1c100c';q.fillRect(x0,ya,x1-x0,yb-ya);q.fillStyle=mlLG(q,0,ya,0,yb,['#2a130c','#5b2412','#40190d']);q.fillRect(x0,ya,x1-x0,yb-ya-8);
 if(!P.f&&era()<=2){q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=1;q.beginPath();for(let y=ya+7;y<yb-14;y+=6){q.moveTo(x0,y);q.lineTo(x1,y)}q.stroke()}
 q.fillStyle='#38180e';q.fillRect(x0,yb-10,x1-x0,10);q.restore();
 /* below: gas main, burners, air main, foot */
 if(P.f){q.fillStyle='#d3dbe2';rr(X+8,640,W-16,30,7,q);q.fill();for(let i=0;i<10;i++){q.fillStyle=LAE;rr(x0+4+i*24,646,16,16,4,q);q.fill()}q.fillStyle=P.ac;q.fillRect(X+1,677,W-2,3)}
 else{q.fillStyle='rgba(0,0,0,.16)';q.fillRect(X+2,632,W-4,3);mlPipe(q,[[X+4,642],[X+W-6,642]],6,P.pi);for(let i=0;i<10;i++){const x=x0+12+i*24;mlPipe(q,[[x,642],[x,655]],3.4,P.pi);q.fillStyle=P.dk;rr(x-7,652,14,14,3,q);q.fill();q.fillStyle='rgba(255,255,255,.25)';q.fillRect(x-6,652.6,12,1);q.fillStyle='#140c0a';circ(x,659.5,4.4,q);q.fill()}mlPipe(q,[[X+4,673],[X+W-6,673]],5,lkL(P.st,-.1));q.fillStyle=lkL(P.dk,-.1);q.fillRect(X+1,680,W-2,5.4);mlHaz(q,X+W-34,679.6,32,5)}
 if(!P.f&&era()<=2)irRivL(q,X+5,570,X+W-5,570,9)}
/* the hearth when it burns: bright from the roof down, brighter towards the discharge end */
const mlGjvHot=()=>lkCache('mlgh'+(mlP().f||0),240,48,0,0,q=>{if(mlP().f){rr(0,0,240,48,10,q);q.clip()}q.fillStyle=mlLG(q,0,0,240,0,['#8a2c0c','#e0620f','#ff9a2e']);q.fillRect(0,0,240,48);q.fillStyle=mlLG(q,0,0,0,48,['rgba(255,226,150,.55)','rgba(255,180,80,.15)','rgba(70,14,2,.55)']);q.fillRect(0,0,240,48)});
/* the front wall with five openings (what is between them hides what passes behind) */
function mlGjvFront(q,P){const{x0,x1,ya,yb}=MLG,n=5;q.save();q.beginPath();q.rect(x0-1,ya-3,x1-x0+2,yb-ya+7);for(let i=0;i<n;i++)lfHole(q,x0+4+i*48,ya+1,40,yb-ya-3,P.f?9:era()<=2?14:5);q.clip('evenodd');if(P.f){q.fillStyle=mlLG(q,0,ya-3,0,yb+4,['#7d8b98','#5d6a76','#46525d']);rr(x0-1,ya-3,x1-x0+2,yb-ya+7,11,q);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x0+10,ya-2.6,x1-x0-20,1.2)}else{q.fillStyle=mlLG(q,x0,0,x1,0,[lkL(P.b,.02),lkL(P.b,-.1),lkL(P.b,-.4)]);q.fillRect(x0-1,ya-3,x1-x0+2,yb-ya+7)}if(!P.f&&era()<=2)irBrick(q,x0-1,ya-3,x1-x0+2,yb-ya+7);q.restore();
 for(let i=0;i<n;i++){const x=x0+4+i*48;q.strokeStyle=P.f?LAE:'rgba(24,14,10,.75)';q.lineWidth=2;q.beginPath();lfHole(q,x,ya+1,40,yb-ya-3,P.f?9:era()<=2?14:5);q.stroke();
  if(P.f){q.fillStyle='rgba(255,255,255,.22)';q.beginPath();q.moveTo(x+6,ya+2);q.lineTo(x+15,ya+2);q.lineTo(x+5,yb-4);q.lineTo(x+1,yb-6);q.lineTo(x+1,ya+14);q.fill();q.fillStyle='rgba(255,255,255,.4)';rr(x+8,ya+3,24,2,1,q);q.fill()}
  else{/* the door, pulled up, on its chains */q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x+3,ya+8,34,3);lkBox(q,x+2,ya-6,36,3,11/OK,P.b2,{r:2});q.fillStyle='rgba(255,140,50,.35)';q.fillRect(x+3,ya+6,34,1.6);q.fillStyle=P.dk;q.fillRect(x+16,ya-3,8,3);q.strokeStyle='#241e1b';q.lineWidth=1.4;q.beginPath();q.moveTo(x+7,ya-6);q.lineTo(x+7,ya-20);q.moveTo(x+33,ya-6);q.lineTo(x+33,ya-20);q.stroke()}}
 if(!P.f)for(let i=0;i<=n;i++){const x=x0+i*48;q.fillStyle=mlLG(q,x-4,0,x+4,0,[lkL(P.b2,.35),P.b2,lkL(P.b2,-.4)]);q.fillRect(x-(i?4:1),ya-10,i&&i<n?8:5,yb-ya+20);for(const y of[ya-6,yb+5])eaBolt(q,x,y,1.3)}
 if(!P.f){q.fillStyle='rgba(255,255,255,.35)';q.fillRect(x0-1,yb+3.4,x1-x0+2,1.2)}}
function lfHole(q,x,y,w,h,r){q.moveTo(x,y+h);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+min(r,w/2),y);q.lineTo(x+w-min(r,w/2),y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h);q.closePath()}
/* a billet lying across the hearth: its cut end towards us, its top running inwards */
const MLE={};function mlEase(id,to){const v=MLE[id]||(MLE[id]={v:to,u:T}),d=T-v.u;v.u=T;v.v=RM||d<0||d>1?to:v.v+clamp(to-v.v,-d*1.6,d*1.6);return v.v}
LK.drawGjv=()=>{if(!B_('vv')||!inView(POS.gjv.x,POS.gjv.y,200))return;const{x0,x1,ya,yb}=MLG,P=mlP(),walk=lv('bjelke')>0,n=NODE.gjv,busy=!!n.cur,q=min(14,nodeQ('gjv')),pp=busy?n.p:0,hot=mlEase('gjv',busy?1:q?.8:.35);
 if(busy)mlGlow(x0-10,yb+16,x1+30,yb+104,.3+(RM?0:.04*Math.sin(T*9)));
 mlB('gjv',2020,500,2300,692,mlGjvBody,{soot:[[2155,575,110]]});
 {const ga=g.globalAlpha;g.globalAlpha=ga*hot*(RM?1:.95+.05*Math.sin(T*11));lkPut(mlGjvHot(),x0,ya);g.globalAlpha=ga}
 let up=0;if(walk){const W=1.8,st=RM||!(q||busy)?0:T/W,f=st-floor(st);up=f<.25?ease(f/.25):f<.6?1:f<.8?1-ease((f-.6)/.2):0}
 /* skid pipes, and the walking beam that lifts between them */
 g.fillStyle='#4a2013';g.fillRect(x0,yb-9,x1-x0,3);g.fillStyle='rgba(255,190,110,.35)';g.fillRect(x0,yb-9,x1-x0,1);if(walk){g.fillStyle='#6b4a3c';g.fillRect(x0,yb-13-up*2.6,x1-x0,3.4);g.fillStyle='rgba(255,214,150,.5)';g.fillRect(x0,yb-13-up*2.6,x1-x0,1)}
 const ly=yb-12-(walk?up*2.6:0);
 for(let i=0;i<q;i++){const x=x1-14-i*16-(walk?0:pp*6);if(x<x0+4)break;const k=clamp((x-x0)/(x1-x0)*.9+.05,0,1);g.fillStyle=SK.heat(max(.12,k-.1));g.fillRect(x-.5,ly-26,9,16);g.fillStyle='rgba(30,4,0,.2)';g.fillRect(x+5.5,ly-26,3,16);g.fillStyle=SK.heat(min(1,k+.04));g.fillRect(x-.5,ly-10,9,10);g.fillStyle='rgba(255,250,220,.4)';g.fillRect(x-.5,ly-10,9,1.4)}
 mlB('gjf',2028,564,2284,634,mlGjvFront,{rust:.3});
 /* burners */
 for(let i=0;i<10;i++){const bx=x0+12+i*24,k=busy?(RM?.8:.6+.4*Math.sin(T*9+i*1.7)):.22,by=P.f?654:659.5;g.fillStyle=rgba('#ff9a3a',k);circ(bx,by,P.f?5:3.6);g.fill();if(busy){g.fillStyle=rgba('#fff0b8',k*.9);circ(bx,by,1.8);g.fill()}}
 for(let i=0;busy&&i<5;i++)mlGlow(x0+4+i*48,yb-6,x0+44+i*48,yb+16,.3);
 if(!P.f&&!RM&&busy)for(let i=0;i<5;i++){const x=x0+24+i*48,k=.35+.3*Math.sin(T*7+i*2);mlGlow(x-9,549,x+9,565,k)}
 /* the pusher at the charging end */
 if(!walk&&q){const rx=x0-40+pp*8;mlS('push',[4,14,44,16],rx,592,(c,P)=>{mlLie(c,14,38,8,4,P.st,{face:0});mlBox(c,P,0,4,20,12,10,P.b,{r:3,ac:P.ac})})}
 /* discharge hood: here the hot billet leaves for the mill */
 mlS('dish',[4,36,30,28],2272,600,(c,P)=>{mlBox(c,P,0,6,24,14,38,P.b,{r:4});c.fillStyle='#24130d';rr(6,-13,18,22,4,c);c.fill();if(!P.f)mlHaz(c,1,15,22,4)});
 if(busy){mlGlow(2272,582,2312,620,.55);g.fillStyle=SK.heat(.86);rr(2280,592,14,14,3);g.fill()}
 mlLamp(2276+2,578,busy,busy?'#ffb547':0);
 const sp=RM?.6:max(0,Math.sin(T*3));if(busy)SK.parts(8,2.5,y0_,T,(f,a)=>{g.fillStyle=P.f?`rgba(160,255,240,${.7*(1-f)})`:`rgba(255,214,140,${.8*(1-f)*sp})`;circ(x1+16+f*16,600+(a-.5)*26*f,1.3);g.fill()})};
const y0_=520;

/* ================= rolling mill ================= */
/* horizontal stand: housing with a window, two chocks with the roll necks, screw-downs on top. 0,0 = the pass line */
function mlStandH(q,P){mlBox(q,P,-17,24,34,10,4,P.dk,{r:2});
 /* the far housing, a little behind */q.fillStyle=lkL(P.b2,-.25);rr(-9,-46,24,20,3,q);q.fill();
 mlBox(q,P,-14,20,28,12,64,P.b,{r:4});q.fillStyle='#1a1614';rr(-10,-23,20,47,3.5,q);q.fill();q.strokeStyle='rgba(0,0,0,.35)';q.lineWidth=1;rr(-10.5,-23.5,21,48,4,q);q.stroke();
 for(const s of[-1,1]){const y=s*12.6;q.fillStyle=mlLG(q,-9,0,9,0,[lkL(P.st,.35),P.st,lkL(P.st,-.4)]);rr(-9,y-9.6,18,19,2.5,q);q.fill();q.fillStyle='rgba(255,255,255,.35)';q.fillRect(-7,y-9.4,14,1);mlEnd(q,0,y,7.4,P.f?'#8b98a4':lkL(P.st,-.12))}
 q.fillStyle='#2a1209';q.fillRect(-9.5,-2.8,19,5.6);
 /* screw-downs */for(const x of[-7,7]){mlCyl(q,P,x,-36,4,9,P.st,{top:lkL(P.st,.3)});q.fillStyle=P.ac;q.fillRect(x-4,-40,8,2.4)}mlBox(q,P,-4,-38,8,5,8,P.mo,{r:1.5});
 if(!P.f){for(const[x,y]of[[-12,-27],[12,-27],[-12,28],[12,28]])eaBolt(q,x,y,1.2)}q.fillStyle=P.ac;q.fillRect(-13,29,26,2.4)}
/* its drive: spindle, gearbox and motor in front */
function mlDrvH(q,P){q.fillStyle=mlLG(q,-3.4,0,3.4,0,[lkL(P.st,.35),P.st,lkL(P.st,-.5)]);q.fillRect(-3.2,33,6.4,13);q.fillStyle=P.ac;q.fillRect(-4.4,37,8.8,3.4);mlBox(q,P,-14,62,28,10,6,P.dk,{r:2});mlBox(q,P,-12,50,24,9,12,P.mo,{r:3});q.fillStyle=lkL(P.mo,-.3);q.fillRect(-12,60,24,2);
 q.strokeStyle='rgba(0,0,0,.2)';q.lineWidth=1.2;q.beginPath();for(let i=-9;i<10;i+=3){q.moveTo(i,39.5);q.lineTo(i,47)}q.stroke();mlEnd(q,0,59,8,P.f?'#e6ecf0':lkL(P.mo,.05));q.fillStyle='#20262c';circ(0,59,5.4,q);q.fill()}
/* vertical stand: the near roll stands in front of the bar; gearbox and motor on top */
function mlStandV(q,P){mlBox(q,P,-16,24,32,10,4,P.dk,{r:2});mlBox(q,P,-13,18,26,14,44,P.b2,{r:4});q.fillStyle='#1a1614';rr(-10.5,-14,21,30,3,q);q.fill();q.fillStyle='#2a1209';q.fillRect(-10.5,-3,21,6);
 q.fillStyle=mlLG(q,-6.5,0,6.5,0,[lkL(P.st,-.1),lkL(P.st,.55),P.st,lkL(P.st,-.55)]);q.fillRect(-6.5,-13,13,28);q.fillStyle='rgba(0,0,0,.35)';for(const y of[-8,-1.2,6]){q.fillRect(-6.5,y,13,2.2)}
 mlBox(q,P,-14,-22,28,11,11,P.b,{r:3});mlCyl(q,P,0,-24,9,24,P.mo,{top:lkL(P.mo,.3)});q.strokeStyle='rgba(0,0,0,.2)';q.lineWidth=1.2;q.beginPath();for(const x of[-6.5,-3.5,0,3.5,6.5]){q.moveTo(x,-43);q.lineTo(x,-25)}q.stroke();q.fillStyle=P.ac;q.fillRect(-9,-29,18,2.4);
 if(!P.f)for(const x of[-11,11])eaBolt(q,x,28,1.2);q.fillStyle=P.ac;q.fillRect(-12,29,24,2.4)}
/* one stand with what turns in it. s = size, w = bar thickness, k = heat (0 = no bar), run = turns */
function mlStand(x,y,H,s,w,k,run,drv){const P=mlP(),sc=s!==1;if(sc){g.save();g.translate(x,y);g.scale(s,s);g.translate(-x,-y)}
 mlS(H?'stH':'stV',[20,56,20,38],x,y,H?mlStandH:mlStandV);if(H&&drv)mlS('drH',[18,-30,18,76],x,y,mlDrvH);
 const a=RM||!run?.5:T*7;
 if(H){if(k)mlBar(x-9.5,x+9.5,y,min(5.4,w/s),k,0);mlSpin(x,y-12.6,7.2,-a,'rgba(20,16,14,.55)');mlSpin(x,y+12.6,7.2,a,'rgba(20,16,14,.55)');if(drv)mlSpin(x,y+59,5.4,a*2,P.f?'rgba(79,216,255,.9)':'rgba(230,236,240,.6)',4)}
 else{if(k){mlBar(x-10.5,x-6.5,y,min(5,w/s),k,0);mlBar(x+6.5,x+10.5,y,min(5,w/s),k,0)}if(run&&!RM){const u=(T*2.4)%1;g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x-5.5+u*10,y-12.5,1.6,27)}}
 if(k){mlGlow(x-17,y-10,x+17,y+14,.42)}mlLamp(x+10.5,y-(H?28:18),run);if(sc)g.restore()}
/* a bar runs INTO a line when work starts and OUT of it when it stops (it used to appear and vanish along the whole line at once).
   h / t = how far the head and the tail have come, 0…1; s = seconds from end to end */
const MLR={};function mlRun(id,on,s){const v=MLR[id]||(MLR[id]={h:1,t:on?0:1,u:T}),d=(T-v.u)/s;v.u=T;if(RM||d<0||d>1.5){v.h=1;v.t=on?0:1}else if(!on){v.h=min(1,v.h+d);if(v.h>.5)v.t=min(1,v.t+d)}else if(v.t>0&&v.t<1)v.t=min(1,v.t+d);else{if(v.t>=1)v.h=v.t=0;v.h=min(1,v.h+d)}return v}
const mlClipX=(a,b)=>{g.save();g.beginPath();g.rect(a,-9999,max(0,b-a),19999);g.clip()};
/* cooling bed: a steel frame with toothed racks; the bars climb it step by step */
function mlBedP(q,P){const x=2650,y=420,w=236,h=362;q.fillStyle=mlLG(q,0,y+h-12,0,y+h,[lkL(P.b2,-.05),lkL(P.b2,-.5)]);rr(x,y+h-26,w,26,4,q);q.fill();q.fillStyle=mlLG(q,x,y,x+w,y+h,[lkL(P.b,.25),P.b,lkL(P.b,-.2)]);rr(x,y-2,w,h-9,P.f?9:4,q);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(x+4,y-1.4,w-8,1.2);
 q.fillStyle=P.f?'#a4b7c4':'#1f1c1c';rr(x+6,y+4,w-12,h-23,P.f?5:2,q);q.fill();q.fillStyle=mlLG(q,0,y+4,0,y+h-19,P.f?['rgba(255,255,255,.28)','rgba(40,60,80,.12)']:['rgba(150,170,185,.10)','rgba(255,110,30,.12)']);q.fillRect(x+6,y+4,w-12,h-23);
 q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x+6,y+4,w-12,5);
 /* the racks: every tooth holds one bar */
 for(let X=2662,i=0;X<2880;X+=18,i++){const mv=i%2,c=mv?lkL(P.st,.05):P.b2;q.fillStyle='rgba(0,0,0,.35)';q.fillRect(X+4,y+6,3,h-27);q.fillStyle=c;q.fillRect(X,y+6,4.4,h-27);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(X,y+6,1.2,h-27);q.fillStyle=lkL(c,-.35);for(let Y=770-mv*4;Y>y+10;Y-=9.5){q.beginPath();q.moveTo(X-1.2,Y);q.lineTo(X+5.6,Y);q.lineTo(X+5.6,Y-3.6);q.closePath();q.fill()}}
 /* side beams with bearings and the shaft drives */
 for(const X of[x+1.5,x+w-6]){for(let Y=y+26;Y<y+h-30;Y+=52){q.fillStyle=P.dk;rr(X-1,Y,7,12,2,q);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.fillRect(X-1,Y,7,1.2)}}
 for(let i=0;i<4;i++){q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x+18+i*64,y+h-9,8,9)}q.fillStyle=P.ac;q.fillRect(x+3,y+h-13.4,w-6,2.2)}
LK.drawVV=()=>{if(!B_('vv')||!inView(2600,600,320))return;const y=600,n=NODE.vv,busy=!!n.cur,loop=RM?12:12+6*Math.sin(T*2.2),P=mlP(),rn=mlRun('vv',busy,.55),xa=lerp(2286,2650,rn.t),xb=lerp(2286,2650,rn.h),bar=xb>xa+1;
 mlB('vvt',2288,570,2656,640,(q,P)=>{/* the loop table between the 5th and 6th stand */mlTab(q,P,2296,2646,y,11,10,8);q.fillStyle=lkL(P.b2,-.3);rr(2497,y-13,34,43,4,q);q.fill();q.fillStyle=P.f?'#aab7c2':'#2a2523';rr(2499,y-11,30,36,3,q);q.fill();q.fillStyle=P.ac;q.fillRect(2499,y+26,30,2)});
 const xs=[2296].concat(STANDS.map(a=>a[0])).concat([2640]);
 if(bar){mlGlow(xa,y-26,xb,y+34,.42);mlClipX(xa,xb);g.lineCap='round';for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],w=max(1.6,7-i*.7),k=.84-i*.01;if(a!==2484){mlBar(a,b,y,w,k,0);continue}
   const pt=()=>{g.beginPath();g.moveTo(a,y);g.lineTo(2498,y);g.bezierCurveTo(2508,y,2510,y+loop,2512,y+loop);g.bezierCurveTo(2522,y+loop,2526,y,2540,y)};pt();g.strokeStyle='rgba(255,120,30,.3)';g.lineWidth=w+7;g.stroke();pt();g.strokeStyle=SK.heat(k);g.lineWidth=w;g.stroke();g.strokeStyle='rgba(255,248,214,.5)';g.lineWidth=w*.3;g.stroke()}g.lineCap='butt';g.restore()}
 STANDS.forEach(([x,k],i)=>{if(inView(x,y,80))mlStand(x,y,k==='H',1,max(1.6,7-i*.7),bar&&x>xa&&x<xb?.84-i*.01:0,busy||bar,1)});
 if(!inView(2768,600,240))return;mlB('vvb',2644,412,2894,790,mlBedP,{rust:.5});
 const fl=rate('o:vv'),W=1.2,st=RM||fl<.01?0:T/W,f=st-floor(st),lift=f<.4?ease(f/.4):1,nb=min(18,Math.round(Math.sqrt(fl)*3)+(busy?3:0));
 if(nb)mlGlow(2640,770-(min(nb,7)+1)*19-26,2896,800,.36);
 for(let r=0;r<nb;r++){const yy=770-(r+lift)*19;if(yy<430)continue;const k=clamp(.7-r*.04,.1,1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(2658,yy+1.8,222,2);mlBar(2656,2880,yy,3.6,k,0)}
 mlLamp(2656,776,fl>.01||busy)};

/* ================= water quench ================= */
/* a closed cooling box round the pass line y: x0–x1, from yt to yb on the screen; a long window shows bar, tubes and water */
function mlQuP(q,P,x0,x1,y,yt,yb,n){const w=x1-x0,H=yb-y+20,d=yb-H-yt;mlBox(q,P,x0,yb-d,w,d,H,P.f?P.b:P.wa,{r:P.f?9:4,riv:12});
 /* header with a branch to every cooling tube */const hy=yt+d*.5;mlPipe(q,[[x0+7,hy],[x1-7,hy]],7,P.f?'#8fd0ea':lkL(P.wa,.25));for(let i=0;i<n;i++){const x=x0+12+i*((w-24)/(n-1));mlPipe(q,[[x,hy],[x,yt+d+3]],3,P.f?'#8fd0ea':lkL(P.wa,.25));q.fillStyle=P.ac;circ(x,hy,2.2,q);q.fill()}
 q.fillStyle=P.f?LAE:'#1b2227';rr(x0+5,y-11,w-10,22,P.f?8:3,q);q.fill();q.fillStyle=mlLG(q,0,y-9,0,y+9,['#1d3f55','#2f6d92','#1c4259']);rr(x0+7,y-9,w-14,18,P.f?6:2,q);q.fill();
 for(let i=0;i<n;i++){const x=x0+12+i*((w-24)/(n-1));q.fillStyle=mlLG(q,0,y-7,0,y+7,[lkL(P.st,-.1),lkL(P.st,.45),lkL(P.st,-.4)]);rr(x-4.4,y-7.5,8.8,15,2,q);q.fill()}
 /* foot: drain, gauges */if(yb-y>18){const by=(y+11+yb)/2;for(let i=0;i<3;i++){const x=x0+w*(.2+i*.12);q.fillStyle='#ffffff';circ(x,by,3.4,q);q.fill();q.strokeStyle=P.dk;q.lineWidth=1.2;circ(x,by,3.4,q);q.stroke();q.beginPath();q.moveTo(x,by);q.lineTo(x+1.8,by-1.6);q.stroke()}q.fillStyle=lkL(P.f?P.st:P.wa,-.45);rr(x0+w*.58,by-3,w*.32,6,2,q);q.fill();q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=1;q.beginPath();for(let i=1;i<6;i++){q.moveTo(x0+w*(.58+.32*i/6),by-3);q.lineTo(x0+w*(.58+.32*i/6),by+3)}q.stroke()}
 q.fillStyle=P.ac;q.fillRect(x0+2,yb-4.4,w-4,2)}
/* water and steam over the bar in the window */
function mlQuW(x0,x1,y,on){g.fillStyle=on?'rgba(90,190,240,.30)':'rgba(70,150,200,.18)';g.fillRect(x0+7,y-9,x1-x0-14,18);if(on&&!RM){g.fillStyle='rgba(225,248,255,.8)';SK.parts(16,1.6,x0,T,(f,a,b)=>{g.fillRect(x0+9+a*(x1-x0-20),y+(b<.5?-1:1)*(8-f*6),1.3,2.4)})}g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0+9,y-8,x1-x0-18,1.6)}
LK.drawTC=()=>{if(!B_('tc')||!inView(POS.tc.x,POS.tc.y,160))return;const y=600,rn=mlRun('tc',!!NODE.tc.cur,.4),xa=lerp(2926,3126,rn.t),xb=lerp(2926,3126,rn.h),busy=xb>xa+1;
 mlB('tc',2924,540,3132,644,(q,P)=>{mlTab(q,P,2930,2950,y,9,8,6);mlTab(q,P,3070,3126,y,9,9,6);mlQuP(q,P,2950,3070,y,548,634,8);/* the cones where the bar goes in and comes out */for(const s of[0,1]){const X=s?3070:2950;q.fillStyle=mlLG(q,0,y-10,0,y+10,[lkL(P.st,.3),P.st,lkL(P.st,-.5)]);q.beginPath();q.moveTo(X,y-9);q.lineTo(X+(s?9:-9),y-5);q.lineTo(X+(s?9:-9),y+5);q.lineTo(X,y+9);q.fill()}});
 if(busy){if(xa<2950)mlGlow(2920,y-20,2966,y+22,.5);mlClipX(xa,xb);mlBar(2930,2960,y,6,.8,0);for(let x=2960;x<2990;x+=5)mlBar(x,x+5,y,6,lerp(.8,.12,(x-2958)/30),0);mlBar(2990,3060,y,6,.12,0);for(let x=3060;x<3120;x+=6)mlBar(x,x+6,y,6,lerp(.12,.42,(x-3057)/60),0);mlBar(3120,3126,y,6,.42,0);g.restore()}
 mlQuW(2950,3070,y,busy);
 if(busy){for(let i=0;i<8;i++){g.fillStyle='rgba(235,250,255,.7)';circ(2962+i*13.7,y-8.5,1.5);g.fill()}mlSteam(2952,3064,560,16,.35,6,52,13,.42);mlSteam(3066,3084,592,4,.5,16,34,9,.4)}mlLamp(3062,584,busy,'#4fd8ff')};

/* ================= wire-rod mill: finishing block, water box, laying head, cooling conveyor, reforming tub ================= */
const MLF=[2822,2862,2902,2942,2982];
function mlStelP(q,P){const y=150;mlTab(q,P,2616,2632,y,6,7,5);mlTab(q,P,2734,2756,y,6,7,5);mlTab(q,P,2676,2692,y,6,7,5);
 /* finishing block: motor and gear behind, the ring rolls in pairs, each pair turned the other way */
 mlBox(q,P,2630,150,48,26,44,P.b,{r:P.f?7:3,riv:8});q.fillStyle='rgba(0,0,0,.25)';rr(2637,124,36,5,2,q);q.fill();mlLie(q,2638,2668,118,8.5,P.mo,{fin:4});q.fillStyle='#1b1715';rr(2634,y-12,40,24,P.f?5:2,q);q.fill();q.fillStyle='#2a1209';q.fillRect(2634,y-2.6,40,5.2);
 for(let i=0;i<6;i++){const x=2638.6+i*6.4,s=i%2?1:-1;for(const t of[-1,1]){q.save();q.translate(x+s*t*1.2,y+t*6.4);q.rotate(s*.35);q.fillStyle=mlLG(q,-2.5,0,2.5,0,[lkL(P.st,.45),P.st,lkL(P.st,-.5)]);rr(-2.4,-4.2,4.8,8.4,1.6,q);q.fill();q.restore()}}
 q.fillStyle=P.ac;q.fillRect(2631,171,46,2.4);
 /* water box */mlQuP(q,P,2688,2736,y,124,174,4);
 /* conveyor: deck, side rails, five fan houses in front */
 mlBox(q,P,2800,130,200,68,22,P.b2,{r:4});q.fillStyle=P.f?'#7f8f9b':'#211e1e';q.fillRect(2804,113,192,58);for(let x=2808;x<2994;x+=8){q.fillStyle=lkL(P.st,-.25);q.fillRect(x,115,3.4,54);q.fillStyle='rgba(255,255,255,.18)';q.fillRect(x,115,1,54)}
 for(const Y of[109,171]){q.fillStyle=P.b;rr(2798,Y,204,5.4,2.4,q);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(2800,Y+.6,200,1.2)}
 for(const x of MLF){q.fillStyle=lkL(P.b2,-.25);rr(x-14,177,28,20,4,q);q.fill();q.fillStyle=P.f?'#ffffff':P.st;circ(x,187,8.6,q);q.fill();q.fillStyle='#1f262c';circ(x,187,7.2,q);q.fill()}
 /* reforming tub: the coil grows round its mandrel */
 q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(3040,170,27,10,0,0,TAU);q.fill();mlCyl(q,P,3040,166,22,12,P.b,{});mlCoil(q,3040,153,18,17,P.f?'#a08d7e':'#8a7362');mlCyl(q,P,3040,136,5.5,12,P.st,{dome:4});for(const s of[-1,1]){mlBox(q,P,3040+s*25-3.5,160,7,8,38,P.b2,{r:2})}q.fillStyle=P.ac;q.fillRect(3015,122,50,3)}
/* a coil of wire standing on its end */
function mlCoil(q,x,y,r,H,c){lkCyl(q,x,y,r,H/OK,c,{});q.strokeStyle='rgba(20,12,8,.42)';q.lineWidth=1;for(let h=2.4;h<H;h+=2.6){q.beginPath();q.ellipse(x,y-h,r,r*.36,0,.05,PI-.05);q.stroke()}q.strokeStyle='rgba(255,236,214,.35)';for(let h=3.5;h<H;h+=5.2){q.beginPath();q.ellipse(x,y-h,r,r*.36,0,PI*.55,PI*.93);q.stroke()}
 q.strokeStyle='rgba(30,18,12,.45)';for(const k of[.86,.72,.6]){q.beginPath();q.ellipse(x,y-H,r*k,r*k*.36,0,0,TAU);q.stroke()}q.fillStyle='#1c1614';q.beginPath();q.ellipse(x,y-H,r*.46,r*.17,0,0,TAU);q.fill();q.fillStyle='#cfd6dc';for(const a of[.5,2.1])q.fillRect(x+Math.cos(a)*r-1,y-H+Math.sin(a)*r*.36,2.4,H)}
LK.drawStel=()=>{if(!B_('stel')||!inView(POS.stel.x+150,150,360))return;const y=150,rn=mlRun('stel',!!NODE.stel.cur,1.1),xa=lerp(2610,2998,rn.t),xb=lerp(2610,2998,rn.h),any=xb>xa+1,busy=any&&xa<2758&&xb>2640,P=mlP();mlB('stel',2608,92,3076,204,mlStelP);
 if(any&&xa<2758){mlGlow(max(2606,xa),y-14,min(2770,xb),y+18,.45);mlClipX(xa,xb);mlBar(2616,2630,y,4,.8,0);mlBar(2634,2674,y,3.6,.8,0);mlBar(2678,2688,y,3.4,.7,0);mlBar(2694,2730,y,3,.7,0);mlBar(2736,2758,y,3,.7,0);g.restore();mlQuW(2688,2736,y,1)}
 if(busy&&!RM){g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<6;i++){const u=(T*3+i*.37)%1;g.fillRect(2636.6+i*6.4,y-10+u*6,3,1);g.fillRect(2636.6+i*6.4,y+3+u*6,3,1)}}
 /* conveyor: the rings slide along exactly as before; five colours at a time keep it cheap */
 {const sr=stelRun(),a=RM||!sr?.4:T*(lv('stelmor')?12:6);for(const x of MLF)mlSpin(x,187,7,a,P.f?'rgba(222,232,238,.95)':'rgba(176,186,194,.9)',4)}
 if(any&&xb>2804){if(xa<2860)mlGlow(2770,106,min(2930,xb+20),196,.5);const off=RM?0:(T*14)%5;g.save();g.beginPath();g.rect(max(2804,xa),112,min(2996,xb)-max(2804,xa),64);g.clip();for(let b=0;b<9;b++){g.beginPath();let m=0;for(let i=-2+b*5;i<min(42,3+b*5);i++){const x=2800+i*5+off;m=x;g.moveTo(x+22,y-8);g.ellipse(x,y-8,22,26,0,0,TAU)}g.strokeStyle=SK.heat(clamp(.66-(m-2806)/200*.55,.08,1));g.lineWidth=1.7;g.stroke()}g.restore();mlB('stlr',2796,166,3004,180,(q,P)=>{q.fillStyle=P.b;rr(2798,171,204,5.4,2.4,q);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(2800,171.6,200,1.2)})}
 /* laying head: the tilted cone that throws the rod into rings */
 mlS('layh',[30,38,28,34],2772,y,(q,P)=>{mlBox(q,P,-20,14,40,12,8,P.dk,{r:2.5});q.fillStyle=lkL(P.b2,-.1);q.beginPath();q.moveTo(-13,20);q.lineTo(-9,-8);q.lineTo(11,-8);q.lineTo(15,20);q.fill();mlLie(q,-24,-6,-1,12,P.mo,{fin:4,face:0});const k=q.createRadialGradient(-8,-9,3,0,0,24);k.addColorStop(0,lkL(P.st,.6));k.addColorStop(.7,P.f?'#dbe3e9':P.b);k.addColorStop(1,lkL(P.b2,-.35));q.fillStyle=k;q.beginPath();q.ellipse(1,0,19,22,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1.3;q.beginPath();q.ellipse(1,0,18,21,0,PI*.8,PI*1.6);q.stroke();q.fillStyle='#1c1513';q.beginPath();q.ellipse(2,0,14.6,17.4,0,0,TAU);q.fill();q.fillStyle=P.ac;q.fillRect(-19,27,38,2)});
 {const spin=any&&xa<2790&&xb>2773,a0=RM?0:T*14*(spin?1:0);if(spin)mlGlow(2750,y-24,2796,y+24,.5);g.strokeStyle=spin?SK.heat(.75):'#8a6a58';g.lineWidth=2.4;g.beginPath();for(let s=0;s<=1;s+=.05){const a=a0+s*TAU*1.5,r=3+s*12;const X=2773+Math.cos(a)*r,Y=y+Math.sin(a)*r*1.12;s?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}
 if(busy){mlSteam(2692,2732,132,5,.45,26,30,8,.35)}mlLamp(2672,133,busy);mlLamp(2997,184,stelRun())};

/* ================= mesh welding ================= */
const MLN=[120,134,148,162,176,190,204,218];
function mlNettP(q,P){/* pay-off stands with wire coils */for(const y of[140,196]){mlCyl(q,P,3196,y+12,17,4,P.dk,{});mlCoil(q,3196,y+8,15,14,'#a07b5e');mlCyl(q,P,3196,y-5,3,9,P.st,{})}
 /* mesh table with side beams and legs */q.fillStyle=P.f?'#b4c0ca':'#25211f';q.fillRect(3332,108,78,126);for(let x=3338;x<3408;x+=14){q.fillStyle=lkL(P.st,-.15);q.fillRect(x,110,4,122);q.fillStyle='rgba(255,255,255,.25)';q.fillRect(x,110,1.2,122)}for(const y of[105,230]){mlBox(q,P,3330,y,84,4,y>200?8:4,P.b,{r:2})}
 for(const x of[3340,3398]){q.fillStyle=lkL(P.dk,-.1);q.fillRect(x,234,6,9)}
 /* wire straightener: a long box, one pair of rolls per wire */mlBox(q,P,3220,112,24,114,16,P.b,{r:P.f?7:3,ac:P.ac});for(const y of MLN){q.fillStyle='rgba(0,0,0,.35)';rr(3224,y-9.5,16,7,2,q);q.fill();for(const x of[3228,3236])mlEnd(q,x,y-6,2.9,P.st)}}
/* the welding portal: two posts, a beam with the transformers, copper heads over every wire */
function mlNetG(q,P){for(const y of[96,232])mlBox(q,P,3306,y+4,28,12,20,P.b2,{r:2.5});q.fillStyle='rgba(0,0,0,.28)';q.fillRect(3312,114,20,126);mlBox(q,P,3303,106,17,130,16,P.b,{r:P.f?6:3,ac:P.ac});
 for(const y of MLN){q.fillStyle=lkL(P.mo,-.05);rr(3305.5,y-10.5,12,8.5,2,q);q.fill();q.fillStyle='rgba(255,255,255,.35)';q.fillRect(3306.5,y-10.2,10,1.2);/* arm and electrode */q.fillStyle=lkL(P.cu,-.25);rr(3315,y-6,11,5,1.5,q);q.fill();q.fillStyle=mlLG(q,3316,0,3325,0,[lkL(P.cu,.4),P.cu,lkL(P.cu,-.35)]);rr(3316,y-5.4,8.4,5.6,1.5,q);q.fill()}if(!P.f)mlHaz(q,3304,227,15,4)}
LK.drawNett=()=>{if(!B_('nett')||!inView(POS.nett.x,POS.nett.y,200))return;const busy=!!NODE.nett.cur,W=.9,st=RM?.5:T/W,f=st-floor(st),adv=busy?(f<.35?ease(f/.35):1):0,step=16,off=busy?MLE.nett=(floor(st)%1000+adv)*step:MLE.nett||0/* a stopped line stays where it stopped */,ys=MLN;
 mlB('nett',3172,90,3420,250,mlNettP);
 g.fillStyle='rgba(0,0,0,.28)';for(const y of ys)g.fillRect(3244,y+2,168,1.6);for(let x=3330+(off%step);x<3412;x+=step)g.fillRect(x+1,ys[0]-3,2,ys[7]-ys[0]+10);
 for(const y of ys){g.fillStyle='#b98358';g.fillRect(3244,y-1.2,168,2.6);g.fillStyle='rgba(255,232,204,.6)';g.fillRect(3244,y-1.2,168,.9)}
 for(let x=3330+(off%step);x<3412;x+=step){g.fillStyle='#c9976b';g.fillRect(x-1.2,ys[0]-6,2.6,ys[7]-ys[0]+12);g.fillStyle='rgba(255,238,214,.65)';g.fillRect(x-1.2,ys[0]-6,.9,ys[7]-ys[0]+12)}
 mlB('netg',3296,82,3344,256,mlNetG,{rust:.4});
 const fl=busy&&f>.4&&f<.8;if(fl){for(const y of ys){mlGlow(3307,y-13,3333,y+13,.95,'#bfe0ff');g.fillStyle='#ffffff';circ(3320,y,2);g.fill()}mlGlow(3290,90,3350,250,.22,'#bfe0ff');if(!RM)SK.parts(12,3.4,51,T,(u,a,b)=>{const y=ys[floor(b*7.99)];g.fillStyle=`rgba(255,226,150,${1-u})`;g.fillRect(3320+(a-.5)*26*u,y+u*u*14-3*u,1.6,1.6)})}
 mlLamp(3311,236,busy)};

/* ================= cut & bend ================= */
function mlKobP(q,P){mlTab(q,P,3262,3418,890,13,9,9);
 /* the shear over the roller table */mlBox(q,P,3334,898,30,14,34,P.b,{r:P.f?6:3,riv:7});q.fillStyle='#1d1917';rr(3338,883,22,19,2,q);q.fill();q.fillStyle=mlLG(q,3339,0,3359,0,[lkL(P.st,.5),P.st,lkL(P.st,-.35)]);q.beginPath();q.moveTo(3339,883);q.lineTo(3359,883);q.lineTo(3359,888);q.lineTo(3339,892);q.fill();mlLie(q,3336,3362,872,6,P.mo,{fin:4});if(!P.f)mlHaz(q,3335,906,28,4);
 for(const x of[3300,3380]){q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(x+2,979,25,8,0,0,TAU);q.fill();mlCyl(q,P,x,972,22,13,P.b,{top:P.st});q.fillStyle=P.ac;q.beginPath();q.ellipse(x,971,22.4,8,0,.1,PI-.1);q.lineTo(x-22,967.6);q.ellipse(x,967.6,22.4,8,0,PI-.1,.1,true);q.fill();
  q.fillStyle=mlLG(q,x-20,950,x+20,970,[lkL(P.st,.4),P.st,lkL(P.st,-.2)]);q.beginPath();q.ellipse(x,960,21.5,13.5,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1.2;q.beginPath();q.ellipse(x,960,20.6,12.8,0,PI*.8,PI*1.7);q.stroke();q.strokeStyle='rgba(0,0,0,.25)';q.beginPath();q.ellipse(x,960,14,8.8,0,0,TAU);q.stroke();for(let i=0;i<8;i++){const a=i*PI/4+.4;eaBolt(q,x+Math.cos(a)*18,960+Math.sin(a)*11.2,.9)}
  mlBox(q,P,x-40,960,12,14,10,P.b2,{r:2})}}
LK.drawKob=()=>{if(!B_('kob')||!inView(POS.kob.x,POS.kob.y,200))return;const n=NODE.kob,busy=!!n.cur,P=mlP(),bar=(a,w)=>{const S=()=>{g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};g.lineCap='round';g.lineJoin='round';g.save();g.translate(1.5,3.5);g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=w;S();g.restore();g.strokeStyle=lkL(C.rebar,-.35);g.lineWidth=w+.8;S();g.strokeStyle=lkL(C.rebar,.18);g.lineWidth=w*.5;g.save();g.translate(-.3,-.8);S();g.restore();g.lineCap='butt';g.lineJoin='miter'};
 mlB('kob',3250,852,3426,994,mlKobP);
 if(busy){for(let i=0;i<4;i++){const y=884+i*3.6;g.fillStyle=lkL(C.rebar,-.35);g.fillRect(3264,y,70,2.8);g.fillStyle=lkL(C.rebar,.25);g.fillRect(3264,y,70,1);const L=20+((n.p*3)%1)*34;g.fillStyle=lkL(C.rebar,-.35);g.fillRect(3364,y,L,2.8);g.fillStyle=lkL(C.rebar,.25);g.fillRect(3364,y,L,1)}}
 for(let i=0;i<2;i++){const x=3300+i*80,y=960,a=busy?n.p*PI/2*(i?-1:1):0,px=x+Math.cos(a)*13,py=y+Math.sin(a)*13*.63;
  if(busy)bar([[x-40,y-3],[x,y-3],[x+Math.cos(a+PI/2)*26,y-3+Math.sin(a+PI/2)*26*.75]],3.6);
  for(const[X,Y,r]of[[x,y,5],[px,py,3.6]]){mlS('pin'+r,[8,14,8,6],X,Y,(q,P)=>mlCyl(q,P,0,0,r,7,P.f?P.dk:lkL(P.st,.1),{}))}
  mlLamp(x+15,y+16,busy)}};

/* ================= endless casting–rolling line ================= */
function mlElQ(q,P){const E=ELG,y=E.y;mlTab(q,P,E.bend+10,E.end-4,y,10,12,8);
 /* looper: guide rolls and the frame behind the loop */
 q.fillStyle=P.f?'#c5cfd7':lkL(P.dk,-.05);rr(E.loop0-4,y-40,E.loop1-E.loop0+8,32,4,q);q.fill();q.fillStyle=lkL(P.b,.1);rr(E.loop0-6,y-43,E.loop1-E.loop0+12,5,2,q);q.fill();for(let i=0;i<4;i++){q.fillStyle='rgba(255,255,255,.12)';q.fillRect(E.loop0+4+i*16,y-36,2,26)}}
function mlElP(q,P){const E=ELG,y=E.y;for(const x of[E.loop0,E.loop1]){mlBox(q,P,x-8,y+10,16,10,8,P.b2,{r:2});mlEnd(q,x,y+7,6,P.st)}
 /* induction heater: copper coils round the bar behind an open front */
 const a=E.heat0,w=E.heat1-a;mlBox(q,P,a,y+8,w,18,46,P.b,{r:P.f?8:4,ac:P.ac});q.fillStyle='#1b1513';rr(a+5,y-13,w-10,26,P.f?6:3,q);q.fill();for(let i=0;i<3;i++){q.fillStyle=lkL(P.dk,.1);rr(a+8+i*21,y-33,16,7,2,q);q.fill()}
 for(let x=a+9;x<a+w-8;x+=8){q.strokeStyle=lkL(P.cu,-.45);q.lineWidth=5;q.beginPath();q.moveTo(x,y-12);q.lineTo(x+2,y+12);q.stroke();q.strokeStyle=P.cu;q.lineWidth=3.4;q.stroke();q.strokeStyle=lkL(P.cu,.5);q.lineWidth=1;q.beginPath();q.moveTo(x-.8,y-12);q.lineTo(x+1,y+4);q.stroke()}
 /* quench */mlQuP(q,P,E.q0,E.q1,y,y-44,y+25,9);
 /* laser gauge, flying shear */mlBox(q,P,E.gauge-7,y+14,14,9,8,P.b2,{r:2});mlBox(q,P,E.gauge-7,y-12,14,7,14,P.f?P.b:P.mo,{r:2.5});
 mlBox(q,P,E.shear-11,y+14,22,12,50,P.b,{r:P.f?6:3});q.fillStyle='#1b1715';rr(E.shear-7,y-12,14,26,2,q);q.fill();q.fillStyle=mlLG(q,E.shear-6,0,E.shear+6,0,[lkL(P.st,.5),P.st,lkL(P.st,-.4)]);q.fillRect(E.shear-6,y-12,12,7);q.fillRect(E.shear-6,y+7,12,7);if(!P.f)mlHaz(q,E.shear-10,y+20,20,4);
 /* bundler */mlBox(q,P,E.bund0,y+8,E.bund1-E.bund0,24,30,P.b2,{r:4});q.fillStyle=P.f?'#9fadb8':'#25211f';q.fillRect(E.bund0+5,y-18,E.bund1-E.bund0-10,20);SK.bundle(q,E.bund0+6,y-13,E.bund1-E.bund0-12,5,[.2,.5,.8],lkL(P.st,-.28));SK.bundle(q,E.bund0+9,y-19,E.bund1-E.bund0-18,3,[.2,.5,.8],lkL(P.st,-.2));
 for(const x of[E.bund0+12,E.bund1-20]){mlBox(q,P,x,y+6,8,6,38,P.b,{r:2})}q.fillStyle=lkL(P.b,.12);rr(E.bund0+8,y-36,E.bund1-E.bund0-16,7,2.5,q);q.fill();if(!P.f)mlHaz(q,E.bund0+2,y+26,E.bund1-E.bund0-4,5)}
LK.drawEndless=()=>{if(!lv('endless')||!B_('strang'))return;const E=ELG,y=E.y,P=mlP(),n=nStr(),on=EL.outE>.02||EL.buf>.05,feed=CAST.flow&&elDiv()<.6,mv=EL.v>.02,cold=P.f?'#9ba6b0':'#4a4643';
 if(!inView((1652+E.end)/2,(SY(n-1)+y)/2,(E.end-1652)/2+80))return;const Q=elPts(),ln=o=>{g.beginPath();Q.forEach((p,i)=>i?g.lineTo(p[0],p[1]+o):g.moveTo(p[0],p[1]+o))};
 const py0=min(SY(n-1),y)-14,py1=max(SY(n-1),y)+22;
 if(inView((1652+E.loop0)/2,(py0+py1)/2,140))mlB('elt'+n,1646,py0,E.loop0+6,py1,(q,P)=>{const S=(o,w,c)=>{q.lineJoin='round';q.strokeStyle=c;q.lineWidth=w;q.beginPath();Q.forEach((p,i)=>i?q.lineTo(p[0],p[1]+o):q.moveTo(p[0],p[1]+o));q.stroke()};S(5,20,lkL(P.b2,-.45));S(0,20,P.b);S(-.6,18.4,lkL(P.b,.2));S(0,14,P.f?'#9fadb8':'#231f1e');q.setLineDash([4,8]);S(0,12,P.st);q.setLineDash([])});
 mlB('elq',E.bend+4,y-46,E.heat0+2,y+22,mlElQ);mlB('els',E.heat1-2,y-14,E.end+2,y+22,mlElQ);
 g.lineJoin='round';g.lineCap='butt';const hot=feed||on;
 if(feed){ln(0);g.strokeStyle='rgba(255,120,30,.25)';g.lineWidth=17;g.stroke()}ln(0);g.strokeStyle=feed?SK.heat(.66):cold;g.lineWidth=8;g.stroke();ln(-2.2);g.strokeStyle=feed?'rgba(255,236,190,.5)':'rgba(255,255,255,.2)';g.lineWidth=2;g.stroke();
 const lk=clamp(EL.buf/max(.01,bufCap()),0,1),hump=6+30*lk,lp=o=>{g.beginPath();g.moveTo(E.loop0,y+o);g.bezierCurveTo(E.loop0+18,y-hump+o,E.loop1-18,y-hump+o,E.loop1,y+o);g.lineTo(E.heat0,y+o)};
 if(hot){lp(0);g.strokeStyle='rgba(255,120,30,.25)';g.lineWidth=17;g.stroke()}lp(0);g.strokeStyle=hot?SK.heat(.66):cold;g.lineWidth=8;g.stroke();lp(-2.2);g.strokeStyle=hot?'rgba(255,236,190,.5)':'rgba(255,255,255,.2)';g.lineWidth=2;g.stroke();
 {const mx=(E.loop0+E.loop1)/2,ly=y-hump*.76;g.fillStyle=lkL(P.st,-.2);g.fillRect(mx-2.4,ly+5,4.8,y+22-ly-5);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(mx-2.4,ly+5,1.2,y+22-ly-5);mlS('lpr',[8,8,8,8],mx,ly+8,(q,P)=>mlEnd(q,0,0,5,P.st))}
 if(on)mlGlow(E.heat0-20,y-34,E.q0+10,y+44,.34);
 const xs=[];for(let i=0;i<E.stN;i++)xs.push(E.st0+i*E.stD);const wd=i=>max(3,7.5-i*.55);
 for(let i=0;i<=E.stN;i++){const a=i?xs[i-1]:E.heat1,b=i<E.stN?xs[i]:E.q0;if(on)mlBar(a,b,y,wd(i),.84-i*.01,0);else{g.fillStyle=cold;g.fillRect(a,y-wd(i)/2,b-a,wd(i))}}
 {const x=E.q1,w=E.bund0-E.q1;if(on)mlBar(x,x+w,y,6,.22,0);else{g.fillStyle=cold;g.fillRect(x,y-3,w,6)}}
 mlB('elm',E.loop0-12,y-54,E.heat1+6,y+38,mlElP,{rust:.6});mlB('eln',E.q0-6,y-50,E.shear+14,y+30,mlElP,{rust:.6});mlB('elo',E.bund0-4,y-40,E.bund1+4,y+36,mlElP,{rust:.6});
 if(on){mlBar(E.heat0+5,E.heat1-5,y,7.5,.86,0);const k=RM?.5:.4+.2*Math.sin(T*8);mlGlow(E.heat0-6,y-24,E.heat1+6,y+26,k);for(let x=E.heat0+9;x<E.heat1-8;x+=8){g.fillStyle=lkL(P.cu,.1);g.fillRect(x+.2,y-5,2.4,10)}}
 xs.forEach((x,i)=>{if(!inView(x,y,60))return;const H=i%2===0;if(H)mlS('elg',[10,16,10,16],x,y-30,(q,P)=>{mlBox(q,P,-8,2,16,8,18,P.mo,{r:2.5})});mlStand(x,y,H,.8,wd(i),on?.84-i*.01:0,mv,0);/* the drive in front of the upright stands */if(!H){mlS('eld',[12,2,12,20],x,y+29,(q,P)=>{mlBox(q,P,-9,8,18,7,8,P.mo,{r:2.5});mlEnd(q,0,10.5,3.6,P.st)});if(mv&&!RM)mlSpin(x,y+39.5,3.4,T*12+i,'#ffffff')}});
 /* quench window, gauge, shear, cut bars */
 if(on)mlBar(E.q0+7,E.q1-7,y,6,.75-.2,0);mlQuW(E.q0,E.q1,y,mv);if(mv)mlSteam(E.q0+4,E.q1-6,y-34,13,.35,17,42,10,.4);
 if(mv){g.strokeStyle=P.f?'rgba(79,216,255,.9)':'rgba(255,59,48,.85)';g.lineWidth=1.4;g.beginPath();g.moveTo(E.gauge,y-12);g.lineTo(E.gauge,y+14);g.stroke()}
 if(on){const L=40,ph=((EL.pos*14)%1+1)%1;mlBar(E.shear-7,E.shear+7,y,5,.2,0);if(ph<.18){const k=1-ph/.18;g.fillStyle=P.st;g.fillRect(E.shear-6,y-9+k*4,12,5);mlGlow(E.shear-14,y-12,E.shear+14,y+14,k*.9,P.f?'#8ff5ea':'#ffd58a')}for(let k=0;k<5;k++){const x=E.shear+14+((k+ph)*L)%(E.bund0-E.shear-16);g.fillStyle='rgba(20,14,12,.55)';g.fillRect(x+L-8,y-3.4,6,7);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(x,y-3,min(L-8,E.bund0-x),1.4)}}
 mlLamp(E.shear+7,y-32,on);mlLamp(E.heat1-6,y-14,on,on?'#ffb547':0);mlLamp((E.loop0+E.loop1)/2,y+22,true,lk>.85?C.danger:0);
 if(lv('pass')){mlS('elqr',[10,14,10,8],E.bund1-11,y+16,(q,P)=>mlBox(q,P,-8,0,16,6,14,P.dk,{r:2}));qrTag(E.bund1-11,y+15,5)}};

/* ================= casting-tech room: power and data cabinets ================= */
LK.drawQA=()=>{if(!zoneBuilt(ZN.qa)||!inView(2040,1380,300))return;const ids=['tdheat','slagdet','ems','hss','insp'],P=mlP(),HC=['#e08a3c','#ff8a20','#4f8fd8',C.hazard,'#7fe0ff'];
 for(let i=0;i<5;i++){const x=QAX[i]-30,y=QAY-34,w=60,h=62,l=lv(ids[i]);if(!l){siteBox(x,y,w,h);continue}
  mlS('qa'+i,[34,40,34,34],QAX[i],QAY,(q,P)=>{mlBox(q,P,-30,16,60,12,49,P.f?P.b:lkL(P.b2,-.05),{r:P.f?7:3});q.fillStyle=HC[i];rr(-27,-19.6,54,2.6,1.3,q);q.fill();q.fillStyle=P.f?LAE:'#15191d';rr(-24,-18,48,28,3,q);q.fill();q.fillStyle='#0d141a';rr(-22,-16,44,24,2,q);q.fill();
   q.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<7;k++){q.fillRect(-22+k*4,14,2.4,9)}q.strokeStyle='rgba(0,0,0,.25)';q.lineWidth=1;q.beginPath();q.moveTo(9,12);q.lineTo(9,27);q.stroke();q.fillStyle=P.st;q.fillRect(12,17,2.4,6);for(let k=0;k<3;k++){q.fillStyle='rgba(0,0,0,.25)';rr(-20+k*15,-31,11,6,2,q);q.fill()}
   if(i<3)mlCyl(q,P,20,-26,4,8,P.f?P.st:P.cu,{});q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-29,25.4,58,2.4)});
  const sx=x+8,sy=y+18,sw=w-16,sh=24;mlGlow(sx-10,sy-8,sx+sw+10,sy+sh+10,.12,HC[i]);
  if(i===0){const k=shOn()&&CAST.tm>.1?[0,.5,.8,1][l]:0;g.fillStyle=rgba('#ff8a20',.3+.6*k*(RM?1:.75+.25*Math.sin(T*5)));g.fillRect(sx+3,sy+sh-6,(sw-6)*max(.15,k),3);g.strokeStyle='#e0904a';g.lineWidth=1.6;for(let j=0;j<4;j++){g.beginPath();g.arc(sx+sw/2,sy+13,3+j*2.6,PI,TAU);g.stroke()}}
  else if(i===1){lkPut(lkCache('mlir',44,24,0,0,q=>{q.fillStyle=mlLG(q,0,0,44,0,['#1a0a40','#5a1a80','#ff8a20','#ffe08a','#ff8a20','#5a1a80','#1a0a40']);rr(0,0,44,24,2,q);q.fill()}),sx,sy);const Lc=LADLES.find(a=>a.state==='cast');if(Lc&&Lc.sm>0&&Lc.steel/Lc.sm<.08&&Lc.steel>.01){g.fillStyle='#ffffff';circ(sx+sw/2,sy+sh-6,3);g.fill()}}
  else if(i===2){const a=RM?0:T*4;g.strokeStyle='#6fb0ff';g.lineWidth=1.4;for(let k=0;k<3;k++){g.beginPath();g.ellipse(sx+sw/2,sy+sh/2,5+k*5,3+k*3,0,a+k*.8,a+k*.8+PI*1.5);g.stroke()}}
  else if(i===3){g.strokeStyle='#5fd38d';g.lineWidth=1.5;g.beginPath();for(let k=0;k<=sw-2;k+=4){const v=Math.sin(k*.4+(RM?0:T*3))*4+Math.sin(k*.13)*3;k?g.lineTo(sx+1+k,sy+sh/2+v):g.moveTo(sx+1,sy+sh/2+v)}g.stroke()}
  else{g.fillStyle='#7b858e';g.fillRect(sx+3,sy+8,sw-6,8);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(sx+3,sy+8,sw-6,2);const nd=min(4,Math.round(P3.dq*40));g.strokeStyle='#ff3b30';g.lineWidth=1.2;for(let k=0;k<nd;k++){circ(sx+8+k*8,sy+12,3);g.stroke()}if(!RM){g.fillStyle='rgba(127,224,255,.5)';g.fillRect(sx+3+((T*18)%(sw-8)),sy+4,1.6,16)}}
  g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.moveTo(sx+4,sy);g.lineTo(sx+16,sy);g.lineTo(sx+6,sy+sh);g.lineTo(sx,sy+sh);g.lineTo(sx,sy+9);g.fill();mlLamp(x+w-9,y+h-9,RM||Math.sin(T*3+i)>-.5)}};

/* ================= by-products ================= */
const MLY={r:'#c65a28',b:'#3f7fc0'};
LK.drawByp=()=>{if(!AUTO()||!inView(2720,1360,440))return;const B=BYPG,y0=B.y0,y1=B.y1,ym=(y0+y1)/2,arc=F.arc>0?F.arc:0,P=mlP(),yo=min(WH,WHM)-12,hR=P.f?'#eab48f':MLY.r,hB=P.f?'#9cc6ea':MLY.b;
 /* slag → cement: heap, crusher under its hopper, enclosed belt, ball mill, silo */
 {const l=lv('slagmill'),X=B.slag;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else if(inView((X.x0+X.x1)/2,ym,170)){const run=F.rate>0,mx=X.x0+130,mw=82,my=ym-8;
  mlB('bys',X.x0-4,y0-16,X.x1+4,y1+4,(q,P)=>{q.save();q.translate(X.x0+34,ym+22);q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(3,4,36,13,0,0,TAU);q.fill();q.restore();
    for(let i=0;i<64;i++){const u=i/64,a=hsh(i*3.7)*TAU,r=(1-u)*32,px=X.x0+34+Math.cos(a)*r,py=ym+24+Math.sin(a)*r*.36-u*34,s=3.4+hsh(i*1.9)*3.6,c=['#6f6a66','#8a8278','#57524e','#9a9084'][i&3];q.fillStyle=lkL(c,-.35);circ(px+.8,py+1,s,q);q.fill();q.fillStyle=lkL(c,(Math.cos(a)<0?.16:-.08));circ(px,py,s,q);q.fill();q.fillStyle='rgba(255,255,255,.22)';circ(px-s*.3,py-s*.35,s*.35,q);q.fill()}
    mlBox(q,P,X.x0+70,ym+4,36,20,26,P.b,{r:3,riv:7,ac:P.ac});q.save();q.translate(X.x0+88,ym-14);q.fillStyle=mlLG(q,-20,0,20,0,[lkL(P.st,.35),P.st,lkL(P.st,-.45)]);q.beginPath();q.moveTo(-21,-14);q.lineTo(21,-14);q.lineTo(9,6);q.lineTo(-9,6);q.fill();q.fillStyle='#2a2522';q.beginPath();q.ellipse(0,-14,21,6.5,0,0,TAU);q.fill();q.strokeStyle=lkL(P.st,.4);q.lineWidth=1.8;q.beginPath();q.ellipse(0,-14,21,6.5,0,0,TAU);q.stroke();for(let i=0;i<9;i++){q.fillStyle=i%2?'#7a736c':'#968d82';circ((hsh(i)-.5)*28,-14+(hsh(i+4)-.5)*6,3.4,q);q.fill()}q.restore();
    /* belt tube */lkPipe(q,[[X.x0+104,ym+14,0],[X.x0+134,ym-6,0]],10,P.b2);
    /* mill bearings and drive */for(const x of[mx+2,mx+mw-12])mlBox(q,P,x,my+18,12,10,18,P.b2,{r:2});mlLie(q,mx,mx+mw,my,16,P.f?'#dfe6ec':P.st,{bands:[[mx+12,6,P.b],[mx+mw-22,8,P.dk]]});mlLie(q,mx+mw-26,mx+mw-4,my+22,6,P.mo,{fin:3.6});
    /* silo */q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(X.x1-24,ym+34,23,8,0,0,TAU);q.fill();for(const s of[-13,13]){q.fillStyle=P.dk;q.fillRect(X.x1-24+s-2,ym+14,4,20)}if(P.f)mzCyl(q,X.x1-24,ym+22,20,58,MZW,.36);else{lkCone(q,X.x1-24,ym+30,6,20,18,lkL('#c9c3b4',-.15));lkCyl(q,X.x1-24,ym+19,20,84,'#c9c3b4',{bands:[[14,5,P.ac],[60,3]],dome:14})}
    mlPipe(q,[[mx+mw,my],[X.x1-48,my],[X.x1-48,ym-36],[X.x1-30,ym-36]],5,P.st)});
  const ph=RM||!run?0:(T*2)%1;g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<6;k++){const a=((k+ph)/6)*PI,yy=my-Math.cos(a)*14;g.fillRect(mx+20,yy-1,mw-44,1.8*max(.3,Math.sin(a)))}
  if(run&&!RM){const s=glowSpr('#d8d0be');SK.parts(7,.6,31,T,(f,a)=>{const R=5+f*10;g.globalAlpha=.3*(1-f);g.drawImage(s,mx+20+a*40-R,my-18-f*22-R,2*R,2*R)});g.globalAlpha=1}mlLamp(X.x0+100,ym+8,run)}}
 /* district heating: hot and cold mains, a plate heat exchanger, two pumps */
 {const l=lv('dheat'),X=B.heat;if(!l)siteBox(X.x0,y0,X.x1-X.x0,y1-y0);else if(inView((X.x0+X.x1)/2,ym,180)){const hx=X.x0+70,hw=60,sp=20+40*arc,pH=[[X.x0,ym-20],[hx,ym-20]],pC=[[X.x0,ym+20],[hx,ym+20]],oH=[[hx+hw+42,ym-22],[X.x1-14,ym-22],[X.x1-14,yo]],oC=[[hx+hw+42,ym+22],[X.x1-34,ym+22],[X.x1-34,yo]];
  mlB('byh'+yo,X.x0-6,y0-10,X.x1+4,yo+8,(q,P)=>{mlPipe(q,oC,9,hB);mlPipe(q,oH,9,hR);mlPipe(q,pH,9,hR);mlPipe(q,pC,9,hB);for(const y of[ym-20,ym+20]){mlBox(q,P,X.x0-4,y+4,14,9,15,P.b2,{r:2.5});eaBolt(q,X.x0+3,y+9,1.4)}for(const k of[0,1])mlPipe(q,[[hx+hw,ym-22+44*k],[hx+hw+30,ym-22+44*k]],8,k?hB:hR);
    mlBox(q,P,hx,ym+22,hw,12,62,P.b2,{r:3});for(let k=0;k<11;k++){const x=hx+8+k*4.2,c=k%2?hR:hB;q.fillStyle=mlLG(q,x,0,x+3.4,0,[lkL(c,.35),c,lkL(c,-.35)]);q.fillRect(x,ym-24,3.4,54)}for(const x of[hx-1,hx+hw-8]){mlBox(q,P,x,ym+24,9,11,66,P.b,{r:2});for(const y of[-20,0,22])eaBolt(q,x+4.5,ym+y,1.4)}for(const y of[-14,18]){q.fillStyle=mlLG(q,0,ym+y,0,ym+y+3,[lkL(P.st,.4),lkL(P.st,-.4)]);q.fillRect(hx-3,ym+y,hw+6,3)}
    for(const k of[0,1])mlPump(q,P,hx+hw+30,ym-22+44*k,12,k?hB:hR)});
  if(arc>0){mlFlow(pH,7,'rgba(255,214,130,.85)',sp);mlFlow(pC,7,'rgba(205,232,255,.85)',sp);mlFlow(oH,7,'rgba(255,214,130,.85)',sp);mlFlow(oC,7,'rgba(205,232,255,.85)',sp)}
  for(const k of[0,1])mlSpin(hx+hw+27,ym-22+44*k,9,RM?0:T*(arc>0?8+arc*10:0),'rgba(255,255,255,.75)',3);mlLamp(hx+hw/2,ym-29,arc>0)}}
 /* CO₂ capture: absorber, stripper, compressor, tank */
 {const l=lv('co2'),X=B.co2;if(!l)siteBox(X.x0,y0-6,X.x1-X.x0,y1-y0+6);else if(inView((X.x0+X.x1)/2,ym,180)){const ax=X.x0+34,sx=X.x0+92,by=y1-12,run=arc>0,cx=X.x0+128,cw=50,tx=X.x0+186,tw=56,c1=P.f?'#eef2f5':lkL(P.st,.1);
  mlB('byc',X.x0-4,y0-24,X.x1+4,y1+6,(q,P)=>{for(const[x,r,h]of[[ax,20,60],[sx,15,49]]){q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.ellipse(x+2,by+3,r+6,(r+6)*.36,0,0,TAU);q.fill();mlCyl(q,P,x,by+1,r+4,5,P.dk,{});if(P.f){mzCyl(q,x,by-4,r,h+8,MZW,.36);mzDome(q,x,by-h-4-8,r*.95,10,MZW,1);for(const z of[10,h-4])mzBand(q,x,by-4-z,r+.5,3,LAT,.36)}else lkCyl(q,x,by-4,r,(h+4)/OK,c1,{bands:[[10,4,P.ac],[45,3,lkL(P.st,-.2)],[(h-8)/OK,3,lkL(P.st,-.2)]],dome:13});/* ladder */q.strokeStyle='rgba(30,34,38,.55)';q.lineWidth=1;q.beginPath();for(const s of[-3,3]){q.moveTo(x+s+r*.3,by);q.lineTo(x+s+r*.3,by-h+4)}for(let z=4;z<h-4;z+=5){q.moveTo(x-3+r*.3,by-z);q.lineTo(x+3+r*.3,by-z)}q.stroke()}
    mlPipe(q,[[ax,by-74],[ax,by-80],[sx,by-80],[sx,by-62]],4.5,P.st);
    mlPipe(q,[[sx+14,by-26],[cx+4,by-26]],4.5,P.st);mlBox(q,P,cx,ym+4,cw,14,30,P.b,{r:4,ac:P.ac});for(const x of[cx+15,cx+35]){q.fillStyle='#20272d';circ(x,ym+1,8.6,q);q.fill();q.strokeStyle='rgba(255,255,255,.4)';q.lineWidth=1.3;circ(x,ym+1,8.6,q);q.stroke()}
    mlPipe(q,[[cx+cw,ym+4],[tx+tw/2,ym+4],[tx+tw/2,ym+14]],4.5,P.f?P.st:P.wa);for(const x of[tx+8,tx+tw-16])mlBox(q,P,x,ym+32,9,8,8,P.dk,{r:1.5});mlLie(q,tx+5,tx+tw-5,ym+22,13,'#eef1f3',{bands:[[tx+9,3,P.wa],[tx+tw-13,3,P.wa]]})});
  for(const x of[cx+15,cx+35])mlSpin(x,ym+1,8,RM?0:T*(run?14:0),'rgba(210,220,228,.9)',4);g.fillStyle=P.f?LAT:'#4f8fd8';for(let k=0;k<l;k++){rr(tx+15+k*9.5,ym+19,7,7,1.6);g.fill()}
  if(run)mlSteam(ax-6,ax+6,by-76,7,.45,41,30,8,.36);mlLamp(cx+cw-6,ym+14,run)}}};

/* ================= robot cells ================= */
/* a painted robot arm: turning foot, two heavy limbs, joints. Returns the tip, as robotArm does (same angles and lengths) */
function mlArm(x,y,a1,a2,L1,L2,col,tool,on){if(mlP().f)return robotArm(x,y,a1,a2,L1,L2,col,tool,on);const ex=x+Math.cos(a1)*L1,ey=y+Math.sin(a1)*L1,tx=ex+Math.cos(a1+a2)*L2,ty=ey+Math.sin(a1+a2)*L2;
 mlS('arf'+col,[16,18,16,14],x,y,(q,P)=>{lkCyl(q,0,6,12,7,P.dk,{});lkCyl(q,0,2,8.6,8,col,{})});g.lineCap='round';
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=7;g.beginPath();g.moveTo(x+3,y+7);g.lineTo(ex+4,ey+9);g.lineTo(tx+3,ty+7);g.stroke();
 const L=(x0,y0,x1,y1,w)=>{g.lineWidth=w;g.strokeStyle=lkL(col,-.42);g.beginPath();g.moveTo(x0,y0+1.4);g.lineTo(x1,y1+1.4);g.stroke();g.lineWidth=w-1.6;g.strokeStyle=col;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.lineWidth=w*.24;g.strokeStyle=lkL(col,.5);g.beginPath();g.moveTo(x0-1,y0-w*.22);g.lineTo(x1-1,y1-w*.22);g.stroke()};L(x,y-3,ex,ey,8);L(ex,ey,tx,ty,6);g.lineCap='butt';
 for(const[X,Y,r]of[[x,y-3,4.6],[ex,ey,4.6],[tx,ty,2.8]]){g.fillStyle='#2b2e33';circ(X,Y+.8,r);g.fill();g.fillStyle='#aeb6be';circ(X,Y,r*.6);g.fill()}
 if(tool==='weld'){g.fillStyle='#d08b4e';circ(tx,ty,2.2);g.fill();if(on){mlGlow(tx-13,ty-13,tx+13,ty+13,RM?.8:.55+.45*Math.sin(T*31),'#cfe6ff');g.fillStyle='#ffffff';circ(tx,ty,1.8);g.fill()}}else{g.fillStyle='#3a3f46';g.fillRect(tx-4.5,ty-1.5,9,3);g.fillRect(tx-4.5,ty,2.2,5);g.fillRect(tx+2.3,ty,2.2,5)}return[tx,ty]}
/* the fence round a cell: back and sides first, the front rail last */
function mlFence(q,P,c,front){const x1=c.x+c.w,y1=c.y+c.h,z=14,ln=(a,b,d,e)=>{const n=max(1,Math.round(hyp(d-a,e-b)/18));if(P.f){q.fillStyle='rgba(150,215,235,.22)';q.beginPath();q.moveTo(a,b);q.lineTo(d,e);q.lineTo(d,e-z);q.lineTo(a,b-z);q.fill();q.fillStyle='rgba(255,255,255,.95)'}else{q.strokeStyle='rgba(38,34,30,.35)';q.lineWidth=.8;q.beginPath();for(let i=0;i<=n*4;i++){const X=lerp(a,d,i/(n*4)),Y=lerp(b,e,i/(n*4));q.moveTo(X,Y);q.lineTo(X,Y-z)}q.stroke()}
  q.strokeStyle=P.f?'#f4f7f9':P.ac;q.lineWidth=2;q.beginPath();q.moveTo(a,b-z);q.lineTo(d,e-z);q.moveTo(a,b-2);q.lineTo(d,e-2);for(let i=0;i<=n;i+=2){const X=lerp(a,d,i/n),Y=lerp(b,e,i/n);q.moveTo(X,Y);q.lineTo(X,Y-z)}q.stroke()};
 if(front){ln(c.x+1,y1-1,x1-1,y1-1)}else{q.fillStyle=P.f?'rgba(255,255,255,.35)':'rgba(20,16,14,.28)';rr(c.x,c.y,c.w,c.h,4,q);q.fill();if(!P.f){q.fillStyle=rgba(P.ac,.5);q.fillRect(c.x+5,c.y+4,c.w-10,1.6);q.fillRect(c.x+5,y1-8,c.w-10,1.6)}ln(c.x+1,c.y+14,x1-1,c.y+14);ln(c.x+1,c.y+14,c.x+1,y1-1);ln(x1-1,c.y+14,x1-1,y1-1)}}
LK.drawRob=()=>{if(!lv('robot')||!inView(3340,1300,240))return;const n=NODE.rob,busy=!!n.cur,p=busy?n.p:0,b=ROBG.bend,w=ROBG.weld,ty=1200,jx=w.x+40,jy=w.y+50,jw=80,jh=50,k=busy?p:0,P=mlP(),RB=P===MLP[0]?'#c98a3a':'#f0842c',RY='#e9b32a';
 mlB('robb',b.x-3,b.y-3,b.x+b.w+3,b.y+b.h+1,(q,P)=>{mlFence(q,P,b,0);mlTab(q,P,b.x+4,b.x+b.w-4,ty,8,10,7);mlBox(q,P,b.x+56,ty+6,40,18,16,P.b,{r:P.f?6:3,ac:P.ac});q.fillStyle=P.st;q.beginPath();q.ellipse(b.x+76,ty,13,8,0,0,TAU);q.fill();mlCyl(q,P,b.x+76,ty+1,5,6,P.f?P.dk:lkL(P.st,.1),{})});
 mlB('robw',w.x-3,w.y-3,w.x+w.w+3,w.y+w.h+1,(q,P)=>{mlFence(q,P,w,0);/* jig */mlBox(q,P,jx-5,jy+4,jw+10,jh+6,8,P.b2,{r:3});q.fillStyle=P.f?'#a9b6c0':'#262120';q.fillRect(jx-1,jy-1,jw+2,jh+4);for(const x of[jx-3,jx+jw-4])for(const y of[jy+4,jy+jh-2])mlBox(q,P,x,y,7,5,6,P.ac,{r:1.5})});
 mlB('robo',3416,w.y+w.h,3440,1434,(q,P)=>{const X=3420,Y=w.y+w.h;q.fillStyle=lkL(P.b2,-.3);q.fillRect(X-2,Y,20,1432-Y);q.fillStyle=P.f?'#a9b6c0':'#231f1e';q.fillRect(X,Y,16,1430-Y);for(let y=Y+3;y<1428;y+=7){q.fillStyle=P.st;q.fillRect(X+1,y,14,3.6);q.fillStyle='rgba(255,255,255,.4)';q.fillRect(X+1,y,14,1)}});
 g.lineCap='round';if(busy){const a=p*PI/2,S=o=>{g.beginPath();g.moveTo(b.x+20,ty-2+o);g.lineTo(b.x+76,ty-2+o);g.lineTo(b.x+76+Math.cos(-a)*26,ty-2+o+Math.sin(-a)*26);g.stroke()};g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=3;S(4);g.strokeStyle=lkL(C.rebar,-.35);g.lineWidth=3.8;S(0);g.strokeStyle=lkL(C.rebar,.3);g.lineWidth=1.3;S(-1)}
 /* the cage grows in the jig: standing ribs, long bars in front */
 {const nl=Math.round(2+k*8),S=(o,c,W)=>{g.strokeStyle=c;g.lineWidth=W;g.beginPath();for(let i=0;i<nl;i++){const x=jx+4+i*(jw-8)/9;g.moveTo(x+o,jy+jh-3+o);g.lineTo(x+o,jy+5+o);g.quadraticCurveTo(x+3+o,jy-4+o,x+6+o,jy+5+o);g.lineTo(x+6+o,jy+jh-7+o)}for(const y of[6,jh/2,jh-6]){g.moveTo(jx+o,jy+y+o);g.lineTo(jx+jw+o,jy+y+o)}g.stroke()};S(2,'rgba(0,0,0,.3)',1.8);S(0,lkL(C.rebar,-.3),2.4);S(-.5,lkL(C.rebar,.3),.9)}g.lineCap='butt';
 const sw=RM?0:Math.sin(T*2.2);mlArm(b.x+b.w-24,b.y+16,2.0-sw*.3,.9,24,20,RB,'grip',busy);mlArm(b.x+30,b.y+b.h-14,-1.2+sw*.3,-.9,24,20,RB,'grip',busy);
 const s2=RM?0:Math.sin(T*3.1),t1=mlArm(w.x+18,w.y+20,.6+s2*.25,.7,26,22,RY,'weld',busy),t2=mlArm(w.x+w.w-16,w.y+w.h-18,-2.4-s2*.25,.6,26,22,RY,'weld',busy);
 if(busy&&!RM)for(const tp of[t1,t2])SK.parts(6,3,tp[0],T,(f,a,bb)=>{g.fillStyle=P.f?`rgba(${200+55*a|0},250,255,${1-f})`:`rgba(255,${210+40*a|0},150,${1-f})`;circ(tp[0]+(a-.5)*16*f,tp[1]+(bb-.5)*16*f+f*f*6,1+(1-f)*.6);g.fill()});
 for(const[i,c]of[[0,b],[1,w]])mlB('robr'+i,c.x-2,c.y+c.h-18,c.x+c.w+2,c.y+c.h+2,(q,P)=>mlFence(q,P,c,1),{rust:.2});for(const c of[b,w])mlLamp(c.x+c.w-4,c.y+c.h-17,true,busy?'#ffb547':'#5fd38d')};

/* ================= scrap sorting line (up to 2035; the laser yard does it later) ================= */
LK.drawSort=()=>{if(FUT()||!AUTO()||!lv('sort')||!inView((SORTG.x0+SORTG.x1)/2,SORTG.y,240))return;const X=SORTG,y=X.y,sp=RM?0:T*(14+6*lv('sort')),hx=X.x0+120,jx=X.x0+190,L=X.x1-40-X.x0;
 mlB('srt',X.x0-6,y-22,X.x1+6,y+24,(q,P)=>{mlTab(q,P,X.x0,X.x1-38,y,10,999,8);q.fillStyle='#27272a';q.fillRect(X.x0,y-8.4,L,17);q.fillStyle='rgba(255,255,255,.07)';q.fillRect(X.x0,y-8.4,L,3);for(const x of[X.x0+2,X.x1-44])mlEnd(q,x,y+12,5,P.st)});
 g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1.2;g.beginPath();for(let s=(sp%14);s<L-4;s+=14){g.moveTo(X.x0+s,y-8);g.lineTo(X.x0+s+4,y);g.lineTo(X.x0+s,y+8)}g.stroke();
 for(let i=0;i<14;i++){const x=((i*27+sp)%L),cu=(i*7)%5===0;if(cu&&x>230)continue;const yy=y+(hsh(i)-.5)*8;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X.x0+x-2.5,yy+2,7,2.6);SK.chunk(g,X.x0+x,yy,cu?3.4:4.6,hsh(i+3),cu?'#d98a48':SK.SCRAPC[i%5])}
 mlB('srh',X.x0+110,y-50,X.x1+6,y+26,(q,P)=>{/* camera and laser hood over the belt */mlBox(q,P,hx,y+8,40,12,16,P.b,{r:3});q.fillStyle='#14181c';rr(hx+4,y-6,32,12,2,q);q.fill();mlBox(q,P,hx-1,y-12,42,14,26,P.b,{r:4,ac:P.ac});q.fillStyle='#1d2328';circ(hx+20,y-10,5.4,q);q.fill();
  /* air jets, copper bin */mlBox(q,P,jx,y-12,11,8,14,P.wa,{r:2});mlPipe(q,[[jx+5,y-24],[jx+5,y-34],[jx-20,y-34]],3.6,lkL(P.wa,.2));mlBox(q,P,jx+20,y-20,36,8,9,'#8a5a34',{r:2});q.fillStyle='#2a1a10';q.fillRect(jx+23,y-28,30,6);
  /* clean scrap bunker */mlBox(q,P,X.x1-42,y+6,44,14,20,P.b2,{r:3,ac:P.ac});q.fillStyle='#201d1c';q.fillRect(X.x1-38,y-12,36,11);for(let i=0;i<9;i++)SK.chunk(q,X.x1-34+i*3.8,y-6-(i%3)*4,4.2,i*.23,SK.SCRAPC[i%5]);mlHaz(q,X.x1-41,y+15,42,4)});
 for(let i=0,m=min(6,1+lv('sort')*2);i<m;i++)SK.chunk(g,jx+26+i*4.6,y-25,3,i*.3,'#d98a48');
 g.fillStyle=rgba('#7fe0ff',RM?.9:.6+.4*Math.sin(T*6));circ(hx+20,y-10,2.6);g.fill();g.fillStyle='rgba(255,70,50,.75)';g.fillRect(hx+43,y-9,1.5,18);mlGlow(hx+36,y-14,hx+52,y+14,.4,'#ff5a40');
 if(!RM&&Math.sin(T*9)>.6)mlGlow(jx+2,y-16,jx+26,y+8,.6,'#eaf6ff')};

/* ================= shadow casters ================= */
/* 5o's group for the mills has the old bodies (drive motors standing free on the floor behind the upright stands): this one takes its place */
DPG.push(A=>{if(B_('vv')){A(dpBox(2650,420,236,362,14));for(const[x,k]of STANDS)if(k==='H')A(dpBox(x-13,650,26,20,18));for(const[x,k]of STANDS)A(dpBox(x-(k==='H'?14:13),616,k==='H'?28:26,16,k==='H'?76:104));A(dpBox(2272,606,24,14,50));A(dpBox(2296,611,350,8,8));A(dpBox(2029,632,252,54,70))}
 if(B_('tc')){A(dpBox(2950,606,120,28,60));A(dpBox(2930,609,196,6,8))}
 if(B_('stel')){A(dpBox(2630,150,48,26,56));A(dpBox(2688,150,48,24,44));A(dpBox(2752,158,40,20,40));A(dpBox(2800,130,200,68,24));A(dpCyl(3040,162,22,40))}
 if(B_('nett')){A(dpBox(3303,106,17,136,34));A(dpBox(3220,112,24,114,26));A(dpBox(3330,112,84,122,10));for(const y of[148,204])A(dpCyl(3196,y,15,24))}if(B_('kob')){A(dpBox(3334,898,30,14,52));A(dpBox(3262,878,156,32,12));for(const x of[3300,3380])A(dpCyl(x,966,22,16))}
 if(lv('endless')&&B_('strang')){const E=ELG,y=E.y;A(dpBox(E.heat0,y+8,E.heat1-E.heat0,18,56));for(let i=0;i<E.stN;i++)A(dpBox(E.st0+i*E.stD-11,y+14,22,13,i%2?80:58));A(dpBox(E.q0,y+4,E.q1-E.q0,21,58));A(dpBox(E.shear-11,y+14,22,12,60));A(dpBox(E.bund0,y+8,E.bund1-E.bund0,24,46));A(dpBox(E.bend+10,y+10,E.end-E.bend-14,8,8))}
 if(AUTO()){const B=BYPG,ym=(B.y0+B.y1)/2;if(zoneBuilt(ZN.qa))['tdheat','slagdet','ems','hss','insp'].forEach((id,i)=>{if(lv(id))A(dpBox(QAX[i]-30,QAY+16,60,12,64))});
  if(lv('slagmill')){const x=B.slag.x0;A(dpBox(x+70,ym+4,36,20,56));A(dpBox(x+130,ym+6,82,18,36));A(dpCyl(B.slag.x1-24,ym+22,18,92));A(dpMound(x+34,ym+22,34,14,40))}
  if(lv('dheat')){const x=B.heat.x0;A(dpBox(x+70,ym+22,60,12,84));for(const k of[0,1])A(dpBox(x+148,ym-14+44*k,30,8,16))}
  if(lv('co2')){const x=B.co2.x0;A(dpCyl(x+34,B.y1-14,18,104));A(dpCyl(x+92,B.y1-14,14,84));A(dpBox(x+128,ym+4,50,14,40));A(dpBox(x+190,ym+24,48,12,30))}
  if(lv('sort')&&!FUT()){const X=SORTG;A(dpBox(X.x0,X.y+2,X.x1-X.x0,15,8));A(dpBox(X.x0+119,X.y+6,42,14,44));A(dpBox(X.x1-42,X.y+6,44,14,24))}}
 if(lv('robot')){const b=ROBG.bend,w=ROBG.weld;A(dpBox(b.x+4,1206,b.w-8,8,8));A(dpBox(b.x+56,1206,40,18,24));A(dpBox(w.x+35,w.y+54,90,56,12));for(const c of[b,w])A(dpBox(c.x,c.y+c.h-2,c.w,2,14))}});
