// The ending (node): once the 2100 works are complete (era 14, every build done – the last is the solar mirror array) and have run
// for 40 s, the ending plays once per mill; the camera flies over the works, the Moon base and the asteroid, the HUD hides, a summary
// card offers New Mill. Not before. Steel cast is counted.
// usage: node tests/endingtest.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const fresh=()=>{H.store.clear();const W=H.boot();W.S.heats=99;W.S.st.slagT=999;W.S.money=1e14;W.G.mode='play';return W};
const maxAll=W=>{for(let k=0;k<2;k++)for(const u of W.UP)if(W.upOpen(u))W.setLv(u.id,u.max);for(const st in W.HIRE)W.hire(st,W.HIRE[st].costs.length)};
const run=(W,s)=>{for(let i=0;i<s/DT;i++)W.update(DT)};
{const W=fresh();W.toEra(9);run(W,60);ok(!W.endDone()&&!W.END.on&&!W.S.endSeen,'era 9: no ending')}
{const W=fresh();W.toEra(10);maxAll(W);run(W,60);ok(!W.endDone()&&!W.END.on&&!W.S.endSeen,'era 10 (2050) is no longer the end: strip casting is next')}
{const W=fresh();W.toEra(14);maxAll(W);run(W,60);ok(W.era()===14&&!W.endDone()&&!W.END.on&&!W.S.endSeen,'era 14 before the solar mirror array: no ending')}
{const W=fresh();W.toEra(14);W.build('smir');maxAll(W);W.G.mode='play';ok(W.endDone(),'era 14 with every build done (solar mirrors) counts as complete');
 run(W,20);ok(!W.END.on,'not straight away');let w=0;while(!W.END.on&&w<120){run(W,1);w++}ok(W.END.on&&W.S.endSeen&&w>15,'the ending starts after the plant has run a while');
 ok(W.S.st.steelT>0,'steel cast is counted ('+Math.round(W.S.st.steelT)+' t)');
 let ex=0;for(let i=0;i<42/DT;i++)/* the flight is 40 s since Phase 6 (Moon base and asteroid) */{try{W.update(DT);if(i%15===0)W.draw()}catch(e){ex++;if(ex<2)console.log(e.stack)}}
 ok(ex===0,'camera flight and card run without errors');ok(W.END.card,'the summary card is shown at the end');
 const h=W.S.heats;run(W,20);ok(W.S.heats>h,'the plant keeps running under the ending');
 W.endClose();ok(!W.END.on&&Math.abs(W.zoom-0)>0,'closed: back to play');run(W,120);ok(!W.END.on,'plays only once per mill');
 W.save();const W2=H.boot();W2.G.mode='play';run(W2,60);ok(W2.S.endSeen&&!W2.END.on,'save/load remembers it was seen');
 W2.startEnding();ok(W2.END.on,'can be watched again (menu)');W2.endClose();
 ok(W2.I18N_MISS.size===0||![...W2.I18N_MISS].some(k=>/Verket er komplett|Ditt stålverk|Spilletid|Hopp over/.test(k)),'ending texts are translated')}
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
