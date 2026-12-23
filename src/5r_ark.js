/* 5r_ark – the last chapter: the city ship and the voyage (23.12, Ørjan). Core: data, state, economy, idle, views, HUD, buying. See VOYAGE_BRIEF (not in the repo). */
/* the ship is built in 12 sections, in this order (0 = nothing yet). It is as big as a city: millions live on board */
const AVS=[{id:'keel',n:'Keel',d:'The backbone, forty kilometres long.'},{id:'dock',n:'Assembly dock',d:'Shuttles and cranes that build the rest.'},{id:'reac',n:'Star reactor',d:'A small sun for heat and light.'},{id:'tank',n:'Fuel tanks',d:'Hydrogen for centuries.'},
 {id:'ring1',n:'First city ring',d:'It spins, so people can walk. Room for a million.'},{id:'farm',n:'Farm ring',d:'Fields, orchards and fish ponds under glass.'},{id:'foun',n:'Foundry deck',d:'Melts whatever the voyage finds.'},{id:'ring2',n:'Second city ring',d:'Streets, schools, parks and a lake.'},
 {id:'shut',n:'Shuttle bay',d:'Carries people and metal between ship and planet.'},{id:'dome',n:'Great dome',d:'A forest and a sky of its own.'},{id:'shld',n:'Bow shield',d:'Stops dust at a tenth of the speed of light.'},{id:'eng',n:'Main engines',d:'Seven bells, each as wide as a town.'}];
/* the planets. ore = what is dug, el = what comes out of the furnace, form = what is shaped from it and mounted on the ship */
const AVP=[{id:'grey',n:'Ilmen',ore:'Titanium sand',el:'Titanium',form:'Hull plates',d:'Grey dunes under two moons.',ground:['#8d9099','#6f737d','#b3b6be'],sky:['#1b1f2c','#5a6274'],ore_c:'#5d6470',melt:'#fff0c8',met:'#c9d2dc'},
 {id:'copper',n:'Verdi',ore:'Green copper ore',el:'Copper',form:'Cooling coils',d:'Green cliffs and warm rain.',ground:['#4f8f7c','#356b5d','#7fc0a8'],sky:['#12302c','#6fb7a0'],ore_c:'#2fae8a',melt:'#ffb35c',met:'#e08a4e'},
 {id:'ice',n:'Glacia',ore:'Lithium ice',el:'Lithium',form:'Power cells',d:'An ocean under a roof of ice.',ground:['#cfe6f2','#9cc3da','#f3fbff'],sky:['#0e2038','#8fc4e6'],ore_c:'#f2a6d8',melt:'#ff8fb8',met:'#eef2f6'},
 {id:'lava',n:'Vulcan',ore:'Tungsten rock',el:'Tungsten',form:'Engine bells',d:'Rivers of lava. Only tungsten stays solid here.',ground:['#3a2b2c','#241a1c','#5a4040'],sky:['#1c0b0b','#a8452a'],ore_c:'#7c86a8',melt:'#fffbe8',met:'#8e98a8'},
 {id:'glass',n:'Prisma',ore:'Crystal sand',el:'Star glass',form:'Star windows',d:'Crystal forests that sing in the wind.',ground:['#8c7bc4','#6652a0','#c3b3f0'],sky:['#1d1440','#c58fe0'],ore_c:'#9ff0ff',melt:'#c8fff4',met:'#d8f6ff'},
 {id:'gold',n:'Aurum',ore:'Gold gravel',el:'Gold',form:'Sun sails',d:'A small world that glitters in the light of three suns.',ground:['#c79a4a','#9a7230','#ecc97a'],sky:['#3a2408','#ffcf6e'],ore_c:'#ffd84a',melt:'#ffe27a',met:'#ffcf3f'}];
/* the end of the story: the new home */
const AVHOME={id:'home',n:'New home',d:'Blue seas, green land, and nobody there yet.'};
/* where things stand on a planet (world AVW × AVH), the same on all of them; the look differs */
const AVW=1900,AVH=1600,AVSKY=230;
const AVQ={land:{x:420,y:1180,r:64},up:{x:420,y:1370},mine:{x:1520,y:620},ore:{x:1260,y:760},hop:{x:1090,y:860},smelt:{x:950,y:800,r:84},melt:{x:820,y:900},press:{x:700,y:800,r:70},part:{x:620,y:960},load:{x:500,y:1060}};
/* the shipyard on Mars (needs free ground there: keep the city, rivers, lakes and trees out of r) */
const AVY={x:2650,y:2010,r:210};
