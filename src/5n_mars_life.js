/* 5n_mars_life – the astronaut, settlers, robots, rover, ships, meteorites. See 5n_mars.js. (baseline, to be replaced) */
function mrMan(){const p=MR_.P,f=personFace(p),side=f==='l'||f==='r',dx=f==='l'?-1:1,back=f==='u',st=p.moving?Math.abs(Math.sin(p.walk*2)):0,bob=st*9,sw=p.moving?Math.sin(p.walk*2+.5)*5:0,x=p.x,y=p.y;
 mrSh(x,y+3,11,34+bob*1.5,.6);const Y=y-bob,w='#f3f6f9',s='#c5ced8',o='#ff8a3c';
 const leg=(ox,oy)=>{g.fillStyle=s;rr(x+ox,Y-9+oy,8,11,3.5);g.fill();g.fillStyle='#5f6a76';rr(x+ox-.7,Y-.5+oy,9.4,5,2.4);g.fill();g.fillStyle=o;g.fillRect(x+ox,Y-4+oy,8,1.6)};
 if(side){leg(-4+sw*.8*dx,0);leg(-4-sw*.8*dx,0)}else{leg(-9,sw*.5);leg(1,-sw*.5)}
 if(!back){g.fillStyle='#8d99a5';if(side)rr(x-dx*4-(dx>0?11:-1),Y-29,10,21,3.5),g.fill()}
 g.fillStyle=s;rr(x-(side?8:12),Y-26,side?16:24,21,8);g.fill();g.fillStyle=w;rr(x-(side?8:12),Y-28,side?16:24,20,8);g.fill();
 if(back){g.fillStyle='#aab5c0';rr(x-9,Y-30,18,21,4);g.fill();g.fillStyle='#dfe6ec';rr(x-8,Y-30,16,17,3.5);g.fill();g.fillStyle='#4fd8ff';g.fillRect(x-5,Y-26,10,2);g.fillStyle=o;g.fillRect(x-5,Y-20,4,4)}
 else if(!side){g.fillStyle='#3d4752';rr(x-6,Y-22,12,8,2);g.fill();g.fillStyle='#4fd8ff';g.fillRect(x-4.5,Y-20.5,4,2);g.fillStyle=o;g.fillRect(x+1.5,Y-20.5,3,2)}
 const c=p.stack.length>0,arm=(ax,ay)=>{g.fillStyle=w;circ(ax,ay,4.6);g.fill();g.fillStyle='#5f6a76';circ(ax,ay+(c?-4:4.4),3.2);g.fill()};if(side)arm(x+dx*3-(c?0:sw*.6*dx),Y-18-(c?5:0));else{arm(x-13,Y-18+(c?-4:sw*.5));arm(x+13,Y-18-(c?4:sw*.5))}
 g.fillStyle=s;circ(x,Y-35,11);g.fill();g.fillStyle=w;circ(x-.6,Y-36,10.4);g.fill();
 if(!back){const v=g.createLinearGradient(x-8,Y-42,x+8,Y-30);v.addColorStop(0,'#fff1b8');v.addColorStop(.35,'#e9a93a');v.addColorStop(1,'#5a3a14');g.fillStyle=v;g.beginPath();g.ellipse(x+(side?dx*4:0),Y-35.5,side?6:8.2,6.6,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(x-3+(side?dx*3:0),Y-38.5,2.4,1.3,-.5,0,TAU);g.fill()}
 const n=p.stack.length,sp=n>18?max(4,150/n):8;for(let i=0;i<n;i++){const it=p.stack[i],e=1+max(0,.16-it.age)*3,lx=-p.vx*.016*i*(sp/8);g.save();g.translate(x+lx,Y-52-i*sp);g.scale(e,e);mrItemDraw(it.k,0,0);g.restore()}
 if(n>=mrCap())txt('MAX',x,Y-64-n*sp,10.5,C.hazard,800,'center',3)}
function mrLife(dt){}
function mrDrawLife(E){const m=mrS();if(m.met)E.push([m.met.y,()=>{g.fillStyle='#3a2a28';circ(m.met.x,m.met.y-(m.met.t>0?m.met.t*500:0),14);g.fill()}])}
