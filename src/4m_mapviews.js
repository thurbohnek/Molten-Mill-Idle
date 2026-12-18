/* ---------- KART: several ways to look at the same flow (18.12, Ørjan: "flere måter å vise det på … også fliser som representerer verkets layout").
   The view is chosen at the top of the map and remembered (S.mapView). Every view reads the same numbers as the line drawing
   (mUtil, mStat, edgeV) and a tap on a station selects it, so the detail panel under the map works in all of them.
   - simple: one card that says what slows the works down and what to buy, then the stations as a plain list
   - tiles:  one tile per station in flow order (left to right through the works)
   - layout: the halls drawn where they really are in the works, coloured by state, with the flow between them and "you are here"
   - line:   the original schematic (product or money flow)
   - width:  the main line as a river: the thicker, the more steel goes through; where it narrows is the bottleneck
   - load:   how much of its capacity each station uses, fullest first
   The first time a view is opened, one line explains how to read it. ---------- */
const MVIEWS=[['simple','Enkel'],['tiles','Fliser'],['layout','Verket'],['line','Linje'],['width','Flytbredde'],['load','Belastning']];
const MVHINT={simple:'Prikkene viser hvordan hver stasjon har det: grønn går fint, gul venter på noe, rød bremser hele verket. Kortet øverst sier hva du bør gjøre.',
 tiles:'Én flis per stasjon, i samme rekkefølge som stålet går. Stolpen viser hvor mye av kapasiteten som brukes.',
 layout:'Hallene ligger der de står i verket. Fargen viser tilstanden, linjene viser hvor stålet går, og prikken er deg.',
 line:'Tykke linjer betyr mye flyt. Bytt mellom produkt og penger øverst.',
 width:'Elva er stålet gjennom linja: jo bredere, jo mer går gjennom. Der den blir smal, er flaskehalsen.',
 load:'Full stolpe betyr at stasjonen jobber på det den klarer. Nesten tom betyr at den står og venter på noe foran seg.'};
let MV=null;const mvView=()=>MV||(MV=MVIEWS.some(v=>v[0]===S.mapView)?S.mapView:'simple');
/* the stations that show on the map now, in the order the steel goes */
function mvNodes(){p5MapPos();const nb=nextBuild(),out=[];
 for(const id in MN){if(mHidden(id))continue;const o=MN[id];if(o.sup&&!(lv(id)>0))continue;const built=mBuilt(id),closed=mClosed(id);
  const isNext=!built&&nb&&(nb.z===id||(nb.id==='vv'&&(id==='gjv'||id==='vv')));if(!built&&!isNext&&!closed)continue;
  let u=null,st=null,outR=0;if(built&&!closed&&id!=='salg'){const v=mUtil(id);u=typeof v==='number'?v:null;st=mStat(id);for(const e of MEDG)if(e[0]===id)outR+=edgeV(e)}
  out.push({id,o,built,closed,next:!built&&!closed,u,st,bad:!!(st&&st.lv===2),amb:!!(st&&st.lv===1),outR,name:mvName(id)})}
 return out.sort((a,b)=>(a.o.sale?1e4:a.o.x)-(b.o.sale?1e4:b.o.x)||a.o.y-b.o.y)}
function mvName(id){const o=MN[id];if(id==='rj')return t_('kart§'+RJE[rjEra()].k.replace('EL-RÅJERNSOVN','EL-RÅJERN'));
 if(id==='ovn')return t_('kart§'+E_().k.replace('-KONVERTER','').replace('-LYSBUEOVN',' EAF').replace('LYSBUEOVN','EAF').replace('-OVN','').replace('INDUKSJONSOVN','INDUKSJON'));return t_(o.n)}
/* the cheapest upgrade that helps a station that holds the works back */
function mvFix(id){const zid=MZ[id]||id;let ids=[];try{ids=urgentIds(zid)||[]}catch(e){}
 const us=UP.filter(u=>ids.indexOf(u.id)>=0&&upOpen(u)&&lv(u.id)<u.max).sort((a,b)=>upCost(a)-upCost(b));return us[0]||null}
/* the melting plant decides how much steel the works makes: how much of it is used is the works' one number */
function mvMain(){const e=era();return e===8?'moe':e===9?'pls':'ovn'}
const mvCol=n=>n.closed||n.next?'#6b7079':n.bad?'#ff6b5a':n.amb?'#f5c518':'#5fd38d';
const mvPct=u=>u==null?'—':Math.round(u*100)+' %';
function mvHead(ns){const m=ns.find(n=>n.id===mvMain()),bad=ns.filter(n=>n.bad);const pc=m&&m.u!=null?Math.round(m.u*100):null;
 let h=pc==null?'':t_('Verket går på <b>{0} %</b> av det ovnen klarer',pc);
 if(bad.length)h+=(h?' · ':'')+t_('Bremses av <b class="bad">{0}</b>',bad.map(n=>n.name).join(', '));else if(pc!=null)h+=' · '+t_('ingen flaskehals');
 $('mapHead').innerHTML=h}
function mvSelect(id){MSEL=id;G.mvPick=1;renderMap()}
/* --- 1 simple --- */
function mvSimple(ns){const bad=ns.filter(n=>n.bad),amb=ns.filter(n=>n.amb),nb=nextBuild();let h='';
 if(bad.length){const n=bad[0],f=mvFix(n.id);h+='<div class="mvcard bad"><div class="mvk">'+t_('{0} bremser verket',n.name)+'</div><div class="mvt">'+(n.st&&n.st.t||'')+'</div>'
   +(f?'<div class="mvt">'+t_('Kjøp <b>{0}</b> ({1}) – det løser flaskehalsen her.',upName(f),kr(upCost(f)))+'</div>':'')+'<button class="mbtn mvgo" type="button" data-go="'+n.id+'">'+t_('Gå dit')+'</button></div>'}
 else if(amb.length){const n=amb[0];h+='<div class="mvcard amb"><div class="mvk">'+t_('Alt går, men {0} venter',n.name)+'</div><div class="mvt">'+(n.st&&n.st.t||'')+'</div></div>'}
 else h+='<div class="mvcard ok"><div class="mvk">'+t_('Alt flyter')+'</div><div class="mvt">'+(nb?t_('Spar til neste bygg: <b>{0}</b> ({1}).',t_(nb.n),kr(nb.cost)):t_('Oppgrader ovnen for å lage mer stål.'))+'</div></div>';
 h+='<ul class="mvlist">'+ns.map(n=>'<li><button type="button" class="mvrow'+(MSEL===n.id?' sel':'')+'" data-id="'+n.id+'"><i style="background:'+mvCol(n)+'"></i><span class="mvn">'+n.name+'</span><span class="mvs">'
  +(n.closed?t_('nedlagt'):n.next?t_('neste bygg'):n.o.sale?kr(rate('v:salg'),'/min'):n.bad?t_('bremser'):n.amb?t_('venter'):t_('går fint'))+'</span></button></li>').join('')+'</ul>';
 return h}
/* --- 2 tiles in flow order --- */
function mvTile(n){const c=mvCol(n),cls='mvtile'+(n.bad?' bad':n.amb?' amb':'')+(n.next||n.closed?' off':'')+(MSEL===n.id?' sel':'');
 let b='<div class="mvn">'+n.name+'</div>';
 if(n.next)b+='<div class="mvs">'+t_('neste · {0}',kr(nextBuild().cost))+'</div>';else if(n.closed)b+='<div class="mvs">'+t_('nedlagt')+'</div>';
 else if(n.o.sale)b+='<div class="mvs" style="color:var(--coin)">'+kr(rate('v:salg'),'/min')+'</div>';
 else{b+='<div class="mvbar"><i style="width:'+Math.round((n.u==null?0:n.u)*100)+'%;background:'+c+'"></i></div><div class="mvs">'+t_('{0} t/min',tf(n.outR))+' · '+mvPct(n.u)+'</div>';
  if(n.bad||n.amb)b+='<div class="mvflag" style="background:'+c+'">'+t_(n.bad?'FLASKEHALS':'VENTER')+'</div>';
  if(n.bad){const f=mvFix(n.id);if(f)b+='<div class="mvs">'+t_('Kjøp {0}',upName(f))+' · '+kr(upCost(f))+'</div>'}}
 return'<button type="button" class="'+cls+'" data-id="'+n.id+'">'+b+'</button>'}
const mvTiles=ns=>'<div class="mvgrid">'+ns.map(mvTile).join('')+'</div>';
/* --- 3 the works as it is laid out: the halls where they stand --- */
const MVZ={};for(const id in MN){const z=MZ[id]||id;if(ZN[z]&&!MVZ[z])MVZ[z]=id}MVZ.salg2='salg';MVZ.utlast='salg';
function mvLayout(ns){const FN='font-family="Rubik, system-ui, sans-serif"',byId={};for(const n of ns)byId[n.id]=n;
 const zs=ZONES.filter(z=>{try{return zoneShown(z)}catch(e){return false}});if(!zs.length)return null;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const z of zs){x0=min(x0,z.x0);y0=min(y0,z.y0);x1=max(x1,z.x1);y1=max(y1,z.y1)}x0-=40;y0-=40;x1+=40;y1+=40;
 let h='';const zc=z=>[(z.x0+z.x1)/2,(z.y0+z.y1)/2];
 for(const z of zs){const id=MVZ[z.id],n=id?byId[id]:null;let st=null;if(!n){try{st=status(z.id)}catch(e){}}
  const bad=n?n.bad:!!(st&&st.lv===2),amb=n?n.amb:!!(st&&st.lv===1),off=n?(n.next||n.closed):false,sel=id&&MSEL===id;
  const fill=bad?'#3a1614':amb?'#33290c':off?'#14161b':'#17202a',stroke=sel?'#f5c518':bad?'#ff6b5a':amb?'#f5c518':'rgba(255,255,255,.22)';
  const w=z.x1-z.x0,hh=z.y1-z.y0,fs=clamp(min(w/8,hh/4),44,90),[cx,cy]=zc(z);
  h+=`<g class="node${sel?' sel':''}"${id?` data-id="${id}" tabindex="0" role="button"`:''} aria-label="${t_(z.n)}"><rect class="nb" x="${z.x0+6}" y="${z.y0+6}" width="${w-12}" height="${hh-12}" rx="26" fill="${fill}" stroke="${stroke}" stroke-width="${sel?10:6}"${off?' stroke-dasharray="24 18"':''}/>`;
  h+=`<text x="${cx}" y="${cy-(n&&n.u!=null?fs*.25:-fs*.3)}" text-anchor="middle" fill="${off?'#7d8590':'#f4f1ea'}" font-size="${fs}" font-weight="800" ${FN}>${t_(z.n)}</text>`;
  if(n&&n.u!=null)h+=`<text x="${cx}" y="${cy+fs*1.05}" text-anchor="middle" fill="${bad?'#ff6b5a':amb?'#f5c518':'#a7adb7'}" font-size="${fs*.8}" font-weight="700" ${FN}>${bad?t_('FLASKEHALS'):amb?t_('VENTER'):mvPct(n.u)}</text>`;
  else if(n&&n.next)h+=`<text x="${cx}" y="${cy+fs*1.05}" text-anchor="middle" fill="#7d8590" font-size="${fs*.75}" ${FN}>${t_('neste bygg')}</text>`;
  h+='</g>'}
 /* the flow between the halls, as straight arrows from centre to centre */
 const zOf=id=>ZN[MZ[id]||id];let ar='';
 for(const e of MEDG){const A=zOf(e[0]),B=zOf(e[1]);if(!A||!B||A===B||!byId[e[0]]||!byId[e[1]]||!byId[e[0]].built||!byId[e[1]].built)continue;const v=edgeV(e);if(v<.005)continue;
  const[ax,ay]=zc(A),[bx,by]=e[1]==='salg'?zc(ZN.salg1):zc(B),w=10+min(40,Math.sqrt(v)*4);
  ar+=`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#000" stroke-opacity=".5" stroke-width="${w+10}" stroke-linecap="round"/><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${PCOL[e[2]]||'#7d8590'}" stroke-opacity=".75" stroke-width="${w}" stroke-linecap="round"/><line class="flow" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#fff" stroke-opacity=".7" stroke-width="${w*.3}" stroke-dasharray="6 46" stroke-linecap="round"/>`}
 /* you are here */
 const me=`<circle cx="${P.x}" cy="${P.y}" r="46" fill="#f5c518" stroke="#111" stroke-width="10"/><text x="${P.x}" y="${P.y-70}" text-anchor="middle" fill="#f5c518" font-size="52" font-weight="800" ${FN}>${t_('DEG')}</text>`;
 return{vb:`${x0} ${y0} ${x1-x0} ${y1-y0}`,svg:h+ar+me}}
/* --- 5 the main line as a river --- */
function mvWidth(ns){const FN='font-family="Rubik, system-ui, sans-serif"',ch=ns.filter(n=>n.built&&!n.closed&&!n.o.sup&&!n.o.sale&&n.id!=='h2'&&n.id!=='pel');if(!ch.length)return null;
 const sal=ns.find(n=>n.o.sale);if(sal)ch.push(sal);const top=max(1,...ch.map(n=>n.outR)),GAP=170,H=360,MID=200,W=60+ch.length*GAP;let h='';
 for(let i=0;i<ch.length-1;i++){const a=ch[i],b=ch[i+1],t=max(4,a.outR/top*H*.8),t2=max(4,(b.o.sale?a.outR:b.outR)/top*H*.8),x=60+i*GAP+44,x2=60+(i+1)*GAP-44,col=b.bad?'#ff6b5a':'#ff7a1a';
  h+=`<path d="M${x},${MID-t/2} C${x+40},${MID-t/2} ${x2-40},${MID-t2/2} ${x2},${MID-t2/2} L${x2},${MID+t2/2} C${x2-40},${MID+t2/2} ${x+40},${MID+t/2} ${x},${MID+t/2} Z" fill="${col}" fill-opacity=".55"/>`;
  h+=`<text x="${(x+x2)/2}" y="${MID+5}" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" ${FN}>${tf(a.outR)}</text>`}
 ch.forEach((n,i)=>{const x=60+i*GAP,c=mvCol(n),sel=MSEL===n.id;
  h+=`<g class="node${sel?' sel':''}" data-id="${n.id}" tabindex="0" role="button" aria-label="${n.name}"><rect class="nb" x="${x-44}" y="${MID-150}" width="88" height="300" rx="12" fill="#1b2029" fill-opacity=".85" stroke="${sel?'#f5c518':c}" stroke-width="${sel?3:2}"/>`
   +`<text x="${x}" y="${MID-120}" text-anchor="middle" fill="#f4f1ea" font-size="13" font-weight="800" ${FN}>${n.name.length>12?n.name.slice(0,11)+'…':n.name}</text>`
   +`<text x="${x}" y="${MID+136}" text-anchor="middle" fill="${c}" font-size="12" font-weight="800" ${FN}>${n.o.sale?kr(rate('v:salg'),'/min'):n.bad?t_('FLASKEHALS'):n.amb?t_('VENTER'):mvPct(n.u)}</text></g>`});
 h+=`<text x="60" y="${H+60}" fill="#7d8590" font-size="13" ${FN}>${t_('Tallene er tonn per minutt ut av hver stasjon.')}</text>`;
 return{vb:`0 0 ${W} ${H+80}`,svg:h}}
/* --- 6 load, fullest first --- */
function mvLoad(ns){const l=ns.filter(n=>n.u!=null).sort((a,b)=>(b.bad-a.bad)||(b.u-a.u));
 return'<ul class="mvlist">'+l.map(n=>{const c=mvCol(n);return'<li><button type="button" class="mvrow'+(MSEL===n.id?' sel':'')+'" data-id="'+n.id+'"><span class="mvn">'+n.name+'</span><span class="mvs" style="color:'+c+'">'+mvPct(n.u)+'</span><span class="mvbar"><i style="width:'+Math.round(n.u*100)+'%;background:'+c+'"></i></span>'
  +(n.bad||n.amb?'<span class="mvt">'+(n.st&&n.st.t||'')+'</span>':'')+'</button></li>'}).join('')+'</ul>'}
/* --- the switch: returns true when this view drew the map (the line view falls through to the original drawing) --- */
function mvRender(){const v=mvView(),ns=mvNodes();mvHead(ns);
 try{for(const b of $('mViews').querySelectorAll('.mbtn')){b.setAttribute('aria-pressed',b.dataset.v===v?'true':'false');b.setAttribute('aria-checked',b.dataset.v===v?'true':'false')}}catch(e){}
 $('mProdSeg').hidden=v!=='line';const hs=S.mapHint||{};$('mapHint').hidden=!!hs[v];if(!hs[v])$('mapHintT').textContent=t_(MVHINT[v]);
 const svgV=v==='line'||v==='layout'||v==='width';$('mapScroll').hidden=!svgV;$('mapZoomBar').hidden=!svgV;$('mapAlt').hidden=svgV;
 if(v==='line'){$('mapPanel').hidden=false;$('mapSvg').setAttribute('viewBox','0 0 1420 500');if(G.mvFit){G.mvFit=0;try{mapZoom(MZ_,null,true)}catch(e){}}return false}
 if(v==='simple'||v==='tiles'||v==='load'){const alt=$('mapAlt'),y=alt.scrollTop;alt.innerHTML=v==='simple'?mvSimple(ns):v==='tiles'?mvTiles(ns):mvLoad(ns);alt.scrollTop=y}
 else{const r=v==='layout'?mvLayout(ns):mvWidth(ns);if(r){const sv=$('mapSvg');if(sv.getAttribute('viewBox')!==r.vb){sv.setAttribute('viewBox',r.vb);G.mvFit=1}sv.innerHTML=r.svg;
  if(G.mvFit){G.mvFit=0;try{const sc=$('mapScroll');mapZoom(1,null,true);if(v==='layout'){/* start filling the height, centred on the player; pinch or − for the whole works */mapZoom(max(1,(sc.clientHeight-2)/mapBase()),null,true);const vb=r.vb.split(' ').map(Number),k=(parseFloat(sv.style.height)||sc.clientHeight)/vb[3];sc.scrollLeft=max(0,(P.x-vb[0])*k-sc.clientWidth/2);sc.scrollTop=0}else sc.scrollLeft=0}catch(e){}}}}
 $('mapSum').innerHTML='<span class="mnote">'+t_('målt · glidende snitt · per spillminutt')+'</span>';mvPanel();return true}
function mvPanel(){let wide=false;try{wide=window.innerWidth/max(1,window.innerHeight)>=4/3}catch(e){}const show=wide||mvView()==='line'||!!G.mvPick;$('mapPanel').hidden=!show;if(!show)return;renderPanel();if(!wide&&mvView()!=='line'){const mp=$('mapPanel');mp.innerHTML='<button class="mbtn mvx" type="button" id="mvX">'+t_('Skjul')+'</button>'+mp.innerHTML}}
function mvSet(v){MV=v;S.mapView=v;G.mvFit=1;G.mvPick=0;renderMap();save()}
{const bar=$('mViews');
 bar.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mbtn');if(b)mvSet(b.dataset.v)});
 $('mapHintOk').addEventListener('click',()=>{S.mapHint=S.mapHint||{};S.mapHint[mvView()]=1;$('mapHint').hidden=true;save()});
 $('mapPanel').addEventListener('click',e=>{if(e.target&&e.target.id==='mvX'){G.mvPick=0;renderMap()}});
 $('mapSvg').addEventListener('click',e=>{if(mvView()!=='line'&&e.target.closest&&e.target.closest('.node[data-id]'))G.mvPick=1},true);
 $('mapAlt').addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-go]');if(g){const z=ZN[MZ[g.dataset.go]||g.dataset.go];openMap(false);if(z)mvGoZone(z);return}
  const b=e.target.closest&&e.target.closest('[data-id]');if(b)mvSelect(b.dataset.id)})}
/* walk to a hall: its middle if a path goes there, else the nearest reachable spot along its edges */
function mvGoZone(z){const cx=(z.x0+z.x1)/2,cy=(z.y0+z.y1)/2,pts=[[cx,cy],[cx,z.y0+40],[cx,z.y1-40],[z.x0+40,cy],[z.x1-40,cy],[z.x0+40,z.y0+40],[z.x1-40,z.y1-40],[z.x0+40,z.y1-40],[z.x1-40,z.y0+40]];
 for(const q of pts)if(goTo(q[0],q[1]))return true;return false}
