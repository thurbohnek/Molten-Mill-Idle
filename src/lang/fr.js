/* fr. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check fr */
/* Glossary (fr, tu), the same word everywhere:
   works/mill usine · steel mill, melt shop aciérie · plant (one unit) installation · ironworks usine à fonte · station poste · blast furnace haut fourneau · electric iron smelter bas fourneau électrique
   hot metal fonte liquide · green hot metal fonte verte · pig iron gueuses · BOF convertisseur LD · open hearth four Martin · EAF four à arc · conveyor EAF four (à arc) à convoyeur
   electric smelting furnace four de fusion électrique · holding furnace four de maintien · shaft furnace four à cuve · hot stoves cowpers · coke plant cokerie · pellets boulettes · sinter plant agglomération
   heat coulée · to tap couler (the pad: COULÉE) · tapper fondeur · charge charge, to charge charger · ladle poche · ladle furnace four-poche · ladle car chariot à poche · ladle turret tourelle à poches
   ladle stand support à poches · shroud tube de protection · tundish répartiteur · nozzle busette · slide gate tiroir · strand brin · mould lingotière · ingot lingot · bottom pouring coulée en source
   bottom plate plaque de base · runner bricks briques de canal · hot-top poudre exothermique · caster coulée continue (its switch: Billettes) · billet billette · cooling bed refroidissoir
   slag laitier (the trade word, never scorie) · slag pot pot à laitier · slag pit fosse · scrap ferraille · scrap bucket panier · charging box caisse · crane pont · conveyor convoyeur · off-gas fumées
   reheating réchauffage · rolling mill laminoir · stand cage · quench trempe · loop boucle · rebar rond à béton · wire rod fil machine (couronnes) · mesh treillis soudé · cut & bend coupe-pliage
   bent rebar rond façonné · rebar cage cage d’armature · bundle botte · strip bande · steel belt courroie · strip coil bobine · cell hall salle des cellules · tank house salle des cuves
   launder rigole · ore fines fines de minerai · transfer car chariot de transfert · buy pad case · switch interrupteur · desk pupitre · take over prendre la main · helper aide
   mothballed sous cocon · laid down à l’arrêt · demolish démolir · restart relancer · upgrade amélioration · income revenus · bottleneck goulot
   Mars and the ship: people habitants · steel store stock · supply crates caisses de matériel */
I18N.add('fr',{name:'Français',beta:true,dec:',',tho:'\u00a0',plural:'one2',
forms:{/* with the article, with à, with de */
le:{'ferraille':'la ferraille','minerai':'le minerai','gueuses':'les gueuses','laitier':'le laitier','électrodes':'les électrodes','lingotières':'les lingotières','lingotières chaudes':'les lingotières chaudes','briques de canal':'les briques de canal','poudre exothermique':'la poudre exothermique','lingots':'les lingots','billettes':'les billettes','ronds à béton':'les ronds à béton','Rond trempé':'les ronds trempés','fil machine':'le fil machine','treillis soudé':'le treillis soudé','ronds façonnés':'les ronds façonnés','rond à béton sans fin':'le rond à béton sans fin','cages d’armature':'les cages d’armature','pont à ferraille':'le pont à ferraille','pont à minerai':'le pont à minerai','pont à poches':'le pont à poches','pont à aimant':'le pont à aimant','pont de chargement':'le pont de chargement'},
au:{'le skip':'au skip','le train à minerai':'au train à minerai','la zone de chargement':'à la zone de chargement','le râtelier à électrodes':'au râtelier à électrodes','la plaque de base':'à la plaque de base','le stock de lingotières':'au stock de lingotières','le parc à laitier':'au parc à laitier','le camion':'au camion','le camion 2':'au camion 2','le train':'au train','le quai':'au quai','le four de réchauffage':'au four de réchauffage','la soudeuse de treillis':'à la soudeuse de treillis','le coupe-pliage':'au coupe-pliage'},
de:{'chaux/dolomie':'de la chaux/dolomie','oxygène':'de l’oxygène','charbon':'du charbon','coke':'du coke','cowpers':'des cowpers'}},
texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Porter plus', // Større bæring
'Walk faster':'Marcher plus vite', // Raskere gange
'Scrap supply':'Plus de ferraille', // Skraptilførsel
'Scrap crane':'Pont à ferraille', // Skrapkran
'Bigger scrap box':'Plus grande caisse', // Større skrapkasse
'Scrap pile 2':'Tas de ferraille 2', // Skraphaug 2
'Bigger magnet':'Plus gros aimant', // Større magnet
'Bucket preheating':'Préchauffer le panier', // Kurvforvarming
'Scrap sorting':'Tri de la ferraille', // Skrapsortering
'Bigger converter':'Plus gros convertis\u00adseur', // Større konverter
'Stronger blowing engine':'Soufflante plus forte', // Sterkere blåsemaskin
'Faster tapping':'Coulée plus rapide', // Raskere tapping
'Tapper':'Fondeur',
'Extra ladle':'Poche en plus', // Ekstra øse
'Bigger slag pot':'Plus gros pot à laitier', // Større slaggpotte
'Slag pot carrier':'Camion à laitier', // Slaggbil
'Tap automation':'Coulée automatique', // Tappeautomatikk
'Lime & dolomite':'Chaux et dolomie', // Kalk og dolo
'Oxygen plant':'Usine à oxygène', // Oksygenanlegg
'Door lance':'Lance de porte', // Dørlanse
'Electrode crane':'Pont à électrodes', // Elektrodekran
'Coal injection':'Injection de charbon', // Kullinjeksjon
'Bigger blast furnace':'Plus gros haut fourneau', // Større masovn
'Ore supply':'Plus de minerai', // Malmtilførsel
'Ore crane':'Pont à minerai', // Malmkran
'Bigger skip':'Plus gros skip', // Større skip
'Bigger torpedo car':'Plus gros wagon-torpille', // Større torpedovogn
'Extra torpedo car':'Wagon-torpille en plus', // Ekstra torpedovogn
'Coke plant':'Cokerie', // Koksverk
'Hot stoves':'Cowpers', // Cowpere
'Sinter plant':'Agglomé\u00adration', // Sinterverk
'Better metallurgy':'Meilleure métallurgie', // Bedre metallurgi
'Faster treatment':'Traitement plus rapide', // Raskere behandling
'New ladle crane':'Nouveau pont à poches', // Ny øsekran
'More moulds':'Plus de lingotières', // Flere kokiller
'Bigger moulds':'Plus grosses lingotières', // Større kokiller
'Faster solidi\u00adfication':'Solidifi\u00adcation rapide', // Raskere størkning
'Faster mould crane':'Pont lingotières rapide', // Raskere kokillekran
'Runner-brick store':'Stock de briques', // Kanalsteinlager
'Hot-top compound':'Poudre exothermique', // Varmholdsmasse
'More strands':'Plus de brins', // Flere strenger
'Casting speed':'Vitesse de coulée', // Støpefart
'Cutting torch':'Chalumeau de coupe', // Skjærebrenner
'Ladle turret (sequence)':'Tourelle à poches (séquence)', // Øsetårn (sekvens)
'Sales contract':'Contrat de vente', // Salgsavtale
'Helper speed':'Aides plus rapides', // Hjelperfart
'Helper capacity':'Aides plus forts', // Hjelperkapasitet
'Night shift':'Équipe de nuit', // Nattskift
'Cleaning contract':'Contrat de nettoyage', // Renholdsavtale
'Shift supervisor':'Chef d’équipe', // Skiftleder
'Furnace capacity':'Capacité du four', // Ovnskapasitet
'Walking-beam furnace':'Four à longerons', // Bjelkeovn
'Magnet crane':'Pont à aimant', // Magnetkran
'Hot charging':'Enfourne\u00adment à chaud', // Varminnsetting
'Rolling speed':'Vitesse de laminage', // Valsefart
'Slit rolling':'Laminage fendu', // Splittvalsing
'Roller table to cut & bend':'Rouleaux à coupe-pliage', // Rullebane til klipp og bøy
'Quench capacity':'Capacité de trempe', // Bråkjølingskapasitet
'Finishing-block speed':'Bloc finisseur rapide', // Finverksfart
'Cooling fans':'Ventilateurs', // Kjølevifter
'Coil conveyor':'Convoyeur de couronnes', // Kveiletransport
'Welding speed':'Vitesse de soudage', // Sveisefart
'Bending speed':'Vitesse de pliage', // Bøyefart
'Rail contract':'Contrat ferroviaire', // Togavtale
'Shipping contract':'Contrat maritime', // Kaiavtale
'Tundish heating':'Répartiteur chauffé', // Fordelervarme
'Slag detection':'Détection du laitier', // Slaggvakt
'EM stirring':'Brassage EM', // EM-omrøring
'High-speed strand':'Brin à grande vitesse', // Hurtigstreng
'Inspection arch':'Arche d’inspection', // Inspeksjonsbue
'Product passport':'Passeport produit', // Produktpass
'Endless line':'Ligne sans fin', // Endeløs linje
'Line speed':'Vitesse de ligne', // Linjefart
'Loop buffer':'Réserve de boucle', // Sløyfebuffer
'Robot cell':'Cellule robotisée', // Robotcelle
'Robot speed':'Vitesse des robots', // Robotfart
'Slag to cement':'Laitier en ciment', // Slagg til sement
'District heating':'Chauffage urbain', // Fjernvarme
'CO₂ capture':'Captage du CO₂', // CO₂-fangst
'Digital twin':'Jumeau numérique', // Digital tvilling
'Electrolysers':'Électro\u00adlyseurs', // Elektrolysører
'H₂ storage':'Stockage de H₂', // H₂-lager
'Bigger shaft furnace':'Plus gros four à cuve', // Større sjaktovn
'Pellet supply':'Plus de boulettes', // Pellettilførsel
'DRI conveyor':'Convoyeur DRI', // DRI-bånd
'More power (MW)':'Plus de puissance (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Gros wagons-torpilles', // Større torpedovogner
'More cells':'Plus de cellules', // Flere celler
'Rectifier':'Redresseur', // Likeretter
'Anode robot':'Robot à anodes', // Anoderobot
'O₂ compressor':'Compresseur O₂', // O₂-kompressor
'Bigger transfer ladle':'Grosse poche de transfert', // Større overføringsøse
'Extra transfer car':'Chariot en plus', // Ekstra overføringsvogn
'Induction power':'Puissance d’induction', // Induksjonseffekt
'Plasma power (MW)':'Puissance du plasma (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Plus de torches à plasma', // Flere plasmabrennere
'Ore fines supply':'Plus de fines de minerai', // Malmstøvtilførsel
'Steam condenser':'Conden\u00adseur de vapeur', // Dampkondensator
'More tanks':'Plus de cuves', // Flere elektrolysekar
'Current density':'Densité de courant', // Strømtetthet
'Harvest robot':'Robot de récolte', // Høsterobot
'Belt speed':'Vitesse des courroies', // Båndfart
'Induction tundish':'Répartiteur à induction', // Induksjonsfordeler
'Extra down-coiler':'Bobineuse en plus', // Ekstra haspel
'Thinner gauge':'Bande plus mince', // Tynnere bånd
'Pod speed':'Vitesse des capsules', // Kapselfart
'Tube vacuum':'Vide du tube', // Rørvakuum
'Launch cadence':'Rythme des lancements', // Oppskytningstakt
'Solar arrays':'Panneaux solaires', // Solcellefelt
'Regolith excavators':'Excavateurs à régolithe', // Regolittgravere
'More reactors':'Plus de réacteurs', // Flere reaktorer
'Cargo landers':'Atterris\u00adseurs cargo', // Lastelandere
'Cutting lasers':'Lasers de découpe', // Skjærelasere
'Magnetic separators':'Séparateurs magnétiques', // Magnetseparatorer
'Induction melters':'Fours à induction', // Induksjonssmelter
'Return tugs':'Remor\u00adqueurs de retour', // Returslepere
'Wall injectors':'Injecteurs muraux', // Vegginjektorer
'Pellet plant':'Usine de boulettes', // Pelletverk
'More boxes':'Plus de caisses', // Flere kasser
'Bigger furnace':'Plus gros four', // Større ovn
'Stronger burners':'Brûleurs plus forts', // Sterkere brennere
'Faster refining':'Affinage plus rapide', // Raskere raffinering
'Stronger O₂ lance':'Lance O₂ plus forte', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Plus gros panier', // Større skrapkurv
'More power':'Plus de puissance', // Mer effekt
'More power (MVA)':'Plus de puissance (MVA)', // Mer effekt (MVA)
'Bigger belt':'Plus gros convoyeur', // Større bånd
'Car speed':'Vitesse des wagons', // Vognfart
'Car capacity':'Capacité des wagons', // Vognkapasitet
'Faster conveyor':'Convoyeur plus rapide', // Raskere bånd
'Bigger plate wagons':'Gros wagons à plaques', // Større platevogner
'Extra plate wagon':'Wagon à plaques en plus', // Ekstra platevogn
'Ore helper':'Aide minerai', // Malmhjelper
'Scrap helper':'Aide ferraille', // Skraphjelper
'Crane operator':'Pontier', // Kranfører
'Furnace helper':'Aide du four', // Ovnshjelper
'Control-room operator':'Opérateur de contrôle', // Kontrollromsoperatør
'Ingot helper':'Aide lingots', // Blokkhjelper
'Teeming operator':'Opérateur lingots', // Blokkoperatør
'Billet helper':'Aide billettes', // Emnehjelper
'Caster operator':'Opérateur de coulée', // Strengoperatør
'Rolling-mill helper':'Aide laminoir', // Valseverkshjelper
'Mill operator':'Lamineur', // Valseoperatør
'Quench helper':'Aide trempe', // Bråkjølingshjelper
'Quench operator':'Opérateur trempe', // Bråkjølingsoperatør
'Wire-rod helper':'Aide fil machine', // Valstrådhjelper
'Wire-rod operator':'Opérateur fil machine', // Valstrådoperatør
'Mesh helper':'Aide treillis', // Netthjelper
'Welding operator':'Opérateur soudage', // Sveiseoperatør
'Bending helper':'Aide pliage', // Bøyehjelper
'Bending operator':'Opérateur pliage', // Bøyeoperatør
'DRI operator':'Opérateur DRI', // DRI-operatør
'Cell operator':'Opérateur cellules', // Celleoperatør
'Plasma operator':'Opérateur plasma', // Plasmaoperatør
'Tank operator':'Opérateur cuves', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'APPROS · FONTE', // FORSYNING · RÅJERN
'IRONMAKING':'USINE À FONTE', // RÅJERNSVERK
'SCRAP YARD':'PARC À FERRAILLE', // SKRAPPLASS
'SUPPLY · FURNACE':'APPROS · FOUR', // FORSYNING · OVN
'MELT SHOP':'ACIÉRIE', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'FOUR-POCHE', // ØSEOVN
'INGOT CASTING':'LINGOTS', // BLOKKSTØPING
'CONTINUOUS CASTER':'COULÉE CONTINUE', // STRANGGJUTING
'SALE':'VENTE', // SALG
'REHEATING':'RÉCHAUFFAGE', // GJENNOMVARMING
'ROLLING MILL':'LAMINOIR', // VALSEVERK
'QUENCH LINE':'TREMPE', // BRÅKJØLING
'WIRE ROD':'FIL MACHINE', // VALSTRÅD
'MESH WELDING':'TREILLIS SOUDÉ', // NETTVERK
'SALE 2':'VENTE 2', // SALG 2
'CUT & BEND':'COUPE-PLIAGE', // KLIPP OG BØY
'SHIPPING':'EXPÉDITION', // UTLASTING
'RESERVE PLOT':'TERRAIN DE RÉSERVE', // RESERVETOMT
'CONTROL ROOM':'SALLE DE CONTRÔLE', // KONTROLLROM
'ENDLESS LINE':'LIGNE SANS FIN', // ENDELØS LINJE
'CASTING TECH':'TECHNIQUE DE COULÉE', // STØPETEKNIKK
'BY-PRODUCTS':'COPRODUITS', // BIPRODUKTER
'ROBOT CELLS':'CELLULES ROBOTISÉES', // ROBOTCELLER
'HYDROGEN DRI':'DRI À L’HYDROGÈNE', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'FOUR DE FUSION ÉLECTRIQUE', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ÉLECTROLYSE D’OXYDES FONDUS', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'RÉACTEUR À PLASMA', // PLASMAREAKTOR
'ELECTROWINNING':'ÉLECTROLYSE À FROID', // KALD ELEKTROLYSE
'STRIP CASTING':'COULÉE DE BANDE', // BÅNDSTØPING
'SPACEPORT':'SPATIOPORT', // ROMHAVN
'LUNAR OPS':'OPÉRATIONS LUNAIRES', // MÅNEDRIFT
'ASTEROID OPS':'OPÉRATIONS ASTÉROÏDE', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'TERMINAL MAGLEV', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Le four attend la ferraille du pont',
'Production':'Production', // tab§Produksjon
'2× income':'Revenus 2×', // tab§2× inntekt
'Stats':'Stats', // tab§Statistikk
'Settings':'Réglages', // tab§Innstillinger
'Pads':'Cases', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Tu portes {0}/{1}\u00a0: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Goulot à régler\u00a0: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Économise pour\u00a0: {0} (encore {1})', // Spar til {0}: {1} igjen
'Thanks for watching!':'Merci d’avoir regardé\u00a0!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'Les <b>revenus 2× pendant 10 minutes</b> sont activés.<br>Le temps restant s’affiche dans le menu.',
'Doubled!':'Doublé\u00a0!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Tu as reçu <b>+{0}</b> en plus.<br>{1} au total pendant ton absence.',
'Welcome back':'Content de te revoir', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Pendant ton absence, l’usine a gagné <b>{0}</b>.<br>Regarder une courte vidéo pour doubler\u00a0?',
'▶ Double it':'▶ Doubler', // ▶ Doble
'+{0} · doubled!':'+{0} · doublé\u00a0!', // +{0} · doblet!
'The mill is complete':'L’usine est complète', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 ans d’acier – de Bessemer à l’électrolyse à froid',
'Skip':'Passer', // Hopp over
'Heats':'Coulées', // Charger
'Steel cast':'Acier coulé', // Stål støpt
'Products sold':'Produits vendus', // Varer solgt
'CO₂ per tonne of steel':'CO₂ par tonne d’acier', // CO₂ per tonn stål
'Mill no. {0}':'Usine n° {0}', // Verk nr. {0}
'Your steel mill':'Ton aciérie', // Ditt stålverk
'Keep running':'Continuer', // Fortsett
'The ending':'La fin', // Avslutningen
'{0} h {1} min':'=', // {0} t {1} min
'{0} min':'=',
'CO₂: {0} t per tonne of steel':'CO₂\u00a0: {0} t par tonne d’acier', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Tous les fours que tu as construits sont encore debout – du convertisseur Bessemer de 1880 au four à induction de 2050.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Commence une nouvelle usine et gagne <b>+{0} d’expertise</b>\u00a0: tous les revenus passent à ×{1}.',
'Earn {0} in total to start a new mill.':'Gagne {0} au total pour commencer une nouvelle usine.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'FOUR DE MAINTIEN', // HOLDEOVN
'INDUCTION FURNACE':'FOUR À INDUCTION', // INDUKSJONSOVN
'Molten oxide electrolysis':'Électrolyse d’oxydes fondus', // Smelteelektrolyse
'Hydrogen plasma':'Plasma d’hydrogène', // Hydrogenplasma
'Low-temperature electrowinning':'Électrolyse à froid', // Kald elektrolyse
'Hydrogen plasma reactor':'Réacteur à plasma d’hydrogène', // Hydrogenplasma-reaktor
'Holding furnace':'Four de maintien', // Holdeovn / fase§Holdeovn
'@fase§Holdeovn@Holding furnace':'Maintien',
'Induction furnace':'Four à induction', // Induksjonsovn
'Cell hall':'Salle des cellules', // Cellehall / fase§Cellehall
'@fase§Cellehall@Cell hall':'Cellules',
'Plasma reactor':'Réacteur à plasma', // Plasmareaktor / fase§Plasmareaktor
'@fase§Plasmareaktor@Plasma reactor':'Plasma',
'Tank house':'Salle des cuves', // Karhall / fase§Karhall
'@fase§Karhall@Tank house':'Cuves',
'≈6 s':'=',
'HOLDING':'MAINTIEN', // kart§HOLDEOVN
'INDUCTION':'INDUCTION', // kart§INDUKSJON
'Induction':'Induction', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Une longue salle de cellules d’électrolyse\u00a0: le courant continu sépare le minerai de fer en acier liquide et en oxygène.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Dans l’aciérie, un four à induction reçoit l’acier de la salle des cellules et le coule dans les poches. Le convertisseur LD est arrêté.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Les fines de minerai sont soufflées dans un arc de plasma d’hydrogène\u00a0: il en sort de l’acier liquide et de la vapeur d’eau. Relance les électrolyseurs pour l’hydrogène.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Le fer se dépose en plaques dans des cuves tièdes. Des robots récoltent les plaques, qui sont fondues dans un four à induction.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Le four de maintien devient un puissant four à induction qui fond les plaques de fer de la salle des cuves.',
'Iron plates':'Plaques de fer', // Jernplater
'Oxygen':'Oxygène', // Oksygen
'cells':'cellules', // celler
'% running':'% en marche', // % i drift
'O₂ price ×{0}':'Prix de l’O₂ ×{0}', // O₂-pris ×{0}
'torches':'torches', // brennere
'+{0} % ore fines':'+{0}\u00a0% de fines de minerai', // +{0} % malmstøv
'% water back':'% d’eau récupérée', // % vann tilbake
'tanks':'cuves', // kar
'+{0} % plates':'+{0}\u00a0% de plaques', // +{0} % plater
'Resting – steel is made from ore':'Au repos – l’acier vient du minerai', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Au repos – ni chaux ni charbon à fournir', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min de H₂ vers le réacteur à plasma', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Alimenté par\u00a0: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'salle des cellules', // cellehallen
'plasma reactor':'réacteur à plasma', // plasmareaktoren
'tank house':'salle des cuves', // karhallen
'Waiting for plates':'Attend des plaques', // Venter på plater
'The plate stack is full':'La pile de plaques est pleine', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min de plaques · {1} {1|cuve|cuves}', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Goulot\u00a0: chariots de transfert', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Attend l’aciérie', // Venter på stålverket
'Bottleneck: ore fines':'Goulot\u00a0: fines de minerai', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Goulot\u00a0: hydrogène', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min d’acier · {1} {1|cellule|cellules}', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min d’acier · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'Les {0} t d’acier restées dans l’ancienne ligne sont coulées en lingots',
'{0} is laid down – demolish it or leave it':'{0}\u00a0: à l’arrêt – à démolir ou à garder', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'L’hydrogène va au réacteur à plasma – la vapeur est condensée et l’eau retourne aux électrolyseurs',
'Cells':'Cellules', // Celler
'{0} of {1} · {2} kA':'{0} sur {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Changement d’anode', // Anodebytte
'{0} % running':'{0}\u00a0% en marche', // {0} % i drift
'{0} t/min sold':'{0} t/min vendues', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} {1|torche|torches}', // {0} MW · {1} brennere
'Ore fines':'Fines de minerai', // Malmstøv
'Water back':'Eau récupérée', // Vann tilbake
'Tanks':'Cuves', // Kar
'Harvest':'Récolte', // Høsting
'{0} t/min':'=',
'On the cathodes':'Sur les cathodes', // På katodene
'Cars':'Chariots', // Vogner
'{0} kA per cell':'{0} kA par cellule', // {0} kA per celle
'{0} t in the launder':'{0} t dans la rigole', // {0} t i renna
'{0} % of the time running':'En marche {0}\u00a0% du temps', // {0} % av tiden i drift
'{0} t/min O₂':'{0} t/min d’O₂',
'{0} t/min in':'{0} t/min en entrée', // {0} t/min inn
'{0} % water back':'{0}\u00a0% d’eau récupérée', // {0} % vann tilbake
'{0} t/min H₂':'{0} t/min de H₂',
'{0} t':'=',
'Plate bin {0}/{1} t':'Trémie à plaques {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Goulot\u00a0: eau pour l’électrolyse', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Goulot\u00a0: wagons à plaques', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Prêt – attend le four de maintien', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Prêt – relance les électrolyseurs', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Prêt – attend le four à induction', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Goulot\u00a0: robot de récolte', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Goulot\u00a0: cuves d’électrolyse', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'Démolition finie\u00a0: {0} – aucun terrain de réserve libre', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Tu pilotes la salle des cellules au pupitre (+10\u00a0% de courant)',
'You run the plasma reactor from the desk (+10 % power)':'Tu pilotes le réacteur à plasma au pupitre (+10\u00a0% de puissance)',
'You run the tank house from the desk (+10 % current)':'Tu pilotes la salle des cuves au pupitre (+10\u00a0% de courant)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Le réacteur à plasma a besoin d’hydrogène\u00a0: relance les électrolyseurs de l’ancienne usine DRI.',
'Steel from ore and electricity':'De l’acier avec du minerai et du courant', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'La salle des cellules sépare le minerai de fer avec du courant continu\u00a0: l’acier liquide se dépose au fond des cellules, l’oxygène monte aux anodes et se vend.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Des chariots de transfert portent l’acier à un four de maintien à induction dans l’aciérie, qui le coule dans les poches. Achète plus de cellules et plus de courant.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'Le convertisseur LD, le four de fusion et l’usine DRI sont arrêtés. Touche pour fermer.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Les fines de minerai sont soufflées dans un arc de plasma d’hydrogène. La réduction et la fusion se font dans la même cuve – il en sort de l’acier liquide et de la vapeur d’eau.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Les électrolyseurs de l’ancienne usine DRI font l’hydrogène. Le condenseur retransforme la vapeur en eau et la renvoie – un cycle que tu peux voir.',
'The cell hall is laid down. Tap to close.':'La salle des cellules est arrêtée. Touche pour fermer.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Le minerai de fer est dissous dans un bain de soude à environ 110 °C, et le courant dépose du fer pur en plaques sur les cathodes. Des robots récoltent les plaques.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Des wagons portent les plaques à l’aciérie, où le four de maintien est devenu un puissant four à induction qui les fond. Maintenant, le goulot, c’est le four.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Le réacteur à plasma et l’usine DRI sont arrêtés. Touche pour fermer.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Revenus <b>{0}</b> · Acier liquide <b>{1} t/min</b>',
'STEEL?':'ACIER\u00a0?', // STÅL?
'FILLING':'REMPLIT', // FYLLES
'PLATES?':'PLAQUES\u00a0?', // PLATER?
'Hydrogen DRI':'DRI à l’hydrogène', // Hydrogen-DRI
'DRI CONVEYOR EAF':'FOUR DRI À CONVOYEUR', // DRI-BÅNDOVN
'DRI EAF':'FOUR DRI', // kart§DRI-BÅNDOVN
'Electric smelting':'Fusion électrique', // Elektrisk smelteovn
'Electric smelting furnace':'Four de fusion électrique', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Usine DRI à l’hydrogène', // Hydrogen-DRI-anlegg
'Smelting furnace':'Four de fusion', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'L’électrolyse produit l’hydrogène qui réduit les boulettes de minerai de fer en DRI. Le DRI chaud alimente le four à convoyeur.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Fond le DRI en fonte verte. Relance le convertisseur LD pour l’affiner.',
'Bigger rock cavern':'Plus grande caverne', // Større fjellhall
'DRI share':'Part de DRI', // DRI-andel
'Pellet type':'Type de boulettes', // Pellettype
'BF grade':'Haut fourneau', // sw§Masovn
'DR grade':'DR', // sw§DR-grad
'Blast-furnace pellets':'Boulettes de haut fourneau', // Masovnspellets
'DR-grade pellets':'Boulettes DR', // DR-pellets
'Blast-furnace pellets (cheaper)':'Boulettes de haut fourneau (moins chères)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Caverne\u00a0: stockage ×{0}', // Fjellhall: ×{0} lager
't H₂':'t de H₂',
't/min':'=',
'+{0}% pellets':'+{0}\u00a0% de boulettes', // +{0} % pellets
'Bottleneck: electrolysis':'Goulot\u00a0: électrolyse', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Goulot\u00a0: stockage de H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Goulot\u00a0: four à cuve', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Goulot\u00a0: boulettes', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Goulot\u00a0: convoyeur DRI', // Flaskehals: DRI-bånd
'DRI bin full':'Trémie de DRI pleine', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min de DRI · {1}\u00a0% de la charge', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} t/min de DRI',
'Waiting for the LD converter':'Attend le convertisseur LD', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Goulot\u00a0: puissance du four (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Attend du DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'La fonte verte du four de fusion électrique va au convertisseur en wagon-torpille',
'The scrap on the conveyor goes back to the scrap yard':'La ferraille du convoyeur retourne au parc à ferraille',
'Rebuild':'Reconstruire', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Objectif\u00a0: <span>{0}</span> – va sur la case', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Le four de fusion électrique a besoin du convertisseur\u00a0: la fonte verte va au convertisseur LD en wagon-torpille.',
'Hydrogen replaces coal':'L’hydrogène remplace le charbon', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Des électrolyseurs font de l’hydrogène. Dans le four à cuve, il réduit les boulettes de minerai de fer en éponge de fer (DRI) – la cheminée rejette de la vapeur d’eau, pas du CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Le DRI chaud prend un convoyeur en galerie jusqu’au convoyeur de chargement et se mélange à la ferraille. Plus de DRI donne un acier plus propre et moins de CO₂ (meilleur prix vert), mais demande plus de puissance et de chaux. Règle la part avec l’interrupteur.',
'The plant is run from the desk in the DRI plant. Tap to close.':'L’usine se pilote au pupitre de l’usine DRI. Touche pour fermer.',
'Electric smelting furnace + LD converter':'Four de fusion électrique + convertisseur LD', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Le four de fusion électrique fond le DRI en fonte verte avec six électrodes en ligne. Le laitier s’écoule en continu à un bout et se vend à la cimenterie.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'Le convertisseur LD tourne à nouveau\u00a0: des wagons-torpilles lui apportent la fonte, et il la souffle en acier avec un peu de ferraille – comme avant. Les boulettes moins chères marchent aussi.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Le four à convoyeur est sous cocon sur un terrain de réserve. Touche pour fermer.',
'the shaft furnace':'le four à cuve', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Tu pilotes le four à cuve au pupitre (+10\u00a0% de DRI)',
'Pellet yard':'Parc à boulettes', // Pelletlager
'Hydrogen':'Hydrogène',
'Shaft furnace':'Four à cuve', // Sjaktovn
'Pellets':'Boulettes',
'DRI (sponge iron)':'DRI (éponge de fer)', // DRI (jernsvamp)
'Electrolysis':'Électrolyse', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} MW · {1} t de H₂/min',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · débit {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · {2} t/min en entrée', // {0}/{1} t · {2} t/min inn
'Grade':'Qualité', // Kvalitet
'DRI bin':'Trémie de DRI', // DRI-lager
'{0}% (set {1}%)':'{0}\u00a0% (réglé sur {1}\u00a0%)', // {0} % (satt {1} %)
'CO₂':'=',
'{0} t/t steel':'{0} t/t d’acier', // {0} t/t stål
'Power':'Puissance', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min de fonte', // {0} MW · {1} t/min råjern
'Torpedo cars':'Wagons-torpilles', // Torpedovogner
'{0} × {1} t':'=',
'store full':'stock plein', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t de H₂ · débit {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} sur {1} t/min de DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'Part de DRI {0}\u00a0%', // DRI-andel {0} %
'{0} t in the furnace':'{0} t dans le four', // {0} t i ovnen
'Endless rebar':'Rond à béton sans fin', // Endeløs armering
'Rebar cage':'Cage d’armature', // Armeringskurv
'endless rebar':'rond à béton sans fin', // endeløs armering
'rebar cages':'cages d’armature', // armeringskurver
'Rebar cages':'Cages d’armature', // Armeringskurver
'Straight bars':'Barres droites', // Rette stenger
'Robot cells':'Cellules robotisées', // Robotceller
'By-products':'Coproduits', // Biprodukter
'Cu {0} → {1} %':'=',
'Steadier superheat':'Surchauffe plus stable', // Jevnere overheting
'Fewer defects':'Moins de défauts', // Færre feilemner
'Finds and grinds defects':'Trouve et meule les défauts', // Finner og sliper feil
'Green price +{0} %':'Prix vert +{0}\u00a0%', // Grønn pris +{0} %
'Cast straight to rebar':'De la coulée au rond à béton', // Støp rett til armering
'Bends and welds cages':'Plie et soude les cages', // Bøyer og sveiser kurver
'Slag price ×{0}':'Prix du laitier ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'La chaleur du four rapporte', // Varme fra ovnen blir inntekt
't CO₂/t':'t de CO₂/t',
'Ready for the endless line':'Prêt pour la ligne sans fin', // Klar for endeløs linje
'The line comes with the UHP furnace':'La ligne arrive avec le four UHP', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Attend le brin', // Venter på strengen
'Roll change – the loop takes the strand':'Changement de cylindres – la boucle retient le brin', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Brin plus rapide que les cages – {0}\u00a0% coupés', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Répartiteur trop chaud – baisse la vitesse de coulée', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Trop froid – les busettes se bouchent', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Surchauffe {0} °C · {1}\u00a0% de défauts', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'=',
'New order from a construction site – deliver within {0} min for a bonus':'Commande d’un chantier – livre en {0} min pour un bonus',
'Order delivered! Bonus +{0}':'Commande livrée\u00a0! Bonus +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'Commande expirée – sans pénalité', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'Le brin du bas file maintenant droit dans la ligne sans fin – ni coupe, ni refroidissoir, ni four de réchauffage.',
'Endless rebar → robot cells':'Rond sans fin → cellules robotisées', // Endeløs armering → robotceller
'Site order #{0}':'Commande de chantier n° {0}', // Byggeplassordre #{0}
'Bonus {0}':'=',
'Delivered! +{0}':'Livrée\u00a0! +{0}', // Levert! +{0}
'Expired – no penalty':'Expirée – sans pénalité', // Gikk ut – ingen straff
'{0}/{1} t':'=',
'CO₂ per tonne':'CO₂ par tonne', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t de CO₂/t d’acier', // {0} t CO₂/t stål
'Green price':'Prix vert', // Grønn pris
'Billet defects':'Défauts des billettes', // Emnefeil
'Superheat':'Surchauffe', // Overheting
'Copper in the scrap':'Cuivre dans la ferraille', // Kobber i skrapet
'Orders delivered':'Commandes livrées', // Ordre levert
'{0} ground':'{0} meulées', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Brin {0} · cages {1} t/min · boucle {2}\u00a0%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}\u00a0% en billettes', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Répartiteur {0} °C · fenêtre 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}\u00a0% de défauts', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · prix vert ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}\u00a0% · prix ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} des coproduits', // {0} i biprodukter
'Income ×{0}':'Revenus ×{0}', // Inntekt ×{0}
'{0} queued':'{0} en attente', // {0} i kø
'Ironworks':'Usine à fonte', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'Démolition finie\u00a0: {0} · +{1} t de ferraille au parc',
'{0} is restarted':'Redémarrage\u00a0: {0}', // {0} startes igjen
'Demolish':'Démolir', // Riv
'Restart':'Relancer', // Start igjen
'+{0} t scrap':'+{0} t de ferraille', // +{0} t skrap
'Needed now':'Requis maintenant', // Trengs nå
'Locked':'Verrouillé', // Låst
'Locked – a later furnace needs it':'Verrouillé – un four à venir en a besoin', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}\u00a0: sous cocon sur un terrain de réserve – à démolir ou à garder',
'{0} pig iron sold · +{1}':'{0} gueuses vendues · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Va à la salle de contrôle et pilote le four toi-même (+10\u00a0% de puissance)',
'the furnace':'le four', // ovnen
'the caster':'la coulée continue', // strengen
'The automation takes over again':'L’automatisme reprend la main', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Tu pilotes le four au pupitre (+10\u00a0% de puissance, coulée immédiate)',
'You run the caster from the desk (+15 % casting speed)':'Tu pilotes la coulée continue au pupitre (+15\u00a0% de vitesse de coulée)',
'From now on the plant runs from control rooms':'Désormais, l’usine se pilote depuis des salles de contrôle', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Ponts, convoyeurs et chariots de transport déplacent la ferraille, le laitier, les billettes et les produits finis. Plus personne ne porte.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Tes aides deviennent opérateurs aux pupitres. Tu passes d’un pupitre à l’autre et tu prends la main sur le four, la coulée continue ou un pont en touchant son pupitre – les améliorations s’achètent toujours sur les cases.',
'The old plant is still standing, mothballed. Tap to close.':'L’ancienne usine est toujours là, sous cocon. Touche pour fermer.',
'MOTHBALLED':'SOUS COCON', // LAGT NED
'FURNACE':'FOUR', // OVN
'LADLE CRANE':'PONT À POCHES', // ØSEKRAN
'CASTER':'COULÉE CONT.', // STRENG
'CRANE PULPIT':'CABINE DES PONTS', // KRANPULT
'DESK':'PUPITRE', // PULT
'LOCKED':'VERROUILLÉ', // LÅST
'Operators {0} of {1}':'Opérateurs {0} sur {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} {0|chariot|chariots} · {1}', // {0} vogner ved {1}
'load {0} pcs':'charge {0} pcs', // last {0} stk
'upkeep {0}':'entretien {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Verrouillé · aucun four n’en a encore besoin', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} {0|opérateur|opérateurs}', // {0} operatører
'You are in control':'Tu as la main', // Du styrer
'Automatic':'Automatique', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'Sous cocon\u00a0: {0} · entretien {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'GOULOTTE', // SJAKT
'charging crane':'pont de chargement', // chargeringskran
'Bottleneck: charging conveyor':'Goulot\u00a0: convoyeur de chargement', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Goulot\u00a0: pont de chargement', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Goulot\u00a0: arrivée de ferraille', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'Le pont de chargement étale la ferraille sur toute la section de chargement – personne n’a besoin d’en porter.',
'{0} t/min into the furnace':'{0} t/min dans le four', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Ferraille à l’entrée du four\u00a0: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Fumées au four\u00a0: environ {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Fumées à la sortie\u00a0: environ {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Dernière mesure\u00a0: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Attend la première mesure', // Venter på første måling
'{0} readings':'{0} {0|mesure|mesures}', // {0} målinger
'Slag {0}/{1}':'Laitier {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Levée {0} t', // Løft {0} t
'Crane':'Pont', // Kran
'Conveyor':'Convoyeur', // Bånd
'Preheating':'Préchauffage', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · levée {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · max. {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'Le pont n’arrive pas à remplir la ligne – achète Pont à ferraille ou Plus gros aimant.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'La ligne est pleine mais le convoyeur est trop lent – achète Chargement plus rapide.',
'The scrap yard is empty – buy Scrap supply.':'Le parc à ferraille est vide – achète Plus de ferraille.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Tube de protection en place', // Skjermrør på
'Shroud parked':'Tube de protection rangé', // Skjermrør parkert
'Steel level {0} %':'Niveau d’acier {0}\u00a0%', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} {0|billette|billettes} sur le refroidissoir', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} {0|brin|brins} sur {1} en service', // {0} av {1} strenger i bruk
'ELECTRIC':'ÉLECTRIQUE', // EL-OVN
'BLAST FURNACE':'HAUT FOURNEAU', // MASOVN
'CLOSED':'FERMÉ', // NEDLAGT
'PLOT':'TERRAIN', // TOMT
'SCRAP PILE 2':'TAS DE FERRAILLE 2', // SKRAPHAUG 2
'BESSEMER':'BESSEMER', // kart§BESSEMER
'OPEN HEARTH':'FOUR MARTIN', // SM-OVN / kart§SM
'@kart§SM@OPEN HEARTH':'MARTIN',
'LD CONVERTER':'CONVERTISSEUR LD', // LD-KONVERTER
'ARC FURNACE':'FOUR À ARC', // LYSBUEOVN
'UHP ARC FURNACE':'FOUR À ARC UHP', // UHP-LYSBUEOVN
'CONVEYOR EAF':'FOUR À CONVOYEUR', // BÅNDOVN / kart§BÅNDOVN
'@kart§BÅNDOVN@CONVEYOR EAF':'À CONVOYEUR',
'ELECTRIC SMELTER':'BAS FOURNEAU', // EL-RÅJERNSOVN
'Pig iron':'Gueuses', // Masseljern
'Ingot':'Lingot', // Støpeblokk
'Billet':'Billette', // Emne
'Rebar':'Rond à béton', // Armeringsstål / Armering
'Quenched rebar':'Rond trempé', // Bråkjølt armering
'Wire rod':'Fil machine', // Valstråd
'Rebar mesh':'Treillis soudé', // Armeringsnett
'Bent rebar':'Rond façonné', // Bøyd armering
'Slag (aggregate)':'Laitier (granulat)', // Slagg (pukk)
'scrap':'ferraille', // skrap
'ore':'minerai', // malm
'pig iron':'gueuses', // masseljern
'slag':'laitier', // slagg
'electrodes':'électrodes', // elektroder
'moulds':'lingotières', // kokiller
'hot moulds':'lingotières chaudes', // varme kokiller
'runner bricks':'briques de canal', // kanalstein
'hot-top compound':'poudre exothermique', // varmholdsmasse
'ingots':'lingots', // støpeblokker
'billets':'billettes', // emner
'rebar':'ronds à béton', // armeringsstål / armering
'wire rod':'fil machine', // valstråd
'rebar mesh':'treillis soudé', // armeringsnett
'bent rebar':'ronds façonnés', // bøyd armering
'bars':'barres', // stenger
'Bessemer converter':'Convertisseur Bessemer', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Four Martin (Siemens-Martin)', // Siemens-Martin-ovn
'LD (BOF) converter':'Convertisseur LD (à oxygène)', // LD-konverter
'Electric arc furnace':'Four à arc électrique', // Lysbueovn
'UHP electric arc furnace':'Four à arc UHP', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Four à arc à convoyeur', // Båndchargert ovn
's blow':'s de soufflage', // s blåsing
'MW gas':'MW de gaz', // MW gass
'≈20 min':'=',
'≈8 h':'=', // ≈8 t
'≈40 min':'=',
'≈2 h':'=', // ≈2 t
'<60 min':'=',
'lime/dolomite':'chaux/dolomie', // kalk/dolo
'oxygen':'oxygène', // oksygen
'coal':'charbon', // kull
'coke':'coke', // koks
'hot stoves':'cowpers', // cowpere
'Coke blast furnace':'Haut fourneau au coke', // Koksmasovn
'Electric iron smelter':'Bas fourneau électrique', // Elektrisk råjernsovn
'Open hearth':'Four Martin', // SM-ovn
'Ladle furnace':'Four-poche', // Øseovn
'Caster':'Billettes', // Strang / Streng / kart§Stranggjuting
'@Strang@Caster':'Coulée continue',
'@kart§Stranggjuting@Caster':'Coulée continue',
'@Streng@Caster':'Billettes',
'Continuous caster':'Coulée continue', // Stranggjuting
'Rolling mill':'Laminoir', // Valseverk
'Electric smelter':'Bas fourneau', // El-råjernsovn
'Railway':'Chemin de fer', // Jernbane
'Conversion':'Reconversion', // Omlegging
'Conversion: arc furnace':'Reconversion\u00a0: four à arc', // Omlegging: lysbueovn
'UHP furnace':'Four UHP', // UHP-ovn
'Quench line':'Trempe', // Bråkjøling
'Mesh welding':'Treillis', // Nettverk
'Conveyor charging':'Convoyeur', // Båndchargering
'Cut & bend':'Coupe-pliage', // Klipp og bøy
'Quay':'Quai', // Kai
'Blast furnace & Bessemer':'Haut fourneau et Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Fonte liquide et ferraille chargées en caisses – des coulées plus grosses, mais il faut de la chaux.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Les alliages et la température se règlent dans la poche\u00a0: meilleure qualité, meilleur prix.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'De l’oxygène pur soufflé d’en haut par une lance. Surtout de la fonte liquide, un peu de ferraille.',
'Same price, but 97% yield instead of about 85%.':'Même prix, mais 97\u00a0% de rendement au lieu d’environ 85\u00a0%.',
'Reheating furnace and rolling line: billets become rebar.':'Four de réchauffage et ligne de laminage\u00a0: les billettes deviennent des ronds à béton.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Trois électrodes Söderberg et un gueulard fermé. Le coke n’est que le réducteur – l’énergie, c’est l’électricité.',
'The train pays more per tonne than the truck.':'Le train paie mieux la tonne que le camion.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'L’usine à fonte ferme. L’acier se fait avec de la ferraille dans un four à arc électrique.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Panneaux refroidis à l’eau, gros transformateur, lances O₂ et injection de charbon.',
'Quenching gives B500 rebar without expensive alloys.':'La trempe donne du rond à béton B500 sans alliages coûteux.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Bloc finisseur, tête de pose et convoyeur de refroidissement. Avec son propre camion.',
'Wire rod is welded into rebar mesh.':'Le fil machine est soudé en treillis.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Chargement continu par un tunnel de préchauffage, travail sur bain plat.',
'Rebar cut and bent to order for each building project.':'Ronds à béton coupés et pliés sur mesure pour chaque chantier.',
'Ships pay the best price, for export.':'Les navires paient le meilleur prix, à l’export.', // Skip gir best pris for eksport.
'More charging boxes':'Plus de caisses de charge', // Flere chargeringskasser
'Faster charging conveyor':'Chargement plus rapide', // Raskere chargeringsbånd
'Wall-mounted injectors':'Injecteurs muraux', // Veggmonterte injektorer
'Door lance manipulator':'Manipulateur de lance', // Dørlansemanipulator
'Bigger charging belt':'Plus gros convoyeur', // Større chargeringsbånd
'Ready for the next heat':'Prêt pour la prochaine coulée', // Klar for neste charge
'The ladle crane is on its way':'Le pont à poches arrive', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Prêt – une charge complète attend le four', // Klar – full charge til ovnen
'The torpedo car is on its way':'Le wagon-torpille arrive', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Pleine capacité – tout est au maximum ici', // Full kapasitet – alt her er maks oppgradert
'maglev':'=',
'Zoom in to see and buy upgrades':'Zoome pour voir et acheter les améliorations', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'LAVAGE', // VASK
'The cleaning crew is on its way: {0}':'L’équipe de nettoyage arrive\u00a0: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Usine propre\u00a0: +3\u00a0% de revenus pendant 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'L’usine est propre', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'L’usine tourne à <b>{0}\u00a0%</b> de ce que le four peut faire',
'Held back by <b class="bad">{0}</b>':'Ce qui freine\u00a0: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'{0}\u00a0: c’est ici que l’usine bloque', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Achète <b>{0}</b> ({1}) – le goulot sera réglé ici.',
'Go there':'Y aller', // Gå dit
'Everything runs, but {0} is waiting':'Tout tourne, mais ça attend ici\u00a0: {0}', // Alt går, men {0} venter
'Everything flows':'Tout roule', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Économise pour la prochaine construction\u00a0: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Améliore le four pour faire plus d’acier.', // Oppgrader ovnen for å lage mer stål.
'holding back':'freine', // bremser
'running fine':'tourne bien', // går fint
'Buy {0}':'Acheter {0}', // Kjøp {0}
'YOU':'TOI', // DEG
'The numbers are tonnes per minute out of each station.':'Les chiffres sont les tonnes par minute à la sortie de chaque poste.',
'Product or money':'Produit ou argent', // Produkt eller penger
'Simple':'Simple', // Enkel
'Tiles':'Tuiles', // Fliser
'Works':'Usine', // Verket
'Line':'Ligne', // Linje
'Flow width':'Débit', // Flytbredde
'Load':'Charge', // Belastning
'Got it':'Compris', // Skjønner
'You carry {0} of {1}':'Tu portes {0} sur {1}', // Du bærer {0} av {1}
'{0} t in all':'{0} t en tout', // {0} t til sammen
'Hide':'Masquer', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Les points montrent l’état de chaque poste\u00a0: vert, tout va bien\u00a0; jaune, il attend quelque chose\u00a0; rouge, il freine toute l’usine. La carte en haut dit quoi faire.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Une tuile par poste, dans l’ordre où passe l’acier. La barre montre la part de capacité utilisée.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Les halles sont à leur vraie place dans l’usine. La couleur donne leur état, les lignes montrent où va l’acier, et le point, c’est toi.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Une ligne épaisse veut dire un gros débit. Passe des produits à l’argent en haut.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'La rivière, c’est l’acier dans la ligne\u00a0: plus elle est large, plus il en passe. Là où elle se resserre, c’est le goulot.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Une barre pleine\u00a0: le poste travaille à fond. Presque vide\u00a0: il attend quelque chose en amont.',
'The cleaning crew washes {0} halls':'L’équipe de nettoyage lave {0} {0|halle|halles}', // Vaskelaget vasker {0} haller
'Boss':'Chef', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Les chefs font leur tour de l’usine avec un porte-bloc. Ils ne travaillent pas eux-mêmes, mais gardent un œil sur tout.',
'Not enough money ({0})':'Pas assez d’argent ({0})', // For lite penger ({0})
'Cleans every {0} min':'Lavage toutes les {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'La nouvelle installation démarre au niveau {0}', // Det nye anlegget starter på nivå {0}
'pcs':'pcs', // stk
'+{0}% speed':'+{0}\u00a0% de vitesse', // +{0} % fart
'+{0}% capacity':'+{0}\u00a0% de capacité', // +{0} % kapasitet
'+{0}% scrap':'+{0}\u00a0% de ferraille', // +{0} % skrap
'Fetches by itself':'Se sert tout seul', // Henter selv
'boxes':'caisses', // kasser
'+{0}% box':'Caisse +{0}\u00a0%', // +{0} % kasse
'+{0}% bucket':'Panier +{0}\u00a0%', // +{0} % kurv
'−{0}% time':'−{0}\u00a0% de temps', // −{0} % tid
'Taps the furnace for you':'Coule pour toi', // Tapper ovnen for deg
'ladles':'poches', // øser
'Empties by itself':'Se vide tout seul', // Tømmer selv
'Refills by itself':'Se remplit tout seul', // Fyller selv
'Build the plant':'Construit l’installation', // Bygg anlegget
'+{0}% O₂':'+{0}\u00a0% d’O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0}\u00a0% de kWh/t', // −{0} % kWh/t
'Faster set-up':'Mise en place plus rapide', // Raskere oppsett
'Less crop loss':'Moins de chutes', // Mindre kapp
'+{0}% yield':'+{0}\u00a0% de rendement', // +{0} % utbytte
'Sequence casting':'Coulée en séquence', // Sekvensstøping
'Moves by itself':'Déplace tout seul', // Flytter selv
'Roller table':'Table à rouleaux', // Rullebane
'+{0}% price':'Prix +{0}\u00a0%', // +{0} % pris
'+{0}% all buyers':'+{0}\u00a0% chez tous les acheteurs', // +{0} % alle kjøpere
'+{0}% rolling speed':'Laminage +{0}\u00a0%', // +{0} % valsefart
'+{0}% power':'+{0}\u00a0% de puissance', // +{0} % effekt
'+{0}% hot metal':'+{0}\u00a0% de fonte liquide', // +{0} % råjern
'+{0}% ore':'+{0}\u00a0% de minerai', // +{0} % malm
'cars':'wagons', // vogner
'{0} → {1}% iron':'{0} → {1}\u00a0% de fer', // {0} → {1} % jern
'Hot metal':'Fonte liquide', // Råjern
'Casting':'Coulée', // Støping / Støper
'@Støper@Casting':'Coule',
'Mill program':'Programme du laminoir', // Valseprogram
'Auto':'=',
'Ingots':'Lingots', // Blokk / Støpeblokker
'Both':'Les deux', // Begge
'Melt shop':'Aciérie', // Stålverk
'Sale':'Vente', // Salg
'ONWARD':'SUITE', // VIDERE
'Build: {0}':'Construire\u00a0: {0}', // Bygg: {0}
'New Mill':'Nouvelle usine', // Nytt verk
'Helpers {0} of {1}':'Aides {0} sur {1}', // Hjelpere {0} av {1}
'MAX':'MAX', // MAKS
'Level {0}/{1}':'Niveau {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Phase {0} · nouveau poste', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} d’expertise', // +{0} ekspertise
'Earn {0} in total':'Gagne {0} au total', // Tjen {0} totalt
'TAP':'COULÉE', // TRYKK / TAPP
'@TRYKK@TAP':'TOUCHE',
'NEXT':'SUITE', // NESTE
'READY':'PRÊT', // KLAR
'The charging area is full':'La zone de chargement est pleine', // Chargeringen er full
'Nowhere to deliver':'Nulle part où livrer', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Pot à laitier plein – le four est à l’arrêt\u00a0!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – PRÊT\u00a0!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Prêt à couler\u00a0! Va sur COULÉE', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Coulée {0}\u00a0: {1} t d’acier', // Charge {0}: {1} t stål
'Quality ×{0}':'Qualité ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Acier resté dans les canaux\u00a0: −{0}\u00a0%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} {0|lingot|lingots}', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Le pont à minerai va maintenant chercher le minerai tout seul.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Le pont à ferraille va maintenant chercher la ferraille tout seul.', // Skrapkranen henter skrap selv.
'{0} – bought!':'Acheté\u00a0: {0}\u00a0!', // {0} – kjøpt!
'New furnace: {0}!':'Nouveau four\u00a0: {0}\u00a0!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Aucune énergie externe – l’oxydation fournit la chaleur',
'tap-to-tap {0} in real life':'{0} de coulée à coulée en vrai', // tap-til-tap {0}
'needs {0}':'il faut\u00a0: {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'La charge\u00a0: {0}–{1}\u00a0% de fonte liquide, le reste en ferraille',
'New iron furnace: {0}!':'Nouveau four à fonte\u00a0: {0}\u00a0!', // Ny råjernsovn: {0}!
'{0} is built!':'Construction terminée\u00a0: {0}\u00a0!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'La reconversion\u00a0: l’usine à fonte ferme – place à la ferraille et à l’arc électrique',
'{0} pig iron are ready for sale at the ore train':'{0} gueuses sont prêtes à la vente au train à minerai',
'The ore helpers get new jobs · +{0} refunded':'Les aides minerai changent de poste · +{0} remboursés', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Nouvelle usine\u00a0! Revenus ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Nouvelle partie lancée', // Nytt spill startet
'No empty ladle under the tap':'Pas de poche vide sous le four', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Il faut une poche vide sous le four', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Usine niveau {0}\u00a0! Bonus +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'Le pont travaille à nouveau tout seul', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Tu pilotes {0:le} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Pendant ton absence\u00a0: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Nouvelle usine\u00a0! Tu pars maintenant du minerai\u00a0: haut fourneau, wagons-torpilles et convertisseur Bessemer.',
'Starting bonus from your previous mill: +{0}':'Bonus de départ de ton ancienne usine\u00a0: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Phase 1\u00a0: haut fourneau et convertisseur Bessemer', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Touche n’importe quoi pour une explication', // Trykk på hva som helst for en forklaring
'All rights reserved':'Tous droits réservés', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Garde le doigt sur un objet pour une explication', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Touche pour marcher · glisse pour regarder autour', // Trykk for å gå · sveip for å se deg rundt
'presents':'présente', // presenterer
'Drag anywhere to walk':'Glisse n’importe où pour marcher', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Goulot\u00a0: ferraille vers le four', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Caisse à ferraille pleine (un peu de ferraille de refroidissement)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Chargement plein', // Chargering full
'Bottleneck: ladle ({0})':'Goulot\u00a0: poche ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Goulot\u00a0: poche', // Flaskehals: øse
'ingot casting':'coulée en lingots', // blokkstøping
'caster':'coulée continue', // streng
'ladle furnace':'four-poche', // øseovn
'queue':'file d’attente', // kø
'crane':'pont', // kran
'Ready – step on TAP':'Prêt – va sur COULÉE', // Klar – gå på TAPP
'Bottleneck: {0}':'Goulot\u00a0: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Goulot\u00a0: il manque {0:de}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Attend des électrodes', // Venter på elektroder
'Hot metal goes to sale (switch)':'La fonte part à la vente (interrupteur)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Attend la fonte liquide', // Venter på råjern
'Bottleneck: the furnace':'Goulot\u00a0: le four', // Flaskehals: ovnen
'Waiting for scrap':'Attend la ferraille', // Venter på skrap
'Waiting for an empty ladle':'Attend une poche vide', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Goulot\u00a0: attend une poche', // Flaskehals: venter på øse
'Charging':'Chargement', // Chargerer
'Refining':'Affinage', // Raffinerer
'Tapping soon':'Coulée bientôt', // Tapper snart
'Tapping':'Coulée', // v§Tapper
'Blowing':'Soufflage', // Blåser
'Switch: hot metal to sale':'Interrupteur\u00a0: fonte à la vente', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Goulot\u00a0: minerai vers le four', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Goulot\u00a0: wagons-torpilles', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Goulot\u00a0: puissance du four (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Goulot\u00a0: le haut fourneau', // Flaskehals: masovnen
'Waiting for ore':'Attend le minerai', // Venter på malm
'Surplus is cast into pig iron':'Le surplus est coulé en gueuses', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Attend un wagon-torpille', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min de fonte liquide', // {0} t/min råjern
'Missing {0}':'Il manque\u00a0: {0}', // Mangler {0}
'Supply OK':'Approvisionnement OK', // Nok forsyning
'Missing {0} plant':'Installation manquante\u00a0: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Goulot\u00a0: le pont à poches', // Flaskehals: øsekranen
'Treating':'Traitement', // Behandler
'Bottleneck: ladle furnace':'Goulot\u00a0: four-poche', // Flaskehals: øseovn
'Waiting for steel':'Attend l’acier', // Venter på stål
'No moulds!':'Pas de lingotières\u00a0!', // Mangler kokiller!
'Bottleneck: ingot casting':'Goulot\u00a0: coulée en lingots', // Flaskehals: blokkstøping
'Bottom pouring':'Coulée en source', // Stigstøper
'The switch is set to Caster':'L’interrupteur est sur Billettes', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto\u00a0: l’acier va à la coulée continue', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto\u00a0: prend le surplus', // Auto: tar overskuddet
'ladle car':'chariot à poche', // øsevogn
'Ladle car on its way':'Le chariot à poche arrive', // Øsevogna kommer
'Under the tap – filling':'Sous le four – se remplit', // Under tappen – fylles
'Under the tap – ready':'Sous le four – prêt', // Under tappen – klar
'Under the tap':'Sous le four', // Under tappen
'To the ladle furnace':'Vers le four-poche', // Kjører til øseovnen
'In the ladle furnace':'Au four-poche', // I øseovnen
'To the ladle stand':'Vers le support à poches', // Kjører til øsestolen
'Picking up an empty ladle':'Prend une poche vide', // Henter tom øse
'Empty ladle to the tap':'Poche vide vers le four', // Kjører tom øse til tappen
'{0} % busy':'occupé à {0}\u00a0%', // {0} % i bruk
'on the ladle stand':'sur le support à poches', // på øsestolen
'on the ladle car':'sur le chariot à poche', // på øsevogna
'Bottleneck: strands':'Goulot\u00a0: brins', // Flaskehals: strenger
'Casting · {0} strands':'Coule · {0} {0|brin|brins}', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Coule · {0} {0|brin|brins} · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} {0|brin|brins} sur {1} · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Vitesse de coulée {0} m/min ({1}\u00a0% du max.)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Attend le pont à poches', // Venter på øsekranen
'The switch is set to Ingots':'L’interrupteur est sur Lingots', // Bryteren står på Blokk
'Bottleneck':'Goulot', // Flaskehals
'Mill program: Rebar':'Programme du laminoir\u00a0: rond à béton', // Valseprogram: Armering
'Mill program: Wire rod':'Programme du laminoir\u00a0: fil machine', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Les billettes partent à la vente (menu)', // Emner går til salg (meny)
'Carry {0} here':'Apporte {0:le} ici', // Bær {0} hit
'Waiting for {0}':'Attend\u00a0: {0}', // Venter på {0}
'the skip':'le skip', // skipet
'the ore train':'le train à minerai', // malmtoget
'the charging area':'la zone de chargement', // chargeringen
'the electrode rack':'le râtelier à électrodes', // elektrodestativet
'the bottom plate':'la plaque de base', // bunnplata
'the mould store':'le stock de lingotières', // kokillelageret
'the slag yard':'le parc à laitier', // slaggplassen
'the truck':'le camion', // lastebilen
'truck 2':'le camion 2', // lastebil 2
'the train':'le train', // toget
'the quay':'le quai', // kaia
'the reheating furnace':'le four de réchauffage', // gjennomvarmingsovnen
'the mesh welder':'la soudeuse de treillis', // nettverket
'cut & bend':'le coupe-pliage', // klipp og bøy
'Carry {0} to {1}':'Apporte {0:le} {1:au}', // Bær {0} til {1}
'The blast furnace is out of ore':'Le haut fourneau manque de minerai', // Masovnen mangler malm
'The furnace is out of scrap':'Le four manque de ferraille', // Ovnen mangler skrap
'The furnace is out of electrodes':'Le four manque d’électrodes', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Prends {0:le} au parc à minerai', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Prends {0:le} au tas de ferraille', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Prends {0:le} au stock de lingotières', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Prends {0:le} à la plaque de base', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Prends {0:le} au pot à laitier', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Prends {0:le} au stock', // Hent {0} fra lageret
'Fetch {0}':'Prends {0:le}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Va sur <span>COULÉE</span> pour vider le four', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Vends les lingots au <span>camion</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Pose les lingotières sur la <span>plaque de base</span>',
'Carry hot moulds to the <span>mould store</span>':'Porte les lingotières chaudes au <span>stock de lingotières</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Mets le minerai dans le <span>skip</span> – il monte dans le haut fourneau',
'Put the scrap in the <span>{0}</span>':'Mets la ferraille ici\u00a0: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'caisse à ferraille', // skrapkassa
'charging boxes':'caisses de chargement', // chargeringskassene
'Pick up the <span>ingots</span>':'Prends les <span>lingots</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Coulée en source\u00a0: l’acier monte dans les lingotières\u00a0!',
'The stripper crane lifts off the moulds':'Le pont de démoulage retire les lingotières', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Les lingots se solidifient…', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Prends du minerai au <span>parc à minerai</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Prends de la ferraille au <span>tas de ferraille</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'L’acier coule dans la poche\u00a0!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Le convertisseur bascule\u00a0: ferraille et <span>fonte liquide</span> entrent',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Le convertisseur souffle de l’air dans la fonte liquide… <span>{0} °C</span>',
'Taking a sample …':'Prise d’échantillon…', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Attend la <span>fonte liquide</span> du haut fourneau ({0} t prêtes)',
'Refining … <span>{0} °C</span>':'Affinage… <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Le four fond… <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Le four de maintien attend l’acier de l’installation',
'The induction furnace is waiting for iron plates':'Le four à induction attend des plaques de fer',
'The holding furnace is filling … <span>{0} %</span>':'Le four de maintien se remplit… <span>{0}\u00a0%</span>',
'Goal: <span>New Mill</span> is ready':'Objectif\u00a0: <span>Nouvelle usine</span> disponible', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Objectif\u00a0: gagner {0} → <span>Nouvelle usine</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'À construire\u00a0: <span>{0}</span> – va sur la case',
'Goal: earn {0} → <span>{1}</span>':'Objectif\u00a0: gagner {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Le four est prêt – va sur COULÉE', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'Le pot à laitier est plein\u00a0! D’abord\u00a0: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Le four est à l’arrêt\u00a0!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'Le pot à laitier est plein – porte le laitier au parc à laitier',
'fixes the bottleneck':'règle le goulot', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Nouveau poste construit – améliore-le\u00a0: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Achète\u00a0: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Va chercher {0} {1:au}', // Hent {0} ved {1}
'Next: {0} – {1}':'Ensuite\u00a0: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Tout est construit\u00a0! Gagne le plus possible.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Phase {0} · Niveau {1}', // Fase {0} · Nivå {1}
'charging':'chargement', // chargerer
'blowing {0}%':'souffle {0}\u00a0%', // blåser {0} %
'waiting for hot metal':'attend la fonte liquide', // venter på råjern
'refining':'affinage', // raffinerer
'tapping soon':'coulée bientôt', // tapper snart
'tapping':'coulée', // tapper
'hot metal {0} t':'fonte {0} t', // råjern {0} t
'Release {0}':'Lâcher {0:le}', // Slipp {0}
'Drive {0}':'Piloter {0:le}', // Styr {0}
'scrap crane':'pont à ferraille', // skrapkran
'ore crane':'pont à minerai', // malmkran
'ladle crane':'pont à poches', // øsekran
'magnet crane':'pont à aimant', // magnetkran
'double load':'charge double', // dobbel last
'faster':'plus rapide', // raskere
'Sound':'Son', // Lyd
'Machines & footsteps':'Machines et pas', // Maskinlyd og skritt
'Vibration':'Vibration', // Vibrasjon
'On':'Oui', // På
'Off':'Non', // Av
'Automatic transport: onward or sale':'Transport automatique\u00a0: suite ou vente', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Les aides livrent à', // Hjelpere leverer til
'Best price':'Meilleur prix', // Beste pris
'Truck':'Camion', // Lastebil
'Train':'Train', // Tog
'Prices per tonne (truck)':'Prix à la tonne (camion)', // Priser per tonn (lastebil)
'Statistics':'Statistiques', // Statistikk
'Reset the game':'Réinitialiser le jeu', // Nullstill spillet
'Reset':'Réinitialiser', // Nullstill
'Delete everything?':'Tout effacer\u00a0?', // Slette alt?
'Yes, delete':'Oui, effacer', // Ja, slett
'Cancel':'Annuler', // Avbryt
'Menu':'Menu', // Meny
'Zoom out':'Dézoomer', // Zoom ut
'Zoom in':'Zoomer', // Zoom inn
'Hot metal → melt shop':'Fonte → aciérie', // Råjern → stålverket
'Billets → reheating':'Billettes → réchauffage', // Emner → gjennomvarming
'Rebar → cut & bend':'Rond à béton → coupe-pliage', // Armering → klipp og bøy
'Quench → cut & bend':'Trempe → coupe-pliage', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Fil machine → treillis', // Valstråd → nettverk
'Onward':'Suite', // Videre
'special steel':'acier spécial', // spesialstål
'locked':'verrouillé', // låst
'Delivering to the {0} now · ×{1} the truck price':'Livraison actuelle\u00a0: {0} · ×{1} le prix du camion',
'truck':'camion', // lastebil
'train':'train', // tog
'quay':'quai', // kai
'Play time':'Temps de jeu', // Spilletid
'Furnace':'Four', // Ovn
'{0} t made':'{0} t produites', // {0} t laget
'Heats tapped':'Coulées faites', // Charger tappet
'Scrap melted':'Ferraille fondue', // Skrap smeltet
'Billets':'Billettes', // Emner
'Ingot yield':'Rendement des lingots', // Utbytte blokk
'Sold':'Vendu', // Solgt / Selges
'@Selges@Sold':'En vente',
'Income':'Revenus', // Inntekt
'Earned in total':'Total gagné', // Tjent totalt
'Expertise':'Expertise', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Cette usine doit rapporter plus. Gagne <b>{0}</b> au total pour ton premier point d’expertise.',
'Start a New Mill?':'Commencer une nouvelle usine\u00a0?', // Start nytt verk?
'Start New Mill':'Nouvelle usine', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Tu construis une nouvelle aciérie depuis zéro. Tu reçois <b>+{0} d’expertise</b> – tous les revenus passent à <b>×{1}</b> pour toujours.<br>Argent, postes et améliorations repartent de zéro.',
'How to play':'Comment jouer', // Slik spiller du
'Show':'Voir', // Vis
'Start':'Démarrer',
'Share anonymous play stats':'Partager des stats de jeu anonymes', // Del anonym spillstatistikk
'Feedback':'Ton avis', // Tilbakemelding
'Send':'Envoyer',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Tu reprends une petite usine à fonte\u00a0: un haut fourneau au coke et un convertisseur Bessemer.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Porte du minerai et de la ferraille, reste sur les cases pour acheter des améliorations et engager des aides.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Fais grandir l’usine à travers plus de deux siècles d’acier – de 1880 jusqu’à la Lune et aux astéroïdes.',
'MAP':'PLAN', // KART
'Map':'Plan', // Kart
'Map of the line':'Plan de la ligne', // Kart over linja
'Map of the production line':'Plan de la ligne de production', // Kart over produksjonslinja
'Map view':'Vue du plan', // Kartvisning
'Product flow':'Flux de produits', // Produktflyt
'Money flow':'Flux d’argent', // Pengeflyt
'Close the map':'Fermer le plan', // Lukk kartet
'Close':'Fermer', // Lukk
'The line from scrap to sale':'La ligne, de la ferraille à la vente', // Linja fra skrap til salg
'Fit the map':'Ajuster le plan', // Tilpass kartet
'Ore yard':'Parc à minerai', // Malmlager
'Iron furnace':'Four à fonte', // Råjernsovn
'Lime / dolo':'Chaux / dolo', // Kalk / dolo
'Scrap yard':'Parc à ferraille', // Skrapplass
'Ingot casting':'Coulée en lingots', // Blokkstøping
'Reheating':'Réchauffage', // Gjennomvarming
'LD (BOF)':'LD', // kart§LD
'EAF':'Four à arc', // kart§EAF
'UHP EAF':'Arc UHP', // kart§UHP EAF
'BLAST FURN.':'HAUT FOURN.', // kart§MASOVN
'EL. SMELTER':'BAS FOURN.', // kart§EL-RÅJERN
'Ore':'Minerai', // Malm
'Hot metal (liquid)':'Fonte (liquide)', // Råjern (flytende)
'Scrap':'Ferraille', // Skrap
'Liquid steel':'Acier liquide', // Flytende stål
'Slag':'Laitier', // Slagg
'closed':'fermé', // nedlagt
'next build':'à construire', // neste bygg
'next · {0}':'ensuite · {0}', // neste · {0}
'{0} to run':'{0} en service', // {0} drift
'out {0} t/min':'sort {0} t/min', // ut {0} t/min
'bottleneck':'goulot', // flaskehals
'truck · train · quay':'camion · train · quai', // bil · tog · kai
'truck · train':'camion · train', // bil · tog
'per min':'par min',
'not built':'non construit', // ikke bygget
'BOTTLENECK':'GOULOT', // FLASKEHALS
'WAITING':'ATTEND', // VENTER
'measured · rolling average · per game minute':'mesuré · moyenne glissante · par minute de jeu', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Revenus <b>{0}</b> · Fusion <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'aucun goulot', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Goulot\u00a0: {0} – capacité trop faible', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'L’usine à fonte a fermé à la reconversion. L’acier se fait maintenant avec de la ferraille.',
'{0} pig iron are left for sale.':'{0} gueuses restent à vendre.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'À construire\u00a0: <b>{0}</b> · {1}. Sur la case du terrain.',
'Capacity':'Capacité', // Kapasitet
'{0} t/min of steel':'{0} t/min d’acier', // {0} t/min stål
'Furnace wants':'Besoin du four', // Ovnen vil
'{0} t/min while melting':'{0} t/min en fusion', // {0} t/min når den smelter
'Avg. use':'Usage moyen', // Snitt bruk
'Running cost':'Coût de service', // Drift
'{0} · paid once':'{0} · payé une fois', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Quand le four fond ou souffle, il demande plus que l’installation ne peut donner et ralentit. La moyenne est plus basse, car le four charge et coule aussi. Améliore l’installation à au moins {0} t/min.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'L’installation suit le four. La moyenne est sous la capacité, car le four charge et coule aussi.',
'nothing yet':'rien pour l’instant', // ingenting ennå
'Total':'Total', // Sum
'{0} · {1} from {2}':'{0} · {1} depuis {2}', // {0} · {1} fra {2}
'missing':'manque', // mangler
'In':'Entrée', // Inn
'Out':'Sortie', // Ut
'Value in {0} → out {1}':'Valeur entrée {0} → sortie {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Utilisation', // Utnyttelse
'Helpers':'Aides', // Hjelpere
'{0} of {1}':'{0} sur {1}', // {0} av {1}
'Upgr.':'Amél.', // Oppgr.
'can be bought':'achetable', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Chaque amélioration a sa propre case dans le poste – à toi de choisir l’ordre. Verrouillé = arrive avec un four ou un bâtiment à venir.',
'BUCKET':'PANIER', // KURV
'BOXES':'CAISSES', // KASSER
'SCRAP':'FERRAILLE', // SKRAP
'BELT':'TAPIS', // BÅND
'AUTO':'AUTO',
'ORE':'MINERAI', // MALM
'TRAIN':'TRAIN', // TOG
'QUAY':'QUAI', // KAI
'SLAG':'LAITIER', // SLAGG
'PLATE':'PLAQUE',
'BILLETS':'BILLETTES', // EMNER
'COILS':'COURONNES', // KVEILER
'BARS':'BARRES', // STENGER
'ELECTRODES':'ÉLECTRODES', // ELEKTRODER
'RUNNER BRICKS':'BRIQUES', // KANALSTEIN
'HOT-TOP':'POUDRE', // HETTEPULVER
'Runner bricks ready':'Briques de canal prêtes', // Kanalstein klar
'Laying runners …':'Pose des canaux…', // Murer kanaler …
'MOULDS · {0} ready':'LINGOTIÈRES · {0} {0|prête|prêtes}', // KOKILLER · {0} klare
'{0} cooling':'{0} en refroidissement', // {0} kjøles
'{0} hot':'{0} {0|chaude|chaudes}', // {0} varme
'HOT METAL':'FONTE', // RÅJERN
'COKE IS BOUGHT IN':'LE COKE EST ACHETÉ', // KOKS KJØPES INN
'COLD BLAST':'VENT FROID', // KALDBLÅST
'SKIP':'SKIP',
'CRANE DRIVER':'PONTIER', // KRANFØRER
'OPERATOR':'OPÉRATEUR', // OPERATØR
'TAPPER':'FONDEUR',
'STOPPED':'ARRÊT', // STOPP
'TAPPING':'COULÉE', // v§TAPPER
'BOILING':'ÇA BOUT', // KOKER
'SAMPLE':'ESSAI', // PRØVE
'HEATING':'CHAUFFE', // VARMER
'SUPPLY':'APPROS', // FORSYNING
'CHARGING':'CHARGE', // CHARGERER
'BLOWING':'SOUFFLE', // BLÅSER
'MELTING':'FUSION', // SMELTER
'IRON?':'FONTE\u00a0?', // RÅJERN?
'LOADING':'CHARGE', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'Convertisseur', // fase§LD-konverter
'El. smelter':'Bas fourneau', // fase§El-råjernsovn
'next: {0}':'ensuite\u00a0: {0}', // neste: {0}
'{0} of {1} t/min':'{0} sur {1} t/min', // {0} av {1} t/min
'paid {0}':'payé {0}', // betalt {0}
'Now: {0}':'Actuel\u00a0: {0}', // Nå: {0}
'Filled {0}/{1} t':'Rempli {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Prix\u00a0: camion ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} à prendre', // {0} å hente
'{0} of {1} electrodes':'{0} {0|électrode|électrodes} sur {1}', // {0} av {1} elektroder
'Moulds {0}/{1}':'Lingotières {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} {0|prête|prêtes} · {1} en refroidissement', // {0} klare · {1} kjøles
'Queue {0}/{1}':'File {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Pot à laitier {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} en stock', // {0} på lager
'{0} cars':'{0} wagons', // {0} vogner
'{0} car':'{0} wagon', // {0} vogn
'Needs {0}.':'Besoin\u00a0: {0}.', // Trenger {0}.
'in the furnace {0} t':'dans le four {0} t', // i ovnen {0} t
'scrap bucket':'panier à ferraille', // skrapkurv
'Charging conveyor':'Convoyeur de chargement', // Chargeringsbånd
'waiting':'attend', // venter
'filling':'se remplit', // fylles
'waiting for the crane':'attend le pont', // venter på kranen
'being lifted':'en levage', // løftes
'in the ladle furnace':'au four-poche', // i øseovnen
'on the ladle turret':'sur la tourelle à poches', // på øsetårnet
'casting':'coule', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Zone de jeu de Molten Mill. Glisse ou utilise les flèches du clavier pour marcher. Reste sur les cases pour acheter. Touche les objets pour une explication.',
'CLEARED SITE':'TERRAIN DÉGAGÉ', // RYDDET TOMT
'Cleared site':'Terrain dégagé', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Une ancienne installation se trouvait ici. Elle a été démontée et le terrain nettoyé – pelouse, arbres et bancs au temps de l’aciérie, champ solaire dans le futur. Plus rien ne tourne ici.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Les anciens fours ont été démontés – les terrains sont dégagés · +{0} t de ferraille',
'Paid back for demolition · +{0}':'Paiements de démolition remboursés · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Offre de contrat', // Kontrakttilbud
'Reward {0}':'Récompense {0}', // Belønning {0}
'reputation':'réputation', // omdømme
'Decline':'Refuser', // Avslå
'Accept':'Accepter', // Godta
'Deliver {0} t of {1} within {2} min':'Livre {0} t en {2} min\u00a0: {1}', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Urgent\u00a0: {0} t en {2} min\u00a0: {1}', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Expédie {0} t par la mer en {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Expédié par la mer', // Skipet ut
'Contract complete!':'Contrat rempli\u00a0!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 réputation · total {0} (prix de vente +{1}\u00a0%)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Contrat expiré – sans pénalité', // Kontrakten gikk ut – ingen straff
'Reputation':'Réputation', // Omdømme
'sale prices':'prix de vente', // salgspris
'Contracts':'Contrats', // Kontrakter
'MOON BASE':'BASE LUNAIRE', // MÅNEBASE
'ASTEROID REFINERY':'RAFFINERIE D’ASTÉROÏDE', // ASTEROIDERAFFINERI
'MAGLEV':'MAGLEV',
'Strip casting':'Coulée de bande', // Båndstøping / fase§Båndstøping
'@fase§Båndstøping@Strip casting':'Bande',
'Maglev freight':'Fret maglev', // Maglev-frakt
'Moon base':'Base lunaire', // Månebase
'Asteroid refinery':'Raffinerie d’astéroïde', // Asteroideraffineri
'Strip caster':'Machine à bande', // Båndstøpeanlegg
'Endless rolling':'Laminage sans fin', // Endeløs valsing / fase§Endeløs valsing
'@fase§Endeløs valsing@Endless rolling':'Laminage',
'Endless rolling line':'Ligne de laminage sans fin', // Endeløs valselinje
'Maglev':'Maglev',
'Maglev terminal':'Terminal maglev', // Maglev-terminal
'Spaceport':'Spatioport', // Romhavn
'Solar mirrors':'Miroirs solaires', // Solspeil / fase§Solspeil
'@fase§Solspeil@Solar mirrors':'Miroirs',
'Solar mirror array':'Champ de miroirs solaires', // Solspeilfelt
'Asteroids':'Astéroïdes', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Les plaques de fer sont fondues dans un répartiteur à induction et coulées entre deux courroies d’acier refroidies en une bande mince – en bobine en quelques minutes.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Les cages de la ligne laminent la bande sans fin jusqu’à son épaisseur finale. Les bobines plus minces se vendent mieux.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Des capsules de fret à lévitation magnétique dans un tube à basse pression reprennent l’export. Tout se vend au prix maglev.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Un pas de tir pour navettes réutilisables. La base lunaire est construite et ravitaillée d’ici.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Sur la Lune, le régolithe est fondu et séparé par l’électricité\u00a0: le fer va à la cathode, l’oxygène à l’anode. Le fer devient de l’acier spatial.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Un astéroïde de fer et de nickel est découpé au laser, le métal est trié par des aimants et fondu par induction – le tout à l’énergie solaire.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Un immense champ de miroirs concentre le soleil sur la raffinerie\u00a0: les fours à induction gagnent 50\u00a0% de puissance. L’usine est complète.',
'Steel coil':'Bobine d’acier', // Stålkveil
'Space-grade steel':'Acier spatial', // Romstål
'Asteroid nickel steel':'Acier au nickel d’astéroïde', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Attend les plaques de la salle des cuves', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Goulot\u00a0: machine à courroies', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Goulot\u00a0: répartiteur à induction', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Goulot\u00a0: bobineuses', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min de bobines d’acier · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Goulot\u00a0: énergie solaire', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Goulot\u00a0: excavateurs à régolithe', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Goulot\u00a0: atterrisseurs cargo', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min d’acier spatial · {1} {1|réacteur|réacteurs}', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Goulot\u00a0: lasers de découpe', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Goulot\u00a0: séparateurs magnétiques', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Goulot\u00a0: fours à induction', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Goulot\u00a0: remorqueurs de retour', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min d’acier au nickel', // {0} t/min nikkelstål
'{0} flights/min':'{0} vols/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Prêt – attend la base lunaire', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Prix maglev\u00a0: camion ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'bobineuses', // haspler
'reactors':'réacteurs', // reaktorer
'+{0}% freight':'+{0}\u00a0% de fret', // +{0} % frakt
'Plates {0}/{1} t':'Plaques {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} {0|cage|cages} de laminage', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} {0|cage|cages} de laminage – ensuite, le laminage sans fin', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'camion · train · quai · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 ans d’acier – de Bessemer aux astéroïdes',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Tous les fours que tu as construits sont encore debout – du convertisseur Bessemer de 1880 au four à induction de 2050. Maintenant, le fer vient de la Lune et des astéroïdes.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Les plaques de fer de la salle des cuves sont fondues dans un répartiteur à induction et coulées entre deux courroies d’acier refroidies à l’eau, en une bande de quelques millimètres – de l’acier liquide à la bobine en quelques minutes.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'La machine est bien plus petite qu’une coulée continue normale et coule beaucoup plus vite. Les bobines d’acier paient mieux que le rond à béton. La ligne se sert en plaques avant les wagons\u00a0: achète plus de cuves d’électrolyse.',
'The new line stands in a new area below the works. Tap to close.':'La nouvelle ligne se trouve dans une nouvelle zone sous l’usine. Touche pour fermer.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Les capsules de fret flottent sur des aimants dans un tube à basse pression – presque sans résistance de l’air. Des milliers de conteneurs par jour, et aucun rail à user.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Tout l’export passe maintenant par le maglev, mieux payé que par navire. La vitesse des capsules et le vide du tube rapportent encore plus.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Le camion de vente porte maintenant les produits au terminal. Touche pour fermer.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Sur la Lune, on creuse le régolithe et on le fond. L’électricité sépare la roche fondue\u00a0: le fer et le silicium vont à la cathode, l’oxygène monte à l’anode.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Le fer devient de l’acier spatial pour les chantiers en orbite, l’oxygène devient du carburant de fusée. Des atterrisseurs cargo portent l’acier au spatioport.',
'The base is run from the lunar operations room. Tap to close.':'La base se pilote depuis la salle des opérations lunaires. Touche pour fermer.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Un astéroïde de fer et de nickel est découpé au laser. Des aimants séparent le métal de la roche, et des fours à induction en font de l’acier au nickel.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Tout marche à l’énergie solaire. Des remorqueurs rapportent le métal. Construis le champ de miroirs solaires pour compléter l’usine.',
'The refinery is run from the asteroid operations room. Tap to close.':'La raffinerie se pilote depuis la salle des opérations astéroïde. Touche pour fermer.',
'Battery saver':'Économie de batterie', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 images par seconde et une image un peu moins nette. La batterie dure plus longtemps.',
// ---- menus and cards ----
'MARS':'MARS',
'Travel':'Voyager',
'City ship':'Vaisseau-ville',
'income':'revenus',
'Production route':'Parcours de production',
'Buy pads – what they mean':'Cases d’achat – le guide',
'Double income forever':'Double revenu pour toujours',
'Buy':'Acheter',
'✓ Owned':'✓ Acquis',
'Restore purchases':'Restaurer les achats',
'Restore':'Restaurer',
'Privacy choices (ads)':'Choix de confidentialité (pubs)',
'Open':'Ouvrir',
'Your stats':'Tes stats',
'Language':'Langue',
'Zoom':'Zoom',
'Backup & restore code':'Sauvegarde et code',
'Goal: fly to <b>Mars</b>':'Objectif\u00a0: voler vers <b>Mars</b>',
'The ship is ready at the spaceport':'Le vaisseau est prêt au spatioport',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Tu choisis où va l’acier. Change-le ici – certains choix ont aussi un interrupteur vert dans l’usine.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Plus tard dans le jeu, tu pourras choisir où va l’acier – les choix apparaîtront ici.',
'NEW':'NOUVEAU',
'You can choose the production route':'Tu peux choisir le parcours de production',
'New choice: {0}':'Nouveau choix\u00a0: {0}',
'You decide where the steel goes.':'Tu décides où va l’acier.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Change-le quand tu veux dans le menu sous <b>Production</b> – ou va sur l’interrupteur vert dans l’usine.',
'Change it any time in the menu under <b>Production</b>.':'Change-le quand tu veux dans le menu sous <b>Production</b>.',
'Show me':'Montre-moi',
'Later':'Plus tard',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Ce qui bouge\u00a0: le cadre en pointillés tourne lentement autour de chaque case inachevée. Seul l’anneau jaune (tu peux acheter) pulse, et SUITE clignote doucement. Une case où seul le cadre bouge ne peut pas encore être achetée.',
// ---- Mars ----
'Better everything {0}':'Tout en mieux {0}',
'Mars: {0}':'Mars\u00a0: {0}',
'Mars: {0}!':'Mars\u00a0: {0}\u00a0!',
'Everything on Mars is 40 % faster':'Tout va 40\u00a0% plus vite sur Mars',
'Goal reached: {0} people':'Objectif atteint\u00a0: {0} {0|habitant|habitants}',
'{0} people live on Mars! +{1} rare metal':'{0} {0|personne vit|personnes vivent} sur Mars\u00a0! +{1} {1|métal rare|métaux rares}',
'The rover found: {0}':'Le rover a trouvé\u00a0: {0}',
'The rover is back':'Le rover est de retour',
'+{0} rare metal':'+{0} {0|métal rare|métaux rares}',
'{0}× {1}':'=',
'Robots work while you are away. Get the Ore line and the Steel line':'Les robots travaillent en ton absence. Achète Ligne de minerai et Ligne d’acier',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> acier sur Mars',
'<b>+{0}</b> steel':'<b>+{0}</b> acier',
'<b>+{0}</b> people':'<b>+{0}</b> {0|habitant|habitants}',
'Back on Mars':'De retour sur Mars',
'Mars worked for {0} while you were away:':'Mars a travaillé {0} pendant ton absence\u00a0:',
'While you were away:':'Pendant ton absence\u00a0:',
'OK':'=',
'Welcome to Mars!':'Bienvenue sur Mars\u00a0!',
'Money is no use here. Build with what you find':'L’argent ne sert à rien ici. Construis avec ce que tu trouves',
'+{0} steel':'+{0} acier',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Panneaux propres\u00a0! Tout sur Mars tourne 2× pendant 90 secondes',
'Rover':'Rover',
'Call a ship':'Appeler un vaisseau',
'A ship from Earth: +{0} people and {1} rare metal':'Un vaisseau de la Terre\u00a0: +{0} {0|habitant|habitants} et {1} {1|métal rare|métaux rares}',
'{0}: everything flows by itself now!':'{0}\u00a0: tout circule tout seul maintenant\u00a0!',
'{0} level {1}: twice as much!':'{0} niveau {1}\u00a0: deux fois plus\u00a0!',
'{0} built!':'Construit\u00a0: {0}\u00a0!',
'The first people are on their way':'Les premiers habitants sont en route',
'Carry red ore to the furnace. It becomes steel':'Porte le minerai rouge au four. Il devient de l’acier',
'Carry ice to the plant. More water, more people':'Porte la glace à l’usine. Plus d’eau, plus d’habitants',
'Carry food to the city':'Porte la nourriture en ville',
'Send the rover out to find new places':'Envoie le rover trouver de nouveaux lieux',
'Mars is about to change. Watch the ground':'Mars va changer. Regarde le sol',
'Settlers arrive all the time now':'Des colons arrivent sans arrêt maintenant',
'{0} sec':'{0} s',
'{0} hours':'{0} {0|heure|heures}',
'The rover is out looking for something new':'Le rover cherche quelque chose de nouveau',
'The rover is out':'Le rover est parti',
'back in {0}':'retour dans {0}',
'Where should the rover go?':'Où envoyer le rover\u00a0?',
'Signal {0}':'Signal {0}',
'something new':'du nouveau',
'Collect rare metal':'Ramasser du métal rare',
'It drives by itself, also when the game is closed.':'Il roule tout seul, même quand le jeu est fermé.',
'Not now':'Pas maintenant',
'The rover is on its way':'Le rover est en route',
'Goal: build <b>{0}</b>':'À construire\u00a0: <b>{0}</b>',
'Carry the crates here':'Porte les caisses ici',
'{0} to go':'encore {0}',
'Fetch crates at the ship':'Prends des caisses au vaisseau',
'Mars: <b>{0}</b>':'Mars\u00a0: <b>{0}</b>',
'Goal: <b>{0} people</b>':'Objectif\u00a0: <b>{0} {0|habitant|habitants}</b>',
'Tip the ore into the furnace':'Verse le minerai dans le four',
'Bring the steel to the store':'Porte l’acier au stock',
'Tip the ice into the water plant':'Verse la glace dans l’usine à eau',
'Bring the food to the city':'Porte la nourriture en ville',
'Fill the backpack':'Remplis le sac à dos',
'A meteorite! Fetch the rare metal':'Une météorite\u00a0! Va chercher le métal rare',
'Sweep the dusty panels: 2× speed':'Balaie les panneaux poussiéreux\u00a0: vitesse 2×',
'Send the rover out':'Envoie le rover',
'New invention: {0}':'Nouvelle invention\u00a0: {0}',
'Fetch the steel':'Va chercher l’acier',
'Fetch red ore at the mine':'Prends du minerai rouge à la mine',
'Fetch ice':'Va chercher de la glace',
'Fetch food for the city':'Prends de la nourriture pour la ville',
'Saving for {0}':'Économies pour\u00a0: {0}',
'{0} steel':'{0} acier',
'Mars is changing by itself':'Mars change toute seule',
'Mars':'Mars',
'{0} people':'{0} {0|habitant|habitants}',
'{0} steel/min':'{0} acier/min',
'{0} rare metal':'{0} {0|métal rare|métaux rares}',
'LANDING SITE':'ATTERRISSAGE',
'{0} crates':'{0} {0|caisse|caisses}',
'2× {0} s':'2× {0} s',
'TRAVEL':'VOYAGE',
'EARTH':'TERRE',
'Fly to Earth':'Voler vers la Terre',
'Fly to Mars':'Voler vers Mars',
'{0}/min':'=',
'Carry supply crates to the ring.':'Porte les caisses de matériel à l’anneau.',
'{0} of {1} crates':'{0} sur {1} caisses',
'In the backpack: {0}':'Dans le sac à dos\u00a0: {0}',
'{0} for ever':'{0} pour toujours',
'Unknown signal':'Signal inconnu',
'Something is hidden in the dust. Send the rover to find out.':'Quelque chose se cache dans la poussière. Envoie le rover pour savoir quoi.',
'The trip takes {0}':'Le trajet dure {0}',
'Everything flows by itself.':'Tout circule tout seul.',
'The last step: a line that carries everything by itself.':'La dernière étape\u00a0: une ligne qui transporte tout toute seule.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Des robots qui portent pour toi. Le dernier niveau est une ligne qui transporte tout toute seule.',
'Finished':'Terminé',
'next: {0} steel':'ensuite\u00a0: {0} acier',
'Each level: {0}.':'Chaque niveau\u00a0: {0}.',
'Every 10th level doubles it.':'Tous les 10 niveaux, ça double.',
'Stay on the pad to keep buying.':'Reste sur la case pour continuer d’acheter.',
'Level {0} of {1}':'Niveau {0} sur {1}',
'Level {0}':'Niveau {0}',
'Back in {0}':'Retour dans {0}',
'Ready':'Prêt',
'costs {0} rare metal':'coûte {0} {0|métal rare|métaux rares}',
'A ship from Earth':'Un vaisseau de la Terre',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Amène plus d’habitants et {0} {0|métal rare|métaux rares}. Payé avec l’argent de l’usine sur Terre.',
'Ready again in {0}':'À nouveau prêt dans {0}',
'next they need more homes':'il leur faut ensuite plus de logements',
'next they need more water':'il leur faut ensuite plus d’eau',
'next they need more food':'il leur faut ensuite plus de nourriture',
'digging {0}':'extrait {0}',
'drilling {0}':'fore {0}',
'{0} water of {1}':'{0} eau sur {1}',
'Up to {0} food':'Jusqu’à {0} nourriture',
'{0} food':'{0} nourriture',
'room for {0}':'place pour {0}',
'Power {0} %':'Énergie {0}\u00a0%',
'too little':'trop peu',
'Up to {0} steel':'Jusqu’à {0} acier',
'{0} inventions':'{0} {0|invention|inventions}',
'next step in about {0}':'prochaine étape dans environ {0}',
'A meteorite has landed! Fetch the rare metal':'Une météorite est tombée\u00a0! Va chercher le métal rare',
'The storm is over. Sweep the panels for 2× speed':'La tempête est finie. Balaie les panneaux pour une vitesse 2×',
'A dust storm is coming!':'Une tempête de poussière arrive\u00a0!',
'A ship to Mars is ready at the spaceport!':'Un vaisseau pour Mars est prêt au spatioport\u00a0!',
'stand here to fly':'reste ici pour voler',
'{0} h {1}':'=',
'GO':'GO',
'Next: twice as much':'Suite\u00a0: deux fois plus',
'BUILD':'BÂTIR',
'INVENTION':'INVENTION',
'on its way':'en route',
'ready':'prêt',
'on its way back':'sur le retour',
'people from Earth':'habitants venus de la Terre',
'STORE':'STOCK',
'ICE':'GLACE',
'FOOD':'VIVRES',
'Hi!':'Salut\u00a0!',
// ---- menus and cards ----
'To Mars':'Vers Mars',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Reste immobile sur l’anneau et le vaisseau t’emmène sur Mars, où tu construis ta propre ville. L’usine d’ici continue de tourner en ton absence.',
// ---- 2x income ----
'2× income while you play':'Revenus 2× pendant que tu joues',
'{0} left':'encore {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Regarde une courte vidéo\u00a0: <b>+10 minutes de revenus 2×</b>. Regardes-en d’autres pour ajouter du temps – jusqu’à 2 heures.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Le temps continue de s’écouler quand le jeu est fermé.</b> Cela double ce que tu gagnes en jouant – pas l’argent gagné en ton absence (une autre vidéo permet de le doubler à ton retour).',
'▶ Watch video (+10 min)':'▶ Voir la vidéo (+10 min)',
'Full – 2 hours saved up.':'Plein – 2 heures en réserve.',
'No video available right now.':'Aucune vidéo disponible pour l’instant.',
'2× income: {0}':'Revenus 2×\u00a0: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Il te reste <b>{0}</b> de revenus 2×.<br>Le temps restant s’affiche en bas à droite. Il continue de s’écouler quand le jeu est fermé. Cela double ce que tu gagnes en jouant, pas l’argent gagné en ton absence – lui a sa propre vidéo à ton retour. Regarde d’autres vidéos pour ajouter du temps (jusqu’à 2 heures).',
'Double income – thank you!':'Double revenu – merci\u00a0!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Tout ce que gagne ton usine compte double, pour toujours – et plus de pubs plein écran. Un seul achat.',
'2× income has ended – tap ▶ 2× for more':'Revenus 2× terminés – touche ▶ 2× pour continuer',
'2× income has ended':'Revenus 2× terminés',
'Tip: 2× income':'Astuce\u00a0: revenus 2×',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Regarde une courte vidéo pour avoir <b>10 minutes de revenus 2×</b>. Regardes-en d’autres pour ajouter du temps – jusqu’à 2 heures.<br>Cela double ce que tu gagnes en jouant. Le temps continue de s’écouler quand tu fermes le jeu.<br><br>Touche <b>▶ 2×</b> en bas à droite quand tu veux.',
'▶ Watch video':'▶ Voir la vidéo',
'Tip: tap ▶ 2× for double income while you play':'Astuce\u00a0: touche ▶ 2× pour doubler tes revenus pendant que tu joues',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Nous aider à améliorer le jeu\u00a0?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Partage des stats de jeu anonymes – combien de temps tu joues, jusqu’où tu vas et les rapports de plantage. Pas de nom, pas d’identifiant publicitaire. Tu peux changer d’avis à tout moment dans Réglages.',
'Yes, share':'Oui, partager',
'No thanks':'Non merci',
'Privacy policy':'Politique de confidentialité',
'Players who share can see how they compare with other players.':'Les joueurs qui partagent peuvent se comparer aux autres.',
'Send feedback':'Donner ton avis',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Qu’est-ce qui t’a plu\u00a0? Qu’est-ce qui était dur, lent ou cassé\u00a0? (Pas d’informations personnelles, s’il te plaît.)',
'Thanks! Your feedback was sent.':'Merci\u00a0! Ton avis est envoyé.',
'You can read this again under Send feedback.':'Tu peux la relire dans « Donner ton avis ».',
'Replies from Studio.grane':'Réponses de Studio.grane',
'Reply from Studio.grane':'Réponse de Studio.grane',
'Write back':'Répondre',
'We may reply here in the game.':'Nous te répondrons peut-être ici, dans le jeu.',
'Write a few words first.':'Écris d’abord quelques mots.',
'Cloud save':'Sauvegarde en ligne',
'Your restore code':'Ton code de restauration',
'Copy code':'Copier le code',
'Code copied.':'Code copié.',
'Write it down: ':'Note-le\u00a0: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Garde ce code en lieu sûr. Sur un nouveau téléphone, ouvre le jeu, va dans Réglages, Sauvegarde et code, puis saisis-le.',
'Moving from another phone?':'Tu viens d’un autre téléphone\u00a0?',
'Type the code from your other phone. This replaces the progress on this phone.':'Saisis le code de ton autre téléphone. Il remplace la progression de ce téléphone.',
'Tap Restore again to replace the progress on this phone.':'Touche encore Restaurer pour remplacer la progression de ce téléphone.',
'Restoring…':'Restauration…',
'Restored! Starting again…':'Restauré\u00a0! Le jeu redémarre…',
'The code has 12 letters and numbers.':'Le code a 12 lettres et chiffres.',
'That is the code for this phone.':'C’est le code de ce téléphone.',
'No save found with that code.':'Aucune sauvegarde trouvée avec ce code.',
'Could not reach the server. Check your connection and try again.':'Serveur injoignable. Vérifie ta connexion et réessaie.',
'Not online':'Hors ligne',
'Back':'Retour',
'Players who share anonymous play stats also see how they compare with other players.':'Les joueurs qui partagent des stats de jeu anonymes peuvent aussi se comparer aux autres.',
'Share stats':'Partager les stats',
'Nothing to compare yet.':'Rien à comparer pour l’instant.',
'Opening store…':'Ouverture de la boutique…',
'Update':'Mettre à jour',
'Game update ready':'Mise à jour du jeu prête',
'New version {0} in the App Store':'Nouvelle version {0} sur l’App Store',
'New version {0} in the Google Play':'Nouvelle version {0} sur Google Play',
'{0} · not enough players yet':'{0} · pas encore assez de joueurs',
'{0} · ahead of {1}% of players':'{0} · devant {1}\u00a0% des joueurs',
'TAP TO SKIP':'TOUCHE POUR PASSER',
'Open your phone to play':'Ouvre ton téléphone pour jouer',
'This screen is too small for {0}':'Cet écran est trop petit pour {0}',
'Your ad choices cannot be changed right now. Try again later.':'Tes choix de pubs ne peuvent pas être modifiés maintenant. Réessaie plus tard.',
'The video was closed too early, so there is no reward.':'La vidéo a été fermée trop tôt : pas de récompense.',
'No video is ready right now. Try again in a moment.':'Aucune vidéo prête. Réessaie dans un instant.',
'Purchases restored':'Achats restaurés',
'This item is not available right now.':'Cet article n’est pas disponible pour l’instant.',
'Your purchase is safe. It is added when you are back online.':'Ton achat est en sécurité. Il sera ajouté dès que tu seras en ligne.',
'No purchases to restore on this account.':'Aucun achat à restaurer sur ce compte.',
'Could not reach the store. Try again in a moment.':'Boutique injoignable. Réessaie dans un instant.',
'Could not load it. Check the connection and try again.':'Chargement impossible. Vérifie la connexion et réessaie.',
// ---- menus and cards ----
'Time played':'Temps de jeu',
'Era reached':'Époque atteinte',
'Heats cast':'Coulées faites',
'Money earned in total':'Total d’argent gagné',
'IDLE · STEEL TYCOON':'IDLE · STEEL TYCOON',
'What\'s new':'Nouveautés',
// ---- menu: production route ----
'Steel shop':'Aciérie',
'The hot metal goes to the furnace and becomes steel.':'La fonte liquide va au four et devient de l’acier.',
'The hot metal is cast into pig iron and sold.':'La fonte liquide est coulée en gueuses et vendue.',
'The caster takes all the steel it can; the rest is cast into ingots.':'La coulée continue prend tout l’acier qu’elle peut\u00a0; le reste est coulé en lingots.',
'All steel is cast into ingots. The caster stands still.':'Tout l’acier est coulé en lingots. La coulée continue est à l’arrêt.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Tout l’acier va à la coulée continue. La fosse à lingots est à l’arrêt.',
'The mill rolls rebar only.':'Le laminoir ne fait que du rond à béton.',
'The mill rolls rebar and wire rod in turns.':'Le laminoir fait tour à tour du rond à béton et du fil machine.',
'The mill rolls wire rod only.':'Le laminoir ne fait que du fil machine.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Moins de DRI\u00a0: moins de puissance et de chaux, mais un acier moins propre et plus de CO₂.',
'A mix in the middle.':'Un mélange équilibré.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Plus de DRI\u00a0: un acier plus propre et moins de CO₂, mais plus de puissance et de chaux.',
'DR pellets':'Boulettes DR',
'Clean pellets: less slag and power.':'Boulettes propres\u00a0: moins de laitier et de courant.',
'Blast furnace':'Haut fourneau',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Boulettes moins chères\u00a0: plus de boulettes par contrat, mais plus de laitier et de courant.',
'Goes on to the next station, which makes it worth more.':'Passe au poste suivant, où il prend de la valeur.',
'Sold as it is, right here.':'Vendu tel quel, ici même.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Pas encore assez d’argent',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Cadre gris en pointillés et prix blanc. Tu peux quand même t’y arrêter\u00a0: ton argent est versé et gardé (remplissage vert).',
'You can buy it':'Tu peux l’acheter',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Cadre jaune, prix jaune et anneau jaune qui pulse. Arrête-toi sur la case et ne bouge plus pour acheter.',
'Partly paid':'Payé en partie',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Le vert monte quand tu paies. Le prix montre ce qui reste. C’est gardé quand tu t’en vas – reviens payer la suite.',
'Bottleneck – buy this first':'Goulot – à acheter d’abord',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Case rouge, cadre rouge et un\u00a0! dans le coin (sa plaque est rouge aussi)\u00a0: cette amélioration règle ce qui freine l’usine en ce moment.',
'Bought – next level ready':'Acheté – niveau suivant prêt',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'SUITE clignote doucement quand tu as acheté un niveau et que tu peux payer le suivant. Sors de la case et reviens – ou touche-la – pour l’acheter. Un niveau par visite\u00a0: tu n’achètes jamais par erreur.',
'Hire a helper':'Engager un aide',
'Filled figures are helpers you have, dashed ones are free places.':'Les silhouettes pleines sont tes aides, celles en pointillés sont des places libres.',
'Build something new':'Construire du nouveau',
'Blue tile with a +: builds a new station or plant.':'Case bleue avec un +\u00a0: construit un nouveau poste ou une nouvelle installation.',
'New mill':'Nouvelle usine',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Une case dorée avec une étoile. PRÊT quand tu peux recommencer avec un bonus, — si pas encore.',
'Restart a mothballed plant':'Relancer une installation sous cocon',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'VERROUILLÉ avec un cadenas\u00a0: un four à venir en a besoin d’abord. Quand le symbole est vert, on peut la relancer.',
'Tears down an old plant that is no longer used.':'Démonte une ancienne installation qui ne sert plus.',
'Maxed':'Au maximum',
'A small tile with a check mark: nothing more to buy there.':'Une petite case cochée\u00a0: plus rien à y acheter.',
'Zoomed far out':'Vue très éloignée',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Les cases proches sont réunies en une seule avec +2, +3… Zoome pour les voir toutes.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Maintenant en 8 langues de plus (Beta).',
 'You can change the language in Settings.':'Tu peux changer la langue dans Réglages.',
 'Bug fixes.':'Corrections de bugs.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Habitat',
'The first dome: air, beds and a kitchen for four people.':'Le premier dôme\u00a0: de l’air, des lits et une cuisine pour quatre personnes.',
'Solar field':'Champ solaire',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'De l’énergie pour tout. Mars reçoit moins de la moitié du soleil de la Terre.',
'Steel furnace':'Four à acier',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Mars est rouge parce qu’elle est rouillée. Le four retire l’oxygène de la rouille et laisse l’acier.',
'Water plant':'Usine à eau',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Fait fondre et nettoie la glace prise sous le sable. L’eau donne à boire et de l’air.',
'Greenhouse':'Serre',
'Grows food under glass, with warm lamps and water from the plant.':'Fait pousser de quoi manger sous verre, avec des lampes chaudes et l’eau de l’usine.',
'Rover garage':'Garage du rover',
'A rover that drives out alone and finds new places.':'Un rover qui part tout seul trouver de nouveaux lieux.',
'Laboratory':'Laboratoire',
'Turns rare metal into inventions that last for ever.':'Transforme le métal rare en inventions qui durent pour toujours.',
'Air factory':'Usine à air',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Fait des gaz qui retiennent la chaleur. Mars commence à dégeler.',
'Mars spaceport':'Spatioport de Mars',
'Big ships from Earth bring settlers all the time.':'De grands vaisseaux de la Terre amènent des colons sans arrêt.',
'Sky mirrors':'Miroirs célestes',
'Huge mirrors in orbit that send more sunlight down to Mars.':'D’immenses miroirs en orbite qui envoient plus de soleil sur Mars.',
'Magnetic shield':'Bouclier magnétique',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Mars n’a pas de champ magnétique à elle. Le bouclier empêche le Soleil de souffler le nouvel air.',
'Backpack':'Sac à dos',
'+4 to carry':'+4 à porter',
'Boots':'Bottes',
'+7 % speed':'+7\u00a0% de vitesse',
'Excavators':'Excavateurs',
'more ore':'plus de minerai',
'more steel':'plus d’acier',
'Solar panels':'Panneaux solaires',
'more power':'plus d’énergie',
'Ice drills':'Foreuses à glace',
'more ice':'plus de glace',
'more water':'plus d’eau',
'Homes':'Logements',
'room for more people':'de la place pour plus d’habitants',
'more food':'plus de nourriture',
'Mars changes faster':'Mars change plus vite',
'+25 % on the change of Mars':'+25\u00a0% sur le changement de Mars',
'Ore line':'Ligne de minerai',
'drives ore to the furnace':'porte le minerai au four',
'Steel line':'Ligne d’acier',
'drives steel to the store':'porte l’acier au stock',
'Ice line':'Ligne de glace',
'drives ice to the water plant':'porte la glace à l’usine à eau',
'Food line':'Ligne de vivres',
'drives food to the city':'porte la nourriture en ville',
'Ice cliffs':'Falaises de glace',
'Clean blue ice, right at the surface.':'De la glace bleue et propre, à même la surface.',
'Red ridge':'Crête rouge',
'The richest iron ore on Mars.':'Le minerai de fer le plus riche de Mars.',
'An old probe':'Une vieille sonde',
'It landed here more than a hundred years ago. The metal can still be used.':'Elle s’est posée ici il y a plus de cent ans. Son métal peut encore servir.',
'Lava tube':'Tunnel de lave',
'A huge cave made by lava. A whole city district fits inside.':'Une immense grotte creusée par la lave. Tout un quartier de la ville y tient.',
'Warm ground':'Sol chaud',
'Heat from deep down that can be turned into power.':'De la chaleur des profondeurs à transformer en énergie.',
'Meteorite field':'Champ de météorites',
'Hundreds of iron meteorites lie on the sand.':'Des centaines de météorites de fer reposent sur le sable.',
'Salt flats':'Désert de sel',
'Minerals the plants need.':'Les minéraux dont les plantes ont besoin.',
'Polar ice':'Glace polaire',
'Ice several kilometres thick.':'De la glace épaisse de plusieurs kilomètres.',
'The great canyon':'Le grand canyon',
'Ten times longer and four times deeper than any canyon on Earth.':'Dix fois plus long et quatre fois plus profond que tous les canyons de la Terre.',
'Old river bed':'Ancien lit de rivière',
'Water ran here billions of years ago. It will again.':'L’eau coulait ici il y a des milliards d’années. Elle y coulera encore.',
'Better drills':'Meilleures foreuses',
'Warm suits':'Combinaisons chaudes',
'Red-light lamps':'Lampes à lumière rouge',
'Double-sided panels':'Panneaux double face',
'Printed homes':'Maisons imprimées',
'Hydrogen furnace':'Four à hydrogène',
'Smart robots':'Robots malins',
'Ice melter':'Fondeur de glace',
'Moss that likes the cold':'Mousse qui aime le froid',
'Fusion power':'Énergie de fusion',
'Stronger glass':'Verre plus solide',
'City computer':'Ordinateur de la ville',
'Trees that grow fast':'Arbres à pousse rapide',
'The red planet':'La planète rouge',
'The frost melts':'Le givre fond',
'It is getting warmer. The frost in the craters turns to water.':'Il fait plus chaud. Le givre des cratères se change en eau.',
'Thicker air':'Air plus épais',
'The sky is getting lighter, and the wind carries clouds.':'Le ciel s’éclaircit et le vent porte des nuages.',
'The first lake':'Le premier lac',
'Open water on Mars, for the first time in three billion years!':'De l’eau libre sur Mars, pour la première fois en trois milliards d’années\u00a0!',
'Moss':'Mousse',
'The first plants grow outdoors.':'Les premières plantes poussent dehors.',
'Grass':'Herbe',
'The plains turn green.':'Les plaines verdissent.',
'Forest':'Forêt',
'Trees. Real trees.':'Des arbres. De vrais arbres.',
'Blue sky':'Ciel bleu',
'Take off your helmet. The air is good. Mars is alive!':'Enlève ton casque. L’air est bon. Mars est vivante\u00a0!',
'ice and water':'glace et eau',
'steel':'acier',
'food':'nourriture',
'room for people':'place pour les habitants',
'power':'énergie',
'speed for the change of Mars':'vitesse du changement de Mars',
'everything':'tout',
'Supply crates':'Caisses de matériel',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Des pièces, de l’air et des vivres du vaisseau. De nouvelles caisses arrivent jusqu’à ce que le four tourne.',
'Red ore':'Minerai rouge',
'Sand and stone full of rust. That is what makes Mars red.':'Du sable et des pierres pleins de rouille. C’est ce qui rend Mars rouge.',
'Mars steel':'Acier de Mars',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'L’acier du four. Porte-le au stock. Sur Mars, tout se paie avec lui.',
'Ice':'Glace',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'De la vieille glace prise sous le sable. À l’usine, elle devient de l’eau et de l’air.',
'Food':'Nourriture',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Des pommes de terre, des haricots et de la salade de la serre. Plus de nourriture, plus d’habitants.',
'The ship':'Le vaisseau',
'It brought you here. The journey took seven months.':'Il t’a amené ici. Le voyage a duré sept mois.',
'To Earth':'Vers la Terre',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Reste immobile sur l’anneau pour rentrer. Mars continue de travailler en ton absence, et l’usine sur Terre rapporte pendant que tu es ici.',
'Steel store':'Stock d’acier',
'What you can build with.':'Ce que tu as pour construire.',
'Ore hopper':'Trémie à minerai',
'Tip red ore in here. Two loads of ore become one load of steel.':'Verse le minerai rouge ici. Deux charges de minerai donnent une charge d’acier.',
'Ice hopper':'Trémie à glace',
'Tip ice in here.':'Verse la glace ici.',
'Kitchen':'Cuisine',
'The food for the whole city is brought here.':'La nourriture de toute la ville arrive ici.',
'The city':'La ville',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Un logement pour tous ceux qui s’installent ici. Plus d’habitants, et tout va plus vite. Il leur faut de la place, de l’eau et de la nourriture – mais personne ne repart jamais.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'De l’énergie pour tout sur Mars. Après une tempête de poussière, tu peux balayer les panneaux\u00a0: tout va alors deux fois plus vite pendant un moment.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Retire l’oxygène du minerai rouillé. Il reste de l’acier, et l’oxygène est bon à respirer.',
'Ore mine':'Mine de minerai',
'Excavators dig the red ground.':'Des excavateurs creusent le sol rouge.',
'Ice field':'Champ de glace',
'Drills reach the ice under the sand.':'Des foreuses atteignent la glace sous le sable.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Fait fondre et nettoie la glace. L’eau sert à boire, à arroser et à faire de l’air.',
'Warm and bright all year round.':'Chaud et lumineux toute l’année.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Le rover roule seul, même quand le jeu est fermé. Il trouve des lieux qui te rendent plus fort pour toujours.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Ici, le métal rare devient des inventions. Tu en obtiens avec les météorites, le rover et quand la ville grandit.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Ses gaz gardent la chaleur. Pas à pas, Mars devient plus chaude, plus humide et plus verte.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Des colons arrivent sans arrêt. Tu peux aussi appeler un grand vaisseau de la Terre. C’est la seule chose que tu paies avec de l’argent.',
'Mirror station':'Station des miroirs',
'Steers the huge mirrors in the sky.':'Dirige les immenses miroirs du ciel.',
'Protects the new air from the Sun.':'Protège le nouvel air du Soleil.',
'Meteorite':'Météorite',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Elle vient de tomber du ciel. Elle contient du métal rare. Va la chercher quand tu veux.',
'The rover':'Le rover',
'On its way back with something.':'Il revient avec quelque chose.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Tu portes plus d’objets à la fois\u00a0: chaque trajet en déplace plus.',
'You walk faster between the stations.':'Tu marches plus vite entre les postes.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Plus de livraisons au tas de ferraille\u00a0: il se remplit plus vite et contient plus.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Un pont roulant à aimant porte tout seul la ferraille du tas à la zone de chargement. Chaque niveau lève plus et va plus vite.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Plus de place pour la ferraille au four\u00a0: une plus grande caisse à ferraille (convertisseur), plus de caisses de chargement (four Martin), un plus gros panier (four à arc) ou un convoyeur de chargement plus rapide.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Un plus gros aimant sur le pont de chargement (chargement par convoyeur)\u00a0: chaque niveau lève plus de ferraille par trajet.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Un deuxième tas de ferraille avec ses propres livraisons – deux fois plus de ferraille à prendre.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'Le panier est préchauffé avec les fumées chaudes avant le chargement. La ferraille chaude fond avec moins d’électricité.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Un four ou un convertisseur plus gros\u00a0: plus d’acier par coulée. Il demande aussi plus de ferraille, de fonte liquide et de matières.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Fusion ou soufflage plus rapide\u00a0: une soufflante plus forte (Bessemer), des brûleurs plus forts (four Martin), une lance O₂ plus forte (LD) ou un transformateur plus puissant (four à arc).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Moins de temps entre le bain fondu et l’acier prêt à couler\u00a0: échantillon, température et analyse vont plus vite.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Coulée automatisée\u00a0: un robot remplit le trou de coulée de sable, le basculement est automatique et le chariot à poche attend déjà. Chaque niveau raccourcit la coulée elle-même (et le basculement de chargement du convertisseur)\u00a0: le four reste moins longtemps sans courant.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Un fondeur au pupitre à côté de COULÉE. Il fait chaque coulée pour toi, tu n’as plus besoin d’y aller.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Une poche de plus en circulation. Pendant qu’une poche coule, est en traitement ou attend à la fosse à lingots, la suivante peut attendre sur le chariot à poche sous le four.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'Le pot à laitier contient plus avant de devoir être vidé. Un pot plein arrête le four. Un plus gros pot rapporte aussi un peu plus pour le laitier.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Un camion prend le pot plein et le vide tout seul au parc à laitier. Le laitier est vendu comme granulat.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'La chaux vive et la dolomie forment le laitier qui capte le phosphore et le soufre et protège le garnissage du four. Le four ne peut pas fondre plus vite que l’usine à chaux ne livre.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Une usine de séparation de l’air fait de l’oxygène pur. Le convertisseur LD le souffle dans la fonte liquide\u00a0; le four à arc s’en sert pour couper la ferraille et brûler le carbone.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Un manipulateur de lance de porte, puis des injecteurs muraux, soufflent mieux l’oxygène dans le bain\u00a0: plus de capacité O₂.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Le four à arc consomme ses électrodes en graphite. Le pont à électrodes en ajoute de nouvelles du stock tout seul.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Du charbon en poudre est injecté dans le laitier. Le gaz crée un laitier moussant qui couvre l’arc\u00a0: plus d’énergie va dans l’acier.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Un plus gros haut fourneau fait plus de fonte liquide par minute – avec le bas fourneau électrique, chaque niveau ajoute de la puissance de transformateur (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Plus de trains au parc à minerai\u00a0: il se remplit plus vite et contient plus.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Un pont à benne preneuse porte tout seul le minerai du parc au skip. Chaque niveau donne une plus grosse benne et un pont plus rapide.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Le skip est le wagonnet qui hisse le minerai par la rampe jusqu’en haut du haut fourneau. Un plus gros skip (ou convoyeur de chargement) contient plus de minerai.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Les wagons-torpilles portent la fonte liquide du haut fourneau à l’aciérie. Un plus gros wagon en prend plus par trajet et roule un peu plus vite.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Un wagon-torpille de plus\u00a0: l’un se remplit pendant qu’un autre se vide à l’aciérie.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'La cokerie cuit le charbon en coke. Le coke est à la fois le combustible et le réducteur du haut fourneau.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Les cowpers chauffent l’air à plus de 1000 °C avant qu’il soit soufflé dans le haut fourneau. Un vent plus chaud donne plus de fer.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Une usine d’agglomération, puis une usine de boulettes, transforme le minerai fin en morceaux poreux. Le four marche mieux et tire plus de fer de chaque tonne de minerai.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Alliages et température mieux réglés au four-poche\u00a0: meilleure qualité et meilleur prix pour tout l’acier qui y passe.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Un traitement plus court au four-poche, et le chariot à poche roule un peu plus vite.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Un pont à poches plus rapide (au levage aussi) porte les poches du four-poche à la coulée et ramène les vides.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Plus de lingotières sur la plaque de base\u00a0: une poche pleine peut être coulée d’un coup.',
'Bigger moulds: every ingot is heavier.':'De plus grosses lingotières\u00a0: chaque lingot est plus lourd.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Les lingots se solidifient plus vite dans les lingotières\u00a0: la plaque de base se libère plus tôt.',
'The mould crane moves empty and hot moulds faster by itself.':'Le pont à lingotières déplace plus vite, tout seul, les lingotières vides et chaudes.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'En coulée en source, l’acier passe par des canaux en brique réfractaire sous la plaque et monte dans les lingotières. Des briques de canal toutes prêtes accélèrent beaucoup la mise en place.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Une poudre isolante et chauffante étalée sur chaque lingot juste après la coulée. La tête reste liquide plus longtemps, et la cavité de retrait (retassure) se forme dans la tête, qui est coupée – plus de bon acier par lingot.',
'More strands on the continuous caster: more steel is cast at the same time.':'Plus de brins sur la coulée continue\u00a0: plus d’acier coulé en même temps.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Vitesse de coulée plus élevée\u00a0: les brins sont extraits plus vite des lingotières.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Un chalumeau de coupe au lieu d’une cisaille\u00a0: des coupes plus nettes et un peu moins de pertes.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Une tourelle à poches tient deux poches. Pendant que l’une coule, la suivante se met en place – coulée en séquence sans arrêt.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Le prix de base de tout ce que tu vends\u00a0: camion, train et navire. Le train et le navire ajoutent leur prime par-dessus\u00a0: le contrat paie même quand le camion est à l’arrêt. Chaque nouvelle installation relève aussi le prix du marché.',
'All helpers walk faster.':'Tous les aides marchent plus vite.',
'All helpers carry more per trip.':'Tous les aides portent plus par trajet.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'L’usine gagne plus longtemps en ton absence\u00a0: 2 → 4 → 6 → 8 → 12 heures comptent.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Une équipe de nettoyage vient toute seule laver la halle la plus sale\u00a0: toutes les 6 → 3 → 1,5 minutes. La poussière se dépose aussi plus lentement.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Une plus grande part des revenus en ton absence\u00a0: 30 → 40 → 50 → 60\u00a0%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Le four de réchauffage porte les billettes à la température de laminage (environ 1150–1200 °C). Plus de capacité = plus de billettes par heure.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Un four à longerons mobiles soulève les billettes pas à pas à travers le four et les chauffe également de tous les côtés.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Un pont à aimant porte tout seul les billettes du refroidissoir au four de réchauffage.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Enfournement à chaud\u00a0: les billettes vont droit de la coulée continue au four sur une table à rouleaux, encore chaudes. On gagne de l’énergie et du temps, et personne n’a à les porter.',
'Faster rolling: the mill turns more billets into rebar.':'Laminage plus rapide\u00a0: le laminoir transforme plus de billettes en ronds à béton.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'Le laminage fendu sépare la barre en deux brins ou plus dans le laminoir\u00a0: plusieurs barres minces sortent en même temps.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Une table à rouleaux du laminoir au coupe-pliage\u00a0: le rond à béton y va tout seul.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'La ligne de trempe refroidit la surface de la barre à l’eau juste après la dernière cage. Plus de capacité = plus de barres.',
'A faster finishing block on the wire-rod line.':'Un bloc finisseur plus rapide sur la ligne de fil machine.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Des ventilateurs refroidissent les spires de fil machine de façon contrôlée sur le convoyeur, pour donner à l’acier la bonne structure.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Un convoyeur de couronnes de la ligne de fil machine au soudage du treillis\u00a0: les couronnes y vont toutes seules.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Une soudeuse plus rapide\u00a0: plus de fil machine devient du treillis soudé.',
'Faster bending machines at cut & bend.':'Des plieuses plus rapides au coupe-pliage.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Un meilleur contrat ferroviaire\u00a0: le train paie plus la tonne – et le navire aussi, une fois le quai construit.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Un meilleur contrat maritime\u00a0: le navire paie plus la tonne. Son prix s’appuie sur le contrat du train\u00a0: le navire paie donc toujours le plus.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Plus d’électrolyseurs dans la halle. Le courant et l’eau deviennent de l’hydrogène et de l’oxygène\u00a0; chaque niveau fait plus d’hydrogène pour le four à cuve.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Stockage d’hydrogène\u00a0: d’abord des réservoirs, puis une caverne revêtue. Le stock régularise la production, et un plus gros stock livre plus d’hydrogène par minute au four à cuve.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Un plus gros four à cuve\u00a0: les boulettes descendent dans le four pendant que l’hydrogène chaud monte et prend leur oxygène. Chaque niveau fait plus de DRI par minute.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Plus de trains de boulettes par heure au parc à boulettes. Le four à cuve demande environ 1,4 tonne de boulettes par tonne de DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Un convoyeur en galerie plus rapide pour le DRI chaud, du four à cuve au convoyeur de chargement du four à arc.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Plus de puissance pour le four de fusion électrique\u00a0: six électrodes en ligne fondent le DRI en fonte liquide. Plus de MW, c’est plus de fonte pour le convertisseur.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Des wagons-torpilles plus gros et plus rapides entre le four de fusion électrique et le convertisseur LD.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Un wagon-torpille de plus sur la ligne\u00a0: la fonte liquide n’attend jamais un wagon vide.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Une ligne de tri avec caméras, laser et jets d’air retire le cuivre et les autres impuretés des livraisons de ferraille. Une ferraille plus propre fait un meilleur acier\u00a0: prix plus élevé et moins de fissures en surface. Chaque niveau trie plus.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Le chauffage par induction et plasma dans le répartiteur garde la surchauffe près de 30 °C. Trop froid, les busettes se bouchent\u00a0; trop chaud, le brin doit couler moins vite. Chaque niveau stabilise la température.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Une caméra infrarouge guette le laitier dans le jet de la poche et ferme le tiroir avant qu’il n’entre dans le répartiteur. Moins de billettes défectueuses.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Brassage électromagnétique\u00a0: des bobines autour des lingotières brassent l’acier liquide pour une structure plus régulière. Moins de défauts – même quand le brin va vite.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Brin à grande vitesse\u00a0: chaque brin coule 12\u00a0% plus vite par niveau. Sans brassage, la vitesse donne plus de billettes défectueuses.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Une arche d’inspection au-dessus du brin\u00a0: des caméras et un laser lisent la surface de la billette rouge. Les billettes défectueuses sont marquées d’un anneau rouge et meulées par un robot sur le refroidissoir au lieu d’être bradées.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Passeport produit numérique\u00a0: chaque botte reçoit un QR code qui montre d’où vient l’acier et combien de CO₂ il a coûté. Les acheteurs paient un prix vert – moins il y a de CO₂ par tonne, plus il monte.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'De la coulée au rond à béton sans fin\u00a0: le brin du bas n’est pas coupé, il file à travers un réchauffeur à induction, des cages à moteur individuel et une trempe à l’eau en ligne. Ni refroidissoir ni four de réchauffage – moins d’énergie et de CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Des cages plus rapides sur la ligne sans fin. Coulée et laminage doivent aller à la même vitesse\u00a0: si le brin va plus vite que les cages, le reste est coupé en billettes.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Une boucle entre le brin et les cages absorbe l’écart de vitesse et retient le brin pendant le changement de cylindres. Sans assez de boucle, le brin doit être coupé en billettes.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Des cellules robotisées au bout de la ligne sans fin\u00a0: deux robots plient les barres selon le plan, et deux robots soudeurs font des cages d’armature – le produit le plus cher.',
'Faster robot cells: more cages per minute.':'Cellules robotisées plus rapides\u00a0: plus de cages par minute.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'Le laitier est concassé et broyé pour remplacer du ciment au lieu d’être vendu comme granulat. Chaque niveau augmente le prix du laitier.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'La chaleur perdue de l’eau de refroidissement et des fumées part au chauffage urbain. Elle rapporte à chaque seconde où le four tourne – d’autant plus qu’il est puissant.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Captage du CO₂\u00a0: un absorbeur lave le CO₂ des fumées et un compresseur le met en réservoir. Moins de CO₂ par tonne, c’est un meilleur prix vert.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Jumeau numérique\u00a0: un modèle en direct de toute l’usine dans la salle de contrôle. Les opérateurs planifient mieux, et tout l’acier se vend un peu plus cher. Le plus haut niveau pour les opérateurs.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Une cellule d’électrolyse de plus dans la salle. Chaque cellule a sa propre anode et se vide dans la rigole commune. Plus de cellules font plus d’acier.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Un transformateur et un redresseur plus forts\u00a0: plus de courant (kA) dans chaque cellule. C’est le courant qui sépare l’oxyde de fer\u00a0: plus de courant, plus d’acier.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Un robot à anodes plus rapide change les anodes usées en moins de temps\u00a0: chaque cellule s’arrête moins longtemps.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'L’oxygène des anodes est comprimé et vendu par gazoduc. Chaque niveau rapporte plus par tonne d’O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'De plus grosses poches (ou plateaux à plaques) sur les chariots de transfert, qui roulent aussi un peu plus vite.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Un chariot de plus sur la ligne de transfert\u00a0: l’installation n’attend jamais un chariot vide.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Un convertisseur de puissance et une bobine plus forts sur le four à induction\u00a0: il fond les plaques de fer plus vite.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Plus de puissance dans les torches à plasma\u00a0: plus de fines de minerai sont réduites et fondues par minute.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Une torche à plasma de plus autour de l’électrode creuse\u00a0: plus de puissance dans le réacteur.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Plus de fines de minerai dans le silo par minute. Le réacteur demande environ 1,5 tonne de fines par tonne d’acier.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Le condenseur retransforme la vapeur du réacteur en eau et l’envoie aux électrolyseurs. Plus d’eau récupérée donne plus d’hydrogène.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Une cuve d’électrolyse de plus dans la salle des cuves, avec ses propres cathodes.',
'A higher current density: the iron grows faster on the cathode plates.':'Une densité de courant plus élevée\u00a0: le fer pousse plus vite sur les cathodes.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Un robot de récolte plus rapide\u00a0: il sort les plaques de fer finies des cuves et les empile pour les wagons à plaques.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'La machine à courroies\u00a0: deux courroies d’acier refroidies à l’eau avancent avec l’acier entre elles. Plus vite, elles coulent plus de bande par minute.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'Le répartiteur à induction fond les plaques de fer et garde l’acier chaud devant la machine à courroies. Plus de puissance d’induction fond plus de plaques.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Une bobineuse de plus\u00a0: pendant qu’on retire une bobine, la suivante s’enroule déjà. Plus de bobineuses emportent plus de bande.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Les cages de la ligne amincissent la bande. Les bobines minces laminées à chaud peuvent remplacer l’acier laminé à froid et se vendent mieux.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Des capsules plus rapides dans le tube\u00a0: les produits arrivent plus tôt et les acheteurs paient plus.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Moins de pression dans le tube, c’est moins de résistance de l’air\u00a0: plus de capsules par heure pour la même puissance.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Le spatioport lance et reçoit des navettes plus souvent\u00a0: atterrisseurs cargo et remorqueurs de retour gagnent en capacité.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'De plus grands panneaux solaires sur la Lune donnent plus de puissance aux réacteurs, qui fondent et séparent plus de régolithe.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Des excavateurs plus nombreux et plus gros apportent le régolithe de la carrière. Un cinquième seulement de la roche devient du fer.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Un réacteur de plus pour l’électrolyse du régolithe fondu\u00a0: le fer à la cathode, l’oxygène à l’anode.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'De plus gros atterrisseurs cargo portent plus d’acier spatial de la Lune au spatioport.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Des lasers de découpe plus forts sur les drones autour de l’astéroïde détachent plus de fer et de nickel.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Les séparateurs magnétiques trient le métal de la roche et de la poussière. Plus de séparateurs en traitent plus.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Les fours à induction fondent le métal en acier au nickel. Plus de puissance en fond plus.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Des remorqueurs de retour rapportent le métal de l’astéroïde. Plus de remorqueurs en portent plus.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Les pontiers conduisent le pont à ferraille depuis la cabine des ponts. Chaque pontier donne au pont une plus grosse levée et un peu plus de vitesse.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Les opérateurs de contrôle pilotent le four depuis la salle de contrôle\u00a0: le camion à laitier part plus tôt et roule plus vite, et le pot à laitier n’arrête jamais le four.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Les opérateurs lingots pilotent le pont à lingotières au pupitre (plus vite à chaque opérateur) et envoient un chariot de transport de lingots de plus.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Les opérateurs de coulée travaillent au pupitre de coulée continue de la salle de contrôle et dans le pont à aimant. Chacun envoie un chariot de transport de billettes de plus.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Les lamineurs pilotent le laminoir au pupitre. Chacun envoie un chariot de transport de ronds à béton de plus.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Les opérateurs trempe pilotent la ligne au pupitre\u00a0; chacun envoie un chariot de transport de plus.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Les opérateurs fil machine pilotent la ligne au pupitre\u00a0; chacun envoie un chariot de transport de plus.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Les opérateurs soudage pilotent la ligne de treillis au pupitre\u00a0; chacun envoie un chariot de transport de plus.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Les opérateurs pliage pilotent le coupe-pliage au pupitre\u00a0; chacun envoie un chariot de transport de plus.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Les opérateurs DRI pilotent l’électrolyse, le stock et le four à cuve au pupitre. Chacun donne un peu plus d’hydrogène et de DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Les opérateurs cellules surveillent les cellules au pupitre\u00a0: courant, température et changements d’anodes. Chacun donne un peu plus d’acier.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Les opérateurs plasma pilotent le réacteur au pupitre. Chacun donne un peu plus d’acier.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Les opérateurs cuves surveillent les cuves et les robots au pupitre. Chacun donne quelques plaques de plus.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Les aides minerai portent le minerai du parc au skip, et les gueuses à la vente.',
'Scrap helpers carry scrap from the pile to the charging area.':'Les aides ferraille portent la ferraille du tas à la zone de chargement.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Les aides du four vident le pot à laitier et remplissent le râtelier à électrodes.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Les aides lingots posent les lingotières sur la plaque de base, portent les briques de canal, la poudre exothermique et les lingotières chaudes, et vendent les lingots.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Les aides billettes portent les billettes du refroidissoir au réchauffage ou à la vente.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Les aides laminoir portent les ronds à béton au coupe-pliage ou à la vente.',
'Quench helpers carry Quenched rebar onward or to sale.':'Les aides trempe portent les ronds trempés plus loin ou à la vente.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Les aides fil machine portent les couronnes au soudage du treillis ou à la vente.',
'Mesh helpers take the rebar mesh to sale.':'Les aides treillis portent le treillis soudé à la vente.',
'Bending helpers take the bent rebar to sale.':'Les aides pliage portent les ronds façonnés à la vente.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Quand un pont ou un convoyeur fait le travail, ils attendent au pupitre des opérateurs.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Les opérateurs DRI travaillent au pupitre de l’usine DRI – personne ne porte rien ici.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Les opérateurs cellules travaillent au pupitre de la salle des cellules – personne ne porte rien ici.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Les opérateurs plasma travaillent au pupitre près du réacteur – personne ne porte rien ici.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Les opérateurs cuves travaillent au pupitre de la salle des cuves – les robots récoltent les plaques.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'La salle de contrôle\u00a0: le four, le pont à poches et la coulée continue se pilotent d’ici. Touche un pupitre pour prendre la main.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Les matières du four à fonte\u00a0: cokerie et cowpers (transformateurs pour le bas fourneau électrique). Le four ne peut pas aller plus vite que ses matières.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'L’usine à fonte\u00a0: minerai et coke deviennent de la fonte liquide, qui va à l’aciérie en wagon-torpille. Le surplus est coulé en gueuses.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Le parc à ferraille\u00a0: la ferraille passe des tas à la zone de chargement à côté du four.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Les installations qui alimentent le four à acier\u00a0: chaux et dolomie, oxygène et charbon. Le four ne fond jamais plus vite que la plus faible ne livre.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'L’aciérie\u00a0: la fonte liquide et la ferraille deviennent de l’acier liquide à environ 1600 °C. Le type de four change au fil du jeu.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Le four-poche réchauffe l’acier dans la poche avec des électrodes et ajuste les alliages. Meilleure qualité, meilleur prix.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Coulée en lingots\u00a0: l’acier est coulé en source et monte dans des lingotières posées sur une plaque. Une fois les lingots solides, on retire les lingotières.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Coulée continue\u00a0: l’acier passe de la poche au répartiteur, puis dans des lingotières en cuivre refroidies à l’eau, et sort en un brin sans fin coupé en billettes.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Vente\u00a0: le camion achète tout ce que tu apportes. L’argent des aides s’empile à côté. Une fois le chemin de fer ou le quai construit, le camion y porte ses charges et tu touches le prix du train ou du navire.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Réchauffage\u00a0: les billettes froides sont chauffées à environ 1200 °C pour pouvoir être laminées.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Le laminoir\u00a0: la billette rouge passe dans de nombreuses cages et devient de minces barres d’armature.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Trempe\u00a0: le refroidissement à l’eau donne une peau dure et un cœur tenace – du rond à béton B500 solide sans alliages coûteux.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'La ligne de fil machine\u00a0: bloc finisseur, tête de pose et convoyeur de refroidissement font des couronnes de fil mince.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Le soudage transforme le fil machine en treillis soudé pour le béton.',
'Sale 2: a second truck for the products at the far end of the line.':'Vente 2\u00a0: un deuxième camion pour les produits à l’autre bout de la ligne.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Coupe-pliage\u00a0: les ronds à béton sont coupés et pliés selon le plan de chaque chantier – la plus forte valeur à la tonne.',
'Shipping: train and ship pay more per tonne than the truck.':'Expédition\u00a0: le train et le navire paient plus la tonne que le camion.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Terrain de réserve\u00a0: l’ancienne installation y va quand une nouvelle est construite. Sous cocon, elle reste éteinte et coûte un peu d’entretien jusqu’à sa démolition.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'DRI à l’hydrogène\u00a0: des électrolyseurs font l’hydrogène, un stock le régularise, et le four à cuve réduit les boulettes de minerai de fer en éponge de fer (DRI). La cheminée rejette de la vapeur d’eau, pas du CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Four de fusion électrique\u00a0: un long four rectangulaire avec six électrodes en ligne. Le DRI fond en fonte verte, qui va au convertisseur LD en wagon-torpille\u00a0; le laitier sort à l’autre bout.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Ligne sans fin\u00a0: le brin file droit de la coulée continue au réchauffeur, aux cages et à la trempe, jusqu’aux bottes finies de rond à béton.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Technique de coulée\u00a0: alimentations et ordinateurs pour le chauffage du répartiteur, la détection du laitier, le brassage, le brin à grande vitesse et l’inspection. C’est ici qu’on gère la surchauffe et la qualité des billettes.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Coproduits\u00a0: les déchets d’hier deviennent des revenus – le laitier devient du ciment, la chaleur perdue du chauffage urbain, et le CO₂ est capté.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Cellules robotisées\u00a0: des robots plieurs et soudeurs font des cages d’armature avec le rond à béton de la ligne sans fin. Des chariots sans conducteur les emportent.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Électrolyse d’oxydes fondus\u00a0: le minerai dissous dans un bain d’oxydes fondus est séparé par le courant continu en acier liquide et en oxygène. Ni charbon, ni hydrogène – seulement de l’électricité.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Plasma d’hydrogène\u00a0: les fines de minerai sont soufflées dans un arc de plasma d’hydrogène. La réduction et la fusion se font dans la même cuve\u00a0; il en sort de l’acier liquide et de la vapeur d’eau.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Électrolyse à froid\u00a0: le minerai de fer est dissous dans un bain de soude à environ 110 °C, et le courant dépose du fer pur en plaques sur les cathodes. Les plaques sont fondues dans le four à induction.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Coulée de bande\u00a0: les plaques de fer de la salle des cuves sont fondues et coulées entre deux courroies d’acier refroidies en une bande mince, laminée puis bobinée – de l’acier liquide à la bobine en quelques minutes.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Le spatioport\u00a0: des navettes réutilisables décollent avec du matériel et reviennent avec l’acier spatial de la Lune et l’acier au nickel de l’astéroïde.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Opérations lunaires\u00a0: la base lunaire se pilote et s’améliore d’ici. L’hologramme montre la base en direct.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Opérations astéroïde\u00a0: la raffinerie d’astéroïde se pilote et s’améliore d’ici. L’hologramme montre l’astéroïde et les drones de découpe.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Le terminal maglev\u00a0: les produits sont chargés dans des capsules qui flottent sur des aimants dans un tube à basse pression.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Du vieil acier à refondre. Les fours électriques font de l’acier neuf presque uniquement avec de la ferraille.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Minerai de fer\u00a0: de l’oxyde de fer qu’il faut réduire avec du coke dans le haut fourneau pour en faire du fer.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Gueuses\u00a0: de la fonte liquide coulée en petites barres par la machine à gueuses. Elles sont vendues quand l’aciérie n’a pas besoin de la fonte.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Laitier\u00a0: de la chaux et des oxydes qui flottent sur l’acier. Il est versé dans le pot à laitier et vendu concassé comme granulat.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Les électrodes en graphite amènent le courant dans le four à arc et se consument lentement.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Lingotières\u00a0: d’épais moules en fonte où l’acier se solidifie.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Des lingotières chaudes tout juste démoulées. Elles doivent refroidir au stock avant de resservir.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Briques de canal\u00a0: des tubes réfractaires qui mènent l’acier de la mère de coulée, sous la plaque, jusque dans les lingotières.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Poudre exothermique\u00a0: une poudre isolante qui garde la tête du lingot liquide plus longtemps, pour que la cavité de retrait se forme dans la tête, qui est coupée.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Lingot\u00a0: de l’acier coulé dans une lingotière. Une fois la coulée continue construite, les lingots deviennent de petits lots d’acier spécial, vendus plus cher.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Billette\u00a0: une barre d’acier carrée de la coulée continue – la matière du laminoir.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Rond à béton\u00a0: des barres nervurées qui donnent au béton sa résistance à la traction.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Rond trempé\u00a0: une peau trempée et un cœur tenace – solide et soudable.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Fil machine\u00a0: du fil mince en grosses couronnes, pour le treillis, les clous et la tréfilerie.',
'Rebar mesh: welded grids for concrete floors and walls.':'Treillis soudé\u00a0: des grilles soudées pour les dalles et les murs en béton.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Rond façonné\u00a0: coupé et plié selon le plan, prêt à poser dans le coffrage.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Du rond à béton tout droit sorti de la ligne sans fin – trempé en ligne, coupé et mis en botte. Sans four de réchauffage, c’est moins de CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Des cages d’armature soudées qui vont droit au chantier – la plus forte valeur à la tonne.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Le convertisseur Bessemer (inventé en 1856) souffle de l’air à travers la fonte liquide. Le carbone et le silicium qui brûlent donnent toute la chaleur – sans combustible. Ici\u00a0: la fonte liquide et un peu de ferraille de refroidissement entrent, il souffle, puis bascule pour couler.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Le four Martin (Siemens-Martin, années 1860) est chauffé au gaz et à l’air préchauffés et peut fondre beaucoup de ferraille\u00a0; une coulée prend des heures. Ici\u00a0: ferraille et fonte liquide en caisses, et il lui faut de la chaux.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'Le convertisseur LD (1952) souffle de l’oxygène pur d’en haut par une lance. Environ 40 minutes par coulée, 75–85\u00a0% de fonte liquide et le reste en ferraille. Il lui faut de la chaux et de l’oxygène.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Le four à arc électrique fond la ferraille avec les arcs de trois électrodes en graphite – sans fonte liquide. Ici\u00a0: panier à ferraille, courant, chaux et oxygène.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'Le four à arc UHP (ultra haute puissance) a des panneaux refroidis à l’eau, un gros transformateur, des lances à oxygène et une injection de charbon pour un laitier moussant. Moins d’une heure de coulée à coulée.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Chargement par convoyeur\u00a0: la ferraille passe en continu par un tunnel de préchauffage et tombe droit dans un bain plat. Environ 45\u00a0% de l’acier reste dans le four (le pied de bain)\u00a0: la ferraille fond en s’enfonçant dans l’acier liquide. La voûte reste fermée, l’arc est noyé dans le laitier moussant, et le pied de bain garde une marche stable avec peu de flicker. Coulée par le fond (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'DRI à l’hydrogène (vers 2030)\u00a0: le même four à arc à convoyeur, qui reçoit maintenant aussi du DRI chaud fait à l’hydrogène. Plus de DRI donne un acier plus propre et moins de CO₂, mais demande plus de puissance et de chaux.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Fusion électrique (vers 2035)\u00a0: le DRI est fondu en fonte verte dans un four électrique, et l’ancien convertisseur LD est relancé pour la souffler en acier avec un peu de ferraille – comme au temps du LD, mais sans coke.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Électrolyse d’oxydes fondus (vers 2040)\u00a0: la salle des cellules fait de l’acier liquide avec du minerai et de l’électricité. Des chariots de transfert l’apportent ici, et un four de maintien à induction le rassemble en une coulée et le verse dans les poches.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Plasma d’hydrogène (vers 2045)\u00a0: le réacteur à plasma transforme les fines de minerai en acier liquide en une étape. Le four de maintien reçoit l’acier et le coule dans les poches.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Électrolyse à froid (vers 2050)\u00a0: les plaques de fer de la salle des cuves sont fondues dans le four à induction et coulées dans les poches. Ni arc, ni charbon – seulement de l’électricité et du fer pur.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Coulée de bande (vers 2060)\u00a0: le four à induction fond toujours des plaques pour les poches, mais une nouvelle ligne sous l’usine coule les plaques en une bande mince entre deux courroies d’acier refroidies et la lamine en bobine en quelques minutes.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Fret maglev (vers 2070)\u00a0: des capsules de fret à lévitation magnétique dans un tube à basse pression portent tout l’export – à meilleur prix que le navire.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Base lunaire (vers 2085)\u00a0: sur la Lune, le régolithe est fondu et séparé par l’électricité en fer et en oxygène. Le fer devient de l’acier spatial, descendu par des atterrisseurs cargo.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Raffinerie d’astéroïde (vers 2100)\u00a0: un astéroïde de fer et de nickel est découpé au laser, le métal est trié par des aimants et fondu par induction – le tout à l’énergie solaire.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'Le haut fourneau\u00a0: minerai, coke et castine entrent par le haut, le vent chaud est soufflé par le bas. Le coke brûle et réduit le minerai en fonte liquide à environ 4\u00a0% de carbone.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Bas fourneau électrique\u00a0: trois électrodes Söderberg donnent la chaleur et le coke n’est que le réducteur. Pas de cowpers – plus de puissance (MVA) donne plus de fonte.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Caisse à ferraille\u00a0: la ferraille du convertisseur. Le Bessemer ne prend qu’un peu de ferraille de refroidissement\u00a0; le LD en prend environ un cinquième.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Caisses de chargement\u00a0: la ferraille est mise en caisses que la machine de chargement vide par les portes du four.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Panier à ferraille\u00a0: le pont lève le panier au-dessus du four, la voûte s’écarte et la ferraille tombe dedans.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Une goulotte vers la section de chargement\u00a0: la ferraille apportée ici arrive sur le convoyeur de chargement. Le pont de chargement fait ce travail tout seul.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'Le chargement est au repos\u00a0: l’acier arrive liquide de la nouvelle installation, aucune ferraille n’est chargée ici.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'Le chargement est au repos\u00a0: le four à induction reçoit ses plaques de fer par wagon, aucune ferraille n’est chargée ici.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Reste ici quand le four est prêt, et l’acier coule dans la poche.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Le skip hisse le minerai par la rampe jusqu’en haut du haut fourneau. Dépose le minerai ici.',
'Sale at the ore train':'Vente au train à minerai',
'Pig iron is sold here.':'Les gueuses se vendent ici.',
'Electrode rack':'Râtelier à électrodes',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Le four à arc consomme des électrodes. Si le râtelier est vide, l’arc est faible et le four fond moins vite.',
'Bottom plate':'Plaque de base',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Pose ici les lingotières, les briques de canal et la poudre exothermique. L’acier est coulé en source et monte dans les lingotières.',
'Mould store':'Stock de lingotières',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Les lingotières froides partent d’ici vers la plaque de base. Les chaudes reviennent refroidir ici.',
'Slag yard':'Parc à laitier',
'Empty the slag pot here. The slag is sold as aggregate.':'Vide le pot à laitier ici. Le laitier est vendu comme granulat.',
'Buys every product at the sales-contract price.':'Achète tous les produits au prix du contrat de vente.',
'Truck 2':'Camion 2',
'The ship at the quay pays the best price, for export.':'Le navire à quai paie le meilleur prix, à l’export.',
'Feed: billets':'Entrée\u00a0: billettes',
'Drop billets here and they go into the reheating furnace.':'Dépose des billettes ici et elles entrent dans le four de réchauffage.',
'Feed: coils':'Entrée\u00a0: couronnes',
'Drop wire-rod coils here and they are welded into mesh.':'Dépose des couronnes de fil machine ici et elles sont soudées en treillis.',
'Feed: bars':'Entrée\u00a0: barres',
'Drop rebar here and it is cut and bent.':'Dépose des ronds à béton ici et ils sont coupés et pliés.',
'Scrap pile':'Tas de ferraille',
'Refilled by scrap deliveries. Pick up scrap here.':'Rempli par les livraisons de ferraille. Prends la ferraille ici.',
'The ore train tips ore here. Take ore to the skip.':'Le train verse le minerai ici. Porte-le au skip.',
'Electrode store':'Stock d’électrodes',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Des électrodes en graphite neuves. Porte-les au râtelier à électrodes près du four.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Des briques de canal toutes prêtes. Porte-les à la plaque de base.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Des sacs de poudre exothermique. Porte-les à la plaque de base.',
'Hot moulds':'Lingotières chaudes',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Des lingotières tout juste démoulées. Porte-les au stock de lingotières pour qu’elles refroidissent.',
'Slag pot':'Pot à laitier',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Se remplit de laitier pendant que le four fond. Un pot plein arrête le four\u00a0!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Interrupteur\u00a0: la fonte liquide va à l’aciérie, ou elle est coulée en gueuses à vendre. Va dessus pour changer.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Interrupteur\u00a0: Auto, Lingots seulement ou Billettes seulement (coulée continue). Va dessus pour changer.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Programme du laminoir\u00a0: rond à béton, fil machine ou les deux. Va dessus pour changer.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Interrupteur\u00a0: la part de DRI dans la charge – 30, 50 ou 70\u00a0%. Plus de DRI donne un acier plus propre et moins de CO₂, mais demande plus de puissance et de chaux. Va dessus pour changer.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Interrupteur\u00a0: boulettes DR (propres) ou boulettes de haut fourneau, moins chères. Le four de fusion supporte plus de gangue que le four à arc\u00a0: les boulettes de haut fourneau donnent plus de boulettes par contrat, mais plus de laitier et de courant. Va dessus pour changer.',
'Transport car':'Chariot de transport',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Un chariot sans conducteur porte les produits finis de la pile à l’acheteur ou au poste suivant. L’argent arrive aussitôt.',
'Furnace desk':'Pupitre du four',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Le four se pilote d’ici. Touche le pupitre (ou Piloter) pour prendre la main\u00a0: +10\u00a0% de puissance, et il coule dès que l’acier est prêt. Éloigne-toi et l’automatisme reprend la main.',
'Caster desk':'Pupitre de coulée continue',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'La coulée continue se pilote d’ici. Prends la main\u00a0: +15\u00a0% de vitesse de coulée tant que tu es assis ici.',
'Ladle-crane desk':'Pupitre du pont à poches',
'The ladle crane is watched from here. It runs by itself.':'Le pont à poches se surveille d’ici. Il travaille tout seul.',
'Crane pulpit':'Cabine des ponts',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Les pontiers travaillent ici et dans la cabine du pont. Le pont à ferraille travaille tout seul.',
'The magnet crane is watched from here. It runs by itself.':'Le pont à aimant se surveille d’ici. Il travaille tout seul.',
'Operator desk':'Pupitre des opérateurs',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Les opérateurs pilotent le poste d’ici. Personne ne porte – ponts, convoyeurs et chariots de transport déplacent tout.',
'Control room':'Salle de contrôle',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Le four, le pont à poches et la coulée continue se pilotent d’ici. Les opérateurs sont aux pupitres\u00a0; tu peux aussi prendre la main toi-même.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'Sous cocon\u00a0: froid, sans fumée ni lumière. L’entretien coûte un peu chaque minute. Démolis pour libérer le terrain et récupérer de la ferraille.',
'It can be restarted when a later furnace needs it.':'Peut être relancé quand un four à venir en a besoin.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Paie pour démonter l’ancienne installation\u00a0: le terrain est libéré, l’entretien s’arrête et un peu de ferraille retourne au parc à ferraille.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Une installation sous cocon peut être relancée quand un four à venir en a besoin. Le convertisseur LD et ses wagons-torpilles reviennent avec le four de fusion électrique.',
'Torpedo car':'Wagon-torpille',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Un wagon isolé qui porte la fonte liquide à environ 1450 °C du haut fourneau à l’aciérie.',
'Ladle':'Poche',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Une cuve en acier garnie de réfractaire. Elle reçoit l’acier du four, et le pont la porte au four-poche et à la coulée.',
'Ladle car':'Chariot à poche',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Le chariot roule la poche sur rails du four jusqu’au four-poche, où l’acier est traité sans quitter le chariot. Le pont à poches porte la poche traitée à la coulée et pose la vide sur le support à poches, où le chariot la reprend pour la ramener sous le four.',
'Hot-metal ladle':'Poche à fonte',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Le wagon-torpille verse sa fonte dans cette poche, qui la charge ensuite dans le four.',
'Pig casting machine':'Machine à gueuses',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Une chaîne de petits moules. La fonte liquide qui ne va pas à l’aciérie est coulée en gueuses ici.',
'Ore train':'Train à minerai',
'The ore train tips iron ore into the ore yard.':'Le train verse le minerai de fer au parc à minerai.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Les aides libres attendent ici pendant qu’un pont ou un convoyeur fait leur travail, et se remettent à porter si besoin.',
'Tapper’s desk':'Pupitre du fondeur',
'The tapper sits here and taps the furnace for you when it is ready.':'Le fondeur travaille ici et coule pour toi quand le four est prêt.',
'Stand on the pad to pay; the money goes in bit by bit.':'Reste sur la case pour payer\u00a0; l’argent est versé petit à petit.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Commence une nouvelle aciérie depuis zéro et gagne de l’expertise, qui augmente tous les revenus pour toujours.',
'Plot':'Terrain',
'{0} will be built here.':'À construire ici\u00a0: {0}.',
'Helper':'Aide',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Un wagon isolé qui porte la fonte verte du four de fusion électrique au convertisseur LD.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'Le convertisseur LD a été démoli. Le four de fusion électrique en a besoin – un nouveau est construit ici, dans l’aciérie.',
'Transfer car':'Chariot de transfert',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Un chariot automoteur avec une poche isolée. Il prend l’acier liquide à l’installation et le verse dans le four de maintien de l’aciérie.',
'Plate wagon':'Wagon à plaques',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Un wagon plat avec des piles de plaques de fer de la salle des cuves. À l’aciérie, les plaques sont versées dans la trémie du four à induction.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Le réacteur à plasma a besoin d’hydrogène\u00a0: les électrolyseurs et le stock de H₂ de l’ancienne usine DRI sont relancés. Le four à cuve reste froid.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'L’usine DRI a été démolie. Le réacteur à plasma a besoin d’hydrogène – les électrolyseurs et le stock sont reconstruits ici.',
'Cell desk':'Pupitre des cellules',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'La salle des cellules se pilote d’ici. Touche le pupitre pour prendre la main\u00a0: +10\u00a0% de courant dans les cellules. Quitte le pupitre et l’automatisme reprend la main.',
'Plasma desk':'Pupitre du plasma',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Le réacteur à plasma se pilote d’ici. Touche le pupitre pour prendre la main\u00a0: +10\u00a0% de puissance. Quitte le pupitre et l’automatisme reprend la main.',
'Tank desk':'Pupitre des cuves',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'La salle des cuves se pilote d’ici. Touche le pupitre pour prendre la main\u00a0: +10\u00a0% de courant dans les cuves. Quitte le pupitre et l’automatisme reprend la main.',
'Ladle turret':'Tourelle à poches',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Une tourelle pivotante à deux bras. Le pont pose la poche pleine sur le bras libre à l’arrière. Quand la poche au-dessus du répartiteur est vide, la tourelle tourne de 180° et la suivante coule sans arrêt. La vide est retirée à l’arrière.',
'Ladle shroud':'Tube de protection',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Un tube en céramique du tiroir de la poche jusque dans le répartiteur. Il protège l’acier de l’air, pour qu’il ne prenne ni oxygène ni azote.',
'Tundish':'Répartiteur',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Un bac garni de réfractaire avec un couvercle, sur un chariot. Il répartit l’acier également entre tous les brins et garde un niveau stable pour que le laitier et les inclusions remontent. Il fait durer la coulée pendant que la tourelle change de poche.',
'Moulds':'Lingotières',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Des tubes en cuivre refroidis à l’eau, un par brin. L’acier fige en une peau contre le cuivre, et la lingotière oscille de haut en bas pour que la peau ne colle pas.',
'Spray chamber':'Chambre d’arrosage',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Des buses arrosent le brin sous la lingotière jusqu’à ce qu’il soit solide à cœur. De la vapeur monte de la chambre.',
'Withdrawal and straightening':'Extraction et redressage',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Des paires de rouleaux motorisés tirent le brin hors de la lingotière à la vitesse de coulée et le redressent de l’arc en barre droite. La vitesse suit l’arrivée d’acier\u00a0: quand la poche suivante tarde, les brins ralentissent (certains s’arrêtent si besoin) pour que le répartiteur ne se vide jamais pendant le changement de poche.',
'Cutting':'Coupe',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'Le brin est coupé en billettes sans s’arrêter. Une cisaille hydraulique le tranche\u00a0; un chalumeau de coupe avance avec le brin et le traverse en perdant moins d’acier.',
'Cooling bed':'Refroidissoir',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Des poutres à crans font avancer les billettes pas à pas pendant qu’elles refroidissent du rouge au gris. D’ici, elles vont au réchauffage ou à la vente.',
'Charging section':'Section de chargement',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'La partie ouverte du convoyeur de chargement, le long du parc à ferraille. Le pont à aimant étale la ferraille sur toute sa longueur, et la couche avance lentement vers le tunnel.',
'Oscillating conveyor':'Convoyeur oscillant',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Pas un tapis sur rouleaux, mais une longue auge en acier secouée par un moteur\u00a0: lentement en avant, vite en arrière. La ferraille glisse un peu plus loin à chaque coup. La vitesse suit la fusion du four.',
'Dynamic seal':'Joint dynamique',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'À l’entrée du tunnel, un ventilateur et de lourds rideaux de chaînes bloquent l’air parasite, pour que les fumées ne soient pas diluées par de l’air froid.',
'Preheating tunnel':'Tunnel de préchauffage',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Les fumées du four (environ 1200 °C) remontent le tunnel à contre-courant de la ferraille. Elle chauffe – jusqu’au rouge sombre côté four – et demande moins d’électricité pour fondre. Un convoyeur plus rapide, c’est moins de temps dans le tunnel.',
'Post-combustion':'Postcombustion',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Six injecteurs soufflent de l’air dans le tunnel. Le CO des fumées brûle en CO₂ et chauffe encore la ferraille. L’air est réglé selon l’oxygène du gaz qui quitte le tunnel.',
'Off-gas duct':'Conduit de fumées',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Les fumées sortent du côté chargement du tunnel – pas par la voûte du four – et montent par un conduit refroidi à l’eau jusqu’à une chambre où tombent les étincelles et la grosse poussière.',
'Bag filter and stack':'Filtre à manches et cheminée',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Le gaz est nettoyé dans un filtre à manches\u00a0: la poussière reste sur des sacs en tissu, nettoyés par des coups d’air comprimé. Un ventilateur aspire le gaz à travers toute l’installation jusqu’à la cheminée.',
'Connecting car':'Chariot de liaison',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'La dernière partie du convoyeur, télescopique, sur son propre chariot. Elle entre par une ouverture dans la cuve du four, et la ferraille tombe droit dans le bain liquide. Son bout est la pièce la plus sollicitée.',
'Slag door':'Porte à laitier',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'Le laitier moussant déborde sans arrêt du seuil de la porte à laitier et tombe dans la fosse à laitier. L’oxygène et le carbone le font mousser, pour que l’arc reste couvert.',
'Slag pit':'Fosse à laitier',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Le laitier coule ici et se solidifie. Une chargeuse vide la fosse, et le laitier est vendu comme granulat. Une fosse pleine arrête le four\u00a0!',
'Temperature robot':'Robot de température',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Le robot prend une sonde à manchon de carton dans le magasin, plonge la lance dans le bain par la porte à laitier pendant quelques secondes, lit la température et jette la sonde brûlée dans un bac.',
'Charging crane':'Pont de chargement',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Un pont roulant avec un gros aimant de levage. Il prend la ferraille du parc et l’étale sur la section de chargement – personne n’a besoin d’en porter.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Un pont roulant à aimant qui va chercher la ferraille tout seul.',
'A grab crane that moves ore to the skip by itself.':'Un pont à benne preneuse qui porte le minerai au skip tout seul.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'Le pont à poches porte les poches pleines du four au four-poche et à la coulée, et ramène les vides.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Un pont à aimant qui porte les billettes du refroidissoir au four de réchauffage.',
'Electrolyser hall':'Halle des électrolyseurs',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Des rangées d’électrolyseurs séparent l’eau en hydrogène et en oxygène avec de l’électricité. L’hydrogène va au stock.',
'Hydrogen store':'Stock d’hydrogène',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Des réservoirs d’hydrogène sous pression. Le stock prend le surplus quand le four à cuve consomme moins et en rend quand il consomme plus.',
'Rock cavern':'Caverne',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Une caverne revêtue sous terre\u00a0: un stock d’hydrogène bien plus gros que les réservoirs, avec plus de débit vers le four à cuve.',
'Shaft furnace (DRI)':'Four à cuve (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Les boulettes entrent par le haut et descendent. L’hydrogène chaud est soufflé en bas et prend l’oxygène du minerai. Il en sort de l’éponge de fer (DRI) – et de la vapeur d’eau au lieu de CO₂.',
'Steam stack':'Cheminée à vapeur',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Le gaz de tête est lavé et refroidi\u00a0; l’eau se condense, et c’est de la vapeur d’eau qui sort de la cheminée. L’hydrogène non utilisé retourne au four.',
'Hot DRI bin':'Trémie de DRI chaud',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Une trémie pour le DRI chaud tout juste sorti du four à cuve. D’ici, il va au four à arc ou au four de fusion électrique.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Les boulettes de minerai de fer arrivent en train et sont versées ici. Un convoyeur les monte en haut du four à cuve.',
'DRI gallery':'Galerie DRI',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Un convoyeur en galerie fermée et isolée porte le DRI chaud du four à cuve au convoyeur de chargement. Le DRI y est posé sous la ferraille, jusqu’à la part que tu as choisie.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Un long four rectangulaire avec six électrodes Söderberg en ligne. Le DRI tombe des trémies du dessus et fond dans le laitier\u00a0; la fonte liquide est coulée côté est.',
'DRI bins':'Trémies de DRI',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Trois trémies au-dessus du four répartissent le DRI sur toute sa longueur.',
'Slag tapping':'Coulée du laitier',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'Le laitier s’écoule en continu côté ouest. Il est granulé et vendu à la cimenterie.',
'Hot-metal tapping':'Coulée de la fonte',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'La fonte verte est coulée dans le wagon-torpille. Les wagons-torpilles la portent au convertisseur LD.',
'Grinding robot':'Robot meuleur',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Le robot meule les fissures et les taches de laitier des billettes que l’arche d’inspection a marquées d’un anneau rouge. Un peu d’acier est perdu, mais la billette se vend au plein prix.',
'Tundish superheat':'Surchauffe du répartiteur',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'De combien de degrés l’acier du répartiteur dépasse sa température de solidification. La fenêtre est de 20–40 °C\u00a0: plus froid, les busettes se bouchent\u00a0; plus chaud, le brin doit couler moins vite. Le répartiteur chauffé la garde stable.',
'Loop':'Boucle',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'Le brin se cambre quand il arrive plus vite que les cages ne le prennent. La boucle retient aussi le brin pendant le changement de cylindres.',
'Induction heater':'Réchauffeur à induction',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Des bobines de cuivre chauffent le brin également à la température de laminage, à l’électricité – au lieu d’un four de réchauffage au gaz.',
'Roll stands':'Cages de laminage',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Huit cages, tour à tour horizontales et verticales, chacune avec son moteur. La barre s’amincit à chaque passe.',
'Inline quench':'Trempe en ligne',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Un fort refroidissement à l’eau donne une peau dure et un cœur tenace – du rond à béton solide sans alliages coûteux.',
'Laser and shear':'Laser et cisaille',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Un laser mesure la section, et une cisaille volante coupe la barre à longueur en pleine course.',
'Bundler':'Botteleuse',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Les barres sont rassemblées et liées en bottes. Avec le passeport produit, chaque botte reçoit un QR code.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Des transformateurs et un redresseur changent le courant alternatif en un fort courant continu pour les cellules. Des barres conductrices le portent sur toute la salle.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Des cellules en rang\u00a0: dans chacune, le minerai est dissous dans un bain d’oxydes à environ 1600 °C. Le courant continu sépare l’acier liquide au fond et l’oxygène à l’anode.',
'Tapping launder':'Rigole de coulée',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Les cellules se vident par le fond dans une rigole chauffée qui mène l’acier au chariot de transfert.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Un portique parcourt la salle et change les anodes usées automatiquement. La cellule s’arrête pendant le changement de son anode.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'L’oxygène des anodes est recueilli, comprimé et vendu par gazoduc – un coproduit qui rapporte.',
'Ore-fines silo':'Silo à fines de minerai',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Du minerai de fer finement broyé. Il est soufflé à l’air comprimé dans le réacteur.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Les fines de minerai tombent à travers un arc de plasma d’hydrogène, entre l’électrode creuse et les torches. L’hydrogène prend l’oxygène\u00a0; l’acier liquide se dépose au fond.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'Le gaz qui sort est de la vapeur d’eau. Le condenseur en refait de l’eau, qui retourne aux électrolyseurs par un tuyau – un cycle.',
'H₂ and water':'H₂ et eau',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'L’hydrogène du stock de l’ancienne usine DRI descend au réacteur\u00a0; l’eau du condenseur remonte aux électrolyseurs.',
'Dissolution tank':'Cuve de dissolution',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'Du minerai de fer finement broyé est dissous dans un bain de soude chaud et fort. La solution riche est pompée vers les cuves d’électrolyse.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Des rangées de cuves d’électrolyse. Le courant dépose du fer pur en plaques sur les cathodes – un peu comme dans une usine à zinc.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Un robot sur portique sort les plaques de fer finies des cuves et les pose sur l’empileur.',
'Plate stacker':'Empileur de plaques',
'The iron plates are stacked here until the plate wagons take them.':'Les plaques de fer s’empilent ici jusqu’à ce que les wagons à plaques les prennent.',
'Transfer line':'Ligne de transfert',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Deux voies\u00a0: pleins à l’aller sur l’une, vides au retour sur l’autre. La ligne longe les installations, puis suit les anciennes voies des wagons-torpilles jusqu’à l’aciérie.',
'Furnace inlet':'Entrée du four',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Le chariot de transfert verse l’acier dans une rigole vers le four de maintien (ou les plaques sur un convoyeur vers le four à induction).',
'Plate magazine':'Magasin à plaques',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Un robot met les plaques de fer de la salle des cuves dans le répartiteur à induction.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Les plaques sont fondues par induction et gardées chaudes avant la coulée – sans flamme ni arc.',
'Belt caster':'Machine à courroies',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'L’acier fige entre deux courroies d’acier refroidies à l’eau qui avancent avec lui. La machine est bien plus petite qu’une coulée continue et coule beaucoup plus vite.',
'In-line stands':'Cages en ligne',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'La bande entre droit dans les cages encore chaude – sans four de réchauffage ni coupe.',
'Laminar cooling':'Refroidissement laminaire',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Des rideaux d’eau refroidissent la bande de façon contrôlée, pour que l’acier ait la bonne structure avant le bobinage.',
'Down-coilers':'Bobineuses',
'The strip is wound into 25 t coils that go straight to export.':'La bande est enroulée en bobines de 25 t qui partent droit à l’export.',
'Coil track':'Voie des bobines',
'Driverless cars take the coils along the edge of the works to the harbour.':'Des chariots sans conducteur portent les bobines le long de l’usine jusqu’au port.',
'Maglev tube':'Tube maglev',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Les capsules flottent sur des aimants dans un tube à basse pression. Les bobines et le fret spatial y voyagent jusqu’au terminal.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Tout ce que l’usine vend est chargé dans des capsules et part par le tube au-dessus de la mer.',
'Launch pad':'Pas de tir',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Des navettes réutilisables décollent avec du matériel et reviennent avec du fret de l’espace.',
'Hologram: the Moon base':'Hologramme\u00a0: la base lunaire',
'The base shown live: the reactors that run light up.':'La base en direct\u00a0: les réacteurs en marche s’allument.',
'Hologram: the asteroid':'Hologramme\u00a0: l’astéroïde',
'The asteroid and the cutter drones shown live.':'L’astéroïde et les drones de découpe en direct.',
'Earth':'La Terre',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'La Terre se lève sur l’horizon lunaire. Le matériel vient d’ici, et l’acier y va.',
'The Moon':'La Lune',
'The Moon base will stand here. Build it from the lunar operations room.':'La base lunaire sera ici. Construis-la depuis la salle des opérations lunaires.',
'The Moon base':'La base lunaire',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Des excavateurs apportent le régolithe, les dômes de verre le fondent et le séparent à l’électricité\u00a0: fer et silicium à la cathode, oxygène à l’anode. Des panneaux solaires donnent l’énergie.',
'The iron-nickel asteroid':'L’astéroïde de fer et de nickel',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Un astéroïde de métal presque pur. Des drones le découpent au laser.',
'The asteroid refinery':'La raffinerie d’astéroïde',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'L’anneau magnétique sépare le métal de la roche, le module à induction le fond. Des ailes solaires – et à la fin un champ de miroirs – donnent l’énergie.',
'Space':'L’espace',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Navettes, atterrisseurs et remorqueurs circulent entre le spatioport, la Lune et l’astéroïde.',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Personne n’est jamais venu ici.',
'Everything on the planets works 10 % faster':'Tout va 10\u00a0% plus vite sur les planètes',
'Planets +10 %':'Planètes +10\u00a0%',
'A quarter of the order is loaded · +10 {0} in the hold':'Un quart de la commande est chargé · +10 en soute\u00a0: {0}',
'Half of the order is loaded · +10 {0} in the hold':'La moitié de la commande est chargée · +10 en soute\u00a0: {0}',
'Three quarters of the order is loaded · +10 {0} in the hold':'Les trois quarts de la commande sont chargés · +10 en soute\u00a0: {0}',
'{0} are mounted on the ship!':'Monté sur le vaisseau\u00a0: {0}\u00a0!',
'The shipyard is open!':'Le chantier spatial est ouvert\u00a0!',
'Mars can build a ship as big as a city':'Mars peut construire un vaisseau grand comme une ville',
'{0} is finished!':'Terminé\u00a0: {0}\u00a0!',
'The ship has reached the new home!':'Le vaisseau a atteint le nouveau foyer\u00a0!',
'Go to the ship and look':'Va voir le vaisseau',
'The ship has arrived at {0}':'Le vaisseau est arrivé\u00a0: {0}',
'Launch the city ship?':'Lancer le vaisseau-ville\u00a0?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'Habitants à bord\u00a0: {0}. Le vaisseau quitte Mars et ne reviendra pas.<br><b>Mars et la Terre continuent de travailler.</b> Tu peux voyager entre tous les lieux comme avant.',
'Launch!':'Lancer\u00a0!',
'+{0} {1} from the planet is in the hold':'+{0} en soute, venus de la planète\u00a0: {1}',
'Star metal':'Métal stellaire',
'room for {0} people':'place pour {0} habitants',
'{0} h at {1} % while away':'{0} h à {1}\u00a0% en ton absence',
'+{0} % forms':'+{0}\u00a0% de pièces',
'flights {0} % shorter':'vols {0}\u00a0% plus courts',
'the ore robot comes along':'le robot à minerai t’accompagne',
'the ingot robot comes along':'le robot à lingots t’accompagne',
'the loading robot comes along':'le robot de chargement t’accompagne',
'machines start at level {0}':'les machines démarrent au niveau {0}',
'Welcome to {0}!':'Bienvenue\u00a0! Planète\u00a0: {0}',
'The steelworks':'L’aciérie',
'Order finished':'Commande terminée',
'Order {0} %':'Commande {0}\u00a0%',
'You are here':'Tu es ici',
'On the way to {0}':'En route vers {0}',
'At {0}':'Ici\u00a0: {0}',
'Ready to leave':'Prêt à partir',
'{0} of 12 sections':'{0} {0|section|sections} sur 12',
'The city ship':'Le vaisseau-ville',
'{0} is ready!':'{0}\u00a0: c’est prêt\u00a0!',
'{0} comes up from the ground':'{0}\u00a0: ça sort du sol',
'Carry the ore to the furnace':'Porte le minerai au four',
'Carry the glowing ingots to the press':'Porte les lingots brûlants à la presse',
'Load the {0} on the shuttle':'À charger dans la navette\u00a0: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}\u00a0: un convoyeur. Tout circule tout seul maintenant\u00a0!',
'{0}: faster robots':'{0}\u00a0: des robots plus rapides',
'{0}: a robot carries now':'{0}\u00a0: un robot porte maintenant',
'A rich vein shines in the ground! Go and mark it':'Un filon riche brille dans le sol\u00a0! Va le marquer',
'A piece of a comet has landed! Fetch it':'Un morceau de comète est tombé\u00a0! Va le chercher',
'A trader has landed next to the shuttle':'Un marchand s’est posé à côté de la navette',
'Rich ore! Everything here works 2× for 2 minutes':'Minerai riche\u00a0! Tout travaille 2× ici pendant 2 minutes',
'Metal from a comet: +5 {0}':'Métal d’une comète\u00a0: +5 {0}',
'Everything here works 2× for 5 minutes':'Tout travaille 2× ici pendant 5 minutes',
'+10 {0} in the hold':'+10 en soute\u00a0: {0}',
'{0} +2 levels':'{0} +2 niveaux',
'A visiting trader':'Un marchand de passage',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Ils sont ici depuis longtemps et sont contents de te voir. Choisis un cadeau\u00a0:',
'Extra crew':'Équipe en renfort',
'2× for 5 min':'2× pendant 5 min',
'A crate of metal':'Une caisse de métal',
'+10 in the hold':'+10 en soute',
'Machine parts':'Pièces de machine',
'+2 levels':'+2 niveaux',
'Goal: build the <b>city ship</b>':'Objectif\u00a0: construire le <b>vaisseau-ville</b>',
'Goal: <b>launch the city ship</b>':'Objectif\u00a0: <b>lancer le vaisseau-ville</b>',
'Everybody is aboard. Go up to the ship':'Tout le monde est à bord. Monte au vaisseau',
'People are moving aboard':'Les habitants embarquent',
'{0} is printed · {1} left':'En impression\u00a0: {0} · encore {1}',
'Print the next section: {0}':'Imprime la section suivante\u00a0: {0}',
'Saving for {0} · {1} steel':'Économies pour\u00a0: {0} · {1} acier',
'{0} needs {1} rare metal':'{0}\u00a0: il faut {1} {1|métal rare|métaux rares}',
'Goal: <b>fly on</b>':'Objectif\u00a0: <b>repartir</b>',
'Order: <b>{0} {1}</b>':'Commande\u00a0: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'À construire\u00a0: <b>{0}</b>',
'Empty the backpack first':'Vide d’abord le sac à dos',
'Carry crates here · {0} to go':'Porte des caisses ici · encore {0}',
'Fetch crates at the shuttle':'Prends des caisses à la navette',
'Bring the glowing ingots to the press':'Porte les lingots brûlants à la presse',
'Load the shuttle':'Charge la navette',
'The order is finished. Go up to the ship':'La commande est terminée. Monte au vaisseau',
'A rich vein: 2× for 2 minutes':'Un filon riche\u00a0: 2× pendant 2 minutes',
'Fetch the metal from the comet':'Va chercher le métal de la comète',
'Meet the trader':'Va voir le marchand',
'{0}: a robot that carries':'{0}\u00a0: un robot qui porte',
'{0}: a belt':'{0}\u00a0: un convoyeur',
'Fetch glowing ingots':'Prends des lingots brûlants',
'Fetch ore':'Va chercher du minerai',
'Saving for {0} · {1} {2}':'Économies pour\u00a0: {0} · {1} {2}',
'The robots do the rest, also while you are away':'Les robots font le reste, même en ton absence',
'Year {0}':'An {0}',
'finished':'terminé',
'{0} {1}/min':'{0} {1}/min',
'Crates':'Caisses',
'Everything for the first station. The shuttle brought them.':'Tout pour le premier poste. La navette les a apportées.',
'Dug out of the ground. Two loads become one ingot.':'Extrait du sol. Deux charges donnent un lingot.',
'Tip the ore in here.':'Verse le minerai ici.',
'Glowing ingots':'Lingots brûlants',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0}, tout juste sorti du four. La presse le veut encore brûlant.',
'Into the press':'Vers la presse',
'Put the glowing ingots here.':'Pose les lingots brûlants ici.',
'Shaped by the press. The ship needs them.':'Mis en forme par la presse. Le vaisseau en a besoin.',
'Loading ramp':'Rampe de chargement',
'Every form counts for the order, and gives you one {0} to build with here.':'Chaque pièce compte pour la commande et te donne une unité pour construire ici\u00a0: {0}.',
'The shuttle':'La navette',
'It flies between the planet and the ship all day.':'Elle vole entre la planète et le vaisseau toute la journée.',
'Up to the ship':'Monter au vaisseau',
'Stand still on the ring to fly up. The planet keeps working.':'Reste immobile sur l’anneau pour monter. La planète continue de travailler.',
'The digger':'L’excavateur',
'Digs {0}.':'Extrait\u00a0: {0}.',
'The furnace':'Le four',
'Melts {0} into glowing {1}.':'Fond le minerai en lingots brûlants\u00a0: {0} → {1}.',
'The press':'La presse',
'Shapes glowing ingots into {0}.':'Met en forme les lingots brûlants\u00a0: {0}.',
'A rich vein':'Un filon riche',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Va le marquer. Tout travaille alors 2× sur la planète pendant 2 minutes.',
'A piece of a comet':'Un morceau de comète',
'Full of metal. Fetch it when you like.':'Plein de métal. Va le chercher quand tu veux.',
'Stand on the ring and choose a gift.':'Reste sur l’anneau et choisis un cadeau.',
'Shipyard':'Chantier spatial',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Ici, Mars construit un vaisseau grand comme une ville. De grands robots l’impriment section par section, même quand le jeu est fermé. Une section de plus peut attendre son tour.',
'Next: {0}.':'Ensuite\u00a0: {0}.',
'The ship has left':'Le vaisseau est parti',
'next: {0} steel and {1} rare metal':'ensuite\u00a0: {0} acier et {1} {1|métal rare|métaux rares}',
'Carry crates to the ring.':'Porte des caisses à l’anneau.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'D’abord un robot, puis des robots plus rapides, puis un convoyeur qui transporte tout tout seul.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Chaque niveau\u00a0: {0}. Tous les 10 niveaux, ça double. Reste sur la case pour continuer d’acheter.',
'{0} of 3':'{0} sur 3',
'next: {0} {1}':'ensuite\u00a0: {0} {1}',
'Up to {0}':'Jusqu’à {0}',
'On the way to {0}!':'En route vers {0}\u00a0!',
'Now you can improve the ship itself':'Tu peux maintenant améliorer le vaisseau lui-même',
'Years':'Années',
'1880 to {0}':'1880 à {0}',
'Heats on Earth':'Coulées sur Terre',
'Steel cast on Earth':'Acier coulé sur Terre',
'Steel made on Mars':'Acier produit sur Mars',
'People on Mars':'Habitants sur Mars',
'People aboard':'Habitants à bord',
'Planets':'Planètes',
'Forms made on the way':'Pièces faites en route',
'{0} h':'=',
'Home':'Foyer',
'Our journey':'Notre voyage',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Tout a commencé en 1880 avec un four et une brouette de minerai. Maintenant, les lumières s’allument le long d’un rivage que personne n’avait jamais vu.',
'Thank you for building all of it.':'Merci d’avoir construit tout cela.',
'The ship can stay here, or fly on to new planets.':'Le vaisseau peut rester ici, ou repartir vers de nouvelles planètes.',
'A comet! +{0} steel and 4 rare metal':'Une comète\u00a0! +{0} acier et 4 métaux rares',
'A comet! +4 {0} in the hold':'Une comète\u00a0! +4 en soute\u00a0: {0}',
'Tap to go on':'Touche pour continuer',
'{0}<br>Mars steel':'{0}<br>acier de Mars',
'{0} {1}<br>you have {2}':'{0} {1}<br>tu as {2}',
'Section {0} of 12: <b>{1}</b>':'Section {0} sur 12\u00a0: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} {0|section terminée|sections terminées} sur 12',
'In line: <b>{0}</b>':'En attente\u00a0: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Ensuite\u00a0: <b>{0}</b> · {1} acier et {2} {2|métal rare|métaux rares}, à payer au chantier spatial sur Mars',
'The ship is finished!':'Le vaisseau est terminé\u00a0!',
'{0} people have moved aboard of {1}':'Habitants à bord\u00a0: {0} sur {1}',
'{0} people have moved aboard':'Habitants à bord\u00a0: {0}',
'Launch the ship':'Lancer le vaisseau',
'To the shipyard':'Au chantier spatial',
'Tap a part of the ship to see what it is.':'Touche une partie du vaisseau pour savoir ce que c’est.',
'Arrives in {0}':'Arrive dans {0}',
'Blue seas, green land, and the first lights along the shore.':'Des mers bleues, une terre verte et les premières lumières le long du rivage.',
'Fly on to {0}':'Repartir vers {0}',
'In orbit: {0}':'En orbite\u00a0: {0}',
'<b>{0}</b> are mounted: {1}':'Monté\u00a0: <b>{0}</b> · {1}',
'Down to {0}':'Descendre\u00a0: {0}',
'Order: {0} of {1} {2}':'Commande\u00a0: {0} sur {1} {2}',
'Land on {0}':'Atterrir\u00a0: {0}',
'In the hold: {0}':'En soute\u00a0: {0}',
'In the hold: nothing yet. Planets fill it':'En soute\u00a0: rien encore. Les planètes la remplissent',
'Close the ship view':'Fermer la vue du vaisseau',
'Next: a robot':'Ensuite\u00a0: un robot',
'Next: faster':'Ensuite\u00a0: plus rapide',
'Next: a belt':'Ensuite\u00a0: un convoyeur',
'{0} is next in line':'Prochaine en attente\u00a0: {0}',
'The yard prints: {0}':'Le chantier imprime\u00a0: {0}',
'Section {0} of 12':'Section {0} sur 12',
'READY TO LEAVE':'PRÊT À PARTIR',
'people move aboard':'les habitants embarquent',
'is printed now':'en impression',
'GO UP':'MONTER',
'The shipyard':'Le chantier spatial',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Mars est vivante, et {0} habitants y vivent. Maintenant, ils veulent voir ce qu’il y a là-bas.<br><b>Construis un vaisseau grand comme une ville</b>, en 12 sections. Des robots les impriment au chantier spatial, au sud-est, même quand le jeu est fermé.',
'SHIP':'VAISSEAU',
'PRESS':'PRESSE',
'LOAD':'CHARGER',
'RICH VEIN':'FILON RICHE',
'COMET METAL':'COMÈTE',
'TRADER':'MARCHAND',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Quille',
'The backbone, forty kilometres long.':'La colonne vertébrale, longue de quarante kilomètres.',
'All of Mars works 20 % faster':'Tout Mars travaille 20\u00a0% plus vite',
'Assembly dock':'Dock d’assemblage',
'Shuttles and cranes that build the rest.':'Des navettes et des grues qui construisent le reste.',
'Sections are printed 25 % faster':'Les sections s’impriment 25\u00a0% plus vite',
'Star reactor':'Réacteur stellaire',
'A small sun for heat and light.':'Un petit soleil pour la chaleur et la lumière.',
'All of Mars works 25 % faster':'Tout Mars travaille 25\u00a0% plus vite',
'Fuel tanks':'Réservoirs',
'Hydrogen for centuries.':'De l’hydrogène pour des siècles.',
'Every flight is a quarter shorter':'Chaque vol est plus court d’un quart',
'First city ring':'Premier anneau urbain',
'It spins, so people can walk. Room for a million.':'Il tourne, pour qu’on puisse marcher. De la place pour un million.',
'Room for 1 million people. They start to move in':'De la place pour 1 million d’habitants. Ils commencent à emménager',
'Farm ring':'Anneau agricole',
'Fields, orchards and fish ponds under glass.':'Des champs, des vergers et des étangs à poissons sous verre.',
'The planets work 2 hours longer while you are away':'Les planètes travaillent 2 heures de plus en ton absence',
'Foundry deck':'Pont fonderie',
'Melts whatever the voyage finds.':'Fond tout ce que le voyage trouve.',
'The furnaces on the planets work 25 % faster':'Les fours des planètes travaillent 25\u00a0% plus vite',
'Second city ring':'Second anneau urbain',
'Streets, schools, parks and a lake.':'Des rues, des écoles, des parcs et un lac.',
'Room for 1.5 million more people':'De la place pour 1,5 million d’habitants de plus',
'Shuttle bay':'Hangar à navettes',
'Carries people and metal between ship and planet.':'Transporte habitants et métal entre le vaisseau et la planète.',
'Visitors come more often on the planets':'Les visiteurs viennent plus souvent sur les planètes',
'Great dome':'Grand dôme',
'A forest and a sky of its own.':'Une forêt et un ciel rien qu’à elle.',
'Room for half a million more people':'De la place pour un demi-million d’habitants de plus',
'Bow shield':'Bouclier de proue',
'Stops dust at a tenth of the speed of light.':'Arrête la poussière à un dixième de la vitesse de la lumière.',
'From here you can catch comets: tap them':'D’ici, tu peux attraper des comètes\u00a0: touche-les',
'Main engines':'Moteurs principaux',
'Seven bells, each as wide as a town.':'Sept tuyères, chacune large comme une ville.',
'The ship is ready to leave':'Le vaisseau est prêt à partir',
'Titanium sand':'Sable de titane',
'Titanium':'Titane',
'Hull plates':'Plaques de coque',
'Grey dunes under two moons.':'Des dunes grises sous deux lunes.',
'Green copper ore':'Minerai de cuivre vert',
'Copper':'Cuivre',
'Cooling coils':'Serpentins froids',
'Green cliffs and warm rain.':'Des falaises vertes et une pluie chaude.',
'Lithium ice':'Glace de lithium',
'Lithium':'Lithium',
'Power cells':'Cellules d’énergie',
'An ocean under a roof of ice.':'Un océan sous un toit de glace.',
'Tungsten rock':'Roche de tungstène',
'Tungsten':'Tungstène',
'Engine bells':'Tuyères',
'Rivers of lava. Only tungsten stays solid here.':'Des rivières de lave. Seul le tungstène reste solide ici.',
'Crystal sand':'Sable de cristal',
'Star glass':'Verre stellaire',
'Star windows':'Vitres stellaires',
'Crystal forests that sing in the wind.':'Des forêts de cristal qui chantent dans le vent.',
'Gold gravel':'Gravier d’or',
'Gold':'Or',
'Sun sails':'Voiles solaires',
'A small world that glitters in the light of three suns.':'Un petit monde qui scintille à la lumière de trois soleils.',
'New home':'Nouveau foyer',
'Blue seas, green land, and nobody there yet.':'Des mers bleues, une terre verte, et encore personne.',
'Loose sand. Easy to dig, easy to melt.':'Du sable meuble. Facile à creuser, facile à fondre.',
'Everything on the planets works 1.5× as fast':'Tout va 1,5× plus vite sur les planètes',
'Planets 1.5×':'Planètes 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'La pluie dégage le minerai. Il y en a beaucoup, mais il est mouillé et fond lentement.',
'Furnaces on the planets work 2× as fast':'Les fours des planètes travaillent 2× plus vite',
'Furnaces 2×':'Fours 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'La glace est dure à creuser, mais le métal fond presque tout seul.',
'Robots carry 2× as much, and you walk 25 % faster':'Les robots portent 2× plus, et tu marches 25\u00a0% plus vite',
'Robots 2×, faster walk':'Robots 2×, marche rapide',
'The lava heats the furnace. Tungsten is very hard to press.':'La lave chauffe le four. Le tungstène est très dur à presser.',
'Every flight takes half the time':'Chaque vol prend deux fois moins de temps',
'Flights ½':'Vols ½',
'The glass must melt slowly to be clear.':'Le verre doit fondre lentement pour être clair.',
'Room for 2× as many people on the ship':'De la place pour 2× plus d’habitants sur le vaisseau',
'Room 2×':'Place 2×',
'Gold is soft. The press flies through it.':'L’or est tendre. La presse le traverse sans peine.',
'Everything on the planets works 2× as fast':'Tout va 2× plus vite sur les planètes',
'Planets 2×':'Planètes 2×',
'Digger':'Excavateur',
'Digs the ground day and night.':'Creuse le sol jour et nuit.',
'Melts the ore. Glowing ingots come out.':'Fond le minerai. Il en sort des lingots brûlants.',
'Press':'Presse',
'Shapes the glowing ingots before they cool.':'Met en forme les lingots brûlants avant qu’ils refroidissent.',
'From here the shuttle takes everything up to the ship.':'D’ici, la navette emporte tout au vaisseau.',
'more ingots':'plus de lingots',
'more forms':'plus de pièces',
'Ingot line':'Ligne de lingots',
'drives glowing ingots to the press':'porte les lingots brûlants à la presse',
'Loading line':'Ligne de chargement',
'drives the forms to the shuttle':'porte les pièces à la navette',
'More people aboard means more hands: the planets work faster.':'Plus d’habitants à bord, c’est plus de bras\u00a0: les planètes travaillent plus vite.',
'Farm':'Ferme',
'Good food for long shifts: the planets work longer and faster while you are away.':'De bons repas pour les longues journées\u00a0: les planètes travaillent plus longtemps et plus vite en ton absence.',
'Foundry':'Fonderie',
'Finer casting. Every ingot becomes more forms.':'Un moulage plus fin. Chaque lingot donne plus de pièces.',
'Engines':'Moteurs',
'Shorter flights between the planets.':'Des vols plus courts entre les planètes.',
'Shuttles':'Navettes',
'Robots and machines come down with you and are ready when you land.':'Robots et machines descendent avec toi et sont prêts à l’atterrissage.',
'Cobalt rock':'Roche de cobalt',
'Cobalt':'Cobalt',
'Drill heads':'Têtes de forage',
'Silver gravel':'Gravier d’argent',
'Silver':'Argent',
'Mirrors':'Miroirs',
'Nickel sand':'Sable de nickel',
'Nickel':'Nickel',
'Heat pipes':'Caloducs',
'Chrome ore':'Minerai de chrome',
'Chrome':'Chrome',
'Bright armour':'Plaques de blindage',
'Tin stone':'Pierre d’étain',
'Tin':'Étain',
'Organ pipes':'Tuyaux d’orgue',
'Platinum grains':'Grains de platine',
'Platinum':'Platine',
'Sensors':'Capteurs',
'Bismuth crystals':'Cristaux de bismuth',
'Bismuth':'Bismuth',
'Rainbow panels':'Panneaux arc-en-ciel',
'Magnesium salt':'Sel de magnésium',
'Magnesium':'Magnésium',
'Light frames':'Cadres légers',
'Iridium dust':'Poussière d’iridium',
'Iridium':'Iridium',
'Star anchors':'Ancres stellaires',
'Zinc bloom':'Fleur de zinc',
'Zinc':'Zinc',
'Roof plates':'Plaques de toit',
'Red plains and slow storms.':'Des plaines rouges et des tempêtes lentes.',
'Blue sand under a green sun.':'Du sable bleu sous un soleil vert.',
'Black rock and white rivers of cloud.':'De la roche noire et des rivières de nuages blancs.',
'Pink dunes and warm evenings.':'Des dunes roses et des soirées douces.',
'Yellow grass as far as you can see.':'De l’herbe jaune à perte de vue.',
'White salt and total silence.':'Du sel blanc et un silence total.',
'Violet moss on every stone.':'De la mousse violette sur chaque pierre.',
'Copper red canyons, one inside the other.':'Des canyons rouge cuivre, l’un dans l’autre.',
'A sea of teal glass.':'Une mer de verre bleu-vert.',
}});
