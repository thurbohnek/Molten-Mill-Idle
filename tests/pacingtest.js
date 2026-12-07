// frame pacing and coming back (browser): ~60 draws/s while playing, ~30 after 15 s without input, none under the map;
// coming back after more than a minute in the background pays the offline earnings; resize without a size change keeps the canvas
// usage: node tests/pacingtest.js
const {chromium}=require('playwright'),path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860},deviceScaleFactor:2,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(6000);
try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
await p.evaluate(()=>{const W=window.__smelt;if(W.G.mode!=='play')W.endIntro();W.S.heats=9;W.S.moved=true});
const rate=async ms=>{const a=await p.evaluate(()=>window.__smelt.G.drawN||0);await p.waitForTimeout(ms);const b2=await p.evaluate(()=>window.__smelt.G.drawN||0);return (b2-a)/(ms/1000)};
await p.mouse.move(200,400);await p.mouse.move(210,410);const r1=await rate(2000);ok(r1>45&&r1<=63,'about 60 draws per second while playing ('+r1.toFixed(1)+')');
await p.evaluate(()=>{const W=window.__smelt;W.G.go=null;W.G.fling=null});await p.waitForTimeout(16000);const r2=await rate(3000);ok(r2>22&&r2<=33,'about 30 per second after 15 s without input ('+r2.toFixed(1)+')');
await p.mouse.move(100,300);await p.waitForTimeout(300);const r3=await rate(1500);ok(r3>45,'back to 60 on input ('+r3.toFixed(1)+')');
await p.evaluate(()=>window.__smelt.openMap(true));await p.waitForTimeout(300);const h0=await p.evaluate(()=>window.__smelt.S.heats);const r4=await rate(1500);ok(r4===0,'nothing is drawn under the map ('+r4+')');
await p.evaluate(()=>window.__smelt.openMap(false));await p.waitForTimeout(300);ok((await rate(1000))>20,'drawing resumes when the map closes');
const cw=await p.evaluate(()=>{const c=document.querySelector('canvas');c.getContext('2d');window.__cw0=c.width;dispatchEvent(new Event('resize'));return [window.__cw0,c.width]});ok(cw[0]===cw[1],'a resize without a size change keeps the canvas ('+cw.join('/')+')');
const pay=await p.evaluate(()=>{const W=window.__smelt;for(let i=0;i<4;i++)W.hire&&0;const m0=W.S.money;W.S.rate=1000;W.G.hidAt=Date.now()-300000;const nh=W.helpers.length;W.backPay();return{m0,m1:W.S.money,nh}});
if(pay.nh>=2)ok(pay.m1-pay.m0>=1000*300*.3-1,'coming back after 5 min pays the offline earnings (+'+Math.round(pay.m1-pay.m0)+')');else{const p2=await p.evaluate(()=>{const W=window.__smelt;W.hire('ovn',2);W.hire('strang',2);const m0=W.S.money;W.S.rate=1000;W.G.hidAt=Date.now()-300000;W.backPay();return W.S.money-m0});ok(p2>=1000*300*.3-1,'coming back after 5 min pays the offline earnings (+'+Math.round(p2)+')')}
const short=await p.evaluate(()=>{const W=window.__smelt;const m0=W.S.money;W.S.rate=1000;W.G.hidAt=Date.now()-30000;W.backPay();return W.S.money-m0});ok(short===0,'a short switch (30 s) pays nothing');
ok(errs.length===0,'no page errors '+errs.slice(0,2).join(' | '));
await b.close();console.log(fails?'FAIL '+fails:'PASS');process.exitCode=fails?1:0})();
