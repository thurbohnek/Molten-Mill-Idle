/* ---------- (19.12, Ørjan) the buy-pad guide: "what do all the looks of the buy squares mean" ----------
   A page inside the menu (Settings → Buy pads, or the link at the bottom of Production). Every look a pad can have
   (src/5_draw.js drawUpPads / drawPadDots) is drawn here small, with the same colours and shapes, and explained.
   The pictures are still; the text says which parts move in the game. */
function pkDraw(cv,o){const dpr=Math.min(2,window.devicePixelRatio||1),W=64;cv.width=W*dpr;cv.height=W*dpr;const q=cv.getContext('2d');q.scale(dpr,dpr);q.translate(W/2,W/2);
 const s=o.s||22,rd=o.row?8:11,R=(x,y,w,h,r)=>{q.beginPath();q.roundRect?q.roundRect(x,y,w,h,r):q.rect(x,y,w,h)};
 const T=(t,x,y,f,c)=>{q.font='800 '+f+'px '+FONT;q.fillStyle=c;q.textAlign='center';q.textBaseline='middle';q.fillText(t,x,y)};
 if(o.maks){q.fillStyle='rgba(22,25,32,.85)';R(-14,-14,28,28,8);q.fill();q.strokeStyle=rgba(C.good,.75);q.lineWidth=2;R(-14,-14,28,28,8);q.stroke();q.beginPath();q.moveTo(-6,0);q.lineTo(-2,4);q.lineTo(7,-5);q.stroke();return}
 q.fillStyle='rgba(0,0,0,.35)';R(-s+2,-s+3,2*s,2*s,rd);q.fill();
 q.fillStyle=o.bld?'rgba(14,32,52,.95)':o.pres?'rgba(40,32,10,.94)':o.urg?'rgba(44,16,14,.95)':'rgba(22,25,32,.94)';R(-s,-s,2*s,2*s,rd);q.fill();
 if(o.ring){q.strokeStyle=rgba(C.hazard,.6);q.lineWidth=2.5;R(-s-4,-s-4,2*s+8,2*s+8,rd+3);q.stroke()}
 if(o.paid){q.save();R(-s,-s,2*s,2*s,rd);q.clip();q.fillStyle=rgba(C.good,.75);q.fillRect(-s,s-2*s*o.paid,2*s,2*s*o.paid);q.restore()}
 if(o.urg){q.strokeStyle=C.danger;q.lineWidth=3;R(-s,-s,2*s,2*s,rd);q.stroke();q.fillStyle=C.danger;q.beginPath();q.arc(s-2,-s+2,6,0,TAU);q.fill();q.fillStyle='#fff';q.fillRect(s-3,-s-1.5,2,5);q.fillRect(s-3,-s+4.5,2,2)}
 else{q.setLineDash([6,4]);q.strokeStyle=o.aff?C.hazard:o.bld?'rgba(111,183,255,.75)':'rgba(244,241,234,.5)';q.lineWidth=2.5;R(-s,-s,2*s,2*s,rd);q.stroke();q.setLineDash([])}
 q.save();q.translate(0,-6);q.strokeStyle=q.fillStyle=C.hazard;q.lineWidth=2.2;q.lineCap='round';q.lineJoin='round';
 if(o.next)T('NEXT',0,0,9.5,C.good);
 else if(o.hire){for(let i=0;i<3;i++){const hx=-10+i*10;if(i<1){q.fillStyle='#e84d3a';q.beginPath();q.arc(hx,-3,3,0,TAU);q.fill();R(hx-4,1,8,6,2);q.fill()}else{q.strokeStyle='rgba(244,241,234,.6)';q.lineWidth=1.2;q.setLineDash([2,2]);q.beginPath();q.arc(hx,-3,3,0,TAU);q.stroke();R(hx-4,1,8,6,2);q.stroke();q.setLineDash([])}}}
 else if(o.bld){q.strokeStyle=C.prem;q.lineWidth=2;q.strokeRect(-9,-7,18,14);q.beginPath();q.moveTo(0,-4);q.lineTo(0,4);q.moveTo(-4,0);q.lineTo(4,0);q.stroke()}
 else if(o.pres){q.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?4.5:10;q.lineTo(Math.cos(a)*r,Math.sin(a)*r)}q.closePath();q.fill()}
 else if(o.rst){q.strokeStyle=o.ok?C.good:'rgba(244,241,234,.55)';q.beginPath();q.arc(0,1,7,-PI/2+.7,-PI/2-.7+TAU);q.stroke();q.beginPath();q.moveTo(0,-8);q.lineTo(0,1);q.stroke();
  if(!o.ok){q.fillStyle='#16181c';R(4,0,9,7,2);q.fill();q.strokeStyle=C.hazard;q.lineWidth=1.5;R(4,0,9,7,2);q.stroke();q.beginPath();q.arc(8.5,0,2.6,PI,0);q.stroke()}}
 else if(o.dem){q.strokeStyle='#c9ced6';q.lineWidth=2;q.beginPath();q.moveTo(-9,-9);q.lineTo(3,-2);q.stroke();q.fillStyle='#3a3f46';q.beginPath();q.arc(5,0,6,0,TAU);q.fill();q.strokeStyle=C.hazard;q.beginPath();q.arc(5,0,6,0,TAU);q.stroke()}
 else{q.beginPath();q.moveTo(-8,-6);q.lineTo(-2,0);q.lineTo(-8,6);q.moveTo(1,-6);q.lineTo(7,0);q.lineTo(1,6);q.stroke()}
 q.restore();
 if(o.plus){q.fillStyle=C.hazard;R(s-14,-s-8,22,14,6);q.fill();T('+2',s-3,-s-1,9,'#111')}
 const pt=o.price==null?(o.next?'$1.2K':'$850'):o.price;if(pt)T(pt,0,11,pt.length>5?9:10.5,o.priceCol||(o.aff?C.hazard:C.ui))}
const PK=[
 [{},'Not enough money yet','Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).'],
 [{aff:1,ring:1},'You can buy it','Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.'],
 [{paid:.45,price:'$470'},'Partly paid','The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.'],
 [{urg:1,price:'$850',priceCol:null},'Bottleneck – buy this first','Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.'],
 [{next:1,aff:1,ring:1},'Bought – next level ready','NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.'],
 [{hire:1,row:1},'Hire a helper','Filled figures are helpers you have, dashed ones are free places.'],
 [{bld:1,s:24},'Build something new','Blue tile with a +: builds a new station or plant.'],
 [{pres:1,price:'READY',priceCol:C.hazard},'New mill','A gold tile with a star. READY when you can start over with a bonus, — when not yet.'],
 [{rst:1,price:'LOCKED'},'Restart a mothballed plant','LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.'],
 [{dem:1},'Demolish','Tears down an old plant that is no longer used.'],
 [{maks:1},'Maxed','A small tile with a check mark: nothing more to buy there.'],
 [{aff:1,plus:1},'Zoomed far out','Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.']];
function padKeyMenu(){const L=$('mPadList');if(!L)return;L.innerHTML='';
 for(const[o,h,t]of PK){const r=document.createElement('div');r.className='pk';const cv=document.createElement('canvas');r.appendChild(cv);const d=document.createElement('div');d.innerHTML='<b>'+h+'</b><span>'+t+'</span>';r.appendChild(d);L.appendChild(r);try{pkDraw(cv,o)}catch(e){}}
 const n=document.createElement('p');n.className='pknote';n.textContent='What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.';L.appendChild(n)}
let pkFrom='set';function openPadKey(){pkFrom=menu.classList.contains('on')&&mTab!=='pads'?mTab:'set';openMenu(true);setTab('pads');padKeyMenu()}
for(const id of['mPadKey','mPadKey2'])try{$(id).addEventListener('click',openPadKey)}catch(e){}
try{$('mPadBack').addEventListener('click',()=>setTab(pkFrom))}catch(e){}
