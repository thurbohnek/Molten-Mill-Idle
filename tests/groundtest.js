/* the ground as one picture and the small smoke canvas (5_draw: GB, SM) show the same as drawing layer by layer:
   node tests/groundtest.js [eras] – same moment drawn both ways, in many situations; also: the cache is used, and the dirt baking comes to rest */
const {chromium}=require('playwright'),path=require('path');
const SHIM=()=>{let vt=0,sd=1;const rn=performance.now.bind(performance),Q=[];let raf=[],id=1;const D0=1766000000000;window.__rn=rn;
 performance.now=()=>vt;Date.now=()=>D0+Math.round(vt);Math.random=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};window.__seed=v=>{sd=v};
 window.requestAnimationFrame=f=>{raf.push([++id,f]);return id};window.cancelAnimationFrame=i=>{raf=raf.filter(a=>a[0]!==i)};
 window.setTimeout=(f,ms,...a)=>{Q.push({id:++id,t:vt+(+ms||0),f,a});return id};window.setInterval=(f,ms,...a)=>{Q.push({id:++id,t:vt+(+ms||1),f,a,ev:+ms||1});return id};
 window.clearTimeout=window.clearInterval=i=>{const k=Q.findIndex(q=>q.id===i);if(k>=0)Q.splice(k,1)};
 window.__step=(n,ms)=>{ms=ms||1000/60;for(let i=0;i<n;i++){vt+=ms;if(window.__pan)window.__smelt.cam.x+=1.3*Math.sin(vt/900);for(let g=0;g<500;g++){let b=null;for(const q of Q)if(q.t<=vt&&(!b||q.t<b.t))b=q;if(!b)break;if(b.ev)b.t+=b.ev;else Q.splice(Q.indexOf(b),1);try{typeof b.f==='function'&&b.f(...b.a)}catch(e){console.error(e)}}
  const r=raf;raf=[];for(const a of r)a[1](vt)}}};
const SETUP=e=>{const W=window.__smelt,S=W.S;S.moved=true;S.infoHint=1;S.introSeen=2;S.wn='x';if(W.G.mode==='intro')W.endIntro();S.rtSeen=new Proxy({},{get:()=>1,ownKeys:()=>[]});
 const mars=e==='m';if(mars&&!W.mrOpen)return false;W.toEra(mars?14:+e);S.money=1e30;S.endSeen=1;
 for(let i=0;i<3;i++){S.money=1e30;W.devMax()}W.G.modal&&W.closeModal();
 if(!mars){for(let i=0;i<30*90;i++){if(i%30===0){S.money=1e6;S.dust=S.dust}W.update(1/30)}W.G.modal&&W.closeModal()}
 else{for(let i=0;i<9&&!W.mrOpen();i++){S.money=1e30;W.devBuild();W.G.modal&&W.closeModal()}W.mrTravel(true);__step(400);const m=W.mrS();m.b=11;m.bank=5e4;m.rare=20;m.lv={mine:12,furn:14,pow:10,dome:12,drill:5,wat:6,green:8,gas:6,ln_ore:2,ln_fe:5,ln_ice:3};m.pop=240;m.ex={cliff:1};W.MR_.P.x=1250;W.MR_.P.y=1330}
 S.money=1e6;return true};
const PAIR=()=>{const W=window.__smelt,G1=window.__ground,S1=window.__smoke,c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0],x=c.getContext('2d'),
 shot=(g,s)=>{G1.off=g;S1.off=s;for(let i=0;i<3;i++){__seed(77);W.draw()}return x.getImageData(0,0,c.width,c.height).data},cmp=(A,B)=>{let m=0,n=0,s=0;for(let i=0;i<A.length;i++){const d=Math.abs(A[i]-B[i]);if(d>m)m=d;if(d>12)n++;s+=d}return[m,n,+(s/A.length).toFixed(3)]};
 const a=shot(1,1),h=G1.hit,b=shot(0,1),hit=G1.hit-h,d=shot(0,0);G1.off=S1.off=0;return{ground:cmp(a,b),hit,smoke:cmp(b,d)}};
(async()=>{const b=await chromium.launch();let bad=0;for(const e of(process.argv[2]||'0,3,5,8,12').split(',')){const p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:1.5}),er=[];p.on('pageerror',x=>er.push(x.message));p.on('console',m=>m.type()==='error'&&!/vibrate|ERR_|net::/.test(m.text())&&er.push(m.text().slice(0,200)));
 await p.addInitScript(SHIM);await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(400);await p.evaluate(()=>__step(30));await p.evaluate(SETUP,e);
 const T=[['still',()=>{const W=window.__smelt;W.G.free=true;W.setUZ(1);W.cam.x=W.F.x;W.cam.y=W.F.y+60},120],['works on',()=>{},90],['sweeper',()=>{const W=window.__smelt;W.startSweep([W.ZN.ovn||W.ZONES[0]]);__step(150);W.cam.x=W.SWEEP.x;W.cam.y=W.SWEEP.y},20],['caster',()=>{const W=window.__smelt;W.cam.x=1560;W.cam.y=960},90],['mills',()=>{const W=window.__smelt;W.cam.x=2900;W.cam.y=640},60],['corner',()=>{const W=window.__smelt;W.cam.x=-800;W.cam.y=-40},40],['quay',()=>{const W=window.__smelt;W.cam.x=4200;W.cam.y=1100},40],['bottom',()=>{const W=window.__smelt;W.cam.x=900;W.cam.y=1500},40],['zoomed out',()=>{const W=window.__smelt;W.setUZ(.45);W.cam.x=1000;W.cam.y=600},60],['close up',()=>{const W=window.__smelt;W.setUZ(2.4);W.cam.x=W.F.x+40;W.cam.y=W.F.y+90},60],['smaller canvas',()=>{const W=window.__smelt;W.setUZ(1);W.qSet(2,0)},40],['back',()=>{window.__smelt.qSet(0,0)},40]];
 for(const[n,f,k]of T){await p.evaluate(f);await p.evaluate(k=>__step(k),k);const r=await p.evaluate(PAIR),ok=r.ground[1]<40&&r.ground[2]<.05&&r.smoke[1]<60&&r.smoke[2]<1;if(!ok)bad++;console.log(ok?'ok  ':'FAIL','era',e,n,JSON.stringify(r))}
 const q=await p.evaluate(()=>{const W=window.__smelt;W.cam.x=W.F.x;W.cam.y=W.F.y+60;__step(900);__dirtFloor.reset();const h=__ground.hit,m=__ground.miss;__step(300);return{hit:__ground.hit-h,miss:__ground.miss-m,bakes:__dirtFloor.perf().bakes}});const ok=q.bakes<20&&q.hit>90&&q.miss<q.hit/8;if(!ok)bad++;console.log(ok?'ok  ':'FAIL','era',e,'at rest, 300 frames',JSON.stringify(q));if(er.length){bad++;console.log('ERR',er.slice(0,4))}await p.close()}
 await b.close();console.log(bad?bad+' FAILED':'ALL OK');process.exit(bad?1:0)})();
