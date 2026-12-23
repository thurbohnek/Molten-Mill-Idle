// Contracts in the browser (needs sh build.sh first): offer card, progress pill and reward card at 390x844 and 874x402, eras 1, 4, 8, 11 and 14.
// Each must stay inside the screen, clear of the goal bar, the top chips, the status line and the order card, and not cover the
// player or a pad near him (the camera shifts the player down under a centered card; on low wide screens the card goes beside
// the goal bar). Accept / Decline / tap-to-close by real clicks; English texts; menu shows reputation. Screenshots in $OUT.
// usage: OUT=/some/dir node tests/contractshot.js   (GUTTER=1: the artifact page with its 16 px side gutter instead of full-bleed)
const {chromium}=require('playwright');const fs=require('fs');
const path=require('path'),ROOT=path.join(__dirname,'..'),PG=path.join(require('os').tmpdir(),'contract_page.html'),OUT=(process.env.OUT||path.join(require('os').tmpdir(),'contracts'))+'/';fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(PG,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+(process.env.GUTTER?'':/<style>\/\* standalone[^]*?<\/style>/.exec(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))[0])+'</head><body style="margin:0">'+fs.readFileSync(path.join(ROOT,'game.html'),'utf8')+'</body></html>');
let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const inter=(a,b)=>a&&b&&a.x<b.x+b.w-1&&b.x<a.x+a.w-1&&a.y<b.y+b.h-1&&b.y<a.y+a.h-1;
(async()=>{const b=await chromium.launch();
/* eras 8–14 too (the light future floor and the band below the works); CTERAS=1,4 limits the run */
const ERAS=(process.env.CTERAS||'1,4,8,11,14').split(',').map(Number);
for(const [w,h,era] of ERAS.flatMap(e=>[[390,844,e],[874,402,e]])){
 const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+PG);await p.waitForTimeout(400);
 await p.evaluate(e=>{const W=window.__smelt;W.S.introSeen=1;W.S.rtSeen=new Proxy({},{get:()=>1});/* the route card (19.12) would cover the offer */W.endIntro();W.S.heats=99;W.S.money=1e14;W.S.st.slagT=999;W.toEra(e);
  for(let k=0;k<2;k++)for(const u of W.UP)if(W.upOpen(u))W.setLv(u.id,Math.min(u.max,e>=3?u.max:4));for(const st in W.HIRE)if(!W.HIRE[st].req||W.HIRE[st].req())W.hire(st,W.HIRE[st].costs.length);
  W.pause(true);for(let i=0;i<30*150;i++){if(i%300===0)W.ct.input();W.update(1/30)}W.S.money=Math.max(W.S.money,1);W.pause(false)},era);
 const tag=`${w}x${h}_era${era}`;
 const rects=async()=>p.evaluate(()=>{const W=window.__smelt,R=id=>{const e=document.getElementById(id);if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||s.display==='none'||+s.opacity<.5)return null;return{x:r.left,y:r.top,w:r.width,h:r.height}};
  const st=document.getElementById('stage').getBoundingClientRect(),cvR=document.getElementById('c').getBoundingClientRect();
  W.layoutPads();const pads=[];for(const d of W.PADS){if(!W.vis(d))continue;const L=W.padLab(d),[x0,y0]=W.ws(Math.min(d.x-L.s,L.x),Math.min(d.y-L.s,L.y)),[x1,y1]=W.ws(Math.max(d.x+L.s,L.x+L.w),Math.max(d.y+L.s,L.y+L.h));if(x1<0||y1<0||x0>cvR.width||y0>cvR.height)continue;pads.push({near:Math.hypot(d.x-W.P.x,d.y-W.P.y)<170,id:d.id,x:x0+cvR.left,y:y0+cvR.top,w:x1-x0,h:y1-y0})}
  const[px,py]=W.ws(W.P.x,W.P.y);return{card:R('ctCard'),pill:R('ctPill'),goal:R('goal'),hud:[R('money'),R('phase'),R('mapBtn'),R('menuBtn')],stat:R('stat'),ord:R('ord'),toast:R('toast'),pads,player:{x:px+cvR.left-12,y:py+cvR.top-40,w:24,h:44},band:W.G&&null}});
 const check=(r,el,name)=>{const e=r[el];ok(!!e,`${tag} ${name}: shown`);if(!e)return;ok(e.x>=0&&e.y>=0&&e.x+e.w<=w&&e.y+e.h<=h,`${tag} ${name}: inside the screen (${Math.round(e.x)},${Math.round(e.y)} ${Math.round(e.w)}x${Math.round(e.h)})`);
  ok(!inter(e,r.goal),`${tag} ${name}: clear of the goal bar`);ok(!r.hud.some(x=>inter(e,x)),`${tag} ${name}: clear of the top chips`);ok(!inter(e,r.stat)&&!inter(e,r.ord),`${tag} ${name}: clear of the status line / order card`);
  const hit=r.pads.filter(d=>inter(e,d)),hn=hit.filter(d=>d.near);ok(hn.length===0,`${tag} ${name}: no pad near the player under it ${hn.map(d=>d.id).join(',')}`);if(hit.length>hn.length)console.log(`     (info) farther pads under it: ${hit.filter(d=>!d.near).map(d=>d.id).join(',')}`);ok(!inter(e,r.player),`${tag} ${name}: player not under it`)};
 /* offer card */
 const got=await p.evaluate(()=>{const W=window.__smelt;W.S.ctNext=0;W.ct.CT.idle=0;return W.ct.ctOffer()||(W.ct.CT.offer={kind:'std',k:'ingot',n:40,dur:360,cash:Math.round(W.S.rate*300)||5000,ttl:45},W.ct.CT.card='offer',W.ct.ctUI(1),true)});
 await p.waitForTimeout(1200);let r=await rects();check(r,'card','offer card');await p.screenshot({path:OUT+`offer_${tag}.png`});
 const txt=await p.evaluate(()=>document.getElementById('ctCard').textContent);ok(/Contract offer/.test(txt)&&/Accept/.test(txt)&&/Decline/.test(txt)&&!/[æøå]/i.test(txt),`${tag}: card text "${txt}"`);
 /* accept by clicking */
 await p.click('#ctCard button[data-a="yes"]');await p.waitForTimeout(1200);
 ok(await p.evaluate(()=>!!window.__smelt.S.ct&&!window.__smelt.ct.CT.offer),`${tag}: Accept button starts the contract`);
 r=await rects();check(r,'pill','progress pill');ok(!r.card,`${tag}: card gone while the pill shows`);await p.screenshot({path:OUT+`pill_${tag}.png`});
 const pt=await p.evaluate(()=>document.getElementById('ctPill').textContent);ok(/[\d.,]+[kM]?\/[\d.,]+[kM]? t · \d+:\d\d/.test(pt),`${tag}: pill "${pt}"`);
 /* the pill fits its text (no clipping of the time) */
 ok(await p.evaluate(()=>{const e=document.querySelector('#ctPill .pr');return e.scrollWidth<=e.clientWidth+1}),`${tag}: pill text fits`);
 /* completion */
 await p.evaluate(()=>{const W=window.__smelt,c=W.S.ct;c.got=c.n});await p.waitForTimeout(1000);r=await rects();check(r,'card','reward card');await p.screenshot({path:OUT+`reward_${tag}.png`});
 const rt=await p.evaluate(()=>document.getElementById('ctCard').textContent);ok(/Contract complete!/.test(rt)&&/\+1 reputation · now 1 \(\+2 % sale prices\)/.test(rt),`${tag}: reward card "${rt}"`);
 await p.click('#ctCard');await p.waitForTimeout(500);ok(!(await rects()).card,`${tag}: a tap closes the reward card`);
 /* decline by clicking + a long product name */
 await p.evaluate(()=>{const W=window.__smelt;W.ct.CT.offer={kind:'rush',k:'tcore',n:1250,dur:180,cash:123456789012,ttl:45};W.ct.CT.card='offer';W.ct.ctUI(1)});await p.waitForTimeout(800);
 r=await rects();check(r,'card','long offer card');await p.screenshot({path:OUT+`offer_long_${tag}.png`});
 await p.click('#ctCard button[data-a="no"]');await p.waitForTimeout(300);ok(await p.evaluate(()=>!window.__smelt.ct.CT.offer&&!window.__smelt.S.ct),`${tag}: Decline button`);
 /* the menu shows reputation */
 await p.click('#menuBtn');await p.waitForTimeout(300);const ms=await p.evaluate(()=>document.getElementById('stats').textContent);ok(/Reputation: 1 \(\+2 % sale prices\)/.test(ms),`${tag}: menu stats show reputation`);
 ok(errs.length===0,`${tag}: no page errors ${JSON.stringify(errs)}`);await ctx.close()}
console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
