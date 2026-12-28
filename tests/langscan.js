// Every text the game shows, collected from a real browser while the game is driven through its states.
//   node tests/langscan.js [file] [lang|zz|en] [out.json] [part: earth|menu|mars|ark|all]
// zz = pseudo language: prints the letters shown outside ⟦⟧, which are the texts that never go through the dictionary.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const FILE=path.resolve(process.argv[2]||path.join(__dirname,'../index.html')),LG=process.argv[3]||'zz',OUT=process.argv[4],PART=process.argv[5]||'all';
(async()=>{const b=await chromium.launch();const seen=new Map(),errs=[];
const page=async(e,setup)=>{const p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',x=>errs.push(e+': '+x.message));
 await p.addInitScript(()=>{const S=window.__txt=new Set(),P=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText']){const f=P[k];P[k]=function(t){S.add(''+t);return f.apply(this,arguments)}}
  window.__dom=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const q=n.parentElement;if(!q||/^(SCRIPT|STYLE|OPTION)$/.test(q.tagName))continue;const t=n.nodeValue.trim();if(t)S.add(t)}for(const x of document.querySelectorAll('[aria-label],[placeholder],[title]'))for(const a of['aria-label','placeholder','title']){const v=x.getAttribute(a);if(v)S.add(v)}}});
 await p.goto('file://'+FILE);await p.waitForTimeout(1500);
 await p.evaluate(LG=>{const W=window.__smelt;W.endIntro();if(LG==='zz')W.lxPseudo();else if(LG!=='en')W.setLang(LG);window.__txt.clear()},LG);
 const r=await p.evaluate(setup.fn,setup.arg);await p.waitForTimeout(400);const t=await p.evaluate(()=>{window.__dom();return[...window.__txt]});for(const x of t)if(!seen.has(x))seen.set(x,e);if(r)console.log(e,r);await p.close()};
const earth=async e=>{const W=window.__smelt,S=W.S,Z=ms=>new Promise(r=>setTimeout(r,ms)),dom=()=>window.__dom();W.toEra(e);S.moved=true;S.rtSeen=new Proxy({},{get:()=>1,ownKeys:()=>[]});if(W.G.modal)W.closeModal();dom();let err='';
 const look=()=>{for(const z of W.ZONES){W.G.free=true;W.cam.x=(z.x0+z.x1)/2;W.cam.y=(z.y0+z.y1)/2;for(const u of[1,.6]){W.setUZ(u);try{W.drawNow?W.drawNow():W.draw()}catch(x){err=x.message}}}};
 look();W.devMax();look();for(let i=0;i<30*40;i++){S.chg=W.chgCap();W.update(1/30);if(i%60===0){W.hud();dom()}}look();
 W.layoutPads();const hs=[];for(const d of W.PADS)hs.push({type:'pad',d});for(const s of W.SW)hs.push({type:'sw',s});for(const z of W.TG)hs.push({type:z.id==='drop'?'drop':'ring',o:z});for(const s of W.SRC)hs.push({type:s.pile?'pile':'src',o:s});
 hs.push({type:'tap'},{type:'furnace'},{type:'rjf'},{type:'lcar'},{type:'carry'},{type:'marsring'});for(const z of W.ZONES)hs.push({type:'zone',z});for(const c of W.CRANES)hs.push({type:'crane',c});
 for(const L of W.LADLES)for(const st of['park','filling','await','carried','lf','pit','tur','cast','car'])hs.push({type:'ladle',L:Object.assign({},L,{state:st,steel:5,q:1.1})});for(const t of W.TORPS)hs.push({type:'torp',t});
 for(const k of['p3','p4','p5','ne'])for(const id of Object.keys(W.IX[k]||{}))hs.push({type:k,id});for(const id of Object.keys(W.IX.misc))hs.push({type:'misc',id});
 W.P.stack=[{k:'scrap',t:1},{k:'ore',t:1}];for(const h of hs){try{const r=W.infoFor(h);if(r)for(const k of['t','d','n'])if(r[k])r[k].split(/<[^>]+>/).forEach(x=>x.trim()&&window.__txt.add(x.trim()))}catch(x){}}
 W.P.stack=[];try{W.openMap(true);for(const m of['prod','money']){W.mapMode(m);for(const id in W.MN){W.mapSel(id);W.renderMap();dom()}}W.openMap(false)}catch(x){err+=' map '+x.message}return err};
const menu=async()=>{const W=window.__smelt,S=W.S,Z=ms=>new Promise(r=>setTimeout(r,ms)),dom=()=>window.__dom();W.toEra(8);if(W.G.modal)W.closeModal();const err=[];const T=(n,f)=>{try{f();dom()}catch(e){err.push(n+': '+e.message)}};
 T('start',()=>W.showStart());T('c',()=>W.closeModal());T('menu',()=>W.openMenu(true));for(const t of document.querySelectorAll('.mtabs button')){T('tab',()=>t.click());await Z(60);dom()}for(const id of['mReset','mResetNo'])T(id,()=>document.getElementById(id).click());T('m0',()=>W.openMenu(false));
 T('map',()=>W.openMap(true));for(const x of document.querySelectorAll('#mapov button')){if(x.id==='mapClose')continue;T('mapb',()=>x.click())}T('map0',()=>W.openMap(false));T('pres',()=>{S.life=1e15;W.openPresModal()});T('c2',()=>W.closeModal());T('boost',()=>W.showBoostCard());
 for(let e=0;e<15;e++){T('era'+e,()=>{W.toEra(e);W.eraCard()})}return err.join(' | ')};
const run=async(n,fn,arg)=>page(n,{fn,arg});
if(PART==='all'||PART==='earth')for(let e=0;e<15;e++)await run('era'+e,earth,e);
if(PART==='all'||PART==='menu')await run('menu',menu);
const T=[...seen];if(OUT)fs.writeFileSync(OUT,JSON.stringify(T.sort((a,b)=>a[0]<b[0]?-1:1).map(x=>x[0]),null,0));
if(LG==='zz'){const out=T.map(([t,e])=>{let d=0,o='';for(const c of t){if(c==='⟦')d++;else if(c==='⟧')d=Math.max(0,d-1);else if(!d)o+=c}return[o.trim(),t,e]}).filter(x=>/[A-Za-zÆØÅæøå]{3,}/.test(x[0]));const u=new Map();for(const[o,t,e]of out){const k=o.replace(/[\d.,]+/g,'#');if(!u.has(k))u.set(k,[t,e])}console.log('outside the dictionary: '+u.size);for(const[k,[t,e]]of u)console.log('  '+e+'\t'+t.slice(0,150))}
console.log(T.length+' texts · page errors: '+errs.length+' '+errs.slice(0,3).join(' | '));await b.close()})()
