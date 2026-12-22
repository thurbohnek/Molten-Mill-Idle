/* ======================= 5n_moon – the walkable Moon (22.12, Ørjan: "yes to everything") =======================
   Chapter 1 of the space part: the player takes the shuttle from the spaceport and walks on the Moon himself.
   A scene of its own: own map (MNW × MNH), own player (MN_.P), own piles, pads and robots. The works on Earth keeps running and
   earning (update() goes on; its player stands parked at the spaceport and gets no input while G.moon is on).
   MONEY MEANS NOTHING UP HERE: everything is built from supply crates and bought with IRON made on the Moon, so the billions from
   Earth cannot buy the chapter in two minutes. Surplus iron flown home is paid in money at the space-steel price.
   Steps (S.mn.step): 0 habitat ← 1 solar field ← 2 smelter ← 3 production and upgrades.
   Saved in S.mn. Robots keep working while the player is on Earth (mnSim runs whenever the base produces).
   Hooks: update() (no input / no ending while G.moon), frame() (mnFrame around update), draw() (mnDraw), hud() (mnHud),
   pUp (mnTap), setLoops() (vacuum: the works is silent), neDraw (the MOON pad at the spaceport). */
const MNW=1900,MNH=1500,MNSKY=230;
const MP={land:{x:330,y:1010},crate:{x:520,y:900},earth:{x:330,y:1210},hab:{x:420,y:420,r:104},sol:{x:900,y:315},mine:{x:1560,y:980},reg:{x:1300,y:900},sm:{x:1010,y:700,r:82},hop:{x:1150,y:700},fe:{x:868,y:760},store:{x:640,y:660},ship:{x:560,y:1130}};
/* where the player gets on at the spaceport on Earth */
const MPORT={x:1200,y:2230};
const MNST=[{id:'hab',n:'Habitat',need:12,x:MP.hab.x,y:MP.hab.y+150,d:'A pressurised dome: air, beds and a workshop.'},
 {id:'sol',n:'Solar field',need:12,x:MP.sol.x,y:MP.sol.y+120,d:'Power for everything. No clouds up here.'},
 {id:'sm',n:'Regolith smelter',need:18,x:MP.sm.x,y:MP.sm.y+140,d:'Melts moon dust and splits it with electricity: iron and oxygen.'}];
/* upgrades, paid in iron: [id, name, x, y, first price, growth, max, what one more level gives] */
const MNUP=[
 {id:'cap',n:'Backpack',x:625,y:470,c:8,g:1.55,max:8,d:'+3 to carry'},
 {id:'spd',n:'Moon boots',x:750,y:500,c:10,g:1.6,max:6,d:'+8 % speed'},
 {id:'dig',n:'Excavator',x:1420,y:760,c:12,g:1.6,max:6,d:'digs more moon dust'},
 {id:'haul',n:'Dust rover',x:1290,y:1080,c:20,g:1.9,max:5,d:'drives dust to the smelter'},
 {id:'cell',n:'Melting cell',x:940,y:900,c:18,g:1.7,max:6,d:'smelts faster'},
 {id:'pow',n:'Solar panels',x:1185,y:410,c:15,g:1.65,max:7,d:'more power'},
 {id:'fer',n:'Iron rover',x:760,y:880,c:25,g:2,max:4,d:'drives iron to the store'}];
const MNUm={};MNUP.forEach(u=>MNUm[u.id]=u);
const mnS=()=>S.mn||(S.mn={step:0,put:0,crate:14,reg:10,hop:0,fe:0,bank:0,o2:0,made:0,lv:{},paid:{},seen:0});
const mlv=id=>mnS().lv[id]||0,mnCost=u=>Math.round(u.c*Math.pow(u.g,mlv(u.id))),mnCap=()=>6+3*mlv('cap'),mnSpd=()=>175*(1+.08*mlv('spd'));
const mnRegCap=()=>40+20*mlv('dig'),mnDig=()=>1.4+1.5*mlv('dig'),mnCells=()=>1+mlv('cell'),mnPow=()=>1+.9*mlv('pow');
/* iron per second: the cells or the power, whichever is short */
const mnRate=()=>.55*min(mnCells(),mnPow());
/* (22.12, Ørjan) what a piece of iron is worth on Earth: MNSEC seconds of the works' own income, so it follows the player's size.
   Like the contracts it is paid with earnAway: it never feeds S.rate, or a big sale would raise its own price and the away money */
const MNSEC=.25,mnPrice=()=>max(neVal('lsteel',4),(S.rate||0)*MNSEC*adMul());
const mnOpen=()=>B_('lpad'),mnUpOn=()=>mnS().step>=3;
const MN_={P:{x:430,y:1080,vx:0,vy:0,walk:0,stack:[],moving:false,face:'u'},cam:{x:430,y:1080},go:null,bots:[],fx:[],puff:[],tr:null,act:0,pad:null,bg:null,tq:null,foot:0,lim:'',run:0,rep:0,look:{skin:'#c68a62',k:1},dwell:0,ec:null,exc:0,hop:0};
const mnTxt=(t,x,y,c)=>{MN_.fx.push({t,x,y,a:0,c:c||'#dff6ff'});if(MN_.fx.length>24)MN_.fx.shift()};
/* ---------- travelling ---------- */
function mnTravel(toMoon){if(MN_.tr)return;G.go=null;G.fling=null;J.on=false;hideInfo();MN_.tr={t:0,to:toMoon,sw:false};sfx('tap');buzz(20)}
function mnSwap(to){const m=mnS();G.moon=to;stage.classList.toggle('onmoon',to);G.free=false;G.fling=null;qT.length=0;zoom=BZ*UZ;hudT=0;gCache={};G.pin=null;
 if(to){MN_.ec={x:cam.x,y:cam.y};const p=MN_.P;p.x=MP.earth.x+70;p.y=MP.earth.y-10;p.vx=p.vy=0;p.face='u';MN_.cam.x=p.x;MN_.cam.y=p.y;MN_.go=null;MN_.dwell=-1;if(!m.seen){m.seen=1;toast('Welcome to the Moon!',true);toast('Money is no use up here – build with what you find')}try{kitEv('moon',{step:m.step})}catch(e){}}
 else{if(MN_.ec){cam.x=MN_.ec.x;cam.y=MN_.ec.y}P.x=MPORT.x;P.y=MPORT.y+86;P.vx=P.vy=0;MN_.dwell=-1}
 save()}
/* ---------- production: runs on both worlds ---------- */
function mnSim(dt){const m=S.mn;if(!m)return;
 m.reg=min(mnRegCap(),m.reg+(m.step>=2?mnDig():.8)*dt);
 if(m.step<3){m.crate=min(24,m.crate+dt*.9);MN_.run=0;return}
 const want=mnRate()*dt,room=60+20*mlv('cell')-m.fe,k=max(0,min(want,m.hop/2,room));m.hop-=k*2;m.fe+=k;m.made+=k;m.o2=(m.o2+k*.03)%1;
 MN_.run=lerp(MN_.run,k>0?1:0,min(1,dt*2));MN_.lim=room<=.01?'fe':m.hop<.1?'hop':mnPow()<mnCells()?'pow':'cell';
 /* the robots: rovers between two points; they only move goods, they never block the player */
 const want1=mlv('haul'),want2=mlv('fer');for(const[k2,n]of[['haul',want1],['fer',want2]]){let c=MN_.bots.filter(b=>b.k===k2).length;while(c<n){const a=k2==='haul'?MP.reg:MP.fe;MN_.bots.push({k:k2,i:c,x:a.x+c*14,y:a.y+30+c*12,n:0,st:0,w:c*.7,a:0});c++}}
 for(const b of MN_.bots){const h=b.k==='haul',A=h?MP.reg:MP.fe,B=h?MP.hop:MP.store,cap=h?8+2*mlv('dig'):6+2*mlv('cell');if(b.w>0){b.w-=dt;continue}
  const off=(b.i-(h?want1:want2)/2+.5)*26,tx=b.st?B.x+(h?46:44):A.x-(h?52:46),ty=(b.st?B.y+34:A.y+44)+off*(b.st?.6:1),dx=tx-b.x,dy=ty-b.y,d=hyp(dx,dy),v=120;
  if(d>5){const s=min(d,v*dt);b.x+=dx/d*s;b.y+=dy/d*s;b.a=Math.atan2(dy,dx);b.tr=(b.tr||0)+s;if(b.tr>9){b.tr=0;mnTrack(b.x,b.y,b.a)}continue}
  if(!b.st){const have=h?m.reg:m.fe,t=min(cap,floor(have));if(t<min(3,cap)){b.w=.5;continue}if(h)m.reg-=t;else m.fe-=t;b.n=t;b.st=1;b.w=.6}
  else{if(h){const t=min(b.n,max(0,80-m.hop));m.hop+=t;b.n-=t;if(b.n>.5){b.w=.6;continue}}else{m.bank+=b.n;if(G.moon)mnTxt('+'+b.n+' iron',B.x,B.y-46)}b.n=0;b.st=0;b.w=.5}}}
/* ---------- the player on the Moon ---------- */
const mnSol=()=>{const s=mnS().step,o=[{x:MP.land.x,y:MP.land.y,r:62}];if(s>0)o.push(MP.hab);if(s>2)o.push(MP.sm);return o};
function mnTap(wx,wy){const u=MN_.pad;if(u&&hyp(wx-u.x,wy-u.y)<60&&hyp(MN_.P.x-u.x,MN_.P.y-u.y)<48){u.lock=false;return}
 MN_.go={x:clamp(wx,40,MNW-40),y:clamp(wy,MNSKY+50,MNH-50),t:0}/* as on Earth: a walk never takes the camera back after a swipe – only the edge bubble (or the joystick) does */}
function mnItem(k){return{k,age:0}}
function mnPick(k,from,o){const p=MN_.P,m=mnS();if(MN_.go&&hyp(MN_.go.x-o.x,MN_.go.y-o.y)>70)return false;/* on the way somewhere else: leave it, as on Earth */if(p.stack.length>=mnCap()||p.stack.length&&p.stack[0].k!==k)return false;if(m[from]<1)return false;m[from]--;p.stack.push(mnItem(k));sfx('pop',min(10,p.stack.length));return true}
function mnMove(dt){const p=MN_.P;let ix=0,iy=0;
 if(!G.modal&&!MN_.tr){if(J.on&&!J.drag&&!J.lp&&performance.now()-J.t0>450){J.lp=true;if(J.hit&&J.hit.type==='mn'&&showInfo(J.hit)){MN_.go=null;buzz(8)}}
  if(J.on&&J.virt){const dx=J.x-J.ox,dy=J.y-J.oy,q=hyp(dx,dy);if(q>6){ix=dx/q;iy=dy/q}}if(keys.l)ix-=1;if(keys.r)ix+=1;if(keys.u)iy-=1;if(keys.d)iy+=1;
  if(ix||iy){MN_.go=null;G.free=false}else if(MN_.go){const g2=MN_.go,dx=g2.x-p.x,dy=g2.y-p.y,d=hyp(dx,dy);g2.t+=dt;if(d<6||g2.t>25)MN_.go=null;else{const k=min(1,d/36+.25);ix=dx/d*k;iy=dy/d*k;
    /* walk round what stands in the way: keep to the side chosen at the first touch */
    let hit=null;for(const o of mnSol()){const ox=o.x-p.x,oy=o.y-p.y,od=hyp(ox,oy)||1;if(od>o.r+24||ox*dx+oy*dy<=0)continue;if(hyp(g2.x-o.x,g2.y-o.y)<o.r+16){MN_.go=null;ix=iy=0;break}
     /* only when the straight line really meets it */const u2=clamp((ox*dx+oy*dy)/(d*d),0,1);if(hyp(p.x+dx*u2-o.x,p.y+dy*u2-o.y)>o.r+15)continue;
     hit=o;if(g2.o!==o){g2.o=o;g2.s=(-oy*dx+ox*dy)>=0?1:-1}ix=-oy/od*g2.s-ox/od*.04;iy=ox/od*g2.s-oy/od*.04}}}}
 const im=hyp(ix,iy);if(im>1){ix/=im;iy/=im}const sp=mnSpd(),kk=min(1,dt*7);/* softer start and stop: one sixth of the weight */
 p.vx=lerp(p.vx,ix*sp,kk);p.vy=lerp(p.vy,iy*sp,kk);p.x+=p.vx*dt;p.y+=p.vy*dt;
 for(const o of mnSol()){const dx=p.x-o.x,dy=p.y-o.y,d=hyp(dx,dy)||1;if(d<o.r+16){p.x=o.x+dx/d*(o.r+16);p.y=o.y+dy/d*(o.r+16)}}
 p.x=clamp(p.x,30,MNW-30);p.y=clamp(p.y,MNSKY+44,MNH-40);
 const v=hyp(p.vx,p.vy);p.moving=v>24;if(p.moving){p.walk+=dt*v*.034;MN_.foot+=v*dt;if(MN_.foot>25){MN_.foot=0;p.ft=-(p.ft||1);const a=Math.atan2(p.vy,p.vx);mnPrint(p.x-Math.sin(a)*5*p.ft,p.y+Math.cos(a)*5*p.ft,a);if(!RM)for(let i=0;i<3;i++)MN_.puff.push({x:p.x,y:p.y+3,vx:rnd(-16,16)-p.vx*.12,vy:rnd(-20,-4),l:.7})}}}
function mnAct(dt){const p=MN_.P,m=mnS(),nr=(o,r)=>hyp(p.x-o.x,p.y-o.y)<r,top=p.stack.length?p.stack[p.stack.length-1].k:null;for(const i of p.stack)i.age+=dt;
 MN_.act-=dt;if(MN_.act<=0){let done=false;
  if(m.step<3){if(nr(MP.crate,58))done=mnPick('crate','crate',MP.crate);const s=MNST[m.step];if(!done&&top==='crate'&&nr(s,56)){p.stack.pop();m.put++;done=true;sfx('drop');if(m.put>=s.need)mnBuilt(s)}}
  if(!done&&m.step>=3&&top==='crate'){p.stack.length=0}
  if(!done&&m.step>=3&&nr(MP.reg,64))done=mnPick('reg','reg',MP.reg);
  if(!done&&m.step>=3&&top==='reg'&&nr(MP.hop,56)&&m.hop<80){p.stack.pop();m.hop++;done=true;sfx('drop')}
  if(!done&&m.step>=3&&nr(MP.fe,56))done=mnPick('fe','fe',MP.fe);
  if(!done&&top==='fe'&&nr(MP.store,56)){p.stack.pop();m.bank++;done=true;sfx('clank')}
  if(!done&&m.step>=3&&nr(MP.ship,54)&&(top==='fe'||!top&&m.bank>=1&&MN_.shipT>.8)){/* from the store it goes faster and faster (22.12, Ørjan): each load a third bigger, so any amount is gone in a few seconds */let q=1;if(top==='fe')p.stack.pop();else{MN_.shipK=(MN_.shipK||1)*1.35;q=min(floor(m.bank),floor(MN_.shipK));m.bank-=q}const pr=mnPrice()*q;S.money+=pr;earnAway(pr);MN_.sold=(MN_.sold||0)+pr;done=true;sfx('coin');if(!MN_.shipF||T-MN_.shipF>.5){MN_.shipF=T;mnTxt('+'+kr(MN_.sold),MP.ship.x,MP.ship.y-50,C.coin);MN_.sold=0}}
  if(done)MN_.act=p.stack.length>12?.05:.085}
 MN_.shipT=nr(MP.ship,54)?(MN_.shipT||0)+dt:0;if(!MN_.shipT)MN_.shipK=1;
 /* upgrade pads: stand still to pay, one level per visit (tap the pad for the next) – as on Earth */
 let on=null;if(mnUpOn())for(const u of MNUP)if(nr(u,42)&&mlv(u.id)<u.max)on=u;
 if(on!==MN_.pad){if(MN_.pad)MN_.pad.lock=false;MN_.pad=on;MN_.dw=0}
 if(on&&!on.lock&&!p.moving){MN_.dw+=dt;if(MN_.dw>.35){const c=mnCost(on),left=c-(m.paid[on.id]||0),pay=min(left,m.bank,max(1,c*dt*1.6));if(pay>0){m.bank-=pay;m.paid[on.id]=(m.paid[on.id]||0)+pay;MN_.tk=(MN_.tk||0)+dt;if(MN_.tk>.07){MN_.tk=0;sfx('tick',200*m.paid[on.id]/c)}}
   if((m.paid[on.id]||0)>=c-.001){m.paid[on.id]=0;m.lv[on.id]=mlv(on.id)+1;on.lock=true;sfx('buy');buzz(14);mnTxt(on.n+' '+m.lv[on.id],on.x,on.y-56,C.good);mnBurst(on.x,on.y);hudT=0;save();if(MNUP.every(u=>mlv(u.id)>=u.max))toast('The Moon base runs at full power!',true)}}}
 /* back to Earth: stand on the ring */
 if(nr(MP.earth,42)&&!p.moving){MN_.dwell=MN_.dwell<0?MN_.dwell:MN_.dwell+dt;if(MN_.dwell>.7){MN_.dwell=-1;mnTravel(false)}}else if(!nr(MP.earth,58))MN_.dwell=0}
function mnBurst(x,y){if(RM)return;for(let i=0;i<22;i++){const a=i/22*TAU;MN_.puff.push({x,y,vx:Math.cos(a)*rnd(50,120),vy:Math.sin(a)*rnd(30,80),l:1.1,c:i%2?'#9fe8ff':'#ffd76a'})}}
function mnBuilt(s){const m=mnS();m.step++;m.put=0;MN_.P.stack=m.step>=3?[]:MN_.P.stack;mnBurst(s.x,s.y-60);sfx('mile');buzz(30);shake=5;toast(s.n+' built!',true);
 if(m.step===3){m.hop=12;m.crate=0;toast('Bring moon dust to the smelter – it becomes iron')}hudT=0;save()}
/* ---------- what to do now (goal bar and arrow) ---------- */
function mnGoal(){const m=mnS(),p=MN_.P,top=p.stack.length?p.stack[0].k:null,n=p.stack.length;
 if(m.step<3){const s=MNST[m.step],left=s.need-m.put,b='Goal: build <b>'+s.n+'</b>',q=m.put/s.need;if(top==='crate'&&(n>=min(left,mnCap())||m.crate<1||n>0&&hyp(p.x-MP.crate.x,p.y-MP.crate.y)>75))return{m:b,p:q,x:s.x,y:s.y,sub:'Carry the crates here · '+left+' to go'};return{m:b,p:q,x:MP.crate.x,y:MP.crate.y,sub:s.d}}
 let best=null;for(const u of MNUP)if(mlv(u.id)<u.max){const l=mnCost(u)-(m.paid[u.id]||0);if(!best||l<best.l)best={u,l}}
 const b=best?'Goal: '+best.u.n+' '+(mlv(best.u.id)+1):'The Moon base is complete',q=best?clamp(1-(best.l-m.bank)/mnCost(best.u),0,1):null;
 const r=(o,sub)=>({m:b,p:q,x:o.x,y:o.y,sub});
 if(best&&m.bank>=best.l)return r(best.u,best.u.n+': '+best.u.d);
 /* fill the backpack before walking on */const nr=o=>hyp(p.x-o.x,p.y-o.y)<64,cap=mnCap();if(top==='reg'&&n<cap&&nr(MP.reg)&&m.reg>=1)return r(MP.reg,'Fill the backpack');if(top==='fe'&&n<cap&&nr(MP.fe)&&m.fe>=1)return r(MP.fe,'Fill the backpack');
 if(top==='reg')return r(MP.hop,'Tip the moon dust into the smelter');if(top==='fe')return r(best?MP.store:MP.ship,best?'Bring the iron to the store':'Load the iron on the shuttle');
 if(best&&m.bank>=best.l)return r(best.u,best.u.n+': '+best.u.d);
 if(!mlv('fer')&&(m.fe>=cap||m.fe>=1&&(m.hop<2||best&&m.bank+m.fe>=best.l)))return r(MP.fe,'Fetch the iron from the smelter');
 if(m.hop<30&&m.reg>=3&&mlv('haul')<2)return r(MP.reg,'Fetch moon dust at the crater');
 if(m.fe>=1)return r(MP.fe,'Fetch the iron from the smelter');
 return best?{m:b,p:q,x:null,y:null,sub:{hop:'The smelter needs more moon dust',pow:'The smelter needs more power',cell:'The smelter runs flat out',fe:'The iron pile is full'}[MN_.lim]||''}:r(MP.ship,'Ship iron home for money')}
function mnHud(){const m=mnS();setT('mv',fmt(floor(m.bank)));setT('cv','2085 · The Moon');setT('pv','Moon base');const w=Math.round((m.step+(m.step>=3?MNUP.reduce((a,u)=>a+mlv(u.id)/u.max,0):m.put/MNST[m.step].need))/(3+MNUP.length)*100)+'%';if(lastHud.lw!==w){lastHud.lw=w;$('lvb').style.width=w}
 hudT-=1;if(hudT>0&&gCache.m!=null)return;hudT=5;gCache=mnGoal();setT('gm',gCache.m,1);setT('gs',gCache.sub||'');setT('gc','');const gp=gCache.p==null?'':Math.round(gCache.p*100)+'%';if(lastHud.gp!==gp){lastHud.gp=gp;$('gbar').hidden=gp==='';$('gbi').style.width=gp||'0%'}
 const run=m.step>=3;setT('st',run?'SMELTER · '+(MN_.run>.3?'running':m.hop<.1?'needs moon dust':'waiting')+' · '+(mnRate()*60).toFixed(0)+' iron/min · dust '+floor(m.hop)+'/80':'LANDING SITE · supplies '+floor(m.crate)+' crates');const c=!run?C.steel:MN_.run>.3?C.good:C.danger;if(lastHud.sc!==c){lastHud.sc=c;$('sdot').style.background=c}
 if(lastHud.cb!==''){lastHud.cb='';$('craneBtn').hidden=true}}
/* ---------- hold on something = what it is (the same bubble as on Earth, 5b_info) ---------- */
const MNI={
 crate:['Supply crates','Building parts, air and food, flown up from Earth. The shuttle keeps bringing more, so the pile fills up again.'],
 reg:['Moon dust','The grey dust that covers the whole Moon, also called regolith. Nearly half its weight is oxygen, bound to iron, silicon and other metals. The excavators in the crater tip it here.'],
 fe:['Moon iron','Pure iron from the smelter. Carry it to the store to pay for upgrades, or to the shuttle to sell it on Earth.'],
 land:['Lunar shuttle','Flies between the spaceport and the Moon. There is no air here, so it lands on its engines, not on wings or parachutes.'],
 earth:['To Earth','Stand still on the ring to fly home. The base keeps working while you are away, and the works on Earth earns while you are here.'],
 ship:['Ship iron','Iron you put here is flown home and sold as space steel. The better your works on Earth earns, the more it is worth. Come with iron in the backpack, or stand here with empty hands to sell the whole store, faster and faster. Step off the ring to stop.'],
 store:['Iron store','Everything on the Moon is paid for with the iron in this store. Money from Earth is no use up here.'],
 hop:['Dust hopper','Tip moon dust in here. The smelter needs two loads of dust for each piece of iron.'],
 hab:['Habitat','The pressurised dome where the crew lives and works. The walls keep the air in and shield against radiation and small meteorites.'],
 sol:['Solar field','Makes the power for the smelter. No clouds and no air, so the sunlight is stronger than anywhere on Earth.'],
 sm:['Regolith smelter','Melts moon dust and sends a strong current through it. The current splits the melt: iron sinks to the bottom, and oxygen bubbles off and goes to the tanks.'],
 mine:['Dust mine','The excavators drive round in this old crater and dig loose dust. More excavators dig faster.'],
 haul:['Dust rover','Drives moon dust from the mine to the smelter by itself.'],
 fer:['Iron rover','Drives iron from the smelter to the store by itself.'],
 home:['The Earth','Home, about 384,000 km away. From here it hangs in nearly the same spot in the sky all the time.']};
const MNUI={cap:'A bigger backpack. Things weigh only a sixth of what they do on Earth, so it can be piled high.',spd:'Springy boots with a better grip in the loose dust. You walk faster.',dig:'One more excavator in the crater. More dust, and room for a bigger pile.',haul:'One more rover that drives dust from the mine to the smelter, so you do not have to carry it.',cell:'One more cell in the smelter. Each cell needs power, so build solar panels as well.',pow:'One more row of panels. Without enough power the melting cells cannot run at full speed.',fer:'One more rover that drives iron from the smelter to the store, so you do not have to carry it.'};
const mnPm=v=>(v*60).toFixed(0)+'/min';
function mnHit(wx,wy){const m=mnS(),p=MN_.P,h=(id,x,y,o)=>({type:'mn',key:'mn:'+id,id,o,x,y}),nr=(o,r)=>hyp(wx-o.x,wy-o.y)<r,run=m.step>=3,n=p.stack.length;
 if(n&&Math.abs(wx-p.x)<24&&wy<p.y-4&&wy>p.y-60-n*(n>18?max(4,150/n):8))return h('carry',p.x,p.y-30);
 if(run)for(const u of MNUP)if(Math.abs(wx-u.x)<=34&&wy>=u.y-62&&wy<=u.y+30)return h('up',u.x,u.y,u);
 for(const b of MN_.bots)if(hyp(wx-b.x,wy-b.y+4)<26)return h(b.k,b.x,b.y);
 if(!run){const s=MNST[m.step];if(nr(s,50))return h('site',s.x,s.y,s);if(nr(MP.crate,56))return h('crate',MP.crate.x,MP.crate.y)}
 else for(const[k,r]of[['hop',44],['reg',56],['fe',54],['store',48],['ship',48]])if(nr(MP[k],r))return h(k,MP[k].x,MP[k].y);
 if(nr(MP.earth,46))return h('earth',MP.earth.x,MP.earth.y);
 if(Math.abs(wx-MP.land.x)<62&&wy>MP.land.y-130&&wy<MP.land.y+48)return h('land',MP.land.x,MP.land.y-30);
 if(m.step>0&&(nr(MP.hab,MP.hab.r+10)||Math.abs(wy-MP.hab.y-24)<28&&Math.abs(wx-MP.hab.x)<152))return h('hab',MP.hab.x,MP.hab.y);
 if(m.step>1&&Math.abs(wx-MP.sol.x)<215&&wy>MP.sol.y-60&&wy<MP.sol.y+92)return h('sol',MP.sol.x,MP.sol.y);
 if(run&&Math.abs(wx-MP.sm.x)<92&&wy>MP.sm.y-110&&wy<MP.sm.y+68)return h('sm',MP.sm.x,MP.sm.y);
 if(!run){const b=MP[MNST[m.step].id];if(nr(b,95))return h('site',b.x,b.y,MNST[m.step])}
 if(hyp((wx-MP.mine.x)/235,(wy-MP.mine.y)/150)<1)return h('mine',MP.mine.x,MP.mine.y);
 if(hyp(wx-1330,wy-92)<76)return h('home',1330,92);return null}
function mnInfo(h){const m=mnS(),id=h.id;
 if(id==='up'){const u=h.o,l=mlv(u.id),c=mnCost(u)-(m.paid[u.id]||0);return{t:u.n,d:MNUI[u.id],n:'Level '+l+' of '+u.max+(l<u.max?' · next: '+u.d+' · '+Math.ceil(c)+' iron':' · fully upgraded')}}
 if(id==='site'){const s=h.o;if(m.step>=3||MNST[m.step]!==s)return null;return{t:'Build: '+s.n,d:s.d+' Carry supply crates to the ring to build it.',n:m.put+' of '+s.need+' crates'}}
 if(id==='carry'){const p=MN_.P;if(!p.stack.length)return null;const k=MNI[p.stack[0].k];return{t:'In the backpack: '+k[0],d:k[1],n:p.stack.length+' of '+mnCap()}}
 const e=MNI[id];if(!e)return null;const lim={hop:'needs moon dust',pow:'needs more power',cell:'running flat out',fe:'the iron pile is full'}[MN_.lim]||'';
 const n={crate:()=>floor(m.crate)+' crates',reg:()=>floor(m.reg)+' of '+mnRegCap()+' · digging '+mnPm(mnDig()),fe:()=>floor(m.fe)+' of '+(60+20*mlv('cell')),store:()=>fmt(floor(m.bank))+' iron',ship:()=>kr(mnPrice())+' each · '+(m.bank>=1?'the store: '+kr(mnPrice()*floor(m.bank)):'the store is empty'),hop:()=>floor(m.hop)+' of 80',sol:()=>(3+mlv('pow'))+' panels · power for '+mnPow().toFixed(1)+' of '+mnCells()+' cells',sm:()=>'Up to '+mnPm(mnRate())+' iron'+(lim?' · '+lim:''),mine:()=>(m.step>=3?1+min(4,mlv('dig')):1)+' excavators · '+mnPm(m.step>=2?mnDig():.8),haul:()=>mlv('haul')+' driving',fer:()=>mlv('fer')+' driving'}[id];
 return{t:e[0],d:e[1],n:n?n():''}}
/* ---------- frame: wraps update() ---------- */
function mnFrame(dt){const on=!!G.moon;let mc=null,fl=null,fr=false;
 if(on){mc={x:cam.x,y:cam.y};fl=G.fling;fr=G.free;G.fling=null;if(MN_.ec){cam.x=MN_.ec.x;cam.y=MN_.ec.y}G.go=null}
 const sk=shake;G.mnMute=on;update(dt);G.mnMute=false;if(on)shake=min(shake,sk);if(S.mn)mnSim(dt);
 if(MN_.tr){const t=MN_.tr;t.t+=dt;if(!t.sw&&t.t>1.25){t.sw=true;if(on){cam.x=mc.x;cam.y=mc.y}mnSwap(t.to);if(!t.to)return;mc={x:MN_.cam.x,y:MN_.cam.y};fl=null;fr=false}if(t.t>2.7)MN_.tr=null}
 if(!G.moon){/* the MOON ring at the spaceport */if(mnOpen()&&G.mode==='play'&&!G.modal&&!MN_.tr&&!G.crane){if(!S.mn&&!MN_.told){MN_.told=1;toast('The Moon shuttle is ready: stand on MOON at the spaceport',true)}const d=hyp(P.x-MPORT.x,P.y-MPORT.y);if(d<42&&!P.moving){if(MN_.dwell>=0)MN_.dwell+=dt;if(MN_.dwell>.7){MN_.dwell=-1;mnTravel(true)}}else if(d>62)MN_.dwell=0}return}
 if(on){MN_.ec={x:cam.x,y:cam.y};cam.x=mc.x;cam.y=mc.y;G.fling=fl;G.free=fr}else{cam.x=mc.x;cam.y=mc.y}
 mnMove(dt);if(!MN_.tr)mnAct(dt);
 for(let i=MN_.fx.length-1;i>=0;i--){const f=MN_.fx[i];f.a+=dt;f.y-=dt*26;if(f.a>1.3)MN_.fx.splice(i,1)}
 for(let i=MN_.puff.length-1;i>=0;i--){const q=MN_.puff[i];q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=26*dt;if(q.l<=0)MN_.puff.splice(i,1)}
 zoom=max(BZ*UZ,cssW/MNW,.72*cssH/MNH);/* never further out than the map */
 const p=MN_.P,vw=cssW/zoom,vh=cssH/zoom,lk=min(1,dt*6);
 if(G.fling){const f=G.fling,k=Math.exp(-dt*(f.k||1.5));cam.x+=f.vx*dt;cam.y+=f.vy*dt;f.vx*=k;f.vy*=k;if(hyp(f.vx,f.vy)*zoom<18)G.fling=null}
 if(!G.free){cam.x=lerp(cam.x,p.x+p.vx*.15,lk);cam.y=lerp(cam.y,p.y+p.vy*.15,lk)}
 const pt=HUDM.top/zoom,pb=HUDM.bot/zoom,fx0=cam.x,fy0=cam.y;cam.x=vw>=MNW?MNW/2:clamp(cam.x,vw/2,MNW-vw/2);cam.y=vh-pt-pb>=MNH?MNH/2+(pb-pt)/2:clamp(cam.y,vh/2-pt,MNH-vh/2+pb);
 if(G.fling){if(cam.x!==fx0)G.fling.vx=0;if(cam.y!==fy0)G.fling.vy=0}
 MN_.cam.x=cam.x;MN_.cam.y=cam.y}
/* ---------- drawing ----------
   The sun stands low on the left: hard white light, long black shadows, no haze (there is no air). The ground is baked once;
   footprints and rover tracks are stamped into it and stay (no wind ever wipes them out). */
const MNK=.8,SHX=.95,SHY=.22;
function mnBg(){if(MN_.bg)return MN_.bg;const c=document.createElement('canvas');c.width=MNW*MNK;c.height=MNH*MNK;MN_.bg=c;const q=c.getContext('2d');if(!q)return c;q.scale(MNK,MNK);const r=seeded(211);
 q.fillStyle='#04060b';q.fillRect(0,0,MNW,MNSKY+40);
 for(let i=0;i<420;i++){const s=r();q.fillStyle=s>.9?'#ffe2b8':s>.75?'#b8d4ff':'#fff';q.globalAlpha=.25+.75*r();q.beginPath();q.arc(r()*MNW,r()*(MNSKY+30),.5+1.4*s*s,0,TAU);q.fill()}q.globalAlpha=1;
 /* distant hills, then the plain */
 const hill=(b,a,col,s)=>{q.fillStyle=col;q.beginPath();q.moveTo(0,MNSKY+80);for(let x=0;x<=MNW+12;x+=12)q.lineTo(x,b-a*(Math.sin(x*.0031+s)+.6*Math.sin(x*.0083+s*2.1)+.25*Math.sin(x*.027+s)));q.lineTo(MNW,MNSKY+80);q.closePath();q.fill()};
 hill(MNSKY-22,26,'#4b5058',1.4);hill(MNSKY+2,18,'#767b83',4.1);
 const G2=q.createLinearGradient(0,MNSKY,0,MNH);G2.addColorStop(0,'#b9bcc0');G2.addColorStop(.18,'#a3a6ab');G2.addColorStop(1,'#8e9197');q.fillStyle=G2;q.beginPath();q.moveTo(0,MNH);for(let x=0;x<=MNW+12;x+=12)q.lineTo(x,MNSKY+26+5*Math.sin(x*.011)+3*Math.sin(x*.031));q.lineTo(MNW,MNH);q.closePath();q.fill();q.save();q.clip();
 for(let i=0;i<90;i++){const x=r()*MNW,y=MNSKY+40+r()*(MNH-MNSKY),R=60+r()*190,k=q.createRadialGradient(x,y,0,x,y,R),d=r()<.5;k.addColorStop(0,d?'rgba(60,63,70,.16)':'rgba(230,232,236,.13)');k.addColorStop(1,'rgba(120,120,120,0)');q.fillStyle=k;q.fillRect(x-R,y-R,2*R,2*R)}
 /* craters: lit rim on the right (it faces the sun on the left), black shadow inside the left wall */
 const cr=(x,y,R)=>{const f=.62;q.fillStyle='rgba(225,228,232,.35)';q.beginPath();q.ellipse(x,y,R*1.13,R*f*1.15,0,0,TAU);q.fill();const k=q.createLinearGradient(x-R,0,x+R,0);k.addColorStop(0,'#25272c');k.addColorStop(.38,'#5a5d64');k.addColorStop(.8,'#a9acb1');k.addColorStop(1,'#d3d5d8');q.fillStyle=k;q.beginPath();q.ellipse(x,y,R,R*f,0,0,TAU);q.fill();q.strokeStyle='rgba(255,255,255,.6)';q.lineWidth=1.5+R*.02;q.beginPath();q.ellipse(x,y,R,R*f,0,-PI*.42,PI*.42);q.stroke()};
 const keep=[[MP.land,170],[MP.crate,90],[MP.earth,90],[MP.hab,190],[MP.sol,260],[MP.sm,200],[MP.store,90],[MP.ship,80],[MP.reg,110],[MP.hop,80],[MP.fe,80]].concat(MNST.map(s=>[s,80]),MNUP.map(u=>[u,64]));
 for(let i=0,n=0;i<900&&n<62;i++){const x=r()*MNW,y=MNSKY+70+r()*(MNH-MNSKY-90),R=7+Math.pow(r(),3)*62;if(keep.some(k=>hyp(k[0].x-x,k[0].y-y)<k[1]*.8+R)||hyp(MP.mine.x-x,MP.mine.y-y)<250+R)continue;cr(x,y,R);n++}
 /* the mine: a big open crater with terraces */
 {const M=MP.mine;for(let i=0;i<4;i++)cr(M.x+i*6,M.y+i*4,225-i*46);q.fillStyle='rgba(30,32,38,.35)';q.beginPath();q.ellipse(M.x+16,M.y+14,70,42,0,0,TAU);q.fill()}
 /* stones with long shadows */
 for(let i=0;i<260;i++){const x=r()*MNW,y=MNSKY+60+r()*(MNH-MNSKY-70),s=1.5+r()*r()*9;q.fillStyle='rgba(16,18,24,.55)';q.beginPath();q.ellipse(x+s*1.8,y+s*.5,s*2.2,s*.55,.12,0,TAU);q.fill();q.fillStyle='#8b8e94';q.beginPath();q.ellipse(x,y,s,s*.8,r(),0,TAU);q.fill();q.fillStyle='#e6e8ea';q.beginPath();q.ellipse(x-s*.3,y-s*.25,s*.5,s*.4,0,0,TAU);q.fill()}
 for(let i=0;i<5200;i++){q.fillStyle=r()<.5?'rgba(255,255,255,.12)':'rgba(0,0,0,.13)';q.fillRect(r()*MNW,MNSKY+30+r()*(MNH-MNSKY),1.6,1.6)}
 /* the scorched, swept landing place */
 {const L=MP.land,k=q.createRadialGradient(L.x,L.y,20,L.x,L.y,165);k.addColorStop(0,'rgba(40,42,48,.55)');k.addColorStop(1,'rgba(40,42,48,0)');q.fillStyle=k;q.fillRect(L.x-170,L.y-170,340,340);q.strokeStyle='rgba(235,238,242,.3)';for(let i=0;i<46;i++){const a=r()*TAU,d=70+r()*40;q.lineWidth=1+r()*2;q.beginPath();q.moveTo(L.x+Math.cos(a)*d,L.y+Math.sin(a)*d*.8);q.lineTo(L.x+Math.cos(a)*(d+30+r()*60),L.y+Math.sin(a)*(d+30+r()*60)*.8);q.stroke()}}
 q.restore();return c}
function mnEarth(){if(MN_.eb)return MN_.eb;const c=document.createElement('canvas');c.width=c.height=400;MN_.eb=c;const q=c.getContext('2d');if(!q)return c;q.scale(2,2);const r=seeded(77);
 /* the Earth, home */
 {const x=100,y=100,R=62,at=q.createRadialGradient(x,y,R*.9,x,y,R*1.5);at.addColorStop(0,'rgba(110,190,255,.55)');at.addColorStop(1,'rgba(110,190,255,0)');q.fillStyle=at;q.beginPath();q.arc(x,y,R*1.5,0,TAU);q.fill();
  q.save();q.beginPath();q.arc(x,y,R,0,TAU);q.clip();const o=q.createRadialGradient(x-26,y-26,6,x,y,R);o.addColorStop(0,'#6cc0ff');o.addColorStop(.7,'#2467c0');o.addColorStop(1,'#123a78');q.fillStyle=o;q.fillRect(x-R,y-R,2*R,2*R);
  for(let i=0;i<9;i++){q.fillStyle=r()<.6?'rgba(98,156,84,.85)':'rgba(180,150,98,.8)';q.beginPath();q.ellipse(x-R+r()*2*R,y-R+r()*2*R,8+r()*22,5+r()*12,r()*PI,0,TAU);q.fill()}
  q.strokeStyle='rgba(255,255,255,.8)';q.lineCap='round';for(let i=0;i<10;i++){q.lineWidth=2+r()*4;const a=x-R+r()*R*1.6,b=y-R+r()*2*R;q.beginPath();q.moveTo(a,b);q.quadraticCurveTo(a+22,b-9,a+40+r()*40,b+3);q.stroke()}
  const n=q.createLinearGradient(x-R,0,x+R,0);n.addColorStop(.35,'rgba(2,5,12,0)');n.addColorStop(.8,'rgba(2,5,12,.9)');q.fillStyle=n;q.fillRect(x-R,y-R,2*R,2*R);q.restore()}
 return c}
const mnQ=()=>{const c=mnBg();return MN_.tq||(MN_.tq=c.getContext('2d'))};
function mnPrint(x,y,a){const q=mnQ();if(!q)return;q.save();q.translate(x,y);q.rotate(a);q.fillStyle='rgba(88,91,98,.55)';q.beginPath();q.ellipse(0,0,5,2.7,0,0,TAU);q.fill();q.fillStyle='rgba(240,242,245,.3)';q.fillRect(-3,2,6,1);q.restore()}
function mnTrack(x,y,a){const q=mnQ();if(!q)return;q.save();q.translate(x,y);q.rotate(a);q.fillStyle='rgba(98,101,108,.16)';for(const s of[-9,6]){q.fillRect(-4,s,7,3)}q.restore()}
const mnSh=(x,y,w,h,a)=>{/* a long shadow to the right of something w wide and h tall */g.fillStyle='rgba(8,10,16,'+(a||.62)+')';g.beginPath();g.ellipse(x,y,w,w*.34,0,PI*.5,PI*1.5);g.lineTo(x+h*SHX,y-w*.26+h*SHY);g.ellipse(x+h*SHX,y+h*SHY,w*.7,w*.26,0,-PI*.5,PI*.5);g.closePath();g.fill()};
function mnItemDraw(k,x,y){if(k==='crate'){g.fillStyle='#8f9aa5';rr(x-11,y-7,22,13,2.5);g.fill();g.fillStyle='#eef3f7';rr(x-11,y-9,22,11,2.5);g.fill();g.fillStyle='#ff8a3c';g.fillRect(x-2.5,y-9,5,11);g.fillStyle='rgba(30,40,50,.5)';g.fillRect(x-9,y-5,4,1.6)}
 else if(k==='reg'){g.fillStyle='#6c7078';g.beginPath();g.ellipse(x,y,10.5,6.5,0,0,TAU);g.fill();g.fillStyle='#a5a9b0';g.beginPath();g.ellipse(x-1,y-2,9,4.6,0,0,TAU);g.fill();g.fillStyle='#d6d9dd';g.beginPath();g.ellipse(x-4,y-3.4,3,1.6,0,0,TAU);g.fill()}
 else{g.fillStyle='#6d7f93';rr(x-11,y-3,22,7,2);g.fill();g.fillStyle='#dfe9f5';g.beginPath();g.moveTo(x-8,y-7);g.lineTo(x+8,y-7);g.lineTo(x+11,y-2);g.lineTo(x-11,y-2);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x-6,y-6,7,1.4)}}
/* the astronaut: white suit, gold visor, life-support pack; long floating strides */
function mnMan(){const p=MN_.P,f=personFace(p),side=f==='l'||f==='r',dx=f==='l'?-1:1,back=f==='u',st=p.moving?Math.abs(Math.sin(p.walk*2)):0,bob=st*9,sw=p.moving?Math.sin(p.walk*2+.5)*5:0,x=p.x,y=p.y;
 mnSh(x,y+3,11,34+bob*1.5,.6);const Y=y-bob,w='#f3f6f9',s='#c5ced8',o='#ff8a3c';
 const leg=(ox,oy)=>{g.fillStyle=s;rr(x+ox,Y-9+oy,8,11,3.5);g.fill();g.fillStyle='#5f6a76';rr(x+ox-.7,Y-.5+oy,9.4,5,2.4);g.fill();g.fillStyle=o;g.fillRect(x+ox,Y-4+oy,8,1.6)};
 if(side){leg(-4+sw*.8*dx,0);leg(-4-sw*.8*dx,0)}else{leg(-9,sw*.5);leg(1,-sw*.5)}
 if(!back){g.fillStyle='#8d99a5';if(side)rr(x-dx*4-(dx>0?11:-1),Y-29,10,21,3.5),g.fill()}
 g.fillStyle=s;rr(x-(side?8:12),Y-26,side?16:24,21,8);g.fill();g.fillStyle=w;rr(x-(side?8:12),Y-28,side?16:24,20,8);g.fill();
 if(back){g.fillStyle='#aab5c0';rr(x-9,Y-30,18,21,4);g.fill();g.fillStyle='#dfe6ec';rr(x-8,Y-30,16,17,3.5);g.fill();g.fillStyle='#4fd8ff';g.fillRect(x-5,Y-26,10,2);g.fillStyle=o;g.fillRect(x-5,Y-20,4,4)}
 else if(!side){g.fillStyle='#3d4752';rr(x-6,Y-22,12,8,2);g.fill();g.fillStyle='#4fd8ff';g.fillRect(x-4.5,Y-20.5,4,2);g.fillStyle=o;g.fillRect(x+1.5,Y-20.5,3,2)}
 const c=p.stack.length>0,arm=(ax,ay)=>{g.fillStyle=w;circ(ax,ay,4.6);g.fill();g.fillStyle='#5f6a76';circ(ax,ay+(c?-4:4.4),3.2);g.fill()};if(side)arm(x+dx*3-(c?0:sw*.6*dx),Y-18-(c?5:0));else{arm(x-13,Y-18+(c?-4:sw*.5));arm(x+13,Y-18-(c?4:sw*.5))}
 g.fillStyle=s;circ(x,Y-35,11);g.fill();g.fillStyle=w;circ(x-.6,Y-36,10.4);g.fill();
 if(!back){const v=g.createLinearGradient(x-8,Y-42,x+8,Y-30);v.addColorStop(0,'#fff1b8');v.addColorStop(.35,'#e9a93a');v.addColorStop(1,'#5a3a14');g.fillStyle=v;g.beginPath();g.ellipse(x+(side?dx*4:0),Y-35.5,side?6:8.2,6.6,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(x-3+(side?dx*3:0),Y-38.5,2.4,1.3,-.5,0,TAU);g.fill()}
 const n=p.stack.length,sp=n>18?max(4,150/n):8;for(let i=0;i<n;i++){const it=p.stack[i],e=1+max(0,.16-it.age)*3,lx=-p.vx*.016*i*(sp/8);g.save();g.translate(x+lx,Y-52-i*sp);g.scale(e,e);mnItemDraw(it.k,0,0);g.restore()}
 if(n>=mnCap())txt('MAX',x,Y-64-n*sp,10.5,C.hazard,800,'center',3)}
/* floor rings and pads in the Moon's own style */
function mnRing(o,r,t,col,k){g.fillStyle='rgba(12,16,24,.72)';circ(o.x,o.y,r);g.fill();g.strokeStyle=rgba(col,.35);g.lineWidth=6;circ(o.x,o.y,r);g.stroke();g.strokeStyle=col;g.lineWidth=2.4;circ(o.x,o.y,r);g.stroke();if(k>0){g.lineWidth=5;g.beginPath();g.arc(o.x,o.y,r,-PI/2,-PI/2+TAU*min(1,k));g.stroke()}txt(t,o.x,o.y,11,'#eef6fb',800)}
function mnPad(u){const l=mlv(u.id),mx=l>=u.max,m=mnS(),x=u.x,y=u.y,s=24;if(mx){g.fillStyle='rgba(14,20,28,.85)';rr(x-15,y-15,30,30,8);g.fill();g.strokeStyle=rgba(C.good,.8);g.lineWidth=2;g.beginPath();g.moveTo(x-7,y);g.lineTo(x-2,y+5);g.lineTo(x+8,y-6);g.stroke();return}
 const c=mnCost(u),pd=(m.paid[u.id]||0)/c,ok=m.bank>=c-(m.paid[u.id]||0),lk=u.lock;g.fillStyle='rgba(0,0,0,.4)';rr(x-s+3,y-s+4,2*s,2*s,12);g.fill();g.fillStyle='rgba(14,20,28,.94)';rr(x-s,y-s,2*s,2*s,12);g.fill();
 if(pd>0){g.save();rr(x-s,y-s,2*s,2*s,12);g.clip();g.fillStyle=rgba(C.good,.7);g.fillRect(x-s,y+s-2*s*pd,2*s,2*s*pd);g.restore()}
 if(ok&&!lk){const k=RM?.5:(T*.9)%1;g.strokeStyle=rgba('#7fe6ff',1-k);g.lineWidth=2.5;rr(x-s-3-k*8,y-s-3-k*8,2*s+6+k*16,2*s+6+k*16,14);g.stroke()}
 g.setLineDash([7,5]);g.lineDashOffset=RM?0:-T*9;g.strokeStyle=ok?'#7fe6ff':'rgba(235,242,248,.5)';g.lineWidth=2.6;rr(x-s,y-s,2*s,2*s,12);g.stroke();g.setLineDash([]);
 if(lk&&ok)txt('NEXT',x,y-6,11,C.good,800);else{g.strokeStyle='#7fe6ff';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(x-7,y-4);g.lineTo(x,y-11);g.lineTo(x+7,y-4);g.stroke();g.lineCap='butt'}
 g.fillStyle='#dfe9f5';rr(x-17,y+6,9,5,1.4);g.fill();txt(String(Math.ceil(c-(m.paid[u.id]||0))),x+5,y+9,12,ok?'#7fe6ff':C.ui,800);
 ctx.font='800 11px '+FONT;const w=max(56,ctx.measureText(u.n).width+16);g.fillStyle='rgba(12,16,24,.92)';rr(x-w/2,y-s-35,w,30,8);g.fill();txt(u.n,x,y-s-25.5,11,C.ui,800);txt('Level '+l+'/'+u.max,x,y-s-12.5,9.5,'#a9bccb',700)}
function mnLabel(t,x,y,c){txt(t,x,y,10.5,c||'#eef6fb',800,'center',3)}
/* the site of the next building: a glowing outline that fills up */
function mnSite(s){const m=mnS(),k=m.put/s.need,b={hab:MP.hab,sol:{x:MP.sol.x,y:MP.sol.y,r:96},sm:MP.sm}[s.id];g.save();g.setLineDash([12,9]);g.lineDashOffset=RM?0:-T*14;g.strokeStyle='rgba(127,230,255,.85)';g.lineWidth=3;if(s.id==='sol')rr(b.x-190,b.y-70,380,130,14);else circ(b.x,b.y,b.r);g.stroke();g.setLineDash([]);g.fillStyle='rgba(127,230,255,.1)';g.fill();g.restore();
 for(let i=0;i<m.put;i++){const a=i/s.need*TAU;mnItemDraw('crate',b.x+Math.cos(a)*(b.r||90)*.6,b.y+Math.sin(a)*(b.r||90)*.4)}
 mnRing(s,42,m.put+'/'+s.need,'#7fe6ff',k);mnLabel(s.n.toUpperCase(),s.x,s.y+58)}
function mnHab(){const h=MP.hab,R=h.r;mnSh(h.x,h.y+20,R*.95,170,.66);g.fillStyle='#6f7a86';g.beginPath();g.ellipse(h.x,h.y+18,R,R*.62,0,0,TAU);g.fill();
 /* two side modules on connecting tubes */for(const s of[-1,1]){g.fillStyle='#aeb9c4';rr(h.x+s*92-14,h.y+18,28,18,4);g.fill();{const k=g.createRadialGradient(h.x+s*124-9,h.y+14,3,h.x+s*124,h.y+24,26);k.addColorStop(0,'#fff');k.addColorStop(1,'#83919e');g.fillStyle=k}circ(h.x+s*124,h.y+24,25);g.fill();g.fillStyle='#ffd98a';circ(h.x+s*124-5,h.y+20,6);g.fill()}
 const d=g.createRadialGradient(h.x-38,h.y-46,8,h.x,h.y-8,R*1.05);d.addColorStop(0,'#ffffff');d.addColorStop(.5,'#dfe7ee');d.addColorStop(1,'#7f8c99');g.fillStyle=d;g.beginPath();g.ellipse(h.x,h.y-4,R*.94,R*.84,0,0,TAU);g.fill();
 g.strokeStyle='rgba(80,95,110,.45)';g.lineWidth=1.6;for(let i=0;i<6;i++){g.beginPath();g.ellipse(h.x,h.y-4,R*.94*Math.abs(Math.cos(i*PI/6)),R*.84,0,0,TAU);g.stroke()}g.beginPath();g.ellipse(h.x,h.y-4,R*.94,R*.3,0,0,TAU);g.stroke();
 /* windows with warm light, the airlock */for(let i=-2;i<=2;i++){if(!i)continue;g.fillStyle='#48525d';circ(h.x+i*31,h.y+6-Math.abs(i)*3,10.5);g.fill();g.fillStyle=i%2?'#ffd98a':'#ffc766';circ(h.x+i*31,h.y+6-Math.abs(i)*3,8);g.fill()}
 g.fillStyle='#56616d';rr(h.x-19,h.y+34,38,44,8);g.fill();g.fillStyle='#ff8a3c';rr(h.x-14,h.y+40,28,38,6);g.fill();g.fillStyle='#2a333d';circ(h.x,h.y+56,6);g.fill();
 g.strokeStyle='#cfd8e0';g.lineWidth=2.4;g.beginPath();g.moveTo(h.x+30,h.y-78);g.lineTo(h.x+30,h.y-126);g.stroke();g.fillStyle='#dfe6ec';g.beginPath();g.ellipse(h.x+30,h.y-128,17,8,-.5,0,TAU);g.fill();if(RM||T%1.6<.8){g.fillStyle='#ff5a4a';circ(h.x+30,h.y-112,2.6);g.fill()}}
function mnSolar(){const n=3+mlv('pow'),b=MP.sol;for(let i=0;i<n;i++){const x=b.x-170+(i%5)*85,y=b.y-18+floor(i/5)*62;mnSh(x,y+22,16,46,.6);g.strokeStyle='#8b97a3';g.lineWidth=4;g.beginPath();g.moveTo(x,y+22);g.lineTo(x,y);g.stroke();
  g.save();g.translate(x,y-8);g.transform(1,.05,-.22,1,0,0);const k=g.createLinearGradient(-36,-20,36,20);k.addColorStop(0,'#5fa6f2');k.addColorStop(.45,'#2456a4');k.addColorStop(1,'#142f63');g.fillStyle='#dfe6ec';rr(-38,-21,76,42,3);g.fill();g.fillStyle=k;g.fillRect(-35.5,-18.5,71,37);g.strokeStyle='rgba(190,220,255,.4)';g.lineWidth=1;g.beginPath();for(let a=-24;a<36;a+=12){g.moveTo(a,-18.5);g.lineTo(a,18.5)}g.moveTo(-35.5,0);g.lineTo(35.5,0);g.stroke();const gl=RM?0:((T*.16+i*.13)%1)*130-60;g.save();g.beginPath();g.rect(-35.5,-18.5,71,37);g.clip();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(gl,-19);g.lineTo(gl+12,-19);g.lineTo(gl-4,19);g.lineTo(gl-16,19);g.fill();g.restore();g.restore()}
 /* the cable to the smelter, with pulses while it runs */if(mnS().step>=2){const p=[[b.x+60,b.y+60],[b.x+100,b.y+170],[MP.sm.x-20,MP.sm.y-70]];const L=()=>{g.beginPath();g.moveTo(p[0][0],p[0][1]);g.quadraticCurveTo(p[1][0]-40,p[1][1],p[2][0],p[2][1])};g.strokeStyle='#30363e';g.lineWidth=5;L();g.stroke();if(MN_.run>.1){g.save();g.setLineDash([8,22]);g.lineDashOffset=RM?0:-T*70;g.strokeStyle='#ffe27a';g.lineWidth=2.6;L();g.stroke();g.restore()}}}
function mnSmelt(){const s=MP.sm,m=mnS(),run=MN_.run,n=mnCells();mnSh(s.x,s.y+22,84,150,.66);
 /* oxygen tanks behind */for(let i=0;i<3;i++){const x=s.x-54+i*54,y=s.y-84;g.fillStyle='#8c99a6';circ(x+2,y+3,24);g.fill();const k=g.createRadialGradient(x-8,y-9,2,x,y,24);k.addColorStop(0,'#fff');k.addColorStop(1,'#a8bccd');g.fillStyle=k;circ(x,y,23);g.fill();g.fillStyle='#4fb7ff';g.fillRect(x-15,y+1,30,3.4);txt('O₂',x,y-7,10,'#2b6ea8',800)}
 g.fillStyle='#5b6672';rr(s.x-88,s.y-50,176,112,14);g.fill();g.fillStyle='#e6edf2';rr(s.x-88,s.y-58,176,104,14);g.fill();g.fillStyle='rgba(70,85,100,.35)';rr(s.x+40,s.y-58,48,104,14);g.fill();
 /* the cells: glass over glowing melt */const cw=min(46,150/n);for(let i=0;i<n;i++){const x=s.x+(i-(n-1)/2)*cw,k=run*(RM?.85:.75+.25*Math.sin(T*3+i*1.9));g.fillStyle='#2a323b';rr(x-cw*.42,s.y-42,cw*.84,60,6);g.fill();const q=g.createLinearGradient(0,s.y-38,0,s.y+14);q.addColorStop(0,mix('#3a2a26','#ffb347',k));q.addColorStop(1,mix('#2a201e','#ff5a1a',k));g.fillStyle=q;rr(x-cw*.33,s.y-37,cw*.66,50,4);g.fill();if(k>.2&&!RM)for(let j=0;j<3;j++){const v=(T*.7+j*.33+i*.2)%1;g.fillStyle='rgba(255,240,190,'+(.7*(1-v))+')';circ(x+Math.sin(j*4+i)*cw*.18,s.y+10-v*44,2);g.fill()}g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-cw*.27,s.y-34,2.4,42)}
 g.fillStyle='#ff8a3c';g.fillRect(s.x-88,s.y+28,176,5);txt('SMELTER',s.x-40,s.y+38.5,8.5,'#4a5763',800);
 /* hopper on the right with its level */const h=MP.hop;g.fillStyle='#7b8794';g.beginPath();g.moveTo(h.x-58,h.y-34);g.lineTo(h.x-14,h.y-40);g.lineTo(h.x-22,h.y+4);g.lineTo(h.x-58,h.y+8);g.closePath();g.fill();const f=clamp(m.hop/80,0,1);g.fillStyle='#2f353d';rr(h.x-20,h.y-86,14,46,4);g.fill();g.fillStyle=f<.08?C.danger:'#c9ced4';rr(h.x-18,h.y-42-42*f,10,42*f,3);g.fill()}
function mnPile(o,n,k,cap,lab){const c=min(floor(n),42);for(let i=0;i<c;i++){const row=floor(i/7),col=i%7,lay=floor(row/2);mnItemDraw(k,o.x-39+col*13+(lay%2)*6,o.y-4+(row%2)*13-lay*9)}mnLabel(lab+' '+floor(n)+(cap?'/'+cap:''),o.x,o.y+34,n>=cap&&cap&&k==='fe'?C.danger:null)}
function mnMine(){const M=MP.mine,l=mlv('dig');for(let i=0;i<1+min(4,l);i++){const a=T*(RM?0:.12)+i*1.9,x=M.x-20+Math.cos(a)*(96+i*18),y=M.y+Math.sin(a)*(52+i*10),dx=-Math.sin(a);mnSh(x,y+8,17,30,.5);g.fillStyle='#2c323a';for(const w of[-14,-1,12]){circ(x+w,y+8,6);g.fill()}g.fillStyle='#ffb52e';rr(x-19,y-10,34,15,4);g.fill();g.fillStyle='#fff';rr(x-(dx>0?-2:16),y-20,13,12,3);g.fill();g.fillStyle='#24465f';g.fillRect(x-(dx>0?-6:15),y-17,7,6);const d=dx>0?1:-1;g.strokeStyle='#8a94a0';g.lineWidth=3;g.beginPath();g.moveTo(x+d*13,y-3);g.lineTo(x+d*27,y+6);g.stroke();g.fillStyle='#6b747f';circ(x+d*28,y+7,8);g.fill();g.fillStyle='rgba(255,250,220,.16)';g.beginPath();g.moveTo(x+d*16,y-8);g.lineTo(x+d*86,y-22);g.lineTo(x+d*86,y+26);g.fill()}}
function mnLander(){const L=MP.land;mnSh(L.x,L.y+22,46,190,.66);g.strokeStyle='#9aa6b2';g.lineWidth=5;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(L.x+s*26,L.y-4);g.lineTo(L.x+s*56,L.y+30);g.stroke();g.fillStyle='#c9d2da';g.beginPath();g.ellipse(L.x+s*57,L.y+32,12,5,0,0,TAU);g.fill()}g.lineCap='butt';
 g.fillStyle='#c98f2a';g.beginPath();g.moveTo(L.x-38,L.y+10);g.lineTo(L.x-32,L.y-22);g.lineTo(L.x+32,L.y-22);g.lineTo(L.x+38,L.y+10);g.closePath();g.fill();g.fillStyle='rgba(255,236,170,.6)';for(let i=0;i<7;i++)g.fillRect(L.x-32+i*9.4,L.y-20+(i%3)*8,6,5);
 const b=g.createLinearGradient(L.x-30,0,L.x+30,0);b.addColorStop(0,'#fff');b.addColorStop(.5,'#dfe6ec');b.addColorStop(1,'#7d8995');g.fillStyle=b;g.beginPath();g.moveTo(L.x-29,L.y-20);g.lineTo(L.x-29,L.y-86);g.quadraticCurveTo(L.x,L.y-150,L.x+29,L.y-86);g.lineTo(L.x+29,L.y-20);g.closePath();g.fill();g.fillStyle='#23384a';circ(L.x-4,L.y-88,10);g.fill();g.fillStyle='#6fc6ff';circ(L.x-6,L.y-90,5);g.fill();g.fillStyle='#ff8a3c';g.fillRect(L.x-29,L.y-62,58,6);g.fillStyle='#56616d';rr(L.x-11,L.y-50,22,32,4);g.fill()}
function mnBot(b){const h=b.k==='haul',x=b.x,y=b.y,f=Math.cos(b.a)<0?-1:1;mnSh(x,y+7,15,22,.5);g.fillStyle='#262c34';for(const w of[-12,0,12]){circ(x+w,y+6,5.4);g.fill();g.fillStyle='#7a858f';circ(x+w,y+6,2);g.fill();g.fillStyle='#262c34'}g.fillStyle='#e9eff4';rr(x-18,y-7,36,11,4);g.fill();g.fillStyle=h?'#4fd8ff':'#ff8a3c';g.fillRect(x-18,y+1,36,2.6);g.fillStyle='#2b3a48';rr(x+f*9-5,y-15,10,9,3);g.fill();g.fillStyle='#7fe6ff';g.fillRect(x+f*12-2,y-13,4,4);const n=min(5,Math.ceil(b.n/3));for(let i=0;i<n;i++)mnItemDraw(h?'reg':'fe',x-f*6+(i%2?4:-4),y-9-floor(i/2)*6)}
function mnDraw(){if(!MN_.bg)mnBg();const m=mnS();VX0=cam.x-cssW/2/zoom-20;VX1=cam.x+cssW/2/zoom+20;VY0=cam.y-cssH/2/zoom-60;VY1=cam.y+cssH/2/zoom+60;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#04060b';ctx.fillRect(0,0,cssW,cssH);ctx.save();ctx.translate(cssW/2+shx,cssH/2+shy);ctx.scale(zoom,zoom);ctx.translate(-cam.x,-cam.y);LBL.length=0;LOBS.length=0;
 /* above the map more stars, below it the same ground mirrored (seen only when zoomed far out on a tall screen) */
 {const B=MN_.bg,x0=clamp(VX0,0,MNW),y0=clamp(VY0,0,MNH),x1=clamp(VX1,0,MNW),y1=clamp(VY1,0,MNH);if(x1>x0&&y1>y0)ctx.drawImage(B,x0*MNK,y0*MNK,(x1-x0)*MNK,(y1-y0)*MNK,x0,y0,x1-x0,y1-y0);
  for(let y=-150;y>VY0-150;y-=150)ctx.drawImage(B,0,0,B.width,150*MNK,0,y,MNW,150);
  if(VY1>MNH){const h=min(700,VY1-MNH+10);ctx.save();ctx.translate(0,2*MNH);ctx.scale(1,-1);ctx.drawImage(B,0,(MNH-h)*MNK,B.width,h*MNK,0,MNH-h,MNW,h+1);ctx.restore()}
  ctx.drawImage(mnEarth(),1230,-8,200,200)}
 /* paths of light studs between the stations */
 mnRing(MP.earth,40,'EARTH','#6fc6ff',max(0,MN_.dwell)/.7);
 if(m.step>=3){mnRing(MP.hop,40,'DUST','#c9ced4',m.hop/80);mnRing(MP.store,42,'STORE','#7fe6ff',0);mnRing(MP.ship,40,'SHIP','#ffd76a',0);mnLabel('sell iron on Earth',MP.ship.x,MP.ship.y+54,'#d9c68c')}
 const E=[];E.push([MP.land.y+20,mnLander]);E.push([MP.mine.y-60,mnMine]);if(m.step>0)E.push([MP.hab.y+60,mnHab]);if(m.step>1)E.push([MP.sol.y+40,mnSolar]);if(m.step>2)E.push([MP.sm.y+40,mnSmelt]);if(m.step<3){E.push([0,()=>mnSite(MNST[m.step])]);E.push([MP.crate.y,()=>mnPile(MP.crate,m.crate,'crate',0,'SUPPLIES')])}
 else{E.push([MP.reg.y,()=>mnPile(MP.reg,m.reg,'reg',mnRegCap(),'MOON DUST')]);E.push([MP.fe.y,()=>mnPile(MP.fe,m.fe,'fe',60+20*mlv('cell'),'IRON')]);for(const u of MNUP)E.push([1,()=>mnPad(u)])}
 for(const b of MN_.bots)E.push([b.y,()=>mnBot(b)]);E.push([MN_.P.y,mnMan]);E.sort((a,b)=>a[0]-b[0]);for(const e of E)e[1]();
 if(MN_.go){g.strokeStyle='rgba(127,230,255,.8)';g.lineWidth=2;circ(MN_.go.x,MN_.go.y,9);g.stroke();g.setLineDash([3,9]);g.beginPath();g.moveTo(MN_.P.x,MN_.P.y);g.lineTo(MN_.go.x,MN_.go.y);g.stroke();g.setLineDash([])}
 for(const q of MN_.puff){g.globalAlpha=clamp(q.l,0,1)*.7;g.fillStyle=q.c||'#d5d8dc';circ(q.x,q.y,q.c?3:2+(1-q.l)*5);g.fill()}g.globalAlpha=1;
 if(MN_.run>.05){g.globalCompositeOperation='lighter';glowC(MP.sm.x,MP.sm.y-10,150,C.molten,.3*MN_.run);g.globalCompositeOperation='source-over'}
 for(const f of MN_.fx){g.globalAlpha=clamp(1.3-f.a,0,1);txt(f.t,f.x,f.y,15,f.c,800,'center',4)}g.globalAlpha=1;
 ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0);if(gCache.x!=null&&!MN_.tr)arrow(gCache.x,gCache.y);if(!MN_.tr)drawPin();else G.pin=null;mnTrans()}
/* the flight: engines, stars rushing by, the world you leave shrinking behind and the other one growing */
function mnTrans(){const t=MN_.tr;if(!t)return;ctx.setTransform(dpr,0,0,dpr,0,0);const k=t.t,a=k<.45?k/.45:k>2.2?clamp((2.7-k)/.5,0,1):1,W=cssW,H=cssH;ctx.globalAlpha=a;ctx.fillStyle='#04060b';ctx.fillRect(0,0,W,H);
 const f=clamp((k-.3)/2.1,0,1),e=ease(f);for(let i=0;i<70;i++){const x=hsh(i)*W,v=.5+hsh(i*3),y=((hsh(i*7)*H+(RM?0:k*v*900))%H);ctx.strokeStyle='rgba(255,255,255,'+(.25+.5*hsh(i*5))+')';ctx.lineWidth=1+hsh(i*2);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-10-40*v*Math.sin(PI*f));ctx.stroke()}
 const ball=(x,y,r,moon)=>{const q=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);if(moon){q.addColorStop(0,'#eceef0');q.addColorStop(1,'#70757d')}else{q.addColorStop(0,'#7fcaff');q.addColorStop(.6,'#2a6ec6');q.addColorStop(1,'#0f3068')}ctx.fillStyle=q;circ(x,y,r);ctx.fill()};
 ball(W/2,H+lerp(-20,240,e),max(1,W*.7*(1-e*.7)),!t.to);ball(W/2,lerp(H*.16,-W*.1,e),lerp(16,W*.75,e*e),t.to);
 const y=H*.56+(RM?0:Math.sin(k*30)*1.5),x=W/2;ctx.save();ctx.translate(x,y);ctx.scale(1.25,1.25);const fl=26+(RM?0:Math.random()*16);const q=ctx.createLinearGradient(0,36,0,36+fl*1.6);q.addColorStop(0,'#fff6c8');q.addColorStop(.4,'#ffab3c');q.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(-12,34);ctx.quadraticCurveTo(0,40+fl*2,12,34);ctx.fill();
 ctx.fillStyle='#aab5c0';ctx.beginPath();ctx.moveTo(-20,8);ctx.lineTo(-40,36);ctx.lineTo(-16,32);ctx.moveTo(20,8);ctx.lineTo(40,36);ctx.lineTo(16,32);ctx.fill();const b=ctx.createLinearGradient(-20,0,20,0);b.addColorStop(0,'#fff');b.addColorStop(1,'#96a3b0');ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(-19,34);ctx.lineTo(-19,-18);ctx.quadraticCurveTo(0,-66,19,-18);ctx.lineTo(19,34);ctx.closePath();ctx.fill();ctx.fillStyle='#ff8a3c';ctx.fillRect(-19,10,38,5);ctx.fillStyle='#23384a';circ(0,-16,8);ctx.fill();ctx.fillStyle='#6fc6ff';circ(-2,-18,4);ctx.fill();ctx.restore();ctx.globalAlpha=1}
/* the ring at the spaceport on Earth */
function mnPort(){if(!mnOpen()||!inView(MPORT.x,MPORT.y,80))return;const k=RM?.5:.5+.5*Math.sin(T*3);glowC(MPORT.x,MPORT.y,70,'#8fb4ff',.18+.14*k);mnRing(MPORT,42,'MOON','#8fb4ff',max(0,MN_.dwell)/.7);txt('stand here to fly',MPORT.x,MPORT.y+56,10.5,C.ui,800,'center',3)}
