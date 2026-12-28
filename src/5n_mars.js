/* ======================= 5n_mars – the Mars chapter: core (22.12, Ørjan: "finish the whole Mars part") =======================
   After the last build on Earth the player flies to Mars and builds a city from nothing. An IDLE game like the works: everything
   starts by hand, then robots do it, then pipes and conveyors. It runs while the player is on Earth and while the app is closed
   (mrAway). NOTHING CAN BE LOST: people never die or leave, storms and meteorites only give bonuses.
   Money means nothing here – everything is paid with STEEL made on Mars (and rare metal for the lab).

   FILES (one scope, joined by build.sh)
     5n_mars.js        this file: data, state, economy, idle, walking, buying, goals, HUD, explanations, hooks
     5n_mars_world.js  the ground (baked), the sky, the green stages, dust fog, footprints, storm, the flight
     5n_mars_build.js  pads, piles and every building (grows with its level), pipes and conveyors, the city
     5n_mars_life.js   the astronaut, settlers, robots, the rover, ships, meteorites
   HOOKS elsewhere: update()/goal()/hud()/endTick (4_game), mrFrame (6_main frame), draw() (5_draw), hitInfo/infoFor (5b_info),
     pUp → mrTap (6_main), setLoops/ambFrame silent (2_gfx/2s_sound), mrPort (the MARS ring at the spaceport), doPrestige keeps S.mars. */
const MRW=3200,MRH=2400,MRSKY=250;
/* where things stand. r = solid radius */
const MQ={land:{x:420,y:1560,r:66},crate:{x:640,y:1450},earth:{x:420,y:1770},hab:{x:640,y:900,r:112},sol:{x:1230,y:430,w:460,h:150},
 mine:{x:2280,y:1370},ore:{x:1960,y:1260},furn:{x:1560,y:1030,r:90},hop:{x:1715,y:1030},fe:{x:1400,y:1100},store:{x:1120,y:1130},
 field:{x:2260,y:590},ice:{x:1985,y:660},wat:{x:1600,y:600,r:80},icew:{x:1745,y:620},green:{x:1180,y:770,w:300,h:130},food:{x:1180,y:890},eat:{x:850,y:1090},
 gar:{x:1010,y:1600,r:72},lab:{x:1400,y:1500,r:74},gas:{x:1860,y:1740,r:104},port:{x:760,y:2010,r:0},mir:{x:1500,y:1960,r:70},shl:{x:2350,y:1900,r:80}};
/* the MARS ring at the spaceport on Earth */
const MRPORT={x:1200,y:2230};
/* the buildings, in order. crates = carried by hand from the ship; c = steel */
const MRB=[
 {id:'hab',n:'Habitat',crates:10,x:640,y:1070,d:'The first dome: air, beds and a kitchen for four people.'},
 {id:'sol',n:'Solar field',crates:10,x:1230,y:560,d:'Power for everything. Mars gets less than half the sunlight of the Earth.'},
 {id:'furn',n:'Steel furnace',crates:16,x:1560,y:1180,d:'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.'},
 {id:'wat',n:'Water plant',c:60,x:1600,y:740,d:'Melts and cleans the ice from under the sand. Water gives drink and air.'},
 {id:'green',n:'Greenhouse',c:260,x:1180,y:640,d:'Grows food under glass, with warm lamps and water from the plant.'},
 {id:'gar',n:'Rover garage',c:900,x:1010,y:1450,d:'A rover that drives out alone and finds new places.'},
 {id:'lab',n:'Laboratory',c:4500,x:1400,y:1350,d:'Turns rare metal into inventions that last for ever.'},
 {id:'gas',n:'Air factory',c:4e4,x:1860,y:1580,d:'Makes gases that hold on to the heat. Mars begins to thaw.'},
 {id:'port',n:'Mars spaceport',c:8e5,x:760,y:1840,d:'Big ships from Earth bring settlers all the time.'},
 {id:'mir',n:'Sky mirrors',c:2.5e7,x:1500,y:1830,d:'Huge mirrors in orbit that send more sunlight down to Mars.'},
 {id:'shl',n:'Magnetic shield',c:2e9,x:2350,y:1760,d:'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.'}];langTab(MRB,'n','d');
/* upgrades paid in steel: b = needs this building; c first price, g growth; costs = fixed list; max */
const MRU=[
 {id:'cap',n:'Backpack',x:880,y:1290,c:10,g:1.75,max:12,b:'furn',d:'+4 to carry'},
 {id:'spd',n:'Boots',x:1000,y:1290,c:14,g:1.9,max:8,b:'furn',d:'+7 % speed'},
 {id:'mine',n:'Excavators',x:2090,y:1130,c:8,g:1.16,b:'furn',d:'more ore'},
 {id:'furn',n:'Furnace',x:1560,y:1180,c:12,g:1.16,b:'furn',d:'more steel'},
 {id:'pow',n:'Solar panels',x:1520,y:470,c:10,g:1.16,b:'furn',d:'more power'},
 {id:'drill',n:'Ice drills',x:2110,y:790,c:24,g:1.16,b:'wat',d:'more ice'},
 {id:'wat',n:'Water plant',x:1600,y:740,c:28,g:1.16,b:'wat',d:'more water'},
 {id:'dome',n:'Homes',x:460,y:1130,c:50,g:1.17,b:'wat',d:'room for more people'},
 {id:'green',n:'Greenhouse',x:1400,y:800,c:90,g:1.16,b:'green',d:'more food'},
 {id:'gas',n:'Air factory',x:1860,y:1900,c:9000,g:1.17,b:'gas',d:'Mars changes faster'},
 {id:'mir',n:'Sky mirrors',x:1500,y:2090,c:4e6,g:1.3,b:'mir',d:'+25 % on the change of Mars'},
 {id:'ln_ore',n:'Ore line',x:1850,y:1120,costs:[30,80,180,400,1000],b:'furn',line:1,d:'drives ore to the furnace'},
 {id:'ln_fe',n:'Steel line',x:1270,y:1230,costs:[40,100,230,520,1300],b:'furn',line:1,d:'drives steel to the store'},
 {id:'ln_ice',n:'Ice line',x:1860,y:500,costs:[60,150,340,760,1900],b:'wat',line:1,d:'drives ice to the water plant'},
 {id:'ln_food',n:'Food line',x:1010,y:920,costs:[150,360,800,1800,4500],b:'green',line:1,d:'drives food to the city'}];langTab(MRU,'n','d');
const MRUm={};MRU.forEach(u=>MRUm[u.id]=u);
/* the last level of a line is not a robot but a pipe / a conveyor: everything flows */
const MRPIPE=5;
/* the pads that do something else than upgrade */
const MRX={rov:{x:1010,y:1450,b:'gar'},lab:{x:1400,y:1350,b:'lab'},ship:{x:760,y:1840,b:'port'}};
/* places the rover can find: sec = how long the trip takes, k = what gets ×mul for ever, rare = rare metal */
const MRSITES=[
 {id:'cliff',n:'Ice cliffs',x:2940,y:430,sec:60,k:'ice',mul:2,d:'Clean blue ice, right at the surface.'},
 {id:'ridge',n:'Red ridge',x:2960,y:1130,sec:240,k:'ore',mul:2,d:'The richest iron ore on Mars.'},
 {id:'probe',n:'An old probe',x:2330,y:2180,sec:600,rare:6,d:'It landed here more than a hundred years ago. The metal can still be used.'},
 {id:'cave',n:'Lava tube',x:200,y:600,sec:1500,k:'house',mul:2,d:'A huge cave made by lava. A whole city district fits inside.'},
 {id:'spring',n:'Warm ground',x:1230,y:2260,sec:3600,k:'pow',mul:2.5,d:'Heat from deep down that can be turned into power.'},
 {id:'field',n:'Meteorite field',x:2930,y:1660,sec:7200,rare:25,d:'Hundreds of iron meteorites lie on the sand.'},
 {id:'salt',n:'Salt flats',x:220,y:2210,sec:10800,k:'food',mul:2.5,d:'Minerals the plants need.'},
 {id:'polar',n:'Polar ice',x:1900,y:330,sec:18000,k:'ice',mul:4,d:'Ice several kilometres thick.'},
 {id:'canyon',n:'The great canyon',x:2900,y:2210,sec:28800,k:'steel',mul:3,d:'Ten times longer and four times deeper than any canyon on Earth.'},
 {id:'river',n:'Old river bed',x:180,y:1200,sec:36000,k:'gas',mul:3,d:'Water ran here billions of years ago. It will again.'}];langTab(MRSITES,'n','d');
const MRSm={};MRSITES.forEach(s=>MRSm[s.id]=s);
/* the lab: bought in order with rare metal */
const MRTECH=[{n:'Better drills',c:4,k:'ore',mul:1.5},{n:'Warm suits',c:6,k:'all',mul:1.2},{n:'Red-light lamps',c:9,k:'food',mul:2},{n:'Double-sided panels',c:13,k:'pow',mul:2},{n:'Printed homes',c:18,k:'house',mul:2},{n:'Hydrogen furnace',c:25,k:'steel',mul:2},
 {n:'Smart robots',c:34,k:'all',mul:1.5},{n:'Ice melter',c:45,k:'ice',mul:2.5},{n:'Moss that likes the cold',c:60,k:'gas',mul:2},{n:'Fusion power',c:80,k:'pow',mul:4},{n:'Stronger glass',c:105,k:'house',mul:3},{n:'City computer',c:140,k:'all',mul:2},{n:'Trees that grow fast',c:190,k:'gas',mul:3}];langTab(MRTECH,'n');
const mrTech=i=>MRTECH[i]||{n:tx('Better everything {0}',i-MRTECH.length+1),c:Math.round(260*Math.pow(1.35,i-MRTECH.length)),k:'all',mul:1.25};
/* the planet: gas needed for each step (total). Every step: all production ×1.4 for ever */
const MRSTAGE=[{n:'The red planet',g:0},{n:'The frost melts',g:4e3,t:'It is getting warmer. The frost in the craters turns to water.'},{n:'Thicker air',g:1e5,t:'The sky is getting lighter, and the wind carries clouds.'},{n:'The first lake',g:2e6,t:'Open water on Mars, for the first time in three billion years!'},{n:'Moss',g:3e7,t:'The first plants grow outdoors.'},{n:'Grass',g:4e8,t:'The plains turn green.'},{n:'Forest',g:8e9,t:'Trees. Real trees.'},{n:'Blue sky',g:1.5e11,t:'Take off your helmet. The air is good. Mars is alive!'}];langTab(MRSTAGE,'n','t');
const MRGOALP=[10,25,50,100,250,500,1e3,2500,5e3,1e4,2.5e4,5e4,1e5,2.5e5,5e5,1e6,1e7,1e8,1e9];for(let i=10;i<=80;i++)MRGOALP.push(+('1e'+i));/* (23.12) there is always a next goal */
/* ---------- state ---------- */
const mrFresh=()=>({v:1,b:0,put:0,crate:14,ore:8,hop:0,fe:0,bank:0,ice:0,icew:0,food:0,fw:0,ff:0,fs:0,pop:0,lv:{},paid:{},gas:0,stage:0,rare:0,ex:{},rov:null,lab:0,pg:0,boost:0,t:Date.now(),tot:0,play:0,seen:0,here:0,shipT:0,met:null,trips:0,car:null,ark:null});
/* the state, repaired once after loading: a damaged save must never stop the game */
function mrFix(o){const f=mrFresh();if(!o||typeof o!=='object')return f;for(const k in f){const v=o[k],w=f[k];if(typeof w==='number')f[k]=Number.isFinite(v)&&v>=0?v:w;else if(w&&typeof w==='object')f[k]=v&&typeof v==='object'&&!Array.isArray(v)?v:w}
 f.b=min(MRB.length,floor(f.b));f.stage=min(MRSTAGE.length-1,floor(f.stage));f.pg=min(MRGOALP.length,floor(f.pg));f.lab=min(300,floor(f.lab));f.pop=min(f.pop,1e90);if(f.t>Date.now()+6e4)f.t=Date.now();const lv={};for(const u of MRU){const v=f.lv[u.id];if(Number.isFinite(v)&&v>0)lv[u.id]=min(u.costs?u.costs.length:u.max||400,floor(v))}f.lv=lv;for(const k in f.paid)if(!Number.isFinite(f.paid[k]))delete f.paid[k];
 const r=o.rov;f.rov=r&&Number.isFinite(r.t)&&Number.isFinite(r.d)&&r.d>0?{s:MRSm[r.s]?r.s:'',t:r.t,d:r.d}:null;const q=o.met;f.met=q&&Number.isFinite(q.x)&&Number.isFinite(q.y)?{x:clamp(q.x,200,MRW-200),y:clamp(q.y,MRSKY+100,MRH-100),t:0}:null;/* what was in the backpack when the app closed goes back to its pile */const c=o.car;f.car=null;if(c&&['crate','ore','fe','ice','food'].includes(c.k)&&Number.isFinite(c.u)&&c.u>0)f[c.k]+=c.u;/* the city ship and the voyage (5r_ark) */f.ark=o.ark?avFix(o.ark):null;return f}
let MR_OK=null;const mrS=()=>{if(S.mars&&S.mars===MR_OK)return MR_OK;return MR_OK=S.mars=S.mars?mrFix(S.mars):mrFresh()};
const MR_={P:{x:560,y:1700,vx:0,vy:0,walk:0,stack:[],moving:false,face:'u'},cam:{x:560,y:1700},go:null,fx:[],puff:[],tr:null,act:0,pad:null,dw:0,buyN:0,foot:0,dwell:0,ec:null,storm:null,dusty:false,sweep:0,metT:90,stormT:200,run:{},ready:false};
const mrHas=id=>{const i=MRB.findIndex(b=>b.id===id);return mrS().b>i};
const mrLv=id=>mrS().lv[id]||0;
const mrOpen=()=>S.ph>=BUILDS.length,mrGo2=()=>mrOpen()||!!(S.mars&&S.mars.seen);/* after New Mill the city can still be visited with the planet button *//* Mars opens when the last build on Earth stands */
/* output of level l: grows evenly, and doubles at every 10th level (the building also gets bigger then) */
const mrFx=l=>l<=0?0:l*Math.pow(2,floor(l/10));
const mrTier=id=>min(6,floor(mrLv(id)/10));
/* the start is quick; from level MRSOFT every level costs MRLATE more again, so the planet takes days, not an hour (tests/marsbot.js) */
const MRSOFT=15,MRLATE=1.05;
const mrMax=u=>u.costs?u.costs.length:u.max||1e9;
const mrCost=u=>u.costs?u.costs[min(u.costs.length-1,mrLv(u.id))]:Math.round(u.c*Math.pow(u.g,mrLv(u.id))*Math.pow(MRLATE,max(0,mrLv(u.id)-MRSOFT)));
const mrUpOn=u=>mrHas(u.b)&&mrLv(u.id)<mrMax(u);
const mrCap=()=>8+4*mrLv('cap'),mrSpd=()=>185*(1+.07*mrLv('spd'));
/* ---------- economy ---------- */
const mrMul=k=>{const m=mrS();let x=1;for(const s of MRSITES)if(m.ex[s.id]&&s.k===k)x*=s.mul;for(let i=0;i<m.lab&&i<MRTECH.length;i++)if(MRTECH[i].k===k)x*=MRTECH[i].mul;if(k==='all'&&m.lab>MRTECH.length)x*=Math.pow(1.25,m.lab-MRTECH.length);return x};
const mrPeople=()=>1+.35*Math.log10(1+max(0,mrS().pop));/* more people = everything goes faster */
const mrAll=()=>mrPeople()*Math.pow(1.4,mrS().stage)*mrMul('all')*(mrS().boost>0?2:1)*(MR_.aw?1:adMul())*avMars();/* the 2× video counts here too, but not for the time away */
const mrLine=id=>{const l=mrLv(id);return l>=MRPIPE?1e99:l*3*mrAll()};
/* what everything can do per second right now */
function mrRates(){const A=mrAll(),f=id=>mrFx(1+mrLv(id)),h=id=>mrHas(id);
 /* power is one more thing the steel needs, like ore: buying something else can never make the base slower */
 const ore=1.3*f('mine')*A*mrMul('ore'),fur=.6*f('furn')*A*mrMul('steel'),sup=.7*f('pow')*A*mrMul('pow'),need=min(ore/2,fur),pw=min(1,sup/need);
 return{pw,sup,need,ore,steel:min(fur,sup),fur,ice:h('wat')?1.1*f('drill')*A*mrMul('ice'):0,water:h('wat')?1*f('wat')*A*mrMul('ice'):0,food:h('green')?.7*f('green')*A*mrMul('food'):0,
  house:4+6*(mrFx(mrLv('dome')))*mrMul('house')*Math.pow(1.25,mrS().stage),gas:h('gas')?1.4*f('gas')*Math.sqrt(A)*mrMul('gas')*(1+.25*mrLv('mir'))*Math.pow(2,floor(mrLv('mir')/10))*(h('mir')?2:1)*(h('shl')?4:1):0}}
/* one step of the whole base. Works for a frame as well as for 10 s at a time (away) */
function mrStep(dt,R){const m=mrS();if(!mrHas('furn')){m.crate=min(30,m.crate+dt*1.1);return}
 const cap=r=>max(60,r*40),mv=(from,to,l,room)=>{const k=max(0,min(m[from],mrLine(l)*dt,room));m[from]-=k;return k};
 m.ore=max(m.ore,min(cap(R.ore),m.ore+R.ore*dt));m.hop+=mv('ore','hop','ln_ore',max(60,R.steel*80)-m.hop);
 const s=max(0,min(R.steel*dt,m.hop/2,cap(R.steel)-m.fe));m.hop-=2*s;m.fe+=s;m.tot+=s;
 const d=mv('fe','bank','ln_fe',1e99);m.bank+=d;const em=(k,v,T)=>{m[k]+=(v/dt-m[k])*min(1,dt/T)};em('fs',d,20);
 let w=0,e=0;if(mrHas('wat')){m.ice=max(m.ice,min(cap(R.ice),m.ice+R.ice*dt));m.icew+=mv('ice','icew','ln_ice',cap(R.water)-m.icew);w=min(R.water*dt,m.icew);m.icew-=w}em('fw',w,60);
 if(mrHas('green')){const g=min(R.food*dt,m.fw*.8*dt);m.food=max(m.food,min(cap(R.food),m.food+g));e=mv('food','ff','ln_food',1e99)}em('ff',e+(MR_.ate||0),90);MR_.ate=0;
 /* people move in as long as there is room, water and food. They never leave */
 const T=mrPopT(R);if(m.pop<T.t)m.pop=min(T.t,m.pop+(max(.05,(T.t-m.pop)/150)+(mrHas('port')?T.t/900:0))*dt);
 if(R.gas>0){m.gas+=R.gas*dt}
 m.boost=max(0,m.boost-dt);if(m.rov)m.rov.t+=dt*(1+.0*0);
 MR_.run.furn=s>0;MR_.run.wat=w>0;MR_.run.food=m.food>0||mrHas('green')&&mrLv('ln_food')>=MRPIPE/* the tube leaves no pile */}
/* how many can live here, and what is short: homes, water or food */
function mrPopT(R){const m=mrS(),a=[['dome',R.house],['wat',mrHas('wat')?6+m.fw*9:4],['green',mrHas('green')?10+m.ff*16:mrHas('wat')?10:4]];let b=a[0];for(const q of a)if(q[1]<b[1])b=q;return{t:floor(b[1]),lim:b[0]}}
/* what holds the steel back */
function mrLim(R){R=R||mrRates();const o=[['pow',R.sup],['mine',R.ore/2],['ln_ore',mrLine('ln_ore')/2],['furn',R.fur],['ln_fe',mrLine('ln_fe')]];let b=o[0];for(const q of o)if(q[1]<b[1]*.999)b=q;return b[0]}
/* things that happen when a border is crossed: planet steps, people goals, the rover coming home. quiet = while away */
function mrCheck(quiet){const m=mrS(),out=[];
 while(m.stage<MRSTAGE.length-1&&m.gas>=MRSTAGE[m.stage+1].g){m.stage++;const s=MRSTAGE[m.stage];out.push(tx('Mars: {0}',s.n));m.rare+=5*m.stage;if(typeof mrWorldStage==='function')mrWorldStage(m.stage);if(!quiet){toast(tx('Mars: {0}!',s.n),true);toast(s.t);toast(tx('Everything on Mars is 40 % faster'));sfx('mile');buzz(40);shake=6}try{kitEv('mars_stage',{n:m.stage})}catch(e){}save()}
 while(m.pg<MRGOALP.length&&m.pop>=MRGOALP[m.pg]){const r=2+m.pg;m.rare+=r;const n=MRGOALP[m.pg++];out.push(tx('Goal reached: {0} people',fmt(n)));if(!quiet){toast(tx('{0} people live on Mars! +{1} rare metal',fmt(n),r),true);sfx('level')}}
 if(m.rov&&m.rov.t>=m.rov.d){const s=MRSm[m.rov.s],back=m.rov;m.rov=null;let msg;if(s){m.ex[s.id]=1;if(s.rare)m.rare+=s.rare;msg=tx('The rover found: {0}',s.n)+' · '+mrGain(s)}else{const r=3+floor(back.d/600);m.rare+=r;m.trips++;msg=tx('The rover is back')+' · '+tx('+{0} rare metal',r)}
  out.push(msg);if(typeof mrWorldSite==='function'&&s)mrWorldSite(s);if(!quiet){toast(msg,true);if(s)toast(s.d);sfx('mile')}save()}
 avCheck(quiet,out);return out}
const MRKN={ice:'ice and water',ore:'ore',steel:'steel',food:'food',house:'room for people',pow:'power',gas:'speed for the change of Mars',all:'everything'};langTab(MRKN,...Object.keys(MRKN));
const mrX=s=>tx('{0}× {1}',dsep(String(s.mul)),MRKN[s.k]);
const mrGain=s=>s.k?mrX(s):tx('+{0} rare metal',s.rare);
/* time that passed without frames (the app closed or in the background): the same steps, coarser. Paid like the works' away money */
function mrAway(sec){const m=mrS();if(!mrHas('furn')){m.crate=30;return null}const real=sec,b0=m.bank,p0=m.pop,g0=m.gas;const T=min(sec,offCap())*max(.5,offShare());m.boost=0;m.shipT=max(0,m.shipT-real);MR_.aw=true;const n=min(9000,max(1,Math.ceil(T/6))),dt=T/n;
 if(m.rov)m.rov.t+=max(0,real-T);/* the rover drives on in real time */for(let i=0;i<n;i++){mrStep(dt,mrRates());if(i%20===0)mrCheckQ()}const av=avAway(real);const ev=(MR_.awayEv||[]).concat(mrCheck(true));MR_.awayEv=[];if(m.met)m.met.t=0;MR_.aw=false;
 return{sec:real,steel:m.bank-b0,pop:floor(m.pop)-floor(p0),gas:m.gas-g0,av,ev}}
function mrCheckQ(){const e=mrCheck(true);if(e.length)MR_.awayEv=(MR_.awayEv||[]).concat(e)}
function mrSim(dt){if(!S.mars||!S.mars.seen)return;const m=mrS();const now=Date.now(),gap=(now-(m.t||now))/1000;m.t=now;
 if(gap>60){const r=mrAway(gap);if(r&&gap>600&&(!mrLv('ln_ore')||!mrLv('ln_fe'))||r&&(r.steel>=1||r.pop>0||r.av>=1||r.ev.length)){if(!mrLv('ln_ore')||!mrLv('ln_fe'))r.ev.push(tx('Robots work while you are away. Get the Ore line and the Steel line'));if(G.mars||m.here)MR_.back=r;else MR_.homeEv=(MR_.homeEv||[]).concat(r.ev)}}
 m.shipT=max(0,m.shipT-dt);/* 'Ready again in 10 min' counts everywhere (23.12: it stood still on Earth and while the app was closed) */let left=min(dt,5);const R=mrRates();MR_.R=R;while(left>1e-6){const k=min(left,.25);mrStep(k,R);left-=k}avTick(dt);
 MR_.ck=(MR_.ck||0)+dt;if(MR_.ck>.5){MR_.ck=0;{const s=MR_.P.stack;m.car=G.mars&&s.length?{k:s[0].k,u:s.reduce((a,i)=>a+i.u,0)}:null}const e=mrCheck(!G.mars);if(!G.mars&&e.length)MR_.homeEv=(MR_.homeEv||[]).concat(e)}
 if(G.mars)m.play+=dt}
/* the card with what happened while the player was away */
function mrBackCard(){const r=MR_.back;if(!r||G.modal||MR_.tr||G.mode!=='play')return;MR_.back=null;const L=[];if(r.av>=1&&avS()&&avS().pl)L.push('<b>+'+fmt(floor(r.av))+'</b> '+lc(avPl(avS().n).form));if(r.steel>=1)L.push(tx(G.av?'<b>+{0}</b> steel on Mars':'<b>+{0}</b> steel',fmt(floor(r.steel))));if(r.pop>0)L.push(tx('<b>+{0}</b> people',fmt(r.pop)));for(const e of r.ev.slice(0,5))L.push(e);
 showModal(tx(G.av?'Welcome back':'Back on Mars'),(r.sec>offCap()+60&&!G.av?tx('Mars worked for {0} while you were away:',mrDur(offCap())):tx('While you were away:'))+'<br>'+L.join('<br>'),tx('OK'),()=>{closeModal()},true);$('modal').classList.remove('start')}
/* ---------- travelling ---------- */
function mrTravel(to){if(MR_.tr)return;G.go=null;G.fling=null;J.on=false;hideInfo();MR_.tr={t:0,to,sw:false};sfx('tap');buzz(20)}
/* how far out Mars may be zoomed */
const mrZmin=()=>G.av==='ship'?avZmin():G.av?max(cssW/AVW,.72*cssH/AVH):max(cssW/MRW,.72*cssH/MRH);
function mrSwap(to){if(G.av)avLeave();const m=mrS();G.mars=to;m.here=to?1:0;stage.classList.toggle('onmars',to);G.free=false;G.fling=null;qT.length=0;tOn=0;$('toast').classList.remove('on');zoom=BZ*UZ;hudT=0;gCache={};G.pin=null;
 /* zoomed out further on Earth than Mars allows: the zoom of Earth comes back on the way home unless the player zoomed here */
 if(to){const u=UZ;if(u<uzMin()){setUZ(u);MR_.euz=[u,UZ]}else MR_.euz=null}else if(MR_.euz){if(Math.abs(UZ-MR_.euz[1])<.002)setUZ(MR_.euz[0]);MR_.euz=null}
 if(to){MR_.ec={x:cam.x,y:cam.y};MR_.ep={x:P.x,y:P.y};if(MR_.left&&Date.now()-MR_.left.t>60e3){const q=MR_.left,b=MR_.back;MR_.back={sec:0,steel:m.bank-q.b,pop:floor(m.pop)-floor(q.p),gas:0,av:avMade()-(q.a||0),ev:[...new Set((MR_.homeEv||[]).concat(b?b.ev:[]))]}}MR_.homeEv=[];const p=MR_.P;p.x=MQ.earth.x+80;p.y=MQ.earth.y-10;p.vx=p.vy=0;p.face='u';p.stack=[];MR_.cam.x=p.x;MR_.cam.y=p.y;MR_.go=null;MR_.dwell=-1;if(!m.seen){m.seen=1;m.t=Date.now();toast(tx('Welcome to Mars!'),true);toast(tx('Money is no use here. Build with what you find'))}try{kitEv('mars',{b:m.b,stage:m.stage,pop:floor(m.pop)})}catch(e){}}
 else{for(const i of MR_.P.stack)m[i.k]+=i.u;MR_.P.stack=[];m.car=null;MR_.left={t:Date.now(),b:m.bank,p:m.pop,a:avMade()};if(MR_.ec){cam.x=MR_.ec.x;cam.y=MR_.ec.y}const e=MR_.ep;if(e&&hyp(e.x-MRPORT.x,e.y-MRPORT.y)>70){P.x=e.x;P.y=e.y}else if(mrOpen()){P.x=MRPORT.x;P.y=MRPORT.y+86}P.vx=P.vy=0;MR_.dwell=-1}
 save()}
/* ---------- the player ---------- */
const mrTxt=(t,x,y,c)=>{MR_.fx.push({t,x,y,a:0,c:c||'#fff1de'});if(MR_.fx.length>24)MR_.fx.shift()};
const mrSol=()=>{const o=[MQ.land];for(const k of['hab','furn','wat','gar','lab','gas','mir','shl'])if(mrHas(k))o.push(MQ[k]);/* the greenhouse is long: three circles in a row; the spaceport's tower */if(mrHas('green'))for(const d of[-95,0,95])o.push(MRGLS[d+95]||(MRGLS[d+95]={x:MQ.green.x+d,y:MQ.green.y-4,r:58,gh:1}));if(mrHas('port'))o.push(MRTOW);if(avS())o.push(AVYS);return o};
const MRGLS={},MRTOW={x:944,y:2005,r:36};
function mrTap(wx,wy,only){if(G.av==='ship'){if(!only)avShipTap(wx,wy);return true}const pd=MR_.pad;if(pd&&MR_.used&&pd.t!=='build'/* also the lab and the ship: the goal may point at the pad he stands on */&&hyp(wx-pd.x,wy-pd.y)<50&&hyp(MR_.P.x-pd.x,MR_.P.y-pd.y)<42){MR_.used=false;MR_.dw=.3;return true}/* a tap on the pad you stand on (or the E key: only): go on */if(only)return false;const av=G.av;
 MR_.go={x:clamp(wx,40,(av?AVW:MRW)-40),y:clamp(wy,(av?AVSKY:MRSKY)+50,(av?AVH:MRH)-50),t:0}}
const mrStackK=()=>{const s=MR_.P.stack;return s.length?s[0].k:null};
/* one carried piece is worth more the bigger the base is, so carrying helps for a long time */
const mrUnit=k=>max(1,floor(MR_.R?MR_.R[k==='fe'?'steel':k]*.35:0));
function mrPick(k,from,o){const p=MR_.P,m=mrS(),u=k==='crate'?1:mrUnit(k);if(MR_.go&&hyp(MR_.go.x-o.x,MR_.go.y-o.y)>70)return false;if(p.stack.length>=mrCap()||p.stack.length&&p.stack[0].k!==k||m[from]<u)return false;m[from]-=u;p.stack.push({k,u,age:0});sfx('pop',min(10,p.stack.length));return true}
/* the long greenhouse: when the straight way crosses it, walk by the best corner */
function mrCut(a,b,X,Y){const c=MQ.green;let t0=0,t1=1;for(const[p,d,h]of[[a.x-c.x,b.x-a.x,X],[a.y-c.y+4,b.y-a.y,Y]]){if(Math.abs(d)<1e-6){if(Math.abs(p)>=h)return false;continue}let u=(-h-p)/d,v=(h-p)/d;if(u>v)[u,v]=[v,u];t0=max(t0,u);t1=min(t1,v)}return t1-t0>.001}
function mrVia(p,go){if(G.av)return avVia(p,go);if(!mrHas('green')||!mrCut(p,go,160,72))return go;let b=go,bd=1e9;for(const sx of[-1,1])for(const sy of[-1,1]){const c={x:MQ.green.x+sx*184,y:MQ.green.y-4+sy*92};if(hyp(c.x-p.x,c.y-p.y)<4||mrCut(p,c,160,72))continue;const d=hyp(c.x-p.x,c.y-p.y)+hyp(go.x-c.x,go.y-c.y)+(mrCut(c,go,160,72)?250:0);if(d<bd){bd=d;b=c}}return b}
function mrMove(dt){const p=MR_.P,av=G.av,SOL=av?avSol():mrSol();let ix=0,iy=0;/* also on the planets of the voyage (5r_ark) */
 if(!G.modal&&!MR_.tr){if(J.on&&!J.drag&&!J.lp&&performance.now()-J.t0>450){J.lp=true;if(J.hit&&J.hit.type==='mr'&&showInfo(J.hit)){MR_.go=null;buzz(8)}}
  if(J.on&&J.virt){const dx=J.x-J.ox,dy=J.y-J.oy,q=hyp(dx,dy);if(q>6){ix=dx/q;iy=dy/q}}if(keys.l)ix-=1;if(keys.r)ix+=1;if(keys.u)iy-=1;if(keys.d)iy+=1;
  if(ix||iy){MR_.go=null;G.free=false}else if(MR_.go){const g2=MR_.go,v2=mrVia(p,g2),dx=v2.x-p.x,dy=v2.y-p.y,d=hyp(dx,dy);g2.t+=dt;if(hyp(g2.x-p.x,g2.y-p.y)<6||g2.t>40)MR_.go=null;else{const k=min(1,d/36+.25);ix=dx/d*k;iy=dy/d*k;
    /* walk round what stands in the way: keep to the side chosen at the first touch */
    for(const o of SOL){if(o.gh)continue;const ox=o.x-p.x,oy=o.y-p.y,od=hyp(ox,oy)||1;if(od>o.r+24||ox*dx+oy*dy<=0)continue;if(hyp(g2.x-o.x,g2.y-o.y)<o.r+16){MR_.go=null;ix=iy=0;break}
     const u2=clamp((ox*dx+oy*dy)/(d*d),0,1);if(hyp(p.x+dx*u2-o.x,p.y+dy*u2-o.y)>o.r+15)continue;
     if(g2.o!==o){g2.o=o;g2.s=(-oy*dx+ox*dy)>=0?1:-1}ix=-oy/od*g2.s-ox/od*.04;iy=ox/od*g2.s-oy/od*.04}}}}
 const im=hyp(ix,iy);if(im>1){ix/=im;iy/=im}const sp=mrSpd()*(av?avSpd():1),kk=min(1,dt*7);/* the light, floating walk Ørjan liked on the Moon */
 p.vx=lerp(p.vx,ix*sp,kk);p.vy=lerp(p.vy,iy*sp,kk);const X0=p.x,Y0=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
 for(const o of SOL){const dx=p.x-o.x,dy=p.y-o.y,d=hyp(dx,dy)||1;if(d<o.r+16){p.x=o.x+dx/d*(o.r+16);p.y=o.y+dy/d*(o.r+16)}}
 /* the lakes (set by the world file) */for(const w of av?[]:MR_.water||[]){const dx=(p.x-w.x)/(w.rx+12),dy=(p.y-w.y)/(w.ry+10),d=hyp(dx,dy);if(d<1&&d>0){p.x=w.x+dx/d*(w.rx+12);p.y=w.y+dy/d*(w.ry+10);if(MR_.go&&hyp((MR_.go.x-w.x)/w.rx,(MR_.go.y-w.y)/w.ry)<1)MR_.go=null}}
 if(av)avShore(p,X0,Y0);p.x=clamp(p.x,30,(av?AVW:MRW)-30);p.y=clamp(p.y,(av?AVSKY:MRSKY)+44,(av?AVH:MRH)-40);
 const v=hyp(p.vx,p.vy);p.moving=v>24;if(p.moving){p.walk+=dt*v*.034;MR_.foot+=v*dt;if(MR_.foot>25){MR_.foot=0;p.ft=-(p.ft||1);const a=Math.atan2(p.vy,p.vx);(av?avPrint:mrPrint)(p.x-Math.sin(a)*5*p.ft,p.y+Math.cos(a)*5*p.ft,a);if(!RM)for(let i=0;i<3;i++)MR_.puff.push({x:p.x,y:p.y+3,vx:rnd(-16,16)-p.vx*.12,vy:rnd(-20,-4),l:.7,...(av?{c:AV_.dust,d:1}:{})})}}}
function mrAct(dt){const p=MR_.P,m=mrS(),nr=(o,r)=>hyp(p.x-o.x,p.y-o.y)<r,top=mrStackK();for(const i of p.stack)i.age+=dt;
 const fl=mrHas('furn');MR_.act-=dt;if(MR_.act<=0){let done=false;const drop=(k,o,fn,sd)=>{if(done||top!==k||!nr(o,58))return;const it=p.stack.pop();fn(it);done=true;sfx(sd||'drop')};
  if(!fl){const s=MRB[m.b];if(nr(MQ.crate,60))done=mrPick('crate','crate',MQ.crate);if(!done&&top==='crate'&&nr(s,58)){p.stack.pop();m.put++;done=true;sfx('drop');if(m.put>=s.crates)mrBuilt()}}
  else{if(top==='crate')p.stack.length=0;
   if(nr(MQ.ore,66)&&mrLv('ln_ore')<MRPIPE)done=mrPick('ore','ore',MQ.ore);drop('ore',MQ.hop,it=>{m.hop+=it.u});
   if(!done&&nr(MQ.fe,60)&&mrLv('ln_fe')<MRPIPE)done=mrPick('fe','fe',MQ.fe);drop('fe',MQ.store,it=>{m.bank+=it.u;m.fs+=it.u/20;mrTxt('+'+fmt(it.u),MQ.store.x,MQ.store.y-44)},'clank');
   if(mrHas('wat')){if(!done&&nr(MQ.ice,66)&&mrLv('ln_ice')<MRPIPE)done=mrPick('ice','ice',MQ.ice);drop('ice',MQ.icew,it=>{m.icew+=it.u})}
   if(mrHas('green')){if(!done&&nr(MQ.food,60)&&mrLv('ln_food')<MRPIPE)done=mrPick('food','food',MQ.food);drop('food',MQ.eat,it=>{MR_.ate=(MR_.ate||0)+it.u})}}
  if(done)MR_.act=p.stack.length>14?.045:.08}
 mrPads(dt);
 /* the meteorite */if(m.met&&m.met.t<=0&&nr(m.met,54)){const r=1+floor(m.stage/2)+min(4,floor(m.b/3)),st=floor(mrRates().steel*90)+10;m.rare+=r;m.bank+=st;mrTxt(tx('+{0} rare metal',r),m.met.x,m.met.y-50,'#ffd76a');mrTxt(tx('+{0} steel',fmt(st)),m.met.x,m.met.y-26);mrBurst(m.met.x,m.met.y);sfx('mile');buzz(20);m.met=null;save()}
 /* after a storm the panels are dusty: sweep them for double speed */
 if(MR_.dusty&&mrHas('sol')&&Math.abs(p.x-MQ.sol.x)<MQ.sol.w/2+50&&Math.abs(p.y-MQ.sol.y)<MQ.sol.h/2+70){MR_.sweep+=dt;if(MR_.sweep>2){MR_.dusty=false;MR_.sweep=0;m.boost=90;toast(tx('Clean panels! Everything on Mars runs 2× for 90 seconds'),true);sfx('level');mrBurst(MQ.sol.x,MQ.sol.y)}}else MR_.sweep=max(0,MR_.sweep-dt);
 if(nr(MQ.earth,42)&&!p.moving){MR_.dwell=MR_.dwell<0?MR_.dwell:MR_.dwell+dt;if(MR_.dwell>.7){MR_.dwell=-1;mrTravel(false)}}else if(!nr(MQ.earth,58))MR_.dwell=0}
/* every pad: what stands on it now */
function mrPadList(){const m=mrS(),o=[];if(!mrHas('furn'))return o;const nb=MRB[m.b];if(nb)o.push({t:'build',id:'b_'+nb.id,b:nb,x:nb.x,y:nb.y,cost:nb.c,n:nb.n});
 for(const u of MRU)if(mrHas(u.b)&&!(nb&&nb.x===u.x&&nb.y===u.y))o.push({t:'up',id:u.id,u,x:u.x,y:u.y,cost:mrCost(u),n:u.n,max:mrLv(u.id)>=mrMax(u)});
 if(mrHas('gar'))o.push({t:'rov',id:'rov',x:MRX.rov.x,y:MRX.rov.y,n:tx('Rover')});
 if(mrHas('lab'))o.push({t:'lab',id:'lab',x:MRX.lab.x,y:MRX.lab.y,n:mrTech(m.lab).n,cost:mrTech(m.lab).c,rare:1});
 if(mrHas('port'))o.push({t:'ship',id:'ship',x:MRX.ship.x,y:MRX.ship.y,n:tx('Call a ship'),cost:mrShipCost(),money:1,wait:m.shipT});
 const y=avYardPad();if(y)o.push(y);return o}
/* a big ship from Earth: the one thing money can buy here. Ten minutes of the works' income */
const mrShipCost=()=>max(1e9,Math.round((S.rate||0)*600));
function mrPads(dt){const p=MR_.P,m=mrS();const on=mrPadList().find(d=>hyp(p.x-d.x,p.y-d.y)<42&&!d.max)||null;
 if(!on||!MR_.pad||on.id!==MR_.pad.id){MR_.pad=on;MR_.dw=0;MR_.buyN=0;MR_.used=false}else MR_.pad=on;if(!on||p.moving||G.modal)return;MR_.dw+=dt;if(MR_.dw<.35)return;
 if(on.t==='yard'){avYardPay(on,dt);return}
 if(on.t==='rov'){if(!MR_.used){MR_.used=true;mrRoverCard()}return}
 if(on.t==='ship'){if(!MR_.used&&m.shipT<=0&&S.money>=on.cost&&MR_.dw>1){MR_.used=true;S.money-=on.cost;m.shipT=600;const T=mrPopT(mrRates()),n=max(4,Math.ceil(T.t*(m.pop<T.t?.1:.03))),q=4+4*m.stage;m.pop+=n;m.rare+=q;MR_.shipIn=0;toast(tx('A ship from Earth: +{0} people and {1} rare metal',fmt(n),q),true);sfx('mile');save()}return}
 if(on.rare){if(!MR_.used&&m.rare>=on.cost&&MR_.dw>.8){MR_.used=true;m.rare-=on.cost;const t=mrTech(m.lab++);toast(t.n+': '+mrX(t),true);sfx('level');buzz(20);mrBurst(on.x,on.y);save()}return}
 /* steel: the longer you stand, the faster it goes. A building stops the buying */
 if(MR_.used)return;/* after a level the next one only starts if it can be paid at once; otherwise the pad stops, so saving for something else always works */if(MR_.buyN>0&&!m.paid[on.id]&&m.bank<on.cost){MR_.used=true;MR_.buyN=0;return}
 const c=on.cost,pd=m.paid[on.id]||0,pay=min(c-pd,m.bank,max(1,c*dt*(1.8+MR_.buyN*.9)));if(pay>0){G.payAt=performance.now();m.bank-=pay;m.paid[on.id]=pd+pay;MR_.tk=(MR_.tk||0)+dt;if(MR_.tk>.07){MR_.tk=0;sfx('tick',200*(pd+pay)/c)}}
 if((m.paid[on.id]||0)>=c*(1-1e-9)-.001){m.paid[on.id]=0;if(on.t==='build'){MR_.used=true;mrBuilt();return}const t0=mrTier(on.id);m.lv[on.id]=mrLv(on.id)+1;MR_.buyN=min(24,MR_.buyN+1);hudT=0;sfx('buy');if(MR_.buyN<4)buzz(12);mrTxt(on.n+' '+m.lv[on.id],on.x,on.y-60,C.good);
  if(on.u.line&&m.lv[on.id]===MRPIPE){toast(tx('{0}: everything flows by itself now!',on.n),true);sfx('level');save()}else if(!on.u.max&&!on.u.costs&&m.lv[on.id]%10===0){toast(tx('{0} level {1}: twice as much!',on.n,m.lv[on.id]),true);sfx('level');mrBurst(on.x,on.y);save()}}}
function mrBurst(x,y){if(RM)return;for(let i=0;i<22;i++){const a=i/22*TAU;MR_.puff.push({x,y,vx:Math.cos(a)*rnd(50,120),vy:Math.sin(a)*rnd(30,80),l:1.1,c:i%2?'#ffe0b0':'#ffd76a'})}}
function mrBuilt(){const m=mrS(),b=MRB[m.b];m.b++;m.put=0;if(b.id==='furn')MR_.P.stack=[];/* only the left-over crates go (23.12: every later building used to throw away the ore, steel, ice or food in the backpack) */mrBurst(b.x,b.y-70);sfx('mile');buzz(30);shake=5;MR_.newB={id:b.id,t:0};toast(tx('{0} built!',b.n),true);
 const T={hab:tx('The first people are on their way'),furn:tx('Carry red ore to the furnace. It becomes steel'),wat:tx('Carry ice to the plant. More water, more people'),green:tx('Carry food to the city'),gar:tx('Send the rover out to find new places'),gas:tx('Mars is about to change. Watch the ground'),port:tx('Settlers arrive all the time now')}[b.id];if(T)toast(T);if(b.id==='hab')m.pop=max(m.pop,4);if(b.id==='furn'){m.hop=16;m.crate=0}
 hudT=0;save();try{kitEv('mars_build',{id:b.id})}catch(e){}}
/* ---------- the rover's card: choose where it goes ---------- */
const mrDur=s=>s<90?tx('{0} sec',Math.round(s)):s<5400?tx('{0} min',Math.round(s/60)):tx('{0} hours',L1(s/3600).replace(/[.,]0$/,''));
const mrSites=()=>MRSITES.filter(s=>!mrS().ex[s.id]);
function mrRoverCard(){const m=mrS();if(G.modal)return;if(m.rov){const s=MRSm[m.rov.s];toast(tx(s?'The rover is out looking for something new':'The rover is out')+' · '+tx('back in {0}',mrDur(max(1,m.rov.d-m.rov.t))));return}
 const L=mrSites().slice(0,3),btn=(id,a,b)=>'<button type="button" class="mrgo" data-s="'+id+'"><b>'+a+'</b><small>'+b+'</small></button>';
 showModal(tx('Where should the rover go?'),'<div id="mrgo">'+L.map(s=>btn(s.id,tx('Signal {0}',MRSITES.indexOf(s)+1),mrDur(s.sec)+' · '+tx('something new'))).join('')+btn('',tx('Collect rare metal'),tx('{0} min',20)+' · '+tx('+{0} rare metal',5))+'</div><small>'+tx('It drives by itself, also when the game is closed.')+'</small>',tx('Not now'),()=>{closeModal()},true);$('modal').classList.remove('start');
 for(const b of document.querySelectorAll('#mrgo .mrgo'))b.addEventListener('click',e=>{e.stopPropagation();mrRoverGo(b.dataset.s);closeModal()})}
function mrRoverGo(id){const m=mrS(),s=MRSm[id];if(m.rov)return;m.rov={s:id||'',t:0,d:s?s.sec:1200};toast(tx('The rover is on its way'),true);sfx('tap');save()}
/* ---------- what to do now ---------- */
function mrGoal(){if(G.av)return avGoal();const m=mrS(),p=MR_.P,top=mrStackK(),n=p.stack.length,cap=mrCap(),nr=o=>hyp(p.x-o.x,p.y-o.y)<68;
 if(!mrHas('furn')){const s=MRB[m.b],left=s.crates-m.put,b=tx('Goal: build <b>{0}</b>',s.n),q=m.put/s.crates;if(top==='crate'&&(n>=min(left,cap)||m.crate<1||!nr(MQ.crate)))return{m:b,p:q,x:s.x,y:s.y,sub:tx('Carry the crates here')+' · '+tx('{0} to go',left)};return{m:b,p:q,x:MQ.crate.x,y:MQ.crate.y,sub:tx('Fetch crates at the ship')}}
 const R=MR_.R||mrRates(),nb=MRB[m.b],yg=nb||m.stage<MRSTAGE.length-1?null:avMarsGoal();let b,q,to=null,sub='';
 if(nb){b=tx('Goal: build <b>{0}</b>',nb.n);q=(m.bank+(m.paid['b_'+nb.id]||0))/nb.c}
 else if(m.stage<MRSTAGE.length-1){const a=MRSTAGE[m.stage],c=MRSTAGE[m.stage+1];b=tx('Mars: <b>{0}</b>',c.n);q=(m.gas-a.g)/(c.g-a.g)}
 else if(yg){b=yg.m;q=yg.p}
 else{const g=MRGOALP[min(m.pg,MRGOALP.length-1)];b=tx('Goal: <b>{0} people</b>',fmt(g));q=m.pop/g}
 q=clamp(q,0,1);const r=(o,s)=>({m:b,p:q,x:o.x,y:o.y,sub:s}),left=(id,c)=>c-(m.paid[id]||0);
 /* carrying: fill the backpack, then deliver */
 for(const[k,a,z,s]of[['ore',MQ.ore,MQ.hop,tx('Tip the ore into the furnace')],['fe',MQ.fe,MQ.store,tx('Bring the steel to the store')],['ice',MQ.ice,MQ.icew,tx('Tip the ice into the water plant')],['food',MQ.food,MQ.eat,tx('Bring the food to the city')]])if(top===k)return n<cap&&nr(a)&&m[k]>=mrUnit(k)?r(a,tx('Fill the backpack')):r(z,s);
 if(nb&&m.bank>=left('b_'+nb.id,nb.c))return r(nb,nb.d);
 if(yg&&yg.x!=null)return r(yg,yg.sub);
 if(m.met&&m.met.t<=0)return r(m.met,tx('A meteorite! Fetch the rare metal'));
 if(MR_.dusty)return r({x:MQ.sol.x,y:MQ.sol.y+70},tx('Sweep the dusty panels: 2× speed'));
 if(mrHas('gar')&&!m.rov)return r(MRX.rov,tx('Send the rover out'));
 if(mrHas('lab')&&m.rare>=mrTech(m.lab).c+(yg?yg.rare:0))return r(MRX.lab,tx('New invention: {0}',mrTech(m.lab).n));
 /* the upgrade that helps the most: what holds steel, people or the planet back */
 /* f = how many seconds of income it may cost now; if it costs more, saving for the building comes first */
 const I=max(.3,m.fs),want=[],add=(id,f)=>{const u=MRUm[id];if(u&&mrUpOn(u)){const l=left(id,mrCost(u));if(l<=max(16,I*f)||!nb&&!(yg&&yg.save))want.push({u,l,f:l/f})}};add(mrLim(R),150);const T=mrPopT(R);
 if(mrHas('wat')&&m.pop>=T.t*.9-1){if(T.lim==='wat')add([['drill',R.ice],['ln_ice',mrLine('ln_ice')],['wat',R.water]].sort((a,b)=>a[1]-b[1])[0][0],60);else if(T.lim==='green'){if(mrHas('green'))add(mrLine('ln_food')<R.food?'ln_food':R.food>m.fw*.8?(R.ice<R.water?'drill':'wat'):'green',60)}else add('dome',60)}
 if(mrHas('gas')){add('gas',nb?60:200);if(mrHas('mir'))add('mir',120)}if(mrLv('cap')<4&&MRU.some(u=>u.line&&mrHas(u.b)&&mrLv(u.id)<MRPIPE))add('cap',40);if(mrLv('spd')<4)add('spd',30);
 for(const u of MRU)if(u.line)add(u.id,mrLv(u.id)<1?120:30);
 want.sort((a,b)=>a.f-b.f);const w=want[0],cheap=!!w;
 if(cheap&&m.bank>=w.l)return r(w.u,w.u.n+': '+w.u.d);
 /* by hand, until robots do it */
 const hand=[];if(mrLv('ln_fe')<1&&(m.fe>=cap||m.fe>=1&&(m.hop<4||w&&m.bank+m.fe>=w.l)))return r(MQ.fe,tx('Fetch the steel'));if(mrLv('ln_ore')<1&&m.hop<max(30,R.steel*20)&&m.ore>=2)return r(MQ.ore,tx('Fetch red ore at the mine'));
 if(mrHas('wat')&&mrLv('ln_ice')<1&&m.icew<20&&m.ice>=2)return r(MQ.ice,tx('Fetch ice'));if(mrHas('green')&&mrLv('ln_food')<1&&m.food>=6)return r(MQ.food,tx('Fetch food for the city'));if(mrLv('ln_fe')<1&&m.fe>=1)return r(MQ.fe,tx('Fetch the steel'));
 return{m:b,p:q,x:null,y:null,sub:yg&&!cheap?yg.wait:cheap?tx('Saving for {0}',w.u.n)+' · '+tx('{0} steel',fmt(Math.ceil(w.l))):nb?nb.d:tx('Mars is changing by itself')}}
function mrHud(){if(G.av){avHud();return}const m=mrS(),st=MRSTAGE[m.stage],nx=MRSTAGE[m.stage+1];setT('mv',fmt(floor(m.bank)));setT('cv',tx('Mars')+' · '+tx('{0} people',fmt(floor(m.pop))));setT('pv',st.n);
 const w=Math.round(clamp(nx?(m.gas-st.g)/(nx.g-st.g):1,0,1)*100)+'%';if(lastHud.lw!==w){lastHud.lw=w;$('lvb').style.width=w}
 hudT-=1;if(hudT>0&&gCache.m!=null)return;hudT=5;gCache=mrGoal();setT('gm',gCache.m,1);setT('gs',gCache.sub||'');setT('gc','');const gp=gCache.p==null?'':Math.round(gCache.p*100)+'%';if(lastHud.gp!==gp){lastHud.gp=gp;$('gbar').hidden=gp==='';$('gbi').style.width=gp||'0%'}
 const run=mrHas('furn'),R=MR_.R||mrRates();let s=run?tx('{0} steel/min',fmt(Math.round(m.fs*60)))+(mrHas('gar')?' · '+tx('{0} rare metal',fmt(m.rare)):''):tx('LANDING SITE')+' · '+tx('{0} crates',floor(m.crate));if(m.boost>0)s=tx('2× {0} s',Math.ceil(m.boost))+' · '+s;setT('st',s);
 const c=!run?C.steel:m.fs>.05?C.good:C.steel;if(lastHud.sc!==c){lastHud.sc=c;$('sdot').style.background=c}
 if(lastHud.cb!==''){lastHud.cb='';$('craneBtn').hidden=true}}
/* the planet button: from Earth to Mars and back without the walk to the spaceport (after the first trip) */
function mrBtn(){if(G.modal)MR_.modT=performance.now();const b=$('marsBtn'),on=!!(S.mars&&S.mars.seen)&&G.mode==='play'&&!G.crane&&!END.on&&!MR_.tr;if(b.hidden===on)b.hidden=!on;const tv=!!avS(),t=tv?'travel':G.mars?'earth':'mars',bt=t+LANG;if(on&&MR_.bt!==bt){MR_.bt=bt;b.className=t;b.querySelector('small').textContent=tx(tv?'TRAVEL':G.mars?'EARTH':'MARS');b.setAttribute('aria-label',tx(tv?'Travel':G.mars?'Fly to Earth':'Fly to Mars'))}if(!on&&AV_.goOn)avChoose(false)}
$('marsBtn').addEventListener('click',e=>{e.stopPropagation();initAudio();if(!G.modal&&!G.mapOn&&performance.now()-(MR_.modT||-1e9)>450){if(avS())avChoose(!AV_.goOn);else mrTravel(!G.mars)}});
/* ---------- hold on something = what it is ---------- */
const MRI={
 crate:['Supply crates','Building parts, air and food from the ship. New crates keep coming until the furnace runs.'],ore:['Red ore','Sand and stone full of rust. That is what makes Mars red.'],fe:['Mars steel','Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.'],
 ice:['Ice','Old ice from under the sand. Brought to the plant it becomes water and air.'],food:['Food','Potatoes, beans and salad from the greenhouse. More food, more people.'],
 land:['The ship','It brought you here. The journey took seven months.'],earth:['To Earth','Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.'],
 store:['Steel store','What you can build with.'],hop:['Ore hopper','Tip red ore in here. Two loads of ore become one load of steel.'],icew:['Ice hopper','Tip ice in here.'],eat:['Kitchen','The food for the whole city is brought here.'],
 hab:['The city','Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.'],sol:['Solar field','Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.'],
 furn:['Steel furnace','Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.'],mine:['Ore mine','Excavators dig the red ground.'],field:['Ice field','Drills reach the ice under the sand.'],wat:['Water plant','Melts and cleans the ice. Water is for drinking, for the plants and for making air.'],
 green:['Greenhouse','Warm and bright all year round.'],gar:['Rover garage','The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.'],lab:['Laboratory','Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.'],
 gas:['Air factory','Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.'],port:['Mars spaceport','Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.'],mir:['Mirror station','Steers the huge mirrors in the sky.'],shl:['Magnetic shield','Protects the new air from the Sun.'],met:['Meteorite','Fell from the sky just now. It holds rare metal. Fetch it when you like.'],rover:['The rover','On its way back with something.']};langTab(MRI,0,1);
function mrHit(wx,wy){if(G.av)return avHit(wx,wy);const m=mrS(),p=MR_.P,h=(id,x,y,o)=>({type:'mr',key:'mr:'+id,id,o,x,y}),nr=(o,r)=>hyp(wx-o.x,wy-o.y)<r,n=p.stack.length;
 if(n&&Math.abs(wx-p.x)<24&&wy<p.y-4&&wy>p.y-60-n*(n>18?max(4,150/n):8))return h('carry',p.x,p.y-30);
 for(const d of mrPadList())if(Math.abs(wx-d.x)<=36&&wy>=d.y-64&&wy<=d.y+30)return h('pad:'+d.id,d.x,d.y,d);
 if(m.met&&nr(m.met,46))return h('met',m.met.x,m.met.y);
 if(!mrHas('furn')){const s=MRB[m.b];if(nr(s,52))return h('site',s.x,s.y,s);if(nr(MQ.crate,58))return h('crate',MQ.crate.x,MQ.crate.y)}
 const has={ore:'furn',hop:'furn',fe:'furn',store:'furn',ice:'wat',icew:'wat',food:'green',eat:'green'};for(const k in has)if(mrHas(has[k])&&nr(MQ[k],50))return h(k,MQ[k].x,MQ[k].y);
 if(nr(MQ.earth,46))return h('earth',MQ.earth.x,MQ.earth.y);if(Math.abs(wx-MQ.land.x)<66&&wy>MQ.land.y-150&&wy<MQ.land.y+50)return h('land',MQ.land.x,MQ.land.y-30);
 for(const k of['furn','wat','gar','lab','gas','mir','shl'])if(mrHas(k)&&Math.abs(wx-MQ[k].x)<MQ[k].r+14&&wy>MQ[k].y-MQ[k].r-50&&wy<MQ[k].y+MQ[k].r+10)return h(k,MQ[k].x,MQ[k].y);
 for(const k of['sol','green'])if(mrHas(k)&&Math.abs(wx-MQ[k].x)<MQ[k].w/2+20&&Math.abs(wy-MQ[k].y)<MQ[k].h/2+20)return h(k,MQ[k].x,MQ[k].y);
 if(mrHas('port')&&nr(MQ.port,130))return h('port',MQ.port.x,MQ.port.y);if(mrHas('hab')&&hyp((wx-MQ.hab.x)/430,(wy-MQ.hab.y)/330)<1)return h('hab',MQ.hab.x,MQ.hab.y);
 if(avS()&&hyp((wx-AVY.x)/AVY.r,(wy-AVY.y+20)/150)<1)return h('yard',AVY.x,AVY.y-40);for(const s of MRSITES)if(nr(s,95))return h('place:'+s.id,s.x,s.y,s);if(hyp((wx-MQ.mine.x)/250,(wy-MQ.mine.y)/165)<1)return h('mine',MQ.mine.x,MQ.mine.y);if(mrHas('wat')&&hyp((wx-MQ.field.x)/230,(wy-MQ.field.y)/150)<1)return h('field',MQ.field.x,MQ.field.y);return null}
function mrInfo(h){if(G.av||h.id==='pad:yard'||h.id==='yard')return avInfo(h);const m=mrS(),id=h.id,R=MR_.R||mrRates(),pm=v=>tx('{0}/min',fmt(Math.round(v*60)));
 if(id==='site'){const s=h.o;if(MRB[m.b]!==s)return null;return{t:tx('Build: {0}',s.n),d:s.d+' '+tx('Carry supply crates to the ring.'),n:tx('{0} of {1} crates',m.put,s.crates)}}
 if(id==='carry'){const p=MR_.P;if(!p.stack.length)return null;const k=MRI[p.stack[0].k];return{t:tx('In the backpack: {0}',k[0]),d:k[1],n:tx('{0} of {1}',p.stack.length,mrCap())}}
 if(id.startsWith('place:')){const s=h.o;return m.ex[s.id]?{t:s.n,d:s.d,n:tx('{0} for ever',mrGain(s))}:{t:tx('Unknown signal'),d:tx('Something is hidden in the dust. Send the rover to find out.'),n:tx('The trip takes {0}',mrDur(s.sec))}}
 if(id.startsWith('pad:')){const d=h.o;if(d.t==='build')return{t:tx('Build: {0}',d.n),d:d.b.d,n:tx('{0} steel',fmt(Math.ceil(d.cost-(m.paid[d.id]||0))))};
  if(d.t==='up'){const u=d.u,l=mrLv(u.id),mx=mrMax(u);if(u.line)return{t:u.n,d:l>=MRPIPE?tx('Everything flows by itself.'):l===MRPIPE-1?tx('The last step: a line that carries everything by itself.'):tx('Robots that carry for you. The last level is a line that carries everything by itself.'),n:l>=mx?tx('Finished'):tx('{0} of {1}',l,mx)+' · '+tx('next: {0} steel',fmt(mrCost(u)))};return{t:u.n,d:tx('Each level: {0}.',u.d)+(u.max?'':' '+tx('Every 10th level doubles it.'))+(l>=mx?'':' '+tx('Stay on the pad to keep buying.')),n:(u.max?tx('Level {0} of {1}',l,u.max):tx('Level {0}',l))+(l>=mx?'':' · '+tx('next: {0} steel',fmt(mrCost(u))))}}
  if(d.t==='rov')return{t:tx('Rover'),d:MRI.gar[1],n:m.rov?tx('Back in {0}',mrDur(max(1,m.rov.d-m.rov.t))):tx('Ready')};if(d.t==='lab')return{t:d.n,d:MRI.lab[1],n:mrX(mrTech(m.lab))+' · '+tx('costs {0} rare metal',d.cost)};
  if(d.t==='ship')return{t:tx('A ship from Earth'),d:tx('Brings more people and {0} rare metal. Paid for with money from the works on Earth.',4+4*m.stage),n:m.shipT>0?tx('Ready again in {0}',mrDur(m.shipT)):kr(d.cost)}}
 const e=MRI[id];if(!e)return null;const T=mrPopT(R),lim=T.lim==='dome'?tx('next they need more homes'):T.lim==='wat'?tx('next they need more water'):tx('next they need more food');
 const n={crate:()=>tx('{0} crates',floor(m.crate)),ore:()=>fmt(floor(m.ore))+' · '+tx('digging {0}',pm(R.ore)),mine:()=>pm(R.ore),fe:()=>fmt(floor(m.fe)),store:()=>tx('{0} steel',fmt(floor(m.bank)))+' · '+pm(m.fs),hop:()=>fmt(floor(m.hop)),ice:()=>fmt(floor(m.ice))+' · '+tx('drilling {0}',pm(R.ice)),field:()=>pm(R.ice),icew:()=>fmt(floor(m.icew)),wat:()=>tx('{0} water of {1}',pm(m.fw),pm(R.water)),food:()=>fmt(floor(m.food)),green:()=>tx('Up to {0} food',pm(R.food)),eat:()=>tx('{0} food',pm(m.ff)),
  hab:()=>tx('{0} people',fmt(floor(m.pop)))+(mrHas('wat')?' · '+tx('room for {0}',fmt(T.t))+' · '+lim:''),sol:()=>tx('Power {0} %',Math.round(min(9.99,R.sup/R.need)*100))+(R.pw<.97?' · '+tx('too little'):''),furn:()=>tx('Up to {0} steel',pm(R.steel)),lab:()=>tx('{0} rare metal',fmt(m.rare))+' · '+tx('{0} inventions',m.lab),gas:()=>MRSTAGE[m.stage].n+(MRSTAGE[m.stage+1]&&R.gas>0?' · '+tx('next step in about {0}',mrDur((MRSTAGE[m.stage+1].g-m.gas)/R.gas)):''),mir:()=>tx('Level {0}',mrLv('mir'))}[id];
 return{t:e[0],d:e[1],n:n?n():''}}
/* ---------- events: only good ones ---------- */
function mrEvents(dt){const m=mrS();if(!mrHas('furn'))return;
 if(m.met){if(m.met.t>0){m.met.t-=dt;if(m.met.t<=0){shake=RM?0:9;sfx('clank');buzz(30);mrBurst(m.met.x,m.met.y);toast(tx('A meteorite has landed! Fetch the rare metal'))}}}
 else if(mrHas('gar')){MR_.metT-=dt;if(MR_.metT<=0){MR_.metT=rnd(200,340);for(let i=0;i<90;i++){const x=rnd(300,MRW-300),y=rnd(MRSKY+150,MRH-150);if((MR_.water||[]).some(w=>hyp((x-w.x)/(w.rx+70),(y-w.y)/(w.ry+70))<1)||mrSol().some(o=>hyp(o.x-x,o.y-y)<o.r+70)||mrPadList().some(d=>hyp(d.x-x,d.y-y)<100)||(MR_.homes||[]).some(h=>hyp(h.x-x,h.y-y)<h.r+48)||mrRoad(x,y)||x<1080&&y<1320&&y>500||hyp(x-MR_.P.x,y-MR_.P.y)>1100||hyp(x-MR_.P.x,y-MR_.P.y)<220)continue;m.met={x,y,t:2.6};break}}}
 if(MR_.storm){MR_.storm.t+=dt;if(MR_.storm.t>MR_.storm.d){MR_.storm=null;MR_.dusty=true;toast(tx('The storm is over. Sweep the panels for 2× speed'))}}
 else if(m.stage<5&&mrHas('wat')&&!MR_.dusty){MR_.stormT-=dt;if(MR_.stormT<=0){MR_.stormT=rnd(420,640);MR_.storm={t:0,d:22};toast(tx('A dust storm is coming!'))}}}
/* ---------- frame: wraps update() ---------- */
function mrFrame(dt){const on=!!G.mars;let mc=null,fl=null,fr=false;
 if(on){mc={x:cam.x,y:cam.y};fl=G.fling;fr=G.free;G.fling=null;if(MR_.ec){cam.x=MR_.ec.x;cam.y=MR_.ec.y}G.go=null}
 const sk=shake;G.mrMute=on;update(dt);G.mrMute=false;if(on)shake=min(shake,sk);mrSim(dt);mrBtn();
 if(!MR_.ready&&G.mode==='play'&&!G.modal){MR_.ready=true;if(S.mars&&S.mars.here&&mrGo2()&&!on){cam.x=MRPORT.x;cam.y=MRPORT.y;mrSwap(true);const w=avS()&&avS().here;if(w)avEnter(w);cam.x=MR_.cam.x;cam.y=MR_.cam.y;return}}
 if(MR_.tr&&MR_.tr.av){const t=MR_.tr;t.t+=dt;if(!t.sw&&t.t>.55){t.sw=true;if(on){cam.x=mc.x;cam.y=mc.y}avEnter(t.av);if(!G.mars)return;mc={x:MR_.cam.x,y:MR_.cam.y};fl=null;fr=false}if(t.sw&&t.t>1.35&&(t.av==='mars'?MR_.bg:t.av!=='planet'||!G.av||avpPrep(avPl(avS().n),1)||t.t>6))MR_.tr=null}
 else if(MR_.tr){const t=MR_.tr;t.t+=dt;if(!t.sw&&t.t>1.6){t.sw=true;if(on){cam.x=mc.x;cam.y=mc.y}mrSwap(t.to);if(!t.to)return;mc={x:MR_.cam.x,y:MR_.cam.y};fl=null;fr=false}if(t.t>3.4)MR_.tr=null}
 if(!G.mars){if(mrOpen()&&G.mode==='play'&&!G.modal&&!MR_.tr&&!G.crane&&!END.on){if(!(S.mars&&S.mars.seen)&&!MR_.told&&S.endSeen){MR_.told=1;toast(tx('A ship to Mars is ready at the spaceport!'),true)}const d=hyp(P.x-MRPORT.x,P.y-MRPORT.y);if(d<42&&!P.moving){if(MR_.dwell>=0)MR_.dwell+=dt;if(MR_.dwell>.7){MR_.dwell=-1;mrTravel(true)}}else if(d>62)MR_.dwell=0}return}
 if(on){MR_.ec={x:cam.x,y:cam.y};cam.x=mc.x;cam.y=mc.y;G.fling=fl;G.free=fr}else{cam.x=mc.x;cam.y=mc.y}
 if(G.av){avFrame(dt);return}
 mrMove(dt);if(!MR_.tr){mrAct(dt);mrEvents(dt);mrBackCard()}mrLife(dt);mrWorldTick(dt);mrFxTick(dt);mrCamTick(dt,MRW,MRH)}
function mrFxTick(dt){
 for(let i=MR_.fx.length-1;i>=0;i--){const f=MR_.fx[i];f.a+=dt;f.y-=dt*26;if(f.a>1.3)MR_.fx.splice(i,1)}
 for(let i=MR_.puff.length-1;i>=0;i--){const q=MR_.puff[i];q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=30*dt;if(q.l<=0)MR_.puff.splice(i,1)}}
function mrCamTick(dt,MRW,MRH){/* follow the player, glide, stay inside the world */
 zoom=max(BZ*UZ,mrZmin());const p=MR_.P,vw=cssW/zoom,vh=cssH/zoom,lk=min(1,dt*6),pt=HUDM.top/zoom,pb=HUDM.bot/zoom,fx0=cam.x,fy0=cam.y;
 if(G.fling){const f=G.fling,k=Math.exp(-dt*(f.k||1.5));cam.x+=f.vx*dt;cam.y+=f.vy*dt;f.vx*=k;f.vy*=k;if(hyp(f.vx,f.vy)*zoom<18)G.fling=null}
 if(!G.free){cam.x=lerp(cam.x,p.x+p.vx*.15,lk);cam.y=lerp(cam.y,p.y+p.vy*.15,lk)}
 cam.x=vw>=MRW?MRW/2:clamp(cam.x,vw/2,MRW-vw/2);cam.y=vh-pt-pb>=MRH?MRH/2+(pb-pt)/2:clamp(cam.y,vh/2-pt,MRH-vh/2+pb);
 if(G.fling){if(cam.x===fx0)G.fling.vx=0;if(cam.y===fy0)G.fling.vy=0}
 MR_.cam.x=cam.x;MR_.cam.y=cam.y}
/* ---------- drawing order ---------- */
/* (23.12) behind the tall buildings that do not turn see-through the player shows faintly through them, so he is never lost */
const MRBEH=[['furn',46,150],['gas',86,230],['hab',80,190],['wat',50,150],['gar',54,90],['lab',54,110],['mir',50,120],['shl',54,130]];
function mrBehind(){const p=MR_.P;for(const[id,f,h]of MRBEH){const q=MQ[id];if(!mrHas(id)||Math.abs(p.x-q.x)>q.r+4||p.y>=q.y+f||p.y<q.y+f-h)continue;g.globalAlpha=.42;mrMan();g.globalAlpha=1;return}}
function mrDraw(){if(G.av){avDraw();return}VX0=cam.x-cssW/2/zoom-20;VX1=cam.x+cssW/2/zoom+20;VY0=cam.y-cssH/2/zoom-60;VY1=cam.y+cssH/2/zoom+60;const m=mrS();
 ctx.setTransform(dpr,0,0,dpr,0,0);/* the background only where the ground does not cover the whole screen */if(!MR_.bg||VX0<0||VX1>MRW||VY0<0&&!MR_.bg){ctx.fillStyle='#2a1410';ctx.fillRect(0,0,cssW,cssH)}ctx.save();ctx.translate(cssW/2+shx,cssH/2+shy);ctx.scale(zoom,zoom);ctx.translate(-cam.x,-cam.y);LBL.length=0;LOBS.length=0;
 mrDrawGround();const E=[];mrDrawBuild(E);mrDrawLife(E);avMarsDraw(E);E.push([MR_.P.y,mrMan]);E.sort((a,b)=>a[0]-b[0]);for(const e of E)e[1]();mrBehind();
 if(MR_.go){g.strokeStyle='rgba(255,240,215,.8)';g.lineWidth=2;circ(MR_.go.x,MR_.go.y,9);g.stroke();g.setLineDash([3,9]);g.beginPath();g.moveTo(MR_.P.x,MR_.P.y);g.lineTo(MR_.go.x,MR_.go.y);g.stroke();g.setLineDash([])}
 for(const q of MR_.puff){g.globalAlpha=clamp(q.l,0,1)*.7;g.fillStyle=q.c||'#d99a6c';circ(q.x,q.y,q.c?3:2+(1-q.l)*6);g.fill()}g.globalAlpha=1;
 mrDrawOver();for(const f of MR_.fx){g.globalAlpha=clamp(1.3-f.a,0,1);txt(f.t,f.x,f.y,15,f.c,800,'center',4)}g.globalAlpha=1;
 ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0);mrDrawScreen();if(gCache.x!=null&&!MR_.tr)arrow(gCache.x,gCache.y-(gCache.x===AVYP.x&&gCache.y===AVYP.y?26:0)/* over the yard's name plate */);if(!MR_.tr)drawPin();else G.pin=null;mrTrans()}
/* the ring at the spaceport on Earth */
function mrPort(){if(!mrOpen()||!inView(MRPORT.x,MRPORT.y,80))return;const k=RM?.5:.5+.5*Math.sin(T*3);glowC(MRPORT.x,MRPORT.y,70,'#ff9a5c',.18+.14*k);mrRing(MRPORT,42,tx('MARS'),'#ff9a5c',max(0,MR_.dwell)/.7);txt(tx('stand here to fly'),MRPORT.x,MRPORT.y+56,10.5,C.ui,800,'center',3)}
