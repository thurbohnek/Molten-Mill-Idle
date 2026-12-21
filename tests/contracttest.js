// Contracts (4c_contracts.js): offers only to active players, the right product counts, completion pays cash + reputation,
// decline / expire / fail cost nothing, reputation is a sale-price bonus that survives save/load and a New Mill.
// usage: node tests/contracttest.js
const H=require('./harness6.js');const DT=1/30;let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const maxAll=W=>{for(let k=0;k<2;k++)for(const u of W.UP)if(W.upOpen(u))W.setLv(u.id,u.max);for(const st in W.HIRE)W.hire(st,W.HIRE[st].costs.length)};
const fresh=e=>{H.store.clear();document.hidden=false;const W=H.boot();W.S.heats=99;W.S.st.slagT=999;W.S.money=1e14;W.toEra(e==null?4:e);maxAll(W);return W};
/* run s seconds; active: a tap every 10 s. Returns the time the first offer showed (or -1) */
const run=(W,s,active,stopAtOffer)=>{let first=-1;for(let i=0;i<s/DT;i++){if(active&&i%300===0)W.ct.input();/* an active player taps cards away (the route-choice card after 5 heats held offers back for good) */if(active&&W.G.modal)W.closeModal();W.update(DT);if(first<0&&W.ct.CT.offer){first=i*DT;if(stopAtOffer)return first}}return first};
const C_=W=>W.ct.CT,CFG=H.boot().ct.CT_CFG;
/* 1: never while inactive (no touch), never while the app is hidden */
{const W=fresh();const t=run(W,400,false);ok(t<0&&!W.S.ct,'no offer in 400 s without any input');ok(W.S.ctNext===CFG.first,'the offer timer does not run while inactive ('+W.S.ctNext+')');
 document.hidden=true;const t2=run(W,400,true);ok(t2<0&&W.S.ctNext===CFG.first,'no offer and no timer while the app is hidden, even with input');document.hidden=false;
 /* active for a while, then idle: the timer stops CFG.idle s after the last touch */
 W.ct.input();run(W,100,false);ok(Math.abs(W.S.ctNext-(CFG.first-CFG.idle))<1,'timer ran only during the '+CFG.idle+' s after the last touch ('+W.S.ctNext.toFixed(1)+' left)')}
/* 2: active play → an offer after about CFG.first s, from what the works sells now */
let W=fresh();
{const t=run(W,400,true,true);ok(t>=CFG.first-1&&t<=CFG.first+CFG.retry+2,'first offer after '+t.toFixed(0)+' s of active play');
 const o=C_(W).offer,ps=W.ct.ctProducts();ok(!!o&&ps.some(p=>p.k===o.k)||o&&o.kind==='sea','offered product is sold now: '+(o&&o.k)+' (selling '+ps.map(p=>p.k+' '+(p.r*60).toFixed(0)+' t/min').join(', ')+')');
 const r=W.ct.ctRate(o.k),need=r*o.dur,km=CFG.kinds[o.kind].mult;ok(o.n>=need*km[0]*.9&&o.n<=need*km[1]*1.1,o.kind+': '+o.n+' t in '+o.dur/60+' min ≈ ×'+(o.n/need).toFixed(2)+' of the current rate');
 ok(o.cash>=W.S.rate*CFG.K[0]*.99&&o.cash<=W.S.rate*CFG.K[1]*1.01,'reward = '+(o.cash/W.S.rate).toFixed(0)+' s of income');
 ok(!W.S.ct,'nothing runs before Accept')}
/* 3: expire: an ignored offer goes away after CFG.ttl s, nothing lost */
{const r0=W.S.rep;run(W,CFG.ttl-2,true);ok(!!C_(W).offer,'offer still there after '+(CFG.ttl-2)+' s');run(W,3,true);ok(!C_(W).offer&&!W.S.ct&&W.S.rep===r0,'ignored offer expired after '+CFG.ttl+' s, no contract, reputation unchanged');
 ok(W.S.ctNext>=CFG.gap[0]-1&&W.S.ctNext<=CFG.gap[1],'next offer in '+W.S.ctNext.toFixed(0)+' active s')}
/* 4: decline */
{W.S.ctNext=0;run(W,CFG.retry+2,true,true);ok(!!C_(W).offer,'a new offer');const m0=W.S.rep;ok(W.ct.ctDecline()&&!C_(W).offer&&!W.S.ct&&W.S.rep===m0,'Decline: gone, nothing started');ok(W.S.ctNext>=CFG.gap[0]&&W.S.ctNext<=CFG.gap[1],'next offer in '+W.S.ctNext.toFixed(0)+' active s')}
/* 5: accept → only the contract's product counts; completion pays cash + 1 reputation; prices +2 % */
{W.S.ctNext=0;let o=null;for(let k=0;k<20&&!o;k++){run(W,CFG.retry+2,true,true);o=C_(W).offer;if(o&&o.kind==='sea'){W.ct.ctDecline();W.S.ctNext=0;o=null}}
 ok(!!o,'a product offer ('+(o&&o.kind)+' '+(o&&o.k)+')');ok(W.ct.ctAccept()&&W.S.ct&&W.S.ct.k===o.k&&W.S.ct.n===o.n&&!C_(W).offer,'Accept starts the contract');
 const c=W.S.ct,other=W.PRK.find(k=>k!==c.k);W.ct.ctSold({k:other,t:50},W.TGm.bil1);ok(c.got===0,'another product ('+other+') does not count');
 const g0=c.got;run(W,20,true);ok(c.got>g0,'sales of '+c.k+' count: '+c.got.toFixed(1)+'/'+c.n+' t after 20 s');ok(c.left<c.dur-19&&c.left>c.dur-21,'the clock runs ('+c.left.toFixed(1)+' s left)');
 /* not while hidden */
 document.hidden=true;const l0=c.left;run(W,30,true);ok(c.left===l0,'contract clock stops while the app is hidden');document.hidden=false;
 const p0=W.BASEP(),k0=W.ct.repK(),rt0=W.S.rate,m0=W.S.money,cash=c.cash,r0=W.S.rep|0;c.got=c.n-.01;W.ct.ctSold({k:c.k,t:1},W.TGm.bil1);W.update(DT);
 ok(!W.S.ct&&W.S.rep===r0+1,'completed: contract closed, reputation '+r0+' → '+W.S.rep);ok(W.S.money-m0>=cash-1,'paid +'+Math.round(W.S.money-m0)+' (reward '+cash+')');
 ok(C_(W).card==='done','reward card shown');run(W,11,true);ok(W.S.rate<rt0*1.5,'the reward does not inflate the income rate (S.rate '+Math.round(rt0)+' → '+Math.round(W.S.rate)+'), so offline pay stays fair');const p1=W.BASEP(),k1=W.ct.repK();ok(Math.abs(k1-(1+CFG.rep*(r0+1)))<1e-9&&Math.abs(p1/p0-k1/k0)<1e-9,'base sale price (BASEP, all buyers) ×'+(p1/p0).toFixed(4)+' from +1 reputation');
 ok(W.S.st.ctDone===1,'counted in the stats');W.syncMenu();ok(/Reputation: <b>1<\/b> \(\+2 % sale prices\)/.test(W.ct.ctStats()),'menu stats line: '+W.ct.ctStats().replace(/<[^>]+>/g,''));
 run(W,CFG.done+1,true);ok(C_(W).card==null,'reward card closes by itself')}
/* 6: failure: nothing lost */
{W.S.ctNext=0;let o=null;for(let k=0;k<20&&!o;k++){run(W,CFG.retry+2,true,true);o=C_(W).offer}W.ct.ctAccept();const c=W.S.ct;c.n=1e12;c.left=5;const r0=W.S.rep,m0=W.S.money;run(W,6,true);
 ok(!W.S.ct&&W.S.rep===r0&&W.S.money>=m0,'failed: closed, reputation kept, no money taken')}
/* 7: sea contract counts only what is shipped */
{const V=fresh(5);V.build('kai');V.ct.CT.offer={kind:'sea',k:'@kai',n:100,dur:360,cash:1,ttl:45};V.ct.ctAccept();const c=V.S.ct;
 V.ct.ctSold({k:'rebar',t:10},V.TGm.bil2);ok(c.got===0,'sea: a truck sale does not count');V.ct.ctSold({k:'rebar',t:10},V.TGm.kai);ok(c.got===10,'sea: a ship sale counts');
 ok(/by sea/.test(V.t_('Skip {0} t sjøveien innen {1} min',1,2)),'sea text in English')}
/* 7b: maglev takes over the export – a running sea contract counts maglev shipments, and no new sea offers come */
{const V=fresh(5);V.build('kai');V.ct.CT.offer={kind:'sea',k:'@kai',n:100,dur:360,cash:1,ttl:45};V.ct.ctAccept();const c=V.S.ct;
 V.ct.ctSold({k:'scoil',t:12},{sell:'mag'});ok(c.got===12,'sea: a maglev shipment counts for a running sea contract');
 V.S.b.mag=1;for(let i=0;i<30;i++)V.ct.ctSold({k:'rebar',t:50},{sell:'mag'});V.ct.CT.seen=200;let sea=0;for(let i=0;i<40;i++){const o=V.ct.ctMake('sea');if(o&&o.kind==='sea')sea++}
 ok(V.feedTo()==='mag'&&sea===0,'maglev is the outlet: no sea offers');delete V.S.b.mag}
/* 8: save/load round trip (running contract, reputation, offer timer); a pending offer is not restored */
{const c=W.S.ct||(W.ct.CT.offer={kind:'std',k:'rebar',n:500,dur:360,cash:12345,ttl:45},W.ct.ctAccept(),W.S.ct);c.got=123;c.left=200;W.S.rep=7;W.S.ctNext=99;W.save();
 const W2=H.boot();const c2=W2.S.ct;ok(c2&&c2.k==='rebar'&&c2.n===500&&c2.got===123&&c2.left===200&&c2.cash===12345&&W2.S.rep===7,'save/load keeps the contract ('+(c2&&c2.got)+'/'+(c2&&c2.n)+', '+(c2&&c2.left)+' s) and reputation '+W2.S.rep);
 ok(Math.abs(W2.ct.repK()-1.14)<1e-9,'repK after load ×'+W2.ct.repK());
 /* broken fields are dropped */
 const raw=JSON.parse(H.store.get('molten.save6'));raw.ct={kind:'nope',k:'x',n:-1};raw.rep='abc';raw.ctNext=-5;H.store.set('molten.save6',JSON.stringify(raw));const W3=H.boot();ok(W3.S.ct===null&&W3.S.rep===0&&W3.S.ctNext===CFG.first,'malformed contract / reputation are dropped');
 /* a New Mill keeps the reputation, ends the contract */
 W2.S.earned=W2.S.life=W2.S.lvE=1e14;W2.doPrestige();ok(W2.S.rep===7&&!W2.S.ct,'New Mill keeps reputation 7, the contract ends');
 for(let i=0;i<30;i++)W2.update(DT);ok(W2.S.ctNext>0&&isFinite(W2.S.ctNext)&&!W2.ct.CT.offer,'after a New Mill the offer timer is valid ('+W2.S.ctNext+')')}
/* 9: reputation curve: +2 % per point, diminishing after 20 */
{const V=H.boot(),K=r=>{V.S.rep=r;return V.ct.repK()};ok(Math.abs(K(0)-1)<1e-9&&Math.abs(K(1)-1.02)<1e-9&&Math.abs(K(20)-1.4)<1e-9,'rep 0/1/20 → ×1 / ×1.02 / ×1.4');
 ok(K(21)-K(20)<.02&&K(40)>K(30)&&K(40)<1.4+.02*20,'past 20 each point gives less (40 → ×'+K(40).toFixed(3)+')')}
/* 10: new products from later eras work automatically (data-driven) */
{const V=fresh(4);V.PR.lunar={n:'Månestål',p:40};V.ct.CT.seen=200;for(let i=0;i<10;i++)V.ct.ctSold({k:'lunar',t:500},V.TGm.bil1);ok(V.ct.ctProducts().some(p=>p.k==='lunar'),'a new product key (lunar) is offered once it sells');
 V.ct.ctSold({k:'slag',t:1e6},V.TGm.slagp);ok(!V.ct.ctProducts().some(p=>p.k==='slag'),'slag is never a contract product')}
/* 10b: the Phase 6 lines (5g neSell: coils, space steel, nickel steel) bypass sell(), but their sales reach the contracts too */
{const V=fresh(14);run(V,150,true);const sold=['scoil','lsteel','feni'].filter(k=>V.ct.CT.b.some(b=>b[k]>0));
 ok(sold.length===3,'era 14: coil / space steel / nickel steel sales are seen by the contracts ('+sold.join(',')+')');
 V.S.ct={kind:'std',k:'feni',n:1e6,got:0,dur:600,left:600,cash:1};run(V,60,true);ok(V.S.ct&&V.S.ct.got>0,'a running nickel-steel contract counts the tugs\' deliveries ('+(V.S.ct&&V.S.ct.got)+' t)')}
/* 11: draws with the pill and card (no exceptions) */
{let ex=0;try{W.ct.CT.offer={kind:'rush',k:'rebar',n:50,dur:180,cash:5,ttl:45};W.ct.ctUI(1);W.draw();W.ct.ctAccept();W.ct.ctUI(1);W.draw()}catch(e){ex++;console.log(e.stack)}ok(ex===0,'draw with offer / pill: no exceptions')}
ok(H.errorsRef()===0,'no console errors');
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
