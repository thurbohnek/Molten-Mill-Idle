
/* ---------- contracts: short delivery jobs that reward ACTIVE players ----------
   While the player is really playing (app visible, in play, a touch / key in the last CT_CFG.idle s) a buyer now and then
   offers a contract: "Deliver N t of <product> within M min" (or ship N t by sea, or a 3-minute rush). The product is
   something the works sells right now (a sliding window of real sales, so new products from later eras work without
   changes here), and N is CT_CFG.mult × what the works sold of it in M minutes – it needs attention (routing, desks,
   carrying, upgrades). Accept / Decline; ignored offers go away after CT_CFG.ttl s. Done in time: cash (S.rate × K s)
   and +1 Reputation, a permanent sale-price bonus (repK() in BASEP) that survives a New Mill. Failed: a quiet toast,
   nothing lost. No offer while away/offline; the timers only run while the app is visible and the player is active.
   Saved state: S.rep (reputation), S.ct (the running contract or null), S.ctNext (active seconds to the next offer). */
var CT_CFG={
 sideMin:180,sideMax:250,/* landscape side slot: needs sideMin px left of the goal bar, at most sideMax wide */
 first:180,          /* active seconds before the first offer */
 gap:[180,360],      /* active seconds between offers (random) */
 retry:30,           /* nothing suitable to offer: look again after this many active seconds */
 idle:60,            /* "active" = a real touch / key in the last idle s */
 ttl:45,             /* an ignored offer goes away after ttl s */
 win:180,warm:90,bin:10,/* sales window (s), the least of it that must be seen before an offer, bucket size (s) */
 minTpm:.5,minShare:.08,/* a product needs at least minTpm t/min and minShare of the tonnes sold to be offered */
 kinds:{std:{w:.6,min:[5,6,8],mult:[1.3,1.9]},rush:{w:.25,min:[3],mult:[1.25,1.5]},sea:{w:.15,min:[6,8],mult:[1.3,1.8]}},
 K:[240,360],        /* reward = S.rate × K seconds of income */
 rep:.02,repSoft:20,repTail:10,/* +2 % sale price per reputation point; past repSoft points each point gives less */
 done:6              /* the reward card closes by itself after done s */
};
/* the sale-price factor from reputation: linear to repSoft points, then logarithmic (diminishing). A function declaration
   (hoisted) because BASEP() in 1_core.js calls it */
function repEff(r){r=+r||0;if(r<=0)return 0;const c=CT_CFG||{repSoft:20,repTail:10};return r<=c.repSoft?r:c.repSoft+c.repTail*Math.log(1+(r-c.repSoft)/c.repTail)}
function repK(){if(!CT_CFG||!S)return 1;return 1+CT_CFG.rep*repEff(S.rep)}
const repPct=r=>Math.round(CT_CFG.rep*repEff(r==null?S.rep:r)*100);
/* runtime state (not saved): sales buckets, the offer on screen, the idle clock */
const CT={extra:0,b:[{}],bt:0,seen:0,idle:1e9/* inactive until the first real touch */,inp:0,offer:null,card:null,ui:null,uiT:0,doneT:0};
/* sanitize the saved fields (the save loaded in 1_core.js before this file runs) */
function ctLoad(){S.rep=isFinite(S.rep)&&S.rep>0?floor(S.rep):0;S.ctNext=isFinite(S.ctNext)&&S.ctNext>=0?min(+S.ctNext,CT_CFG.gap[1]):CT_CFG.first;
 const c=S.ct;if(!(c&&typeof c==='object'&&CT_CFG.kinds[c.kind]&&typeof c.k==='string'&&isFinite(c.n)&&c.n>0&&isFinite(c.got)&&isFinite(c.left)&&isFinite(c.dur)&&c.dur>0&&isFinite(c.cash)&&c.cash>=0))S.ct=null;
 else{c.got=clamp(+c.got,0,c.n);c.left=clamp(+c.left,0,c.dur)}}
ctLoad();CT.S=S;
/* real input: touches, clicks, keys, wheel (a finger held down / a key held counts in ctTick) */
try{for(const ev of['pointerdown','keydown','wheel','touchstart'])addEventListener(ev,()=>{CT.inp=1},{capture:true,passive:true})}catch(e){}
const ctVisible=()=>{try{return !document.hidden}catch(e){return true}};
const ctMenuOn=()=>{try{return menu.classList.contains('on')}catch(e){return false}};
/* the player is here and playing */
const ctActive=()=>ctVisible()&&G.mode==='play'&&!END.on&&CT.idle<CT_CFG.idle;
/* an offer may pop up now (nothing else on screen asks for attention) */
const ctCalm=()=>ctActive()&&!G.mars/* the works' offers wait until he is back on Earth */&&!G.modal&&!G.mapOn&&!ctMenuOn()&&!(ecT>0)&&(S.heats>=2||S.pres.n>0);
/* ---- sales window: tonnes per product key (and '@kai' = shipped by sea) in buckets of CT_CFG.bin s ---- */
function ctSold(it,z){if(!it||!(it.t>0))return;const b=CT.b[CT.b.length-1],k=it.k;b[k]=(b[k]||0)+it.t;const sea=z&&(z.sell==='kai'||z.sell==='mag');/* (maglev freight takes over the export: a sea contract still running when it opens counts its shipments) */if(sea)b['@kai']=(b['@kai']||0)+it.t;
 const c=S.ct;if(c&&c.got<c.n&&(c.kind==='sea'?sea:c.k===k))c.got=min(c.n,c.got+it.t)}
/* t/s of a key over the window */
function ctRate(k){const span=min(CT.seen,CT_CFG.win);if(span<=0)return 0;let s=0;for(const b of CT.b)s+=b[k]||0;return s/span}
/* the products the works sells now: anything with a price (PR) except slag, so new products work without changes */
function ctProducts(){const keys=new Set();for(const b of CT.b)for(const k in b)if(k[0]!=='@'&&k!=='slag'&&PR[k])keys.add(k);
 let tot=0;const r={};for(const k of keys){r[k]=ctRate(k);tot+=r[k]}
 return[...keys].filter(k=>r[k]*60>=CT_CFG.minTpm&&r[k]>=tot*CT_CFG.minShare).map(k=>({k,r:r[k]}))}
const ctPick=a=>a[floor(Math.random()*a.length)];
/* a round number of tonnes */
const ctRound=v=>v<20?max(2,Math.round(v)):v<200?Math.round(v/5)*5:(()=>{const p=Math.pow(10,floor(Math.log10(v))-1);return Math.round(v/p)*p})();
const ctName=c=>c.kind==='sea'?t_('Skipet ut'):t_(PR[c.k]?PR[c.k].n:c.k);
/* a new offer from what the works sells now; null when nothing fits */
function ctMake(force){const ps=ctProducts(),sea=B_('kai')&&feedTo()!=='mag'&&ctRate('@kai')*60>=CT_CFG.minTpm;/* no new sea offers once maglev is the outlet */if(!ps.length&&!sea)return null;if(!(S.rate>0))return null;
 const ks=Object.keys(CT_CFG.kinds).filter(k=>k==='sea'?sea:ps.length>0);let kind=force&&ks.indexOf(force)>=0?force:null;
 if(!kind){let w=0;for(const k of ks)w+=CT_CFG.kinds[k].w;let x=Math.random()*w;for(const k of ks){x-=CT_CFG.kinds[k].w;if(x<=0){kind=k;break}}kind=kind||ks[0]}
 const kc=CT_CFG.kinds[kind],p=kind==='sea'?{k:'@kai',r:ctRate('@kai')}:ctPick(ps),m=ctPick(kc.min),dur=m*60,n=ctRound(p.r*dur*rnd(kc.mult[0],kc.mult[1]));
 return{kind,k:p.k,n,dur,cash:Math.round(S.rate*rnd(CT_CFG.K[0],CT_CFG.K[1])),ttl:CT_CFG.ttl}}
function ctNextGap(){S.ctNext=rnd(CT_CFG.gap[0],CT_CFG.gap[1])}
function ctOffer(force){const o=ctMake(force);if(!o)return false;CT.offer=o;CT.card='offer';sfx('tick',200);ctUI(1);return true}
function ctAccept(){const o=CT.offer;if(!o||S.ct)return false;CT.offer=null;CT.card=null;S.ct={kind:o.kind,k:o.k,n:o.n,got:0,dur:o.dur,left:o.dur,cash:o.cash};
 S.st.ctN=(S.st.ctN||0)+1;sfx('buy');buzz(10);ctUI(1);try{save()}catch(e){}return true}
function ctDecline(){if(!CT.offer)return false;CT.offer=null;CT.card=null;ctNextGap();ctUI(1);return true}
function ctDone(){const c=S.ct;S.ct=null;S.money+=c.cash;earnAway(c.cash)/* counts for New Mill, but never feeds S.rate (the offline payout and the next reward are worked out from it) */;S.rep=(S.rep|0)+1;S.st.ctDone=(S.st.ctDone||0)+1;ctNextGap();
 CT.done={cash:c.cash,name:ctName(c),n:c.n};CT.card='done';CT.doneT=CT_CFG.done;sfx('coin');sfx('mile');buzz([20,30,20]);try{confetti(P.x,P.y-30,50)}catch(e){}ctUI(1);try{save()}catch(e){}}
function ctFail(){S.ct=null;ctNextGap();toast(t_('Kontrakten gikk ut – ingen straff'));ctUI(1)}
/* called every frame from update() */
function ctTick(dt){
 if(CT.inp||J.on||keys.l||keys.r||keys.u||keys.d){CT.idle=0;CT.inp=0}else CT.idle+=dt;
 /* a New Mill or a reset replaces S: start over (no stale offer, a new sales window; the reputation is kept by doPrestige) */
 if(CT.S!==S){CT.S=S;CT.offer=null;CT.card=null;CT.b=[{}];CT.bt=0;CT.seen=0;ctLoad();ctUI(1)}
 if(G.mode!=='play'||!ctVisible())return;
 /* the sales window runs with the plant */
 CT.bt+=dt;CT.seen+=dt;if(CT.bt>=CT_CFG.bin){CT.bt=0;CT.b.push({});while(CT.b.length>CT_CFG.win/CT_CFG.bin+1)CT.b.shift()}
 const c=S.ct;
 if(c&&!END.on){c.left-=dt;if(c.got>=c.n-1e-6)ctDone();else if(c.left<=0)ctFail()}
 else if(CT.offer){if(!G.modal&&!G.mars&&!ctMenuOn()&&!G.mapOn){CT.offer.ttl-=dt;if(CT.offer.ttl<=0){CT.offer=null;CT.card=null;ctNextGap();ctUI(1)}}}
 else if(!c&&ctActive()){S.ctNext-=dt;if(S.ctNext<=0&&ctCalm()){if(CT.seen<CT_CFG.warm||!ctOffer())S.ctNext=CT_CFG.retry}}
 if(CT.card==='done'&&!G.mars){CT.doneT-=dt;if(CT.doneT<=0){CT.card=null;ctUI(1)}}
 CT.uiT-=dt;if(CT.uiT<=0)ctUI()}
/* ---------- UI: offer card / reward card (one slot under the goal bar) and the compact progress pill ---------- */
const ctMmss=s=>{s=max(0,Math.ceil(s));return floor(s/60)+':'+String(s%60).padStart(2,'0')};
function ctBuild(){if(CT.ui!==null)return CT.ui;CT.ui=false;try{const st=document.createElement('style');
 st.textContent='#ctCard{position:absolute;left:50%;top:0;transform:translate(-50%,-8px);width:min(340px,calc(100% - 24px));box-sizing:border-box;background:var(--panel2);border:2px solid #7fe0ff;border-radius:16px;padding:9px 12px 10px;z-index:4;font-size:13px;font-weight:700;line-height:1.3;box-shadow:0 10px 28px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;font-variant-numeric:tabular-nums}'+
  '#ctCard.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#ctCard.done{border-color:var(--good);text-align:center}'+
  '#ctCard .ch{display:flex;justify-content:space-between;gap:8px;color:#7fe0ff;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}#ctCard.done .ch{justify-content:center;color:var(--good)}'+
  '#ctCard b{display:block;color:var(--ui);font-size:14.5px;font-weight:800;margin:3px 0 2px}#ctCard .cr{color:var(--coin);font-size:12px;font-weight:800}#ctCard .cr i{font-style:normal;color:#7fe0ff;white-space:nowrap}'+
  '#ctCard .cb{display:flex;gap:8px;margin-top:8px}#ctCard .cb button{flex:1;min-height:40px}#ctCard .ct{height:3px;border-radius:2px;background:rgba(255,255,255,.1);margin-top:7px;overflow:hidden}#ctCard .ct i{display:block;height:100%;background:#7fe0ff}'+
  '#ctCard.done b{font-size:20px;color:var(--coin);margin:4px 0}#ctCard.done small{display:block;color:#7fe0ff;font-size:12px;font-weight:800}'+
  '#ctPill{position:absolute;left:50%;top:0;transform:translateX(-50%);max-width:calc(100% - 24px);box-sizing:border-box;background:var(--panel);border:1.5px solid #7fe0ff;border-radius:12px;padding:4px 10px 5px;font-size:12px;font-weight:800;white-space:nowrap;pointer-events:none;z-index:3;display:none;font-variant-numeric:tabular-nums}'+
  '#ctPill.on{display:block}#ctPill .pr{display:flex;gap:8px;justify-content:space-between;overflow:hidden}#ctPill .pr span:first-child{overflow:hidden;text-overflow:ellipsis;color:#7fe0ff}#ctPill .pr span:last-child{color:var(--ui)}'+
  '#ctPill .pb{position:relative;height:4px;border-radius:2px;background:rgba(255,255,255,.12);margin-top:3px;overflow:hidden}#ctPill .pb i{position:absolute;left:0;top:0;bottom:0;background:var(--good)}#ctPill .pt{height:2px;margin-top:2px;background:rgba(255,255,255,.08);border-radius:1px;overflow:hidden}#ctPill .pt i{display:block;height:100%;background:#7fe0ff}#ctPill.late .pt i{background:var(--danger)}'+
  '#stage.intro #ctCard,#stage.intro #ctPill,#stage.cine #ctCard,#stage.cine #ctPill{opacity:0!important;pointer-events:none!important}'+
  '@media (max-height:520px){#ctCard{padding:6px 10px 7px;font-size:12px}#ctCard b{font-size:13px;margin:2px 0 1px}#ctCard .cb{margin-top:5px}#ctCard .cb button{min-height:34px}#ctCard.done b{font-size:17px;margin:2px 0}}'+
  /* wide and low (phones in landscape): one row – text left, buttons right – so the card stays low */
  '@media (max-height:520px) and (min-width:600px){#ctCard:not(.side){width:min(580px,calc(100% - 24px))}#ctCard.offer:not(.side){display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center}#ctCard.offer:not(.side) .ct{grid-column:1/-1;margin-top:5px}#ctCard.offer:not(.side) .cb{margin-top:0}#ctCard.offer:not(.side) .cb button{min-width:92px;min-height:40px}#ctCard.offer:not(.side) .ch{justify-content:flex-start}}'+
  /* side slot (landscape: beside the goal bar, under the money chip) */
  '#ctCard.side,#ctPill.side{left:12px;transform:translateX(-8px)}#ctCard.side.on{transform:none}#ctPill.side{transform:none}#ctCard.side .cb button{min-width:0}';
 document.head.appendChild(st);
 const card=document.createElement('div');card.id='ctCard';card.setAttribute('role','status');card.setAttribute('aria-live','polite');
 const pill=document.createElement('div');pill.id='ctPill';pill.setAttribute('role','status');
 stage.appendChild(pill);stage.appendChild(card);
 card.addEventListener('pointerdown',e=>e.stopPropagation());
 card.addEventListener('click',e=>{const b=e.target&&e.target.closest?e.target.closest('button'):null;initAudio();
  if(b&&b.dataset.a==='yes')ctAccept();else if(b&&b.dataset.a==='no')ctDecline();else if(CT.card==='done'){CT.card=null;ctUI(1)}e.stopPropagation()});
 CT.ui={card,pill,top:-1};}catch(e){CT.ui=false}return CT.ui}
/* the slot: right under the goal bar (its live position; the goal bar changes height) */
/* where the card and the pill go: under the goal bar (centered), or – on a low, wide screen where the goal bar leaves room
   beside it – in the column left of the goal bar, under the money chip, so the band over the world does not grow */
function ctSlot(){try{const s=stage.getBoundingClientRect(),g=$('goal').getBoundingClientRect(),m=$('money').getBoundingClientRect();if(g.height>0){const sw=Math.floor(g.left-s.left-12-10);
  if(s.height<600&&sw>=CT_CFG.sideMin)return{side:1,top:Math.round(max(m.bottom-s.top+8,g.top-s.top)),w:min(CT_CFG.sideMax,sw)};return{side:0,top:Math.round(g.bottom-s.top+8)}}}catch(e){}return{side:0,top:150}}
/* bottom of the contract UI in stage pixels (0 = nothing shown): the HUD band (HUDM.top) grows to it, so the world's labels, the
   info bubble, the goal arrow and the player bubble keep clear of it */
/* the camera keeps the player in the middle of the free area: shifted down by half the height the contract UI adds under the
   goal bar (world units; read by update()'s camera follow) */
function ctCamDy(){return CT.extra>0?CT.extra/2/zoom:0}
/* the card / pill as a world rectangle for the label pass (labels move off it, like off the HUD bands) */
function ctLabelRect(){const u=CT.ui;if(!u||!u.side||G.mode!=='play'||G.mars)return null;const e=CT.card?u.card:S.ct?u.pill:null;if(!e)return null;
 try{const c=cv.getBoundingClientRect(),r=e.getBoundingClientRect();if(!(r.height>0))return null;return{x:cam.x+(r.left-c.left-cssW/2)/zoom-4/zoom,y:cam.y+(r.top-c.top-cssH/2)/zoom-4/zoom,w:(r.width+8)/zoom,h:(r.height+8)/zoom,hud:1}}catch(e2){return null}}
function ctHudBottom(){const u=CT.ui;if(!u||G.mode!=='play'||u.side||G.mars)return 0;const e=CT.card?u.card:S.ct?u.pill:null;if(!e)return 0;try{const s=stage.getBoundingClientRect(),r=e.getBoundingClientRect();return r.height>0?r.bottom-s.top:0}catch(e2){return 0}}
const ctDesc=o=>o.kind==='sea'?t_('Skip {0} t sjøveien innen {1} min',fmt(o.n),Math.round(o.dur/60)):o.kind==='rush'?t_('Hastejobb: {0} t {1} på {2} min',fmt(o.n),t_(PR[o.k].n).toLowerCase(),Math.round(o.dur/60)):t_('Lever {0} t {1} innen {2} min',fmt(o.n),t_(PR[o.k].n).toLowerCase(),Math.round(o.dur/60));
function ctUI(now){CT.uiT=.25;const u=ctBuild();if(!u)return;const play=G.mode==='play'&&!END.on&&!G.mars;/* (23.12) the works' contract cards are put away on Mars, like the order card */
 const sl=ctSlot(),key=sl.side+':'+sl.top+':'+(sl.w||0);if(key!==u.slot){u.slot=key;for(const e of[u.card,u.pill]){e.style.top=sl.top+'px';e.classList.toggle('side',!!sl.side);e.style.width=sl.side?sl.w+'px':''}u.side=!!sl.side}
 /* the card */
 let h='',cls='';if(play&&CT.card==='offer'&&CT.offer){const o=CT.offer;
   cls='offer';h='<div class="cm"><div class="ch"><span>'+t_('Kontrakttilbud')+'</span><span>'+ctMmss(o.ttl)+'</span></div><b>'+ctDesc(o)+'</b><div class="cr">'+t_('Belønning {0}',kr(o.cash))+' <i>+1\u00A0'+t_('omdømme')+'</i></div></div>'+
    '<div class="cb"><button class="mbtn" type="button" data-a="no">'+t_('Avslå')+'</button><button class="mbtn go" type="button" data-a="yes">'+t_('Godta')+'</button></div><div class="ct"><i style="width:'+Math.round(clamp(o.ttl/CT_CFG.ttl,0,1)*100)+'%"></i></div>'}
 else if(play&&CT.card==='done'&&CT.done){cls='done';const d=CT.done;
   h='<div class="ch"><span>'+t_('Kontrakt fullført!')+'</span></div><b>+'+kr(d.cash)+'</b><small>'+t_('+1 omdømme · nå {0} (+{1} % salgspris)',S.rep,repPct())+'</small>'}
 if(u.h!==h){const keepBtns=u.h&&h&&CT.card==='offer'&&u.kind==='offer';u.kind=CT.card;
  if(keepBtns){/* only the countdown changes: keep the buttons (a press in progress is not lost) */try{u.card.querySelector('.ch span:last-child').textContent=ctMmss(CT.offer.ttl);u.card.querySelector('.ct i').style.width=Math.round(clamp(CT.offer.ttl/CT_CFG.ttl,0,1)*100)+'%'}catch(e){u.card.innerHTML=h}}
  else if(h)u.card.innerHTML=h;u.h=h;u.card.classList.toggle('on',!!h);u.card.classList.toggle('done',cls==='done');u.card.classList.toggle('offer',cls==='offer')}
 /* the pill (hidden while a card uses the slot) */
 const c=S.ct;let ph='';if(play&&c&&!CT.card){const f=clamp(c.got/c.n,0,1),tl=clamp(c.left/c.dur,0,1);
  ph='<div class="pr"><span>'+ctName(c)+'</span><span>'+t_('{0}/{1} t',fmt(c.got),fmt(c.n))+' · '+ctMmss(c.left)+'</span></div><div class="pb"><i style="width:'+Math.round(f*100)+'%"></i></div><div class="pt"><i style="width:'+Math.round(tl*100)+'%"></i></div>';
  const late=c.left<30;if(u.late!==late){u.late=late;u.pill.classList.toggle('late',late)}}
 if(u.ph!==ph){u.ph=ph;u.pill.innerHTML=ph;u.pill.classList.toggle('on',!!ph)}
 try{const s=stage.getBoundingClientRect(),g=$('goal').getBoundingClientRect(),b=ctHudBottom();CT.extra=b>0&&g.height>0?max(0,b-(g.bottom-s.top)):0}catch(e){CT.extra=0}
 if(now)HUDM.t=-9/* measure the HUD band again next frame */}
/* menu statistics line */
function ctStats(){const n=S.st.ctDone||0;if(!S.rep&&!n)return'';return'<br>'+t_('Omdømme')+': <b>'+S.rep+'</b> (+'+repPct()+' % '+t_('salgspris')+') · '+t_('Kontrakter')+': <b>'+n+'</b>'}
const CTAPI={CT,CT_CFG,ctTick,ctSold,ctRate,ctProducts,ctMake,ctOffer,ctAccept,ctDecline,ctLoad,ctUI,ctHudBottom,ctLabelRect,ctSlot,ctStats,repK,repEff,repPct,ctActive,ctCalm,input:()=>{CT.inp=1}};
Object.assign(EN,{
 'Kontrakttilbud':'Contract offer','Belønning {0}':'Reward {0}','omdømme':'reputation','Avslå':'Decline','Godta':'Accept',
 'Lever {0} t {1} innen {2} min':'Deliver {0} t of {1} within {2} min','Hastejobb: {0} t {1} på {2} min':'Rush: {0} t of {1} in {2} min',
 'Skip {0} t sjøveien innen {1} min':'Ship {0} t by sea within {1} min','Skipet ut':'Shipped by sea',
 'Kontrakt fullført!':'Contract complete!','+1 omdømme · nå {0} (+{1} % salgspris)':'+1 reputation · now {0} (+{1} % sale prices)',
 'Kontrakten gikk ut – ingen straff':'Contract expired – no penalty','Omdømme':'Reputation','salgspris':'sale prices','Kontrakter':'Contracts'});
