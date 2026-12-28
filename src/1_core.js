/* (22.12, Ørjan: "the way things were done on the Moon must be done in the whole game") THE LOOK. LK.<name> takes over the draw function
   <name> (the hook is the first thing in every draw…/fut… function); lkOld(name,…) draws the old one. LOOK=0 = the old look everywhere.
   The new drawings live in 5p_*.js and are visual only: no positions, hit areas, solids, saves or economy. */
var LOOK=1,LK={},LKX={};function lkOld(n,f,...a){const w=LKX[n];LKX[n]=1;try{return f(...a)}finally{LKX[n]=w}}
/* Molten Mill Idle: Steel Tycoon — Copyright (c) 2026 Studio.grane. All rights reserved. */
function start(){
'use strict';
if(window.__smeltOn)return;window.__smeltOn=1;
const $=i=>document.getElementById(i);
const cv=$('c'),ctx=cv.getContext('2d'),stage=$('stage');
let RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
const css=getComputedStyle(document.documentElement),C={};
'bg frame floor floor2 seam paint hazard ink steel steeld steell scrap rust molten moltenhi moltend arc vest vestl helmet helper skin coin ui uidim refrac truck good night panel shred kalk kull leg rebar wire prem water water2 ship rail locked danger o2 elek ildf gass vann tcore kokille slag hette bind valse'.split(' ').forEach(k=>C[k]=(css.getPropertyValue('--'+k)||'').trim()||'#888888');
const PI=Math.PI,TAU=PI*2,hyp=Math.hypot,min=Math.min,max=Math.max,floor=Math.floor;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const ease=t=>{t=clamp(t,0,1);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
const seeded=s=>()=>(s=(s*16807)%2147483647,(s-1)/2147483646);
const hsh=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const HX={};const hx=c=>{if(HX[c])return HX[c];let h=c.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16)||0;return HX[c]=[n>>16&255,n>>8&255,n&255]};
/* colour strings are cached: mix() per (a, b, t to 1/64) and rgba() per (colour, alpha to 1/200) – they are called hundreds of times a frame */
const MIXC=new Map(),RGBC=new Map();
const mix=(a,b,t)=>{const q=Math.round(t*64),k=a+b+q;let s=MIXC.get(k);if(s)return s;const A=hx(a),B=hx(b),f=q/64;s='rgb('+Math.round(A[0]+(B[0]-A[0])*f)+','+Math.round(A[1]+(B[1]-A[1])*f)+','+Math.round(A[2]+(B[2]-A[2])*f)+')';if(MIXC.size>20000)MIXC.clear();MIXC.set(k,s);return s};
const rgba=(c,a)=>{const q=Math.round(a*200),k=c+q;let s=RGBC.get(k);if(s)return s;const A=hx(c);s=`rgba(${A[0]},${A[1]},${A[2]},${q/200})`;if(RGBC.size>20000)RGBC.clear();RGBC.set(k,s);return s};
/* language: English, and since 28.12.2026 the languages in src/lang/ (docs/LANGUAGES.md). The Norwegian texts stay in the code as
   the keys of the English dictionary (1i_i18n); the other languages are keyed by the ENGLISH text. LD = the dictionary in use, null
   in English: then nothing below does anything else than before. An old saved choice (molten.lang='no') is ignored and removed. */
let LANG='en',LD=null;try{localStorage.removeItem('molten.lang')}catch(e){}
const NO_=()=>LANG==='no';
/* studio kit (studio-kit/runtime): anonymous play stats + Send feedback. Only when the kit is in the page – the Node
   test harness and game.html have no window.Studio, and then this does nothing. */
const KIT=()=>{try{return window.Studio&&window.Studio.stats?window.Studio:null}catch(e){return null}};
let KIT_ERA=-1;
function kitEv(k,d){const s=KIT();if(s)try{s.stats.event(k,d||{})}catch(e){}}
/* progress events (a few per run, so the stats show how far players get): first upgrade, first helper, new era,
   tapped heats 1/10/50. Detected from the game state (lv/era/heats) – nothing extra is saved. Sent at once (flush),
   because a phone app can be closed before the kit's 30 s flush. */
const kitMin=()=>Math.round((S.st&&S.st.play||0)/60);
function kitProg(k,d){const s=KIT();if(!s)return;try{s.stats.event(k,Object.assign({heats:S.heats,works:(S.pres&&S.pres.n||0)+1,min:kitMin()},d||{}));s.stats.flush()}catch(e){}}
function kitBuy(d){/* called before the level goes up */if(!KIT()||(d.kind!=='up'&&d.kind!=='hire'))return;
 const helper=d.kind==='hire'||!!d.u.person,ids=helper?Object.keys(HIRE).map(k=>HIRE[k].id).concat(UP.filter(u=>u.person).map(u=>u.id)):UP.filter(u=>!u.person).map(u=>u.id);
 if(!ids.some(i=>lv(i)>0))kitProg(helper?'first-helper':'first-upgrade',{id:helper?(d.h?d.h.id:d.u.id):d.u.id})}
let KIT_T=0,KIT_H=-1;
function kitTick(dt){if(!KIT())return;KIT_T+=dt;if(KIT_T<2)return;KIT_T=0;
 const e=era();if(KIT_ERA<0)KIT_ERA=e;else if(e>KIT_ERA){KIT_ERA=e;kitProg('era',{era:e})}
 const h=S.heats||0;if(KIT_H>=0&&h>KIT_H)for(const m of [1,10,50])if(KIT_H<m&&h>=m)kitProg('heats',{n:m});KIT_H=h}
/* number format — Norwegian: 9 999 · 12,5k · 3,2 mill · 1,1 mrd · English: 9,999 · 12.5k · 3.2M · 1.1B */
const dsep=s=>NO_()?s.replace('.',','):LD?s.replace('.',LD.dec):s;
const dec=v=>{let s=v>=100?floor(v)+'':v>=10?(floor(v*10)/10).toFixed(1):(floor(v*100)/100).toFixed(2);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return dsep(s)};
const fmt=n=>{n=floor(+n||0);const a=Math.abs(n),sg=n<0?'−':'',no=NO_();
 if(a<1e4)return sg+(''+a).replace(/\B(?=(\d{3})+(?!\d))/g,no?' ':LD?LD.tho:',');if(a<1e6)return sg+dec(a/1e3)+'k';if(a<1e9)return sg+dec(a/1e6)+(no?' mill':'M');if(a<1e12)return sg+dec(a/1e9)+(no?' mrd':'B');
 /* late eras and New Mill multipliers pass $1T: short-scale suffixes on (it used to stay on T: "$1000000T"), then e-notation */
 if(!isFinite(a))return sg+'∞';const SU=no?[' bill',' brd',' trill',' trd',' kvadr',' kvd',' kvint',' kvintd']:['T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
 let i=max(0,floor(Math.log10(a)/3)-4),m=a/Math.pow(10,12+3*i);if(m>=1000){m/=1000;i++}else if(m<1&&i>0){m*=1000;i--}if(i<SU.length)return sg+dec(m)+SU[i];
 const ex=floor(Math.log10(a));return sg+dsep((floor(a/Math.pow(10,ex)*100)/100).toFixed(2).replace(/0+$/,'').replace(/\.$/,''))+'e'+ex};
/* money: "1 234 kr" (Norwegian) or "$1,234" (English); suf is a unit after it, e.g. '/min' or '/t' */
const kr=(n,suf)=>{suf=suf||'';const s=fmt(n);if(NO_())return s+' kr'+suf;return s[0]==='−'?'−$'+s.slice(1)+suf:'$'+s+suf};
const CUR=()=>NO_()?'kr':'$';
/* price per tonne, one decimal – same format as the menu price list */
const krT=v=>NO_()?L1(v)+' kr/t':'$'+L1(v)+'/t';
const FONT='Rubik,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const L1=v=>dsep((Math.round(v*10)/10).toFixed(1));
const tf=v=>v>=100?fmt(v):v>=10?L1(v):dsep((Math.round(v*100)/100).toFixed(2));

/* ---------- world: one production line running left → right, every station in its own tinted zone ----------
   spine y=600; supply plants for the furnace in a blue zone above it; downstream stations follow to the right,
   utlasting (rail + quay) at the far right. */
/* WX0 is the grid / floor origin (the Phase 4 plots left of the ironworks included); WXL is the walkable left edge:
   -760 until the hydrogen plant's plot opens (the build after the quay), then the world grows to the left */
const WX0=-1620,WXL0=-760,WW=4300,WH0=1140,WHM=1560,WHMAX=2400,CY=600,QX=3560,QY=850;
/* Phase 6 (2060 →, 5g_new_eras.js): the Earth band y 1560–2400 under the whole works opens for walking; below it (y 2440–WHS) lies
   the space area (Moon base, asteroid refinery) – only seen, never walked (WH grows to WHS once the spaceport stands) */
const WHS=3400;
/* Phase 5: the world grows down to 2400 in a column under the Phase 4 plots only (x < OUTX); the rest stays 1560 tall */
const OUTX=-744;
let WXL=WXL0;
/* the world grows downward when the first old plant is mothballed: a strip of reserve plots + the control room (y 1132–1536) */
let WH=WH0;
/* v6: the integrated works start at the far left: ore + coke → råjernsovn → råjern by torpedo car to the steel furnace */
const ZONES=[
 {id:'rjsup',x0:-744,y0:24,x1:8,y1:300,col:'#8ab4e8',n:'FORSYNING · RÅJERN',sup:1,rj:1},
 {id:'rj',x0:-744,y0:316,x1:8,y1:1116,col:'#ff5a3c',n:'RÅJERNSVERK',rj:1},
 {id:'skrap',x0:24,y0:316,x1:540,y1:1116,col:'#d08a4f',n:'SKRAPPLASS'},
 {id:'sup',x0:556,y0:24,x1:1044,y1:300,col:'#6fb7ff',n:'FORSYNING · OVN',sup:1},
 {id:'ovn',x0:556,y0:316,x1:1044,y1:1116,col:'#ff7a1a',n:'SMELTEVERK'},
 {id:'lf',x0:1060,y0:316,x1:1300,y1:940,col:'#b48cff',n:'ØSEOVN',b:'lf'},
 {id:'blokk',x0:1316,y0:24,x1:1780,y1:556,col:'#5fd38d',n:'BLOKKSTØPING'},
 {id:'strang',x0:1316,y0:572,x1:1780,y1:1116,col:'#ff6b6b',n:'STRANGGJUTING',b:'strang'},
 {id:'salg1',x0:1796,y0:316,x1:2000,y1:940,col:'#ffcf33',n:'SALG',sale:1},
 {id:'gjv',x0:2016,y0:316,x1:2290,y1:940,col:'#ff9f45',n:'GJENNOMVARMING',b:'vv'},
 {id:'vv',x0:2306,y0:316,x1:2900,y1:940,col:'#c9d0d8',n:'VALSEVERK',b:'vv'},
 {id:'tc',x0:2916,y0:316,x1:3140,y1:940,col:'#4dd0c8',n:'BRÅKJØLING',b:'tc'},
 {id:'stel',x0:2306,y0:24,x1:3140,y1:300,col:'#c39bff',n:'VALSTRÅD',b:'stel'},
 {id:'nett',x0:3156,y0:24,x1:3520,y1:420,col:'#9bd35f',n:'NETTVERK',b:'nett'},
 {id:'salg2',x0:3156,y0:436,x1:3520,y1:744,col:'#ffcf33',n:'SALG 2',b:'stel',sale:1},
 {id:'kob',x0:3156,y0:760,x1:3520,y1:1116,col:'#ef8ad6',n:'KLIPP OG BØY',b:'kob'},
 {id:'utlast',x0:3536,y0:24,x1:4280,y1:1116,col:'#ffcf33',n:'UTLASTING',b:'tog',sale:1},
 /* reserve plots for mothballed plants (b:'mb' keeps them out of the station logic; shown only while a plant stands there) */
 {id:'mbp0',x0:609,y0:1132,x1:1044,y1:1536,col:'#8d96a3',n:'RESERVETOMT',b:'mb',mbp:1},
 {id:'mbp1',x0:1316,y0:1132,x1:1780,y1:1536,col:'#8d96a3',n:'RESERVETOMT',b:'mb',mbp:1},
 {id:'mbp2',x0:158,y0:1132,x1:593,y1:1536,col:'#8d96a3',n:'RESERVETOMT',b:'mb',mbp:1},
 {id:'mbp3',x0:-293,y0:1132,x1:142,y1:1536,col:'#8d96a3',n:'RESERVETOMT',b:'mb',mbp:1},
 {id:'mbp4',x0:-744,y0:1132,x1:-309,y1:1536,col:'#8d96a3',n:'RESERVETOMT',b:'mb',mbp:1},
 /* the control room for the furnace, ladle crane and caster (arc-furnace eras) */
 {id:'cr',x0:1060,y0:1132,x1:1300,y1:1536,col:'#7fe0ff',n:'KONTROLLROM',b:'mb',cr:1},
 /* Phase 3 (modern eras): the endless cast-to-rebar line in the band under the rolling mill, and below it casting tech,
    by-products and the robot cells (the lower strip exists from the arc-furnace era on). on() = the plot is shown and its pads open. */
 {id:'endl',x0:1796,y0:956,x1:3140,y1:1236,col:'#ffa04a',n:'ENDELØS LINJE',on:()=>AUTO()&&B_('vv')&&B_('strang')},
 {id:'qa',x0:1796,y0:1252,x1:2290,y1:1536,col:'#7fd6ff',n:'STØPETEKNIKK',on:()=>AUTO()&&B_('strang')},
 {id:'byp',x0:2306,y0:1252,x1:3140,y1:1536,col:'#9be08a',n:'BIPRODUKTER',on:()=>AUTO()},
 {id:'rob',x0:3156,y0:1132,x1:3520,y1:1536,col:'#f0a0ff',n:'ROBOTCELLER',on:()=>AUTO()&&lv('endless')>0},
 /* Phase 4 (2030 →): a new plot left of the old ironworks – the hydrogen direct-reduction plant on top, the electric smelting
    furnace under it. The DRI gallery runs in the gaps between the old plots to the conveyor-fed arc furnace. */
 {id:'dri',x0:-1604,y0:24,x1:-776,y1:596,col:'#7ad7c2',n:'HYDROGEN-DRI',b:'h2',mbu:'dri'},
 {id:'esf',x0:-1604,y0:612,x1:-776,y1:1116,col:'#ff9b5a',n:'ELEKTRISK SMELTEOVN',b:'esf',mbu:'esf'},
 /* Phase 5 (2040 →): a column of new plots under the electric smelting furnace – molten oxide electrolysis, the hydrogen plasma
    reactor and low-temperature electrowinning. The transfer line runs up the corridor east of them (x −812 / −784). */
 {id:'moe',x0:-1604,y0:1132,x1:-836,y1:1536,col:'#f2b84b',n:'SMELTEELEKTROLYSE',b:'moe',mbu:'moe'},
 {id:'pls',x0:-1604,y0:1552,x1:-836,y1:1956,col:'#d08cff',n:'PLASMAREAKTOR',b:'pls',mbu:'pls'},
 {id:'ew',x0:-1604,y0:1972,x1:-836,y1:2376,col:'#5cc8e8',n:'KALD ELEKTROLYSE',b:'ew'},
 /* Phase 6 (2060 →): one row of tall plots in the Earth band under the whole works (5g_new_eras.js). The Moon base and the asteroid
    refinery are run from their control plots here; the plants themselves stand in the space area below (drawn, not walkable). */
 {id:'strip',x0:-728,y0:1572,x1:1044,y1:2376,col:'#3fd8e6',n:'BÅNDSTØPING',b:'strip',ne:1},
 {id:'port',x0:1060,y0:1572,x1:1780,y1:2376,col:'#9fb8ff',n:'ROMHAVN',b:'lpad',ne:1},
 {id:'moon',x0:1796,y0:1572,x1:2290,y1:2376,col:'#dfe5f0',n:'MÅNEDRIFT',b:'moon',ne:1},
 {id:'ast',x0:2306,y0:1572,x1:2900,y1:2376,col:'#ffb86b',n:'ASTEROIDEDRIFT',b:'ast',ne:1},
 {id:'mag',x0:2916,y0:1572,x1:3520,y1:2376,col:'#7ef0c8',n:'MAGLEV-TERMINAL',b:'mag',ne:1}];
const ZN=Object.fromEntries(ZONES.map(z=>[z.id,z]));
const inZone=(z,x,y,m)=>{m=m||0;return x>=z.x0+m&&x<=z.x1-m&&y>=z.y0+m&&y<=z.y1-m};
const POS={
 y0:{x:150,y:500},y1:{x:150,y:900},drop:{x:440,y:600},start:{x:330,y:600},
 F:{x:800,y:600},tap:{x:990,y:600},tapPad:{x:990,y:448},park:[{x:990,y:704},{x:990,y:800}],
 pot:{x:800,y:812},rack:{x:648,y:812},slagp:{x:690,y:1036},elek:{x:870,y:1046},valve:{x:880,y:236},
 lf:{x:1180,y:600},bins:{x:1180,y:420},
 /* ladle car (from the ladle furnace on): rails along y 600 from under the tap past the ladle furnace to the empty-ladle stand */
 stand:{x:1262,y:600},rail:{x0:954,x1:1296,w0:1024,w1:1112},/* w0…w1: the pedestrian crossing over the track */
 pit:{x:1535,y:300},pitL:{x:1535,y:214},koklag:{x:1400,y:104},kokv:{x:1724,y:104},plate:{x:1366,y:300},kanal:{x:1528,y:108},hette:{x:1630,y:108},
 tur:[{x:1385,y:770},{x:1385,y:930}],strang:{x:1440,y:690},bed:{x:1705,y:830},
 bil1:{x:1898,y:452},truck1:{x:1898,y:690},
 gjv:{x:2155,y:600},gjvIn:{x:2074,y:810},
 vv:{x:2470,y:600},kb:{x:2768,y:600},tc:{x:3028,y:600},
 stel:{x:2700,y:150},nett:{x:3330,y:200},nettIn:{x:3210,y:330},bil2:{x:3214,y:590},truck2:{x:3392,y:590},kob:{x:3340,y:950},kobIn:{x:3210,y:840},
 tog:{x:3700,y:440},kai:{x:3700,y:764},railY:300,
 /* råjernsverk */
 rjF:{x:-300,y:560},skip:{x:-480,y:690},ore:{x:-590,y:900},rjsale:{x:-300,y:1020},rjsw:{x:-56,y:1062},
 tapRJ:{x:-110,y:692},hmL:{x:668,y:756},torpA:692,torpB:722,torpX0:-110,torpX1:550,oreTrainY:1082};
const CRNX={malm:{x0:-716,x1:-424,y0:620,y1:1050,park:{x:-560,y:1010}}};
/* overhead cranes: bridge runs along x between rails at the zone's top and bottom edge */
const CRN={
 skrap:{x0:56,x1:512,y0:330,y1:1100,park:{x:300,y:440}},
 ose:{x0:930,x1:1770,y0:40,y1:1100,park:{x:1240,y:470}},
 mag:{x0:1600,x1:2120,y0:590,y1:1100,park:{x:1860,y:900}},malm:CRNX.malm};
/* Phase 3 geometry: the endless line (along y), casting-tech cabinets, by-product plants, robot cells, scrap sorting line */
const ELG={y:1040,bend:1790,loop0:1806,loop1:1870,heat0:1884,heat1:1958,st0:2000,stN:8,stD:36,q0:2300,q1:2430,gauge:2452,shear:2478,bund0:2700,bund1:2764,end:2770};
const QAX=[1836,1914,1992,2070,2148],QAY=1350;
const BYPG={slag:{x0:2330,x1:2580},heat:{x0:2616,x1:2830},co2:{x0:2866,x1:3112},y0:1296,y1:1404};
const ROBG={bend:{x:3196,y:1160,w:150,h:96},weld:{x:3340,y:1236,w:160,h:150}};
const SORTG={x0:60,x1:420,y:1072};
/* Phase 4 geometry (the plot left of the ironworks): electrolyser hall, H₂ tanks (later a rock cavern), the shaft furnace and its
   steam stack, the hot DRI bin, the pellet yard with its rail siding; the DRI gallery runs east in the gaps between the old plots
   (y 308 between the ironworks' supply strip and the ironworks, x 16 between the ironworks and the scrap yard) to the charging
   conveyor. The electric smelting furnace: a long rectangular hearth with six electrodes in a row, DRI bins above it, slag tapped
   at the west end, hot metal at the east end into the torpedo cars (track A, y 692) that run to the restarted LD converter. */
const P4G={hall:{x0:-1584,y0:70,x1:-1256,y1:262},tank:[{x:-1170,y:116,r:30},{x:-1170,y:196,r:30}],cav:{x:-1222,y:238,w:112,h:40},
 shaft:{x:-930,y:216,R:54},stack:{x:-820,y:96},bin:{x:-1040,y:418,r:28},yard:{x0:-1584,y0:294,x1:-1270,y1:496},pile:{x:-1430,y:408},rail:318,
 belt:[[-1290,404],[-984,236]],gal:[[-1012,418],[-760,418],[-760,308],[16,308],[16,600],[64,600]],feed:[[-1040,446],[-1040,648],[-1316,648]]};
const ESFG={x0:-1380,x1:-952,y0:718,y1:822,cy:770,tapX:-880,bins:[-1300,-1166,-1032],binY:670,slag:{x:-1462,y:770},trafo:{x0:-1330,x1:-1000,y:846,h:30}};
const TWINP={x:1180,y:1372};
/* Phase 5 geometry. MOE: transformer/rectifier yard at the west end, the cell hall with up to 12 cells in a row (busbars along
   both walls, a heated launder along the south wall to the tap at the east end), the O₂ unit east of the hall.
   Plasma: ore-fines silo, the round reactor with its plasma torches, the steam condenser; H₂ and water pipes run up the plant fence
   (x −1600 / −1607) to the electrolyser hall. Electrowinning: dissolution tank, rectifier, the tank house (3 rows), the plate stacker.
   tap = where the plant fills the transfer car (track A, x −812). */
const P5G={A:-812,B:-784,
 moe:{yx0:-1580,yx1:-1500,hx0:-1490,hx1:-950,hy0:1186,hy1:1404,cy0:1214,cy1:1360,pitch:45,o2:{x:-917,y:1240,r:22},tapY:1396,fill:1400,desk:{x:-1010,y:1462}},
 pls:{silo:{x:-1500,y:1690,r:36},R:{x:-1210,y:1745,r:84},cond:{x0:-1070,y0:1620,x1:-960,y1:1700},stack:{x:-1015,y:1612},tapY:1775,fill:1775},
 ew:{leach:{x:-1530,y:2090,r:40},rect:{x0:-1585,y0:2150,x1:-1490,y1:2240},hx0:-1470,hx1:-960,hy0:2030,hy1:2266,stack:{x:-905,y:2240},fill:2240}};
/* Consteel line (era 5), left → right along the spine: open charging section in the scrap yard (pan conveyor, loaded by the
   magnet crane) → dynamic seal → preheating tunnel (the off-gas leaves at its charging end, dx) → connecting car into the shell.
   The gas cleaning (drop-out box → bag filter → fan → stack) stands in the free strip above the scrap yard. */
const CSG={x0:58,xc:344,xs:382,xt:672,xf:744,y:600,w:40,hw:34,dx:404,dw:34,gy:262};
const TROBP={x:868,y:726};
const SLAGP={x:800,y:812,w:96,h:72};/* slag pit under the slag door (Consteel) *//* temperature-measuring robot beside the slag door */
/* scrap-yard layout per era: the Consteel line runs through the yard, so pile 1 moves up, the pads move down */
const LAY0={y0:{x:150,y:500},drop:{x:440,y:600},post:{x:490,y:840},row:[[296,414],[374,414],[452,414],[296,506],[374,506],[452,506],[382,930]],x1:512,park:{x:300,y:440}},
 LAY5={y0:{x:150,y:450},drop:{x:212,y:672},post:{x:486,y:1046},row:[[296,746],[374,746],[452,746],[296,838],[374,838],[452,838],[382,930]],x1:330,park:{x:96,y:600}};

/* ---------- products (everything is sellable). Price per tonne follows the research ladder:
   masseljern ~0,75 → skrap 1,0 → emne ~1,4 → armering ~1,8 → valstråd ~1,85 → nett ~2,0 → klipp og bøy ~2,2 (× 7,5 kr) ---------- */
const PR={
 pig:{n:'Masseljern',p:5.6,z:'rj',pile:{x:-110,y:946},col:'#9a8f86'},
 ingot:{n:'Støpeblokk',p:10.5,z:'blokk',pile:{x:1712,y:300},col:'#e8b04a'},
 billet:{n:'Emne',p:10.5,z:'strang',pile:{x:1705,y:1052},col:'#ff5d5d'},
 rebar:{n:'Armeringsstål',p:13.5,z:'vv',pile:{x:2790,y:866},col:'#b9c1cb'},
 tcore:{n:'Bråkjølt armering',p:14.25,z:'tc',pile:{x:3086,y:850},col:'#6fb7ff'},
 coil:{n:'Valstråd',p:13.9,z:'stel',pile:{x:3070,y:244},col:'#c39bff'},
 mesh:{n:'Armeringsnett',p:15,z:'nett',pile:{x:3456,y:330},col:'#9bd35f'},
 bent:{n:'Bøyd armering',p:16.5,z:'kob',pile:{x:3456,y:1050},col:'#4dd0c8'},
 /* Phase 3: rebar straight off the endless line (no reheating), and welded rebar cages from the robot cells */
 ebar:{n:'Endeløs armering',p:14.6,z:'endl',pile:{x:2830,y:1150},col:'#ffb36b'},
 cage:{n:'Armeringskurv',p:19,z:'rob',pile:{x:3446,y:1460},col:'#f0a0ff'},
 /* Phase 6 line products (never carried, not in PRK): sold straight from their line at the best export price (5g_new_eras.js) */
 scoil:{n:'Stålkveil',p:34,z:'strip',col:'#8fe3ff'},lsteel:{n:'Romstål',p:120,z:'moon',col:'#e6ecff'},feni:{n:'Nikkelstål fra asteroide',p:160,z:'ast',col:'#ffc98a'},
 slag:{n:'Slagg (pukk)',p:.6}};
const PRK=['pig','ingot','billet','rebar','tcore','coil','mesh','bent','ebar','cage'];
const KNAME={scrap:'skrap',ore:'malm',pig:'masseljern',slag:'slagg',elek:'elektroder',kokk:'kokiller',kokv:'varme kokiller',kanal:'kanalstein',hette:'varmholdsmasse',ingot:'støpeblokker',billet:'emner',rebar:'armeringsstål',tcore:'Bråkjølt armering',coil:'valstråd',mesh:'armeringsnett',bent:'bøyd armering',ebar:'endeløs armering',cage:'armeringskurver'};

/* ---------- steel furnace eras (same plot), following the works' history: Bessemer → SM → LD → [Omlegging] → arc furnaces.
   type conv = converter (charge råjern + skrap, blow, tilt to tap), sm = open hearth, eaf = arc furnace.
   hm = [min, max] share of hot metal (råjern) in the charge; the rest is scrap. Time compressed. ---------- */
const ERA=[
 {n:'Bessemer-konverter',k:'BESSEMER',yr:1880,type:'conv',cap:10,blow:9,ref:1,ch:'conv',req:[],fb:.7,elek:0,slag:0,heel:0,tap:'mouth',pu:'s blåsing',tt:'≈20 min',hm:[.9,1]},
 {n:'Siemens-Martin-ovn',k:'SM-OVN',yr:1910,type:'sm',cap:16,P:34,E:1000,ref:4,ch:'box',req:['kalk'],fb:.7,elek:0,slag:0,heel:0,tap:'hole',pu:'MW gass',tt:'≈8 t',hm:[.35,.6]},
 {n:'LD-konverter',k:'LD-KONVERTER',yr:1960,type:'conv',cap:30,blow:9,ref:1,ch:'conv',req:['kalk','o2'],fb:.6,elek:0,slag:7,heel:0,tap:'mouth',pu:'s blåsing',tt:'≈40 min',hm:[.75,.85]},
 {n:'Lysbueovn',k:'LYSBUEOVN',yr:1975,type:'eaf',cap:40,P:52,E:600,ref:3,ch:'bucket',cd:3,req:['kalk','o2'],fb:.6,elek:22,slag:6,heel:0,tap:'spout',pu:'MVA',tt:'≈2 t',hm:[0,0]},
 {n:'UHP-lysbueovn',k:'UHP-LYSBUEOVN',yr:1985,cap:60,type:'eaf',P:85,E:420,ref:2.5,ch:'bucket',cd:1.6,req:['kalk','o2','kull'],fb:.45,elek:45,slag:12,heel:.08,tap:'ebt',pu:'MVA',tt:'<60 min',hm:[0,0]},
 {n:'Båndchargert ovn',k:'BÅNDOVN',yr:1995,cap:90,type:'eaf',P:120,E:340,ref:1,ch:'belt',req:['kalk','o2','kull'],fb:.45,elek:75,slag:22,heel:.45,tap:'ebt',pu:'MVA',tt:'≈40 min',hm:[0,0]},
 /* Phase 4: the same conveyor-fed arc furnace, now also fed hot direct-reduced iron (DRI) from the hydrogen shaft furnace */
 {n:'Hydrogen-DRI',k:'DRI-BÅNDOVN',yr:2030,cap:90,type:'eaf',P:140,E:340,ref:1,ch:'belt',req:['kalk','o2','kull'],fb:.45,elek:75,slag:22,heel:.45,tap:'ebt',pu:'MVA',tt:'≈40 min',hm:[0,0],gate:'h2'},
 /* the electric smelting furnace melts DRI to green hot metal; the restarted LD converter refines it with some scrap */
 {n:'Elektrisk smelteovn',k:'LD-KONVERTER',yr:2035,type:'conv',cap:48,blow:12,ref:1,ch:'conv',req:['kalk','o2'],fb:.6,elek:0,slag:22,heel:0,tap:'mouth',pu:'s blåsing',tt:'≈40 min',hm:[.6,.85],needs:['ld'],gate:'esf'},
 /* Phase 5: liquid steel comes from the new plant by transfer car and is poured into an induction holding furnace in the melt
    shop, which taps it into the casting ladles (eras 8–9). In era 10 the same furnace melts the iron plates from the tank house. */
 {n:'Smelteelektrolyse',k:'HOLDEOVN',yr:2040,type:'hold',cap:48,P:0,E:0,ref:.6,ch:'none',req:[],fb:.6,elek:0,slag:0,heel:0,tap:'ind',pu:'MW',tt:'≈6 s',hm:[0,0],gate:'hold'},
 {n:'Hydrogenplasma',k:'HOLDEOVN',yr:2045,type:'hold',cap:48,P:0,E:0,ref:.6,ch:'none',req:[],fb:.6,elek:0,slag:0,heel:0,tap:'ind',pu:'MW',tt:'≈6 s',hm:[0,0],needs:['dri'],gate:'pls'},
 {n:'Kald elektrolyse',k:'INDUKSJONSOVN',yr:2050,type:'ind',cap:90,P:320,E:550,ref:1,ch:'plate',req:[],fb:.45,elek:0,slag:0,heel:.45,tap:'ind',pu:'MW',tt:'≈40 min',hm:[0,0],gate:'ind'},
 /* Phase 6 (5g_new_eras.js): the melt shop keeps the induction furnace; each era adds a new line or outlet beside it */
 ...[['Båndstøping',2060,'strip'],['Maglev-frakt',2070,'mag'],['Månebase',2085,'moon'],['Asteroideraffineri',2100,'ast']].map(([n,yr,gate])=>({n,k:'INDUKSJONSOVN',yr,type:'ind',cap:90,P:320,E:550,ref:1,ch:'plate',req:[],fb:.45,elek:0,slag:0,heel:.45,tap:'ind',pu:'MW',tt:'≈40 min',hm:[0,0],gate}))];
ERA.forEach(e=>{e.needs=e.needs||[]});
const SUPC={kalk:.7,o2:1.4,kull:5},SUPN={kalk:'kalk/dolo',o2:'oksygen',kull:'kull',koks:'koks',cowper:'cowpere'};
/* råjernsovn on its own plot: coke blast furnace → electric pig-iron furnace (Søderberg electrodes, closed top) */
const RJE=[{n:'Koksmasovn',k:'MASOVN',yr:1880,rate:.24},{n:'Elektrisk råjernsovn',k:'EL-RÅJERNSOVN',yr:1965,rate:.75}];
/* the year the works are in: set by the steel furnace era (the electric smelter arrives in between) */
const year=()=>max(E_().yr,rjEra()&&!rjClosed()?RJE[1].yr:0);
const RJSUPC={koks:.2,cowper:.2};

/* ---------- phases: one build at a time, always the next one in this list ---------- */
/* costs in design dollars (shown × DEFT, see ECONOMY SCALE at BASEP). v7.13 pacing: tuned so the harness bot (no ads, offline or
   contracts) waits ~30–60 min per build from the caster on – era 10 after ~16 h, the last build after ~22 h */
const BUILDS=[
 {id:'sm',sn:'SM-ovn',n:'Siemens-Martin-ovn',z:'ovn',cost:450,x:990,y:1040,era:1,d:'Råjern og skrap i kasser – større charger, men trenger kalk.'},
 {id:'lf',sn:'Øseovn',n:'Øseovn',z:'lf',cost:1000,x:1180,y:600,d:'Legeringer og temperatur i øsa gir bedre kvalitet og høyere pris.'},
 {id:'ld',sn:'LD-konverter',n:'LD-konverter',z:'ovn',cost:3000,x:990,y:1040,era:2,d:'Rent oksygen gjennom en lanse ovenfra. Mye råjern, litt skrap.'},
 {id:'strang',sn:'Strang',n:'Stranggjuting',z:'strang',cost:3500,x:1545,y:840,d:'Samme pris, men 97 % utbytte i stedet for ca. 85 %.'},
 {id:'vv',sn:'Valseverk',n:'Valseverk',z:'gjv',cost:3e4,x:2155,y:600,d:'Gjennomvarmingsovn og valselinje: emner blir armeringsstål.'},
 {id:'elrj',sn:'El-råjernsovn',n:'Elektrisk råjernsovn',z:'rj',cost:1.15e5,x:-640,y:440,rjEra:1,d:'Tre Søderberg-elektroder og lukket topp. Koksen er bare reduksjonsmiddel – energien er strøm.'},
 {id:'tog',sn:'Jernbane',n:'Jernbane',z:'utlast',cost:8e5,x:3700,y:440,d:'Toget betaler mer per tonn enn lastebilen.'},
 {id:'eaf1',sn:'Omlegging',n:'Omlegging: lysbueovn',z:'ovn',cost:3e6,x:990,y:1040,era:3,d:'Råjernsverket legges ned. Stålet lages av skrap i lysbueovn.'},
 {id:'uhp',sn:'UHP-ovn',n:'UHP-lysbueovn',z:'ovn',cost:8.5e6,x:990,y:1040,era:4,d:'Vannkjølte paneler, stor trafo, O₂-lanser og kullinjeksjon.'},
 {id:'tc',sn:'Bråkjøling',n:'Bråkjøling',z:'tc',cost:3e7,x:3028,y:600,d:'Bråkjøling gir B500-armering uten dyre legeringer.'},
 {id:'stel',sn:'Valstråd',n:'Valstråd',z:'stel',cost:1.5e8,x:2700,y:150,d:'Ferdigblokk, leggehode og kjølebane. Med egen lastebil.'},
 {id:'nett',sn:'Nettverk',n:'Nettverk',z:'nett',cost:3.3e8,x:3330,y:200,d:'Valstråd sveises til armeringsnett.'},
 {id:'consteel',sn:'Båndchargering',n:'Båndchargert ovn',z:'ovn',cost:7e8,x:990,y:1040,era:5,d:'Kontinuerlig chargering med forvarmingstunnel og flat bad.'},
 {id:'kob',sn:'Klipp og bøy',n:'Klipp og bøy',z:'kob',cost:1.9e9,x:3330,y:950,d:'Ferdig bøyd armering per byggeprosjekt.'},
 {id:'kai',sn:'Kai',n:'Kai',z:'utlast',cost:3.3e9,x:3700,y:764,d:'Skip gir best pris for eksport.'},
 /* Phase 4 */
 {id:'h2',sn:'Hydrogen-DRI',n:'Hydrogen-DRI-anlegg',z:'dri',cost:7.5e9,x:-1100,y:470,era:6,d:'Elektrolyse lager hydrogen som reduserer jernmalmpellets til DRI. Varm DRI mates inn i båndovnen.'},
 {id:'esf',sn:'El. smelteovn',n:'bygg§Elektrisk smelteovn',z:'esf',cost:9.5e9,x:-1100,y:960,d:'Smelter DRI til grønt råjern. Start LD-konverteren igjen for å raffinere det.'},
 /* Phase 5: each new plant is built on its plot first (and can be upgraded), then the melt shop (or the H₂ plant) is switched over */
 {id:'moe',sn:'Cellehall',n:'Smelteelektrolyse',z:'moe',cost:8e9,x:-1220,y:1300,after:()=>ldRun(),d:'En lang hall med elektrolyseceller: likestrøm splitter jernmalm til flytende stål og oksygen.'},
 {id:'hold',sn:'Holdeovn',n:'Holdeovn',z:'ovn',cost:8.5e9,x:990,y:1040,era:8,d:'En induksjonsovn i stålverket tar imot stålet fra cellehallen og tapper det i støpeøsene. LD-konverteren legges ned.'},
 {id:'pls',sn:'Plasmareaktor',n:'Hydrogenplasma-reaktor',z:'pls',cost:1.4e10,x:-1220,y:1740,d:'Malmstøv blåses inn i en lysbue av hydrogenplasma: flytende stål og vanndamp. Start elektrolysørene igjen for hydrogenet.'},
 {id:'ew',sn:'Karhall',n:'Kald elektrolyse',z:'ew',cost:8e9,x:-1220,y:2160,after:()=>era()>=9,d:'Jern felles ut som plater i lunkne kar. Roboter høster platene; de smeltes i en induksjonsovn.'},
 {id:'ind',sn:'Induksjonsovn',n:'Induksjonsovn',z:'ovn',cost:1.65e10,x:990,y:1040,era:10,d:'Holdeovnen bygges om til en kraftig induksjonsovn som smelter jernplatene fra karhallen.'},
 /* Phase 6 (2060 → 2100, 5g_new_eras.js): strip casting (era 11), maglev freight (12), the spaceport + Moon base (13), the asteroid
    refinery (14). Costs continue the curve; the last one ends the game */
 {id:'strip',sn:'Båndstøping',n:'Båndstøpeanlegg',z:'strip',cost:3e10,x:160,y:1830,d:'Jernplater smeltes i en induksjonsfordeler og støpes mellom to kjølte stålbånd til et tynt bånd – rett til kveil på minutter.'},
 {id:'eroll',sn:'Endeløs valsing',n:'Endeløs valselinje',z:'strip',cost:4e10,x:160,y:1830,d:'Valseverk i linja valser båndet endeløst ned til ferdig tykkelse. Tynnere kveiler gir bedre pris.'},
 {id:'mag',sn:'Maglev',n:'Maglev-terminal',z:'mag',cost:6e10,x:3218,y:1830,d:'Magnetsvevende godskapsler i et lavtrykksrør tar over eksporten. Alt som selges får maglev-pris.'},
 {id:'lpad',sn:'Romhavn',n:'Romhavn',z:'port',cost:1e11,x:1420,y:1830,d:'En oppskytningsrampe for gjenbrukbare romferger. Herfra bygges og forsynes månebasen.'},
 {id:'moon',sn:'Månebase',n:'Månebase',z:'moon',cost:1.4e11,x:2043,y:1830,d:'På Månen smeltes regolitt og splittes med strøm: jern samles ved katoden, oksygen ved anoden. Jernet blir romstål.'},
 {id:'ast',sn:'Asteroideraffineri',n:'Asteroideraffineri',z:'ast',cost:1.5e11,x:2603,y:1830,d:'En jern-nikkel-asteroide skjæres med lasere, metallet skilles ut med magneter og smeltes med induksjon – drevet av solkraft.'},
 {id:'smir',sn:'Solspeil',n:'Solspeilfelt',z:'ast',cost:2.4e11,x:2603,y:1830,d:'Et enormt speilfelt samler sollys til raffineriet: induksjonssmelterne får 50 % mer kraft. Verket er komplett.'}];
const BLD=Object.fromEntries(BUILDS.map(b=>[b.id,b]));
/* the price level of each phase (DEF, see "ECONOMY SCALE" at BASEP): the tables above and below hold design dollars, the player
   sees and pays them × DEFT[phase]. b.cost becomes a getter: what this build costs when it is the next one (rounded) */
/* (20.12, Ørjan) the end of the game gets dearer, the start is untouched: from the hydrogen era each build costs more (×1.5 → ×5.5,
   in design dollars, so the time to save up grows by the same factor). A real player earned 72 % of his money in two breaks and
   bought the last five builds in two minutes; with this a night is one or two builds, and the Moon and the asteroids get played. */
const LATEK={h2:1.5,esf:1.7,moe:2,hold:2.2,pls:2.5,ew:2.8,ind:3,strip:3.3,eroll:3.6,mag:4,lpad:4.3,moon:4.6,ast:5,smir:5.5};
BUILDS.forEach(b=>{if(LATEK[b.id])b.cost*=LATEK[b.id]});
const DEF_C0=1e4,DEF_E=.3;
const DEFT=(()=>{let m=0;return BUILDS.map(b=>(m=max(m,b.cost),m<=DEF_C0?1:Math.pow(DEF_C0/m,DEF_E))).concat([0]).map((v,i,a)=>v||a[i-1])})();
const nice=(v,sig)=>{if(!(v>0))return 0;if(v<1e3)return max(1,Math.round(v/5)*5||Math.round(v));const p=Math.pow(10,floor(Math.log10(v))-(sig||3)+1);return Math.round(v/p)*p};
BUILDS.forEach((b,i)=>{b.c0=b.cost;Object.defineProperty(b,'cost',{get(){return DEFT[i]===1?b.c0:nice(b.c0*DEFT[i],2)},enumerable:true})});
const PRES_NEED=8e9;/* design dollars (S.lvE): the first point comes about when the quay is built */
/* Nytt verk is offered from the quay on (the end of the game before Phase 4); the Phase 4 eras extend the run beyond it */
const PRES_PH=BUILDS.findIndex(b=>b.id==='kai')+1,P4_PH=BUILDS.findIndex(b=>b.id==='h2'),P5_PH=BUILDS.findIndex(b=>b.id==='pls');
/* Phase 6: the Earth band under the works opens once strip casting is the next build; the space area once the spaceport stands */
const P6_PH=BUILDS.findIndex(b=>b.id==='strip'),bandOn=()=>S.ph>=P6_PH,spaceOn=()=>!!S.b.lpad;

/* ---------- upgrades: every upgrade has its own pad in its station's upgrade row; the player picks the order.
   req = only real progress gates (furnace era, building, the plant it needs); intro:1 = shown during the first two heats too ---------- */
const UP=[
 {id:'carry',st:'skrap',n:'Større bæring',max:16,base:20,m:1.55,intro:1,req:()=>!AUTO()},
 {id:'speed',st:'skrap',n:'Raskere gange',max:12,base:45,m:1.6},
 {id:'yard',st:'skrap',n:'Skraptilførsel',max:20,base:70,m:1.55,req:()=>scrapUse()},
 {id:'kran',st:'skrap',n:'Skrapkran',max:23,base:180,m:1.52,req:()=>scrapUse()},
 {id:'charge',st:'skrap',n:()=>['Større skrapkasse','Flere chargeringskasser','Større skrapkasse','Større skrapkurv','Større skrapkurv','Raskere chargeringsbånd','Raskere chargeringsbånd','Større skrapkasse','Større skrapkasse','Større skrapkasse','Større skrapkasse','Større skrapkasse','Større skrapkasse','Større skrapkasse','Større skrapkasse'][era()],max:20,base:110,m:1.5,req:()=>scrapUse()},
 {id:'yard2',st:'skrap',n:'Skraphaug 2',max:1,costs:[900],req:()=>scrapUse()},
 {id:'magnet',st:'skrap',n:'Større magnet',max:10,base:2e6,m:1.6,req:()=>CS()},
 {id:'forvarm',st:'skrap',n:'Kurvforvarming',max:1,costs:[1e5],req:()=>era()===3||era()===4},
 {id:'sort',st:'skrap',n:'Skrapsortering',max:3,costs:[1.2e5,1.5e6,2e7],req:()=>AUTO()},
 {id:'furnace',st:'ovn',n:()=>ET()==='conv'?'Større konverter':'Større ovn',max:20,base:120,m:1.5},
 {id:'power',st:'ovn',n:()=>['Sterkere blåsemaskin','Sterkere brennere','Kraftigere O₂-lanse','Mer effekt','Mer effekt','Mer effekt','Mer effekt','Kraftigere O₂-lanse','Mer effekt','Mer effekt','Mer effekt','Mer effekt','Mer effekt','Mer effekt','Mer effekt'][era()],max:20,base:160,m:1.5,req:()=>era()<8},
 {id:'refine',st:'ovn',n:()=>ET()==='sm'?'Raskere raffinering':'Raskere tapping',max:8,base:300,m:1.9},
 {id:'operator',st:'ovn',n:'Tapper',max:1,costs:[1500],person:1},
 {id:'ladle',st:'ovn',n:'Ekstra øse',max:4,costs:[450,2.5e4,1.5e6,1.5e7]},
 {id:'slagcap',st:'ovn',n:'Større slaggpotte',max:10,base:1500,m:1.7,req:()=>slagOn()},
 {id:'slaggbil',st:'ovn',n:'Slaggbil',max:1,costs:[6e4],req:()=>slagOn()},
 /* v7.6: automated tapping for the conveyor-fed furnace and the restarted converter – shorter tapping and tilting */
 {id:'tapauto',st:'ovn',n:'Tappeautomatikk',max:8,base:2e8,m:1.7,req:()=>CS()||era()>=7},
 {id:'kalk',st:'sup',n:'Kalk og dolo',max:23,base:60,m:1.5,sup:1,req:()=>E_().req.indexOf('kalk')>=0||lv('kalk')>0},
 {id:'o2',st:'sup',n:'Oksygenanlegg',max:21,base:500,m:1.5,sup:1,req:()=>E_().req.indexOf('o2')>=0||lv('o2')>0},
 {id:'lans',st:'sup',n:()=>lv('lans')?'Veggmonterte injektorer':'Dørlansemanipulator',max:2,costs:[2e4,6e5],req:()=>isEAF()&&lv('o2')>0&&(lv('lans')<1||era()>=4)},
 {id:'elekkran',st:'sup',n:'Elektrodekran',max:1,costs:[9e4],req:()=>isEAF()},
 {id:'kull',st:'sup',n:'Kullinjeksjon',max:21,base:300000,m:1.45,sup:1,req:()=>era()>=4},
 {id:'rjsize',st:'rj',n:()=>rjEra()?'Mer effekt (MVA)':'Større masovn',max:20,base:150,m:1.5},
 {id:'malmtog',st:'rj',n:'Malmtilførsel',max:20,base:70,m:1.55},
 {id:'malmkran',st:'rj',n:'Malmkran',max:20,base:200,m:1.52},
 {id:'skip',st:'rj',n:()=>rjEra()?'Større chargeringsbånd':'Større skip',max:20,base:100,m:1.5},
 {id:'torp',st:'rj',n:'Større torpedovogn',max:20,base:260,m:1.5},
 {id:'torpn',st:'rj',n:'Ekstra torpedovogn',max:2,costs:[2500,6e4]},
 {id:'koks',st:'rjsup',n:'Koksverk',max:21,base:35,m:1.5,sup:1,intro:1},
 {id:'cowper',st:'rjsup',n:'Cowpere',max:21,base:50,m:1.5,sup:1,intro:1,req:()=>!rjEra()},
 {id:'sinter',st:'rjsup',n:()=>lv('sinter')?'Pelletverk':'Sinterverk',max:2,costs:[2500,9e4]},
 {id:'lfq',st:'lf',n:'Bedre metallurgi',max:16,base:700,m:1.6},
 {id:'lft',st:'lf',n:'Raskere behandling',max:12,base:600,m:1.65},
 {id:'osekran',st:'lf',n:'Ny øsekran',max:10,base:900,m:1.75},
 {id:'kokup',st:'blokk',n:'Flere kokiller',max:6,base:150,m:1.75},
 {id:'kokbig',st:'blokk',n:'Større kokiller',max:16,base:450,m:1.6},
 {id:'solid',st:'blokk',n:'Raskere størkning',max:14,base:300,m:1.6},
 {id:'kran2',st:'blokk',n:'Raskere kokillekran',max:18,base:400,m:1.6},
 {id:'kanal',st:'blokk',n:'Kanalsteinlager',max:1,costs:[350]},
 {id:'hette',st:'blokk',n:'Varmholdsmasse',max:1,costs:[1500]},
 {id:'strands',st:'strang',n:'Flere strenger',max:7,costs:[2.5e4,8e4,2.5e5,7e5,2e6,5e6,1.2e7]},
 {id:'caster',st:'strang',n:'Støpefart',max:13,base:1.5e4,m:1.5},
 {id:'torch',st:'strang',n:'Skjærebrenner',max:1,costs:[2e5]},
 {id:'turret',st:'strang',n:'Øsetårn (sekvens)',max:1,costs:[1e5]},
 {id:'truck',st:'salg1',n:'Salgsavtale',max:30,base:200,m:1.5},
 {id:'hspeed',st:'salg1',n:()=>AUTO()?'Vognfart':'Hjelperfart',max:14,base:400,m:1.65,req:()=>helpersHired()||AUTO()},
 {id:'hcap',st:'salg1',n:()=>AUTO()?'Vognkapasitet':'Hjelperkapasitet',max:14,base:500,m:1.65,req:()=>helpersHired()||AUTO()},
 /* money while away: how long counts (2 -> 12 h) and how big a share of the income (30 -> 60 %) */
 {id:'night',st:'salg1',n:'Nattskift',max:4,costs:[5e4,1e6,2e7,4e8],req:()=>helpersHired()||AUTO()},
 {id:'renh',st:'salg1',n:'Renholdsavtale',max:3,costs:[3e5,8e6,2e8],req:()=>(S.clean|0)>0&&(helpersHired()||AUTO())},
 {id:'shiftl',st:'salg1',n:'Skiftleder',max:3,costs:[2e5,5e6,1e8],req:()=>helpersHired()||AUTO()},
 {id:'gjvup',st:'gjv',n:'Ovnskapasitet',max:25,base:3e4,m:1.42},
 {id:'bjelke',st:'gjv',n:'Bjelkeovn',max:1,costs:[1.5e6]},
 {id:'magkran',st:'gjv',n:'Magnetkran',max:12,base:1e5,m:1.6},
 {id:'varm',st:'gjv',n:'Varminnsetting',max:1,costs:[1e6]},
 {id:'vvup',st:'vv',n:'Valsefart',max:24,base:3.5e4,m:1.42},
 {id:'splitt',st:'vv',n:'Splittvalsing',max:1,costs:[3e6]},
 {id:'rullkob',st:'vv',n:'Rullebane til klipp og bøy',max:1,costs:[1.2e8],req:()=>B_('kob')},
 {id:'tcup',st:'tc',n:'Bråkjølingskapasitet',max:24,base:2.5e6,m:1.42},
 {id:'stelup',st:'stel',n:'Finverksfart',max:24,base:5e6,m:1.42},
 {id:'stelmor',st:'stel',n:'Kjølevifter',max:1,costs:[2e7]},
 {id:'ktrans',st:'stel',n:'Kveiletransport',max:1,costs:[5e7],req:()=>B_('nett')},
 {id:'nettup',st:'nett',n:'Sveisefart',max:24,base:1.2e7,m:1.42},
 {id:'kobup',st:'kob',n:'Bøyefart',max:24,base:6e7,m:1.42},
 {id:'togp',st:'utlast',n:'Togavtale',max:20,base:6e5,m:1.55,req:()=>B_('tog')},
 {id:'kaip',st:'utlast',n:'Kaiavtale',max:20,base:1.5e8,m:1.55,req:()=>B_('kai')},
 /* Phase 3: casting tech (tundish heating + slag detection, stirring, high-speed strand, inspection), the endless line,
    robot cells, by-products and the digital twin */
 {id:'tdheat',st:'qa',n:'Fordelervarme',max:3,costs:[1.5e5,2e6,2.5e7]},
 {id:'slagdet',st:'qa',n:'Slaggvakt',max:1,costs:[2.5e5]},
 {id:'ems',st:'qa',n:'EM-omrøring',max:2,costs:[4e5,8e6]},
 {id:'hss',st:'qa',n:'Hurtigstreng',max:3,costs:[1e6,1.2e7,1.5e8]},
 {id:'insp',st:'qa',n:'Inspeksjonsbue',max:1,costs:[6e5]},
 {id:'pass',st:'endl',n:'Produktpass',max:1,costs:[3e5]},
 {id:'endless',st:'endl',n:'Endeløs linje',max:1,costs:[4e7],req:()=>era()>=4},
 {id:'elspd',st:'endl',n:'Linjefart',max:10/* the line is fed by one strand: past ~10 more speed gives nothing (review A3) */,base:3e6,m:1.42,req:()=>lv('endless')>0},
 {id:'loop',st:'endl',n:'Sløyfebuffer',max:4,costs:[4e6,2e7,8e7,3e8],req:()=>lv('endless')>0},
 {id:'robot',st:'rob',n:'Robotcelle',max:1,costs:[1.5e8]},
 {id:'robspd',st:'rob',n:'Robotfart',max:9/* the cells are fed by the endless line (one strand, ~3-3.5 t/s): past 9 they only wait for steel (review A3) */,base:4e7,m:1.42,req:()=>lv('robot')>0},
 {id:'slagmill',st:'byp',n:'Slagg til sement',max:10,base:3e5,m:1.7},
 {id:'dheat',st:'byp',n:'Fjernvarme',max:10,base:5e5,m:1.75,req:()=>era()>=4},
 {id:'co2',st:'byp',n:'CO₂-fangst',max:3,costs:[8e6,8e7,6e8],req:()=>era()>=4},
 {id:'twin',st:'cr',n:'Digital tvilling',max:3,costs:[2e7,2e8,1.5e9],req:()=>era()>=4&&lv('h_ovn')>=1},
 /* Phase 4: the hydrogen DRI plant (electrolysis → H₂ storage → shaft furnace ← pellets → DRI conveyor) and the ESF */
 {id:'elyz',st:'dri',n:'Elektrolysører',max:22,base:3e7,m:1.3},
 {id:'h2st',st:'dri',n:()=>lv('h2st')>=3?'Større fjellhall':'H₂-lager',max:6,costs:[1.5e8,6e8,2e9,6e9,1.5e10,4e10]},
 {id:'shaft',st:'dri',n:'Større sjaktovn',max:20,base:4e7,m:1.3,req:()=>era()<8},
 {id:'pellet',st:'dri',n:'Pellettilførsel',max:20,base:2e7,m:1.3,req:()=>era()<8},
 {id:'dribelt',st:'dri',n:'DRI-bånd',max:12,base:1e8,m:1.5,req:()=>(era()===6||lv('dribelt')>0)&&era()<8},
 {id:'esfmw',st:'esf',n:'Mer effekt (MW)',max:20,base:1.5e8,m:1.3},
 {id:'etorp',st:'esf',n:'Større torpedovogner',max:8,base:4e8,m:1.5},
 {id:'etorpn',st:'esf',n:'Ekstra torpedovogn',max:3,costs:[1e9,4e9,1.5e10]},
 /* Phase 5: the cell hall (MOE), the transfer line and the induction furnace (melt shop row), the plasma reactor, the tank house */
 {id:'cells',st:'moe',n:'Flere celler',max:4,costs:[8e8,1.5e9,2.5e9,4e9]},
 {id:'rect',st:'moe',n:'Likeretter',max:20,base:1.5e8,m:1.22},
 {id:'anode',st:'moe',n:'Anoderobot',max:6,costs:[3e8,7e8,1.5e9,3e9,5e9,8e9]},
 {id:'o2c',st:'moe',n:'O₂-kompressor',max:10,base:2e8,m:1.5},
 {id:'ltc',st:'ovn',n:()=>era()>=10?'Større platevogner':'Større overføringsøse',max:8,base:3e8,m:1.45,req:()=>era()>=8},
 {id:'ltcn',st:'ovn',n:()=>era()>=10?'Ekstra platevogn':'Ekstra overføringsvogn',max:4,costs:[1e9,2.5e9,6e9,1.5e10],req:()=>era()>=8},
 {id:'indmw',st:'ovn',n:'Induksjonseffekt',max:10,base:1.2e9,m:1.3,req:()=>B_('ind')/* only once the induction furnace exists (review A8) */},
 {id:'pmw',st:'pls',n:'Plasmaeffekt (MW)',max:20,base:5e8,m:1.2},
 {id:'ptorch',st:'pls',n:'Flere plasmabrennere',max:3,costs:[2.5e9,6e9,1.5e10]},
 {id:'fines',st:'pls',n:'Malmstøvtilførsel',max:20,base:2.5e8,m:1.2},
 {id:'cond',st:'pls',n:'Dampkondensator',max:10,base:6e8,m:1.35},
 {id:'tanks',st:'ew',n:'Flere elektrolysekar',max:4,costs:[2.5e9,4.5e9,7e9,1.1e10]},
 {id:'ewcur',st:'ew',n:'Strømtetthet',max:20,base:8e8,m:1.2},
 {id:'harv',st:'ew',n:'Høsterobot',max:12,base:8e8,m:1.28},
 /* Phase 6 (5g_new_eras.js): the strip line, the maglev terminal, the spaceport, Moon base and asteroid refinery (their pads stand
    on the control plots on Earth) */
 {id:'bspd',st:'strip',n:'Båndfart',max:20,base:2e9,m:1.25},
 {id:'tund',st:'strip',n:'Induksjonsfordeler',max:20,base:2.5e9,m:1.25},
 {id:'coiler',st:'strip',n:'Ekstra haspel',max:3,costs:[6e9,1.5e10,4e10]},
 {id:'gauge',st:'strip',n:'Tynnere bånd',max:10,base:2e10,m:1.35,req:()=>B_('eroll')},
 {id:'magp',st:'mag',n:'Kapselfart',max:12,base:2e10,m:1.4},
 {id:'vac',st:'mag',n:'Rørvakuum',max:8,base:3e10,m:1.5},
 {id:'lcad',st:'port',n:'Oppskytningstakt',max:10,base:3e10,m:1.4},
 {id:'mpow',st:'moon',n:'Solcellefelt',max:20,base:1.2e10,m:1.22},
 {id:'mexc',st:'moon',n:'Regolittgravere',max:20,base:1e10,m:1.22},
 {id:'mcell',st:'moon',n:'Flere reaktorer',max:4,costs:[2e10,4e10,8e10,1.6e11]},
 {id:'mland',st:'moon',n:'Lastelandere',max:10,base:2e10,m:1.35},
 {id:'alas',st:'ast',n:'Skjærelasere',max:20,base:4e10,m:1.22},
 {id:'amag',st:'ast',n:'Magnetseparatorer',max:20,base:3e10,m:1.22},
 {id:'aind',st:'ast',n:'Induksjonssmelter',max:10,base:6e10,m:1.3},
 {id:'atug',st:'ast',n:'Returslepere',max:8,base:8e10,m:1.4}];
const UPm=Object.fromEntries(UP.map(u=>[u.id,u]));
UP.forEach(u=>{if(u.costs)u.max=u.costs.length});
/* the 4th and 5th ladle come with the automated melt shop (the ladle car and both casting lines need them) */
Object.defineProperty(UPm.ladle,'max',{get:()=>{try{return AUTO()?4:2}catch(e){return 4/* while a save loads */}}});
const HIRE={
 rj:{id:'h_rj',n:'Malmhjelper',costs:[70,900,9000],col:'#ff9a6a'},
 skrap:{id:'h_skrap',n:'Skraphjelper',op:'Kranfører',costs:[90,900,9000],col:'#ffd23f',req:()=>scrapUse()},
 ovn:{id:'h_ovn',n:'Ovnshjelper',op:'Kontrollromsoperatør',costs:[2500,15000,1.2e5],col:'#f1ede2',req:()=>slagOn()||era()>=8},
 blokk:{id:'h_blokk',n:'Blokkhjelper',op:'Blokkoperatør',costs:[250,2500,25000],col:'#ff8c5a'},
 strang:{id:'h_strang',n:'Emnehjelper',op:'Strengoperatør',costs:[3e4,2.5e5,2e6],col:'#a0d8ff'},
 vv:{id:'h_vv',n:'Valseverkshjelper',op:'Valseoperatør',costs:[1.5e5,1.2e6,1e7],col:'#d0d6de'},
 tc:{id:'h_tc',n:'Bråkjølingshjelper',op:'Bråkjølingsoperatør',costs:[3e6,2e7,1.2e8],col:'#7fe0d8'},
 stel:{id:'h_stel',n:'Valstrådhjelper',op:'Valstrådoperatør',costs:[8e6,5e7,3e8],col:'#c48bff'},
 nett:{id:'h_nett',n:'Netthjelper',op:'Sveiseoperatør',costs:[1.5e7,1e8,6e8],col:'#9bd35f'},
 kob:{id:'h_kob',n:'Bøyehjelper',op:'Bøyeoperatør',costs:[6e7,4e8,3e9],col:'#ef8ad6'},
 dri:{id:'h_dri',n:'DRI-operatør',op:'DRI-operatør',costs:[3e8,2e9,1.2e10],col:'#7ad7c2',b:'h2'},
 /* Phase 5: operators at the desks of the new plants (b: the build the plant comes with) */
 moe:{id:'h_moe',n:'Celleoperatør',op:'Celleoperatør',costs:[3e8,2e9,1e10],col:'#f2b84b',b:'moe'},
 pls:{id:'h_pls',n:'Plasmaoperatør',op:'Plasmaoperatør',costs:[6e8,4e9,2e10],col:'#d08cff',b:'pls'},
 ew:{id:'h_ew',n:'Karoperatør',op:'Karoperatør',costs:[1.2e9,8e9,4e10],col:'#5cc8e8',b:'ew'}};
/* upgrade rows: slots [x,y] filled in UP order by the upgrades a station shows (maxed ones keep their slot as MAKS);
   lw = label width (row pitch − 4). One hire pad per station, beside its row. */
const R_=(x0,y,n,dx)=>Array.from({length:n},(_,i)=>[x0+i*dx,y]);
const UPROW={
 rj:{s:[...R_(-444,826,4,78),...R_(-366,932,3,78)],lw:74},
 rjsup:{s:R_(-196,250,3,78),lw:74},
 skrap:{s:[...R_(296,414,3,78),...R_(296,506,3,78),[382,930]],lw:74},
 sup:{s:[[612,250],[690,250],[768,250],[934,250],[1010,250]],lw:72},
 ovn:{s:[[600,413],[600,504],[682,930],[838,930],[916,930],[994,930],[676,413],[760,930]],lw:74},
 lf:{s:R_(1102,880,3,78),lw:74},
 blokk:{s:R_(1418,484,6,66),lw:62},
 strang:{s:R_(1346,1056,4,78),lw:74},
 salg1:{s:[...R_(1822,886,3,66),[1824,452],[1972,582],[1972,452]]/* second row: Nattskift, Renholdsavtale (beside the cleaning ring), Skiftleder */,lw:62},
 gjv:{s:[...R_(2056,470,3,78),[2226,850]],lw:74},
 vv:{s:R_(2352,840,3,78),lw:74},
 tc:{s:[[3028,430]],lw:74},
 stel:{s:R_(2352,236,3,78),lw:74},
 nett:{s:[[3330,362]],lw:74},
 kob:{s:[[3214,1062]],lw:74},
 utlast:{s:R_(3920,600,2,78),lw:74},
 qa:{s:R_(1836,1490,5,78),lw:74},
 endl:{s:R_(2110,1190,4,78),lw:74},
 byp:{s:[[2400,1490],[2680,1490],[2960,1490]],lw:74},
 rob:{s:[[3200,1490],[3278,1490]],lw:74},
 cr:{s:[[1180,1480]],lw:74},
 dri:{s:R_(-1556,548,5,78),lw:74},
 esf:{s:R_(-1556,1056,3,78),lw:74},
 moe:{s:R_(-1556,1488,5,78),lw:74},pls:{s:R_(-1556,1910,5,78),lw:74},ew:{s:R_(-1556,2330,5,78),lw:74},
 /* Phase 6 */strip:{s:R_(-640,1700,4,78),lw:74},port:{s:[[1130,1700]],lw:74},moon:{s:R_(1856,1700,4,78),lw:74},ast:{s:R_(2380,1700,4,78),lw:74},mag:{s:R_(2984,1700,2,78),lw:74}};
const HIREPOS={rj:{x:-444,y:932},skrap:{x:296,y:930},ovn:{x:600,y:930},blokk:{x:1346,y:484,lw:74},strang:{x:1354,y:690},vv:{x:2596,y:840},tc:{x:2968,y:830},stel:{x:2352,y:130},nett:{x:3456,y:130},kob:{x:3350,y:1062},dri:{x:-1166,y:548},moe:{x:-1166,y:1488},pls:{x:-1166,y:1910},ew:{x:-1166,y:2330}};
/* where an idle helper goes when automation has his route covered: a control desk in the station (and the crane cab) */
const POSTS={rj:{x:-660,y:560,crane:'malm'},skrap:{x:490,y:840,crane:'skrap'},ovn:{x:900,y:745},blokk:{x:1372,y:196},strang:{x:1700,y:628,crane:'mag'},
 vv:{x:2680,y:862},tc:{x:3060,y:724},stel:{x:2660,y:256},nett:{x:3196,y:180},kob:{x:3470,y:900},dri:{x:-1010,y:500},
 moe:{x:-1010,y:1462},pls:{x:-1010,y:1884},ew:{x:-1010,y:2304}};
const TAPDESK={x:1018,y:520};
/* the control room (arc-furnace eras): furnace, ladle-crane and caster desks; control-room / caster operators sit here */
const CRB={x0:1080,y0:1170,x1:1280,y1:1330};
const CRDESK={furnace:{x:1124,y:1250},caster:{x:1236,y:1250},ladle:{x:1180,y:1306}};
const CRPOST={ovn:CRDESK.furnace,strang:CRDESK.caster};
/* the plant runs from control rooms from the first arc furnace on: nobody carries where a crane, conveyor or car does the job */
const AUTO=()=>era()>=3;
/* stations whose products leave on automatic transport cars in the automated eras */
const AGVK={blokk:'ingot',strang:'billet',vv:'rebar',tc:'tcore',stel:'coil',nett:'mesh',kob:'bent',endl:'ebar',rob:'cage'};
const postOf=r=>AUTO()&&CRPOST[r]?Object.assign({crane:POSTS[r]&&POSTS[r].crane},CRPOST[r]):POSTS[r];
const opN=st=>AUTO()&&HIRE[st]?lv(HIRE[st].id):0;
const PADPOS=Object.fromEntries(Object.keys(UPROW).map(k=>[k,{up:{x:UPROW[k].s[0][0],y:UPROW[k].s[0][1]},hire:HIREPOS[k]}]));
const PRESPAD={x:4120,y:600};
/* walk-on switches (step on to flip) */
const SW=[
 {id:'rjsw',x:POS.rjsw.x,y:POS.rjsw.y,lab:'Råjern',on:()=>stOn('rj')},
 {id:'cast',x:1180,y:764,lab:'Støping',on:()=>B_('strang')},
 {id:'mix',x:2470,y:448,lab:'Valseprogram',on:()=>B_('stel')},
 /* Phase 4: the DRI share of the arc furnace charge (era 6) and the pellet grade (the ESF also takes cheaper blast-furnace pellets) */
 {id:'drimix',x:-1166,y:440,lab:'DRI-andel',on:()=>era()===6},
 {id:'pgrade',x:-1166,y:440,lab:'Pellettype',on:()=>era()===7}];
const SWm=Object.fromEntries(SW.map(s=>[s.id,s]));

/* ---------- old plants: when a new era is built the previous main plant is mothballed (dark, no smoke) instead of torn down.
   It moves to the nearest free reserve plot (the ironworks stays on its own plot). Demolish: pay, get a little scrap back,
   the plot and its solids are freed. Restart: only when a later era declares it needs the plant (ERA[].needs). ---------- */
const MBU={
 bess:{n:'Bessemer-konverter',yr:1880,from:'sm',kind:'conv',R:58,dem:150,up:2,scrap:40},
 sm:{n:'Siemens-Martin-ovn',yr:1910,from:'ld',kind:'sm',dem:1500,up:20,scrap:80},
 ld:{n:'LD-konverter',yr:1960,from:'eaf1',kind:'conv',R:72,ld:1,torp:1,dem:2e4,up:300,scrap:140,re:1,rc:3e9,rb:1.2e10},
 rj:{n:'Råjernsverk',yr:1880,from:'eaf1',kind:'rj',dem:3e4,up:400,scrap:200},
 eaf:{n:'Lysbueovn',yr:1975,from:'uhp',kind:'eaf',e:3,dem:1.5e5,up:3000,scrap:220},
 uhp:{n:'UHP-lysbueovn',yr:1985,from:'consteel',kind:'eaf',e:4,dem:1.5e6,up:3e4,scrap:260},
 /* Phase 4: the conveyor-fed arc furnace is laid down when the LD converter is restarted for the electric smelting era */
 cs:{n:'Båndchargert ovn',yr:1995,from:'esf',when:()=>era()>=7,kind:'eaf',e:5,dem:1.5e7,up:3e5,scrap:300},
 /* Phase 5: the plants on their own plots are laid down where they stand (own: their zone). The H₂ plant is restarted for the
    plasma reactor (its electrolysers; the shaft furnace stays cold) and laid down again with the tank house. */
 esf:{n:'Elektrisk smelteovn',yr:2035,from:'hold',own:'esf',dem:5e9,up:2e5,scrap:400},
 dri:{n:'Hydrogen-DRI-anlegg',yr:2030,from:'hold',own:'dri',dem:4e9,up:2e5,scrap:350,re:1,rc:2.5e9,rb:7e9},
 moe:{n:'Smelteelektrolyse',yr:2040,from:'pls',when:()=>era()>=9,own:'moe',dem:8e9,up:4e5,scrap:450},
 pls:{n:'Hydrogenplasma-reaktor',yr:2045,from:'ind',own:'pls',dem:2e10,up:8e5,scrap:500}};
/* Demolish / Restart pads of the plants laid down on their own plots */
const OWNP={esf:{dem:{x:-1478,y:1056}},dri:{rst:{x:-1478,y:548},dem:{x:-1322,y:548}},moe:{dem:{x:-1478,y:1488}},pls:{dem:{x:-1478,y:1910}}};
const MBK=Object.keys(MBU);
const MBPLOTS=['mbp0','mbp1','mbp2','mbp3','mbp4'];
const mbSt=u=>(S.mb&&S.mb[u]&&S.mb[u].st)||'';
const mbOn=u=>mbSt(u)==='mb';
const mbZone=u=>{const m=S.mb[u];return m&&m.p?ZN[m.p]:null};
/* a plant can be restarted once an era that needs it is open (its gate build done), or the current era declares the need */
const eraOpen=i=>i<=era()||!!(ERA[i].gate&&B_(ERA[i].gate));
/* (only for the era that is running or the next one: an old era's need does not reopen a plant later) */
const restartOK=u=>!!MBU[u].re&&ERA.some((e,i)=>e.needs.indexOf(u)>=0&&eraOpen(i)&&i>=era()&&i<=era()+1);
/* a plant that a later (or the running) era still needs: only then its Restart pad is shown and it is kept off the demolish hint */
const mbFuture=u=>!!MBU[u].re&&ERA.some((e,i)=>e.needs.indexOf(u)>=0&&i>=era());
/* the LD converter runs again (electric smelting era) */
const ldRun=()=>mbSt('ld')==='run';
const rjGone=()=>mbSt('rj')==='gone';

/* ---------- save ---------- */
const KEY='molten.save6',KEY_OLD='smelteverket.v6';/* molten. prefix so the kit's cloud save carries progress */
/* (21.12) a second copy of the last save that loaded well. If the save itself is damaged (cut off while the phone died …) the game
   used to start from zero and write over it; now the copy is used. Not used when there is no save at all (a reset, a new phone). */
const KEY_BAK='molten.save6b';let SAVE_BAD=false,_bakT=0;
const okSave=o=>!!o&&typeof o==='object'&&!Array.isArray(o)&&o.v===6;
function loadMain(){let s=null;try{s=localStorage.getItem(KEY)}catch(e){}if(s==null)return null;const o=rawLoad(KEY);if(okSave(o)){backupSave(s);return o}const b=rawLoad(KEY_BAK);if(okSave(b)){SAVE_BAD=true;return b}return o}
function backupSave(s){try{localStorage.setItem(KEY_BAK,s);_bakT=Date.now()}catch(e){}}
function rawLoad(k){try{const s=localStorage.getItem(k);return s?JSON.parse(s):null}catch(e){return null}}
function freshS(){return{v:6,money:0,earned:0,life:0,heats:0,ph:0,lv:{},paid:{},b:{},tg:{strang:1,vv:1,tc:1,stel:1,rj:1,endl:1},cast:'auto',mix:'begge',
 mute:false,vib:true,dest:'best',moved:false,t:0,rate:0,lvl:0,lvE:0,dv:1/* economy scale (DEF) */,pres:{pts:0,n:0},
 st:{sold:0,scrap:0,heats:0,play:0,best:0,prod:{},soldK:{},castB:0,castS:0,slagStops:0,slagT:0,eraT:{},hm:0,ore:0,def:0,ground:0,byp:0,ord:0,ordN:0},
 piles:{},nodes:{},store:{},cash:{},kok:{slots:6,hot:0,ready:6,cool:[]},pot:0,elek:12,chg:0,yard:{y0:24,y1:0,ore:40},F:{bath:0,solid:0},
 rj:{ore:14,hearth:6},hm:10,torp:[],mb:{},bonusGiven:false,ord:null,
 /* Phase 4: H₂ in store (t), pellets in the yard (t), hot DRI in the bin (t); DRI share set-point; pellet grade */
 dri:{h2:0,pel:0,bin:0},drimix:.5,pgrade:'bf',
 /* Phase 5: ore fines in the plasma reactor's silo (t), iron plates growing on the cathodes in the tank house (t) */
 p5:{fines:0,cath:0},
 /* Phase 6 (5g): plates in the strip line's magazine, steel towards the next coil, lunar regolith / iron, asteroid metal, cargo in transit (t) */
 ne:{mag:0,cacc:0,reg:0,fe:0,met:0,lacc:0,tacc:0}}}
let S=freshS();
const num=v=>isFinite(v)&&v>=0?+v:0;
(()=>{const s=loadMain()||rawLoad(KEY_OLD);
 if(s&&typeof s==='object'&&s.v===6){const f=freshS();S=Object.assign(f,s);for(const k of['lv','paid','b','tg','pres','st','piles','nodes','store','cash','kok','yard','F','rj','dri','p5','ne'])S[k]=Object.assign(freshS()[k],s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])?s[k]:{});
  S.st.prod=Object.assign({},S.st.prod||{});S.st.soldK=Object.assign({},S.st.soldK||{});S.st.eraT=Object.assign({},S.st.eraT||{});if(!Array.isArray(S.kok.cool))S.kok.cool=[];if(!Array.isArray(S.torp))S.torp=[];
  for(const k in S.lv){if(!UPm[k]&&!HIREbyId(k)){delete S.lv[k];continue}S.lv[k]=clamp(S.lv[k]|0,0,(UPm[k]?UPm[k].max:HIREbyId(k).costs.length))}
  for(const k in S.paid){const v=S.paid[k];if(!isFinite(v)||v<0)delete S.paid[k]}
  /* phases are sequential: trust only the prefix of builds that actually exists */
  let ph=0;while(ph<BUILDS.length&&S.b[BUILDS[ph].id])ph++;for(const k in S.b)if(!BLD[k]||BUILDS.indexOf(BLD[k])>=ph)delete S.b[k];S.ph=ph;
  S.dv=s.dv===1?1:0/* 0: saved before the economy scale, converted by defMigrate() */}
 else{/* a v5 (or older) save: new integrated works, so a modest log-scaled starting bonus instead of converting */
  let bonus=0;for(const k of['smelteverket.v5','smelteverket.v4','smelteverket.v3']){const o=rawLoad(k);if(o&&typeof o==='object'){const e=num(+o.life)+num(+o.earned);if(e>0){bonus=Math.round(min(20000,30*Math.pow(Math.log10(1+e),2)));break}}}
  if(bonus>0){S.money=bonus;S.bonusGiven=bonus}}
 for(const k of['money','earned','life','heats','lvl','lvE','rate','pot','elek','chg','hm'])S[k]=num(S[k]);
 for(const k of['ore','hearth'])S.rj[k]=num(S.rj[k]);
 for(const k of['h2','pel','bin'])S.dri[k]=num(S.dri[k]);for(const k of['fines','cath'])S.p5[k]=num(S.p5[k]);if([.3,.5,.7].indexOf(S.drimix)<0)S.drimix=.5;if(S.pgrade!=='dr')S.pgrade='bf';
 if(!isFinite(S.pres.pts)||S.pres.pts<0)S.pres.pts=0;
 /* Phase 3: a construction-site order in progress (anything malformed is dropped; a new order comes later) */
 {const o=S.ord;let ok=o&&typeof o==='object'&&o.q&&typeof o.q==='object'&&o.g&&typeof o.g==='object'&&isFinite(o.left)&&isFinite(o.bonus)&&o.bonus>=0;
  if(ok)for(const c in o.q){if(['straight','bent','mesh','cage'].indexOf(c)<0||!isFinite(o.q[c])||o.q[c]<=0){ok=false;break}o.g[c]=clamp(num(+o.g[c]),0,o.q[c])}
  if(ok){o.done=o.done===1||o.done===2?o.done:0;o.fin=num(+o.fin);o.dur=isFinite(o.dur)&&o.dur>0?+o.dur:300;o.left=clamp(+o.left,-1,o.dur)}else S.ord=null}
})();
function HIREbyId(id){for(const k in HIRE)if(HIRE[k].id===id)return HIRE[k];return null}
const lv=id=>S.lv[id]||0;
const B_=id=>!!S.b[id];
/* Phase 5: era 8 = the holding furnace takes the cell hall's steel; era 9 = the plasma reactor runs (its H₂ plant restarted);
   era 10 = the induction furnace melts the tank house's plates */
/* Phase 6 (5g_new_eras.js): 11 = strip casting, 12 = maglev freight, 13 = the Moon base, 14 = the asteroid refinery */
const era=()=>B_('ast')?14:B_('moon')?13:B_('mag')?12:B_('strip')?11:B_('ind')?10:B_('hold')?(B_('pls')&&mbSt('dri')==='run'?9:8):B_('esf')&&ldRun()?7:B_('h2')?6:B_('consteel')?5:B_('uhp')?4:B_('eaf1')?3:B_('ld')?2:B_('sm')?1:0;
/* the conveyor-fed (Consteel) charging line runs: the conveyor-charged arc furnace, with or without DRI */
const CS=()=>E_().ch==='belt';
const E_=()=>ERA[era()];
/* the future look (bright, clean, enclosed, robotic) from the first electrolysis era on – see 5e/5f */
const FUT=()=>era()>=8;
const ET=()=>E_().type;
const isEAF=()=>ET()==='eaf';
const slagOn=()=>era()>=2&&era()<8;/* the holding / induction furnace of the ore-electric eras makes (almost) no slag */
const rjEra=()=>B_('elrj')?1:0;
const rjClosed=()=>era()>=3;
const usesHM=()=>E_().hm[1]>0;
/* scrap matters for this era (Bessemer only takes a little cooling scrap) */
const scrapUse=()=>(era()>=1||S.heats>=4)&&era()<8;/* from era 8 the steel is made from ore: the scrap yard rests */
/* a station exists when its build is done (base stations always exist); the råjernsverk closes at the Omlegging */
const zoneBuilt=z=>z.on?z.on():z.mbp?MBK.some(u=>mbOn(u)&&S.mb[u].p===z.id):z.cr?AUTO():(!z.b||B_(z.b))&&!(z.rj&&rjClosed())&&!(z.mbu&&mbSt(z.mbu)&&mbSt(z.mbu)!=='run');
const stOn=id=>zoneBuilt(ZN[id]);
const pileOn=k=>k==='ebar'?lv('endless')>0||PILE.ebar.length>0:k==='cage'?lv('robot')>0||PILE.cage.length>0:stOn(PR[k].z)||(k==='pig'&&PILE.pig.length>0);

/* ---------- tuning ---------- */
const capCarry=()=>4+2*lv('carry');
const hcap=()=>4+2*lv('hcap');
const speed=()=>160*(1+.08*lv('speed'));
const hspeed=()=>130*(1+.08*lv('hspeed'));
const fcap=()=>Math.round(E_().cap*(1+.18*lv('furnace')));
/* the player at the furnace desk (control room) runs the power program by hand: +10 % */
const MW=()=>(E_().P||0)*(ET()==='ind'?1+.15*lv('indmw'):1+.15*lv('power'))*(G.ctl==='furnace'?1.1:1);/* era 10: the induction furnace's own power upgrade */
const kwh=()=>ET()==='conv'||ET()==='hold'?0:Math.round(E_().E*(lv('forvarm')&&(era()===3||era()===4)?.88:1)*(CS()?csPreK():1)*(era()===6?driKwhK():1));
/* converters: the blow takes blowT seconds (blower / lance upgrades shorten it); no external energy */
const blowT=()=>E_().blow/(1+.15*lv('power'));
/* melting / blowing limit in t/s (game time): power / specific energy, or a full charge per blow */
const Rpow=()=>ET()==='conv'?fcap()/blowT():ET()==='hold'?max(1,p5Nom()):MW()/kwh()*30;/* the holding furnace only takes what the plant sends */
/* the share of the charge that is scrap: at least scrapMin(), at most scrapMax() per heat; the rest is råjern */
const scrapMax=()=>fcap()*(1-E_().hm[0]),scrapMin=()=>fcap()*(1-E_().hm[1]);
const supCap=s=>lv(s)>0?SUPC[s]*Math.pow(1.24,lv(s)-1)*(s==='o2'?[1,1.35,1.8][lv('lans')]:1):0;
const SCRAP_T=2;
const yardCap=()=>30+12*lv('yard');
const yardRate=()=>.8*Math.pow(1.22,lv('yard'));
/* in the automated eras the crane operators (scrap helpers) drive it: more lift and a little more speed per operator */
const kranLoad=()=>4*(1+.38*max(0,lv('kran')-1))*(1+.4*opN('skrap'));
const kranSpd=()=>170*(1+.09*lv('kran'))*(1+.08*opN('skrap'));
/* Consteel: the charging crane carries a big lifting magnet (Større magnet adds lift) */
const craneLift=()=>kranLoad()*(CS()?1.5*(1+.15*lv('magnet')):1);
const boxT=4,nBox=()=>3+lv('charge');
const bucketT=()=>max(6,fcap()*.5)*(1+.06*lv('charge'));
const chgCap=()=>{const e=E_().ch;return e==='conv'?max(2*SCRAP_T,Math.ceil(scrapMax()*1.6/SCRAP_T)*SCRAP_T)*(1+.15*lv('charge')):e==='box'?boxT*nBox():e==='bucket'?bucketT()*2:fcap()*.5*(1+.15*lv('charge'))};
const boxIv=()=>2.4/(1+.2*lv('charge'));
const beltRate=()=>3*Math.pow(1.2,lv('charge'));
const refineT=()=>E_().ref*Math.pow(.86,lv('refine'));
/* tap automation (conveyor-fed furnace, restarted converter): tap-hole filling, tilt control and the sampling robot shorten the
   tapping itself and the converter's charging tilt */
const tapK=()=>CS()||era()>=7?Math.pow(.85,lv('tapauto')):1;
/* how long a ready furnace waits before it is tapped: the tapper (.8 s), control-room operators in the automated eras, or the
   player at the furnace desk */
const tapReact=()=>G.ctl==='furnace'?.2:AUTO()?.8/(1+opN('ovn')):.8;
/* råjernsverk */
const ORE_T=4,PIG_T=3;
const feY=()=>[.5,.58,.64][lv('sinter')];                       /* tonnes iron per tonne ore: raw concentrate → sinter → pellets */
const rjReq=()=>rjEra()?['koks']:['koks','cowper'];
const rjPow=()=>RJE[rjEra()].rate*Math.pow(1.17,lv('rjsize'))*[1,1.1,1.2][lv('sinter')];
const rjSupCap=s=>lv(s)>0?RJSUPC[s]*Math.pow(1.24,lv(s)-1)*(s==='koks'&&rjEra()?3.2:1):0;
const skipCap=()=>20+8*lv('skip');
const oreYardCap=()=>40+14*lv('malmtog');
const oreYardRate=()=>.5*Math.pow(1.22,lv('malmtog'))*(rjEra()?3:1);
const malmLoad=()=>4*(1+.38*max(0,lv('malmkran')-1));
const malmSpd=()=>170*(1+.09*lv('malmkran'));
const torpCap=l=>era()>=8?Math.round(100*(1+.15*(l==null?lv('ltc'):l))):era()===7?Math.round(60*(1+.2*(l==null?lv('etorp'):l))):Math.round(12*(1+.22*lv('torp'))*(rjEra()?1.6:1));
const nTorp=()=>era()>=8?2+lv('ltcn'):era()===7?2+lv('etorpn'):1+lv('torpn');
const torpSpd=()=>era()>=8?380*(1+.05*lv('ltc')):era()===7?260*(1+.06*lv('etorp')):150*(1+.06*lv('torp'));
const hearthCap=()=>era()>=8?400:max(12,torpCap()*1.4);
const hmCap=()=>era()>=10?600:era()>=8?fcap():max(fcap()*1.3,torpCap()*1.25);/* era 10: the plate bin at the induction furnace */
const potMax=()=>8+2*lv('slagcap');
const IT=()=>2*(1+.25*lv('kokbig')),RUNNER=.06;               /* ingot tonnes; steel lost in the runner system ("ben") */
const slotsMax=()=>6+lv('kokup');
const pitTimes=()=>({pour:2.8,solid:2.8/(1+.25*lv('solid')),strip:1.4});
const crop=h=>h?.04:.12;                    /* pipe crop on ingots; hot-top powder reduces it */
/* in the automated eras the mould handling is automated: faster, and the block operators speed it up a little more */
const kcraneIv=()=>4.5/(1+.28*lv('kran2'))/(AUTO()?2.75+.2*opN('blokk'):1+.5*opN('blokk'));
const coolT=()=>6;
/* before the ladle furnace stands there is no crane upgrade (its pad is in that row): the old ladle crane is sized with the converter,
   so a fully upgraded first furnace is not held back by it (only the last furnace levels speed it up, to about a fully upgraded crane) */
/* (from the automated melt shop on the ladle furnace is a newer, stronger one) */
const lfTime=()=>5/(1+(AUTO()?.25:.2)*lv('lft'));
const qLF=()=>B_('lf')?1.08+.03*lv('lfq'):1;
const oseSpd=()=>230*(1+.25*lv('osekran'))*(B_('lf')?1:1+.2*max(0,lv('furnace')-8)),oseHt=()=>AUTO()?.35/(1+.1*lv('osekran')):.35;/* the automated shop's ladle crane also hoists faster per upgrade */
const nStr=()=>1+lv('strands');
/* the player at the caster desk pushes the casting speed: +15 % */
const strandRate=()=>.6*Math.pow(1.11,lv('caster'))*(G.ctl==='caster'?1.15:1)*hssK();
const billetT=()=>clamp(Math.round(fcap()*(1-E_().heel)/18),2,12);
const gjvRate=()=>.5*Math.pow(1.16,lv('gjvup'))*(lv('bjelke')?1.6:1);
const vvRate=()=>.7*Math.pow(1.16,lv('vvup'))*(lv('splitt')?1.3:1);
const tcRate=()=>1.2*Math.pow(1.16,lv('tcup'));
const stelRate=()=>1*Math.pow(1.16,lv('stelup'))*(lv('stelmor')?1.25:1);
const nettRate=()=>1*Math.pow(1.16,lv('nettup'));
const kobRate=()=>1*Math.pow(1.16,lv('kobup'));
/* ---------- Phase 3 tuning ---------- */
const robRate=()=>1.2*Math.pow(1.16,lv('robspd'));
const elRate=()=>.9*Math.pow(1.16,lv('elspd'));
/* high-speed strand: every strand casts faster (more defects without electromagnetic stirring) */
const hssK=()=>1+.12*lv('hss');
/* CO₂ per tonne of steel by furnace era (t CO₂/t): the ore-based routes are high, scrap + arc furnace low. Capture, the endless
   line (no reheating furnace) and sorted scrap lower it further. With the product passport the buyers pay a green premium. */
const CO2E=[2.3,2.1,1.9,.75,.6,.45,.3,.2,.12,.08,.05,.045,.04,.035,.03];
/* Phase 4: DRI made with hydrogen carries almost no CO₂ – the more DRI in the charge, the lower the footprint; fossil-free
   steel below 0,3 t CO₂/t earns an extra green premium */
const co2t=()=>max(era()>=6?.02:.05,CO2E[era()]-(era()===6?.25*DRI.sh:0)-(lv('endless')?.04:0)-.09*lv('co2')-.01*lv('sort'));
const greenK=()=>lv('pass')?1+clamp((1.05-co2t())*.14,0,.14)+(era()>=6?clamp((.3-co2t())*.4,0,.1):0):1;
/* virgin iron (DRI in the arc furnace, green hot metal in the converter) dilutes copper and tin: premium low-residual grades */
const p4K=()=>era()===6?1+.25*DRI.sh:era()===7?1.2:era()>=8?[1.35,1.45,1.55][min(2,era()-8)]:1;/* Phase 5: ultra-pure iron from ore and electricity */
/* copper in the scrap (%): the sorting line picks out copper; clean scrap gives better steel (price) and fewer surface cracks */
const cuPct=()=>.22-.14*[0,.4,.7,1][lv('sort')];
const cuK=()=>AUTO()?1+(.22-cuPct())*.3:1;
const twinK=()=>1+.02*lv('twin');
const p3K=()=>greenK()*cuK()*twinK()*p4K();
/* ---------- Phase 4 tuning (eras 6–7). Rates in tonnes per game second, like every other flow.
   electrolysis (MW) → H₂ (t/s) into the store → the shaft furnace draws H₂ and pellets and makes DRI into the hot bin →
   era 6: the DRI conveyor lays it on the arc furnace's charging conveyor · era 7: the electric smelting furnace melts it ---------- */
const H2_PER=.055,PEL_PER=1.42;              /* t H₂ and t pellets per t DRI */
const elyMW=l=>160*Math.pow(1.165,l==null?lv('elyz'):l);
const h2Rate=()=>elyMW()*.0004*(1+.04*opN('dri'));
/* H₂ storage: tanks, then (level 3 on) a lined rock cavern – a bigger buffer and more flow to the shaft furnace */
const h2Cap=l=>{l=l==null?lv('h2st'):l;return 6*Math.pow(1.7,l)*(l>=3?3:1)};
const h2Draw=l=>{l=l==null?lv('h2st'):l;return .5*Math.pow(1.55,l)*(l>=3?1.4:1)};
const shaftCap=l=>2.5*Math.pow(1.15,l==null?lv('shaft'):l)*(1+.04*opN('dri'))*(G.ctl==='dri'?1.1:1);
const pelGrade=()=>era()===7&&S.pgrade==='bf';
const pelRate=l=>3.5*Math.pow(1.18,l==null?lv('pellet'):l)*(pelGrade()?1.4:1);
const pelCap=()=>300+60*lv('pellet');
const binCap=()=>120+20*lv('shaft');
const driBelt=l=>4.2*Math.pow(1.2,l==null?lv('dribelt'):l);
/* the arc furnace with DRI: the gangue and the oxygen left in the DRI need more electricity and more lime */
const driKwhK=()=>1+.3*DRI.sh;
/* electric smelting furnace: DRI → hot metal. Blast-furnace grade pellets are cheaper (more per contract) but carry more gangue:
   more DRI per tonne of iron, more slag and more kWh */
const esfMW=l=>120*(1+.2*(l==null?lv('esfmw'):l));
const esfKwh=()=>pelGrade()?520:450;
const esfDriPer=()=>pelGrade()?1.2:1.08;
const esfSlagPer=()=>pelGrade()?.25:.08;
const esfRate=()=>esfMW()/esfKwh()*30;
/* ---------- Phase 5 tuning (eras 8–10), t per game second.
   MOE: each cell makes steel in proportion to its current; the anode robot takes a cell out for an anode change now and then.
   Plasma: MW / kWh per t, limited by the ore fines feed and H₂ (the restarted electrolysers, whose water the condenser returns).
   Electrowinning: plates grow on the cathodes (current density × tanks), robots harvest them; the induction furnace melts them. ---------- */
const nCell=()=>8+lv('cells');
const cellK=l=>1+.04*(l==null?lv('rect'):l);
const anodeAv=l=>.9+.012*(l==null?lv('anode'):l);
const opK5=st=>1+.04*opN(st);
const moeRate=()=>nCell()*1.548*cellK()*anodeAv()*opK5('moe')*(G.ctl==='moe'?1.1:1);
const cellKA=()=>Math.round(250*cellK());/* busbar current per cell (kA) */
const O2PER=.43,o2Val=()=>1.2*(1+.2*lv('o2c'));/* t O₂ per t iron; value per t O₂ (before the sale contract) */
const FE_ORE=.68,PH2=.045;/* t iron per t ore fines; t H₂ per t steel (unused H₂ is recycled) */
const plsMW=l=>415*(1+.06*(l==null?lv('pmw'):l))*(1+.1*lv('ptorch'));
const nTorch=()=>3+lv('ptorch');
const plsCap=()=>plsMW()/1100*30*opK5('pls')*(G.ctl==='pls'?1.1:1);
const finesRate=l=>12*Math.pow(1.09,l==null?lv('fines'):l);
const finesCap=()=>500+40*lv('fines');
/* the condenser returns the steam's water to the electrolysers: without it the make-up water limits them */
const waterK=l=>.7+.03*(l==null?lv('cond'):l);
const nTankE=()=>8+lv('tanks');
const ewRate=()=>nTankE()*1.625*(1+.05*lv('ewcur'))*opK5('ew')*(G.ctl==='ew'?1.1:1);
/* era 11+: the strip line's plate robot takes plates off the cathodes before the harvest robots. The strip casting build adds its own
   tank bay for that, built out with the tank house (tanks and current density, 1/3 → 1): fully upgraded, the tank house makes what
   the strip line can cast on top of the induction furnace's full share, so the furnace is not starved by the strip line */
const ewK=()=>nTankE()*(1+.05*lv('ewcur'))/((8+UPm.tanks.max)*(1+.05*UPm.ewcur.max));
const ewStrip=()=>NE_ON&&B_('strip')?neRates.strip()*ewK():0;
const ewTot=()=>ewRate()+ewStrip();
const harvR=l=>8*(1+.4*(l==null?lv('harv'):l));
const cathCap=()=>nTankE()*40;
const plateFeed=()=>90;
/* the plant's nominal output now (t/s): what the holding furnace can expect */
const p5Nom=()=>era()===8?moeRate():era()===9?min(plsCap(),finesRate()*FE_ORE):era()>=10?ewRate():0;
const magLoad=()=>2+lv('magkran');
const storeMax=()=>24,storeIv=()=>1.2;
const gm=()=>(1+.5*S.pres.pts)*(1+.03*S.lvl)*incomeMul();/* incomeMul: rewarded 2× boost / bought 2× (6b_money.js) */
/* Salgsavtale is the shared base price for every buyer; train and ship pay a premium on top */
/* +15 % per contract level; the market itself grows with the works (each new plant lifts the base price), so the expected
   path pays as before while each extra contract level is worth less than the old +25 % */
const MKT=[0,0,0,4,6,9,10,12,14,16,19,21,23,26,28,30],mktK=()=>Math.pow(1.25/1.15,MKT[min(S.ph|0,MKT.length-1)]);
/* ---------- ECONOMY SCALE (v7.13, the deflator). The game was balanced in "design dollars": every table (BUILDS, UP, HIRE, MBU,
   LVL_T) and every price grows geometrically, so the end sums became absurd for a steel works ($1 T builds, $800 B earned).
   Instead of re-balancing every table, money has a price level per phase: DEF() = DEFT[S.ph] (computed next to BUILDS from
   the most expensive build so far: 1 up to $10k, then (1e4/C)^0.3, so a design cost C shows as 1e4^0.3·C^0.7). It is applied
   at the two money boundaries only:
     · income: BASEP() below is the base of EVERY sale price (truck, train, ship, maglev, line products, slag, O₂, district heat,
       orders, pile/price displays), so everything earned is × DEF. Offline pay, contract rewards (S.rate × K s) and the cleaning
       cost (S.rate × 30 s) are worked out from the measured S.rate, so they follow by themselves;
     · costs: upCost(), hireCost(), mbCost() and the b.cost getter (builds) – everything that goes through cost(d) – plus the
       mothball upkeep and the level-up bonus.
   Within a phase income and costs scale alike, so the pacing (seconds of income per purchase) is exactly what the tables say.
   Across a build: money in hand is NOT converted (it would visibly shrink); it buys a little more in the new phase (×1/r,
   r = DEFT[ph+1]/DEFT[ph], 0.6–1, usually ~0.75). S.rate (the income average) IS converted (offline pay, contracts). Levels
   (LVL_T) and New Mill (PRES_NEED) count S.lvE = earnings in design dollars, so they come as the design says; the texts show
   the New Mill target in today's money (presNeed()). S.earned / S.life are real money (stats, goal bars).
   Saves from before the scale (no S.dv) are converted once on load (defMigrate below).
   Tuning: the cost curve and pacing → the design numbers in the tables; how flat the shown numbers are → DEF_C0 / DEF_E. ---------- */
const DEF=()=>DEFT[clamp(S.ph|0,0,DEFT.length-1)];
const dfl=v=>{const d=DEF();return d===1?v:nice(v*d)};
const BASEP=()=>Math.pow(1.15,lv('truck'))*mktK()*tidyK()*repK()*DEF();/* repK: reputation from contracts (4c_contracts.js) */
/* a save from before the economy scale: money and the money statistics were design dollars */
(function defMigrate(){if(S.dv)return;S.dv=1;const d=DEF();S.lvE=num(S.earned);if(d===1)return;const m=v=>isFinite(v)?v*d:0;
 for(const k of['money','earned','life','rate'])S[k]=m(S[k]);for(const k in S.paid)S.paid[k]=m(S.paid[k]);for(const k in S.cash)S.cash[k]=m(S.cash[k]);
 if(S.ord&&isFinite(S.ord.bonus))S.ord.bonus=Math.round(S.ord.bonus*d);if(S.st)for(const k of['best','upkeep','byp'])if(isFinite(S.st[k]))S.st[k]*=d})();
const SELLM={dock:()=>BASEP(),tog:()=>BASEP()*1.3*Math.pow(1.08,lv('togp')),kai:()=>BASEP()*1.3*Math.pow(1.08,lv('togp'))*1.1*Math.pow(1.04,lv('kaip')),
 /* Phase 6: maglev freight builds on the ship price (pod speed and tube vacuum: faster, more pods per hour) */
 mag:()=>SELLM.kai()*1.2*Math.pow(1.05,lv('magp'))*Math.pow(1.04,lv('vac'))}/* the ship builds on the train contract, so it always pays more */;
/* price at a sale point relative to the truck (dock = 1): what the pads, the menu and the info card show. SELLM itself also holds the sales contract and the
   market price, which grow to thousands late in the game and mean nothing to the player as a multiplier */
const RELP=k=>SELLM[k]()/SELLM.dock(),xRel=k=>'×'+dsep(RELP(k).toFixed(2)),
 sellTag=k=>k==='dock'?t_('SALG'):t_(k==='kai'?'KAI':k==='mag'?'MAGLEV':'TOG')+' '+xRel(k)/* label on a sale pad */;
const presGain=()=>floor(Math.sqrt(S.lvE/PRES_NEED));
/* New Mill target as a real total to show beside S.earned: what is still missing (design dollars) at today's price level */
const presNeed=()=>S.earned+max(0,PRES_NEED-S.lvE)*DEF();
/* level thresholds in design dollars (compared with S.lvE, see ECONOMY SCALE) */
const LVL_T=n=>Math.round(400*Math.pow(3.2,n));
/* spesialstål: after the caster is built, ingots are the small special-steel route and sell at a premium */
const prem=it=>it.k==='ingot'&&B_('strang')?1.1:1;
const val=it=>it.t*PR[it.k].p*(it.q||1)*prem(it)*p3K();
function upCost(u){const l=lv(u.id);if(u.costs)return dfl(u.costs[min(l,u.costs.length-1)]);return dfl(Math.round(u.base*Math.pow(u.m||1,l)/5)*5)}
/* hires, the mothballed plants (demolish / restart / upkeep per min): design dollars × DEF */
const hireCost=(h,l)=>dfl(h.costs[min(l==null?lv(h.id):l,h.costs.length-1)]),mbCost=(u,k)=>dfl(MBU[u][k]);
/* money while away: hours that count and the share of the normal income (upgraded with Nattskift and Skiftleder) */
const OFFH=[2,4,6,8,12],offCap=()=>OFFH[min(4,lv('night'))]*3600,offShare=()=>.3+.1*min(3,lv('shiftl'));
const helpersHired=()=>Object.values(HIRE).some(h=>lv(h.id)>0);
const upRaw=u=>typeof u.n==='function'?u.n():u.n;
/* pad title: long compounds get soft hyphens so they can wrap inside the compact label */
const PN={tapauto:'Tappe\u00ADautomatikk',elyz:'Elektro\u00ADlysører',pellet:'Pellet\u00ADtilførsel',etorp:'Større torpedo\u00ADvogner',etorpn:'Ekstra torpedo\u00ADvogn',esfmw:'Mer effekt (MW)',yard:'Skrap\u00ADtilførsel',forvarm:'Kurv\u00ADforvarming',elekkran:'Elektrode\u00ADkran',o2:'Oksygen\u00ADanlegg',kull:'Kull\u00ADinjeksjon',malmtog:'Malm\u00ADtilførsel',
 kanal:'Kanalstein\u00ADlager',hette:'Varmholds\u00ADmasse',torch:'Skjære\u00ADbrenner',varm:'Varm\u00ADinnsetting',hcap:'Hjelper\u00ADkapasitet',gjvup:'Ovns\u00ADkapasitet',
 splitt:'Splitt\u00ADvalsing',stelup:'Finverks\u00ADfart',ktrans:'Kveile\u00ADtransport',hspeed:'Hjelper\u00ADfart',slagcap:'Større slagg\u00ADpotte',kokup:'Flere kokiller',
 operator:'Tapper',sort:'Skrap\u00ADsortering',cells:'Flere celler',rect:'Like\u00ADretter',anode:'Anode\u00ADrobot',o2c:'O₂-kom\u00ADpressor',indmw:'Induksjons\u00ADeffekt',pmw:'Plasma\u00ADeffekt (MW)',ptorch:'Flere plasma\u00ADbrennere',fines:'Malmstøv\u00ADtilførsel',cond:'Damp\u00ADkondensator',tanks:'Flere elektrolyse\u00ADkar',ewcur:'Strøm\u00ADtetthet',harv:'Høste\u00ADrobot',tund:'Induksjons\u00ADfordeler',amag:'Magnet\u00ADseparatorer',aind:'Induksjons\u00ADsmelter',lcad:'Oppskytnings\u00ADtakt',mexc:'Regolitt\u00ADgravere',alas:'Skjære\u00ADlasere',atug:'Retur\u00ADslepere',mpow:'Solcelle\u00ADfelt',mland:'Laste\u00ADlandere',tdheat:'Fordeler\u00ADvarme',hss:'Hurtig\u00ADstreng',insp:'Inspeksjons\u00ADbue',loop:'Sløyfe\u00ADbuffer',slagmill:'Slagg til sement',dheat:'Fjern\u00ADvarme',twin:'Digital tvilling'};
const padTitleNo=u=>{const n=upRaw(u);if(u.id==='ltc')return era()>=10?'Større plate\u00ADvogner':'Større over\u00ADføringsøse';if(u.id==='ltcn')return era()>=10?'Ekstra plate\u00ADvogn':'Ekstra over\u00ADføringsvogn';if(u.id==='hcap'&&AUTO())return'Vogn\u00ADkapasitet';if(u.id==='hspeed'&&AUTO())return'Vognfart';if(u.id==='lans')return lv('lans')?'Vegg\u00ADinjektorer':'Dørlanse';if(u.id==='charge'&&era()===1)return'Flere kasser';if(u.id==='charge'&&CS())return'Raskere bånd';if(u.id==='skip'&&rjEra())return'Større bånd';
 if(u.id==='power'&&era()===0)return'Sterkere blåse\u00ADmaskin';return PN[u.id]||n};
/* English pad titles come from the dictionary (keyed by the Norwegian text without soft hyphens) */
const padTitle=u=>{const n=padTitleNo(u);return NO_()?n:thy(n.replace(/\u00AD/g,''))};
const upName=u=>t_(upRaw(u).replace(/\u00AD/g,'')).replace(/\u00AD/g,'');
const hName=h=>t_(AUTO()&&h.op?h.op:h.n);
/* a station shows an upgrade when its era/building gate holds; during the first two heats (tutorial) only the intro ones */
const upOpen=u=>stOn(u.st)&&(!u.req||u.req())&&(u.intro||S.heats>=2||S.pres.n>0);
const upAvail=u=>upOpen(u)&&lv(u.id)<u.max;
function upSub(u){{const ns=neSub(u);if(ns)return ns}/* Phase 6 upgrades: 5g_new_eras.js */const l=lv(u.id),nx=l+1,ar=(a,b,un)=>a+' → '+b+(un?' '+un:''),pc=()=>t_('stk'),fa=n=>t_('+{0} % fart',n),ka=n=>t_('+{0} % kapasitet',n);switch(u.id){
 case'carry':return ar(capCarry(),capCarry()+2,pc());case'speed':return fa(8);
 case'yard':return t_('+{0} % skrap',22);case'kran':{const e5=CS()?1.5*(1+.15*lv('magnet')):1;return l?ar(tf(craneLift()),tf(4*(1+.38*l)*e5*(1+.4*opN('skrap'))),'t'):CS()?ar(tf(craneLift()),tf(4*e5),'t'):t_('Henter selv')}case'magnet':return ar(tf(craneLift()),tf(kranLoad()*1.5*(1+.15*(l+1))),'t');
 case'charge':return era()===1?ar(nBox(),nBox()+1,t_('kasser')):CS()?fa(20):ET()==='conv'?t_('+{0} % kasse',15):t_('+{0} % kurv',6);
 case'furnace':return ar(fcap(),Math.round(E_().cap*(1+.18*nx)),'t');
 case'power':return ET()==='conv'?ar(L1(blowT()),L1(E_().blow/(1+.15*nx)),t_('s blåsing')):ar(Math.round(MW()),Math.round(E_().P*(1+.15*nx)),t_(E_().pu));
 case'refine':return t_('−{0} % tid',14);case'tapauto':return t_('−{0} % tid',15);case'operator':return t_('Tapper ovnen for deg');
 case'ladle':return ar(1+l,2+l,t_('øser'));case'slagcap':return ar(potMax(),potMax()+2);
 case'slaggbil':return t_('Tømmer selv');case'elekkran':return t_('Fyller selv');
 case'kalk':case'o2':case'kull':return l?ka(24):t_('Bygg anlegget');
 case'lans':return t_('+{0} % O₂',l?33:35);case'forvarm':return t_('−{0} % kWh/t',12);
 case'lfq':return'×'+L1(qLF())+' → ×'+L1(qLF()+.03);case'lft':return fa(20);case'osekran':return fa(25);
 case'kokup':return ar(slotsMax(),slotsMax()+1);case'kokbig':return ar(L1(IT()),L1(IT()+.5),'t');
 case'solid':return fa(25);case'kran2':return fa(28);case'kanal':return t_('Raskere oppsett');case'hette':return t_('Mindre kapp');
 case'strands':return ar(nStr(),nStr()+1);case'caster':return fa(11);case'torch':return t_('+{0} % utbytte',L1(1.5));
 case'turret':return t_('Sekvensstøping');case'magkran':return l?ar(magLoad(),magLoad()+1,pc()):t_('Flytter selv');case'varm':return t_('Rullebane');
 case'truck':return t_('+{0} % alle kjøpere',15);case'renh':return t_('Vask hvert {0}. min',[6,3,1.5][min(2,l)]);case'hspeed':return fa(8);case'hcap':return ar(hcap(),hcap()+2,pc());
 case'bjelke':return ka(60);case'splitt':return t_('+{0} % valsefart',30);case'stelmor':return fa(25);
 case'rullkob':case'ktrans':return t_('Automatisk');
 case'rjsize':return rjEra()?t_('+{0} % effekt',17):t_('+{0} % råjern',17);case'malmtog':return t_('+{0} % malm',22);case'malmkran':return l?ar(tf(malmLoad()),tf(4*(1+.38*l)),'t'):t_('Henter selv');
 case'skip':return ar(skipCap(),skipCap()+8,'t');case'torp':return ar(torpCap(),Math.round(12*(1+.22*nx)*(rjEra()?1.6:1)),'t');case'torpn':return ar(nTorp(),nTorp()+1,t_('vogner'));
 case'koks':case'cowper':return l?ka(24):t_('Bygg anlegget');
 /* Phase 3 */
 case'sort':return t_('Cu {0} → {1} %',dsep(cuPct().toFixed(2)),dsep((.22-.14*[0,.4,.7,1][min(3,nx)]).toFixed(2)));case'tdheat':return t_('Jevnere overheting');case'slagdet':case'ems':return t_('Færre feilemner');
 case'hss':return fa(12);case'insp':return t_('Finner og sliper feil');case'pass':return t_('Grønn pris +{0} %',Math.round(clamp((1.05-co2t())*.14,0,.14)*100));case'endless':return t_('Støp rett til armering');
 case'elspd':return fa(16);case'loop':return ar(L1(1.2+1.3*l),L1(1.2+1.3*nx),'s');case'robot':return t_('Bøyer og sveiser kurver');case'robspd':return fa(16);
 case'slagmill':return t_('Slaggpris ×{0}',L1(1+1.2*nx));case'dheat':return t_('Varme fra ovnen blir inntekt');case'co2':return ar(L1(co2t()),L1(max(.05,co2t()-.09)),t_('t CO₂/t'));case'twin':return t_('+{0} % pris',2);
 /* Phase 4 */
 case'elyz':return ar(Math.round(elyMW()),Math.round(elyMW(nx)),'MW');case'h2st':return l===2?t_('Fjellhall: ×{0} lager',3):ar(tf(h2Cap()),tf(h2Cap(nx)),t_('t H₂'));
 case'shaft':return ar(tf(shaftCap()*60),tf(shaftCap(nx)*60),t_('t/min'));case'pellet':return t_('+{0} % pellets',18);case'dribelt':return ar(tf(driBelt()*60),tf(driBelt(nx)*60),t_('t/min'));
 case'esfmw':return ar(Math.round(esfMW()),Math.round(esfMW(nx)),'MW');case'etorp':return ar(Math.round(60*(1+.2*l)),Math.round(60*(1+.2*nx)),'t');case'etorpn':return ar(2+l,3+l,t_('vogner'));case'sinter':return t_('{0} → {1} % jern',Math.round(feY()*100),Math.round([.5,.58,.64][min(2,l+1)]*100));case'togp':return t_('+{0} % pris',8);case'kaip':return t_('+{0} % pris',4);
 /* Phase 5 */
 case'cells':return ar(nCell(),nCell()+1,t_('celler'));case'rect':return ar(cellKA(),Math.round(240*cellK(nx)),'kA');case'anode':return ar(Math.round(anodeAv()*100),Math.round(anodeAv(nx)*100),t_('% i drift'));
 case'o2c':return t_('O₂-pris ×{0}',L1(1+.2*nx));case'ltc':return ar(torpCap(),torpCap(nx),'t');case'ltcn':return ar(nTorp(),nTorp()+1,t_('vogner'));case'indmw':return ar(Math.round(E_().type==='ind'?MW():ERA[10].P*(1+.15*l)),Math.round(ERA[10].P*(1+.15*nx)),'MW');
 case'pmw':return ar(Math.round(plsMW()),Math.round(plsMW(nx)),'MW');case'ptorch':return ar(nTorch(),nTorch()+1,t_('brennere'));case'fines':return t_('+{0} % malmstøv',9);case'cond':return ar(Math.round(waterK()*100),Math.round(waterK(nx)*100),t_('% vann tilbake'));
 case'tanks':return ar(nTankE(),nTankE()+1,t_('kar'));case'ewcur':return t_('+{0} % plater',5);case'harv':return ar(tf(harvR()*60),tf(harvR(nx)*60),t_('t/min'));}
 return fa(16)}

/* ---------- runtime state ---------- */
const P={x:POS.start.x,y:POS.start.y,vx:0,vy:0,walk:0,stack:[],cd:0,moving:false};
const parts=[],flyers=[],texts=[],coins=[],helpers=[],movers=[];
const cam={x:P.x,y:P.y};let zoom=1,cssW=380,cssH=700,dpr=1,T=0,shake=0,shx=0,shy=0;
const G={idleS:0,hOff:0,fullHint:0,mode:'intro',introT:0,tapHint:0,earnWin:0,winT:0,offline:0,idleT:0,vSrcLoaded:0,trips:0,modal:null,presT:0,lvlFx:0,swIn:{},chFx:0,slagT:0,slagRecover:0,crane:null,mapOn:false};
