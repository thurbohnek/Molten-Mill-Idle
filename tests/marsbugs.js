// Mars regressions (node, 23.12): the backpack survives a new building, the ship's wait runs everywhere, reset from Mars starts on Earth,
// nothing is bought on Earth while the player is on Mars, no contract offers there, "seen once" flags survive a New Mill.
// usage: node tests/marsbugs.js   (needs sh build.sh first)
console.error=()=>{};/* the stub canvas has no pixels for the ground of Mars */const H=require('./harness6.js'),DT=1/30;let bad=0;const ok=(c,m,i)=>{console.log((c?'ok  ':'FAIL')+' '+m+(i===undefined?'':' '+JSON.stringify(i)));if(!c)bad++};
const W=H.boot();document.getElementById('marsBtn').querySelector=()=>({});W.S.heats=99;W.toEra(14);while(W.nextBuild())W.build(W.nextBuild().id);W.S.endSeen=1;W.S.moved=true;const run=s=>{for(let i=0;i<s*30;i++)W.mrFrame(DT)};run(1);
W.mrS().seen=1;W.mrSwap(true);run(1);const m=W.mrS(),M=W.MR_,P=M.P;ok(W.G.mars===true,'on Mars');
/* a building bought with a full backpack */
m.b=4;m.bank=0;P.stack=Array.from({length:5},()=>({k:'fe',u:50,age:9}));W.mrBuilt();ok(P.stack.length===5,'the backpack keeps its steel when a building is finished',P.stack.length);P.stack=[];
m.b=2;P.stack=[{k:'crate',u:1,age:1}];W.mrBuilt();ok(P.stack.length===0,'left-over crates go when the furnace stands');
/* the ship */
m.b=9;m.shipT=600;W.mrSwap(false);run(10);ok(m.shipT<591,'the wait for the next ship runs on Earth',m.shipT);m.shipT=600;W.mrAway(300);ok(Math.abs(m.shipT-300)<1,'and while the app is closed',m.shipT);
/* a tap on the lab pad he stands on buys the next invention */
W.mrSwap(true);m.rare=1e6;m.lab=0;m.pg=99;P.x=W.MRX.lab.x;P.y=W.MRX.lab.y;P.vx=P.vy=0;P.stack=[];M.go=null;run(3);const l1=m.lab;W.mrTap&&W.mrTap(P.x+5,P.y+5);run(3);ok(l1===1&&m.lab===2,'lab: one on arrival, one more per tap',[l1,m.lab]);
/* away from a pad on Earth */
W.mrSwap(false);W.S.lv.speed=0;const d=W.PAD.u_speed;W.layoutPads();W.S.money=0;W.S.paid={};W.G.padsArmed=true;W.P.x=d.x;W.P.y=d.y;W.P.vx=W.P.vy=0;run(1);W.mrSwap(true);W.S.money=1e12;d.lock=false;W.collide(W.P);const l0=W.S.lv.speed|0;const near=Math.hypot(W.P.x-d.x,W.P.y-d.y)<34;run(4);ok(near&&(W.S.lv.speed|0)===l0,'nothing is bought on Earth while on Mars',[near,l0,W.S.lv.speed]);
/* contracts */
W.S.ct=null;W.S.ctNext=0;W.S.rate=100;W.ct.CT.seen=999;W.ct.CT.b=[{rebar:900}];W.ct.CT.idle=0;W.S.ctNext=0;for(let i=0;i<60;i++){W.ct.input();W.mrFrame(DT)}ok(!W.ct.CT.offer,'no contract offer on Mars');
W.mrSwap(false);W.S.ctNext=0;W.ct.CT.b=[{rebar:900}];for(let i=0;i<60;i++){W.ct.input();W.mrFrame(DT)}ok(!!W.ct.CT.offer,'the offer comes back on Earth');
/* flags */
W.S.wn='x';W.S.bxTip=1;W.S.earned=W.S.lvE=1e30;W.doPrestige();ok(W.S.wn==='x'&&W.S.bxTip===1&&W.S.mars===m,"What's new and the 2x tip stay seen after a New Mill");
/* reset from Mars */
W.mrSwap(true);run(.5);W.doReset();run(.5);ok(!W.G.mars&&W.S.ph===0&&!(W.S.mars&&W.S.mars.b),'reset on Mars starts a new game on Earth',[W.G.mars,W.S.ph]);
console.log(bad?'FAIL':'PASS');process.exitCode=bad?1:0;
