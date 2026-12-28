// What's new stays open while the player is tapping in the game, and counts as seen first when OK is pressed. node tests/wntest.js
const {chromium}=require('playwright'),path=require('path');let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:360,height:740},hasTouch:true})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const st=()=>p.evaluate(()=>({on:document.getElementById('modal').classList.contains('on'),t:document.getElementById('mdT').textContent,wn:window.__smelt.S.wn}));
const go=async()=>{await p.waitForTimeout(1200);await p.evaluate(()=>window.__smelt.endIntro())};
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(1000);
await p.evaluate(()=>{const W=window.__smelt;W.endIntro();if(W.G.modal)W.closeModal();Object.assign(W.S,{heats:90,moved:true,introSeen:1,wn:'7.17.0',bxTip:1});W.save()});await p.reload();await go();
for(let i=0;i<20;i++){await p.touchscreen.tap(180,640);await p.waitForTimeout(250)}
let s=await st();ok(s.on&&s.t==="What's new",'still open after 20 taps beside it');ok(s.wn==='7.17.0','not marked as seen yet');
await p.reload();await go();await p.waitForTimeout(3600);s=await st();ok(s.on&&s.t==="What's new",'comes again when OK was not pressed');
await p.tap('#mdYes');await p.waitForTimeout(300);s=await st();ok(!s.on&&s.wn!=='7.17.0','OK closes it and marks it as seen');
await p.reload();await go();await p.waitForTimeout(4000);s=await st();ok(!(s.on&&s.t==="What's new"),'does not come again');
await p.evaluate(()=>window.__smelt.showStart());await p.waitForTimeout(100);await p.touchscreen.tap(180,725);await p.waitForTimeout(100);ok((await st()).on,'another card: a tap at once does not close it');await p.waitForTimeout(900);await p.touchscreen.tap(180,725);await p.waitForTimeout(100);ok(!(await st()).on,'a tap beside it later does');
ok(!er.length,'no page errors '+er.slice(0,2));await b.close();console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0)})()
