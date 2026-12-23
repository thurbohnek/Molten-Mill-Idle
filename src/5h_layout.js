
/* ---------- layout tidy-up (5h; build.sh puts it right after 1i_i18n.js: mbSync() and the floor bake call it while the
   later files load, so it holds only function declarations, plain data and EN text): cleared sites, the old furnaces dismantled when the future arrives, the flow line ----------
   1. Cleared sites. A demolished plant leaves a tidy plot instead of a hole: the frame and a name plate ("CLEARED SITE") stay,
      and the plot gets a surface – gravel, lawn, a few trees and benches in the industrial eras, a solar field with a pale
      green park edge in the future eras (cyan / white). Purely visual: no solids (the trees are flat canopies seen from
      above), no bonus. Which reserve plots are cleared is kept in S.clr ({mbp0:1,…}; a plot that gets a mothballed plant
      again shows that plant); the ironworks and the plants on their own plots (DRI, ESF, MOE, plasma) are cleared when
      their mothball state is 'gone'. Saves from before this file get S.clr worked out once (clrSync).
   2. The future arrives (era 8, first time FUT() holds): the old furnaces that no later era restarts (Bessemer, open hearth,
      LD, the ironworks, the arc furnaces, the conveyor-fed furnace – everything on the reserve plots and the ironworks;
      not the plants on their own plots, and not one that mbFuture() says a later era needs) are dismantled for free.
      The scrap goes to the scrap yard exactly as demolish() gives it; anything already paid into their Demolish pads is
      paid back. Once per save (S.futClr; a New Mill or a reset starts without it). Hook: futClear() from update().
   3. The flow line. A painted path on the floor showing where the material goes in the current era: raw materials →
      furnace → ladle furnace → caster → mill → finishing → outlet (and the source plant + transfer line from era 8, the
      strip line in eras 11–14 with its link from the transfer corridor). Amber chevrons on the dark floor in eras 0–7, a
      cyan conduit with chevrons in the future eras. The static part is baked into the floor (flowBake, called from
      bakeOn before the plates); the band (y ≥ 1560, x ≥ OUTX) is drawn live from a cached Path2D (flowBand, called from
      neDrawUnder before the band's plates, like the band floor itself); the future eras get light pulses (flowPulse,
      called right after the floor, under machines, pads and labels; none with reduced motion). A key (era, builds,
      outlet) is checked once a second and the floor is baked again when the route changes.
   4. The reserve row fills in time order where it can: Bessemer at the left (mbp4), then open hearth (mbp3), LD and later
      the conveyor-fed furnace (mbp2), arc furnace (mbp0), UHP (mbp1). A plant keeps a plot it already has (saves are not
      moved); when its own plot is taken it falls back to the first free one. ---------- */
const MBPREF={bess:'mbp4',sm:'mbp3',ld:'mbp2',cs:'mbp2',eaf:'mbp0',uhp:'mbp1'};
const mbTaken=p=>MBK.some(k=>S.mb[k]&&S.mb[k].st==='mb'&&S.mb[k].p===p);
function mbPlot(k){const q=MBPREF[k];return q&&!mbTaken(q)?q:freePlot()}
/* ---- 1. cleared sites ---- */
const plotUnit=k=>k!=='rj'&&!MBU[k].own;
function clrSync(){if(S.clr&&typeof S.clr==='object'&&!Array.isArray(S.clr)){for(const k in S.clr)if(MBPLOTS.indexOf(k)<0||S.clr[k]!==1)delete S.clr[k];return}
 /* a save from before cleared sites: one plot per reserve-plot plant already demolished (its own plot when free, else the first free) */
 S.clr={};if(!S.mb)return;for(const k of MBK){if(!plotUnit(k)||mbSt(k)!=='gone')continue;const q=MBPREF[k],p=q&&!mbTaken(q)&&!S.clr[q]?q:MBPLOTS.find(p=>!mbTaken(p)&&!S.clr[p]);if(p)S.clr[p]=1}}
function clrMark(p){if(MBPLOTS.indexOf(p)<0)return;if(!S.clr||typeof S.clr!=='object')clrSync();S.clr[p]=1}
const OWNZ={dri:'dri',esf:'esf',moe:'moe',pls:'pls'};
function zoneClr(z){if(!S.mb)return false;if(z.mbp)return!!(S.clr&&S.clr[z.id])&&!mbTaken(z.id);
 if(z.rj)return rjGone();if(z.mbu&&OWNZ[z.mbu])return mbSt(z.mbu)==='gone';return false}
function clrPlate(z){return{t:t_('RYDDET TOMT')+(z.mbp?'':' · '+t_(z.id==='rjsup'||z.id==='rj'?'RÅJERNSVERK':z.n)),x:z.x0+12,y:z.y0+12,h:20,w:0,col:FUT()&&FUTOK?'#b9c6d2':'#8d96a3'}}
/* keep-out for the trees and panels of a cleared site: rails, conveyors, the flow line, the pads standing there */
function clrKO(){const L=[],P=[];const e=era();
 if(e>=8){L.push([TL.A,46],[TL.B,46])}
 if(e===7)L.push([[[ESFG.tapX-80,POS.torpA],[POS.torpX1+70,POS.torpA]],34],[[[ESFG.tapX+60,POS.torpB],[POS.torpX1,POS.torpB]],34]);
 if(e===6||e===7)L.push([P4G.gal,34],[P4G.feed,34]);
 if(e>=5&&e<8)L.push([[[20,CSG.y],[CSG.xf,CSG.y]],50]);
 if(B_('pls')&&mbSt('pls')!=='gone')L.push([[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],22]);
 for(const f of FLOW.paths)L.push([f.p,30]);
 for(const d of PADS)if(d.kind!=='up'&&vis(d))P.push([d.x,d.y,80]);for(const d of PADS)if(d.kind==='up'&&d.slot>=0)P.push([d.x,d.y,70]);
 for(const q of SW)if(q.on())P.push([q.x,q.y,60]);return{L,P}}
const segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=clamp(t,0,1);return hyp(x-a[0]-t*dx,y-a[1]-t*dy)};
function koHit(K,x,y,r){for(const[p,w]of K.L)for(let i=1;i<p.length;i++)if(segD(x,y,p[i-1],p[i])<w/2+r)return true;for(const[px,py,pr]of K.P)if(hyp(x-px,y-py)<pr+r)return true;return false}
/* the cleared site's surface (baked into the floor, in the zone pass, before rails and plates) */
function clrBake(f,z,K){const fut=FUT()&&FUTOK,w=z.x1-z.x0,h=z.y1-z.y0,r=seeded(31+ZONES.indexOf(z)*7);
 const ix0=z.x0+14,iy0=z.y0+40,ix1=z.x1-14,iy1=z.y1-14;
 if(!fut){
  /* gravel bed, a low fence, a mown lawn in the middle with a gravel path round it */
  f.fillStyle='#3b3f45';SK.rr(f,z.x0,z.y0,w,h,16);f.fill();
  for(let i=0;i<w*h/900;i++){f.fillStyle=r()<.5?'rgba(0,0,0,.14)':'rgba(255,255,255,.05)';f.fillRect(z.x0+8+r()*(w-16),z.y0+8+r()*(h-16),2,2)}
  const lx0=ix0+22,ly0=iy0+18,lx1=ix1-22,ly1=iy1-22;
  /* the lawn in cells, so a rail or conveyor that still crosses the plot keeps a gravel strip of its own */
  if(lx1-lx0>60&&ly1-ly0>60){const c=22;for(let y=ly0;y<ly1-1;y+=c)for(let x=lx0,k=0;x<lx1-1;x+=c,k++){const cw=min(c,lx1-x),ch=min(c,ly1-y);if(koHit(K,x+cw/2,y+ch/2,14))continue;
    f.fillStyle=k%2?'#384a3c':'#344538';f.fillRect(x,y,cw,ch)}}
  f.setLineDash([3,7]);f.strokeStyle='rgba(200,205,212,.45)';f.lineWidth=2.5;SK.rr(f,z.x0+3,z.y0+3,w-6,h-6,15);f.stroke();f.setLineDash([]);
  f.strokeStyle='rgba(244,241,234,.22)';f.lineWidth=2;SK.rr(f,z.x0+1,z.y0+1,w-2,h-2,16);f.stroke()}
 else{
  /* future: pale lawn edge, a field of solar panels in rows, a white wall */
  f.fillStyle='rgba(196,226,206,.55)';SK.rr(f,z.x0,z.y0,w,h,16);f.fill();
  f.fillStyle='rgba(255,255,255,.55)';SK.rr(f,ix0+10,iy0+8,ix1-ix0-20,iy1-iy0-18,10);f.fill();
  /* panels in blocks of four with lawn lanes between them */
  const pw=40,ph=20,gx=5,gy=24,bw=4*pw+3*gx,lane=36,nb=max(1,floor((ix1-ix0-44+lane)/(bw+lane))),ox=ix0+(ix1-ix0-(nb*bw+(nb-1)*lane))/2;
  for(let y=iy0+26;y+ph<iy1-22;y+=ph+gy)for(let b=0;b<nb;b++)for(let c=0;c<4;c++){const x=ox+b*(bw+lane)+c*(pw+gx);if(koHit(K,x+pw/2,y+ph/2,pw/2+4))continue;
   f.fillStyle='rgba(60,80,100,.14)';f.fillRect(x+2,y+3,pw,ph);f.fillStyle='#3a78a8';f.fillRect(x,y,pw,ph);f.fillStyle='rgba(160,220,250,.4)';f.fillRect(x,y,pw,ph*.4);
   f.strokeStyle='rgba(180,225,245,.55)';f.lineWidth=.8;f.beginPath();for(let k=1;k<4;k++){f.moveTo(x+k*pw/4,y);f.lineTo(x+k*pw/4,y+ph)}f.moveTo(x,y+ph/2);f.lineTo(x+pw,y+ph/2);f.stroke();
   f.strokeStyle=FPAL.w;f.lineWidth=1.6;f.strokeRect(x,y,pw,ph)}
  f.strokeStyle='rgba(120,138,156,.5)';f.lineWidth=5;SK.rr(f,z.x0+2,z.y0+2,w-4,h-4,15);f.stroke();f.strokeStyle=FPAL.w;f.lineWidth=3.4;SK.rr(f,z.x0+2,z.y0+2,w-4,h-4,15);f.stroke();
  f.strokeStyle='rgba(60,205,240,.55)';f.lineWidth=1.4;SK.rr(f,z.x0+8,z.y0+8,w-16,h-16,11);f.stroke()}
 /* trees (flat canopies) along the edge and a few benches, never on a rail, a pad or the flow line */
 const tree=(x,y,s)=>{if(koHit(K,x,y,s+4))return;f.fillStyle=fut?'rgba(60,90,80,.16)':'rgba(0,0,0,.28)';SK.circ(f,x+4,y+5,s);f.fill();
  f.fillStyle=fut?'#8fd3a6':'#3d5a3c';SK.circ(f,x,y,s);f.fill();f.fillStyle=fut?'#b8e8c6':'#4b6b47';SK.circ(f,x-s*.25,y-s*.25,s*.6);f.fill();if(fut){f.strokeStyle='rgba(255,255,255,.8)';f.lineWidth=1;SK.circ(f,x,y,s);f.stroke()}};
 const step=150;for(let x=ix0+20;x<=ix1-20;x+=step){tree(x,iy0+4,9+r()*4);tree(x+step/2,iy1-8,9+r()*4)}
 for(let y=iy0+60;y<=iy1-60;y+=step){tree(ix0+4,y,9+r()*4);tree(ix1-4,y+step/2,9+r()*4)}
 const bench=(x,y)=>{if(koHit(K,x,y,26))return;f.fillStyle=fut?'rgba(60,90,110,.15)':'rgba(0,0,0,.3)';f.fillRect(x-20,y-3,44,12);f.fillStyle=fut?FPAL.w:'#7a5a3c';f.fillRect(x-22,y-6,44,10);f.fillStyle=fut?'rgba(60,205,240,.8)':'#5a4230';f.fillRect(x-22,y-6,44,2.5)};
 if(fut)return;/* (the solar field has no benches) */
 if(w>300&&h>300){bench(z.x0+w*.3,z.y0+h*.55);bench(z.x0+w*.7,z.y0+h*.55)}else bench(z.x0+w/2,z.y0+h*.6)}
/* ---- 2. the old furnaces go when the future arrives ---- */
function futClear(){if(S.futClr||!FUT())return 0;S.futClr=1;let n=0,sc=0,back=0;
 for(const u of MBK){if(!plotUnit(u)&&u!=='rj')continue;if(!mbOn(u)||mbFuture(u))continue;const p=S.mb[u].p;
  const pk='mb:'+u;if(S.paid[pk]>0){back+=S.paid[pk];S.paid[pk]=0}
  S.mb[u]={st:'gone'};MBC[u]=null;if(p)clrMark(p);S.yard.y0=yardT(SRCm.y0)+MBU[u].scrap;sc+=MBU[u].scrap;n++}
 if(back>0)S.money+=back;
 if(n){rebuildSolids();bakeFloor();layKey='';layoutPads();collide(P);for(const h of helpers)collide(h);
  toast(t_('De gamle ovnene er demontert – tomtene er ryddet · +{0} t skrap',sc),true);if(back>0)toast(t_('Innbetalt til riving tilbake · +{0}',kr(back)));save()}
 return n}
/* ---- 3. the flow line ---- */
const FLOW={key:'',paths:[],chk:0,band:null,pl:[]};
function flowPaths(){const e=era(),o=[],A=(p,m)=>o.push({p,m:m?1:0}),Fp=[POS.F.x,POS.F.y];
 /* upstream: where the furnace's charge comes from */
 if(e<=2){A([[POS.ore.x,POS.ore.y],[POS.skip.x,POS.skip.y],[POS.rjF.x,POS.rjF.y]],0);A([[POS.rjF.x,POS.rjF.y],[POS.rjF.x,POS.torpA],[668,POS.torpA],Fp],1);A([[POS.y0.x,POS.y0.y],[POS.drop.x,POS.drop.y],[POS.F.x-120,POS.F.y]],0)}
 else if(e<=4){A([[POS.y0.x,POS.y0.y],[POS.drop.x,POS.drop.y],Fp],1);if(lv('yard2'))A([[POS.y1.x,POS.y1.y],[POS.drop.x,POS.drop.y]],0)}
 else if(e<=6){A([[CSG.x0,CSG.y],Fp],1);if(e===6)A([[P4G.pile.x,P4G.pile.y],[P4G.shaft.x,P4G.shaft.y],[P4G.bin.x,P4G.bin.y]].concat(P4G.gal),0)}
 else if(e===7){A([[P4G.pile.x,P4G.pile.y],[P4G.shaft.x,P4G.shaft.y],[P4G.bin.x,P4G.bin.y]],0);A([[P4G.bin.x,P4G.bin.y],[-1040,648],[-1166,648],[-1166,ESFG.cy],[ESFG.tapX,ESFG.cy],[ESFG.tapX,POS.torpA],[668,POS.torpA],Fp],1)}
 else{const a=P5G.A,m=P5G.moe,q=P5G.pls,w=P5G.ew;
  if(e===8)A([[m.hx0+20,(m.hy0+m.hy1)/2],[m.hx1,(m.hy0+m.hy1)/2],[m.hx1,m.fill],[a,m.fill]],1);
  else if(e===9)A([[q.silo.x,q.silo.y],[q.R.x,q.R.y],[q.R.x,q.fill],[a,q.fill]],1);
  else A([[w.leach.x,w.leach.y],[w.leach.x,2148],[w.hx1,2148],[w.hx1,w.fill],[a,w.fill]],1);
  A(TL.A.concat([Fp]),1);
  /* the strip line: plates from the tank house across the transfer corridor into the band, cast, rolled, coiled, out on the track */
  if(e>=11)try{const L=NEG.L,y=L.y,ye=NEG.edge-30;A([[w.hx1,y],[L.mag0,y],[L.chute,y],[L.chute,ye],[B_('mag')?NEG.hall.x0:QX-30,ye]],1)}catch(x){FLOW.late=1}/* (a bake while 5g is still loading: done again from flowPulse) */}
 /* downstream: furnace → (ladle furnace) → caster → (mill) → outlet */
 const d=[Fp,[POS.tap.x,POS.tap.y]];if(B_('lf'))d.push([POS.lf.x,POS.lf.y]);
 if(B_('strang')){d.push([1308,POS.lf.y],[1308,POS.strang.y],[POS.strang.x,POS.strang.y]);
  if(B_('vv')){d.push([1788,POS.strang.y],[1788,POS.gjv.y],[POS.gjv.x,POS.gjv.y],[POS.vv.x,POS.vv.y],[POS.kb.x,POS.kb.y]);if(B_('tc'))d.push([POS.tc.x,POS.tc.y]);d.push([3148,POS.tc.y]);
   const out=feedTo();if(out==='mag')d.push([3148,2032/* NEG.hall.y0 */]);else if(out==='kai')d.push([3528,POS.tc.y],[3528,POS.kai.y],[POS.kai.x-60,POS.kai.y]);else if(out==='tog')d.push([3528,POS.tc.y],[3528,POS.tog.y],[POS.tog.x-60,POS.tog.y])}
  else d.push([1788,POS.strang.y],[POS.truck1.x,POS.truck1.y])}
 else d.push([1308,POS.lf.y],[1308,POS.pit.y],[POS.pit.x,POS.pit.y]);
 A(d,1);return o}
function flowKey(){return era()+':'+S.ph+':'+feedTo()+':'+lv('yard2')+':'+(FUT()&&FUTOK?1:0)}
function flowSync(){const k=flowKey();if(k===FLOW.key)return false;FLOW.late=0;FLOW.paths=flowPaths();FLOW.key=FLOW.late?'':k;
 for(const f of FLOW.paths){let L=0;f.c=[0];for(let i=1;i<f.p.length;i++){L+=hyp(f.p[i][0]-f.p[i-1][0],f.p[i][1]-f.p[i-1][1]);f.c.push(L)}f.L=L}
 FLOW.band=null;return true}
/* chevrons along a path into a Path2D-like target (canvas context or Path2D) */
function flowChev(t,f,sp,s){for(let d=sp/2;d<f.L-8;d+=sp){const q=flowAt(f,d);if(!q)continue;const c=Math.cos(q.a),n=Math.sin(q.a);
 t.moveTo(q.x-c*s-n*s,q.y-n*s+c*s);t.lineTo(q.x,q.y);t.lineTo(q.x-c*s+n*s,q.y-n*s-c*s)}}
function flowAt(f,d){const c=f.c;for(let i=1;i<c.length;i++){if(d<=c[i]){const a=f.p[i-1],b=f.p[i],l=c[i]-c[i-1]||1,k=(d-c[i-1])/l;return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,a:Math.atan2(b[1]-a[1],b[0]-a[0])}}}return null}
function flowStroke(g,clip){const fut=FUT()&&FUTOK;g.save();if(clip){g.beginPath();g.rect(clip[0],clip[1],clip[2]-clip[0],clip[3]-clip[1]);g.clip()}
 g.lineCap='round';g.lineJoin='round';
 for(const f of FLOW.paths){const w=f.m?1:.7;g.beginPath();f.p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));
  if(fut){g.strokeStyle='rgba(60,205,240,.16)';g.lineWidth=22*w;g.stroke();g.strokeStyle='rgba(21,151,192,.55)';g.lineWidth=3*w;g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.1;g.stroke()}
  else{g.strokeStyle='rgba(245,197,24,.09)';g.lineWidth=24*w;g.stroke();g.setLineDash([2,10]);g.strokeStyle='rgba(245,197,24,.3)';g.lineWidth=2;g.stroke();g.setLineDash([])}
  g.beginPath();flowChev(g,f,f.m?46:56,f.m?8:6);g.strokeStyle=fut?'rgba(21,151,192,.85)':'rgba(245,197,24,.8)';g.lineWidth=f.m?3.4:2.4;g.stroke()}
 g.restore()}
/* baked part (main floor and the plot column): called from bakeOn after the zone pass, before rails and the name plates */
function flowBake(f){flowSync();flowStroke(f)}
/* the band (drawn live like the band floor itself): clipped to the band so nothing is drawn twice */
function flowBand(g){if(!FLOW.paths.length||!bandOn())return;if(!inView((OUTX+QX)/2,(WHM+WHMAX)/2,2600))return;flowStroke(g,[OUTX,WHM,QX,WHMAX])}
/* light pulses along the conduit (future eras only; skipped under the name plates so no text is covered) */
let FLPLT=null,FLPK='';
function flowPulse(){FLOW.chk-=1/60;if(FLOW.chk<=0){FLOW.chk=1;if(flowKey()!==FLOW.key){FLOW.key='';bakeFloor()}}
 if(!(FUT()&&FUTOK)||RM||END.on)return;const g=ctx;
 const pk=FLOW.key+':'+(S.clr?Object.keys(S.clr).join(''):'');if(pk!==FLPK){FLPK=pk;FLPLT=[];for(const z of ZONES)if(zoneShown(z)){const p=zonePlate0(z);FLPLT.push([p.x-8,p.y-8,p.x+plateW(p)+8,p.y+p.h+8])}}
 const Q=[];
 for(const f of FLOW.paths){if(!f.m)continue;const sp=240,v=110,n=Math.ceil(f.L/sp);for(let i=0;i<n;i++){const d=((T*v)+i*sp)%(n*sp);if(d>f.L)continue;const q=flowAt(f,d);if(!q||!inView(q.x,q.y,20))continue;
  let hid=false;for(const r of FLPLT)if(q.x>r[0]&&q.x<r[2]&&q.y>r[1]&&q.y<r[3]){hid=true;break}if(hid)continue;
  Q.push(q)}}
 if(Q.length)gbLate(Q.map(q=>[q.x-10,q.y-10,q.x+10,q.y+10]),()=>{g.save();g.globalCompositeOperation='lighter';for(const q of Q){g.fillStyle='rgba(79,216,255,.28)';SK.circ(g,q.x,q.y,9);g.fill();g.fillStyle='rgba(220,250,255,.85)';SK.circ(g,q.x,q.y,3.2);g.fill()}g.restore()})}
Object.assign(EN,{'RYDDET TOMT':'CLEARED SITE','Ryddet tomt':'Cleared site',
 'Her sto et gammelt anlegg. Det er revet og tomta er ryddet – gress, trær og benker i stålverkets tid, et solcellefelt i framtida. Ingenting går her nå.':'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.',
 'De gamle ovnene er demontert – tomtene er ryddet · +{0} t skrap':'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap',
 'Innbetalt til riving tilbake · +{0}':'Paid back for demolition · +{0}'});
