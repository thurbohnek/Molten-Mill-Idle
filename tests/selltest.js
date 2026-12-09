// Sale prices (node): the pads show the price relative to the truck (×1.30 = 30 % more than the truck pays), the ship always pays
// at least as much as the train and the train at least as much as the truck, and the money actually paid at a pad matches its label.
// Ørjan 9.12: late game the pads read "TRAIN ×4894.6" / "QUAY ×1507.5" – absolute multipliers that held the sales contract and the
// market price, and the ship below the train.
// usage: node tests/selltest.js
const H=require('./harness6.js');let bad=0;const ok=(c,m)=>{console.log((c?'ok  ':'FAIL')+' '+m);if(!c)bad++};
const num=s=>{const m=/×(\d+[.,]\d\d)$/.exec(s);return m?+m[1].replace(',','.'):NaN};
function state(name,b,lv,extra){for(const k of[...H.store.keys()])if(k.startsWith('molten.save')||k.startsWith('smelteverket'))H.store.delete(k);
 const W=H.boot(),S=W.S;S.heats=99;S.money=1e18;W.build(b);if(extra)extra(W);for(const k in lv)S.lv[k]=lv[k];return{W,name}}
const STATES=[
 state('train only, new contract','tog',{}),
 state('train only, train contract 20','tog',{togp:20,truck:10}),
 state('quay, no contracts','kai',{}),
 state('quay, train contract 20 / quay contract 0 (the old ship < train case)','kai',{togp:20,kaip:0,truck:30}),
 state('quay, train 0 / quay 20','kai',{togp:0,kaip:20}),
 state('late game (era 10, all contracts maxed, expertise)','esf',{togp:20,kaip:20,truck:30},W=>{W.toEra(10);W.S.pres.pts=40;W.S.lvl=60})];
for(const{W,name}of STATES){const S=W.S;console.log('— '+name+' (era '+W.era()+', phase '+S.ph+', truck ×'+W.BASEP().toFixed(1)+' absolute)');
 const tog=W.B_('tog'),kai=W.B_('kai');
 ok(W.sellTag('dock')===W.t_('SALG'),'truck pads read just "'+W.sellTag('dock')+'"');
 const it={k:'billet',t:1,q:1},pay=id=>{const z=W.TGm[id];S.money=0;z.cash=0;const m0=0,c0=0;W.sell(W.P,{...it},z);return S.money-m0+(z.cash||0)-c0};
 const pd=pay('bil2'in W.TGm&&W.TGm.bil2.open()?'bil2':'rjsale');
 if(tog){const lt=W.sellTag('tog'),nt=num(lt),pt=pay('tog');console.log('    '+lt+' · paid '+(pt/pd).toFixed(4)+'× the truck');
  ok(nt>=1.3&&nt<100,'train label is a small multiplier ≥ 1.30 ('+lt+')');ok(Math.abs(pt/pd-nt)<.006,'the train pays what its pad says');
  if(kai){const lk=W.sellTag('kai'),nk=num(lk),pk=pay('kai');console.log('    '+lk+' · paid '+(pk/pd).toFixed(4)+'× the truck');
   ok(nk>=nt&&nk<200,'ship label ≥ train label ('+lk+' vs '+lt+')');ok(pk>=pt,'the ship pays at least as much as the train');ok(Math.abs(pk/pd-nk)<.006,'the ship pays what its pad says')}
  /* the main truck pad hands its loads to the best of train/ship and is labelled and paid that way */
  const f=W.feedTo(),lb=W.sellTag(f),pb=pay('bil1');ok(f===(kai?'kai':'tog'),'the truck takes its loads to the '+(kai?'ship':'train'));
  ok(Math.abs(pb/pd-num(lb))<.006,'truck pad 1 ('+lb+') pays what it says')}
 ok(W.RELP('dock')===1,'truck = ×1')}
console.log(bad?'FAIL '+bad:'PASS');process.exitCode=bad?1:0;
