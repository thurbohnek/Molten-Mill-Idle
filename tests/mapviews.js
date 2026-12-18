// Map views: every view draws something in every era (no page errors), the choice is remembered, and "Go there" walks.
// Run: node tests/mapviews.js [index.html]
const {chromium}=require('playwright');
const FILE=process.argv[2]||require('path').join(__dirname,'../index.html');
const VIEWS=['simple','tiles','layout','line','width','load'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+FILE);await p.waitForTimeout(3000);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}const bad=[];
 for(let e=0;e<=14;e++){await p.evaluate(([e])=>{const W=window.__smelt;if(W.G.mode!=='play')W.endIntro();W.toEra(e)},[e]);await p.waitForTimeout(1500);
  await p.click('#mapBtn');await p.waitForTimeout(200);
  for(const v of VIEWS){await p.click(`#mViews [data-v="${v}"]`);await p.waitForTimeout(150);
   const r=await p.evaluate(([v])=>{const alt=document.getElementById('mapAlt'),sv=document.getElementById('mapSvg');return{alt:alt.hidden?0:alt.querySelectorAll('[data-id]').length,svg:document.getElementById('mapScroll').hidden?0:sv.querySelectorAll('.node').length,head:document.getElementById('mapHead').textContent.length,pressed:document.querySelector('#mViews [aria-pressed="true"]').dataset.v}},[v]);
   if(r.alt+r.svg<1||r.pressed!==v)bad.push(`e${e} ${v} ${JSON.stringify(r)}`)}
  await p.click('#mapClose');process.stdout.write('.')}
 // remembered in the save
 const kept=await p.evaluate(()=>{const W=window.__smelt;return W.S.mapView});if(kept!=='load')bad.push('mapView not kept: '+kept);
 // Go there from the simple card walks the player
 await p.evaluate(()=>{const W=window.__smelt;W.toEra(0)});await p.waitForTimeout(800);await p.click('#mapBtn');await p.click('#mViews [data-v="simple"]');await p.waitForTimeout(300);
 const go=await p.$('#mapAlt [data-go]');if(go){await go.click();await p.waitForTimeout(200);const g=await p.evaluate(()=>!!window.__smelt.G.go&&!window.__smelt.G.mapOn);if(!g)bad.push('Go there did not start a walk')}
 console.log('');for(const x of bad)console.log('BAD',x);if(errs.length)console.log('page errors',errs.slice(0,3));
 const ok=!bad.length&&!errs.length;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
