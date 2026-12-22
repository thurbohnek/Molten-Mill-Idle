// Plays the Mars chapter by following the goal arrow. node tests/marsbot.js [hours] [awayPerSession h] – prints when everything happens.
const {chromium}=require('playwright');(async()=>{const H=+(process.argv[2]||3),AWAY=+(process.argv[3]||0),SESS=+(process.argv[4]||.33);const b=await chromium.launch();const er=[];const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text().slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(2500);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
await p.evaluate(()=>{const W=window.__smelt;W.toEra(14);W.S.moved=true;W.S.endSeen=1;W.S.rate=2e6;W.G.dbgPause=1;W.G.modal&&W.closeModal();W.S.mars=null;W.mrSwap(true);window.L=[];window.tt=0;window.seenK={}});
const log=()=>p.evaluate(()=>{const l=window.L;window.L=[];return l});let act=0,wall=0;
while(act<H*3600){const r=await p.evaluate(([n,wall])=>{const W=window.__smelt,M=W.MR_,m=W.mrS(),tele=window.tt>1500,HZ=tele?4:20,dt=1/HZ;for(let i=0;i<n*HZ;i++){m.t=Date.now();if(W.G.modal){W.closeModal()}
 const g=W.mrGoal();if(g.x!=null){if(!M.go||Math.hypot(M.go.x-g.x,M.go.y-g.y)>3)if(Math.hypot(M.P.x-g.x,M.P.y-g.y)>8)M.go={x:g.x,y:g.y,t:0}}else if(M.pad&&!M.go)M.go={x:1250,y:1370,t:0};
 if(m.rov==null&&W.mrHas('gar')&&M.pad&&M.pad.id==='rov'){const s=W.MRSITES.find(s=>!m.ex[s.id]);W.mrRoverGo(s?s.id:'')}
 if(tele&&M.go){M.P.x=M.go.x;M.P.y=M.go.y;M.P.vx=M.P.vy=0;M.go=null}
 W.mrBotStep(dt);window.tt+=dt;const A=(window.tt/60).toFixed(1).padStart(6)+' min  wall '+((wall+i*dt)/3600).toFixed(1)+' h  ';
 const k=m.b+'|'+m.stage+'|'+m.lab+'|'+Object.keys(m.ex).length;if(k!==window.seenK.k){window.seenK.k=k;window.L.push(A+'b'+m.b+' '+(W.MRB[m.b-1]||{}).id+' stage '+m.stage+' lab '+m.lab+' sites '+Object.keys(m.ex).length+' | pop '+Math.floor(m.pop)+' steel/min '+Math.round(m.fs*60)+' lim '+W.mrLim()+' rare '+m.rare+' '+JSON.stringify(m.lv))}}
 return m.stage},[60,wall]);act+=60;wall+=60;for(const l of await log())console.log(l);if(AWAY&&act%(SESS*3600)<60){await p.evaluate(h=>{const r=window.__smelt.mrAway(h*3600)},AWAY);wall+=AWAY*3600}if(r>=7)break}
console.log('ENDS',JSON.stringify(await p.evaluate(()=>{const m=window.__smelt.mrS();return{min:window.tt/60,b:m.b,stage:m.stage,gas:m.gas,pop:m.pop,lab:m.lab,rare:m.rare,lv:m.lv,goal:window.__smelt.mrGoal()}})));console.log('errors',er.slice(0,4));await b.close()})();
