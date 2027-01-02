/* it. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check it */
/* Glossary, the same word everywhere:
   works/mill acciaieria · plant impianto · melt shop area fusoria · ironworks area ghisa · blast furnace altoforno · hot metal ghisa liquida · pig iron ghisa in pani
   BOF convertitore LD · open hearth forno Martin · EAF forno (elettrico) ad arco · conveyor EAF forno a nastro · electric smelter forno elettrico per ghisa · electric smelting furnace forno elettrico di fusione
   holding furnace forno di attesa · shaft furnace forno a tino · hot stoves torri Cowper · coke plant cokeria · sinter plant agglomerazione · off-gas fumi
   heat colata · to tap spillare, tapping spillaggio (the pad: SPILLA) · tapper spillatore · charge carica · ladle siviera · ladle furnace forno siviera · ladle turret torretta siviere · shroud tubo scaricatore
   tundish paniera · strand linea (the steel in it: barra) · mould (caster) cristallizzatore · ingot mould lingottiera · bottom pouring colata in sorgente · bottom plate piastra di base · runner bricks mattoni di canale · hot-top polvere esotermica
   caster colata continua · billet billetta · ingot lingotto · superheat surriscaldo · slag scoria · slag pot paiola · scrap rottame · scrap yard parco rottame · scrap bucket cesta · charging box cassa di carica
   crane gru (overhead crane carroponte) · conveyor nastro · reheating riscaldo · cooling bed placca di raffreddamento · rolling mill laminatoio · stand gabbia · roll cilindro · quench tempra · loop ansa · endless line linea continua
   rebar tondino · wire rod vergella (rotoli) · rebar mesh rete saldata · cut & bend taglio e piega · bent rebar tondino sagomato · rebar cage gabbia d'armatura · strip nastro · steel belt cinghia · coil (strip) coil · down-coiler aspo
   cell hall sala celle · tank house sala vasche · electrowinning elettroestrazione · iron plates lastre di ferro · launder canala · ore fines minerale fine
   buy pad riquadro · switch selettore · desk console · helper aiutante · mothballed a riposo · laid down fuori servizio · demolish demolire · restart riavviare · upgrade potenziamento · income entrate · bottleneck strozzatura · expertise esperienza */
I18N.add('it',{name:'Italiano',beta:true,dec:',',tho:'.',plural:'one',forms:{},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Più carico', // Større bæring
'Walk faster':'Passo più veloce', // Raskere gange
'Scrap supply':'Più rottame', // Skraptilførsel
'Scrap crane':'Gru rottame', // Skrapkran
'Bigger scrap box':'Cassa rottame più grande', // Større skrapkasse
'Scrap pile 2':'Cumulo di rottame 2', // Skraphaug 2
'Bigger magnet':'Magnete più grande', // Større magnet
'Bucket preheating':'Preriscal\u00addo ceste', // Kurvforvarming
'Scrap sorting':'Cernita del rottame', // Skrapsortering
'Bigger converter':'Converti\u00adtore più grande', // Større konverter
'Stronger blowing engine':'Soffiante più potente', // Sterkere blåsemaskin
'Faster tapping':'Spillaggio più veloce', // Raskere tapping
'Tapper':'Spillatore',
'Extra ladle':'Siviera extra', // Ekstra øse
'Bigger slag pot':'Paiola più grande', // Større slaggpotte
'Slag pot carrier':'Carro paiole', // Slaggbil
'Tap automation':'Spillaggio automatico', // Tappeautomatikk
'Lime & dolomite':'Calce e dolomite', // Kalk og dolo
'Oxygen plant':'Impianto ossigeno', // Oksygenanlegg
'Door lance':'Lancia da porta', // Dørlanse
'Electrode crane':'Gru elettrodi', // Elektrodekran
'Coal injection':'Iniezione di carbone', // Kullinjeksjon
'Bigger blast furnace':'Altoforno più grande', // Større masovn
'Ore supply':'Più minerale', // Malmtilførsel
'Ore crane':'Gru minerale', // Malmkran
'Bigger skip':'Skip più grande', // Større skip
'Bigger torpedo car':'Carro siluro più grande', // Større torpedovogn
'Extra torpedo car':'Carro siluro extra', // Ekstra torpedovogn
'Coke plant':'Cokeria', // Koksverk
'Hot stoves':'Torri Cowper', // Cowpere
'Sinter plant':'Agglome\u00adrazione', // Sinterverk
'Better metallurgy':'Metallurgia migliore', // Bedre metallurgi
'Faster treatment':'Trattamento più rapido', // Raskere behandling
'New ladle crane':'Nuova gru siviere', // Ny øsekran
'More moulds':'Più lingottiere', // Flere kokiller
'Bigger moulds':'Lingottiere più grandi', // Større kokiller
'Faster solidi\u00adfication':'Solidifi\u00adcazione più rapida', // Raskere størkning
'Faster mould crane':'Gru lingottiere veloce', // Raskere kokillekran
'Runner-brick store':'Mattoni di canale', // Kanalsteinlager
'Hot-top compound':'Polvere esotermica', // Varmholdsmasse
'More strands':'Più linee', // Flere strenger
'Casting speed':'Velocità di colata', // Støpefart
'Cutting torch':'Cannello da taglio', // Skjærebrenner
'Ladle turret (sequence)':'Torretta siviere (sequenza)', // Øsetårn (sekvens)
'Sales contract':'Contratto di vendita', // Salgsavtale
'Helper speed':'Aiutanti più veloci', // Hjelperfart
'Helper capacity':'Aiutanti più forti', // Hjelperkapasitet
'Night shift':'Turno di notte', // Nattskift
'Cleaning contract':'Contratto di pulizia', // Renholdsavtale
'Shift supervisor':'Capoturno', // Skiftleder
'Furnace capacity':'Capacità del forno', // Ovnskapasitet
'Walking-beam furnace':'Forno a longheroni', // Bjelkeovn
'Magnet crane':'Gru a magneti', // Magnetkran
'Hot charging':'Carica a caldo', // Varminnsetting
'Rolling speed':'Velocità laminatoio', // Valsefart
'Slit rolling':'Lamina\u00adzione slitting', // Splittvalsing
'Roller table to cut & bend':'Via a rulli per la piega', // Rullebane til klipp og bøy
'Quench capacity':'Capacità di tempra', // Bråkjølingskapasitet
'Finishing-block speed':'Blocco finitore veloce', // Finverksfart
'Cooling fans':'Ventilatori', // Kjølevifter
'Coil conveyor':'Trasporto rotoli', // Kveiletransport
'Welding speed':'Saldatura più veloce', // Sveisefart
'Bending speed':'Piegatura più veloce', // Bøyefart
'Rail contract':'Contratto ferroviario', // Togavtale
'Shipping contract':'Contratto navale', // Kaiavtale
'Tundish heating':'Paniera riscaldata', // Fordelervarme
'Slag detection':'Rilevatore di scoria', // Slaggvakt
'EM stirring':'Agitazione elettro\u00admagnetica', // EM-omrøring
'High-speed strand':'Linea ad alta velocità', // Hurtigstreng
'Inspection arch':'Arco di ispezione', // Inspeksjonsbue
'Product passport':'Passaporto prodotto', // Produktpass
'Endless line':'Linea continua', // Endeløs linje
'Line speed':'Velocità della linea', // Linjefart
'Loop buffer':'Riserva d\'ansa', // Sløyfebuffer
'Robot cell':'Cella robot', // Robotcelle
'Robot speed':'Robot più veloci', // Robotfart
'Slag to cement':'Scoria per cemento', // Slagg til sement
'District heating':'Teleriscal\u00addamento', // Fjernvarme
'CO₂ capture':'Cattura CO₂', // CO₂-fangst
'Digital twin':'Gemello digitale', // Digital tvilling
'Electrolysers':'Elettro\u00adlizzatori', // Elektrolysører
'H₂ storage':'Deposito H₂', // H₂-lager
'Bigger shaft furnace':'Forno a tino più grande', // Større sjaktovn
'Pellet supply':'Più pellet', // Pellettilførsel
'DRI conveyor':'Nastro DRI', // DRI-bånd
'More power (MW)':'Più potenza (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Carri siluro più grandi', // Større torpedovogner
'More cells':'Più celle', // Flere celler
'Rectifier':'Raddrizza\u00adtore', // Likeretter
'Anode robot':'Robot anodi', // Anoderobot
'O₂ compressor':'Compressore O₂', // O₂-kompressor
'Bigger transfer ladle':'Siviera di trasferi\u00admento più grande', // Større overføringsøse
'Extra transfer car':'Carro di trasferi\u00admento extra', // Ekstra overføringsvogn
'Induction power':'Potenza a induzione', // Induksjonseffekt
'Plasma power (MW)':'Potenza plasma (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Più torce al plasma', // Flere plasmabrennere
'Ore fines supply':'Più minerale fine', // Malmstøvtilførsel
'Steam condenser':'Conden\u00adsatore di vapore', // Dampkondensator
'More tanks':'Più vasche', // Flere elektrolysekar
'Current density':'Densità di corrente', // Strømtetthet
'Harvest robot':'Robot di raccolta', // Høsterobot
'Belt speed':'Velocità del nastro', // Båndfart
'Induction tundish':'Paniera a induzione', // Induksjonsfordeler
'Extra down-coiler':'Aspo extra', // Ekstra haspel
'Thinner gauge':'Spessore più sottile', // Tynnere bånd
'Pod speed':'Velocità capsule', // Kapselfart
'Tube vacuum':'Vuoto nel tubo', // Rørvakuum
'Launch cadence':'Ritmo dei lanci', // Oppskytningstakt
'Solar arrays':'Pannelli solari', // Solcellefelt
'Regolith excavators':'Escavatori di regolite', // Regolittgravere
'More reactors':'Più reattori', // Flere reaktorer
'Cargo landers':'Lander cargo', // Lastelandere
'Cutting lasers':'Laser da taglio', // Skjærelasere
'Magnetic separators':'Separatori magnetici', // Magnetseparatorer
'Induction melters':'Fusori a induzione', // Induksjonssmelter
'Return tugs':'Rimorchia\u00adtori di ritorno', // Returslepere
'Wall injectors':'Iniettori a parete', // Vegginjektorer
'Pellet plant':'Impianto pellet', // Pelletverk
'More boxes':'Più casse', // Flere kasser
'Bigger furnace':'Forno più grande', // Større ovn
'Stronger burners':'Bruciatori più potenti', // Sterkere brennere
'Faster refining':'Affinazione più rapida', // Raskere raffinering
'Stronger O₂ lance':'Lancia O₂ più potente', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Cesta più grande', // Større skrapkurv
'More power':'Più potenza', // Mer effekt
'More power (MVA)':'Più potenza (MVA)', // Mer effekt (MVA)
'Bigger belt':'Nastro più grande', // Større bånd
'Car speed':'Velocità del carro', // Vognfart
'Car capacity':'Capacità del carro', // Vognkapasitet
'Faster conveyor':'Nastro più veloce', // Raskere bånd
'Bigger plate wagons':'Carri lastre più grandi', // Større platevogner
'Extra plate wagon':'Carro lastre extra', // Ekstra platevogn
'Ore helper':'Aiutante minerale', // Malmhjelper
'Scrap helper':'Aiutante rottame', // Skraphjelper
'Crane operator':'Gruista', // Kranfører
'Furnace helper':'Aiutante forno', // Ovnshjelper
'Control-room operator':'Operatore sala controllo', // Kontrollromsoperatør
'Ingot helper':'Aiutante lingotti', // Blokkhjelper
'Teeming operator':'Operatore di colaggio', // Blokkoperatør
'Billet helper':'Aiutante billette', // Emnehjelper
'Caster operator':'Operatore di colata', // Strengoperatør
'Rolling-mill helper':'Aiutante laminatoio', // Valseverkshjelper
'Mill operator':'Operatore laminatoio', // Valseoperatør
'Quench helper':'Aiutante tempra', // Bråkjølingshjelper
'Quench operator':'Operatore di tempra', // Bråkjølingsoperatør
'Wire-rod helper':'Aiutante vergella', // Valstrådhjelper
'Wire-rod operator':'Operatore vergella', // Valstrådoperatør
'Mesh helper':'Aiutante reti', // Netthjelper
'Welding operator':'Operatore di saldatura', // Sveiseoperatør
'Bending helper':'Aiutante piegatura', // Bøyehjelper
'Bending operator':'Operatore di piegatura', // Bøyeoperatør
'DRI operator':'Operatore DRI', // DRI-operatør
'Cell operator':'Operatore celle', // Celleoperatør
'Plasma operator':'Operatore plasma', // Plasmaoperatør
'Tank operator':'Operatore vasche', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'MATERIE PRIME · GHISA', // FORSYNING · RÅJERN
'IRONMAKING':'AREA GHISA', // RÅJERNSVERK
'SCRAP YARD':'PARCO ROTTAME', // SKRAPPLASS
'SUPPLY · FURNACE':'MATERIE PRIME · FORNO', // FORSYNING · OVN
'MELT SHOP':'AREA FUSORIA', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'FORNO SIVIERA', // ØSEOVN
'INGOT CASTING':'COLATA IN LINGOTTI', // BLOKKSTØPING
'CONTINUOUS CASTER':'COLATA CONTINUA', // STRANGGJUTING
'SALE':'VENDITA', // SALG
'REHEATING':'RISCALDO', // GJENNOMVARMING
'ROLLING MILL':'LAMINATOIO', // VALSEVERK
'QUENCH LINE':'TEMPRA', // BRÅKJØLING
'WIRE ROD':'VERGELLA', // VALSTRÅD
'MESH WELDING':'RETI SALDATE', // NETTVERK
'SALE 2':'VENDITA 2', // SALG 2
'CUT & BEND':'TAGLIO E PIEGA', // KLIPP OG BØY
'SHIPPING':'SPEDIZIONI', // UTLASTING
'RESERVE PLOT':'LOTTO DI RISERVA', // RESERVETOMT
'CONTROL ROOM':'SALA CONTROLLO', // KONTROLLROM
'ENDLESS LINE':'LINEA CONTINUA', // ENDELØS LINJE
'CASTING TECH':'TECNICA DI COLATA', // STØPETEKNIKK
'BY-PRODUCTS':'SOTTOPRODOTTI', // BIPRODUKTER
'ROBOT CELLS':'CELLE ROBOT', // ROBOTCELLER
'HYDROGEN DRI':'DRI A IDROGENO', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'FORNO ELETTRICO DI FUSIONE', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ELETTROLISI DI OSSIDI FUSI', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'REATTORE AL PLASMA', // PLASMAREAKTOR
'ELECTROWINNING':'ELETTROESTRAZIONE', // KALD ELEKTROLYSE
'STRIP CASTING':'COLATA NASTRI', // BÅNDSTØPING
'SPACEPORT':'SPAZIOPORTO', // ROMHAVN
'LUNAR OPS':'BASE LUNARE', // MÅNEDRIFT
'ASTEROID OPS':'BASE ASTEROIDI', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'TERMINAL MAGLEV', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Il forno aspetta il rottame dalla gru',
'Production':'Produzione', // tab§Produksjon
'2× income':'2× entrate', // tab§2× inntekt
'Stats':'Dati', // tab§Statistikk
'Settings':'Opzioni', // tab§Innstillinger
'Pads':'Riquadri', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Trasporti {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Elimina la strozzatura: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Risparmia per {0}: mancano {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'Grazie per aver guardato!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>2× entrate per 10 minuti</b> è attivo.<br>Il tempo rimasto è indicato nel menu.',
'Doubled!':'Raddoppiato!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Hai ricevuto <b>+{0}</b> extra.<br>{1} in totale mentre eri via.',
'Welcome back':'Bentornato', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Mentre eri via l\'acciaieria ha guadagnato <b>{0}</b>.<br>Guardi un breve video per raddoppiare?',
'▶ Double it':'▶ Raddoppia', // ▶ Doble
'+{0} · doubled!':'+{0} · raddoppiato!', // +{0} · doblet!
'The mill is complete':'L\'acciaieria è completa', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 anni di acciaio – da Bessemer all\'elettroestrazione',
'Skip':'Salta', // Hopp over
'Heats':'Colate', // Charger
'Steel cast':'Acciaio colato', // Stål støpt
'Products sold':'Prodotti venduti', // Varer solgt
'CO₂ per tonne of steel':'CO₂ per tonnellata d\'acciaio', // CO₂ per tonn stål
'Mill no. {0}':'Acciaieria n. {0}', // Verk nr. {0}
'Your steel mill':'La tua acciaieria', // Ditt stålverk
'Keep running':'Continua a produrre', // Fortsett
'The ending':'Il finale', // Avslutningen
'{0} h {1} min':'{0} h {1} min', // {0} t {1} min
'{0} min':'{0} min',
'CO₂: {0} t per tonne of steel':'CO₂: {0} t per tonnellata d\'acciaio', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Ogni forno che hai costruito è ancora in piedi – dal convertitore Bessemer del 1880 al forno a induzione del 2050.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Avvia una nuova acciaieria e ottieni <b>+{0} esperienza</b>: tutte le entrate diventano ×{1}.',
'Earn {0} in total to start a new mill.':'Guadagna {0} in totale per avviare una nuova acciaieria.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'FORNO DI ATTESA', // HOLDEOVN
'INDUCTION FURNACE':'FORNO A INDUZIONE', // INDUKSJONSOVN
'Molten oxide electrolysis':'Elettrolisi di ossidi fusi', // Smelteelektrolyse
'Hydrogen plasma':'Plasma di idrogeno', // Hydrogenplasma
'Low-temperature electrowinning':'Elettroestrazione a bassa temperatura', // Kald elektrolyse
'Hydrogen plasma reactor':'Reattore al plasma di idrogeno', // Hydrogenplasma-reaktor
'Holding furnace':'Forno di attesa', // Holdeovn / fase§Holdeovn
'Induction furnace':'Forno a induzione', // Induksjonsovn
'Cell hall':'Sala celle', // Cellehall / fase§Cellehall
'Plasma reactor':'Reattore al plasma', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Sala vasche', // Karhall / fase§Karhall
'≈6 s':'≈6 s',
'HOLDING':'ATTESA', // kart§HOLDEOVN
'INDUCTION':'INDUZIONE', // kart§INDUKSJON
'Induction':'Induzione', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Una lunga sala di celle elettrolitiche: la corrente continua scinde il minerale di ferro in acciaio liquido e ossigeno.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Un forno a induzione nell\'area fusoria riceve l\'acciaio dalla sala celle e lo spilla nelle siviere di colata. Il convertitore LD va fuori servizio.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Il minerale fine viene soffiato in un arco di plasma di idrogeno: acciaio liquido e vapore acqueo. Riavvia gli elettrolizzatori per l\'idrogeno.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Il ferro si deposita in lastre dentro vasche calde. I robot raccolgono le lastre, che vengono fuse in un forno a induzione.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Il forno di attesa diventa un potente forno a induzione che fonde le lastre di ferro della sala vasche.',
'Iron plates':'Lastre di ferro', // Jernplater
'Oxygen':'Ossigeno', // Oksygen
'cells':'celle', // celler
'% running':'% in marcia', // % i drift
'O₂ price ×{0}':'Prezzo O₂ ×{0}', // O₂-pris ×{0}
'torches':'torce', // brennere
'+{0} % ore fines':'+{0}% minerale fine', // +{0} % malmstøv
'% water back':'% acqua recuperata', // % vann tilbake
'tanks':'vasche', // kar
'+{0} % plates':'+{0}% lastre', // +{0} % plater
'Resting – steel is made from ore':'A riposo – l\'acciaio nasce dal minerale', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'A riposo – calce e carbone non servono', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min H₂ al reattore al plasma', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Alimentazione: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'sala celle', // cellehallen
'plasma reactor':'reattore al plasma', // plasmareaktoren
'tank house':'sala vasche', // karhallen
'Waiting for plates':'In attesa di lastre', // Venter på plater
'The plate stack is full':'La pila di lastre è piena', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min lastre · {1} vasche', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Strozzatura: carri di trasferimento', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'In attesa dell\'area fusoria', // Venter på stålverket
'Bottleneck: ore fines':'Strozzatura: minerale fine', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Strozzatura: idrogeno', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min acciaio · {1} celle', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min acciaio · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'{0} t di acciaio rimaste nella vecchia linea vengono colate in lingotti',
'{0} is laid down – demolish it or leave it':'{0}: fuori servizio – demolisci o lascia dov\'è', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'L\'idrogeno va al reattore al plasma – il vapore viene condensato e l\'acqua torna agli elettrolizzatori',
'Cells':'Celle', // Celler
'{0} of {1} · {2} kA':'{0} di {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Cambio anodi', // Anodebytte
'{0} % running':'{0}% in marcia', // {0} % i drift
'{0} t/min sold':'{0} t/min vendute', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} torce', // {0} MW · {1} brennere
'Ore fines':'Minerale fine', // Malmstøv
'Water back':'Acqua recuperata', // Vann tilbake
'Tanks':'Vasche', // Kar
'Harvest':'Raccolta', // Høsting
'{0} t/min':'{0} t/min',
'On the cathodes':'Sui catodi', // På katodene
'Cars':'Carri', // Vogner
'{0} kA per cell':'{0} kA per cella', // {0} kA per celle
'{0} t in the launder':'{0} t nella canala', // {0} t i renna
'{0} % of the time running':'In marcia il {0}% del tempo', // {0} % av tiden i drift
'{0} t/min O₂':'{0} t/min O₂',
'{0} t/min in':'{0} t/min in entrata', // {0} t/min inn
'{0} % water back':'{0}% acqua recuperata', // {0} % vann tilbake
'{0} t/min H₂':'{0} t/min H₂',
'{0} t':'{0} t',
'Plate bin {0}/{1} t':'Deposito lastre {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Strozzatura: acqua per l\'elettrolisi', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Strozzatura: carri lastre', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Pronto – aspetta il forno di attesa', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Pronto – riavvia gli elettrolizzatori', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Pronto – aspetta il forno a induzione', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Strozzatura: robot di raccolta', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Strozzatura: vasche di elettrolisi', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: demolizione fatta – nessun lotto di riserva libero', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Gestisci la sala celle dalla console (+10% corrente)',
'You run the plasma reactor from the desk (+10 % power)':'Gestisci il reattore al plasma dalla console (+10% potenza)',
'You run the tank house from the desk (+10 % current)':'Gestisci la sala vasche dalla console (+10% corrente)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Al reattore al plasma serve idrogeno: riavvia gli elettrolizzatori nel vecchio impianto DRI.',
'Steel from ore and electricity':'Acciaio da minerale ed elettricità', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'La sala celle scinde il minerale di ferro con la corrente continua: l\'acciaio liquido si raccoglie sul fondo delle celle, l\'ossigeno sale agli anodi e viene venduto.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'I carri di trasferimento portano l\'acciaio a un forno di attesa a induzione nell\'area fusoria, che lo spilla nelle siviere di colata. Compra più celle e più corrente.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'Il convertitore LD, il forno elettrico di fusione e l\'impianto DRI sono fuori servizio. Tocca per chiudere.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Il minerale fine viene soffiato in un arco di plasma di idrogeno. Riduzione e fusione avvengono nello stesso reattore – ne escono acciaio liquido e vapore acqueo.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Gli elettrolizzatori del vecchio impianto DRI producono l\'idrogeno. Il condensatore ritrasforma il vapore in acqua e la rimanda indietro – un ciclo che puoi vedere.',
'The cell hall is laid down. Tap to close.':'La sala celle è fuori servizio. Tocca per chiudere.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Il minerale di ferro si scioglie in un bagno caustico a circa 110 °C e la corrente deposita ferro puro in lastre sui catodi. I robot raccolgono le lastre.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'I carri portano le lastre all\'area fusoria, dove il forno di attesa è ora un potente forno a induzione che le fonde. Adesso la strozzatura è il forno.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Il reattore al plasma e l\'impianto DRI sono fuori servizio. Tocca per chiudere.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Entrate <b>{0}</b> · Acciaio liquido <b>{1} t/min</b>',
'STEEL?':'ACCIAIO?', // STÅL?
'FILLING':'SI RIEMPIE', // FYLLES
'PLATES?':'LASTRE?', // PLATER?
'Hydrogen DRI':'DRI a idrogeno', // Hydrogen-DRI
'DRI CONVEYOR EAF':'FORNO A NASTRO DRI', // DRI-BÅNDOVN
'DRI EAF':'FORNO DRI', // kart§DRI-BÅNDOVN
'Electric smelting':'Fusione elettrica', // Elektrisk smelteovn
'Electric smelting furnace':'Forno elettrico di fusione', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Impianto DRI a idrogeno', // Hydrogen-DRI-anlegg
'Smelting furnace':'Forno di fusione', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'L\'elettrolisi produce l\'idrogeno che riduce i pellet di minerale in DRI. Il DRI caldo alimenta il forno a nastro.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Fonde il DRI in ghisa liquida verde. Riavvia il convertitore LD per affinarla.',
'Bigger rock cavern':'Caverna più grande', // Større fjellhall
'DRI share':'Quota DRI', // DRI-andel
'Pellet type':'Tipo di pellet', // Pellettype
'BF grade':'Altoforno', // sw§Masovn
'DR grade':'Da DRI', // sw§DR-grad
'Blast-furnace pellets':'Pellet da altoforno', // Masovnspellets
'DR-grade pellets':'Pellet da DRI', // DR-pellets
'Blast-furnace pellets (cheaper)':'Pellet da altoforno (più economici)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Caverna: deposito ×{0}', // Fjellhall: ×{0} lager
't H₂':'t H₂',
't/min':'t/min',
'+{0}% pellets':'+{0}% pellet', // +{0} % pellets
'Bottleneck: electrolysis':'Strozzatura: elettrolisi', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Strozzatura: deposito H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Strozzatura: forno a tino', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Strozzatura: pellet', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Strozzatura: nastro DRI', // Flaskehals: DRI-bånd
'DRI bin full':'Deposito DRI pieno', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min DRI · {1}% della carica', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} t/min DRI',
'Waiting for the LD converter':'In attesa del convertitore LD', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Strozzatura: potenza del forno (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'In attesa di DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'La ghisa liquida verde del forno elettrico di fusione va al convertitore con il carro siluro',
'The scrap on the conveyor goes back to the scrap yard':'Il rottame sul nastro torna al parco rottame',
'Rebuild':'Ricostruisci', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Obiettivo: <span>{0}</span> – sali sul riquadro', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Il forno elettrico di fusione ha bisogno del convertitore: la ghisa liquida verde va al convertitore LD con il carro siluro.',
'Hydrogen replaces coal':'L\'idrogeno sostituisce il carbone', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Gli elettrolizzatori producono idrogeno. Nel forno a tino l\'idrogeno riduce i pellet di minerale in spugna di ferro (DRI) – dal camino esce vapore acqueo, non CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Il DRI caldo viaggia su un nastro in galleria fino al nastro di carica e si mescola al rottame. Più DRI dà acciaio più pulito e meno CO₂ (prezzo verde migliore), ma richiede più potenza e calce. Regola la quota con il selettore.',
'The plant is run from the desk in the DRI plant. Tap to close.':'L\'impianto si gestisce dalla console nell\'impianto DRI. Tocca per chiudere.',
'Electric smelting furnace + LD converter':'Forno elettrico di fusione + convertitore LD', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Il forno elettrico di fusione trasforma il DRI in ghisa liquida verde con sei elettrodi in fila. La scoria esce di continuo a un\'estremità e viene venduta al cementificio.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'Il convertitore LD è di nuovo in marcia: i carri siluro gli portano la ghisa liquida e lui la soffia in acciaio con un po\' di rottame – proprio come prima. Ora vanno bene anche i pellet più economici.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Il forno a nastro è a riposo su un lotto di riserva. Tocca per chiudere.',
'the shaft furnace':'il forno a tino', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Gestisci il forno a tino dalla console (+10% DRI)',
'Pellet yard':'Parco pellet', // Pelletlager
'Hydrogen':'Idrogeno',
'Shaft furnace':'Forno a tino', // Sjaktovn
'Pellets':'Pellet',
'DRI (sponge iron)':'DRI (spugna di ferro)', // DRI (jernsvamp)
'Electrolysis':'Elettrolisi', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} MW · {1} t H₂/min',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · uscita {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · {2} t/min in entrata', // {0}/{1} t · {2} t/min inn
'Grade':'Qualità', // Kvalitet
'DRI bin':'Deposito DRI', // DRI-lager
'{0}% (set {1}%)':'{0}% (impostato {1}%)', // {0} % (satt {1} %)
'CO₂':'CO₂',
'{0} t/t steel':'{0} t/t acciaio', // {0} t/t stål
'Power':'Potenza', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min ghisa liquida', // {0} MW · {1} t/min råjern
'Torpedo cars':'Carri siluro', // Torpedovogner
'{0} × {1} t':'{0} × {1} t',
'store full':'deposito pieno', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t H₂ · uscita {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} di {1} t/min DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'Quota DRI {0}%', // DRI-andel {0} %
'{0} t in the furnace':'{0} t nel forno', // {0} t i ovnen
'Endless rebar':'Tondino continuo', // Endeløs armering
'Rebar cage':'Gabbia d\'armatura', // Armeringskurv
'endless rebar':'tondino continuo', // endeløs armering
'rebar cages':'gabbie d\'armatura', // armeringskurver
'Rebar cages':'Gabbie d\'armatura', // Armeringskurver
'Straight bars':'Barre dritte', // Rette stenger
'Robot cells':'Celle robot', // Robotceller
'By-products':'Sottoprodotti', // Biprodukter
'Cu {0} → {1} %':'Cu {0} → {1}%',
'Steadier superheat':'Surriscaldo più stabile', // Jevnere overheting
'Fewer defects':'Meno difetti', // Færre feilemner
'Finds and grinds defects':'Trova e mola i difetti', // Finner og sliper feil
'Green price +{0} %':'Prezzo verde +{0}%', // Grønn pris +{0} %
'Cast straight to rebar':'Dalla colata dritto al tondino', // Støp rett til armering
'Bends and welds cages':'Piega e salda le gabbie', // Bøyer og sveiser kurver
'Slag price ×{0}':'Prezzo scoria ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'Il calore del forno diventa guadagno', // Varme fra ovnen blir inntekt
't CO₂/t':'t CO₂/t',
'Ready for the endless line':'Pronto per la linea continua', // Klar for endeløs linje
'The line comes with the UHP furnace':'La linea arriva con il forno UHP', // Linja kommer med UHP-ovnen
'Waiting for the strand':'In attesa della linea di colata', // Venter på strengen
'Roll change – the loop takes the strand':'Cambio cilindri – l\'ansa assorbe la barra', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Barra più veloce delle gabbie – {0}% tagliato', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Paniera troppo calda – riduci la velocità di colata', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Troppo freddo – gli scaricatori si intasano', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Surriscaldo {0} °C · {1}% difetti', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'ΔT {0} °C',
'New order from a construction site – deliver within {0} min for a bonus':'Nuovo ordine da un cantiere – consegna entro {0} min per un bonus',
'Order delivered! Bonus +{0}':'Ordine consegnato! Bonus +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'L\'ordine è scaduto – nessuna penale', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'La linea inferiore ora entra dritta nella linea continua – senza taglio, placca di raffreddamento né forno di riscaldo.',
'Endless rebar → robot cells':'Tondino continuo → celle robot', // Endeløs armering → robotceller
'Site order #{0}':'Ordine cantiere n. {0}', // Byggeplassordre #{0}
'Bonus {0}':'Bonus {0}',
'Delivered! +{0}':'Consegnato! +{0}', // Levert! +{0}
'Expired – no penalty':'Scaduto – nessuna penale', // Gikk ut – ingen straff
'{0}/{1} t':'{0}/{1} t',
'CO₂ per tonne':'CO₂ per tonnellata', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t acciaio', // {0} t CO₂/t stål
'Green price':'Prezzo verde', // Grønn pris
'Billet defects':'Difetti delle billette', // Emnefeil
'Superheat':'Surriscaldo', // Overheting
'Copper in the scrap':'Rame nel rottame', // Kobber i skrapet
'Orders delivered':'Ordini consegnati', // Ordre levert
'{0} ground':'{0} molate', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Barra {0} · gabbie {1} t/min · ansa {2}%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}% in billette', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Paniera {0} °C · finestra 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}% difetti', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · prezzo verde ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}% · prezzo ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} dai sottoprodotti', // {0} i biprodukter
'Income ×{0}':'Entrate ×{0}', // Inntekt ×{0}
'{0} queued':'{0} in coda', // {0} i kø
'Ironworks':'Area ghisa', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: demolizione fatta · +{1} t di rottame al parco',
'{0} is restarted':'{0}: di nuovo in marcia', // {0} startes igjen
'Demolish':'Demolisci', // Riv
'Restart':'Riavvia', // Start igjen
'+{0} t scrap':'+{0} t rottame', // +{0} t skrap
'Needed now':'Serve adesso', // Trengs nå
'Locked':'Bloccato', // Låst
'Locked – a later furnace needs it':'Bloccato – servirà a un forno futuro', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: a riposo su un lotto di riserva – demolisci o lascia dov\'è',
'{0} pig iron sold · +{1}':'{0} pani di ghisa venduti · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Vai in sala controllo e manovra tu il forno (+10% potenza)',
'the furnace':'il forno', // ovnen
'the caster':'la colata continua', // strengen
'The automation takes over again':'L\'automazione riprende il controllo', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Manovri il forno dalla console (+10% potenza, spillaggio immediato)',
'You run the caster from the desk (+15 % casting speed)':'Manovri la colata continua dalla console (+15% velocità di colata)',
'From now on the plant runs from control rooms':'D\'ora in poi l\'impianto si comanda dalle sale controllo', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Gru, nastri e carri spostano rottame, scoria, billette e prodotti finiti. Nessuno trasporta più a mano.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'I tuoi aiutanti diventano operatori alle console. Tu passi da una console all\'altra e prendi il controllo del forno, della colata continua o di una gru toccando la sua console – i potenziamenti si comprano sempre sui riquadri.',
'The old plant is still standing, mothballed. Tap to close.':'Il vecchio impianto è ancora lì, a riposo. Tocca per chiudere.',
'MOTHBALLED':'A RIPOSO', // LAGT NED
'FURNACE':'FORNO', // OVN
'LADLE CRANE':'GRU SIVIERE', // ØSEKRAN
'CASTER':'COLATA CONT.', // STRENG
'CRANE PULPIT':'CONSOLE GRU', // KRANPULT
'DESK':'CONSOLE', // PULT
'LOCKED':'BLOCCATO', // LÅST
'Operators {0} of {1}':'Operatori {0} di {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} carri: {1}', // {0} vogner ved {1}
'load {0} pcs':'carico {0} pz', // last {0} stk
'upkeep {0}':'manutenzione {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Bloccato · nessun forno ne ha ancora bisogno', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} operatori', // {0} operatører
'You are in control':'Hai il controllo', // Du styrer
'Automatic':'Automatico', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'A riposo: {0} · manutenzione {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'SCIVOLO', // SJAKT
'charging crane':'gru di carica', // chargeringskran
'Bottleneck: charging conveyor':'Strozzatura: nastro di carica', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Strozzatura: gru di carica', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Strozzatura: rottame', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'La gru di carica distribuisce il rottame su tutto il tratto di carica – nessuno deve più portarlo a mano.',
'{0} t/min into the furnace':'{0} t/min nel forno', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Rottame in entrata: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Fumi al forno: circa {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Fumi alla captazione: circa {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Ultima misura: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'In attesa della prima misura', // Venter på første måling
'{0} readings':'{0} misure', // {0} målinger
'Slag {0}/{1}':'Scoria {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Presa {0} t', // Løft {0} t
'Crane':'Gru', // Kran
'Conveyor':'Nastro', // Bånd
'Preheating':'Preriscaldo', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · presa {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · max {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'La gru non riesce a tenere piena la linea – compra Gru rottame o Magnete più grande.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'La linea è piena ma il nastro è troppo lento – compra Nastro di carica più veloce.',
'The scrap yard is empty – buy Scrap supply.':'Il parco rottame è vuoto – compra Più rottame.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Tubo scaricatore inserito', // Skjermrør på
'Shroud parked':'Tubo scaricatore in sosta', // Skjermrør parkert
'Steel level {0} %':'Livello acciaio {0}%', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} billette sulla placca di raffreddamento', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} linee su {1} in uso', // {0} av {1} strenger i bruk
'ELECTRIC':'FORNO EL.', // EL-OVN
'BLAST FURNACE':'ALTOFORNO', // MASOVN
'CLOSED':'CHIUSO', // NEDLAGT
'PLOT':'LOTTO', // TOMT
'SCRAP PILE 2':'CUMULO 2', // SKRAPHAUG 2
'BESSEMER':'BESSEMER', // kart§BESSEMER
'OPEN HEARTH':'MARTIN', // SM-OVN / kart§SM
'LD CONVERTER':'CONV. LD', // LD-KONVERTER
'ARC FURNACE':'FORNO AD ARCO', // LYSBUEOVN
'UHP ARC FURNACE':'FORNO UHP', // UHP-LYSBUEOVN
'CONVEYOR EAF':'FORNO A NASTRO', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'FORNO GHISA EL.', // EL-RÅJERNSOVN
'Pig iron':'Ghisa in pani', // Masseljern
'Ingot':'Lingotto', // Støpeblokk
'Billet':'Billetta', // Emne
'Rebar':'Tondino', // Armeringsstål / Armering
'Quenched rebar':'Tondino temprato', // Bråkjølt armering
'Wire rod':'Vergella', // Valstråd
'Rebar mesh':'Rete saldata', // Armeringsnett
'Bent rebar':'Tondino sagomato', // Bøyd armering
'Slag (aggregate)':'Scoria (inerti)', // Slagg (pukk)
'scrap':'rottame', // skrap
'ore':'minerale', // malm
'pig iron':'ghisa in pani', // masseljern
'slag':'scoria', // slagg
'electrodes':'elettrodi', // elektroder
'moulds':'lingottiere', // kokiller
'hot moulds':'lingottiere calde', // varme kokiller
'runner bricks':'mattoni di canale', // kanalstein
'hot-top compound':'polvere esotermica', // varmholdsmasse
'ingots':'lingotti', // støpeblokker
'billets':'billette', // emner
'rebar':'tondino', // armeringsstål / armering
'wire rod':'vergella', // valstråd
'rebar mesh':'reti saldate', // armeringsnett
'bent rebar':'tondino sagomato', // bøyd armering
'bars':'barre', // stenger
'Bessemer converter':'Convertitore Bessemer', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Forno Martin-Siemens', // Siemens-Martin-ovn
'LD (BOF) converter':'Convertitore LD (BOF)', // LD-konverter
'Electric arc furnace':'Forno elettrico ad arco', // Lysbueovn
'UHP electric arc furnace':'Forno elettrico ad arco UHP', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Forno ad arco a nastro', // Båndchargert ovn
's blow':'s soffiaggio', // s blåsing
'MW gas':'MW gas', // MW gass
'≈20 min':'≈20 min',
'≈8 h':'≈8 h', // ≈8 t
'≈40 min':'≈40 min',
'≈2 h':'≈2 h', // ≈2 t
'<60 min':'<60 min',
'lime/dolomite':'calce/dolomite', // kalk/dolo
'oxygen':'ossigeno', // oksygen
'coal':'carbone', // kull
'coke':'coke', // koks
'hot stoves':'torri Cowper', // cowpere
'Coke blast furnace':'Altoforno a coke', // Koksmasovn
'Electric iron smelter':'Forno elettrico per ghisa', // Elektrisk råjernsovn
'Open hearth':'Forno Martin', // SM-ovn
'Ladle furnace':'Forno siviera', // Øseovn
'Caster':'Colata cont.', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Colata continua', // Stranggjuting
'Rolling mill':'Laminatoio', // Valseverk
'Electric smelter':'Forno ghisa el.', // El-råjernsovn
'Railway':'Ferrovia', // Jernbane
'Conversion':'Riconversione', // Omlegging
'Conversion: arc furnace':'Riconversione: forno ad arco', // Omlegging: lysbueovn
'UHP furnace':'Forno UHP', // UHP-ovn
'Quench line':'Tempra', // Bråkjøling
'Mesh welding':'Reti saldate', // Nettverk
'Conveyor charging':'F. a nastro', // Båndchargering
'Cut & bend':'Taglio e piega', // Klipp og bøy
'Quay':'Molo', // Kai
'Blast furnace & Bessemer':'Altoforno e Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Ghisa liquida e rottame caricati in casse – colate più grandi, ma serve la calce.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Alligazione e controllo della temperatura in siviera danno più qualità e un prezzo più alto.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Ossigeno puro soffiato dall\'alto con una lancia. Soprattutto ghisa liquida, poco rottame.',
'Same price, but 97% yield instead of about 85%.':'Stesso prezzo, ma resa del 97% invece di circa 85%.',
'Reheating furnace and rolling line: billets become rebar.':'Forno di riscaldo e linea di laminazione: le billette diventano tondino.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Tre elettrodi Söderberg e tetto chiuso. Il coke fa solo da riducente – l\'energia è elettrica.',
'The train pays more per tonne than the truck.':'Il treno paga più del camion per ogni tonnellata.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'L\'area ghisa chiude. L\'acciaio si fa dal rottame in un forno elettrico ad arco.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Pannelli raffreddati ad acqua, un grande trasformatore, lance O₂ e iniezione di carbone.',
'Quenching gives B500 rebar without expensive alloys.':'La tempra dà tondino B500 senza leghe costose.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Blocco finitore, testa formaspire e trasportatore di raffreddamento. Con un camion tutto suo.',
'Wire rod is welded into rebar mesh.':'La vergella viene saldata in reti per cemento armato.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Carica continua attraverso un tunnel di preriscaldo, con bagno sempre piatto.',
'Rebar cut and bent to order for each building project.':'Tondino tagliato e piegato su misura per ogni cantiere.',
'Ships pay the best price, for export.':'Le navi pagano il prezzo migliore, per l\'export.', // Skip gir best pris for eksport.
'More charging boxes':'Più casse di carica', // Flere chargeringskasser
'Faster charging conveyor':'Nastro di carica più veloce', // Raskere chargeringsbånd
'Wall-mounted injectors':'Iniettori a parete', // Veggmonterte injektorer
'Door lance manipulator':'Manipolatore lancia da porta', // Dørlansemanipulator
'Bigger charging belt':'Nastro di carica più grande', // Større chargeringsbånd
'Ready for the next heat':'Pronto per la prossima colata', // Klar for neste charge
'The ladle crane is on its way':'La gru siviere sta arrivando', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Pronto – una carica completa aspetta il forno', // Klar – full charge til ovnen
'The torpedo car is on its way':'Il carro siluro sta arrivando', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Piena capacità – qui è tutto al massimo', // Full kapasitet – alt her er maks oppgradert
'maglev':'maglev',
'Zoom in to see and buy upgrades':'Ingrandisci per vedere e comprare i potenziamenti', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'PULISCI', // VASK
'The cleaning crew is on its way: {0}':'La squadra di pulizia sta arrivando: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Acciaieria in ordine: +3% entrate per 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'L\'acciaieria è pulita', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'L\'acciaieria va al <b>{0}%</b> di quanto può dare il forno',
'Held back by <b class="bad">{0}</b>':'A frenare è: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Frena l\'acciaieria: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Compra <b>{0}</b> ({1}) – così elimini la strozzatura qui.',
'Go there':'Vai lì', // Gå dit
'Everything runs, but {0} is waiting':'Tutto è in marcia, ma c\'è chi aspetta: {0}', // Alt går, men {0} venter
'Everything flows':'Tutto scorre', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Risparmia per la prossima costruzione: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Potenzia il forno per fare più acciaio.', // Oppgrader ovnen for å lage mer stål.
'holding back':'frena', // bremser
'running fine':'va bene', // går fint
'Buy {0}':'Compra {0}', // Kjøp {0}
'YOU':'TU', // DEG
'The numbers are tonnes per minute out of each station.':'I numeri sono le tonnellate al minuto in uscita da ogni stazione.',
'Product or money':'Prodotto o soldi', // Produkt eller penger
'Simple':'Semplice', // Enkel
'Tiles':'Tessere', // Fliser
'Works':'Mappa', // Verket
'Line':'Linea', // Linje
'Flow width':'Flusso', // Flytbredde
'Load':'Carico', // Belastning
'Got it':'Capito', // Skjønner
'You carry {0} of {1}':'Porti {0} di {1}', // Du bærer {0} av {1}
'{0} t in all':'{0} t in tutto', // {0} t til sammen
'Hide':'Nascondi', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'I punti mostrano come va ogni stazione: verde va bene, giallo aspetta qualcosa, rosso frena tutta l\'acciaieria. La scheda in alto dice cosa fare.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Una tessera per stazione, nell\'ordine in cui passa l\'acciaio. La barra mostra quanta capacità è in uso.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'I capannoni sono dove si trovano nell\'acciaieria. Il colore indica il loro stato, le linee dove va l\'acciaio, e il punto sei tu.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Linee spesse vogliono dire tanto flusso. In alto passi da prodotto a soldi.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'Il fiume è l\'acciaio lungo la linea: più è largo, più ne passa. Dove si restringe c\'è la strozzatura.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Barra piena: la stazione lavora al massimo. Quasi vuota: aspetta qualcosa da chi la precede.',
'The cleaning crew washes {0} halls':'La squadra di pulizia lava {0} {0|capannone|capannoni}', // Vaskelaget vasker {0} haller
'Boss':'Capo', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'I capi fanno il giro dell\'acciaieria con la cartellina in mano. Non lavorano, ma tengono d\'occhio tutto.',
'Not enough money ({0})':'Soldi insufficienti ({0})', // For lite penger ({0})
'Cleans every {0} min':'Pulisce ogni {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'Il nuovo impianto parte dal livello {0}', // Det nye anlegget starter på nivå {0}
'pcs':'pz', // stk
'+{0}% speed':'+{0}% velocità', // +{0} % fart
'+{0}% capacity':'+{0}% capacità', // +{0} % kapasitet
'+{0}% scrap':'+{0}% rottame', // +{0} % skrap
'Fetches by itself':'Preleva da solo', // Henter selv
'boxes':'casse', // kasser
'+{0}% box':'+{0}% cassa', // +{0} % kasse
'+{0}% bucket':'+{0}% cesta', // +{0} % kurv
'−{0}% time':'−{0}% tempo', // −{0} % tid
'Taps the furnace for you':'Spilla il forno per te', // Tapper ovnen for deg
'ladles':'siviere', // øser
'Empties by itself':'Si svuota da sola', // Tømmer selv
'Refills by itself':'Si riempie da solo', // Fyller selv
'Build the plant':'Costruisci l\'impianto', // Bygg anlegget
'+{0}% O₂':'+{0}% O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0}% kWh/t', // −{0} % kWh/t
'Faster set-up':'Preparazione più rapida', // Raskere oppsett
'Less crop loss':'Meno sfridi', // Mindre kapp
'+{0}% yield':'+{0}% resa', // +{0} % utbytte
'Sequence casting':'Colata in sequenza', // Sekvensstøping
'Moves by itself':'Sposta da sola', // Flytter selv
'Roller table':'Via a rulli', // Rullebane
'+{0}% price':'+{0}% prezzo', // +{0} % pris
'+{0}% all buyers':'+{0}% tutti i clienti', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0}% laminazione', // +{0} % valsefart
'+{0}% power':'+{0}% potenza', // +{0} % effekt
'+{0}% hot metal':'+{0}% ghisa liquida', // +{0} % råjern
'+{0}% ore':'+{0}% minerale', // +{0} % malm
'cars':'carri', // vogner
'{0} → {1}% iron':'{0} → {1}% ferro', // {0} → {1} % jern
'Hot metal':'Ghisa liquida', // Råjern
'Casting':'Colata', // Støping / Støper
'Mill program':'Programma laminatoio', // Valseprogram
'Auto':'Auto',
'Ingots':'Lingotti', // Blokk / Støpeblokker
'Both':'Entrambi', // Begge
'Melt shop':'Area fusoria', // Stålverk
'Sale':'Vendita', // Salg
'ONWARD':'AVANTI', // VIDERE
'Build: {0}':'Costruisci: {0}', // Bygg: {0}
'New Mill':'Nuova acciaieria', // Nytt verk
'Helpers {0} of {1}':'Aiutanti {0} di {1}', // Hjelpere {0} av {1}
'MAX':'MAX', // MAKS
'Level {0}/{1}':'Livello {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Fase {0} · nuova stazione', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} esperienza', // +{0} ekspertise
'Earn {0} in total':'Guadagna {0} in totale', // Tjen {0} totalt
'TAP':'SPILLA', // TRYKK / TAPP
'NEXT':'AVANTI', // NESTE
'READY':'PRONTO', // KLAR
'The charging area is full':'L\'area di carica è piena', // Chargeringen er full
'Nowhere to deliver':'Nessun posto dove consegnare', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Paiola piena – il forno è fermo!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – PRONTO!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Pronto per lo spillaggio! Sali su SPILLA', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Colata {0}: {1} t di acciaio', // Charge {0}: {1} t stål
'Quality ×{0}':'Qualità ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Acciaio rimasto nei canali: −{0}%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} lingotti', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'La gru minerale ora preleva il minerale da sola.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'La gru rottame ora preleva il rottame da sola.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0} – acquisto fatto!', // {0} – kjøpt!
'New furnace: {0}!':'Nuovo forno: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Nessuna energia esterna – il calore viene dall\'ossidazione',
'tap-to-tap {0} in real life':'durata colata {0} nella realtà', // tap-til-tap {0}
'needs {0}':'serve: {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'La carica: {0}–{1}% ghisa liquida, il resto rottame',
'New iron furnace: {0}!':'Nuovo forno per ghisa: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'{0}: costruzione finita!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'La riconversione: l\'area ghisa chiude – d\'ora in poi solo rottame e arco elettrico',
'{0} pig iron are ready for sale at the ore train':'{0} pani di ghisa pronti per la vendita al treno del minerale',
'The ore helpers get new jobs · +{0} refunded':'Gli aiutanti del minerale cambiano lavoro · +{0} rimborsati', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Nuova acciaieria! Entrate ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Nuova partita iniziata', // Nytt spill startet
'No empty ladle under the tap':'Nessuna siviera vuota sotto lo spillaggio', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Serve una siviera vuota sotto lo spillaggio', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Acciaieria al livello {0}! Bonus +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'La gru lavora di nuovo da sola', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Stai manovrando: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Mentre eri via: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Nuova acciaieria! Ora parti direttamente dal minerale: altoforno, carri siluro e convertitore Bessemer.',
'Starting bonus from your previous mill: +{0}':'Bonus iniziale dall\'acciaieria precedente: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Fase 1: altoforno e convertitore Bessemer', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Tocca qualsiasi cosa per una spiegazione', // Trykk på hva som helst for en forklaring
'All rights reserved':'Tutti i diritti riservati', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Tieni premuto su qualsiasi cosa per una spiegazione', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Tocca per camminare · scorri per guardarti intorno', // Trykk for å gå · sveip for å se deg rundt
'presents':'presenta', // presenterer
'Drag anywhere to walk':'Trascina ovunque per camminare', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Strozzatura: rottame al forno', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Cassa rottame piena (un po\' di rottame freddo)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Carica piena', // Chargering full
'Bottleneck: ladle ({0})':'Strozzatura: siviera ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Strozzatura: siviera', // Flaskehals: øse
'ingot casting':'colata in lingotti', // blokkstøping
'caster':'colata continua', // streng
'ladle furnace':'forno siviera', // øseovn
'queue':'coda', // kø
'crane':'gru', // kran
'Ready – step on TAP':'Pronto – sali su SPILLA', // Klar – gå på TAPP
'Bottleneck: {0}':'Strozzatura: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Strozzatura: manca {0}', // Flaskehals: {0} mangler
'Waiting for electrodes':'In attesa di elettrodi', // Venter på elektroder
'Hot metal goes to sale (switch)':'La ghisa liquida va in vendita (selettore)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'In attesa di ghisa liquida', // Venter på råjern
'Bottleneck: the furnace':'Strozzatura: il forno', // Flaskehals: ovnen
'Waiting for scrap':'In attesa di rottame', // Venter på skrap
'Waiting for an empty ladle':'In attesa di una siviera vuota', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Strozzatura: si aspetta una siviera', // Flaskehals: venter på øse
'Charging':'Carica', // Chargerer
'Refining':'Affinazione', // Raffinerer
'Tapping soon':'Presto si spilla', // Tapper snart
'Tapping':'Spillaggio', // v§Tapper
'Blowing':'Soffiaggio', // Blåser
'Switch: hot metal to sale':'Selettore: ghisa liquida in vendita', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Strozzatura: minerale al forno', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Strozzatura: carri siluro', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Strozzatura: potenza del forno (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Strozzatura: l\'altoforno', // Flaskehals: masovnen
'Waiting for ore':'In attesa di minerale', // Venter på malm
'Surplus is cast into pig iron':'Il surplus si cola in pani di ghisa', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'In attesa di un carro siluro', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min ghisa liquida', // {0} t/min råjern
'Missing {0}':'Manca {0}', // Mangler {0}
'Supply OK':'Materie prime OK', // Nok forsyning
'Missing {0} plant':'Manca l\'impianto: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Strozzatura: la gru siviere', // Flaskehals: øsekranen
'Treating':'Trattamento', // Behandler
'Bottleneck: ladle furnace':'Strozzatura: forno siviera', // Flaskehals: øseovn
'Waiting for steel':'In attesa di acciaio', // Venter på stål
'No moulds!':'Mancano lingottiere!', // Mangler kokiller!
'Bottleneck: ingot casting':'Strozzatura: colata in lingotti', // Flaskehals: blokkstøping
'Bottom pouring':'Colata in sorgente', // Stigstøper
'The switch is set to Caster':'Il selettore è su Colata cont.', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto: l\'acciaio va alla colata continua', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto: prende il surplus', // Auto: tar overskuddet
'ladle car':'carro siviera', // øsevogn
'Ladle car on its way':'Carro siviera in arrivo', // Øsevogna kommer
'Under the tap – filling':'Sotto lo spillaggio – si riempie', // Under tappen – fylles
'Under the tap – ready':'Sotto lo spillaggio – pronta', // Under tappen – klar
'Under the tap':'Sotto lo spillaggio', // Under tappen
'To the ladle furnace':'Verso il forno siviera', // Kjører til øseovnen
'In the ladle furnace':'Nel forno siviera', // I øseovnen
'To the ladle stand':'Verso il supporto siviere', // Kjører til øsestolen
'Picking up an empty ladle':'Preleva una siviera vuota', // Henter tom øse
'Empty ladle to the tap':'Siviera vuota allo spillaggio', // Kjører tom øse til tappen
'{0} % busy':'{0}% occupata', // {0} % i bruk
'on the ladle stand':'sul supporto siviere', // på øsestolen
'on the ladle car':'sul carro siviera', // på øsevogna
'Bottleneck: strands':'Strozzatura: linee', // Flaskehals: strenger
'Casting · {0} strands':'In colata · {0} {0|linea|linee}', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'In colata · {0} {0|linea|linee} · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} linee su {1} · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Velocità di colata {0} m/min ({1}% del max)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'In attesa della gru siviere', // Venter på øsekranen
'The switch is set to Ingots':'Il selettore è su Lingotti', // Bryteren står på Blokk
'Bottleneck':'Strozzatura', // Flaskehals
'Mill program: Rebar':'Programma laminatoio: Tondino', // Valseprogram: Armering
'Mill program: Wire rod':'Programma laminatoio: Vergella', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Le billette vanno in vendita (menu)', // Emner går til salg (meny)
'Carry {0} here':'Porta qui: {0}', // Bær {0} hit
'Waiting for {0}':'In attesa di {0}', // Venter på {0}
'the skip':'lo skip', // skipet
'the ore train':'il treno del minerale', // malmtoget
'the charging area':'l\'area di carica', // chargeringen
'the electrode rack':'la rastrelliera elettrodi', // elektrodestativet
'the bottom plate':'la piastra di base', // bunnplata
'the mould store':'il deposito lingottiere', // kokillelageret
'the slag yard':'il parco scoria', // slaggplassen
'the truck':'il camion', // lastebilen
'truck 2':'il camion 2', // lastebil 2
'the train':'il treno', // toget
'the quay':'il molo', // kaia
'the reheating furnace':'il forno di riscaldo', // gjennomvarmingsovnen
'the mesh welder':'la saldatrice per reti', // nettverket
'cut & bend':'il taglio e piega', // klipp og bøy
'Carry {0} to {1}':'Porta {0} → {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'L\'altoforno è senza minerale', // Masovnen mangler malm
'The furnace is out of scrap':'Il forno è senza rottame', // Ovnen mangler skrap
'The furnace is out of electrodes':'Il forno è senza elettrodi', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Prendi {0} dal parco minerale', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Prendi {0} dal cumulo di rottame', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Prendi {0} dal deposito lingottiere', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Prendi {0} dalla piastra di base', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Prendi {0} dalla paiola', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Prendi {0} dal deposito', // Hent {0} fra lageret
'Fetch {0}':'Prendi {0}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Sali su <span>SPILLA</span> per spillare il forno', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Vendi i lingotti al <span>camion</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Metti le lingottiere sulla <span>piastra di base</span>',
'Carry hot moulds to the <span>mould store</span>':'Porta le lingottiere calde al <span>deposito lingottiere</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Metti il minerale nello <span>skip</span> – sale fino all\'altoforno',
'Put the scrap in the <span>{0}</span>':'Metti il rottame qui: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'cassa rottame', // skrapkassa
'charging boxes':'casse di carica', // chargeringskassene
'Pick up the <span>ingots</span>':'Prendi i <span>lingotti</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Colata in sorgente: l\'acciaio sale nelle lingottiere!',
'The stripper crane lifts off the moulds':'La gru stripper sfila le lingottiere', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'I lingotti si solidificano …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Prendi il minerale dal <span>parco minerale</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Prendi il rottame dal <span>cumulo di rottame</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'L\'acciaio scende in siviera!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Il convertitore si inclina: entrano rottame e <span>ghisa liquida</span>',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Il convertitore soffia aria nella ghisa liquida … <span>{0} °C</span>',
'Taking a sample …':'Prelievo del campione …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'In attesa di <span>ghisa liquida</span> dall\'altoforno ({0} t pronte)',
'Refining … <span>{0} °C</span>':'Affinazione … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Il forno fonde … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Il forno di attesa aspetta l\'acciaio dall\'impianto',
'The induction furnace is waiting for iron plates':'Il forno a induzione aspetta le lastre di ferro',
'The holding furnace is filling … <span>{0} %</span>':'Il forno di attesa si riempie … <span>{0}%</span>',
'Goal: <span>New Mill</span> is ready':'Obiettivo: <span>Nuova acciaieria</span> disponibile', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Obiettivo: guadagna {0} → <span>Nuova acciaieria</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Obiettivo: costruisci <span>{0}</span> – sali sul riquadro',
'Goal: earn {0} → <span>{1}</span>':'Obiettivo: guadagna {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Il forno è pronto – sali su SPILLA', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'La paiola è piena! Prima: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Il forno è fermo!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'La paiola è piena – porta la scoria al parco scoria',
'fixes the bottleneck':'elimina la strozzatura', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Nuova stazione costruita – potenziala: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Compra: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Ritira {0} qui: {1}', // Hent {0} ved {1}
'Next: {0} – {1}':'Prossimo: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Tutto costruito! Guadagna più che puoi.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Fase {0} · Livello {1}', // Fase {0} · Nivå {1}
'charging':'carica', // chargerer
'blowing {0}%':'soffia {0}%', // blåser {0} %
'waiting for hot metal':'attende ghisa liquida', // venter på råjern
'refining':'affinazione', // raffinerer
'tapping soon':'presto si spilla', // tapper snart
'tapping':'spillaggio', // tapper
'hot metal {0} t':'ghisa liquida {0} t', // råjern {0} t
'Release {0}':'Lascia: {0}', // Slipp {0}
'Drive {0}':'Manovra: {0}', // Styr {0}
'scrap crane':'gru rottame', // skrapkran
'ore crane':'gru minerale', // malmkran
'ladle crane':'gru siviere', // øsekran
'magnet crane':'gru a magneti', // magnetkran
'double load':'carico doppio', // dobbel last
'faster':'più veloce', // raskere
'Sound':'Audio', // Lyd
'Machines & footsteps':'Macchine e passi', // Maskinlyd og skritt
'Vibration':'Vibrazione', // Vibrasjon
'On':'Sì', // På
'Off':'No', // Av
'Automatic transport: onward or sale':'Trasporti automatici: avanti o vendita', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Gli aiutanti consegnano a', // Hjelpere leverer til
'Best price':'Prezzo migliore', // Beste pris
'Truck':'Camion', // Lastebil
'Train':'Treno', // Tog
'Prices per tonne (truck)':'Prezzi per tonnellata (camion)', // Priser per tonn (lastebil)
'Statistics':'Statistiche', // Statistikk
'Reset the game':'Azzera il gioco', // Nullstill spillet
'Reset':'Azzera', // Nullstill
'Delete everything?':'Cancellare tutto?', // Slette alt?
'Yes, delete':'Sì, cancella', // Ja, slett
'Cancel':'Annulla', // Avbryt
'Menu':'Menu', // Meny
'Zoom out':'Riduci', // Zoom ut
'Zoom in':'Ingrandisci', // Zoom inn
'Hot metal → melt shop':'Ghisa liquida → area fusoria', // Råjern → stålverket
'Billets → reheating':'Billette → riscaldo', // Emner → gjennomvarming
'Rebar → cut & bend':'Tondino → taglio e piega', // Armering → klipp og bøy
'Quench → cut & bend':'Tempra → taglio e piega', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Vergella → reti saldate', // Valstråd → nettverk
'Onward':'Avanti', // Videre
'special steel':'acciaio speciale', // spesialstål
'locked':'bloccato', // låst
'Delivering to the {0} now · ×{1} the truck price':'Ora si consegna qui: {0} · ×{1} il prezzo del camion',
'truck':'camion', // lastebil
'train':'treno', // tog
'quay':'molo', // kai
'Play time':'Tempo di gioco', // Spilletid
'Furnace':'Forno', // Ovn
'{0} t made':'{0} t prodotte', // {0} t laget
'Heats tapped':'Colate spillate', // Charger tappet
'Scrap melted':'Rottame fuso', // Skrap smeltet
'Billets':'Billette', // Emner
'Ingot yield':'Resa lingotti', // Utbytte blokk
'Sold':'Venduto', // Solgt / Selges
'Income':'Entrate', // Inntekt
'Earned in total':'Guadagno totale', // Tjent totalt
'Expertise':'Esperienza', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Ti servono più entrate in questa acciaieria. Guadagna <b>{0}</b> in totale per il primo punto esperienza.',
'Start a New Mill?':'Avviare una nuova acciaieria?', // Start nytt verk?
'Start New Mill':'Avvia acciaieria', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Costruisci una nuova acciaieria da zero. Ottieni <b>+{0} esperienza</b> – tutte le entrate diventano <b>×{1}</b> per sempre.<br>Soldi, stazioni e potenziamenti si azzerano.',
'How to play':'Come si gioca', // Slik spiller du
'Show':'Mostra', // Vis
'Start':'Inizia',
'Share anonymous play stats':'Condividi statistiche di gioco anonime', // Del anonym spillstatistikk
'Feedback':'Feedback', // Tilbakemelding
'Send':'Invia',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Prendi in mano una piccola acciaieria: un altoforno a coke e un convertitore Bessemer.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Porta minerale e rottame, sali sui riquadri per comprare potenziamenti e assumere aiutanti.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Fai crescere l\'acciaieria lungo più di due secoli di siderurgia – dal 1880 fino alla Luna e agli asteroidi.',
'MAP':'MAPPA', // KART
'Map':'Mappa', // Kart
'Map of the line':'Mappa della linea', // Kart over linja
'Map of the production line':'Mappa della linea di produzione', // Kart over produksjonslinja
'Map view':'Vista mappa', // Kartvisning
'Product flow':'Flusso prodotti', // Produktflyt
'Money flow':'Flusso soldi', // Pengeflyt
'Close the map':'Chiudi la mappa', // Lukk kartet
'Close':'Chiudi', // Lukk
'The line from scrap to sale':'La linea dal rottame alla vendita', // Linja fra skrap til salg
'Fit the map':'Adatta la mappa', // Tilpass kartet
'Ore yard':'Parco minerale', // Malmlager
'Iron furnace':'Forno per ghisa', // Råjernsovn
'Lime / dolo':'Calce / dolo', // Kalk / dolo
'Scrap yard':'Parco rottame', // Skrapplass
'Ingot casting':'Colata in lingotti', // Blokkstøping
'Reheating':'Riscaldo', // Gjennomvarming
'LD (BOF)':'LD (BOF)', // kart§LD
'EAF':'EAF', // kart§EAF
'UHP EAF':'EAF UHP', // kart§UHP EAF
'BLAST FURN.':'ALTOFORNO', // kart§MASOVN
'EL. SMELTER':'F. GHISA EL.', // kart§EL-RÅJERN
'Ore':'Minerale', // Malm
'Hot metal (liquid)':'Ghisa liquida', // Råjern (flytende)
'Scrap':'Rottame', // Skrap
'Liquid steel':'Acciaio liquido', // Flytende stål
'Slag':'Scoria', // Slagg
'closed':'chiuso', // nedlagt
'next build':'prossima costruzione', // neste bygg
'next · {0}':'prossimo · {0}', // neste · {0}
'{0} to run':'{0} di esercizio', // {0} drift
'out {0} t/min':'uscita {0} t/min', // ut {0} t/min
'bottleneck':'strozzatura', // flaskehals
'truck · train · quay':'camion · treno · molo', // bil · tog · kai
'truck · train':'camion · treno', // bil · tog
'per min':'al min',
'not built':'non costruito', // ikke bygget
'BOTTLENECK':'STROZZATURA', // FLASKEHALS
'WAITING':'IN ATTESA', // VENTER
'measured · rolling average · per game minute':'misurato · media mobile · per minuto di gioco', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Entrate <b>{0}</b> · Fusione <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'nessuna strozzatura', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Strozzatura: {0} – capacità insufficiente', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'L\'area ghisa ha chiuso con la riconversione. Ora l\'acciaio si fa dal rottame.',
'{0} pig iron are left for sale.':'Restano {0} pani di ghisa da vendere.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Prossima costruzione: <b>{0}</b> · {1}. Si costruisce sul riquadro nel lotto.',
'Capacity':'Capacità', // Kapasitet
'{0} t/min of steel':'{0} t/min di acciaio', // {0} t/min stål
'Furnace wants':'Il forno chiede', // Ovnen vil
'{0} t/min while melting':'{0} t/min durante la fusione', // {0} t/min når den smelter
'Avg. use':'Uso medio', // Snitt bruk
'Running cost':'Costo d\'esercizio', // Drift
'{0} · paid once':'{0} · si paga una volta', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Quando il forno fonde o soffia chiede più di quanto l\'impianto può dare, quindi rallenta. La media è più bassa perché il forno fa anche carica e spillaggio. Potenzia l\'impianto ad almeno {0} t/min.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'L\'impianto tiene il passo del forno. La media è più bassa della capacità perché il forno fa anche carica e spillaggio.',
'nothing yet':'ancora niente', // ingenting ennå
'Total':'Totale', // Sum
'{0} · {1} from {2}':'{0} · {1} da {2}', // {0} · {1} fra {2}
'missing':'manca', // mangler
'In':'Entra', // Inn
'Out':'Esce', // Ut
'Value in {0} → out {1}':'Valore: entra {0} → esce {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Utilizzo', // Utnyttelse
'Helpers':'Aiutanti', // Hjelpere
'{0} of {1}':'{0} di {1}', // {0} av {1}
'Upgr.':'Pot.', // Oppgr.
'can be bought':'acquistabile', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Ogni potenziamento ha il suo riquadro nella stazione – scegli tu l\'ordine. Bloccato = arriva con un forno futuro o una nuova costruzione.',
'BUCKET':'CESTA', // KURV
'BOXES':'CASSE', // KASSER
'SCRAP':'ROTTAME', // SKRAP
'BELT':'NASTRO', // BÅND
'AUTO':'AUTO',
'ORE':'MINERALE', // MALM
'TRAIN':'TRENO', // TOG
'QUAY':'MOLO', // KAI
'SLAG':'SCORIA', // SLAGG
'PLATE':'PIASTRA',
'BILLETS':'BILLETTE', // EMNER
'COILS':'ROTOLI', // KVEILER
'BARS':'BARRE', // STENGER
'ELECTRODES':'ELETTRODI', // ELEKTRODER
'RUNNER BRICKS':'MATTONI', // KANALSTEIN
'HOT-TOP':'POLVERE ESOT.', // HETTEPULVER
'Runner bricks ready':'Mattoni di canale pronti', // Kanalstein klar
'Laying runners …':'Posa dei canali …', // Murer kanaler …
'MOULDS · {0} ready':'LINGOTTIERE · {0} pronte', // KOKILLER · {0} klare
'{0} cooling':'{0} a raffreddare', // {0} kjøles
'{0} hot':'{0} calde', // {0} varme
'HOT METAL':'GHISA LIQUIDA', // RÅJERN
'COKE IS BOUGHT IN':'COKE COMPRATO FUORI', // KOKS KJØPES INN
'COLD BLAST':'VENTO FREDDO', // KALDBLÅST
'SKIP':'SKIP',
'CRANE DRIVER':'GRUISTA', // KRANFØRER
'OPERATOR':'OPERATORE', // OPERATØR
'TAPPER':'SPILLATORE',
'STOPPED':'FERMO', // STOPP
'TAPPING':'SPILLAGGIO', // v§TAPPER
'BOILING':'EBOLLIZIONE', // KOKER
'SAMPLE':'CAMPIONE', // PRØVE
'HEATING':'RISCALDA', // VARMER
'SUPPLY':'SCORTE', // FORSYNING
'CHARGING':'CARICA', // CHARGERER
'BLOWING':'SOFFIAGGIO', // BLÅSER
'MELTING':'FUSIONE', // SMELTER
'IRON?':'GHISA?', // RÅJERN?
'LOADING':'CARICO', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'Conv. LD', // fase§LD-konverter
'El. smelter':'F. ghisa el.', // fase§El-råjernsovn
'next: {0}':'prossimo: {0}', // neste: {0}
'{0} of {1} t/min':'{0} di {1} t/min', // {0} av {1} t/min
'paid {0}':'pagato {0}', // betalt {0}
'Now: {0}':'Ora: {0}', // Nå: {0}
'Filled {0}/{1} t':'Riempito {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Prezzo: camion ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} da ritirare', // {0} å hente
'{0} of {1} electrodes':'{0} elettrodi su {1}', // {0} av {1} elektroder
'Moulds {0}/{1}':'Lingottiere {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} pronte · {1} a raffreddare', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Coda {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Paiola {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} in deposito', // {0} på lager
'{0} cars':'{0} carri', // {0} vogner
'{0} car':'{0} carro', // {0} vogn
'Needs {0}.':'Serve: {0}.', // Trenger {0}.
'in the furnace {0} t':'nel forno {0} t', // i ovnen {0} t
'scrap bucket':'cesta di carica', // skrapkurv
'Charging conveyor':'Nastro di carica', // Chargeringsbånd
'waiting':'in attesa', // venter
'filling':'si riempie', // fylles
'waiting for the crane':'attende la gru', // venter på kranen
'being lifted':'in sollevamento', // løftes
'in the ladle furnace':'nel forno siviera', // i øseovnen
'on the ladle turret':'sulla torretta siviere', // på øsetårnet
'casting':'in colata', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Area di gioco di Molten Mill. Trascina o usa le frecce per camminare. Sali sui riquadri per comprare. Tocca le cose per una spiegazione.',
'CLEARED SITE':'AREA BONIFICATA', // RYDDET TOMT
'Cleared site':'Area bonificata', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Qui c\'era un vecchio impianto. È stato smontato e il terreno sistemato – prato, alberi e panchine ai tempi dell\'acciaieria, un campo solare nel futuro. Ora qui non lavora niente.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'I vecchi forni sono stati smontati – i lotti ora sono aree bonificate · +{0} t di rottame',
'Paid back for demolition · +{0}':'Rimborso per la demolizione · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Offerta di contratto', // Kontrakttilbud
'Reward {0}':'Ricompensa {0}', // Belønning {0}
'reputation':'reputazione', // omdømme
'Decline':'Rifiuta', // Avslå
'Accept':'Accetta', // Godta
'Deliver {0} t of {1} within {2} min':'Consegna {0} t di {1} entro {2} min', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Urgente: {0} t di {1} in {2} min', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Spedisci {0} t via mare entro {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Spedito via mare', // Skipet ut
'Contract complete!':'Contratto completato!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 reputazione · ora {0} (+{1}% prezzi di vendita)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Contratto scaduto – nessuna penale', // Kontrakten gikk ut – ingen straff
'Reputation':'Reputazione', // Omdømme
'sale prices':'prezzi di vendita', // salgspris
'Contracts':'Contratti', // Kontrakter
'MOON BASE':'BASE LUNARE', // MÅNEBASE
'ASTEROID REFINERY':'RAFFINERIA ASTEROIDI', // ASTEROIDERAFFINERI
'MAGLEV':'MAGLEV',
'Strip casting':'Colata nastri', // Båndstøping / fase§Båndstøping
'Maglev freight':'Trasporto maglev', // Maglev-frakt
'Moon base':'Base lunare', // Månebase
'Asteroid refinery':'Raffineria di asteroidi', // Asteroideraffineri
'Strip caster':'Colata per nastri', // Båndstøpeanlegg
'Endless rolling':'Laminazione continua', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Linea di laminazione continua', // Endeløs valselinje
'Maglev':'Maglev',
'Maglev terminal':'Terminal maglev', // Maglev-terminal
'Spaceport':'Spazioporto', // Romhavn
'Solar mirrors':'Specchi solari', // Solspeil / fase§Solspeil
'Solar mirror array':'Campo di specchi solari', // Solspeilfelt
'Asteroids':'Asteroidi', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Le lastre di ferro vengono fuse in una paniera a induzione e colate tra due cinghie d\'acciaio raffreddate in un nastro sottile – dritto in coil in pochi minuti.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Le gabbie in linea laminano il nastro senza sosta fino allo spessore finale. I coil più sottili valgono di più.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Capsule cargo a levitazione magnetica in un tubo a bassa pressione prendono in carico l\'export. Tutto ciò che vendi ottiene il prezzo maglev.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Una rampa di lancio per navette riutilizzabili. Da qui si costruisce e si rifornisce la base lunare.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Sulla Luna la regolite viene fusa e scissa con l\'elettricità: il ferro si raccoglie al catodo, l\'ossigeno all\'anodo. Il ferro diventa acciaio spaziale.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Un asteroide di ferro e nichel viene tagliato dai laser, il metallo separato dai magneti e fuso a induzione – tutto a energia solare.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Un enorme campo di specchi concentra la luce del Sole sulla raffineria: i fusori a induzione ottengono il 50% di potenza in più. L\'acciaieria è completa.',
'Steel coil':'Coil d\'acciaio', // Stålkveil
'Space-grade steel':'Acciaio spaziale', // Romstål
'Asteroid nickel steel':'Acciaio al nichel da asteroide', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'In attesa di lastre dalla sala vasche', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Strozzatura: colata nastri', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Strozzatura: paniera a induzione', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Strozzatura: aspi', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min coil d\'acciaio · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Strozzatura: energia solare', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Strozzatura: escavatori di regolite', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Strozzatura: lander cargo', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min acciaio spaziale · {1} reattori', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Strozzatura: laser da taglio', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Strozzatura: separatori magnetici', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Strozzatura: fusori a induzione', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Strozzatura: rimorchiatori di ritorno', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min acciaio al nichel', // {0} t/min nikkelstål
'{0} flights/min':'{0} voli/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Pronto – aspetta la base lunare', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Prezzo maglev: camion ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'aspi', // haspler
'reactors':'reattori', // reaktorer
'+{0}% freight':'+{0}% trasporto', // +{0} % frakt
'Plates {0}/{1} t':'Lastre {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} gabbie di laminazione', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} gabbie di laminazione – poi arriva la laminazione continua', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'camion · treno · molo · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 anni di acciaio – da Bessemer agli asteroidi',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Ogni forno che hai costruito è ancora in piedi – dal convertitore Bessemer del 1880 al forno a induzione del 2050. Ora il ferro arriva dalla Luna e dagli asteroidi.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Le lastre di ferro della sala vasche vengono fuse in una paniera a induzione e colate tra due cinghie d\'acciaio raffreddate ad acqua in un nastro spesso pochi millimetri – dall\'acciaio liquido al coil in pochi minuti.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'L\'impianto è molto più piccolo di una normale colata continua e cola molto più in fretta. I coil d\'acciaio rendono più del tondino. La linea prende le lastre prima dei carri lastre, quindi compra più vasche di elettrolisi.',
'The new line stands in a new area below the works. Tap to close.':'La nuova linea è in una nuova area sotto l\'acciaieria. Tocca per chiudere.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Le capsule cargo fluttuano su magneti in un tubo a bassa pressione – quasi senza attrito dell\'aria. Migliaia di container al giorno, e nessuna rotaia che si consuma.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Tutto l\'export ora viaggia in maglev a un prezzo migliore della nave. Velocità delle capsule e vuoto nel tubo lo aumentano ancora.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Il camion delle vendite ora porta la merce al terminal. Tocca per chiudere.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Sulla Luna si scava e si fonde la regolite. L\'elettricità scinde la roccia fusa: ferro e silicio si raccolgono al catodo, l\'ossigeno sale all\'anodo.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Il ferro diventa acciaio spaziale per i cantieri in orbita, l\'ossigeno propellente per razzi. I lander cargo portano l\'acciaio allo spazioporto.',
'The base is run from the lunar operations room. Tap to close.':'La base si comanda dalla sala operazioni lunari. Tocca per chiudere.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Un asteroide di ferro e nichel viene fatto a pezzi dai laser. I magneti separano il metallo dalla roccia e i fusori a induzione lo trasformano in acciaio al nichel.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Tutto funziona a energia solare. I rimorchiatori di ritorno portano a casa il metallo. Costruisci il campo di specchi solari per completare l\'acciaieria.',
'The refinery is run from the asteroid operations room. Tap to close.':'La raffineria si comanda dalla sala operazioni asteroidi. Tocca per chiudere.',
'Battery saver':'Risparmio batteria', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 fotogrammi al secondo e immagine un po\' meno nitida. La batteria dura di più.',
// ---- menus and cards ----
'MARS':'MARTE',
'Travel':'Viaggia',
'City ship':'Nave città',
'income':'entrate',
'Production route':'Percorso di produzione',
'Buy pads – what they mean':'Riquadri d\'acquisto – cosa significano',
'Double income forever':'Entrate doppie per sempre',
'Buy':'Compra',
'✓ Owned':'✓ Tuo',
'Restore purchases':'Ripristina acquisti',
'Restore':'Ripristina',
'Privacy choices (ads)':'Scelte sulla privacy (pubblicità)',
'Open':'Apri',
'Your stats':'Le tue statistiche',
'Language':'Lingua',
'Zoom':'Zoom',
'Backup & restore code':'Backup e codice di ripristino',
'Goal: fly to <b>Mars</b>':'Obiettivo: vola su <b>Marte</b>',
'The ship is ready at the spaceport':'La nave è pronta allo spazioporto',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Scegli tu dove va l\'acciaio. Cambialo qui – alcune scelte hanno anche un selettore verde nell\'acciaieria.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Più avanti potrai scegliere dove va l\'acciaio – le scelte appariranno qui.',
'NEW':'NUOVO',
'You can choose the production route':'Puoi scegliere il percorso di produzione',
'New choice: {0}':'Nuova scelta: {0}',
'You decide where the steel goes.':'Decidi tu dove va l\'acciaio.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Cambialo quando vuoi nel menu in <b>Produzione</b> – o sali sul selettore verde nell\'acciaieria.',
'Change it any time in the menu under <b>Production</b>.':'Cambialo quando vuoi nel menu in <b>Produzione</b>.',
'Show me':'Mostrami',
'Later':'Più tardi',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Cosa si muove: la cornice tratteggiata gira piano intorno a ogni riquadro non finito. Pulsa solo l\'anello giallo (puoi comprare), e AVANTI lampeggia piano. Se si muove solo la cornice, non puoi ancora comprare.',
// ---- Mars ----
'Better everything {0}':'Tutto migliore {0}',
'Mars: {0}':'Marte: {0}',
'Mars: {0}!':'Marte: {0}!',
'Everything on Mars is 40 % faster':'Tutto su Marte è più veloce del 40%',
'Goal reached: {0} people':'Obiettivo raggiunto: {0} abitanti',
'{0} people live on Mars! +{1} rare metal':'{0} abitanti su Marte! +{1} metallo raro',
'The rover found: {0}':'Il rover ha trovato: {0}',
'The rover is back':'Il rover è tornato',
'+{0} rare metal':'+{0} metallo raro',
'{0}× {1}':'=',
'Robots work while you are away. Get the Ore line and the Steel line':'I robot lavorano mentre sei via. Prendi la Linea minerale e la Linea acciaio',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> acciaio su Marte',
'<b>+{0}</b> steel':'<b>+{0}</b> acciaio',
'<b>+{0}</b> people':'<b>+{0}</b> abitanti',
'Back on Mars':'Di nuovo su Marte',
'Mars worked for {0} while you were away:':'Marte ha lavorato per {0} mentre eri via:',
'While you were away:':'Mentre eri via:',
'OK':'OK',
'Welcome to Mars!':'Benvenuto su Marte!',
'Money is no use here. Build with what you find':'Qui i soldi non servono. Costruisci con quello che trovi',
'+{0} steel':'+{0} acciaio',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Pannelli puliti! Tutto su Marte va a 2× per 90 secondi',
'Rover':'Rover',
'Call a ship':'Chiama una nave',
'A ship from Earth: +{0} people and {1} rare metal':'Una nave dalla Terra: +{0} abitanti e {1} metallo raro',
'{0}: everything flows by itself now!':'{0}: ora scorre tutto da solo!',
'{0} level {1}: twice as much!':'{0} livello {1}: il doppio!',
'{0} built!':'{0}: costruzione finita!',
'The first people are on their way':'I primi abitanti sono in viaggio',
'Carry red ore to the furnace. It becomes steel':'Porta il minerale rosso al forno. Diventa acciaio',
'Carry ice to the plant. More water, more people':'Porta il ghiaccio all\'impianto. Più acqua, più abitanti',
'Carry food to the city':'Porta il cibo in città',
'Send the rover out to find new places':'Manda il rover a scoprire posti nuovi',
'Mars is about to change. Watch the ground':'Marte sta per cambiare. Guarda il terreno',
'Settlers arrive all the time now':'Ora arrivano coloni di continuo',
'{0} sec':'{0} s',
'{0} hours':'{0} ore',
'The rover is out looking for something new':'Il rover è fuori a cercare qualcosa di nuovo',
'The rover is out':'Il rover è fuori',
'back in {0}':'torna tra {0}',
'Where should the rover go?':'Dove mandi il rover?',
'Signal {0}':'Segnale {0}',
'something new':'qualcosa di nuovo',
'Collect rare metal':'Raccogli metallo raro',
'It drives by itself, also when the game is closed.':'Si guida da solo, anche quando il gioco è chiuso.',
'Not now':'Non ora',
'The rover is on its way':'Il rover è partito',
'Goal: build <b>{0}</b>':'Obiettivo: costruisci <b>{0}</b>',
'Carry the crates here':'Porta qui le casse',
'{0} to go':'ne mancano {0}',
'Fetch crates at the ship':'Prendi le casse alla nave',
'Mars: <b>{0}</b>':'Marte: <b>{0}</b>',
'Goal: <b>{0} people</b>':'Obiettivo: <b>{0} abitanti</b>',
'Tip the ore into the furnace':'Versa il minerale nel forno',
'Bring the steel to the store':'Porta l\'acciaio al deposito',
'Tip the ice into the water plant':'Versa il ghiaccio nell\'impianto idrico',
'Bring the food to the city':'Porta il cibo in città',
'Fill the backpack':'Riempi lo zaino',
'A meteorite! Fetch the rare metal':'Un meteorite! Prendi il metallo raro',
'Sweep the dusty panels: 2× speed':'Spazza i pannelli impolverati: velocità 2×',
'Send the rover out':'Manda fuori il rover',
'New invention: {0}':'Nuova invenzione: {0}',
'Fetch the steel':'Prendi l\'acciaio',
'Fetch red ore at the mine':'Prendi il minerale rosso alla miniera',
'Fetch ice':'Prendi il ghiaccio',
'Fetch food for the city':'Prendi il cibo per la città',
'Saving for {0}':'Risparmi per: {0}',
'{0} steel':'{0} acciaio',
'Mars is changing by itself':'Marte sta cambiando da solo',
'Mars':'Marte',
'{0} people':'{0} abitanti',
'{0} steel/min':'{0} acciaio/min',
'{0} rare metal':'{0} metallo raro',
'LANDING SITE':'ATTERRAGGIO',
'{0} crates':'{0} casse',
'2× {0} s':'2× {0} s',
'TRAVEL':'VIAGGIA',
'EARTH':'TERRA',
'Fly to Earth':'Vola sulla Terra',
'Fly to Mars':'Vola su Marte',
'{0}/min':'{0}/min',
'Carry supply crates to the ring.':'Porta le casse di provviste all\'anello.',
'{0} of {1} crates':'{0} casse su {1}',
'In the backpack: {0}':'Nello zaino: {0}',
'{0} for ever':'{0} per sempre',
'Unknown signal':'Segnale sconosciuto',
'Something is hidden in the dust. Send the rover to find out.':'C\'è qualcosa nascosto nella polvere. Manda il rover a scoprirlo.',
'The trip takes {0}':'Il viaggio dura {0}',
'Everything flows by itself.':'Scorre tutto da solo.',
'The last step: a line that carries everything by itself.':'L\'ultimo passo: una linea che trasporta tutto da sola.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Robot che trasportano per te. L\'ultimo livello è una linea che trasporta tutto da sola.',
'Finished':'Finito',
'next: {0} steel':'prossimo: {0} acciaio',
'Each level: {0}.':'Ogni livello: {0}.',
'Every 10th level doubles it.':'Ogni 10 livelli raddoppia.',
'Stay on the pad to keep buying.':'Resta sul riquadro per continuare a comprare.',
'Level {0} of {1}':'Livello {0} di {1}',
'Level {0}':'Livello {0}',
'Back in {0}':'Torna tra {0}',
'Ready':'Pronto',
'costs {0} rare metal':'costa {0} metallo raro',
'A ship from Earth':'Una nave dalla Terra',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Porta altri abitanti e {0} metallo raro. Si paga con i soldi dell\'acciaieria sulla Terra.',
'Ready again in {0}':'Di nuovo pronta tra {0}',
'next they need more homes':'ora servono più case',
'next they need more water':'ora serve più acqua',
'next they need more food':'ora serve più cibo',
'digging {0}':'scavo {0}',
'drilling {0}':'trivellazione {0}',
'{0} water of {1}':'acqua {0} su {1}',
'Up to {0} food':'Fino a {0} cibo',
'{0} food':'{0} cibo',
'room for {0}':'posto per {0}',
'Power {0} %':'Energia {0}%',
'too little':'troppo poca',
'Up to {0} steel':'Fino a {0} acciaio',
'{0} inventions':'{0} invenzioni',
'next step in about {0}':'prossimo passo tra circa {0}',
'A meteorite has landed! Fetch the rare metal':'È caduto un meteorite! Prendi il metallo raro',
'The storm is over. Sweep the panels for 2× speed':'La tempesta è finita. Spazza i pannelli per la velocità 2×',
'A dust storm is coming!':'Arriva una tempesta di polvere!',
'A ship to Mars is ready at the spaceport!':'Una nave per Marte è pronta allo spazioporto!',
'stand here to fly':'resta qui per volare',
'{0} h {1}':'{0} h {1}',
'GO':'VIA',
'Next: twice as much':'Prossimo: il doppio',
'BUILD':'COSTRUISCI',
'INVENTION':'INVENZIONE',
'on its way':'in viaggio',
'ready':'pronto',
'on its way back':'sta tornando',
'people from Earth':'abitanti dalla Terra',
'STORE':'DEPOSITO',
'ICE':'GHIACCIO',
'FOOD':'CIBO',
'Hi!':'Ciao!',
// ---- menus and cards ----
'To Mars':'Su Marte',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Resta fermo sull\'anello e la nave ti porta su Marte, dove costruisci una città tutta tua. L\'acciaieria qui continua a lavorare mentre sei via.',
// ---- 2x income ----
'2× income while you play':'2× entrate mentre giochi',
'{0} left':'ancora {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Guarda un breve video: <b>+10 minuti di 2× entrate</b>. Guardane altri per aggiungere tempo – fino a 2 ore.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Il tempo scorre anche a gioco chiuso.</b> Raddoppia quello che guadagni mentre giochi – non i soldi guadagnati mentre sei via (per raddoppiare quelli c\'è un altro video quando torni).',
'▶ Watch video (+10 min)':'▶ Guarda (+10 min)',
'Full – 2 hours saved up.':'Pieno – 2 ore da parte.',
'No video available right now.':'Nessun video disponibile adesso.',
'2× income: {0}':'2× entrate: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Hai <b>{0}</b> di 2× entrate.<br>Il tempo rimasto è indicato in basso a destra. Il tempo scorre anche a gioco chiuso. Raddoppia quello che guadagni mentre giochi, non i soldi guadagnati mentre sei via – per quelli c\'è un altro video quando torni. Guarda altri video per aggiungere tempo (fino a 2 ore).',
'Double income – thank you!':'Entrate doppie – grazie!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Tutto quello che l\'acciaieria guadagna vale doppio, per sempre – e niente più pubblicità a schermo intero. Si compra una volta sola.',
'2× income has ended – tap ▶ 2× for more':'2× entrate è finito – tocca ▶ 2× per averne ancora',
'2× income has ended':'2× entrate è finito',
'Tip: 2× income':'Consiglio: 2× entrate',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Guarda un breve video per avere <b>2× entrate per 10 minuti</b>. Guardane altri per aggiungere tempo – fino a 2 ore.<br>Raddoppia quello che guadagni mentre giochi. Il tempo scorre anche quando chiudi il gioco.<br><br>Tocca <b>▶ 2×</b> in basso a destra quando vuoi.',
'▶ Watch video':'▶ Guarda il video',
'Tip: tap ▶ 2× for double income while you play':'Consiglio: tocca ▶ 2× per entrate doppie mentre giochi',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Ci aiuti a migliorare il gioco?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Condividi statistiche di gioco anonime – quanto giochi, fin dove arrivi e i rapporti sugli arresti anomali. Nessun nome, nessun ID pubblicitario. Puoi cambiare idea quando vuoi in Opzioni.',
'Yes, share':'Sì, condividi',
'No thanks':'No, grazie',
'Privacy policy':'Informativa sulla privacy',
'Players who share can see how they compare with other players.':'Chi condivide può vedere come se la cava rispetto agli altri giocatori.',
'Send feedback':'Invia feedback',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Cosa ti è piaciuto? Cosa era difficile, lento o non funzionava? (Niente dati personali, per favore.)',
'Thanks! Your feedback was sent.':'Grazie! Il tuo feedback è stato inviato.',
'You can read this again under Send feedback.':'Puoi rileggerla in «Invia feedback».',
'Replies from Studio.grane':'Risposte di Studio.grane',
'Reply from Studio.grane':'Risposta di Studio.grane',
'Write back':'Rispondi',
'We may reply here in the game.':'Potremmo risponderti qui, nel gioco.',
'Write a few words first.':'Prima scrivi qualche parola.',
'Cloud save':'Salvataggio cloud',
'Your restore code':'Il tuo codice di ripristino',
'Copy code':'Copia codice',
'Code copied.':'Codice copiato.',
'Write it down: ':'Scrivilo da qualche parte: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Conserva questo codice in un posto sicuro. Su un nuovo telefono apri il gioco, vai in Opzioni, Backup e codice di ripristino, e inseriscilo.',
'Moving from another phone?':'Vieni da un altro telefono?',
'Type the code from your other phone. This replaces the progress on this phone.':'Inserisci il codice dell\'altro telefono. Sostituisce i progressi su questo telefono.',
'Tap Restore again to replace the progress on this phone.':'Tocca di nuovo Ripristina per sostituire i progressi su questo telefono.',
'Restoring…':'Ripristino…',
'Restored! Starting again…':'Ripristinato! Riavvio…',
'The code has 12 letters and numbers.':'Il codice ha 12 lettere e numeri.',
'That is the code for this phone.':'Questo è il codice di questo telefono.',
'No save found with that code.':'Nessun salvataggio trovato con questo codice.',
'Could not reach the server. Check your connection and try again.':'Server non raggiungibile. Controlla la connessione e riprova.',
'Not online':'Non sei online',
'Back':'Indietro',
'Players who share anonymous play stats also see how they compare with other players.':'Chi condivide statistiche di gioco anonime vede anche come se la cava rispetto agli altri giocatori.',
'Share stats':'Condividi',
'Nothing to compare yet.':'Ancora niente da confrontare.',
'Opening store…':'Apertura dello store…',
'Update':'Aggiorna',
'Game update ready':'Aggiornamento del gioco pronto',
'New version {0} in the App Store':'Nuova versione {0} su App Store',
'New version {0} in the Google Play':'Nuova versione {0} su Google Play',
'{0} · not enough players yet':'{0} · ancora pochi giocatori',
'{0} · ahead of {1}% of players':'{0} · meglio del {1}% dei giocatori',
'TAP TO SKIP':'TOCCA PER SALTARE',
'Open your phone to play':'Apri il telefono per giocare',
'This screen is too small for {0}':'Questo schermo è troppo piccolo per {0}',
'Your ad choices cannot be changed right now. Try again later.':'Ora non è possibile cambiare le scelte sulla pubblicità. Riprova più tardi.',
'The video was closed too early, so there is no reward.':'Il video è stato chiuso troppo presto, quindi niente ricompensa.',
'No video is ready right now. Try again in a moment.':'Nessun video pronto adesso. Riprova tra un momento.',
'Purchases restored':'Acquisti ripristinati',
'This item is not available right now.':'Questo articolo non è disponibile adesso.',
'Your purchase is safe. It is added when you are back online.':'Il tuo acquisto è al sicuro. Verrà aggiunto quando torni online.',
'No purchases to restore on this account.':'Nessun acquisto da ripristinare su questo account.',
'Could not reach the store. Try again in a moment.':'Store non raggiungibile. Riprova tra un momento.',
'Could not load it. Check the connection and try again.':'Caricamento non riuscito. Controlla la connessione e riprova.',
// ---- menus and cards ----
'Time played':'Tempo di gioco',
'Era reached':'Era raggiunta',
'Heats cast':'Colate prodotte',
'Money earned in total':'Soldi guadagnati in totale',
'IDLE · STEEL TYCOON':'IDLE · STEEL TYCOON',
'What\'s new':'Novità',
// ---- menu: production route ----
'Steel shop':'Negozio d\'acciaio',
'The hot metal goes to the furnace and becomes steel.':'La ghisa liquida va al forno e diventa acciaio.',
'The hot metal is cast into pig iron and sold.':'La ghisa liquida viene colata in pani e venduta.',
'The caster takes all the steel it can; the rest is cast into ingots.':'La colata continua prende tutto l\'acciaio che può; il resto si cola in lingotti.',
'All steel is cast into ingots. The caster stands still.':'Tutto l\'acciaio si cola in lingotti. La colata continua è ferma.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Tutto l\'acciaio va alla colata continua. La fossa dei lingotti è ferma.',
'The mill rolls rebar only.':'Il laminatoio produce solo tondino.',
'The mill rolls rebar and wire rod in turns.':'Il laminatoio alterna tondino e vergella.',
'The mill rolls wire rod only.':'Il laminatoio produce solo vergella.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Meno DRI: servono meno potenza e calce, ma l\'acciaio è meno pulito e c\'è più CO₂.',
'A mix in the middle.':'Una via di mezzo.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Più DRI: acciaio più pulito e meno CO₂, ma più potenza e calce.',
'DR pellets':'Pellet da DRI',
'Clean pellets: less slag and power.':'Pellet puliti: meno scoria e meno potenza.',
'Blast furnace':'Altoforno',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Pellet più economici: più pellet per contratto, ma più scoria e potenza.',
'Goes on to the next station, which makes it worth more.':'Passa alla stazione successiva, che ne aumenta il valore.',
'Sold as it is, right here.':'Venduto così com\'è, qui sul posto.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Soldi non ancora sufficienti',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Cornice grigia tratteggiata e prezzo bianco. Puoi fermarti lo stesso: i soldi che hai entrano e restano lì (riempimento verde).',
'You can buy it':'Puoi comprarlo',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Cornice gialla, prezzo giallo e un anello giallo che pulsa. Fermati sul riquadro e resta fermo per comprare.',
'Partly paid':'Pagato in parte',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Il riempimento verde sale mentre paghi. Il prezzo mostra quanto manca. Se te ne vai resta pagato – torna a pagare il resto.',
'Bottleneck – buy this first':'Strozzatura – compra prima questo',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Tessera rossa, cornice rossa e un ! nell\'angolo (rossa anche la targhetta): questo potenziamento elimina ciò che ora frena l\'acciaieria.',
'Bought – next level ready':'Comprato – prossimo livello pronto',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'AVANTI lampeggia piano quando hai comprato un livello e puoi permetterti il prossimo. Scendi e risali – o tocca il riquadro – per comprarlo. Un livello per visita, così non compri mai per sbaglio.',
'Hire a helper':'Assumi un aiutante',
'Filled figures are helpers you have, dashed ones are free places.':'Le figure piene sono gli aiutanti che hai, quelle tratteggiate i posti liberi.',
'Build something new':'Costruisci qualcosa di nuovo',
'Blue tile with a +: builds a new station or plant.':'Tessera blu con un +: costruisce una nuova stazione o un nuovo impianto.',
'New mill':'Nuova acciaieria',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Una tessera d\'oro con una stella. PRONTO quando puoi ricominciare con un bonus, — quando non ancora.',
'Restart a mothballed plant':'Riavvia un impianto a riposo',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'BLOCCATO con un lucchetto: serve prima un forno futuro. Quando il simbolo è verde si può riavviare.',
'Tears down an old plant that is no longer used.':'Smantella un vecchio impianto che non si usa più.',
'Maxed':'Al massimo',
'A small tile with a check mark: nothing more to buy there.':'Una piccola tessera con la spunta: lì non c\'è altro da comprare.',
'Zoomed far out':'Zoom molto lontano',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'I riquadri vicini tra loro appaiono come una sola tessera con +2, +3 … Ingrandisci per vederli tutti.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Ora in altre 8 lingue (Beta).',
 'You can change the language in Settings.':'Puoi cambiare la lingua in Opzioni.',
 'Bug fixes.':'Correzioni di bug.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Habitat',
'The first dome: air, beds and a kitchen for four people.':'La prima cupola: aria, letti e una cucina per quattro persone.',
'Solar field':'Campo solare',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Energia per tutto. Marte riceve meno di metà della luce solare della Terra.',
'Steel furnace':'Forno per acciaio',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Marte è rosso perché è arrugginito. Il forno toglie l\'ossigeno dalla ruggine e lascia l\'acciaio.',
'Water plant':'Impianto idrico',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Scioglie e pulisce il ghiaccio sotto la sabbia. L\'acqua dà da bere e aria.',
'Greenhouse':'Serra',
'Grows food under glass, with warm lamps and water from the plant.':'Coltiva cibo sotto vetro, con lampade calde e acqua dall\'impianto.',
'Rover garage':'Garage del rover',
'A rover that drives out alone and finds new places.':'Un rover che esce da solo e scopre posti nuovi.',
'Laboratory':'Laboratorio',
'Turns rare metal into inventions that last for ever.':'Trasforma il metallo raro in invenzioni che durano per sempre.',
'Air factory':'Fabbrica d\'aria',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Produce gas che trattengono il calore. Marte comincia a sgelare.',
'Mars spaceport':'Spazioporto di Marte',
'Big ships from Earth bring settlers all the time.':'Grandi navi dalla Terra portano coloni di continuo.',
'Sky mirrors':'Specchi celesti',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Enormi specchi in orbita che mandano più luce solare su Marte.',
'Magnetic shield':'Scudo magnetico',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Marte non ha un campo magnetico proprio. Lo scudo impedisce al Sole di spazzare via la nuova aria.',
'Backpack':'Zaino',
'+4 to carry':'+4 al carico',
'Boots':'Stivali',
'+7 % speed':'+7% velocità',
'Excavators':'Escavatori',
'more ore':'più minerale',
'more steel':'più acciaio',
'Solar panels':'Pannelli solari',
'more power':'più energia',
'Ice drills':'Trivelle da ghiaccio',
'more ice':'più ghiaccio',
'more water':'più acqua',
'Homes':'Case',
'room for more people':'posto per più abitanti',
'more food':'più cibo',
'Mars changes faster':'Marte cambia più in fretta',
'+25 % on the change of Mars':'+25% al cambiamento di Marte',
'Ore line':'Linea minerale',
'drives ore to the furnace':'porta il minerale al forno',
'Steel line':'Linea acciaio',
'drives steel to the store':'porta l\'acciaio al deposito',
'Ice line':'Linea ghiaccio',
'drives ice to the water plant':'porta il ghiaccio all\'impianto idrico',
'Food line':'Linea cibo',
'drives food to the city':'porta il cibo in città',
'Ice cliffs':'Scogliere di ghiaccio',
'Clean blue ice, right at the surface.':'Ghiaccio blu e pulito, proprio in superficie.',
'Red ridge':'Cresta rossa',
'The richest iron ore on Mars.':'Il minerale di ferro più ricco di Marte.',
'An old probe':'Una vecchia sonda',
'It landed here more than a hundred years ago. The metal can still be used.':'È atterrata qui più di cento anni fa. Il metallo si può ancora usare.',
'Lava tube':'Tunnel di lava',
'A huge cave made by lava. A whole city district fits inside.':'Un\'enorme grotta creata dalla lava. Ci sta un intero quartiere.',
'Warm ground':'Terreno caldo',
'Heat from deep down that can be turned into power.':'Calore dalle profondità che può diventare energia.',
'Meteorite field':'Campo di meteoriti',
'Hundreds of iron meteorites lie on the sand.':'Centinaia di meteoriti ferrosi sparsi sulla sabbia.',
'Salt flats':'Distese di sale',
'Minerals the plants need.':'Minerali che servono alle piante.',
'Polar ice':'Ghiaccio polare',
'Ice several kilometres thick.':'Ghiaccio spesso diversi chilometri.',
'The great canyon':'Il grande canyon',
'Ten times longer and four times deeper than any canyon on Earth.':'Dieci volte più lungo e quattro volte più profondo di qualsiasi canyon della Terra.',
'Old river bed':'Vecchio letto di fiume',
'Water ran here billions of years ago. It will again.':'Qui scorreva l\'acqua miliardi di anni fa. Tornerà a scorrere.',
'Better drills':'Trivelle migliori',
'Warm suits':'Tute calde',
'Red-light lamps':'Lampade a luce rossa',
'Double-sided panels':'Pannelli bifacciali',
'Printed homes':'Case stampate',
'Hydrogen furnace':'Forno a idrogeno',
'Smart robots':'Robot intelligenti',
'Ice melter':'Sciogli-ghiaccio',
'Moss that likes the cold':'Muschio amante del freddo',
'Fusion power':'Energia da fusione',
'Stronger glass':'Vetro più resistente',
'City computer':'Computer della città',
'Trees that grow fast':'Alberi a crescita rapida',
'The red planet':'Il pianeta rosso',
'The frost melts':'La brina si scioglie',
'It is getting warmer. The frost in the craters turns to water.':'Fa più caldo. La brina nei crateri diventa acqua.',
'Thicker air':'Aria più densa',
'The sky is getting lighter, and the wind carries clouds.':'Il cielo si schiarisce e il vento porta le nuvole.',
'The first lake':'Il primo lago',
'Open water on Mars, for the first time in three billion years!':'Acqua libera su Marte, per la prima volta in tre miliardi di anni!',
'Moss':'Muschio',
'The first plants grow outdoors.':'Le prime piante crescono all\'aperto.',
'Grass':'Erba',
'The plains turn green.':'Le pianure diventano verdi.',
'Forest':'Foresta',
'Trees. Real trees.':'Alberi. Alberi veri.',
'Blue sky':'Cielo blu',
'Take off your helmet. The air is good. Mars is alive!':'Togliti il casco. L\'aria è buona. Marte è vivo!',
'ice and water':'ghiaccio e acqua',
'steel':'acciaio',
'food':'cibo',
'room for people':'posto per gli abitanti',
'power':'energia',
'speed for the change of Mars':'velocità del cambiamento di Marte',
'everything':'tutto',
'Supply crates':'Casse di provviste',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Pezzi da costruzione, aria e cibo dalla nave. Arrivano nuove casse finché il forno non è in funzione.',
'Red ore':'Minerale rosso',
'Sand and stone full of rust. That is what makes Mars red.':'Sabbia e pietra piene di ruggine. È questo che rende rosso Marte.',
'Mars steel':'Acciaio marziano',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Acciaio dal forno. Portalo al deposito. Su Marte si paga tutto così.',
'Ice':'Ghiaccio',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Ghiaccio antico da sotto la sabbia. Portato all\'impianto diventa acqua e aria.',
'Food':'Cibo',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Patate, fagioli e insalata dalla serra. Più cibo, più abitanti.',
'The ship':'La nave',
'It brought you here. The journey took seven months.':'Ti ha portato qui. Il viaggio è durato sette mesi.',
'To Earth':'Sulla Terra',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Resta fermo sull\'anello per tornare a casa. Marte continua a lavorare mentre sei via, e l\'acciaieria sulla Terra guadagna mentre sei qui.',
'Steel store':'Deposito acciaio',
'What you can build with.':'Quello che hai per costruire.',
'Ore hopper':'Tramoggia minerale',
'Tip red ore in here. Two loads of ore become one load of steel.':'Versa qui il minerale rosso. Due carichi di minerale diventano un carico di acciaio.',
'Ice hopper':'Tramoggia ghiaccio',
'Tip ice in here.':'Versa qui il ghiaccio.',
'Kitchen':'Cucina',
'The food for the whole city is brought here.':'Qui si porta il cibo per tutta la città.',
'The city':'La città',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Case per chiunque si trasferisca qui. Più abitanti fanno andare tutto più veloce. Servono posto, acqua e cibo – ma nessuno se ne va mai.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Energia per tutto su Marte. Dopo una tempesta di polvere puoi spazzare i pannelli: per un po\' tutto va al doppio della velocità.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Toglie l\'ossigeno dal minerale arrugginito. Quello che resta è acciaio, e l\'ossigeno è buono da respirare.',
'Ore mine':'Miniera',
'Excavators dig the red ground.':'Gli escavatori scavano il terreno rosso.',
'Ice field':'Campo di ghiaccio',
'Drills reach the ice under the sand.':'Le trivelle raggiungono il ghiaccio sotto la sabbia.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Scioglie e pulisce il ghiaccio. L\'acqua serve per bere, per le piante e per produrre aria.',
'Warm and bright all year round.':'Calda e luminosa tutto l\'anno.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Il rover va da solo, anche quando il gioco è chiuso. Trova posti che ti rendono più forte per sempre.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Qui il metallo raro diventa invenzioni. Lo ottieni dai meteoriti, dal rover e quando la città cresce.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'I suoi gas trattengono il calore. Passo dopo passo Marte diventa più caldo, umido e verde.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'I coloni arrivano di continuo. Puoi anche chiamare una grande nave dalla Terra. È l\'unica cosa che si paga con i soldi.',
'Mirror station':'Stazione specchi',
'Steers the huge mirrors in the sky.':'Orienta gli enormi specchi nel cielo.',
'Protects the new air from the Sun.':'Protegge la nuova aria dal Sole.',
'Meteorite':'Meteorite',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Appena caduto dal cielo. Contiene metallo raro. Prendilo quando vuoi.',
'The rover':'Il rover',
'On its way back with something.':'Sta tornando con qualcosa.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Porti più oggetti alla volta, così ogni viaggio sposta di più.',
'You walk faster between the stations.':'Cammini più veloce tra le stazioni.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Più consegne di rottame al cumulo: si riempie più in fretta e contiene di più.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Un carroponte con magnete di sollevamento sposta da solo il rottame dal cumulo all\'area di carica. Ogni livello solleva di più e va più veloce.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Più spazio per il rottame al forno: una cassa rottame più grande (convertitore), più casse di carica (forno Martin), una cesta più grande (forno ad arco) o un nastro di carica più veloce.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Un magnete più grande sulla gru di carica (carica a nastro): ogni livello solleva più rottame per viaggio.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Un secondo cumulo di rottame con le sue consegne – il doppio del rottame da cui prelevare.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'La cesta di rottame viene preriscaldata con i fumi caldi prima della carica. Il rottame caldo fonde con meno elettricità.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Un forno o convertitore più grande: più acciaio per colata. Servono anche più rottame, ghisa liquida e materie prime.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Fusione o soffiaggio più rapidi: una soffiante più potente (Bessemer), bruciatori più potenti (forno Martin), una lancia O₂ più potente (LD) o più potenza al trasformatore (forno ad arco).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Meno tempo dal bagno fuso all\'acciaio pronto da spillare: campione, temperatura e analisi sono più rapidi.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Spillaggio automatizzato: un robot riempie di sabbia il foro di spillaggio, l\'inclinazione è automatica e il carro siviera è già pronto. Ogni livello accorcia lo spillaggio (e l\'inclinazione di carica del convertitore), così il forno resta spento per meno tempo.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Uno spillatore alla console accanto a SPILLA. Spilla ogni colata per te, così non devi andarci tu.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Una siviera in più in circolazione. Mentre una è in colata, in trattamento o alla fossa dei lingotti, la prossima può aspettare sul carro siviera sotto lo spillaggio.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'La paiola contiene più scoria prima di doverla svuotare. Una paiola piena ferma il forno. Più grande è, un po\' più rende la scoria.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Un carro paiole prende la paiola piena e la svuota da solo al parco scoria. La scoria si vende come inerte.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'Calce viva e dolomite calcinata formano la scoria che assorbe fosforo e zolfo e protegge il refrattario del forno. Il forno non può fondere più in fretta di quanto fornisce l\'impianto calce.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Un impianto di frazionamento dell\'aria produce ossigeno puro. Il convertitore LD lo soffia nella ghisa liquida; il forno ad arco lo usa per tagliare il rottame e bruciare il carbonio.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Un manipolatore per la lancia da porta, e poi iniettori a parete, soffiano l\'ossigeno nel bagno in modo più efficiente: più capacità O₂.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Il forno ad arco consuma i suoi elettrodi di grafite. La gru elettrodi ne aggiunge di nuovi dal deposito da sola.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Polvere di carbone viene iniettata nella scoria. Il gas crea una scoria schiumosa che scherma l\'arco, così più energia finisce nell\'acciaio.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Un altoforno più grande produce più ghisa liquida al minuto – con il forno elettrico per ghisa ogni livello aggiunge potenza al trasformatore (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Più treni di minerale al parco minerale: si riempie più in fretta e contiene di più.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Una gru a benna sposta da sola il minerale dal parco allo skip. Ogni livello dà una benna più grande e una gru più veloce.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Lo skip è il carrello che porta il minerale su per il piano inclinato fino alla bocca dell\'altoforno. Uno skip (o nastro di carica) più grande contiene più minerale.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'I carri siluro portano la ghisa liquida dall\'altoforno all\'area fusoria. Un carro più grande ne porta di più per viaggio e va un po\' più veloce.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Un carro siluro in più, così uno si riempie mentre un altro si svuota all\'area fusoria.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'La cokeria trasforma il carbone in coke. Nell\'altoforno il coke è sia combustibile sia riducente.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Le torri Cowper scaldano il vento a oltre 1000 °C prima di soffiarlo nell\'altoforno. Vento più caldo dà più ghisa.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Un impianto di agglomerazione, e poi un impianto pellet, trasforma il minerale fine in pezzi porosi. Il forno lavora più regolare e ricava più ferro da ogni tonnellata di minerale.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Alligazione e controllo della temperatura migliori nel forno siviera: qualità più alta e prezzo più alto per tutto l\'acciaio che ci passa.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Trattamento più breve nel forno siviera, e il carro siviera va un po\' più veloce.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Una gru siviere più veloce (anche nel sollevare) porta le siviere dal forno siviera alla colata e riporta quelle vuote.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Più lingottiere sulla piastra di base, così una siviera piena si cola in una volta sola.',
'Bigger moulds: every ingot is heavier.':'Lingottiere più grandi: ogni lingotto pesa di più.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'I lingotti si solidificano più in fretta nelle lingottiere, così la piastra di base si libera prima.',
'The mould crane moves empty and hot moulds faster by itself.':'La gru lingottiere sposta da sola più in fretta le lingottiere vuote e calde.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'Nella colata in sorgente l\'acciaio scorre in canali di mattoni refrattari sotto la piastra e sale nelle lingottiere. I mattoni di canale già pronti rendono la preparazione molto più rapida.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Polvere isolante che dà calore, sparsa su ogni lingotto subito dopo la colata. Tiene liquida la testa più a lungo, così la cavità di ritiro finisce nella parte che si taglia via – più acciaio buono per lingotto.',
'More strands on the continuous caster: more steel is cast at the same time.':'Più linee sulla colata continua: si cola più acciaio nello stesso momento.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Velocità di colata più alta: le linee escono più in fretta dai cristallizzatori.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Un cannello da taglio al posto della cesoia: tagli più netti e un po\' meno perdite.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'La torretta regge due siviere. Mentre una cola, la prossima ruota in posizione – colata in sequenza senza fermarsi.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Il prezzo base di tutto ciò che vendi: camion, treno e nave. Treno e nave ci aggiungono il loro premio, quindi il contratto rende anche a camion fermo. Ogni nuovo impianto alza anche il prezzo di mercato.',
'All helpers walk faster.':'Tutti gli aiutanti camminano più veloci.',
'All helpers carry more per trip.':'Tutti gli aiutanti portano di più per viaggio.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'L\'acciaieria guadagna più a lungo mentre sei via: contano 2 → 4 → 6 → 8 → 12 ore.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Una squadra di pulizia arriva da sola e lava il capannone più sporco: ogni 6 → 3 → 1,5 minuti. Anche la polvere si deposita più piano.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Una parte maggiore delle entrate mentre sei via: 30 → 40 → 50 → 60%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Il forno di riscaldo porta le billette alla temperatura di laminazione (circa 1150–1200 °C). Più capacità = più billette all\'ora.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Un forno a longheroni solleva le billette passo dopo passo attraverso il forno e le scalda in modo uniforme da tutti i lati.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Una gru a magneti sposta da sola le billette dalla placca di raffreddamento al forno di riscaldo.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Carica a caldo: le billette vanno dritte dalla colata continua al forno su una via a rulli, ancora calde. Risparmia energia e tempo, e nessuno deve portarle.',
'Faster rolling: the mill turns more billets into rebar.':'Laminazione più veloce: il laminatoio trasforma più billette in tondino.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'Lo slitting divide la barra in due o più fili nel laminatoio, così escono più barre sottili insieme.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Una via a rulli dal laminatoio al taglio e piega, così il tondino ci arriva da solo.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'La linea di tempra raffredda con acqua la superficie della barra subito dopo l\'ultima gabbia. Più capacità = più barre.',
'A faster finishing block on the wire-rod line.':'Un blocco finitore più veloce sulla linea vergella.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'I ventilatori raffreddano in modo controllato le spire di vergella sul trasportatore, così l\'acciaio prende la struttura giusta.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Un trasportatore dalla linea vergella alle reti saldate, così i rotoli ci arrivano da soli.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Una saldatrice più veloce: più vergella diventa rete saldata.',
'Faster bending machines at cut & bend.':'Piegatrici più veloci al taglio e piega.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Un contratto ferroviario migliore: il treno paga di più per tonnellata – e anche la nave, una volta costruito il molo.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Un contratto navale migliore: la nave paga di più per tonnellata. Il suo prezzo si basa sul contratto ferroviario, quindi la nave paga sempre più di tutti.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Più pile di elettrolizzatori nel capannone. Elettricità e acqua diventano idrogeno e ossigeno; ogni livello produce più idrogeno per il forno a tino.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Deposito di idrogeno: prima serbatoi, poi una caverna rivestita. Il deposito rende regolare la produzione, e uno più grande fornisce più idrogeno al minuto al forno a tino.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Un forno a tino più grande: i pellet scendono nel forno mentre l\'idrogeno caldo sale e ne prende l\'ossigeno. Ogni livello produce più DRI al minuto.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Più treni di pellet all\'ora al parco pellet. Il forno a tino richiede circa 1,4 tonnellate di pellet per tonnellata di DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Un nastro in galleria più veloce per il DRI caldo, dal forno a tino al nastro di carica del forno ad arco.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Più potenza per il forno elettrico di fusione: sei elettrodi in fila fondono il DRI in ghisa liquida. Più MW vuol dire più ghisa liquida per il convertitore.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Carri siluro più grandi e veloci tra il forno elettrico di fusione e il convertitore LD.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Un carro siluro in più sulla linea, così la ghisa liquida non aspetta mai un carro vuoto.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Una linea di cernita con telecamere, laser e getti d\'aria toglie rame e altri materiali indesiderati dal rottame in arrivo. Rottame più pulito fa acciaio migliore: prezzo più alto e meno cricche superficiali. Ogni livello separa di più.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Il riscaldamento a induzione e plasma nella paniera tiene il surriscaldo vicino a 30 °C. Troppo freddo e gli scaricatori si intasano, troppo caldo e la linea deve colare più piano. Ogni livello tiene la temperatura più stabile.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Una telecamera IR controlla se nel getto dalla siviera c\'è scoria e chiude il cassetto prima che entri nella paniera. Meno billette difettose.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Agitazione elettromagnetica: bobine intorno ai cristallizzatori agitano l\'acciaio liquido per una struttura più uniforme. Meno difetti – anche quando la linea va veloce.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Linea ad alta velocità: ogni linea cola il 12% più veloce per livello. Senza agitazione, l\'alta velocità dà più billette difettose.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Un arco di ispezione sopra la linea: telecamere e un laser leggono la superficie della billetta incandescente. Le billette difettose vengono segnate con un anello rosso e molate da un robot sulla placca di raffreddamento, invece di essere vendute a poco prezzo.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Passaporto digitale del prodotto: ogni fascio riceve un codice QR che mostra da dove viene l\'acciaio e quanta CO₂ è costato. I clienti pagano un prezzo verde – più bassa è la CO₂ per tonnellata, più è alto.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Dalla colata al tondino senza sosta: la linea inferiore non viene tagliata ma passa dritta in un riscaldatore a induzione, gabbie con motori propri e una tempra ad acqua in linea. Niente placca di raffreddamento né forno di riscaldo – meno energia e CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Gabbie più veloci sulla linea continua. Velocità di colata e di laminazione devono coincidere: se la barra è più veloce delle gabbie, il resto viene tagliato in billette.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Un\'ansa tra la colata e le gabbie compensa la differenza di velocità e trattiene la barra durante il cambio cilindri. Se l\'ansa non basta, la barra va tagliata in billette.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Celle robot alla fine della linea continua: due robot piegano le barre su disegno e due robot di saldatura assemblano gabbie d\'armatura – il prodotto di maggior valore.',
'Faster robot cells: more cages per minute.':'Celle robot più veloci: più gabbie al minuto.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'La scoria viene frantumata e macinata per sostituire il cemento, invece di essere venduta come inerte. Ogni livello alza il prezzo della scoria.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'Il calore di scarto dell\'acqua di raffreddamento e dei fumi va al teleriscaldamento. Fa guadagnare ogni secondo in cui il forno è in marcia – di più quanto più alta è la potenza.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Cattura CO₂: un assorbitore lava via la CO₂ dai fumi e un compressore la mette in un serbatoio. Meno CO₂ per tonnellata dà un prezzo verde più alto.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Gemello digitale: un modello dal vivo di tutto l\'impianto in sala controllo. Gli operatori pianificano meglio, quindi tutto l\'acciaio si vende un po\' meglio. Il livello massimo per gli operatori.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Una cella di elettrolisi in più nella sala. Ogni cella ha il suo anodo e viene spillata nella canala comune. Più celle fanno più acciaio.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Trasformatore e raddrizzatore più potenti: più corrente (kA) in ogni cella. È la corrente a scindere l\'ossido di ferro, quindi più corrente fa più acciaio.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Un robot anodi più veloce cambia gli anodi consumati in meno tempo, così ogni cella resta ferma di meno.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'L\'ossigeno degli anodi viene compresso e venduto via condotta. Ogni livello rende di più per tonnellata di O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Siviere (o carri lastre) più grandi sui carri di trasferimento, che vanno anche un po\' più veloci.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Un carro in più sulla linea di trasferimento, così l\'impianto non aspetta mai un carro vuoto.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Convertitore di potenza e bobina più forti sul forno a induzione: fonde le lastre di ferro più in fretta.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Più potenza alle torce al plasma: più minerale fine ridotto e fuso al minuto.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Una torcia al plasma in più intorno all\'elettrodo cavo: più potenza nel reattore.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Più minerale fine nel silo al minuto. Il reattore richiede circa 1,5 tonnellate di fini per tonnellata d\'acciaio.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Il condensatore ritrasforma il vapore acqueo del reattore in acqua e la manda agli elettrolizzatori. Più acqua recuperata dà più idrogeno.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Una vasca di elettrolisi in più nella sala vasche, con i suoi catodi.',
'A higher current density: the iron grows faster on the cathode plates.':'Una densità di corrente più alta: il ferro cresce più in fretta sui catodi.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Un robot di raccolta più veloce: estrae dalle vasche le lastre di ferro finite e le impila per i carri lastre.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'La colata a cinghie: due cinghie d\'acciaio raffreddate ad acqua scorrono con l\'acciaio in mezzo. Cinghie più veloci colano più nastro al minuto.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'La paniera a induzione fonde le lastre di ferro e tiene caldo l\'acciaio davanti alla colata nastri. Più potenza a induzione fonde più lastre.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Un aspo in più: mentre si toglie un coil, il prossimo si sta già avvolgendo. Più aspi portano via più nastro.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Le gabbie in linea laminano il nastro più sottile. I coil sottili a caldo possono sostituire l\'acciaio laminato a freddo e valgono di più.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Capsule più veloci nel tubo: la merce arriva prima e i clienti pagano di più.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Meno pressione nel tubo vuol dire meno attrito dell\'aria: più capsule all\'ora a parità di potenza.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Lo spazioporto lancia e riceve navette più spesso: lander cargo e rimorchiatori di ritorno hanno più capacità.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Campi solari più grandi sulla Luna danno più energia ai reattori, che fondono e scindono più regolite.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Escavatori più numerosi e più grandi portano la regolite dalla cava. Solo circa un quinto della roccia diventa ferro.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Un reattore in più per l\'elettrolisi della regolite fusa: ferro al catodo, ossigeno all\'anodo.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Lander cargo più grandi portano più acciaio spaziale dalla Luna allo spazioporto.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Laser da taglio più potenti sui droni intorno all\'asteroide staccano più ferro-nichel.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'I separatori magnetici tirano fuori il metallo da roccia e polvere. Più separatori ne raccolgono di più.',
'The induction melters melt the metal into nickel steel. More power melts more.':'I fusori a induzione fondono il metallo in acciaio al nichel. Più potenza ne fonde di più.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'I rimorchiatori di ritorno portano a casa il metallo dall\'asteroide. Più rimorchiatori ne portano di più.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'I gruisti manovrano la gru rottame dalla console e dalla cabina. Ogni operatore dà alla gru una presa più grande e un po\' più di velocità.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Gli operatori di sala controllo gestiscono il forno dalla sala controllo: il carro paiole parte prima e va più veloce, così la paiola non ferma mai il forno.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Gli operatori di colaggio manovrano la gru lingottiere dalla console (più veloce per ogni operatore) e mandano un carro di trasporto in più con i lingotti.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Gli operatori di colata stanno alla console della colata in sala controllo e nella gru a magneti. Ogni operatore manda un carro di trasporto in più con le billette.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Gli operatori del laminatoio lo gestiscono dalla console. Ogni operatore manda un carro di trasporto in più con il tondino.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Gli operatori di tempra gestiscono la linea dalla console; ognuno manda un carro di trasporto in più.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Gli operatori vergella gestiscono la linea dalla console; ognuno manda un carro di trasporto in più.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Gli operatori di saldatura gestiscono la linea reti dalla console; ognuno manda un carro di trasporto in più.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Gli operatori di piegatura gestiscono il taglio e piega dalla console; ognuno manda un carro di trasporto in più.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Gli operatori DRI gestiscono elettrolisi, deposito e forno a tino dalla console. Ogni operatore dà un po\' più di idrogeno e DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Gli operatori celle sorvegliano le celle dalla console: corrente, temperatura e cambio anodi. Ogni operatore dà un po\' più di acciaio.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Gli operatori plasma gestiscono il reattore dalla console. Ogni operatore dà un po\' più di acciaio.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Gli operatori vasche sorvegliano le vasche e i robot dalla console. Ogni operatore dà qualche lastra in più.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Gli aiutanti minerale portano il minerale dal parco minerale allo skip, e i pani di ghisa alla vendita.',
'Scrap helpers carry scrap from the pile to the charging area.':'Gli aiutanti rottame portano il rottame dal cumulo all\'area di carica.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Gli aiutanti forno svuotano la paiola e riforniscono la rastrelliera elettrodi.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Gli aiutanti lingotti mettono le lingottiere sulla piastra di base, portano mattoni di canale, polvere esotermica e lingottiere calde, e vendono i lingotti.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Gli aiutanti billette portano le billette dalla placca di raffreddamento al riscaldo o alla vendita.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Gli aiutanti laminatoio portano il tondino al taglio e piega o alla vendita.',
'Quench helpers carry Quenched rebar onward or to sale.':'Gli aiutanti tempra portano il tondino temprato avanti o alla vendita.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Gli aiutanti vergella portano i rotoli alle reti saldate o alla vendita.',
'Mesh helpers take the rebar mesh to sale.':'Gli aiutanti reti portano le reti saldate alla vendita.',
'Bending helpers take the bent rebar to sale.':'Gli aiutanti piegatura portano il tondino sagomato alla vendita.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Quando una gru o un nastro fa il lavoro, aspettano alla console.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Gli operatori DRI stanno alla console nell\'impianto DRI – qui nessuno trasporta niente a mano.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Gli operatori celle stanno alla console nella sala celle – qui nessuno trasporta niente a mano.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Gli operatori plasma stanno alla console accanto al reattore – qui nessuno trasporta niente a mano.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Gli operatori vasche stanno alla console nella sala vasche – le lastre le raccolgono i robot.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'La sala controllo: da qui si comandano il forno, la gru siviere e la colata continua. Tocca una console per prenderne il controllo.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Materie prime per il forno per ghisa: cokeria e torri Cowper (trasformatori per il forno elettrico). Il forno non può andare più veloce delle sue forniture.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'L\'area ghisa: minerale e coke diventano ghisa liquida, che va all\'area fusoria con il carro siluro. Il surplus si cola in pani di ghisa.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Il parco rottame: il rottame passa dai cumuli all\'area di carica accanto al forno.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Impianti di servizio per il forno: calce e dolomite, ossigeno e carbone. Il forno non fonde mai più in fretta di quanto fornisce l\'impianto più debole.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'L\'area fusoria: ghisa liquida e rottame diventano acciaio liquido a circa 1600 °C. Il tipo di forno cambia nel corso del gioco.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Il forno siviera riscalda l\'acciaio in siviera con elettrodi e mette a punto le leghe. Più qualità dà un prezzo più alto.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Colata in lingotti: l\'acciaio sale dal basso nelle lingottiere poste su una piastra. Quando i lingotti sono solidi, le lingottiere si sfilano.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Colata continua: l\'acciaio scorre dalla siviera attraverso la paniera in cristallizzatori di rame raffreddati ad acqua ed esce come una barra senza fine che viene tagliata in billette.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Vendita: il camion compra tutto quello che porti. I soldi degli aiutanti si accumulano lì accanto. Quando ferrovia o molo sono costruiti, il camion porta lì i carichi e ottieni il prezzo del treno o della nave.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Riscaldo: le billette fredde vengono portate a circa 1200 °C per poterle laminare.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Il laminatoio: la billetta incandescente passa in molte gabbie e diventa sottili barre d\'armatura.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Tempra: il raffreddamento ad acqua dà una pelle dura e un cuore tenace – tondino B500 robusto senza leghe costose.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'La linea vergella: blocco finitore, testa formaspire e trasportatore di raffreddamento producono rotoli di filo sottile.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Le reti saldate: la vergella diventa rete elettrosaldata per cemento armato.',
'Sale 2: a second truck for the products at the far end of the line.':'Vendita 2: un secondo camion per i prodotti in fondo alla linea.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Taglio e piega: il tondino viene tagliato e piegato su disegno per ogni cantiere – il valore più alto per tonnellata.',
'Shipping: train and ship pay more per tonne than the truck.':'Spedizioni: treno e nave pagano più del camion per ogni tonnellata.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Lotto di riserva: qui finisce un vecchio impianto quando se ne costruisce uno nuovo. A riposo resta buio e costa un po\' di manutenzione finché non lo demolisci.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'DRI a idrogeno: gli elettrolizzatori producono idrogeno, un deposito lo regola e il forno a tino riduce i pellet di minerale in spugna di ferro (DRI). Dal camino esce vapore acqueo, non CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Forno elettrico di fusione: un lungo forno rettangolare con sei elettrodi in fila. Il DRI fonde in ghisa liquida verde che va al convertitore LD con il carro siluro; la scoria esce dall\'altra estremità.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Linea continua: la barra va dritta dalla colata attraverso riscaldatore, gabbie e tempra fino ai fasci di tondino finiti.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Tecnica di colata: alimentatori e computer per paniera riscaldata, rilevatore di scoria, agitazione, linea ad alta velocità e ispezione. Qui si gestiscono surriscaldo e qualità delle billette.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Sottoprodotti: quello che era scarto diventa guadagno – la scoria diventa cemento, il calore di scarto teleriscaldamento, e la CO₂ viene catturata.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Celle robot: robot di piegatura e saldatura fanno gabbie d\'armatura con il tondino della linea continua. Carri senza conducente le portano fuori.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Elettrolisi di ossidi fusi: il minerale sciolto in un bagno di ossidi fusi viene scisso dalla corrente continua in acciaio liquido e ossigeno. Niente carbone, niente idrogeno – solo elettricità.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Plasma di idrogeno: il minerale fine viene soffiato in un arco di plasma di idrogeno. Riduzione e fusione avvengono nello stesso reattore; ne escono acciaio liquido e vapore acqueo.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Elettroestrazione a bassa temperatura: il minerale di ferro si scioglie in un bagno caustico a circa 110 °C e la corrente deposita ferro puro in lastre sui catodi. Le lastre si fondono nel forno a induzione.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Colata nastri: le lastre di ferro della sala vasche vengono fuse e colate tra due cinghie d\'acciaio raffreddate in un nastro sottile, poi laminato e avvolto – dall\'acciaio liquido al coil in pochi minuti.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Lo spazioporto: navette riutilizzabili partono con i rifornimenti e atterrano con acciaio spaziale dalla Luna e acciaio al nichel dall\'asteroide.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Operazioni lunari: da qui si gestisce e si potenzia la base lunare. L\'ologramma mostra la base dal vivo.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Operazioni asteroidi: da qui si gestisce e si potenzia la raffineria di asteroidi. L\'ologramma mostra l\'asteroide e i droni da taglio.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Il terminal maglev: la merce viene caricata in capsule che fluttuano su magneti in un tubo a bassa pressione.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Vecchio acciaio da rifondere. I forni elettrici possono fare acciaio nuovo quasi solo con il rottame.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Minerale di ferro: ossido di ferro che va ridotto con il coke nell\'altoforno per diventare ferro.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Ghisa in pani: ghisa liquida colata in piccole barre dalla macchina a colare. Si vende quando l\'area fusoria non ne ha bisogno.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Scoria: calce e ossidi che galleggiano sull\'acciaio. Si versa nella paiola e si vende frantumata come inerte.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Gli elettrodi di grafite portano la corrente nel forno ad arco e si consumano piano piano.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Lingottiere: grossi stampi di ghisa in cui l\'acciaio si solidifica.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Lingottiere calde appena sfilate. Devono raffreddarsi nel deposito lingottiere prima di essere riusate.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Mattoni di canale: tubi refrattari che portano l\'acciaio dalla colonna di colata, sotto la piastra e su nelle lingottiere.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Polvere esotermica: polvere isolante che tiene liquida più a lungo la testa del lingotto, così la cavità di ritiro finisce nella parte che si taglia via.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Lingotto: acciaio colato in una lingottiera. Con la colata continua, i lingotti diventano piccoli lotti di acciaio speciale a prezzo più alto.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Billetta: una barra d\'acciaio quadrata dalla colata continua – la materia prima del laminatoio.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Tondino: barre nervate che danno al calcestruzzo la sua resistenza a trazione.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Tondino temprato: pelle temprata e cuore tenace – robusto e saldabile.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Vergella: filo sottile in grandi rotoli, per reti, chiodi e prodotti in filo.',
'Rebar mesh: welded grids for concrete floors and walls.':'Rete saldata: griglie saldate per pavimenti e pareti in cemento armato.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Tondino sagomato: tagliato e piegato su disegno, pronto da posare nella cassaforma.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Tondino dritto dalla linea continua – temprato in linea, tagliato e legato in fasci. Senza forno di riscaldo c\'è meno CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Gabbie d\'armatura saldate che vanno dritte in cantiere – il massimo valore per tonnellata.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Il convertitore Bessemer (inventato nel 1856) soffia aria nella ghisa liquida. La combustione di carbonio e silicio dà tutto il calore – niente combustibile. Qui: entrano ghisa liquida e un po\' di rottame freddo, soffia, poi si inclina per lo spillaggio.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Il forno Martin-Siemens (anni 1860) è riscaldato con gas e aria preriscaldati e può fondere molto rottame; una colata dura ore. Qui: rottame e ghisa liquida in casse, e serve la calce.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'Il convertitore LD (BOF) (1952) soffia ossigeno puro dall\'alto con una lancia. Circa 40 minuti per colata, 75–85% ghisa liquida e il resto rottame. Servono calce e ossigeno.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Il forno elettrico ad arco fonde il rottame con gli archi di tre elettrodi di grafite – la ghisa liquida non serve. Qui: cesta di rottame, potenza, calce e ossigeno.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'Il forno ad arco UHP (altissima potenza) ha pannelli raffreddati ad acqua, un grande trasformatore, lance a ossigeno e iniezione di carbone per la scoria schiumosa. Meno di un\'ora da uno spillaggio all\'altro.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Carica a nastro: il rottame entra di continuo attraverso un tunnel di preriscaldo, dritto in un bagno piatto. Circa il 45% dell\'acciaio resta nel forno (il piede liquido), così il rottame fonde affondando nell\'acciaio liquido. La volta resta chiusa, l\'arco è sepolto nella scoria schiumosa e il piede liquido rende la marcia stabile, con poco flicker. Si spilla dal fondo (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'DRI a idrogeno (intorno al 2030): lo stesso forno ad arco a nastro, ora alimentato anche con DRI caldo prodotto con idrogeno. Più DRI dà acciaio più pulito e meno CO₂, ma richiede più potenza e calce.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Fusione elettrica (intorno al 2035): il DRI viene fuso in ghisa liquida verde in un forno elettrico, e il vecchio convertitore LD riparte per soffiarla in acciaio con un po\' di rottame – come ai tempi dell\'LD, ma senza coke.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Elettrolisi di ossidi fusi (intorno al 2040): la sala celle fa acciaio liquido da minerale ed elettricità. I carri di trasferimento portano qui l\'acciaio; un forno di attesa a induzione lo raccoglie in una colata e lo spilla nelle siviere di colata.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Plasma di idrogeno (intorno al 2045): il reattore al plasma trasforma il minerale fine in acciaio liquido in un solo passaggio. Il forno di attesa riceve l\'acciaio e lo spilla nelle siviere di colata.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Elettroestrazione a bassa temperatura (intorno al 2050): le lastre di ferro della sala vasche si fondono nel forno a induzione e si spillano nelle siviere di colata. Niente arco, niente carbone – solo elettricità e ferro puro.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Colata nastri (intorno al 2060): il forno a induzione fonde ancora lastre per le siviere di colata, ma una nuova linea sotto l\'acciaieria cola le lastre direttamente in un nastro sottile tra due cinghie d\'acciaio raffreddate e lo lamina in coil in pochi minuti.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Trasporto maglev (intorno al 2070): capsule cargo a levitazione magnetica in un tubo a bassa pressione trasportano tutto l\'export – a un prezzo migliore della nave.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Base lunare (intorno al 2085): sulla Luna la regolite viene fusa e scissa con l\'elettricità in ferro e ossigeno. Il ferro diventa acciaio spaziale e scende con i lander cargo.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Raffineria di asteroidi (intorno al 2100): un asteroide di ferro e nichel viene tagliato dai laser, il metallo separato dai magneti e fuso a induzione – tutto a energia solare.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'L\'altoforno: minerale, coke e calcare entrano dall\'alto, il vento caldo viene soffiato dal basso. Il coke brucia e riduce il minerale in ghisa liquida con circa il 4% di carbonio.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Forno elettrico per ghisa: tre elettrodi Söderberg danno il calore e il coke fa solo da riducente. Niente torri Cowper – più potenza (MVA) dà più ghisa.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Cassa rottame: rottame per il convertitore. Il Bessemer prende solo un po\' di rottame freddo; l\'LD circa un quinto di rottame.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Casse di carica: il rottame si mette in casse che la macchina caricatrice rovescia nel forno attraverso le porte.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Cesta di carica: la gru solleva la cesta sopra il forno, la volta si sposta di lato e il rottame cade dentro.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Uno scivolo sul tratto di carica: il rottame portato qui finisce sul nastro di carica. La gru di carica fa questo lavoro da sola.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'La carica è a riposo: l\'acciaio arriva liquido dal nuovo impianto, quindi qui non si carica rottame.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'La carica è a riposo: il forno a induzione riceve le lastre di ferro con i carri lastre, quindi qui non si carica rottame.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Sali qui quando il forno è pronto e l\'acciaio viene spillato in siviera.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Lo skip porta il minerale su per il piano inclinato fino alla bocca dell\'altoforno. Lascia qui il minerale.',
'Sale at the ore train':'Vendita al treno del minerale',
'Pig iron is sold here.':'Qui si vende la ghisa in pani.',
'Electrode rack':'Rastrelliera elettrodi',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Il forno ad arco consuma elettrodi. Con la rastrelliera vuota l\'arco è debole e il forno fonde più piano.',
'Bottom plate':'Piastra di base',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Metti qui le lingottiere, più mattoni di canale e polvere esotermica. L\'acciaio sale dal basso nelle lingottiere.',
'Mould store':'Deposito lingottiere',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Da qui le lingottiere fredde vanno alla piastra di base. Quelle calde tornano qui a raffreddare.',
'Slag yard':'Parco scoria',
'Empty the slag pot here. The slag is sold as aggregate.':'Svuota qui la paiola. La scoria si vende come inerte.',
'Buys every product at the sales-contract price.':'Compra ogni prodotto al prezzo del contratto di vendita.',
'Truck 2':'Camion 2',
'The ship at the quay pays the best price, for export.':'La nave al molo paga il prezzo migliore, per l\'export.',
'Feed: billets':'Ingresso: billette',
'Drop billets here and they go into the reheating furnace.':'Lascia qui le billette ed entrano nel forno di riscaldo.',
'Feed: coils':'Ingresso: rotoli',
'Drop wire-rod coils here and they are welded into mesh.':'Lascia qui i rotoli di vergella e vengono saldati in reti.',
'Feed: bars':'Ingresso: barre',
'Drop rebar here and it is cut and bent.':'Lascia qui il tondino e viene tagliato e piegato.',
'Scrap pile':'Cumulo di rottame',
'Refilled by scrap deliveries. Pick up scrap here.':'Si riempie con le consegne di rottame. Prendi qui il rottame.',
'The ore train tips ore here. Take ore to the skip.':'Il treno del minerale scarica qui. Porta il minerale allo skip.',
'Electrode store':'Deposito elettrodi',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Nuovi elettrodi di grafite. Portali alla rastrelliera elettrodi accanto al forno.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Mattoni di canale già pronti. Portali alla piastra di base.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Sacchi di polvere esotermica. Portali alla piastra di base.',
'Hot moulds':'Lingottiere calde',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Lingottiere appena sfilate. Portale al deposito lingottiere a raffreddare.',
'Slag pot':'Paiola',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Si riempie di scoria mentre il forno fonde. Una paiola piena ferma il forno!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Selettore: la ghisa liquida va all\'area fusoria, oppure viene colata in pani da vendere. Salici sopra per cambiare.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Selettore: Auto, solo colata in lingotti o solo colata continua. Salici sopra per cambiare.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Programma laminatoio: tondino, vergella o entrambi. Salici sopra per cambiare.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Selettore: quanta parte della carica è DRI – 30, 50 o 70%. Più DRI dà acciaio più pulito e meno CO₂, ma richiede più potenza e calce. Salici sopra per cambiare.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Selettore: pellet da DRI (puliti) o pellet da altoforno, più economici. Il forno di fusione tollera più ganga del forno ad arco: i pellet da altoforno danno più pellet per contratto, ma più scoria e potenza. Salici sopra per cambiare.',
'Transport car':'Carro di trasporto',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Un carro senza conducente porta i prodotti finiti dalla pila al cliente o alla stazione successiva. I soldi arrivano subito.',
'Furnace desk':'Console del forno',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Il forno si comanda da qui. Tocca la console per prenderne il controllo: +10% potenza, e spilla appena l\'acciaio è pronto. Se te ne vai, l\'automazione riprende il controllo.',
'Caster desk':'Console della colata',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'La colata continua si comanda da qui. Prendi il controllo per +15% velocità di colata finché resti seduto qui.',
'Ladle-crane desk':'Console gru siviere',
'The ladle crane is watched from here. It runs by itself.':'La gru siviere si sorveglia da qui. Lavora da sola.',
'Crane pulpit':'Console gru',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'I gruisti stanno qui e nella cabina. La gru rottame lavora da sola.',
'The magnet crane is watched from here. It runs by itself.':'La gru a magneti si sorveglia da qui. Lavora da sola.',
'Operator desk':'Console operatori',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Gli operatori gestiscono la stazione da qui. Nessuno trasporta a mano – gru, nastri e carri di trasporto spostano tutto.',
'Control room':'Sala controllo',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Il forno, la gru siviere e la colata continua si comandano da qui. Gli operatori stanno alle console; puoi prendere tu il controllo di una console.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'A riposo: freddo, senza fumo né luci. Costa un po\' di manutenzione ogni minuto. Demolisci per liberare il lotto e recuperare un po\' di rottame.',
'It can be restarted when a later furnace needs it.':'Si può riavviare quando un forno futuro ne avrà bisogno.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Paga per smantellare il vecchio impianto: il lotto si libera, la manutenzione finisce e un po\' di rottame torna al parco rottame.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Un impianto a riposo si può riavviare quando un forno futuro ne ha bisogno. Il convertitore LD con i suoi carri siluro torna con il forno elettrico di fusione.',
'Torpedo car':'Carro siluro',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Un carro ferroviario isolato che porta la ghisa liquida a circa 1450 °C dall\'altoforno all\'area fusoria.',
'Ladle':'Siviera',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Un mantello d\'acciaio con rivestimento refrattario. Riceve l\'acciaio dal forno, e la gru la porta al forno siviera e alla colata.',
'Ladle car':'Carro siviera',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Il carro porta la siviera su rotaie da sotto il forno al forno siviera, dove l\'acciaio viene trattato con la siviera ancora sul carro. La gru siviere solleva quella trattata verso la colata e posa quella vuota sul supporto siviere, dove il carro la prende e la riporta sotto lo spillaggio.',
'Hot-metal ladle':'Siviera per ghisa',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Il carro siluro versa la ghisa in questa siviera, che poi la carica nel forno.',
'Pig casting machine':'Macchina a colare',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Una catena di piccoli stampi. Qui la ghisa liquida che non va all\'area fusoria diventa ghisa in pani.',
'Ore train':'Treno del minerale',
'The ore train tips iron ore into the ore yard.':'Il treno scarica il minerale di ferro nel parco minerale.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Gli aiutanti liberi aspettano qui mentre una gru o un nastro fa il loro lavoro, e tornano a trasportare quando serve.',
'Tapper’s desk':'Console spillatore',
'The tapper sits here and taps the furnace for you when it is ready.':'Lo spillatore sta qui e spilla il forno per te quando è pronto.',
'Stand on the pad to pay; the money goes in bit by bit.':'Resta sul riquadro per pagare; i soldi entrano poco a poco.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Avvia una nuova acciaieria da zero e ottieni esperienza, che aumenta tutte le entrate per sempre.',
'Plot':'Lotto',
'{0} will be built here.':'Costruzione prevista qui: {0}.',
'Helper':'Aiutante',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Un carro ferroviario isolato che porta la ghisa liquida verde dal forno elettrico di fusione al convertitore LD.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'Il convertitore LD è stato demolito. Al forno elettrico di fusione serve un convertitore – qui nell\'area fusoria se ne costruisce uno nuovo.',
'Transfer car':'Carro di trasferimento',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Un carro semovente con siviera isolata. Prende l\'acciaio liquido all\'impianto e lo versa nel forno di attesa dell\'area fusoria.',
'Plate wagon':'Carro lastre',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Un carro piatto con pile di lastre di ferro dalla sala vasche. Nell\'area fusoria le lastre vengono rovesciate nel deposito lastre del forno a induzione.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Al reattore al plasma serve idrogeno: gli elettrolizzatori e il deposito H₂ del vecchio impianto DRI ripartono. Il forno a tino resta freddo.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'L\'impianto DRI è stato demolito. Al reattore al plasma serve idrogeno – elettrolizzatori e deposito vengono ricostruiti qui.',
'Cell desk':'Console celle',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'La sala celle si comanda da qui. Tocca la console per prendere il controllo: +10% corrente nelle celle. Se te ne vai, l\'automazione riprende il controllo.',
'Plasma desk':'Console plasma',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Il reattore al plasma si comanda da qui. Tocca la console per prendere il controllo: +10% potenza. Se te ne vai, l\'automazione riprende il controllo.',
'Tank desk':'Console vasche',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'La sala vasche si comanda da qui. Tocca la console per prendere il controllo: +10% corrente nelle vasche. Se te ne vai, l\'automazione riprende il controllo.',
'Ladle turret':'Torretta siviere',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Una torretta girevole con due bracci. La gru posa la siviera piena sul braccio libero dietro. Quando la siviera sopra la paniera è vuota, la torretta ruota di 180° e la prossima cola senza interruzione. Quella vuota viene tolta da dietro.',
'Ladle shroud':'Tubo scaricatore',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Un tubo ceramico dal cassetto della siviera fin dentro la paniera. Protegge l\'acciaio dall\'aria, così non assorbe ossigeno e azoto.',
'Tundish':'Paniera',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Una vasca rivestita di refrattario, con coperchio, su un carro. Distribuisce l\'acciaio in modo uniforme a tutte le linee e tiene un livello costante, così scoria e inclusioni salgono a galla. Mantiene la colata mentre la torretta cambia siviera.',
'Moulds':'Cristallizzatori',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Tubi di rame raffreddati ad acqua, uno per linea. L\'acciaio forma una pelle solida contro il rame, e il cristallizzatore oscilla su e giù perché la pelle non si attacchi.',
'Spray chamber':'Camera di spruzzatura',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Ugelli d\'acqua spruzzano la barra sotto il cristallizzatore finché è solida fino al cuore. Dalla camera sale vapore.',
'Withdrawal and straightening':'Estrazione e raddrizzatura',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Coppie di rulli motorizzati estraggono la barra dal cristallizzatore alla velocità di colata e la raddrizzano dopo la curva. La velocità segue l\'arrivo dell\'acciaio: se la prossima siviera è in ritardo le linee rallentano (e se serve alcune si chiudono), così la paniera non resta mai a secco durante il cambio siviera.',
'Cutting':'Taglio',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'La barra in movimento viene tagliata a misura di billetta. Una cesoia idraulica la trancia; un cannello da taglio viaggia con la barra e la taglia a fiamma con meno perdite d\'acciaio.',
'Cooling bed':'Placca di raffreddamento',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Longheroni dentati fanno avanzare le billette passo dopo passo mentre si raffreddano dal rosso al grigio. Da qui vanno al riscaldo o alla vendita.',
'Charging section':'Tratto di carica',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'La parte aperta del nastro di carica, lungo il parco rottame. La gru di carica posa il rottame in modo uniforme per tutta la lunghezza, e lo strato avanza piano verso il tunnel.',
'Oscillating conveyor':'Trasportatore oscillante',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Non un nastro su rulli ma un lungo canale d\'acciaio scosso da un motore: piano in avanti, veloce indietro. A ogni colpo il rottame scivola un po\' più avanti. La velocità segue quanto in fretta fonde il forno.',
'Dynamic seal':'Tenuta dinamica',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'All\'ingresso del tunnel un ventilatore e pesanti tende di catene tengono fuori l\'aria falsa, così i fumi non si diluiscono con aria fredda.',
'Preheating tunnel':'Tunnel di preriscaldo',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'I fumi del forno (circa 1200 °C) tornano indietro nel tunnel, incontro al rottame. Il rottame si scalda – rosso scuro verso il forno – e fonde con meno elettricità. Un nastro più veloce vuol dire meno tempo nel tunnel.',
'Post-combustion':'Post-combustione',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Sei iniettori soffiano aria nel tunnel. Il CO nei fumi brucia in CO₂ e dà altro calore al rottame. L\'aria si regola in base all\'ossigeno nel gas in uscita dal tunnel.',
'Off-gas duct':'Condotto fumi',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'I fumi escono dal lato di carica del tunnel – non dalla volta del forno – e salgono in un condotto raffreddato ad acqua fino a una camera di calma, dove cadono scintille e polvere grossa.',
'Bag filter and stack':'Filtro a maniche e camino',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Il gas viene pulito in un filtro a maniche: la polvere resta su maniche di tessuto pulite con impulsi di aria compressa. Un ventilatore di aspirazione tira il gas attraverso tutto l\'impianto e fuori dal camino.',
'Connecting car':'Carro di collegamento',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'L\'ultima parte del trasportatore, telescopica, su un proprio carrello. Entra da un\'apertura nel mantello del forno e il rottame cade dritto nel bagno liquido. La punta è la parte più sollecitata.',
'Slag door':'Porta di scorifica',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'La scoria schiumosa trabocca di continuo dalla soglia della porta di scorifica e cade nella fossa scoria. Ossigeno e carbonio la tengono schiumosa, così l\'arco resta coperto.',
'Slag pit':'Fossa scoria',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Qui la scoria cola e si solidifica. Una pala gommata svuota la fossa e la scoria si vende come inerte. Una fossa piena ferma il forno!',
'Temperature robot':'Robot di temperatura',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Il robot prende dal magazzino una sonda con guaina di cartone, infila la lancia nel bagno dalla porta di scorifica per qualche secondo, legge la temperatura e butta la sonda bruciata in un contenitore.',
'Charging crane':'Gru di carica',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Un carroponte con un grande magnete di sollevamento. Prende il rottame dal parco e lo posa in modo uniforme lungo il tratto di carica – nessuno deve portarlo a mano.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Un carroponte con magnete di sollevamento che preleva il rottame da solo.',
'A grab crane that moves ore to the skip by itself.':'Una gru a benna che sposta il minerale allo skip da sola.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'La gru siviere porta le siviere piene dallo spillaggio al forno siviera e alla colata, e riporta quelle vuote.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Una gru a magneti che porta le billette dalla placca di raffreddamento al forno di riscaldo.',
'Electrolyser hall':'Sala elettrolizzatori',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'File di elettrolizzatori scindono l\'acqua in idrogeno e ossigeno con l\'elettricità. L\'idrogeno va al deposito.',
'Hydrogen store':'Deposito di idrogeno',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Serbatoi in pressione per l\'idrogeno. Il deposito assorbe il surplus quando il forno a tino ne usa meno e ne dà di più quando ne usa di più.',
'Rock cavern':'Caverna',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Una caverna rivestita sottoterra: un deposito di idrogeno molto più grande dei serbatoi, con più portata verso il forno a tino.',
'Shaft furnace (DRI)':'Forno a tino (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'I pellet si caricano dall\'alto e scendono. L\'idrogeno caldo viene soffiato in basso e toglie l\'ossigeno al minerale. Ne esce spugna di ferro (DRI) – e vapore acqueo invece di CO₂.',
'Steam stack':'Camino del vapore',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Il gas di bocca viene lavato e raffreddato; l\'acqua condensa e dal camino esce vapore acqueo. L\'idrogeno non usato torna nel forno.',
'Hot DRI bin':'Deposito DRI caldo',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Un deposito per il DRI caldo appena uscito dal forno a tino. Da qui il DRI va al forno ad arco o al forno elettrico di fusione.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'I pellet di minerale arrivano in treno e si scaricano qui. Un nastro li porta in cima al forno a tino.',
'DRI gallery':'Galleria DRI',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Un nastro in galleria chiusa e isolata porta il DRI caldo dal forno a tino al nastro di carica. Lì il DRI finisce sotto il rottame, fino alla quota che hai scelto.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Un lungo forno rettangolare con sei elettrodi Söderberg in fila. Il DRI cade dai sili in alto e fonde nella scoria; la ghisa liquida si spilla all\'estremità est.',
'DRI bins':'Sili DRI',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Tre sili sopra il forno distribuiscono il DRI in modo uniforme lungo tutto il forno.',
'Slag tapping':'Spillaggio scoria',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'La scoria esce di continuo all\'estremità ovest. Viene granulata e venduta al cementificio.',
'Hot-metal tapping':'Spillaggio ghisa',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'La ghisa liquida verde viene spillata nel carro siluro. I carri siluro la portano al convertitore LD.',
'Grinding robot':'Robot di molatura',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Il robot mola via cricche e macchie di scoria dalle billette che l\'arco di ispezione ha segnato con un anello rosso. Si perde un po\' di acciaio, ma la billetta si vende a prezzo pieno.',
'Tundish superheat':'Surriscaldo in paniera',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'Di quanti gradi l\'acciaio in paniera supera la sua temperatura di solidificazione. La finestra è 20–40 °C: più freddo e gli scaricatori si intasano, più caldo e la linea deve colare più piano. La paniera riscaldata lo tiene stabile.',
'Loop':'Ansa',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'La barra si inarca quando arriva più in fretta di quanto le gabbie la prendano. L\'ansa trattiene la barra anche durante il cambio cilindri.',
'Induction heater':'Riscaldatore a induzione',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Bobine di rame scaldano la barra in modo uniforme alla temperatura di laminazione con l\'elettricità – invece di un forno di riscaldo a gas.',
'Roll stands':'Gabbie di laminazione',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Otto gabbie, alternate orizzontali e verticali, ognuna con il suo motore. La barra diventa più sottile a ogni passaggio.',
'Inline quench':'Tempra in linea',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Un forte raffreddamento ad acqua dà una pelle dura e un cuore tenace – tondino robusto senza leghe costose.',
'Laser and shear':'Laser e cesoia',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Un laser misura la sezione e una cesoia volante taglia la barra a misura mentre corre.',
'Bundler':'Legatrice',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Le barre vengono raccolte e legate in fasci. Con il passaporto prodotto ogni fascio riceve un codice QR.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Trasformatori e un raddrizzatore trasformano la corrente alternata nella forte corrente continua che serve alle celle. Le sbarre la portano lungo tutta la sala.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Celle in fila: in ognuna il minerale si scioglie in un bagno di ossidi a circa 1600 °C. La corrente continua separa l\'acciaio liquido sul fondo e l\'ossigeno all\'anodo.',
'Tapping launder':'Canala di spillaggio',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Le celle si spillano dal fondo in una canala riscaldata che porta l\'acciaio al carro di trasferimento.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Un portale scorre lungo la sala e cambia da solo gli anodi consumati. La cella resta ferma durante il cambio.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'L\'ossigeno degli anodi viene raccolto, compresso e venduto via condotta – un sottoprodotto che fa guadagnare.',
'Ore-fines silo':'Silo minerale fine',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Minerale di ferro macinato fine. Viene soffiato nel reattore con aria compressa.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Il minerale fine cade in un arco di plasma di idrogeno che esce dall\'elettrodo cavo e dalle torce. L\'idrogeno prende l\'ossigeno; l\'acciaio liquido si raccoglie sul fondo.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'I fumi sono vapore acqueo. Il condensatore lo ritrasforma in acqua, che torna agli elettrolizzatori – un ciclo.',
'H₂ and water':'H₂ e acqua',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'L\'idrogeno dal deposito del vecchio impianto DRI scende al reattore; l\'acqua del condensatore risale agli elettrolizzatori.',
'Dissolution tank':'Vasca di dissoluzione',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'Il minerale di ferro macinato fine si scioglie in un bagno caustico caldo e concentrato. La soluzione ricca viene pompata alle vasche di elettrolisi.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'File di vasche di elettrolisi. La corrente deposita ferro puro in lastre sui catodi – un po\' come in una raffineria di zinco.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Un robot a portale estrae dalle vasche le lastre di ferro finite e le posa sull\'impilatore.',
'Plate stacker':'Impilatore di lastre',
'The iron plates are stacked here until the plate wagons take them.':'Qui le lastre di ferro restano impilate finché non le prendono i carri lastre.',
'Transfer line':'Linea di trasferimento',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Due binari: su uno si va carichi, sull\'altro si torna vuoti. La linea sale oltre gli impianti e prosegue sui vecchi binari dei carri siluro fino all\'area fusoria.',
'Furnace inlet':'Ingresso del forno',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Il carro di trasferimento versa l\'acciaio in una canala verso il forno di attesa (o rovescia le lastre su un alimentatore del forno a induzione).',
'Plate magazine':'Magazzino lastre',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Un robot alimenta la paniera a induzione con le lastre di ferro della sala vasche.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Le lastre si fondono a induzione e restano calde prima della colata – niente fiamma, niente arco.',
'Belt caster':'Colata a cinghie',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'L\'acciaio si solidifica tra due cinghie d\'acciaio raffreddate ad acqua che scorrono con lui. La macchina è molto più piccola di una colata continua e cola molto più in fretta.',
'In-line stands':'Gabbie in linea',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'Il nastro entra dritto nelle gabbie mentre è caldo – niente forno di riscaldo, niente taglio.',
'Laminar cooling':'Raffreddamento laminare',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Cortine d\'acqua raffreddano il nastro in modo controllato, così l\'acciaio prende la struttura giusta prima dell\'avvolgimento.',
'Down-coilers':'Aspi',
'The strip is wound into 25 t coils that go straight to export.':'Il nastro viene avvolto in coil da 25 t che vanno dritti all\'export.',
'Coil track':'Pista dei coil',
'Driverless cars take the coils along the edge of the works to the harbour.':'Carri senza conducente portano i coil lungo il bordo dell\'acciaieria fino al porto.',
'Maglev tube':'Tubo maglev',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Le capsule fluttuano su magneti in un tubo a bassa pressione. Coil e carichi spaziali ci viaggiano fino al terminal.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Tutto quello che l\'acciaieria vende viene caricato in capsule e spedito nel tubo sopra il mare.',
'Launch pad':'Rampa di lancio',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Navette riutilizzabili partono con i rifornimenti e atterrano di nuovo con carichi dallo spazio.',
'Hologram: the Moon base':'Ologramma: la base lunare',
'The base shown live: the reactors that run light up.':'La base dal vivo: i reattori in funzione si illuminano.',
'Hologram: the asteroid':'Ologramma: l\'asteroide',
'The asteroid and the cutter drones shown live.':'L\'asteroide e i droni da taglio dal vivo.',
'Earth':'Terra',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'La Terra che sorge sull\'orizzonte lunare. I rifornimenti partono da lì, e l\'acciaio arriva lì.',
'The Moon':'La Luna',
'The Moon base will stand here. Build it from the lunar operations room.':'Qui sorgerà la base lunare. Costruiscila dalla sala operazioni lunari.',
'The Moon base':'La base lunare',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Gli escavatori portano la regolite, le cupole di vetro la fondono e la scindono con l\'elettricità: ferro e silicio al catodo, ossigeno all\'anodo. I campi solari danno l\'energia.',
'The iron-nickel asteroid':'L\'asteroide di ferro e nichel',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Un asteroide di metallo quasi puro. I droni lo tagliano con i laser.',
'The asteroid refinery':'La raffineria di asteroidi',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'L\'anello magnetico separa il metallo dalla roccia, il modulo a induzione lo fonde. L\'energia viene da ali solari – e infine da un campo di specchi.',
'Space':'Spazio',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Navette, lander e rimorchiatori viaggiano tra lo spazioporto, la Luna e l\'asteroide.',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Nessuno è mai stato qui prima.',
'Everything on the planets works 10 % faster':'Tutto sui pianeti lavora il 10% più veloce',
'Planets +10 %':'Pianeti +10%',
'A quarter of the order is loaded · +10 {0} in the hold':'Un quarto dell\'ordine è caricato · +10 {0} nella stiva',
'Half of the order is loaded · +10 {0} in the hold':'Metà dell\'ordine è caricata · +10 {0} nella stiva',
'Three quarters of the order is loaded · +10 {0} in the hold':'Tre quarti dell\'ordine sono caricati · +10 {0} nella stiva',
'{0} are mounted on the ship!':'Montaggio sulla nave finito: {0}!',
'The shipyard is open!':'Il cantiere navale è aperto!',
'Mars can build a ship as big as a city':'Marte può costruire una nave grande come una città',
'{0} is finished!':'Costruzione finita: {0}!',
'The ship has reached the new home!':'La nave ha raggiunto la nuova casa!',
'Go to the ship and look':'Vai alla nave e guarda',
'The ship has arrived at {0}':'La nave è arrivata: {0}',
'Launch the city ship?':'Lanciare la nave città?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'A bordo ci sono {0} persone. La nave lascia Marte e non tornerà.<br><b>Marte e la Terra continuano a lavorare.</b> Puoi viaggiare tra tutti come prima.',
'Launch!':'Lancia!',
'+{0} {1} from the planet is in the hold':'+{0} {1} dal pianeta nella stiva',
'Star metal':'Metallo stellare',
'room for {0} people':'posto per {0} persone',
'{0} h at {1} % while away':'{0} h al {1}% mentre sei via',
'+{0} % forms':'+{0}% pezzi',
'flights {0} % shorter':'voli più brevi del {0}%',
'the ore robot comes along':'il robot del minerale viene con te',
'the ingot robot comes along':'il robot dei lingotti viene con te',
'the loading robot comes along':'il robot di carico viene con te',
'machines start at level {0}':'le macchine partono dal livello {0}',
'Welcome to {0}!':'Benvenuto su {0}!',
'The steelworks':'L\'acciaieria',
'Order finished':'Ordine finito',
'Order {0} %':'Ordine {0}%',
'You are here':'Sei qui',
'On the way to {0}':'In viaggio verso {0}',
'At {0}':'Arrivo: {0}',
'Ready to leave':'Pronta a partire',
'{0} of 12 sections':'{0} sezioni su 12',
'The city ship':'La nave città',
'{0} is ready!':'Tutto pronto: {0}!',
'{0} comes up from the ground':'Sbuca dal terreno: {0}',
'Carry the ore to the furnace':'Porta il minerale al forno',
'Carry the glowing ingots to the press':'Porta i lingotti roventi alla pressa',
'Load the {0} on the shuttle':'Carica sulla navetta: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: un nastro. Ora scorre tutto da solo!',
'{0}: faster robots':'{0}: robot più veloci',
'{0}: a robot carries now':'{0}: ora trasporta un robot',
'A rich vein shines in the ground! Go and mark it':'Una vena ricca brilla nel terreno! Vai a segnarla',
'A piece of a comet has landed! Fetch it':'È atterrato un pezzo di cometa! Prendilo',
'A trader has landed next to the shuttle':'Un mercante è atterrato accanto alla navetta',
'Rich ore! Everything here works 2× for 2 minutes':'Minerale ricco! Qui tutto lavora 2× per 2 minuti',
'Metal from a comet: +5 {0}':'Metallo da una cometa: +5 {0}',
'Everything here works 2× for 5 minutes':'Qui tutto lavora 2× per 5 minuti',
'+10 {0} in the hold':'+10 {0} nella stiva',
'{0} +2 levels':'{0} +2 livelli',
'A visiting trader':'Un mercante in visita',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'È gente in viaggio da tanto tempo, felice di incontrarti. Scegli un regalo:',
'Extra crew':'Equipaggio extra',
'2× for 5 min':'2× per 5 min',
'A crate of metal':'Una cassa di metallo',
'+10 in the hold':'+10 nella stiva',
'Machine parts':'Pezzi di macchina',
'+2 levels':'+2 livelli',
'Goal: build the <b>city ship</b>':'Obiettivo: costruisci la <b>nave città</b>',
'Goal: <b>launch the city ship</b>':'Obiettivo: <b>lancia la nave città</b>',
'Everybody is aboard. Go up to the ship':'Sono tutti a bordo. Sali sulla nave',
'People are moving aboard':'La gente sale a bordo',
'{0} is printed · {1} left':'In stampa: {0} · ancora {1}',
'Print the next section: {0}':'Stampa la prossima sezione: {0}',
'Saving for {0} · {1} steel':'Risparmi per: {0} · {1} acciaio',
'{0} needs {1} rare metal':'{0}: serve {1} metallo raro',
'Goal: <b>fly on</b>':'Obiettivo: <b>prosegui il viaggio</b>',
'Order: <b>{0} {1}</b>':'Ordine: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'Obiettivo: costruisci <b>{0}</b>',
'Empty the backpack first':'Prima svuota lo zaino',
'Carry crates here · {0} to go':'Porta qui le casse · ne mancano {0}',
'Fetch crates at the shuttle':'Prendi le casse alla navetta',
'Bring the glowing ingots to the press':'Porta i lingotti roventi alla pressa',
'Load the shuttle':'Carica la navetta',
'The order is finished. Go up to the ship':'L\'ordine è finito. Sali sulla nave',
'A rich vein: 2× for 2 minutes':'Una vena ricca: 2× per 2 minuti',
'Fetch the metal from the comet':'Prendi il metallo della cometa',
'Meet the trader':'Incontra il mercante',
'{0}: a robot that carries':'{0}: un robot che trasporta',
'{0}: a belt':'{0}: un nastro',
'Fetch glowing ingots':'Prendi i lingotti roventi',
'Fetch ore':'Prendi il minerale',
'Saving for {0} · {1} {2}':'Risparmi per: {0} · {1} {2}',
'The robots do the rest, also while you are away':'Al resto pensano i robot, anche mentre sei via',
'Year {0}':'Anno {0}',
'finished':'finito',
'{0} {1}/min':'{0} {1}/min',
'Crates':'Casse',
'Everything for the first station. The shuttle brought them.':'Tutto per la prima stazione. Le ha portate la navetta.',
'Dug out of the ground. Two loads become one ingot.':'Scavato dal terreno. Due carichi diventano un lingotto.',
'Tip the ore in here.':'Versa qui il minerale.',
'Glowing ingots':'Lingotti roventi',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0} appena uscito dal forno. Alla pressa serve ancora rovente.',
'Into the press':'Nella pressa',
'Put the glowing ingots here.':'Metti qui i lingotti roventi.',
'Shaped by the press. The ship needs them.':'Formati dalla pressa. Servono alla nave.',
'Loading ramp':'Rampa di carico',
'Every form counts for the order, and gives you one {0} to build with here.':'Ogni pezzo conta per l\'ordine e ti dà anche materiale per costruire qui: {0}.',
'The shuttle':'La navetta',
'It flies between the planet and the ship all day.':'Vola tra il pianeta e la nave tutto il giorno.',
'Up to the ship':'Su alla nave',
'Stand still on the ring to fly up. The planet keeps working.':'Resta fermo sull\'anello per salire. Il pianeta continua a lavorare.',
'The digger':'L\'escavatore',
'Digs {0}.':'Estrae {0}.',
'The furnace':'Il forno',
'Melts {0} into glowing {1}.':'Fonde {0} in lingotti roventi: {1}.',
'The press':'La pressa',
'Shapes glowing ingots into {0}.':'Trasforma i lingotti roventi in {0}.',
'A rich vein':'Una vena ricca',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Vai lì e segnala. Poi tutto sul pianeta lavora 2× per 2 minuti.',
'A piece of a comet':'Un pezzo di cometa',
'Full of metal. Fetch it when you like.':'Pieno di metallo. Prendilo quando vuoi.',
'Stand on the ring and choose a gift.':'Sali sull\'anello e scegli un regalo.',
'Shipyard':'Cantiere navale',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Qui Marte costruisce una nave grande come una città. Grandi robot la stampano sezione per sezione, anche a gioco chiuso. Un\'altra sezione può aspettare in coda.',
'Next: {0}.':'Prossimo: {0}.',
'The ship has left':'La nave è partita',
'next: {0} steel and {1} rare metal':'prossimo: {0} acciaio e {1} metallo raro',
'Carry crates to the ring.':'Porta le casse all\'anello.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Prima un robot, poi robot più veloci, poi un nastro che trasporta tutto da solo.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Ogni livello: {0}. Ogni 10 livelli raddoppia. Resta sul riquadro per continuare a comprare.',
'{0} of 3':'{0} di 3',
'next: {0} {1}':'prossimo: {0} {1}',
'Up to {0}':'Su: {0}',
'On the way to {0}!':'In viaggio verso {0}!',
'Now you can improve the ship itself':'Ora puoi migliorare la nave stessa',
'Years':'Anni',
'1880 to {0}':'Dal 1880 al {0}',
'Heats on Earth':'Colate sulla Terra',
'Steel cast on Earth':'Acciaio colato sulla Terra',
'Steel made on Mars':'Acciaio prodotto su Marte',
'People on Mars':'Abitanti su Marte',
'People aboard':'Persone a bordo',
'Planets':'Pianeti',
'Forms made on the way':'Pezzi prodotti in viaggio',
'{0} h':'{0} h',
'Home':'Casa',
'Our journey':'Il nostro viaggio',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'È cominciato nel 1880 con un forno e una carriola di minerale. Ora si accendono le luci lungo una costa che nessuno aveva mai visto.',
'Thank you for building all of it.':'Grazie per aver costruito tutto questo.',
'The ship can stay here, or fly on to new planets.':'La nave può restare qui, o proseguire verso nuovi pianeti.',
'A comet! +{0} steel and 4 rare metal':'Una cometa! +{0} acciaio e 4 metallo raro',
'A comet! +4 {0} in the hold':'Una cometa! +4 {0} nella stiva',
'Tap to go on':'Tocca per continuare',
'{0}<br>Mars steel':'{0}<br>acciaio marziano',
'{0} {1}<br>you have {2}':'{0} {1}<br>hai {2}',
'Section {0} of 12: <b>{1}</b>':'Sezione {0} di 12: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} sezioni su 12 finite',
'In line: <b>{0}</b>':'In coda: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Prossimo: <b>{0}</b> · {1} acciaio e {2} metallo raro, da pagare al cantiere navale su Marte',
'The ship is finished!':'La nave è finita!',
'{0} people have moved aboard of {1}':'{0} persone a bordo su {1}',
'{0} people have moved aboard':'{0} persone a bordo',
'Launch the ship':'Lancia la nave',
'To the shipyard':'Al cantiere navale',
'Tap a part of the ship to see what it is.':'Tocca una parte della nave per vedere cos\'è.',
'Arrives in {0}':'Arrivo tra {0}',
'Blue seas, green land, and the first lights along the shore.':'Mari blu, terre verdi e le prime luci lungo la costa.',
'Fly on to {0}':'Prosegui verso {0}',
'In orbit: {0}':'In orbita: {0}',
'<b>{0}</b> are mounted: {1}':'Montaggio finito: <b>{0}</b> – {1}',
'Down to {0}':'Giù su {0}',
'Order: {0} of {1} {2}':'Ordine: {0} di {1} {2}',
'Land on {0}':'Atterra su {0}',
'In the hold: {0}':'Nella stiva: {0}',
'In the hold: nothing yet. Planets fill it':'Nella stiva: ancora niente. La riempiono i pianeti',
'Close the ship view':'Chiudi la vista della nave',
'Next: a robot':'Prossimo: un robot',
'Next: faster':'Prossimo: più veloce',
'Next: a belt':'Prossimo: un nastro',
'{0} is next in line':'Prossimo in coda: {0}',
'The yard prints: {0}':'Il cantiere stampa: {0}',
'Section {0} of 12':'Sezione {0} di 12',
'READY TO LEAVE':'PRONTA A PARTIRE',
'people move aboard':'la gente sale a bordo',
'is printed now':'in stampa adesso',
'GO UP':'SALI',
'The shipyard':'Il cantiere navale',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Marte è vivo, e qui abitano {0} persone. Ora vogliono vedere cosa c\'è là fuori.<br><b>Costruisci una nave grande come una città</b>, in 12 sezioni. I robot le stampano al cantiere navale a sud-est, anche a gioco chiuso.',
'SHIP':'NAVE',
'PRESS':'PRESSA',
'LOAD':'CARICO',
'RICH VEIN':'VENA RICCA',
'COMET METAL':'COMETA',
'TRADER':'MERCANTE',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Chiglia',
'The backbone, forty kilometres long.':'La spina dorsale, lunga quaranta chilometri.',
'All of Mars works 20 % faster':'Tutto Marte lavora il 20% più veloce',
'Assembly dock':'Bacino di montaggio',
'Shuttles and cranes that build the rest.':'Navette e gru che costruiscono il resto.',
'Sections are printed 25 % faster':'Le sezioni si stampano il 25% più in fretta',
'Star reactor':'Reattore stellare',
'A small sun for heat and light.':'Un piccolo sole per calore e luce.',
'All of Mars works 25 % faster':'Tutto Marte lavora il 25% più veloce',
'Fuel tanks':'Serbatoi',
'Hydrogen for centuries.':'Idrogeno per secoli.',
'Every flight is a quarter shorter':'Ogni volo è più breve di un quarto',
'First city ring':'Primo anello urbano',
'It spins, so people can walk. Room for a million.':'Gira, così si può camminare. Posto per un milione.',
'Room for 1 million people. They start to move in':'Posto per 1 milione di persone. Cominciano a salire a bordo',
'Farm ring':'Anello agricolo',
'Fields, orchards and fish ponds under glass.':'Campi, frutteti e vasche per i pesci sotto vetro.',
'The planets work 2 hours longer while you are away':'I pianeti lavorano 2 ore in più mentre sei via',
'Foundry deck':'Ponte fonderia',
'Melts whatever the voyage finds.':'Fonde tutto quello che il viaggio trova.',
'The furnaces on the planets work 25 % faster':'I forni sui pianeti lavorano il 25% più veloci',
'Second city ring':'Secondo anello urbano',
'Streets, schools, parks and a lake.':'Strade, scuole, parchi e un lago.',
'Room for 1.5 million more people':'Posto per altri 1,5 milioni di persone',
'Shuttle bay':'Hangar navette',
'Carries people and metal between ship and planet.':'Porta persone e metallo tra nave e pianeta.',
'Visitors come more often on the planets':'I visitatori arrivano più spesso sui pianeti',
'Great dome':'Grande cupola',
'A forest and a sky of its own.':'Un bosco e un cielo tutto suo.',
'Room for half a million more people':'Posto per un altro mezzo milione di persone',
'Bow shield':'Scudo di prua',
'Stops dust at a tenth of the speed of light.':'Ferma la polvere a un decimo della velocità della luce.',
'From here you can catch comets: tap them':'Da qui puoi catturare comete: toccale',
'Main engines':'Motori principali',
'Seven bells, each as wide as a town.':'Sette ugelli, ognuno largo come un paese.',
'The ship is ready to leave':'La nave è pronta a partire',
'Titanium sand':'Sabbia di titanio',
'Titanium':'Titanio',
'Hull plates':'Piastre dello scafo',
'Grey dunes under two moons.':'Dune grigie sotto due lune.',
'Green copper ore':'Minerale verde di rame',
'Copper':'Rame',
'Cooling coils':'Serpentine',
'Green cliffs and warm rain.':'Scogliere verdi e pioggia calda.',
'Lithium ice':'Ghiaccio di litio',
'Lithium':'Litio',
'Power cells':'Celle energetiche',
'An ocean under a roof of ice.':'Un oceano sotto un tetto di ghiaccio.',
'Tungsten rock':'Roccia di tungsteno',
'Tungsten':'Tungsteno',
'Engine bells':'Ugelli dei motori',
'Rivers of lava. Only tungsten stays solid here.':'Fiumi di lava. Qui solo il tungsteno resta solido.',
'Crystal sand':'Sabbia di cristallo',
'Star glass':'Vetro stellare',
'Star windows':'Finestre stellari',
'Crystal forests that sing in the wind.':'Foreste di cristallo che cantano nel vento.',
'Gold gravel':'Ghiaia d\'oro',
'Gold':'Oro',
'Sun sails':'Vele solari',
'A small world that glitters in the light of three suns.':'Un piccolo mondo che brilla alla luce di tre soli.',
'New home':'Nuova casa',
'Blue seas, green land, and nobody there yet.':'Mari blu, terre verdi, e ancora nessuno.',
'Loose sand. Easy to dig, easy to melt.':'Sabbia sciolta. Facile da scavare, facile da fondere.',
'Everything on the planets works 1.5× as fast':'Tutto sui pianeti lavora a velocità 1,5×',
'Planets 1.5×':'Pianeti 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'La pioggia porta alla luce il minerale. Ce n\'è tanto, ma è bagnato e fonde piano.',
'Furnaces on the planets work 2× as fast':'I forni sui pianeti lavorano a velocità 2×',
'Furnaces 2×':'Forni 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'Il ghiaccio è duro da scavare, ma il metallo fonde quasi da solo.',
'Robots carry 2× as much, and you walk 25 % faster':'I robot portano 2× di più, e tu cammini il 25% più veloce',
'Robots 2×, faster walk':'Robot 2×, passo più veloce',
'The lava heats the furnace. Tungsten is very hard to press.':'La lava scalda il forno. Il tungsteno è molto duro da pressare.',
'Every flight takes half the time':'Ogni volo dura la metà',
'Flights ½':'Voli ½',
'The glass must melt slowly to be clear.':'Il vetro deve fondere piano per essere limpido.',
'Room for 2× as many people on the ship':'Posto per 2× persone sulla nave',
'Room 2×':'Posto 2×',
'Gold is soft. The press flies through it.':'L\'oro è tenero. La pressa va che è un piacere.',
'Everything on the planets works 2× as fast':'Tutto sui pianeti lavora a velocità 2×',
'Planets 2×':'Pianeti 2×',
'Digger':'Escavatore',
'Digs the ground day and night.':'Scava il terreno giorno e notte.',
'Melts the ore. Glowing ingots come out.':'Fonde il minerale. Ne escono lingotti roventi.',
'Press':'Pressa',
'Shapes the glowing ingots before they cool.':'Dà forma ai lingotti roventi prima che si raffreddino.',
'From here the shuttle takes everything up to the ship.':'Da qui la navetta porta tutto sulla nave.',
'more ingots':'più lingotti',
'more forms':'più pezzi',
'Ingot line':'Linea lingotti',
'drives glowing ingots to the press':'porta i lingotti roventi alla pressa',
'Loading line':'Linea di carico',
'drives the forms to the shuttle':'porta i pezzi alla navetta',
'More people aboard means more hands: the planets work faster.':'Più persone a bordo vuol dire più braccia: i pianeti lavorano più veloci.',
'Farm':'Fattoria',
'Good food for long shifts: the planets work longer and faster while you are away.':'Buon cibo per turni lunghi: i pianeti lavorano più a lungo e più veloci mentre sei via.',
'Foundry':'Fonderia',
'Finer casting. Every ingot becomes more forms.':'Colata più fine. Ogni lingotto diventa più pezzi.',
'Engines':'Motori',
'Shorter flights between the planets.':'Voli più brevi tra i pianeti.',
'Shuttles':'Navette',
'Robots and machines come down with you and are ready when you land.':'Robot e macchine scendono con te e sono pronti quando atterri.',
'Cobalt rock':'Roccia di cobalto',
'Cobalt':'Cobalto',
'Drill heads':'Teste di trivella',
'Silver gravel':'Ghiaia d\'argento',
'Silver':'Argento',
'Mirrors':'Specchi',
'Nickel sand':'Sabbia di nichel',
'Nickel':'Nichel',
'Heat pipes':'Tubi di calore',
'Chrome ore':'Minerale di cromo',
'Chrome':'Cromo',
'Bright armour':'Corazze lucenti',
'Tin stone':'Pietra di stagno',
'Tin':'Stagno',
'Organ pipes':'Canne d\'organo',
'Platinum grains':'Grani di platino',
'Platinum':'Platino',
'Sensors':'Sensori',
'Bismuth crystals':'Cristalli di bismuto',
'Bismuth':'Bismuto',
'Rainbow panels':'Pannelli arcobaleno',
'Magnesium salt':'Sale di magnesio',
'Magnesium':'Magnesio',
'Light frames':'Telai leggeri',
'Iridium dust':'Polvere d\'iridio',
'Iridium':'Iridio',
'Star anchors':'Ancore stellari',
'Zinc bloom':'Fiori di zinco',
'Zinc':'Zinco',
'Roof plates':'Lastre per tetti',
'Red plains and slow storms.':'Pianure rosse e tempeste lente.',
'Blue sand under a green sun.':'Sabbia blu sotto un sole verde.',
'Black rock and white rivers of cloud.':'Roccia nera e fiumi bianchi di nuvole.',
'Pink dunes and warm evenings.':'Dune rosa e sere tiepide.',
'Yellow grass as far as you can see.':'Erba gialla a perdita d\'occhio.',
'White salt and total silence.':'Sale bianco e silenzio totale.',
'Violet moss on every stone.':'Muschio viola su ogni pietra.',
'Copper red canyons, one inside the other.':'Canyon rosso rame, uno dentro l\'altro.',
'A sea of teal glass.':'Un mare di vetro turchese.',
// ---- the same English text, two meanings ----
'@TRYKK@TAP':'TOCCA', // tap the pad
'@Strang@Caster':'Colata continua',
'@fase§Holdeovn@Holding furnace':'F. di attesa',
'@fase§Plasmareaktor@Plasma reactor':'Plasma',
'@fase§Endeløs valsing@Endless rolling':'Laminazione',
'@fase§Solspeil@Solar mirrors':'Specchi',
}});
