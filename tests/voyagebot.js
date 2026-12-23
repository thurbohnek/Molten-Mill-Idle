// Plays the city ship and the voyage by following the goal arrow. node tests/voyagebot.js [days] [pause h] [session h] [first stop to start at]
// Prints when everything happens (play time | wall time). Starts with a Mars city as tests/marsbot.js leaves it at the blue sky.
const {chromium}=require('playwright');(async()=>{const DAYS=+(process.argv[2]||14),AWAY=+(process.argv[3]||8),SESS=+(process.argv[4]||1/3),FROM=process.argv[5];const b=await chromium.launch();const er=[];const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&!/mrMet/.test(m.text())/* no frames run here */&&er.push(m.text().slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(2500);try{await p.getByText('Start',{exact:true}).click({timeout:3000})}catch(e){}
await p.evaluate(from=>{const W=window.__smelt;W.toEra(14);W.S.moved=true;W.S.endSeen=1;W.S.rate=2e6;W.S.lv.night=4;W.S.lv.shiftl=3;W.G.dbgPause=1;W.G.modal&&W.closeModal();const m=W.mrFresh();Object.assign(m,{seen:1,b:11,put:0,stage:7,gas:2.03e11,pop:1.01e7,lab:11,rare:80,pg:16,fs:1.4e7,bank:2e9,hop:5e8,ore:5e8,icew:1e6,fw:4e6,ff:3e6});m.lv={ln_ore:5,cap:4,ln_fe:5,furn:99,mine:107,pow:80,spd:4,ln_ice:5,dome:92,ln_food:5,wat:50,drill:51,green:61,gas:70,mir:25};for(const s of W.MRSITES.slice(0,9))m.ex[s.id]=1;W.S.mars=m;W.mrSwap(true);
 if(from!=null){W.avOpen();const a=W.avS();a.sec=12;a.ab=3e6;a.ph=1;a.n=+from;a.forms=+from;a.fly={t:0,d:1}}
 window.L=[];window.tt=0;window.wall=0;window.K='';window.lastMove=0},FROM);
const step=(n)=>p.evaluate(n=>{const W=window.__smelt,M=W.MR_,A=W.AV_,dt=.05,G=W.G,H=()=>String((window.tt/60).toFixed(1)).padStart(7)+' min | day '+(window.wall/86400).toFixed(2)+' | ',log=s=>window.L.push(H()+s);const N=n/dt;
 for(let i=0;i<N;i++){const m=W.mrS();m.t=Date.now();if(G.modal){const q=document.querySelector('#mrgo .mrgo[data-k]');if(q)[...document.querySelectorAll('#mrgo .mrgo')][Math.floor(Math.random()*3)].click();else W.closeModal()}
  if(M.tr){const t=M.tr;M.tr=null;W.avEnter(t.av||'mars')}if(m.ark&&m.ark.n===6&&!m.ark.fly&&!m.ark.fin){m.ark.fin=1;log('FINALE')}A.sc=null;
  const a=m.ark;
  if(a){/* what the player does by himself: every half minute a look at the ship */
   if(i%600===0){let bought=0;if(a.ph)for(const d of W.AVD.map(d=>d.id).sort((x,y)=>(a.d[x]|0)-(a.d[y]|0)))if(W.avDOk(d)){W.avBuyD(d);log('   ship: '+d+' '+a.d[d]);bought=1}
    if(a.ph&&(a.pl&&a.pl.done||a.n===6&&a.fin)){const o=a.n;if(W.avFlyOn())log('FLY ON to '+W.avPl(a.n).n+', '+Math.round(a.fly.d/60)+' min')}
    if(!a.ph&&a.sec===12&&a.ab>=1e6){W.avDoLaunch();log('LAUNCH')}
    const want=a.pl?'planet':'mars';if((G.av||'mars')!==want)W.avEnter(want)}
  }
  const g=W.mrGoal();if(g.x!=null&&G.av!=='ship'){if(!M.go||Math.hypot(M.go.x-g.x,M.go.y-g.y)>3)if(Math.hypot(M.P.x-g.x,M.P.y-g.y)>8)M.go={x:g.x,y:g.y,t:0};window.lastMove=window.tt}else if(M.pad&&!M.go)M.go={x:M.P.x+70,y:M.P.y+60,t:0};
  if(!G.av&&m.rov==null&&W.mrHas('gar')&&M.pad&&M.pad.id==='rov'){const s=W.MRSITES.find(s=>!m.ex[s.id]);W.mrRoverGo(s?s.id:'')}
  W.avBot(dt);window.tt+=dt;window.wall+=dt;
  if(a){const pl=a.pl,k=a.sec+'|'+(a.pr?1:0)+a.q+'|'+a.ph+'|'+a.n+'|'+(a.fly?1:0)+'|'+(pl?pl.b+'.'+pl.qu+'.'+pl.done+'.'+['l_ore','l_melt','l_part'].map(q=>pl.lv[q]||0):'');if(k!==window.K){window.K=k;
   log(a.ph?W.avPl(a.n).n+(a.fly?' flying':pl?' stations '+pl.b+' order '+Math.floor(pl.tot/pl.N*100)+'% of '+W.fmt(pl.N)+' lines '+['l_ore','l_melt','l_part'].map(q=>pl.lv[q]||0)+' dig/smelt/press '+['dig','smelt','press'].map(q=>pl.lv[q]||0)+' '+W.fmt(pl.fs*60)+'/min':''):'sections '+a.sec+(a.pr?' printing '+W.AVS[a.sec].n+' '+Math.round((a.pr.d-a.pr.t)/60)+' min':'')+(a.q?' +1 waiting':'')+' | aboard '+W.fmt(a.ab)+' steel '+W.fmt(m.bank)+' '+W.fmt(m.fs*60)+'/min rare '+m.rare+' pop '+W.fmt(m.pop))}}}
 const l=window.L;window.L=[];const a=W.avS();return{l,wall:window.wall,n:a?a.n:0,g:W.mrGoal().sub}},n);
let day=0,ses=0;for(;;){for(let s=0;s<SESS*3600;s+=100){const r=await step(100);for(const l of r.l)console.log(l);day=r.wall/86400;if(r.n>8)day=1e9}ses++;if(day>=DAYS)break;await p.evaluate(h=>{const W=window.__smelt;W.mrAway(h*3600);window.wall+=h*3600},AWAY)}
console.log('ENDS after',ses,'sessions',JSON.stringify(await p.evaluate(()=>({ark:window.__smelt.avS(),bytes:JSON.stringify(window.__smelt.avS()).length,goal:window.__smelt.mrGoal()}))));console.log('errors',er.slice(0,4));await b.close()})();
