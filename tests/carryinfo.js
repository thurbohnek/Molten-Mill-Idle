// Holding a finger on the worker (or his stack) explains what he carries.
// Run: node tests/carryinfo.js [index.html]
const {chromium}=require('playwright');const FILE=process.argv[2]||require('path').join(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:800},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+FILE);await p.waitForTimeout(3000);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
 await p.evaluate(()=>{const W=window.__smelt;if(W.G.mode!=='play')W.endIntro();W.toEra(0);W.setUZ(1.2)});await p.waitForTimeout(1500);
 const pos=await p.evaluate(async()=>{const W=window.__smelt,P=W.P;P.stack.length=0;const s=W.SRC.find(s=>s.open()&&W.count(s)>0);W.G.go=null;for(let i=0;i<60;i++){P.x=s.x;P.y=s.y;await new Promise(r=>requestAnimationFrame(r))}
  await new Promise(r=>setTimeout(r,600));const r=document.querySelector('canvas').getBoundingClientRect();return{n:P.stack.length,x:r.left+r.width/2+(P.x-W.cam.x)*W.zoom,y:r.top+r.height/2+(P.y-30-W.cam.y)*W.zoom}});
 await p.mouse.move(pos.x,pos.y);await p.mouse.down();await p.waitForTimeout(800);
 const txt=await p.evaluate(()=>{const i=document.getElementById('info');return i.classList.contains('on')?document.getElementById('infoT').textContent+' | '+document.getElementById('infoP').textContent+' | '+document.getElementById('infoN').textContent:'(no info)'});
 await p.mouse.up();await p.screenshot({path:'/tmp/carryinfo.png'});console.log(pos.n,'items:',txt);
 const ok=pos.n>0&&/You carry|Du bærer/.test(txt)&&!errs.length;if(errs.length)console.log(errs);console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
