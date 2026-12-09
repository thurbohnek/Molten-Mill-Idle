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
/* Nattskift and Skiftleder: hours that count 2 -> 12, share 30 -> 60 % */
{const pay=(night,sl,hours)=>{W.S.lv.night=night;W.S.lv.shiftl=sl;W.S.rate=1000;const m0=W.S.money;W.G.hidAt=Date.now()-hours*3600e3;W.backPay();return W.S.money-m0};
 const base=pay(0,0,10),full=pay(4,3,10),mid=pay(2,1,10);console.log('  10 h away at 1000/s: base',base,'· Nattskift 2 + Skiftleder 1',mid,'· max',full);
 ok(Math.abs(base-1000*7200*.3)<2,'no upgrades: 2 h at 30 %');ok(Math.abs(mid-1000*6*3600*.4)<2,'Nattskift 2 + Skiftleder 1: 6 h at 40 %');ok(Math.abs(full-1000*10*3600*.6)<2,'max: all 10 h (cap 12 h) at 60 %');
 ok(Math.abs(pay(4,3,20)-1000*12*3600*.6)<2,'20 h away with max upgrades counts 12 h')}
/* a new main plant starts its power upgrade at the share of max the plant before it had (eras 7-10) */
{H.store.clear();const V=H.boot();V.S.money=1e16;V.S.heats=99;V.G.mode='play';V.toEra(7);V.S.lv.esfmw=10;V.S.lv.etorp=4;for(let i=0;i<30;i++)V.update(1/30);V.build('moe');V.build('hold');for(let i=0;i<30;i++)V.update(1/30);
 ok(V.era()===8&&V.S.lv.rect===10&&V.S.lv.ltc===4,'entering era 8: rectifier at 10/20 and transfer ladles at 4/8, as the smelting furnace before it ('+V.S.lv.rect+', '+V.S.lv.ltc+')');
 V.S.lv.rect=0;for(let i=0;i<30;i++)V.update(1/30);ok(V.S.lv.rect===0,'applied once only')}
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
