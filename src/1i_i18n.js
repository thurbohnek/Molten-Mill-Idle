
/* ---------- i18n: the game shows English only; the Norwegian source texts are the dictionary keys ----------
   Game data and code keep the Norwegian text; t_(key,…args) returns the English text for it.
   {0},{1}… in a key are filled with the args. "ctx§text" keys disambiguate words that translate differently
   (Norwegian shows the part after §). Keys that are missing in English are collected in I18N_MISS (tests check it). */
const I18N_MISS=new Set();
function t_(s,...a){return thy(s,...a,SHY)}
/* the same, but keeps the soft hyphens a language may have in long words (names on the pads, which break there) */
const SHY={};
function thy(s,...a){const cut=a[a.length-1]===SHY;if(cut)a.pop();let o=s==null?'':''+s;
 if(!NO_()){const e=EN[o];if(e!=null){if(LD){const v=LD.k[o]!=null?LD.k[o]:LD.t[e];if(v!=null)o=cut?v.replace(/\u00AD/g,''):v;else{lxMiss(e);o=e}}else o=e}
  else{if(/[A-Za-zÆØÅæøå]/.test(o))I18N_MISS.add(o);const i=o.indexOf('§');if(i>=0)o=o.slice(i+1)}}
 else{const i=o.indexOf('§');if(i>=0)o=o.slice(i+1)}
 return a.length?lxFill(o,a):o}
/* ---------- other languages (28.12.2026: a Brazilian player asked for Portuguese) ----------
   tx(english,…args) is t_() for texts that are written in English in the code (Mars, the city ship, the video offers …). In English it
   gives the text back unchanged. The languages: src/lang/<code>.js, packed by tools-lang.mjs into LX_PACK(); how to write one:
   docs/LANGUAGES.md. A text without a translation is shown in English and collected in LX_MISS.
   {0} an argument · {0|day|days} the word that goes with the number in argument 0 · {0:gen} argument 0 in another case (LD.forms) */
const LX_MISS=new Set(),lxMiss=s=>{if(/[A-Za-z]{2}/.test(s))LX_MISS.add(s)};
const slav=n=>n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14);
const LXPL={one:n=>n===1?0:1,one2:n=>n<2?0:1,none:()=>0,pl:n=>n===1?0:slav(n)?1:2,ru:n=>n%10===1&&n%100!==11?0:slav(n)?1:2};
/* a number as the game writes it (1.234, 12,5k, $3.2M) → its value; big ones with a letter count as "many" */
function lxNum(v){if(typeof v==='number')return v;let q=String(v).replace(/<[^>]*>/g,'');if(/\d\s?[A-Za-z]/.test(q))return 5;if(LD){q=q.split(LD.tho).join('').replace(LD.dec,'.')}return Math.abs(parseFloat(q.replace(/[^\d.]/g,'')))||0}
function lxFill(o,a){return o.replace(/\{(\d)(?::(\w+))?(\|[^{}]*)?\}/g,(m,i,c,F)=>{const v=a[+i];if(F){const f=F.slice(1).split('|'),n=lxNum(v);return n%1&&f.length>2?f[3]||f[1]:f[min(f.length-1,(LXPL[LD&&LD.plural]||LXPL.one)(n))]}
 if(c&&LD&&LD.forms&&LD.forms[c]){const w=LD.forms[c][v];if(w!=null)return w}return v})}
function tx(s,...a){let o=s==null?'':''+s;if(LD&&o){const v=LD.t[o];if(v!=null)o=v.replace(/\u00AD/g,'');else lxMiss(o)}return a.length?lxFill(o,a):o}
/* names inside a sentence and in capitals, by the rules of the language (German nouns keep their capital, Turkish i → İ) */
const lc=s=>LD?LD.keepCaps?s:s.toLocaleLowerCase(LANG):s.toLowerCase(),uc=s=>LD?s.toLocaleUpperCase(LANG):s.toUpperCase();
/* data tables written in English: langTab(MRB,'n','d') – the fields are swapped when the language changes, so the code that uses them stays as it is */
const LTAB=[];
function langTab(o,...f){const L=Array.isArray(o)?o:(f.length?f:Object.keys(o)).some(k=>typeof o[k]==='string')?[o]:Object.values(o);for(const r of L)for(const k of f.length?f:Object.keys(r))if(r&&typeof r[k]==='string')LTAB.push([r,k,r[k]])}
function langTabs(){for(const[r,k,en]of LTAB)r[k]=tx(en)}
const LANGS=[['en','English']],LX_={};
function LX_PACK(keys,L){for(const[code,h,vals]of L){LANGS.push([code,h.name+(h.beta?' (Beta)':'')]);LX_[code]={h,keys,vals}}}
function lxLoad(code){const q=LX_[code];if(!q)return null;if(!q.d){const K=q.keys.split('\n'),V=q.vals.split('\n'),t={},k={};K.forEach((x,i)=>{const v=V[i];if(!v)return;const w=v==='='?x.replace(/^@[^@]*@/,''):v;if(x[0]==='@')k[x.slice(1,x.indexOf('@',1))]=w;else t[x]=w});q.d=Object.assign({dec:'.',tho:',',plural:'one'},q.h,{t,k})}return q.d}
/*@LANGS*/
/* the player's choice on this phone, or else the phone's own language when the game has it */
function lxPick(){let v=null;try{v=localStorage.getItem('molten.lng')}catch(e){}if(v==='en'||LX_[v])return v;
 let n='en';try{n=(navigator.languages&&navigator.languages[0])||navigator.language||'en'}catch(e){}n=String(n).slice(0,2).toLowerCase();return LX_[n]?n:'en'}
const EN={
 'Ovnen venter på skrap fra kranen':'The furnace is waiting for scrap from the crane',
 'tab§Produksjon':'Production','tab§2× inntekt':'2× income','tab§Statistikk':'Stats','tab§Innstillinger':'Settings','tab§Kjøpsruter':'Pads',
 'Bærer {0}/{1}: {2}':'Carrying {0}/{1}: {2}','Fiks flaskehalsen: {0} – {1}':'Fix the bottleneck: {0} – {1}','Spar til {0}: {1} igjen':'Save up for {0}: {1} to go','Takk for at du så videoen!':'Thanks for watching!','<b>2× inntekt i 10 minutter</b> er slått på.<br>Tiden som er igjen står i menyen.':'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.','Doblet!':'Doubled!','Du fikk <b>+{0}</b> ekstra.<br>Til sammen {1} mens du var borte.':'You got <b>+{0}</b> extra.<br>{1} in total while you were away.','Velkommen tilbake':'Welcome back','Mens du var borte tjente verket <b>{0}</b>.<br>Se en kort video for å doble det?':'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?','▶ Doble':'▶ Double it','+{0} · doblet!':'+{0} · doubled!',
 /* --- the ending --- */
 'Verket er komplett':'The mill is complete','170 år med stål – fra Bessemer til kald elektrolyse':'170 years of steel – from Bessemer to electrowinning','Hopp over':'Skip',
 'Charger':'Heats','Stål støpt':'Steel cast','Varer solgt':'Products sold','CO₂ per tonn stål':'CO₂ per tonne of steel',
 'Verk nr. {0}':'Mill no. {0}','Ditt stålverk':'Your steel mill','Fortsett':'Keep running','Avslutningen':'The ending','{0} t {1} min':'{0} h {1} min','{0} min':'{0} min',
 'CO₂: {0} t per tonn stål':'CO₂: {0} t per tonne of steel',
 'Alle ovnene du bygde står fortsatt – fra Bessemer-konverteren i 1880 til induksjonsovnen i 2050.':'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.',
 'Start et nytt verk og få <b>+{0} ekspertise</b>: all inntekt blir ×{1}.':'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.',
 'Tjen {0} totalt for å starte et nytt verk.':'Earn {0} in total to start a new mill.',
 /* --- Phase 5: molten oxide electrolysis (2040), hydrogen plasma (2045), low-temperature electrowinning (2050) --- */
 'SMELTEELEKTROLYSE':'MOLTEN OXIDE ELECTROLYSIS','PLASMAREAKTOR':'PLASMA REACTOR','KALD ELEKTROLYSE':'ELECTROWINNING','HOLDEOVN':'HOLDING FURNACE','INDUKSJONSOVN':'INDUCTION FURNACE',
 'Smelteelektrolyse':'Molten oxide electrolysis','Hydrogenplasma':'Hydrogen plasma','Kald elektrolyse':'Low-temperature electrowinning','Hydrogenplasma-reaktor':'Hydrogen plasma reactor',
 'Holdeovn':'Holding furnace','Induksjonsovn':'Induction furnace','Cellehall':'Cell hall','Plasmareaktor':'Plasma reactor','Karhall':'Tank house','MW':'MW','≈6 s':'≈6 s',
 'kart§HOLDEOVN':'HOLDING','kart§INDUKSJON':'INDUCTION','fase§Cellehall':'Cell hall','fase§Holdeovn':'Holding furnace','fase§Plasmareaktor':'Plasma reactor','fase§Karhall':'Tank house','fase§Induksjonsovn':'Induction',
 'En lang hall med elektrolyseceller: likestrøm splitter jernmalm til flytende stål og oksygen.':'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.',
 'En induksjonsovn i stålverket tar imot stålet fra cellehallen og tapper det i støpeøsene. LD-konverteren legges ned.':'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.',
 'Malmstøv blåses inn i en lysbue av hydrogenplasma: flytende stål og vanndamp. Start elektrolysørene igjen for hydrogenet.':'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.',
 'Jern felles ut som plater i lunkne kar. Roboter høster platene; de smeltes i en induksjonsovn.':'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.',
 'Holdeovnen bygges om til en kraftig induksjonsovn som smelter jernplatene fra karhallen.':'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.',
 'Celleoperatør':'Cell operator','Plasmaoperatør':'Plasma operator','Karoperatør':'Tank operator','Jernplater':'Iron plates','Oksygen':'Oxygen',
 'Flere celler':'More cells','Likeretter':'Rectifier','Anoderobot':'Anode robot','O₂-kompressor':'O₂ compressor','Større overføringsøse':'Bigger transfer ladle','Ekstra overføringsvogn':'Extra transfer car',
 'Induksjonseffekt':'Induction power','Plasmaeffekt (MW)':'Plasma power (MW)','Flere plasmabrennere':'More plasma torches','Malmstøvtilførsel':'Ore fines supply','Dampkondensator':'Steam condenser',
 'Flere elektrolysekar':'More tanks','Strømtetthet':'Current density','Høsterobot':'Harvest robot','Større platevogner':'Bigger plate wagons','Ekstra platevogn':'Extra plate wagon',
 'celler':'cells','% i drift':'% running','O₂-pris ×{0}':'O₂ price ×{0}','brennere':'torches','+{0} % malmstøv':'+{0} % ore fines','% vann tilbake':'% water back','kar':'tanks','+{0} % plater':'+{0} % plates',
 'Hviler – stålet lages av malm':'Resting – steel is made from ore','Hviler – ingen kalk eller kull trengs':'Resting – no lime or coal needed','{0} t/min H₂ til plasmareaktoren':'{0} t/min H₂ to the plasma reactor',
 'Fylles fra {0} · {1} t/min':'Filled by the {0} · {1} t/min','cellehallen':'cell hall','plasmareaktoren':'plasma reactor','karhallen':'tank house',
 'Venter på plater':'Waiting for plates','Platestabelen er full':'The plate stack is full','{0} t/min plater · {1} kar':'{0} t/min plates · {1} tanks','Flaskehals: overføringsvogner':'Bottleneck: transfer cars',
 'Venter på stålverket':'Waiting for the melt shop','Flaskehals: malmstøv':'Bottleneck: ore fines','Flaskehals: hydrogen':'Bottleneck: hydrogen','{0} t/min stål · {1} celler':'{0} t/min steel · {1} cells',
 '{0} t/min stål · {1} MW':'{0} t/min steel · {1} MW','{0} t stål fra den gamle linja støpes til blokker':'{0} t of steel left in the old line is cast into ingots','{0} er lagt ned – riv det eller la det stå':'{0} is laid down – demolish it or leave it',
 'Hydrogenet går til plasmareaktoren – dampen kondenseres og vannet går tilbake til elektrolysørene':'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers',
 'Celler':'Cells','{0} av {1} · {2} kA':'{0} of {1} · {2} kA','Anodebytte':'Anode change','{0} % i drift':'{0} % running','{0} t/min solgt':'{0} t/min sold','{0} MW · {1} brennere':'{0} MW · {1} torches',
 'Malmstøv':'Ore fines','Vann tilbake':'Water back','Kar':'Tanks','Høsting':'Harvest','{0} t/min':'{0} t/min','På katodene':'On the cathodes','Vogner':'Cars','{0} kA per celle':'{0} kA per cell',
 '{0} t i renna':'{0} t in the launder','{0} % av tiden i drift':'{0} % of the time running','{0} t/min O₂':'{0} t/min O₂','{0} t/min inn':'{0} t/min in','{0} % vann tilbake':'{0} % water back',
 '{0} t/min H₂':'{0} t/min H₂','{0} t':'{0} t','Platebinge {0}/{1} t':'Plate bin {0}/{1} t','Flaskehals: vann til elektrolysen':'Bottleneck: water for the electrolysis','Flaskehals: platevogner':'Bottleneck: plate wagons',
 'Klar – venter på holdeovnen':'Ready – waiting for the holding furnace','Klar – start elektrolysørene':'Ready – restart the electrolysers','Klar – venter på induksjonsovnen':'Ready – waiting for the induction furnace',
 'Flaskehals: høsterobot':'Bottleneck: harvest robot','Flaskehals: elektrolysekar':'Bottleneck: electrolysis tanks','{0} er revet – ingen ledig reservetomt':'{0} is demolished – no free reserve plot',
 'Du styrer cellehallen fra pulten (+10 % strøm)':'You run the cell hall from the desk (+10 % current)','Du styrer plasmareaktoren fra pulten (+10 % effekt)':'You run the plasma reactor from the desk (+10 % power)','Du styrer karhallen fra pulten (+10 % strøm)':'You run the tank house from the desk (+10 % current)',
 'Plasmareaktoren trenger hydrogen: start elektrolysørene i det gamle DRI-anlegget igjen.':'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.',
 'Stål av malm og strøm':'Steel from ore and electricity','Cellehallen splitter jernmalm med likestrøm: flytende stål samles i bunnen av cellene, oksygen stiger opp ved anodene og selges.':'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.',
 'Overføringsvogner kjører stålet til en induksjonsholdeovn i stålverket, som tapper det i støpeøsene. Kjøp flere celler og mer strøm.':'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.',
 'LD-konverteren, smelteovnen og DRI-anlegget er lagt ned. Trykk for å lukke.':'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.',
 'Malmstøv blåses inn i en lysbue av hydrogenplasma. Reduksjon og smelting skjer i samme kar – ut kommer flytende stål og vanndamp.':'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.',
 'Elektrolysørene i det gamle DRI-anlegget lager hydrogenet. Dampkondensatoren gjør vanndampen til vann igjen og sender det tilbake – en sirkel du kan se.':'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.',
 'Cellehallen er lagt ned. Trykk for å lukke.':'The cell hall is laid down. Tap to close.',
 'Jernmalm løses i en lut på rundt 110 °C, og strømmen setter rent jern av som plater på katodene. Roboter høster platene.':'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.',
 'Platevogner kjører platene til stålverket, der holdeovnen nå er en kraftig induksjonsovn som smelter dem. Nå er det ovnen som er flaskehalsen.':'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.',
 'Plasmareaktoren og DRI-anlegget er lagt ned. Trykk for å lukke.':'The plasma reactor and the DRI plant are laid down. Tap to close.',
 'Inntekt <b>{0}</b> · Flytende stål <b>{1} t/min</b>':'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>','STÅL?':'STEEL?','FYLLES':'FILLING','PLATER?':'PLATES?','DC':'DC',
 /* --- Phase 4: hydrogen DRI (2030) and electric smelting (2035) --- */
 'HYDROGEN-DRI':'HYDROGEN DRI','ELEKTRISK SMELTEOVN':'ELECTRIC SMELTING FURNACE','Hydrogen-DRI':'Hydrogen DRI','DRI-BÅNDOVN':'DRI CONVEYOR EAF','kart§DRI-BÅNDOVN':'DRI EAF',
 'Elektrisk smelteovn':'Electric smelting','bygg§Elektrisk smelteovn':'Electric smelting furnace','Hydrogen-DRI-anlegg':'Hydrogen DRI plant','El. smelteovn':'Smelting furnace',
 'Elektrolyse lager hydrogen som reduserer jernmalmpellets til DRI. Varm DRI mates inn i båndovnen.':'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.',
 'Smelter DRI til grønt råjern. Start LD-konverteren igjen for å raffinere det.':'Melts DRI into green hot metal. Restart the LD converter to refine it.',
 'Elektrolysører':'Electrolysers','Større fjellhall':'Bigger rock cavern','H₂-lager':'H₂ storage','Større sjaktovn':'Bigger shaft furnace','Pellettilførsel':'Pellet supply','DRI-bånd':'DRI conveyor',
 'Mer effekt (MW)':'More power (MW)','Større torpedovogner':'Bigger torpedo cars','DRI-operatør':'DRI operator','DRI-andel':'DRI share','Pellettype':'Pellet type','sw§Masovn':'BF grade','sw§DR-grad':'DR grade',
 'Masovnspellets':'Blast-furnace pellets','DR-pellets':'DR-grade pellets','Masovnspellets (billigere)':'Blast-furnace pellets (cheaper)',
 'Fjellhall: ×{0} lager':'Rock cavern: ×{0} storage','t H₂':'t H₂','t/min':'t/min','+{0} % pellets':'+{0}% pellets',
 'Flaskehals: elektrolyse':'Bottleneck: electrolysis','Flaskehals: H₂-lager':'Bottleneck: H₂ storage','Flaskehals: sjaktovn':'Bottleneck: shaft furnace','Flaskehals: pellettilførsel':'Bottleneck: pellet supply',
 'Flaskehals: DRI-bånd':'Bottleneck: DRI conveyor','DRI-lageret er fullt':'DRI bin full','{0} t/min DRI · {1} % i chargen':'{0} t/min DRI · {1}% of the charge','{0} t/min DRI':'{0} t/min DRI',
 'Venter på LD-konverteren':'Waiting for the LD converter','Flaskehals: ovnseffekt (MW)':'Bottleneck: furnace power (MW)','Venter på DRI':'Waiting for DRI',
 'Grønt råjern fra den elektriske smelteovnen går med torpedovogn til konverteren':'Green hot metal from the electric smelting furnace goes by torpedo car to the converter',
 'Skrapet på båndet går tilbake til skrapplassen':'The scrap on the conveyor goes back to the scrap yard',
 'Bygg opp igjen':'Rebuild','Mål: <span>{0}</span> – gå på ruta':'Goal: <span>{0}</span> – step on the pad',
 'Den elektriske smelteovnen trenger konverteren: grønt råjern går med torpedovogn til LD-konverteren.':'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.',
 'Hydrogen erstatter kull':'Hydrogen replaces coal',
 'Elektrolysører lager hydrogen. I sjaktovnen reduserer hydrogenet jernmalmpellets til jernsvamp (DRI) – pipa slipper ut vanndamp, ikke CO₂.':'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.',
 'Varm DRI går på et galleribånd til chargeringsbåndet og blandes med skrapet. Mer DRI gir renere stål og lavere CO₂ (bedre grønn pris), men trenger mer strøm og kalk. Velg andelen på bryteren.':'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.',
 'Anlegget kjøres fra pulten i DRI-anlegget. Trykk for å lukke.':'The plant is run from the desk in the DRI plant. Tap to close.',
 'Elektrisk smelteovn + LD-konverter':'Electric smelting furnace + LD converter',
 'Den elektriske smelteovnen smelter DRI til grønt råjern med seks elektroder på rad. Slagget renner kontinuerlig ut i den ene enden og selges til sementverket.':'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.',
 'LD-konverteren er startet igjen: torpedovogner frakter råjernet til den, og den blåser det til stål med litt skrap – akkurat som før. Billigere pellets går nå også an.':'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.',
 'Båndovnen er lagt ned på en reservetomt. Trykk for å lukke.':'The conveyor furnace is mothballed on a reserve plot. Tap to close.',
 'sjaktovnen':'the shaft furnace','Du styrer sjaktovnen fra pulten (+10 % DRI)':'You run the shaft furnace from the desk (+10% DRI)',
 'Pelletlager':'Pellet yard','Hydrogen':'Hydrogen','Sjaktovn':'Shaft furnace','Pellets':'Pellets','DRI (jernsvamp)':'DRI (sponge iron)','Elektrolyse':'Electrolysis',
 '{0} MW · {1} t H₂/min':'{0} MW · {1} t H₂/min','{0}/{1} t · uttak {2} t/min':'{0}/{1} t · flow {2} t/min','{0}/{1} t · {2} t/min inn':'{0}/{1} t · {2} t/min in','Kvalitet':'Grade',
 'DRI-lager':'DRI bin','{0} % (satt {1} %)':'{0}% (set {1}%)','CO₂':'CO₂','{0} t/t stål':'{0} t/t steel','Effekt':'Power','{0} MW · {1} t/min råjern':'{0} MW · {1} t/min hot metal',
 'Torpedovogner':'Torpedo cars','{0} × {1} t':'{0} × {1} t','lageret er fullt':'store full','{0}/{1} t H₂ · uttak {2} t/min':'{0}/{1} t H₂ · flow {2} t/min',
 '{0} av {1} t/min DRI':'{0} of {1} t/min DRI','DRI-andel {0} %':'DRI share {0}%','{0} t i ovnen':'{0} t in the furnace',
 /* --- Phase 3: the future downstream --- */
 'ENDELØS LINJE':'ENDLESS LINE','STØPETEKNIKK':'CASTING TECH','BIPRODUKTER':'BY-PRODUCTS','ROBOTCELLER':'ROBOT CELLS',
 'Endeløs armering':'Endless rebar','Armeringskurv':'Rebar cage','endeløs armering':'endless rebar','armeringskurver':'rebar cages','Armeringskurver':'Rebar cages','Rette stenger':'Straight bars',
 'Skrapsortering':'Scrap sorting','Fordelervarme':'Tundish heating','Slaggvakt':'Slag detection','EM-omrøring':'EM stirring','Hurtigstreng':'High-speed strand',
 'Inspeksjonsbue':'Inspection arch','Produktpass':'Product passport','Endeløs linje':'Endless line','Linjefart':'Line speed','Sløyfebuffer':'Loop buffer',
 'Robotcelle':'Robot cell','Robotfart':'Robot speed','Slagg til sement':'Slag to cement','Fjernvarme':'District heating','CO₂-fangst':'CO₂ capture','Digital tvilling':'Digital twin',
 'Robotceller':'Robot cells','Biprodukter':'By-products',
 'Cu {0} → {1} %':'Cu {0} → {1} %','Jevnere overheting':'Steadier superheat','Færre feilemner':'Fewer defects','Finner og sliper feil':'Finds and grinds defects','Grønn pris +{0} %':'Green price +{0} %',
 'Støp rett til armering':'Cast straight to rebar','Bøyer og sveiser kurver':'Bends and welds cages','Slaggpris ×{0}':'Slag price ×{0}','Varme fra ovnen blir inntekt':'Furnace heat becomes income','t CO₂/t':'t CO₂/t',
 'Klar for endeløs linje':'Ready for the endless line','Linja kommer med UHP-ovnen':'The line comes with the UHP furnace','Venter på strengen':'Waiting for the strand',
 'Valsebytte – sløyfa tar strengen':'Roll change – the loop takes the strand','Strengen går fortere enn valsene – {0} % kappes':'Strand faster than the stands – {0} % cut',
 'For varmt i fordeleren – lavere støpefart':'Tundish too hot – lower casting speed','For kaldt – dysene gror igjen':'Too cold – nozzles clogging','Overheting {0} °C · {1} % feil':'Superheat {0} °C · {1} % defects',
 'ΔT {0} °C':'ΔT {0} °C','Ny ordre fra en byggeplass – lever innen {0} min for bonus':'New order from a construction site – deliver within {0} min for a bonus',
 'Ordren er levert! Bonus +{0}':'Order delivered! Bonus +{0}','Ordren gikk ut – ingen straff':'The order expired – no penalty',
 'Den nederste strengen går nå rett inn i den endeløse linja – ingen kapping, kjøleseng eller oppvarmingsovn.':'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.',
 'Endeløs armering → robotceller':'Endless rebar → robot cells','Byggeplassordre #{0}':'Site order #{0}','Bonus {0}':'Bonus {0}','Levert! +{0}':'Delivered! +{0}','Gikk ut – ingen straff':'Expired – no penalty',
 '{0}/{1} t':'{0}/{1} t','CO₂ per tonn':'CO₂ per tonne','{0} t CO₂/t stål':'{0} t CO₂/t steel','Grønn pris':'Green price','Emnefeil':'Billet defects','Overheting':'Superheat',
 'Kobber i skrapet':'Copper in the scrap','Ordre levert':'Orders delivered','{0} slipt':'{0} ground',
 'Strengfart {0} · valser {1} t/min · sløyfe {2} %':'Strand {0} · stands {1} t/min · loop {2} %','{0} % til emner':'{0} % to billets',
 'Fordeler {0} °C · vindu 20–40 °C':'Tundish {0} °C · window 20–40 °C','{0} % feil':'{0} % defects','CO₂ {0} t/t · grønn pris ×{1}':'CO₂ {0} t/t · green price ×{1}',
 'Cu {0} % · pris ×{1}':'Cu {0} % · price ×{1}','{0} i biprodukter':'{0} from by-products','Inntekt ×{0}':'Income ×{0}','{0} i kø':'{0} queued',
 /* --- Phase 2: automation by era, control room, mothballed plants --- */
 'Kranfører':'Crane operator','Kontrollromsoperatør':'Control-room operator','Blokkoperatør':'Teeming operator','Strengoperatør':'Caster operator','Valseoperatør':'Mill operator',
 'Bråkjølingsoperatør':'Quench operator','Valstrådoperatør':'Wire-rod operator','Sveiseoperatør':'Welding operator','Bøyeoperatør':'Bending operator',
 'RESERVETOMT':'RESERVE PLOT','KONTROLLROM':'CONTROL ROOM','Vognfart':'Car speed','Vognkapasitet':'Car capacity','Råjernsverk':'Ironworks',
 '{0} er revet · +{1} t skrap til skrapplassen':'{0} demolished · +{1} t scrap to the scrap yard','{0} startes igjen':'{0} is restarted','Riv':'Demolish','Start igjen':'Restart',
 '+{0} t skrap':'+{0} t scrap','Trengs nå':'Needed now','Låst':'Locked','Låst – en senere ovn trenger den':'Locked – a later furnace needs it',
 '{0} er lagt ned på en reservetomt – riv den eller la den stå':'{0} is mothballed on a reserve plot – demolish it or leave it standing','{0} masseljern solgt · +{1}':'{0} pig iron sold · +{1}',
 'Gå til kontrollrommet og styr ovnen selv (+10 % effekt)':'Go to the control room and run the furnace yourself (+10 % power)','ovnen':'the furnace','strengen':'the caster',
 'Automatikken tar over igjen':'The automation takes over again','Du styrer ovnen fra pulten (+10 % effekt, tapper straks)':'You run the furnace from the desk (+10 % power, taps at once)',
 'Du styrer strengen fra pulten (+15 % støpefart)':'You run the caster from the desk (+15 % casting speed)',
 'Fra nå av styres verket fra kontrollrom':'From now on the plant runs from control rooms',
 'Kraner, transportbånd og transportvogner flytter skrap, slagg, emner og ferdigvarer. Ingen bærer lenger.':'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.',
 'Hjelperne blir operatører ved pultene. Du går mellom pultene og tar over ovnen, strengen eller en kran ved å trykke på pulten – oppgraderinger kjøpes fortsatt på rutene.':'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.',
 'Det gamle verket står igjen, lagt ned. Trykk for å lukke.':'The old plant is still standing, mothballed. Tap to close.',
 'LAGT NED':'MOTHBALLED','OVN':'FURNACE','ØSEKRAN':'LADLE CRANE','STRENG':'CASTER','KRANPULT':'CRANE PULPIT','PULT':'DESK','LÅST':'LOCKED',
 'Operatører {0} av {1}':'Operators {0} of {1}','{0} vogner ved {1}':'{0} cars at {1}','last {0} stk':'load {0} pcs','vedlikehold {0}':'upkeep {0}',
 'Låst · ingen ovn trenger den ennå':'Locked · no furnace needs it yet','{0} operatører':'{0} operators','Du styrer':'You are in control','Automatikk':'Automatic',
 'Lagt ned: {0} · vedlikehold {1}':'Mothballed: {0} · upkeep {1}',
 /* --- Consteel line --- */
 'Større magnet':'Bigger magnet','SJAKT':'CHUTE','chargeringskran':'charging crane','Flaskehals: chargeringsbåndet':'Bottleneck: charging conveyor','Flaskehals: chargeringskranen':'Bottleneck: charging crane',
 'Flaskehals: skraptilførsel':'Bottleneck: scrap supply','Chargeringskranen legger skrapet langs hele chargeringsseksjonen – ingen trenger å bære skrap.':'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.',
 '{0} t/min inn i ovnen':'{0} t/min into the furnace','Skrapet inn i ovnen: {0} °C':'Scrap into the furnace: {0} °C','Avgass ved ovnen: ca. {0} °C':'Off-gas at the furnace: about {0} °C',
 'Avgass ved uttaket: ca. {0} °C':'Off-gas at the takeoff: about {0} °C','Siste måling: {0} °C':'Last reading: {0} °C','Venter på første måling':'Waiting for the first reading','{0} målinger':'{0} readings',
 'Slagg {0}/{1}':'Slag {0}/{1}','Løft {0} t':'Lift {0} t','Kran':'Crane','Bånd':'Conveyor','Forvarming':'Preheating','{0} t/min · løft {1} t':'{0} t/min · lift {1} t','{0} t/min · maks {1} t/min':'{0} t/min · max {1} t/min',
 'Kranen fyller ikke linja raskt nok – kjøp Skrapkran eller Større magnet.':'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.','Linja er full, men båndet går for sakte – kjøp Raskere chargeringsbånd.':'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.',
 'Skrapplassen er tom – kjøp Skraptilførsel.':'The scrap yard is empty – buy Scrap supply.',
 /* --- continuous caster bubbles --- */
 'Skjermrør på':'Shroud attached','Skjermrør parkert':'Shroud parked','Stålnivå {0} %':'Steel level {0} %','{0} emner på kjølesenga':'{0} billets on the cooling bed','{0} av {1} strenger i bruk':'{0} of {1} strands in use',
 /* --- zones, plates, plants --- */
 'FORSYNING · RÅJERN':'SUPPLY · IRONMAKING','RÅJERNSVERK':'IRONMAKING','SKRAPPLASS':'SCRAP YARD','FORSYNING · OVN':'SUPPLY · FURNACE','SMELTEVERK':'MELT SHOP',
 'ØSEOVN':'LADLE FURNACE','BLOKKSTØPING':'INGOT CASTING','STRANGGJUTING':'CONTINUOUS CASTER','SALG':'SALE','SALG 2':'SALE 2','GJENNOMVARMING':'REHEATING',
 'VALSEVERK':'ROLLING MILL','BRÅKJØLING':'QUENCH LINE','VALSTRÅD':'WIRE ROD','NETTVERK':'MESH WELDING','KLIPP OG BØY':'CUT & BEND','UTLASTING':'SHIPPING',
 'STÅLVERK':'MELT SHOP','EL-OVN':'ELECTRIC','MASOVN':'BLAST FURNACE','NEDLAGT':'CLOSED','TOMT':'PLOT','SKRAPHAUG 2':'SCRAP PILE 2',
 'BESSEMER':'BESSEMER','SM-OVN':'OPEN HEARTH','LD-KONVERTER':'LD CONVERTER','LYSBUEOVN':'ARC FURNACE','UHP-LYSBUEOVN':'UHP ARC FURNACE','BÅNDOVN':'CONVEYOR EAF',
 'EL-RÅJERNSOVN':'ELECTRIC SMELTER',
 /* --- products / kinds --- */
 'Masseljern':'Pig iron','Støpeblokk':'Ingot','Emne':'Billet','Armeringsstål':'Rebar','Bråkjølt armering':'Quenched rebar','Valstråd':'Wire rod','Armeringsnett':'Rebar mesh',
 'Bøyd armering':'Bent rebar','Slagg (pukk)':'Slag (aggregate)',
 'skrap':'scrap','malm':'ore','masseljern':'pig iron','slagg':'slag','elektroder':'electrodes','kokiller':'moulds','varme kokiller':'hot moulds','kanalstein':'runner bricks',
 'varmholdsmasse':'hot-top compound','støpeblokker':'ingots','emner':'billets','armeringsstål':'rebar','valstråd':'wire rod','armeringsnett':'rebar mesh','bøyd armering':'bent rebar',
 'stenger':'bars','armering':'rebar',
 /* --- furnaces --- */
 'Bessemer-konverter':'Bessemer converter','Siemens-Martin-ovn':'Open-hearth (Siemens-Martin) furnace','LD-konverter':'LD (BOF) converter','Lysbueovn':'Electric arc furnace',
 'UHP-lysbueovn':'UHP electric arc furnace','Båndchargert ovn':'Conveyor-fed arc furnace','s blåsing':'s blow','MW gass':'MW gas','MVA':'MVA',
 '≈20 min':'≈20 min','≈8 t':'≈8 h','≈40 min':'≈40 min','≈2 t':'≈2 h','<60 min':'<60 min',
 'kalk/dolo':'lime/dolomite','oksygen':'oxygen','kull':'coal','koks':'coke','cowpere':'hot stoves',
 'Koksmasovn':'Coke blast furnace','Elektrisk råjernsovn':'Electric iron smelter',
 /* --- builds --- */
 'SM-ovn':'Open hearth','Øseovn':'Ladle furnace','Strang':'Caster','Stranggjuting':'Continuous caster','Valseverk':'Rolling mill','El-råjernsovn':'Electric smelter',
 'Jernbane':'Railway','Omlegging':'Conversion','Omlegging: lysbueovn':'Conversion: arc furnace','UHP-ovn':'UHP furnace','Bråkjøling':'Quench line','Nettverk':'Mesh welding',
 'Båndchargering':'Conveyor charging','Klipp og bøy':'Cut & bend','Kai':'Quay','Masovn og Bessemer':'Blast furnace & Bessemer',
 'Råjern og skrap i kasser – større charger, men trenger kalk.':'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.',
 'Legeringer og temperatur i øsa gir bedre kvalitet og høyere pris.':'Alloying and temperature control in the ladle give better quality and a higher price.',
 'Rent oksygen gjennom en lanse ovenfra. Mye råjern, litt skrap.':'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.',
 'Samme pris, men 97 % utbytte i stedet for ca. 85 %.':'Same price, but 97% yield instead of about 85%.',
 'Gjennomvarmingsovn og valselinje: emner blir armeringsstål.':'Reheating furnace and rolling line: billets become rebar.',
 'Tre Søderberg-elektroder og lukket topp. Koksen er bare reduksjonsmiddel – energien er strøm.':'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.',
 'Toget betaler mer per tonn enn lastebilen.':'The train pays more per tonne than the truck.',
 'Råjernsverket legges ned. Stålet lages av skrap i lysbueovn.':'The ironworks closes. Steel is made from scrap in an electric arc furnace.',
 'Vannkjølte paneler, stor trafo, O₂-lanser og kullinjeksjon.':'Water-cooled panels, a big transformer, O₂ lances and coal injection.',
 'Bråkjøling gir B500-armering uten dyre legeringer.':'Quenching gives B500 rebar without expensive alloys.',
 'Ferdigblokk, leggehode og kjølebane. Med egen lastebil.':'Finishing block, laying head and cooling conveyor. With its own truck.',
 'Valstråd sveises til armeringsnett.':'Wire rod is welded into rebar mesh.',
 'Kontinuerlig chargering med forvarmingstunnel og flat bad.':'Continuous charging through a preheating tunnel, flat-bath operation.',
 'Ferdig bøyd armering per byggeprosjekt.':'Rebar cut and bent to order for each building project.',
 'Skip gir best pris for eksport.':'Ships pay the best price, for export.',
 /* --- upgrades (full names; pad titles use the same keys) --- */
 'Større bæring':'Carry more','Raskere gange':'Walk faster','Skraptilførsel':'Scrap supply','Skrapkran':'Scrap crane','Større skrapkasse':'Bigger scrap box',
 'Flere chargeringskasser':'More charging boxes','Større skrapkurv':'Bigger scrap bucket','Raskere chargeringsbånd':'Faster charging conveyor','Skraphaug 2':'Scrap pile 2',
 'Kurvforvarming':'Bucket preheating','Større konverter':'Bigger converter','Større ovn':'Bigger furnace','Sterkere blåsemaskin':'Stronger blowing engine',
 'Sterkere brennere':'Stronger burners','Kraftigere O₂-lanse':'Stronger O₂ lance','Mer effekt':'More power','Raskere raffinering':'Faster refining','Raskere tapping':'Faster tapping',
 'Tapper':'Tapper','Ekstra øse':'Extra ladle','Større slaggpotte':'Bigger slag pot','Slaggbil':'Slag pot carrier','Kalk og dolo':'Lime & dolomite','Oksygenanlegg':'Oxygen plant',
 'Veggmonterte injektorer':'Wall-mounted injectors','Dørlansemanipulator':'Door lance manipulator','Elektrodekran':'Electrode crane','Kullinjeksjon':'Coal injection',
 'Mer effekt (MVA)':'More power (MVA)','Større masovn':'Bigger blast furnace','Malmtilførsel':'Ore supply','Malmkran':'Ore crane','Større chargeringsbånd':'Bigger charging belt',
 'Større skip':'Bigger skip','Større torpedovogn':'Bigger torpedo car','Ekstra torpedovogn':'Extra torpedo car','Koksverk':'Coke plant','Cowpere':'Hot stoves',
 'Pelletverk':'Pellet plant','Sinterverk':'Sinter plant','Bedre metallurgi':'Better metallurgy','Raskere behandling':'Faster treatment','Ny øsekran':'New ladle crane',
 'Flere kokiller':'More moulds','Større kokiller':'Bigger moulds','Raskere størkning':'Faster solidi­fication','Raskere kokillekran':'Faster mould crane',
 'Kanalsteinlager':'Runner-brick store','Varmholdsmasse':'Hot-top compound','Flere strenger':'More strands','Støpefart':'Casting speed','Skjærebrenner':'Cutting torch',
 'Øsetårn (sekvens)':'Ladle turret (sequence)','Salgsavtale':'Sales contract','Nattskift':'Night shift','Skiftleder':'Shift supervisor','Klar for neste charge':'Ready for the next heat','Øsekrana kommer':'The ladle crane is on its way','Klar – full charge til ovnen':'Ready – a full charge waits for the furnace','Torpedovogna kommer':'The torpedo car is on its way','Full kapasitet – alt her er maks oppgradert':'Full capacity – everything here is maxed','maglev':'maglev','Zoom inn for å se og kjøpe oppgraderinger':'Zoom in to see and buy upgrades','Renholdsavtale':'Cleaning contract','VASK':'CLEAN','Vaskelaget rydder: {0}':'The cleaning crew is on its way: {0}','Ryddig verk: +3 % inntekt i 10 min':'Tidy works: +3% income for 10 min','Verket er rent':'The works is clean','Verket går på <b>{0} %</b> av det ovnen klarer':'The works runs at <b>{0} %</b> of what the furnace can do','Bremses av <b class="bad">{0}</b>':'Held back by <b class="bad">{0}</b>','{0} bremser verket':'{0} is holding the works back','Kjøp <b>{0}</b> ({1}) – det løser flaskehalsen her.':'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.','Gå dit':'Go there','Alt går, men {0} venter':'Everything runs, but {0} is waiting','Alt flyter':'Everything flows','Spar til neste bygg: <b>{0}</b> ({1}).':'Save up for the next build: <b>{0}</b> ({1}).','Oppgrader ovnen for å lage mer stål.':'Upgrade the furnace to make more steel.','bremser':'holding back','går fint':'running fine','Kjøp {0}':'Buy {0}','DEG':'YOU','Tallene er tonn per minutt ut av hver stasjon.':'The numbers are tonnes per minute out of each station.','Produkt eller penger':'Product or money','Enkel':'Simple','Fliser':'Tiles','Verket':'Works','Linje':'Line','Flytbredde':'Flow width','Belastning':'Load','Skjønner':'Got it','Du bærer {0} av {1}':'You carry {0} of {1}','{0} t til sammen':'{0} t in all','Skjul':'Hide','Prikkene viser hvordan hver stasjon har det: grønn går fint, gul venter på noe, rød bremser hele verket. Kortet øverst sier hva du bør gjøre.':'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.','Én flis per stasjon, i samme rekkefølge som stålet går. Stolpen viser hvor mye av kapasiteten som brukes.':'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.','Hallene ligger der de står i verket. Fargen viser tilstanden, linjene viser hvor stålet går, og prikken er deg.':'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.','Tykke linjer betyr mye flyt. Bytt mellom produkt og penger øverst.':'Thick lines mean a lot of flow. Switch between product and money at the top.','Elva er stålet gjennom linja: jo bredere, jo mer går gjennom. Der den blir smal, er flaskehalsen.':'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.','Full stolpe betyr at stasjonen jobber på det den klarer. Nesten tom betyr at den står og venter på noe foran seg.':'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.','Vaskelaget vasker {0} haller':'The cleaning crew washes {0} halls','Sjef':'Boss','Sjefene går runden i verket med skriveplata. De gjør ingen jobb selv, men følger med på at alt går som det skal.':'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.','For lite penger ({0})':'Not enough money ({0})','Vask hvert {0}. min':'Cleans every {0} min','Det nye anlegget starter på nivå {0}':'The new plant starts at level {0}','Hjelperfart':'Helper speed','Hjelperkapasitet':'Helper capacity','Ovnskapasitet':'Furnace capacity',
 'Bjelkeovn':'Walking-beam furnace','Magnetkran':'Magnet crane','Varminnsetting':'Hot charging','Valsefart':'Rolling speed','Splittvalsing':'Slit rolling',
 'Rullebane til klipp og bøy':'Roller table to cut & bend','Bråkjølingskapasitet':'Quench capacity','Finverksfart':'Finishing-block speed','Kjølevifter':'Cooling fans',
 'Kveiletransport':'Coil conveyor','Sveisefart':'Welding speed','Bøyefart':'Bending speed','Togavtale':'Rail contract','Kaiavtale':'Shipping contract',
 'Vegginjektorer':'Wall injectors','Dørlanse':'Door lance','Flere kasser':'More boxes','Raskere bånd':'Faster conveyor','Større bånd':'Bigger belt',
 /* upgrade effects */
 'stk':'pcs','+{0} % fart':'+{0}% speed','+{0} % kapasitet':'+{0}% capacity','+{0} % skrap':'+{0}% scrap','Henter selv':'Fetches by itself','kasser':'boxes',
 '+{0} % kasse':'+{0}% box','+{0} % kurv':'+{0}% bucket','−{0} % tid':'−{0}% time','Tapper ovnen for deg':'Taps the furnace for you','øser':'ladles',
 'Tømmer selv':'Empties by itself','Fyller selv':'Refills by itself','Bygg anlegget':'Build the plant','+{0} % O₂':'+{0}% O₂','−{0} % kWh/t':'−{0}% kWh/t',
 'Raskere oppsett':'Faster set-up','Mindre kapp':'Less crop loss','+{0} % utbytte':'+{0}% yield','Sekvensstøping':'Sequence casting','Flytter selv':'Moves by itself',
 'Rullebane':'Roller table','+{0} % pris':'+{0}% price','+{0} % alle kjøpere':'+{0}% all buyers','+{0} % valsefart':'+{0}% rolling speed','Automatisk':'Automatic','+{0} % effekt':'+{0}% power',
 '+{0} % råjern':'+{0}% hot metal','+{0} % malm':'+{0}% ore','vogner':'cars','{0} → {1} % jern':'{0} → {1}% iron',
 /* helpers */
 'Malmhjelper':'Ore helper','Skraphjelper':'Scrap helper','Ovnshjelper':'Furnace helper','Blokkhjelper':'Ingot helper','Emnehjelper':'Billet helper',
 'Valseverkshjelper':'Rolling-mill helper','Bråkjølingshjelper':'Quench helper','Valstrådhjelper':'Wire-rod helper','Netthjelper':'Mesh helper','Bøyehjelper':'Bending helper',
 /* switches */
 'Råjern':'Hot metal','Støping':'Casting','Valseprogram':'Mill program','Auto':'Auto','Blokk':'Ingots','Streng':'Caster','Armering':'Rebar','Begge':'Both',
 'Stålverk':'Melt shop','Salg':'Sale','VIDERE':'ONWARD',
 /* pads */
 'Bygg: {0}':'Build: {0}','Nytt verk':'New Mill','Hjelpere {0} av {1}':'Helpers {0} of {1}','MAKS':'MAX','Nivå {0}/{1}':'Level {0}/{1}','Fase {0} · ny stasjon':'Phase {0} · new station',
 '+{0} ekspertise':'+{0} expertise','Tjen {0} totalt':'Earn {0} in total','TRYKK':'TAP','NESTE':'NEXT','KLAR':'READY',
 /* toasts + floats */
 'Chargeringen er full':'The charging area is full','Ingen plass å levere':'Nowhere to deliver','Slaggpotta er full – ovnen står!':'Slag pot full – the furnace has stopped!',
 '1625 °C – KLAR!':'1625 °C – READY!','Klar for tapping! Gå på TAPP':'Ready to tap! Step on TAP','Charge {0}: {1} t stål':'Heat {0}: {1} t of steel','Kvalitet ×{0}':'Quality ×{0}',
 'Ben i kanalene: −{0} %':'Steel left in the runners: −{0}%','{0} støpeblokker':'{0} ingots',
 'Malmkranen henter malm selv.':'The ore crane now fetches ore by itself.',
 'Skrapkranen henter skrap selv.':'The scrap crane now fetches scrap by itself.',
 '{0} – kjøpt!':'{0} – bought!','Ny ovn: {0}!':'New furnace: {0}!','Ingen ekstern energi – oksidasjonen gir varmen':'No external energy – oxidation supplies the heat',
 'tap-til-tap {0}':'tap-to-tap {0} in real life','trenger {0}':'needs {0}','Chargen: {0}–{1} % råjern, resten skrap':'The charge: {0}–{1}% hot metal, the rest scrap',
 'Ny råjernsovn: {0}!':'New iron furnace: {0}!','{0} er bygget!':'{0} is built!',
 'Omleggingen: Råjernsverket legges ned – nå blir det skrap og lysbue':'The conversion: the ironworks closes – from now on it is scrap and electric arc',
 '{0} masseljern ligger klare for salg ved malmtoget':'{0} pig iron are ready for sale at the ore train','Malmhjelperne får nye jobber · +{0} tilbake':'The ore helpers get new jobs · +{0} refunded',
 'Nytt verk! Inntekt ×{0}':'New Mill! Income ×{0}','Nytt spill startet':'New game started','Ingen tom øse under tappen':'No empty ladle under the tap','Trenger en tom øse under tappen':'Need an empty ladle under the tap',
 'Verksnivå {0}! Bonus +{1}':'Mill level {0}! Bonus +{1}','Kranen kjører selv igjen':'The crane runs by itself again','Du styrer {0} ({1})':'You are driving the {0} ({1})',
 'Mens du var borte: +{0}':'While you were away: +{0}',
 'Nytt verk! Nå starter du helt fra malmen: masovn, torpedovogner og Bessemer-konverter.':'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.',
 'Startbonus fra forrige verk: +{0}':'Starting bonus from your previous mill: +{0}','Fase 1: Masovn og Bessemer-konverter':'Phase 1: Blast furnace and Bessemer converter',
 'Trykk på hva som helst for en forklaring':'Tap anything for an explanation','Alle rettigheter forbeholdt':'All rights reserved','Hold fingeren på en ting for å få en forklaring':'Press and hold anything for an explanation','Trykk for å gå · sveip for å se deg rundt':'Tap to walk · swipe to look around','presenterer':'presents','Dra hvor som helst for å gå':'Drag anywhere to walk',
 /* status chips */
 'Flaskehals: skrap til ovnen':'Bottleneck: scrap to the furnace','Skrapkassa er full (litt kjøleskrap)':'Scrap box full (a little cooling scrap)','Chargering full':'Charging full',
 'Flaskehals: øse ({0})':'Bottleneck: ladle ({0})','Flaskehals: øse':'Bottleneck: ladle','blokkstøping':'ingot casting','streng':'caster','øseovn':'ladle furnace','kø':'queue','kran':'crane',
 'Klar – gå på TAPP':'Ready – step on TAP','Flaskehals: {0}':'Bottleneck: {0}','Flaskehals: {0} mangler':'Bottleneck: no {0}','Venter på elektroder':'Waiting for electrodes',
 'Råjernet går til salg (bryter)':'Hot metal goes to sale (switch)','Venter på råjern':'Waiting for hot metal','Flaskehals: ovnen':'Bottleneck: the furnace',
 'Venter på skrap':'Waiting for scrap','Venter på tom øse':'Waiting for an empty ladle','Flaskehals: venter på øse':'Bottleneck: waiting for a ladle','Chargerer':'Charging',
 'Raffinerer':'Refining','Tapper snart':'Tapping soon','v§Tapper':'Tapping','Blåser':'Blowing','Bryter: råjern til salg':'Switch: hot metal to sale',
 'Flaskehals: malm til ovnen':'Bottleneck: ore to the furnace','Flaskehals: torpedovogner':'Bottleneck: torpedo cars','Flaskehals: ovnseffekt (MVA)':'Bottleneck: furnace power (MVA)',
 'Flaskehals: masovnen':'Bottleneck: the blast furnace','Venter på malm':'Waiting for ore','Overskudd støpes til masseljern':'Surplus is cast into pig iron',
 'Venter på torpedovogn':'Waiting for a torpedo car','{0} t/min råjern':'{0} t/min hot metal','Mangler {0}':'Missing {0}','Nok forsyning':'Supply OK','Mangler {0}anlegg':'Missing {0} plant',
 'Flaskehals: øsekranen':'Bottleneck: the ladle crane','Behandler':'Treating','Flaskehals: øseovn':'Bottleneck: ladle furnace','Venter på stål':'Waiting for steel',
 'Mangler kokiller!':'No moulds!','Flaskehals: blokkstøping':'Bottleneck: ingot casting','Stigstøper':'Bottom pouring','Støper':'Casting',
 'Bryteren står på Streng':'The switch is set to Caster','Auto: stålet går til strengen':'Auto: the steel goes to the caster',
 /* v7.6: the ladle car and both casting lines on auto */
 'Auto: tar overskuddet':'Auto: takes the surplus','Tappeautomatikk':'Tap automation','øsevogn':'ladle car','Øsevogna kommer':'Ladle car on its way','Under tappen – fylles':'Under the tap – filling','Under tappen – klar':'Under the tap – ready','Under tappen':'Under the tap','Kjører til øseovnen':'To the ladle furnace','I øseovnen':'In the ladle furnace','Kjører til øsestolen':'To the ladle stand','Henter tom øse':'Picking up an empty ladle','Kjører tom øse til tappen':'Empty ladle to the tap','{0} % i bruk':'{0} % busy','på øsestolen':'on the ladle stand','på øsevogna':'on the ladle car','Flaskehals: strenger':'Bottleneck: strands',
 'Støper · {0} strenger':'Casting · {0} strands','Støper · {0} strenger · {1} m/min':'Casting · {0} strands · {1} m/min','{0} av {1} strenger · {2} m/min':'{0} of {1} strands · {2} m/min','Støpefart {0} m/min ({1} % av maks)':'Casting speed {0} m/min ({1} % of max)','Venter på øsekranen':'Waiting for the ladle crane','Bryteren står på Blokk':'The switch is set to Ingots','Flaskehals':'Bottleneck','Valseprogram: Armering':'Mill program: Rebar',
 'Valseprogram: Valstråd':'Mill program: Wire rod','Emner går til salg (meny)':'Billets go to sale (menu)','Bær {0} hit':'Carry {0} here','Venter på {0}':'Waiting for {0}',
 /* goals */
 'skipet':'the skip','malmtoget':'the ore train','chargeringen':'the charging area','elektrodestativet':'the electrode rack','bunnplata':'the bottom plate',
 'kokillelageret':'the mould store','slaggplassen':'the slag yard','lastebilen':'the truck','lastebil 2':'truck 2','toget':'the train','kaia':'the quay',
 'gjennomvarmingsovnen':'the reheating furnace','nettverket':'the mesh welder','klipp og bøy':'cut & bend',
 'Bær {0} til {1}':'Carry {0} to {1}','Masovnen mangler malm':'The blast furnace is out of ore','Ovnen mangler skrap':'The furnace is out of scrap','Ovnen mangler elektroder':'The furnace is out of electrodes','Hent {0} fra malmlageret':'Fetch {0} from the ore yard','Hent {0} fra skraphaugen':'Fetch {0} from the scrap pile',
 'Hent {0} fra kokillelageret':'Fetch {0} from the mould store','Hent {0} ved bunnplata':'Fetch {0} at the bottom plate','Hent {0} fra slaggpotta':'Fetch {0} from the slag pot',
 'Hent {0} fra lageret':'Fetch {0} from the store','Hent {0}':'Fetch {0}',
 'Gå på <span>TAPP</span> for å tappe ovnen':'Step on <span>TAP</span> to tap the furnace','Selg støpeblokkene på <span>lastebilen</span>':'Sell the ingots at the <span>truck</span>',
 'Sett kokillene på <span>bunnplata</span>':'Put the moulds on the <span>bottom plate</span>','Bær varme kokiller til <span>kokillelageret</span>':'Carry hot moulds to the <span>mould store</span>',
 'Legg malmen i <span>skipet</span> – den går opp i masovnen':'Put the ore in the <span>skip</span> – it goes up into the blast furnace',
 'Legg skrapet i <span>{0}</span>':'Put the scrap in the <span>{0}</span>','skrapkassa':'scrap box','chargeringskassene':'charging boxes',
 'Hent <span>støpeblokkene</span>':'Pick up the <span>ingots</span>','Stigstøping: stålet stiger i kokillene!':'Bottom pouring: the steel rises in the moulds!',
 'Strippekranen løfter av kokillene':'The stripper crane lifts off the moulds','Blokkene størkner …':'The ingots are solidifying …',
 'Hent malm i <span>malmlageret</span>':'Fetch ore from the <span>ore yard</span>','Hent skrap fra <span>skraphaugen</span>':'Fetch scrap from the <span>scrap pile</span>',
 'Tapper stål i øsa!':'Tapping steel into the ladle!','Konverteren tippes: skrap og <span>råjern</span> chargeres':'The converter tilts: scrap and <span>hot metal</span> go in',
 'Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The converter blows air through the hot metal … <span>{0} °C</span>','Prøvetaking …':'Taking a sample …',
 'Venter på <span>råjern</span> fra masovnen ({0} t klart)':'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)',
 'Raffinerer … <span>{0} °C</span>':'Refining … <span>{0} °C</span>','Ovnen smelter … <span>{0} °C</span>':'The furnace is melting … <span>{0} °C</span>','Holdeovnen venter på stål fra anlegget':'The holding furnace is waiting for steel from the plant','Induksjonsovnen venter på jernplater':'The induction furnace is waiting for iron plates','Holdeovnen fylles … <span>{0} %</span>':'The holding furnace is filling … <span>{0} %</span>',
 'Mål: <span>Nytt verk</span> er klart':'Goal: <span>New Mill</span> is ready','Mål: tjen {0} → <span>Nytt verk</span>':'Goal: earn {0} → <span>New Mill</span>',
 'Mål: bygg <span>{0}</span> – gå på ruta':'Goal: build <span>{0}</span> – step on the pad','Mål: tjen {0} → <span>{1}</span>':'Goal: earn {0} → <span>{1}</span>',
 'Ovnen er klar – gå på TAPP':'The furnace is ready – step on TAP','Slaggpotta er full! {0} først':'The slag pot is full! {0} first','Ovnen står!':'The furnace has stopped!',
 'Slaggpotta er full – bær slagg til slaggplassen':'The slag pot is full – carry slag to the slag yard','fikser flaskehalsen':'fixes the bottleneck',
 'Ny stasjon bygget – oppgrader den: {0} · {1}':'New station built – upgrade it: {0} · {1}','Kjøp: {0} – {1}':'Buy: {0} – {1}','Hent {0} ved {1}':'Collect {0} at {1}','Neste: {0} – {1}':'Next: {0} – {1}',
 'Fullt utbygd! Tjen mest mulig.':'Fully built! Earn as much as you can.',
 /* HUD */
 'Fase {0} · Nivå {1}':'Phase {0} · Level {1}','chargerer':'charging','blåser {0} %':'blowing {0}%','venter på råjern':'waiting for hot metal','{0} %':'{0}%',
 'raffinerer':'refining','tapper snart':'tapping soon','tapper':'tapping','råjern {0} t':'hot metal {0} t','Slipp {0}':'Release {0}','Styr {0}':'Drive {0}',
 'skrapkran':'scrap crane','malmkran':'ore crane','øsekran':'ladle crane','magnetkran':'magnet crane','dobbel last':'double load','raskere':'faster',
 /* menu */
 'Lyd':'Sound','Maskinlyd og skritt':'Machines & footsteps','Vibrasjon':'Vibration','På':'On','Av':'Off','Automatiske transporter: videre eller salg':'Automatic transport: onward or sale','Hjelpere leverer til':'Helpers deliver to',
 'Beste pris':'Best price','Lastebil':'Truck','Tog':'Train','Priser per tonn (lastebil)':'Prices per tonne (truck)','Statistikk':'Statistics','Nullstill spillet':'Reset the game',
 'Nullstill':'Reset','Slette alt?':'Delete everything?','Ja, slett':'Yes, delete','Avbryt':'Cancel','Meny':'Menu','Zoom ut':'Zoom out','Zoom inn':'Zoom in',
 'Råjern → stålverket':'Hot metal → melt shop','Emner → gjennomvarming':'Billets → reheating','Armering → klipp og bøy':'Rebar → cut & bend','Bråkjøling → klipp og bøy':'Quench → cut & bend',
 'Valstråd → nettverk':'Wire rod → mesh welding','Videre':'Onward','spesialstål':'special steel','låst':'locked','Leveres nå til {0} · ×{1} lastebilprisen':'Delivering to the {0} now · ×{1} the truck price',
 'lastebil':'truck','tog':'train','kai':'quay',
 'Spilletid':'Play time','{0} t {1} min':'{0} h {1} min','Ovn':'Furnace','{0} t laget':'{0} t made','Charger tappet':'Heats tapped','Skrap smeltet':'Scrap melted',
 'Støpeblokker':'Ingots','Emner':'Billets','Utbytte blokk':'Ingot yield','Solgt':'Sold','Inntekt':'Income','Tjent totalt':'Earned in total','Ekspertise':'Expertise',
 'Du trenger mer inntekt i dette verket. Tjen <b>{0}</b> totalt for første ekspertisepoeng.':'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.',
 'Start nytt verk?':'Start a New Mill?','Start nytt verk':'Start New Mill',
 'Du bygger et nytt stålverk fra bunnen. Du får <b>+{0} ekspertise</b> – all inntekt blir <b>×{1}</b> for alltid.<br>Penger, stasjoner og oppgraderinger nullstilles.':'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.',
 /* start card + how to play */
 'Slik spiller du':'How to play','Vis':'Show','Start':'Start',
 'Del anonym spillstatistikk':'Share anonymous play stats','Tilbakemelding':'Feedback','Send':'Send',
 '{0}. Du overtar et lite jernverk: en koksmasovn og en Bessemer-konverter.':'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.',
 'Bær malm og skrap, stå på rutene for å kjøpe oppgraderinger og ansette hjelpere.':'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.',
 'Bygg verket ut gjennom over to hundre år med stålproduksjon – fra 1880 til Månen og asteroidene.':'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.',
 /* map */
 'KART':'MAP','Kart':'Map','Kart over linja':'Map of the line','Kart over produksjonslinja':'Map of the production line','Kartvisning':'Map view','Produktflyt':'Product flow',
 'Pengeflyt':'Money flow','Lukk kartet':'Close the map','Lukk':'Close','Linja fra skrap til salg':'The line from scrap to sale','Tilpass kartet':'Fit the map',
 'Malmlager':'Ore yard','Råjernsovn':'Iron furnace','Kalk / dolo':'Lime / dolo','Oksygen':'Oxygen','Skrapplass':'Scrap yard','kart§Stranggjuting':'Caster',
 'Blokkstøping':'Ingot casting','Gjennomvarming':'Reheating',
 'kart§BESSEMER':'BESSEMER','kart§SM':'OPEN HEARTH','kart§LD':'LD (BOF)','kart§EAF':'EAF','kart§UHP EAF':'UHP EAF','kart§BÅNDOVN':'CONVEYOR EAF','kart§MASOVN':'BLAST FURN.','kart§EL-RÅJERN':'EL. SMELTER',
 'Malm':'Ore','Råjern (flytende)':'Hot metal (liquid)','Skrap':'Scrap','Flytende stål':'Liquid steel','Slagg':'Slag',
 'nedlagt':'closed','neste bygg':'next build','neste · {0}':'next · {0}','{0} drift':'{0} to run','ut {0} t/min':'out {0} t/min','flaskehals':'bottleneck',
 'bil · tog · kai':'truck · train · quay','bil · tog':'truck · train','per min':'per min','ikke bygget':'not built','FLASKEHALS':'BOTTLENECK','VENTER':'WAITING',
 'målt · glidende snitt · per spillminutt':'measured · rolling average · per game minute','Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>':'Income <b>{0}</b> · Melting <b>{1} t/min</b>',
 'ingen flaskehals':'no bottleneck','Flaskehals: {0} – for liten kapasitet':'Bottleneck: {0} – too little capacity',
 'Råjernsverket ble lagt ned ved omleggingen. Stålet lages nå av skrap.':'The ironworks was closed at the conversion. Steel is now made from scrap.',
 '{0} masseljern ligger igjen for salg.':'{0} pig iron are left for sale.','Neste bygg: <b>{0}</b> · {1}. Bygges på ruta i tomta.':'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.',
 'Kapasitet':'Capacity','{0} t/min stål':'{0} t/min of steel','Ovnen vil':'Furnace wants','{0} t/min når den smelter':'{0} t/min while melting','Snitt bruk':'Avg. use',
 'Drift':'Running cost','{0} · kjøpes én gang':'{0} · paid once',
 'Mens ovnen smelter/blåser, trenger den mer enn anlegget klarer, så den går saktere. Snittet er lavere fordi ovnen også lader og tapper. Oppgrader anlegget til minst {0} t/min.':'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.',
 'Anlegget holder følge med ovnen. Snittet er lavere enn kapasiteten fordi ovnen også lader og tapper.':'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.',
 'Selges':'Sold','ingenting ennå':'nothing yet','Sum':'Total','{0} · {1} fra {2}':'{0} · {1} from {2}','mangler':'missing','Inn':'In','Ut':'Out',
 'Verdi inn {0} → ut {1}':'Value in {0} → out {1}','Utnyttelse':'Utilisation','Hjelpere':'Helpers','{0} av {1}':'{0} of {1}','Oppgr.':'Upgr.','kan kjøpes':'can be bought',
 'Hver oppgradering har sin egen rute i stasjonen – velg selv rekkefølgen. Låst = kommer med en senere ovn eller et nytt bygg.':'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.',
 /* canvas labels */
 'KURV':'BUCKET','KASSER':'BOXES','SKRAP':'SCRAP','BÅND':'BELT','AUTO':'AUTO','TAPP':'TAP','MALM':'ORE','TOG':'TRAIN','KAI':'QUAY','SLAGG':'SLAG','PLATE':'PLATE',
 'EMNER':'BILLETS','KVEILER':'COILS','STENGER':'BARS','ELEKTRODER':'ELECTRODES','KANALSTEIN':'RUNNER BRICKS','HETTEPULVER':'HOT-TOP','Kanalstein klar':'Runner bricks ready',
 'Murer kanaler …':'Laying runners …','KOKILLER · {0} klare':'MOULDS · {0} ready','{0} kjøles':'{0} cooling','{0} varme':'{0} hot','RÅJERN':'HOT METAL',
 'KOKS KJØPES INN':'COKE IS BOUGHT IN','KALDBLÅST':'COLD BLAST','SKIP':'SKIP','KRANFØRER':'CRANE DRIVER','OPERATØR':'OPERATOR','TAPPER':'TAPPER',
 'STOPP':'STOPPED','v§TAPPER':'TAPPING','KOKER':'BOILING','PRØVE':'SAMPLE','VARMER':'HEATING','FORSYNING':'SUPPLY','CHARGERER':'CHARGING','BLÅSER':'BLOWING',
 'SMELTER':'MELTING','RÅJERN?':'IRON?','LADER':'LOADING',
 /* short names for the phase chip */
 'fase§Masovn og Bessemer':'Iron & Bessemer','fase§LD-konverter':'LD converter','fase§El-råjernsovn':'El. smelter',
 /* info bubbles */
 'neste: {0}':'next: {0}','{0} av {1} t/min':'{0} of {1} t/min','betalt {0}':'paid {0}','Nå: {0}':'Now: {0}','Fylt {0}/{1} t':'Filled {0}/{1} t','Pris: lastebil ×{0}':'Price: truck ×{0}',
 '{0} å hente':'{0} to collect','{0} av {1} elektroder':'{0} of {1} electrodes','Kokiller {0}/{1}':'Moulds {0}/{1}','{0} klare · {1} kjøles':'{0} ready · {1} cooling',
 'Kø {0}/{1}':'Queue {0}/{1}','Slaggpotte {0}/{1}':'Slag pot {0}/{1}','{0} på lager':'{0} in store','{0} vogner':'{0} cars','{0} vogn':'{0} car','Trenger {0}.':'Needs {0}.','i ovnen {0} t':'in the furnace {0} t',
 'skrapkurv':'scrap bucket','Chargeringsbånd':'Charging conveyor','venter':'waiting','fylles':'filling','venter på kranen':'waiting for the crane','løftes':'being lifted',
 'i øseovnen':'in the ladle furnace','på øsetårnet':'on the ladle turret','støper':'casting',
 'Molten Mill spillområde. Dra eller bruk piltaster for å gå. Gå på rutene for å kjøpe. Trykk på ting for en forklaring.':'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.'
};
/* static DOM text (data-i = text key, data-ia = aria-label key; data-x / data-xa = the same, written in English) */
function applyLangDom(){try{for(const e of document.querySelectorAll('[data-i]'))e.textContent=t_(e.dataset.i);for(const e of document.querySelectorAll('[data-ia]'))e.setAttribute('aria-label',t_(e.dataset.ia));
 for(const e of document.querySelectorAll('[data-x]'))e.textContent=tx(e.dataset.x);for(const e of document.querySelectorAll('[data-xa]'))e.setAttribute('aria-label',tx(e.dataset.xa));
 document.documentElement.lang=NO_()?'nb':LANG==='pt'?'pt-BR':LANG;$('cur').hidden=!NO_()}catch(e){}}
/* switch language at once: DOM, HUD caches, cached canvas labels and pictures, the baked floor (zone plates), menu, map, info bubble.
   keep = the player chose it: remembered on this phone (localStorage 'molten.lng', not in the save) */
function setLang(l,keep){if(l!=='en'&&l!=='no'&&!LX_[l])return;LANG=l;LD=lxLoad(l);if(keep)try{localStorage.setItem('molten.lng',l)}catch(e){}
 langTabs();langFlush();lxFonts();if(typeof kitTexts==='function')kitTexts();if(keep)sfx('tick',300)}
function langFlush(){applyLangDom();try{if($('eracard').classList.contains('on')&&G.eraCard)eraCard();fitTabs()}catch(e){}for(const k in lastHud)delete lastHud[k];gCache={};hudT=0;for(const k in LABC)delete LABC[k];try{lkTrim(0)}catch(e){}try{for(const k in _avPl)delete _avPl[k];AV_.html=''}catch(e){}
 try{bakeFloor()}catch(e){}syncMenu();if(G.mapOn)renderMap();refreshInfo();try{langUi()}catch(e){}}
/* text on a canvas does not wait for its font: the Polish, Turkish and Russian letters are decoded first, then everything painted is made again */
function lxFonts(){const d=LD;if(!d||!document.fonts||!document.fonts.load)return;const t=[...new Set(Object.values(d.t).join(''))].filter(c=>c>'\u00ff'&&/\p{L}/u.test(c)).join('');if(!t)return;
 const F=[500,700,800].map(w=>w+' 16px Rubik').filter(f=>!document.fonts.check(f,t));if(F.length)Promise.all(F.map(f=>document.fonts.load(f,t))).then(()=>{if(LD===d)langFlush()},()=>{})}
