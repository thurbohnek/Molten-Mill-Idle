// fling (browser): let go of a fast swipe and the camera glides on and slows down slowly; another swipe the same way adds speed;
// a tap on a gliding camera stops it without walking; a swipe held still before letting go does not glide
// usage: node tests/flingtest.js
const {chromium,devices}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os');
const PG=path.join(os.tmpdir(),'fling_page.html');fs.writeFileSync(PG,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0">'+fs.readFileSync(process.argv[2]||path.join(__dirname,'../game.html'),'utf8')+'</body></html>');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const br=await chromium.launch();const c=await br.newContext({...devices['Pixel 7']});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+PG);await p.waitForTimeout(4500);
if(await p.evaluate(()=>document.getElementById('modal').classList.contains('on')))await p.tap('#mdYes');await p.waitForTimeout(400);
const box=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height}});
const sx=box.l+box.w/2,sy=box.t+box.h/2;
const st=()=>p.evaluate(()=>{const W=window.__smelt;return{x:W.cam.x,y:W.cam.y,f:W.G.fling?Math.hypot(W.G.fling.vx,W.G.fling.vy):0,go:!!W.G.go,P:[W.P.x,W.P.y]}});
const centre=()=>p.evaluate(()=>{const W=window.__smelt;W.G.free=true;W.G.fling=null;W.cam.x=1400;W.cam.y=700});
const swipe=async(dx,steps,hold)=>{await p.mouse.move(sx,sy);await p.mouse.down();for(let i=1;i<=steps;i++){await p.mouse.move(sx+dx*i,sy);await p.waitForTimeout(16)}if(hold)await p.waitForTimeout(hold);await p.mouse.up()};
await p.evaluate(()=>window.__smelt.toEra(5));await p.waitForTimeout(800);await p.mouse.click(sx,sy-200);await p.waitForTimeout(1500);
await centre();await p.waitForTimeout(300);
await swipe(-30,8,0);const a0=await st();ok(a0.f>0,'a fast swipe leaves the camera gliding ('+Math.round(a0.f)+' units/s)');
await p.waitForTimeout(300);const a1=await st();await p.waitForTimeout(3500);const a2=await st();await p.waitForTimeout(800);const a3=await st();
ok(a1.x>a0.x+20,'it glides on the way it was swiped ('+Math.round(a1.x-a0.x)+')');ok(a2.x>a1.x,'and keeps going for a while ('+Math.round(a2.x-a0.x)+' in total)');
ok(Math.abs(a3.x-a2.x)<2&&a3.f===0,'then it slows down and stops');
/* (21.12) two swipes right after each other, sent inside the page with a clock of their own (16 ms per step): with real mouse
   moves a slow test machine used more than the 450 ms a follow-up swipe may take, and the result was down to luck */
await centre();await p.waitForTimeout(300);
const b=await p.evaluate(([x,y])=>{const W=window.__smelt,cv=document.getElementById('c'),real=performance.now;let T=real.call(performance);performance.now=()=>T;
 const ev=(n,px)=>cv.dispatchEvent(new PointerEvent(n,{pointerId:1,pointerType:'touch',isPrimary:true,bubbles:true,clientX:px,clientY:y}));
 const sw=dx=>{ev('pointerdown',x);for(let i=1;i<=8;i++){T+=16;ev('pointermove',x+dx*i)}ev('pointerup',x+dx*8);const f=W.G.fling;return f?Math.hypot(f.vx,f.vy):0};
 try{const a=sw(-30);T+=60;const c=sw(-30);T+=80;const d=sw(30);return[a,c,d]}finally{performance.now=real;W.G.fling=null}},[sx,sy]);
ok(b[0]>0&&b[1]>b[0]*1.3,'a second swipe the same way goes faster ('+Math.round(b[0])+' -> '+Math.round(b[1])+')');
ok(b[2]>0&&b[2]<b[1]&&b[2]<b[0]*1.1,'a swipe the other way does not add to the speed ('+Math.round(b[2])+')');
await centre();await p.waitForTimeout(300);await swipe(-30,8,0);await p.waitForTimeout(150);const P0=(await st()).P;await p.mouse.click(sx+40,sy+60);await p.waitForTimeout(100);const c1=await st();await p.waitForTimeout(500);const c2=await st();
ok(c1.f===0&&Math.abs(c2.x-c1.x)<2,'a tap on a gliding camera stops it');ok(!c2.go&&Math.hypot(c2.P[0]-P0[0],c2.P[1]-P0[1])<3,'and does not send the player walking');
await centre();await p.waitForTimeout(300);await swipe(-20,8,200);const d1=await st();await p.waitForTimeout(500);const d2=await st();ok(d1.f===0&&Math.abs(d2.x-d1.x)<2,'a swipe held still before letting go does not glide');
await p.evaluate(()=>{const W=window.__smelt;W.G.free=true;W.cam.x=4000});await p.waitForTimeout(200);await swipe(-30,8,0);await p.waitForTimeout(2000);const e1=await st();
const e2=await p.evaluate(()=>{const W=window.__smelt;return W.cam.x});ok(Math.abs(e2-e1.x)<2,'it stops at the edge of the works');
/* zoomed out as far as allowed (a tester had uz ~0.4): one ordinary 300 px swipe from the middle of the works glides under a screen width,
   it does not throw the camera to the edge of the works */
const zr=await p.evaluate(()=>{const W=window.__smelt;W.setUZ(.4);const vw=innerWidth/W.zoom,lo=W.WXL+vw/2-40,hi=W.WW-vw/2+40;W.G.free=true;W.G.fling=null;W.cam.x=(lo+hi)/2;return{lo,hi,z:W.zoom}});
await p.waitForTimeout(300);const z0=await st();await swipe(30,10,0);await p.waitForTimeout(4000);const z1=await st();
ok(z1.f===0&&z1.x>zr.lo+5,'zoomed out (zoom '+zr.z.toFixed(2)+'): one 300 px swipe from the middle does not reach the edge ('+Math.round(z0.x)+' -> '+Math.round(z1.x)+', edge '+Math.round(zr.lo)+')');
ok((z0.x-z1.x)*zr.z<300+box.w*.8,'and the glide is under one screen width ('+Math.round((z0.x-z1.x)*zr.z)+' px on screen)');
/* the player cannot zoom out so far that the pads, prices and labels are left out (a tester at zoom ~0.27 saw none) */
const zf=await p.evaluate(()=>{const W=window.__smelt;W.setUZ(.03);const z=W.zoom;W.setUZ(1);return z});ok(zf<.3,'the player can zoom out to see the whole works (zoom '+zf.toFixed(2)+')');
const zd=await p.evaluate(async()=>{const W=window.__smelt;W.S.money=1e9;W.setUZ(.03);await new Promise(r=>setTimeout(r,400));const n=W.G.padDots;W.setUZ(1);return n});ok(zd>0,'zoomed far out, affordable pads show as coin markers ('+zd+')');
/* a walk that starts while the worker is off-screen (his edge bubble shows) brings the camera back to him */
await p.evaluate(()=>{const W=window.__smelt;W.setUZ(1);W.G.free=true;W.G.fling=null;W.cam.x=W.P.x+3000});await p.waitForTimeout(300);
const w1=await p.evaluate(()=>{const W=window.__smelt,pin=!!W.G.pin,ok=W.goTo(W.P.x+30,W.P.y);return{pin,ok,free:W.G.free}});
ok(w1.pin&&w1.ok&&w1.free,'a walk started with the worker off-screen leaves the camera where it was swiped (the edge bubble brings it back) '+JSON.stringify(w1));
ok(errs.length===0,'no page errors '+errs.slice(0,2).join(' | '));
await br.close();console.log(fails?'FAIL '+fails:'PASS');process.exitCode=fails?1:0})();
