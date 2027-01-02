/* pl. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check pl */
/* Glossary, the same word everywhere:
   works/mill huta · plant instalacja (old: zakład) · melt shop stalownia · ironworks wielkie piece · blast furnace wielki piec · hot metal surówka · pig iron gąski (surówki)
   converter konwertor (LD, Bessemera) · open hearth piec martenowski · EAF piec łukowy · conveyor EAF piec taśmowy / piec łukowy z taśmociągiem · electric smelter piec redukcyjny
   electric smelting furnace (elektryczny) piec topielny · holding furnace piec buforowy · shaft furnace piec szybowy · hot stoves nagrzewnice · coke plant koksownia
   heat wytop · to tap spust (the pad: SPUST) · tapper wytapiacz · charge wsad, charging załadunek · blowing dmuch · refining rafinacja · ladle kadź · ladle furnace piec kadziowy
   ladle car wóz kadziowy · ladle turret obrotnica kadzi · ladle stand stojak kadzi · shroud rura osłonowa · tundish kadź pośrednia · strand żyła · caster COS / ciągłe odlewanie
   mould (caster) krystalizator · ingot mould wlewnica · ingot wlewek · bottom pouring odlewanie syfonowe · bottom plate płyta syfonowa · runner bricks kształtki (syfonowe)
   hot-top zasypka egzotermiczna · billet kęs · cooling bed chłodnia · slag żużel · slag pot kadź żużlowa · slag pot carrier żużlowóz · scrap złom · scrap bucket kosz wsadowy
   scrap/charging box koryto na złom / koryto wsadowe · scrap yard skład złomu · scrap pile sterta złomu · crane suwnica (ladle crane: lejnicza) · conveyor taśmociąg · roller table samotok
   reheating furnace piec grzewczy · walking beam piec pokroczny · rolling mill walcownia · stand klatka · quench hartowanie, hartownia · rebar pręty zbrojeniowe · wire rod walcówka
   mesh siatka zbrojeniowa (zgrzewanie) · bent rebar zbrojenie gięte · rebar cage kosz zbrojeniowy · strip taśma · coil krąg · pellets grudki · ore fines miał rudy
   cell ogniwo, cell hall hala ogniw · tank wanna, tank house hala wanien · electrowinning elektroliza na zimno · electrolyser elektrolizer · iron plates płyty żelaza · launder rynna
   buy pad pole · switch przełącznik · desk pulpit · helper pomocnik · mothballed zakonserwowane · demolish zburzyć · restart uruchomić · upgrade ulepszenie · income przychód
   expertise know-how · bottleneck wąskie gardło */
I18N.add('pl',{name:'Polski',beta:true,dec:',',tho:'\u00a0',plural:'pl',forms:{gen:{'Tytan':'tytanu','tytan':'tytanu','Miedź':'miedzi','miedź':'miedzi','Lit':'litu','lit':'litu','Wolfram':'wolframu','wolfram':'wolframu','Gwiezdne szkło':'gwiezdnego szkła','gwiezdne szkło':'gwiezdnego szkła','Złoto':'złota','złoto':'złota','Kobalt':'kobaltu','kobalt':'kobaltu','Srebro':'srebra','srebro':'srebra','Nikiel':'niklu','nikiel':'niklu','Chrom':'chromu','chrom':'chromu','Cyna':'cyny','cyna':'cyny','Platyna':'platyny','platyna':'platyny','Bizmut':'bizmutu','bizmut':'bizmutu','Magnez':'magnezu','magnez':'magnezu','Iryd':'irydu','iryd':'irydu','Cynk':'cynku','cynk':'cynku','Gwiezdny metal':'gwiezdnego metalu','gwiezdny metal':'gwiezdnego metalu'}},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Większy ładunek', // Større bæring
'Walk faster':'Szybszy krok', // Raskere gange
'Scrap supply':'Dostawy złomu', // Skraptilførsel
'Scrap crane':'Suwnica złomowa', // Skrapkran
'Bigger scrap box':'Większe koryto na złom', // Større skrapkasse
'Scrap pile 2':'Sterta złomu 2', // Skraphaug 2
'Bigger magnet':'Większy magnes', // Større magnet
'Bucket preheating':'Podgrzewanie kosza', // Kurvforvarming
'Scrap sorting':'Sortowanie złomu', // Skrapsortering
'Bigger converter':'Większy konwertor', // Større konverter
'Stronger blowing engine':'Mocniejsza dmuchawa', // Sterkere blåsemaskin
'Faster tapping':'Szybszy spust', // Raskere tapping
'Tapper':'Wytapiacz',
'Extra ladle':'Dodatkowa kadź', // Ekstra øse
'Bigger slag pot':'Większa kadź żużlowa', // Større slaggpotte
'Slag pot carrier':'Żużlowóz', // Slaggbil
'Tap automation':'Automat spustowy', // Tappeautomatikk
'Lime & dolomite':'Wapno i dolomit', // Kalk og dolo
'Oxygen plant':'Tlenownia', // Oksygenanlegg
'Door lance':'Lanca drzwiowa', // Dørlanse
'Electrode crane':'Suwnica elektrod', // Elektrodekran
'Coal injection':'Wdmuch węgla', // Kullinjeksjon
'Bigger blast furnace':'Większy wielki piec', // Større masovn
'Ore supply':'Dostawy rudy', // Malmtilførsel
'Ore crane':'Suwnica rudy', // Malmkran
'Bigger skip':'Większy skip', // Større skip
'Bigger torpedo car':'Większy wagon torpedo', // Større torpedovogn
'Extra torpedo car':'Dodatkowy wagon torpedo', // Ekstra torpedovogn
'Coke plant':'Koksownia', // Koksverk
'Hot stoves':'Nagrzew\u00adnice', // Cowpere
'Sinter plant':'Spiekalnia', // Sinterverk
'Better metallurgy':'Lepsza metalurgia', // Bedre metallurgi
'Faster treatment':'Szybsza obróbka', // Raskere behandling
'New ladle crane':'Nowa suwnica lejnicza', // Ny øsekran
'More moulds':'Więcej wlewnic', // Flere kokiller
'Bigger moulds':'Większe wlewnice', // Større kokiller
'Faster solidi\u00adfication':'Szybsze krzepnięcie', // Raskere størkning
'Faster mould crane':'Szybsza suwnica wlewnic', // Raskere kokillekran
'Runner-brick store':'Zapas kształtek', // Kanalsteinlager
'Hot-top compound':'Zasypka egzoter\u00admiczna', // Varmholdsmasse
'More strands':'Więcej żył', // Flere strenger
'Casting speed':'Szybsze odlewanie', // Støpefart
'Cutting torch':'Palnik tnący', // Skjærebrenner
'Ladle turret (sequence)':'Obrotnica kadzi (sekwencja)', // Øsetårn (sekvens)
'Sales contract':'Kontrakt sprzedaży', // Salgsavtale
'Helper speed':'Szybsi pomocnicy', // Hjelperfart
'Helper capacity':'Silniejsi pomocnicy', // Hjelperkapasitet
'Night shift':'Nocna zmiana', // Nattskift
'Cleaning contract':'Ekipa sprzątająca', // Renholdsavtale
'Shift supervisor':'Mistrz zmiany', // Skiftleder
'Furnace capacity':'Pojemność pieca', // Ovnskapasitet
'Walking-beam furnace':'Piec pokroczny', // Bjelkeovn
'Magnet crane':'Suwnica magnesowa', // Magnetkran
'Hot charging':'Gorący wsad', // Varminnsetting
'Rolling speed':'Szybsze walcowanie', // Valsefart
'Slit rolling':'Walcowanie dzielone', // Splittvalsing
'Roller table to cut & bend':'Samotok do cięcia i gięcia', // Rullebane til klipp og bøy
'Quench capacity':'Wydajniejsze hartowanie', // Bråkjølingskapasitet
'Finishing-block speed':'Szybszy blok wykańcza\u00adjący', // Finverksfart
'Cooling fans':'Wentylatory', // Kjølevifter
'Coil conveyor':'Przenośnik kręgów', // Kveiletransport
'Welding speed':'Szybsze zgrzewanie', // Sveisefart
'Bending speed':'Szybsze gięcie', // Bøyefart
'Rail contract':'Kontrakt kolejowy', // Togavtale
'Shipping contract':'Kontrakt morski', // Kaiavtale
'Tundish heating':'Grzanie kadzi pośredniej', // Fordelervarme
'Slag detection':'Detekcja żużla', // Slaggvakt
'EM stirring':'Mieszanie EM', // EM-omrøring
'High-speed strand':'Szybka żyła', // Hurtigstreng
'Inspection arch':'Brama kontrolna', // Inspeksjonsbue
'Product passport':'Paszport produktu', // Produktpass
'Endless line':'Linia bez końca', // Endeløs linje
'Line speed':'Szybsza linia', // Linjefart
'Loop buffer':'Bufor pętlowy', // Sløyfebuffer
'Robot cell':'Cela robotów', // Robotcelle
'Robot speed':'Szybsze roboty', // Robotfart
'Slag to cement':'Żużel na cement', // Slagg til sement
'District heating':'Ciepło dla miasta', // Fjernvarme
'CO₂ capture':'Wychwyt CO₂', // CO₂-fangst
'Digital twin':'Cyfrowy bliźniak', // Digital tvilling
'Electrolysers':'Elektro\u00adlizery', // Elektrolysører
'H₂ storage':'Magazyn H₂', // H₂-lager
'Bigger shaft furnace':'Większy piec szybowy', // Større sjaktovn
'Pellet supply':'Dostawy grudek', // Pellettilførsel
'DRI conveyor':'Przenośnik DRI', // DRI-bånd
'More power (MW)':'Więcej mocy (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Większe wagony torpedo', // Større torpedovogner
'More cells':'Więcej ogniw', // Flere celler
'Rectifier':'Prostownik', // Likeretter
'Anode robot':'Robot anodowy', // Anoderobot
'O₂ compressor':'Sprężarka O₂', // O₂-kompressor
'Bigger transfer ladle':'Większa kadź transferowa', // Større overføringsøse
'Extra transfer car':'Dodatkowy wóz transferowy', // Ekstra overføringsvogn
'Induction power':'Moc indukcji', // Induksjonseffekt
'Plasma power (MW)':'Moc plazmy (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Więcej palników plazmowych', // Flere plasmabrennere
'Ore fines supply':'Dostawy miału rudy', // Malmstøvtilførsel
'Steam condenser':'Skraplacz pary', // Dampkondensator
'More tanks':'Więcej wanien', // Flere elektrolysekar
'Current density':'Gęstość prądu', // Strømtetthet
'Harvest robot':'Robot zbierający', // Høsterobot
'Belt speed':'Szybsze taśmy', // Båndfart
'Induction tundish':'Indukcyjna kadź pośrednia', // Induksjonsfordeler
'Extra down-coiler':'Dodatkowa zwijarka', // Ekstra haspel
'Thinner gauge':'Cieńsza taśma', // Tynnere bånd
'Pod speed':'Szybsze kapsuły', // Kapselfart
'Tube vacuum':'Próżnia w tunelu', // Rørvakuum
'Launch cadence':'Częstsze starty', // Oppskytningstakt
'Solar arrays':'Panele słoneczne', // Solcellefelt
'Regolith excavators':'Koparki regolitu', // Regolittgravere
'More reactors':'Więcej reaktorów', // Flere reaktorer
'Cargo landers':'Lądowniki towarowe', // Lastelandere
'Cutting lasers':'Lasery tnące', // Skjærelasere
'Magnetic separators':'Separatory magnetyczne', // Magnetseparatorer
'Induction melters':'Piece indukcyjne', // Induksjonssmelter
'Return tugs':'Holowniki powrotne', // Returslepere
'Wall injectors':'Wtryskiwacze ścienne', // Vegginjektorer
'Pellet plant':'Grudkownia', // Pelletverk
'More boxes':'Więcej koryt', // Flere kasser
'Bigger furnace':'Większy piec', // Større ovn
'Stronger burners':'Mocniejsze palniki', // Sterkere brennere
'Faster refining':'Szybsza rafinacja', // Raskere raffinering
'Stronger O₂ lance':'Mocniejsza lanca O₂', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Większy kosz wsadowy', // Større skrapkurv
'More power':'Więcej mocy', // Mer effekt
'More power (MVA)':'Więcej mocy (MVA)', // Mer effekt (MVA)
'Bigger belt':'Większy taśmociąg', // Større bånd
'Car speed':'Szybsze wózki', // Vognfart
'Car capacity':'Pojemniejsze wózki', // Vognkapasitet
'Faster conveyor':'Szybszy taśmociąg', // Raskere bånd
'Bigger plate wagons':'Większe wagony na płyty', // Større platevogner
'Extra plate wagon':'Dodatkowy wagon na płyty', // Ekstra platevogn
'Ore helper':'Pomocnik od rudy', // Malmhjelper
'Scrap helper':'Pomocnik od złomu', // Skraphjelper
'Crane operator':'Suwnicowy', // Kranfører
'Furnace helper':'Pomocnik przy piecu', // Ovnshjelper
'Control-room operator':'Operator sterowni', // Kontrollromsoperatør
'Ingot helper':'Pomocnik od wlewków', // Blokkhjelper
'Teeming operator':'Operator odlewania', // Blokkoperatør
'Billet helper':'Pomocnik od kęsów', // Emnehjelper
'Caster operator':'Operator COS', // Strengoperatør
'Rolling-mill helper':'Pomocnik w walcowni', // Valseverkshjelper
'Mill operator':'Operator walcowni', // Valseoperatør
'Quench helper':'Pomocnik hartowni', // Bråkjølingshjelper
'Quench operator':'Operator hartowni', // Bråkjølingsoperatør
'Wire-rod helper':'Pomocnik od walcówki', // Valstrådhjelper
'Wire-rod operator':'Operator walcówki', // Valstrådoperatør
'Mesh helper':'Pomocnik od siatek', // Netthjelper
'Welding operator':'Operator zgrzewania', // Sveiseoperatør
'Bending helper':'Pomocnik od gięcia', // Bøyehjelper
'Bending operator':'Operator gięcia', // Bøyeoperatør
'DRI operator':'Operator DRI', // DRI-operatør
'Cell operator':'Operator ogniw', // Celleoperatør
'Plasma operator':'Operator plazmy', // Plasmaoperatør
'Tank operator':'Operator wanien', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'DOSTAWY · SURÓWKA', // FORSYNING · RÅJERN
'IRONMAKING':'SURÓWKA', // RÅJERNSVERK
'SCRAP YARD':'SKŁAD ZŁOMU', // SKRAPPLASS
'SUPPLY · FURNACE':'DOSTAWY · PIEC', // FORSYNING · OVN
'MELT SHOP':'STALOWNIA', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'PIEC KADZIOWY', // ØSEOVN
'INGOT CASTING':'WLEWKI', // BLOKKSTØPING
'CONTINUOUS CASTER':'CIĄGŁE ODLEWANIE', // STRANGGJUTING
'SALE':'SPRZEDAŻ', // SALG
'REHEATING':'PIEC GRZEWCZY', // GJENNOMVARMING
'ROLLING MILL':'WALCOWNIA', // VALSEVERK
'QUENCH LINE':'HARTOWNIA', // BRÅKJØLING
'WIRE ROD':'WALCÓWKA', // VALSTRÅD
'MESH WELDING':'SIATKI', // NETTVERK
'SALE 2':'SPRZEDAŻ 2', // SALG 2
'CUT & BEND':'CIĘCIE I GIĘCIE', // KLIPP OG BØY
'SHIPPING':'WYSYŁKA', // UTLASTING
'RESERVE PLOT':'PLAC REZERWOWY', // RESERVETOMT
'CONTROL ROOM':'STEROWNIA', // KONTROLLROM
'ENDLESS LINE':'LINIA BEZ KOŃCA', // ENDELØS LINJE
'CASTING TECH':'TECHNIKA COS', // STØPETEKNIKK
'BY-PRODUCTS':'PRODUKTY UBOCZNE', // BIPRODUKTER
'ROBOT CELLS':'CELE ROBOTÓW', // ROBOTCELLER
'HYDROGEN DRI':'DRI Z WODOREM', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'ELEKTRYCZNY PIEC TOPIELNY', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ELEKTROLIZA TLENKÓW', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'REAKTOR PLAZMOWY', // PLASMAREAKTOR
'ELECTROWINNING':'ELEKTROLIZA NA ZIMNO', // KALD ELEKTROLYSE
'STRIP CASTING':'ODLEWANIE TAŚM', // BÅNDSTØPING
'SPACEPORT':'KOSMODROM', // ROMHAVN
'LUNAR OPS':'CENTRUM KSIĘŻYCA', // MÅNEDRIFT
'ASTEROID OPS':'CENTRUM ASTEROIDY', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'TERMINAL MAGLEV', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Piec czeka na złom z suwnicy',
'Production':'Produkcja', // tab§Produksjon
'2× income':'2× przychód', // tab§2× inntekt
'Stats':'Statystyki', // tab§Statistikk
'Settings':'Ustawienia', // tab§Innstillinger
'Pads':'Pola', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Niesiesz {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Usuń wąskie gardło: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Zbieraj na: {0}. Brakuje {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'Dzięki za obejrzenie!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>2× przychód przez 10 minut</b> włączony.<br>Pozostały czas widać w menu.',
'Doubled!':'Podwojone!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Dostajesz dodatkowo <b>+{0}</b>.<br>Razem {1} za czas nieobecności.',
'Welcome back':'Witaj ponownie', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Pod twoją nieobecność huta zarobiła <b>{0}</b>.<br>Obejrzysz krótki film, żeby to podwoić?',
'▶ Double it':'▶ Podwój', // ▶ Doble
'+{0} · doubled!':'+{0} · podwojone!', // +{0} · doblet!
'The mill is complete':'Huta jest gotowa', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 lat stali – od Bessemera do elektrolizy na zimno',
'Skip':'Pomiń', // Hopp over
'Heats':'Wytopy', // Charger
'Steel cast':'Odlana stal', // Stål støpt
'Products sold':'Sprzedane wyroby', // Varer solgt
'CO₂ per tonne of steel':'CO₂ na tonę stali', // CO₂ per tonn stål
'Mill no. {0}':'Huta nr {0}', // Verk nr. {0}
'Your steel mill':'Twoja huta', // Ditt stålverk
'Keep running':'Graj dalej', // Fortsett
'The ending':'Zakończenie', // Avslutningen
'{0} h {1} min':'=', // {0} t {1} min
'{0} min':'=',
'CO₂: {0} t per tonne of steel':'CO₂: {0} t na tonę stali', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Każdy zbudowany piec wciąż stoi – od konwertora Bessemera z 1880 do pieca indukcyjnego z 2050 roku.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Zacznij nową hutę i zdobądź <b>+{0} know-how</b>: cały przychód będzie ×{1}.',
'Earn {0} in total to start a new mill.':'Zarób łącznie {0}, żeby zacząć nową hutę.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'PIEC BUFOROWY', // HOLDEOVN
'INDUCTION FURNACE':'PIEC INDUKCYJNY', // INDUKSJONSOVN
'Molten oxide electrolysis':'Elektroliza stopionych tlenków', // Smelteelektrolyse
'Hydrogen plasma':'Plazma wodorowa', // Hydrogenplasma
'Low-temperature electrowinning':'Elektroliza na zimno', // Kald elektrolyse
'Hydrogen plasma reactor':'Wodorowy reaktor plazmowy', // Hydrogenplasma-reaktor
'Holding furnace':'Piec buforowy', // Holdeovn / fase§Holdeovn
'Induction furnace':'Piec indukcyjny', // Induksjonsovn
'Cell hall':'Hala ogniw', // Cellehall / fase§Cellehall
'Plasma reactor':'Reaktor plazmowy', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Hala wanien', // Karhall / fase§Karhall
'≈6 s':'=',
'HOLDING':'BUFOROWY', // kart§HOLDEOVN
'INDUCTION':'INDUKCYJNY', // kart§INDUKSJON
'Induction':'Indukcja', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Długa hala ogniw elektrolitycznych: prąd stały rozkłada rudę żelaza na ciekłą stal i tlen.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Piec indukcyjny w stalowni przyjmuje stal z hali ogniw i spuszcza ją do kadzi odlewniczych. Konwertor LD zostaje zakonserwowany.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Miał rudy trafia do łuku plazmy wodorowej: powstaje ciekła stal i para wodna. Wodór dadzą ponownie uruchomione elektrolizery.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Żelazo osadza się jako płyty w ciepłych wannach. Roboty wyjmują płyty, a piec indukcyjny je topi.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Piec buforowy zmienia się w mocny piec indukcyjny, który topi płyty żelaza z hali wanien.',
'Iron plates':'Płyty żelaza', // Jernplater
'Oxygen':'Tlen', // Oksygen
'cells':'ogniwa', // celler
'% running':'% czasu pracy', // % i drift
'O₂ price ×{0}':'Cena O₂ ×{0}', // O₂-pris ×{0}
'torches':'palniki', // brennere
'+{0} % ore fines':'+{0}% miału rudy', // +{0} % malmstøv
'% water back':'% wody wraca', // % vann tilbake
'tanks':'wanny', // kar
'+{0} % plates':'+{0}% płyt', // +{0} % plater
'Resting – steel is made from ore':'Postój – stal powstaje z rudy', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Postój – wapno i węgiel niepotrzebne', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min H₂ do reaktora plazmowego', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Źródło: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'hala ogniw', // cellehallen
'plasma reactor':'reaktor plazmowy', // plasmareaktoren
'tank house':'hala wanien', // karhallen
'Waiting for plates':'Czeka na płyty', // Venter på plater
'The plate stack is full':'Stos płyt jest pełny', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min płyt · {1} {1|wanna|wanny|wanien}', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Wąskie gardło: wozy transferowe', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Czeka na stalownię', // Venter på stålverket
'Bottleneck: ore fines':'Wąskie gardło: miał rudy', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Wąskie gardło: wodór', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min stali · {1} {1|ogniwo|ogniwa|ogniw}', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min stali · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'Reszta stali ze starej linii ({0} t) idzie na wlewki',
'{0} is laid down – demolish it or leave it':'{0}: zakonserwowano – zburz albo zostaw', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'Wodór idzie do reaktora plazmowego – para się skrapla, a woda wraca do elektrolizerów',
'Cells':'Ogniwa', // Celler
'{0} of {1} · {2} kA':'{0} z {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Wymiana anod', // Anodebytte
'{0} % running':'{0}% czasu pracy', // {0} % i drift
'{0} t/min sold':'{0} t/min sprzedane', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} {1|palnik|palniki|palników}', // {0} MW · {1} brennere
'Ore fines':'Miał rudy', // Malmstøv
'Water back':'Odzysk wody', // Vann tilbake
'Tanks':'Wanny', // Kar
'Harvest':'Zbiór płyt', // Høsting
'{0} t/min':'=',
'On the cathodes':'Na katodach', // På katodene
'Cars':'Wozy', // Vogner
'{0} kA per cell':'{0} kA na ogniwo', // {0} kA per celle
'{0} t in the launder':'{0} t w rynnie', // {0} t i renna
'{0} % of the time running':'{0}% czasu w pracy', // {0} % av tiden i drift
'{0} t/min O₂':'=',
'{0} t/min in':'{0} t/min dopływu', // {0} t/min inn
'{0} % water back':'{0}% wody wraca', // {0} % vann tilbake
'{0} t/min H₂':'=',
'{0} t':'=',
'Plate bin {0}/{1} t':'Zasobnik płyt {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Wąskie gardło: woda do elektrolizy', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Wąskie gardło: wagony na płyty', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Gotowe – czeka na piec buforowy', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Gotowe – uruchom elektrolizery', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Gotowe – czeka na piec indukcyjny', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Wąskie gardło: robot zbierający', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Wąskie gardło: wanny do elektrolizy', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: zburzono – brak wolnego placu rezerwowego', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Sterujesz halą ogniw z pulpitu (+10% prądu)',
'You run the plasma reactor from the desk (+10 % power)':'Sterujesz reaktorem plazmowym z pulpitu (+10% mocy)',
'You run the tank house from the desk (+10 % current)':'Sterujesz halą wanien z pulpitu (+10% prądu)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Reaktor plazmowy potrzebuje wodoru: uruchom elektrolizery w starej instalacji DRI.',
'Steel from ore and electricity':'Stal z rudy i prądu', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'Hala ogniw rozkłada rudę żelaza prądem stałym: ciekła stal zbiera się na dnie ogniw, a tlen uchodzi przy anodach i idzie na sprzedaż.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Wozy transferowe wiozą stal do indukcyjnego pieca buforowego w stalowni, a ten spuszcza ją do kadzi odlewniczych. Kup więcej ogniw i więcej prądu.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'Konwertor LD, piec topielny i instalacja DRI są zakonserwowane. Dotknij, żeby zamknąć.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Miał rudy trafia do łuku plazmy wodorowej. Redukcja i topienie zachodzą w jednym naczyniu – wychodzi ciekła stal i para wodna.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Elektrolizery w starej instalacji DRI wytwarzają wodór. Skraplacz zamienia parę z powrotem w wodę i odsyła ją dalej – ten obieg widać na własne oczy.',
'The cell hall is laid down. Tap to close.':'Hala ogniw jest zakonserwowana. Dotknij, żeby zamknąć.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Ruda żelaza rozpuszcza się w ługu o temperaturze około 110 °C, a prąd osadza czyste żelazo jako płyty na katodach. Roboty wyjmują płyty.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Wagony wiozą płyty do stalowni, gdzie dawny piec buforowy jest teraz mocnym piecem indukcyjnym i je topi. Teraz wąskim gardłem jest piec.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Reaktor plazmowy i instalacja DRI są zakonserwowane. Dotknij, żeby zamknąć.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Przychód <b>{0}</b> · Ciekła stal <b>{1} t/min</b>',
'STEEL?':'STAL?', // STÅL?
'FILLING':'NAPEŁNIANIE', // FYLLES
'PLATES?':'PŁYTY?', // PLATER?
'Hydrogen DRI':'DRI z wodorem', // Hydrogen-DRI
'DRI CONVEYOR EAF':'PIEC TAŚMOWY DRI', // DRI-BÅNDOVN
'DRI EAF':'TAŚMOWY DRI', // kart§DRI-BÅNDOVN
'Electric smelting':'Piec topielny', // Elektrisk smelteovn
'Electric smelting furnace':'Elektryczny piec topielny', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Wodorowa instalacja DRI', // Hydrogen-DRI-anlegg
'Smelting furnace':'Piec topielny', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'Elektroliza daje wodór, który redukuje grudki rudy żelaza do DRI. Gorące DRI trafia do pieca taśmowego.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Topi DRI na zieloną surówkę. Uruchom ponownie konwertor LD, żeby ją świeżyć.',
'Bigger rock cavern':'Większa kawerna skalna', // Større fjellhall
'DRI share':'Udział DRI', // DRI-andel
'Pellet type':'Rodzaj grudek', // Pellettype
'BF grade':'Wielkopiec.', // sw§Masovn
'DR grade':'DR', // sw§DR-grad
'Blast-furnace pellets':'Grudki wielkopiecowe', // Masovnspellets
'DR-grade pellets':'Grudki DR', // DR-pellets
'Blast-furnace pellets (cheaper)':'Grudki wielkopiecowe (tańsze)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Kawerna skalna: magazyn ×{0}', // Fjellhall: ×{0} lager
't H₂':'=',
't/min':'=',
'+{0}% pellets':'+{0}% grudek', // +{0} % pellets
'Bottleneck: electrolysis':'Wąskie gardło: elektroliza', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Wąskie gardło: magazyn H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Wąskie gardło: piec szybowy', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Wąskie gardło: dostawy grudek', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Wąskie gardło: przenośnik DRI', // Flaskehals: DRI-bånd
'DRI bin full':'Zasobnik DRI pełny', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min DRI · {1}% wsadu', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'=',
'Waiting for the LD converter':'Czeka na konwertor LD', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Wąskie gardło: moc pieca (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Czeka na DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'Zielona surówka z elektrycznego pieca topielnego jedzie wagonem torpedo do konwertora',
'The scrap on the conveyor goes back to the scrap yard':'Złom z taśmociągu wraca na skład złomu',
'Rebuild':'Odbuduj', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Cel: <span>{0}</span> – wejdź na pole', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Elektryczny piec topielny potrzebuje konwertora: zielona surówka jedzie wagonem torpedo do konwertora LD.',
'Hydrogen replaces coal':'Wodór zastępuje węgiel', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Elektrolizery wytwarzają wodór. W piecu szybowym wodór redukuje grudki rudy do żelaza gąbczastego (DRI) – z komina leci para wodna, nie CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Gorące DRI jedzie galerią na taśmociąg wsadowy i miesza się ze złomem. Więcej DRI to czystsza stal i mniej CO₂ (lepsza zielona cena), ale też więcej prądu i wapna. Udział ustawiasz przełącznikiem.',
'The plant is run from the desk in the DRI plant. Tap to close.':'Instalacją sterujesz z pulpitu DRI. Dotknij, żeby zamknąć.',
'Electric smelting furnace + LD converter':'Elektryczny piec topielny + konwertor LD', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Elektryczny piec topielny ma sześć elektrod w rzędzie i topi DRI na zieloną surówkę. Żużel wypływa bez przerwy z jednego końca i trafia do cementowni.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'Konwertor LD znów pracuje: wagony torpedo dowożą surówkę, a on świeży ją na stal z odrobiną złomu – jak dawniej. Teraz nadają się też tańsze grudki.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Piec taśmowy stoi zakonserwowany na placu rezerwowym. Dotknij, żeby zamknąć.',
'the shaft furnace':'piec szybowy', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Sterujesz piecem szybowym z pulpitu (+10% DRI)',
'Pellet yard':'Skład grudek', // Pelletlager
'Hydrogen':'Wodór',
'Shaft furnace':'Piec szybowy', // Sjaktovn
'Pellets':'Grudki',
'DRI (sponge iron)':'DRI (żelazo gąbczaste)', // DRI (jernsvamp)
'Electrolysis':'Elektroliza', // Elektrolyse
'{0} MW · {1} t H₂/min':'=',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · pobór {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · dopływ {2} t/min', // {0}/{1} t · {2} t/min inn
'Grade':'Gatunek', // Kvalitet
'DRI bin':'Zasobnik DRI', // DRI-lager
'{0}% (set {1}%)':'{0}% (cel {1}%)', // {0} % (satt {1} %)
'CO₂':'=',
'{0} t/t steel':'{0} t/t stali', // {0} t/t stål
'Power':'Moc', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min surówki', // {0} MW · {1} t/min råjern
'Torpedo cars':'Wagony torpedo', // Torpedovogner
'{0} × {1} t':'=',
'store full':'magazyn pełny', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t H₂ · pobór {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} z {1} t/min DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'Udział DRI {0}%', // DRI-andel {0} %
'{0} t in the furnace':'{0} t w piecu', // {0} t i ovnen
'Endless rebar':'Pręty bez końca', // Endeløs armering
'Rebar cage':'Kosz zbrojeniowy', // Armeringskurv
'endless rebar':'pręty bez końca', // endeløs armering
'rebar cages':'kosze zbrojeniowe', // armeringskurver
'Rebar cages':'Kosze zbrojeniowe', // Armeringskurver
'Straight bars':'Pręty proste', // Rette stenger
'Robot cells':'Cele robotów', // Robotceller
'By-products':'Produkty uboczne', // Biprodukter
'Cu {0} → {1} %':'Cu {0} → {1}%',
'Steadier superheat':'Stabilniejsze przegrzanie', // Jevnere overheting
'Fewer defects':'Mniej wad', // Færre feilemner
'Finds and grinds defects':'Znajduje i szlifuje wady', // Finner og sliper feil
'Green price +{0} %':'Zielona cena +{0}%', // Grønn pris +{0} %
'Cast straight to rebar':'Odlewanie prosto w pręty', // Støp rett til armering
'Bends and welds cages':'Gnie i zgrzewa kosze', // Bøyer og sveiser kurver
'Slag price ×{0}':'Cena żużla ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'Ciepło pieca daje przychód', // Varme fra ovnen blir inntekt
't CO₂/t':'=',
'Ready for the endless line':'Gotowe na linię bez końca', // Klar for endeløs linje
'The line comes with the UHP furnace':'Linia przyjdzie z piecem UHP', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Czeka na żyłę', // Venter på strengen
'Roll change – the loop takes the strand':'Wymiana walców – pętla przejmuje żyłę', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Żyła szybsza niż klatki – {0}% odcięte', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Kadź pośrednia za gorąca – wolniejsze odlewanie', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Za zimno – wylewy zarastają', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Przegrzanie {0} °C · {1}% wad', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'=',
'New order from a construction site – deliver within {0} min for a bonus':'Nowe zamówienie z budowy – dostarcz w {0} min, a dostaniesz premię',
'Order delivered! Bonus +{0}':'Zamówienie dostarczone! Premia +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'Zamówienie wygasło – bez kary', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'Dolna żyła idzie teraz prosto na linię bez końca – bez cięcia, chłodni i pieca grzewczego.',
'Endless rebar → robot cells':'Pręty bez końca → cele robotów', // Endeløs armering → robotceller
'Site order #{0}':'Zamówienie z budowy #{0}', // Byggeplassordre #{0}
'Bonus {0}':'Premia {0}',
'Delivered! +{0}':'Dostarczone! +{0}', // Levert! +{0}
'Expired – no penalty':'Wygasło – bez kary', // Gikk ut – ingen straff
'{0}/{1} t':'=',
'CO₂ per tonne':'CO₂ na tonę', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t stali', // {0} t CO₂/t stål
'Green price':'Zielona cena', // Grønn pris
'Billet defects':'Wady kęsów', // Emnefeil
'Superheat':'Przegrzanie', // Overheting
'Copper in the scrap':'Miedź w złomie', // Kobber i skrapet
'Orders delivered':'Zamówienia dostarczone', // Ordre levert
'{0} ground':'{0} po szlifowaniu', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Żyła {0} · klatki {1} t/min · pętla {2}%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}% na kęsy', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Kadź pośrednia {0} °C · okno 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}% wad', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · zielona cena ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}% · cena ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} z produktów ubocznych', // {0} i biprodukter
'Income ×{0}':'Przychód ×{0}', // Inntekt ×{0}
'{0} queued':'{0} w kolejce', // {0} i kø
'Ironworks':'Wielkie piece', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: zburzono · +{1} t złomu na skład',
'{0} is restarted':'{0}: ponowny rozruch', // {0} startes igjen
'Demolish':'Zburz', // Riv
'Restart':'Uruchom', // Start igjen
'+{0} t scrap':'+{0} t złomu', // +{0} t skrap
'Needed now':'Potrzebne teraz', // Trengs nå
'Locked':'Zablokowane', // Låst
'Locked – a later furnace needs it':'Zablokowane – potrzebne dla późniejszego pieca', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: zakonserwowano na placu rezerwowym – zburz albo zostaw',
'{0} pig iron sold · +{1}':'Sprzedane gąski surówki: {0} · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Idź do sterowni i przejmij piec (+10% mocy)',
'the furnace':'piec', // ovnen
'the caster':'COS', // strengen
'The automation takes over again':'Automatyka znów przejmuje stery', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Sterujesz piecem z pulpitu (+10% mocy, spust od razu)',
'You run the caster from the desk (+15 % casting speed)':'Sterujesz COS z pulpitu (+15% prędkości odlewania)',
'From now on the plant runs from control rooms':'Od teraz hutą kieruje się ze sterowni', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Suwnice, taśmociągi i wózki transportowe przewożą złom, żużel, kęsy i gotowe wyroby. Nikt już nic nie nosi.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Pomocnicy zostają operatorami przy pulpitach. Chodzisz między pulpitami i przejmujesz piec, COS albo suwnicę, dotykając pulpitu – ulepszenia nadal kupujesz na polach.',
'The old plant is still standing, mothballed. Tap to close.':'Stary zakład wciąż stoi, zakonserwowany. Dotknij, żeby zamknąć.',
'MOTHBALLED':'ZAKONSERWOWANE', // LAGT NED
'FURNACE':'PIEC', // OVN
'LADLE CRANE':'SUWNICA LEJNICZA', // ØSEKRAN
'CASTER':'COS', // STRENG
'CRANE PULPIT':'PULPIT SUWNICY', // KRANPULT
'DESK':'PULPIT', // PULT
'LOCKED':'BLOKADA', // LÅST
'Operators {0} of {1}':'Operatorzy {0} z {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{1}: {0} {0|wózek|wózki|wózków}', // {0} vogner ved {1}
'load {0} pcs':'ładunek {0} szt.', // last {0} stk
'upkeep {0}':'utrzymanie {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Zablokowane · żaden piec jeszcze tego nie potrzebuje', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} {0|operator|operatorzy|operatorów}', // {0} operatører
'You are in control':'Ty sterujesz', // Du styrer
'Automatic':'Automatyka', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'Zakonserwowane: {0} · utrzymanie {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'ZSYP', // SJAKT
'charging crane':'suwnica wsadowa', // chargeringskran
'Bottleneck: charging conveyor':'Wąskie gardło: taśmociąg wsadowy', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Wąskie gardło: suwnica wsadowa', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Wąskie gardło: dostawy złomu', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'Suwnica wsadowa układa złom wzdłuż całej strefy załadunku – nikt nie musi nosić złomu.',
'{0} t/min into the furnace':'{0} t/min do pieca', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Złom na wejściu do pieca: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Spaliny przy piecu: ok. {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Spaliny na odciągu: ok. {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Ostatni pomiar: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Czeka na pierwszy pomiar', // Venter på første måling
'{0} readings':'{0} {0|pomiar|pomiary|pomiarów}', // {0} målinger
'Slag {0}/{1}':'Żużel {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Udźwig {0} t', // Løft {0} t
'Crane':'Suwnica', // Kran
'Conveyor':'Taśmociąg', // Bånd
'Preheating':'Podgrzewanie', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · udźwig {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · maks. {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'Suwnica nie nadąża z zapełnianiem linii – kup „Suwnica złomowa” albo „Większy magnes”.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'Linia jest pełna, ale taśmociąg jedzie za wolno – kup „Szybszy taśmociąg wsadowy”.',
'The scrap yard is empty – buy Scrap supply.':'Skład złomu jest pusty – kup „Dostawy złomu”.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Rura osłonowa założona', // Skjermrør på
'Shroud parked':'Rura osłonowa odstawiona', // Skjermrør parkert
'Steel level {0} %':'Poziom stali {0}%', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} {0|kęs|kęsy|kęsów} na chłodni', // {0} emner på kjølesenga
'{0} of {1} strands in use':'Czynne żyły: {0} z {1}', // {0} av {1} strenger i bruk
'ELECTRIC':'ELEKTRYCZNY', // EL-OVN
'BLAST FURNACE':'WIELKI PIEC', // MASOVN
'CLOSED':'ZAMKNIĘTE', // NEDLAGT
'PLOT':'DZIAŁKA', // TOMT
'SCRAP PILE 2':'STERTA ZŁOMU 2', // SKRAPHAUG 2
'BESSEMER':'=', // kart§BESSEMER
'OPEN HEARTH':'MARTENOWSKI', // SM-OVN / kart§SM
'LD CONVERTER':'KONWERTOR', // LD-KONVERTER
'ARC FURNACE':'PIEC ŁUKOWY', // LYSBUEOVN
'UHP ARC FURNACE':'PIEC ŁUKOWY UHP', // UHP-LYSBUEOVN
'CONVEYOR EAF':'PIEC TAŚMOWY', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'PIEC REDUKCYJNY', // EL-RÅJERNSOVN
'Pig iron':'Gąski surówki', // Masseljern
'Ingot':'Wlewek', // Støpeblokk
'Billet':'Kęs', // Emne
'Rebar':'Pręty', // Armeringsstål / Armering
'Quenched rebar':'Pręty hartowane', // Bråkjølt armering
'Wire rod':'Walcówka', // Valstråd
'Rebar mesh':'Siatka zbrojeniowa', // Armeringsnett
'Bent rebar':'Zbrojenie gięte', // Bøyd armering
'Slag (aggregate)':'Żużel (kruszywo)', // Slagg (pukk)
'scrap':'złom', // skrap
'ore':'ruda', // malm
'pig iron':'gąski surówki', // masseljern
'slag':'żużel', // slagg
'electrodes':'elektrody', // elektroder
'moulds':'wlewnice', // kokiller
'hot moulds':'gorące wlewnice', // varme kokiller
'runner bricks':'kształtki syfonowe', // kanalstein
'hot-top compound':'zasypka egzotermiczna', // varmholdsmasse
'ingots':'wlewki', // støpeblokker
'billets':'kęsy', // emner
'rebar':'pręty zbrojeniowe', // armeringsstål / armering
'wire rod':'walcówka', // valstråd
'rebar mesh':'siatka zbrojeniowa', // armeringsnett
'bent rebar':'zbrojenie gięte', // bøyd armering
'bars':'pręty', // stenger
'Bessemer converter':'Konwertor Bessemera', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Piec martenowski (Siemensa-Martina)', // Siemens-Martin-ovn
'LD (BOF) converter':'Konwertor LD (tlenowy)', // LD-konverter
'Electric arc furnace':'Elektryczny piec łukowy', // Lysbueovn
'UHP electric arc furnace':'Piec łukowy UHP', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Piec łukowy z taśmociągiem', // Båndchargert ovn
's blow':'s dmuchu', // s blåsing
'MW gas':'MW gazu', // MW gass
'≈20 min':'=',
'≈8 h':'=', // ≈8 t
'≈40 min':'=',
'≈2 h':'=', // ≈2 t
'<60 min':'=',
'lime/dolomite':'wapno/dolomit', // kalk/dolo
'oxygen':'tlen', // oksygen
'coal':'węgiel', // kull
'coke':'koks', // koks
'hot stoves':'nagrzewnice', // cowpere
'Coke blast furnace':'Wielki piec koksowy', // Koksmasovn
'Electric iron smelter':'Elektryczny piec redukcyjny', // Elektrisk råjernsovn
'Open hearth':'Piec martenowski', // SM-ovn
'Ladle furnace':'Piec kadziowy', // Øseovn
'Caster':'COS', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Ciągłe odlewanie', // Stranggjuting
'Rolling mill':'Walcownia', // Valseverk
'Electric smelter':'Piec redukcyjny', // El-råjernsovn
'Railway':'Kolej', // Jernbane
'Conversion':'Przebudowa', // Omlegging
'Conversion: arc furnace':'Przebudowa: piec łukowy', // Omlegging: lysbueovn
'UHP furnace':'Piec UHP', // UHP-ovn
'Quench line':'Hartownia', // Bråkjøling
'Mesh welding':'Zgrzewanie siatek', // Nettverk
'Conveyor charging':'Piec taśmowy', // Båndchargering
'Cut & bend':'Cięcie i gięcie', // Klipp og bøy
'Quay':'Nabrzeże', // Kai
'Blast furnace & Bessemer':'Wielki piec i Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Surówka i złom ładowane korytami – większe wytopy, ale potrzeba wapna.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Dodatki stopowe i kontrola temperatury w kadzi dają lepszą jakość i wyższą cenę.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Czysty tlen dmuchany z góry przez lancę. Głównie surówka, trochę złomu.',
'Same price, but 97% yield instead of about 85%.':'Ta sama cena, ale uzysk 97% zamiast około 85%.',
'Reheating furnace and rolling line: billets become rebar.':'Piec grzewczy i linia walcownicza: kęsy stają się prętami.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Trzy elektrody Söderberga i zamknięty wierzch. Koks tylko redukuje – energię daje prąd.',
'The train pays more per tonne than the truck.':'Pociąg płaci za tonę więcej niż ciężarówka.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'Wielkie piece zamknięte. Stal powstaje ze złomu w elektrycznym piecu łukowym.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Panele chłodzone wodą, duży transformator, lance O₂ i wdmuch węgla.',
'Quenching gives B500 rebar without expensive alloys.':'Hartowanie daje pręty B500 bez drogich dodatków stopowych.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Blok wykańczający, układacz zwojów i przenośnik chłodzący. Z własną ciężarówką.',
'Wire rod is welded into rebar mesh.':'Z walcówki zgrzewa się siatki zbrojeniowe.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Ciągły załadunek przez tunel podgrzewający, praca z płaską kąpielą.',
'Rebar cut and bent to order for each building project.':'Pręty cięte i gięte na zamówienie dla każdej budowy.',
'Ships pay the best price, for export.':'Statki płacą najlepiej – na eksport.', // Skip gir best pris for eksport.
'More charging boxes':'Więcej koryt wsadowych', // Flere chargeringskasser
'Faster charging conveyor':'Szybszy taśmociąg wsadowy', // Raskere chargeringsbånd
'Wall-mounted injectors':'Wtryskiwacze ścienne', // Veggmonterte injektorer
'Door lance manipulator':'Manipulator lancy drzwiowej', // Dørlansemanipulator
'Bigger charging belt':'Większy taśmociąg wsadowy', // Større chargeringsbånd
'Ready for the next heat':'Gotowy na kolejny wytop', // Klar for neste charge
'The ladle crane is on its way':'Suwnica lejnicza już jedzie', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Gotowe – pełny wsad czeka na piec', // Klar – full charge til ovnen
'The torpedo car is on its way':'Wagon torpedo już jedzie', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Pełna wydajność – wszystko tu jest na maksa', // Full kapasitet – alt her er maks oppgradert
'maglev':'=',
'Zoom in to see and buy upgrades':'Przybliż, żeby zobaczyć i kupić ulepszenia', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'MYCIE', // VASK
'The cleaning crew is on its way: {0}':'Ekipa sprzątająca jedzie: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Czysta huta: +3% przychodu przez 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'Huta jest czysta', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'Huta pracuje na <b>{0}%</b> możliwości pieca',
'Held back by <b class="bad">{0}</b>':'Hamuje: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Hutę hamuje: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Kup <b>{0}</b> ({1}) – to usunie wąskie gardło.',
'Go there':'Idź tam', // Gå dit
'Everything runs, but {0} is waiting':'Wszystko działa, ale czeka: {0}', // Alt går, men {0} venter
'Everything flows':'Wszystko płynie', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Zbieraj na następną budowę: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Ulepsz piec, żeby robić więcej stali.', // Oppgrader ovnen for å lage mer stål.
'holding back':'hamuje', // bremser
'running fine':'idzie dobrze', // går fint
'Buy {0}':'Kup: {0}', // Kjøp {0}
'YOU':'TY', // DEG
'The numbers are tonnes per minute out of each station.':'Liczby to tony na minutę z każdej stacji.',
'Product or money':'Produkt czy pieniądze', // Produkt eller penger
'Simple':'Prosta', // Enkel
'Tiles':'Kafelki', // Fliser
'Works':'Huta', // Verket
'Line':'Linia', // Linje
'Flow width':'Przepływ', // Flytbredde
'Load':'Obciążenie', // Belastning
'Got it':'Jasne', // Skjønner
'You carry {0} of {1}':'Niesiesz {0} z {1}', // Du bærer {0} av {1}
'{0} t in all':'łącznie {0} t', // {0} t til sammen
'Hide':'Ukryj', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Kropki pokazują stan stacji: zielona działa dobrze, żółta na coś czeka, czerwona hamuje całą hutę. Karta na górze mówi, co zrobić.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Jeden kafelek na stację, w kolejności drogi stali. Pasek pokazuje, ile wydajności jest w użyciu.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Hale stoją tak jak w hucie. Kolor pokazuje ich stan, linie – dokąd idzie stal, a kropka to ty.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Grube linie to duży przepływ. Na górze przełączysz produkt i pieniądze.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'Rzeka to stal płynąca przez linię: im szersza, tym więcej przechodzi. Tam, gdzie się zwęża, jest wąskie gardło.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Pełny pasek: stacja pracuje na całego. Prawie pusty: czeka na coś z wcześniejszych stacji.',
'The cleaning crew washes {0} halls':'Ekipa sprzątająca myje {0} {0|halę|hale|hal}', // Vaskelaget vasker {0} haller
'Boss':'Szef', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Szefowie robią obchód huty z notatnikiem. Sami nie pracują, ale na wszystko mają oko.',
'Not enough money ({0})':'Za mało pieniędzy ({0})', // For lite penger ({0})
'Cleans every {0} min':'Sprząta co {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'Nowy zakład zaczyna od poziomu {0}', // Det nye anlegget starter på nivå {0}
'pcs':'szt.', // stk
'+{0}% speed':'+{0}% prędkości', // +{0} % fart
'+{0}% capacity':'+{0}% ładowności', // +{0} % kapasitet
'+{0}% scrap':'+{0}% złomu', // +{0} % skrap
'Fetches by itself':'Pobiera sama', // Henter selv
'boxes':'koryta', // kasser
'+{0}% box':'+{0}% koryta', // +{0} % kasse
'+{0}% bucket':'+{0}% kosza', // +{0} % kurv
'−{0}% time':'−{0}% czasu', // −{0} % tid
'Taps the furnace for you':'Robi spust za ciebie', // Tapper ovnen for deg
'ladles':'kadzie', // øser
'Empties by itself':'Opróżnia się sama', // Tømmer selv
'Refills by itself':'Uzupełnia się sam', // Fyller selv
'Build the plant':'Buduje instalację', // Bygg anlegget
'+{0}% O₂':'=', // +{0} % O₂
'−{0}% kWh/t':'=', // −{0} % kWh/t
'Faster set-up':'Szybsze przygotowanie', // Raskere oppsett
'Less crop loss':'Mniej odpadu z głowy', // Mindre kapp
'+{0}% yield':'+{0}% uzysku', // +{0} % utbytte
'Sequence casting':'Odlewanie sekwencyjne', // Sekvensstøping
'Moves by itself':'Przewozi sama', // Flytter selv
'Roller table':'Samotok', // Rullebane
'+{0}% price':'+{0}% ceny', // +{0} % pris
'+{0}% all buyers':'+{0}% u wszystkich kupców', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0}% prędkości walcowania', // +{0} % valsefart
'+{0}% power':'+{0}% mocy', // +{0} % effekt
'+{0}% hot metal':'+{0}% surówki', // +{0} % råjern
'+{0}% ore':'+{0}% rudy', // +{0} % malm
'cars':'wagony', // vogner
'{0} → {1}% iron':'{0} → {1}% żelaza', // {0} → {1} % jern
'Hot metal':'Surówka', // Råjern
'Casting':'Odlewa', // Støping / Støper
'Mill program':'Program walcowni', // Valseprogram
'Auto':'=',
'Ingots':'Wlewki', // Blokk / Støpeblokker
'Both':'Oba', // Begge
'Melt shop':'Stalownia', // Stålverk
'Sale':'Sprzedaż', // Salg
'ONWARD':'DALEJ', // VIDERE
'Build: {0}':'Zbuduj: {0}', // Bygg: {0}
'New Mill':'Nowa huta', // Nytt verk
'Helpers {0} of {1}':'Pomocnicy {0} z {1}', // Hjelpere {0} av {1}
'MAX':'MAKS', // MAKS
'Level {0}/{1}':'Poziom {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Faza {0} · nowa stacja', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} know-how', // +{0} ekspertise
'Earn {0} in total':'Zarób łącznie {0}', // Tjen {0} totalt
'TAP':'SPUST', // TRYKK / TAPP
'NEXT':'DALEJ', // NESTE
'READY':'GOTOWE', // KLAR
'The charging area is full':'Strefa wsadu jest pełna', // Chargeringen er full
'Nowhere to deliver':'Nie ma gdzie tego oddać', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Kadź żużlowa pełna – piec stoi!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – GOTOWE!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Stal gotowa! Wejdź na SPUST', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Wytop {0}: {1} t stali', // Charge {0}: {1} t stål
'Quality ×{0}':'Jakość ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Stal została w kanałach: −{0}%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} {0|wlewek|wlewki|wlewków}', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Suwnica rudy sama pobiera teraz rudę.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Suwnica złomowa sama pobiera teraz złom.', // Skrapkranen henter skrap selv.
'{0} – bought!':'Kupiono: {0}!', // {0} – kjøpt!
'New furnace: {0}!':'Nowy piec: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Bez energii z zewnątrz – ciepło daje utlenianie',
'tap-to-tap {0} in real life':'od spustu do spustu w rzeczywistości: {0}', // tap-til-tap {0}
'needs {0}':'potrzebne: {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'Wsad: {0}–{1}% surówki, reszta złom',
'New iron furnace: {0}!':'Nowy piec do surówki: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'Zbudowano: {0}!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'Przebudowa: wielkie piece zamknięte – od teraz tylko złom i łuk elektryczny',
'{0} pig iron are ready for sale at the ore train':'Gąski surówki przy pociągu z rudą, gotowe do sprzedaży: {0}',
'The ore helpers get new jobs · +{0} refunded':'Pomocnicy od rudy dostają nową pracę · zwrot +{0}', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Nowa huta! Przychód ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Zaczęto nową grę', // Nytt spill startet
'No empty ladle under the tap':'Pod spustem nie ma pustej kadzi', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Pod spustem potrzebna pusta kadź', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Poziom huty {0}! Premia +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'Suwnica znów pracuje sama', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Sterujesz: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Pod twoją nieobecność: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Nowa huta! Zaczynasz teraz od samej rudy: wielki piec, wagony torpedo i konwertor Bessemera.',
'Starting bonus from your previous mill: +{0}':'Premia na start z poprzedniej huty: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Faza 1: wielki piec i konwertor Bessemera', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Dotknij czegokolwiek, żeby zobaczyć opis', // Trykk på hva som helst for en forklaring
'All rights reserved':'Wszelkie prawa zastrzeżone', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Przytrzymaj palec na czymkolwiek, żeby zobaczyć opis', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Dotknij, żeby iść · przesuń, żeby się rozejrzeć', // Trykk for å gå · sveip for å se deg rundt
'presents':'przedstawia', // presenterer
'Drag anywhere to walk':'Przeciągnij gdziekolwiek, żeby iść', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Wąskie gardło: złom do pieca', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Koryto na złom pełne (trochę złomu chłodzącego)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Wsad pełny', // Chargering full
'Bottleneck: ladle ({0})':'Wąskie gardło: kadź ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Wąskie gardło: kadź', // Flaskehals: øse
'ingot casting':'odlewanie wlewków', // blokkstøping
'caster':'COS', // streng
'ladle furnace':'piec kadziowy', // øseovn
'queue':'kolejka', // kø
'crane':'suwnica', // kran
'Ready – step on TAP':'Gotowe – wejdź na SPUST', // Klar – gå på TAPP
'Bottleneck: {0}':'Wąskie gardło: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Wąskie gardło – brakuje: {0}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Czeka na elektrody', // Venter på elektroder
'Hot metal goes to sale (switch)':'Surówka idzie na sprzedaż (przełącznik)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Czeka na surówkę', // Venter på råjern
'Bottleneck: the furnace':'Wąskie gardło: piec', // Flaskehals: ovnen
'Waiting for scrap':'Czeka na złom', // Venter på skrap
'Waiting for an empty ladle':'Czeka na pustą kadź', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Wąskie gardło: czeka na kadź', // Flaskehals: venter på øse
'Charging':'Załadunek', // Chargerer
'Refining':'Rafinacja', // Raffinerer
'Tapping soon':'Zaraz spust', // Tapper snart
'Tapping':'Spust', // v§Tapper
'Blowing':'Dmuch', // Blåser
'Switch: hot metal to sale':'Przełącznik: surówka na sprzedaż', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Wąskie gardło: ruda do pieca', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Wąskie gardło: wagony torpedo', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Wąskie gardło: moc pieca (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Wąskie gardło: wielki piec', // Flaskehals: masovnen
'Waiting for ore':'Czeka na rudę', // Venter på malm
'Surplus is cast into pig iron':'Nadwyżka idzie na gąski surówki', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Czeka na wagon torpedo', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min surówki', // {0} t/min råjern
'Missing {0}':'Brakuje: {0}', // Mangler {0}
'Supply OK':'Zaopatrzenie OK', // Nok forsyning
'Missing {0} plant':'Brak instalacji: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Wąskie gardło: suwnica lejnicza', // Flaskehals: øsekranen
'Treating':'Obróbka', // Behandler
'Bottleneck: ladle furnace':'Wąskie gardło: piec kadziowy', // Flaskehals: øseovn
'Waiting for steel':'Czeka na stal', // Venter på stål
'No moulds!':'Brak wlewnic!', // Mangler kokiller!
'Bottleneck: ingot casting':'Wąskie gardło: odlewanie wlewków', // Flaskehals: blokkstøping
'Bottom pouring':'Odlewanie syfonowe', // Stigstøper
'The switch is set to Caster':'Przełącznik stoi na: COS', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto: stal idzie do COS', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto: bierze nadwyżkę', // Auto: tar overskuddet
'ladle car':'wóz kadziowy', // øsevogn
'Ladle car on its way':'Wóz kadziowy już jedzie', // Øsevogna kommer
'Under the tap – filling':'Pod spustem – napełnia się', // Under tappen – fylles
'Under the tap – ready':'Pod spustem – gotowa', // Under tappen – klar
'Under the tap':'Pod spustem', // Under tappen
'To the ladle furnace':'Do pieca kadziowego', // Kjører til øseovnen
'In the ladle furnace':'W piecu kadziowym', // I øseovnen
'To the ladle stand':'Na stojak kadzi', // Kjører til øsestolen
'Picking up an empty ladle':'Odbiera pustą kadź', // Henter tom øse
'Empty ladle to the tap':'Pusta kadź pod spust', // Kjører tom øse til tappen
'{0} % busy':'{0}% zajęcia', // {0} % i bruk
'on the ladle stand':'na stojaku kadzi', // på øsestolen
'on the ladle car':'na wozie kadziowym', // på øsevogna
'Bottleneck: strands':'Wąskie gardło: żyły', // Flaskehals: strenger
'Casting · {0} strands':'Odlewa · {0} {0|żyła|żyły|żył}', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Odlewa · {0} {0|żyła|żyły|żył} · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} z {1} {1|żyły|żył|żył} · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Prędkość odlewania {0} m/min ({1}% maks.)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Czeka na suwnicę lejniczą', // Venter på øsekranen
'The switch is set to Ingots':'Przełącznik stoi na: Wlewki', // Bryteren står på Blokk
'Bottleneck':'Wąskie gardło', // Flaskehals
'Mill program: Rebar':'Program walcowni: pręty', // Valseprogram: Armering
'Mill program: Wire rod':'Program walcowni: walcówka', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Kęsy idą na sprzedaż (menu)', // Emner går til salg (meny)
'Carry {0} here':'Przynieś tutaj: {0}', // Bær {0} hit
'Waiting for {0}':'Czeka na: {0}', // Venter på {0}
'the skip':'skip', // skipet
'the ore train':'pociąg z rudą', // malmtoget
'the charging area':'strefa wsadu', // chargeringen
'the electrode rack':'stojak na elektrody', // elektrodestativet
'the bottom plate':'płyta syfonowa', // bunnplata
'the mould store':'magazyn wlewnic', // kokillelageret
'the slag yard':'plac żużlowy', // slaggplassen
'the truck':'ciężarówka', // lastebilen
'truck 2':'ciężarówka 2', // lastebil 2
'the train':'pociąg', // toget
'the quay':'nabrzeże', // kaia
'the reheating furnace':'piec grzewczy', // gjennomvarmingsovnen
'the mesh welder':'zgrzewarka siatek', // nettverket
'cut & bend':'cięcie i gięcie', // klipp og bøy
'Carry {0} to {1}':'Zanieś: {0} → {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'W wielkim piecu brakuje rudy', // Masovnen mangler malm
'The furnace is out of scrap':'W piecu brakuje złomu', // Ovnen mangler skrap
'The furnace is out of electrodes':'W piecu brakuje elektrod', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Weź ze składu rudy: {0}', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Weź ze sterty złomu: {0}', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Weź z magazynu wlewnic: {0}', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Weź z płyty syfonowej: {0}', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Weź z kadzi żużlowej: {0}', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Weź z magazynu: {0}', // Hent {0} fra lageret
'Fetch {0}':'Weź: {0}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Wejdź na <span>SPUST</span>, żeby spuścić stal', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Sprzedaj wlewki przy <span>ciężarówce</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Ustaw wlewnice na <span>płycie syfonowej</span>',
'Carry hot moulds to the <span>mould store</span>':'Zanieś gorące wlewnice do <span>magazynu wlewnic</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Wsyp rudę do <span>skipu</span> – pojedzie na górę wielkiego pieca',
'Put the scrap in the <span>{0}</span>':'Załaduj złom: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'koryto na złom', // skrapkassa
'charging boxes':'koryta wsadowe', // chargeringskassene
'Pick up the <span>ingots</span>':'Zabierz <span>wlewki</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Odlewanie syfonowe: stal podnosi się we wlewnicach!',
'The stripper crane lifts off the moulds':'Suwnica striperowa zdejmuje wlewnice', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Wlewki krzepną …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Weź rudę ze <span>składu rudy</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Weź złom ze <span>sterty złomu</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'Stal płynie do kadzi!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Konwertor się przechyla: wchodzi złom i <span>surówka</span>',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Konwertor przedmuchuje surówkę powietrzem … <span>{0} °C</span>',
'Taking a sample …':'Pobieranie próbki …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Czeka na <span>surówkę</span> z wielkiego pieca (gotowe {0} t)',
'Refining … <span>{0} °C</span>':'Rafinacja … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Piec topi … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Piec buforowy czeka na stal z instalacji',
'The induction furnace is waiting for iron plates':'Piec indukcyjny czeka na płyty żelaza',
'The holding furnace is filling … <span>{0} %</span>':'Piec buforowy się napełnia … <span>{0}%</span>',
'Goal: <span>New Mill</span> is ready':'Cel: <span>Nowa huta</span> jest gotowa', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Cel: zarób {0} → <span>Nowa huta</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Cel: zbuduj <span>{0}</span> – wejdź na pole',
'Goal: earn {0} → <span>{1}</span>':'Cel: zarób {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Piec jest gotowy – wejdź na SPUST', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'Kadź żużlowa jest pełna! Najpierw: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Piec stoi!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'Kadź żużlowa jest pełna – zanieś żużel na plac żużlowy',
'fixes the bottleneck':'usuwa wąskie gardło', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Nowa stacja gotowa – ulepsz ją: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Kup: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Odbierz: {0} ({1})', // Hent {0} ved {1}
'Next: {0} – {1}':'Dalej: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Wszystko zbudowane! Zarób, ile się da.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Faza {0} · Poziom {1}', // Fase {0} · Nivå {1}
'charging':'załadunek', // chargerer
'blowing {0}%':'dmuch {0}%', // blåser {0} %
'waiting for hot metal':'czeka na surówkę', // venter på råjern
'refining':'rafinacja', // raffinerer
'tapping soon':'zaraz spust', // tapper snart
'tapping':'spust', // tapper
'hot metal {0} t':'surówka {0} t', // råjern {0} t
'Release {0}':'Puść: {0}', // Slipp {0}
'Drive {0}':'Steruj: {0}', // Styr {0}
'scrap crane':'suwnica złomowa', // skrapkran
'ore crane':'suwnica rudy', // malmkran
'ladle crane':'suwnica lejnicza', // øsekran
'magnet crane':'suwnica magnesowa', // magnetkran
'double load':'podwójny ładunek', // dobbel last
'faster':'szybciej', // raskere
'Sound':'Dźwięk', // Lyd
'Machines & footsteps':'Maszyny i kroki', // Maskinlyd og skritt
'Vibration':'Wibracje', // Vibrasjon
'On':'Tak', // På
'Off':'Nie', // Av
'Automatic transport: onward or sale':'Transport automatyczny: dalej czy sprzedaż', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Pomocnicy wożą na', // Hjelpere leverer til
'Best price':'Najlepsza cena', // Beste pris
'Truck':'Ciężarówka', // Lastebil
'Train':'Pociąg', // Tog
'Prices per tonne (truck)':'Ceny za tonę (ciężarówka)', // Priser per tonn (lastebil)
'Statistics':'Statystyki', // Statistikk
'Reset the game':'Zresetuj grę', // Nullstill spillet
'Reset':'Resetuj', // Nullstill
'Delete everything?':'Usunąć wszystko?', // Slette alt?
'Yes, delete':'Tak, usuń', // Ja, slett
'Cancel':'Anuluj', // Avbryt
'Menu':'=', // Meny
'Zoom out':'Oddal', // Zoom ut
'Zoom in':'Przybliż', // Zoom inn
'Hot metal → melt shop':'Surówka → stalownia', // Råjern → stålverket
'Billets → reheating':'Kęsy → piec grzewczy', // Emner → gjennomvarming
'Rebar → cut & bend':'Pręty → cięcie i gięcie', // Armering → klipp og bøy
'Quench → cut & bend':'Hartownia → cięcie i gięcie', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Walcówka → siatki', // Valstråd → nettverk
'Onward':'Dalej', // Videre
'special steel':'stal specjalna', // spesialstål
'locked':'zablokowane', // låst
'Delivering to the {0} now · ×{1} the truck price':'Teraz odbiera: {0} · ×{1} ceny ciężarówki',
'truck':'ciężarówka', // lastebil
'train':'pociąg', // tog
'quay':'nabrzeże', // kai
'Play time':'Czas gry', // Spilletid
'Furnace':'Piec', // Ovn
'{0} t made':'wyprodukowano {0} t', // {0} t laget
'Heats tapped':'Spuszczone wytopy', // Charger tappet
'Scrap melted':'Stopiony złom', // Skrap smeltet
'Billets':'Kęsy', // Emner
'Ingot yield':'Uzysk wlewków', // Utbytte blokk
'Sold':'Sprzedane', // Solgt / Selges
'Income':'Przychód', // Inntekt
'Earned in total':'Zarobiono łącznie', // Tjent totalt
'Expertise':'Know-how', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Ta huta musi zarobić więcej. Zarób łącznie <b>{0}</b>, żeby zdobyć pierwszy punkt know-how.',
'Start a New Mill?':'Zacząć nową hutę?', // Start nytt verk?
'Start New Mill':'Zacznij nową hutę', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Budujesz nową hutę od zera. Dostajesz <b>+{0} know-how</b> – cały przychód będzie <b>×{1}</b> na stałe.<br>Pieniądze, stacje i ulepszenia zostaną wyzerowane.',
'How to play':'Jak grać', // Slik spiller du
'Show':'Pokaż', // Vis
'Start':'=',
'Share anonymous play stats':'Udostępniaj anonimowe statystyki gry', // Del anonym spillstatistikk
'Feedback':'Opinia', // Tilbakemelding
'Send':'Wyślij',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Przejmujesz małą hutę: wielki piec koksowy i konwertor Bessemera.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Noś rudę i złom, stawaj na polach, żeby kupować ulepszenia i zatrudniać pomocników.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Rozwijaj hutę przez ponad dwa wieki hutnictwa – od 1880 roku aż po Księżyc i asteroidy.',
'MAP':'MAPA', // KART
'Map':'Mapa', // Kart
'Map of the line':'Mapa linii', // Kart over linja
'Map of the production line':'Mapa linii produkcyjnej', // Kart over produksjonslinja
'Map view':'Widok mapy', // Kartvisning
'Product flow':'Przepływ produktów', // Produktflyt
'Money flow':'Przepływ pieniędzy', // Pengeflyt
'Close the map':'Zamknij mapę', // Lukk kartet
'Close':'Zamknij', // Lukk
'The line from scrap to sale':'Linia od złomu do sprzedaży', // Linja fra skrap til salg
'Fit the map':'Dopasuj mapę', // Tilpass kartet
'Ore yard':'Skład rudy', // Malmlager
'Iron furnace':'Piec do surówki', // Råjernsovn
'Lime / dolo':'Wapno / dolomit', // Kalk / dolo
'Scrap yard':'Skład złomu', // Skrapplass
'Ingot casting':'Odlewanie wlewków', // Blokkstøping
'Reheating':'Piec grzewczy', // Gjennomvarming
'LD (BOF)':'LD', // kart§LD
'EAF':'Łukowy', // kart§EAF
'UHP EAF':'Łukowy UHP', // kart§UHP EAF
'BLAST FURN.':'WIELKI PIEC', // kart§MASOVN
'EL. SMELTER':'REDUKCYJNY', // kart§EL-RÅJERN
'Ore':'Ruda', // Malm
'Hot metal (liquid)':'Surówka (ciekła)', // Råjern (flytende)
'Scrap':'Złom', // Skrap
'Liquid steel':'Ciekła stal', // Flytende stål
'Slag':'Żużel', // Slagg
'closed':'zamknięte', // nedlagt
'next build':'następna budowa', // neste bygg
'next · {0}':'dalej · {0}', // neste · {0}
'{0} to run':'koszt {0}', // {0} drift
'out {0} t/min':'wyjście {0} t/min', // ut {0} t/min
'bottleneck':'wąskie gardło', // flaskehals
'truck · train · quay':'ciężarówka · pociąg · nabrzeże', // bil · tog · kai
'truck · train':'ciężarówka · pociąg', // bil · tog
'per min':'na min',
'not built':'nie zbudowano', // ikke bygget
'BOTTLENECK':'WĄSKIE GARDŁO', // FLASKEHALS
'WAITING':'CZEKA', // VENTER
'measured · rolling average · per game minute':'pomiar · średnia krocząca · na minutę gry', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Przychód <b>{0}</b> · Topienie <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'brak wąskiego gardła', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Wąskie gardło: {0} – za mała wydajność', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'Wielkie piece zamknięto przy przebudowie. Stal powstaje teraz ze złomu.',
'{0} pig iron are left for sale.':'Gąski surówki, które zostały do sprzedaży: {0}.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Następna budowa: <b>{0}</b> · {1}. Buduje się na polu na działce.',
'Capacity':'Wydajność', // Kapasitet
'{0} t/min of steel':'{0} t/min stali', // {0} t/min stål
'Furnace wants':'Piec chce', // Ovnen vil
'{0} t/min while melting':'{0} t/min podczas topienia', // {0} t/min når den smelter
'Avg. use':'Śr. zużycie', // Snitt bruk
'Running cost':'Koszt pracy', // Drift
'{0} · paid once':'{0} · płatne raz', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Kiedy piec topi albo dmucha, potrzebuje więcej, niż instalacja może dać, więc zwalnia. Średnia jest niższa, bo piec też się ładuje i robi spust. Ulepsz instalację co najmniej do {0} t/min.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'Instalacja nadąża za piecem. Średnia jest niższa niż wydajność, bo piec też się ładuje i robi spust.',
'nothing yet':'na razie nic', // ingenting ennå
'Total':'Razem', // Sum
'{0} · {1} from {2}':'{0} · {1} z: {2}', // {0} · {1} fra {2}
'missing':'brakuje', // mangler
'In':'Wejście', // Inn
'Out':'Wyjście', // Ut
'Value in {0} → out {1}':'Wartość na wejściu {0} → na wyjściu {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Wykorzystanie', // Utnyttelse
'Helpers':'Pomocnicy', // Hjelpere
'{0} of {1}':'{0} z {1}', // {0} av {1}
'Upgr.':'Ulepsz.', // Oppgr.
'can be bought':'do kupienia', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Każde ulepszenie ma na stacji własne pole – kolejność wybierasz ty. Zablokowane = pojawi się z późniejszym piecem albo nowym budynkiem.',
'BUCKET':'KOSZ', // KURV
'BOXES':'KORYTA', // KASSER
'SCRAP':'ZŁOM', // SKRAP
'BELT':'TAŚMOCIĄG', // BÅND
'AUTO':'=',
'ORE':'RUDA', // MALM
'TRAIN':'POCIĄG', // TOG
'QUAY':'NABRZEŻE', // KAI
'SLAG':'ŻUŻEL', // SLAGG
'PLATE':'PŁYTA',
'BILLETS':'KĘSY', // EMNER
'COILS':'KRĘGI', // KVEILER
'BARS':'PRĘTY', // STENGER
'ELECTRODES':'ELEKTRODY', // ELEKTRODER
'RUNNER BRICKS':'KSZTAŁTKI', // KANALSTEIN
'HOT-TOP':'ZASYPKA', // HETTEPULVER
'Runner bricks ready':'Kształtki gotowe', // Kanalstein klar
'Laying runners …':'Układanie kanałów …', // Murer kanaler …
'MOULDS · {0} ready':'WLEWNICE · gotowe: {0}', // KOKILLER · {0} klare
'{0} cooling':'{0} stygnie', // {0} kjøles
'{0} hot':'{0} gorące', // {0} varme
'HOT METAL':'SURÓWKA', // RÅJERN
'COKE IS BOUGHT IN':'KOKS Z ZAKUPU', // KOKS KJØPES INN
'COLD BLAST':'ZIMNY DMUCH', // KALDBLÅST
'SKIP':'=',
'CRANE DRIVER':'SUWNICOWY', // KRANFØRER
'OPERATOR':'=', // OPERATØR
'TAPPER':'WYTAPIACZ',
'STOPPED':'STOP', // STOPP
'TAPPING':'SPUST', // v§TAPPER
'BOILING':'WRZENIE', // KOKER
'SAMPLE':'PRÓBKA', // PRØVE
'HEATING':'GRZANIE', // VARMER
'SUPPLY':'DOSTAWY', // FORSYNING
'CHARGING':'ZAŁADUNEK', // CHARGERER
'BLOWING':'DMUCH', // BLÅSER
'MELTING':'TOPIENIE', // SMELTER
'IRON?':'SURÓWKA?', // RÅJERN?
'LOADING':'NALEWANIE', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'Konwertor LD', // fase§LD-konverter
'El. smelter':'Piec redukcyjny', // fase§El-råjernsovn
'next: {0}':'dalej: {0}', // neste: {0}
'{0} of {1} t/min':'{0} z {1} t/min', // {0} av {1} t/min
'paid {0}':'zapłacono {0}', // betalt {0}
'Now: {0}':'Teraz: {0}', // Nå: {0}
'Filled {0}/{1} t':'Napełnienie {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Cena: ciężarówka ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} do odbioru', // {0} å hente
'{0} of {1} electrodes':'Elektrody: {0} z {1}', // {0} av {1} elektroder
'Moulds {0}/{1}':'Wlewnice {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'gotowe: {0} · stygnie: {1}', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Kolejka {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Kadź żużlowa {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} w magazynie', // {0} på lager
'{0} cars':'{0} {0|wagon|wagony|wagonów}', // {0} vogner
'{0} car':'{0} wagon', // {0} vogn
'Needs {0}.':'Potrzebne: {0}.', // Trenger {0}.
'in the furnace {0} t':'w piecu {0} t', // i ovnen {0} t
'scrap bucket':'kosz wsadowy', // skrapkurv
'Charging conveyor':'Taśmociąg wsadowy', // Chargeringsbånd
'waiting':'czeka', // venter
'filling':'napełnia się', // fylles
'waiting for the crane':'czeka na suwnicę', // venter på kranen
'being lifted':'w powietrzu', // løftes
'in the ladle furnace':'w piecu kadziowym', // i øseovnen
'on the ladle turret':'na obrotnicy kadzi', // på øsetårnet
'casting':'odlewa', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Plansza gry Molten Mill. Przeciągnij albo użyj strzałek, żeby chodzić. Stawaj na polach, żeby kupować. Dotykaj rzeczy, żeby zobaczyć opis.',
'CLEARED SITE':'PUSTY PLAC', // RYDDET TOMT
'Cleared site':'Pusty plac', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Stał tu stary zakład. Rozebrano go i uporządkowano działkę – trawnik, drzewa i ławki w czasach stalowni, pole paneli słonecznych w przyszłości. Teraz nic tu nie pracuje.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Stare piece rozebrano – działki są teraz pustymi placami · +{0} t złomu',
'Paid back for demolition · +{0}':'Zwrot za rozbiórkę · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Oferta kontraktu', // Kontrakttilbud
'Reward {0}':'Nagroda {0}', // Belønning {0}
'reputation':'reputacja', // omdømme
'Decline':'Odrzuć', // Avslå
'Accept':'Przyjmij', // Godta
'Deliver {0} t of {1} within {2} min':'Dostarcz {0} t w {2} min: {1}', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Pilne: {0} t w {2} min, {1}', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Wyślij {0} t morzem w {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Wysłano morzem', // Skipet ut
'Contract complete!':'Kontrakt wykonany!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 reputacji · teraz {0} (+{1}% cen sprzedaży)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Kontrakt wygasł – bez kary', // Kontrakten gikk ut – ingen straff
'Reputation':'Reputacja', // Omdømme
'sale prices':'ceny sprzedaży', // salgspris
'Contracts':'Kontrakty', // Kontrakter
'MOON BASE':'BAZA KSIĘŻYCOWA', // MÅNEBASE
'ASTEROID REFINERY':'RAFINERIA ASTEROID', // ASTEROIDERAFFINERI
'MAGLEV':'=',
'Strip casting':'Odlewanie taśm', // Båndstøping / fase§Båndstøping
'Maglev freight':'Transport maglev', // Maglev-frakt
'Moon base':'Baza księżycowa', // Månebase
'Asteroid refinery':'Rafineria asteroid', // Asteroideraffineri
'Strip caster':'Odlewarka taśm', // Båndstøpeanlegg
'Endless rolling':'Walcowanie bez końca', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Linia walcowania bez końca', // Endeløs valselinje
'Maglev':'=',
'Maglev terminal':'Terminal maglev', // Maglev-terminal
'Spaceport':'Kosmodrom', // Romhavn
'Solar mirrors':'Zwierciadła słoneczne', // Solspeil / fase§Solspeil
'Solar mirror array':'Pole zwierciadeł słonecznych', // Solspeilfelt
'Asteroids':'Asteroidy', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Płyty żelaza topi indukcyjna kadź pośrednia, a dwie chłodzone taśmy stalowe odlewają z nich cienką taśmę – w kilka minut prosto na krąg.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Klatki na linii walcują taśmę bez końca do końcowej grubości. Cieńsze kręgi mają lepszą cenę.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Eksport przejmują kapsuły towarowe, które lewitują magnetycznie w tunelu o niskim ciśnieniu. Wszystko sprzedaje się po cenie maglev.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Stanowisko startowe dla promów wielokrotnego użytku. Stąd buduje się i zaopatruje bazę na Księżycu.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Na Księżycu prąd topi i rozkłada regolit: żelazo zbiera się na katodzie, tlen na anodzie. Z żelaza powstaje stal kosmiczna.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Lasery tną asteroidę z żelaza i niklu, magnesy oddzielają metal, a indukcja go topi – wszystko na energii słonecznej.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Ogromne pole zwierciadeł skupia światło słońca na rafinerii: piece indukcyjne mają 50% więcej mocy. Huta jest kompletna.',
'Steel coil':'Krąg stalowy', // Stålkveil
'Space-grade steel':'Stal kosmiczna', // Romstål
'Asteroid nickel steel':'Stal niklowa z asteroidy', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Czeka na płyty z hali wanien', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Wąskie gardło: odlewarka taśm', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Wąskie gardło: indukcyjna kadź pośrednia', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Wąskie gardło: zwijarki', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min taśmy w kręgach · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Wąskie gardło: energia słoneczna', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Wąskie gardło: koparki regolitu', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Wąskie gardło: lądowniki towarowe', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min stali kosmicznej · {1} {1|reaktor|reaktory|reaktorów}', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Wąskie gardło: lasery tnące', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Wąskie gardło: separatory magnetyczne', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Wąskie gardło: piece indukcyjne', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Wąskie gardło: holowniki powrotne', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min stali niklowej', // {0} t/min nikkelstål
'{0} flights/min':'{0} {0|lot|loty|lotów|lotu}/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Gotowe – czeka na bazę księżycową', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Cena maglev: ciężarówka ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'zwijarki', // haspler
'reactors':'reaktory', // reaktorer
'+{0}% freight':'+{0}% przewozów', // +{0} % frakt
'Plates {0}/{1} t':'Płyty {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} {0|klatka walcownicza|klatki walcownicze|klatek walcowniczych}', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} {0|klatka walcownicza|klatki walcownicze|klatek walcowniczych} – następne jest walcowanie bez końca', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'ciężarówka · pociąg · nabrzeże · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 lat stali – od Bessemera do asteroid',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Każdy zbudowany piec wciąż stoi – od konwertora Bessemera z 1880 do pieca indukcyjnego z 2050 roku. Teraz żelazo pochodzi z Księżyca i asteroid.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Płyty żelaza z hali wanien topią się w indukcyjnej kadzi pośredniej i między dwiema chłodzonymi wodą taśmami stalowymi zmieniają się w taśmę grubości kilku milimetrów – od ciekłej stali do kręgu w kilka minut.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'Odlewarka jest dużo mniejsza niż zwykły COS i odlewa znacznie szybciej. Kręgi stalowe płacą lepiej niż pręty. Linia zabiera płyty przed wagonami, więc dokup wanny do elektrolizy.',
'The new line stands in a new area below the works. Tap to close.':'Nowa linia stoi na nowym terenie poniżej huty. Dotknij, żeby zamknąć.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Kapsuły towarowe unoszą się na magnesach w tunelu o niskim ciśnieniu – prawie bez oporu powietrza. Tysiące kontenerów dziennie i żadnych szyn do zużycia.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Cały eksport jedzie teraz maglevem po lepszej cenie niż statkiem. Szybsze kapsuły i próżnia w tunelu dokładają jeszcze więcej.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Ciężarówka wozi teraz towar do terminalu. Dotknij, żeby zamknąć.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Na Księżycu wydobywa się i topi regolit. Prąd rozkłada stopioną skałę: żelazo i krzem zbierają się na katodzie, a tlen uchodzi przy anodzie.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Z żelaza powstaje stal kosmiczna na budowy na orbicie, a z tlenu paliwo rakietowe. Lądowniki towarowe zwożą stal do kosmodromu.',
'The base is run from the lunar operations room. Tap to close.':'Bazą kierujesz z centrum Księżyca. Dotknij, żeby zamknąć.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Lasery tną asteroidę z żelaza i niklu. Magnesy oddzielają metal od skały, a piece indukcyjne robią z niego stal niklową.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Wszystko działa na energii słonecznej. Holowniki powrotne przywożą metal. Zbuduj pole zwierciadeł słonecznych, żeby ukończyć hutę.',
'The refinery is run from the asteroid operations room. Tap to close.':'Rafinerią kierujesz z centrum asteroidy. Dotknij, żeby zamknąć.',
'Battery saver':'Oszczędzanie baterii', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 klatek na sekundę i nieco mniej ostry obraz. Bateria starcza na dłużej.',
// ---- menus and cards ----
'MARS':'=',
'Travel':'Podróż',
'City ship':'Statek-miasto',
'income':'przychód',
'Production route':'Trasa produkcji',
'Buy pads – what they mean':'Pola zakupu – co znaczą',
'Double income forever':'Podwójny przychód na zawsze',
'Buy':'Kup',
'✓ Owned':'✓ Kupione',
'Restore purchases':'Przywróć zakupy',
'Restore':'Przywróć',
'Privacy choices (ads)':'Prywatność reklam',
'Open':'Otwórz',
'Your stats':'Twoje statystyki',
'Language':'Język',
'Zoom':'Powiększenie',
'Backup & restore code':'Kopia i kod przywracania',
'Goal: fly to <b>Mars</b>':'Cel: leć na <b>Marsa</b>',
'The ship is ready at the spaceport':'Statek jest gotowy w kosmodromie',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Ty wybierasz, dokąd idzie stal. Zmień to tutaj – część tras ma też zielony przełącznik w hucie.',
'Later in the game you can choose where the steel goes – the choices show up here.':'W dalszej grze wybierzesz, dokąd idzie stal – opcje pojawią się tutaj.',
'NEW':'NOWE',
'You can choose the production route':'Możesz wybrać trasę produkcji',
'New choice: {0}':'Nowy wybór: {0}',
'You decide where the steel goes.':'Ty decydujesz, dokąd idzie stal.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Zmienisz to w każdej chwili w menu <b>Produkcja</b> – albo stając na zielonym przełączniku w hucie.',
'Change it any time in the menu under <b>Production</b>.':'Zmienisz to w każdej chwili w menu <b>Produkcja</b>.',
'Show me':'Pokaż',
'Later':'Później',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Co się rusza: przerywana ramka powoli krąży wokół każdego nieukończonego pola. Pulsuje tylko żółty pierścień (możesz kupić), a DALEJ lekko miga. Pola, na którym rusza się tylko ramka, nie można jeszcze kupić.',
// ---- Mars ----
'Better everything {0}':'Wszystko lepsze {0}',
'Mars: {0}':'=',
'Mars: {0}!':'=',
'Everything on Mars is 40 % faster':'Wszystko na Marsie działa o 40% szybciej',
'Goal reached: {0} people':'Cel osiągnięty: {0} {0|osoba|osoby|osób}',
'{0} people live on Mars! +{1} rare metal':'Na Marsie {0|mieszka|mieszkają|mieszka} już {0} {0|osoba|osoby|osób}! +{1} rzadkiego metalu',
'The rover found: {0}':'Znalezisko łazika: {0}',
'The rover is back':'Łazik wrócił',
'+{0} rare metal':'+{0} rzadkiego metalu',
'{0}× {1}':'=',
'Robots work while you are away. Get the Ore line and the Steel line':'Pod twoją nieobecność pracują roboty. Zdobądź „Linia rudy” i „Linia stali”',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> stali na Marsie',
'<b>+{0}</b> steel':'<b>+{0}</b> stali',
'<b>+{0}</b> people':'<b>+{0}</b> {0|osoba|osoby|osób}',
'Back on Mars':'Znów na Marsie',
'Mars worked for {0} while you were away:':'Mars pracował bez ciebie przez {0}:',
'While you were away:':'Pod twoją nieobecność:',
'OK':'=',
'Welcome to Mars!':'Witaj na Marsie!',
'Money is no use here. Build with what you find':'Pieniądze tu nie działają. Buduj z tego, co znajdziesz',
'+{0} steel':'+{0} stali',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Czyste panele! Wszystko na Marsie działa 2× szybciej przez 90 sekund',
'Rover':'Łazik',
'Call a ship':'Wezwij statek',
'A ship from Earth: +{0} people and {1} rare metal':'Statek z Ziemi: +{0} {0|osoba|osoby|osób} i {1} rzadkiego metalu',
'{0}: everything flows by itself now!':'{0}: teraz wszystko płynie samo!',
'{0} level {1}: twice as much!':'{0}, poziom {1}: dwa razy więcej!',
'{0} built!':'Zbudowano: {0}!',
'The first people are on their way':'Pierwsi ludzie są w drodze',
'Carry red ore to the furnace. It becomes steel':'Zanieś czerwoną rudę do pieca. Zmieni się w stal',
'Carry ice to the plant. More water, more people':'Zanieś lód do uzdatniania. Więcej wody, więcej ludzi',
'Carry food to the city':'Zanieś jedzenie do miasta',
'Send the rover out to find new places':'Wyślij łazik na poszukiwanie nowych miejsc',
'Mars is about to change. Watch the ground':'Mars zaraz się zmieni. Patrz na ziemię',
'Settlers arrive all the time now':'Osadnicy przybywają teraz cały czas',
'{0} sec':'{0} s',
'{0} hours':'{0} godz.',
'The rover is out looking for something new':'Łazik szuka czegoś nowego',
'The rover is out':'Łazik jest w trasie',
'back in {0}':'wróci za {0}',
'Where should the rover go?':'Dokąd ma jechać łazik?',
'Signal {0}':'Sygnał {0}',
'something new':'coś nowego',
'Collect rare metal':'Zbierz rzadki metal',
'It drives by itself, also when the game is closed.':'Jeździ sam, także gdy gra jest zamknięta.',
'Not now':'Nie teraz',
'The rover is on its way':'Łazik jest w drodze',
'Goal: build <b>{0}</b>':'Cel: zbuduj <b>{0}</b>',
'Carry the crates here':'Zanieś tu skrzynie',
'{0} to go':'zostało {0}',
'Fetch crates at the ship':'Weź skrzynie ze statku',
'Mars: <b>{0}</b>':'=',
'Goal: <b>{0} people</b>':'Cel: <b>{0} {0|osoba|osoby|osób}</b>',
'Tip the ore into the furnace':'Wsyp rudę do pieca',
'Bring the steel to the store':'Zanieś stal do magazynu',
'Tip the ice into the water plant':'Wsyp lód do uzdatniania wody',
'Bring the food to the city':'Zanieś jedzenie do miasta',
'Fill the backpack':'Napełnij plecak',
'A meteorite! Fetch the rare metal':'Meteoryt! Weź rzadki metal',
'Sweep the dusty panels: 2× speed':'Zmieć kurz z paneli: 2× szybciej',
'Send the rover out':'Wyślij łazik',
'New invention: {0}':'Nowy wynalazek: {0}',
'Fetch the steel':'Weź stal',
'Fetch red ore at the mine':'Weź czerwoną rudę z kopalni',
'Fetch ice':'Weź lód',
'Fetch food for the city':'Weź jedzenie dla miasta',
'Saving for {0}':'Zbierasz na: {0}',
'{0} steel':'{0} stali',
'Mars is changing by itself':'Mars sam się zmienia',
'Mars':'=',
'{0} people':'{0} {0|osoba|osoby|osób}',
'{0} steel/min':'{0} stali/min',
'{0} rare metal':'{0} rzadkiego metalu',
'LANDING SITE':'LĄDOWISKO',
'{0} crates':'{0} {0|skrzynia|skrzynie|skrzyń}',
'2× {0} s':'=',
'TRAVEL':'PODRÓŻ',
'EARTH':'ZIEMIA',
'Fly to Earth':'Leć na Ziemię',
'Fly to Mars':'Leć na Marsa',
'{0}/min':'=',
'Carry supply crates to the ring.':'Zanoś skrzynie z zapasami do pierścienia.',
'{0} of {1} crates':'Skrzynie: {0} z {1}',
'In the backpack: {0}':'W plecaku: {0}',
'{0} for ever':'{0} na zawsze',
'Unknown signal':'Nieznany sygnał',
'Something is hidden in the dust. Send the rover to find out.':'Coś kryje się w pyle. Wyślij łazik, żeby to sprawdzić.',
'The trip takes {0}':'Czas wyprawy: {0}',
'Everything flows by itself.':'Wszystko płynie samo.',
'The last step: a line that carries everything by itself.':'Ostatni krok: linia, która sama wszystko przewozi.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Roboty, które noszą za ciebie. Ostatni poziom to linia, która sama wszystko przewozi.',
'Finished':'Ukończone',
'next: {0} steel':'dalej: {0} stali',
'Each level: {0}.':'Każdy poziom: {0}.',
'Every 10th level doubles it.':'Co 10. poziom podwaja wynik.',
'Stay on the pad to keep buying.':'Zostań na polu, żeby kupować dalej.',
'Level {0} of {1}':'Poziom {0} z {1}',
'Level {0}':'Poziom {0}',
'Back in {0}':'Wróci za {0}',
'Ready':'Gotowe',
'costs {0} rare metal':'kosztuje {0} rzadkiego metalu',
'A ship from Earth':'Statek z Ziemi',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Przywozi nowych ludzi i {0} rzadkiego metalu. Płacisz pieniędzmi z huty na Ziemi.',
'Ready again in {0}':'Znów gotowy za {0}',
'next they need more homes':'teraz potrzeba więcej domów',
'next they need more water':'teraz potrzeba więcej wody',
'next they need more food':'teraz potrzeba więcej jedzenia',
'digging {0}':'wydobycie {0}',
'drilling {0}':'wiercenie {0}',
'{0} water of {1}':'{0} wody z {1}',
'Up to {0} food':'Do {0} jedzenia',
'{0} food':'{0} jedzenia',
'room for {0}':'miejsca: {0}',
'Power {0} %':'Zasilanie {0}%',
'too little':'za mało',
'Up to {0} steel':'Do {0} stali',
'{0} inventions':'{0} {0|wynalazek|wynalazki|wynalazków}',
'next step in about {0}':'następny krok za ok. {0}',
'A meteorite has landed! Fetch the rare metal':'Spadł meteoryt! Weź rzadki metal',
'The storm is over. Sweep the panels for 2× speed':'Burza minęła. Zmieć kurz z paneli: 2× szybciej',
'A dust storm is coming!':'Nadchodzi burza pyłowa!',
'A ship to Mars is ready at the spaceport!':'Statek na Marsa czeka w kosmodromie!',
'stand here to fly':'stań tu, żeby lecieć',
'{0} h {1}':'=',
'GO':'LEĆ',
'Next: twice as much':'Dalej: dwa razy więcej',
'BUILD':'BUDUJ',
'INVENTION':'WYNALAZEK',
'on its way':'w drodze',
'ready':'gotowe',
'on its way back':'wraca',
'people from Earth':'ludzie z Ziemi',
'STORE':'MAGAZYN',
'ICE':'LÓD',
'FOOD':'JEDZENIE',
'Hi!':'Cześć!',
// ---- menus and cards ----
'To Mars':'Na Marsa',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Stań nieruchomo na pierścieniu, a statek zabierze cię na Marsa, gdzie zbudujesz własne miasto. Huta działa dalej pod twoją nieobecność.',
// ---- 2x income ----
'2× income while you play':'2× przychód podczas gry',
'{0} left':'zostało {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Obejrzyj krótki film: <b>+10 minut 2× przychodu</b>. Oglądaj więcej, żeby dodać czas – do 2 godzin.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Zegar tyka też przy zamkniętej grze.</b> Podwaja się to, co zarabiasz podczas gry – nie zarobek pod twoją nieobecność (na ten jest osobny film po powrocie).',
'▶ Watch video (+10 min)':'▶ Obejrzyj film (+10 min)',
'Full – 2 hours saved up.':'Pełno – 2 godziny w zapasie.',
'No video available right now.':'Teraz nie ma dostępnego filmu.',
'2× income: {0}':'2× przychód: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Masz <b>{0}</b> 2× przychodu.<br>Pozostały czas widać na dole po prawej. Zegar tyka też przy zamkniętej grze. Podwaja się to, co zarabiasz podczas gry, nie zarobek pod twoją nieobecność – na ten jest osobny film po powrocie. Obejrzyj więcej filmów, żeby dodać czas (do 2 godzin).',
'Double income – thank you!':'Podwójny przychód – dziękujemy!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Wszystko, co zarabia twoja huta, liczy się podwójnie na zawsze – i koniec z reklamami na pełnym ekranie. Kupujesz raz.',
'2× income has ended – tap ▶ 2× for more':'Koniec 2× przychodu – dotknij ▶ 2×, żeby dostać więcej',
'2× income has ended':'Koniec 2× przychodu',
'Tip: 2× income':'Wskazówka: 2× przychód',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Obejrzyj krótki film i zgarnij <b>2× przychód przez 10 minut</b>. Oglądaj więcej, żeby dodać czas – do 2 godzin.<br>Podwaja to, co zarabiasz podczas gry. Zegar tyka też po zamknięciu gry.<br><br>W każdej chwili dotknij <b>▶ 2×</b> na dole po prawej.',
'▶ Watch video':'▶ Obejrzyj film',
'Tip: tap ▶ 2× for double income while you play':'Wskazówka: dotknij ▶ 2×, żeby podwoić przychód podczas gry',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Pomożesz nam ulepszyć grę?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Udostępniaj anonimowe statystyki gry – ile grasz, jak daleko dochodzisz, i raporty o awariach. Bez nazwiska, bez identyfikatora reklamowego. Zmienisz to w każdej chwili w Ustawieniach.',
'Yes, share':'Tak, udostępnij',
'No thanks':'Nie, dzięki',
'Privacy policy':'Polityka prywatności',
'Players who share can see how they compare with other players.':'Kto udostępnia statystyki, widzi, jak wypada na tle innych graczy.',
'Send feedback':'Wyślij opinię',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Co ci się podobało? Co było trudne, powolne albo zepsute? (Prosimy bez danych osobowych.)',
'Thanks! Your feedback was sent.':'Dzięki! Opinia wysłana.',
'You can read this again under Send feedback.':'Możesz przeczytać ją ponownie w „Wyślij opinię”.',
'Replies from Studio.grane':'Odpowiedzi od Studio.grane',
'Reply from Studio.grane':'Odpowiedź od Studio.grane',
'Write back':'Odpisz',
'We may reply here in the game.':'Możemy odpowiedzieć tutaj, w grze.',
'Write a few words first.':'Najpierw napisz kilka słów.',
'Cloud save':'Zapis w chmurze',
'Your restore code':'Twój kod przywracania',
'Copy code':'Kopiuj kod',
'Code copied.':'Kod skopiowany.',
'Write it down: ':'Zapisz go sobie: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Trzymaj ten kod w bezpiecznym miejscu. Na nowym telefonie otwórz grę, wejdź w Ustawienia, „Kopia i kod przywracania”, i wpisz go.',
'Moving from another phone?':'Przenosisz się z innego telefonu?',
'Type the code from your other phone. This replaces the progress on this phone.':'Wpisz kod z drugiego telefonu. Zastąpi to postęp na tym telefonie.',
'Tap Restore again to replace the progress on this phone.':'Dotknij jeszcze raz „Przywróć”, żeby zastąpić postęp na tym telefonie.',
'Restoring…':'Przywracanie…',
'Restored! Starting again…':'Przywrócono! Uruchamiam ponownie…',
'The code has 12 letters and numbers.':'Kod ma 12 liter i cyfr.',
'That is the code for this phone.':'To jest kod tego telefonu.',
'No save found with that code.':'Nie ma zapisu z tym kodem.',
'Could not reach the server. Check your connection and try again.':'Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.',
'Not online':'Offline',
'Back':'Wstecz',
'Players who share anonymous play stats also see how they compare with other players.':'Kto udostępnia anonimowe statystyki gry, widzi też, jak wypada na tle innych graczy.',
'Share stats':'Udostępnij',
'Nothing to compare yet.':'Na razie nie ma czego porównać.',
'Opening store…':'Otwieranie sklepu…',
'Update':'Aktualizuj',
'Game update ready':'Aktualizacja gry gotowa',
'New version {0} in the App Store':'Nowa wersja {0} w App Store',
'New version {0} in the Google Play':'Nowa wersja {0} w Google Play',
'{0} · not enough players yet':'{0} · za mało graczy na razie',
'{0} · ahead of {1}% of players':'{0} · lepiej niż {1}% graczy',
'TAP TO SKIP':'DOTKNIJ, BY POMINĄĆ',
'Open your phone to play':'Rozłóż telefon, żeby grać',
'This screen is too small for {0}':'Ten ekran jest za mały na {0}',
'Your ad choices cannot be changed right now. Try again later.':'Nie można teraz zmienić ustawień reklam. Spróbuj później.',
'The video was closed too early, so there is no reward.':'Film zamknięto za wcześnie, więc nie ma nagrody.',
'No video is ready right now. Try again in a moment.':'Żaden film nie jest teraz gotowy. Spróbuj za chwilę.',
'Purchases restored':'Zakupy przywrócone',
'This item is not available right now.':'Ten produkt jest teraz niedostępny.',
'Your purchase is safe. It is added when you are back online.':'Twój zakup jest bezpieczny. Dodamy go, gdy znów będziesz online.',
'No purchases to restore on this account.':'Na tym koncie nie ma zakupów do przywrócenia.',
'Could not reach the store. Try again in a moment.':'Brak połączenia ze sklepem. Spróbuj za chwilę.',
'Could not load it. Check the connection and try again.':'Nie udało się wczytać. Sprawdź połączenie i spróbuj ponownie.',
// ---- menus and cards ----
'Time played':'Czas gry',
'Era reached':'Osiągnięta epoka',
'Heats cast':'Odlane wytopy',
'Money earned in total':'Zarobiono łącznie',
'IDLE · STEEL TYCOON':'IDLE · STALOWY TYCOON',
'What\'s new':'Co nowego',
// ---- menu: production route ----
'Steel shop':'Stalownia',
'The hot metal goes to the furnace and becomes steel.':'Surówka idzie do pieca i staje się stalą.',
'The hot metal is cast into pig iron and sold.':'Surówka jest odlewana w gąski i sprzedawana.',
'The caster takes all the steel it can; the rest is cast into ingots.':'COS bierze tyle stali, ile zdoła; z reszty powstają wlewki.',
'All steel is cast into ingots. The caster stands still.':'Cała stal idzie na wlewki. COS stoi.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Cała stal idzie do COS. Odlewanie wlewków stoi.',
'The mill rolls rebar only.':'Walcownia walcuje tylko pręty.',
'The mill rolls rebar and wire rod in turns.':'Walcownia walcuje na zmianę pręty i walcówkę.',
'The mill rolls wire rod only.':'Walcownia walcuje tylko walcówkę.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Mniej DRI: mniej prądu i wapna, ale brudniejsza stal i więcej CO₂.',
'A mix in the middle.':'Coś pośrodku.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Więcej DRI: czystsza stal i mniej CO₂, ale więcej prądu i wapna.',
'DR pellets':'Grudki DR',
'Clean pellets: less slag and power.':'Czyste grudki: mniej żużla i prądu.',
'Blast furnace':'Wielki piec',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Tańsze grudki: więcej grudek w kontrakcie, ale też więcej żużla i prądu.',
'Goes on to the next station, which makes it worth more.':'Idzie na następną stację, gdzie zyskuje na wartości.',
'Sold as it is, right here.':'Sprzedaż tutaj, bez dalszej obróbki.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Jeszcze za mało pieniędzy',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Szara przerywana ramka i biała cena. I tak możesz na nim stanąć: pieniądze, które masz, zostaną wpłacone i zachowane (zielone wypełnienie).',
'You can buy it':'Możesz kupić',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Żółta ramka, żółta cena i pulsujący żółty pierścień. Wejdź na pole i stój nieruchomo, żeby kupić.',
'Partly paid':'Częściowo opłacone',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Zielone wypełnienie rośnie, gdy płacisz. Cena pokazuje, ile zostało. Wpłata nie znika, gdy odejdziesz – wróć i dopłać resztę.',
'Bottleneck – buy this first':'Wąskie gardło – kup to najpierw',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Czerwony kafelek, czerwona ramka i ! w rogu (tabliczka z nazwą też jest czerwona): to ulepszenie usuwa to, co teraz hamuje hutę.',
'Bought – next level ready':'Kupione – następny poziom gotowy',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'DALEJ lekko miga, gdy masz już poziom i stać cię na następny. Zejdź z pola i wróć – albo dotknij pola – żeby kupić. Jeden poziom na wejście, więc nic nie kupisz przez pomyłkę.',
'Hire a helper':'Zatrudnij pomocnika',
'Filled figures are helpers you have, dashed ones are free places.':'Pełne postacie to pomocnicy, których masz, przerywane to wolne miejsca.',
'Build something new':'Zbuduj coś nowego',
'Blue tile with a +: builds a new station or plant.':'Niebieski kafelek z +: buduje nową stację lub instalację.',
'New mill':'Nowa huta',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Złoty kafelek z gwiazdą. GOTOWE, gdy możesz zacząć od nowa z premią, a —, gdy jeszcze nie.',
'Restart a mothballed plant':'Uruchom zakonserwowaną instalację',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'BLOKADA z kłódką: najpierw musi jej potrzebować późniejszy piec. Gdy symbol jest zielony, można ją uruchomić.',
'Tears down an old plant that is no longer used.':'Burzy starą, nieużywaną już instalację.',
'Maxed':'Na maksa',
'A small tile with a check mark: nothing more to buy there.':'Mały kafelek z ptaszkiem: nie ma tu już nic do kupienia.',
'Zoomed far out':'Duże oddalenie',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Pola blisko siebie widać jako jeden kafelek z +2, +3 … Przybliż, żeby zobaczyć wszystkie.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Teraz w 8 kolejnych językach (Beta).',
 'You can change the language in Settings.':'Język możesz zmienić w zakładce Ustawienia.',
 'Bug fixes.':'Poprawki błędów.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'=',
'The first dome: air, beds and a kitchen for four people.':'Pierwsza kopuła: powietrze, łóżka i kuchnia dla czterech osób.',
'Solar field':'Pole słoneczne',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Zasila wszystko. Mars dostaje mniej niż połowę światła, które ma Ziemia.',
'Steel furnace':'Piec do stali',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Mars jest czerwony, bo jest zardzewiały. Piec wyciąga tlen z rdzy i zostawia stal.',
'Water plant':'Uzdatnianie wody',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Topi i oczyszcza lód spod piasku. Woda daje picie i powietrze.',
'Greenhouse':'Szklarnia',
'Grows food under glass, with warm lamps and water from the plant.':'Żywność rośnie pod szkłem, przy ciepłych lampach i wodzie z uzdatniania.',
'Rover garage':'Garaż łazika',
'A rover that drives out alone and finds new places.':'Łazik, który sam jeździ i znajduje nowe miejsca.',
'Laboratory':'Laboratorium',
'Turns rare metal into inventions that last for ever.':'Zamienia rzadki metal w wynalazki, które działają na zawsze.',
'Air factory':'Fabryka powietrza',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Wytwarza gazy, które zatrzymują ciepło. Mars zaczyna tajać.',
'Mars spaceport':'Kosmodrom Mars',
'Big ships from Earth bring settlers all the time.':'Wielkie statki z Ziemi cały czas przywożą osadników.',
'Sky mirrors':'Zwierciadła orbitalne',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Ogromne zwierciadła na orbicie, które kierują na Marsa więcej światła.',
'Magnetic shield':'Tarcza magnetyczna',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Mars nie ma własnego pola magnetycznego. Tarcza nie pozwala Słońcu zdmuchnąć nowego powietrza.',
'Backpack':'Plecak',
'+4 to carry':'+4 do udźwigu',
'Boots':'Buty',
'+7 % speed':'+7% prędkości',
'Excavators':'Koparki',
'more ore':'więcej rudy',
'more steel':'więcej stali',
'Solar panels':'Panele słoneczne',
'more power':'więcej prądu',
'Ice drills':'Wiertła do lodu',
'more ice':'więcej lodu',
'more water':'więcej wody',
'Homes':'Domy',
'room for more people':'miejsce dla nowych ludzi',
'more food':'więcej jedzenia',
'Mars changes faster':'Mars zmienia się szybciej',
'+25 % on the change of Mars':'+25% do przemiany Marsa',
'Ore line':'Linia rudy',
'drives ore to the furnace':'wozi rudę do pieca',
'Steel line':'Linia stali',
'drives steel to the store':'wozi stal do magazynu',
'Ice line':'Linia lodu',
'drives ice to the water plant':'wozi lód do uzdatniania wody',
'Food line':'Linia jedzenia',
'drives food to the city':'wozi jedzenie do miasta',
'Ice cliffs':'Lodowe klify',
'Clean blue ice, right at the surface.':'Czysty błękitny lód tuż przy powierzchni.',
'Red ridge':'Czerwony grzbiet',
'The richest iron ore on Mars.':'Najbogatsza ruda żelaza na Marsie.',
'An old probe':'Stara sonda',
'It landed here more than a hundred years ago. The metal can still be used.':'Wylądowała tu ponad sto lat temu. Metal wciąż się przyda.',
'Lava tube':'Tunel lawowy',
'A huge cave made by lava. A whole city district fits inside.':'Ogromna jaskinia wydrążona przez lawę. Zmieści się w niej cała dzielnica.',
'Warm ground':'Ciepły grunt',
'Heat from deep down that can be turned into power.':'Ciepło z głębi, które można zamienić w prąd.',
'Meteorite field':'Pole meteorytów',
'Hundreds of iron meteorites lie on the sand.':'Na piasku leżą setki żelaznych meteorytów.',
'Salt flats':'Solnisko',
'Minerals the plants need.':'Minerały, których potrzebują rośliny.',
'Polar ice':'Lód polarny',
'Ice several kilometres thick.':'Lód gruby na kilka kilometrów.',
'The great canyon':'Wielki kanion',
'Ten times longer and four times deeper than any canyon on Earth.':'Dziesięć razy dłuższy i cztery razy głębszy niż każdy kanion na Ziemi.',
'Old river bed':'Dawne koryto rzeki',
'Water ran here billions of years ago. It will again.':'Miliardy lat temu płynęła tu woda. I znowu popłynie.',
'Better drills':'Lepsze wiertła',
'Warm suits':'Ciepłe skafandry',
'Red-light lamps':'Lampy z czerwonym światłem',
'Double-sided panels':'Dwustronne panele',
'Printed homes':'Drukowane domy',
'Hydrogen furnace':'Piec wodorowy',
'Smart robots':'Sprytne roboty',
'Ice melter':'Topiarka lodu',
'Moss that likes the cold':'Mech, który lubi chłód',
'Fusion power':'Energia fuzji',
'Stronger glass':'Mocniejsze szkło',
'City computer':'Komputer miejski',
'Trees that grow fast':'Szybko rosnące drzewa',
'The red planet':'Czerwona planeta',
'The frost melts':'Szron topnieje',
'It is getting warmer. The frost in the craters turns to water.':'Robi się cieplej. Szron w kraterach zamienia się w wodę.',
'Thicker air':'Gęstsze powietrze',
'The sky is getting lighter, and the wind carries clouds.':'Niebo jaśnieje, a wiatr niesie chmury.',
'The first lake':'Pierwsze jezioro',
'Open water on Mars, for the first time in three billion years!':'Otwarta woda na Marsie, pierwszy raz od trzech miliardów lat!',
'Moss':'Mech',
'The first plants grow outdoors.':'Pierwsze rośliny rosną pod gołym niebem.',
'Grass':'Trawa',
'The plains turn green.':'Równiny się zielenią.',
'Forest':'Las',
'Trees. Real trees.':'Drzewa. Prawdziwe drzewa.',
'Blue sky':'Błękitne niebo',
'Take off your helmet. The air is good. Mars is alive!':'Zdejmij hełm. Powietrze jest dobre. Mars żyje!',
'ice and water':'lód i woda',
'steel':'stal',
'food':'jedzenie',
'room for people':'miejsce dla ludzi',
'power':'prąd',
'speed for the change of Mars':'tempo przemiany Marsa',
'everything':'wszystko',
'Supply crates':'Skrzynie z zapasami',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Części budowlane, powietrze i jedzenie ze statku. Nowe skrzynie przybywają, dopóki nie ruszy piec.',
'Red ore':'Czerwona ruda',
'Sand and stone full of rust. That is what makes Mars red.':'Piasek i kamień pełne rdzy. To przez nią Mars jest czerwony.',
'Mars steel':'Marsjańska stal',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Stal z pieca. Zanieś ją do magazynu. Za wszystko na Marsie płaci się stalą.',
'Ice':'Lód',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Stary lód spod piasku. W uzdatnianiu staje się wodą i powietrzem.',
'Food':'Jedzenie',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Ziemniaki, fasola i sałata ze szklarni. Więcej jedzenia, więcej ludzi.',
'The ship':'Statek',
'It brought you here. The journey took seven months.':'To on cię tu przywiózł. Podróż trwała siedem miesięcy.',
'To Earth':'Na Ziemię',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Stań nieruchomo na pierścieniu, żeby wrócić do domu. Mars pracuje dalej pod twoją nieobecność, a huta na Ziemi zarabia, gdy jesteś tutaj.',
'Steel store':'Magazyn stali',
'What you can build with.':'Z tego możesz budować.',
'Ore hopper':'Zasobnik rudy',
'Tip red ore in here. Two loads of ore become one load of steel.':'Tu wsyp czerwoną rudę. Z dwóch ładunków rudy powstaje jeden ładunek stali.',
'Ice hopper':'Zasobnik lodu',
'Tip ice in here.':'Tu wsyp lód.',
'Kitchen':'Kuchnia',
'The food for the whole city is brought here.':'Tu trafia jedzenie dla całego miasta.',
'The city':'Miasto',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Domy dla wszystkich, którzy się tu wprowadzają. Im więcej ludzi, tym szybciej wszystko idzie. Potrzebują miejsca, wody i jedzenia – ale nikt nigdy nie wyjeżdża.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Prąd dla całego Marsa. Po burzy pyłowej możesz zmieść kurz z paneli: przez chwilę wszystko idzie wtedy dwa razy szybciej.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Wyciąga tlen z zardzewiałej rudy. Zostaje stal, a tlenem można oddychać.',
'Ore mine':'Kopalnia rudy',
'Excavators dig the red ground.':'Koparki ryją w czerwonej ziemi.',
'Ice field':'Pole lodowe',
'Drills reach the ice under the sand.':'Wiertła docierają do lodu pod piaskiem.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Topi i oczyszcza lód. Woda służy do picia, dla roślin i do produkcji powietrza.',
'Warm and bright all year round.':'Ciepło i jasno przez cały rok.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Łazik jeździ sam, także gdy gra jest zamknięta. Znajduje miejsca, które wzmacniają cię na zawsze.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Tu rzadki metal zmienia się w wynalazki. Rzadki metal dają meteoryty, łazik i rozwój miasta.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Jej gazy zatrzymują ciepło. Krok po kroku Mars staje się cieplejszy, wilgotniejszy i bardziej zielony.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Osadnicy przybywają cały czas. Możesz też wezwać wielki statek z Ziemi. To jedyna rzecz, za którą płacisz pieniędzmi.',
'Mirror station':'Stacja zwierciadeł',
'Steers the huge mirrors in the sky.':'Steruje ogromnymi zwierciadłami na niebie.',
'Protects the new air from the Sun.':'Chroni nowe powietrze przed Słońcem.',
'Meteorite':'Meteoryt',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Właśnie spadł z nieba. Zawiera rzadki metal. Weź go, kiedy chcesz.',
'The rover':'Łazik',
'On its way back with something.':'Wraca z jakimś znaleziskiem.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Niesiesz więcej naraz, więc każdy kurs daje więcej.',
'You walk faster between the stations.':'Szybciej chodzisz między stacjami.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Więcej dostaw na stertę złomu: szybciej się uzupełnia i mieści więcej.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Suwnica z elektromagnesem sama przenosi złom ze sterty do strefy wsadu. Z każdym poziomem podnosi więcej i jeździ szybciej.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Więcej miejsca na złom przy piecu: większe koryto na złom (konwertor), więcej koryt wsadowych (piec martenowski), większy kosz wsadowy (piec łukowy) albo szybszy taśmociąg wsadowy.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Większy elektromagnes na suwnicy wsadowej (piec taśmowy): z każdym poziomem podnosi więcej złomu na kurs.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Druga sterta złomu z własnymi dostawami – dwa razy więcej złomu do wyboru.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'Gorące spaliny podgrzewają kosz wsadowy przed załadunkiem. Ciepły złom topi się przy mniejszym zużyciu prądu.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Większy piec lub konwertor: więcej stali z wytopu. Potrzebuje też więcej złomu, surówki i zaopatrzenia.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Szybsze topienie lub dmuch: mocniejsza dmuchawa (Bessemer), mocniejsze palniki (piec martenowski), mocniejsza lanca O₂ (LD) albo większa moc transformatora (piec łukowy).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Krótsza droga od stopionej kąpieli do stali gotowej do spustu: próbki, temperatura i analiza idą szybciej.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Automatyczny spust: robot zasypuje otwór spustowy piaskiem, przechył jest sterowany automatycznie, a wóz kadziowy czeka w gotowości. Każdy poziom skraca sam spust (i przechył konwertora przy załadunku), więc piec krócej stoi bez prądu.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Wytapiacz przy pulpicie obok pola SPUST. Robi za ciebie spust każdego wytopu, więc nie musisz tam chodzić.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Jedna kadź więcej w obiegu. Gdy jedna odlewa, jest w obróbce albo stoi przy wlewnicach, następna może czekać na wozie kadziowym pod spustem.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'Kadź żużlowa mieści więcej, zanim trzeba ją opróżnić. Pełna kadź zatrzymuje piec. Większa daje też trochę więcej za żużel.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Żużlowóz sam zabiera pełną kadź i opróżnia ją na placu żużlowym. Żużel sprzedaje się jako kruszywo.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'Wapno palone i dolomit tworzą żużel, który wiąże fosfor i siarkę oraz chroni wyłożenie pieca. Piec nie topi szybciej, niż wapiennik dostarcza wapno.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Tlenownia rozdziela powietrze i daje czysty tlen. Konwertor LD wdmuchuje go w surówkę, a piec łukowy tnie nim złom i wypala węgiel.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Manipulator lancy drzwiowej, a później wtryskiwacze ścienne skuteczniej wdmuchują tlen do kąpieli: więcej O₂.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Piec łukowy zużywa elektrody grafitowe. Suwnica elektrod sama dokłada nowe z magazynu.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Sproszkowany węgiel wdmuchuje się w żużel. Gaz spienia żużel, który osłania łuk, więc więcej energii trafia do stali.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Większy wielki piec daje więcej surówki na minutę – w piecu redukcyjnym każdy poziom zwiększa moc transformatora (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Więcej pociągów z rudą: skład rudy szybciej się uzupełnia i mieści więcej.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Suwnica chwytakowa sama przenosi rudę ze składu do skipu. Każdy poziom to większy chwytak i szybsza suwnica.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Skip to wózek, który wciąga rudę po pochylni na szczyt wielkiego pieca. Większy skip (lub taśmociąg wsadowy) mieści więcej rudy.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Wagony torpedo wożą ciekłą surówkę z wielkiego pieca do stalowni. Większy wagon zabiera więcej na kurs i jedzie trochę szybciej.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Jeszcze jeden wagon torpedo: jeden się napełnia, a drugi opróżnia w stalowni.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'Koksownia wypala węgiel na koks. Koks jest w wielkim piecu i paliwem, i reduktorem.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Nagrzewnice (cowpery) ogrzewają dmuch do ponad 1000 °C, zanim trafi do wielkiego pieca. Gorętszy dmuch daje więcej surówki.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Spiekalnia, a później grudkownia, zamienia drobną rudę w porowate kawałki. Piec idzie równiej i wyciąga więcej żelaza z każdej tony rudy.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Lepsze dodatki stopowe i kontrola temperatury w piecu kadziowym: wyższa jakość i cena całej stali, która przez niego przechodzi.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Krótsza obróbka w piecu kadziowym i trochę szybszy wóz kadziowy.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Szybsza suwnica lejnicza (szybciej też podnosi) przenosi kadzie z pieca kadziowego do odlewania i odwozi puste.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Więcej wlewnic na płycie syfonowej, więc pełną kadź można odlać za jednym razem.',
'Bigger moulds: every ingot is heavier.':'Większe wlewnice: każdy wlewek jest cięższy.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Wlewki szybciej krzepną we wlewnicach, więc płyta syfonowa wcześniej się zwalnia.',
'The mould crane moves empty and hot moulds faster by itself.':'Suwnica wlewnic sama szybciej przenosi puste i gorące wlewnice.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'Przy odlewaniu syfonowym stal płynie kanałami z kształtek ogniotrwałych pod płytą i wchodzi od dołu do wlewnic. Gotowe kształtki bardzo skracają przygotowanie.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Izolujący proszek oddający ciepło, sypany na wlewki zaraz po odlaniu. Wierzch dłużej jest ciekły, więc jama usadowa zostaje w głowie, którą się odcina – więcej dobrej stali z wlewka.',
'More strands on the continuous caster: more steel is cast at the same time.':'Więcej żył na COS: więcej stali odlewa się naraz.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Szybsze odlewanie: żyły szybciej wychodzą z krystalizatorów.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Palnik tnący zamiast nożyc: czystsze cięcie i trochę mniejsze straty.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Obrotnica trzyma dwie kadzie. Gdy jedna odlewa, druga już się podstawia – odlewanie sekwencyjne bez przerw.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Cena bazowa wszystkiego, co sprzedajesz: ciężarówką, pociągiem i statkiem. Pociąg i statek dodają do niej swoją premię, więc kontrakt się opłaca, nawet gdy ciężarówka stoi. Każda nowa instalacja też podnosi cenę rynkową.',
'All helpers walk faster.':'Wszyscy pomocnicy chodzą szybciej.',
'All helpers carry more per trip.':'Wszyscy pomocnicy noszą więcej na kurs.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'Huta dłużej zarabia pod twoją nieobecność: liczy się 2 → 4 → 6 → 8 → 12 godzin.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Ekipa sprzątająca sama przyjeżdża i myje najbrudniejszą halę: co 6 → 3 → 1,5 minuty. Pył też wolniej osiada.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Większa część przychodu pod twoją nieobecność: 30 → 40 → 50 → 60%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Piec grzewczy nagrzewa kęsy do temperatury walcowania (około 1150–1200 °C). Większa wydajność = więcej kęsów na godzinę.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Piec pokroczny przenosi kęsy krok po kroku i grzeje je równo z każdej strony.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Suwnica magnesowa sama przenosi kęsy z chłodni do pieca grzewczego.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Gorący wsad: kęsy jadą samotokiem prosto z COS do pieca, póki są gorące. Oszczędza energię i czas, a nikt nie musi ich nosić.',
'Faster rolling: the mill turns more billets into rebar.':'Szybsze walcowanie: walcownia robi z kęsów więcej prętów.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'Walcowanie dzielone: pręt rozcina się wzdłuż na dwie lub więcej nitek, więc naraz wychodzi kilka cienkich prętów.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Samotok z walcowni do cięcia i gięcia, więc pręty jadą tam same.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'Hartownia chłodzi powierzchnię pręta wodą zaraz za ostatnią klatką. Większa wydajność = więcej prętów.',
'A faster finishing block on the wire-rod line.':'Szybszy blok wykańczający na linii walcówki.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Wentylatory chłodzą zwoje walcówki na przenośniku w kontrolowany sposób, dzięki czemu stal ma właściwą strukturę.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Przenośnik kręgów z linii walcówki do zgrzewania siatek, więc kręgi jadą tam same.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Szybsza zgrzewarka: więcej walcówki staje się siatką zbrojeniową.',
'Faster bending machines at cut & bend.':'Szybsze giętarki na stacji cięcia i gięcia.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Lepszy kontrakt kolejowy: pociąg płaci więcej za tonę – a statek też, gdy powstanie nabrzeże.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Lepszy kontrakt morski: statek płaci więcej za tonę. Jego cena opiera się na kontrakcie kolejowym, więc statek zawsze płaci najwięcej.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Więcej stosów elektrolizerów w hali. Z prądu i wody powstaje wodór i tlen; każdy poziom daje więcej wodoru dla pieca szybowego.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Magazyn wodoru: najpierw zbiorniki, potem wyłożona kawerna skalna. Magazyn wyrównuje produkcję, a większy oddaje piecowi szybowemu więcej wodoru na minutę.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Większy piec szybowy: grudki opadają w piecu, a gorący wodór płynie do góry i odbiera im tlen. Każdy poziom daje więcej DRI na minutę.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Więcej pociągów na godzinę na skład grudek. Piec szybowy zużywa około 1,4 tony grudek na tonę DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Szybszy przenośnik w galerii: gorące DRI jedzie z pieca szybowego na taśmociąg wsadowy pieca łukowego.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Więcej mocy dla elektrycznego pieca topielnego: sześć elektrod w rzędzie topi DRI na surówkę. Więcej MW to więcej surówki dla konwertora.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Większe i szybsze wagony torpedo między elektrycznym piecem topielnym a konwertorem LD.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Jeszcze jeden wagon torpedo na linii, żeby surówka nigdy nie czekała na pusty wagon.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Linia sortownicza z kamerami, laserem i dyszami powietrza wybiera z dostaw złomu miedź i inne domieszki. Czystszy złom to lepsza stal: wyższa cena i mniej pęknięć powierzchni. Każdy poziom sortuje więcej.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Grzanie indukcyjne i plazmowe w kadzi pośredniej trzyma przegrzanie blisko 30 °C. Za zimno: wylewy zarastają. Za gorąco: żyła musi iść wolniej. Każdy poziom stabilizuje temperaturę.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Kamera IR wypatruje żużla w strumieniu z kadzi i zamyka zasuwę, zanim żużel spłynie do kadzi pośredniej. Mniej kęsów z wadami.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Mieszanie elektromagnetyczne: cewki wokół krystalizatorów mieszają ciekłą stal, więc struktura jest równiejsza. Mniej wad – także przy szybkiej żyle.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Szybka żyła: każda żyła odlewa o 12% szybciej na poziom. Bez mieszania duża prędkość daje więcej kęsów z wadami.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Brama kontrolna nad żyłą: kamery i laser badają powierzchnię rozżarzonego kęsa. Kęsy z wadami dostają czerwony pierścień i robot szlifuje je na chłodni, zamiast sprzedawać je tanio.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Cyfrowy paszport produktu: każda wiązka dostaje kod QR, który mówi, skąd jest stal i ile kosztowała CO₂. Kupcy płacą zieloną cenę – im mniej CO₂ na tonę, tym wyższą.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Prosto z odlewania w pręty: dolnej żyły się nie tnie, tylko idzie przez nagrzewnicę indukcyjną, klatki z własnymi silnikami i hartowanie wodą w linii. Bez chłodni i pieca grzewczego – mniej energii i CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Szybsze klatki na linii bez końca. Odlewanie i walcowanie muszą iść w jednym tempie: gdy żyła wyprzedza klatki, resztę tnie się na kęsy.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Pętla między żyłą a klatkami wyrównuje różnicę prędkości i przejmuje żyłę podczas wymiany walców. Gdy pętla jest za mała, żyłę trzeba ciąć na kęsy.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Cele robotów na końcu linii bez końca: dwa roboty gną pręty według rysunków, a dwa kolejne zgrzewają kosze zbrojeniowe – najcenniejszy wyrób.',
'Faster robot cells: more cages per minute.':'Szybsze cele robotów: więcej koszy na minutę.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'Żużel jest kruszony i mielony na zamiennik cementu, zamiast iść na kruszywo. Każdy poziom podnosi cenę żużla.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'Ciepło odpadowe z wody chłodzącej i spalin idzie do sieci ciepłowniczej. Zarabia w każdej sekundzie pracy pieca – tym więcej, im większa jego moc.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Wychwyt CO₂: absorber wypłukuje CO₂ ze spalin, a sprężarka tłoczy go do zbiornika. Mniej CO₂ na tonę to wyższa zielona cena.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Cyfrowy bliźniak: żywy model całej huty w sterowni. Operatorzy lepiej planują, więc cała stal sprzedaje się trochę drożej. Najwyższy stopień dla operatorów.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Jeszcze jedno ogniwo elektrolityczne w hali. Każde ma własną anodę i spust do wspólnej rynny. Więcej ogniw to więcej stali.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Mocniejszy transformator i prostownik: większy prąd (kA) w każdym ogniwie. To prąd rozkłada tlenek żelaza, więc więcej prądu to więcej stali.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Szybszy robot anodowy sprawniej wymienia zużyte anody, więc każde ogniwo krócej stoi.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'Tlen z anod jest sprężany i sprzedawany rurociągiem. Każdy poziom daje więcej za tonę O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Większe kadzie (lub wagony na płyty) na wozach transferowych, a same wozy jeżdżą trochę szybciej.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Jeszcze jeden wóz na linii transferowej, żeby instalacja nigdy nie czekała na pusty wóz.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Mocniejszy przekształtnik i cewka pieca indukcyjnego: szybciej topi płyty żelaza.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Więcej mocy w palnikach plazmowych: więcej miału rudy redukuje się i topi na minutę.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Jeszcze jeden palnik plazmowy wokół drążonej elektrody: więcej mocy w reaktorze.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Więcej miału rudy do silosu na minutę. Reaktor zużywa około 1,5 tony miału na tonę stali.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Skraplacz zamienia parę wodną z reaktora w wodę i odsyła ją do elektrolizerów. Więcej odzyskanej wody to więcej wodoru.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Jeszcze jedna wanna w hali wanien, z własnymi katodami.',
'A higher current density: the iron grows faster on the cathode plates.':'Większa gęstość prądu: żelazo szybciej narasta na katodach.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Szybszy robot zbierający: wyjmuje z wanien gotowe płyty żelaza i układa je dla wagonów.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'Odlewarka taśm: dwie chłodzone wodą taśmy stalowe biegną ze stalą pośrodku. Szybsze taśmy odlewają więcej na minutę.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'Indukcyjna kadź pośrednia topi płyty żelaza i trzyma stal gorącą przed odlewarką taśm. Większa moc indukcji topi więcej płyt.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Jeszcze jedna zwijarka: gdy jeden krąg się zdejmuje, następny już się nawija. Więcej zwijarek odbiera więcej taśmy.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Klatki na linii walcują taśmę cieniej. Cienkie kręgi walcowane na gorąco mogą zastąpić stal zimnowalcowaną i mają lepszą cenę.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Szybsze kapsuły w tunelu: towar dociera wcześniej, a kupcy płacą więcej.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Niższe ciśnienie w tunelu to mniejszy opór powietrza: więcej kapsuł na godzinę przy tej samej mocy.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Kosmodrom częściej wysyła i przyjmuje promy: lądowniki towarowe i holowniki powrotne przewożą więcej.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Większe pola paneli na Księżycu dają reaktorom więcej mocy, więc topią i rozkładają więcej regolitu.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Więcej większych koparek wozi regolit z wyrobiska. Tylko około jednej piątej skały staje się żelazem.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Jeszcze jeden reaktor do elektrolizy stopionego regolitu: żelazo na katodzie, tlen na anodzie.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Większe lądowniki towarowe wożą więcej stali kosmicznej z Księżyca do kosmodromu.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Mocniejsze lasery tnące na dronach wokół asteroidy odcinają więcej żelaza i niklu.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Separatory magnetyczne wybierają metal ze skał i pyłu. Więcej separatorów przerabia więcej.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Piece indukcyjne przetapiają metal na stal niklową. Więcej mocy topi więcej.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Holowniki powrotne przywożą metal z asteroidy. Więcej holowników wozi więcej.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Suwnicowi prowadzą suwnicę złomową z pulpitu i z kabiny. Każdy zwiększa jej udźwig i trochę ją przyspiesza.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Operatorzy sterowni prowadzą piec ze sterowni: żużlowóz wyjeżdża wcześniej i szybciej, więc kadź żużlowa nigdy nie zatrzymuje pieca.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Operatorzy odlewania prowadzą suwnicę wlewnic z pulpitu (każdy ją przyspiesza) i każdy wysyła dodatkowy wózek transportowy z wlewkami.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Operatorzy COS siedzą przy pulpicie COS w sterowni i w suwnicy magnesowej. Każdy wysyła dodatkowy wózek transportowy z kęsami.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Operatorzy walcowni prowadzą ją z pulpitu. Każdy wysyła dodatkowy wózek transportowy z prętami.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Operatorzy hartowni prowadzą linię z pulpitu; każdy wysyła dodatkowy wózek transportowy.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Operatorzy walcówki prowadzą linię z pulpitu; każdy wysyła dodatkowy wózek transportowy.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Operatorzy zgrzewania prowadzą linię siatek z pulpitu; każdy wysyła dodatkowy wózek transportowy.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Operatorzy gięcia prowadzą cięcie i gięcie z pulpitu; każdy wysyła dodatkowy wózek transportowy.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Operatorzy DRI prowadzą z pulpitu elektrolizę, magazyn i piec szybowy. Każdy daje trochę więcej wodoru i DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Operatorzy ogniw pilnują ich z pulpitu: prądu, temperatury i wymiany anod. Każdy daje trochę więcej stali.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Operatorzy plazmy prowadzą reaktor z pulpitu. Każdy daje trochę więcej stali.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Operatorzy wanien pilnują z pulpitu wanien i robotów. Każdy daje trochę więcej płyt.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Pomocnicy od rudy noszą rudę ze składu do skipu, a gąski surówki na sprzedaż.',
'Scrap helpers carry scrap from the pile to the charging area.':'Pomocnicy od złomu noszą złom ze sterty do strefy wsadu.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Pomocnicy przy piecu opróżniają kadź żużlową i uzupełniają stojak na elektrody.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Pomocnicy od wlewków ustawiają wlewnice na płycie syfonowej, noszą kształtki, zasypkę egzotermiczną i gorące wlewnice oraz sprzedają wlewki.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Pomocnicy od kęsów noszą kęsy z chłodni do pieca grzewczego albo na sprzedaż.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Pomocnicy w walcowni noszą pręty do cięcia i gięcia albo na sprzedaż.',
'Quench helpers carry Quenched rebar onward or to sale.':'Pomocnicy hartowni noszą pręty hartowane dalej albo na sprzedaż.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Pomocnicy od walcówki noszą kręgi do zgrzewania siatek albo na sprzedaż.',
'Mesh helpers take the rebar mesh to sale.':'Pomocnicy od siatek noszą siatki zbrojeniowe na sprzedaż.',
'Bending helpers take the bent rebar to sale.':'Pomocnicy od gięcia noszą zbrojenie gięte na sprzedaż.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Gdy ich pracę robi suwnica albo taśmociąg, czekają przy pulpicie operatora.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Operatorzy DRI siedzą przy pulpicie w instalacji DRI – nikt tu niczego nie nosi.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Operatorzy ogniw siedzą przy pulpicie w hali ogniw – nikt tu niczego nie nosi.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Operatorzy plazmy siedzą przy pulpicie obok reaktora – nikt tu niczego nie nosi.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Operatorzy wanien siedzą przy pulpicie w hali wanien – płyty wyjmują roboty.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'Sterownia: stąd steruje się piecem, suwnicą lejniczą i COS. Dotknij pulpitu, żeby go przejąć.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Zaopatrzenie pieca do surówki: koksownia i nagrzewnice (transformatory dla pieca redukcyjnego). Piec nie pójdzie szybciej niż jego zaopatrzenie.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'Wielkie piece: z rudy i koksu wytapia się ciekłą surówkę, która jedzie wagonem torpedo do stalowni. Nadwyżkę odlewa się w gąski.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Skład złomu: złom idzie stąd ze stert do strefy wsadu przy piecu.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Instalacje zaopatrujące piec stalowniczy: wapno i dolomit, tlen i węgiel. Piec nigdy nie topi szybciej, niż dostarcza najsłabsza instalacja.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'Stalownia: surówka i złom stają się ciekłą stalą w około 1600 °C. Typ pieca zmienia się w trakcie gry.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Piec kadziowy dogrzewa stal w kadzi elektrodami i dobiera dodatki stopowe. Lepsza jakość daje wyższą cenę.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Odlewanie wlewków: stal wchodzi od dołu (syfonowo) do wlewnic stojących na płycie. Gdy wlewki zakrzepną, wlewnice się zdejmuje.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Ciągłe odlewanie stali (COS): stal płynie z kadzi przez kadź pośrednią do chłodzonych wodą miedzianych krystalizatorów i wychodzi jako żyła bez końca, którą tnie się na kęsy.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Sprzedaż: ciężarówka kupuje wszystko, co przyniesiesz. Pieniądze od pomocników leżą obok. Gdy powstanie kolej albo nabrzeże, ciężarówka wozi tam ładunki, a ty dostajesz cenę pociągu lub statku.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Piec grzewczy: zimne kęsy nagrzewa się do około 1200 °C, żeby dało się je walcować.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Walcownia: rozżarzony kęs przechodzi przez wiele klatek i staje się cienkimi prętami zbrojeniowymi.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Hartownia: chłodzenie wodą daje twardą powierzchnię i ciągliwy rdzeń – mocne pręty B500 bez drogich dodatków stopowych.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'Linia walcówki: blok wykańczający, układacz zwojów i przenośnik chłodzący robią kręgi cienkiego drutu.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Zgrzewanie siatek zamienia walcówkę w siatki zbrojeniowe do betonu.',
'Sale 2: a second truck for the products at the far end of the line.':'Sprzedaż 2: druga ciężarówka na wyroby z końca linii.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Cięcie i gięcie: pręty tnie się i gnie według rysunków dla każdej budowy – najwyższa wartość za tonę.',
'Shipping: train and ship pay more per tonne than the truck.':'Wysyłka: pociąg i statek płacą za tonę więcej niż ciężarówka.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Plac rezerwowy: tu trafia stara instalacja, gdy powstaje nowa. Zakonserwowana stoi w ciemności i kosztuje trochę utrzymania, dopóki jej nie zburzysz.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'DRI z wodorem: elektrolizery wytwarzają wodór, magazyn wyrównuje jego dopływ, a piec szybowy redukuje grudki rudy do żelaza gąbczastego (DRI). Z komina leci para wodna, nie CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Elektryczny piec topielny: długi prostokątny piec z sześcioma elektrodami w rzędzie. DRI topi się na zieloną surówkę, która jedzie wagonem torpedo do konwertora LD; żużel wypływa z drugiego końca.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Linia bez końca: żyła idzie prosto z COS przez nagrzewnicę, klatki i hartowanie aż do gotowych wiązek prętów.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Technika COS: zasilacze i komputery do grzania kadzi pośredniej, detekcji żużla, mieszania, szybkiej żyły i kontroli. Stąd pilnuje się przegrzania i jakości kęsów.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Produkty uboczne: dawne odpady dają przychód – z żużla powstaje cement, ciepło odpadowe ogrzewa miasto, a CO₂ jest wychwytywany.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Cele robotów: roboty gną i zgrzewają kosze zbrojeniowe z prętów z linii bez końca. Wywożą je wózki bez kierowcy.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Elektroliza stopionych tlenków: prąd stały rozkłada rudę rozpuszczoną w kąpieli tlenkowej na ciekłą stal i tlen. Bez węgla, bez wodoru – sam prąd.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Plazma wodorowa: miał rudy trafia do łuku plazmy wodorowej. Redukcja i topienie zachodzą w jednym naczyniu; wychodzi ciekła stal i para wodna.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Elektroliza na zimno: ruda żelaza rozpuszcza się w ługu o temperaturze około 110 °C, a prąd osadza czyste żelazo jako płyty na katodach. Płyty topi piec indukcyjny.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Odlewanie taśm: płyty żelaza z hali wanien topi się i odlewa między dwiema chłodzonymi taśmami stalowymi w cienką taśmę, którą się walcuje i zwija – od ciekłej stali do kręgu w kilka minut.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Kosmodrom: promy wielokrotnego użytku startują z zapasami, a wracają ze stalą kosmiczną z Księżyca i stalą niklową z asteroidy.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Centrum Księżyca: stąd kierujesz bazą księżycową i ją ulepszasz. Hologram pokazuje bazę na żywo.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Centrum asteroidy: stąd kierujesz rafinerią na asteroidzie i ją ulepszasz. Hologram pokazuje asteroidę i drony tnące.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Terminal maglev: towar ładuje się do kapsuł, które unoszą się na magnesach w tunelu o niskim ciśnieniu.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Stara stal do przetopienia. Piece elektryczne robią nową stal prawie z samego złomu.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Ruda żelaza: tlenek żelaza, który koks w wielkim piecu musi zredukować, żeby powstało żelazo.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Gąski surówki: surówka odlana w małe bloki przez maszynę rozlewniczą. Idzie na sprzedaż, gdy stalownia jej nie potrzebuje.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Żużel: wapno i tlenki pływające po stali. Spływa do kadzi żużlowej, a pokruszony sprzedaje się jako kruszywo.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Elektrody grafitowe doprowadzają prąd do pieca łukowego i powoli się spalają.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Wlewnice: grube żeliwne formy, w których krzepnie stal.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Gorące wlewnice prosto po zdjęciu z wlewków. Muszą ostygnąć w magazynie wlewnic, zanim znów się przydadzą.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Kształtki syfonowe: ogniotrwałe rurki, które prowadzą stal z leja pod płytą i w górę do wlewnic.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Zasypka egzotermiczna: izolujący proszek, dzięki któremu głowa wlewka dłużej jest ciekła, a jama usadowa zostaje w części do odcięcia.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Wlewek: stal odlana we wlewnicy. Gdy powstanie COS, wlewki stają się małymi partiami stali specjalnej o wyższej cenie.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Kęs: kwadratowy pręt stali z COS – wsad dla walcowni.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Pręty zbrojeniowe: żebrowane pręty, które dają betonowi wytrzymałość na rozciąganie.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Pręty hartowane: zahartowana powierzchnia i ciągliwy rdzeń – mocne i spawalne.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Walcówka: cienki drut w dużych kręgach na siatki, gwoździe i wyroby z drutu.',
'Rebar mesh: welded grids for concrete floors and walls.':'Siatka zbrojeniowa: zgrzewane kraty do betonowych podłóg i ścian.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Zbrojenie gięte: pocięte i wygięte według rysunku, gotowe do ułożenia w szalunku.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Pręty prosto z linii bez końca – hartowane w linii, pocięte i związane. Bez pieca grzewczego jest mniej CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Zgrzewane kosze zbrojeniowe prosto na budowę – najcenniejsze za tonę.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Konwertor Bessemera (wynaleziony w 1856) przedmuchuje ciekłą surówkę powietrzem. Całe ciepło daje wypalanie węgla i krzemu – bez paliwa. Tutaj: wchodzi surówka i trochę złomu chłodzącego, potem dmuch, a na koniec przechył i spust.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Piec martenowski (Siemensa-Martina, lata 1860.) ogrzewają podgrzany gaz i powietrze; topi dużo złomu, a wytop trwa godzinami. Tutaj: złom i surówka w korytach, potrzebne też wapno.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'Konwertor LD, czyli tlenowy (1952), dmucha czysty tlen z góry przez lancę. Około 40 minut na wytop, 75–85% surówki, reszta złom. Potrzebuje wapna i tlenu.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Elektryczny piec łukowy topi złom łukami z trzech elektrod grafitowych – surówka niepotrzebna. Tutaj: kosz wsadowy, prąd, wapno i tlen.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'Piec łukowy UHP (ultrawysokiej mocy) ma panele chłodzone wodą, duży transformator, lance tlenowe i wdmuch węgla do spieniania żużla. Mniej niż godzina od spustu do spustu.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Piec taśmowy: złom jedzie bez przerwy przez tunel podgrzewający prosto do płaskiej kąpieli. Około 45% stali zostaje w piecu (ciekła pozostałość), więc złom topi się, zanurzając się w ciekłej stali. Sklepienie jest zamknięte, łuk kryje się w spienionym żużlu, a praca jest równa i prawie bez migotania sieci. Spust przez dno (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'DRI z wodorem (około 2030): ten sam piec łukowy z taśmociągiem, teraz także z gorącym DRI z wodoru. Więcej DRI to czystsza stal i mniej CO₂, ale więcej prądu i wapna.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Piec topielny (około 2035): DRI topi się na zieloną surówkę w piecu elektrycznym, a stary konwertor LD wraca do pracy i świeży ją na stal z odrobiną złomu – jak w czasach LD, tylko bez koksu.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Elektroliza stopionych tlenków (około 2040): hala ogniw robi ciekłą stal z rudy i prądu. Wozy transferowe przywożą ją tutaj, a indukcyjny piec buforowy zbiera wytop i spuszcza go do kadzi odlewniczych.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Plazma wodorowa (około 2045): reaktor plazmowy zamienia miał rudy w ciekłą stal w jednym kroku. Piec buforowy przyjmuje stal i spuszcza ją do kadzi odlewniczych.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Elektroliza na zimno (około 2050): płyty żelaza z hali wanien topią się w piecu indukcyjnym i spływają do kadzi odlewniczych. Bez łuku, bez węgla – tylko prąd i czyste żelazo.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Odlewanie taśm (około 2060): piec indukcyjny nadal topi płyty dla kadzi odlewniczych, a nowa linia poniżej huty odlewa płyty prosto w cienką taśmę między dwiema chłodzonymi taśmami stalowymi i w kilka minut walcuje ją na krąg.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Transport maglev (około 2070): lewitujące magnetycznie kapsuły w tunelu o niskim ciśnieniu wożą cały eksport – po lepszej cenie niż statek.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Baza księżycowa (około 2085): na Księżycu prąd topi i rozkłada regolit na żelazo i tlen. Z żelaza powstaje stal kosmiczna, którą zwożą lądowniki towarowe.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Rafineria asteroid (około 2100): lasery tną asteroidę z żelaza i niklu, magnesy oddzielają metal, a indukcja go topi – wszystko na energii słonecznej.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'Wielki piec: ruda, koks i kamień wapienny wchodzą od góry, a od dołu wdmuchuje się gorący dmuch. Koks się pali i redukuje rudę do ciekłej surówki z około 4% węgla.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Elektryczny piec redukcyjny do surówki: ciepło dają trzy elektrody Söderberga, a koks tylko redukuje. Bez nagrzewnic – większa moc (MVA) daje więcej surówki.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Koryto na złom: złom dla konwertora. Bessemer bierze tylko trochę złomu chłodzącego; LD około jednej piątej.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Koryta wsadowe: złom ładuje się do koryt, a wsadzarka wysypuje je przez okna pieca.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Kosz wsadowy: suwnica unosi kosz nad piec, sklepienie się odsuwa i złom wpada do środka.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Zsyp na strefę załadunku: przyniesiony tu złom trafia na taśmociąg wsadowy. Suwnica wsadowa robi to sama.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'Załadunek stoi: nowa instalacja dostarcza ciekłą stal, więc nie ładuje się tu złomu.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'Załadunek stoi: piec indukcyjny dostaje płyty żelaza wagonem, więc nie ładuje się tu złomu.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Stań tutaj, gdy piec jest gotowy, a stal spłynie do kadzi.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Skip wciąga rudę po pochylni na szczyt wielkiego pieca. Tu zostaw rudę.',
'Sale at the ore train':'Sprzedaż przy pociągu z rudą',
'Pig iron is sold here.':'Tu sprzedaje się gąski surówki.',
'Electrode rack':'Stojak na elektrody',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Piec łukowy zużywa elektrody. Gdy stojak jest pusty, łuk jest słaby i piec topi wolniej.',
'Bottom plate':'Płyta syfonowa',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Tu ustaw wlewnice, a do tego kształtki i zasypkę egzotermiczną. Stal wchodzi do wlewnic od dołu.',
'Mould store':'Magazyn wlewnic',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Zimne wlewnice idą stąd na płytę syfonową. Gorące wracają tu, żeby ostygnąć.',
'Slag yard':'Plac żużlowy',
'Empty the slag pot here. The slag is sold as aggregate.':'Tu opróżnij kadź żużlową. Żużel sprzedaje się jako kruszywo.',
'Buys every product at the sales-contract price.':'Kupuje każdy wyrób po cenie z kontraktu sprzedaży.',
'Truck 2':'Ciężarówka 2',
'The ship at the quay pays the best price, for export.':'Statek przy nabrzeżu płaci najlepiej – na eksport.',
'Feed: billets':'Podajnik: kęsy',
'Drop billets here and they go into the reheating furnace.':'Zostaw tu kęsy, a trafią do pieca grzewczego.',
'Feed: coils':'Podajnik: kręgi',
'Drop wire-rod coils here and they are welded into mesh.':'Zostaw tu kręgi walcówki, a powstaną z nich siatki.',
'Feed: bars':'Podajnik: pręty',
'Drop rebar here and it is cut and bent.':'Zostaw tu pręty, a zostaną pocięte i wygięte.',
'Scrap pile':'Sterta złomu',
'Refilled by scrap deliveries. Pick up scrap here.':'Uzupełniają ją dostawy złomu. Stąd bierz złom.',
'The ore train tips ore here. Take ore to the skip.':'Pociąg wysypuje tu rudę. Zanieś ją do skipu.',
'Electrode store':'Magazyn elektrod',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Nowe elektrody grafitowe. Zanieś je na stojak przy piecu.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Gotowe kształtki syfonowe. Zanieś je na płytę syfonową.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Worki z zasypką egzotermiczną. Zanieś je na płytę syfonową.',
'Hot moulds':'Gorące wlewnice',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Wlewnice prosto po zdjęciu z wlewków. Zanieś je do magazynu wlewnic, żeby ostygły.',
'Slag pot':'Kadź żużlowa',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Napełnia się żużlem, gdy piec topi. Pełna kadź zatrzymuje piec!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Przełącznik: surówka idzie do stalowni albo jest odlewana w gąski na sprzedaż. Stań na nim, żeby przełączyć.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Przełącznik: Auto, tylko wlewki albo tylko COS. Stań na nim, żeby przełączyć.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Program walcowni: pręty, walcówka albo oba. Stań na nim, żeby przełączyć.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Przełącznik: jaką część wsadu stanowi DRI – 30, 50 czy 70%. Więcej DRI to czystsza stal i mniej CO₂, ale więcej prądu i wapna. Stań na nim, żeby przełączyć.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Przełącznik: grudki DR (czyste) albo tańsze grudki wielkopiecowe. Piec topielny znosi więcej skały płonnej niż łukowy: grudki wielkopiecowe to więcej grudek w kontrakcie, ale też więcej żużla i prądu. Stań na nim, żeby przełączyć.',
'Transport car':'Wózek transportowy',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Wózek bez kierowcy wozi gotowe wyroby ze stosu do kupca albo na następną stację. Pieniądze wpływają od razu.',
'Furnace desk':'Pulpit pieca',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Stąd steruje się piecem. Dotknij pulpitu (albo „Steruj”), żeby przejąć stery: +10% mocy i spust, gdy tylko stal jest gotowa. Odejdź, a automatyka wróci do pracy.',
'Caster desk':'Pulpit COS',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'Stąd steruje się COS. Przejmij go: +15% prędkości odlewania, dopóki tu siedzisz.',
'Ladle-crane desk':'Pulpit suwnicy lejniczej',
'The ladle crane is watched from here. It runs by itself.':'Stąd dogląda się suwnicy lejniczej. Pracuje sama.',
'Crane pulpit':'Pulpit suwnicy',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Suwnicowi siedzą tutaj i w kabinie. Suwnica złomowa pracuje sama.',
'The magnet crane is watched from here. It runs by itself.':'Stąd dogląda się suwnicy magnesowej. Pracuje sama.',
'Operator desk':'Pulpit operatora',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Stąd operatorzy prowadzą stację. Nikt nic nie nosi – wszystko przewożą suwnice, taśmociągi i wózki transportowe.',
'Control room':'Sterownia',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Stąd steruje się piecem, suwnicą lejniczą i COS. Operatorzy siedzą przy pulpitach; możesz przejąć pulpit.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'Zakonserwowane: zimne, bez dymu i światła. Kosztuje trochę utrzymania co minutę. Zburz, żeby zwolnić plac i odzyskać trochę złomu.',
'It can be restarted when a later furnace needs it.':'Można to uruchomić, gdy będzie potrzebne późniejszemu piecowi.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Zapłać za rozbiórkę starej instalacji: plac się zwalnia, koszt utrzymania znika, a trochę złomu wraca na skład.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Zakonserwowaną instalację można uruchomić, gdy potrzebuje jej późniejszy piec. Konwertor LD i jego wagony torpedo wracają z elektrycznym piecem topielnym.',
'Torpedo car':'Wagon torpedo',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Izolowany wagon szynowy, który wozi surówkę o temperaturze około 1450 °C z wielkiego pieca do stalowni.',
'Ladle':'Kadź',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Stalowy płaszcz z wyłożeniem ogniotrwałym. Odbiera stal z pieca, a suwnica niesie ją do pieca kadziowego i do odlewania.',
'Ladle car':'Wóz kadziowy',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Wóz kadziowy wiezie kadź po szynach spod spustu do pieca kadziowego, gdzie stal przechodzi obróbkę, nie zjeżdżając z wozu. Suwnica lejnicza niesie gotową kadź do odlewania, a pustą odstawia na stojak, skąd wóz zabiera ją z powrotem pod spust.',
'Hot-metal ladle':'Kadź na surówkę',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Wagon torpedo wlewa surówkę do tej kadzi, a ona ładuje ją do pieca.',
'Pig casting machine':'Maszyna rozlewnicza',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Łańcuch małych form. Surówka, która nie idzie do stalowni, jest tu odlewana w gąski.',
'Ore train':'Pociąg z rudą',
'The ore train tips iron ore into the ore yard.':'Pociąg wysypuje rudę żelaza na skład rudy.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Wolni pomocnicy czekają tu, gdy ich pracę robi suwnica albo taśmociąg, i wracają do noszenia w razie potrzeby.',
'Tapper’s desk':'Pulpit wytapiacza',
'The tapper sits here and taps the furnace for you when it is ready.':'Wytapiacz siedzi tutaj i robi za ciebie spust, gdy piec jest gotowy.',
'Stand on the pad to pay; the money goes in bit by bit.':'Stań na polu, żeby zapłacić; pieniądze spływają po trochu.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Zacznij nową hutę od zera i zdobądź know-how, które na stałe podnosi cały przychód.',
'Plot':'Działka',
'{0} will be built here.':'Tu powstanie: {0}.',
'Helper':'Pomocnik',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Izolowany wagon szynowy, który wozi zieloną surówkę z elektrycznego pieca topielnego do konwertora LD.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'Konwertor LD został zburzony. Elektryczny piec topielny potrzebuje konwertora – nowy powstaje tutaj, w stalowni.',
'Transfer car':'Wóz transferowy',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Samojezdny wóz z izolowaną kadzią. Zabiera ciekłą stal z instalacji i przelewa ją do pieca buforowego w stalowni.',
'Plate wagon':'Wagon na płyty',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Płaski wagon ze stosami płyt żelaza z hali wanien. W stalowni płyty trafiają do zasobnika pieca indukcyjnego.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Reaktor plazmowy potrzebuje wodoru: ruszają elektrolizery i magazyn H₂ ze starej instalacji DRI. Piec szybowy zostaje zimny.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'Instalacja DRI została zburzona. Reaktor plazmowy potrzebuje wodoru – elektrolizery i magazyn powstają tu na nowo.',
'Cell desk':'Pulpit ogniw',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'Stąd steruje się halą ogniw. Dotknij pulpitu, żeby go przejąć: +10% prądu w ogniwach. Odejdź, a automatyka wróci do pracy.',
'Plasma desk':'Pulpit plazmy',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Stąd steruje się reaktorem plazmowym. Dotknij pulpitu, żeby go przejąć: +10% mocy. Odejdź, a automatyka wróci do pracy.',
'Tank desk':'Pulpit wanien',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'Stąd steruje się halą wanien. Dotknij pulpitu, żeby go przejąć: +10% prądu w wannach. Odejdź, a automatyka wróci do pracy.',
'Ladle turret':'Obrotnica kadzi',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Obrotowa wieża z dwoma ramionami. Suwnica stawia pełną kadź na wolnym ramieniu z tyłu. Gdy kadź nad kadzią pośrednią jest pusta, wieża obraca się o 180° i następna odlewa bez przerwy. Pustą zdejmuje się z tyłu.',
'Ladle shroud':'Rura osłonowa kadzi',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Ceramiczna rura od zasuwy kadzi do kadzi pośredniej. Osłania stal przed powietrzem, żeby nie chłonęła tlenu i azotu.',
'Tundish':'Kadź pośrednia',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Koryto z wyłożeniem ogniotrwałym i pokrywą, na wozie. Równo rozdziela stal na wszystkie żyły i trzyma stały poziom, żeby żużel i wtrącenia wypływały. Dzięki niej odlewanie trwa, gdy obrotnica zmienia kadzie.',
'Moulds':'Krystalizatory',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Chłodzone wodą miedziane rury, po jednej na żyłę. Stal krzepnie przy miedzi w skorupę, a krystalizator drga w górę i w dół, żeby skorupa nie przywarła.',
'Spray chamber':'Komora natryskowa',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Dysze zraszają żyłę wodą poniżej krystalizatora, aż zakrzepnie na wskroś. Z komory unosi się para.',
'Withdrawal and straightening':'Ciągnięcie i prostowanie',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Napędzane pary rolek wyciągają żyłę z krystalizatora z prędkością odlewania i prostują ją z łuku. Prędkość zależy od dopływu stali: gdy następna kadź się spóźnia, żyły zwalniają (a w razie potrzeby część się zamyka), żeby kadź pośrednia nie wyschła podczas wymiany.',
'Cutting':'Cięcie',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'Żyłę tnie się w ruchu na długość kęsa. Nożyce hydrauliczne ją odcinają; palnik tnący jedzie razem z żyłą i przepala ją z mniejszą stratą stali.',
'Cooling bed':'Chłodnia',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Zębate belki przenoszą kęsy krok po kroku, a te stygną od czerwieni do szarości. Stąd idą do pieca grzewczego albo na sprzedaż.',
'Charging section':'Strefa załadunku',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'Otwarta część taśmociągu wsadowego, wzdłuż składu złomu. Suwnica magnesowa układa złom równo na całej długości, a warstwa sunie w stronę tunelu.',
'Oscillating conveyor':'Przenośnik wibracyjny',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'To nie taśma na rolkach, tylko długa stalowa rynna, którą porusza napęd: powoli naprzód, szybko z powrotem. Z każdym skokiem złom przesuwa się trochę dalej. Prędkość zależy od tempa topienia w piecu.',
'Dynamic seal':'Uszczelnienie dynamiczne',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'Przy wejściu do tunelu wentylator i ciężkie kurtyny z łańcuchów nie wpuszczają fałszywego powietrza, żeby zimne powietrze nie rozcieńczało spalin.',
'Preheating tunnel':'Tunel podgrzewający',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Spaliny z pieca (około 1200 °C) płyną tunelem w przeciwną stronę niż złom. Złom się nagrzewa – przy piecu świeci ciemną czerwienią – i potrzebuje mniej prądu do stopienia. Szybszy taśmociąg to krótszy czas w tunelu.',
'Post-combustion':'Dopalanie',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Sześć dysz wdmuchuje powietrze do tunelu. CO ze spalin spala się do CO₂ i dogrzewa złom. Ilość powietrza zależy od tlenu w gazie na wyjściu z tunelu.',
'Off-gas duct':'Kanał spalin',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Spaliny wychodzą z tunelu po stronie załadunku – nie przez sklepienie pieca – i chłodzonym wodą kanałem idą do komory osadczej, gdzie opadają iskry i gruby pył.',
'Bag filter and stack':'Filtr workowy i komin',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Gaz oczyszcza filtr workowy: pył osiada na tkaninowych workach, które czyszczą impulsy sprężonego powietrza. Wentylator wyciągowy ciągnie gaz przez całą instalację i do komina.',
'Connecting car':'Wózek łączący',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'Ostatnia, teleskopowa część taśmociągu na własnym wózku. Wjeżdża przez otwór w płaszczu pieca, a złom spada prosto do ciekłej kąpieli. Jej końcówka ma najciężej ze wszystkich.',
'Slag door':'Okno żużlowe',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'Spieniony żużel cały czas przelewa się przez próg okna żużlowego do dołu żużlowego. Tlen i węgiel podtrzymują pianę, więc łuk jest stale zakryty.',
'Slag pit':'Dół żużlowy',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Tu spływa i krzepnie żużel. Ładowarka opróżnia dół, a żużel sprzedaje się jako kruszywo. Pełny dół zatrzymuje piec!',
'Temperature robot':'Robot pomiarowy',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Robot bierze z magazynku sondę w tekturowej tulei, wsuwa lancę przez okno żużlowe do kąpieli na kilka sekund, odczytuje temperaturę i wyrzuca spaloną sondę do pojemnika.',
'Charging crane':'Suwnica wsadowa',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Suwnica z dużym elektromagnesem. Bierze złom ze składu i układa go równo wzdłuż strefy załadunku – nikt nie musi nosić złomu.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Suwnica z elektromagnesem, która sama pobiera złom.',
'A grab crane that moves ore to the skip by itself.':'Suwnica chwytakowa, która sama przenosi rudę do skipu.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'Suwnica lejnicza przenosi pełne kadzie spod spustu do pieca kadziowego i odlewania, a puste z powrotem.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Suwnica magnesowa, która przenosi kęsy z chłodni do pieca grzewczego.',
'Electrolyser hall':'Hala elektrolizerów',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Rzędy stosów elektrolizerów prądem rozkładają wodę na wodór i tlen. Wodór idzie do magazynu.',
'Hydrogen store':'Magazyn wodoru',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Zbiorniki ciśnieniowe na wodór. Magazyn zbiera nadwyżkę, gdy piec szybowy zużywa mniej, i oddaje ją, gdy zużywa więcej.',
'Rock cavern':'Kawerna skalna',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Wyłożona kawerna pod ziemią: dużo większy magazyn wodoru niż zbiorniki, z większym przepływem do pieca szybowego.',
'Shaft furnace (DRI)':'Piec szybowy (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Grudki wsypuje się od góry i opadają. Nisko wdmuchiwany gorący wodór odbiera rudzie tlen. Wychodzi żelazo gąbczaste (DRI) – i para wodna zamiast CO₂.',
'Steam stack':'Komin parowy',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Gaz gardzielowy jest płukany i chłodzony; woda się skrapla, a z komina leci para wodna. Niezużyty wodór wraca do pieca.',
'Hot DRI bin':'Zasobnik gorącego DRI',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Zasobnik na gorące DRI prosto z pieca szybowego. Stąd DRI idzie do pieca łukowego albo do elektrycznego pieca topielnego.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Grudki rudy żelaza przyjeżdżają pociągiem i są tu wysypywane. Przenośnik wwozi je na szczyt pieca szybowego.',
'DRI gallery':'Galeria DRI',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Zamknięty, izolowany przenośnik w galerii wozi gorące DRI z pieca szybowego na taśmociąg wsadowy. Tam DRI trafia pod złom, w udziale, który wybierzesz.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Długi prostokątny piec z sześcioma elektrodami Söderberga w rzędzie. DRI spada z zasobników i topi się w żużlu; surówkę spuszcza się po wschodniej stronie.',
'DRI bins':'Zasobniki DRI',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Trzy zasobniki nad piecem równo podają DRI wzdłuż całego pieca.',
'Slag tapping':'Spust żużla',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'Żużel wypływa bez przerwy po zachodniej stronie. Jest granulowany i sprzedawany do cementowni.',
'Hot-metal tapping':'Spust surówki',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'Zielona surówka spływa do wagonu torpedo. Wagony torpedo wiozą ją do konwertora LD.',
'Grinding robot':'Robot szlifierski',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Robot szlifuje pęknięcia i plamy żużla na kęsach, które brama kontrolna oznaczyła czerwonym pierścieniem. Ubywa trochę stali, ale kęs idzie za pełną cenę.',
'Tundish superheat':'Przegrzanie w kadzi pośredniej',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'O ile stopni stal w kadzi pośredniej jest gorętsza od temperatury krzepnięcia. Okno to 20–40 °C: gdy jest zimniej, wylewy zarastają, gdy goręcej, żyła musi iść wolniej. Grzanie kadzi pośredniej trzyma stały poziom.',
'Loop':'Pętla',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'Żyła wygina się w górę, gdy przybywa szybciej, niż biorą ją klatki. Pętla przejmuje też żyłę podczas wymiany walców.',
'Induction heater':'Nagrzewnica indukcyjna',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Miedziane cewki równo nagrzewają żyłę prądem do temperatury walcowania – zamiast gazowego pieca grzewczego.',
'Roll stands':'Klatki walcownicze',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Osiem klatek, na przemian poziomych i pionowych, każda z własnym silnikiem. Z każdym przejściem pręt jest cieńszy.',
'Inline quench':'Hartowanie w linii',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Mocne chłodzenie wodą daje twardą powierzchnię i ciągliwy rdzeń – mocne pręty bez drogich dodatków stopowych.',
'Laser and shear':'Laser i nożyce',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Laser mierzy wymiar, a nożyce latające tną pręt na długość w biegu.',
'Bundler':'Wiązarka',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Pręty są zbierane i wiązane w wiązki. Z paszportem produktu każda wiązka dostaje kod QR.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Transformatory i prostownik zamieniają prąd przemienny w silny prąd stały, którego potrzebują ogniwa. Szyny prądowe prowadzą go wzdłuż całej hali.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Ogniwa w rzędzie: w każdym ruda rozpuszcza się w kąpieli tlenkowej w około 1600 °C. Prąd stały oddziela ciekłą stal na dnie i tlen przy anodzie.',
'Tapping launder':'Rynna spustowa',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Z ogniw stal spływa dnem do ogrzewanej rynny, która prowadzi ją do wozu transferowego.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Bramownica jeździ wzdłuż hali i sama wymienia zużyte anody. Podczas wymiany ogniwo stoi.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'Tlen z anod jest zbierany, sprężany i sprzedawany rurociągiem – produkt uboczny, który zarabia.',
'Ore-fines silo':'Silos miału rudy',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Drobno mielona ruda żelaza. Do reaktora wdmuchuje ją sprężone powietrze.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Miał rudy spada przez łuk plazmy wodorowej z drążonej elektrody i palników. Wodór odbiera tlen; ciekła stal zbiera się na dnie.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'Gaz odlotowy to para wodna. Skraplacz zamienia ją w wodę, która wraca rurami do elektrolizerów – zamknięty obieg.',
'H₂ and water':'H₂ i woda',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'Wodór z magazynu starej instalacji DRI płynie w dół do reaktora; woda ze skraplacza wraca w górę do elektrolizerów.',
'Dissolution tank':'Zbiornik rozpuszczania',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'Drobno mielona ruda żelaza rozpuszcza się w gorącym, mocnym ługu. Bogaty roztwór pompuje się do wanien.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Rzędy wanien elektrolitycznych. Prąd osadza czyste żelazo jako płyty na katodach – trochę jak w hucie cynku.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Robot na bramownicy wyjmuje z wanien gotowe płyty żelaza i kładzie je na układarce.',
'Plate stacker':'Układarka płyt',
'The iron plates are stacked here until the plate wagons take them.':'Tu leżą płyty żelaza, dopóki nie zabiorą ich wagony.',
'Transfer line':'Linia transferowa',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Dwa tory: jednym pełne, drugim puste z powrotem. Linia biegnie obok instalacji i dalej starymi torami torped do stalowni.',
'Furnace inlet':'Wlot pieca',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Wóz transferowy wlewa stal do rynny pieca buforowego (albo zsypuje płyty na podajnik pieca indukcyjnego).',
'Plate magazine':'Magazyn płyt',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Robot podaje płyty żelaza z hali wanien do indukcyjnej kadzi pośredniej.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Indukcja topi płyty i trzyma je gorące przed odlewaniem – bez płomienia, bez łuku.',
'Belt caster':'Odlewarka taśm',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'Stal krzepnie między dwiema chłodzonymi wodą taśmami stalowymi, które biegną razem z nią. Maszyna jest dużo mniejsza niż COS i odlewa znacznie szybciej.',
'In-line stands':'Klatki w linii',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'Taśma idzie na gorąco prosto w klatki – bez pieca grzewczego, bez cięcia.',
'Laminar cooling':'Chłodzenie laminarne',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Kurtyny wodne chłodzą taśmę w kontrolowany sposób, żeby przed zwijaniem stal miała właściwą strukturę.',
'Down-coilers':'Zwijarki',
'The strip is wound into 25 t coils that go straight to export.':'Taśmę zwija się w kręgi po 25 t, które idą prosto na eksport.',
'Coil track':'Trasa kręgów',
'Driverless cars take the coils along the edge of the works to the harbour.':'Wózki bez kierowcy wiozą kręgi skrajem huty do portu.',
'Maglev tube':'Tunel maglev',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Kapsuły unoszą się na magnesach w tunelu o niskim ciśnieniu. Jadą nim do terminalu kręgi i ładunki z kosmosu.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Wszystko, co sprzedaje huta, ładuje się do kapsuł i wysyła tunelem przez morze.',
'Launch pad':'Stanowisko startowe',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Promy wielokrotnego użytku startują z zapasami i wracają z ładunkiem z kosmosu.',
'Hologram: the Moon base':'Hologram: baza księżycowa',
'The base shown live: the reactors that run light up.':'Baza na żywo: pracujące reaktory świecą.',
'Hologram: the asteroid':'Hologram: asteroida',
'The asteroid and the cutter drones shown live.':'Asteroida i drony tnące na żywo.',
'Earth':'Ziemia',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'Ziemia wschodzi nad horyzontem Księżyca. Stamtąd przylatują zapasy i tam leci stal.',
'The Moon':'Księżyc',
'The Moon base will stand here. Build it from the lunar operations room.':'Tu stanie baza księżycowa. Zbudujesz ją z centrum Księżyca.',
'The Moon base':'Baza na Księżycu',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Koparki zwożą regolit, a szklane kopuły topią go i rozkładają prądem: żelazo i krzem na katodzie, tlen na anodzie. Moc dają pola paneli słonecznych.',
'The iron-nickel asteroid':'Asteroida z żelaza i niklu',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Asteroida z prawie czystego metalu. Drony tną ją laserami.',
'The asteroid refinery':'Rafineria na asteroidzie',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'Pierścień magnetyczny oddziela metal od skały, a moduł indukcyjny go topi. Moc dają skrzydła słoneczne – a na końcu pole zwierciadeł.',
'Space':'Kosmos',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Promy, lądowniki i holowniki kursują między kosmodromem, Księżycem i asteroidą.',
// ---- the same English word, another Polish one ----
'@Støping@Casting':'Odlewanie', // the green switch and the route: Casting: Auto
'@TRYKK@TAP':'DOTKNIJ', // tap the pad
'@Selges@Sold':'Sprzedaż', // where the hot metal goes
'@fase§Cellehall@Cell hall':'Ogniwa',
'@fase§Plasmareaktor@Plasma reactor':'Plazma',
'@fase§Karhall@Tank house':'Wanny',
'@fase§Båndstøping@Strip casting':'Taśmy stalowe',
'@fase§Endeløs valsing@Endless rolling':'Walcowanie',
'@fase§Solspeil@Solar mirrors':'Zwierciadła',
'@kart§SM@OPEN HEARTH':'MARTEN',
'@kart§BÅNDOVN@CONVEYOR EAF':'TAŚMOWY',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Nikogo tu jeszcze nie było.',
'Everything on the planets works 10 % faster':'Wszystko na planetach działa o 10% szybciej',
'Planets +10 %':'Planety +10%',
'A quarter of the order is loaded · +10 {0} in the hold':'Ćwierć zamówienia załadowana · +10 {0:gen} w ładowni',
'Half of the order is loaded · +10 {0} in the hold':'Połowa zamówienia załadowana · +10 {0:gen} w ładowni',
'Three quarters of the order is loaded · +10 {0} in the hold':'Trzy czwarte zamówienia załadowane · +10 {0:gen} w ładowni',
'{0} are mounted on the ship!':'Zamontowano na statku: {0}!',
'The shipyard is open!':'Stocznia otwarta!',
'Mars can build a ship as big as a city':'Mars może zbudować statek wielki jak miasto',
'{0} is finished!':'Ukończono: {0}!',
'The ship has reached the new home!':'Statek dotarł do nowego domu!',
'Go to the ship and look':'Idź na statek i zobacz',
'The ship has arrived at {0}':'Statek dotarł do celu: {0}',
'Launch the city ship?':'Wystrzelić statek-miasto?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'Na pokładzie {0|jest|są|jest} {0} {0|osoba|osoby|osób}. Statek opuści Marsa i już nie wróci.<br><b>Mars i Ziemia pracują dalej.</b> Możesz podróżować między nimi jak dotąd.',
'Launch!':'Start!',
'+{0} {1} from the planet is in the hold':'+{0} {1:gen} z planety w ładowni',
'Star metal':'Gwiezdny metal',
'room for {0} people':'miejsca dla ludzi: {0}',
'{0} h at {1} % while away':'{0} h na {1}% pod nieobecność',
'+{0} % forms':'+{0}% wyrobów',
'flights {0} % shorter':'loty o {0}% krótsze',
'the ore robot comes along':'robot od rudy leci z tobą',
'the ingot robot comes along':'robot od wlewków leci z tobą',
'the loading robot comes along':'robot od załadunku leci z tobą',
'machines start at level {0}':'maszyny startują z poziomu {0}',
'Welcome to {0}!':'{0} wita!',
'The steelworks':'Huta',
'Order finished':'Zamówienie gotowe',
'Order {0} %':'Zamówienie {0}%',
'You are here':'Tu jesteś',
'On the way to {0}':'Kurs: {0}',
'At {0}':'Na miejscu: {0}',
'Ready to leave':'Gotowy do odlotu',
'{0} of 12 sections':'{0} z 12 sekcji',
'The city ship':'Statek-miasto',
'{0} is ready!':'Gotowe: {0}!',
'{0} comes up from the ground':'Z ziemi wychodzi: {0}',
'Carry the ore to the furnace':'Zanieś rudę do pieca',
'Carry the glowing ingots to the press':'Zanieś rozżarzone wlewki do prasy',
'Load the {0} on the shuttle':'Załaduj na prom: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: taśmociąg. Teraz wszystko płynie samo!',
'{0}: faster robots':'{0}: szybsze roboty',
'{0}: a robot carries now':'{0}: teraz nosi robot',
'A rich vein shines in the ground! Go and mark it':'W ziemi lśni bogata żyła! Idź ją oznaczyć',
'A piece of a comet has landed! Fetch it':'Spadł kawałek komety! Weź go',
'A trader has landed next to the shuttle':'Obok promu wylądował handlarz',
'Rich ore! Everything here works 2× for 2 minutes':'Bogata ruda! Wszystko tu działa 2× szybciej przez 2 minuty',
'Metal from a comet: +5 {0}':'Metal z komety: +5 {0:gen}',
'Everything here works 2× for 5 minutes':'Wszystko tu działa 2× szybciej przez 5 minut',
'+10 {0} in the hold':'+10 {0:gen} w ładowni',
'{0} +2 levels':'{0}: +2 poziomy',
'A visiting trader':'Handlarz z wizytą',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Są tu już od dawna i cieszą się ze spotkania. Wybierz prezent:',
'Extra crew':'Dodatkowa załoga',
'2× for 5 min':'2× przez 5 min',
'A crate of metal':'Skrzynia metalu',
'+10 in the hold':'+10 w ładowni',
'Machine parts':'Części maszyn',
'+2 levels':'+2 poziomy',
'Goal: build the <b>city ship</b>':'Cel: zbuduj <b>statek-miasto</b>',
'Goal: <b>launch the city ship</b>':'Cel: <b>wystrzel statek-miasto</b>',
'Everybody is aboard. Go up to the ship':'Wszyscy są na pokładzie. Leć na statek',
'People are moving aboard':'Ludzie wprowadzają się na pokład',
'{0} is printed · {1} left':'W druku: {0} · zostało {1}',
'Print the next section: {0}':'Drukuj następną sekcję: {0}',
'Saving for {0} · {1} steel':'Zbierasz na: {0} · {1} stali',
'{0} needs {1} rare metal':'{0} – potrzeba {1} rzadkiego metalu',
'Goal: <b>fly on</b>':'Cel: <b>leć dalej</b>',
'Order: <b>{0} {1}</b>':'Zamówienie: <b>{1} · {0}</b>',
'Goal: build the <b>{0}</b>':'Cel: zbuduj <b>{0}</b>',
'Empty the backpack first':'Najpierw opróżnij plecak',
'Carry crates here · {0} to go':'Zanieś tu skrzynie · zostało {0}',
'Fetch crates at the shuttle':'Weź skrzynie z promu',
'Bring the glowing ingots to the press':'Zanieś rozżarzone wlewki do prasy',
'Load the shuttle':'Załaduj prom',
'The order is finished. Go up to the ship':'Zamówienie gotowe. Leć na statek',
'A rich vein: 2× for 2 minutes':'Bogata żyła: 2× przez 2 minuty',
'Fetch the metal from the comet':'Weź metal z komety',
'Meet the trader':'Spotkaj handlarza',
'{0}: a robot that carries':'{0}: robot, który nosi',
'{0}: a belt':'{0}: taśmociąg',
'Fetch glowing ingots':'Weź rozżarzone wlewki',
'Fetch ore':'Weź rudę',
'Saving for {0} · {1} {2}':'Zbierasz na: {0} · {1} {2:gen}',
'The robots do the rest, also while you are away':'Resztę robią roboty, także pod twoją nieobecność',
'Year {0}':'Rok {0}',
'finished':'ukończone',
'{0} {1}/min':'{1}: {0}/min',
'Crates':'Skrzynie',
'Everything for the first station. The shuttle brought them.':'Wszystko na pierwszą stację. Przywiózł je prom.',
'Dug out of the ground. Two loads become one ingot.':'Wykopana z ziemi. Z dwóch ładunków powstaje jeden wlewek.',
'Tip the ore in here.':'Tu wsyp rudę.',
'Glowing ingots':'Rozżarzone wlewki',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0} prosto z pieca. Wlewki muszą trafić do prasy, póki się żarzą.',
'Into the press':'Do prasy',
'Put the glowing ingots here.':'Tu połóż rozżarzone wlewki.',
'Shaped by the press. The ship needs them.':'Uformowane w prasie. Statek ich potrzebuje.',
'Loading ramp':'Rampa załadunkowa',
'Every form counts for the order, and gives you one {0} to build with here.':'Każdy wyrób liczy się do zamówienia i daje ci trochę {0:gen} na budowę tutaj.',
'The shuttle':'Prom',
'It flies between the planet and the ship all day.':'Cały dzień lata między planetą a statkiem.',
'Up to the ship':'Na statek',
'Stand still on the ring to fly up. The planet keeps working.':'Stań nieruchomo na pierścieniu, żeby polecieć w górę. Planeta pracuje dalej.',
'The digger':'Koparka',
'Digs {0}.':'Kopie tu: {0}.',
'The furnace':'Piec',
'Melts {0} into glowing {1}.':'Topi i odlewa rozżarzone wlewki: {0} → {1}.',
'The press':'Prasa',
'Shapes glowing ingots into {0}.':'Formuje z rozżarzonych wlewków: {0}.',
'A rich vein':'Bogata żyła',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Idź tam i ją oznacz. Wszystko na planecie będzie działać 2× szybciej przez 2 minuty.',
'A piece of a comet':'Kawałek komety',
'Full of metal. Fetch it when you like.':'Pełen metalu. Weź go, kiedy chcesz.',
'Stand on the ring and choose a gift.':'Stań na pierścieniu i wybierz prezent.',
'Shipyard':'Stocznia',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Tu Mars buduje statek wielki jak miasto. Duże roboty drukują go sekcja po sekcji, także gdy gra jest zamknięta. Jedna sekcja może czekać w kolejce.',
'Next: {0}.':'Dalej: {0}.',
'The ship has left':'Statek odleciał',
'next: {0} steel and {1} rare metal':'dalej: {0} stali i {1} rzadkiego metalu',
'Carry crates to the ring.':'Zanoś skrzynie do pierścienia.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Najpierw robot, potem szybsze roboty, a na końcu taśmociąg, który sam wszystko wozi.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Każdy poziom: {0}. Co 10. poziom podwaja wynik. Zostań na polu, żeby kupować dalej.',
'{0} of 3':'{0} z 3',
'next: {0} {1}':'dalej: {0} {1:gen}',
'Up to {0}':'Do {0}',
'On the way to {0}!':'Kurs: {0}!',
'Now you can improve the ship itself':'Teraz możesz ulepszać sam statek',
'Years':'Lata',
'1880 to {0}':'1880 – {0}',
'Heats on Earth':'Wytopy na Ziemi',
'Steel cast on Earth':'Stal odlana na Ziemi',
'Steel made on Mars':'Stal z Marsa',
'People on Mars':'Ludzie na Marsie',
'People aboard':'Ludzie na pokładzie',
'Planets':'Planety',
'Forms made on the way':'Wyroby z podróży',
'{0} h':'=',
'Home':'Dom',
'Our journey':'Nasza podróż',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Zaczęło się w 1880 roku od jednego pieca i taczki rudy. Teraz na brzegu, którego nikt wcześniej nie widział, zapalają się światła.',
'Thank you for building all of it.':'Dziękujemy, że to wszystko powstało dzięki tobie.',
'The ship can stay here, or fly on to new planets.':'Statek może tu zostać albo lecieć dalej, ku nowym planetom.',
'A comet! +{0} steel and 4 rare metal':'Kometa! +{0} stali i 4 rzadkiego metalu',
'A comet! +4 {0} in the hold':'Kometa! +4 {0:gen} w ładowni',
'Tap to go on':'Dotknij, żeby przejść dalej',
'{0}<br>Mars steel':'{0}<br>marsjańskiej stali',
'{0} {1}<br>you have {2}':'{0} {1:gen}<br>masz {2}',
'Section {0} of 12: <b>{1}</b>':'Sekcja {0} z 12: <b>{1}</b>',
'{0} of 12 sections are finished':'Ukończone sekcje: {0} z 12',
'In line: <b>{0}</b>':'W kolejce: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Dalej: <b>{0}</b> · {1} stali i {2} rzadkiego metalu, płatne w stoczni na Marsie',
'The ship is finished!':'Statek jest ukończony!',
'{0} people have moved aboard of {1}':'Na pokładzie jest {0} ludzi z {1}',
'{0} people have moved aboard':'Ludzie na pokładzie: {0}',
'Launch the ship':'Wystrzel statek',
'To the shipyard':'Do stoczni',
'Tap a part of the ship to see what it is.':'Dotknij części statku, żeby zobaczyć, co to jest.',
'Arrives in {0}':'Dotrze za {0}',
'Blue seas, green land, and the first lights along the shore.':'Błękitne morza, zielony ląd i pierwsze światła wzdłuż brzegu.',
'Fly on to {0}':'Dalej, kurs: {0}',
'In orbit: {0}':'Na orbicie: {0}',
'<b>{0}</b> are mounted: {1}':'Zamontowano: <b>{0}</b>. {1}',
'Down to {0}':'W dół: {0}',
'Order: {0} of {1} {2}':'Zamówienie: {0} z {1} · {2}',
'Land on {0}':'Ląduj: {0}',
'In the hold: {0}':'W ładowni: {0}',
'In the hold: nothing yet. Planets fill it':'W ładowni: jeszcze nic. Zapełnią ją planety',
'Close the ship view':'Zamknij widok statku',
'Next: a robot':'Dalej: robot',
'Next: faster':'Dalej: szybciej',
'Next: a belt':'Dalej: taśmociąg',
'{0} is next in line':'Następne w kolejce: {0}',
'The yard prints: {0}':'Stocznia drukuje: {0}',
'Section {0} of 12':'Sekcja {0} z 12',
'READY TO LEAVE':'GOTOWY DO ODLOTU',
'people move aboard':'ludzie się wprowadzają',
'is printed now':'w druku',
'GO UP':'DO GÓRY',
'The shipyard':'Stocznia',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Mars żyje, a ludzi jest tu już {0}. Teraz chcą zobaczyć, co kryje się dalej.<br><b>Zbuduj statek wielki jak miasto</b>, w 12 sekcjach. Roboty drukują je w stoczni na południowym wschodzie, także gdy gra jest zamknięta.',
'SHIP':'STATEK',
'PRESS':'PRASA',
'LOAD':'ŁADUJ',
'RICH VEIN':'BOGATA ŻYŁA',
'COMET METAL':'METAL Z KOMETY',
'TRADER':'HANDLARZ',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Stępka',
'The backbone, forty kilometres long.':'Kręgosłup statku, długi na czterdzieści kilometrów.',
'All of Mars works 20 % faster':'Cały Mars działa o 20% szybciej',
'Assembly dock':'Dok montażowy',
'Shuttles and cranes that build the rest.':'Promy i dźwigi, które budują resztę.',
'Sections are printed 25 % faster':'Sekcje drukują się o 25% szybciej',
'Star reactor':'Gwiezdny reaktor',
'A small sun for heat and light.':'Małe słońce, które daje ciepło i światło.',
'All of Mars works 25 % faster':'Cały Mars działa o 25% szybciej',
'Fuel tanks':'Zbiorniki paliwa',
'Hydrogen for centuries.':'Wodór na całe stulecia.',
'Every flight is a quarter shorter':'Każdy lot jest o ćwierć krótszy',
'First city ring':'Pierwszy pierścień miejski',
'It spins, so people can walk. Room for a million.':'Obraca się, więc ludzie mogą po nim chodzić. Miejsce dla miliona.',
'Room for 1 million people. They start to move in':'Miejsce dla 1 miliona ludzi. Zaczynają się wprowadzać',
'Farm ring':'Pierścień rolniczy',
'Fields, orchards and fish ponds under glass.':'Pola, sady i stawy rybne pod szkłem.',
'The planets work 2 hours longer while you are away':'Planety pracują o 2 godziny dłużej pod twoją nieobecność',
'Foundry deck':'Pokład hutniczy',
'Melts whatever the voyage finds.':'Topi wszystko, co znajdzie się w podróży.',
'The furnaces on the planets work 25 % faster':'Piece na planetach pracują o 25% szybciej',
'Second city ring':'Drugi pierścień miejski',
'Streets, schools, parks and a lake.':'Ulice, szkoły, parki i jezioro.',
'Room for 1.5 million more people':'Miejsce dla kolejnych 1,5 miliona ludzi',
'Shuttle bay':'Hangar promów',
'Carries people and metal between ship and planet.':'Wozi ludzi i metal między statkiem a planetą.',
'Visitors come more often on the planets':'Na planetach częściej pojawiają się goście',
'Great dome':'Wielka kopuła',
'A forest and a sky of its own.':'Las z własnym niebem.',
'Room for half a million more people':'Miejsce dla kolejnego pół miliona ludzi',
'Bow shield':'Tarcza dziobowa',
'Stops dust at a tenth of the speed of light.':'Zatrzymuje pył przy jednej dziesiątej prędkości światła.',
'From here you can catch comets: tap them':'Stąd możesz łapać komety: dotykaj ich',
'Main engines':'Silniki główne',
'Seven bells, each as wide as a town.':'Siedem dysz, każda szeroka jak miasteczko.',
'The ship is ready to leave':'Statek jest gotowy do odlotu',
'Titanium sand':'Piasek tytanowy',
'Titanium':'Tytan',
'Hull plates':'Płyty kadłuba',
'Grey dunes under two moons.':'Szare wydmy pod dwoma księżycami.',
'Green copper ore':'Zielona ruda miedzi',
'Copper':'Miedź',
'Cooling coils':'Wężownice chłodzące',
'Green cliffs and warm rain.':'Zielone klify i ciepły deszcz.',
'Lithium ice':'Lód litowy',
'Lithium':'Lit',
'Power cells':'Ogniwa zasilające',
'An ocean under a roof of ice.':'Ocean pod dachem z lodu.',
'Tungsten rock':'Skała wolframowa',
'Tungsten':'Wolfram',
'Engine bells':'Dysze silników',
'Rivers of lava. Only tungsten stays solid here.':'Rzeki lawy. Tylko wolfram pozostaje tu w stanie stałym.',
'Crystal sand':'Piasek kryształowy',
'Star glass':'Gwiezdne szkło',
'Star windows':'Gwiezdne okna',
'Crystal forests that sing in the wind.':'Kryształowe lasy, które śpiewają na wietrze.',
'Gold gravel':'Złoty żwir',
'Gold':'Złoto',
'Sun sails':'Żagle słoneczne',
'A small world that glitters in the light of three suns.':'Mały świat, który lśni w blasku trzech słońc.',
'New home':'Nowy dom',
'Blue seas, green land, and nobody there yet.':'Błękitne morza, zielony ląd i jeszcze nikogo.',
'Loose sand. Easy to dig, easy to melt.':'Sypki piasek. Łatwo go kopać i łatwo topić.',
'Everything on the planets works 1.5× as fast':'Wszystko na planetach działa 1,5× szybciej',
'Planets 1.5×':'Planety 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'Deszcz wypłukuje rudę. Jest jej mnóstwo, ale jest mokra i topi się powoli.',
'Furnaces on the planets work 2× as fast':'Piece na planetach pracują 2× szybciej',
'Furnaces 2×':'Piece 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'Lód trudno wykopać, ale metal topi się prawie sam.',
'Robots carry 2× as much, and you walk 25 % faster':'Roboty noszą 2× więcej, a ty chodzisz o 25% szybciej',
'Robots 2×, faster walk':'Roboty 2×, szybszy krok',
'The lava heats the furnace. Tungsten is very hard to press.':'Lawa grzeje piec. Wolfram bardzo trudno się prasuje.',
'Every flight takes half the time':'Każdy lot trwa o połowę krócej',
'Flights ½':'Loty ½',
'The glass must melt slowly to be clear.':'Szkło musi topić się powoli, żeby było przejrzyste.',
'Room for 2× as many people on the ship':'Na statku jest miejsce dla 2× więcej ludzi',
'Room 2×':'Miejsce 2×',
'Gold is soft. The press flies through it.':'Złoto jest miękkie. Prasa radzi sobie z nim w mig.',
'Everything on the planets works 2× as fast':'Wszystko na planetach działa 2× szybciej',
'Planets 2×':'Planety 2×',
'Digger':'Koparka',
'Digs the ground day and night.':'Kopie dzień i noc.',
'Melts the ore. Glowing ingots come out.':'Topi rudę. Wychodzą rozżarzone wlewki.',
'Press':'Prasa',
'Shapes the glowing ingots before they cool.':'Formuje rozżarzone wlewki, zanim ostygną.',
'From here the shuttle takes everything up to the ship.':'Stąd prom zabiera wszystko na statek.',
'more ingots':'więcej wlewków',
'more forms':'więcej wyrobów',
'Ingot line':'Linia wlewków',
'drives glowing ingots to the press':'wozi rozżarzone wlewki do prasy',
'Loading line':'Linia załadunku',
'drives the forms to the shuttle':'wozi wyroby na prom',
'More people aboard means more hands: the planets work faster.':'Więcej ludzi na pokładzie to więcej rąk do pracy: planety działają szybciej.',
'Farm':'Farma',
'Good food for long shifts: the planets work longer and faster while you are away.':'Dobre jedzenie na długie zmiany: pod twoją nieobecność planety pracują dłużej i szybciej.',
'Foundry':'Odlewnia',
'Finer casting. Every ingot becomes more forms.':'Dokładniejsze odlewanie. Z każdego wlewka powstaje więcej wyrobów.',
'Engines':'Silniki',
'Shorter flights between the planets.':'Krótsze loty między planetami.',
'Shuttles':'Promy',
'Robots and machines come down with you and are ready when you land.':'Roboty i maszyny lądują razem z tobą i od razu są gotowe.',
'Cobalt rock':'Skała kobaltowa',
'Cobalt':'Kobalt',
'Drill heads':'Głowice wiertnicze',
'Silver gravel':'Srebrny żwir',
'Silver':'Srebro',
'Mirrors':'Lustra',
'Nickel sand':'Piasek niklowy',
'Nickel':'Nikiel',
'Heat pipes':'Rurki cieplne',
'Chrome ore':'Ruda chromu',
'Chrome':'Chrom',
'Bright armour':'Lśniący pancerz',
'Tin stone':'Kamień cynowy',
'Tin':'Cyna',
'Organ pipes':'Piszczałki organowe',
'Platinum grains':'Ziarna platyny',
'Platinum':'Platyna',
'Sensors':'Czujniki',
'Bismuth crystals':'Kryształy bizmutu',
'Bismuth':'Bizmut',
'Rainbow panels':'Tęczowe panele',
'Magnesium salt':'Sól magnezowa',
'Magnesium':'Magnez',
'Light frames':'Lekkie ramy',
'Iridium dust':'Pył irydowy',
'Iridium':'Iryd',
'Star anchors':'Gwiezdne kotwice',
'Zinc bloom':'Kwiat cynkowy',
'Zinc':'Cynk',
'Roof plates':'Płyty dachowe',
'Red plains and slow storms.':'Czerwone równiny i powolne burze.',
'Blue sand under a green sun.':'Niebieski piasek pod zielonym słońcem.',
'Black rock and white rivers of cloud.':'Czarna skała i białe rzeki chmur.',
'Pink dunes and warm evenings.':'Różowe wydmy i ciepłe wieczory.',
'Yellow grass as far as you can see.':'Żółta trawa aż po horyzont.',
'White salt and total silence.':'Biała sól i zupełna cisza.',
'Violet moss on every stone.':'Fioletowy mech na każdym kamieniu.',
'Copper red canyons, one inside the other.':'Miedzianoczerwone kaniony, jeden w drugim.',
'A sea of teal glass.':'Morze turkusowego szkła.',
}});
