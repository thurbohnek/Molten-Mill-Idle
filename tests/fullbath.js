// Closing the app with a full bath must never stop the furnace (24.12: a player stuck at 183/184 t, no income, for good).
// Usage: node tests/fullbath.js [page.html]
const {chromium}=require('playwright');const path=require('path');const page=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();let bad=0;
 for(let e=0;e<=14;e++)for(const cut of [0,1]){const c=await b.newContext({viewport:{width:390,height:800}});const p=await c.newPage();const er=[];p.on('pageerror',x=>er.push(x.message));
  await p.goto('file://'+page+'?nointro');await p.waitForTimeout(700);
  const sv=await p.evaluate(([e,cut])=>{const W=__smelt,S=W.S,F=W.F;try{W.endIntro()}catch(x){}W.toEra(e);S.moved=true;S.heats=60;S.st.slagT=99;for(const[k,v]of Object.entries({operator:1,ladle:3,slaggbil:1,furnace:8,power:12,h_ovn:2,h_skrap:2,osekran:4,elekkran:1}))try{W.setLv(k,v)}catch(x){}
   for(let i=0;i<9&&W.G.modal;i++)W.closeModal();const cap=W.fcap();F.state='refine';F.refT=5;F.bath=cap-cut;F.solid=0;F.ch=null;F.hmCh=null;const hm=W.usesHM()?cap*.8:0;F.scIn=cap;F.hmIn=cap;S.chg=W.chgCap();if(W.usesHM())S.hm=W.hmCap();S.elek=12;S.pot=0;W.save();
   const k=Object.keys(localStorage).find(k=>/save6$/.test(k));return[k,localStorage.getItem(k),cap]},[e,cut]);
  const c2=await b.newContext({viewport:{width:390,height:800}});const q=await c2.newPage();q.on('pageerror',x=>er.push(x.message));await q.addInitScript(([k,v])=>localStorage.setItem(k,v),sv);await q.goto('file://'+page+'?nointro');await q.waitForTimeout(700);
  const r=await q.evaluate(()=>{const W=__smelt,S=W.S,F=W.F;try{W.endIntro()}catch(x){}for(let i=0;i<9&&W.G.modal;i++)W.closeModal();const b0=F.bath,h=S.heats;let t=0;for(;t<240&&S.heats===h;t+=.05){S.elek=12;if(W.usesHM())S.hm=Math.max(S.hm,1);W.update(.05)}return{b0,ok:S.heats>h,t:Math.round(t),st:F.state,bath:F.bath,scIn:F.scIn}});
  const ok=r.ok&&!er.length;if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+'era '+e+(cut?' (old save, 1 t short)':' (full bath)')+' '+JSON.stringify(r)+' cap '+sv[2]+' '+er.join('|'));await c.close();await c2.close()}
 await b.close();console.log(bad?'FAILED '+bad:'PASS');process.exit(bad?1:0)})()
