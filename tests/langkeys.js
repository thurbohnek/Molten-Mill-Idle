// Collects every English text the game can show → docs/lang-keys.json (read by tools-lang.mjs). Run after sh build.sh when texts have changed.
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');const H=require('./harness6.js'),W=H.boot();
const out=[],seen=new Map(),add=(en,at,no)=>{if(en==null)return;en=''+en;if(!/[A-Za-zÀ-ž]{1,}/.test(en.replace(/<[^>]+>|\{\d\}/g,''))||/^(MVA|MW|DC|DRI|t|min|kWh)$/.test(en))return;let k=seen.get(en);if(!k){k={en,at};seen.set(en,k);out.push(k);k.no=new Set()}if(no&&en.length<46)k.no.add(no)};
// names on the pads first: they must break into two short lines
const S=W.S,PT=new Set();for(let e=0;e<W.ERA.length;e++){try{W.toEra(e)}catch(x){}for(const l of[0,1]){S.lv.lans=l;S.lv.sinter=l;for(const u of W.UP)try{PT.add(W.padTitle(u))}catch(x){}}}for(const h of Object.values(W.HIRE)){PT.add(W.t_(h.n));if(h.op)PT.add(W.t_(h.op))}
const inv={};for(const[k,v]of Object.entries(W.EN))(inv[v.replace(/\u00ad/g,'')]=inv[v.replace(/\u00ad/g,'')]||[]).push(k);
for(const n of PT)add(n,'names on the buy pads: two lines of about 12 letters; put \\u00ad where a long word may break',(inv[n]||[])[0]);
const Z=new Set(W.ZONES.map(z=>W.t_(z.n)));for(const n of Z)add(n,'signs of the halls, in capitals');
for(const[k,v]of Object.entries(W.EN))add(v,'the works',k);
const T=W.lxTables();
const files=fs.readFileSync(D+'/build.sh','utf8').match(/src\/\w+\.(js|html)/g).filter((f,i,a)=>a.indexOf(f)===i);
const NAME={'src/5n_mars.js':'Mars','src/5n_mars_build.js':'Mars','src/5n_mars_life.js':'Mars','src/5n_mars_world.js':'Mars','src/5r_ark.js':'the city ship and the voyage','src/5r_ark_ship.js':'the city ship and the voyage','src/5r_ark_planet.js':'the city ship and the voyage','src/6b_money.js':'2x income','src/6c_lang.js':'small windows (feedback, cloud save, updates)','src/4r_route.js':'menu: production route','src/4k_padkey.js':'menu: what the pads mean'};
/* the string literals of the first argument of tx( … ); in a?'x':'y' both */
function first(src,i){const L=[];let d=0,q=false;for(;i<src.length;i++){const c=src[i];if(c==="'"||c==='"'){let j=i+1,s='';while(src[j]!==c){if(src[j]==='\\'){s+=src[j]+src[j+1];j+=2}else s+=src[j++]}L.push([JSON.parse('"'+s.replace(/\\'/g,"'").replace(/(^|[^\\])"/g,'$1\\"').replace(/(^|[^\\])"/g,'$1\\"')+'"'),q]);i=j}else if(c==='?')q=true;else if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(!d)break;d--}else if(c===','&&!d)break}return q?L.filter(x=>x[1]).map(x=>x[0]):L.map(x=>x[0])}
for(const f of files){const src=fs.readFileSync(path.join(D,f),'utf8'),at=NAME[f]||'menus and cards';if(f.endsWith('html')){for(const m of src.matchAll(/data-xa?="([^"]+)"/g))add(m[1].replace(/&amp;/g,'&'),'menus and cards');continue}
 for(const m of src.matchAll(/(?<![\w$.])tx\(/g))for(const s of first(src,m.index+3))add(s,at)}
for(const s of T.route)add(s,'menu: production route');for(const s of T.pads)add(s,'menu: what the pads mean');for(const s of T.news)add(s,"what's new");for(const s of T.tab)add(s,'Mars, the ship and the planets: names and descriptions');
const ix=(o)=>{if(Array.isArray(o)){if(o.every(x=>typeof x==='string'||x==null)){if(o.length>=4){add(o[2],'explanations (hold a finger on a thing)');add(o[3],'explanations (hold a finger on a thing)')}else add(o[1],'explanations (hold a finger on a thing)')}else o.forEach(ix)}else if(o&&typeof o==='object')Object.values(o).forEach(ix)};ix(T.ix);
/* the English side of one text with several Norwegian sources: a note, and a line of its own for a language that needs different words */
const R=[];for(const k of out){const n=[...k.no];const r={en:k.en,at:k.at};if(n.length)r.note=n.map(x=>x.replace(/­/g,'')).filter(x=>x!==k.en).slice(0,6).join(' / ')||undefined;R.push(r);if(n.length>1&&k.en.length<30)for(const x of k.no)R.push({en:k.en,by:'@'+x+'@'+k.en,at:k.at})}
const o={};R.sort((a,b)=>0);fs.writeFileSync(D+'/docs/lang-keys.json','[\n'+R.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n');
console.log(R.filter(r=>!r.by).length+' texts · '+R.filter(r=>!r.by).reduce((a,r)=>a+r.en.length,0)+' letters · '+R.filter(r=>r.by).length+' with more than one source');process.exit(0);
