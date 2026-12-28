/* 5r_ark – the last chapter: the city ship and the voyage (23.12, Ørjan). Core: data, state, economy, idle, views, HUD, buying. See VOYAGE_BRIEF (not in the repo). */
/* the ship is built in 12 sections, in this order (0 = nothing yet). It is as big as a city: millions live on board */
const AVS=[{id:'keel',n:'Keel',d:'The backbone, forty kilometres long.'},{id:'dock',n:'Assembly dock',d:'Shuttles and cranes that build the rest.'},{id:'reac',n:'Star reactor',d:'A small sun for heat and light.'},{id:'tank',n:'Fuel tanks',d:'Hydrogen for centuries.'},
 {id:'ring1',n:'First city ring',d:'It spins, so people can walk. Room for a million.'},{id:'farm',n:'Farm ring',d:'Fields, orchards and fish ponds under glass.'},{id:'foun',n:'Foundry deck',d:'Melts whatever the voyage finds.'},{id:'ring2',n:'Second city ring',d:'Streets, schools, parks and a lake.'},
 {id:'shut',n:'Shuttle bay',d:'Carries people and metal between ship and planet.'},{id:'dome',n:'Great dome',d:'A forest and a sky of its own.'},{id:'shld',n:'Bow shield',d:'Stops dust at a tenth of the speed of light.'},{id:'eng',n:'Main engines',d:'Seven bells, each as wide as a town.'}];
/* the planets. ore = what is dug, el = what comes out of the furnace, form = what is shaped from it and mounted on the ship */
const AVP=[{id:'grey',n:'Ilmen',ore:'Titanium sand',el:'Titanium',form:'Hull plates',d:'Grey dunes under two moons.',ground:['#8d9099','#6f737d','#b3b6be'],sky:['#1b1f2c','#5a6274'],ore_c:'#5d6470',melt:'#fff0c8',met:'#c9d2dc'},
 {id:'copper',n:'Verdi',ore:'Green copper ore',el:'Copper',form:'Cooling coils',d:'Green cliffs and warm rain.',ground:['#4f8f7c','#356b5d','#7fc0a8'],sky:['#12302c','#6fb7a0'],ore_c:'#2fae8a',melt:'#ffb35c',met:'#e08a4e'},
 {id:'ice',n:'Glacia',ore:'Lithium ice',el:'Lithium',form:'Power cells',d:'An ocean under a roof of ice.',ground:['#cfe6f2','#9cc3da','#f3fbff'],sky:['#0e2038','#8fc4e6'],ore_c:'#f2a6d8',melt:'#ff8fb8',met:'#eef2f6'},
 {id:'lava',n:'Vulcan',ore:'Tungsten rock',el:'Tungsten',form:'Engine bells',d:'Rivers of lava. Only tungsten stays solid here.',ground:['#3a2b2c','#241a1c','#5a4040'],sky:['#1c0b0b','#a8452a'],ore_c:'#7c86a8',melt:'#fffbe8',met:'#8e98a8'},
 {id:'glass',n:'Prisma',ore:'Crystal sand',el:'Star glass',form:'Star windows',d:'Crystal forests that sing in the wind.',ground:['#8c7bc4','#6652a0','#c3b3f0'],sky:['#1d1440','#c58fe0'],ore_c:'#9ff0ff',melt:'#c8fff4',met:'#d8f6ff'},
 {id:'gold',n:'Aurum',ore:'Gold gravel',el:'Gold',form:'Sun sails',d:'A small world that glitters in the light of three suns.',ground:['#c79a4a','#9a7230','#ecc97a'],sky:['#3a2408','#ffcf6e'],ore_c:'#ffd84a',melt:'#ffe27a',met:'#ffcf3f'}];
/* the end of the story: the new home */
const AVHOME={id:'home',n:'New home',d:'Blue seas, green land, and nobody there yet.'};
/* where things stand on a planet (world AVW × AVH), the same on all of them; the look differs */
const AVW=1900,AVH=1600,AVSKY=230;
const AVQ={land:{x:420,y:1180,r:64},up:{x:420,y:1370},mine:{x:1520,y:620},ore:{x:1260,y:760},hop:{x:1090,y:860},smelt:{x:950,y:800,r:84},melt:{x:820,y:900},press:{x:700,y:800,r:70},part:{x:620,y:960},load:{x:500,y:1060}};
/* the shipyard on Mars (needs free ground there: keep the city, rivers, lakes and trees out of r) */
const AVY={x:2650,y:2010,r:210};
/* ======================= core: state, economy, idle, views, buying (23.12) =======================
   S.mars.ark = null until the shipyard opens (Mars has a blue sky and 10 million people); New Mill keeps it with S.mars, mrFix repairs it (avFix).
   Places away from Earth: G.mars is true in all of them, and G.av = 'ship' | 'planet' | null (Mars). MR_.P is the player everywhere.
   NOTHING CAN BE LOST: what is in the backpack goes back to its pile, what is left of a planet's metal goes into the hold.
   TIME: printing, moving aboard and flying go in real time. A planet works like Mars while the player is away (avAway).
   MONEY: sections cost Mars steel = c minutes of the income Mars had when the yard opened (a.inc, kept between 1e7 and 1e14 per minute, so a slow
   city does not wait for weeks and a huge one still pays something) + rare metal. The printing time (t minutes, 47 h in all) is the floor
   nobody gets under. On a planet every loaded form counts for the order AND is one unit of metal to build with, so buying never delays the order. */
const AVSE=[[4,5,3,'All of Mars works 20 % faster'],[8,8,6,'Sections are printed 25 % faster'],[18,12,25,'All of Mars works 25 % faster'],[40,16,60,'Every flight is a quarter shorter'],[60,18,150,'Room for 1 million people. They start to move in'],[80,22,220,'The planets work 2 hours longer while you are away'],
 [100,26,260,'The furnaces on the planets work 25 % faster'],[115,30,300,'Room for 1.5 million more people'],[130,34,300,'Visitors come more often on the planets'],[145,38,330,'Room for half a million more people'],[160,42,330,'From here you can catch comets: tap them'],[180,48,360,'The ship is ready to leave']];
AVS.forEach((s,i)=>{[s.c,s.r,s.t,s.g]=AVSE[i]});
/* the languages: these fields are swapped when the language changes (the names of the planets stay as they are) */
langTab(AVS,'n','d','g');langTab(AVP,'ore','el','form','d');langTab(AVHOME,'n','d');
/* what is special about each planet: speed of the three machines, and a line about it; bn = what its form does for ever */
const AVX=[{tw:[1,1,1],sp:'Loose sand. Easy to dig, easy to melt.',bn:'Everything on the planets works 1.5× as fast',sh:'Planets 1.5×'},{tw:[1.5,.75,1],sp:'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.',bn:'Furnaces on the planets work 2× as fast',sh:'Furnaces 2×'},
 {tw:[.7,1.6,1],sp:'The ice is hard to dig, but the metal melts almost by itself.',bn:'Robots carry 2× as much, and you walk 25 % faster',sh:'Robots 2×, faster walk'},{tw:[1.2,1.5,.6],sp:'The lava heats the furnace. Tungsten is very hard to press.',bn:'Every flight takes half the time',sh:'Flights ½'},
 {tw:[1.3,.7,1.2],sp:'The glass must melt slowly to be clear.',bn:'Room for 2× as many people on the ship',sh:'Room 2×'},{tw:[1,1.2,1.3],sp:'Gold is soft. The press flies through it.',bn:'Everything on the planets works 2× as fast',sh:'Planets 2×'}];
langTab(AVX,'sp','bn','sh');
/* the four stations: built with crates from the ship */
const AVB=[{id:'mine',n:'Digger',x:1400,y:640,d:'Digs the ground day and night.'},{id:'smelt',n:'Furnace',x:950,y:940,d:'Melts the ore. Glowing ingots come out.'},{id:'press',n:'Press',x:700,y:925,d:'Shapes the glowing ingots before they cool.'},{id:'load',n:'Loading ramp',x:500,y:1060,d:'From here the shuttle takes everything up to the ship.'}];
langTab(AVB,'n','d');
const AVCR=6,AVCRATE={x:575,y:1240},AVIN={x:712,y:896};
/* the upgrades, paid with the planet's own metal. The last level of a line is a belt */
const AVU=[{id:'dig',n:'Digger',x:1440,y:810,c:6,d:'more ore'},{id:'smelt',n:'Furnace',x:955,y:985,c:8,d:'more ingots'},{id:'press',n:'Press',x:545,y:800,c:8,d:'more forms'},
 {id:'l_ore',n:'Ore line',x:1210,y:985,costs:[14,170,1100],d:'drives ore to the furnace'},{id:'l_melt',n:'Ingot line',x:815,y:1060,costs:[34,300,1700],d:'drives glowing ingots to the press'},{id:'l_part',n:'Loading line',x:655,y:1130,costs:[70,480,2600],d:'drives the forms to the shuttle'}];
langTab(AVU,'n','d');const AVUm={};AVU.forEach(u=>AVUm[u.id]=u);
/* the ship's districts. sec = the section it belongs to */
const AVD=[{id:'home',n:'Homes',sec:['ring1','ring2','dome'],max:30,d:'More people aboard means more hands: the planets work faster.'},{id:'farm',n:'Farm',sec:['farm'],max:6,d:'Good food for long shifts: the planets work longer and faster while you are away.'},{id:'foun',n:'Foundry',sec:['foun'],max:30,d:'Finer casting. Every ingot becomes more forms.'},
 {id:'eng',n:'Engines',sec:['eng','tank'],max:6,d:'Shorter flights between the planets.'},{id:'shut',n:'Shuttles',sec:['shut'],max:8,d:'Robots and machines come down with you and are ready when you land.'}];
langTab(AVD,'n','d');const AVDm={};AVD.forEach(d=>AVDm[d.id]=d);
const AVN0=1e7,AVNEED=1e6,AVSW=1000,AVYP={x:2640,y:2258},AVYS={x:AVY.x,y:AVY.y,r:150};
/* made-up planets after the new home */
const AVMN=[['Nor','Cal','Ves','Ty','Ora','Mir','Zeph','Lum','Kor','Eri','Sol','Pax'],['ia','mos','dra','rion','thea','vane','lis','quor','una','ador']];
const AVMM=[['Cobalt rock','Cobalt','Drill heads','#4a63b8','#ffd9a0','#7f98d8'],['Silver gravel','Silver','Mirrors','#b9c4cf','#fff6d8','#eef3f8'],['Nickel sand','Nickel','Heat pipes','#8a9a6a','#ffe0a0','#c6cfb2'],['Chrome ore','Chrome','Bright armour','#5b4d6e','#fff0c0','#cfe0ee'],['Tin stone','Tin','Organ pipes','#a58c74','#ffd890','#dcdcd4'],
 ['Platinum grains','Platinum','Sensors','#8c93a8','#fffbe0','#e6e6ec'],['Bismuth crystals','Bismuth','Rainbow panels','#d07ac8','#ffc8e0','#e6b0d8'],['Magnesium salt','Magnesium','Light frames','#e6e0c8','#ffffff','#dfe8ec'],['Iridium dust','Iridium','Star anchors','#6f86a0','#f0f8ff','#b8cbe0'],['Zinc bloom','Zinc','Roof plates','#c0a050','#ffe8a8','#c4d0d8']];
const AVMG=[['Red plains and slow storms.',['#a8583c','#7c3a28','#d08a60'],['#2a1216','#e0906a']],['Blue sand under a green sun.',['#5478a8','#3a5684','#86a8d0'],['#0c1c2c','#7fc8b0']],['Black rock and white rivers of cloud.',['#4a4c56','#30323a','#70737e'],['#10131c','#a8b4c4']],['Pink dunes and warm evenings.',['#c8889c','#9c6078','#ecb4c0'],['#2c1428','#ffb498']],
 ['Yellow grass as far as you can see.',['#a8a050','#7c7638','#d0c878'],['#1c2c34','#c8dc98']],['White salt and total silence.',['#d4d4dc','#a8a8b8','#f4f4f8'],['#1c2438','#b8c8e4']],['Violet moss on every stone.',['#7c5c98','#583e72','#a888c4'],['#160f2c','#a888e0']],['Copper red canyons, one inside the other.',['#b8743c','#8a4e24','#dca06a'],['#241424','#f0b070']],['A sea of teal glass.',['#3c8c94','#286068','#70c0c4'],['#0a2230','#8cdce0']]];
langTab(AVMM,0,1,2);langTab(AVMG,0);
/* which of the six worlds each of them is built like (5r_ark_planet) */const AVMK=['grey','gold','lava','gold','copper','ice','copper','grey','glass'];
/* names in the player's language: langFlush() empties it */
const _avPl={};
function avPlanet(i){if(_avPl[i])return _avPl[i];const m=AVMM[(i*7+3)%AVMM.length],q=AVMG[(i*5+1)%AVMG.length],h=k=>hsh(i*13.7+k*5.3),A=AVMN[0],B=AVMN[1];
 return _avPl[i]={id:'x'+i,seed:i||1,kind:AVMK[(i*5+1)%AVMG.length],n:A[(i*5+2)%A.length]+B[(i*3+floor(i/A.length))%B.length],ore:m[0],el:m[1],form:m[2],ore_c:m[3],melt:m[4],met:m[5],d:q[0],ground:q[1],sky:q[2],x:{tw:[.75+h(1)*.6,.75+h(2)*.6,.75+h(3)*.6],sp:tx('Nobody has been here before.'),bn:tx('Everything on the planets works 10 % faster'),sh:tx('Planets +10 %')}}}
/* stop n of the voyage: 0–5 the six planets, 6 the new home, then for ever */
const avPl=n=>n<6?AVP[n]:n===6?AVHOME:avPlanet(n),avX=n=>n<6?AVX[n]:avPl(n).x||AVX[0];
/* the same as avSpace's at */
const avAt=n=>n<6?n:n===6?'home':avPl(n);
/* ---------- state ---------- */
const avFresh=()=>({v:1,inc:1e9,sec:0,pr:null,q:0,ab:0,ph:0,n:0,fly:null,arr:0,pl:null,cg:[0,0,0,0,0,0,0],d:{},forms:0,tot:0,fin:0,card:0,here:''});
const avPl0=n=>({n,b:0,put:0,crate:AVCR*4,ore:0,hop:0,melt:0,mb:0,part:0,bank:0,tot:0,N:1e3,cs:1,qu:0,ex:0,lv:{},paid:{},fs:0,boost:0,done:0,ev:null,car:null});
const avNum=(f,o)=>{for(const k in f){const v=o[k];if(typeof f[k]==='number'&&Number.isFinite(v)&&v>=0)f[k]=v}return f};
const AVK=['crate','ore','melt','part'];
function avFix(o){if(!o||typeof o!=='object'||Array.isArray(o))return null;const f=avNum(avFresh(),o),T=(q,k)=>q&&typeof q==='object'&&Number.isFinite(q.t)&&Number.isFinite(q.d)&&q.d>0?{t:max(0,q.t),d:min(q.d,864e3)}:null;
 f.sec=min(12,floor(f.sec));f.inc=clamp(f.inc,1e7,1e14);f.ph=f.ph&&f.sec===12?1:0;f.pr=f.sec<12?T(o.pr):null;f.q=f.pr&&f.q&&f.sec<11?1:0;f.n=min(9999,floor(f.n));f.forms=min(9999,floor(f.forms));f.ab=min(f.ab,1e30);if(Array.isArray(o.cg))for(let i=0;i<7;i++)if(Number.isFinite(o.cg[i])&&o.cg[i]>0)f.cg[i]=min(1e12,o.cg[i]);
 if(o.d&&typeof o.d==='object')for(const d of AVD){const v=o.d[d.id];if(Number.isFinite(v)&&v>0)f.d[d.id]=min(d.max,floor(v))}if(o.here==='ship'||o.here==='planet')f.here=o.here;
 if(!f.ph){f.n=f.forms=f.arr=f.fin=0;if(f.here==='planet')f.here='ship';return f}f.fly=T(o.fly);const p=o.pl;
 if(p&&typeof p==='object'&&!f.fly&&f.n!==6){const q=f.pl=avNum(avPl0(f.n),p);q.n=f.n;q.b=min(4,floor(q.b));q.N=max(100,q.N);q.cs=max(.01,q.cs);q.done=q.done?1:0;if(!q.done)q.tot=min(q.tot,q.N);if(p.lv&&typeof p.lv==='object')for(const u of AVU){const v=p.lv[u.id];if(Number.isFinite(v)&&v>0)q.lv[u.id]=min(u.costs?3:300,floor(v))}
  if(p.paid&&typeof p.paid==='object')for(const u of AVU){const v=p.paid[u.id];if(Number.isFinite(v)&&v>0)q.paid[u.id]=v}const e=p.ev;if(e&&['vein','comet','trader'].includes(e.k)&&Number.isFinite(e.x)&&Number.isFinite(e.y))q.ev={k:e.k,x:clamp(e.x,100,AVW-100),y:clamp(e.y,AVSKY+80,AVH-80)};
  const c=p.car;if(c&&AVK.includes(c.k)&&Number.isFinite(c.u)&&c.u>0)q[c.k]+=c.u}
 else if(!f.fly&&f.n!==6)f.pl=avPlNew(f,f.n);return f}
const avS=()=>S.mars?mrS().ark:null;
/* view state, never saved */
const AV_={sel:null,sc:null,news:[],pr:[],evT:60,cm:null,cmT:25,ph:200,top:80,dust:'#b0b4bc',goOn:false,from:'mars',live:[],html:'',pt:0,ck:0,uz:1,fw:0,R:null};
function avReset(){avLeave();Object.assign(AV_,{sel:null,sc:null,news:[],pr:[],evT:60,cm:null,R:null});avChoose(false)}
/* ---------- strength ---------- */
const avHas=i=>{const a=avS();return!!a&&a.forms>i},avLv=(id,a)=>((a||avS()).d[id]||0);
/* what the ship does for Mars */
function avMars(){const a=S.mars&&S.mars.ark;return a?(a.sec>0?1.2:1)*(a.sec>2?1.25:1)*Math.pow(1.25,min(6,a.forms||0)):1}
const avRoom=a=>((a.sec>4?1e6:0)+(a.sec>7?1.5e6:0)+(a.sec>9?5e5:0))*Math.pow(1.5,avLv('home',a))*(a.forms>4?2:1);
const avHands=a=>Math.pow(max(.8e6,a.ab)/1e6,.35);
/* everything that lasts (no boosts): used for the speed, and at the landing for the size of the order */
const avPow=a=>avHands(a)*(a.forms>0?1.5:1)*(a.forms>5?2:1)*Math.pow(1.1,max(0,a.forms-6));
const avFm=a=>Math.pow(1.25,avLv('foun',a));
const avRound=n=>{const k=Math.pow(10,max(0,floor(Math.log10(n))-1));return Math.round(n/k)*k};
function avOrder(a,n){return avRound(AVN0*Math.pow(1.3,min(n,6))*Math.pow(1.02,clamp(n-6,0,60))*Math.pow(avPow(a)*avFm(a)*(a.forms>1?1.25:1),.9))}
function avPlNew(a,n){const p=avPl0(n);p.N=avOrder(a,n);p.cs=Math.pow(avPow(a)*avFm(a),.9);avRobots(a,p);return p}
/* the shuttles bring robots and machines */
function avRobots(a,p){const l=avLv('shut',a);['l_ore','l_melt','l_part'].forEach((k,i)=>{if(l>i&&!p.lv[k])p.lv[k]=1});if(l>3)for(const k of['dig','smelt','press'])p.lv[k]=max(p.lv[k]||0,3*(l-3))}
const avFx=l=>l*Math.pow(2,floor(l/10)),avPLv=id=>{const p=avS().pl;return p&&p.lv[id]||0},avMax=u=>u.costs?u.costs.length:300;
const avUC=u=>{const p=avS().pl,l=avPLv(u.id);return max(1,Math.round((u.costs?u.costs[min(2,l)]:u.c*Math.pow(1.16,l)*Math.pow(1.13,max(0,l-8)))*p.cs))};
const avSpd=()=>avHas(2)?1.25:1;
function avRates(){const a=avS(),p=a.pl,tw=avX(a.n).tw,A=avPow(a)*(p.boost>0?2:1)*(MR_.aw?1:adMul()),L=id=>{const l=p.lv[id]||0;return l>2?1e99:[0,1.2,6][l]*A*(a.forms>2?2:1)},f=id=>avFx(1+(p.lv[id]||0)),o=AV_.R||(AV_.R={});
 o.ore=p.b>0?1.1*f('dig')*A*tw[0]:0;o.melt=p.b>1?.5*f('smelt')*A*tw[1]*(a.sec>6?1.25:1)*(a.forms>1?2:1):0;o.part=p.b>2?.5*f('press')*A*tw[2]:0;o.fm=avFm(a);o.l_ore=L('l_ore');o.l_melt=L('l_melt');o.l_part=L('l_part');return o}
/* what holds the planet back */
function avLim(R){const o=[['dig',R.ore/2],['l_ore',R.l_ore/2],['smelt',R.melt],['l_melt',R.l_melt],['press',R.part],['l_part',R.l_part/R.fm]];let b=o[0];for(const q of o)if(q[1]<b[1]*.999)b=q;return b[0]}
const avLoad=(p,u)=>{p.part-=0;p.bank+=u;p.tot+=u;const a=avS();a.tot+=u};
function avStep(dt,R){const a=avS(),p=a.pl;if(!p||p.b<1)return;const cap=r=>max(60,r*60);
 p.ore=max(p.ore,min(cap(R.ore),p.ore+R.ore*dt));if(p.b>1){const k=max(0,min(p.ore,R.l_ore*dt,max(60,R.melt*90)-p.hop));p.ore-=k;p.hop+=k;const s=max(0,min(R.melt*dt,p.hop/2,cap(R.melt)-p.melt));p.hop-=2*s;p.melt+=s}
 if(p.b>2){const k=max(0,min(p.melt,R.l_melt*dt,max(30,R.part*90)-p.mb));p.melt-=k;p.mb+=k;const s=max(0,min(R.part*dt,p.mb,(cap(R.part*R.fm)-p.part)/R.fm));p.mb-=s;p.part+=s*R.fm}
 let d=0;if(p.b>3){d=max(0,min(p.part,R.l_part*dt));p.part-=d;avLoad(p,d)}p.fs+=((d+(AV_.hand||0))/dt-p.fs)*min(1,dt/20);AV_.hand=0;p.boost=max(0,p.boost-dt);avMile(a,p)}
/* the order: rewards on the way, and the form that is mounted when it is done */
const avCi=n=>min(6,n>6?6:n);
function avCargo(n,k){const a=avS();a.cg[avCi(n)]=(a.cg[avCi(n)]||0)+k}
function avMile(a,p){const P=avPl(a.n);while(p.qu<3&&p.tot>=p.N*(p.qu+1)/4){p.qu++;avCargo(a.n,10);avNews(p.qu<2?tx('A quarter of the order is loaded · +10 {0} in the hold',P.el):p.qu<3?tx('Half of the order is loaded · +10 {0} in the hold',P.el):tx('Three quarters of the order is loaded · +10 {0} in the hold',P.el))}
 if(!p.done&&p.tot>=p.N){p.done=1;a.forms++;const k=avPay(a.n);avCargo(a.n,k);avNews(tx('{0} are mounted on the ship!',P.form),avX(a.n).bn+' · +'+k+' '+P.el);AV_.fw=2.4;try{kitEv('planet_done',{n:a.n+1})}catch(e){}AV_.sv=1}
 if(p.done)while(p.ex<40&&p.tot>=p.N*(1+(p.ex+1)*.015)){p.ex++;avCargo(a.n,1)}}
const avPay=n=>n>6?Math.round(60*Math.pow(1.12,min(60,n-6))):60;
const avNews=(t,d,s)=>{AV_.news.push([t,d||'']);if(AV_.news.length>12)AV_.news.shift()};
const avMade=()=>{const a=avS();return a?a.tot:0};
/* ---------- the shipyard ---------- */
const avCost=i=>avRound(AVS[i].c*avS().inc);
/* the next section that can be paid now (one is printed, one may wait), or -1 */
const avNext=()=>{const a=avS();if(!a||a.ph)return-1;const i=a.sec+(a.pr?1:0)+a.q;return i<12&&!a.q?i:-1};
const avCan=()=>{const i=avNext(),m=mrS();return i>=0&&m.rare>=AVS[i].r&&m.bank>=avCost(i)-(m.paid.yard||0)};
const avPrT=i=>AVS[i].t*60*(avS().sec>1?.75:1);
function avOpen(){const m=mrS(),a=m.ark=avFresh();a.inc=clamp(m.fs*60/(adMul()*(m.boost>0?2:1)),1e7,1e14);avNews(tx('The shipyard is open!'),tx('Mars can build a ship as big as a city'));try{kitEv('ship_open',{})}catch(e){}return a}
/* everything that goes in real time */
function avTime(sec){const a=avS();let s=sec;while(a.pr){a.pr.t+=s;if(a.pr.t<a.pr.d)break;s=a.pr.t-a.pr.d;const x=AVS[a.sec++];a.pr=null;if(a.q){a.q=0;a.pr={t:0,d:avPrT(a.sec)}}avNews(tx('{0} is finished!',x.n),x.g);AV_.done=1;try{kitEv('ship_section',{n:a.sec})}catch(e){}AV_.sv=1}
 const r=avRoom(a);if(a.ab<r)a.ab=min(r,a.ab+r/10800*sec);
 if(a.fly){a.fly.t+=sec;if(a.fly.t>=a.fly.d){a.fly=null;a.arr=1;AV_.sv=1;if(a.n===6)avNews(tx('The ship has reached the new home!'),tx('Go to the ship and look'));else{a.pl=avPlNew(a,a.n);avNews(tx('The ship has arrived at {0}',avPl(a.n).n),avPl(a.n).d)}}}}
/* every frame, also on Earth */
function avTick(dt){const a=avS();if(!a)return;avTime(dt);if(a.ph&&!a.fly&&!a.pl&&a.n!==6)a.pl=avPlNew(a,a.n);if(a.pl){let l=min(dt,5);const R=avRates();while(l>1e-6){const k=min(l,.25);avStep(k,R);l-=k}}}
/* now and then (mrCheck): open the yard, tell what happened */
function avCheck(quiet,out){const m=mrS();if(!m.ark){if(m.stage>=7&&m.pop>=1e7)avOpen();else return}const a=m.ark;
 if(a.pl)a.pl.car=G.av==='planet'&&MR_.P.stack.length?{k:MR_.P.stack[0].k,u:MR_.P.stack.reduce((s,i)=>s+i.u,0)}:null;
 for(const[t,d]of AV_.news.splice(0)){out.push(t);if(!quiet){toast(t,true);if(d)toast(d);sfx('mile');buzz(30);AV_.html=''}}
 if(AV_.sv){AV_.sv=0;save()}}
/* away: the time without frames. Gives how many forms were loaded */
const avAwayH=a=>8+(a.sec>5?2:0)+avLv('farm',a),avShare=a=>.55+.06*avLv('farm',a);
function avAway(real){const a=avS();if(!a)return 0;const t0=a.tot;let left=real;/* what is left of a flight comes first */const fl=a.fly?a.fly.d-a.fly.t:0;avTime(real);if(fl>0)left=max(0,real-fl);
 if(a.pl){const w=MR_.aw;MR_.aw=true;a.pl.boost=0;const T=min(left,avAwayH(a)*3600)*avShare(a),n=min(2400,max(1,Math.ceil(T/10))),dt=T/n;for(let i=0;i<n;i++)avStep(dt,avRates());MR_.aw=w}return a.tot-t0}
/* ---------- flying ---------- */
const avFlyD=(a,n)=>max(45,[2,8,10,12,14,16,18][min(6,n)]*60*(a.sec>3?.75:1)*Math.pow(.8,avLv('eng',a))*(a.forms>3?.5:1));
const avReady=a=>!a.ph&&a.sec>=12&&a.ab>=AVNEED;
function avDoLaunch(){const a=avS();if(!a||!avReady(a))return;const m=mrS();a.ph=1;a.n=0;a.inc=clamp(max(a.inc,m.fs*60),1e7,1e14);a.fly={t:0,d:avFlyD(a,0)};avScene('launch');sfx('tap');buzz(60);AV_.sel=null;AV_.html='';save();try{kitEv('ship_launch',{})}catch(e){}}
function avLaunchAsk(){const a=avS();if(!avReady(a))return;showModal(tx('Launch the city ship?'),tx('{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.',fmt(floor(a.ab))),tx('Launch!'),avDoLaunch)}
/* on to the next planet. What is left of the metal goes into the hold */
function avFlyOn(){const a=avS();if(!a||!a.ph||a.fly||a.n!==6&&!(a.pl&&a.pl.done)||a.n===6&&!a.fin)return false;const p=a.pl;if(p){const k=min(30,floor(p.bank/p.N*100));if(k>0){avCargo(a.n,k);toast(tx('+{0} {1} from the planet is in the hold',k,avPl(a.n).el))}}
 a.pl=null;a.arr=0;a.n++;a.fly={t:0,d:avFlyD(a,a.n)};AV_.fw=0;AV_.html='';AV_.sel=null;sfx('tap');buzz(40);save();try{kitEv('ship_fly',{n:a.n})}catch(e){}return true}
const avYear=a=>{if(!a.ph)return 2090+a.sec*2;return 2120+a.n*130+(a.fly?Math.round(130*(a.fly.t/a.fly.d))-130:0)+(a.n?0:130)};
/* ---------- districts: the first level is paid with Mars steel, level 2 with metal from the first planet, and so on ---------- */
function avDCost(id,a){a=a||avS();const l=avLv(id,a);if(l<1)return{st:avRound(a.inc*30)};const i=min(6,l-1);return{i,k:l<7?26+4*l:Math.round(50*Math.pow(1.2,l-7))}}
const avDOk=(id,a)=>{a=a||avS();const c=avDCost(id,a);return avLv(id,a)<AVDm[id].max&&(c.st?mrS().bank>=c.st:(a.cg[c.i]||0)>=c.k)};
const avEl=i=>i<6?AVP[i].el:tx('Star metal');
function avBuyD(id){const a=avS();if(!a||!a.ph||!avDOk(id,a))return false;const c=avDCost(id,a);if(c.st)mrS().bank-=c.st;else a.cg[c.i]-=c.k;a.d[id]=avLv(id,a)+1;if(id==='shut'&&a.pl)avRobots(a,a.pl);sfx('buy');buzz(15);toast(AVDm[id].n+' '+a.d[id]+': '+avDGain(id,a.d[id]),true);AV_.html='';save();return true}
/* what level l gives */
const avDGain=(id,l)=>l<1?'':id==='home'?tx('room for {0} people',fmt(avRoom({...avS(),d:{home:l}}))):id==='farm'?tx('{0} h at {1} % while away',avAwayH({sec:12,d:{farm:l}}),Math.round(avShare({d:{farm:l}})*100)):id==='foun'?tx('+{0} % forms',Math.round((Math.pow(1.25,l)-1)*100)):id==='eng'?tx('flights {0} % shorter',Math.round((1-Math.pow(.8,l))*100)):l<4?(l<2?tx('the ore robot comes along'):l<3?tx('the ingot robot comes along'):tx('the loading robot comes along')):tx('machines start at level {0}',3*(l-3));
/* ---------- places ---------- */
const avCur=()=>!G.mars?'earth':G.av||'mars';
function avGo(to){if(MR_.tr||AV_.sc||G.mode!=='play'||G.crane||END.on)return;const c=avCur();if(to==='planet'&&!(avS()&&avS().pl))to='ship';if(c===to)return;avChoose(false);if(c==='earth'&&to==='mars'||c==='mars'&&to==='earth'){mrTravel(to==='mars');return}G.go=null;G.fling=null;J.on=false;hideInfo();MR_.tr={t:0,to:to!=='earth',av:to,sw:false};sfx('tap');buzz(20)}
/* put the backpack down and leave the ship or the planet; Mars (or, right after, Earth or another place) takes over */
function avPut(o){for(const i of MR_.P.stack)if(o&&o[i.k]!=null)o[i.k]+=i.u;MR_.P.stack=[]}
function avLeave(keep){const v=G.av;if(!v)return;if(!keep)try{avPlanetFree()}catch(e){console.error(e)}const a=avS();if(v==='planet'){avPut(a&&a.pl);if(a&&a.pl)a.pl.car=null}else if(typeof avShipFree==='function')try{avShipFree()}catch(e){console.error(e)}
 MR_.P.stack=[];MR_.go=null;MR_.pad=null;MR_.puff.length=0;MR_.fx.length=0;G.av=null;AV_.sc=null;stage.classList.remove('onship','onplanet','voy','avsc');$('avp').hidden=true;AV_.html='';if(a)a.here='';if(v==='ship')setUZ(AV_.uz);gCache={};hudT=0}
function avEnter(to){const c=avCur();hideInfo();if(to==='earth'){if(G.mars)mrSwap(false);return}if(to==='planet'&&!(avS()&&avS().pl))to='ship';if(!avS())to='mars';if(to==='ship')AV_.from=c==='ship'?AV_.from:c;const p=MR_.P;
 if(!G.mars)mrSwap(true);else if(G.av)avLeave(to==='planet');else if(to!=='mars'){avPut(mrS());mrS().car=null;MR_.left=null;qLeaveMars();MR_.bg=MR_.tq=MR_.wOld=MR_.wOldLo=MR_.wLo=MR_.wJob=null;MR_.wN=-1}
 G.free=false;G.fling=null;p.vx=p.vy=0;MR_.go=null;MR_.dwell=-1;gCache={};hudT=0;MR_.pad=null;p.stack=[];p.face='d';
 if(to==='mars'){const y=c==='ship'&&avS()&&!avS().ph;p.x=y?AVYP.x-90:MQ.earth.x+80;p.y=y?AVYP.y+30:MQ.earth.y-10}
 else{const a=avS();G.av=a.here=to;if(to==='ship'){AV_.uz=UZ;AV_.sel=null;AV_.html='';AV_.pt=0;AV_.cm=null;AV_.cmT=22;p.x=p.y=0;stage.classList.add('onship');stage.classList.toggle('voy',!!a.ph);$('avp').hidden=false;setUZ(uzMin());avPanel()}
  else{const P=avPl(a.n);a.arr=0;stage.classList.add('onplanet');stage.style.setProperty('--avmet',P.met);AV_.dust=P.ground[2];AV_.pr.length=0;AV_.evT=min(AV_.evT,50);p.x=AVQ.up.x+95;p.y=AVQ.up.y-60;if(!a.pl.b&&!a.pl.put){toast(tx('Welcome to {0}!',P.n),true);toast(avX(a.n).sp)}}}
 MR_.cam.x=cam.x=p.x;MR_.cam.y=cam.y=p.y;zoom=max(BZ*UZ,mrZmin());save()}
/* the list behind the planet button */
function avChoose(on){const e=$('avgo');AV_.goOn=!!on;e.hidden=!on;if(!on)return;e.setAttribute('aria-label',tx('Travel'));hideInfo();const a=avS(),c=avCur(),m=mrS(),L=[['earth',tx('Earth'),tx('The steelworks'),'radial-gradient(circle at 32% 30%,#a8e0ff,#2f78cf 55%,#123a78)'],['mars',tx('Mars'),tx('{0} people',fmt(floor(m.pop))),'radial-gradient(circle at 32% 30%,#ffb98a,#c4582c 55%,#6d2712)'],['ship',tx('City ship'),avShort(a),'']];
 if(a.pl){const P=avPl(a.n);L.push(['planet',P.n,a.pl.done?tx('Order finished'):tx('Order {0} %',floor(a.pl.tot/a.pl.N*100)),'radial-gradient(circle at 32% 30%,'+P.ground[2]+','+P.ground[0]+' 55%,'+P.ground[1]+')'])}
 e.innerHTML=L.map(q=>'<button type="button" role="menuitem" data-to="'+q[0]+'"'+(q[0]===c?' disabled':'')+'><i'+(q[3]?' style="background:'+q[3]+'"':' class="sh" style="background:linear-gradient(#f4f7fa,#8b96a2)"')+'></i><span>'+q[1]+'<small>'+(q[0]===c?tx('You are here'):q[2])+'</small></span></button>').join('')}
const avShort=a=>a.fly?tx('On the way to {0}',avPl(a.n).n)+' · '+mrDur(max(1,a.fly.d-a.fly.t)):a.ph?tx('At {0}',avPl(a.n).n):a.sec>=12?tx('Ready to leave'):a.pr?AVS[a.sec].n+' · '+mrDur(max(1,a.pr.d-a.pr.t)):tx('{0} of 12 sections',a.sec);
$('avgo').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled){e.stopPropagation();avGo(b.dataset.to)}});
/* a tap outside only closes the list (this listener runs before the game's own) */
cv.addEventListener('pointerdown',e=>{if(AV_.goOn){avChoose(false);e.stopImmediatePropagation();e.preventDefault()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&AV_.goOn){avChoose(false);e.stopImmediatePropagation()}},true);
/* the pictures between two places: a short dark sky */
{const f=mrTrans,c0=()=>avCur();mrTrans=function(){const t=MR_.tr;if(!t||!t.av)return f();const W=cssW,H=cssH,k=t.t,a=k<.5?k/.5:t.sw&&k>1.05&&(t.av==='mars'?MR_.bg:t.av!=='planet'||avpPrep(avPl(avS().n),1))?max(0,1-(max(k,1.05)-1.05)/.3):1,A=avS();if(t.av==='mars'&&t.sw){mrBg();mrwWork(30)}if(t.av==='planet'&&A&&A.pl&&(k>.5||c0()==='ship'))avpPrep(avPl(A.n),14);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=min(1,a);ctx.fillStyle='#05060d';ctx.fillRect(0,0,W,H);for(let i=0;i<70;i++){const v=.3+hsh(i*3),L=RM?0:Math.sin(PI*clamp(k/1.3,0,1))*60*v;ctx.fillStyle=i%5?'#fff':'#ffd9b0';ctx.globalAlpha=min(1,a)*(.3+.7*hsh(i*5));ctx.fillRect(hsh(i)*W,hsh(i*7)*H-L,1.5,1.5+L)}
  ctx.globalAlpha=min(1,a);txt(t.av==='earth'?tx('Earth'):t.av==='mars'?tx('Mars'):t.av==='ship'?tx('The city ship'):avPl(A.n).n,W/2,H/2,26,C.ui,800);ctx.globalAlpha=1}}
/* ---------- walking on a planet ---------- */
const AVSOL=[{...AVQ.land},{...AVQ.smelt},{...AVQ.press},{x:AVQ.mine.x,y:AVQ.mine.y,r:100}];
const avSol=()=>{const p=avS().pl;if(!p)return AVSOL.slice(0,1);if(AVSOL.k!==p.b){AVSOL.k=p.b;AVSOL.o=[AVSOL[0]];if(p.b>1)AVSOL.o.push(AVSOL[1]);if(p.b>2)AVSOL.o.push(AVSOL[2]);if(p.b>0)AVSOL.o.push(AVSOL[3])}return AVSOL.o};
/* water and lava: is the straight way dry? If not, go by one of the places of work: the ground between them is always dry */
const avWet=(x,y)=>avpWet(avPl(avS().n),x,y);
function avDry(a,b){const d=hyp(b.x-a.x,b.y-a.y),n=Math.ceil(d/12);for(let i=1;i<=n;i++)if(avWet(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true}
const AVWP=['up','land','load','part','press','melt','hop','ore','mine'].map(k=>k==='press'?AVIN:k==='mine'?{x:1400,y:690}:k==='land'?{x:520,y:1230}:AVQ[k]);
function avVia(p,go){if(go.nw||avDry(p,go))return go;if(!go.dn){/* how far it is from every place to the goal, by dry ways (once per goal) */const n=avS().n,N=AVWP.length;let M=AV_.wm;if(!M||M.n!==n)M=AV_.wm={n,d:AVWP.map(a=>AVWP.map(b=>avDry(a,b)?hyp(a.x-b.x,a.y-b.y):1e9))};const D=go.dn=AVWP.map(a=>avDry(a,go)?hyp(a.x-go.x,a.y-go.y):1e9);for(let r=0;r<N;r++)for(let a=0;a<N;a++)for(let b=0;b<N;b++)D[a]=min(D[a],M.d[a][b]+D[b])}
 let b=go,bd=1e8;AVWP.forEach((c,i)=>{const d1=hyp(c.x-p.x,c.y-p.y);if(d1<14||d1+go.dn[i]>=bd||!avDry(p,c))return;bd=d1+go.dn[i];b=c});/* no dry way: as far as the shore */if(b===go)go.nw=1;return b}
/* never into the water, but always out of it; x0,y0 = where he stood */
function avShore(p,x0,y0){if(!avWet(p.x,p.y)||avWet(x0,y0))return;if(!avWet(p.x,y0)){p.y=y0;p.vy=0}else if(!avWet(x0,p.y)){p.x=x0;p.vx=0}else{p.x=x0;p.y=y0;p.vx=p.vy=0}if(MR_.go&&(MR_.go.nw||avWet(MR_.go.x,MR_.go.y)))MR_.go=null}
function avPrint(x,y,a){const L=AV_.pr;L.push([x,y,a]);if(L.length>260)L.splice(0,40)}
const avUnit=k=>k==='crate'?1:max(1,floor((AV_.R?k==='ore'?AV_.R.ore:k==='melt'?AV_.R.melt:AV_.R.part*AV_.R.fm:0)*.6));
/* where things are fetched and put: [kind, from, to, stations needed, line] */
const AVWAY=[['ore',AVQ.ore,AVQ.hop,2,'l_ore'],['melt',AVQ.melt,AVIN,3,'l_melt'],['part',AVQ.part,AVQ.load,4,'l_part']];
function avAct(dt){const a=avS(),p=a.pl,M=MR_.P,nr=(o,r)=>hyp(M.x-o.x,M.y-o.y)<r;if(!p)return;for(const i of M.stack)i.age+=dt;MR_.act-=dt;
 if(MR_.act<=0){let done=false;const top=mrStackK(),pick=(k,o,r)=>{if(done||!nr(o,r)||M.stack.length>=mrCap()||top&&top!==k||MR_.go&&hyp(MR_.go.x-o.x,MR_.go.y-o.y)>70)return;const u=avUnit(k);if(p[k]<u)return;p[k]-=u;M.stack.push({k,u,age:0});sfx('pop',min(10,M.stack.length));done=true};
  if(p.b<4){const s=AVB[p.b];if(M.stack.length<p.crate+M.stack.length)pick('crate',AVCRATE,60);if(!done&&top==='crate'&&nr(s,60)){M.stack.pop();p.put++;done=true;sfx('drop');if(p.put>=AVCR)avBuilt(a,p)}}else if(top==='crate')M.stack.length=0;
  for(const[k,f,t,b,l]of AVWAY){if(p.b<b)continue;if(!done&&top===k&&nr(t,56)){const i=M.stack.pop();done=true;if(k==='ore'){p.hop+=i.u;sfx('drop')}else if(k==='melt'){p.mb+=i.u;sfx('clank')}else{avLoad(p,i.u);AV_.hand=(AV_.hand||0)+i.u;sfx('coin');mrTxt('+'+fmt(i.u),t.x,t.y-44)}}else if(avPLv(l)<3)pick(k,f,k==='ore'?66:58)}
  if(done)MR_.act=M.stack.length>14?.045:.08}
 avPads(dt);const e=p.ev;if(e&&nr(e,e.k==='trader'?44:54)&&(e.k!=='trader'||!M.moving)&&!G.modal)avTake(a,p,e);
 if(nr(AVQ.up,42)&&!M.moving){MR_.dwell=MR_.dwell<0?MR_.dwell:MR_.dwell+dt;if(MR_.dwell>.7){MR_.dwell=-1;avGo('ship')}}else if(!nr(AVQ.up,58))MR_.dwell=0}
function avBuilt(a,p){const b=AVB[p.b];p.b++;p.put=0;mrBurst(b.x,b.y-60);sfx('mile');buzz(30);if(!RM)shake=5;toast(tx('{0} is ready!',b.n),true);const P=avPl(a.n);toast([tx('{0} comes up from the ground',P.ore),tx('Carry the ore to the furnace'),tx('Carry the glowing ingots to the press'),tx('Load the {0} on the shuttle',lc(P.form))][p.b-1]);if(p.b>3)p.crate=0;hudT=0;save()}
const avPadList=()=>{const p=avS()&&avS().pl;if(!p||p.b<4)return[];const o=[];for(const u of AVU){const l=avPLv(u.id),mx=l>=avMax(u);if(mx&&u.costs)continue;o.push({t:'up',id:u.id,u,x:u.x,y:u.y,n:u.n,cost:avUC(u),max:mx})}return o};
function avPads(dt){const p=avS().pl,M=MR_.P,on=avPadList().find(d=>hyp(M.x-d.x,M.y-d.y)<42&&!d.max)||null;if(!on||!MR_.pad||on.id!==MR_.pad.id){MR_.dw=0;MR_.buyN=0;MR_.used=false}MR_.pad=on;if(!on||M.moving||G.modal)return;MR_.dw+=dt;if(MR_.dw<.35||MR_.used)return;
 if(MR_.buyN>0&&!p.paid[on.id]&&p.bank<on.cost){MR_.used=true;MR_.buyN=0;return}const c=on.cost,pd=p.paid[on.id]||0,pay=min(c-pd,p.bank,max(1,c*dt*(1.8+MR_.buyN*.9)));if(pay>0){G.payAt=performance.now();p.bank-=pay;p.paid[on.id]=pd+pay;MR_.tk=(MR_.tk||0)+dt;if(MR_.tk>.07){MR_.tk=0;sfx('tick',200*(pd+pay)/c)}}
 if((p.paid[on.id]||0)>=c*(1-1e-9)-.001){delete p.paid[on.id];const l=p.lv[on.id]=avPLv(on.id)+1;MR_.buyN=min(24,MR_.buyN+1);hudT=0;sfx('buy');mrTxt(on.n+' '+l,on.x,on.y-60,C.good);if(on.u.costs){toast(l>2?tx('{0}: a belt. Everything flows by itself now!',on.n):l>1?tx('{0}: faster robots',on.n):tx('{0}: a robot carries now',on.n),true);sfx('level');mrBurst(on.x,on.y);save()}else if(l%10===0){toast(tx('{0} level {1}: twice as much!',on.n,l),true);sfx('level');mrBurst(on.x,on.y);save()}}}
/* ---------- events: only good ones, one at a time, and they wait until they are fetched ---------- */
function avEvents(dt){const a=avS(),p=a.pl;if(!p||p.b<4||p.ev)return;AV_.evT-=dt;if(AV_.evT>0)return;AV_.evT=rnd(170,260)*(a.sec>8?.75:1);AV_.evK=((AV_.evK==null?floor(rnd(0,3)):AV_.evK)+1)%3;const k=['vein','comet','trader'][AV_.evK];let e=k==='trader'?{k,x:250,y:1015}:null;
 for(let i=0;i<60&&!e;i++){const x=rnd(140,AVW-140),y=rnd(AVSKY+260,AVH-140);if(avSol().some(o=>hyp(o.x-x,o.y-y)<o.r+80)||avPadList().concat([AVQ.ore,AVQ.hop,AVQ.melt,AVQ.part,AVQ.load,AVQ.up,AVIN]).some(o=>hyp(o.x-x,o.y-y)<100)||hyp(x-MR_.P.x,y-MR_.P.y)<200||!AVWP.some(c=>avDry(c,{x,y}))||avpProps().some(q=>hyp(q.x-x,q.y-y)<70))continue;e={k,x,y}}if(!e)return;p.ev=e;sfx('ready');toast(k==='vein'?tx('A rich vein shines in the ground! Go and mark it'):k==='comet'?tx('A piece of a comet has landed! Fetch it'):tx('A trader has landed next to the shuttle'))}
const avAny=a=>{const L=[];for(let i=0;i<7;i++)if(i<a.forms||i===avCi(a.n))L.push(i);return L[floor(rnd(0,L.length))]};
function avTake(a,p,e){p.ev=null;mrBurst(e.x,e.y);sfx('mile');buzz(20);if(e.k==='vein'){p.boost=max(p.boost,120);toast(tx('Rich ore! Everything here works 2× for 2 minutes'),true)}
 else if(e.k==='comet'){const u=floor(max(20,p.fs*150));avLoad(p,u);const i=avAny(a);a.cg[i]+=5;mrTxt('+5 '+avEl(i),e.x,e.y-50,'#bfe6ff');mrTxt('+'+fmt(u),e.x,e.y-26);toast(tx('Metal from a comet: +5 {0}',avEl(i)),true)}else avTrader(a,p);save()}
function avGift(k){const a=avS(),p=a.pl;if(!p)return;if(k==='fast'){p.boost=max(p.boost,300);toast(tx('Everything here works 2× for 5 minutes'),true)}else if(k==='metal'){const i=avAny(a);a.cg[i]+=10;toast(tx('+10 {0} in the hold',avEl(i)),true)}else{const R=avRates(),l=avLim(R),id=AVUm[l].costs?'dig':l;p.lv[id]=avPLv(id)+2;toast(tx('{0} +2 levels',AVUm[id].n),true)}sfx('buy');save()}
function avTrader(){const b=(k,t,d)=>'<button type="button" class="mrgo" data-k="'+k+'"><b>'+t+'</b><small>'+d+'</small></button>';showModal(tx('A visiting trader'),tx('They have been out here for a long time and are happy to meet you. Choose a gift:')+'<div id="mrgo">'+b('fast',tx('Extra crew'),tx('2× for 5 min'))+b('metal',tx('A crate of metal'),tx('+10 in the hold'))+b('parts',tx('Machine parts'),tx('+2 levels'))+'</div>',tx('Extra crew'),()=>avGift('fast'),true);$('modal').classList.remove('start');
 for(const q of document.querySelectorAll('#mrgo .mrgo'))q.addEventListener('click',e=>{e.stopPropagation();closeModal();avGift(q.dataset.k)})}
/* ---------- what to do now ---------- */
/* on Mars while the ship is built: {m,p,x,y,sub} with a place, or save/wait while saving */
function avMarsGoal(){const a=avS();if(!a||a.ph)return null;const m=mrS(),i=avNext(),b=tx('Goal: build the <b>city ship</b>'),q=(a.sec+(a.pr?a.pr.t/a.pr.d:0))/12,o={m:b,p:q,x:null,y:null,rare:i>=0?AVS[i].r:0,save:false,wait:''};
 if(a.sec>=12){o.m=tx('Goal: <b>launch the city ship</b>');o.p=min(1,a.ab/AVNEED);if(avReady(a)){o.x=AVYP.x;o.y=AVYP.y;o.sub=tx('Everybody is aboard. Go up to the ship')}else o.wait=tx('People are moving aboard');return o}
 if(i<0){o.wait=tx('{0} is printed · {1} left',AVS[a.sec].n,mrDur(max(1,a.pr.d-a.pr.t)));return o}
 if(avCan()){o.x=AVYP.x;o.y=AVYP.y;o.sub=tx('Print the next section: {0}',AVS[i].n);return o}o.save=m.rare>=AVS[i].r;o.wait=o.save?tx('Saving for {0} · {1} steel',AVS[i].n,fmt(Math.ceil(avCost(i)-(m.paid.yard||0)))):tx('{0} needs {1} rare metal',AVS[i].n,AVS[i].r);return o}
function avGoal(){const a=avS(),p=a.pl,P=avPl(a.n);if(G.av==='ship'||!p)return{m:tx('City ship'),p:null,x:null,y:null,sub:avShort(a)};
 const M=MR_.P,top=mrStackK(),n=M.stack.length,cap=mrCap(),nr=o=>hyp(M.x-o.x,M.y-o.y)<66,b=p.done?tx('Goal: <b>fly on</b>'):tx('Order: <b>{0} {1}</b>',fmt(p.N),lc(P.form)),q=p.done?null:clamp(p.tot/p.N,0,1),r=(o,s)=>({m:b,p:q,x:o.x,y:o.y,sub:s});
 if(p.b<4){const s=AVB[p.b],l=AVCR-p.put,m2=tx('Goal: build the <b>{0}</b>',lc(s.n)),G2=(o,t)=>({m:m2,p:p.put/AVCR,x:o.x,y:o.y,sub:t});if(top&&top!=='crate'){const w=AVWAY.find(w=>w[0]===top);if(w&&p.b>=w[3])return G2(w[2],tx('Empty the backpack first'))}return top==='crate'&&(n>=min(p.crate+n,cap)||!nr(AVCRATE)||p.crate<1)?G2(s,tx('Carry crates here · {0} to go',l)):G2(AVCRATE,tx('Fetch crates at the shuttle'))}
 for(const[k,f,t]of AVWAY)if(top===k)return n<cap&&nr(f)&&p[k]>=avUnit(k)&&!(k!=='part'&&n>=20)?r(f,tx('Fill the backpack')):r(t,k==='ore'?tx('Tip the ore into the furnace'):k==='melt'?tx('Bring the glowing ingots to the press'):tx('Load the shuttle'));
 if(p.done)return r(AVQ.up,tx('The order is finished. Go up to the ship'));
 if(p.ev)return r(p.ev,p.ev.k==='vein'?tx('A rich vein: 2× for 2 minutes'):p.ev.k==='comet'?tx('Fetch the metal from the comet'):tx('Meet the trader'));
 const R=AV_.R||avRates(),I=max(.4,p.fs),w=[],add=(id,f)=>{const u=AVUm[id],l=avPLv(id);if(l>=avMax(u))return;const c=avUC(u)-(p.paid[id]||0);if(c<=max(20*p.cs,I*f))w.push({u,c,f:c/f})};add(avLim(R),400);for(const k of['l_ore','l_melt','l_part'])add(k,avPLv(k)<1?200:90);w.sort((x,y)=>x.f-y.f);const c=w[0];
 if(c&&p.bank>=c.c)return r(c.u,c.u.costs?avPLv(c.u.id)<1?tx('{0}: a robot that carries',c.u.n):avPLv(c.u.id)<2?tx('{0}: faster robots',c.u.n):tx('{0}: a belt',c.u.n):c.u.n+': '+c.u.d);
 const H=(k,l)=>avPLv(l)<1&&p[k]>=max(1,avUnit(k));if(H('part','l_part')&&(p.part>=cap*avUnit('part')*.5||c&&p.bank+p.part>=c.c||p.mb<2))return r(AVQ.part,tx('Fetch {0}',lc(P.form)));if(H('melt','l_melt')&&p.mb<max(10,R.part*12))return r(AVQ.melt,tx('Fetch glowing ingots'));if(H('ore','l_ore')&&p.hop<max(16,R.melt*20))return r(AVQ.ore,tx('Fetch ore'));if(H('part','l_part'))return r(AVQ.part,tx('Fetch {0}',lc(P.form)));
 return{m:b,p:q,x:null,y:null,sub:c?tx('Saving for {0} · {1} {2}',c.u.n,fmt(Math.ceil(c.c)),P.el):tx('The robots do the rest, also while you are away')}}
function avHud(){const a=avS(),m=mrS(),p=a.pl,P=avPl(a.n),bar=k=>{const w=Math.round(clamp(k,0,1)*100)+'%';if(lastHud.lw!==w){lastHud.lw=w;$('lvb').style.width=w}};if(lastHud.cb!==''){lastHud.cb='';$('craneBtn').hidden=true}
 if(G.av==='ship'){setT('mv',fmt(floor(a.ph?a.ab:m.bank)));setT('cv',tx('City ship'));setT('pv',tx('Year {0}',avYear(a)));bar(a.ph?min(1,a.forms/6):a.sec/12);if(!a.ph)bar(a.sec/12);return}
 if(!p)return;setT('mv',fmt(floor(p.bank)));setT('cv',P.n+' · '+(p.done?tx('finished'):tx('{0} %',floor(p.tot/p.N*100))));setT('pv',P.el);bar(p.tot/p.N);hudT-=1;if(hudT>0&&gCache.m!=null)return;hudT=5;
 gCache=avGoal();setT('gm',gCache.m,1);setT('gs',gCache.sub||'');setT('gc','');const gp=gCache.p==null?'':Math.round(gCache.p*100)+'%';if(lastHud.gp!==gp){lastHud.gp=gp;$('gbar').hidden=gp==='';$('gbi').style.width=gp||'0%'}
 let s=p.b<4?tx('LANDING SITE')+' · '+AVB[p.b].n:tx('{0} {1}/min',fmt(Math.round(p.fs*60)),lc(P.form));if(p.boost>0)s=tx('2× {0} s',Math.ceil(p.boost))+' · '+s;setT('st',s);const c=p.fs>.05?C.good:C.steel;if(lastHud.sc!==c){lastHud.sc=c;$('sdot').style.background=c}}
/* ---------- hold on something = what it is ---------- */
const AVI={crate:()=>[tx('Crates'),tx('Everything for the first station. The shuttle brought them.')],ore:P=>[P.ore,tx('Dug out of the ground. Two loads become one ingot.')],hop:P=>[tx('Ore hopper'),tx('Tip the ore in here.')],melt:P=>[tx('Glowing ingots'),tx('{0}, fresh from the furnace. The press must have them while they glow.',P.el)],in:()=>[tx('Into the press'),tx('Put the glowing ingots here.')],part:P=>[P.form,tx('Shaped by the press. The ship needs them.')],load:P=>[tx('Loading ramp'),tx('Every form counts for the order, and gives you one {0} to build with here.',P.el)],
 land:()=>[tx('The shuttle'),tx('It flies between the planet and the ship all day.')],up:()=>[tx('Up to the ship'),tx('Stand still on the ring to fly up. The planet keeps working.')],mine:P=>[tx('The digger'),tx('Digs {0}.',lc(P.ore))],smelt:P=>[tx('The furnace'),tx('Melts {0} into glowing {1}.',lc(P.ore),lc(P.el))],press:P=>[tx('The press'),tx('Shapes glowing ingots into {0}.',lc(P.form))],
 vein:()=>[tx('A rich vein'),tx('Go there and mark it. Then everything on the planet works 2× for 2 minutes.')],comet:()=>[tx('A piece of a comet'),tx('Full of metal. Fetch it when you like.')],trader:()=>[tx('A visiting trader'),tx('Stand on the ring and choose a gift.')]};
function avHit(wx,wy){const a=avS(),p=a.pl,M=MR_.P;if(G.av!=='planet'||!p)return null;const h=(id,x,y,o)=>({type:'mr',key:'av:'+id,id,o,x,y}),nr=(o,r)=>hyp(wx-o.x,wy-o.y)<r,n=M.stack.length;if(n&&Math.abs(wx-M.x)<24&&wy<M.y-4&&wy>M.y-60-n*(n>18?max(4,150/n):8))return h('carry',M.x,M.y-30);
 for(const d of avPadList())if(Math.abs(wx-d.x)<=36&&wy>=d.y-64&&wy<=d.y+30)return h('pad:'+d.id,d.x,d.y,d);if(p.ev&&nr(p.ev,50))return h(p.ev.k,p.ev.x,p.ev.y);if(p.b<4){const s=AVB[p.b];if(nr(s,48))return h('site',s.x,s.y,s);if(nr(AVCRATE,54))return h('crate',AVCRATE.x,AVCRATE.y)}
 for(const[k,b]of[['ore',1],['hop',2],['melt',2],['part',3],['load',4],['up',0]])if(p.b>=b&&nr(AVQ[k],48))return h(k,AVQ[k].x,AVQ[k].y);if(p.b>2&&nr(AVIN,40))return h('in',AVIN.x,AVIN.y);
 for(const[k,b,r]of[['land',0,64],['mine',1,120],['smelt',2,84],['press',3,70]])if(p.b>=b&&Math.abs(wx-AVQ[k].x)<r+14&&wy>AVQ[k].y-r-70&&wy<AVQ[k].y+r)return h(k,AVQ[k].x,AVQ[k].y);return null}
function avInfo(h){const a=avS(),m=mrS(),id=h.id;if(!a)return null;if(id==='yard'||id==='pad:yard'){const i=avNext();return{t:tx('Shipyard'),d:tx('Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.')+(i>=0?'\n'+tx('Next: {0}.',AVS[i].n)+' '+AVS[i].d:''),n:a.ph?tx('The ship has left'):tx('{0} of 12 sections',a.sec)+(i>=0?' · '+tx('next: {0} steel and {1} rare metal',fmt(avCost(i)),AVS[i].r):'')}}
 const p=a.pl;if(!p||G.av!=='planet')return null;const P=avPl(a.n),R=AV_.R||avRates(),pm=v=>tx('{0}/min',fmt(Math.round(v*60)));if(id==='site'){const s=h.o;if(AVB[p.b]!==s)return null;return{t:tx('Build: {0}',s.n),d:s.d+' '+tx('Carry crates to the ring.'),n:tx('{0} of {1} crates',p.put,AVCR)}}
 if(id==='carry'){const M=MR_.P;if(!M.stack.length)return null;const k=AVI[M.stack[0].k](P);return{t:tx('In the backpack: {0}',k[0]),d:k[1],n:tx('{0} of {1}',M.stack.length,mrCap())}}
 if(id.startsWith('pad:')){const u=h.o.u,l=avPLv(u.id),x=l>=avMax(u);return{t:u.n,d:u.costs?tx('First a robot, then faster robots, then a belt that carries everything by itself.'):tx('Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.',u.d),n:(u.costs?tx('{0} of 3',l):tx('Level {0}',l))+(x?'':' · '+tx('next: {0} {1}',fmt(avUC(u)),P.el))}}
 const e=AVI[id];if(!e)return null;const q=e(P),n={ore:()=>fmt(floor(p.ore))+' · '+tx('digging {0}',pm(R.ore)),mine:()=>pm(R.ore),hop:()=>fmt(floor(p.hop)),melt:()=>fmt(floor(p.melt)),in:()=>fmt(floor(p.mb)),part:()=>fmt(floor(p.part)),load:()=>tx('{0} of {1}',fmt(floor(p.tot)),fmt(p.N))+' · '+pm(p.fs),smelt:()=>tx('Up to {0}',pm(R.melt)),press:()=>tx('Up to {0}',pm(R.part*R.fm)),crate:()=>tx('{0} crates',floor(p.crate))}[id];return{t:q[0],d:q[1],n:n?n():''}}
/* ---------- frame ---------- */
function avPlay(dt){if(G.av==='planet'){mrMove(dt);if(!MR_.tr){avAct(dt);if(G.av==='planet')avEvents(dt)}}else avComet(dt)}
function avFrame(dt){const a=avS();if(G.av==='planet'){avPlay(dt);if(G.av!=='planet')return;if(!MR_.tr)mrBackCard();if(AV_.fw>0&&!RM){AV_.fw-=dt;if((AV_.fwT=(AV_.fwT||0)-dt)<0){AV_.fwT=.3;mrBurst(cam.x+rnd(-120,120),cam.y+rnd(-200,40));sfx('pop',floor(rnd(0,10)))}}mrFxTick(dt);mrCamTick(dt,AVW,AVH);return}
 if(AV_.sc){AV_.sc.t+=dt;MR_.cam.x=cam.x;MR_.cam.y=cam.y;return}
 if(!MR_.tr&&!G.modal){if(a.arr&&!a.fly){a.arr=0;avScene('jump',a.n?avAt(a.n-1):'mars',avAt(a.n));save();return}if(a.n===6&&a.ph&&!a.fly&&!a.fin){avScene('fin');return}mrBackCard()}
 if(AV_.fd>0)AV_.fd-=dt;avPlay(dt);mrFxTick(dt);zoom=max(BZ*UZ,mrZmin());const w=AVSW*zoom,lx=max(0,(w-cssW*.8)/2/zoom),ly=max(0,(w*.45-cssH*.3)/2/zoom);if(G.fling){const f=G.fling,k=Math.exp(-dt*(f.k||1.5));cam.x+=f.vx*dt;cam.y+=f.vy*dt;f.vx*=k;f.vy*=k;if(hyp(f.vx,f.vy)*zoom<18)G.fling=null}cam.x=clamp(cam.x,-lx,lx);cam.y=clamp(cam.y,-ly,ly);MR_.cam.x=cam.x;MR_.cam.y=cam.y;
 AV_.pt-=dt;if(AV_.pt<=0){AV_.pt=.5;avPanel()}}
/* ---------- scenes: launch, arrival, finale. A tap skips them after two seconds ---------- */
function avScene(k,from,to){AV_.sc={k,t:0,from,to};AV_.sel=null;AV_.cm=null;MR_.go=null;G.fling=null;J.on=false;hideInfo();avChoose(false);stage.classList.add('avsc');sfx(k==='fin'?'mile':'tap')}
function avSceneEnd(){const s=AV_.sc,a=avS();AV_.sc=null;AV_.fd=.7;/* the pictures of the film go; the first picture of the ship takes a moment and comes out of the dark */try{avShipFree()}catch(e){console.error(e)}stage.classList.remove('avsc');stage.classList.toggle('voy',!!a.ph);AV_.html='';AV_.pt=0;cam.x=cam.y=0;setUZ(uzMin());if(s.k==='launch'){toast(tx('On the way to {0}!',avPl(a.n).n),true);toast(tx('Now you can improve the ship itself'))}else if(s.k==='jump')sfx('mile');else if(!a.fin){a.fin=1;save();try{kitEv('voyage_end',{h:Math.round((S.st.play||0)/3600)})}catch(e){}avJourney()}}
/* the whole journey since 1880 */
function avJourney(){const a=avS(),m=mrS(),h=(S.st.play||0)/3600,r=[[tx('Years'),tx('1880 to {0}',avYear(a))],[tx('Heats on Earth'),fmt(S.st.heats||S.heats||0)],[tx('Steel cast on Earth'),tons(S.st.steelT||0)],[tx('Steel made on Mars'),fmt(floor(m.tot))],[tx('People on Mars'),fmt(floor(m.pop))],[tx('People aboard'),fmt(floor(a.ab))],[tx('Planets'),String(a.forms)],[tx('Forms made on the way'),fmt(floor(a.tot))],[tx('Time played'),h<1?tx('{0} min',Math.round(h*60)):tx('{0} h',floor(h))]];
 showModal(a.n===6?tx('Home'):tx('Our journey'),tx('It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.')+'<div class="avrows">'+r.map(q=>'<span>'+q[0]+'</span><b>'+q[1]+'</b>').join('')+'</div>'+tx('Thank you for building all of it.')+(a.n===6?' '+tx('The ship can stay here, or fly on to new planets.'):''),tx('OK'),()=>{},true)}
/* ---------- the ship view ---------- */
const avZmin=()=>min(cssW*.94,max(120,cssH-AV_.top-AV_.ph-40)*3.2)/AVSW;
const avO=()=>{const a=avS(),o=AV_.o||(AV_.o={});o.sec=a.sec;o.part=a.pr?a.pr.t/a.pr.d:0;o.lv=a.d;o.forms=min(6,a.forms);o.fly=a.fly?1:0;o.run=!!a.pr;return o};
function avFrameP(o){o=o||{};const bob=RM?0:Math.sin(T*.35)*3;o.w=AVSW*zoom;o.cx=cssW/2-cam.x*zoom;o.cy=(AV_.top+cssH-AV_.ph-12)/2-cam.y*zoom+bob;return o}
function avShipTap(wx,wy){const a=avS(),x=(wx-cam.x)*zoom+cssW/2,y=(wy-cam.y)*zoom+cssH/2;if(AV_.sc){if(AV_.sc.t>2)AV_.sc.end=1;return}const c=AV_.cm;if(c&&hyp(x-c.x,y-c.y)<46){avCatch(a,c);return}
 const f=avFrameP(),id=avShipHit(x,y,f.cx,f.cy,f.w,a.sec);AV_.sel=id&&id!==AV_.sel?id:null;sfx('tick',200);AV_.html='';avPanel()}
/* comets glide by; one that is not caught comes back */
function avComet(dt){const a=avS();if(a.sec<11)return;const c=AV_.cm;if(!c){AV_.cmT-=dt;if(AV_.cmT<=0){AV_.cm={t:0,s:rnd(0,1),x:-99,y:0};AV_.cmT=rnd(70,120)}return}c.t+=dt;const k=RM?.5:c.t/16;c.x=lerp(-60,cssW+60,k);c.y=AV_.top+20+(c.s*.5+.1)*max(60,cssH-AV_.top-AV_.ph)*.55+k*50;if(c.t>16){AV_.cm=null;AV_.cmT=12}}
function avCatch(a,c){AV_.cm=null;sfx('mile');buzz(20);const m=mrS();if(!a.ph){const s=floor(m.fs*300);m.bank+=s;m.rare+=4;toast(tx('A comet! +{0} steel and 4 rare metal',fmt(s)),true)}else{const i=avAny(a);a.cg[i]+=4;toast(tx('A comet! +4 {0} in the hold',avEl(i)),true)}AV_.fxc={x:c.x,y:c.y,t:T};AV_.html=''}
function avDrawShip(){const W=cssW,H=cssH,a=avS();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;const s=AV_.sc;
 if(s){let end;const t=s.t,o=avO();ctx.save();try{/* the ground of the planet ahead is painted meanwhile */if(s.k==='jump'&&a.pl)avpPrep(avPl(a.n),8);end=s.k==='launch'?avLaunch(ctx,W,H,t,o):s.k==='jump'?avJump(ctx,W,H,t,s.from,s.to,o):avFinale(ctx,W,H,t,o)}catch(e){console.error(e);end=true}ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;if(s.t>2)txt(tx('Tap to go on'),W/2,H-26,12,'rgba(255,255,255,.55)',700);if(end||s.end||s.t>40)avSceneEnd();return}
 avSpace(ctx,W,H,!a.ph?'mars':a.fly?'space':avAt(a.n));ctx.globalAlpha=1;const f=avFrameP(AV_.f||(AV_.f={}));avShipDraw(ctx,f.cx,f.cy,f.w,avO());ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;
 const c=AV_.cm;if(c&&c.x>-50){const q=ctx.createLinearGradient(c.x,c.y,c.x-90,c.y-26);q.addColorStop(0,'rgba(190,235,255,.85)');q.addColorStop(1,'rgba(140,200,255,0)');ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(c.x+2,c.y+9);ctx.lineTo(c.x-95,c.y-28);ctx.lineTo(c.x+2,c.y-9);ctx.fill();glowC0(c.x,c.y,30,'#bfe6ff',.8);ctx.fillStyle='#8fb6cc';circ(c.x,c.y,9);ctx.fill();ctx.fillStyle='#f2fbff';circ(c.x-2,c.y-2,6.5);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.6;circ(c.x,c.y,20+(RM?0:Math.sin(T*4)*2));ctx.stroke()}
 const x=AV_.fxc;if(x&&T-x.t<.8&&!RM){const k=(T-x.t)/.8;ctx.strokeStyle='rgba(200,240,255,'+(1-k)+')';ctx.lineWidth=3;circ(x.x,x.y,10+k*70);ctx.stroke()}if(AV_.fd>0){ctx.globalAlpha=clamp(AV_.fd/.5,0,1);ctx.fillStyle='#05060d';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}mrTrans()}
/* ---------- the panel under the ship: built again only when something in it changes; running numbers are written into it ---------- */
function avPanel(){const a=avS(),e=$('avp');if(!a||G.av!=='ship')return;const m=mrS(),L=[],lv=s=>{L.push(s);return'<span data-l></span>'},P=avPl(a.n),pct=k=>Math.round(clamp(k,0,1)*100);let t=tx('City ship'),h='',bar=null;
 const dRow=d=>{const l=avLv(d.id,a),mx=l>=d.max,c=mx?null:avDCost(d.id,a);return'<div class="row"><div>'+d.n+(l?' '+l:'')+'<small>'+(mx?avDGain(d.id,l):(l?avDGain(d.id,l)+' → ':'')+avDGain(d.id,l+1))+'</small></div>'+(mx?'<b>'+tx('Finished')+'</b>':'<button type="button" class="mbtn go" data-a="d:'+d.id+'"'+(avDOk(d.id,a)?'':' disabled')+'>'+(c.st?tx('{0}<br>Mars steel',fmt(c.st)):tx('{0} {1}<br>you have {2}',c.k,avEl(c.i),floor(a.cg[c.i]||0)))+'</button>')+'</div>'};
 const s=AV_.sel&&AVS.find(q=>q.id===AV_.sel);
 if(s){t=s.n;h='<p>'+s.d+'</p><p><b>'+s.g+'</b></p>';if(a.ph)for(const d of AVD)if(d.sec.includes(s.id))h+='<p>'+d.d+'</p>'+dRow(d);h+='<button type="button" class="mbtn big" data-a="back">'+tx('Back')+'</button>'}
 else if(!a.ph){const n=AVS[a.sec],i=avNext();
  if(a.sec<12){h=a.pr?'<p>'+tx('Section {0} of 12: <b>{1}</b>',a.sec+1,n.n)+' · '+lv(tx('{0} left',mrDur(max(1,a.pr.d-a.pr.t))))+'</p>':'<p>'+tx('{0} of 12 sections are finished',a.sec)+'</p>';if(a.pr)bar=a.pr.t/a.pr.d;if(a.q)h+='<p>'+tx('In line: <b>{0}</b>',AVS[a.sec+1].n)+'</p>';if(i>=0)h+='<p>'+tx('Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars',AVS[i].n,fmt(avCost(i)),AVS[i].r)+'</p>'}
  else h='<p>'+tx('The ship is finished!')+'</p>';if(a.sec>4)h+='<p>'+lv(a.sec>11&&a.ab<AVNEED?tx('{0} people have moved aboard of {1}',fmt(floor(a.ab)),fmt(AVNEED)):tx('{0} people have moved aboard',fmt(floor(a.ab))))+'</p>';
  if(a.sec>11){bar=a.ab/AVNEED;h+='<button type="button" class="mbtn go big" data-a="launch"'+(avReady(a)?'':' disabled')+'>'+tx('Launch the ship')+'</button>'}else h+='<button type="button" class="mbtn go big" data-a="yard">'+tx('To the shipyard')+'</button>';if(a.sec)h+='<p>'+tx('Tap a part of the ship to see what it is.')+'</p>'}
 else{if(a.fly){t=tx('On the way to {0}',P.n);bar=a.fly.t/a.fly.d;h='<p>'+lv(tx('Arrives in {0}',mrDur(max(1,a.fly.d-a.fly.t))))+'</p>'}else if(a.n===6){t=AVHOME.n;h='<p>'+(a.fin?tx('Blue seas, green land, and the first lights along the shore.'):AVHOME.d)+'</p><button type="button" class="mbtn go big" data-a="fly">'+tx('Fly on to {0}',avPl(7).n)+'</button>'}
  else{t=tx('In orbit: {0}',P.n);bar=a.pl?a.pl.tot/a.pl.N:0;h=!a.pl?'':a.pl.done?'<p>'+tx('<b>{0}</b> are mounted: {1}',P.form,avX(a.n).bn)+'</p><button type="button" class="mbtn go big" data-a="fly">'+tx('Fly on to {0}',avPl(a.n+1).n)+'</button><button type="button" class="mbtn big" data-a="land">'+tx('Down to {0}',P.n)+'</button>':'<p>'+lv(tx('Order: {0} of {1} {2}',fmt(floor(a.pl.tot)),fmt(a.pl.N),lc(P.form)))+'</p><button type="button" class="mbtn go big" data-a="land">'+tx('Land on {0}',P.n)+'</button>'}
  const c=a.cg.map((k,i)=>k>=1?'<b>'+floor(k)+'</b> '+avEl(i):'').filter(Boolean);h+='<p>'+(c.length?tx('In the hold: {0}',c.join(' · ')):tx('In the hold: nothing yet. Planets fill it'))+'</p>'+AVD.map(dRow).join('');if(a.fin)h+='<button type="button" class="mbtn big" data-a="story">'+tx('Our journey')+'</button>'}
 h='<div class="h"><b>'+t+'</b><button type="button" class="mbtn" data-a="close" aria-label="'+tx('Close the ship view')+'">'+tx('Close')+'</button></div>'+(bar==null?'':'<span class="bar"><i></i></span>')+h;
 if(h!==AV_.html){AV_.html=h;e.setAttribute('aria-label',tx('City ship'));const y=e.scrollTop;e.innerHTML=h;e.scrollTop=y;AV_.live=[...e.querySelectorAll('[data-l]')];AV_.lt=[];AV_.bar=e.querySelector('.bar i');AV_.bw='';/* the running texts first: they count for the height */L.forEach((s,i)=>{AV_.lt[i]=s;if(AV_.live[i])AV_.live[i].textContent=s});const o=e.offsetHeight||200;if(o!==AV_.ph){const mn=UZ<=uzMin()+.01;AV_.ph=o;stage.style.setProperty('--avph',o+'px');if(mn)setUZ(uzMin())}try{const r=stage.getBoundingClientRect(),q=$('phase').getBoundingClientRect();if(q.height)AV_.top=q.bottom-r.top+4}catch(x){}}
 L.forEach((s,i)=>{if(AV_.lt[i]!==s){AV_.lt[i]=s;if(AV_.live[i])AV_.live[i].textContent=s}});if(AV_.bar&&bar!=null){const w=pct(bar)+'%';if(w!==AV_.bw)AV_.bar.style.width=AV_.bw=w}}
$('avp').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||G.modal||AV_.sc)return;initAudio();const k=b.dataset.a,a=avS();if(k==='close')avGo(AV_.from==='planet'&&!a.pl?'mars':AV_.from);else if(k==='back'){AV_.sel=null;avPanel()}else if(k==='yard')avGo('mars');else if(k==='land')avGo('planet');else if(k==='fly'){avFlyOn();avPanel()}else if(k==='launch')avLaunchAsk();else if(k==='story')avJourney();else if(k.startsWith('d:')){avBuyD(k.slice(2));avPanel()}});
/* ---------- the pads: the same look as on Mars, with their own prices ---------- */
function avBox(x,y,s,o){if(!inView(x,y-14,100))return;const ok=o.ok,col=o.col||'#ffd76a';g.fillStyle='rgba(20,14,16,.4)';rr(x-s+3,y-s+4,2*s,2*s,13);g.fill();if(ok){const k=RM?.35:(T*.85+x*.013)%1;g.strokeStyle=rgba(col,(1-k)*.95);g.lineWidth=2.6;rr(x-s-3-k*8,y-s-3-k*8,2*s+6+k*16,2*s+6+k*16,15);g.stroke();glowC(x,y,s*1.9,col,.2)}
 g.fillStyle=ok?'rgba(38,33,28,.97)':'rgba(24,24,30,.95)';rr(x-s,y-s,2*s,2*s,12);g.fill();if(o.k>0){g.save();rr(x-s,y-s,2*s,2*s,12);g.clip();g.fillStyle=rgba(o.kc||C.good,.6);g.fillRect(x-s,y+s-2*s*o.k,2*s,2*s*o.k);g.restore()}
 if(ok&&!o.on){g.setLineDash([8,5]);g.lineDashOffset=RM?0:-T*10}g.strokeStyle=ok?col:'rgba(235,235,245,.42)';g.lineWidth=2.6;rr(x-s,y-s,2*s,2*s,12);g.stroke();g.setLineDash([]);if(o.draw)o.draw();
 ctx.font='800 11px '+FONT;const w1=ctx.measureText(o.n).width;ctx.font='700 9.5px '+FONT;/* a long word in another language: smaller letters instead of a plate over the next pad */const w2=ctx.measureText(o.sub).width,mw=LD?s>30?200:132:1e9,z1=min(1,(mw-16)/w1),z2=min(1,(mw-14)/w2),w=max(56,w1*z1+16,w2*z2+14);const by=y-s-37;g.fillStyle='rgba(18,18,24,.93)';rr(x-w/2,by,w,31,8);g.fill();txt(o.n,x,by+10,11*z1,C.ui,800);txt(o.sub,x,by+22,9.5*z2,o.hi?'#ffcf4a':'#cfd3de',700);if(o.ten!=null){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x-w/2+8,by+28,w-16,1.8);g.fillStyle='#ffb45a';g.fillRect(x-w/2+8,by+28,(w-16)*o.ten,1.8)}}
/* a number with a small picture before it, never wider than the pad */
function avPrice(t,x,y,z,W,col,ic){ctx.font='800 '+z+'px '+FONT;let w=ctx.measureText(t).width+(ic?14:0);if(w>W){z=max(LD?6.5:9,z*W/w);ctx.font='800 '+z+'px '+FONT;w=ctx.measureText(t).width+(ic?14:0)}if(ic)ic(x-w/2+5,y);txt(t,x+(ic?7:0),y+.5,z,col,800)}
const avIngot=c=>(x,y)=>{g.fillStyle=mix(c,'#1a1a22',.35);rr(x-6,y-1,12,5,1);g.fill();g.fillStyle=mix(c,'#ffffff',.3);g.beginPath();g.moveTo(x-4,y-4.4);g.lineTo(x+4.6,y-4.4);g.lineTo(x+6,y-.4);g.lineTo(x-6,y-.4);g.fill()};
function avPadDraw(d,P){const p=avS().pl,l=avPLv(d.id),pd=clamp((p.paid[d.id]||0)/d.cost,0,1),ok=p.bank>=d.cost*(1-pd)&&!d.max,x2=!d.u.costs&&l%10===9,c=ok?'#ffe08a':'#eef0f6';avBox(d.x,d.y,24,{n:d.n,sub:d.max?tx('Finished'):d.u.costs?l<1?tx('Next: a robot'):l<2?tx('Next: faster'):tx('Next: a belt'):x2?tx('Next: twice as much'):tx('Level {0}',l),hi:x2,ok,on:MR_.pad&&MR_.pad.id===d.id,k:pd,ten:d.u.costs?null:l%10/10,draw:()=>{if(x2)txt('2×',d.x,d.y-8.5,17,'#ffcf4a',800);else{const k=ok&&!RM?Math.sin(T*4+d.x)*1.4:0;g.strokeStyle=c;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(d.x-7.5,d.y-5+k);g.lineTo(d.x,d.y-12.5+k);g.lineTo(d.x+7.5,d.y-5+k);g.stroke();g.lineCap='butt'}avPrice(fmt(Math.ceil(d.cost*(1-pd)-1e-6)),d.x,d.y+10,12.5,40,c,avIngot(P.met))}})}
/* the yard's pad on Mars */
function avYardPad(){const a=avS();if(!a)return null;const i=avNext(),o={t:'yard',id:'yard',x:AVYP.x,y:AVYP.y};if(a.ph||a.sec>=12){o.mode='go';o.n=tx('City ship');return o}if(i<0){o.mode='wait';o.n=AVS[a.sec].n;return o}o.mode='pay';o.i=i;o.n=AVS[i].n;o.cost=avCost(i);return o}
function avYardPay(d,dt){const a=avS(),m=mrS();/* he waited here until the next one could be paid at once */if(MR_.used&&d.mode==='pay'&&AV_.yi!==d.i&&avCan())MR_.used=false;if(MR_.used)return;if(d.mode==='go'){if(MR_.dw>.9){MR_.used=true;avGo('ship')}return}if(d.mode!=='pay')return;const x=AVS[d.i];if(m.rare<x.r)return;const pd=m.paid.yard||0,pay=min(d.cost-pd,m.bank,max(1,d.cost*dt*.8));if(pay>0){G.payAt=performance.now();m.bank-=pay;m.paid.yard=pd+pay;MR_.tk=(MR_.tk||0)+dt;if(MR_.tk>.07){MR_.tk=0;sfx('tick',200*(pd+pay)/d.cost)}}
 if((m.paid.yard||0)>=d.cost*(1-1e-9)-.001){m.paid.yard=0;m.rare-=x.r;MR_.used=true;AV_.yi=d.i;if(a.pr)a.q=1;else a.pr={t:0,d:avPrT(d.i)};sfx('mile');buzz(30);mrBurst(d.x,d.y-20);toast(a.q?tx('{0} is next in line',x.n):tx('The yard prints: {0}',x.n),true);toast(x.d);hudT=0;save()}}
{const f=mrPadDraw;mrPadDraw=function(d){if(d.t!=='yard')return f(d);const a=avS(),m=mrS();if(!a)return;const x=d.x,y=d.y,on=MR_.pad&&MR_.pad.id==='yard',pay=d.mode==='pay',pd=pay?clamp((m.paid.yard||0)/d.cost,0,1):0,s=pay?AVS[d.i]:null,ok=pay?m.rare>=s.r&&m.bank>=d.cost*(1-pd):d.mode==='go',c=ok?'#ffe08a':'#ffeede';
 avBox(x,y,33,{n:d.n,sub:pay?tx('Section {0} of 12',d.i+1):d.mode==='go'?(a.ph?avShort(a):avReady(a)?tx('READY TO LEAVE'):tx('people move aboard')):tx('is printed now'),ok,on,hi:ok,k:pay?pd:d.mode==='wait'?a.pr.t/a.pr.d:on&&!MR_.used?clamp(MR_.dw/.9,0,1):0,kc:pay?C.good:'#6fc6ff',draw:()=>{if(pay){mzIcon('port',x,y-15,.72);avPrice(fmt(Math.ceil(d.cost*(1-pd)-1e-6)),x,y+7,13,58,m.bank>=d.cost*(1-pd)?'#ffe08a':'#ffeede',(X,Y)=>mzIcon('steel',X,Y,.86));avPrice(String(s.r),x,y+22,12,56,m.rare>=s.r?'#e2ccff':'#ff9a8a',(X,Y)=>mzIcon('rare',X,Y,.66))}else{mzIcon('port',x,y-6,1.05);avPrice(d.mode==='go'?tx('GO UP'):mzClock(a.pr.d-a.pr.t),x,y+21,12,56,c)}}})}}
function avMarsDraw(E){const a=avS();if(a){const o=avO();if(a.ph)o.part=0;o.gone=!!a.ph;if(inView(AVY.x,AVY.y-60,AVY.r+190))avYard(E,o);if(a.card||G.modal||MR_.tr)return;a.card=1;showModal(tx('The shipyard'),tx('Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.',fmt(floor(mrS().pop))),tx('Show me'),()=>{MR_.go={x:AVYP.x,y:AVYP.y+30,t:0};G.free=false},true)}}
/* ---------- drawing a planet ---------- */
{const f=mrItemDraw;mrItemDraw=function(k,x,y){if(G.av!=='planet'||k==='crate')return f(k,x,y);avItem(g,k,avPl(avS().n),x,y)}}
function avSt(p){const o=AV_.st||(AV_.st={run:{}});o.b=p.b;o.lv=p.lv;o.ore=p.ore;o.melt=p.melt;o.part=p.part;o.done=min(1,p.tot/p.N);o.run.dig=p.b>0;/* a line that keeps up leaves nothing on the pile: the machines run all the same */o.run.smelt=p.b>1&&(p.hop>1||(p.lv.l_ore|0)>0);o.run.press=p.b>2&&(p.mb>.5||o.run.smelt&&(p.lv.l_melt|0)>0);const fl=o.fl||(o.fl={});fl.ore=p.ore>0||o.run.dig;fl.melt=p.melt>0||o.run.smelt;fl.part=p.part>0||o.run.press;o.boost=p.boost>0;o.P=MR_.P;return o}
function avDraw(){if(G.av!=='planet'){avDrawShip();return}const a=avS(),p=a.pl;if(!p){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#05060d';ctx.fillRect(0,0,cssW,cssH);return}const P=avPl(a.n),st=avSt(p),M=MR_.P;
 VX0=cam.x-cssW/2/zoom-20;VX1=cam.x+cssW/2/zoom+20;VY0=cam.y-cssH/2/zoom-60;VY1=cam.y+cssH/2/zoom+60;ctx.setTransform(dpr,0,0,dpr,0,0);/* only when the game starts right here: elsewhere the way down waits for the ground */if(!avpPrep(P,1)&&!MR_.tr){avpPrep(P,24);ctx.fillStyle='#05060d';ctx.fillRect(0,0,cssW,cssH);txt(P.n,cssW/2,cssH/2,26,C.ui,800);return}
 if(VX0<0||VX1>AVW||VY0<0||VY1>AVH){ctx.fillStyle=VY0<0?P.sky[0]:P.ground[1];ctx.fillRect(0,0,cssW,cssH)}
 ctx.save();ctx.translate(cssW/2+shx,cssH/2+shy);ctx.scale(zoom,zoom);ctx.translate(-cam.x,-cam.y);LBL.length=0;LOBS.length=0;avGround(P,st);
 avpFoot(P).forEach((c,i)=>{g.fillStyle=c;g.beginPath();for(const q of AV_.pr)if(inView(q[0],q[1],8)){const x=q[0],y=q[1]+i*2;g.moveTo(x+5*Math.cos(q[2]),y+5*Math.sin(q[2]));g.ellipse(x,y,5,i?1.2:2.6,q[2],0,TAU)}g.fill()});
 const E=[];avBuild(E,P,st);/* first everything that lies flat with its shadows, then rings and pads on top of it */
 mrRing(AVQ.up,42,tx('SHIP'),'#8fd0ff',max(0,MR_.dwell)/.7);if(p.b>=2&&avPLv('l_ore')<3)mrRing(AVQ.hop,30,tx('ORE'),'#ffb35c',0);if(p.b>=3&&avPLv('l_melt')<3)mrRing(AVIN,27,tx('PRESS'),'#ffb35c',0);if(p.b>=4&&avPLv('l_part')<3)mrRing(AVQ.load,32,tx('LOAD'),'#8fe39a',0);if(p.b<4){const s=AVB[p.b];avBox(s.x,s.y,30,{n:s.n,sub:tx('BUILD'),hi:1,ok:true,on:false,k:p.put/AVCR,draw:()=>{mrItemDraw('crate',s.x,s.y-4);txt(p.put+'/'+AVCR,s.x,s.y+18,12.5,'#ffe08a',800)}});E.push([AVCRATE.y,()=>{const n=min(12,p.crate);for(let i=0;i<n;i++)mrItemDraw('crate',AVCRATE.x+(i%4-1.5)*24,AVCRATE.y-floor(i/4)*14)}])}
 for(const d of avPadList())avPadDraw(d,P);const e=p.ev;if(e)E.push([e.y,()=>avEvDraw(e)]);
 /* the astronaut keeps his helmet on */E.push([M.y,()=>{const m=mrS(),s=m.stage;m.stage=min(s,4);try{mrMan()}finally{m.stage=s}}]);E.sort((x,y)=>x[0]-y[0]);for(const q of E)q[1]();
 if(MR_.go){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;circ(MR_.go.x,MR_.go.y,9);g.stroke();g.setLineDash([3,9]);g.beginPath();g.moveTo(M.x,M.y);g.lineTo(MR_.go.x,MR_.go.y);g.stroke();g.setLineDash([])}
 for(const q of MR_.puff){g.globalAlpha=clamp(q.l,0,1)*.7;g.fillStyle=q.c||'#d9d9e0';circ(q.x,q.y,q.d?2+(1-q.l)*6:3);g.fill()}g.globalAlpha=1;avOver(P,st);g.globalAlpha=1;for(const f of MR_.fx){g.globalAlpha=clamp(1.3-f.a,0,1);txt(f.t,f.x,f.y,15,f.c,800,'center',4)}g.globalAlpha=1;
 ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0);avScreen(P,st);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;if(gCache.x!=null&&!MR_.tr)arrow(gCache.x,gCache.y-(avPadList().some(d=>d.x===gCache.x&&d.y===gCache.y)?14:0));if(!MR_.tr)drawPin();else G.pin=null;mrTrans()}
function avEvDraw(e){if(!inView(e.x,e.y-30,90))return;const k=RM?.5:.5+.5*Math.sin(T*3),x=e.x,y=e.y;if(e.k==='vein'){glowC(x,y,70,'#ffd23f',.35+.3*k);for(let i=0;i<9;i++){const a=i*2.4,d=8+i*4.4,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.55;g.fillStyle='#8a5a12';g.beginPath();g.moveTo(X-7,Y+3);g.lineTo(X-1,Y-9-i%3*3);g.lineTo(X+7,Y+3);g.fill();g.fillStyle='#ffd23f';g.beginPath();g.moveTo(X-6,Y+2);g.lineTo(X-1,Y-9-i%3*3);g.lineTo(X+1,Y+2);g.fill()}}
 else if(e.k==='comet'){glowC(x,y-6,64,'#9fdcff',.4+.25*k);g.fillStyle='rgba(20,20,30,.45)';g.beginPath();g.ellipse(x,y+6,40,15,0,0,TAU);g.fill();g.fillStyle='#46677c';g.beginPath();g.ellipse(x,y-7,21,18,0,0,TAU);g.fill();g.fillStyle='#a9dcf2';g.beginPath();g.ellipse(x-4,y-11,15,12,-.3,0,TAU);g.fill();g.fillStyle='#fff';circ(x-9,y-16,3.4);g.fill()}
 else{mrRing({x,y},40,'',"#c9a2ff",0);mrSh(x,y-6,22,60,.5);const h=RM?0:Math.sin(T*2)*2;g.fillStyle='#6b4fa0';g.beginPath();g.ellipse(x,y-26+h,36,13,0,0,TAU);g.fill();g.fillStyle='#b79be8';g.beginPath();g.ellipse(x-3,y-30+h,33,10,0,0,TAU);g.fill();g.fillStyle='#8fe0ff';g.beginPath();g.ellipse(x,y-37+h,16,14,0,PI,TAU);g.fill();for(let i=-2;i<3;i++){g.fillStyle='#ffe59a';circ(x+i*13,y-25+h+(2-Math.abs(i))*2.4,2.6);g.fill()}}
 txt(e.k==='vein'?tx('RICH VEIN'):e.k==='comet'?tx('COMET METAL'):tx('TRADER'),x,y+(e.k==='trader'?54:30),10.5,'#fff',800,'center',3)}
