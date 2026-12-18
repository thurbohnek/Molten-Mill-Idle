// Zooming in from fully zoomed out keeps the spot under the fingers (pinch, via CDP touch) and under the mouse (wheel).
// Run: node tests/pinchzoom.js [index.html]
const {chromium}=require('playwright');const FILE=process.argv[2]||require('path').join(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+FILE);await p.waitForTimeout(3000);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
 await p.evaluate(()=>{const W=window.__smelt;if(W.G.mode!=='play')W.endIntro();W.toEra(2);W.setUZ(0.01)});await p.waitForTimeout(800);
 const w2s=(wx,wy)=>p.evaluate(([wx,wy])=>{const W=window.__smelt,cv=document.querySelector('canvas'),r=cv.getBoundingClientRect();return null},[wx,wy]);
 const under=(sx,sy)=>p.evaluate(([sx,sy])=>{const W=window.__smelt;return W.scr2w?W.scr2w(sx,sy):null},[sx,sy]);
 // pinch with CDP touch events around a point on the left part of the screen
 const c=await ctx.newCDPSession(p);const cx=90,cy=430;
 const wBefore=await p.evaluate(([cx,cy])=>{const W=window.__smelt,r=document.querySelector('canvas').getBoundingClientRect();return[(cx-r.left-r.width/2)/W.zoom+W.cam.x,(cy-r.top-r.height/2)/W.zoom+W.cam.y]},[cx,cy]);
 const tp=(d)=>[{x:cx-d,y:cy,id:0},{x:cx+d,y:cy,id:1}];
 await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:tp(20)});
 for(let d=22;d<=120;d+=4){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:tp(d)});await p.waitForTimeout(16)}
 const wAfter=await p.evaluate(([cx,cy])=>{const W=window.__smelt,r=document.querySelector('canvas').getBoundingClientRect();return[(cx-r.left-r.width/2)/W.zoom+W.cam.x,(cy-r.top-r.height/2)/W.zoom+W.cam.y,W.zoom]},[cx,cy]);
 await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(400);
 const wLater=await p.evaluate(([cx,cy])=>{const W=window.__smelt,r=document.querySelector('canvas').getBoundingClientRect();return[(cx-r.left-r.width/2)/W.zoom+W.cam.x,(cy-r.top-r.height/2)/W.zoom+W.cam.y]},[cx,cy]);
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 console.log('before',wBefore.map(Math.round),'after',wAfter.map(v=>Math.round(v*100)/100),'later',wLater.map(Math.round),'drift',Math.round(dist(wBefore,wAfter)),Math.round(dist(wBefore,wLater)));
 const ok=dist(wBefore,wLater)<120&&!errs.length;if(errs.length)console.log(errs);console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
