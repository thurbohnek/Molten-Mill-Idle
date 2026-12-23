/* 5r_ark_ship – how the city ship looks: the yard on Mars, the ship in orbit and on the way, the launch, the jumps, the finale. Stubs with the contract; see the brief. */
/* the ship from the side, bow to the right, centre at cx,cy, w = width of the FINISHED ship in px. o={sec 0..12 built, part 0..1 of the next, lv:{home,farm,foun,eng,shut}, forms: how many planets' forms are mounted, fly 0..1 engines} */
function avShipDraw(q,cx,cy,w,o){q.fillStyle='#8b96a2';q.fillRect(cx-w/2,cy-w*.03,w*max(.04,(o.sec+(o.part||0))/12),w*.06)}
/* what is under a point: section id or null (same frame as avShipDraw) */
function avShipHit(px,py,cx,cy,w,sec){const i=floor((px-cx+w/2)/w*12);return i>=0&&i<sec&&Math.abs(py-cy)<w*.12?AVS[i].id:null}
/* full-screen backdrop in CSS px: at = 'mars' | 'space' | planet index | 'home' */
function avSpace(q,W,H,at){q.fillStyle='#070a14';q.fillRect(0,0,W,H)}
/* the shipyard on the ground of Mars: push [y,fn] in E. o={sec,part,run} */
function avYard(E,o){E.push([AVY.y+80,()=>{g.fillStyle='#7f8b97';g.fillRect(AVY.x-90,AVY.y-60,180,120)}])}
/* full-screen scenes, t = seconds since the start. Return true when finished. from/to as avSpace's at */
function avLaunch(q,W,H,t,o){avSpace(q,W,H,'mars');avShipDraw(q,W/2+t*30,H/2,W*.8,o);return t>9}
function avJump(q,W,H,t,from,to,o){avSpace(q,W,H,'space');avShipDraw(q,W/2,H/2,W*.8,o);return t>5}
function avFinale(q,W,H,t,o){avSpace(q,W,H,'home');avShipDraw(q,W/2,H/2,W*.8,o);return t>14}
