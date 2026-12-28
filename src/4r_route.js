/* ---------- (19.12, Ørjan) menu tabs + production route ----------
   The menu is split in tabs: Production (route choices, where helpers deliver, prices), 2× income, Stats, Settings.
   Every choice of the production route sits on the Production tab as a card with buttons and a line saying what the
   chosen option does. The same choices are the yellow-green switches in the works (stand on one to flip it).
   A choice that has just become possible is announced with a card ("Show me" opens the menu at it), a red dot on the
   menu button and the Production tab, a NEW tag on its card and a pulsing ring round its switch in the works, until
   the player has seen it. Saved: S.rtSeen {id:1} (announced), S.rtNew {id:1} (not looked at yet). */
const RTO=(on,get,set,title,opts)=>({on,get,set,title,opts});
const tgOpt=k=>[[1,'Onward','Goes on to the next station, which makes it worth more.'],[0,'Sale','Sold as it is, right here.']];
const RTS={
 rjsw:RTO(()=>stOn('rj'),()=>S.tg.rj?1:0,v=>{S.tg.rj=v},()=>t_('Råjern'),
  [[1,'Steel shop','The hot metal goes to the furnace and becomes steel.'],[0,'Sale','The hot metal is cast into pig iron and sold.']]),
 cast:RTO(()=>B_('strang'),()=>S.cast,v=>{S.cast=v},()=>t_('Støping'),
  [['auto','Auto','The caster takes all the steel it can; the rest is cast into ingots.'],['blokk','Ingots','All steel is cast into ingots. The caster stands still.'],['strang','Caster','All steel goes to the continuous caster. The ingot pit stands still.']]),
 mix:RTO(()=>B_('stel'),()=>S.mix,v=>{S.mix=v},()=>t_('Valseprogram'),
  [['arm','Rebar','The mill rolls rebar only.'],['begge','Both','The mill rolls rebar and wire rod in turns.'],['vals','Wire rod','The mill rolls wire rod only.']]),
 drimix:RTO(()=>era()===6,()=>S.drimix,v=>{S.drimix=v},()=>t_('DRI-andel'),
  [[.3,'30 %','Less DRI: needs less power and lime, but dirtier steel and more CO₂.'],[.5,'50 %','A mix in the middle.'],[.7,'70 %','More DRI: cleaner steel and lower CO₂, but more power and lime.']]),
 pgrade:RTO(()=>era()===7,()=>S.pgrade,v=>{S.pgrade=v},()=>t_('Pellettype'),
  [['dr','DR pellets','Clean pellets: less slag and power.'],['bf','Blast furnace','Cheaper pellets: more pellets per contract, but more slag and power.']])};
for(const k in TOGN)if(k!=='rj')RTS['tg:'+k]=RTO(()=>TOGON[k](),()=>S.tg[k]?1:0,v=>{S.tg[k]=v},()=>t_(TOGN[k]),tgOpt(k));
const rtList=()=>Object.keys(RTS).filter(id=>{try{return RTS[id].on()}catch(e){return false}});
const rtNew=()=>{S.rtNew=S.rtNew||{};return S.rtNew};
let mTab='prod';const qa=q=>{try{return Array.from(document.querySelectorAll(q)||[])}catch(e){return[]}};
function setTab(t){mTab=t;for(const b of qa('.mtabs button'))b.setAttribute('aria-selected',b.dataset.tab===t?'true':'false');
 for(const p of qa('.mpane'))p.hidden=p.dataset.pane!==t;try{menu.scrollTop=0}catch(e){}
 if(t==='prod')routeMenu();if(t==='inc')try{monMenu()}catch(e){}}
for(const b of qa('.mtabs button'))b.addEventListener('click',()=>{setTab(b.dataset.tab);if(menu.classList.contains('on'))syncMenu()});
/* the production tab: one card per choice */
function routeMenu(){const ids=rtList(),nw=rtNew();
 $('mRouteHelp').textContent=ids.length?tx('You choose where the steel goes. Change it here – some of them also have a green switch in the works.'):tx('Later in the game you can choose where the steel goes – the choices show up here.');
 $('mRoute').innerHTML=ids.map(id=>{const r=RTS[id],cur=r.get(),o=r.opts.find(x=>x[0]===cur)||r.opts[0];
  return'<div class="rcard'+(nw[id]?' new':'')+'" data-r="'+id+'"><h3><span>'+r.title()+'</span>'+(nw[id]?'<em>'+tx('NEW')+'</em>':'')+'</h3><div class="rseg" role="radiogroup" style="grid-template-columns:repeat('+r.opts.length+',1fr)">'+
   r.opts.map((x,i)=>'<button class="mbtn" type="button" role="radio" data-i2="'+i+'" aria-checked="'+(x[0]===cur)+'">'+tx(x[1])+'</button>').join('')+'</div><p>'+tx(o[2])+'</p></div>'}).join('');
 menuDots()}
$('mRoute').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-i2]');if(!b)return;const c=b.closest('.rcard'),id=c.dataset.r,r=RTS[id];
 r.set(r.opts[+b.dataset.i2][0]);delete rtNew()[id];sfx('tick',300);save();syncMenu()});
function menuDots(){const n=rtList().some(id=>rtNew()[id]);mBtn.classList.toggle('new',n);const t=qa('.mtabs button[data-tab="prod"]')[0];if(t)t.classList.toggle('new',n)}
/* looking at the Production tab for a moment counts as seen */
let _rtLook=0;function routeLookTick(dt){if(menu.classList.contains('on')&&mTab==='prod'){_rtLook+=dt;if(_rtLook>2.5){const nw=rtNew();let ch=0;for(const id in nw){delete nw[id];ch=1}if(ch){save();menuDots()}}}else _rtLook=0}
/* announce a choice that has just become possible (and, once, the ones an old save already has) */
let _rtT=0,_rtEra=-1,_rtQ=0;
function routeTick(dt){routeLookTick(dt);_rtQ+=dt;_rtT+=dt;if(_rtT<2)return;_rtT=0;if(G.mode!=='play'||G.mars)return;/* cards about the works wait until the player is back on Earth */S.rtSeen=S.rtSeen||{};menuDots();
 /* not in the first minutes of a new game (the player is learning to carry and tap) and not right after a new furnace era (its own card) */
 if(era()!==_rtEra){_rtEra=era();_rtQ=0}if(_rtQ<15||(S.heats||0)<5)return;
 const fresh=rtList().filter(id=>!S.rtSeen[id]);if(!fresh.length){menuDots();return}
 if(S.offPend||(G.offline>0&&!MON.offerDone))return;/* the offer to double the away money comes first */
 if(G.modal||menu.classList.contains('on')||G.mapOn||G.adBusy||(typeof ecT!=='undefined'&&ecT>0)||(typeof END!=='undefined'&&END.on))return;
 for(const id of fresh){S.rtSeen[id]=1;rtNew()[id]=1}save();menuDots();
 const nm=fresh.map(id=>'<b>'+RTS[id].title()+'</b>: '+RTS[id].opts.map(o=>tx(o[1])).join(' / ')).join('<br>');
 showModal(fresh.length>1?tx('You can choose the production route'):tx('New choice: {0}',RTS[fresh[0]].title()),
  tx('You decide where the steel goes.')+'<br>'+nm+'<br><br>'+(fresh.some(id=>SWm[id])?tx('Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.'):tx('Change it any time in the menu under <b>Production</b>.')),tx('Show me'),()=>{closeModal();openMenu(true);setTab('prod');
   setTimeout(()=>{const c=qa('.rcard[data-r="'+fresh[0]+'"]')[0];if(c){c.classList.add('flash');try{c.scrollIntoView({block:'center'})}catch(e){}}},60)});
 $('mdNo').textContent=tx('Later')}
