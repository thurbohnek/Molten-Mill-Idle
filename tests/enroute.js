// Walking to a tapped spot: no pick-ups or purchases on the way; the CLEAN ring needs the worker to stop on it.
// Run: node tests/enroute.js [index.html]
const {chromium}=require('playwright');const FILE=process.argv[2]||require('path').join(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+FILE);await p.waitForTimeout(3000);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
 const bad=[];
 const r=await p.evaluate(async()=>{const W=window.__smelt,S=W.S,G=W.G,P=W.P;if(G.mode!=='play')W.endIntro();W.toEra(0);S.money=1e6;const fr=n=>new Promise(r=>{let k=0;const f=()=>{if(++k<n)requestAnimationFrame(f);else r()};requestAnimationFrame(f)});
  await fr(30);const src=W.SRC.find(s=>s.open()&&W.count(s)>0);if(!src)return{skip:'no source with stock'};
  P.stack.length=0;P.x=src.x;P.y=src.y;
  // sent somewhere else: standing in the source while walking on must not pick up
  const far={x:src.x+900,y:src.y};const out={};for(let i=0;i<20;i++){G.go={pts:[far],i:0,tx:far.x,ty:far.y,t:W.T};P.x=src.x;P.y=src.y;await fr(1)}out.enroute=P.stack.length;
  G.go=null;P.x=src.x;P.y=src.y;await fr(40);out.arrived=P.stack.length;
  // CLEAN ring: walking across does not buy, standing still does
  W.dustTick&&W.dustTick(3600);P.stack.length=0;const C=W.CLEANP;const m0=S.money;
  for(let i=0;i<40;i++){P.x=C.x;P.y=C.y;P.vx=200;P.vy=0;await fr(1)}out.walk=Math.round(m0-S.money);
  P.x=C.x+200;P.vx=0;await fr(5);const m1=S.money;for(let i=0;i<60;i++){P.x=C.x;P.y=C.y;P.vx=0;P.vy=0;await fr(1)}out.stand=Math.round(m1-S.money);return out});
 console.log(JSON.stringify(r));
 if(r.skip)bad.push(r.skip);else{if(r.enroute!==0)bad.push('picked up on the way');if(!(r.arrived>0))bad.push('did not pick up on arrival');if(r.walk!==0)bad.push('walking across CLEAN paid');if(!(r.stand>0))bad.push('standing on CLEAN did not pay')}
 for(const x of bad)console.log('BAD',x);if(errs.length)console.log(errs.slice(0,3));const ok=!bad.length&&!errs.length;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
