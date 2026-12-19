
/* ---------- rewarded video + "Double income forever" (studio kit: runtime/40-ads.js, 45-iap.js) ----------
   Everything here stays hidden until the server switches are on (studio_flags ads_ios/ads_android, store_ios/
   store_android for game 'molten'; admins see them on) AND the app build has the AdMob/RevenueCat plugins.
   - Watch a video: 2× income for 10 minutes (menu), or double the "while you were away" money once (after a start).
   - Buy once: molten_income2x = 2× income forever. Kept outside the game save (molten.own2x), so "Reset game" and
     a new works never take it away; "Restore purchases" brings it back on a new phone.
   No forced ads anywhere. */
const MON={PID:'molten_income2x',BOOST:10*60e3,BMAX:120*60e3,offerDone:false};
/* (19.12, Ørjan) the 2× boost stacks: every video adds 10 minutes, up to 2 hours. The time is PLAY time – it only runs while the
   game is open and being played (not while closed, not during the video), and the money earned while away is never doubled by
   it. Kept in localStorage 'molten.bxl' (ms left); the old 'molten.bx' (a clock time) is turned into time left once. */
var _bxl=null,_bxSave=0,_bxUi=0,_bxSess=0,_bxTipT=0;
function bxLoad(){if(_bxl!=null)return _bxl;_bxl=0;try{_bxl=max(0,+localStorage.getItem('molten.bxl')||0);const old=+localStorage.getItem('molten.bx')||0;if(old){_bxl=min(MON.BMAX,_bxl+max(0,old-Date.now()));localStorage.removeItem('molten.bx');localStorage.setItem('molten.bxl',String(_bxl))}}catch(e){}return _bxl}
function bxStore(){try{localStorage.setItem('molten.bxl',String(Math.round(bxLoad())))}catch(e){}}
/* the ad boost's share of the multiplier (1 or 2) – earn() leaves it out of S.rate, so offline money is not doubled by it */
function adMul(){return !own2x()&&bxLoad()>0&&G.mode==='play'?2:1}
const kitAds=()=>{const s=KIT();return s&&s.ads&&s.ads.ready()?s:null};
/* Privacy choices also when the player has not given ad consent yet (the kit's ads.privacy() then shows Google's form) */
const adChoices=()=>{const s=KIT();return !!(s&&s.ads&&s.ads.privacy&&(s.ads.ready()||s.ads.why==='no ad consent'))};
const kitIap=()=>{const s=KIT();return s&&s.iap&&s.iap.ready()?s:null};
const own2x=()=>{try{return localStorage.getItem('molten.own2x')==='1'}catch(e){return false}};
const boostLeft=()=>bxLoad();
/* a function declaration (hoisted, no outside consts) because gm() in 1_core.js calls it from the first frame */
var _imT=0,_imV=1;/* var: hoisted without a TDZ; the value is re-read at most twice a second (gm() runs every frame) */
function incomeMul(){const now=Date.now();if(now-_imT<500)return _imV;_imT=now;let m=1;try{if(localStorage.getItem('molten.own2x')==='1'||(bxLoad()>0&&G.mode==='play'))m=2}catch(e){}/* 2× at most: boost + purchase used to give 4× */_imV=m;return m}
const mmss=ms=>{const s=Math.ceil(ms/1000);return floor(s/60)+':'+String(s%60).padStart(2,'0')};
function monMenu(){
 const ad=kitAds(),iap=kitIap(),left=boostLeft();
 /* the boost card on the 2× income tab (the boost and the purchase are the same 2×, they don't stack) */
 const bx=$('mBoost');bx.hidden=own2x()||!(ad||left>0);
 if(!bx.hidden)bx.innerHTML='<h3>2× income while you play</h3>'+(left>0?'<div class="bt">'+mmss(left)+' left</div>':'')+
  '<p>Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.</p><p>The time only runs <b>while you are playing</b>. It stops when the game is closed, and the money earned while you are away is not doubled.</p>'+
  (ad?(left+MON.BOOST<=MON.BMAX+1000?'<button class="mbtn go" id="mAd" type="button">▶ Watch video (+10 min)</button>':'<p><b>Full – 2 hours saved up.</b></p>'):'<p>No video available right now.</p>');
 const ab=$('mAd');if(ab)ab.onclick=()=>{openMenu(false);watchBoost()};
 $('mTabInc').hidden=!(ad||iap||own2x()||left>0);
 const pr=iap&&iap.iap.price(MON.PID);
 $('mBuyRow').hidden=!(pr&&!own2x());if(pr)$('mBuy').textContent=pr;
 $('mOwnRow').hidden=!own2x();
 $('mRestRow').hidden=!iap;
 $('mPrivRow').hidden=!(ad||adChoices());}
/* (9.12) a video ad takes over the screen: the page is hidden while it plays. That must not count as "away" (no offline pay, no new
   offer when it closes), and after the video the player sees clearly what it gave. */
async function adRun(s){G.adBusy=(G.adBusy||0)+1;try{return await s.ads.rewarded()}finally{G.hidAt=0;setTimeout(()=>{G.adBusy=Math.max(0,(G.adBusy||1)-1);G.hidAt=0},1500)}}
function rewardCard(title,html){showModal(title,html,'OK',()=>{},true);$('modal').classList.remove('start')}
async function watchBoost(){const s=kitAds();if(!s||own2x()||boostLeft()+MON.BOOST>MON.BMAX+1000)return;
 if(await adRun(s)){_bxl=min(MON.BMAX,bxLoad()+MON.BOOST);bxStore();_imT=0;sfx('coin');kitEv('ad',{what:'boost'});bxHud(true);rewardCard('2× income: '+mmss(_bxl),'You have <b>'+mmss(_bxl)+'</b> of 2× income.<br>The time left is shown at the bottom right. It only runs while you play – watch more videos to add more time (up to 2 hours).')}
 monMenu()}
/* (18.12, Ørjan) the offer to double what was earned away survives a quiet game update: the app often comes back from the
   background with an update ready and the kit swaps the page at once – the money was already paid, but the offer was lost.
   The pending amount is kept in the save (S.offPend) until the card has been shown, and offered again after the reload. */
/* (19.12, Ørjan: "check that the ad comes even when you get an update") the offer to double is tried every second for two minutes
   – after a cold start, after coming back from the background and after a quiet update – and again whenever a card closes (What's new
   often opens first after an update, and the offer used to give up after 30 s while it was open) */
let _offIv=0;function offerSoon(){if(_offIv)return;let n=0;_offIv=setInterval(()=>{offerOffline();if(MON.offerDone&&!(S.offPend)||++n>120){clearInterval(_offIv);_offIv=0}},1000)}
function offerOffline(){if(!(G.offline>0)&&S.offPend&&Date.now()-S.offPend.t<15*60e3&&S.offPend.a>0){G.offline=S.offPend.a;MON.offerDone=false}
 if(MON.offerDone||!(G.offline>0))return;const s=kitAds();if(!s||G.modal||G.mode!=='play')return;MON.offerDone=true;S.offPend=null;save();
 const add=G.offline;
 showModal(t_('Velkommen tilbake'),t_('Mens du var borte tjente verket <b>{0}</b>.<br>Se en kort video for å doble det?',kr(add)),t_('▶ Doble'),async()=>{closeModal();
   if(await adRun(s)){S.money+=add;earnAway(add);sfx('coin');save();kitEv('ad',{what:'offline'});G.offline=0;rewardCard(t_('Doblet!'),t_('Du fikk <b>+{0}</b> ekstra.<br>Til sammen {1} mens du var borte.',kr(add),kr(add*2)))}});}
{const sk=KIT();if(sk){
 try{if(sk.cloud&&sk.cloud.skip)sk.cloud.skip.push('own2x','bx','bxl','grime','uz')}catch(e){}/* purchases come back from the store, not from a restore code; grime (~50 KB dust map) and uz (zoom) stay on this phone (11.12) */
 sk.hooks.grant=id=>{if(id===MON.PID){try{localStorage.setItem('molten.own2x','1');sk.store.set('kit.noads','1')}catch(e){}_imT=0;toast('Double income – thank you!',true);sfx('coin');monMenu();save()}};
 /* (kit 1.4.12, Ørjan 14.12) double income offered now and then on a good moment (kit rules: hooked, once a day, max 5) */
sk.hooks.offer=()=>own2x()?null:{product:MON.PID,title:'Double income forever',text:'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.'};
sk.hooks.owned=id=>{if(id===MON.PID){try{localStorage.setItem('molten.own2x','1');sk.store.set('kit.noads','1')}catch(e){}_imT=0;monMenu()}};
 sk.hooks.audioReset=()=>{try{if(AU.ac)AU.ac.close()}catch(e){}AU.ac=null;initAudio()};
 /* the offer comes when ads are ready (switches arrive a few seconds after start) */
 offerSoon();
 if(sk.on)sk.on('adsReady',()=>offerOffline());}}
/* (kit 1.3, Ørjan 5.12) full-screen ads only on good moments once the player is hooked; the game pauses behind it */
function adMoment(kind,delay){setTimeout(()=>{const s=window.Studio;if(!s||!s.goodMoment||G.modal||G.adWait||G.mode!=='play'||G.adBusy||(s.ads&&s.ads.busy))return;/* never right on top of a video */
 G.adWait=true;s.goodMoment(kind).finally(()=>{G.adWait=false})},delay||0)}/* (14.12) was G.modal=true: input was locked for seconds while the kit only looked for an ad; the kit's own dialogs and native ads lie on top and catch taps themselves */
$('mBuy').addEventListener('click',async()=>{const s=kitIap();if(!s)return;await s.iap.buy(MON.PID);monMenu()});
$('mRest').addEventListener('click',async()=>{const s=kitIap();if(!s)return;await s.iap.restore();monMenu()});
$('mPriv').addEventListener('click',()=>{const s=KIT();if(adChoices())Promise.resolve(s.ads.privacy()).then(monMenu,monMenu)});
setInterval(()=>{if(menu.classList.contains('on'))monMenu()},1000);

/* the 2× button bottom right: ▶ 2× when a video is ready, the play time left while the boost runs; a tap opens the boost card */
function bxHud(force){const b=$('bxBtn');if(!b)return;const left=bxLoad(),ad=kitAds(),show=!own2x()&&(left>0||!!ad)&&G.mode==='play';
 stage.classList.toggle('bxon',show);if(!show)return;b.classList.toggle('on',left>0);
 const h=left>0?'<b>2×</b><small>'+mmss(left)+'</small>':'<b>▶ 2×</b><small>income</small>';if(force||b.innerHTML!==h)b.innerHTML=h}
function showBoostCard(){openMenu(true);setTab('inc');syncMenu()}
$('bxBtn').addEventListener('click',e=>{e.stopPropagation();initAudio();$('bxBtn').classList.remove('pulse');showBoostCard()});
function boostTick(dt){const L=bxLoad();
 if(L>0&&!G.adBusy&&!document.hidden){_bxl=max(0,L-dt*1000);_bxSave+=dt;if(_bxSave>5||_bxl===0){_bxSave=0;bxStore()}
  if(_bxl===0){_imT=0;if(kitAds())toast('2× income has ended – tap ▶ 2× for more');else toast('2× income has ended')}}
 _bxUi+=dt;if(_bxUi>.25){_bxUi=0;bxHud()}
 /* tips that the boost exists: once a session after a few minutes of play, a card the very first time, a pulse and a toast after */
 _bxSess+=dt;if(!_bxTipT&&_bxSess>240&&!own2x()&&bxLoad()<=0&&kitAds()&&!G.modal&&!G.adBusy&&!menu.classList.contains('on')&&!(typeof ecT!=='undefined'&&ecT>0)){_bxTipT=1;
  if(!S.bxTip){S.bxTip=1;save();showModal('Tip: 2× income','Watch a short video to get <b>2× income for 10 minutes</b> of play. Watch more to add more time – up to 2 hours.<br><br>The time only runs while you are playing. Tap <b>▶ 2×</b> at the bottom right any time.','▶ Watch video',()=>{closeModal();watchBoost()});$('mdNo').textContent='Later'}
  else{toast('Tip: tap ▶ 2× for double income while you play')}
  $('bxBtn').classList.add('pulse')}}
addEventListener('pagehide',bxStore);document.addEventListener('visibilitychange',()=>{if(document.hidden)bxStore()});
