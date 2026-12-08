// offline earnings must not feed the income rate (S.rate): repeated absences pay about the same each time, not ~65x more (review A1)
// usage: node tests/offlinetest.js
const H=require('./harness6.js');let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
H.store.clear();let W=H.boot();W.S.money=1e9;W.S.heats=99;W.G.mode='play';W.toEra(4);W.hire('ovn',2);W.hire('strang',2);
for(let i=0;i<120*30;i++)W.update(1/30);const r0=W.S.rate;ok(r0>0,'the plant earns ('+r0.toFixed(1)+'/s)');
const rates=[r0],pays=[];
for(let k=0;k<4;k++){const m0=W.S.money;W.G.hidAt=Date.now()-7200e3;W.backPay();pays.push(W.S.money-m0);for(let i=0;i<30*30;i++)W.update(1/30);rates.push(W.S.rate)}
console.log('rates',rates.map(r=>r.toFixed(1)).join(' → '),'payouts',pays.map(Math.round).join(', '));
ok(rates[4]<r0*3,'four 2-hour absences leave the rate about where it was');ok(pays[3]<pays[0]*3,'the 4th payout is about the size of the 1st');
ok(W.S.earned>=pays.reduce((a,b)=>a+b,0)-1,'the money still counts towards New Mill');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
