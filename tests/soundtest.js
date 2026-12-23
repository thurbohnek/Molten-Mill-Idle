// Ambience + footsteps (2s_sound.js), headless Chromium: the audio graph is built once (no nodes made per frame over 60 s of
// play), no page errors, the machine voices rise and fall as the player walks past the furnace and the rolling mill, footsteps
// are scheduled while walking, the Ambience switch and the Sound switch silence the layer, a modal ducks it.
// usage: node tests/soundtest.js [game.html] [gains-log path]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PG=path.join(require('os').tmpdir(),'sound_page.html');
fs.writeFileSync(PG,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0">'+fs.readFileSync(process.argv[2]||path.join(__dirname,'../game.html'),'utf8')+'</body></html>');
const LOG=process.argv[3]||'/home/claude/fut_shots/up/snd/gains.txt';
let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ctx=await b.newContext({viewport:{width:800,height:600}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
/* count every audio node made, and every footstep envelope */
await p.addInitScript(()=>{window.__an={n:0,by:{}};const P=(window.AudioContext||window.webkitAudioContext).prototype;
 for(const k of Object.getOwnPropertyNames(BaseAudioContext.prototype))if(/^create/.test(k)&&typeof BaseAudioContext.prototype[k]==='function'){const f=BaseAudioContext.prototype[k];
  BaseAudioContext.prototype[k]=function(){window.__an.n++;window.__an.by[k]=(window.__an.by[k]||0)+1;return f.apply(this,arguments)}}});
await p.goto('file://'+PG);await p.waitForTimeout(800);
try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
await p.waitForTimeout(300);await p.keyboard.press('KeyQ');/* a key press starts the sound (initAudio), like the first tap */await p.waitForTimeout(300);
const setup=await p.evaluate(()=>{const W=window.__smelt;try{W.endIntro()}catch(e){}/* (23.12) cards that pause the game are closed: on a slow machine the start card came after the click above, and since 19.12 the route card */W.S.introSeen=2;W.S.rtSeen=new Proxy({},{get:()=>1});W.G.modal&&W.closeModal();W.S.moved=true;W.S.endSeen=1;W.S.mute=false;
 W.toEra(3);W.build('vv');W.S.money=0;W.rebuildSolids&&W.rebuildSolids();W.P.x=330;W.P.y=700;W.cam.x=330;W.cam.y=700;W.G.free=false;
 /* keep the furnace melting and the mill rolling while we walk (the economy itself is not under test) */
 window.__keep=setInterval(()=>{const F=W.F;if(F.state==='melt'&&F.solid<5)F.solid=20;const n=W.NODE.vv;if(n.in.length<2)n.in.push({k:'billet',t:1.2,q:1})},200);
 return{ac:!!W.AU.ac,state:W.AU.ac&&W.AU.ac.state,v:!!W.AMB.v,era:W.era?W.era():null}});
ok(setup.ac&&setup.v,'audio context and ambience voices exist: '+JSON.stringify(setup));
const n0=await p.evaluate(()=>window.__an.n);
await p.evaluate(()=>{window.__smelt.AMB.log=[]});
/* walk east past the furnace (800,600) and the rolling mill (2470,600), then back west */
const walk=async(x,y,ms)=>{await p.evaluate(([x,y])=>window.__smelt.goTo(x,y),[x,y]);await p.waitForTimeout(ms)};
await walk(560,760,4000);await walk(1250,760,6000);await walk(2000,760,6000);await walk(2600,760,6000);await walk(3000,760,4000);await walk(1000,760,14000);
/* footsteps: count the step envelopes the player made */
const steps=await p.evaluate(()=>{const v=window.__smelt.AMB.v.step;return v.t>0});
ok(steps,'footstep envelopes were scheduled while walking');
const log=await p.evaluate(()=>window.__smelt.AMB.log.slice());
/* stand still the rest of the minute */
await p.waitForTimeout(Math.max(0,60000-40000-500));
const n1=await p.evaluate(()=>window.__an);
ok(n1.n-n0<=40,`audio nodes made during ~60 s of play: ${n1.n-n0} (only the game's one-shot sfx may make nodes) – by kind ${JSON.stringify(n1.by)}`);
/* rise and fall: near the furnace the crackle/hum is up, near the mill the furnace layer is down and the mill hum is up */
const near=(x0,x1)=>log.filter(r=>r.x>=x0&&r.x<=x1);const avg=(a,k)=>a.length?a.reduce((s,r)=>s+r[k],0)/a.length:0;
const fz=near(650,950),mz=near(2300,2700),far=near(1500,1900);
const fh=avg(fz,'hum'),mh=avg(mz,'hum'),fc=avg(fz,'crack'),mc=avg(mz,'crack'),fr=avg(fz,'roar'),mr=avg(mz,'roar');
console.log(`  furnace zone: n=${fz.length} hum ${fh.toFixed(4)} crack ${fc.toFixed(4)} roar ${fr.toFixed(4)} | mill zone: n=${mz.length} hum ${mh.toFixed(4)} crack ${mc.toFixed(4)} roar ${mr.toFixed(4)} | between: roar ${avg(far,'roar').toFixed(4)}`);
ok(fz.length>5&&mz.length>5,'the camera passed both the furnace and the mill');
ok(fr>mr*3&&fc>mc*3,'furnace roar/crackle are much louder at the furnace than at the mill');
ok(mh>0,'the mill motor hum is on at the mill');
const mx=Math.max(...log.map(r=>Math.max(r.roar,r.crack,r.hum,r.rumble,r.hiss,r.whine)));ok(mx<=.12,'no voice above 0.12 before the master gain: '+mx.toFixed(3));
ok(log.length>200&&log.length<60*16,`ambience updates ≤ ~15/s: ${log.length} ticks in ~40 s`);
/* the Ambience switch and the modal duck the bus */
const bus=async()=>p.evaluate(()=>window.__smelt.AMB.bus.gain.value);
await p.click('#menuBtn');await p.waitForTimeout(800);const bMenu=await bus();
await p.click('[data-tab="set"]');await p.waitForTimeout(300);await p.click('#mAmb');await p.waitForTimeout(1500);const bOff=await bus();const pressed=await p.evaluate(()=>document.getElementById('mAmb').getAttribute('aria-pressed'));
await p.click('#mAmb');await p.keyboard.press('Escape');await p.waitForTimeout(1500);const bOn=await bus();
ok(bMenu<.6,'the open menu ducks the ambience: '+bMenu.toFixed(2));ok(bOff<.02&&pressed==='false','the Ambience switch turns the layer off: '+bOff.toFixed(3));ok(bOn>.9,'and back on: '+bOn.toFixed(2));
ok(await p.evaluate(()=>window.__smelt.S.ambOff===false),'setting stored in the save state');
/* (23.12, battery) the audio context runs only when there is something to hear */
const st=()=>p.evaluate(()=>{const A=window.__smelt.AU;return{s:A.ac&&A.ac.state,g:A.m?+A.m.gain.value.toFixed(2):-1,idle:A.idle}});const wait=ms=>p.waitForTimeout(ms);
const fire=(t,d)=>p.evaluate(([t,d])=>(d?document:window).dispatchEvent(new Event(t)),[t,d]);let q;
const plugged=await p.evaluate(()=>Object.values(window.__smelt.AMB.v).filter(v=>v.gt.on).length);ok(plugged<10,'silent voices are unplugged: '+plugged+' of 10 plugged in');
await p.click('#menuBtn');await p.click('[data-tab="set"]');await p.click('#mSound');await wait(500);q=await st();ok(q.s==='suspended','Sound off stops the audio context: '+JSON.stringify(q));
await fire('blur');await wait(200);await fire('focus');await wait(400);q=await st();ok(q.s==='suspended','…and coming back to the app does not start it: '+JSON.stringify(q));
await p.mouse.click(5,300);await wait(300);await p.keyboard.press('KeyQ');await wait(300);q=await st();ok(q.s==='suspended','…nor does a tap in the game: '+JSON.stringify(q));
if(!await p.evaluate(()=>document.getElementById('menu').classList.contains('on')))await p.click('#menuBtn');await p.click('#mSound');await wait(900);q=await st();ok(q.s==='running'&&q.g>.6,'Sound on starts it again: '+JSON.stringify(q));
for(const[a,z,d]of[['blur','focus',0],['pause','resume',1]]){await fire(a,d);await wait(300);q=await st();ok(q.s==='suspended',a+' (a phone call) silences: '+JSON.stringify(q));await fire(z,d);await wait(900);q=await st();ok(q.s==='running'&&q.g>.6,z+' brings the sound back: '+JSON.stringify(q))}
/* Ambience off: rests after 10 s without an effect, the next effect wakes it */
await p.click('#mAmb');await p.evaluate(()=>{window.__smelt.pause(false)});let rest=false;for(let i=0;i<30&&!rest;i++){await wait(1000);q=await st();rest=q.s==='suspended'&&q.idle}ok(rest,'Ambience off and nothing to hear: the context rests '+JSON.stringify(q));
await p.click('#mAmb');await wait(900);q=await st();ok(q.s==='running'&&!q.idle&&q.g>.6,'Ambience on wakes it: '+JSON.stringify(q));
/* after an ad on iPhone the kit has the engine rebuilt */
const re=await p.evaluate(async()=>{const A=window.__smelt.AU,o=A.ac;if(window.Studio&&Studio.hooks&&Studio.hooks.audioReset)Studio.hooks.audioReset();else{o.close();A.ac=null;A.want=true}/* the bare game.html has no kit: the frame loop makes a new one */await new Promise(r=>setTimeout(r,900));return{nw:A.ac!==o,old:o.state,s:A.ac&&A.ac.state,g:A.m.gain.value,on:Object.values(window.__smelt.AMB.v).some(v=>v.gt.on)}});ok(re.nw&&re.old==='closed'&&re.s==='running'&&re.g>.6&&re.on,'audioReset after an ad gives a new, sounding engine: '+JSON.stringify(re));
await p.keyboard.press('Escape');
ok(errs.length===0,'no page errors '+JSON.stringify(errs));
/* write the gains log */
fs.mkdirSync(path.dirname(LOG),{recursive:true});
const K=['roar','crack','hum','rumble','hiss','whine'];
fs.writeFileSync(LOG,'# Molten Mill Idle – ambience voice gains per tick (before master 0.7) while walking east past the furnace (x≈800) and the rolling mill (x≈2470) and back.\n# era 3 (arc furnace 1975) + rolling mill; t = game seconds, x,y = camera centre\n'+
 't\tx\ty\t'+K.join('\t')+'\n'+log.map(r=>[r.t,r.x,r.y,...K.map(k=>r[k].toFixed(4))].join('\t')).join('\n')+'\n');
console.log('  gains log: '+LOG+' ('+log.length+' rows)');
/* other eras: the steam age, Consteel, the future plants – no errors, some voice is on near the furnace, future tones are sines */
const SPOT={11:[-300,2000,100,2000],12:[3000,2000,3300,2000],13:[1250,1950,1550,1950],14:[2450,1950,2750,1950]};
for(const e of[0,5,8,10,11,12,13,14]){const sp=SPOT[e]||[700,760,1100,760];const cx2=await b.newContext({viewport:{width:800,height:600}});const pg=await cx2.newPage();const er=[];pg.on('pageerror',x=>er.push(x.message));await pg.goto('file://'+PG);await pg.waitForTimeout(600);
 try{await pg.getByText('Start',{exact:true}).click({timeout:3000})}catch(_){}await pg.keyboard.press('KeyQ');
 await pg.evaluate(([e,sp])=>{const W=window.__smelt;try{W.endIntro()}catch(_){}W.S.endSeen=1;if(e)W.toEra(e);W.rebuildSolids&&W.rebuildSolids();W.P.x=sp[0];W.P.y=sp[1];W.cam.x=sp[0];W.cam.y=sp[1];W.AMB.log=[];
  setInterval(()=>{const F=W.F;if(F.state==='melt'&&F.solid<5)F.solid=20},200)},[e,sp]);
 await pg.evaluate(sp=>window.__smelt.goTo(sp[2],sp[3]),sp);await pg.waitForTimeout(3500);
 const r=await pg.evaluate(()=>{const W=window.__smelt,L=W.AMB.log.filter(q=>q.t>1),K=['roar','crack','hum','rumble','hiss','whine'],m={};for(const k of K)m[k]=+Math.max(0,...L.map(q=>q[k])).toFixed(4);return{era:W.era(),cam:[Math.round(W.cam.x),Math.round(W.cam.y)],m,hum:W.AMB.v.hum.o[0].type,steps:W.AMB.v.step.t>0}});
 ok(er.length===0&&r.era===e&&Object.values(r.m).some(v=>v>.003),`era ${r.era} cam ${r.cam}: no errors, voices ${JSON.stringify(r.m)}, hum ${r.hum}, steps ${r.steps} ${er.join(' ')}`);
 if(r.era>=8)ok(r.hum==='sine','future era hum is a clean sine');await cx2.close()}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
