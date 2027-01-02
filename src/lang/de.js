/* de. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check de */
/* Glossary (de, informal du), the same word everywhere:
   works/mill Werk · plant Anlage · melt shop Stahlwerk · ironworks Roheisenwerk · blast furnace Hochofen · hot metal Roheisen · pig iron Masseln · iron furnace Roheisenofen
   LD converter LD-Konverter · open hearth SM-Ofen · EAF Lichtbogenofen, short LBO · conveyor EAF Bandofen (long: Lichtbogenofen mit Chargierband) · electric (iron) smelter Reduktionsofen
   electric smelting furnace Einschmelzer · holding furnace Warmhalteofen · shaft furnace Schachtofen · hot stoves Winderhitzer · coke plant Kokerei
   heat Schmelze · to tap abstechen (the pad: ABSTICH), tap the phone tippen · tapper Schmelzer · to charge chargieren, the charge Einsatz · to refine frischen
   ladle Pfanne · ladle furnace Pfannenofen · ladle car Pfannenwagen · ladle turret Pfannenturm · ladle stand Pfannenstand · shroud Schattenrohr · tundish Verteiler · nozzle Ausguss
   strand Strang · mould Kokille · caster Stranggießanlage (short/sign: Strangguss) · billet Knüppel · superheat Überhitzung
   ingot Block · ingot casting Blockguss · bottom pouring steigender Guss · bottom plate Gespannplatte · runner bricks Kanalsteine · hot-top Lunkerpulver
   slag Schlacke · slag pot Schlackenkübel · slag yard Schlackenplatz · slag pit Schlackengrube · aggregate Schotter · scrap Schrott · scrap bucket Schrottkorb · scrap/charging box Schrott-/Chargiermulde
   conveyor Band · charging conveyor Chargierband · reheating furnace Wärmofen · rolling mill Walzwerk · stand Gerüst · quench Abschreckung, line Abschreckstrecke · loop Schlinge · roller table Rollgang
   rebar Betonstahl · quenched rebar vergüteter Betonstahl · wire rod Walzdraht (coils Ringe) · rebar mesh Betonstahlmatten · cut & bend Biegerei · rebar cage Bewehrungskorb · strip Band, coil Coil, down-coiler Haspel
   cell hall Zellenhalle · tank house Bäderhalle, tank Bad · molten oxide electrolysis Schmelzflusselektrolyse · electrowinning Eisenelektrolyse · iron plates Eisenplatten · launder Rinne · ore fines Feinerz
   buy pad Feld · switch Schalter · desk Pult · control room Leitwarte · helper Helfer · operator Fahrer · supply Nachschub · mothballed stillgelegt · demolish abreißen · restart (wieder) anfahren
   upgrade Upgrade (to upgrade ausbauen) · level Stufe · income Einnahmen · expertise Know-how · contract (order) Auftrag · reputation Ruf · rare metal Seltenmetall */
I18N.add('de',{name:'Deutsch',beta:true,dec:',',tho:'.',plural:'one',keepCaps:true,forms:{},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Mehr tragen', // Større bæring
'Walk faster':'Schneller gehen', // Raskere gange
'Scrap supply':'Mehr Schrott', // Skraptilførsel
'Scrap crane':'Schrottkran', // Skrapkran
'Bigger scrap box':'Größere Schrottmulde', // Større skrapkasse
'Scrap pile 2':'Schrott\u00adhaufen 2', // Skraphaug 2
'Bigger magnet':'Größerer Magnet', // Større magnet
'Bucket preheating':'Korbvor\u00adwärmung', // Kurvforvarming
'Scrap sorting':'Schrott\u00adsortierung', // Skrapsortering
'Bigger converter':'Größerer Konverter', // Større konverter
'Stronger blowing engine':'Stärkeres Gebläse', // Sterkere blåsemaskin
'Faster tapping':'Schnellerer Abstich', // Raskere tapping
'Tapper':'Schmelzer',
'Extra ladle':'Extra-Pfanne', // Ekstra øse
'Bigger slag pot':'Größerer Schlacken\u00adkübel', // Større slaggpotte
'Slag pot carrier':'Schlacken\u00adtransporter', // Slaggbil
'Tap automation':'Auto-Abstich', // Tappeautomatikk
'Lime & dolomite':'Kalk und Dolomit', // Kalk og dolo
'Oxygen plant':'Sauerstoff\u00adanlage', // Oksygenanlegg
'Door lance':'Türlanze', // Dørlanse
'Electrode crane':'Elektroden\u00adkran', // Elektrodekran
'Coal injection':'Kohle\u00adeinblasung', // Kullinjeksjon
'Bigger blast furnace':'Größerer Hochofen', // Større masovn
'Ore supply':'Mehr Erz', // Malmtilførsel
'Ore crane':'Erzkran', // Malmkran
'Bigger skip':'Größerer Skip', // Større skip
'Bigger torpedo car':'Größerer Torpedo\u00adwagen', // Større torpedovogn
'Extra torpedo car':'Extra-Torpedo\u00adwagen', // Ekstra torpedovogn
'Coke plant':'Kokerei', // Koksverk
'Hot stoves':'Wind\u00aderhitzer', // Cowpere
'Sinter plant':'Sinteranlage', // Sinterverk
'Better metallurgy':'Bessere Metallurgie', // Bedre metallurgi
'Faster treatment':'Schneller behandeln', // Raskere behandling
'New ladle crane':'Neuer Pfannenkran', // Ny øsekran
'More moulds':'Mehr Kokillen', // Flere kokiller
'Bigger moulds':'Größere Kokillen', // Større kokiller
'Faster solidi\u00adfication':'Schneller erstarren', // Raskere størkning
'Faster mould crane':'Schnellerer Kokillenkran', // Raskere kokillekran
'Runner-brick store':'Kanalstein\u00adlager', // Kanalsteinlager
'Hot-top compound':'Lunkerpulver', // Varmholdsmasse
'More strands':'Mehr Stränge', // Flere strenger
'Casting speed':'Gießtempo', // Støpefart
'Cutting torch':'Schneid\u00adbrenner', // Skjærebrenner
'Ladle turret (sequence)':'Pfannenturm (Sequenz)', // Øsetårn (sekvens)
'Sales contract':'Kaufvertrag', // Salgsavtale
'Helper speed':'Helfer: Tempo', // Hjelperfart
'Helper capacity':'Helfer: Tragkraft', // Hjelperkapasitet
'Night shift':'Nachtschicht', // Nattskift
'Cleaning contract':'Reinigungs\u00advertrag', // Renholdsavtale
'Shift supervisor':'Schichtleiter', // Skiftleder
'Furnace capacity':'Größerer Wärmofen', // Ovnskapasitet
'Walking-beam furnace':'Hubbalken\u00adofen', // Bjelkeovn
'Magnet crane':'Magnetkran', // Magnetkran
'Hot charging':'Heißeinsatz', // Varminnsetting
'Rolling speed':'Walztempo', // Valsefart
'Slit rolling':'Mehradriges Walzen', // Splittvalsing
'Roller table to cut & bend':'Rollgang zur Biegerei', // Rullebane til klipp og bøy
'Quench capacity':'Mehr Abschreckung', // Bråkjølingskapasitet
'Finishing-block speed':'Tempo im Fertigblock', // Finverksfart
'Cooling fans':'Kühlgebläse', // Kjølevifter
'Coil conveyor':'Ringförderer', // Kveiletransport
'Welding speed':'Schweiß\u00adtempo', // Sveisefart
'Bending speed':'Biegetempo', // Bøyefart
'Rail contract':'Bahnvertrag', // Togavtale
'Shipping contract':'Schiffs\u00advertrag', // Kaiavtale
'Tundish heating':'Verteiler\u00adheizung', // Fordelervarme
'Slag detection':'Schlacken\u00adwächter', // Slaggvakt
'EM stirring':'EM-Rühren', // EM-omrøring
'High-speed strand':'Schnellstrang', // Hurtigstreng
'Inspection arch':'Prüfbogen', // Inspeksjonsbue
'Product passport':'Produktpass', // Produktpass
'Endless line':'Endloslinie', // Endeløs linje
'Line speed':'Linientempo', // Linjefart
'Loop buffer':'Schlingen\u00adpuffer', // Sløyfebuffer
'Robot cell':'Roboterzelle', // Robotcelle
'Robot speed':'Robotertempo', // Robotfart
'Slag to cement':'Schlacke zu Zement', // Slagg til sement
'District heating':'Fernwärme', // Fjernvarme
'CO₂ capture':'CO₂-Abscheidung', // CO₂-fangst
'Digital twin':'Digitaler Zwilling', // Digital tvilling
'Electrolysers':'Elektro\u00adlyseure', // Elektrolysører
'H₂ storage':'H₂-Speicher', // H₂-lager
'Bigger shaft furnace':'Größerer Schachtofen', // Større sjaktovn
'Pellet supply':'Mehr Pellets', // Pellettilførsel
'DRI conveyor':'DRI-Band', // DRI-bånd
'More power (MW)':'Mehr Leistung (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Größere Torpedo\u00adwagen', // Større torpedovogner
'More cells':'Mehr Zellen', // Flere celler
'Rectifier':'Gleichrichter', // Likeretter
'Anode robot':'Anoden\u00adroboter', // Anoderobot
'O₂ compressor':'O₂-Verdichter', // O₂-kompressor
'Bigger transfer ladle':'Größere Wagen\u00adpfanne', // Større overføringsøse
'Extra transfer car':'Extra-Wagen', // Ekstra overføringsvogn
'Induction power':'Induktions\u00adleistung', // Induksjonseffekt
'Plasma power (MW)':'Plasma\u00adleistung (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Mehr Plasma\u00adbrenner', // Flere plasmabrennere
'Ore fines supply':'Mehr Feinerz', // Malmstøvtilførsel
'Steam condenser':'Dampf\u00adkondensator', // Dampkondensator
'More tanks':'Mehr Bäder', // Flere elektrolysekar
'Current density':'Stromdichte', // Strømtetthet
'Harvest robot':'Ernteroboter', // Høsterobot
'Belt speed':'Bandtempo', // Båndfart
'Induction tundish':'Induktions\u00adverteiler', // Induksjonsfordeler
'Extra down-coiler':'Extra-Haspel', // Ekstra haspel
'Thinner gauge':'Dünneres Band', // Tynnere bånd
'Pod speed':'Kapseltempo', // Kapselfart
'Tube vacuum':'Röhren\u00advakuum', // Rørvakuum
'Launch cadence':'Starttakt', // Oppskytningstakt
'Solar arrays':'Solarfelder', // Solcellefelt
'Regolith excavators':'Regolith\u00adbagger', // Regolittgravere
'More reactors':'Mehr Reaktoren', // Flere reaktorer
'Cargo landers':'Frachtlander', // Lastelandere
'Cutting lasers':'Schneidlaser', // Skjærelasere
'Magnetic separators':'Magnet\u00adabscheider', // Magnetseparatorer
'Induction melters':'Induktions\u00adöfen', // Induksjonssmelter
'Return tugs':'Rückhol\u00adschlepper', // Returslepere
'Wall injectors':'Wandinjektoren', // Vegginjektorer
'Pellet plant':'Pelletieranlage', // Pelletverk
'More boxes':'Mehr Mulden', // Flere kasser
'Bigger furnace':'Größerer Ofen', // Større ovn
'Stronger burners':'Stärkere Brenner', // Sterkere brennere
'Faster refining':'Schneller frischen', // Raskere raffinering
'Stronger O₂ lance':'Stärkere O₂-Lanze', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Größerer Schrottkorb', // Større skrapkurv
'More power':'Mehr Leistung', // Mer effekt
'More power (MVA)':'Mehr Leistung (MVA)', // Mer effekt (MVA)
'Bigger belt':'Größeres Band', // Større bånd
'Car speed':'Wagentempo', // Vognfart
'Car capacity':'Wagen\u00adkapazität', // Vognkapasitet
'Faster conveyor':'Schnelleres Band', // Raskere bånd
'Bigger plate wagons':'Größere Platten\u00adwagen', // Større platevogner
'Extra plate wagon':'Extra-Platten\u00adwagen', // Ekstra platevogn
'Ore helper':'Erzhelfer', // Malmhjelper
'Scrap helper':'Schrotthelfer', // Skraphjelper
'Crane operator':'Kranführer', // Kranfører
'Furnace helper':'Ofenhelfer', // Ovnshjelper
'Control-room operator':'Leitwarten\u00adfahrer', // Kontrollromsoperatør
'Ingot helper':'Blockhelfer', // Blokkhjelper
'Teeming operator':'Gießer', // Blokkoperatør
'Billet helper':'Knüppelhelfer', // Emnehjelper
'Caster operator':'Strang\u00adgießer', // Strengoperatør
'Rolling-mill helper':'Walzwerks\u00adhelfer', // Valseverkshjelper
'Mill operator':'Walzer', // Valseoperatør
'Quench helper':'Abschreck\u00adhelfer', // Bråkjølingshjelper
'Quench operator':'Abschreck\u00adfahrer', // Bråkjølingsoperatør
'Wire-rod helper':'Drahthelfer', // Valstrådhjelper
'Wire-rod operator':'Drahtwalzer', // Valstrådoperatør
'Mesh helper':'Mattenhelfer', // Netthjelper
'Welding operator':'Schweißer', // Sveiseoperatør
'Bending helper':'Biegehelfer', // Bøyehjelper
'Bending operator':'Biegefahrer', // Bøyeoperatør
'DRI operator':'DRI-Fahrer', // DRI-operatør
'Cell operator':'Zellenfahrer', // Celleoperatør
'Plasma operator':'Plasmafahrer', // Plasmaoperatør
'Tank operator':'Bäderfahrer', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'VERSORGUNG · ROHEISEN', // FORSYNING · RÅJERN
'IRONMAKING':'ROHEISEN', // RÅJERNSVERK
'SCRAP YARD':'SCHROTTPLATZ', // SKRAPPLASS
'SUPPLY · FURNACE':'VERSORGUNG · OFEN', // FORSYNING · OVN
'MELT SHOP':'STAHLWERK', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'PFANNENOFEN', // ØSEOVN
'INGOT CASTING':'BLOCKGUSS', // BLOKKSTØPING
'CONTINUOUS CASTER':'STRANGGUSS', // STRANGGJUTING
'SALE':'VERKAUF', // SALG
'REHEATING':'WÄRMOFEN', // GJENNOMVARMING
'ROLLING MILL':'WALZWERK', // VALSEVERK
'QUENCH LINE':'ABSCHRECKUNG', // BRÅKJØLING
'WIRE ROD':'WALZDRAHT', // VALSTRÅD
'MESH WELDING':'MATTEN', // NETTVERK
'SALE 2':'VERKAUF 2', // SALG 2
'CUT & BEND':'BIEGEREI', // KLIPP OG BØY
'SHIPPING':'VERSAND', // UTLASTING
'RESERVE PLOT':'RESERVEPLATZ', // RESERVETOMT
'CONTROL ROOM':'LEITWARTE', // KONTROLLROM
'ENDLESS LINE':'ENDLOSLINIE', // ENDELØS LINJE
'CASTING TECH':'GIESSTECHNIK', // STØPETEKNIKK
'BY-PRODUCTS':'NEBENPRODUKTE', // BIPRODUKTER
'ROBOT CELLS':'ROBOTERZELLEN', // ROBOTCELLER
'HYDROGEN DRI':'WASSERSTOFF-DRI', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'EINSCHMELZER', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'SCHMELZFLUSSELEKTROLYSE', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'PLASMAREAKTOR', // PLASMAREAKTOR
'ELECTROWINNING':'EISENELEKTROLYSE', // KALD ELEKTROLYSE
'STRIP CASTING':'BANDGUSS', // BÅNDSTØPING
'SPACEPORT':'RAUMHAFEN', // ROMHAVN
'LUNAR OPS':'MONDBETRIEB', // MÅNEDRIFT
'ASTEROID OPS':'ASTEROIDENBETRIEB', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'MAGLEV-TERMINAL', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Der Ofen wartet auf Schrott vom Kran',
'Production':'Produktion', // tab§Produksjon
'2× income':'2× Geld', // tab§2× inntekt
'Stats':'Statistik', // tab§Statistikk
'Settings':'Optionen', // tab§Innstillinger
'Pads':'Felder', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Du trägst {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Engpass beheben: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Spar auf {0}: noch {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'Danke fürs Zuschauen!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>2× Einnahmen für 10 Minuten</b> sind an.<br>Die Restzeit steht im Menü.',
'Doubled!':'Verdoppelt!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Du hast <b>+{0}</b> extra bekommen.<br>Insgesamt {1}, während du weg warst.',
'Welcome back':'Willkommen zurück', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Während du weg warst, hat das Werk <b>{0}</b> verdient.<br>Kurzes Video ansehen und verdoppeln?',
'▶ Double it':'▶ Verdoppeln', // ▶ Doble
'+{0} · doubled!':'+{0} · verdoppelt!', // +{0} · doblet!
'The mill is complete':'Das Werk ist komplett', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 Jahre Stahl – von Bessemer bis zur Eisenelektrolyse',
'Skip':'Überspringen', // Hopp over
'Heats':'Schmelzen', // Charger
'Steel cast':'Stahl vergossen', // Stål støpt
'Products sold':'Produkte verkauft', // Varer solgt
'CO₂ per tonne of steel':'CO₂ pro Tonne Stahl', // CO₂ per tonn stål
'Mill no. {0}':'Werk Nr. {0}', // Verk nr. {0}
'Your steel mill':'Dein Stahlwerk', // Ditt stålverk
'Keep running':'Weiterlaufen lassen', // Fortsett
'The ending':'Das Finale', // Avslutningen
'{0} h {1} min':'{0} h {1} min', // {0} t {1} min
'{0} min':'=',
'CO₂: {0} t per tonne of steel':'CO₂: {0} t pro Tonne Stahl', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Alle Öfen, die du gebaut hast, stehen noch – vom Bessemer-Konverter von 1880 bis zum Induktionsofen von 2050.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Starte ein neues Werk und erhalte <b>+{0} Know-how</b>: Alle Einnahmen werden ×{1}.',
'Earn {0} in total to start a new mill.':'Verdiene insgesamt {0}, um ein neues Werk zu starten.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'WARMHALTEOFEN', // HOLDEOVN
'INDUCTION FURNACE':'INDUKTIONSOFEN', // INDUKSJONSOVN
'Molten oxide electrolysis':'Schmelzfluss\u00adelektrolyse', // Smelteelektrolyse
'Hydrogen plasma':'Wasserstoffplasma', // Hydrogenplasma
'Low-temperature electrowinning':'Eisenelektrolyse', // Kald elektrolyse
'Hydrogen plasma reactor':'Wasserstoffplasma-Reaktor', // Hydrogenplasma-reaktor
'Holding furnace':'Warmhalteofen', // Holdeovn / fase§Holdeovn
'Induction furnace':'Induktionsofen', // Induksjonsovn
'Cell hall':'Zellenhalle', // Cellehall / fase§Cellehall
'Plasma reactor':'Plasmareaktor', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Bäderhalle', // Karhall / fase§Karhall
'≈6 s':'=',
'HOLDING':'WARMHALTEN', // kart§HOLDEOVN
'INDUCTION':'INDUKTION', // kart§INDUKSJON
'Induction':'Induktion', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Eine lange Halle voller Elektrolysezellen: Gleichstrom spaltet Eisenerz in flüssigen Stahl und Sauerstoff.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Ein Induktionsofen im Stahlwerk nimmt den Stahl aus der Zellenhalle auf und sticht ihn in die Gießpfannen ab. Der LD-Konverter wird stillgelegt.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Feinerz wird in einen Lichtbogen aus Wasserstoffplasma geblasen: Es entstehen flüssiger Stahl und Wasserdampf. Fahr die Elektrolyseure für den Wasserstoff wieder an.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Eisen scheidet sich in warmen Bädern als Platten ab. Roboter ernten die Platten, ein Induktionsofen schmilzt sie ein.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Der Warmhalteofen wird zu einem starken Induktionsofen umgebaut, der die Eisenplatten aus der Bäderhalle schmilzt.',
'Iron plates':'Eisenplatten', // Jernplater
'Oxygen':'Sauerstoff', // Oksygen
'cells':'Zellen', // celler
'% running':'% in Betrieb', // % i drift
'O₂ price ×{0}':'O₂-Preis ×{0}', // O₂-pris ×{0}
'torches':'Brenner', // brennere
'+{0} % ore fines':'+{0} % Feinerz', // +{0} % malmstøv
'% water back':'% Wasser zurück', // % vann tilbake
'tanks':'Bäder', // kar
'+{0} % plates':'+{0} % Platten', // +{0} % plater
'Resting – steel is made from ore':'Ruht – der Stahl kommt aus Erz', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Ruht – kein Kalk, keine Kohle nötig', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min H₂ zum Plasmareaktor', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Zulauf: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'Zellenhalle', // cellehallen
'plasma reactor':'Plasmareaktor', // plasmareaktoren
'tank house':'Bäderhalle', // karhallen
'Waiting for plates':'Warten auf Platten', // Venter på plater
'The plate stack is full':'Der Plattenstapel ist voll', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min Platten · {1} Bäder', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Engpass: Transportwagen', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Warten auf das Stahlwerk', // Venter på stålverket
'Bottleneck: ore fines':'Engpass: Feinerz', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Engpass: Wasserstoff', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min Stahl · {1} Zellen', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min Stahl · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'{0} t Reststahl aus der alten Linie werden zu Blöcken vergossen',
'{0} is laid down – demolish it or leave it':'{0}: stillgelegt – reiß es ab oder lass es stehen', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'Der Wasserstoff geht zum Plasmareaktor – der Dampf wird kondensiert, das Wasser fließt zurück zu den Elektrolyseuren',
'Cells':'Zellen', // Celler
'{0} of {1} · {2} kA':'{0} von {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Anodenwechsel', // Anodebytte
'{0} % running':'{0} % in Betrieb', // {0} % i drift
'{0} t/min sold':'{0} t/min verkauft', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} Brenner', // {0} MW · {1} brennere
'Ore fines':'Feinerz', // Malmstøv
'Water back':'Wasser zurück', // Vann tilbake
'Tanks':'Bäder', // Kar
'Harvest':'Ernte', // Høsting
'{0} t/min':'=',
'On the cathodes':'An den Kathoden', // På katodene
'Cars':'Wagen', // Vogner
'{0} kA per cell':'{0} kA je Zelle', // {0} kA per celle
'{0} t in the launder':'{0} t in der Rinne', // {0} t i renna
'{0} % of the time running':'{0} % der Zeit in Betrieb', // {0} % av tiden i drift
'{0} t/min O₂':'=',
'{0} t/min in':'{0} t/min rein', // {0} t/min inn
'{0} % water back':'{0} % Wasser zurück', // {0} % vann tilbake
'{0} t/min H₂':'=',
'{0} t':'=',
'Plate bin {0}/{1} t':'Plattenbunker {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Engpass: Wasser für die Elektrolyse', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Engpass: Plattenwagen', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Bereit – wartet auf den Warmhalteofen', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Bereit – fahr die Elektrolyseure wieder an', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Bereit – wartet auf den Induktionsofen', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Engpass: Ernteroboter', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Engpass: Elektrolysebäder', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: abgerissen – kein Reserveplatz frei', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Du fährst die Zellenhalle vom Pult aus (+10 % Strom)',
'You run the plasma reactor from the desk (+10 % power)':'Du fährst den Plasmareaktor vom Pult aus (+10 % Leistung)',
'You run the tank house from the desk (+10 % current)':'Du fährst die Bäderhalle vom Pult aus (+10 % Strom)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Der Plasmareaktor braucht Wasserstoff: Fahr die Elektrolyseure in der alten DRI-Anlage wieder an.',
'Steel from ore and electricity':'Stahl aus Erz und Strom', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'Die Zellenhalle spaltet Eisenerz mit Gleichstrom: Flüssiger Stahl sammelt sich am Boden der Zellen, Sauerstoff steigt an den Anoden auf und wird verkauft.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Transportwagen bringen den Stahl zu einem Induktions-Warmhalteofen im Stahlwerk, der ihn in die Gießpfannen absticht. Kauf mehr Zellen und mehr Strom.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'LD-Konverter, Einschmelzer und DRI-Anlage sind stillgelegt. Zum Schließen tippen.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Feinerz wird in einen Lichtbogen aus Wasserstoffplasma geblasen. Reduzieren und Schmelzen laufen im selben Gefäß ab – heraus kommen flüssiger Stahl und Wasserdampf.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Die Elektrolyseure in der alten DRI-Anlage liefern den Wasserstoff. Der Dampfkondensator macht aus dem Dampf wieder Wasser und schickt es zurück – ein Kreislauf, den du sehen kannst.',
'The cell hall is laid down. Tap to close.':'Die Zellenhalle ist stillgelegt. Zum Schließen tippen.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Eisenerz wird in einer etwa 110 °C heißen Lauge gelöst, und der Strom scheidet reines Eisen als Platten an den Kathoden ab. Roboter ernten die Platten.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Plattenwagen bringen die Platten ins Stahlwerk. Dort schmilzt sie der Warmhalteofen, der jetzt ein starker Induktionsofen ist. Nun ist der Ofen der Engpass.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Plasmareaktor und DRI-Anlage sind stillgelegt. Zum Schließen tippen.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Einnahmen <b>{0}</b> · Flüssigstahl <b>{1} t/min</b>',
'STEEL?':'STAHL?', // STÅL?
'FILLING':'FÜLLT', // FYLLES
'PLATES?':'PLATTEN?', // PLATER?
'Hydrogen DRI':'Wasserstoff-DRI', // Hydrogen-DRI
'DRI CONVEYOR EAF':'DRI-BANDOFEN', // DRI-BÅNDOVN
'DRI EAF':'DRI-OFEN', // kart§DRI-BÅNDOVN
'Electric smelting':'Einschmelzer', // Elektrisk smelteovn
'Electric smelting furnace':'Elektrischer Einschmelzer', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Wasserstoff-DRI-Anlage', // Hydrogen-DRI-anlegg
'Smelting furnace':'Einschmelzer', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'Elektrolyse erzeugt Wasserstoff, der Eisenerzpellets zu DRI reduziert. Das heiße DRI geht in den Bandofen.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Schmilzt DRI zu grünem Roheisen. Fahr den LD-Konverter wieder an, um es zu frischen.',
'Bigger rock cavern':'Größere Felskaverne', // Større fjellhall
'DRI share':'DRI-Anteil', // DRI-andel
'Pellet type':'Pelletsorte', // Pellettype
'BF grade':'HO-Güte', // sw§Masovn
'DR grade':'DR-Güte', // sw§DR-grad
'Blast-furnace pellets':'Hochofenpellets', // Masovnspellets
'DR-grade pellets':'DR-Pellets', // DR-pellets
'Blast-furnace pellets (cheaper)':'Hochofenpellets (billiger)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Felskaverne: ×{0} Speicher', // Fjellhall: ×{0} lager
't H₂':'=',
't/min':'=',
'+{0}% pellets':'+{0} % Pellets', // +{0} % pellets
'Bottleneck: electrolysis':'Engpass: Elektrolyse', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Engpass: H₂-Speicher', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Engpass: Schachtofen', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Engpass: Pelletnachschub', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Engpass: DRI-Band', // Flaskehals: DRI-bånd
'DRI bin full':'DRI-Bunker voll', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min DRI · {1} % vom Einsatz', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'=',
'Waiting for the LD converter':'Warten auf den LD-Konverter', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Engpass: Ofenleistung (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Warten auf DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'Grünes Roheisen aus dem Einschmelzer fährt im Torpedowagen zum Konverter',
'The scrap on the conveyor goes back to the scrap yard':'Der Schrott auf dem Band geht zurück auf den Schrottplatz',
'Rebuild':'Aufbauen', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Ziel: <span>{0}</span> – geh auf das Feld', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Der Einschmelzer braucht den Konverter: Grünes Roheisen fährt im Torpedowagen zum LD-Konverter.',
'Hydrogen replaces coal':'Wasserstoff ersetzt Kohle', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Elektrolyseure erzeugen Wasserstoff. Im Schachtofen reduziert er Eisenerzpellets zu Eisenschwamm (DRI) – aus dem Kamin kommt Wasserdampf statt CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Das heiße DRI fährt auf einem Galerieband zum Chargierband und mischt sich mit dem Schrott. Mehr DRI bedeutet reineren Stahl und weniger CO₂ (besserer Grünpreis), braucht aber mehr Strom und Kalk. Den Anteil stellst du am Schalter ein.',
'The plant is run from the desk in the DRI plant. Tap to close.':'Gefahren wird die Anlage vom Pult in der DRI-Anlage. Zum Schließen tippen.',
'Electric smelting furnace + LD converter':'Einschmelzer + LD-Konverter', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Der elektrische Einschmelzer macht aus DRI grünes Roheisen, mit sechs Elektroden in einer Reihe. Die Schlacke läuft an einem Ende ständig ab und geht ans Zementwerk.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'Der LD-Konverter läuft wieder: Torpedowagen bringen ihm das Roheisen, und er bläst es mit etwas Schrott zu Stahl – genau wie früher. Jetzt gehen auch billigere Pellets.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Der Bandofen steht stillgelegt auf einem Reserveplatz. Zum Schließen tippen.',
'the shaft furnace':'Schachtofen', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Du fährst den Schachtofen vom Pult aus (+10 % DRI)',
'Pellet yard':'Pelletlager', // Pelletlager
'Hydrogen':'Wasserstoff',
'Shaft furnace':'Schachtofen', // Sjaktovn
'Pellets':'=',
'DRI (sponge iron)':'DRI (Eisenschwamm)', // DRI (jernsvamp)
'Electrolysis':'Elektrolyse', // Elektrolyse
'{0} MW · {1} t H₂/min':'=',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · Abfluss {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · {2} t/min rein', // {0}/{1} t · {2} t/min inn
'Grade':'Güte', // Kvalitet
'DRI bin':'DRI-Bunker', // DRI-lager
'{0}% (set {1}%)':'{0} % (Soll {1} %)', // {0} % (satt {1} %)
'CO₂':'=',
'{0} t/t steel':'{0} t/t Stahl', // {0} t/t stål
'Power':'Leistung', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min Roheisen', // {0} MW · {1} t/min råjern
'Torpedo cars':'Torpedowagen', // Torpedovogner
'{0} × {1} t':'=',
'store full':'Lager voll', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t H₂ · Abfluss {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} von {1} t/min DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'DRI-Anteil {0} %', // DRI-andel {0} %
'{0} t in the furnace':'{0} t im Ofen', // {0} t i ovnen
'Endless rebar':'Endlos-Betonstahl', // Endeløs armering
'Rebar cage':'Bewehrungs\u00adkorb', // Armeringskurv
'endless rebar':'Endlos-Betonstahl', // endeløs armering
'rebar cages':'Bewehrungskörbe', // armeringskurver
'Rebar cages':'Bewehrungskörbe', // Armeringskurver
'Straight bars':'Gerade Stäbe', // Rette stenger
'Robot cells':'Roboterzellen', // Robotceller
'By-products':'Nebenprodukte', // Biprodukter
'Cu {0} → {1} %':'=',
'Steadier superheat':'Gleichmäßigere Überhitzung', // Jevnere overheting
'Fewer defects':'Weniger Fehler', // Færre feilemner
'Finds and grinds defects':'Findet und schleift Fehler', // Finner og sliper feil
'Green price +{0} %':'Grünpreis +{0} %', // Grønn pris +{0} %
'Cast straight to rebar':'Direkt zu Betonstahl gießen', // Støp rett til armering
'Bends and welds cages':'Biegt und schweißt Körbe', // Bøyer og sveiser kurver
'Slag price ×{0}':'Schlackenpreis ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'Ofenwärme wird zu Geld', // Varme fra ovnen blir inntekt
't CO₂/t':'=',
'Ready for the endless line':'Bereit für die Endloslinie', // Klar for endeløs linje
'The line comes with the UHP furnace':'Die Linie kommt mit dem UHP-Ofen', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Warten auf den Strang', // Venter på strengen
'Roll change – the loop takes the strand':'Walzenwechsel – die Schlinge fängt den Strang auf', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Strang schneller als die Gerüste – {0} % geschnitten', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Verteiler zu heiß – Gießtempo sinkt', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Zu kalt – die Ausgüsse setzen sich zu', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Überhitzung {0} °C · {1} % Fehler', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'=',
'New order from a construction site – deliver within {0} min for a bonus':'Neuer Auftrag von einer Baustelle – liefere in {0} min und hol dir den Bonus',
'Order delivered! Bonus +{0}':'Auftrag geliefert! Bonus +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'Auftrag abgelaufen – keine Strafe', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'Der unterste Strang läuft jetzt direkt in die Endloslinie – ohne Schneiden, Kühlbett und Wärmofen.',
'Endless rebar → robot cells':'Endlos-Betonstahl → Roboterzellen', // Endeløs armering → robotceller
'Site order #{0}':'Baustellenauftrag #{0}', // Byggeplassordre #{0}
'Bonus {0}':'=',
'Delivered! +{0}':'Geliefert! +{0}', // Levert! +{0}
'Expired – no penalty':'Abgelaufen – keine Strafe', // Gikk ut – ingen straff
'{0}/{1} t':'=',
'CO₂ per tonne':'CO₂ pro Tonne', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t Stahl', // {0} t CO₂/t stål
'Green price':'Grünpreis', // Grønn pris
'Billet defects':'Knüppelfehler', // Emnefeil
'Superheat':'Überhitzung', // Overheting
'Copper in the scrap':'Kupfer im Schrott', // Kobber i skrapet
'Orders delivered':'Aufträge geliefert', // Ordre levert
'{0} ground':'{0} geschliffen', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Strang {0} · Gerüste {1} t/min · Schlinge {2} %', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0} % zu Knüppeln', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Verteiler {0} °C · Fenster 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0} % Fehler', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · Grünpreis ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0} % · Preis ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} aus Nebenprodukten', // {0} i biprodukter
'Income ×{0}':'Einnahmen ×{0}', // Inntekt ×{0}
'{0} queued':'{0} in der Warteschlange', // {0} i kø
'Ironworks':'Roheisenwerk', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: abgerissen · +{1} t Schrott für den Schrottplatz',
'{0} is restarted':'{0}: läuft wieder an', // {0} startes igjen
'Demolish':'Abreißen', // Riv
'Restart':'Anfahren', // Start igjen
'+{0} t scrap':'+{0} t Schrott', // +{0} t skrap
'Needed now':'Wird gebraucht', // Trengs nå
'Locked':'Gesperrt', // Låst
'Locked – a later furnace needs it':'Gesperrt – ein späterer Ofen braucht das', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: stillgelegt auf einem Reserveplatz – reiß es ab oder lass es stehen',
'{0} pig iron sold · +{1}':'{0} Masseln verkauft · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Geh in die Leitwarte und fahr den Ofen selbst (+10 % Leistung)',
'the furnace':'Ofen', // ovnen
'the caster':'Stranggießanlage', // strengen
'The automation takes over again':'Die Automatik übernimmt wieder', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Du fährst den Ofen vom Pult aus (+10 % Leistung, sofortiger Abstich)',
'You run the caster from the desk (+15 % casting speed)':'Du fährst die Stranggießanlage vom Pult aus (+15 % Gießtempo)',
'From now on the plant runs from control rooms':'Ab jetzt wird das Werk aus Leitwarten gefahren', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Krane, Bänder und Transportwagen bewegen Schrott, Schlacke, Knüppel und fertige Ware. Niemand muss mehr tragen.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Deine Helfer werden zu Fahrern an den Pulten. Du gehst von Pult zu Pult und übernimmst Ofen, Stranggießanlage oder Kran, indem du auf das Pult tippst – Upgrades kaufst du weiter auf den Feldern.',
'The old plant is still standing, mothballed. Tap to close.':'Das alte Werk steht noch, stillgelegt. Zum Schließen tippen.',
'MOTHBALLED':'STILLGELEGT', // LAGT NED
'FURNACE':'OFEN', // OVN
'LADLE CRANE':'PFANNENKRAN', // ØSEKRAN
'CASTER':'STRANGGUSS', // STRENG
'CRANE PULPIT':'KRANPULT', // KRANPULT
'DESK':'PULT', // PULT
'LOCKED':'GESPERRT', // LÅST
'Operators {0} of {1}':'Fahrer {0} von {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} Wagen: {1}', // {0} vogner ved {1}
'load {0} pcs':'Ladung {0} St.', // last {0} stk
'upkeep {0}':'Unterhalt {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Gesperrt · noch braucht es kein Ofen', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} Fahrer', // {0} operatører
'You are in control':'Du steuerst', // Du styrer
'Automatic':'Automatik', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'Stillgelegt: {0} · Unterhalt {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'SCHURRE', // SJAKT
'charging crane':'Chargierkran', // chargeringskran
'Bottleneck: charging conveyor':'Engpass: Chargierband', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Engpass: Chargierkran', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Engpass: Schrottnachschub', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'Der Chargierkran legt den Schrott auf die ganze Länge des Chargierbands – niemand muss mehr Schrott tragen.',
'{0} t/min into the furnace':'{0} t/min in den Ofen', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Schrott beim Ofeneintritt: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Abgas am Ofen: etwa {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Abgas am Abzug: etwa {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Letzte Messung: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Warten auf die erste Messung', // Venter på første måling
'{0} readings':'{0} Messungen', // {0} målinger
'Slag {0}/{1}':'Schlacke {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Hub {0} t', // Løft {0} t
'Crane':'Kran', // Kran
'Conveyor':'Band', // Bånd
'Preheating':'Vorwärmung', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · Hub {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · max. {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'Der Kran hält die Linie nicht voll – kauf Schrottkran oder Größerer Magnet.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'Die Linie ist voll, aber das Band läuft zu langsam – kauf Schnelleres Chargierband.',
'The scrap yard is empty – buy Scrap supply.':'Der Schrottplatz ist leer – kauf Mehr Schrott.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Schattenrohr dran', // Skjermrør på
'Shroud parked':'Schattenrohr geparkt', // Skjermrør parkert
'Steel level {0} %':'Stahlstand {0} %', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} Knüppel auf dem Kühlbett', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} von {1} Strängen aktiv', // {0} av {1} strenger i bruk
'ELECTRIC':'ELEKTRO', // EL-OVN
'BLAST FURNACE':'HOCHOFEN', // MASOVN
'CLOSED':'STILLGELEGT', // NEDLAGT
'PLOT':'BAUPLATZ', // TOMT
'SCRAP PILE 2':'SCHROTTHAUFEN 2', // SKRAPHAUG 2
'BESSEMER':'=', // kart§BESSEMER
'OPEN HEARTH':'SM-OFEN', // SM-OVN / kart§SM
'LD CONVERTER':'LD-KONVERTER', // LD-KONVERTER
'ARC FURNACE':'LICHTBOGENOFEN', // LYSBUEOVN
'UHP ARC FURNACE':'UHP-OFEN', // UHP-LYSBUEOVN
'CONVEYOR EAF':'BANDOFEN', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'REDUKTIONSOFEN', // EL-RÅJERNSOVN
'Pig iron':'Masseln', // Masseljern
'Ingot':'Block', // Støpeblokk
'Billet':'Knüppel', // Emne
'Rebar':'Stäbe', // Armeringsstål / Armering
'Quenched rebar':'Vergüteter Betonstahl', // Bråkjølt armering
'Wire rod':'Walzdraht', // Valstråd
'Rebar mesh':'Betonstahlmatten', // Armeringsnett
'Bent rebar':'Gebogener Betonstahl', // Bøyd armering
'Slag (aggregate)':'Schlacke (Schotter)', // Slagg (pukk)
'scrap':'Schrott', // skrap
'ore':'Erz', // malm
'pig iron':'Masseln', // masseljern
'slag':'Schlacke', // slagg
'electrodes':'Elektroden', // elektroder
'moulds':'Kokillen', // kokiller
'hot moulds':'heiße Kokillen', // varme kokiller
'runner bricks':'Kanalsteine', // kanalstein
'hot-top compound':'Lunkerpulver', // varmholdsmasse
'ingots':'Blöcke', // støpeblokker
'billets':'Knüppel', // emner
'rebar':'Betonstahl', // armeringsstål / armering
'wire rod':'Walzdraht', // valstråd
'rebar mesh':'Betonstahlmatten', // armeringsnett
'bent rebar':'gebogener Betonstahl', // bøyd armering
'bars':'Stäbe', // stenger
'Bessemer converter':'Bessemer-Konverter', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'SM-Ofen (Siemens-Martin)', // Siemens-Martin-ovn
'LD (BOF) converter':'LD-Konverter', // LD-konverter
'Electric arc furnace':'Lichtbogenofen', // Lysbueovn
'UHP electric arc furnace':'UHP-Lichtbogenofen', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Lichtbogenofen mit Chargierband', // Båndchargert ovn
's blow':'s Blasen', // s blåsing
'MW gas':'MW Gas', // MW gass
'≈20 min':'=',
'≈8 h':'=', // ≈8 t
'≈40 min':'=',
'≈2 h':'=', // ≈2 t
'<60 min':'=',
'lime/dolomite':'Kalk/Dolomit', // kalk/dolo
'oxygen':'Sauerstoff', // oksygen
'coal':'Kohle', // kull
'coke':'Koks', // koks
'hot stoves':'Winderhitzer', // cowpere
'Coke blast furnace':'Kokshochofen', // Koksmasovn
'Electric iron smelter':'Elektrischer Reduktionsofen', // Elektrisk råjernsovn
'Open hearth':'SM-Ofen', // SM-ovn
'Ladle furnace':'Pfannenofen', // Øseovn
'Caster':'Strang', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Stranggießanlage', // Stranggjuting
'Rolling mill':'Walzwerk', // Valseverk
'Electric smelter':'Reduktionsofen', // El-råjernsovn
'Railway':'Eisenbahn', // Jernbane
'Conversion':'Umbau', // Omlegging
'Conversion: arc furnace':'Umbau: Lichtbogenofen', // Omlegging: lysbueovn
'UHP furnace':'UHP-Ofen', // UHP-ovn
'Quench line':'Abschreck\u00adstrecke', // Bråkjøling
'Mesh welding':'Matten\u00adschweißerei', // Nettverk
'Conveyor charging':'Chargierband', // Båndchargering
'Cut & bend':'Biegerei', // Klipp og bøy
'Quay':'Kai', // Kai
'Blast furnace & Bessemer':'Hochofen & Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Roheisen und Schrott werden in Mulden chargiert – größere Schmelzen, aber es braucht Kalk.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Legieren und Temperatur einstellen in der Pfanne: bessere Qualität, höherer Preis.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Reiner Sauerstoff, von oben durch eine Lanze geblasen. Vor allem Roheisen, dazu etwas Schrott.',
'Same price, but 97% yield instead of about 85%.':'Gleicher Preis, aber 97 % Ausbringen statt etwa 85 %.',
'Reheating furnace and rolling line: billets become rebar.':'Wärmofen und Walzstraße: Aus Knüppeln wird Betonstahl.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Drei Söderberg-Elektroden und ein geschlossener Deckel. Koks dient nur zum Reduzieren – die Energie liefert der Strom.',
'The train pays more per tonne than the truck.':'Der Zug zahlt mehr pro Tonne als der Lkw.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'Das Roheisenwerk schließt. Stahl entsteht jetzt aus Schrott im Lichtbogenofen.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Wassergekühlte Paneele, ein großer Trafo, O₂-Lanzen und Kohleeinblasung.',
'Quenching gives B500 rebar without expensive alloys.':'Abschrecken macht B500-Betonstahl ohne teure Legierungen.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Fertigblock, Windungsleger und Kühlband. Mit eigenem Lkw.',
'Wire rod is welded into rebar mesh.':'Walzdraht wird zu Betonstahlmatten verschweißt.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Chargieren ohne Pause durch einen Vorwärmtunnel, immer mit flüssigem Bad.',
'Rebar cut and bent to order for each building project.':'Betonstahl, nach Maß geschnitten und gebogen für jedes Bauprojekt.',
'Ships pay the best price, for export.':'Schiffe zahlen den besten Preis: Export.', // Skip gir best pris for eksport.
'More charging boxes':'Mehr Chargier\u00admulden', // Flere chargeringskasser
'Faster charging conveyor':'Schnelleres Chargier\u00adband', // Raskere chargeringsbånd
'Wall-mounted injectors':'Wand\u00adinjektoren', // Veggmonterte injektorer
'Door lance manipulator':'Türlanzen-Manipulator', // Dørlansemanipulator
'Bigger charging belt':'Größeres Chargier\u00adband', // Større chargeringsbånd
'Ready for the next heat':'Bereit für die nächste Schmelze', // Klar for neste charge
'The ladle crane is on its way':'Der Pfannenkran ist unterwegs', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Bereit – ein voller Einsatz wartet auf den Ofen', // Klar – full charge til ovnen
'The torpedo car is on its way':'Der Torpedowagen ist unterwegs', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Volle Leistung – hier ist alles ausgebaut', // Full kapasitet – alt her er maks oppgradert
'maglev':'Maglev',
'Zoom in to see and buy upgrades':'Zoom ran, um Upgrades zu sehen und zu kaufen', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'PUTZEN', // VASK
'The cleaning crew is on its way: {0}':'Der Putztrupp ist unterwegs: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Sauberes Werk: +3 % Einnahmen für 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'Das Werk ist sauber', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'Das Werk läuft mit <b>{0} %</b> von dem, was der Ofen kann',
'Held back by <b class="bad">{0}</b>':'Gebremst durch: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Bremst das Werk: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Kauf <b>{0}</b> ({1}) – das behebt den Engpass hier.',
'Go there':'Hingehen', // Gå dit
'Everything runs, but {0} is waiting':'Alles läuft, aber es wartet: {0}', // Alt går, men {0} venter
'Everything flows':'Alles im Fluss', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Spar auf den nächsten Bau: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Bau den Ofen aus, um mehr Stahl zu machen.', // Oppgrader ovnen for å lage mer stål.
'holding back':'bremst', // bremser
'running fine':'läuft gut', // går fint
'Buy {0}':'Kaufen: {0}', // Kjøp {0}
'YOU':'DU', // DEG
'The numbers are tonnes per minute out of each station.':'Die Zahlen zeigen, wie viele Tonnen pro Minute jede Station abgibt.',
'Product or money':'Produkt oder Geld', // Produkt eller penger
'Simple':'Einfach', // Enkel
'Tiles':'Kacheln', // Fliser
'Works':'Werk', // Verket
'Line':'Linie', // Linje
'Flow width':'Flussbreite', // Flytbredde
'Load':'Auslastung', // Belastning
'Got it':'Verstanden', // Skjønner
'You carry {0} of {1}':'Du trägst {0} von {1}', // Du bærer {0} av {1}
'{0} t in all':'{0} t insgesamt', // {0} t til sammen
'Hide':'Ausblenden', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Die Punkte zeigen, wie es jeder Station geht: Grün läuft gut, Gelb wartet auf etwas, Rot bremst das ganze Werk. Auf der Karte oben steht, was zu tun ist.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Eine Kachel pro Station, in der Reihenfolge, in der der Stahl läuft. Der Balken zeigt, wie stark sie ausgelastet ist.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Die Hallen liegen so, wie sie im Werk stehen. Die Farbe zeigt ihren Zustand, die Linien den Weg des Stahls, und der Punkt bist du.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Dicke Linien heißen: viel Durchfluss. Oben schaltest du zwischen Produkt und Geld um.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'Der Fluss ist der Stahl auf dem Weg durch die Linie: je breiter, desto mehr. Wo er schmal wird, sitzt der Engpass.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Voller Balken: Die Station gibt alles. Fast leer: Sie wartet auf etwas, das vor ihr liegt.',
'The cleaning crew washes {0} halls':'Der Putztrupp putzt {0} {0|Halle|Hallen}', // Vaskelaget vasker {0} haller
'Boss':'Chef', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Die Chefs drehen mit dem Klemmbrett ihre Runde durchs Werk. Selbst arbeiten sie nicht, aber sie behalten alles im Auge.',
'Not enough money ({0})':'Nicht genug Geld ({0})', // For lite penger ({0})
'Cleans every {0} min':'Putzt alle {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'Die neue Anlage startet auf Stufe {0}', // Det nye anlegget starter på nivå {0}
'pcs':'St.', // stk
'+{0}% speed':'+{0} % Tempo', // +{0} % fart
'+{0}% capacity':'+{0} % Kapazität', // +{0} % kapasitet
'+{0}% scrap':'+{0} % Schrott', // +{0} % skrap
'Fetches by itself':'Holt selbst Nachschub', // Henter selv
'boxes':'Mulden', // kasser
'+{0}% box':'+{0} % Mulde', // +{0} % kasse
'+{0}% bucket':'+{0} % Korb', // +{0} % kurv
'−{0}% time':'−{0} % Zeit', // −{0} % tid
'Taps the furnace for you':'Sticht für dich ab', // Tapper ovnen for deg
'ladles':'Pfannen', // øser
'Empties by itself':'Leert sich selbst', // Tømmer selv
'Refills by itself':'Füllt sich selbst auf', // Fyller selv
'Build the plant':'Bau die Anlage', // Bygg anlegget
'+{0}% O₂':'+{0} % O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0} % kWh/t', // −{0} % kWh/t
'Faster set-up':'Schneller startklar', // Raskere oppsett
'Less crop loss':'Weniger Schopfverlust', // Mindre kapp
'+{0}% yield':'+{0} % Ausbringen', // +{0} % utbytte
'Sequence casting':'Sequenzguss', // Sekvensstøping
'Moves by itself':'Transportiert selbst', // Flytter selv
'Roller table':'Rollgang', // Rullebane
'+{0}% price':'+{0} % Preis', // +{0} % pris
'+{0}% all buyers':'+{0} % bei allen Käufern', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0} % Walztempo', // +{0} % valsefart
'+{0}% power':'+{0} % Leistung', // +{0} % effekt
'+{0}% hot metal':'+{0} % Roheisen', // +{0} % råjern
'+{0}% ore':'+{0} % Erz', // +{0} % malm
'cars':'Wagen', // vogner
'{0} → {1}% iron':'{0} → {1} % Eisen', // {0} → {1} % jern
'Hot metal':'Roheisen', // Råjern
'Casting':'Gießen', // Støping / Støper
'Mill program':'Walzprogramm', // Valseprogram
'Auto':'=',
'Ingots':'Blöcke', // Blokk / Støpeblokker
'Both':'Beides', // Begge
'Melt shop':'Stahlwerk', // Stålverk
'Sale':'Verkauf', // Salg
'ONWARD':'WEITER', // VIDERE
'Build: {0}':'Bauen: {0}', // Bygg: {0}
'New Mill':'Neues Werk', // Nytt verk
'Helpers {0} of {1}':'Helfer {0} von {1}', // Hjelpere {0} av {1}
'MAX':'=', // MAKS
'Level {0}/{1}':'Stufe {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Phase {0} · neue Station', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} Know-how', // +{0} ekspertise
'Earn {0} in total':'Verdiene insgesamt {0}', // Tjen {0} totalt
'TAP':'ABSTICH', // TRYKK / TAPP
'NEXT':'NÄCHSTES', // NESTE
'READY':'BEREIT', // KLAR
'The charging area is full':'Der Chargierplatz ist voll', // Chargeringen er full
'Nowhere to deliver':'Kein Platz zum Abliefern', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Schlackenkübel voll – der Ofen steht!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – BEREIT!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Bereit zum Abstich! Geh auf ABSTICH', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Schmelze {0}: {1} t Stahl', // Charge {0}: {1} t stål
'Quality ×{0}':'Qualität ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Stahlrest in den Kanälen: −{0} %', // Ben i kanalene: −{0} %
'{0} ingots':'{0} {0|Block|Blöcke}', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Der Erzkran holt das Erz jetzt selbst.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Der Schrottkran holt den Schrott jetzt selbst.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0} – gekauft!', // {0} – kjøpt!
'New furnace: {0}!':'Neuer Ofen: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Keine Energie von außen – die Oxidation liefert die Hitze',
'tap-to-tap {0} in real life':'in echt {0} von Abstich zu Abstich', // tap-til-tap {0}
'needs {0}':'braucht {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'Der Einsatz: {0}–{1} % Roheisen, der Rest Schrott',
'New iron furnace: {0}!':'Neuer Roheisenofen: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'Fertig gebaut: {0}!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'Der Umbau: Das Roheisenwerk schließt – ab jetzt gibt es nur noch Schrott und Lichtbogen',
'{0} pig iron are ready for sale at the ore train':'{0} Masseln liegen am Erzzug zum Verkauf bereit',
'The ore helpers get new jobs · +{0} refunded':'Die Erzhelfer bekommen neue Jobs · +{0} zurück', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Neues Werk! Einnahmen ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Neues Spiel gestartet', // Nytt spill startet
'No empty ladle under the tap':'Keine leere Pfanne am Abstich', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Am Abstich fehlt eine leere Pfanne', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Werksstufe {0}! Bonus +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'Der Kran fährt wieder selbst', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Du steuerst: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Während du weg warst: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Neues Werk! Du startest jetzt ganz vorn beim Erz: Hochofen, Torpedowagen und Bessemer-Konverter.',
'Starting bonus from your previous mill: +{0}':'Startbonus aus deinem alten Werk: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Phase 1: Hochofen und Bessemer-Konverter', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Tipp irgendetwas an und du bekommst eine Erklärung', // Trykk på hva som helst for en forklaring
'All rights reserved':'Alle Rechte vorbehalten', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Halte den Finger auf etwas, um eine Erklärung zu bekommen', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Tippen zum Gehen · Wischen zum Umsehen', // Trykk for å gå · sveip for å se deg rundt
'presents':'präsentiert', // presenterer
'Drag anywhere to walk':'Zieh irgendwo, um zu gehen', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Engpass: Schrott für den Ofen', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Schrottmulde voll (etwas Kühlschrott)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Einsatz voll', // Chargering full
'Bottleneck: ladle ({0})':'Engpass: Pfanne ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Engpass: Pfanne', // Flaskehals: øse
'ingot casting':'Blockguss', // blokkstøping
'caster':'Strangguss', // streng
'ladle furnace':'Pfannenofen', // øseovn
'queue':'Warteschlange', // kø
'crane':'Kran', // kran
'Ready – step on TAP':'Bereit – geh auf ABSTICH', // Klar – gå på TAPP
'Bottleneck: {0}':'Engpass: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Engpass: Es fehlt {0}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Warten auf Elektroden', // Venter på elektroder
'Hot metal goes to sale (switch)':'Roheisen geht in den Verkauf (Schalter)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Warten auf Roheisen', // Venter på råjern
'Bottleneck: the furnace':'Engpass: der Ofen', // Flaskehals: ovnen
'Waiting for scrap':'Warten auf Schrott', // Venter på skrap
'Waiting for an empty ladle':'Warten auf eine leere Pfanne', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Engpass: Warten auf eine Pfanne', // Flaskehals: venter på øse
'Charging':'Chargieren', // Chargerer
'Refining':'Frischen', // Raffinerer
'Tapping soon':'Gleich Abstich', // Tapper snart
'Tapping':'Abstich', // v§Tapper
'Blowing':'Blasen', // Blåser
'Switch: hot metal to sale':'Schalter: Roheisen verkaufen', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Engpass: Erz für den Ofen', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Engpass: Torpedowagen', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Engpass: Ofenleistung (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Engpass: der Hochofen', // Flaskehals: masovnen
'Waiting for ore':'Warten auf Erz', // Venter på malm
'Surplus is cast into pig iron':'Überschuss wird zu Masseln vergossen', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Warten auf einen Torpedowagen', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min Roheisen', // {0} t/min råjern
'Missing {0}':'Es fehlt: {0}', // Mangler {0}
'Supply OK':'Nachschub passt', // Nok forsyning
'Missing {0} plant':'Anlage fehlt: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Engpass: der Pfannenkran', // Flaskehals: øsekranen
'Treating':'Behandeln', // Behandler
'Bottleneck: ladle furnace':'Engpass: Pfannenofen', // Flaskehals: øseovn
'Waiting for steel':'Warten auf Stahl', // Venter på stål
'No moulds!':'Keine Kokillen!', // Mangler kokiller!
'Bottleneck: ingot casting':'Engpass: Blockguss', // Flaskehals: blokkstøping
'Bottom pouring':'Steigender Guss', // Stigstøper
'The switch is set to Caster':'Der Schalter steht auf Strang', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto: Der Stahl geht zum Strangguss', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto: nimmt den Überschuss', // Auto: tar overskuddet
'ladle car':'Pfannenwagen', // øsevogn
'Ladle car on its way':'Pfannenwagen unterwegs', // Øsevogna kommer
'Under the tap – filling':'Am Abstich – wird gefüllt', // Under tappen – fylles
'Under the tap – ready':'Am Abstich – bereit', // Under tappen – klar
'Under the tap':'Am Abstich', // Under tappen
'To the ladle furnace':'Zum Pfannenofen', // Kjører til øseovnen
'In the ladle furnace':'Im Pfannenofen', // I øseovnen
'To the ladle stand':'Zum Pfannenstand', // Kjører til øsestolen
'Picking up an empty ladle':'Holt eine leere Pfanne', // Henter tom øse
'Empty ladle to the tap':'Leere Pfanne zum Abstich', // Kjører tom øse til tappen
'{0} % busy':'{0} % ausgelastet', // {0} % i bruk
'on the ladle stand':'auf dem Pfannenstand', // på øsestolen
'on the ladle car':'auf dem Pfannenwagen', // på øsevogna
'Bottleneck: strands':'Engpass: Stränge', // Flaskehals: strenger
'Casting · {0} strands':'Gießt · {0} {0|Strang|Stränge}', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Gießt · {0} {0|Strang|Stränge} · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} von {1} Strängen · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Gießtempo {0} m/min ({1} % vom Maximum)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Warten auf den Pfannenkran', // Venter på øsekranen
'The switch is set to Ingots':'Der Schalter steht auf Blöcke', // Bryteren står på Blokk
'Bottleneck':'Engpass', // Flaskehals
'Mill program: Rebar':'Walzprogramm: Betonstahl', // Valseprogram: Armering
'Mill program: Wire rod':'Walzprogramm: Walzdraht', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Knüppel gehen in den Verkauf (Menü)', // Emner går til salg (meny)
'Carry {0} here':'Trag {0} hierher', // Bær {0} hit
'Waiting for {0}':'Warten auf: {0}', // Venter på {0}
'the skip':'Skip', // skipet
'the ore train':'Erzzug', // malmtoget
'the charging area':'Chargierplatz', // chargeringen
'the electrode rack':'Elektrodengestell', // elektrodestativet
'the bottom plate':'Gespannplatte', // bunnplata
'the mould store':'Kokillenlager', // kokillelageret
'the slag yard':'Schlackenplatz', // slaggplassen
'the truck':'Lkw', // lastebilen
'truck 2':'Lkw 2', // lastebil 2
'the train':'Zug', // toget
'the quay':'Kai', // kaia
'the reheating furnace':'Wärmofen', // gjennomvarmingsovnen
'the mesh welder':'Mattenschweißerei', // nettverket
'cut & bend':'Biegerei', // klipp og bøy
'Carry {0} to {1}':'Trag {0} → {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'Dem Hochofen fehlt Erz', // Masovnen mangler malm
'The furnace is out of scrap':'Dem Ofen fehlt Schrott', // Ovnen mangler skrap
'The furnace is out of electrodes':'Dem Ofen fehlen Elektroden', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Hol {0} vom Erzlager', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Hol {0} vom Schrotthaufen', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Hol {0} aus dem Kokillenlager', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Hol {0} von der Gespannplatte', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Hol {0} aus dem Schlackenkübel', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Hol {0} aus dem Lager', // Hent {0} fra lageret
'Fetch {0}':'Hol {0}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Geh auf <span>ABSTICH</span>, um den Ofen abzustechen', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Verkauf die Blöcke am <span>Lkw</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Stell die Kokillen auf die <span>Gespannplatte</span>',
'Carry hot moulds to the <span>mould store</span>':'Trag heiße Kokillen ins <span>Kokillenlager</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Leg das Erz in den <span>Skip</span> – er fährt hoch zum Hochofen',
'Put the scrap in the <span>{0}</span>':'Leg den Schrott hier ab: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'Schrottmulde', // skrapkassa
'charging boxes':'Chargiermulden', // chargeringskassene
'Pick up the <span>ingots</span>':'Hol die <span>Blöcke</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Steigender Guss: Der Stahl steigt in den Kokillen hoch!',
'The stripper crane lifts off the moulds':'Der Stripperkran zieht die Kokillen ab', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Die Blöcke erstarren …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Hol Erz vom <span>Erzlager</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Hol Schrott vom <span>Schrotthaufen</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'Abstich: Der Stahl läuft in die Pfanne!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Der Konverter kippt: Schrott und <span>Roheisen</span> kommen rein',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Der Konverter bläst Luft durch das Roheisen … <span>{0} °C</span>',
'Taking a sample …':'Probe wird genommen …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Warten auf <span>Roheisen</span> vom Hochofen ({0} t bereit)',
'Refining … <span>{0} °C</span>':'Frischen … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Der Ofen schmilzt … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Der Warmhalteofen wartet auf Stahl aus der Anlage',
'The induction furnace is waiting for iron plates':'Der Induktionsofen wartet auf Eisenplatten',
'The holding furnace is filling … <span>{0} %</span>':'Der Warmhalteofen füllt sich … <span>{0} %</span>',
'Goal: <span>New Mill</span> is ready':'Ziel: <span>Neues Werk</span> ist bereit', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Ziel: Verdiene {0} → <span>Neues Werk</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Ziel: Bau <span>{0}</span> – geh auf das Feld',
'Goal: earn {0} → <span>{1}</span>':'Ziel: Verdiene {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Der Ofen ist bereit – geh auf ABSTICH', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'Der Schlackenkübel ist voll! Zuerst: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Der Ofen steht!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'Der Schlackenkübel ist voll – trag Schlacke zum Schlackenplatz',
'fixes the bottleneck':'behebt den Engpass', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Neue Station gebaut – bau sie aus: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Kaufen: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Hol {0}: {1}', // Hent {0} ved {1}
'Next: {0} – {1}':'Als Nächstes: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Alles gebaut! Verdien, so viel du kannst.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Phase {0} · Stufe {1}', // Fase {0} · Nivå {1}
'charging':'chargiert', // chargerer
'blowing {0}%':'bläst {0} %', // blåser {0} %
'waiting for hot metal':'wartet auf Roheisen', // venter på råjern
'refining':'frischt', // raffinerer
'tapping soon':'gleich Abstich', // tapper snart
'tapping':'Abstich', // tapper
'hot metal {0} t':'Roheisen {0} t', // råjern {0} t
'Release {0}':'Loslassen: {0}', // Slipp {0}
'Drive {0}':'Steuern: {0}', // Styr {0}
'scrap crane':'Schrottkran', // skrapkran
'ore crane':'Erzkran', // malmkran
'ladle crane':'Pfannenkran', // øsekran
'magnet crane':'Magnetkran', // magnetkran
'double load':'doppelte Last', // dobbel last
'faster':'schneller', // raskere
'Sound':'Ton', // Lyd
'Machines & footsteps':'Maschinen & Schritte', // Maskinlyd og skritt
'Vibration':'Vibration', // Vibrasjon
'On':'An', // På
'Off':'Aus', // Av
'Automatic transport: onward or sale':'Automatischer Transport: weiter oder Verkauf', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Helfer liefern an', // Hjelpere leverer til
'Best price':'Bester Preis', // Beste pris
'Truck':'Lkw', // Lastebil
'Train':'Zug', // Tog
'Prices per tonne (truck)':'Preise pro Tonne (Lkw)', // Priser per tonn (lastebil)
'Statistics':'Statistik', // Statistikk
'Reset the game':'Spiel zurücksetzen', // Nullstill spillet
'Reset':'Löschen', // Nullstill
'Delete everything?':'Alles löschen?', // Slette alt?
'Yes, delete':'Ja, löschen', // Ja, slett
'Cancel':'Abbrechen', // Avbryt
'Menu':'Menü', // Meny
'Zoom out':'Rauszoomen', // Zoom ut
'Zoom in':'Ranzoomen', // Zoom inn
'Hot metal → melt shop':'Roheisen → Stahlwerk', // Råjern → stålverket
'Billets → reheating':'Knüppel → Wärmofen', // Emner → gjennomvarming
'Rebar → cut & bend':'Betonstahl → Biegerei', // Armering → klipp og bøy
'Quench → cut & bend':'Abschreckung → Biegerei', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Walzdraht → Matten', // Valstråd → nettverk
'Onward':'Weiter', // Videre
'special steel':'Spezialstahl', // spesialstål
'locked':'gesperrt', // låst
'Delivering to the {0} now · ×{1} the truck price':'Lieferung jetzt an: {0} · ×{1} vom Lkw-Preis',
'truck':'Lkw', // lastebil
'train':'Zug', // tog
'quay':'Kai', // kai
'Play time':'Spielzeit', // Spilletid
'Furnace':'Ofen', // Ovn
'{0} t made':'{0} t hergestellt', // {0} t laget
'Heats tapped':'Schmelzen abgestochen', // Charger tappet
'Scrap melted':'Schrott geschmolzen', // Skrap smeltet
'Billets':'Knüppel', // Emner
'Ingot yield':'Block-Ausbringen', // Utbytte blokk
'Sold':'Verkauft', // Solgt / Selges
'Income':'Einnahmen', // Inntekt
'Earned in total':'Insgesamt verdient', // Tjent totalt
'Expertise':'Know-how', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Dieses Werk muss noch mehr einbringen. Verdiene insgesamt <b>{0}</b> für deinen ersten Know-how-Punkt.',
'Start a New Mill?':'Neues Werk starten?', // Start nytt verk?
'Start New Mill':'Neues Werk starten', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Du baust ein neues Stahlwerk von null auf. Du bekommst <b>+{0} Know-how</b> – alle Einnahmen werden dauerhaft <b>×{1}</b>.<br>Geld, Stationen und Upgrades werden zurückgesetzt.',
'How to play':'So wird gespielt', // Slik spiller du
'Show':'Zeigen', // Vis
'Start':'=',
'Share anonymous play stats':'Anonyme Spielstatistik teilen', // Del anonym spillstatistikk
'Feedback':'Feedback', // Tilbakemelding
'Send':'Senden',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Du übernimmst ein kleines Eisenwerk: einen Kokshochofen und einen Bessemer-Konverter.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Trag Erz und Schrott, stell dich auf die Felder, kauf Upgrades und stell Helfer ein.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Lass dein Werk durch mehr als zwei Jahrhunderte Stahl wachsen – von 1880 bis zum Mond und zu den Asteroiden.',
'MAP':'KARTE', // KART
'Map':'Karte', // Kart
'Map of the line':'Karte der Linie', // Kart over linja
'Map of the production line':'Karte der Produktionslinie', // Kart over produksjonslinja
'Map view':'Kartenansicht', // Kartvisning
'Product flow':'Produktfluss', // Produktflyt
'Money flow':'Geldfluss', // Pengeflyt
'Close the map':'Karte schließen', // Lukk kartet
'Close':'Schließen', // Lukk
'The line from scrap to sale':'Die Linie vom Schrott bis zum Verkauf', // Linja fra skrap til salg
'Fit the map':'Karte einpassen', // Tilpass kartet
'Ore yard':'Erzlager', // Malmlager
'Iron furnace':'Roheisenofen', // Råjernsovn
'Lime / dolo':'Kalk / Dolomit', // Kalk / dolo
'Scrap yard':'Schrottplatz', // Skrapplass
'Ingot casting':'Blockguss', // Blokkstøping
'Reheating':'Wärmofen', // Gjennomvarming
'LD (BOF)':'LD', // kart§LD
'EAF':'LBO', // kart§EAF
'UHP EAF':'UHP-LBO', // kart§UHP EAF
'BLAST FURN.':'HOCHOFEN', // kart§MASOVN
'EL. SMELTER':'RED.-OFEN', // kart§EL-RÅJERN
'Ore':'Erz', // Malm
'Hot metal (liquid)':'Roheisen (flüssig)', // Råjern (flytende)
'Scrap':'Schrott', // Skrap
'Liquid steel':'Flüssigstahl', // Flytende stål
'Slag':'Schlacke', // Slagg
'closed':'geschlossen', // nedlagt
'next build':'nächster Bau', // neste bygg
'next · {0}':'danach · {0}', // neste · {0}
'{0} to run':'{0} Betrieb', // {0} drift
'out {0} t/min':'raus {0} t/min', // ut {0} t/min
'bottleneck':'Engpass', // flaskehals
'truck · train · quay':'Lkw · Zug · Kai', // bil · tog · kai
'truck · train':'Lkw · Zug', // bil · tog
'per min':'pro min',
'not built':'nicht gebaut', // ikke bygget
'BOTTLENECK':'ENGPASS', // FLASKEHALS
'WAITING':'WARTET', // VENTER
'measured · rolling average · per game minute':'gemessen · gleitender Schnitt · pro Spielminute', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Einnahmen <b>{0}</b> · Schmelzleistung <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'kein Engpass', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Engpass: {0} – zu wenig Kapazität', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'Das Roheisenwerk wurde beim Umbau geschlossen. Stahl entsteht jetzt aus Schrott.',
'{0} pig iron are left for sale.':'{0} Masseln sind noch zu verkaufen.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Nächster Bau: <b>{0}</b> · {1}. Gebaut wird auf dem Feld am Bauplatz.',
'Capacity':'Kapazität', // Kapasitet
'{0} t/min of steel':'{0} t/min Stahl', // {0} t/min stål
'Furnace wants':'Ofen will', // Ovnen vil
'{0} t/min while melting':'{0} t/min beim Schmelzen', // {0} t/min når den smelter
'Avg. use':'Ø Verbrauch', // Snitt bruk
'Running cost':'Betriebskosten', // Drift
'{0} · paid once':'{0} · einmalig', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Beim Schmelzen oder Blasen braucht der Ofen mehr, als die Anlage liefert, also läuft er langsamer. Der Durchschnitt liegt niedriger, weil der Ofen auch chargiert und absticht. Bau die Anlage auf mindestens {0} t/min aus.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'Die Anlage hält mit dem Ofen mit. Der Durchschnitt liegt unter der Kapazität, weil der Ofen auch chargiert und absticht.',
'nothing yet':'noch nichts', // ingenting ennå
'Total':'Summe', // Sum
'{0} · {1} from {2}':'{0} · {1} von {2}', // {0} · {1} fra {2}
'missing':'fehlt', // mangler
'In':'Rein', // Inn
'Out':'Raus', // Ut
'Value in {0} → out {1}':'Wert rein {0} → raus {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Auslastung', // Utnyttelse
'Helpers':'Helfer', // Hjelpere
'{0} of {1}':'{0} von {1}', // {0} av {1}
'Upgr.':'Upgr.', // Oppgr.
'can be bought':'kaufbar', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Jedes Upgrade hat sein eigenes Feld in der Station – die Reihenfolge bestimmst du. Gesperrt = kommt mit einem späteren Ofen oder einem neuen Gebäude.',
'BUCKET':'KORB', // KURV
'BOXES':'MULDEN', // KASSER
'SCRAP':'SCHROTT', // SKRAP
'BELT':'BAND', // BÅND
'AUTO':'=',
'ORE':'ERZ', // MALM
'TRAIN':'ZUG', // TOG
'QUAY':'KAI', // KAI
'SLAG':'SCHLACKE', // SLAGG
'PLATE':'PLATTE',
'BILLETS':'KNÜPPEL', // EMNER
'COILS':'RINGE', // KVEILER
'BARS':'STÄBE', // STENGER
'ELECTRODES':'ELEKTRODEN', // ELEKTRODER
'RUNNER BRICKS':'KANALSTEINE', // KANALSTEIN
'HOT-TOP':'LUNKERPULVER', // HETTEPULVER
'Runner bricks ready':'Kanalsteine bereit', // Kanalstein klar
'Laying runners …':'Kanäle werden gemauert …', // Murer kanaler …
'MOULDS · {0} ready':'KOKILLEN · {0} bereit', // KOKILLER · {0} klare
'{0} cooling':'{0} kühlen ab', // {0} kjøles
'{0} hot':'{0} heiß', // {0} varme
'HOT METAL':'ROHEISEN', // RÅJERN
'COKE IS BOUGHT IN':'KOKS WIRD GEKAUFT', // KOKS KJØPES INN
'COLD BLAST':'KALTWIND', // KALDBLÅST
'SKIP':'=',
'CRANE DRIVER':'KRANFÜHRER', // KRANFØRER
'OPERATOR':'FAHRER', // OPERATØR
'TAPPER':'SCHMELZER',
'STOPPED':'STEHT', // STOPP
'TAPPING':'ABSTICH', // v§TAPPER
'BOILING':'KOCHT', // KOKER
'SAMPLE':'PROBE', // PRØVE
'HEATING':'HEIZT', // VARMER
'SUPPLY':'NACHSCHUB', // FORSYNING
'CHARGING':'CHARGIERT', // CHARGERER
'BLOWING':'BLÄST', // BLÅSER
'MELTING':'SCHMILZT', // SMELTER
'IRON?':'ROHEISEN?', // RÅJERN?
'LOADING':'LÄDT', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'LD-Konverter', // fase§LD-konverter
'El. smelter':'Red.-Ofen', // fase§El-råjernsovn
'next: {0}':'danach: {0}', // neste: {0}
'{0} of {1} t/min':'{0} von {1} t/min', // {0} av {1} t/min
'paid {0}':'bezahlt {0}', // betalt {0}
'Now: {0}':'Jetzt: {0}', // Nå: {0}
'Filled {0}/{1} t':'Gefüllt {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Preis: Lkw ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} zum Abholen', // {0} å hente
'{0} of {1} electrodes':'{0} von {1} Elektroden', // {0} av {1} elektroder
'Moulds {0}/{1}':'Kokillen {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} bereit · {1} kühlen ab', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Warteschlange {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Schlackenkübel {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} auf Lager', // {0} på lager
'{0} cars':'{0} Wagen', // {0} vogner
'{0} car':'{0} Wagen', // {0} vogn
'Needs {0}.':'Braucht: {0}.', // Trenger {0}.
'in the furnace {0} t':'im Ofen {0} t', // i ovnen {0} t
'scrap bucket':'Schrottkorb', // skrapkurv
'Charging conveyor':'Chargierband', // Chargeringsbånd
'waiting':'wartet', // venter
'filling':'füllt sich', // fylles
'waiting for the crane':'wartet auf den Kran', // venter på kranen
'being lifted':'wird gehoben', // løftes
'in the ladle furnace':'im Pfannenofen', // i øseovnen
'on the ladle turret':'auf dem Pfannenturm', // på øsetårnet
'casting':'gießt', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Spielfeld von Molten Mill. Zieh oder nutze die Pfeiltasten, um zu gehen. Stell dich auf die Felder, um zu kaufen. Tipp Dinge an, um eine Erklärung zu bekommen.',
'CLEARED SITE':'FREIES GELÄNDE', // RYDDET TOMT
'Cleared site':'Freies Gelände', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Hier stand eine alte Anlage. Sie wurde abgebaut und der Platz hergerichtet – Rasen, Bäume und Bänke in der Stahlwerkszeit, ein Solarfeld in der Zukunft. Hier läuft nichts mehr.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Die alten Öfen wurden abgebaut – die Plätze sind jetzt freies Gelände · +{0} t Schrott',
'Paid back for demolition · +{0}':'Abrisskosten zurück · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Auftragsangebot', // Kontrakttilbud
'Reward {0}':'Belohnung {0}', // Belønning {0}
'reputation':'Ruf', // omdømme
'Decline':'Ablehnen', // Avslå
'Accept':'Annehmen', // Godta
'Deliver {0} t of {1} within {2} min':'Liefere {0} t in {2} min: {1}', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Eilauftrag: {0} t in {2} min: {1}', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Verschiffe {0} t in {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Verschifft', // Skipet ut
'Contract complete!':'Auftrag erfüllt!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 Ruf · jetzt {0} (+{1} % Verkaufspreise)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Auftrag abgelaufen – keine Strafe', // Kontrakten gikk ut – ingen straff
'Reputation':'Ruf', // Omdømme
'sale prices':'Verkaufspreise', // salgspris
'Contracts':'Aufträge', // Kontrakter
'MOON BASE':'MONDBASIS', // MÅNEBASE
'ASTEROID REFINERY':'ASTEROIDENRAFFINERIE', // ASTEROIDERAFFINERI
'MAGLEV':'=',
'Strip casting':'Bandguss', // Båndstøping / fase§Båndstøping
'Maglev freight':'Maglev-Fracht', // Maglev-frakt
'Moon base':'Mondbasis', // Månebase
'Asteroid refinery':'Asteroiden\u00adraffinerie', // Asteroideraffineri
'Strip caster':'Bandgießanlage', // Båndstøpeanlegg
'Endless rolling':'Endloswalzen', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Endloswalzstraße', // Endeløs valselinje
'Maglev':'=',
'Maglev terminal':'Maglev-Terminal', // Maglev-terminal
'Spaceport':'Raumhafen', // Romhavn
'Solar mirrors':'Sonnenspiegel', // Solspeil / fase§Solspeil
'Solar mirror array':'Sonnenspiegel\u00adfeld', // Solspeilfelt
'Asteroids':'Asteroiden', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Eisenplatten werden in einem Induktionsverteiler geschmolzen und zwischen zwei gekühlten Stahlbändern zu dünnem Band vergossen – in Minuten direkt zum Coil.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Gerüste in der Linie walzen das Band endlos auf seine Enddicke. Dünnere Coils bringen einen besseren Preis.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Magnetisch schwebende Frachtkapseln in einer Unterdruckröhre übernehmen den Export. Alles, was du verkaufst, bringt den Maglev-Preis.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Eine Startrampe für wiederverwendbare Raumfähren. Von hier wird die Mondbasis gebaut und versorgt.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Auf dem Mond wird Regolith geschmolzen und mit Strom gespalten: Eisen sammelt sich an der Kathode, Sauerstoff an der Anode. Aus dem Eisen wird Raumfahrtstahl.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Laser zerschneiden einen Asteroiden aus Eisen und Nickel, Magnete trennen das Metall ab, Induktion schmilzt es – alles mit Sonnenstrom.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Ein riesiges Spiegelfeld bündelt Sonnenlicht auf die Raffinerie: Die Induktionsöfen bekommen 50 % mehr Leistung. Das Werk ist komplett.',
'Steel coil':'Stahlcoil', // Stålkveil
'Space-grade steel':'Raumfahrtstahl', // Romstål
'Asteroid nickel steel':'Asteroiden-Nickelstahl', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Warten auf Platten aus der Bäderhalle', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Engpass: Bandgießanlage', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Engpass: Induktionsverteiler', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Engpass: Haspeln', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min Stahlcoil · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Engpass: Sonnenstrom', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Engpass: Regolithbagger', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Engpass: Frachtlander', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min Raumfahrtstahl · {1} Reaktoren', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Engpass: Schneidlaser', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Engpass: Magnetabscheider', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Engpass: Induktionsöfen', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Engpass: Rückholschlepper', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min Nickelstahl', // {0} t/min nikkelstål
'{0} flights/min':'{0} Flüge/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Bereit – wartet auf die Mondbasis', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Maglev-Preis: Lkw ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'Haspeln', // haspler
'reactors':'Reaktoren', // reaktorer
'+{0}% freight':'+{0} % Fracht', // +{0} % frakt
'Plates {0}/{1} t':'Platten {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} Walzgerüste', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} Walzgerüste – als Nächstes kommt Endloswalzen', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'Lkw · Zug · Kai · Maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 Jahre Stahl – von Bessemer bis zu den Asteroiden',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Alle Öfen, die du gebaut hast, stehen noch – vom Bessemer-Konverter von 1880 bis zum Induktionsofen von 2050. Jetzt kommt das Eisen vom Mond und von den Asteroiden.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Die Eisenplatten aus der Bäderhalle werden in einem Induktionsverteiler geschmolzen und zwischen zwei wassergekühlten Stahlbändern zu einem Band von nur wenigen Millimetern vergossen – vom flüssigen Stahl zum Coil in Minuten.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'Die Anlage ist viel kleiner als eine normale Stranggießanlage und gießt viel schneller. Stahlcoils bringen mehr als Betonstahl. Die Linie nimmt sich ihre Platten noch vor den Plattenwagen, also kauf mehr Elektrolysebäder.',
'The new line stands in a new area below the works. Tap to close.':'Die neue Linie steht auf einem neuen Gelände unterhalb des Werks. Zum Schließen tippen.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Frachtkapseln schweben auf Magneten durch eine Unterdruckröhre – fast ohne Luftwiderstand. Tausende Container am Tag, und keine Schienen, die verschleißen.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Der ganze Export läuft jetzt per Maglev, zu einem besseren Preis als mit dem Schiff. Kapseltempo und Röhrenvakuum bringen noch mehr.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Der Verkaufs-Lkw bringt die Ware jetzt zum Terminal. Zum Schließen tippen.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Auf dem Mond wird Regolith abgebaut und geschmolzen. Strom spaltet das flüssige Gestein: Eisen und Silizium sammeln sich an der Kathode, Sauerstoff steigt an der Anode auf.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Aus dem Eisen wird Raumfahrtstahl für Baustellen im Orbit, aus dem Sauerstoff Raketentreibstoff. Frachtlander fliegen den Stahl zum Raumhafen.',
'The base is run from the lunar operations room. Tap to close.':'Gefahren wird die Basis aus der Mond-Leitwarte. Zum Schließen tippen.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Laser zerlegen einen Asteroiden aus Eisen und Nickel. Magnete trennen das Metall vom Gestein, und Induktionsöfen machen daraus Nickelstahl.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Alles läuft mit Sonnenstrom. Rückholschlepper bringen das Metall nach Hause. Bau das Sonnenspiegelfeld, um das Werk zu vollenden.',
'The refinery is run from the asteroid operations room. Tap to close.':'Gefahren wird die Raffinerie aus der Asteroiden-Leitwarte. Zum Schließen tippen.',
'Battery saver':'Energiesparmodus', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 Bilder pro Sekunde und ein etwas weniger scharfes Bild. Der Akku hält länger.',
// ---- menus and cards ----
'MARS':'=',
'Travel':'Reisen',
'City ship':'Stadtschiff',
'income':'Einnahmen',
'Production route':'Produktionsweg',
'Buy pads – what they mean':'Kauffelder – was sie bedeuten',
'Double income forever':'Für immer doppelte Einnahmen',
'Buy':'Kaufen',
'✓ Owned':'✓ Gekauft',
'Restore purchases':'Käufe wiederherstellen',
'Restore':'Holen',
'Privacy choices (ads)':'Datenschutz-Auswahl (Werbung)',
'Open':'Öffnen',
'Your stats':'Deine Statistik',
'Language':'Sprache',
'Zoom':'=',
'Backup & restore code':'Sicherung & Code',
'Goal: fly to <b>Mars</b>':'Ziel: Flieg zum <b>Mars</b>',
'The ship is ready at the spaceport':'Das Schiff steht am Raumhafen bereit',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Du bestimmst, wohin der Stahl geht. Hier kannst du es ändern – manche Wege haben auch einen grünen Schalter im Werk.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Später im Spiel kannst du wählen, wohin der Stahl geht – die Auswahl erscheint dann hier.',
'NEW':'NEU',
'You can choose the production route':'Du kannst den Produktionsweg wählen',
'New choice: {0}':'Neue Auswahl: {0}',
'You decide where the steel goes.':'Du bestimmst, wohin der Stahl geht.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Ändern kannst du das jederzeit im Menü unter <b>Produktion</b> – oder stell dich im Werk auf den grünen Schalter.',
'Change it any time in the menu under <b>Production</b>.':'Ändern kannst du das jederzeit im Menü unter <b>Produktion</b>.',
'Show me':'Zeig mal',
'Later':'Später',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Was sich bewegt: Der gestrichelte Rahmen wandert langsam um jedes Feld, das noch nicht fertig ist. Nur der gelbe Ring (du kannst kaufen) pulsiert, und NÄCHSTES blinkt sanft. Bewegt sich an einem Feld nur der Rahmen, kannst du es noch nicht kaufen.',
// ---- Mars ----
'Better everything {0}':'Alles besser {0}',
'Mars: {0}':'=',
'Mars: {0}!':'=',
'Everything on Mars is 40 % faster':'Alles auf dem Mars läuft 40 % schneller',
'Goal reached: {0} people':'Ziel erreicht: {0} Menschen',
'{0} people live on Mars! +{1} rare metal':'{0} Menschen leben auf dem Mars! +{1} Seltenmetall',
'The rover found: {0}':'Der Rover hat etwas gefunden: {0}',
'The rover is back':'Der Rover ist zurück',
'+{0} rare metal':'+{0} Seltenmetall',
'{0}× {1}':'=',
'Robots work while you are away. Get the Ore line and the Steel line':'Roboter arbeiten, während du weg bist. Hol dir die Erzlinie und die Stahllinie',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> Stahl auf dem Mars',
'<b>+{0}</b> steel':'<b>+{0}</b> Stahl',
'<b>+{0}</b> people':'<b>+{0}</b> Menschen',
'Back on Mars':'Zurück auf dem Mars',
'Mars worked for {0} while you were away:':'Der Mars hat {0} gearbeitet, während du weg warst:',
'While you were away:':'Während du weg warst:',
'OK':'=',
'Welcome to Mars!':'Willkommen auf dem Mars!',
'Money is no use here. Build with what you find':'Geld nützt hier nichts. Bau mit dem, was du findest',
'+{0} steel':'+{0} Stahl',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Saubere Panels! Alles auf dem Mars läuft 90 Sekunden lang 2×',
'Rover':'=',
'Call a ship':'Schiff rufen',
'A ship from Earth: +{0} people and {1} rare metal':'Ein Schiff von der Erde: +{0} Menschen und {1} Seltenmetall',
'{0}: everything flows by itself now!':'{0}: Jetzt läuft alles von selbst!',
'{0} level {1}: twice as much!':'{0} Stufe {1}: doppelt so viel!',
'{0} built!':'{0} gebaut!',
'The first people are on their way':'Die ersten Menschen sind unterwegs',
'Carry red ore to the furnace. It becomes steel':'Trag rotes Erz zum Ofen. Daraus wird Stahl',
'Carry ice to the plant. More water, more people':'Trag Eis zur Anlage. Mehr Wasser, mehr Menschen',
'Carry food to the city':'Trag Essen in die Stadt',
'Send the rover out to find new places':'Schick den Rover los und finde neue Orte',
'Mars is about to change. Watch the ground':'Der Mars wird sich gleich verändern. Achte auf den Boden',
'Settlers arrive all the time now':'Jetzt kommen ständig neue Siedler an',
'{0} sec':'{0} s',
'{0} hours':'{0} {0|Stunde|Stunden}',
'The rover is out looking for something new':'Der Rover sucht gerade nach etwas Neuem',
'The rover is out':'Der Rover ist unterwegs',
'back in {0}':'zurück in {0}',
'Where should the rover go?':'Wohin soll der Rover fahren?',
'Signal {0}':'=',
'something new':'etwas Neues',
'Collect rare metal':'Seltenmetall sammeln',
'It drives by itself, also when the game is closed.':'Er fährt von selbst, auch wenn das Spiel geschlossen ist.',
'Not now':'Nicht jetzt',
'The rover is on its way':'Der Rover fährt los',
'Goal: build <b>{0}</b>':'Ziel: <b>{0}</b> bauen',
'Carry the crates here':'Trag die Kisten hierher',
'{0} to go':'noch {0}',
'Fetch crates at the ship':'Hol Kisten am Schiff',
'Mars: <b>{0}</b>':'=',
'Goal: <b>{0} people</b>':'Ziel: <b>{0} Menschen</b>',
'Tip the ore into the furnace':'Kipp das Erz in den Ofen',
'Bring the steel to the store':'Bring den Stahl ins Lager',
'Tip the ice into the water plant':'Kipp das Eis in die Wasseranlage',
'Bring the food to the city':'Bring das Essen in die Stadt',
'Fill the backpack':'Mach den Rucksack voll',
'A meteorite! Fetch the rare metal':'Ein Meteorit! Hol das Seltenmetall',
'Sweep the dusty panels: 2× speed':'Feg die staubigen Panels ab: 2× Tempo',
'Send the rover out':'Schick den Rover los',
'New invention: {0}':'Neue Erfindung: {0}',
'Fetch the steel':'Hol den Stahl',
'Fetch red ore at the mine':'Hol rotes Erz an der Mine',
'Fetch ice':'Hol Eis',
'Fetch food for the city':'Hol Essen für die Stadt',
'Saving for {0}':'Spart auf {0}',
'{0} steel':'{0} Stahl',
'Mars is changing by itself':'Der Mars verändert sich von selbst',
'Mars':'=',
'{0} people':'{0} Menschen',
'{0} steel/min':'{0} Stahl/min',
'{0} rare metal':'{0} Seltenmetall',
'LANDING SITE':'LANDEPLATZ',
'{0} crates':'{0} {0|Kiste|Kisten}',
'2× {0} s':'=',
'TRAVEL':'REISEN',
'EARTH':'ERDE',
'Fly to Earth':'Zur Erde fliegen',
'Fly to Mars':'Zum Mars fliegen',
'{0}/min':'=',
'Carry supply crates to the ring.':'Trag Vorratskisten zum Ring.',
'{0} of {1} crates':'{0} von {1} Kisten',
'In the backpack: {0}':'Im Rucksack: {0}',
'{0} for ever':'{0} für immer',
'Unknown signal':'Unbekanntes Signal',
'Something is hidden in the dust. Send the rover to find out.':'Im Staub ist etwas versteckt. Schick den Rover los, um es herauszufinden.',
'The trip takes {0}':'Die Fahrt dauert {0}',
'Everything flows by itself.':'Alles läuft von selbst.',
'The last step: a line that carries everything by itself.':'Der letzte Schritt: eine Linie, die alles von selbst transportiert.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Roboter, die für dich tragen. Die letzte Stufe ist eine Linie, die alles von selbst transportiert.',
'Finished':'Fertig',
'next: {0} steel':'nächste: {0} Stahl',
'Each level: {0}.':'Jede Stufe: {0}.',
'Every 10th level doubles it.':'Jede 10. Stufe verdoppelt es.',
'Stay on the pad to keep buying.':'Bleib auf dem Feld stehen, um weiter zu kaufen.',
'Level {0} of {1}':'Stufe {0} von {1}',
'Level {0}':'Stufe {0}',
'Back in {0}':'Zurück in {0}',
'Ready':'Bereit',
'costs {0} rare metal':'kostet {0} Seltenmetall',
'A ship from Earth':'Ein Schiff von der Erde',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Bringt mehr Menschen und {0} Seltenmetall. Bezahlt wird mit Geld aus dem Werk auf der Erde.',
'Ready again in {0}':'Wieder bereit in {0}',
'next they need more homes':'als Nächstes brauchen sie mehr Wohnungen',
'next they need more water':'als Nächstes brauchen sie mehr Wasser',
'next they need more food':'als Nächstes brauchen sie mehr Essen',
'digging {0}':'gräbt {0}',
'drilling {0}':'bohrt {0}',
'{0} water of {1}':'{0} Wasser von {1}',
'Up to {0} food':'Bis zu {0} Essen',
'{0} food':'{0} Essen',
'room for {0}':'Platz für {0}',
'Power {0} %':'Strom {0} %',
'too little':'zu wenig',
'Up to {0} steel':'Bis zu {0} Stahl',
'{0} inventions':'{0} {0|Erfindung|Erfindungen}',
'next step in about {0}':'nächster Schritt in etwa {0}',
'A meteorite has landed! Fetch the rare metal':'Ein Meteorit ist gelandet! Hol das Seltenmetall',
'The storm is over. Sweep the panels for 2× speed':'Der Sturm ist vorbei. Feg die Panels ab für 2× Tempo',
'A dust storm is coming!':'Ein Staubsturm zieht auf!',
'A ship to Mars is ready at the spaceport!':'Am Raumhafen steht ein Schiff zum Mars bereit!',
'stand here to fly':'hier stehen und abfliegen',
'{0} h {1}':'=',
'GO':'LOS',
'Next: twice as much':'Danach: doppelt so viel',
'BUILD':'BAUEN',
'INVENTION':'ERFINDUNG',
'on its way':'unterwegs',
'ready':'bereit',
'on its way back':'auf dem Rückweg',
'people from Earth':'Menschen von der Erde',
'STORE':'LAGER',
'ICE':'EIS',
'FOOD':'ESSEN',
'Hi!':'Hallo!',
// ---- menus and cards ----
'To Mars':'Zum Mars',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Bleib auf dem Ring stehen und das Schiff bringt dich zum Mars. Dort baust du deine eigene Stadt. Das Werk hier läuft weiter, während du weg bist.',
// ---- 2x income ----
'2× income while you play':'2× Einnahmen beim Spielen',
'{0} left':'noch {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Sieh dir ein kurzes Video an: <b>+10 Minuten 2× Einnahmen</b>. Mit weiteren Videos bekommst du mehr Zeit – bis zu 2 Stunden.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Die Zeit läuft weiter, wenn das Spiel geschlossen ist.</b> Verdoppelt wird, was du beim Spielen verdienst – nicht das Geld, das reinkommt, während du weg bist (dafür gibt es ein eigenes Video, wenn du zurückkommst).',
'▶ Watch video (+10 min)':'▶ Video ansehen (+10 min)',
'Full – 2 hours saved up.':'Voll – 2 Stunden angespart.',
'No video available right now.':'Gerade ist kein Video verfügbar.',
'2× income: {0}':'2× Einnahmen: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Du hast noch <b>{0}</b> 2× Einnahmen.<br>Die Restzeit steht unten rechts. Die Zeit läuft weiter, wenn das Spiel geschlossen ist. Verdoppelt wird, was du beim Spielen verdienst, nicht das Geld, das reinkommt, während du weg bist – dafür gibt es ein eigenes Video, wenn du zurückkommst. Mit weiteren Videos bekommst du mehr Zeit (bis zu 2 Stunden).',
'Double income – thank you!':'Doppelte Einnahmen – danke!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Alles, was dein Werk verdient, zählt für immer doppelt – und Vollbildwerbung gibt es auch keine mehr. Einmal kaufen genügt.',
'2× income has ended – tap ▶ 2× for more':'2× Einnahmen vorbei – tipp auf ▶ 2× für mehr',
'2× income has ended':'2× Einnahmen vorbei',
'Tip: 2× income':'Tipp: 2× Einnahmen',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Sieh dir ein kurzes Video an und hol dir <b>2× Einnahmen für 10 Minuten</b>. Mit weiteren Videos bekommst du mehr Zeit – bis zu 2 Stunden.<br>Verdoppelt wird, was du beim Spielen verdienst. Die Zeit läuft weiter, wenn du das Spiel schließt.<br><br>Tipp jederzeit unten rechts auf <b>▶ 2×</b>.',
'▶ Watch video':'▶ Video ansehen',
'Tip: tap ▶ 2× for double income while you play':'Tipp: Mit ▶ 2× verdienst du beim Spielen doppelt',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Hilfst du uns, das Spiel besser zu machen?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Teile anonyme Spielstatistik – wie lange du spielst, wie weit du kommst und Absturzberichte. Kein Name, keine Werbe-ID. Das kannst du jederzeit in den Optionen ändern.',
'Yes, share':'Ja, teilen',
'No thanks':'Nein danke',
'Privacy policy':'Datenschutzerklärung',
'Players who share can see how they compare with other players.':'Wer teilt, sieht auch, wie er im Vergleich zu anderen Spielern dasteht.',
'Send feedback':'Feedback senden',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Was hat dir gefallen? Was war schwer, langsam oder kaputt? (Bitte keine persönlichen Daten.)',
'Thanks! Your feedback was sent.':'Danke! Dein Feedback wurde gesendet.',
'You can read this again under Send feedback.':'Du findest sie unter „Feedback senden“ wieder.',
'Replies from Studio.grane':'Antworten von Studio.grane',
'Reply from Studio.grane':'Antwort von Studio.grane',
'Write back':'Zurückschreiben',
'We may reply here in the game.':'Vielleicht antworten wir dir hier im Spiel.',
'Write a few words first.':'Schreib erst ein paar Worte.',
'Cloud save':'Cloud-Speicher',
'Your restore code':'Dein Sicherungscode',
'Copy code':'Code kopieren',
'Code copied.':'Code kopiert.',
'Write it down: ':'Schreib ihn auf: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Bewahr diesen Code gut auf. Auf einem neuen Handy öffnest du das Spiel, gehst in den Optionen auf „Sicherung & Code“ und gibst ihn ein.',
'Moving from another phone?':'Ziehst du von einem anderen Handy um?',
'Type the code from your other phone. This replaces the progress on this phone.':'Gib den Code von deinem anderen Handy ein. Er ersetzt den Spielstand auf diesem Handy.',
'Tap Restore again to replace the progress on this phone.':'Tipp noch einmal auf Holen, um den Spielstand auf diesem Handy zu ersetzen.',
'Restoring…':'Wird geholt …',
'Restored! Starting again…':'Spielstand geholt! Neustart …',
'The code has 12 letters and numbers.':'Der Code hat 12 Buchstaben und Zahlen.',
'That is the code for this phone.':'Das ist der Code von diesem Handy.',
'No save found with that code.':'Kein Spielstand mit diesem Code gefunden.',
'Could not reach the server. Check your connection and try again.':'Server nicht erreichbar. Prüf deine Verbindung und versuch es noch einmal.',
'Not online':'Nicht online',
'Back':'Zurück',
'Players who share anonymous play stats also see how they compare with other players.':'Wer anonyme Spielstatistik teilt, sieht auch den Vergleich mit anderen Spielern.',
'Share stats':'Statistik teilen',
'Nothing to compare yet.':'Noch nichts zu vergleichen.',
'Opening store…':'Store wird geöffnet …',
'Update':'Update',
'Game update ready':'Spiel-Update ist bereit',
'New version {0} in the App Store':'Neue Version {0} im App Store',
'New version {0} in the Google Play':'Neue Version {0} bei Google Play',
'{0} · not enough players yet':'{0} · noch zu wenige Spieler',
'{0} · ahead of {1}% of players':'{0} · besser als {1} % der Spieler',
'TAP TO SKIP':'TIPPEN ZUM ÜBERSPRINGEN',
'Open your phone to play':'Klapp dein Handy auf, um zu spielen',
'This screen is too small for {0}':'Dieser Bildschirm ist zu klein für {0}',
'Your ad choices cannot be changed right now. Try again later.':'Deine Werbe-Auswahl lässt sich gerade nicht ändern. Versuch es später noch einmal.',
'The video was closed too early, so there is no reward.':'Das Video wurde zu früh geschlossen, daher gibt es keine Belohnung.',
'No video is ready right now. Try again in a moment.':'Gerade ist kein Video bereit. Versuch es gleich noch einmal.',
'Purchases restored':'Käufe wiederhergestellt',
'This item is not available right now.':'Dieser Artikel ist gerade nicht verfügbar.',
'Your purchase is safe. It is added when you are back online.':'Dein Kauf ist sicher. Er wird hinzugefügt, sobald du wieder online bist.',
'No purchases to restore on this account.':'Auf diesem Konto gibt es keine Käufe zum Wiederherstellen.',
'Could not reach the store. Try again in a moment.':'Store nicht erreichbar. Versuch es gleich noch einmal.',
'Could not load it. Check the connection and try again.':'Laden fehlgeschlagen. Prüf die Verbindung und versuch es noch einmal.',
// ---- menus and cards ----
'Time played':'Gespielte Zeit',
'Era reached':'Erreichte Ära',
'Heats cast':'Schmelzen vergossen',
'Money earned in total':'Geld insgesamt verdient',
'IDLE · STEEL TYCOON':'IDLE · STAHL-TYCOON',
'What\'s new':'Neuigkeiten',
// ---- menu: production route ----
'Steel shop':'Stahlwerk',
'The hot metal goes to the furnace and becomes steel.':'Das Roheisen geht in den Ofen und wird zu Stahl.',
'The hot metal is cast into pig iron and sold.':'Das Roheisen wird zu Masseln vergossen und verkauft.',
'The caster takes all the steel it can; the rest is cast into ingots.':'Die Stranggießanlage nimmt so viel Stahl, wie sie kann; der Rest wird zu Blöcken.',
'All steel is cast into ingots. The caster stands still.':'Der ganze Stahl wird zu Blöcken. Die Stranggießanlage steht still.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Der ganze Stahl geht in die Stranggießanlage. Der Blockguss steht still.',
'The mill rolls rebar only.':'Das Walzwerk walzt nur Betonstahl.',
'The mill rolls rebar and wire rod in turns.':'Das Walzwerk walzt abwechselnd Betonstahl und Walzdraht.',
'The mill rolls wire rod only.':'Das Walzwerk walzt nur Walzdraht.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Weniger DRI: braucht weniger Strom und Kalk, aber der Stahl ist weniger rein und es entsteht mehr CO₂.',
'A mix in the middle.':'Die Mischung in der Mitte.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Mehr DRI: reinerer Stahl und weniger CO₂, aber mehr Strom und Kalk.',
'DR pellets':'DR-Pellets',
'Clean pellets: less slag and power.':'Reine Pellets: weniger Schlacke und Strom.',
'Blast furnace':'Hochofen',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Billigere Pellets: mehr Pellets pro Vertrag, aber mehr Schlacke und Strom.',
'Goes on to the next station, which makes it worth more.':'Geht weiter zur nächsten Station und wird dort mehr wert.',
'Sold as it is, right here.':'Wird gleich hier verkauft, so wie es ist.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Noch nicht genug Geld',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Grauer gestrichelter Rahmen und weißer Preis. Du kannst trotzdem darauf stehen bleiben: Dein Geld fließt rein und bleibt drin (grüne Füllung).',
'You can buy it':'Du kannst es kaufen',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Gelber Rahmen, gelber Preis und ein pulsierender gelber Ring. Geh auf das Feld und bleib stehen, um zu kaufen.',
'Partly paid':'Teilweise bezahlt',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Die grüne Füllung steigt, während du bezahlst. Der Preis zeigt, was noch fehlt. Das Geld bleibt drin, wenn du weggehst – komm zurück und zahl den Rest.',
'Bottleneck – buy this first':'Engpass – kauf das zuerst',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Rote Kachel, roter Rahmen und ein ! in der Ecke (auch das Namensschild ist rot): Dieses Upgrade behebt, was das Werk gerade bremst.',
'Bought – next level ready':'Gekauft – nächste Stufe bereit',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'NÄCHSTES blinkt sanft, wenn du eine Stufe gekauft hast und dir die nächste leisten kannst. Geh runter und wieder drauf – oder tipp das Feld an –, um sie zu kaufen. Eine Stufe pro Besuch, so kaufst du nie aus Versehen.',
'Hire a helper':'Helfer einstellen',
'Filled figures are helpers you have, dashed ones are free places.':'Gefüllte Figuren sind Helfer, die du hast, gestrichelte sind freie Plätze.',
'Build something new':'Etwas Neues bauen',
'Blue tile with a +: builds a new station or plant.':'Blaue Kachel mit +: baut eine neue Station oder Anlage.',
'New mill':'Neues Werk',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Eine goldene Kachel mit Stern. BEREIT heißt, du kannst mit einem Bonus neu anfangen, — heißt noch nicht.',
'Restart a mothballed plant':'Stillgelegte Anlage wieder anfahren',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'GESPERRT mit Vorhängeschloss: Erst ein späterer Ofen braucht sie. Ist das Symbol grün, kannst du sie wieder anfahren.',
'Tears down an old plant that is no longer used.':'Reißt eine alte Anlage ab, die nicht mehr gebraucht wird.',
'Maxed':'Voll ausgebaut',
'A small tile with a check mark: nothing more to buy there.':'Eine kleine Kachel mit Häkchen: Hier gibt es nichts mehr zu kaufen.',
'Zoomed far out':'Weit rausgezoomt',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Felder, die nah beieinander liegen, erscheinen als eine Kachel mit +2, +3 … Zoom ran, um alle zu sehen.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Jetzt in 8 weiteren Sprachen (Beta).',
 'You can change the language in Settings.':'Die Sprache kannst du unter Optionen ändern.',
 'Bug fixes.':'Fehlerbehebungen.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Wohnkuppel',
'The first dome: air, beds and a kitchen for four people.':'Die erste Kuppel: Luft, Betten und eine Küche für vier Menschen.',
'Solar field':'Solarfeld',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Strom für alles. Der Mars bekommt nicht einmal halb so viel Sonnenlicht wie die Erde.',
'Steel furnace':'Stahlofen',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Der Mars ist rot, weil er rostig ist. Der Ofen holt den Sauerstoff aus dem Rost, und Stahl bleibt übrig.',
'Water plant':'Wasseranlage',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Schmilzt und reinigt das Eis unter dem Sand. Wasser gibt Trinken und Luft.',
'Greenhouse':'Gewächshaus',
'Grows food under glass, with warm lamps and water from the plant.':'Hier wächst Essen unter Glas, mit warmen Lampen und Wasser aus der Anlage.',
'Rover garage':'Rovergarage',
'A rover that drives out alone and finds new places.':'Ein Rover, der allein losfährt und neue Orte findet.',
'Laboratory':'Labor',
'Turns rare metal into inventions that last for ever.':'Macht aus Seltenmetall Erfindungen, die für immer bleiben.',
'Air factory':'Luftfabrik',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Stellt Gase her, die die Wärme halten. Der Mars beginnt zu tauen.',
'Mars spaceport':'Mars-Raumhafen',
'Big ships from Earth bring settlers all the time.':'Große Schiffe von der Erde bringen ständig neue Siedler.',
'Sky mirrors':'Himmelsspiegel',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Riesige Spiegel im Orbit, die mehr Sonnenlicht auf den Mars lenken.',
'Magnetic shield':'Magnetschild',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Der Mars hat kein eigenes Magnetfeld. Der Schild verhindert, dass die Sonne die neue Luft wegbläst.',
'Backpack':'Rucksack',
'+4 to carry':'+4 Traglast',
'Boots':'Stiefel',
'+7 % speed':'+7 % Tempo',
'Excavators':'Bagger',
'more ore':'mehr Erz',
'more steel':'mehr Stahl',
'Solar panels':'Solarpanels',
'more power':'mehr Strom',
'Ice drills':'Eisbohrer',
'more ice':'mehr Eis',
'more water':'mehr Wasser',
'Homes':'Wohnungen',
'room for more people':'Platz für mehr Menschen',
'more food':'mehr Essen',
'Mars changes faster':'Der Mars verändert sich schneller',
'+25 % on the change of Mars':'+25 % auf den Wandel des Mars',
'Ore line':'Erzlinie',
'drives ore to the furnace':'fährt Erz zum Ofen',
'Steel line':'Stahllinie',
'drives steel to the store':'fährt Stahl ins Lager',
'Ice line':'Eislinie',
'drives ice to the water plant':'fährt Eis zur Wasseranlage',
'Food line':'Essenslinie',
'drives food to the city':'fährt Essen in die Stadt',
'Ice cliffs':'Eisklippen',
'Clean blue ice, right at the surface.':'Klares blaues Eis, direkt an der Oberfläche.',
'Red ridge':'Roter Grat',
'The richest iron ore on Mars.':'Das reichste Eisenerz auf dem Mars.',
'An old probe':'Eine alte Sonde',
'It landed here more than a hundred years ago. The metal can still be used.':'Sie ist vor mehr als hundert Jahren hier gelandet. Das Metall ist noch brauchbar.',
'Lava tube':'Lavaröhre',
'A huge cave made by lava. A whole city district fits inside.':'Eine riesige Höhle, von Lava geformt. Ein ganzes Stadtviertel passt hinein.',
'Warm ground':'Warmer Boden',
'Heat from deep down that can be turned into power.':'Wärme aus der Tiefe, aus der sich Strom machen lässt.',
'Meteorite field':'Meteoritenfeld',
'Hundreds of iron meteorites lie on the sand.':'Hunderte Eisenmeteoriten liegen im Sand.',
'Salt flats':'Salzebene',
'Minerals the plants need.':'Mineralien, die die Pflanzen brauchen.',
'Polar ice':'Polareis',
'Ice several kilometres thick.':'Eis, mehrere Kilometer dick.',
'The great canyon':'Die große Schlucht',
'Ten times longer and four times deeper than any canyon on Earth.':'Zehnmal länger und viermal tiefer als jede Schlucht auf der Erde.',
'Old river bed':'Altes Flussbett',
'Water ran here billions of years ago. It will again.':'Hier floss vor Milliarden Jahren Wasser. Das wird es wieder.',
'Better drills':'Bessere Bohrer',
'Warm suits':'Warme Anzüge',
'Red-light lamps':'Rotlichtlampen',
'Double-sided panels':'Doppelseitige Panels',
'Printed homes':'Gedruckte Häuser',
'Hydrogen furnace':'Wasserstoffofen',
'Smart robots':'Schlaue Roboter',
'Ice melter':'Eisschmelzer',
'Moss that likes the cold':'Moos, das Kälte mag',
'Fusion power':'Fusionsenergie',
'Stronger glass':'Stärkeres Glas',
'City computer':'Stadtcomputer',
'Trees that grow fast':'Schnell wachsende Bäume',
'The red planet':'Der rote Planet',
'The frost melts':'Der Frost taut',
'It is getting warmer. The frost in the craters turns to water.':'Es wird wärmer. Der Frost in den Kratern wird zu Wasser.',
'Thicker air':'Dichtere Luft',
'The sky is getting lighter, and the wind carries clouds.':'Der Himmel wird heller, und der Wind treibt Wolken vor sich her.',
'The first lake':'Der erste See',
'Open water on Mars, for the first time in three billion years!':'Offenes Wasser auf dem Mars, zum ersten Mal seit drei Milliarden Jahren!',
'Moss':'Moos',
'The first plants grow outdoors.':'Die ersten Pflanzen wachsen im Freien.',
'Grass':'Gras',
'The plains turn green.':'Die Ebenen werden grün.',
'Forest':'Wald',
'Trees. Real trees.':'Bäume. Echte Bäume.',
'Blue sky':'Blauer Himmel',
'Take off your helmet. The air is good. Mars is alive!':'Nimm den Helm ab. Die Luft ist gut. Der Mars lebt!',
'ice and water':'Eis und Wasser',
'steel':'Stahl',
'food':'Essen',
'room for people':'Platz für Menschen',
'power':'Strom',
'speed for the change of Mars':'Tempo für den Wandel des Mars',
'everything':'alles',
'Supply crates':'Vorratskisten',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Bauteile, Luft und Essen aus dem Schiff. Es kommen neue Kisten, bis der Ofen läuft.',
'Red ore':'Rotes Erz',
'Sand and stone full of rust. That is what makes Mars red.':'Sand und Steine voller Rost. Genau das macht den Mars rot.',
'Mars steel':'Marsstahl',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Stahl aus dem Ofen. Bring ihn ins Lager. Auf dem Mars wird alles damit bezahlt.',
'Ice':'Eis',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Altes Eis unter dem Sand. In der Anlage wird es zu Wasser und Luft.',
'Food':'Essen',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Kartoffeln, Bohnen und Salat aus dem Gewächshaus. Mehr Essen, mehr Menschen.',
'The ship':'Das Schiff',
'It brought you here. The journey took seven months.':'Es hat dich hergebracht. Die Reise hat sieben Monate gedauert.',
'To Earth':'Zur Erde',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Bleib auf dem Ring stehen, um nach Hause zu fliegen. Der Mars arbeitet weiter, während du weg bist, und das Werk auf der Erde verdient, während du hier bist.',
'Steel store':'Stahllager',
'What you can build with.':'Damit kannst du bauen.',
'Ore hopper':'Erztrichter',
'Tip red ore in here. Two loads of ore become one load of steel.':'Kipp hier rotes Erz rein. Aus zwei Ladungen Erz wird eine Ladung Stahl.',
'Ice hopper':'Eistrichter',
'Tip ice in here.':'Kipp hier Eis rein.',
'Kitchen':'Küche',
'The food for the whole city is brought here.':'Hierher kommt das Essen für die ganze Stadt.',
'The city':'Die Stadt',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Wohnungen für alle, die herziehen. Mit mehr Menschen geht alles schneller. Sie brauchen Platz, Wasser und Essen – aber niemand geht je wieder weg.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Strom für alles auf dem Mars. Nach einem Staubsturm kannst du die Panels abfegen: Dann geht eine Weile alles doppelt so schnell.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Holt den Sauerstoff aus dem rostigen Erz. Übrig bleibt Stahl, und den Sauerstoff kann man atmen.',
'Ore mine':'Erzmine',
'Excavators dig the red ground.':'Bagger graben den roten Boden ab.',
'Ice field':'Eisfeld',
'Drills reach the ice under the sand.':'Bohrer erreichen das Eis unter dem Sand.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Schmilzt und reinigt das Eis. Das Wasser ist zum Trinken, für die Pflanzen und um Luft zu machen.',
'Warm and bright all year round.':'Das ganze Jahr warm und hell.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Der Rover fährt allein, auch wenn das Spiel geschlossen ist. Er findet Orte, die dich für immer stärker machen.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Hier wird Seltenmetall zu Erfindungen. Seltenmetall bekommst du von Meteoriten, vom Rover und wenn die Stadt wächst.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Ihre Gase halten die Wärme fest. Schritt für Schritt wird der Mars wärmer, feuchter und grüner.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Ständig kommen Siedler an. Du kannst auch ein großes Schiff von der Erde rufen. Das ist das Einzige, was du mit Geld bezahlst.',
'Mirror station':'Spiegelstation',
'Steers the huge mirrors in the sky.':'Steuert die riesigen Spiegel am Himmel.',
'Protects the new air from the Sun.':'Schützt die neue Luft vor der Sonne.',
'Meteorite':'Meteorit',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Gerade vom Himmel gefallen. Er enthält Seltenmetall. Hol es, wann du willst.',
'The rover':'Der Rover',
'On its way back with something.':'Auf dem Rückweg, und er hat etwas dabei.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Du trägst mehr auf einmal, jeder Gang bringt also mehr.',
'You walk faster between the stations.':'Du gehst schneller zwischen den Stationen.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Mehr Schrottlieferungen für den Schrotthaufen: Er füllt sich schneller auf und fasst mehr.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Ein Brückenkran mit Hubmagnet bringt den Schrott selbstständig vom Haufen zum Chargierplatz. Mit jeder Stufe hebt er mehr und fährt schneller.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Mehr Platz für Schrott am Ofen: eine größere Schrottmulde (Konverter), mehr Chargiermulden (SM-Ofen), ein größerer Schrottkorb (Lichtbogenofen) oder ein schnelleres Chargierband.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Ein größerer Hubmagnet am Chargierkran (Chargierband): Mit jeder Stufe hebt er mehr Schrott pro Fahrt.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Ein zweiter Schrotthaufen mit eigenen Lieferungen – doppelt so viel Schrott zum Holen.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'Der Schrottkorb wird vor dem Chargieren mit heißem Abgas vorgewärmt. Warmer Schrott braucht weniger Strom zum Schmelzen.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Ein größerer Ofen oder Konverter: mehr Stahl pro Schmelze. Er braucht auch mehr Schrott, Roheisen und Nachschub.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Schneller schmelzen oder blasen: stärkeres Gebläse (Bessemer), stärkere Brenner (SM-Ofen), stärkere O₂-Lanze (LD) oder mehr Trafoleistung (Lichtbogenofen).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Weniger Zeit vom flüssigen Bad bis zum abstichbereiten Stahl: Probe, Temperatur und Analyse gehen schneller.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Automatischer Abstich: Ein Roboter füllt das Abstichloch mit Sand, das Kippen läuft geregelt, und der Pfannenwagen steht bereit. Jede Stufe verkürzt den Abstich selbst (und das Kippen des Konverters beim Chargieren), der Ofen steht also kürzer ohne Strom da.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Ein Schmelzer am Pult neben ABSTICH. Er sticht jede Schmelze für dich ab, du musst nicht mehr hinlaufen.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Eine Pfanne mehr im Umlauf. Während eine gießt, behandelt wird oder beim Blockguss steht, wartet die nächste schon auf dem Pfannenwagen am Abstich.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'Der Schlackenkübel fasst mehr, bevor er geleert werden muss. Ein voller Kübel hält den Ofen an. Ein größerer Kübel bringt auch etwas mehr Geld für die Schlacke.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Ein Schlackentransporter holt den vollen Kübel und leert ihn selbstständig am Schlackenplatz. Die Schlacke wird als Schotter verkauft.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'Branntkalk und Dolomit bilden die Schlacke. Sie nimmt Phosphor und Schwefel auf und schützt die Ofenausmauerung. Der Ofen kann nicht schneller schmelzen, als die Kalkanlage liefert.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Eine Luftzerlegungsanlage macht reinen Sauerstoff. Der LD-Konverter bläst ihn ins Roheisen; der Lichtbogenofen schneidet damit Schrott und verbrennt Kohlenstoff.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Ein Türlanzen-Manipulator und später Wandinjektoren blasen den Sauerstoff wirksamer ins Bad: mehr O₂-Kapazität.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Der Lichtbogenofen verbraucht seine Graphitelektroden. Der Elektrodenkran holt selbstständig neue aus dem Lager.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Kohlenstaub wird in die Schlacke eingeblasen. Das Gas macht daraus Schaumschlacke, die den Lichtbogen abschirmt. So geht mehr Energie in den Stahl.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Ein größerer Hochofen macht mehr Roheisen pro Minute – beim Reduktionsofen bringt jede Stufe mehr Trafoleistung (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Mehr Erzzüge für das Erzlager: Es füllt sich schneller auf und fasst mehr.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Ein Greiferkran bringt das Erz selbstständig vom Erzlager zum Skip. Jede Stufe bringt einen größeren Greifer und einen schnelleren Kran.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Der Skip ist der Wagen, der das Erz über den Schrägaufzug zur Gicht des Hochofens hinaufzieht. Ein größerer Skip (oder ein größeres Chargierband) fasst mehr Erz.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Torpedowagen bringen flüssiges Roheisen vom Hochofen zum Stahlwerk. Ein größerer Wagen nimmt pro Fahrt mehr mit und fährt etwas schneller.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Ein Torpedowagen mehr: Einer wird gefüllt, während der andere am Stahlwerk entleert.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'Die Kokerei backt Kohle zu Koks. Koks ist im Hochofen Brennstoff und Reduktionsmittel zugleich.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Winderhitzer (Cowper) heizen die Luft auf über 1000 °C auf, bevor sie in den Hochofen geblasen wird. Heißerer Wind bringt mehr Eisen.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Eine Sinteranlage und später eine Pelletieranlage machen aus feinem Erz poröse Stücke. Der Ofen läuft ruhiger und holt mehr Eisen aus jeder Tonne Erz.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Besseres Legieren und genauere Temperatur im Pfannenofen: höhere Qualität und ein höherer Preis für jeden Stahl, der hindurchgeht.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Kürzere Behandlung im Pfannenofen, und der Pfannenwagen fährt etwas schneller.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Ein schnellerer Pfannenkran (der auch schneller hebt) bringt die Pfannen vom Pfannenofen zum Gießen und die leeren zurück.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Mehr Kokillen auf der Gespannplatte, damit eine volle Pfanne in einem Zug vergossen werden kann.',
'Bigger moulds: every ingot is heavier.':'Größere Kokillen: Jeder Block ist schwerer.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Die Blöcke erstarren schneller in den Kokillen, die Gespannplatte wird also früher frei.',
'The mould crane moves empty and hot moulds faster by itself.':'Der Kokillenkran bewegt leere und heiße Kokillen selbstständig und jetzt schneller.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'Beim steigenden Guss läuft der Stahl durch Kanäle aus feuerfesten Steinen unter der Platte und von unten in die Kokillen. Mit fertigen Kanalsteinen geht der Aufbau viel schneller.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Isolierendes, wärmendes Pulver, das gleich nach dem Gießen auf jeden Block kommt. Es hält den Kopf länger flüssig, sodass der Lunker (der Schwindungshohlraum) im Kopf landet, der abgeschnitten wird – mehr guter Stahl pro Block.',
'More strands on the continuous caster: more steel is cast at the same time.':'Mehr Stränge an der Stranggießanlage: Es wird mehr Stahl gleichzeitig vergossen.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Höheres Gießtempo: Die Stränge werden schneller aus den Kokillen gezogen.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Ein Schneidbrenner statt einer Schere: sauberere Schnitte und etwas weniger Verlust.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Ein Pfannenturm trägt zwei Pfannen. Während eine gießt, wird die nächste eingeschwenkt – Sequenzguss ohne Pause.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Der Grundpreis für alles, was du verkaufst: Lkw, Zug und Schiff. Zug und Schiff legen ihren Aufschlag obendrauf, der Vertrag lohnt sich also auch, wenn der Lkw steht. Jede neue Anlage hebt außerdem den Marktpreis.',
'All helpers walk faster.':'Alle Helfer gehen schneller.',
'All helpers carry more per trip.':'Alle Helfer tragen mehr pro Gang.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'Das Werk verdient länger, während du weg bist: Es zählen 2 → 4 → 6 → 8 → 12 Stunden.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Ein Putztrupp kommt von selbst und putzt die schmutzigste Halle: alle 6 → 3 → 1,5 Minuten. Der Staub setzt sich auch langsamer ab.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Mehr von den Einnahmen, während du weg bist: 30 → 40 → 50 → 60 %.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Der Wärmofen heizt die Knüppel auf Walztemperatur (etwa 1150–1200 °C). Mehr Kapazität = mehr Knüppel pro Stunde.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Ein Hubbalkenofen hebt die Knüppel Schritt für Schritt durch den Ofen und wärmt sie von allen Seiten gleichmäßig.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Ein Magnetkran bringt die Knüppel selbstständig vom Kühlbett zum Wärmofen.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Heißeinsatz: Die Knüppel fahren noch heiß auf einem Rollgang direkt von der Stranggießanlage in den Ofen. Das spart Energie und Zeit, und niemand muss sie tragen.',
'Faster rolling: the mill turns more billets into rebar.':'Schneller walzen: Das Walzwerk macht aus mehr Knüppeln Betonstahl.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'Beim mehradrigen Walzen (Slitten) wird der Stab in der Walzstraße in zwei oder mehr Adern geteilt, so kommen mehrere dünne Stäbe auf einmal heraus.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Ein Rollgang vom Walzwerk zur Biegerei, damit der Betonstahl von selbst dorthin kommt.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'Die Abschreckstrecke kühlt die Oberfläche der Stäbe gleich nach dem letzten Gerüst schlagartig mit Wasser ab. Mehr Kapazität = mehr Stäbe.',
'A faster finishing block on the wire-rod line.':'Ein schnellerer Fertigblock an der Drahtstraße.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Kühlgebläse kühlen die Drahtringe auf dem Band kontrolliert ab, damit der Stahl das richtige Gefüge bekommt.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Ein Ringförderer von der Drahtstraße zur Mattenschweißerei, damit die Ringe von selbst dorthin kommen.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Eine schnellere Schweißmaschine: Aus mehr Walzdraht werden Betonstahlmatten.',
'Faster bending machines at cut & bend.':'Schnellere Biegemaschinen in der Biegerei.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Ein besserer Bahnvertrag: Der Zug zahlt mehr pro Tonne – und das Schiff auch, sobald der Kai gebaut ist.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Ein besserer Schiffsvertrag: Das Schiff zahlt mehr pro Tonne. Der Schiffspreis baut auf dem Bahnvertrag auf, das Schiff zahlt also immer am meisten.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Mehr Elektrolyseur-Stacks in der Halle. Aus Strom und Wasser werden Wasserstoff und Sauerstoff; jede Stufe macht mehr Wasserstoff für den Schachtofen.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Wasserstoffspeicher: erst Tanks, dann eine ausgekleidete Felskaverne. Der Speicher gleicht die Produktion aus, und ein größerer liefert mehr Wasserstoff pro Minute an den Schachtofen.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Ein größerer Schachtofen: Die Pellets sinken durch den Ofen nach unten, während heißer Wasserstoff aufsteigt und ihnen den Sauerstoff nimmt. Jede Stufe macht mehr DRI pro Minute.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Mehr Pelletzüge pro Stunde für das Pelletlager. Der Schachtofen braucht etwa 1,4 Tonnen Pellets pro Tonne DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Ein schnelleres Galerieband für heißes DRI vom Schachtofen zum Chargierband des Lichtbogenofens.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Mehr Leistung für den Einschmelzer: Sechs Elektroden in einer Reihe schmelzen DRI zu Roheisen. Mehr MW heißt mehr Roheisen für den Konverter.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Größere und schnellere Torpedowagen zwischen Einschmelzer und LD-Konverter.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Ein Torpedowagen mehr auf der Strecke, damit das Roheisen nie auf einen leeren Wagen wartet.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Eine Sortierlinie mit Kameras, Laser und Druckluftdüsen holt Kupfer und andere Störstoffe aus den Schrottlieferungen. Sauberer Schrott macht besseren Stahl: höherer Preis und weniger Oberflächenrisse. Jede Stufe sortiert mehr aus.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Induktions- und Plasmaheizung im Verteiler halten die Überhitzung nahe 30 °C. Ist es zu kalt, setzen sich die Ausgüsse zu, ist es zu heiß, muss der Strang langsamer gießen. Jede Stufe hält die Temperatur gleichmäßiger.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Eine Infrarotkamera erkennt Schlacke im Gießstrahl der Pfanne und schließt den Schieber, bevor sie in den Verteiler läuft. Weniger fehlerhafte Knüppel.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Elektromagnetisches Rühren: Spulen um die Kokillen rühren den flüssigen Stahl, damit das Gefüge gleichmäßiger wird. Weniger Fehler – auch wenn der Strang schnell läuft.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Schnellstrang: Jeder Strang gießt pro Stufe 12 % schneller. Ohne Rühren gibt es bei hohem Tempo mehr fehlerhafte Knüppel.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Ein Prüfbogen über dem Strang: Kameras und ein Laser lesen die Oberfläche der glühenden Knüppel. Fehlerhafte bekommen einen roten Ring und werden auf dem Kühlbett von einem Roboter geschliffen, statt billig verkauft zu werden.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Digitaler Produktpass: Jedes Bund bekommt einen QR-Code, der zeigt, woher der Stahl kommt und wie viel CO₂ er gekostet hat. Käufer zahlen einen Grünpreis – je weniger CO₂ pro Tonne, desto höher.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Endlos vom Guss zum Betonstahl: Der unterste Strang wird nicht geschnitten, sondern läuft direkt durch eine Induktionsheizung, Gerüste mit eigenen Motoren und eine Wasserkühlstrecke in der Linie. Kein Kühlbett, kein Wärmofen – weniger Energie und CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Schnellere Gerüste in der Endloslinie. Gießtempo und Walztempo müssen zusammenpassen: Läuft der Strang schneller als die Gerüste, wird der Rest zu Knüppeln geschnitten.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Eine Schlinge zwischen Strang und Gerüsten gleicht Tempounterschiede aus und fängt den Strang auf, während die Walzen gewechselt werden. Ist die Schlinge zu klein, muss der Strang zu Knüppeln geschnitten werden.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Roboterzellen am Ende der Endloslinie: Zwei Roboter biegen die Stäbe nach Zeichnung, zwei Schweißroboter bauen Bewehrungskörbe – das wertvollste Produkt.',
'Faster robot cells: more cages per minute.':'Schnellere Roboterzellen: mehr Körbe pro Minute.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'Die Schlacke wird gebrochen und zu Zementersatz gemahlen, statt als Schotter verkauft zu werden. Jede Stufe hebt den Schlackenpreis.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'Abwärme aus Kühlwasser und Abgas geht in die Fernwärme. Das bringt in jeder Sekunde Geld, in der der Ofen läuft – je höher seine Leistung, desto mehr.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'CO₂-Abscheidung: Ein Absorber wäscht das CO₂ aus dem Abgas, und ein Verdichter füllt es in einen Tank. Weniger CO₂ pro Tonne bringt einen höheren Grünpreis.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Digitaler Zwilling: ein Live-Modell des ganzen Werks in der Leitwarte. Die Fahrer planen klüger, und jeder Stahl verkauft sich etwas besser. Die höchste Stufe für die Fahrer.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Eine Elektrolysezelle mehr in der Halle. Jede Zelle hat ihre eigene Anode und wird in die gemeinsame Rinne abgestochen. Mehr Zellen machen mehr Stahl.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Ein stärkerer Trafo und Gleichrichter: mehr Strom (kA) durch jede Zelle. Der Strom spaltet das Eisenoxid, mehr Strom macht also mehr Stahl.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Ein schnellerer Anodenroboter wechselt verschlissene Anoden in kürzerer Zeit, jede Zelle steht also kürzer still.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'Der Sauerstoff von den Anoden wird verdichtet und per Rohrleitung verkauft. Jede Stufe bringt mehr pro Tonne O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Größere Pfannen (oder Plattenwagen) auf der Transportstrecke, und die Wagen fahren etwas schneller.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Ein Wagen mehr auf der Transportstrecke, damit die Anlage nie auf einen leeren Wagen wartet.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Ein stärkerer Umrichter und eine stärkere Spule am Induktionsofen: Er schmilzt die Eisenplatten schneller.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Mehr Leistung in den Plasmabrennern: Pro Minute wird mehr Feinerz reduziert und geschmolzen.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Ein Plasmabrenner mehr rund um die Hohlelektrode: mehr Leistung im Reaktor.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Mehr Feinerz pro Minute ins Silo. Der Reaktor braucht etwa 1,5 Tonnen Feinerz pro Tonne Stahl.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Der Dampfkondensator macht aus dem Wasserdampf des Reaktors wieder Wasser und schickt es zu den Elektrolyseuren. Mehr Wasser zurück bringt mehr Wasserstoff.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Ein Elektrolysebad mehr in der Bäderhalle, mit eigenen Kathodenplatten.',
'A higher current density: the iron grows faster on the cathode plates.':'Eine höhere Stromdichte: Das Eisen wächst schneller auf den Kathodenplatten.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Ein schnellerer Ernteroboter: Er hebt die fertigen Eisenplatten aus den Bädern und stapelt sie für die Plattenwagen.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'Die Bandgießanlage: Zwei wassergekühlte Stahlbänder laufen mit dem Stahl zwischen sich. Schnellere Bänder gießen mehr Band pro Minute.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'Der Induktionsverteiler schmilzt die Eisenplatten und hält den Stahl vor der Bandgießanlage heiß. Mehr Induktionsleistung schmilzt mehr Platten.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Eine Haspel mehr: Während ein Coil abgenommen wird, wickelt sich schon das nächste. Mehr Haspeln schaffen mehr Band weg.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Die Gerüste in der Linie walzen das Band dünner. Dünne warmgewalzte Coils können kaltgewalzten Stahl ersetzen und bringen einen besseren Preis.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Schnellere Kapseln in der Röhre: Die Ware kommt früher an, und die Käufer zahlen mehr.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Weniger Druck in der Röhre heißt weniger Luftwiderstand: mehr Kapseln pro Stunde bei gleicher Leistung.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Vom Raumhafen starten und landen die Raumfähren öfter: Frachtlander und Rückholschlepper bekommen mehr Kapazität.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Größere Solarfelder auf dem Mond geben den Reaktoren mehr Strom, sie schmelzen und spalten also mehr Regolith.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Mehr und größere Bagger holen Regolith aus der Grube. Nur etwa ein Fünftel des Gesteins wird zu Eisen.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Ein Reaktor mehr für die Regolith-Elektrolyse: Eisen an der Kathode, Sauerstoff an der Anode.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Größere Frachtlander fliegen mehr Raumfahrtstahl vom Mond zum Raumhafen.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Stärkere Schneidlaser an den Drohnen rund um den Asteroiden schneiden mehr Eisen-Nickel heraus.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Die Magnetabscheider holen das Metall aus Gestein und Staub. Mehr Abscheider schaffen mehr.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Die Induktionsöfen schmelzen das Metall zu Nickelstahl. Mehr Leistung schmilzt mehr.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Rückholschlepper bringen das Metall vom Asteroiden nach Hause. Mehr Schlepper tragen mehr.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Kranführer fahren den Schrottkran vom Kranpult und aus der Kabine. Jeder Kranführer bringt dem Kran einen größeren Hub und etwas mehr Tempo.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Leitwartenfahrer steuern den Ofen aus der Leitwarte: Der Schlackentransporter fährt früher und schneller, sodass der Schlackenkübel den Ofen nie anhält.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Gießer fahren den Kokillenkran vom Pult (mit jedem Gießer schneller) und schicken einen Transportwagen mehr mit Blöcken los.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Stranggießer sitzen am Stranggusspult in der Leitwarte und im Magnetkran. Jeder schickt einen Transportwagen mehr mit Knüppeln los.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Walzer fahren das Walzwerk vom Pult. Jeder schickt einen Transportwagen mehr mit Betonstahl los.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Abschreckfahrer fahren die Strecke vom Pult; jeder schickt einen Transportwagen mehr los.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Drahtwalzer fahren die Drahtstraße vom Pult; jeder schickt einen Transportwagen mehr los.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Schweißer fahren die Mattenlinie vom Pult; jeder schickt einen Transportwagen mehr los.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Biegefahrer fahren die Biegerei vom Pult; jeder schickt einen Transportwagen mehr los.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'DRI-Fahrer steuern Elektrolyse, Speicher und Schachtofen vom Pult. Jeder bringt etwas mehr Wasserstoff und DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Zellenfahrer überwachen die Zellen vom Pult: Strom, Temperatur und Anodenwechsel. Jeder bringt etwas mehr Stahl.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Plasmafahrer steuern den Reaktor vom Pult. Jeder bringt etwas mehr Stahl.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Bäderfahrer überwachen Bäder und Roboter vom Pult. Jeder bringt ein paar Platten mehr.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Erzhelfer tragen Erz vom Erzlager zum Skip und Masseln in den Verkauf.',
'Scrap helpers carry scrap from the pile to the charging area.':'Schrotthelfer tragen Schrott vom Haufen zum Chargierplatz.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Ofenhelfer leeren den Schlackenkübel und füllen das Elektrodengestell auf.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Blockhelfer stellen Kokillen auf die Gespannplatte, tragen Kanalsteine, Lunkerpulver und heiße Kokillen und verkaufen die Blöcke.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Knüppelhelfer tragen Knüppel vom Kühlbett zum Wärmofen oder in den Verkauf.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Walzwerkshelfer tragen Betonstahl in die Biegerei oder in den Verkauf.',
'Quench helpers carry Quenched rebar onward or to sale.':'Abschreckhelfer tragen vergüteten Betonstahl weiter oder in den Verkauf.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Drahthelfer tragen Ringe in die Mattenschweißerei oder in den Verkauf.',
'Mesh helpers take the rebar mesh to sale.':'Mattenhelfer bringen die Betonstahlmatten in den Verkauf.',
'Bending helpers take the bent rebar to sale.':'Biegehelfer bringen den gebogenen Betonstahl in den Verkauf.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Übernimmt ein Kran oder ein Band ihre Arbeit, warten sie am Fahrerpult.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'DRI-Fahrer sitzen am Pult in der DRI-Anlage – hier trägt niemand etwas.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Zellenfahrer sitzen am Pult in der Zellenhalle – hier trägt niemand etwas.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Plasmafahrer sitzen am Pult beim Reaktor – hier trägt niemand etwas.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Bäderfahrer sitzen am Pult in der Bäderhalle – die Roboter ernten die Platten.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'Die Leitwarte: Von hier werden Ofen, Pfannenkran und Stranggießanlage gefahren. Tipp auf ein Pult, um es zu übernehmen.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Nachschub für den Roheisenofen: Kokerei und Winderhitzer (beim Reduktionsofen Trafos). Schneller, als der Nachschub kommt, kann der Ofen nicht laufen.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'Das Roheisenwerk: Aus Erz und Koks wird flüssiges Roheisen, das im Torpedowagen zum Stahlwerk fährt. Überschuss wird zu Masseln vergossen.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Der Schrottplatz: Schrott kommt von den Haufen zum Chargierplatz neben dem Ofen.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Versorgungsanlagen für den Stahlofen: Kalk und Dolomit, Sauerstoff und Kohle. Der Ofen schmilzt nie schneller, als die schwächste Anlage liefert.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'Das Stahlwerk: Aus Roheisen und Schrott wird bei etwa 1600 °C flüssiger Stahl. Im Lauf des Spiels wechselt der Ofentyp.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Der Pfannenofen heizt den Stahl in der Pfanne mit Elektroden nach und stellt die Legierung fein ein. Bessere Qualität bringt einen höheren Preis.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Blockguss: Der Stahl steigt von unten in Kokillen, die auf einer Platte stehen. Sind die Blöcke fest, werden die Kokillen abgezogen.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Strangguss: Der Stahl läuft aus der Pfanne durch den Verteiler in wassergekühlte Kupferkokillen und wird als endloser Strang herausgezogen, der zu Knüppeln geschnitten wird.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Verkauf: Der Lkw kauft alles, was du bringst. Das Geld von den Helfern stapelt sich daneben. Sobald Eisenbahn oder Kai gebaut ist, fährt der Lkw seine Ladung dorthin, und du bekommst den Zug- oder Schiffspreis.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Wärmofen: Kalte Knüppel werden auf etwa 1200 °C erwärmt, damit man sie walzen kann.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Das Walzwerk: Der glühende Knüppel läuft durch viele Walzgerüste und wird zu dünnen Bewehrungsstäben.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Abschreckstrecke: Kaltes Wasser gibt eine harte Randschicht und einen zähen Kern – fester B500-Betonstahl ohne teure Legierungen.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'Die Drahtstraße: Fertigblock, Windungsleger und Kühlband machen Ringe aus dünnem Draht.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Die Mattenschweißerei macht aus Walzdraht geschweißte Betonstahlmatten.',
'Sale 2: a second truck for the products at the far end of the line.':'Verkauf 2: ein zweiter Lkw für die Produkte am hinteren Ende der Linie.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Biegerei: Betonstahl wird für jedes Bauprojekt nach Zeichnung geschnitten und gebogen – der höchste Wert pro Tonne.',
'Shipping: train and ship pay more per tonne than the truck.':'Versand: Zug und Schiff zahlen mehr pro Tonne als der Lkw.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Reserveplatz: Hierher kommt eine alte Anlage, wenn eine neue gebaut wird. Stillgelegt steht sie dunkel da und kostet etwas Unterhalt, bis du sie abreißt.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'Wasserstoff-DRI: Elektrolyseure erzeugen Wasserstoff, ein Speicher gleicht aus, und der Schachtofen reduziert Eisenerzpellets zu Eisenschwamm (DRI). Aus dem Kamin kommt Wasserdampf statt CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Elektrischer Einschmelzer: ein langer, rechteckiger Ofen mit sechs Elektroden in einer Reihe. DRI schmilzt zu grünem Roheisen, das im Torpedowagen zum LD-Konverter fährt; die Schlacke läuft am anderen Ende ab.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Endloslinie: Der Strang läuft direkt von der Stranggießanlage durch Heizung, Gerüste und Abschreckung, bis fertige Bunde Betonstahl daliegen.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Gießtechnik: Stromversorgung und Rechner für Verteilerheizung, Schlackenwächter, Rühren, Schnellstrang und Prüfung. Hier werden Überhitzung und Knüppelqualität gesteuert.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Nebenprodukte: Was früher Abfall war, bringt jetzt Geld – aus Schlacke wird Zement, aus Abwärme Fernwärme, und CO₂ wird abgeschieden.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Roboterzellen: Biege- und Schweißroboter bauen Bewehrungskörbe aus dem Betonstahl der Endloslinie. Fahrerlose Wagen bringen sie raus.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Schmelzflusselektrolyse: In einem flüssigen Oxidbad gelöstes Erz wird mit Gleichstrom in flüssigen Stahl und Sauerstoff gespalten. Keine Kohle, kein Wasserstoff – nur Strom.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Wasserstoffplasma: Feinerz wird in einen Lichtbogen aus Wasserstoffplasma geblasen. Reduzieren und Schmelzen laufen im selben Gefäß ab; heraus kommen flüssiger Stahl und Wasserdampf.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Eisenelektrolyse bei niedriger Temperatur: Eisenerz wird in einer etwa 110 °C heißen Lauge gelöst, und Strom scheidet reines Eisen als Platten an den Kathoden ab. Die Platten schmilzt der Induktionsofen ein.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Bandguss: Eisenplatten aus der Bäderhalle werden geschmolzen und zwischen zwei gekühlten Stahlbändern zu dünnem Band vergossen, dann gewalzt und aufgewickelt – vom flüssigen Stahl zum Coil in Minuten.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Der Raumhafen: Wiederverwendbare Raumfähren starten mit Vorräten und landen mit Raumfahrtstahl vom Mond und Nickelstahl vom Asteroiden.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Mondbetrieb: Von hier wird die Mondbasis gefahren und ausgebaut. Das Hologramm zeigt die Basis live.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Asteroidenbetrieb: Von hier wird die Asteroidenraffinerie gefahren und ausgebaut. Das Hologramm zeigt den Asteroiden und die Schneiddrohnen.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Das Maglev-Terminal: Hier wird Ware in Kapseln geladen, die auf Magneten durch eine Unterdruckröhre schweben.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Alter Stahl zum Einschmelzen. Elektroöfen machen fast nur aus Schrott neuen Stahl.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Eisenerz: Eisenoxid, das im Hochofen mit Koks reduziert werden muss, damit Eisen daraus wird.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Masseln: Roheisen, von der Masselgießmaschine zu kleinen Barren vergossen. Sie werden verkauft, wenn das Stahlwerk das Eisen nicht braucht.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Schlacke: Kalk und Oxide, die auf dem Stahl schwimmen. Sie wird in den Schlackenkübel gekippt und gebrochen als Schotter verkauft.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Graphitelektroden leiten den Strom in den Lichtbogenofen und brennen langsam ab.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Kokillen: dicke Formen aus Gusseisen, in denen der Stahl erstarrt.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Heiße Kokillen, frisch vom Block gezogen. Sie müssen im Kokillenlager abkühlen, bevor sie wieder benutzt werden können.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Kanalsteine: feuerfeste Rohre, die den Stahl vom Eingusstrichter unter der Platte hindurch in die Kokillen leiten.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Lunkerpulver: isolierendes Pulver, das den Blockkopf länger flüssig hält, sodass der Lunker im Kopf landet, der abgeschnitten wird.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Block: in einer Kokille erstarrter Stahl. Sobald die Stranggießanlage steht, werden Blöcke zu kleinen Spezialstahl-Chargen mit höherem Preis.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Knüppel: eine vierkantige Stahlstange aus der Stranggießanlage – das Vormaterial für das Walzwerk.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Betonstahl: gerippte Stäbe, die dem Beton seine Zugfestigkeit geben.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Vergüteter Betonstahl: harte Randschicht und zäher Kern – fest und schweißbar.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Walzdraht: dünner Draht in großen Ringen, für Matten, Nägel und Drahtwaren.',
'Rebar mesh: welded grids for concrete floors and walls.':'Betonstahlmatten: geschweißte Gitter für Böden und Wände aus Beton.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Gebogener Betonstahl: nach Zeichnung geschnitten und gebogen, fertig zum Einlegen in die Schalung.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Betonstahl direkt aus der Endloslinie – in der Linie abgeschreckt, geschnitten und gebündelt. Ohne Wärmofen fällt weniger CO₂ an.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Geschweißte Bewehrungskörbe, die direkt auf die Baustelle gehen – pro Tonne am wertvollsten.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Der Bessemer-Konverter (erfunden 1856) bläst Luft durch flüssiges Roheisen. Kohlenstoff und Silizium verbrennen und liefern die ganze Hitze – ohne Brennstoff. Hier: Roheisen und etwas Kühlschrott kommen rein, er bläst, dann kippt er zum Abstich.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Der SM-Ofen (Siemens-Martin, 1860er-Jahre) wird mit vorgewärmtem Gas und vorgewärmter Luft beheizt und kann viel Schrott schmelzen; eine Schmelze dauert Stunden. Hier: Schrott und Roheisen in Mulden, und er braucht Kalk.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'Der LD-Konverter (1952) bläst reinen Sauerstoff von oben durch eine Lanze. Etwa 40 Minuten pro Schmelze, 75–85 % Roheisen, der Rest Schrott. Braucht Kalk und Sauerstoff.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Der Lichtbogenofen schmilzt Schrott mit Lichtbögen von drei Graphitelektroden – ganz ohne Roheisen. Hier: Schrottkorb, Strom, Kalk und Sauerstoff.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'Der UHP-Lichtbogenofen (Ultra High Power) hat wassergekühlte Paneele, einen großen Trafo, Sauerstofflanzen und Kohleeinblasung für Schaumschlacke. Weniger als eine Stunde von Abstich zu Abstich.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Chargierband: Schrott läuft ohne Pause durch einen Vorwärmtunnel direkt in ein flüssiges Bad. Etwa 45 % des Stahls bleiben als Sumpf im Ofen, der Schrott schmilzt also, indem er in flüssigen Stahl eintaucht. Der Deckel bleibt zu, der Lichtbogen steckt in Schaumschlacke, und der Sumpf hält den Ofen ruhig, mit wenig Flicker im Netz. Abgestochen wird durch den Boden (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'Wasserstoff-DRI (um 2030): derselbe Lichtbogenofen mit Chargierband, jetzt auch mit heißem DRI, das mit Wasserstoff hergestellt wird. Mehr DRI bedeutet reineren Stahl und weniger CO₂, braucht aber mehr Strom und Kalk.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Einschmelzer (um 2035): DRI wird in einem Elektroofen zu grünem Roheisen geschmolzen, und der alte LD-Konverter läuft wieder an, um es mit etwas Schrott zu Stahl zu blasen – wie zu LD-Zeiten, nur ohne Koks.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Schmelzflusselektrolyse (um 2040): Die Zellenhalle macht flüssigen Stahl aus Erz und Strom. Transportwagen bringen ihn hierher, ein Induktions-Warmhalteofen sammelt ihn zu einer Schmelze und sticht sie in die Gießpfannen ab.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Wasserstoffplasma (um 2045): Der Plasmareaktor macht aus Feinerz in einem Schritt flüssigen Stahl. Der Warmhalteofen nimmt ihn auf und sticht ihn in die Gießpfannen ab.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Eisenelektrolyse (um 2050): Eisenplatten aus der Bäderhalle werden im Induktionsofen geschmolzen und in die Gießpfannen abgestochen. Kein Lichtbogen, keine Kohle – nur Strom und reines Eisen.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Bandguss (um 2060): Der Induktionsofen schmilzt weiter Platten für die Gießpfannen, aber eine neue Linie unterhalb des Werks vergießt Platten zwischen zwei gekühlten Stahlbändern direkt zu dünnem Band und walzt es in Minuten zum Coil.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Maglev-Fracht (um 2070): Magnetisch schwebende Frachtkapseln in einer Unterdruckröhre tragen den ganzen Export – zu einem besseren Preis als mit dem Schiff.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Mondbasis (um 2085): Auf dem Mond wird Regolith geschmolzen und mit Strom in Eisen und Sauerstoff gespalten. Aus dem Eisen wird Raumfahrtstahl, den Frachtlander herunterfliegen.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Asteroidenraffinerie (um 2100): Laser zerschneiden einen Asteroiden aus Eisen und Nickel, Magnete trennen das Metall ab, Induktion schmilzt es – alles mit Sonnenstrom.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'Der Hochofen: Oben kommen Erz, Koks und Kalkstein rein, unten wird Heißwind eingeblasen. Der Koks verbrennt und reduziert das Erz zu flüssigem Roheisen mit etwa 4 % Kohlenstoff.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Elektrischer Reduktionsofen: Drei Söderberg-Elektroden liefern die Hitze, Koks ist nur noch Reduktionsmittel. Keine Winderhitzer – mehr Leistung (MVA) bringt mehr Eisen.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Schrottmulde: Schrott für den Konverter. Bessemer nimmt nur etwas Kühlschrott; beim LD ist es etwa ein Fünftel.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Chargiermulden: Schrott wird in Mulden geladen, die die Chargiermaschine durch die Ofentüren auskippt.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Schrottkorb: Der Kran hebt den Korb über den Ofen, der Deckel schwenkt zur Seite, und der Schrott fällt hinein.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Eine Schurre auf die Chargierstrecke: Schrott, den du hierher trägst, landet auf dem Chargierband. Der Chargierkran macht das auch von selbst.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'Das Chargieren ruht: Der Stahl kommt schon flüssig aus der neuen Anlage, hier wird also kein Schrott chargiert.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'Das Chargieren ruht: Der Induktionsofen bekommt seine Eisenplatten per Plattenwagen, hier wird also kein Schrott chargiert.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Stell dich hierher, wenn der Ofen bereit ist, und der Stahl läuft in die Pfanne.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Der Skip zieht das Erz über den Schrägaufzug hoch zur Gicht des Hochofens. Leg das Erz hier ab.',
'Sale at the ore train':'Verkauf am Erzzug',
'Pig iron is sold here.':'Hier werden Masseln verkauft.',
'Electrode rack':'Elektrodengestell',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Der Lichtbogenofen verbraucht Elektroden. Ist das Gestell leer, wird der Lichtbogen schwach, und der Ofen schmilzt langsamer.',
'Bottom plate':'Gespannplatte',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Stell hier Kokillen auf, dazu Kanalsteine und Lunkerpulver. Der Stahl steigt von unten in die Kokillen.',
'Mould store':'Kokillenlager',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Kalte Kokillen kommen von hier auf die Gespannplatte. Heiße kommen hierher zurück und kühlen ab.',
'Slag yard':'Schlackenplatz',
'Empty the slag pot here. The slag is sold as aggregate.':'Leere hier den Schlackenkübel aus. Die Schlacke wird als Schotter verkauft.',
'Buys every product at the sales-contract price.':'Kauft jedes Produkt zum Preis aus dem Kaufvertrag.',
'Truck 2':'Lkw 2',
'The ship at the quay pays the best price, for export.':'Das Schiff am Kai zahlt den besten Preis: Export.',
'Feed: billets':'Einlauf: Knüppel',
'Drop billets here and they go into the reheating furnace.':'Leg Knüppel hier ab, und sie kommen in den Wärmofen.',
'Feed: coils':'Einlauf: Ringe',
'Drop wire-rod coils here and they are welded into mesh.':'Leg Walzdrahtringe hier ab, und sie werden zu Matten verschweißt.',
'Feed: bars':'Einlauf: Stäbe',
'Drop rebar here and it is cut and bent.':'Leg Betonstahl hier ab, und er wird geschnitten und gebogen.',
'Scrap pile':'Schrotthaufen',
'Refilled by scrap deliveries. Pick up scrap here.':'Wird von Schrottlieferungen aufgefüllt. Hier holst du Schrott.',
'The ore train tips ore here. Take ore to the skip.':'Hier kippt der Erzzug Erz ab. Trag es zum Skip.',
'Electrode store':'Elektrodenlager',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Neue Graphitelektroden. Trag sie zum Elektrodengestell am Ofen.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Fertige Kanalsteine. Trag sie zur Gespannplatte.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Säcke mit Lunkerpulver. Trag sie zur Gespannplatte.',
'Hot moulds':'Heiße Kokillen',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Kokillen, frisch vom Block gezogen. Trag sie zum Abkühlen ins Kokillenlager.',
'Slag pot':'Schlackenkübel',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Füllt sich mit Schlacke, während der Ofen schmilzt. Ist er voll, steht der Ofen!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Schalter: Das Roheisen geht ins Stahlwerk oder wird zu Masseln für den Verkauf. Stell dich drauf, um umzuschalten.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Schalter: Auto, nur Blockguss oder nur Strangguss. Stell dich drauf, um umzuschalten.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Walzprogramm: Betonstahl, Walzdraht oder beides. Stell dich drauf, um umzuschalten.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Schalter: DRI-Anteil im Einsatz – 30, 50 oder 70 %. Mehr DRI bedeutet reineren Stahl und weniger CO₂, braucht aber mehr Strom und Kalk. Stell dich drauf, um umzuschalten.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Schalter: DR-Pellets (rein) oder billigere Hochofenpellets. Der Einschmelzer verträgt mehr Gangart als der Lichtbogenofen: Hochofenpellets heißt mehr Pellets pro Vertrag, aber auch mehr Schlacke und Strom. Stell dich drauf, um umzuschalten.',
'Transport car':'Transportwagen',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Ein fahrerloser Transportwagen bringt fertige Ware vom Stapel zum Käufer oder zur nächsten Station. Das Geld ist sofort da.',
'Furnace desk':'Ofenpult',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Von hier wird der Ofen gefahren. Tipp auf das Pult (oder auf STEUERN), um zu übernehmen: +10 % Leistung, und er sticht ab, sobald der Stahl bereit ist. Geh weg, und die Automatik übernimmt wieder.',
'Caster desk':'Stranggusspult',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'Von hier wird die Stranggießanlage gefahren. Übernimm sie: +15 % Gießtempo, solange du hier sitzt.',
'Ladle-crane desk':'Pfannenkranpult',
'The ladle crane is watched from here. It runs by itself.':'Von hier wird der Pfannenkran überwacht. Er fährt von selbst.',
'Crane pulpit':'Kranpult',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Hier und in der Kabine sitzen die Kranführer. Der Schrottkran fährt von selbst.',
'The magnet crane is watched from here. It runs by itself.':'Von hier wird der Magnetkran überwacht. Er fährt von selbst.',
'Operator desk':'Fahrerpult',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Von hier wird die Station gefahren. Niemand trägt mehr – Krane, Bänder und Transportwagen bewegen alles.',
'Control room':'Leitwarte',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Von hier werden Ofen, Pfannenkran und Stranggießanlage gefahren. An den Pulten sitzen die Fahrer; du kannst ein Pult selbst übernehmen.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'Stillgelegt: kalt, ohne Rauch und Licht. Kostet jede Minute etwas Unterhalt. Reiß die Anlage ab, dann wird der Platz frei und du bekommst etwas Schrott zurück.',
'It can be restarted when a later furnace needs it.':'Du kannst sie wieder anfahren, wenn ein späterer Ofen sie braucht.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Bezahl den Abriss der alten Anlage: Der Platz wird frei, der Unterhalt entfällt, und etwas Schrott geht zurück auf den Schrottplatz.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Eine stillgelegte Anlage kannst du wieder anfahren, wenn ein späterer Ofen sie braucht. Der LD-Konverter mit seinen Torpedowagen kommt mit dem Einschmelzer zurück.',
'Torpedo car':'Torpedowagen',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Ein isolierter Schienenwagen, der etwa 1450 °C heißes Roheisen vom Hochofen zum Stahlwerk bringt.',
'Ladle':'Pfanne',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Ein Stahlmantel mit feuerfester Ausmauerung. Sie nimmt den Stahl aus dem Ofen auf, und der Kran bringt sie zum Pfannenofen und zum Gießen.',
'Ladle car':'Pfannenwagen',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Der Pfannenwagen rollt die Pfanne auf Schienen vom Abstich unter dem Ofen zum Pfannenofen, wo der Stahl gleich auf dem Wagen behandelt wird. Der Pfannenkran hebt die fertige Pfanne weiter zum Gießen und stellt die leere auf den Pfannenstand. Dort holt der Wagen sie ab und bringt sie zurück zum Abstich.',
'Hot-metal ladle':'Roheisenpfanne',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Der Torpedowagen gießt sein Eisen in diese Pfanne, und die chargiert es dann in den Ofen.',
'Pig casting machine':'Masselgießmaschine',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Eine Kette aus kleinen Formen. Roheisen, das nicht ins Stahlwerk geht, wird hier zu Masseln.',
'Ore train':'Erzzug',
'The ore train tips iron ore into the ore yard.':'Der Erzzug kippt Eisenerz ins Erzlager.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Hier warten Helfer, deren Arbeit ein Kran oder ein Band macht. Wenn sie gebraucht werden, tragen sie wieder.',
'Tapper’s desk':'Schmelzerpult',
'The tapper sits here and taps the furnace for you when it is ready.':'Hier sitzt der Schmelzer und sticht den Ofen für dich ab, sobald er bereit ist.',
'Stand on the pad to pay; the money goes in bit by bit.':'Stell dich auf das Feld, um zu bezahlen; das Geld fließt nach und nach hinein.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Fang ein neues Stahlwerk von null an und sammle Know-how, das alle Einnahmen dauerhaft erhöht.',
'Plot':'Bauplatz',
'{0} will be built here.':'Hier entsteht: {0}.',
'Helper':'Helfer',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Ein isolierter Schienenwagen, der grünes Roheisen vom Einschmelzer zum LD-Konverter bringt.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'Der LD-Konverter wurde abgerissen. Der Einschmelzer braucht aber einen Konverter – hier im Stahlwerk wird ein neuer gebaut.',
'Transfer car':'Transportwagen',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Ein selbstfahrender Wagen mit isolierter Pfanne. Er holt flüssigen Stahl an der Anlage und gießt ihn im Stahlwerk in den Warmhalteofen.',
'Plate wagon':'Plattenwagen',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Ein flacher Wagen mit Stapeln von Eisenplatten aus der Bäderhalle. Im Stahlwerk werden die Platten in den Plattenbunker des Induktionsofens gekippt.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Der Plasmareaktor braucht Wasserstoff: Elektrolyseure und H₂-Speicher der alten DRI-Anlage laufen wieder an. Der Schachtofen bleibt kalt.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'Die DRI-Anlage wurde abgerissen. Der Plasmareaktor braucht Wasserstoff – Elektrolyseure und Speicher werden hier neu gebaut.',
'Cell desk':'Zellenpult',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'Von hier wird die Zellenhalle gefahren. Tipp auf das Pult, um zu übernehmen: +10 % Strom in den Zellen. Verlass das Pult, und die Automatik übernimmt wieder.',
'Plasma desk':'Plasmapult',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Von hier wird der Plasmareaktor gefahren. Tipp auf das Pult, um zu übernehmen: +10 % Leistung. Verlass das Pult, und die Automatik übernimmt wieder.',
'Tank desk':'Bäderpult',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'Von hier wird die Bäderhalle gefahren. Tipp auf das Pult, um zu übernehmen: +10 % Strom in den Bädern. Verlass das Pult, und die Automatik übernimmt wieder.',
'Ladle turret':'Pfannenturm',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Ein Drehturm mit zwei Armen. Der Kran setzt die volle Pfanne hinten auf den freien Arm. Ist die Pfanne über dem Verteiler leer, dreht sich der Turm um 180°, und die nächste gießt ohne Pause weiter. Die leere wird hinten abgehoben.',
'Ladle shroud':'Schattenrohr',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Ein Keramikrohr vom Schieber der Pfanne hinunter in den Verteiler. Es schützt den Stahl vor der Luft, damit er keinen Sauerstoff und Stickstoff aufnimmt.',
'Tundish':'Verteiler',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Eine feuerfest ausgekleidete Wanne mit Deckel, auf einem Wagen. Sie verteilt den Stahl gleichmäßig auf alle Stränge und hält den Stand ruhig, damit Schlacke und Einschlüsse aufsteigen. Beim Pfannenwechsel läuft das Gießen damit weiter.',
'Moulds':'Kokillen',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Wassergekühlte Kupferrohre, eins pro Strang. Am Kupfer erstarrt der Stahl zu einer Schale, und die Kokille schwingt auf und ab, damit die Schale nicht kleben bleibt.',
'Spray chamber':'Kühlkammer',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Wasserdüsen besprühen den Strang unter der Kokille, bis er ganz durcherstarrt ist. Aus der Kammer steigt Dampf auf.',
'Withdrawal and straightening':'Ausziehen und Richten',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Angetriebene Rollenpaare ziehen den Strang im Gießtempo aus der Kokille und richten ihn vom Bogen zur geraden Stange. Das Tempo folgt dem Stahlnachschub: Kommt die nächste Pfanne zu spät, werden die Stränge langsamer (notfalls werden einige geschlossen), damit der Verteiler beim Pfannenwechsel nie leerläuft.',
'Cutting':'Schneiden',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'Der laufende Strang wird auf Knüppellänge geschnitten. Eine hydraulische Schere hackt ihn ab; ein Schneidbrenner fährt mit dem Strang mit und trennt ihn mit weniger Stahlverlust durch.',
'Cooling bed':'Kühlbett',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Gezahnte Balken tragen die Knüppel Schritt für Schritt über das Bett, während sie von rotglühend zu grau abkühlen. Von hier geht es zum Wärmofen oder in den Verkauf.',
'Charging section':'Chargierstrecke',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'Der offene Teil des Chargierbands, entlang des Schrottplatzes. Der Magnetkran legt den Schrott gleichmäßig über die ganze Länge, und die Schicht kriecht weiter zum Tunnel.',
'Oscillating conveyor':'Schwingförderer',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Kein Gurt auf Rollen, sondern eine lange Stahlrinne, die ein Antrieb rüttelt: langsam vor, schnell zurück. Mit jedem Hub rutscht der Schrott ein Stück weiter. Das Tempo richtet sich danach, wie schnell der Ofen schmilzt.',
'Dynamic seal':'Dynamische Dichtung',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'Am Tunneleingang halten ein Gebläse und schwere Kettenvorhänge Falschluft draußen, damit sich das Abgas nicht mit kalter Luft vermischt.',
'Preheating tunnel':'Vorwärmtunnel',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Das Abgas aus dem Ofen (etwa 1200 °C) strömt dem Schrott entgegen durch den Tunnel zurück. Der Schrott wird heiß – dunkelrot am Ofenende – und braucht weniger Strom zum Schmelzen. Ein schnelleres Band heißt weniger Zeit im Tunnel.',
'Post-combustion':'Nachverbrennung',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Sechs Injektoren blasen Luft in den Tunnel. Das CO im Abgas verbrennt zu CO₂ und gibt dem Schrott zusätzliche Wärme. Die Luftmenge richtet sich nach dem Sauerstoff im Gas am Tunnelausgang.',
'Off-gas duct':'Abgaskanal',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Das Abgas verlässt den Tunnel am Chargierende – nicht durch den Ofendeckel – und steigt durch einen wassergekühlten Kanal in eine Absetzkammer, wo Funken und grober Staub herausfallen.',
'Bag filter and stack':'Schlauchfilter und Kamin',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Ein Schlauchfilter reinigt das Gas: Der Staub bleibt an Gewebeschläuchen hängen, die mit Druckluftstößen gereinigt werden. Ein Saugzuggebläse zieht das Gas durch die ganze Anlage und aus dem Kamin.',
'Connecting car':'Übergabewagen',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'Der letzte, ausfahrbare Teil des Bands, auf einem eigenen Wagen. Er fährt durch eine Öffnung im Ofengefäß, und der Schrott fällt direkt ins flüssige Bad. Seine Spitze wird am härtesten beansprucht.',
'Slag door':'Schlackentür',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'Die Schaumschlacke läuft ständig über die Schwelle der Schlackentür hinunter in die Schlackengrube. Sauerstoff und Kohlenstoff halten sie am Schäumen, damit der Lichtbogen bedeckt bleibt.',
'Slag pit':'Schlackengrube',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Hier läuft die Schlacke hinein und erstarrt. Ein Radlader räumt die Grube, und die Schlacke wird als Schotter verkauft. Eine volle Grube hält den Ofen an!',
'Temperature robot':'Temperaturroboter',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Der Roboter nimmt eine Sonde mit Papphülse aus dem Magazin, taucht die Lanze durch die Schlackentür ein paar Sekunden ins Bad, liest die Temperatur ab und wirft die verbrannte Sonde in einen Behälter.',
'Charging crane':'Chargierkran',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Ein Brückenkran mit großem Hubmagnet. Er holt Schrott vom Platz und verteilt ihn gleichmäßig auf der Chargierstrecke – niemand muss Schrott tragen.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Ein Brückenkran mit Hubmagnet, der selbstständig Schrott holt.',
'A grab crane that moves ore to the skip by itself.':'Ein Greiferkran, der das Erz selbstständig zum Skip bringt.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'Der Pfannenkran hebt volle Pfannen vom Abstich zum Pfannenofen und zum Gießen, und leere zurück.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Ein Magnetkran, der Knüppel vom Kühlbett zum Wärmofen hebt.',
'Electrolyser hall':'Elektrolysehalle',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Reihen von Elektrolyseur-Stacks spalten Wasser mit Strom in Wasserstoff und Sauerstoff. Der Wasserstoff geht in den Speicher.',
'Hydrogen store':'Wasserstoffspeicher',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Drucktanks für Wasserstoff. Braucht der Schachtofen weniger, nimmt der Speicher den Überschuss auf; braucht er mehr, gibt er ihn wieder ab.',
'Rock cavern':'Felskaverne',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Eine ausgekleidete Höhle unter der Erde: ein viel größerer Wasserstoffspeicher als die Tanks, mit mehr Durchfluss zum Schachtofen.',
'Shaft furnace (DRI)':'Schachtofen (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Pellets kommen oben rein und sinken nach unten. Heißer Wasserstoff wird weiter unten eingeblasen und nimmt dem Erz den Sauerstoff. Heraus kommt Eisenschwamm (DRI) – und Wasserdampf statt CO₂.',
'Steam stack':'Dampfkamin',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Das Gichtgas wird gewaschen und gekühlt; das Wasser kondensiert, und aus dem Kamin kommt nur Wasserdampf. Unverbrauchter Wasserstoff geht zurück in den Ofen.',
'Hot DRI bin':'Heißer DRI-Bunker',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Ein Bunker für heißes DRI direkt aus dem Schachtofen. Von hier geht es zum Lichtbogenofen oder zum Einschmelzer.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Eisenerzpellets kommen mit dem Zug und werden hier abgekippt. Ein Band bringt sie hinauf zum Kopf des Schachtofens.',
'DRI gallery':'DRI-Galerie',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Ein geschlossenes, isoliertes Galerieband bringt heißes DRI vom Schachtofen zum Chargierband. Dort kommt es unter den Schrott, bis zu dem Anteil, den du gewählt hast.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Ein langer, rechteckiger Ofen mit sechs Söderberg-Elektroden in einer Reihe. DRI fällt aus den Bunkern darüber und schmilzt in der Schlacke; das Roheisen wird am Ostende abgestochen.',
'DRI bins':'DRI-Bunker',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Drei Bunker über dem Ofen verteilen das DRI gleichmäßig über die ganze Ofenlänge.',
'Slag tapping':'Schlackenabstich',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'Die Schlacke läuft am Westende ständig ab. Sie wird granuliert und ans Zementwerk verkauft.',
'Hot-metal tapping':'Roheisenabstich',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'Grünes Roheisen wird in den Torpedowagen abgestochen. Die Torpedowagen bringen es zum LD-Konverter.',
'Grinding robot':'Schleifroboter',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Der Roboter schleift Risse und Schlackenflecken von den Knüppeln, die der Prüfbogen mit einem roten Ring markiert hat. Etwas Stahl geht verloren, aber der Knüppel verkauft sich zum vollen Preis.',
'Tundish superheat':'Überhitzung im Verteiler',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'Wie viele Grad der Stahl im Verteiler über seiner Erstarrungstemperatur liegt. Das Fenster ist 20–40 °C: Ist es kälter, setzen sich die Ausgüsse zu, ist es heißer, muss der Strang langsamer gießen. Die Verteilerheizung hält den Wert ruhig.',
'Loop':'Schlinge',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'Der Strang wölbt sich auf, wenn er schneller kommt, als die Gerüste ihn abnehmen. Die Schlinge fängt den Strang auch beim Walzenwechsel auf.',
'Induction heater':'Induktionsheizung',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Kupferspulen wärmen den Strang mit Strom gleichmäßig auf Walztemperatur – statt eines gasbeheizten Wärmofens.',
'Roll stands':'Walzgerüste',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Acht Gerüste, abwechselnd waagerecht und senkrecht, jedes mit eigenem Motor. Mit jedem Stich wird der Stab dünner.',
'Inline quench':'Abschreckung in der Linie',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Starke Wasserkühlung gibt eine harte Randschicht und einen zähen Kern – fester Betonstahl ohne teure Legierungen.',
'Laser and shear':'Laser und Schere',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Ein Laser misst das Maß, und eine fliegende Schere schneidet den Stab im Lauf auf Länge.',
'Bundler':'Bündler',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Die Stäbe werden gesammelt und zu Bunden gebunden. Mit dem Produktpass bekommt jedes Bund einen QR-Code.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Trafos und ein Gleichrichter machen aus Wechselstrom den starken Gleichstrom, den die Zellen brauchen. Stromschienen führen ihn durch die ganze Halle.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Zellen in einer Reihe: In jeder ist Erz in einem etwa 1600 °C heißen Oxidbad gelöst. Gleichstrom trennt flüssigen Stahl am Boden und Sauerstoff an der Anode.',
'Tapping launder':'Abstichrinne',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Die Zellen werden von unten in eine beheizte Rinne abgestochen, die den Stahl zum Transportwagen leitet.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Ein Portal fährt die Halle entlang und wechselt verschlissene Anoden automatisch. Solange die Anode gewechselt wird, steht die Zelle still.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'Der Sauerstoff von den Anoden wird gesammelt, verdichtet und per Rohrleitung verkauft – ein Nebenprodukt, das Geld bringt.',
'Ore-fines silo':'Feinerzsilo',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Fein gemahlenes Eisenerz. Es wird mit Druckluft in den Reaktor geblasen.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Feinerz fällt durch einen Lichtbogen aus Wasserstoffplasma, den Hohlelektrode und Brenner erzeugen. Der Wasserstoff nimmt den Sauerstoff mit; flüssiger Stahl sammelt sich am Boden.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'Das Abgas ist Wasserdampf. Der Kondensator macht wieder Wasser daraus, und das fließt durch Rohre zurück zu den Elektrolyseuren – ein Kreislauf.',
'H₂ and water':'H₂ und Wasser',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'Wasserstoff aus dem Speicher der alten DRI-Anlage fließt hinunter zum Reaktor; Wasser aus dem Kondensator fließt wieder hinauf zu den Elektrolyseuren.',
'Dissolution tank':'Lösetank',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'Fein gemahlenes Eisenerz wird in heißer, starker Lauge gelöst. Die angereicherte Lauge wird in die Elektrolysebäder gepumpt.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Reihen von Elektrolysebädern. Strom scheidet reines Eisen als Platten an den Kathoden ab – ganz ähnlich wie in einer Zinkhütte.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Ein Portalroboter hebt fertige Eisenplatten aus den Bädern und setzt sie auf den Stapler.',
'Plate stacker':'Plattenstapler',
'The iron plates are stacked here until the plate wagons take them.':'Hier werden die Eisenplatten gestapelt, bis die Plattenwagen sie holen.',
'Transfer line':'Transportstrecke',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Zwei Gleise: voll hin auf dem einen, leer zurück auf dem anderen. Die Strecke führt an den Anlagen vorbei und weiter über die alten Torpedogleise zum Stahlwerk.',
'Furnace inlet':'Ofeneinlauf',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Der Transportwagen gießt den Stahl über eine Rinne in den Warmhalteofen (oder kippt die Platten auf eine Zuführung in den Induktionsofen).',
'Plate magazine':'Plattenmagazin',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Ein Roboter legt die Eisenplatten aus der Bäderhalle in den Induktionsverteiler.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Die Platten werden per Induktion geschmolzen und vor dem Gießen heiß gehalten – ohne Flamme, ohne Lichtbogen.',
'Belt caster':'Bandgießanlage',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'Der Stahl erstarrt zwischen zwei wassergekühlten Stahlbändern, die mit ihm mitlaufen. Die Maschine ist viel kleiner als eine Stranggießanlage und gießt viel schneller.',
'In-line stands':'Gerüste in der Linie',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'Das Band läuft noch heiß direkt in die Gerüste – kein Wärmofen, kein Schneiden.',
'Laminar cooling':'Laminarkühlung',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Wasservorhänge kühlen das Band kontrolliert ab, damit der Stahl vor dem Aufwickeln das richtige Gefüge bekommt.',
'Down-coilers':'Haspeln',
'The strip is wound into 25 t coils that go straight to export.':'Das Band wird zu 25-t-Coils aufgewickelt, die direkt in den Export gehen.',
'Coil track':'Coilstrecke',
'Driverless cars take the coils along the edge of the works to the harbour.':'Fahrerlose Wagen bringen die Coils am Rand des Werks entlang zum Hafen.',
'Maglev tube':'Maglev-Röhre',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Die Kapseln schweben auf Magneten in einer Unterdruckröhre. Coils und Weltraumfracht fahren damit zum Terminal.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Alles, was das Werk verkauft, wird in Kapseln geladen und durch die Röhre übers Meer geschickt.',
'Launch pad':'Startrampe',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Wiederverwendbare Raumfähren starten mit Vorräten und landen wieder mit Fracht aus dem All.',
'Hologram: the Moon base':'Hologramm: die Mondbasis',
'The base shown live: the reactors that run light up.':'Die Basis live: Reaktoren, die laufen, leuchten auf.',
'Hologram: the asteroid':'Hologramm: der Asteroid',
'The asteroid and the cutter drones shown live.':'Der Asteroid und die Schneiddrohnen live.',
'Earth':'Erde',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'Die Erde geht über dem Mondhorizont auf. Von dort kommen die Vorräte, und dorthin geht der Stahl.',
'The Moon':'Der Mond',
'The Moon base will stand here. Build it from the lunar operations room.':'Hier wird die Mondbasis stehen. Bau sie von der Mond-Leitwarte aus.',
'The Moon base':'Die Mondbasis',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Bagger bringen Regolith, die Glaskuppeln schmelzen und spalten ihn mit Strom: Eisen und Silizium an der Kathode, Sauerstoff an der Anode. Den Strom liefern Solarfelder.',
'The iron-nickel asteroid':'Der Eisen-Nickel-Asteroid',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Ein Asteroid aus fast reinem Metall. Drohnen zerlegen ihn mit Lasern.',
'The asteroid refinery':'Die Asteroidenraffinerie',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'Der Magnetring trennt das Metall vom Gestein, das Induktionsmodul schmilzt es. Solarflügel – und am Ende ein Spiegelfeld – liefern den Strom.',
'Space':'Weltraum',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Raumfähren, Lander und Schlepper pendeln zwischen Raumhafen, Mond und Asteroid.',
// ---- the same English words, other German ones ----
'@Strang@Caster':'Strangguss',
'@Armeringsstål@Rebar':'Betonstahl',
'@Armering@Rebar':'Betonstahl',
'@TRYKK@TAP':'TIPPEN',
'@Støper@Casting':'Gießt',
'@fase§Holdeovn@Holding furnace':'Warmhalten',
'@fase§Plasmareaktor@Plasma reactor':'Plasma',
'@fase§Karhall@Tank house':'Bäderhalle',
'@kart§Stranggjuting@Caster':'Strangguss',
'@Selges@Sold':'Verkauf',
'@fase§Endeløs valsing@Endless rolling':'Endloswalzen',
'@fase§Solspeil@Solar mirrors':'Spiegel',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Hier war noch nie jemand.',
'Everything on the planets works 10 % faster':'Alles auf den Planeten läuft 10 % schneller',
'Planets +10 %':'Planeten +10 %',
'A quarter of the order is loaded · +10 {0} in the hold':'Ein Viertel vom Auftrag ist verladen · +10 {0} im Frachtraum',
'Half of the order is loaded · +10 {0} in the hold':'Die Hälfte vom Auftrag ist verladen · +10 {0} im Frachtraum',
'Three quarters of the order is loaded · +10 {0} in the hold':'Drei Viertel vom Auftrag sind verladen · +10 {0} im Frachtraum',
'{0} are mounted on the ship!':'Am Schiff montiert: {0}!',
'The shipyard is open!':'Die Werft ist offen!',
'Mars can build a ship as big as a city':'Der Mars kann ein Schiff bauen, so groß wie eine Stadt',
'{0} is finished!':'Fertig: {0}!',
'The ship has reached the new home!':'Das Schiff hat die neue Heimat erreicht!',
'Go to the ship and look':'Geh zum Schiff und sieh es dir an',
'The ship has arrived at {0}':'Das Schiff ist angekommen: {0}',
'Launch the city ship?':'Stadtschiff starten?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'{0} Menschen sind an Bord. Das Schiff verlässt den Mars und kommt nicht zurück.<br><b>Mars und Erde arbeiten weiter.</b> Du kannst wie bisher überallhin reisen.',
'Launch!':'Starten!',
'+{0} {1} from the planet is in the hold':'+{0} {1} vom Planeten im Frachtraum',
'Star metal':'Sternenmetall',
'room for {0} people':'Platz für {0} Menschen',
'{0} h at {1} % while away':'{0} h mit {1} %, während du weg bist',
'+{0} % forms':'+{0} % Bauteile',
'flights {0} % shorter':'Flüge {0} % kürzer',
'the ore robot comes along':'der Erzroboter kommt mit',
'the ingot robot comes along':'der Barrenroboter kommt mit',
'the loading robot comes along':'der Laderoboter kommt mit',
'machines start at level {0}':'Maschinen starten auf Stufe {0}',
'Welcome to {0}!':'Willkommen auf {0}!',
'The steelworks':'Das Stahlwerk',
'Order finished':'Auftrag fertig',
'Order {0} %':'Auftrag {0} %',
'You are here':'Du bist hier',
'On the way to {0}':'Kurs auf {0}',
'At {0}':'Bei {0}',
'Ready to leave':'Startklar',
'{0} of 12 sections':'{0} von 12 Abschnitten',
'The city ship':'Das Stadtschiff',
'{0} is ready!':'{0}: fertig!',
'{0} comes up from the ground':'{0}: steigt aus dem Boden',
'Carry the ore to the furnace':'Trag das Erz zum Ofen',
'Carry the glowing ingots to the press':'Trag die glühenden Barren zur Presse',
'Load the {0} on the shuttle':'Lade ins Shuttle: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: ein Band. Jetzt läuft alles von selbst!',
'{0}: faster robots':'{0}: schnellere Roboter',
'{0}: a robot carries now':'{0}: Jetzt trägt ein Roboter',
'A rich vein shines in the ground! Go and mark it':'Im Boden glänzt eine reiche Ader! Geh hin und markiere sie',
'A piece of a comet has landed! Fetch it':'Ein Stück von einem Kometen ist gelandet! Hol es',
'A trader has landed next to the shuttle':'Neben dem Shuttle ist ein Händler gelandet',
'Rich ore! Everything here works 2× for 2 minutes':'Reiches Erz! Hier läuft alles 2 Minuten lang 2×',
'Metal from a comet: +5 {0}':'Kometenmetall: +5 {0}',
'Everything here works 2× for 5 minutes':'Hier läuft alles 5 Minuten lang 2×',
'+10 {0} in the hold':'+10 {0} im Frachtraum',
'{0} +2 levels':'{0} +2 Stufen',
'A visiting trader':'Ein Händler zu Besuch',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Sie sind schon lange hier draußen und freuen sich, dich zu treffen. Such dir ein Geschenk aus:',
'Extra crew':'Mehr Leute',
'2× for 5 min':'2× für 5 min',
'A crate of metal':'Eine Kiste Metall',
'+10 in the hold':'+10 im Frachtraum',
'Machine parts':'Maschinenteile',
'+2 levels':'+2 Stufen',
'Goal: build the <b>city ship</b>':'Ziel: Bau das <b>Stadtschiff</b>',
'Goal: <b>launch the city ship</b>':'Ziel: <b>Starte das Stadtschiff</b>',
'Everybody is aboard. Go up to the ship':'Alle sind an Bord. Geh hoch zum Schiff',
'People are moving aboard':'Die Menschen ziehen an Bord',
'{0} is printed · {1} left':'Im Druck: {0} · noch {1}',
'Print the next section: {0}':'Druck den nächsten Abschnitt: {0}',
'Saving for {0} · {1} steel':'Spart auf {0} · {1} Stahl',
'{0} needs {1} rare metal':'{0}: braucht {1} Seltenmetall',
'Goal: <b>fly on</b>':'Ziel: <b>Flieg weiter</b>',
'Order: <b>{0} {1}</b>':'Auftrag: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'Ziel: <b>{0}</b> bauen',
'Empty the backpack first':'Mach erst den Rucksack leer',
'Carry crates here · {0} to go':'Trag Kisten hierher · noch {0}',
'Fetch crates at the shuttle':'Hol Kisten am Shuttle',
'Bring the glowing ingots to the press':'Bring die glühenden Barren zur Presse',
'Load the shuttle':'Belade das Shuttle',
'The order is finished. Go up to the ship':'Der Auftrag ist fertig. Geh hoch zum Schiff',
'A rich vein: 2× for 2 minutes':'Reiche Ader: 2× für 2 Minuten',
'Fetch the metal from the comet':'Hol das Kometenmetall',
'Meet the trader':'Triff den Händler',
'{0}: a robot that carries':'{0}: ein Roboter, der trägt',
'{0}: a belt':'{0}: ein Band',
'Fetch glowing ingots':'Hol glühende Barren',
'Fetch ore':'Hol Erz',
'Saving for {0} · {1} {2}':'Spart auf {0} · {1} {2}',
'The robots do the rest, also while you are away':'Den Rest machen die Roboter, auch während du weg bist',
'Year {0}':'Jahr {0}',
'finished':'fertig',
'{0} {1}/min':'=',
'Crates':'Kisten',
'Everything for the first station. The shuttle brought them.':'Alles für die erste Station. Das Shuttle hat sie gebracht.',
'Dug out of the ground. Two loads become one ingot.':'Aus dem Boden gegraben. Aus zwei Ladungen wird ein Barren.',
'Tip the ore in here.':'Kipp das Erz hier rein.',
'Glowing ingots':'Glühende Barren',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0}, frisch aus dem Ofen. In die Presse muss es, solange es glüht.',
'Into the press':'In die Presse',
'Put the glowing ingots here.':'Leg die glühenden Barren hier ab.',
'Shaped by the press. The ship needs them.':'In der Presse geformt. Das Schiff braucht sie.',
'Loading ramp':'Laderampe',
'Every form counts for the order, and gives you one {0} to build with here.':'Jedes Bauteil zählt für den Auftrag und bringt dir 1 {0}, um hier weiterzubauen.',
'The shuttle':'Das Shuttle',
'It flies between the planet and the ship all day.':'Es fliegt den ganzen Tag zwischen Planet und Schiff.',
'Up to the ship':'Hoch zum Schiff',
'Stand still on the ring to fly up. The planet keeps working.':'Bleib auf dem Ring stehen, um hochzufliegen. Der Planet arbeitet weiter.',
'The digger':'Der Bagger',
'Digs {0}.':'Gräbt: {0}.',
'The furnace':'Der Ofen',
'Melts {0} into glowing {1}.':'Schmilzt {0}. Heraus kommt glühend: {1}.',
'The press':'Die Presse',
'Shapes glowing ingots into {0}.':'Formt aus glühenden Barren: {0}.',
'A rich vein':'Eine reiche Ader',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Geh hin und markiere sie. Dann läuft alles auf dem Planeten 2 Minuten lang 2×.',
'A piece of a comet':'Ein Stück von einem Kometen',
'Full of metal. Fetch it when you like.':'Voller Metall. Hol es, wann du willst.',
'Stand on the ring and choose a gift.':'Stell dich auf den Ring und such dir ein Geschenk aus.',
'Shipyard':'Werft',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Hier baut der Mars ein Schiff, so groß wie eine Stadt. Große Roboter drucken es Abschnitt für Abschnitt, auch wenn das Spiel geschlossen ist. Ein weiterer Abschnitt kann in der Schlange warten.',
'Next: {0}.':'Danach: {0}.',
'The ship has left':'Das Schiff ist weg',
'next: {0} steel and {1} rare metal':'nächste: {0} Stahl und {1} Seltenmetall',
'Carry crates to the ring.':'Trag Kisten zum Ring.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Erst ein Roboter, dann schnellere Roboter, dann ein Band, das alles von selbst transportiert.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Jede Stufe: {0}. Jede 10. Stufe verdoppelt es. Bleib auf dem Feld stehen, um weiter zu kaufen.',
'{0} of 3':'{0} von 3',
'next: {0} {1}':'nächste: {0} {1}',
'Up to {0}':'Bis zu {0}',
'On the way to {0}!':'Kurs auf {0}!',
'Now you can improve the ship itself':'Jetzt kannst du das Schiff selbst verbessern',
'Years':'Jahre',
'1880 to {0}':'1880 bis {0}',
'Heats on Earth':'Schmelzen auf der Erde',
'Steel cast on Earth':'Auf der Erde vergossener Stahl',
'Steel made on Mars':'Auf dem Mars gemachter Stahl',
'People on Mars':'Menschen auf dem Mars',
'People aboard':'Menschen an Bord',
'Planets':'Planeten',
'Forms made on the way':'Unterwegs gebaute Teile',
'{0} h':'=',
'Home':'Heimat',
'Our journey':'Unsere Reise',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Sie begann 1880 mit einem Ofen und einer Schubkarre voll Erz. Jetzt gehen die Lichter an, an einer Küste, die noch nie jemand gesehen hat.',
'Thank you for building all of it.':'Danke, dass du das alles gebaut hast.',
'The ship can stay here, or fly on to new planets.':'Das Schiff kann hier bleiben oder zu neuen Planeten weiterfliegen.',
'A comet! +{0} steel and 4 rare metal':'Ein Komet! +{0} Stahl und 4 Seltenmetall',
'A comet! +4 {0} in the hold':'Ein Komet! +4 {0} im Frachtraum',
'Tap to go on':'Tippen für weiter',
'{0}<br>Mars steel':'{0}<br>Marsstahl',
'{0} {1}<br>you have {2}':'{0} {1}<br>du hast {2}',
'Section {0} of 12: <b>{1}</b>':'Abschnitt {0} von 12: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} von 12 Abschnitten sind fertig',
'In line: <b>{0}</b>':'In der Schlange: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Danach: <b>{0}</b> · {1} Stahl und {2} Seltenmetall, bezahlt wird in der Werft auf dem Mars',
'The ship is finished!':'Das Schiff ist fertig!',
'{0} people have moved aboard of {1}':'{0} von {1} Menschen sind an Bord gezogen',
'{0} people have moved aboard':'{0} Menschen sind an Bord gezogen',
'Launch the ship':'Schiff starten',
'To the shipyard':'Zur Werft',
'Tap a part of the ship to see what it is.':'Tipp auf einen Teil des Schiffs, um zu sehen, was es ist.',
'Arrives in {0}':'Ankunft in {0}',
'Blue seas, green land, and the first lights along the shore.':'Blaue Meere, grünes Land und die ersten Lichter an der Küste.',
'Fly on to {0}':'Weiterflug: {0}',
'In orbit: {0}':'Im Orbit: {0}',
'<b>{0}</b> are mounted: {1}':'<b>{0}</b> montiert: {1}',
'Down to {0}':'Runter: {0}',
'Order: {0} of {1} {2}':'Auftrag: {0} von {1} {2}',
'Land on {0}':'Landen: {0}',
'In the hold: {0}':'Im Frachtraum: {0}',
'In the hold: nothing yet. Planets fill it':'Im Frachtraum: noch nichts. Planeten füllen ihn',
'Close the ship view':'Schiffsansicht schließen',
'Next: a robot':'Danach: ein Roboter',
'Next: faster':'Danach: schneller',
'Next: a belt':'Danach: ein Band',
'{0} is next in line':'Als Nächstes dran: {0}',
'The yard prints: {0}':'Die Werft druckt: {0}',
'Section {0} of 12':'Abschnitt {0} von 12',
'READY TO LEAVE':'STARTKLAR',
'people move aboard':'Menschen ziehen an Bord',
'is printed now':'wird gerade gedruckt',
'GO UP':'HOCH',
'The shipyard':'Die Werft',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Der Mars lebt, und {0} Menschen wohnen hier. Jetzt wollen sie sehen, was da draußen ist.<br><b>Bau ein Schiff, so groß wie eine Stadt</b>, in 12 Abschnitten. Roboter drucken sie in der Werft im Südosten, auch wenn das Spiel geschlossen ist.',
'SHIP':'SCHIFF',
'PRESS':'PRESSE',
'LOAD':'LADEN',
'RICH VEIN':'REICHE ADER',
'COMET METAL':'KOMETENMETALL',
'TRADER':'HÄNDLER',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Kiel',
'The backbone, forty kilometres long.':'Das Rückgrat, vierzig Kilometer lang.',
'All of Mars works 20 % faster':'Der ganze Mars arbeitet 20 % schneller',
'Assembly dock':'Baudock',
'Shuttles and cranes that build the rest.':'Shuttles und Krane, die den Rest bauen.',
'Sections are printed 25 % faster':'Abschnitte werden 25 % schneller gedruckt',
'Star reactor':'Sternenreaktor',
'A small sun for heat and light.':'Eine kleine Sonne für Wärme und Licht.',
'All of Mars works 25 % faster':'Der ganze Mars arbeitet 25 % schneller',
'Fuel tanks':'Treibstofftanks',
'Hydrogen for centuries.':'Wasserstoff für Jahrhunderte.',
'Every flight is a quarter shorter':'Jeder Flug ist ein Viertel kürzer',
'First city ring':'Erster Stadtring',
'It spins, so people can walk. Room for a million.':'Er dreht sich, damit man gehen kann. Platz für eine Million.',
'Room for 1 million people. They start to move in':'Platz für 1 Million Menschen. Die ersten ziehen ein',
'Farm ring':'Farmring',
'Fields, orchards and fish ponds under glass.':'Felder, Obstgärten und Fischteiche unter Glas.',
'The planets work 2 hours longer while you are away':'Die Planeten arbeiten 2 Stunden länger, während du weg bist',
'Foundry deck':'Gießereideck',
'Melts whatever the voyage finds.':'Schmilzt alles, was die Reise findet.',
'The furnaces on the planets work 25 % faster':'Die Öfen auf den Planeten arbeiten 25 % schneller',
'Second city ring':'Zweiter Stadtring',
'Streets, schools, parks and a lake.':'Straßen, Schulen, Parks und ein See.',
'Room for 1.5 million more people':'Platz für 1,5 Millionen Menschen mehr',
'Shuttle bay':'Shuttlehangar',
'Carries people and metal between ship and planet.':'Bringt Menschen und Metall zwischen Schiff und Planet hin und her.',
'Visitors come more often on the planets':'Auf den Planeten kommt öfter Besuch',
'Great dome':'Große Kuppel',
'A forest and a sky of its own.':'Ein Wald mit eigenem Himmel.',
'Room for half a million more people':'Platz für eine halbe Million Menschen mehr',
'Bow shield':'Bugschild',
'Stops dust at a tenth of the speed of light.':'Hält Staub bei einem Zehntel der Lichtgeschwindigkeit ab.',
'From here you can catch comets: tap them':'Von hier fängst du Kometen: Tipp sie an',
'Main engines':'Haupttriebwerke',
'Seven bells, each as wide as a town.':'Sieben Düsen, jede so breit wie eine Kleinstadt.',
'The ship is ready to leave':'Das Schiff ist startklar',
'Titanium sand':'Titansand',
'Titanium':'Titan',
'Hull plates':'Rumpfplatten',
'Grey dunes under two moons.':'Graue Dünen unter zwei Monden.',
'Green copper ore':'Grünes Kupfererz',
'Copper':'Kupfer',
'Cooling coils':'Kühlspulen',
'Green cliffs and warm rain.':'Grüne Klippen und warmer Regen.',
'Lithium ice':'Lithiumeis',
'Lithium':'Lithium',
'Power cells':'Energiezellen',
'An ocean under a roof of ice.':'Ein Ozean unter einem Dach aus Eis.',
'Tungsten rock':'Wolframgestein',
'Tungsten':'Wolfram',
'Engine bells':'Triebwerksdüsen',
'Rivers of lava. Only tungsten stays solid here.':'Flüsse aus Lava. Nur Wolfram bleibt hier fest.',
'Crystal sand':'Kristallsand',
'Star glass':'Sternenglas',
'Star windows':'Sternenfenster',
'Crystal forests that sing in the wind.':'Kristallwälder, die im Wind singen.',
'Gold gravel':'Goldkies',
'Gold':'Gold',
'Sun sails':'Sonnensegel',
'A small world that glitters in the light of three suns.':'Eine kleine Welt, die im Licht von drei Sonnen glitzert.',
'New home':'Neue Heimat',
'Blue seas, green land, and nobody there yet.':'Blaue Meere, grünes Land, und noch ist niemand da.',
'Loose sand. Easy to dig, easy to melt.':'Loser Sand. Leicht zu graben, leicht zu schmelzen.',
'Everything on the planets works 1.5× as fast':'Alles auf den Planeten läuft 1,5× so schnell',
'Planets 1.5×':'Planeten 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'Der Regen wäscht das Erz frei. Es gibt viel davon, aber es ist nass und schmilzt langsam.',
'Furnaces on the planets work 2× as fast':'Die Öfen auf den Planeten arbeiten 2× so schnell',
'Furnaces 2×':'Öfen 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'Das Eis ist schwer zu graben, aber das Metall schmilzt fast von selbst.',
'Robots carry 2× as much, and you walk 25 % faster':'Roboter tragen 2× so viel, und du gehst 25 % schneller',
'Robots 2×, faster walk':'Roboter 2×, schneller gehen',
'The lava heats the furnace. Tungsten is very hard to press.':'Die Lava heizt den Ofen. Wolfram ist sehr schwer zu pressen.',
'Every flight takes half the time':'Jeder Flug dauert nur halb so lang',
'Flights ½':'Flüge ½',
'The glass must melt slowly to be clear.':'Das Glas muss langsam schmelzen, damit es klar wird.',
'Room for 2× as many people on the ship':'Platz für 2× so viele Menschen auf dem Schiff',
'Room 2×':'Platz 2×',
'Gold is soft. The press flies through it.':'Gold ist weich. Die Presse hat damit leichtes Spiel.',
'Everything on the planets works 2× as fast':'Alles auf den Planeten läuft 2× so schnell',
'Planets 2×':'Planeten 2×',
'Digger':'Bagger',
'Digs the ground day and night.':'Gräbt Tag und Nacht den Boden ab.',
'Melts the ore. Glowing ingots come out.':'Schmilzt das Erz. Heraus kommen glühende Barren.',
'Press':'Presse',
'Shapes the glowing ingots before they cool.':'Formt die glühenden Barren, bevor sie abkühlen.',
'From here the shuttle takes everything up to the ship.':'Von hier bringt das Shuttle alles hoch zum Schiff.',
'more ingots':'mehr Barren',
'more forms':'mehr Bauteile',
'Ingot line':'Barrenlinie',
'drives glowing ingots to the press':'fährt glühende Barren zur Presse',
'Loading line':'Ladelinie',
'drives the forms to the shuttle':'fährt die Bauteile zum Shuttle',
'More people aboard means more hands: the planets work faster.':'Mehr Menschen an Bord heißt mehr Hände: Die Planeten arbeiten schneller.',
'Farm':'Farm',
'Good food for long shifts: the planets work longer and faster while you are away.':'Gutes Essen für lange Schichten: Die Planeten arbeiten länger und schneller, während du weg bist.',
'Foundry':'Gießerei',
'Finer casting. Every ingot becomes more forms.':'Feinerer Guss. Aus jedem Barren werden mehr Bauteile.',
'Engines':'Triebwerke',
'Shorter flights between the planets.':'Kürzere Flüge zwischen den Planeten.',
'Shuttles':'Shuttles',
'Robots and machines come down with you and are ready when you land.':'Roboter und Maschinen kommen mit dir runter und sind bei der Landung bereit.',
'Cobalt rock':'Kobaltgestein',
'Cobalt':'Kobalt',
'Drill heads':'Bohrköpfe',
'Silver gravel':'Silberkies',
'Silver':'Silber',
'Mirrors':'Spiegel',
'Nickel sand':'Nickelsand',
'Nickel':'Nickel',
'Heat pipes':'Wärmerohre',
'Chrome ore':'Chromerz',
'Chrome':'Chrom',
'Bright armour':'Glanzpanzer',
'Tin stone':'Zinnstein',
'Tin':'Zinn',
'Organ pipes':'Orgelpfeifen',
'Platinum grains':'Platinkörner',
'Platinum':'Platin',
'Sensors':'Sensoren',
'Bismuth crystals':'Wismutkristalle',
'Bismuth':'Wismut',
'Rainbow panels':'Regenbogenpaneele',
'Magnesium salt':'Magnesiumsalz',
'Magnesium':'Magnesium',
'Light frames':'Leichtbaurahmen',
'Iridium dust':'Iridiumstaub',
'Iridium':'Iridium',
'Star anchors':'Sternenanker',
'Zinc bloom':'Zinkblüte',
'Zinc':'Zink',
'Roof plates':'Dachplatten',
'Red plains and slow storms.':'Rote Ebenen und träge Stürme.',
'Blue sand under a green sun.':'Blauer Sand unter einer grünen Sonne.',
'Black rock and white rivers of cloud.':'Schwarzer Fels und weiße Wolkenflüsse.',
'Pink dunes and warm evenings.':'Rosa Dünen und warme Abende.',
'Yellow grass as far as you can see.':'Gelbes Gras, so weit das Auge reicht.',
'White salt and total silence.':'Weißes Salz und völlige Stille.',
'Violet moss on every stone.':'Violettes Moos auf jedem Stein.',
'Copper red canyons, one inside the other.':'Kupferrote Schluchten, eine in der anderen.',
'A sea of teal glass.':'Ein Meer aus türkisem Glas.',
}});
