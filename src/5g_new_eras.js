/* ======================= 5g_new_eras – Phase 6 (2060 → 2100): four eras after cold electrolysis =======================

   DESIGN
   The 2050 works (cold electrolysis → plate wagons → induction furnace → ladles → caster → rolling) keeps running untouched.
   Each new era adds a line or an outlet BESIDE it, grounded in real research directions, until the iron comes from space:

   era 11 · 2060 · STRIP CASTING (builds 'strip', 'eroll')
     Near-net-shape belt casting: plates from the tank house's stacker are melted in an induction tundish and cast between two
     water-cooled steel belts into a thin strip; in-line stands roll it endlessly to gauge, laminar cooling, down-coilers.
     Liquid steel to coil in minutes (real belt casters are ~8–10× smaller and cast far faster; endless cast–roll lines go
     from liquid steel to coil in ~4.5 min). The line's plate robot takes plates straight off the cathodes (S.p5.cath) BEFORE
     the harvest robots fill the stacker for the plate wagons (neUpd runs before updRJ), so the tank house is the shared supply. Product: steel coil 'scoil' (PR, price 34/t,
     ×1.3 with endless rolling, +5 %/level Thinner gauge). Rate = min(belt caster, induction tundish, down-coilers, plates).
   era 12 · 2070 · MAGLEV FREIGHT (build 'mag')
     Magnetic-levitation cargo pods in a low-pressure tube (real: hyperloop/maglev port-cargo concepts, ~2,800 containers/day).
     A new outlet SELLM.mag = ship price ×1.2 (Pod speed +5 %, Tube vacuum +4 % per level). feedTo() returns 'mag', so the
     sales truck at SALE (bil1) and every line product sell at the maglev price. Pods streak east through a glass tube over the sea.
   era 13 · 2085 · MOON BASE (builds 'lpad' spaceport, 'moon')
     Molten regolith electrolysis (real: 2024–25 demos melting regolith simulant and electrolysing it; iron and silicon collect
     at the cathode, oxygen at the anode). Regolith excavators → reactors (solar power) → cargo landers → the spaceport.
     Product: space-grade steel 'lsteel' (120/t) + oxygen sold as propellant in lunar orbit. Rate = min(solar/reactors,
     excavators × 0.2 t Fe per t regolith, landers × launch cadence).
   era 14 · 2100 · ASTEROID REFINERY (builds 'ast', 'smir')
     An iron-nickel asteroid cut by lasers, metal separated by magnets, melted by induction, solar powered (real concepts).
     Product: asteroid nickel steel 'feni' (160/t). Rate = min(lasers, magnetic separators, induction melters (+50 % with the
     solar mirror array), return tugs × launch cadence). The solar mirror array is the last build: the ending plays after it.

   MAP / WORLD
   · Earth band: y 1560–2400 under the whole works (x −744 … the sea at 3560) opens for walking once strip casting is the next
     build (bandOn, P6_PH): one row of tall plots y 1572–2376: STRIP CASTING (−728…1044), SPACEPORT (1060…1780), LUNAR OPS
     (1796…2290), ASTEROID OPS (2306…2900), MAGLEV TERMINAL (2916…3520). The Moon base and the asteroid refinery are built and
     upgraded from their control plots on Earth (pads there; hologram tables show the plants). blockedPt: the band is walkable,
     nothing below y 2374 (WHMAX−26) ever is. The L-shaped edge of the Phase 5 column is dropped once the band is open.
   · Earth's edge y 2376–2400: a glazed railing; the coil track (era 11) / maglev feeder tube (era 12+) runs along it, past the
     sea to the east edge; the export tube leaves the terminal at y 2170 over the sea.
   · Space area: y 2440–WHS (3400) across the whole width, below Earth's edge, drawn as a separate vista (atmosphere glow at the
     edge, a starfield): WH grows to WHS once the spaceport stands (spaceOn), so the camera can look there; it is never walkable
     (outside the walkable rows, clearly empty space – no invisible walls). Left: the lunar surface with Earth rising over the
     horizon and the Moon base (habitat, regolith reactors glowing through glass, solar fields, excavators, landing pad).
     Right: the Fe-Ni asteroid with laser cutter drones, the refinery (magnetic separator ring, induction module, solar wings,
     the solar mirror array). Shuttles, landers and tugs fly dashed transfer arcs between the spaceport and both plants.
   · Camera limits (WXL…WW, 0…WH), the MAP schematic (new nodes strip / moon / ast, maglev in the sale node) and the player
     pin keep working: the pin only follows the player, who stays on Earth.

   Shared-file hooks: 1_core (data: ZONES, ERA, BUILDS, UP, UPROW, PR, SELLM.mag, era(), S.ne, bandOn/spaceOn, upSub→neSub),
   3_sim (setWorldH, blockedPt, collide, rebuildSolids→neSolids, feedTo, status→neStatus, urgentIds→neUrgent, onBuild→neOnBuild),
   4_game (update→neUpd, endDone at the last era, END camera path/texts, p5Run), 5_draw (neDrawUnder/neDraw/neGlow/neDrawOver,
   drawFeeder guard), 5b_info (texts, neHit), 6_main (toEra 11–14, test hook).
   Functions here that the shared files call during start-up are guarded by NE_ON (set at the end of this file). */
var NE_ON=0;
/* English texts (the Norwegian source texts are the keys, as everywhere in the game) */
Object.assign(EN,{
 'BÅNDSTØPING':'STRIP CASTING','ROMHAVN':'SPACEPORT','MÅNEDRIFT':'LUNAR OPS','ASTEROIDEDRIFT':'ASTEROID OPS','MAGLEV-TERMINAL':'MAGLEV TERMINAL','MÅNEBASE':'MOON BASE','ASTEROIDERAFFINERI':'ASTEROID REFINERY','MAGLEV':'MAGLEV',
 'Båndstøping':'Strip casting','Maglev-frakt':'Maglev freight','Månebase':'Moon base','Asteroideraffineri':'Asteroid refinery',
 'Båndstøpeanlegg':'Strip caster','Endeløs valsing':'Endless rolling','Endeløs valselinje':'Endless rolling line','Maglev':'Maglev','Maglev-terminal':'Maglev terminal','Romhavn':'Spaceport','Solspeil':'Solar mirrors','Solspeilfelt':'Solar mirror array',
 'fase§Båndstøping':'Strip casting','fase§Endeløs valsing':'Endless rolling','fase§Asteroideraffineri':'Asteroids','fase§Solspeil':'Solar mirrors',
 'Jernplater smeltes i en induksjonsfordeler og støpes mellom to kjølte stålbånd til et tynt bånd – rett til kveil på minutter.':'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.',
 'Valseverk i linja valser båndet endeløst ned til ferdig tykkelse. Tynnere kveiler gir bedre pris.':'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.',
 'Magnetsvevende godskapsler i et lavtrykksrør tar over eksporten. Alt som selges får maglev-pris.':'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.',
 'En oppskytningsrampe for gjenbrukbare romferger. Herfra bygges og forsynes månebasen.':'A launch pad for reusable shuttles. The Moon base is built and supplied from here.',
 'På Månen smeltes regolitt og splittes med strøm: jern samles ved katoden, oksygen ved anoden. Jernet blir romstål.':'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.',
 'En jern-nikkel-asteroide skjæres med lasere, metallet skilles ut med magneter og smeltes med induksjon – drevet av solkraft.':'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.',
 'Et enormt speilfelt samler sollys til raffineriet: induksjonssmelterne får 50 % mer kraft. Verket er komplett.':'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.',
 'Stålkveil':'Steel coil','Romstål':'Space-grade steel','Nikkelstål fra asteroide':'Asteroid nickel steel',
 'Båndfart':'Belt speed','Induksjonsfordeler':'Induction tundish','Ekstra haspel':'Extra down-coiler','Tynnere bånd':'Thinner gauge','Kapselfart':'Pod speed','Rørvakuum':'Tube vacuum','Oppskytningstakt':'Launch cadence',
 'Solcellefelt':'Solar arrays','Regolittgravere':'Regolith excavators','Flere reaktorer':'More reactors','Lastelandere':'Cargo landers','Skjærelasere':'Cutting lasers','Magnetseparatorer':'Magnetic separators','Induksjonssmelter':'Induction melters','Returslepere':'Return tugs',
 'Venter på plater fra karhallen':'Waiting for plates from the tank house','Flaskehals: båndstøperen':'Bottleneck: belt caster','Flaskehals: induksjonsfordeleren':'Bottleneck: induction tundish','Flaskehals: haspler':'Bottleneck: down-coilers',
 '{0} t/min stålkveil · {1} m/min':'{0} t/min steel coil · {1} m/min','Flaskehals: solkraft':'Bottleneck: solar power','Flaskehals: regolittgravere':'Bottleneck: regolith excavators','Flaskehals: lastelandere':'Bottleneck: cargo landers',
 '{0} t/min romstål · {1} reaktorer':'{0} t/min space steel · {1} reactors','Flaskehals: skjærelasere':'Bottleneck: cutting lasers','Flaskehals: magnetseparatorer':'Bottleneck: magnetic separators','Flaskehals: induksjonssmelter':'Bottleneck: induction melters','Flaskehals: returslepere':'Bottleneck: return tugs',
 '{0} t/min nikkelstål':'{0} t/min nickel steel','{0} ferder/min':'{0} flights/min','Klar – venter på månebasen':'Ready – waiting for the Moon base','Maglev-pris: lastebil ×{0}':'Maglev price: truck ×{0}',
 'haspler':'coilers','reaktorer':'reactors','+{0} % frakt':'+{0}% freight','Plater {0}/{1} t':'Plates {0}/{1} t','{0} valseverk':'{0} rolling stands','{0} valseverk – endeløs valsing kommer':'{0} rolling stands – endless rolling is next',
 'bil · tog · kai · maglev':'truck · train · quay · maglev',
 '220 år med stål – fra Bessemer til asteroidene':'220 years of steel – from Bessemer to the asteroids',
 'Alle ovnene du bygde står fortsatt – fra Bessemer-konverteren i 1880 til induksjonsovnen i 2050. Nå kommer jernet fra Månen og asteroidene.':'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.',
 'Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.':'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.',
 'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.':'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.',
 'Den nye linja står i et nytt område under verket. Trykk for å lukke.':'The new line stands in a new area below the works. Tap to close.',
 'Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.':'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.',
 'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.':'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.',
 'Lastebilen kjører nå varene til terminalen. Trykk for å lukke.':'The sales truck now takes the goods to the terminal. Tap to close.',
 'På Månen graves regolitt opp og smeltes. Strøm splitter den smeltede steinen: jern og silisium samles ved katoden, oksygen stiger opp ved anoden.':'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.',
 'Jernet blir romstål for byggeplasser i bane, oksygenet blir rakettdrivstoff. Lastelandere frakter stålet til romhavna.':'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.',
 'Basen styres fra kontrollrommet for månedrift. Trykk for å lukke.':'The base is run from the lunar operations room. Tap to close.',
 'En asteroide av jern og nikkel skjæres opp med lasere. Magneter skiller metallet fra steinen, og induksjonssmeltere gjør det om til nikkelstål.':'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.',
 'Alt drives av solkraft. Returslepere frakter metallet hjem. Bygg solspeilfeltet for å fullføre verket.':'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.',
 'Raffineriet styres fra kontrollrommet for asteroidedrift. Trykk for å lukke.':'The refinery is run from the asteroid operations room. Tap to close.'});
/* ---------- geometry (world units) ---------- */
const NEG={y0:1572,y1:2376,edge:2388,sy0:2440,
 L:{y:2160,mag0:-706,mag1:-626,mel:{x:-562,r:40},tun0:-514,tun1:-474,cas0:-462,cas1:-150,st0:-104,st1:300,cool0:330,cool1:650,coil0:700,cdx:50,chute:946},
 pad:{x:1420,y:2150,r:150},tower:{x:1588,y:2004,w:34,h:120},
 holoM:{x:2043,y:2150,r:92},holoA:{x:2603,y:2150,r:92},ctl:{x0:430,y0:1640,x1:770,y1:1780},
 hall:{x0:2952,y0:2032,x1:3488,y1:2296},etube:2170,
 /* space: the lunar vista (left) and the asteroid (right) */
 moon:{x0:-1620,x1:1560,hx:-30,hy:2790,earth:{x:-520,y:2700,r:130},lpad:{x:930,y:3040},hab:{x:60,y:2960},reac:{x0:-430,y:3110,dx:120},sol:{x0:-1520,y0:2940},pit:{x:-1080,y:3260}},
 ast:{x:3000,y:2930,r:250,st:{x:2240,y:2900},mir:{x:2060,y:2620}}};
const neHz=x=>NEG.moon.hy+Math.pow((x-NEG.moon.hx)/1600,2)*130;/* the lunar horizon */
const neLmb=x=>{const M=NEG.moon;return x>M.x1-420?Math.pow((x-M.x1+420)/420,2.4)*(WHS-M.hy+120):0};/* the right end of the surface curves down (the Moon's limb) */
/* ---------- rates (t per game second) ---------- */
const neCad=()=>1+.1*lv('lcad');
const neRates={
 belt:l=>6*(1+.12*(l==null?lv('bspd'):l))*(B_('eroll')?1.2:1),tund:l=>6.5*(1+.12*(l==null?lv('tund'):l)),coil:l=>8*(1+.5*(l==null?lv('coiler'):l)),
 strip:()=>min(neRates.belt(),neRates.tund(),neRates.coil()),
 dig:l=>15*(1+.12*(l==null?lv('mexc'):l)),reac:(l,c)=>(2+(c==null?lv('mcell'):c))*.9*(1+.1*(l==null?lv('mpow'):l)),land:l=>3*(1+.2*(l==null?lv('mland'):l))*neCad(),
 cut:l=>5*(1+.12*(l==null?lv('alas'):l)),sep:l=>6*(1+.1*(l==null?lv('amag'):l)),ind:l=>4.5*(1+.15*(l==null?lv('aind'):l))*(B_('smir')?1.5:1),tug:l=>5*(1+.25*(l==null?lv('atug'):l))*neCad()};
const FE_REG=.2,O2_FE=2.5,COIL_T=25,LAND_T=40,TUG_T=60,MAGCAP=160,REGCAP=600,FECAP=300,METCAP=500;
const neCoilP=()=>PR.scoil.p*(B_('eroll')?1.3:1)*(1+.05*lv('gauge'));
const neP=k=>k==='scoil'?neCoilP():PR[k].p;
/* the best export outlet: maglev from era 12, before that the sales truck's feeder price (ship / train) */
const neOut=()=>B_('mag')?'mag':feedTo()||'dock';
const neVal=(k,t)=>t*neP(k)*p3K()*SELLM[neOut()]()*gm();
/* ---------- state ---------- */
const NE={strip:{r:0,lim:'',L:{belt:0,tund:0,coil:0,plates:0},heat:0,pos:0,coils:[]},
 moon:{r:0,lim:'',L:{pow:0,exc:0,land:0},heat:0,dig:0},ast:{r:0,lim:'',L:{las:0,mag:0,ind:0,tug:0},heat:0},
 flights:[],pods:[],port:{t:9,ev:null,ivT:0},magLoad:0};
VEH.mag={load:0,off:0,drive:0,cap:30};
function neSell(k,t,src,x,y){const pr=neVal(k,t);S.money+=pr;earn(pr);S.st.sold++;S.st.soldK[k]=(S.st.soldK[k]||0)+1;S.st.prod[k]=(S.st.prod[k]||0)+1;
 rec('f:'+src+'>salg',t);rec('v:'+src,pr);rec('v:salg',pr);
 /* contracts (4c) see these sales too: coils, space steel and nickel steel can be offered, and count towards a running contract */
 if(typeof ctSold==='function')ctSold({k,t},{sell:neOut()});if(x!=null){const[sx,sy]=ws(x,y);if(sx>-40&&sx<cssW+40&&sy>-40&&sy<cssH+40){ftext('+'+kr(pr),x,y,C.uidim);bumpMoney()}}return pr}
/* L-smoothing of "what holds the line back" (like the plasma reactor's) */
const neLimSet=(o,lim,dt)=>{const a=min(1,dt*.25);for(const k in o.L)o.L[k]+=((k===lim?1:0)-o.L[k])*a;let b='',bv=.5;for(const k in o.L)if(o.L[k]>bv){bv=o.L[k];b=k}o.lim=b};
const neArgMin=o=>{let b=null,bv=1e99;for(const k in o)if(o[k]<bv){bv=o[k];b=k}return b};
/* ---------- simulation (called from update() before updRJ) ---------- */
function neUpd(dt){if(!NE_ON||!(dt>0))return;const N=S.ne;
 /* era 11+: the strip line's plate robot takes plates straight off the cathodes in the tank house (before the harvest robots fill
    the stacker for the plate wagons) into its magazine; the line casts and coils */
 const SL=NE.strip;if(B_('strip')){
  const cap=neRates.strip(),want=cap*dt,r=max(0,min(want,N.mag));N.mag-=r;N.cacc+=r;SL.r=r/dt;if(r>0){rec('o:strip',r);rec('strip',r);S.st.steelT=(S.st.steelT||0)+r}
  const c={belt:neRates.belt(),tund:neRates.tund(),coil:neRates.coil()};neLimSet(SL,r>=want*.98?neArgMin(c):'plates',dt);
  SL.heat=lerp(SL.heat,r>0?1:.25,min(1,dt*.6));SL.pos+=SL.r*dt;
  while(N.cacc>=COIL_T){N.cacc-=COIL_T;neSell('scoil',COIL_T,'strip',NEG.L.chute,NEG.L.y-60);if(SL.coils.length<40)SL.coils.push({t:0,x:NEG.L.coil0+NEG.L.cdx*floor(Math.random()*(1+lv('coiler'))),y:NEG.L.y})}}
 else{SL.r=0;SL.heat=0;SL.coils.length=0}
 /* era 13+: the Moon base – excavators dig regolith, the reactors (solar power) melt and split it, landers fly the iron out */
 const M=NE.moon;if(B_('moon')){const dig=min(neRates.dig()*dt,max(0,REGCAP-N.reg));N.reg+=dig;M.dig=dig/dt;
  const want=neRates.reac()*dt,fl=N.reg*FE_REG,room=max(0,FECAP-N.fe),m=max(0,min(want,fl,room));N.reg-=m/FE_REG;N.fe+=m;M.r=m/dt;
  if(m>0){rec('o:moon',m);rec('moon',m);const pr=m*O2_FE*6*BASEP()*gm();S.money+=pr;earn(pr);rec('v:moon',pr);rec('v:salg',pr)}
  neLimSet(M,m>=want*.98?'pow':fl<=room?'exc':'land',dt);M.heat=lerp(M.heat,m>0?1:.3,min(1,dt*.5));
  const d=min(N.fe,neRates.land()*dt);N.fe-=d;N.lacc+=d;while(N.lacc>=LAND_T){N.lacc-=LAND_T;const pr=neSell('lsteel',LAND_T,'moon');neFly('moon',pr)}}
 else{M.r=0;M.heat=0;if(!B_('lpad')){NE.flights.length=0;NE.port.ev=null}}
 /* era 14: the asteroid refinery – lasers cut, magnets separate, induction melts; tugs bring the metal home */
 const A=NE.ast;if(B_('ast')){const c={las:neRates.cut(),mag:neRates.sep(),ind:neRates.ind()},core=min(c.las,c.mag,c.ind),room=max(0,METCAP-N.met),m=max(0,min(core*dt,room));
  N.met+=m;A.r=m/dt;if(m>0){rec('o:ast',m);rec('ast',m)}neLimSet(A,room<core*dt*.98?'tug':neArgMin(c),dt);A.heat=lerp(A.heat,m>0?1:.3,min(1,dt*.5));
  const d=min(N.met,neRates.tug()*dt);N.met-=d;N.tacc+=d;while(N.tacc>=TUG_T){N.tacc-=TUG_T;const pr=neSell('feni',TUG_T,'ast');neFly('ast',pr)}}
 else{A.r=0;A.heat=0}
 /* era 12+: the maglev terminal – the feeder truck's loads fill pods (VEH.mag); a full pod leaves through the export tube */
 if(!B_('mag'))NE.pods.length=0;else{updVeh(VEH.mag,dt,2600);if(VEH.mag.drive>0&&VEH.mag.drive<=dt*1.5)nePod(0)}
 /* the spaceport: outbound supply launches now and then (crew, spare parts, anodes); inbound landers/tugs come from neFly */
 const Pt=NE.port;if(B_('lpad')){Pt.t-=dt;if(Pt.t<=0&&!Pt.ev){Pt.ev={k:'up',t:0};Pt.t=(B_('moon')?14:30)/neCad()}if(Pt.ev){Pt.ev.t+=dt;if(Pt.ev.t>4.2)Pt.ev=null}}
 /* the pictures move on */
 for(let i=SL.coils.length-1;i>=0;i--){const c=SL.coils[i];c.t+=dt;const p=nePath(c);if(p.done){SL.coils.splice(i,1);if(B_('mag'))nePod(1)}}
 for(let i=NE.flights.length-1;i>=0;i--){const f=NE.flights[i];f.t+=dt;if(f.t>=f.d){NE.flights.splice(i,1);if(f.pr){const P0=NEG.pad;const[sx,sy]=ws(P0.x,P0.y);if(sx>-40&&sx<cssW+40&&sy>-40&&sy<cssH+40)ftext('+'+kr(f.pr),P0.x,P0.y-90,C.uidim)}if(!Pt.ev)Pt.ev={k:'down',t:0}}}
 for(let i=NE.pods.length-1;i>=0;i--){const p=NE.pods[i];p.x+=p.v*dt;if(p.x>WW+200)NE.pods.splice(i,1)}}
/* called from updEW right after the plates grow: the strip line's plate robot takes its share first */
function neFeed(dt){if(!NE_ON||!B_('strip'))return;const N=S.ne,f=min(S.p5.cath,40*dt,max(0,MAGCAP-N.mag));if(f>0){S.p5.cath-=f;N.mag+=f;rec('f:ew>strip',f)}}
/* a coil's way: coiler → chute → (rail car / feeder tube) along Earth's edge → the sea (era 11) or the terminal (era 12+) */
function nePath(c){const L=NEG.L,ch=L.chute,e=NEG.edge,t=c.t,mg=B_('mag');
 if(t<.8){const k=ease(t/.8);return{x:lerp(c.x,ch,k),y:L.y}}if(t<1.6){const k=ease((t-.8)/.8);return{x:ch,y:lerp(L.y,e,k)}}
 const v=mg?1100:320,x=ch+(t-1.6)*v,end=mg?NEG.hall.x0+30:WW+120;return{x:min(x,end),y:e,done:x>=end,tube:mg}}
function nePod(k){if(NE.pods.length<24)NE.pods.push({x:NEG.hall.x1-40,v:900+60*lv('magp'),k})}
function neFly(src,pr){rec('flights',1);if(NE.flights.length<10)NE.flights.push({src,t:0,d:6.5,pr})}
/* ---------- status, urgent upgrades, upgrade subtitles ---------- */
const NEUP={strip:{belt:['bspd'],tund:['tund'],coil:['coiler']},moon:{pow:['mpow','mcell'],exc:['mexc'],land:['mland']},ast:{las:['alas'],mag:['amag'],ind:['aind'],tug:['atug']}};
const neMaxed=ids=>ids.every(id=>lv(id)>=UPm[id].max);
function neStatus(id){if(!NE_ON)return{lv:0,t:''};
 switch(id){
 case'strip':{const o=NE.strip;if(o.lim==='plates')return{lv:1,t:t_('Venter på plater fra karhallen')};const ids=NEUP.strip[o.lim];
  if(ids&&!neMaxed(ids))return{lv:2,t:t_({belt:'Flaskehals: båndstøperen',tund:'Flaskehals: induksjonsfordeleren',coil:'Flaskehals: haspler'}[o.lim])};
  return{lv:0,t:t_('{0} t/min stålkveil · {1} m/min',tf(rate('strip')),Math.round(6+o.r*1.6))}}
 case'moon':{const o=NE.moon,ids=NEUP.moon[o.lim];if(ids&&!neMaxed(ids))return{lv:2,t:t_({pow:'Flaskehals: solkraft',exc:'Flaskehals: regolittgravere',land:'Flaskehals: lastelandere'}[o.lim])};
  return{lv:0,t:t_('{0} t/min romstål · {1} reaktorer',tf(rate('moon')),2+lv('mcell'))}}
 case'ast':{const o=NE.ast,ids=NEUP.ast[o.lim];if(ids&&!neMaxed(ids))return{lv:2,t:t_({las:'Flaskehals: skjærelasere',mag:'Flaskehals: magnetseparatorer',ind:'Flaskehals: induksjonssmelter',tug:'Flaskehals: returslepere'}[o.lim])};
  return{lv:0,t:t_('{0} t/min nikkelstål',tf(rate('ast')))}}
 case'port':return B_('moon')?{lv:0,t:t_('{0} ferder/min',tf(rate('flights')))}:{lv:1,t:t_('Klar – venter på månebasen')};
 case'mag':return{lv:0,t:t_('Maglev-pris: lastebil ×{0}',dsep(RELP('mag').toFixed(2)))}}
 return{lv:0,t:''}}
function neUrgent(st){if(!NE_ON)return[];const o=NE[st];if(!o||!NEUP[st])return[];const ids=NEUP[st][o.lim];return ids&&!neMaxed(ids)?ids:[]}
function neSub(u){if(!NE_ON||!UPROW[u.st]||!ZN[u.st]||!ZN[u.st].ne)return null;const l=lv(u.id),nx=l+1,tm=v=>tf(v*60),ar=(a,b,un)=>a+' → '+b+(un?' '+un:''),R=neRates,pm=t_('t/min');
 switch(u.id){case'bspd':return ar(tm(R.belt()),tm(R.belt(nx)),pm);case'tund':return ar(tm(R.tund()),tm(R.tund(nx)),pm);case'coiler':return ar(1+l,2+l,t_('haspler'));
  case'gauge':case'magp':return t_('+{0} % pris',5);case'vac':return t_('+{0} % pris',4);case'lcad':return t_('+{0} % frakt',10);
  case'mpow':return ar(tm(R.reac()),tm(R.reac(nx)),pm);case'mexc':return ar(tm(R.dig()*FE_REG),tm(R.dig(nx)*FE_REG),pm);case'mcell':return ar(2+l,3+l,t_('reaktorer'));case'mland':return ar(tm(R.land()),tm(R.land(nx)),pm);
  case'alas':return ar(tm(R.cut()),tm(R.cut(nx)),pm);case'amag':return ar(tm(R.sep()),tm(R.sep(nx)),pm);case'aind':return ar(tm(R.ind()),tm(R.ind(nx)),pm);case'atug':return ar(tm(R.tug()),tm(R.tug(nx)),pm)}
 return null}
/* ---------- solids (the player walks round the machines; the space area is never walked) ---------- */
function neSolids(){if(!NE_ON)return[];const o=[],L=NEG.L;
 if(B_('strip')){const c=NEG.ctl;o.push({x:L.mag0-6,y:L.y-56,w:L.coil0+NEG.L.cdx*3+30-(L.mag0-6),h:112},{x:c.x0,y:c.y0,w:c.x1-c.x0,h:c.y1-c.y0})}
 if(B_('lpad')){const p=NEG.pad,t=NEG.tower;o.push({x:p.x,y:p.y,r:p.r+8},{x:t.x,y:t.y,w:t.w,h:t.h})}
 for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]])if(B_(id))o.push({x:h.x,y:h.y,r:h.r+8},{x:h.x-h.r-74,y:h.y-34,w:44,h:68},{x:h.x+h.r+30,y:h.y-34,w:44,h:68});
 if(B_('mag')){const h=NEG.hall;o.push({x:h.x0,y:h.y0,w:h.x1-h.x0,h:h.y1-h.y0},{x:h.x1,y:NEG.etube-20,w:QX-h.x1,h:40})}
 return o}
/* ---------- a build: the era card for the new eras, the world grows ---------- */
function neOnBuild(b){if(!NE_ON)return;if(['strip','mag','moon','ast'].indexOf(b.id)>=0){const E=E_();toast(E.yr+' · '+t_(E.n)+'!',true);eraCard();G.chFx=2;sfx('mile')}
 if(b.id==='lpad'){NE.port.t=3}if(b.id==='strip')S.ne.mag=max(S.ne.mag,40)}
/* ---------- era cards, carried upgrade levels, map nodes ---------- */
Object.assign(ECARD,{
 11:['Båndstøping','Jernplatene fra karhallen smeltes i en induksjonsfordeler og støpes mellom to vannkjølte stålbånd til et bånd bare noen millimeter tykt – rett fra flytende stål til kveil på få minutter.',
  'Støperen er mye mindre enn et vanlig strengstøpeanlegg og støper langt raskere. Stålkveiler gir bedre pris enn armering. Linja tar plater før platevognene, så kjøp flere elektrolysekar.','Den nye linja står i et nytt område under verket. Trykk for å lukke.'],
 12:['Maglev-frakt','Godskapsler svever på magneter gjennom et rør med lavt trykk – nesten uten luftmotstand. Tusenvis av containere i døgnet, uten skinner som slites.',
  'All eksport går nå med maglev og får bedre pris enn skipet. Kapselfart og rørvakuum gir enda mer.','Lastebilen kjører nå varene til terminalen. Trykk for å lukke.'],
 13:['Månebase','På Månen graves regolitt opp og smeltes. Strøm splitter den smeltede steinen: jern og silisium samles ved katoden, oksygen stiger opp ved anoden.',
  'Jernet blir romstål for byggeplasser i bane, oksygenet blir rakettdrivstoff. Lastelandere frakter stålet til romhavna.','Basen styres fra kontrollrommet for månedrift. Trykk for å lukke.'],
 14:['Asteroideraffineri','En asteroide av jern og nikkel skjæres opp med lasere. Magneter skiller metallet fra steinen, og induksjonssmeltere gjør det om til nikkelstål.',
  'Alt drives av solkraft. Returslepere frakter metallet hjem. Bygg solspeilfeltet for å fullføre verket.','Raffineriet styres fra kontrollrommet for asteroidedrift. Trykk for å lukke.']});
Object.assign(CARRY,{11:[[['bspd','tund'],['ewcur']]],12:[[['magp'],['kaip']]],13:[[['mpow','mexc'],['bspd','tund']]],14:[[['alas','amag'],['mpow','mexc']]]});
Object.assign(MN,{strip:{x:575,y:420,n:'Båndstøping'},moon:{x:830,y:55,n:'Månebase'},ast:{x:960,y:55,n:'Asteroideraffineri'}});
MEDG.push(['ew','strip','plate'],['strip','salg','scoil'],['moon','salg','lsteel'],['ast','salg','feni']);
Object.assign(PCOL,{scoil:'#8fe3ff',lsteel:'#e6ecff',feni:'#ffc98a'});Object.assign(PNAME,{scoil:'Stålkveil',lsteel:'Romstål',feni:'Nikkelstål fra asteroide'});

/* ======================= drawing: hyper-modern – bright white / teal, glass modules, light strips, holograms, no dust ======================= */
const NC_={teal:'#3fe0d0',tealD:'#1b9e94',white:'#f4f8fb',shell:'#e3eaef',steel:'#9aa7b2',dark:'#26303a',glass:'rgba(214,244,250,.42)',floor:'#c2ccd3'};
let NE_PAT=null,NE_STARS=null,NE_MOONC=null,NE_ASTC=null;
/* the band floor is the same light tile as the works above it (5e FK.tiles: 48 px tiles on the 24 px offset, an LED line every
   sixth tile), as one 288 px pattern anchored at the world origin, so the seams line up across the old floor's edge */
function nePat(){if(NE_PAT)return NE_PAT;const c=document.createElement('canvas');c.width=c.height=288;const q=c.getContext('2d');if(!q)return NC_.floor;
 if(typeof FK!=='undefined')FK.tiles(q,0,0,288,288);else{q.fillStyle=NC_.floor;q.fillRect(0,0,288,288)}
 NE_PAT=ctx.createPattern(c,'repeat')||NC_.floor;return NE_PAT}
function neStars(){if(NE_STARS)return NE_STARS;const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');NE_STARS=c;if(!q)return c;const r=seeded(97);
 for(let i=0;i<150;i++){const x=r()*512,y=r()*512,s=r(),a=.35+.65*r();q.fillStyle=s>.93?`rgba(255,226,180,${a})`:s>.8?`rgba(170,205,255,${a})`:`rgba(255,255,255,${a})`;q.beginPath();q.arc(x,y,.5+1.3*s*s,0,TAU);q.fill();
  if(s>.97){q.strokeStyle=`rgba(255,255,255,${a*.5})`;q.lineWidth=.8;q.beginPath();q.moveTo(x-6,y);q.lineTo(x+6,y);q.moveTo(x,y-6);q.lineTo(x,y+6);q.stroke()}}return c}
/* the lunar vista, baked once at half scale: the surface with its craters and Earth rising over the horizon */
const MV_K=.5;
function neMoonC(){if(NE_MOONC)return NE_MOONC;const M=NEG.moon,W=Math.ceil((M.x1-M.x0)*MV_K),H=Math.ceil((WHS-NEG.sy0)*MV_K),c=document.createElement('canvas');c.width=W;c.height=H;NE_MOONC=c;const q=c.getContext('2d');if(!q)return c;
 q.setTransform(MV_K,0,0,MV_K,-M.x0*MV_K,-NEG.sy0*MV_K);const r=seeded(53);
 /* Earth: ocean, generic cloud bands and land shapes, the night side, a thin blue atmosphere */
 {const E=M.earth,gr=q.createRadialGradient(E.x-40,E.y-50,10,E.x,E.y,E.r);gr.addColorStop(0,'#5fb4ff');gr.addColorStop(.7,'#2368c4');gr.addColorStop(1,'#123a7a');
  const at=q.createRadialGradient(E.x,E.y,E.r*.9,E.x,E.y,E.r*1.35);at.addColorStop(0,'rgba(120,200,255,.55)');at.addColorStop(1,'rgba(120,200,255,0)');q.fillStyle=at;q.beginPath();q.arc(E.x,E.y,E.r*1.35,0,TAU);q.fill();
  q.save();q.beginPath();q.arc(E.x,E.y,E.r,0,TAU);q.clip();q.fillStyle=gr;q.fillRect(E.x-E.r,E.y-E.r,E.r*2,E.r*2);
  for(let i=0;i<7;i++){const a=r()*TAU,d=r()*E.r*.7;q.fillStyle=r()<.5?'rgba(96,150,80,.75)':'rgba(170,140,90,.7)';q.beginPath();q.ellipse(E.x+Math.cos(a)*d,E.y+Math.sin(a)*d,14+r()*34,8+r()*20,r()*PI,0,TAU);q.fill()}
  q.strokeStyle='rgba(255,255,255,.75)';q.lineCap='round';for(let i=0;i<9;i++){q.lineWidth=3+r()*7;const y=E.y-E.r+r()*E.r*2,x=E.x-E.r+r()*E.r;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+40,y-14,x+60+r()*80,y+6);q.stroke()}
  const sh=q.createLinearGradient(E.x-E.r,0,E.x+E.r,0);sh.addColorStop(0,'rgba(2,6,16,0)');sh.addColorStop(.55,'rgba(2,6,16,.15)');sh.addColorStop(.8,'rgba(2,6,16,.78)');sh.addColorStop(1,'rgba(2,6,16,.92)');q.fillStyle=sh;q.fillRect(E.x-E.r,E.y-E.r,E.r*2,E.r*2);q.restore()}
 /* the surface below the curved horizon */
 /* the right end curves down to the bottom like the Moon's limb (it ended in a straight vertical cut in open space at x 1560) */
 const hz=x=>neHz(x)+Math.sin(x*.013)*4+Math.sin(x*.041)*2+neLmb(x);
 q.beginPath();q.moveTo(M.x0,WHS);for(let x=M.x0;x<=M.x1;x+=20)q.lineTo(x,hz(x));q.lineTo(M.x1,WHS);q.closePath();
 const sg=q.createLinearGradient(0,M.hy,0,WHS);sg.addColorStop(0,'#c9ccd1');sg.addColorStop(.25,'#9ea3aa');sg.addColorStop(1,'#62676f');q.fillStyle=sg;q.fill();
 q.save();q.clip();for(let i=0;i<70;i++){const x=M.x0+r()*(M.x1-M.x0),y=M.hy+30+r()*(WHS-M.hy-30),k=(y-M.hy)/(WHS-M.hy),rx=8+r()*60*(.4+k),ry=rx*(.28+.25*k);
  q.fillStyle='rgba(40,44,52,.28)';q.beginPath();q.ellipse(x,y,rx,ry,0,0,TAU);q.fill();q.strokeStyle='rgba(235,238,242,.35)';q.lineWidth=1.5+rx*.05;q.beginPath();q.ellipse(x,y+ry*.15,rx,ry,0,PI*.05,PI*.95);q.stroke()}
 for(let i=0;i<900;i++){q.fillStyle=r()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.08)';q.fillRect(M.x0+r()*(M.x1-M.x0),M.hy+r()*(WHS-M.hy),2,2)}q.restore();
 q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=2;q.beginPath();for(let x=M.x0;x<=M.x1;x+=20){const y=hz(x);x===M.x0?q.moveTo(x,y):q.lineTo(x,y)}q.stroke();
 return c}
/* the iron-nickel asteroid, baked once: a lumpy body with metallic sheen, craters, and bright cut faces */
const AS_K=.7;
function neAstC(){if(NE_ASTC)return NE_ASTC;const A=NEG.ast,R=A.r*1.25,S2=Math.ceil(R*2*AS_K),c=document.createElement('canvas');c.width=c.height=S2;NE_ASTC=c;const q=c.getContext('2d');if(!q)return c;
 q.setTransform(AS_K,0,0,AS_K,R*AS_K,R*AS_K);const r=seeded(71),n=64,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,d=A.r*(.9+.1*Math.sin(2*a+1)+.07*Math.sin(3*a+2.2)+.045*Math.sin(5*a+.7)+.025*Math.sin(9*a));pts.push([Math.cos(a)*d*1.12,Math.sin(a)*d*.86])}
 q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();const gr=q.createRadialGradient(-A.r*.35,-A.r*.4,10,0,0,A.r*1.2);gr.addColorStop(0,'#c9ccd0');gr.addColorStop(.45,'#7e838b');gr.addColorStop(1,'#33373d');q.fillStyle=gr;q.fill();
 q.save();q.clip();for(let i=0;i<26;i++){const x=(r()-.5)*A.r*2,y=(r()-.5)*A.r*1.6,rr=8+r()*40;q.fillStyle='rgba(20,22,26,.35)';q.beginPath();q.ellipse(x,y,rr,rr*.7,r(),0,TAU);q.fill();q.strokeStyle='rgba(230,232,236,.3)';q.lineWidth=2;q.beginPath();q.ellipse(x,y+2,rr,rr*.7,0,.3,2.6);q.stroke()}
 /* metal veins and cut faces (flat, bright) */
 q.strokeStyle='rgba(255,214,150,.35)';q.lineWidth=3;for(let i=0;i<8;i++){q.beginPath();let x=(r()-.5)*A.r*1.6,y=(r()-.5)*A.r*1.2;q.moveTo(x,y);for(let k=0;k<4;k++){x+=(r()-.5)*80;y+=(r()-.5)*60;q.lineTo(x,y)}q.stroke()}
 for(const[x,y,w,h,a]of[[-A.r*.95,-20,90,140,.2],[A.r*.55,A.r*.15,120,70,-.4],[-30,-A.r*.78,110,60,.1]]){q.save();q.translate(x,y);q.rotate(a);const fg=q.createLinearGradient(-w/2,0,w/2,0);fg.addColorStop(0,'#e9edf1');fg.addColorStop(1,'#a9b1ba');q.fillStyle=fg;q.fillRect(-w/2,-h/2,w,h);q.strokeStyle='rgba(255,170,90,.6)';q.lineWidth=2;q.strokeRect(-w/2,-h/2,w,h);q.restore()}
 q.restore();q.strokeStyle='rgba(255,255,255,.18)';q.lineWidth=3;q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.stroke();return c}
/* small helpers */
function neGlass(x,y,w,h,r,top){ctx.fillStyle=NC_.glass;SK.rr(ctx,x,y,w,h,r);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+r,y+5);ctx.lineTo(x+w*.45,y+5);ctx.stroke();
 if(top!==false){ctx.fillStyle=NC_.teal;ctx.fillRect(x+r,y-1.5,w-2*r,3)}}
function neShell(x,y,w,h,r){SK.shadow(ctx,x+w/2+4,y+h/2+6,w*.52,h*.55,.18);ctx.fillStyle=NC_.white;SK.rr(ctx,x,y,w,h,r);ctx.fill();ctx.strokeStyle='#b8c4cc';ctx.lineWidth=1.5;ctx.stroke()}
function neLight(x0,y0,x1,y1,a,w){ctx.lineCap='round';ctx.strokeStyle=rgba(NC_.teal,.22*a);ctx.lineWidth=(w||3)*3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=rgba('#c8fff8',.9*a);ctx.lineWidth=w||3;ctx.stroke();ctx.lineCap='butt'}
const neHot=k=>k>.66?mix('#ff9a3c','#fff1b0',(k-.66)/.34):k>.33?mix('#c8361a','#ff9a3c',(k-.33)/.33):mix('#6f7882','#c8361a',k/.33);

/* ---------- under the world: the band floor, the sea beside it, Earth's edge, the space area ---------- */
function neDrawUnder(){if(LOOK&&LK.neDrawUnder&&!LKX.neDrawUnder)return LK.neDrawUnder();if(!NE_ON||!bandOn())return;const g=ctx;
 /* the band floor (a light, clean tile) and the sea east of it */
 {const x0=max(VX0,OUTX),x1=min(VX1,QX),y0=max(VY0,WHM),y1=min(VY1,WHMAX);if(x1>x0&&y1>y0){g.fillStyle=nePat();g.fillRect(x0,y0,x1-x0,y1-y0)}
  const sx0=max(VX0,QX),sx1=min(VX1,WW);if(sx1>sx0&&y1>y0){const wg=g.createLinearGradient(0,WHM,0,WHMAX);wg.addColorStop(0,C.water);wg.addColorStop(1,C.water2);g.fillStyle=wg;g.fillRect(sx0,y0,sx1-sx0,y1-y0);
   g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=2;for(let i=0;i<14;i++){const x=QX+30+hsh(i*3.1)*(WW-QX-80),y=WHM+30+hsh(i*7.7)*(WHMAX-WHM-60);if(!inView(x,y,40))continue;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+12,y-4,x+24,y);g.stroke()}}}
 /* a light seam where the old floor meets the band, light strips along the walkway */
 if(inView(1400,WHM,2400)){g.fillStyle='rgba(255,255,255,.5)';g.fillRect(OUTX,WHM,QX-OUTX,2);neLight(OUTX+20,WHM+6,QX-20,WHM+6,.55,2)}
 flowBand(g);/* (5h) the flow line in the band, under the plots' plates */
 /* plots: tinted floor, a lit border (dashed while it is only the next build), the name plate */
 for(const z of ZONES){if(!z.ne||!zoneShown(z)||!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,(z.x1-z.x0)/2+(z.y1-z.y0)/2))continue;const built=zoneBuilt(z),w=z.x1-z.x0,h=z.y1-z.y0;
  /* the same white glazed wall with a glowing inner line as every plot of the works above (5e futZoneBake) */
  if(!(typeof futZoneBake==='function'&&futZoneBake(g,z))){g.fillStyle=built?rgba(z.col,.07):'rgba(40,55,70,.05)';SK.rr(g,z.x0,z.y0,w,h,16);g.fill()}
  const p=zonePlate0(z),pw=plateW(p);SK.box(g,p.x,p.y,pw,p.h,p.col,null,10);g.font=`800 11px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#111';g.fillText(p.t,p.x+pw/2,p.y+p.h/2+.5)}
 /* Earth's edge: a glazed railing; below it the space area (or nothing until the spaceport stands) */
 if(inView(1400,NEG.edge,3200)){const ex0=max(VX0,WX0),ex1=min(VX1,WW);g.fillStyle='#d9e2e8';g.fillRect(ex0,WHMAX-24,ex1-ex0,24);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(ex0,WHMAX-24,ex1-ex0,2);
  g.fillStyle='#9fb0bb';g.fillRect(ex0,WHMAX-2,ex1-ex0,2);for(let x=ceil48(ex0);x<ex1;x+=96){g.fillStyle=NC_.teal;g.fillRect(x,WHMAX-21,6,2)}}
 if(!spaceOn())return;
 {const x0=max(VX0,WX0),x1=min(VX1,WW),y0=max(VY0,WHMAX),y1=min(VY1,WHS);if(x1>x0&&y1>y0){g.fillStyle='#04070e';g.fillRect(x0,y0,x1-x0,y1-y0);
   const st=neStars();if(st.width>1){const T0=512;for(let ty=Math.floor((y0-WHMAX)/T0)*T0+WHMAX;ty<y1;ty+=T0)for(let tx=Math.floor((x0-WX0)/T0)*T0+WX0;tx<x1;tx+=T0)g.drawImage(st,tx,ty,T0,T0)}
   /* the atmosphere's glow along Earth's edge */
   if(y0<NEG.sy0+80){const ag=g.createLinearGradient(0,WHMAX,0,NEG.sy0+80);ag.addColorStop(0,'rgba(140,215,255,.55)');ag.addColorStop(.35,'rgba(60,130,220,.22)');ag.addColorStop(1,'rgba(20,40,90,0)');g.fillStyle=ag;g.fillRect(x0,WHMAX,x1-x0,NEG.sy0+80-WHMAX)}}}
 /* the lunar vista (baked) */
 {const M=NEG.moon;if(inView((M.x0+M.x1)/2,(NEG.sy0+WHS)/2,1700)){const c=neMoonC();if(c.width>1){const x0=max(VX0,M.x0),x1=min(VX1,M.x1),y0=max(VY0,NEG.sy0),y1=min(VY1,WHS);
   if(x1>x0&&y1>y0)g.drawImage(c,(x0-M.x0)*MV_K,(y0-NEG.sy0)*MV_K,(x1-x0)*MV_K,(y1-y0)*MV_K,x0,y0,x1-x0,y1-y0)}}}
 /* the asteroid (once it is the next build) */
 if(B_('moon')){const A=NEG.ast,R=A.r*1.25;if(inView(A.x,A.y,R+40)){const c=neAstC(),rot=RM?0:T*.02;g.save();g.translate(A.x,A.y);g.rotate(rot);if(c.width>1)g.drawImage(c,-R,-R,R*2,R*2);g.restore()}}}
const ceil48=x=>Math.ceil(x/48)*48;

/* ---------- the machines ---------- */
function neDraw(){if(!NE_ON||!bandOn())return;neDrawStrip();neDrawPort();neDrawHolo();neDrawMag();neDrawTrack();if(spaceOn())neDrawSpace()}
function neDrawStrip(){if(LOOK&&LK.neDrawStrip&&!LKX.neDrawStrip)return LK.neDrawStrip();if(!B_('strip')||!inView(150,NEG.L.y,980))return;const g=ctx,L=NEG.L,y=L.y,o=NE.strip,run=o.heat,on=o.r>.05,v=on?(RM?0:o.pos*4):0,nSt=2+(B_('eroll')?4:0),nC=1+lv('coiler');
 /* the line's control room: a glass pod with three desks and a hologram of the coil being wound */
 {const c=NEG.ctl,w=c.x1-c.x0,h=c.y1-c.y0;if(inView((c.x0+c.x1)/2,(c.y0+c.y1)/2,260)){neShell(c.x0,c.y0,w,h,18);g.fillStyle='#d3e3ec';SK.rr(g,c.x0+10,c.y0+10,w-20,h-20,12);g.fill();
  for(let i=0;i<3;i++){const dx=c.x0+40+i*64;g.fillStyle='#dfe7ec';SK.rr(g,dx,c.y1-52,48,18,5);g.fill();g.fillStyle='#10161c';g.fillRect(dx+4,c.y1-66,40,14);g.strokeStyle=NC_.teal;g.lineWidth=1.2;g.beginPath();for(let k=0;k<8;k++){const yy=c.y1-60+Math.sin((RM?0:T*2)+k+i)*3*run;k?g.lineTo(dx+6+k*5,yy):g.moveTo(dx+6,yy)}g.stroke()}
  const hx=c.x1-70,hy=c.y0+70,a=RM?0:T*(on?3:.4);g.fillStyle='#dfe7ec';SK.circ(g,hx,hy,30);g.fill();g.strokeStyle=rgba('#9ffcf0',.9);g.lineWidth=1.4;for(let k=1;k<6;k++){g.beginPath();g.ellipse(hx,hy-6,k*4.4,k*4.4*.55,0,a+k,a+k+PI*1.5);g.stroke()}
  g.beginPath();g.moveTo(hx-28,hy+2);g.lineTo(hx-60,hy+2);g.stroke();
  neGlass(c.x0+4,c.y0+4,w-8,h-8,16);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.moveTo(c.x0+40+k*90,c.y0+8);g.lineTo(c.x0+10+k*90,c.y1-8);g.stroke()}}}
 /* foundation and the light strips along the line */
 g.fillStyle='rgba(60,80,95,.14)';SK.rr(g,L.mag0-16,y-64,L.coil0+L.cdx*3+48-(L.mag0-16),128,18);g.fill();neLight(L.mag0,y-62,L.coil0+L.cdx*3+20,y-62,.8,2);neLight(L.mag0,y+62,L.coil0+L.cdx*3+20,y+62,.8,2);
 /* plate feed from the tank house's stacker: an overhead conveyor across the corridor into the magazine */
 {const yy=P5G.ew.stack.y,x0=P5G.ew.stack.x+26;g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x0,yy+10,L.mag0-x0,10);SK.belt(g,x0,yy,L.mag0+4,yy,14,T,{speed:on?30:0,items:(g2,LL,w3,tt)=>{if(!on)return;for(let i=0;i<4;i++){const p=((RM?i/4:tt*.5+i/4)%1)*LL;g2.fillStyle='#aab2bc';g2.fillRect(p-7,-w3*.35,14,w3*.7)}}});
  g.fillStyle='#dfe7ec';for(let x=x0+30;x<L.mag0;x+=60){g.fillRect(x-3,yy-14,6,28)}SK.belt(g,L.mag0+4,yy,L.mag0+4,y+46,14,T,{speed:on?30:0})}
 /* plate magazine with a loading robot */
 {neShell(L.mag0,y-52,L.mag1-L.mag0,104,10);const f=clamp(S.ne.mag/MAGCAP,0,1),n=Math.round(f*14);for(let i=0;i<n;i++){g.fillStyle=i%2?'#b6bec7':'#98a1ab';g.fillRect(L.mag0+12,y+40-i*5,L.mag1-L.mag0-24,4)}
  neGlass(L.mag0+4,y-48,L.mag1-L.mag0-8,96,8,false);const a=RM||!on?0:Math.sin(T*2.2)*.7;robotArm(L.mag1-6,y-34,-.9+a,1.6-a*.6,26,22,'#e6ecf0','grip',on)}
 /* induction tundish: a white shell, the induction coil glowing teal, the melt inside */
 {const m=L.mel,x=m.x;SK.shadow(g,x+4,y+8,m.r+6,m.r*.8,.18);g.fillStyle=NC_.white;SK.circ(g,x,y,m.r);g.fill();g.strokeStyle='#b8c4cc';g.lineWidth=2;g.stroke();
  g.strokeStyle=rgba(NC_.teal,.5+.5*run*(RM?1:.7+.3*Math.sin(T*9)));g.lineWidth=5;SK.circ(g,x,y,m.r-7);g.stroke();g.fillStyle=run>.3?neHot(.75+.2*run):'#5d6670';SK.circ(g,x,y,m.r-14);g.fill();
  if(run>.3&&!RM){g.fillStyle='rgba(255,250,220,.7)';for(let i=0;i<3;i++){const a=T*1.3+i*2.1;SK.circ(g,x+Math.cos(a)*10,y+Math.sin(a)*8,3);g.fill()}}
  neShell(L.tun0,y-20,L.tun1-L.tun0,40,6);g.fillStyle=run>.3?neHot(.8):'#5d6670';g.fillRect(L.tun0+6,y-12,L.tun1-L.tun0-12,24)}
 /* twin-belt caster: the white housing, the two belts (rollers moving) and the thin glowing strip between them under glass */
 {const x0=L.cas0,x1=L.cas1,w=x1-x0;neShell(x0,y-50,w,100,14);
  for(const s of[-1,1]){const by=y+s*30;g.fillStyle='#a3b2bf';SK.rr(g,x0+10,by-11,w-20,22,11);g.fill();g.fillStyle='#d3dce3';for(let k=0;k<16;k++){const px=x0+20+(((k*18+v*2)%(w-40))+(w-40))%(w-40);g.fillRect(px,by-9,4,18)}}
  const sg=g.createLinearGradient(x0,0,x1,0);sg.addColorStop(0,run>.3?'#fff0a8':'#6f7882');sg.addColorStop(1,run>.3?'#ff8a2a':'#6f7882');g.fillStyle=sg;g.fillRect(x0+6,y-10,w-12,20);
  neGlass(x0+8,y-46,w-16,92,10);g.fillStyle=NC_.teal;for(let k=0;k<5;k++)g.fillRect(x0+30+k*(w-60)/4,y+46,10,3)}
 /* the strip: cools from orange to steel grey along the stands and the cooling hood */
 {const x0=L.cas1,x1=L.coil0-24;for(let x=x0;x<x1;x+=12){const k=run>.3?clamp(1-(x-x0)/(L.cool1-x0),0,1):0;g.fillStyle=neHot(k*.95);g.fillRect(x,y-10,13,20)}
  if(on&&!RM){g.fillStyle='rgba(255,255,255,.25)';for(let k=0;k<12;k++){const px=x0+((k*70+v*12)%(x1-x0));g.fillRect(px,y-9,3,18)}}}
 /* in-line stands: 2 hot-reduction stands, 6 with endless rolling */
 for(let i=0;i<nSt;i++){const x=lerp(L.st0,L.st1,nSt===1?.5:i/(nSt-1));neShell(x-14,y-42,28,84,6);g.fillStyle='#9aa7b3';g.fillRect(x-9,y-36,18,72);g.fillStyle='#d5dde4';g.fillRect(x-6,y-34,5,68);g.fillRect(x+1,y-34,5,68);g.fillStyle=NC_.teal;g.fillRect(x-10,y-44,20,3)}
 /* laminar cooling under a glass hood: water curtains */
 {const x0=L.cool0,x1=L.cool1;neGlass(x0,y-40,x1-x0,80,10);if(on){g.strokeStyle='rgba(120,200,255,.55)';g.lineWidth=2;for(let x=x0+16;x<x1-8;x+=22){const o2=RM?0:(T*120+x)%14;g.setLineDash([6,8]);g.lineDashOffset=-o2;g.beginPath();g.moveTo(x,y-36);g.lineTo(x,y-12);g.moveTo(x,y+12);g.lineTo(x,y+36);g.stroke()}g.setLineDash([])}}
 /* down-coilers (1 + Extra down-coiler) */
 for(let i=0;i<4;i++){const x=L.coil0+i*L.cdx,yy=y;if(i>=nC){g.save();g.setLineDash([4,4]);g.strokeStyle='rgba(40,55,70,.35)';g.lineWidth=1.5;SK.circ(g,x,yy,22);g.stroke();g.restore();continue}
  neShell(x-24,yy-28,48,56,10);g.fillStyle='#8f9aa5';SK.circ(g,x,yy,20);g.fill();g.strokeStyle='#c9d1d8';g.lineWidth=1.2;const a0=RM?0:T*(on?6:0)+i;for(let k=1;k<5;k++){g.beginPath();g.arc(x,yy,k*4.2,a0+k,a0+k+PI*1.4);g.stroke()}g.fillStyle='#3a4652';SK.circ(g,x,yy,4);g.fill()}
 /* the chute down to Earth's edge (overhead) */
 {const x=L.chute;g.fillStyle='rgba(0,0,0,.1)';g.fillRect(x-6,y+40,24,NEG.edge-y-40);SK.belt(g,x,y,x,NEG.edge-14,16,T,{speed:on?24:0});g.fillStyle='#dfe7ec';g.fillRect(x-18,y-8,36,16)}
 for(const c of o.coils){const p=nePath(c);if(p.y>=NEG.edge-1&&p.x>L.chute+10)continue;neCoil(p.x,p.y,1)}}
function neCoil(x,y,s){const g=ctx;g.fillStyle='#7d8892';SK.circ(g,x,y,11*s);g.fill();g.strokeStyle='#c9d1d8';g.lineWidth=1;SK.circ(g,x,y,7*s);g.stroke();g.fillStyle='#2b333b';SK.circ(g,x,y,3*s);g.fill()}
/* Earth's edge: the coil rail (era 11) or the maglev feeder tube (era 12+), coils / pods on it */
function neDrawTrack(){if(LOOK&&LK.neDrawTrack&&!LKX.neDrawTrack)return LK.neDrawTrack();if(!B_('strip'))return;const g=ctx,e=NEG.edge,x0=NEG.L.chute-20,mg=B_('mag'),x1=mg?NEG.hall.x0+40:WW;if(!inView((x0+x1)/2,e,(x1-x0)/2+40))return;
 const vx0=max(VX0,x0),vx1=min(VX1,x1);if(vx1<=vx0)return;
 if(!mg){g.fillStyle='#b4c0cb';for(let x=Math.ceil(vx0/16)*16;x<vx1;x+=16)g.fillRect(x,e-9,5,18);g.fillStyle='#c9d1d8';g.fillRect(vx0,e-6,vx1-vx0,2.5);g.fillRect(vx0,e+4,vx1-vx0,2.5)}
 else{g.fillStyle='rgba(200,240,250,.35)';g.fillRect(vx0,e-10,vx1-vx0,20);g.fillStyle=rgba(NC_.teal,.7);g.fillRect(vx0,e-1,vx1-vx0,2)}
 for(const c of NE.strip.coils){const p=nePath(c);if(p.y<e-1||p.x<=NEG.L.chute+10||!inView(p.x,e,40))continue;
  if(mg){g.fillStyle=NC_.white;SK.rr(g,p.x-26,e-8,52,16,8);g.fill();g.strokeStyle=NC_.teal;g.lineWidth=1.5;g.stroke();neCoil(p.x,e,.55)}else{g.fillStyle='#c3ccd5';g.fillRect(p.x-18,e-7,36,14);neCoil(p.x,e-1,.75)}}
 if(mg){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.5;g.beginPath();g.moveTo(vx0,e-10);g.lineTo(vx1,e-10);g.moveTo(vx0,e+10);g.lineTo(vx1,e+10);g.stroke()}}
function neDrawPort(){if(LOOK&&LK.neDrawPort&&!LKX.neDrawPort)return LK.neDrawPort();if(!B_('lpad')||!inView(NEG.pad.x,NEG.pad.y,260))return;const g=ctx,p=NEG.pad,t=NEG.tower,ev=NE.port.ev;
 /* the pad: a white ring with landing lights, the flame trench, the tower */
 SK.shadow(g,p.x+6,p.y+10,p.r+6,p.r*.9,.15);g.fillStyle='#e9eef2';SK.circ(g,p.x,p.y,p.r);g.fill();g.strokeStyle='#b8c4cc';g.lineWidth=2;g.stroke();
 g.fillStyle='#d3dbe1';SK.circ(g,p.x,p.y,p.r-26);g.fill();g.fillStyle='#aab6c1';g.fillRect(p.x-18,p.y-p.r+30,36,2*p.r-60);g.fillStyle=rgba(NC_.teal,.7);g.fillRect(p.x-18,p.y-p.r+30,2,2*p.r-60);g.fillRect(p.x+16,p.y-p.r+30,2,2*p.r-60);
 for(let i=0;i<16;i++){const a=i/16*TAU,on=RM||((floor(T*4)+i)%4===0);g.fillStyle=on?'#c8fff8':NC_.tealD;SK.circ(g,p.x+Math.cos(a)*(p.r-12),p.y+Math.sin(a)*(p.r-12),3.2);g.fill()}
 g.strokeStyle=rgba(NC_.teal,.6);g.lineWidth=3;SK.circ(g,p.x,p.y,p.r-26);g.stroke();
 neShell(t.x,t.y,t.w,t.h,4);g.strokeStyle='#b8c4cc';g.lineWidth=1;for(let yy=t.y+10;yy<t.y+t.h;yy+=12){g.beginPath();g.moveTo(t.x+3,yy);g.lineTo(t.x+t.w-3,yy+10);g.stroke()}g.fillStyle=NC_.teal;g.fillRect(t.x,t.y-2,t.w,3);g.fillStyle='#dfe7ec';g.fillRect(p.x+40,t.y+t.h-40,t.x-(p.x+40),8);
 /* the shuttle: standing on the pad; launching (grows toward the camera, fades) or landing */
 let k=0,show=true;if(ev){const u=clamp(ev.t/4,0,1);k=ev.k==='up'?u:1-u;show=k<.95}
 if(show){const s=1+k*k*2.4,al=1-clamp((k-.55)/.4,0,1);g.save();g.globalAlpha=al;g.translate(p.x,p.y-k*40);g.scale(s,s);SK.shadow(g,6,10,26,30,.2*(1-k));
  g.fillStyle=NC_.white;g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(14,-30,14,10);g.lineTo(34,30);g.lineTo(14,30);g.lineTo(10,40);g.lineTo(-10,40);g.lineTo(-14,30);g.lineTo(-34,30);g.lineTo(-14,10);g.quadraticCurveTo(-14,-30,0,-46);g.closePath();g.fill();
  g.strokeStyle='#9fb0bb';g.lineWidth=1.2;g.stroke();g.fillStyle=NC_.teal;g.fillRect(-14,-2,28,3);g.fillStyle='#2b333b';SK.rr(g,-6,-34,12,10,4);g.fill();g.restore()}}
/* hologram tables in the control plots: the Moon base and the asteroid as live light */
function neDrawHolo(){if(LOOK&&LK.neDrawHolo&&!LKX.neDrawHolo)return LK.neDrawHolo();const g=ctx;for(const[id,h]of[['moon',NEG.holoM],['ast',NEG.holoA]]){if(!B_(id)||!inView(h.x,h.y,h.r+120))continue;
 SK.shadow(g,h.x+5,h.y+8,h.r+4,h.r*.8,.16);g.fillStyle=NC_.white;SK.circ(g,h.x,h.y,h.r);g.fill();g.strokeStyle='#b8c4cc';g.lineWidth=2;g.stroke();g.fillStyle='#1e2a34';SK.circ(g,h.x,h.y,h.r-12);g.fill();
 g.strokeStyle=rgba(NC_.teal,.8);g.lineWidth=2;SK.circ(g,h.x,h.y,h.r-12);g.stroke();
 /* two consoles with wall screens beside the table */for(const s2 of[-1,1]){const cx=s2<0?h.x-h.r-74:h.x+h.r+30;neShell(cx,h.y-34,44,68,8);g.fillStyle='#10161c';g.fillRect(cx+6,h.y-28,32,40);g.strokeStyle=NC_.teal;g.lineWidth=1.2;g.beginPath();
  for(let k=0;k<7;k++){const yy=h.y-8+Math.sin((RM?0:T*1.5)+k*1.3+s2)*8*(B_(id)?1:0);k?g.lineTo(cx+8+k*4.5,yy):g.moveTo(cx+8,yy)}g.stroke();g.fillStyle=NC_.teal;g.fillRect(cx+6,h.y+18,32,3)}
 const a=RM?0:T*.5,hy=h.y-10;g.strokeStyle=rgba('#9ffcf0',.85);g.lineWidth=1.3;
 if(id==='moon'){const R0=60;SK.circ(g,h.x,hy,R0);g.stroke();for(let i=0;i<4;i++){const w=R0*Math.abs(Math.cos(a+i*PI/4));g.beginPath();g.ellipse(h.x,hy,w,R0,0,0,TAU);g.stroke()}for(const yy of[-30,0,30]){const w=Math.sqrt(R0*R0-yy*yy);g.beginPath();g.ellipse(h.x,hy+yy,w,w*.25,0,0,TAU);g.stroke()}
  g.fillStyle='#ffcf6b';for(let i=0;i<2+lv('mcell');i++){const b=a+i*.45;if(Math.cos(b)<0)continue;SK.circ(g,h.x+Math.sin(b)*50,hy+18,3);g.fill()}}
 else{g.beginPath();for(let i=0;i<24;i++){const b=i/24*TAU,d=52*(.9+.1*Math.sin(2*b+1+a)+.07*Math.sin(3*b+2));g.lineTo(h.x+Math.cos(b)*d*1.1,hy+Math.sin(b)*d*.8)}g.closePath();g.stroke();
  for(let i=0;i<2+floor(lv('alas')/7);i++){const b=a*1.6+i*TAU/3,dx=Math.cos(b)*76,dy=Math.sin(b)*52;g.fillStyle='#e6ecf0';SK.circ(g,h.x+dx,hy+dy,3);g.fill();if(NE.ast.r>.05){g.strokeStyle='rgba(255,110,90,.9)';g.beginPath();g.moveTo(h.x+dx,hy+dy);g.lineTo(h.x+dx*.55,hy+dy*.55);g.stroke();g.strokeStyle=rgba('#9ffcf0',.85)}}}}}
function neDrawMag(){if(LOOK&&LK.neDrawMag&&!LKX.neDrawMag)return LK.neDrawMag();if(!B_('mag'))return;const g=ctx,h=NEG.hall,e=NEG.etube;
 /* the export tube over the sea (pods streak east) */
 if(inView((h.x1+WW)/2,e,(WW-h.x1)/2+40)){const x0=max(VX0,h.x1),x1=min(VX1,WW);if(x1>x0){for(let x=Math.ceil(x0/120)*120;x<x1;x+=120){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-4,e+16,10,26);g.fillStyle='#dfe7ec';g.fillRect(x-5,e+10,10,24)}
   g.fillStyle='rgba(200,240,250,.35)';g.fillRect(x0,e-15,x1-x0,30);g.fillStyle=rgba(NC_.teal,.7);g.fillRect(x0,e-1,x1-x0,2);
   for(const p of NE.pods){if(p.x<x0-40||p.x>x1+40)continue;g.fillStyle=NC_.white;SK.rr(g,p.x-34,e-11,68,22,11);g.fill();g.strokeStyle=NC_.teal;g.lineWidth=1.5;g.stroke();g.fillStyle='#2b333b';g.fillRect(p.x+16,e-6,10,12);
    if(!RM){g.fillStyle='rgba(159,252,240,.35)';g.fillRect(p.x-34-60,e-3,60,6)}}
   g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,e-15);g.lineTo(x1,e-15);g.moveTo(x0,e+15);g.lineTo(x1,e+15);g.stroke()}}
 if(!inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,320))return;
 /* the terminal hall: a dark deck under a glass roof – the magnetic guideway, three loading bays, pods */
 const W2=h.x1-h.x0,H2=h.y1-h.y0;neShell(h.x0,h.y0,W2,H2,18);g.fillStyle='#d3e3ec';SK.rr(g,h.x0+12,h.y0+12,W2-24,H2-24,12);g.fill();
 g.fillStyle='#aab8c4';g.fillRect(h.x0+30,e-16,W2-30,32);neLight(h.x0+30,e,h.x1,e,.9,2);
 for(let i=0;i<3;i++){const bx=h.x0+110+i*150;g.fillStyle='#dfe7ec';SK.rr(g,bx-30,e+30,60,40,8);g.fill();g.fillStyle=NC_.teal;g.fillRect(bx-30,e+30,60,3);const ld0=VEH.mag.drive>0?0:VEH.mag.load,ldg=ld0>i*10&&ld0<i*10+10;g.strokeStyle='#dfe7ec';g.lineWidth=4;g.beginPath();g.moveTo(bx,e+30);g.lineTo(bx+(RM||!ldg?0:Math.sin(T*2+i)*10),e+14);g.stroke();
  g.fillStyle='#dfe7ec';SK.rr(g,bx-30,e-70,60,40,8);g.fill();g.fillStyle=NC_.teal;g.fillRect(bx-30,e-33,60,3)}
 /* pods in the bays, filling with the sales truck's bundles (and the coils from the line) */
 {const ld=VEH.mag.drive>0?0:VEH.mag.load;for(let i=0;i<3;i++){const px=h.x0+110+i*150,n=clamp(ld-i*10,0,10);g.fillStyle=NC_.white;SK.rr(g,px-62,e-14,124,28,14);g.fill();g.strokeStyle=NC_.teal;g.lineWidth=1.5;g.stroke();
  for(let k=0;k<n;k++)SK.bundle(g,px-50+k*10,e-9,8,1,[.5],C.rebar)}}
 /* the coil tube comes up from Earth's edge into the hall */
 {const x=h.x0+40;g.fillStyle='rgba(200,240,250,.4)';g.fillRect(x-10,e+16,20,NEG.edge-e-16);g.fillStyle=rgba(NC_.teal,.8);g.fillRect(x-1,e+16,2,NEG.edge-e-16)}
 for(let i=0;i<7;i++){const x=h.x0+40+i*70;g.fillStyle=NC_.teal;g.fillRect(x,h.y0+5,34,3);g.fillRect(x,h.y1-8,34,3)}
 g.fillStyle='rgba(214,244,250,.16)';SK.rr(g,h.x0+12,h.y0+12,W2-24,H2-24,12);g.fill();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=2;for(let k=0;k<5;k++){g.beginPath();g.moveTo(h.x0+80+k*110,h.y0+14);g.lineTo(h.x0+20+k*110,h.y1-14);g.stroke()}}
/* ---------- the space area: Moon base, asteroid refinery, transfer arcs ---------- */
function neDrawSpace(){if(LOOK&&LK.neDrawSpace&&!LKX.neDrawSpace)return LK.neDrawSpace();const g=ctx,M=NEG.moon,A=NEG.ast;
 /* transfer arcs from the spaceport */
 if(B_('moon')){g.save();g.setLineDash([10,12]);g.lineDashOffset=RM?0:-T*30;g.strokeStyle='rgba(159,252,240,.35)';g.lineWidth=3;
  const arc=(x1,y1,cx,cy)=>{g.beginPath();g.moveTo(NEG.pad.x,WHMAX+10);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()};arc(M.lpad.x,M.lpad.y-40,1300,2700);if(B_('ast'))arc(A.st.x+60,A.st.y-60,1900,2560);g.restore()}
 /* Moon base */
 if(B_('moon')&&inView(-250,3050,1500)){const o=NE.moon,hk=o.r>.01?o.heat:min(o.heat,.3),nR=2+lv('mcell'),nS=2+floor(lv('mpow')/4),nE=1+floor(lv('mexc')/5);
  /* roads: the pit → the reactors → the habitat → the landing pad, with light posts */
  {g.strokeStyle='rgba(225,230,236,.55)';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(M.pit.x+60,M.pit.y-20);g.quadraticCurveTo(-700,3180,M.reac.x0-60,M.reac.y+40);g.lineTo(M.reac.x0+5*M.reac.dx+60,M.reac.y+40);g.quadraticCurveTo(560,3150,M.lpad.x-100,M.lpad.y+10);g.stroke();
   g.moveTo(M.hab.x,M.hab.y+14);g.beginPath();g.moveTo(M.hab.x,M.hab.y+14);g.lineTo(M.hab.x,M.reac.y+40);g.stroke();g.lineCap='butt';
   for(let i=0;i<9;i++){const x=M.reac.x0-40+i*90,on=RM||((floor(T*3)+i)%3===0);g.fillStyle=on?'#c8fff8':NC_.tealD;SK.circ(g,x,M.reac.y+58,3.5);g.fill()}
   /* a comms mast with a blinking beacon */const cx=M.hab.x+170,cy=M.hab.y-10;g.strokeStyle='#e6ecf0';g.lineWidth=3;g.beginPath();g.moveTo(cx,cy+20);g.lineTo(cx,cy-110);g.stroke();g.fillStyle='#e6ecf0';g.beginPath();g.ellipse(cx,cy-90,22,8,-.4,0,TAU);g.fill();
   g.fillStyle=RM||Math.sin(T*4)>0?'#ff6b5a':'#5a2a26';SK.circ(g,cx,cy-114,4);g.fill()}
  /* solar fields */for(let i=0;i<nS;i++){const x=M.sol.x0+(i%4)*150,y=M.sol.y0+floor(i/4)*110;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+6,y+8,120,64);g.fillStyle='#1d3f74';g.fillRect(x,y,120,64);g.strokeStyle='#7fb2ff';g.lineWidth=1;for(let k=1;k<6;k++){g.beginPath();g.moveTo(x+k*20,y);g.lineTo(x+k*20,y+64);g.stroke()}g.beginPath();g.moveTo(x,y+32);g.lineTo(x+120,y+32);g.stroke();g.fillStyle='#dfe7ec';g.fillRect(x+56,y+64,8,16)}
  /* power line to the reactors */g.strokeStyle='rgba(159,252,240,.5)';g.lineWidth=2;g.beginPath();g.moveTo(M.sol.x0+600,M.sol.y0+40);g.lineTo(M.reac.x0-60,M.reac.y);g.stroke();
  /* the mine pit and excavators */{const p=M.pit;g.fillStyle='rgba(30,34,40,.45)';g.beginPath();g.ellipse(p.x,p.y,150,46,0,0,TAU);g.fill();
   /* (19.12) they drive only while they dig (the pit stops when the regolith store is full): their own clock, not T */if(o.dig>.01&&!RM)o.u=(o.u||0)+min(.1,max(0,T-(o.uT==null?T:o.uT)))*.05;o.uT=T;
   for(let i=0;i<nE;i++){const u=RM?.3:((o.u||0)+i/nE)%1,go=u<.5,k2=go?u*2:2-u*2,x=lerp(p.x+60,M.reac.x0-40,ease(k2)),y=lerp(p.y-10,M.reac.y+50,ease(k2));g.fillStyle='#e6ecf0';SK.rr(g,x-20,y-10,40,20,6);g.fill();g.fillStyle=go?'#8d939b':'#b8bdc4';g.fillRect(x-12,y-16,24,8);g.fillStyle='#2b333b';for(const dx of[-14,14])SK.circ(g,x+dx,y+10,5),g.fill()}}
  /* regolith reactors: glass domes with the molten rock glowing inside, O₂ tanks */
  for(let i=0;i<6;i++){const x=M.reac.x0+i*M.reac.dx,y=M.reac.y;if(i>=nR){g.save();g.setLineDash([5,5]);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,40,PI,0);g.stroke();g.restore();continue}
   g.fillStyle='#d3dbe1';g.fillRect(x-48,y,96,16);g.fillStyle=hk>.45?neHot(.6+.35*hk*(RM?1:.85+.15*Math.sin(T*5+i))):'#5d6670';g.beginPath();g.ellipse(x,y,32,12,0,PI,0);g.fill();
   g.fillStyle='rgba(214,244,250,.25)';g.beginPath();g.arc(x,y,42,PI,0);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.stroke();g.fillStyle=NC_.teal;g.fillRect(x-42,y-2,84,3);
   g.fillStyle='#e9eef2';SK.rr(g,x+28,y-40,14,40,7);g.fill()}
  /* the habitat and the landing pad with a lander */
  {const h=M.hab;for(const[dx,r]of[[-150,46],[150,40]]){g.fillStyle='rgba(214,244,250,.28)';g.beginPath();g.arc(h.x+dx,h.y,r,PI,0);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.stroke();g.fillStyle='#e9eef2';g.fillRect(h.x+dx-r-8,h.y,2*r+16,10);g.fillStyle='#ffe7a8';g.fillRect(h.x+dx-8,h.y-16,16,6)}
   g.fillStyle='rgba(214,244,250,.3)';g.beginPath();g.arc(h.x,h.y,90,PI,0);g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2.5;g.stroke();for(let k=1;k<4;k++){g.beginPath();g.ellipse(h.x,h.y,90*k/4,90,0,PI,PI*1.5);g.stroke()}
   g.fillStyle='#e9eef2';g.fillRect(h.x-100,h.y,200,14);for(let i=0;i<5;i++){g.fillStyle=hsh(i*2.3+floor(T/40))>.25?'#ffe7a8':'#c9a24a';g.fillRect(h.x-60+i*26,h.y-30,10,8)}}
  {const p=M.lpad;g.fillStyle='#b8bdc4';g.beginPath();g.ellipse(p.x,p.y,110,26,0,0,TAU);g.fill();g.strokeStyle=NC_.teal;g.lineWidth=2;g.stroke();
   const fl=NE.flights.filter(f=>f.src==='moon'),u=fl.length?clamp(fl[fl.length-1].t/1.2,0,1):0;if(u<1){neLander(p.x,p.y-30-u*80,1,u>0)}}}
 /* the asteroid refinery */
 if(B_('ast')&&inView(2600,2900,1200)){const o=NE.ast,hk=o.r>.01?o.heat:min(o.heat,.3),st=A.st,a=RM?0:T*.6,ra=o.r>.01?a:0,nD=2+floor(lv('alas')/5);
  /* solar wings (and the mirror array) */for(const s of[-1,1]){g.fillStyle='#1d3f74';g.fillRect(st.x-30+s*90-(s<0?160:0),st.y-46,160,92);g.strokeStyle='#7fb2ff';g.lineWidth=1;for(let k=1;k<8;k++){const x=st.x-30+s*90-(s<0?160:0)+k*20;g.beginPath();g.moveTo(x,st.y-46);g.lineTo(x,st.y+46);g.stroke()}}
  g.fillStyle='#dfe7ec';g.fillRect(st.x-140,st.y-4,280,8);
  if(B_('smir')){const m=A.mir;g.save();g.translate(m.x,m.y);g.rotate(-.35);const dg=g.createLinearGradient(-150,0,150,0);dg.addColorStop(0,'#c9d6e2');dg.addColorStop(.5,'#ffffff');dg.addColorStop(1,'#9fb0c0');g.fillStyle=dg;g.beginPath();g.ellipse(0,0,170,60,0,0,TAU);g.fill();
   g.strokeStyle='rgba(120,150,180,.6)';g.lineWidth=1;for(let k=-3;k<=3;k++){g.beginPath();g.ellipse(0,0,170*Math.abs(k)/3.2+4,60*Math.abs(k)/3.2+2,0,0,TAU);g.stroke()}g.restore();
   g.strokeStyle='rgba(255,240,190,.25)';g.lineWidth=18;g.beginPath();g.moveTo(m.x+20,m.y+30);g.lineTo(st.x,st.y-20);g.stroke()}
  /* the magnetic separator ring and the induction module */
  g.strokeStyle=NC_.white;g.lineWidth=10;SK.circ(g,st.x,st.y,62);g.stroke();g.strokeStyle=NC_.teal;g.lineWidth=2;for(let i=0;i<8;i++){const b=ra+i*TAU/8;g.beginPath();g.arc(st.x,st.y,62,b,b+.25);g.stroke()}
  neShell(st.x-30,st.y-24,60,48,10);g.fillStyle=hk>.45?neHot(.7+.25*hk):'#5d6670';SK.rr(g,st.x-20,st.y-14,40,28,8);g.fill();
  /* cutter drones round the asteroid, their lasers on the surface */
  for(let i=0;i<nD;i++){const b=a*.4+i*TAU/nD,dx=Math.cos(b)*(A.r+90),dy=Math.sin(b)*(A.r*.8+70),x=A.x+dx,y=A.y+dy;g.fillStyle=NC_.white;SK.rr(g,x-14,y-9,28,18,6);g.fill();g.fillStyle=NC_.teal;g.fillRect(x-14,y-1,28,2);
   if(o.r>.05){const tx=A.x+dx*.68,ty=A.y+dy*.68;g.strokeStyle='rgba(255,90,70,.9)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(tx,ty);g.stroke();
    if(!RM)SK.parts(3,.5,i*3.3,T,(f,a2)=>{g.fillStyle=`rgba(255,220,150,${1-f})`;SK.circ(g,tx+(a2-.5)*30*f,ty+(hsh(a2*9)-.5)*30*f,1.6);g.fill()})}}
  /* chunks drifting into the separator */if(o.r>.05&&!RM)for(let i=0;i<5;i++){const u=(T*.12+i/5)%1,x=lerp(A.x-A.r*.9,st.x+70,u),y=lerp(A.y-20,st.y,u)+Math.sin(u*PI)*-60;g.fillStyle='#9aa1aa';g.fillRect(x-4,y-3,8,6)}}
 /* flights: landers from the Moon, tugs from the asteroid (along the dashed arcs to the spaceport) */
 for(const f of NE.flights){const u=ease(clamp(f.t/f.d,0,1)),moon=f.src==='moon',sx=moon?M.lpad.x:A.st.x+60,sy=moon?M.lpad.y-110:A.st.y-60,cx=moon?1300:1900,cy=moon?2700:2560,ex=NEG.pad.x,ey=WHMAX+10;
  const x=(1-u)*(1-u)*sx+2*(1-u)*u*cx+u*u*ex,y=(1-u)*(1-u)*sy+2*(1-u)*u*cy+u*u*ey;if(!inView(x,y,60))continue;if(moon)neLander(x,y,.8,true);else{g.fillStyle=NC_.white;SK.rr(g,x-22,y-10,44,20,8);g.fill();g.fillStyle='#ffc98a';SK.rr(g,x-14,y-7,20,14,4);g.fill();g.fillStyle=NC_.teal;g.fillRect(x+12,y-6,4,12)}}}
function neLander(x,y,s,burn){const g=ctx;g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#dfe7ec';g.lineWidth=3;g.beginPath();g.moveTo(-14,14);g.lineTo(-24,30);g.moveTo(14,14);g.lineTo(24,30);g.stroke();
 g.fillStyle=NC_.white;SK.rr(g,-18,-22,36,38,10);g.fill();g.strokeStyle='#9fb0bb';g.lineWidth=1.2;g.stroke();g.fillStyle=NC_.teal;g.fillRect(-18,-4,36,3);g.fillStyle='#2b333b';SK.rr(g,-8,-16,16,8,3);g.fill();
 if(burn){g.fillStyle='rgba(255,220,160,.85)';g.beginPath();g.moveTo(-7,16);g.lineTo(0,34+(RM?0:Math.random()*8));g.lineTo(7,16);g.closePath();g.fill()}g.restore()}
/* ---------- glow pass (lighter) ---------- */
function neGlow(){if(!NE_ON||!bandOn())return;const L=NEG.L;
 if(B_('strip')&&NE.strip.heat>.3&&inView(L.mel.x,L.y,600)){const k=NE.strip.heat;glowC(L.mel.x,L.y,90,C.molten,.25*k);glowC((L.cas0+L.cas1)/2,L.y,170,'#ffb36b',.16*k);glowC(L.st0+60,L.y,120,C.molten,.1*k);glowC(L.mel.x,L.y,60,NC_.teal,.12*k)}
 if(B_('lpad')&&(LOOK?laPort():NE.port.ev)){const ev=LOOK?laPort():NE.port.ev,u=clamp(ev.t/4,0,1),k=ev.k==='up'?u:1-u,p=NEG.pad;if(k<.95){glowC(p.x,p.y-k*40+40,90+120*k,'#ffd49a',.55*(1-k));if(!RM)glowC(p.x,p.y,(60+260*u)*(ev.k==='up'?1:.5),'#e6f6ff',.25*(1-u))}}
 for(const h of[[NEG.holoM,'moon'],[NEG.holoA,'ast']])if(B_(h[1]))glowC(h[0].x,h[0].y-10,70,NC_.teal,.18);
 if(!spaceOn())return;const M=NEG.moon,A=NEG.ast;
 if(B_('moon')&&NE.moon.r>.01&&NE.moon.heat>.45)for(let i=0;i<2+lv('mcell');i++)glowC(M.reac.x0+i*M.reac.dx,M.reac.y,70,C.molten,.3*NE.moon.heat);
 if(B_('ast')&&NE.ast.r>.01&&NE.ast.heat>.45){glowC(A.st.x,A.st.y,80,C.molten,.3*NE.ast.heat);if(NE.ast.r>.05)glowC(A.x,A.y,A.r+60,'#ff7a5a',.06)}
 glowC(M.earth.x,M.earth.y,M.earth.r*1.6,'#6fc0ff',.12)}
/* ---------- name plates in the space area (over everything; the plots on Earth have theirs on the floor) ---------- */
function neDrawOver(){if(LOOK&&LK.neDrawOver&&!LKX.neDrawOver)return LK.neDrawOver();if(!NE_ON||!spaceOn())return;const tag=(x,y,t,col,sub)=>{if(!inView(x+120,y,300))return;ctx.font=`800 11px ${FONT}`;const w=ctx.measureText(t).width+18;SK.box(ctx,x,y,w,20,col,null,10);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#111';ctx.fillText(t,x+w/2,y+10.5);
  if(sub){ctx.font=`700 11px ${FONT}`;const w2=ctx.measureText(sub).width+14;ctx.fillStyle='rgba(16,19,26,.9)';SK.rr(ctx,x+w+6,y,w2,20,7);ctx.fill();ctx.fillStyle=C.ui;ctx.fillText(sub,x+w+6+w2/2,y+10.5)}LOBS.push({x,y,w:w+300,h:20})};
 const nb=nextBuild(),M=NEG.moon,A=NEG.ast;
 tag(M.x0+40,NEG.sy0+30,B_('moon')?t_('MÅNEBASE')+' · '+(NO_()?'384 000':LD?'384'+LD.tho+'000':'384,000')+' km':t_('TOMT')+' · '+t_('MÅNEBASE'),B_('moon')?'#dfe5f0':'#7d8590',B_('moon')?neStatus('moon').t:nb&&nb.id==='moon'?t_('neste · {0}',kr(nb.cost)):'');
 if(B_('moon'))tag(1700,NEG.sy0+30,B_('ast')?t_('ASTEROIDERAFFINERI'):t_('TOMT')+' · '+t_('ASTEROIDERAFFINERI'),B_('ast')?'#ffb86b':'#7d8590',B_('ast')?neStatus('ast').t:nb&&nb.id==='ast'?t_('neste · {0}',kr(nb.cost)):'')}
/* ---------- tap-to-explain: things in the space area and on the new lines ---------- */
function neHit(wx,wy){if(!NE_ON||!bandOn())return null;const o=(id,x,y)=>({type:'ne',key:'ne:'+id,id,x,y}),L=NEG.L;
 if(spaceOn()&&wy>WHMAX){const M=NEG.moon,A=NEG.ast;if(hyp(wx-M.earth.x,wy-M.earth.y)<M.earth.r)return o('earth',M.earth.x,M.earth.y);
  if(B_('moon')&&hyp(wx-A.x,wy-A.y)<A.r*1.15)return o('asteroid',A.x,A.y);if(B_('ast')&&hyp(wx-A.st.x,wy-A.st.y)<200)return o('refinery',A.st.x,A.st.y);
  if(wx<M.x1&&wy>neHz(wx)+neLmb(wx)-40)return o(B_('moon')?'moonbase':'moon',wx,wy);return o('space',wx,wy)}
 if(B_('strip')&&Math.abs(wy-L.y)<60&&wx>L.mag0-10&&wx<L.coil0+4*L.cdx){const id=wx<L.mag1?'magazine':wx<L.tun1?'tundish':wx<L.cas1?'caster':wx<L.st1+20?'stands':wx<L.cool1?'cooling':'coilers';return o(id,wx,L.y)}
 if(B_('strip')&&Math.abs(wy-NEG.edge)<16&&wx>L.chute)return o(B_('mag')?'tube':'rail',wx,NEG.edge);
 if(B_('lpad')&&hyp(wx-NEG.pad.x,wy-NEG.pad.y)<NEG.pad.r)return o('pad',NEG.pad.x,NEG.pad.y);
 if(B_('moon')&&hyp(wx-NEG.holoM.x,wy-NEG.holoM.y)<NEG.holoM.r+10)return o('holom',NEG.holoM.x,NEG.holoM.y);if(B_('ast')&&hyp(wx-NEG.holoA.x,wy-NEG.holoA.y)<NEG.holoA.r+10)return o('holoa',NEG.holoA.x,NEG.holoA.y);
 if(B_('mag')&&(inR(wx,wy,NEG.hall.x0,NEG.hall.y0,NEG.hall.x1-NEG.hall.x0,NEG.hall.y1-NEG.hall.y0)||wx>NEG.hall.x1&&Math.abs(wy-NEG.etube)<18))return o('terminal',wx,wy);
 return null}
function neNums(id){const tm=v=>tf(v)+' t/min',R=neRates;switch(id){
 case'magazine':return t_('Plater {0}/{1} t',tf(S.ne.mag),MAGCAP);case'tundish':return tm(R.tund()*60)+' · '+upNums(UPm.tund);case'caster':return tm(R.belt()*60)+' · '+upNums(UPm.bspd);
 case'stands':return t_(B_('eroll')?'{0} valseverk':'{0} valseverk – endeløs valsing kommer',2+(B_('eroll')?4:0));case'cooling':case'coilers':return tm(R.coil()*60)+' · '+upNums(UPm.coiler);
 case'rail':case'tube':case'terminal':return t_('Pris: lastebil ×{0}',dsep(RELP(neOut()).toFixed(2)));case'pad':return(status('port')||{}).t||'';
 case'moonbase':case'holom':return(status('moon')||{}).t||'';case'refinery':case'holoa':case'asteroid':return(status('ast')||{}).t||'';default:return''}}
NE_ON=1;
/* the band / space may already be open in a loaded save: size the world, rebuild the solids and the floor once */
try{for(const k of['mag','cacc','reg','fe','met','lacc','tacc'])S.ne[k]=num(S.ne[k]);S.ne.mag=min(S.ne.mag,MAGCAP);S.ne.reg=min(S.ne.reg,REGCAP);S.ne.fe=min(S.ne.fe,FECAP);S.ne.met=min(S.ne.met,METCAP);
 S.ne.cacc=min(S.ne.cacc,COIL_T);S.ne.lacc=min(S.ne.lacc,LAND_T);S.ne.tacc=min(S.ne.tacc,TUG_T);rebuildSolids();if(bandOn())bakeFloor()}catch(e){}
