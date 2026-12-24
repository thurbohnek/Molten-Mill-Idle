// The rating box and the 2x offer must come after a build while the player just stands on the floor (24.12: they never did).
// Usage: node tests/asktest.js [page.html]
const {chromium}=require('playwright');const path=require('path');const page=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
 const run=async(name,ls,o={})=>{const c=await b.newContext({viewport:{width:393,height:852},hasTouch:true});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
  await p.addInitScript(ls=>{for(const k in ls)localStorage.setItem(k,ls[k])},ls);await p.goto('file://'+page+'?nointro');await p.waitForTimeout(2500);
  const r=await p.evaluate(async o=>{const W=__smelt,s=Studio;let rate=0,ad=0;try{W.endIntro()}catch(e){}for(let i=0;i<9&&W.G.modal;i++)W.closeModal();W.S.moved=true;
   s.native=true;s.plugin=n=>n==='AppReview'?{requestReview:async()=>{rate++}}:null;s.iap=Object.assign(s.iap||{},{ready:()=>o.shop!==false,price:()=>'$4.99',buy:async()=>false});
   s.ads.impl={interstitial:async()=>{await new Promise(r=>setTimeout(r,600));if(o.menu)document.querySelector('#menu').classList.add('on');if(!s.hooks.isPlaying()){ad++;window.__ads=ad}}};if(s.ui)s.ui.statsAskDue=()=>false;for(const k in o.ls)if(k.startsWith('kit.'))s.store.set(k,o.ls[k]);s.play.start=Date.now()-10*60000;
   const next=W.BUILDS.find(b=>!W.B_(b.id));W.build(next.id);await new Promise(r=>setTimeout(r,4500));const card=document.getElementById('eracard').classList.contains('on'),early=!!document.getElementById('studioOffer')||rate>0;for(let i=0;i<60&&document.getElementById('eracard').classList.contains('on');i++)await new Promise(r=>setTimeout(r,500));await new Promise(r=>setTimeout(r,3000));
   return{card,early,rate,ad,offer:!!document.getElementById('studioOffer'),playing:s.hooks.isPlaying(),wait:!!W.G.adWait,calm:!!W.G.calm,built:next.id}},{...o,ls});
  if(r.offer){await p.screenshot({path:'/tmp/offer.png'});await p.click('#studioOffer .n');await p.waitForTimeout(1500);r.after=await p.evaluate(()=>[!!document.getElementById('studioOffer'),!!__smelt.G.adWait,window.__ads||0]);r.ad=r.after[2]}
  console.log(name,JSON.stringify(r),er.join('|'));await c.close();ok(!er.length,name+': no errors');ok(!(r.card&&r.early),name+': nothing on top of the new-furnace card');return r};
 let r=await run('new player',{});ok(!r.rate&&!r.offer,'a new player is not asked');
 r=await run('3rd session',{'kit.ad.play':'600','kit.ad.sess':'4','kit.seen':String(Date.now())});ok(r.rate===1&&!r.offer,'the rating box comes');ok(r.playing&&!r.calm&&!r.wait,'the game plays on');
 r=await run('asked last week',{'kit.ad.play':'600','kit.ad.sess':'4','kit.rate.at':String(Date.now()-7*864e5)});ok(!r.rate,'not again within 60 days');
 r=await run('hooked',{'kit.ad.play':'3000','kit.ad.sess':'4'});ok(r.offer&&!r.rate,'the 2x offer comes');ok(r.after&&!r.after[0]&&!r.after[1],'No thanks closes it');
 ok(!r.ad,'no full-screen ad on top');
 const wk=String(Date.now()-7*864e5),H={'kit.ad.play':'3000','kit.ad.sess':'4','kit.rate.at':wk,'kit.offer.at':String(Date.now())};
 r=await run('ad moment',H);ok(r.ad===1&&!r.offer&&!r.rate,'one full-screen ad after a build');ok(r.playing&&!r.wait,'the game plays on after the ad');
 r=await run('ad, menu opened meanwhile',H,{menu:1});ok(!r.ad,'no ad over the menu');
 r=await run('ad, under 20 min',{...H,'kit.ad.play':'600'});ok(!r.ad,'no ad before 20 min');
 r=await run('ad, no ads bought',{...H,'kit.noads':'1'});ok(!r.ad,'no ad for a buyer');
 r=await run('owns 2x',{'kit.ad.play':'3000','kit.ad.sess':'4','molten.own2x':'1'});ok(!r.offer,'an owner gets no offer');
 await b.close();console.log(bad?'FAILED '+bad:'PASS');process.exit(bad?1:0)})()
