/* 5r_ark_planet – how the planets look: ground, sky, plants/rocks, mine, furnace, press, piles. Stubs with the contract; see the brief. */
/* p = a planet (AVP entry or a made one with the same fields and p.seed), st = {b: how many of the 4 stations stand (mine, smelt, press, load), lv:{dig,smelt,press,l_ore,l_melt,l_part}, ore,melt,part: pile sizes, run:{dig,smelt,press}, done 0..1 of the order} */
function avGround(p,st){g.fillStyle=p.ground[0];g.fillRect(0,0,AVW,AVH)}
function avBuild(E,p,st){for(const k of['mine','smelt','press'])E.push([AVQ[k].y+40,()=>{g.fillStyle='#8b96a2';g.fillRect(AVQ[k].x-50,AVQ[k].y-40,100,80)}])}
/* over everything, world px (weather in the world) and screen px (haze, light) */
function avOver(p,st){}
function avScreen(p,st){}
/* one carried thing: k = 'ore' | 'melt' (a glowing ingot) | 'part' (the form) */
function avItem(q,k,p,x,y){q.fillStyle=k==='ore'?p.ore_c:k==='melt'?p.melt:p.met;q.fillRect(x-9,y-7,18,12)}
function avPlanetFree(){}/* give the pictures' memory back */
