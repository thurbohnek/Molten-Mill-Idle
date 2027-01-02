/* ---------- languages: the choice in Settings, the studio kit's own windows, statistics (28.12.2026) ----------
   What the player chose, or the phone's language the first time, is set here, when every table and dictionary line is loaded. */
function langUi(){const e=$('mLang');if(!e||!e.options)return;if(!e.options.length)for(const[c,n]of LANGS){const o=document.createElement('option');o.value=c;o.textContent=n;e.appendChild(o)}e.value=LX_[LANG]?LANG:'en';qSaverUi();try{bxHud(true)}catch(x){}lxUnits()}
$('mLang').addEventListener('change',e=>{const l=e.target.value,was=LANG;setLang(l,true);save();try{kitEv('lang',{lang:LANG,from:was,picked:1});KIT()&&KIT().stats.flush()}catch(x){}});
for(const t of['pointerdown','click'])$('mLang').addEventListener(t,e=>e.stopPropagation());
/* the kit (studio-kit/runtime, shared by all games, English) lets a game replace some of its texts; the rest of its small windows and
   messages lie straight in <body> and are translated as they appear. In English nothing is replaced and nothing is watched. */
const KX={ask:{title:tx('Help us make the game better?'),text:tx('Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.'),yes:tx('Yes, share'),no:tx('No thanks'),privacy:tx('Privacy policy'),compare:tx('Players who share can see how they compare with other players.')},
 fb:{title:tx('Send feedback'),hint:tx('What did you like? What was hard, slow or broken? (Please no personal information.)'),send:tx('Send'),cancel:tx('Cancel'),thanks:tx('Thanks! Your feedback was sent.'),empty:tx('Write a few words first.'),reply:tx('We may reply here in the game.'),stats:tx('Share anonymous play stats')},
 rep:{title:tx('Reply from Studio.grane'),ok:tx('OK'),again:tx('Write back'),hint:tx('You can read this again under Send feedback.'),list:tx('Replies from Studio.grane')},
 cloud:{title:tx('Cloud save'),yourCode:tx('Your restore code'),copy:tx('Copy code'),copied:tx('Code copied.'),writeDown:tx('Write it down: '),keep:tx('Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.'),
  moving:tx('Moving from another phone?'),movingNote:tx('Type the code from your other phone. This replaces the progress on this phone.'),restore:tx('Restore'),again:tx('Tap Restore again to replace the progress on this phone.'),working:tx('Restoring…'),ok:tx('Restored! Starting again…'),
  'bad-code':tx('The code has 12 letters and numbers.'),same:tx('That is the code for this phone.'),'not-found':tx('No save found with that code.'),offline:tx('Could not reach the server. Check your connection and try again.'),notOnline:tx('Not online'),back:tx('Back')}};
/* texts of the kit that have no hook; {0} = anything */
const KXT=[tx('Your stats'),tx('Close'),tx('Players who share anonymous play stats also see how they compare with other players.'),tx('Share stats'),tx('Nothing to compare yet.'),tx('No thanks'),tx('Opening store…'),tx('Later'),tx('Restart'),tx('Update'),tx('Game update ready'),
 tx('New version {0} in the App Store'),tx('New version {0} in the Google Play'),tx('{0} · not enough players yet'),tx('{0} · ahead of {1}% of players'),tx('TAP TO SKIP'),tx('Open your phone to play'),tx('This screen is too small for {0}'),
 tx('Your ad choices cannot be changed right now. Try again later.'),tx('No video is ready right now. Try again in a moment.'),tx('The video was closed too early, so there is no reward.'),tx('Purchases restored'),tx('This item is not available right now.'),tx('Your purchase is safe. It is added when you are back online.'),tx('No purchases to restore on this account.'),
 tx('Could not reach the store. Try again in a moment.'),tx('Could not load it. Check the connection and try again.')];
const KXR=KXT.filter(s=>s.includes('{0}')).map(s=>[s,new RegExp('^'+s.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\d\}/g,'(.+?)')+'$')]);
function kitTr(s){const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),q=m[2];if(!q||!LD)return null;if(KXT.includes(q)&&LD.t[q]!=null)return m[1]+tx(q)+m[3];for(const[k,re]of KXR){const x=re.exec(q);if(x&&LD.t[k]!=null)return m[1]+tx(k,...x.slice(1))+m[3]}return null}
function kitWalk(n){if(n.nodeType===3){const t=kitTr(n.nodeValue);if(t!=null&&t!==n.nodeValue)n.nodeValue=t;return}if(n.nodeType!==1||/^(STYLE|SCRIPT|TEXTAREA)$/.test(n.tagName))return;for(const c of[...n.childNodes])kitWalk(c)}
let _kitOb=null,_kitSet=false;const _kitIn=new WeakSet();
function kitTexts(){const s=window.Studio;if(!s)return;const all=o=>{const r={};for(const k in o)r[k]=tx(o[k]);return r};
 if(LD||_kitSet){_kitSet=true;s.ui=s.ui||{};s.ui.statsAskTexts=all(KX.ask);s.ui.feedbackTexts=all(KX.fb);s.ui.replyTexts=all(KX.rep);s.ui.texts=Object.assign(s.ui.texts||{},all(KX.cloud))}
 if(!LD||typeof MutationObserver==='undefined'||!document.body){if(_kitOb){_kitOb.disconnect();_kitOb=null}return}
 if(_kitOb)return;const look=n=>{if(n.nodeType!==1||n.id==='app'||n.tagName==='SCRIPT'||n.tagName==='STYLE'||n.contains($('stage')))return;kitWalk(n);if(!_kitIn.has(n)){_kitIn.add(n);_kitOb.observe(n,{childList:true,subtree:true,characterData:true})}};
 _kitOb=new MutationObserver(R=>{for(const r of R){if(r.type==='characterData')kitWalk(r.target);else for(const n of r.addedNodes)if(r.target===document.body)look(n);else kitWalk(n)}});
 _kitOb.observe(document.body,{childList:true});for(const n of[...document.body.children])look(n)}
/* the language stays on this phone, out of the backup */
try{const s=KIT();if(s&&s.cloud&&s.cloud.skip)s.cloud.skip.push('lng')}catch(e){}
/* units in the letters of the language (LD.units, Russian: 12 t/min → 12 т/мин), after a number or a slash. Only then the texts of the page
   and the canvas are looked at; in every other language this is off */
const _un=new Map();let _unOn=false;
function unTr(s){if(!LD||!LD.units)return s;let r=_un.get(s);if(r===undefined){r=String(s).replace(/(\d[\d.,]*[\s\u00a0]?|\/)(kWh|MWh|MVA|MW|kW|kg|km|min|t|h|m|s)(?![A-Za-zА-Яа-я])/g,(m,p,u)=>p+(LD.units[u]||u));/* t/min: the slash follows a unit that was just changed */if(_un.size>3000)_un.clear();_un.set(s,r)}return r}
function lxUnits(){_un.clear();if(!LD||!LD.units||_unOn||typeof CanvasRenderingContext2D==='undefined'||typeof MutationObserver==='undefined')return;_unOn=true;
 const P=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText','measureText']){const f=P[k];P[k]=function(t,...a){return f.call(this,LD&&LD.units?unTr(t):t,...a)}}
 const walk=n=>{if(n.nodeType===3){const t=unTr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}else if(n.nodeType===1&&!/^(SCRIPT|STYLE)$/.test(n.tagName))for(const c of n.childNodes)walk(c)};
 new MutationObserver(R=>{if(!LD||!LD.units)return;for(const r of R)if(r.type==='characterData')walk(r.target);else for(const n of r.addedNodes)walk(n)}).observe($('stage'),{childList:true,subtree:true,characterData:true});walk($('stage'))}
/* five tabs in long words (Polish, Russian): less air first, then smaller letters, until the row fits */
function fitTabs(){const m=document.querySelector&&document.querySelector('.mtabs');if(!m||!m.querySelectorAll)return;const B=[...m.querySelectorAll('button')],set=(f,p)=>{for(const b of B){b.style.fontSize=f;b.style.padding=p}};
 set('','');if(!LD)return;for(let f=10.5;m.scrollWidth>m.clientWidth&&f>=8;f-=.25)set(f+'px','0 2px')}
function lxStart(){const l=lxPick();langUi();if(l!=='en')setLang(l);
 /* once per start, so the numbers show what is used (statsInfo.lang also goes with every start and minute) */setTimeout(()=>kitEv('lang',{lang:LANG,phone:String(navigator.language||''),picked:(()=>{try{return localStorage.getItem('molten.lng')?1:0}catch(e){return 0}})()}),4000)}
