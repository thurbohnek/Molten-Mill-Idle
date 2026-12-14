// Pad plates: a row pad's name plate must never be hidden by something in the scene (another pad, a cash pile, a sign).
// Plates under the HUD are fine (they come back when you scroll). Sweeps the camera over the works in every era.
// Run: node tests/padlabel.js [index.html]   (PLERAS=0,1,2 picks eras)
const {chromium}=require('playwright');
const FILE=process.argv[2]||require('path').join(__dirname,'../index.html');
const ERAS=(process.env.PLERAS||'0,1,2,3,4,5,6,7,8,9,10,11,12,13,14').split(',').map(Number);
(async()=>{const b=await chromium.launch();const bad={};let errs=[];
for(const [VW,VH] of [[390,800],[800,390]]){const p=await b.newPage({viewport:{width:VW,height:VH}});p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+FILE);await p.waitForTimeout(3000);
 for(const e of ERAS){
  await p.evaluate(([e])=>{const W=window.__smelt;if(W.G.mode!=='play')W.endIntro();W.toEra(e);const S=W.S;S.clean=1;S.moved=true;S.heats=999;
   for(const k of ['h_rj','h_skrap','h_ovn','h_blokk','h_strang'])S.lv[k]=Math.max(S.lv[k]||0,1)},[e]);
  await p.waitForTimeout(400);
  const miss=await p.evaluate(async()=>{const W=window.__smelt,G=W.G,P=W.P;G.lblMiss={};const fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
   const x0=W.WXL||-800,x1=4300,y1=W.WH||1600;
   for(const z of [0.9,1.5]){W.setUZ(z);for(let y=150;y<y1;y+=260)for(let x=x0+150;x<x1;x+=260){P.x=x;P.y=y;G.go=null;await fr();await fr()}}
   return Object.keys(G.lblMiss)});
  for(const k of miss)(bad[k]||(bad[k]=new Set())).add('e'+e+' '+VW+'x'+VH);
  process.stdout.write('.')}
 await p.close()}
await b.close();console.log('');
const keys=Object.keys(bad);for(const k of keys)console.log('HIDDEN plate',k,[...bad[k]].join(', '));
if(errs.length)console.log('page errors',errs.slice(0,3));
console.log(keys.length||errs.length?'FAIL':'PASS');process.exit(keys.length||errs.length?1:0)})();
