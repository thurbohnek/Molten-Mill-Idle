// Languages: src/lang/<code>.js → one packed line in the page (the English keys once, then a list of values per language).
//   node tools-lang.mjs <file.html>          put them in (build.sh runs it)
//   node tools-lang.mjs --keys               print every English text the game can show, with where it is used (JSON)
//   node tools-lang.mjs --new pt             write src/lang/pt.js with every text and an empty translation (or add the new ones at the end)
//   node tools-lang.mjs --check [pt]         missing, unknown, placeholders, tags, numbers, letters the font lacks
import fs from 'node:fs';import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath} from 'node:url';
const DIR=path.dirname(fileURLToPath(import.meta.url)),L=path.join(DIR,'src/lang');
export const ORDER=['pt','de','es','fr','it','pl','ru','tr'];
export function load(code){let out=null;new Function('I18N',fs.readFileSync(path.join(L,code+'.js'),'utf8'))({add:(c,d)=>{out=d}});return out}
export const codes=()=>ORDER.filter(c=>fs.existsSync(path.join(L,c+'.js')));
/* the string literals of the first argument of tx(...), langTab tables and the English side of the dictionary come from the running game (tests/langkeys.js) */
const keyFile=path.join(DIR,'docs/lang-keys.json');
const keys=()=>JSON.parse(fs.readFileSync(keyFile,'utf8'));
const a=process.argv.slice(2);
const ph=s=>[...s.matchAll(/\{(\d)[^{}]*\}/g)].map(m=>m[1]);
const tags=s=>(s.match(/<\/?[a-z]+/g)||[]).sort().join(' ');
export function check(code){const d=load(code),K=keys(),E=[],W=[];
 for(const {en,by} of K){const id=by||en,v=d.texts[id];if(by&&(v==null||v===''))continue;if(v==null||v===''){E.push('missing: '+en);continue}if(v==='=')continue;
  const p=new Set(ph(en)),q=new Set(ph(v));for(const x of p)if(!q.has(x))E.push(`{${x}} is gone: ${en}`);for(const x of q)if(!p.has(x))E.push(`{${x}} does not exist: ${en}`);
  if(tags(en)!==tags(v))E.push('tags differ: '+en+' → '+v);if(/\n/.test(v))E.push('line break: '+en);
  if(/^\s|\s$/.test(en)!==/^\s|\s$/.test(v))W.push('space at the end or start: '+en);
  const digs=s=>(s.replace(/\{[^{}]*\}/g,' ').match(/\d+/g)||[]).join('');if(digs(en)!==digs(v))W.push('numbers differ: '+en+' → '+v);
  for(const m of v.matchAll(/\{\d\|([^{}]*)\}/g)){const n=m[1].split('|').length,need={one:2,one2:2,none:1,pl:3,ru:3}[d.plural||'one'];if(n<need)E.push(`${need} forms needed: ${v}`)}
  if(v.length>en.length*1.7+8&&en.length<26)W.push(`long (${en.length} → ${v.length}): ${en} → ${v}`)}
 const have=new Set(K.map(k=>k.by||k.en));for(const k in d.texts)if(!have.has(k))W.push('not a text of the game (any more): '+k);return{E,W}}
if(a[0]==='--check'){let bad=0;for(const c of a[1]?[a[1]]:codes()){const{E,W}=check(c);if(E.length)bad=1;console.log(c+': '+E.length+' errors, '+W.length+' notes');for(const e of E.slice(0,a[1]?400:8))console.log('  ERROR '+e);if(a[1])for(const w of W)console.log('  note  '+w)}process.exit(bad)}
else if(a[0]==='--new'){const c=a[1],f=path.join(L,c+'.js'),K=keys(),q=s=>"'"+s.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\u00ad/g,'\\u00ad')+"'";
 fs.mkdirSync(L,{recursive:true});const has=fs.existsSync(f)?load(c).texts:null;let out=has?fs.readFileSync(f,'utf8').replace(/\n?\}\s*\}\);?\s*$/,''):`/* ${c}. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check ${c} */\nI18N.add('${c}',{name:'',beta:true,dec:',',tho:'.',plural:'one',forms:{},texts:{`;let sec='',n=0;
 for(const k of K){const id=k.by||k.en;if(k.by||has&&has[id]!=null)continue;if(k.at!==sec){sec=k.at;out+=`\n// ---- ${sec} ----`}out+='\n'+(k.max?`/* max ${k.max} */ `:'')+q(id)+":'',"+(k.note?' // '+k.note:'');n++}
 fs.writeFileSync(f,out+'\n}});\n');console.log(f+': '+n+' texts to translate')}
else if(a[0]==='--keys')console.log(JSON.stringify(keys(),null,1));
else if(a[0]){let h=fs.readFileSync(a[0],'utf8');if(h.split('/*@LANGS*/').length!==2){console.error('tools-lang: expected one /*@LANGS*/');process.exit(1)}
 const D=codes().map(c=>[c,load(c)]),K=new Set();for(const[,d]of D)for(const k in d.texts)if(d.texts[k])K.add(k);const ks=[...K];
 for(const k of ks)if(k.includes('\n'))throw Error('line break in key '+k);
 const P=D.map(([c,d])=>{const{texts,...head}=d;return[c,head,ks.map(k=>{const v=texts[k]||'';return v===k?'=':v}).join('\n')]});
 const js=D.length?'LX_PACK('+JSON.stringify(ks.join('\n'))+','+JSON.stringify(P)+');':'';fs.writeFileSync(a[0],h.replace('/*@LANGS*/',()=>js.replace(/<\/script/gi,'<\\/script')));
 console.log('languages: '+(D.map(x=>x[0]).join(' ')||'none')+' · '+ks.length+' texts · '+Math.round(js.length/1024)+' KB')}
