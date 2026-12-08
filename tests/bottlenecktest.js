// bottlenecks that used to stay hidden (review A4): a bucket furnace held back by scrap, and the strands holding back eras 8 and 10
// usage: node tests/bottlenecktest.js
const H=require('./harness6.js');let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const seen=(e,secs,setup)=>{H.store.clear();const W=H.boot();W.S.money=1e15;W.S.heats=99;W.G.mode='play';W.toEra(e);if(setup)setup(W);const c={};
 for(let i=0;i<secs*30;i++){W.S.money=1e15;W.update(1/30);if(i%30===0)for(const [z,t] of W.bottlenecks())c[z+': '+t]=(c[z+': '+t]||0)+1}return c};
{/* era 3: furnace power far above what the scrap side delivers */const c=seen(3,240,W=>{W.setLv('kalk',20);W.setLv('o2',20);W.setLv('power',12);W.hire('ovn',2);W.hire('skrap',2)});
 console.log('  era 3:',JSON.stringify(c));ok(Object.keys(c).some(k=>/skrap/.test(k)),'era 3: the scrap side shows as the bottleneck')}
for(const e of [8,10]){const c=seen(e,240,W=>W.setLv('operator',1));console.log('  era '+e+':',JSON.stringify(c));
 ok(Object.keys(c).some(k=>/strenger|strands/i.test(k)),'era '+e+': the strands show as the bottleneck');ok(!Object.keys(c).some(k=>/^ovn: .*øse$/.test(k)),'era '+e+': not just "ladle"')}
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
