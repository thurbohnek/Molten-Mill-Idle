/* es. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check es */
/* Glossary (neutral Spanish, tú), the same word everywhere:
   works/mill planta (siderúrgica) · melt shop acería · ironworks planta de arrabio · blast furnace alto horno · hot metal arrabio líquido · pig iron arrabio (lingotes de arrabio)
   BOF convertidor LD · open hearth (horno) Siemens-Martin · EAF horno de arco (eléctrico) · conveyor EAF horno de cinta · electric smelter horno (eléctrico) de reducción
   electric smelting furnace horno eléctrico de fusión · holding furnace horno de espera · shaft furnace horno de cuba · hot stoves estufas Cowper · coke plant coquería
   heat colada · to tap vaciar (the pad: VACIAR) · tap hole piquera · tapper hornero · to charge cargar, charge carga · ladle cuchara · ladle furnace horno cuchara · ladle car carro de cuchara
   ladle turret torre de cucharas · ladle stand soporte de cucharas · shroud tubo protector · tundish distribuidor · strand línea (the steel itself: barra) · mould (caster) molde · ingot mould lingotera
   ingot lingote · bottom pouring colada por el fondo · bottom plate placa base · runner bricks ladrillos de canal · hot-top compound polvo exotérmico
   caster colada continua · billet palanquilla · slag escoria · slag pot olla de escoria · slag pit foso · scrap chatarra · scrap bucket cesta · charging box caja de carga
   crane grúa · conveyor cinta · reheating recalentamiento · rolling mill laminador · stands rodillos (counted: cajas de laminación) · quench temple · loop bucle
   rebar varilla · wire rod alambrón (bobinas) · rebar mesh malla de varilla · cut & bend corte y doblado · rebar cage jaula de varilla · strip banda · steel belt cinta de acero · coil bobina
   cell hall sala de celdas · tank house sala de tanques · electrowinning electroobtención · iron plates placas de hierro · launder canaleta · ore fines finos de mineral
   buy pad casilla · switch selector · desk puesto · helper ayudante · mothballed / laid down en desuso · demolish demoler · restart reactivar · upgrade mejora · income ingresos · expertise experiencia */
I18N.add('es',{name:'Español',beta:true,dec:'.',tho:',',plural:'one',forms:{},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Cargar más', // Større bæring
'Walk faster':'Caminar más rápido', // Raskere gange
'Scrap supply':'Más chatarra', // Skraptilførsel
'Scrap crane':'Grúa de chatarra', // Skrapkran
'Bigger scrap box':'Caja de chatarra mayor', // Større skrapkasse
'Scrap pile 2':'Pila de chatarra 2', // Skraphaug 2
'Bigger magnet':'Imán más grande', // Større magnet
'Bucket preheating':'Precalentar la cesta', // Kurvforvarming
'Scrap sorting':'Clasificar chatarra', // Skrapsortering
'Bigger converter':'Convertidor más grande', // Større konverter
'Stronger blowing engine':'Soplante más potente', // Sterkere blåsemaskin
'Faster tapping':'Vaciado más rápido', // Raskere tapping
'Tapper':'Hornero',
'Extra ladle':'Cuchara extra', // Ekstra øse
'Bigger slag pot':'Olla de escoria mayor', // Større slaggpotte
'Slag pot carrier':'Carro de escoria', // Slaggbil
'Tap automation':'Vaciado automático', // Tappeautomatikk
'Lime & dolomite':'Cal y dolomita', // Kalk og dolo
'Oxygen plant':'Planta de oxígeno', // Oksygenanlegg
'Door lance':'Lanza de puerta', // Dørlanse
'Electrode crane':'Grúa de electrodos', // Elektrodekran
'Coal injection':'Inyección de carbón', // Kullinjeksjon
'Bigger blast furnace':'Alto horno más grande', // Større masovn
'Ore supply':'Más mineral', // Malmtilførsel
'Ore crane':'Grúa de mineral', // Malmkran
'Bigger skip':'Skip más grande', // Større skip
'Bigger torpedo car':'Vagón torpedo mayor', // Større torpedovogn
'Extra torpedo car':'Vagón torpedo extra', // Ekstra torpedovogn
'Coke plant':'Coquería', // Koksverk
'Hot stoves':'Estufas Cowper', // Cowpere
'Sinter plant':'Planta de sínter', // Sinterverk
'Better metallurgy':'Mejor metalurgia', // Bedre metallurgi
'Faster treatment':'Tratamiento más rápido', // Raskere behandling
'New ladle crane':'Nueva grúa de cuchara', // Ny øsekran
'More moulds':'Más lingoteras', // Flere kokiller
'Bigger moulds':'Lingoteras más grandes', // Større kokiller
'Faster solidi\u00adfication':'Solidifi\u00adcación más rápida', // Raskere størkning
'Faster mould crane':'Grúa de lingoteras rápida', // Raskere kokillekran
'Runner-brick store':'Ladrillos de canal', // Kanalsteinlager
'Hot-top compound':'Polvo exotérmico', // Varmholdsmasse
'More strands':'Más líneas', // Flere strenger
'Casting speed':'Colada más rápida', // Støpefart
'Cutting torch':'Soplete de corte', // Skjærebrenner
'Ladle turret (sequence)':'Torre de cucharas (secuencia)', // Øsetårn (sekvens)
'Sales contract':'Contrato de venta', // Salgsavtale
'Helper speed':'Ayudantes más rápidos', // Hjelperfart
'Helper capacity':'Ayudantes más fuertes', // Hjelperkapasitet
'Night shift':'Turno de noche', // Nattskift
'Cleaning contract':'Contrato de limpieza', // Renholdsavtale
'Shift supervisor':'Jefe de turno', // Skiftleder
'Furnace capacity':'Capacidad del horno', // Ovnskapasitet
'Walking-beam furnace':'Horno de vigas móviles', // Bjelkeovn
'Magnet crane':'Grúa de imán', // Magnetkran
'Hot charging':'Carga en caliente', // Varminnsetting
'Rolling speed':'Laminación más rápida', // Valsefart
'Slit rolling':'Laminación slitter', // Splittvalsing
'Roller table to cut & bend':'Camino de rodillos a corte', // Rullebane til klipp og bøy
'Quench capacity':'Más temple', // Bråkjølingskapasitet
'Finishing-block speed':'Acabador más rápido', // Finverksfart
'Cooling fans':'Ventiladores', // Kjølevifter
'Coil conveyor':'Cinta de bobinas', // Kveiletransport
'Welding speed':'Soldadura más rápida', // Sveisefart
'Bending speed':'Doblado más rápido', // Bøyefart
'Rail contract':'Contrato ferroviario', // Togavtale
'Shipping contract':'Contrato marítimo', // Kaiavtale
'Tundish heating':'Distribuidor caliente', // Fordelervarme
'Slag detection':'Detector de escoria', // Slaggvakt
'EM stirring':'Agitación EM', // EM-omrøring
'High-speed strand':'Línea de alta velocidad', // Hurtigstreng
'Inspection arch':'Arco de inspección', // Inspeksjonsbue
'Product passport':'Pasaporte de producto', // Produktpass
'Endless line':'Línea sin fin', // Endeløs linje
'Line speed':'Línea más rápida', // Linjefart
'Loop buffer':'Bucle más grande', // Sløyfebuffer
'Robot cell':'Celda robótica', // Robotcelle
'Robot speed':'Robots más rápidos', // Robotfart
'Slag to cement':'Escoria para cemento', // Slagg til sement
'District heating':'Calefacción urbana', // Fjernvarme
'CO₂ capture':'Captura de CO₂', // CO₂-fangst
'Digital twin':'Gemelo digital', // Digital tvilling
'Electrolysers':'Electroli\u00adzadores', // Elektrolysører
'H₂ storage':'Reserva de H₂', // H₂-lager
'Bigger shaft furnace':'Horno de cuba mayor', // Større sjaktovn
'Pellet supply':'Más pellets', // Pellettilførsel
'DRI conveyor':'Cinta de DRI', // DRI-bånd
'More power (MW)':'Más potencia (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Vagones torpedo mayores', // Større torpedovogner
'More cells':'Más celdas', // Flere celler
'Rectifier':'Rectificador', // Likeretter
'Anode robot':'Robot de ánodos', // Anoderobot
'O₂ compressor':'Compresor de O₂', // O₂-kompressor
'Bigger transfer ladle':'Cuchara de traslado mayor', // Større overføringsøse
'Extra transfer car':'Carro de traslado extra', // Ekstra overføringsvogn
'Induction power':'Potencia de inducción', // Induksjonseffekt
'Plasma power (MW)':'Potencia del plasma (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Más antorchas de plasma', // Flere plasmabrennere
'Ore fines supply':'Más finos de mineral', // Malmstøvtilførsel
'Steam condenser':'Condensador de vapor', // Dampkondensator
'More tanks':'Más tanques', // Flere elektrolysekar
'Current density':'Densidad de corriente', // Strømtetthet
'Harvest robot':'Robot de cosecha', // Høsterobot
'Belt speed':'Bandas más rápidas', // Båndfart
'Induction tundish':'Distribuidor de inducción', // Induksjonsfordeler
'Extra down-coiler':'Bobinadora extra', // Ekstra haspel
'Thinner gauge':'Banda más fina', // Tynnere bånd
'Pod speed':'Cápsulas más rápidas', // Kapselfart
'Tube vacuum':'Vacío del tubo', // Rørvakuum
'Launch cadence':'Ritmo de lanzamiento', // Oppskytningstakt
'Solar arrays':'Paneles solares', // Solcellefelt
'Regolith excavators':'Excavadoras de regolito', // Regolittgravere
'More reactors':'Más reactores', // Flere reaktorer
'Cargo landers':'Módulos de carga', // Lastelandere
'Cutting lasers':'Láseres de corte', // Skjærelasere
'Magnetic separators':'Separadores magnéticos', // Magnetseparatorer
'Induction melters':'Fundidores de inducción', // Induksjonssmelter
'Return tugs':'Remolcadores de vuelta', // Returslepere
'Wall injectors':'Inyectores de pared', // Vegginjektorer
'Pellet plant':'Planta de pellets', // Pelletverk
'More boxes':'Más cajas', // Flere kasser
'Bigger furnace':'Horno más grande', // Større ovn
'Stronger burners':'Quemadores más potentes', // Sterkere brennere
'Faster refining':'Afino más rápido', // Raskere raffinering
'Stronger O₂ lance':'Lanza de O₂ más potente', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Cesta de chatarra mayor', // Større skrapkurv
'More power':'Más potencia', // Mer effekt
'More power (MVA)':'Más potencia (MVA)', // Mer effekt (MVA)
'Bigger belt':'Cinta más grande', // Større bånd
'Car speed':'Carros más rápidos', // Vognfart
'Car capacity':'Carros más grandes', // Vognkapasitet
'Faster conveyor':'Cinta más rápida', // Raskere bånd
'Bigger plate wagons':'Carros de placas mayores', // Større platevogner
'Extra plate wagon':'Carro de placas extra', // Ekstra platevogn
'Ore helper':'Ayudante de mineral', // Malmhjelper
'Scrap helper':'Ayudante de chatarra', // Skraphjelper
'Crane operator':'Operador de grúa', // Kranfører
'Furnace helper':'Ayudante del horno', // Ovnshjelper
'Control-room operator':'Operador de sala de control', // Kontrollromsoperatør
'Ingot helper':'Ayudante de lingotes', // Blokkhjelper
'Teeming operator':'Operador de lingotes', // Blokkoperatør
'Billet helper':'Ayudante de palanquillas', // Emnehjelper
'Caster operator':'Operador de colada', // Strengoperatør
'Rolling-mill helper':'Ayudante del laminador', // Valseverkshjelper
'Mill operator':'Operador del laminador', // Valseoperatør
'Quench helper':'Ayudante del temple', // Bråkjølingshjelper
'Quench operator':'Operador del temple', // Bråkjølingsoperatør
'Wire-rod helper':'Ayudante del alambrón', // Valstrådhjelper
'Wire-rod operator':'Operador del alambrón', // Valstrådoperatør
'Mesh helper':'Ayudante de mallas', // Netthjelper
'Welding operator':'Operador de soldadura', // Sveiseoperatør
'Bending helper':'Ayudante del doblado', // Bøyehjelper
'Bending operator':'Operador del doblado', // Bøyeoperatør
'DRI operator':'Operador de DRI', // DRI-operatør
'Cell operator':'Operador de celdas', // Celleoperatør
'Plasma operator':'Operador de plasma', // Plasmaoperatør
'Tank operator':'Operador de tanques', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'SUMINISTRO · ARRABIO', // FORSYNING · RÅJERN
'IRONMAKING':'ARRABIO', // RÅJERNSVERK
'SCRAP YARD':'PATIO DE CHATARRA', // SKRAPPLASS
'SUPPLY · FURNACE':'SUMINISTRO · HORNO', // FORSYNING · OVN
'MELT SHOP':'ACERÍA', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'HORNO CUCHARA', // ØSEOVN
'INGOT CASTING':'LINGOTES', // BLOKKSTØPING
'CONTINUOUS CASTER':'COLADA CONTINUA', // STRANGGJUTING
'SALE':'VENTA', // SALG
'REHEATING':'RECALENTAMIENTO', // GJENNOMVARMING
'ROLLING MILL':'LAMINADOR', // VALSEVERK
'QUENCH LINE':'TEMPLE', // BRÅKJØLING
'WIRE ROD':'ALAMBRÓN', // VALSTRÅD
'MESH WELDING':'MALLA SOLDADA', // NETTVERK
'SALE 2':'VENTA 2', // SALG 2
'CUT & BEND':'CORTE Y DOBLADO', // KLIPP OG BØY
'SHIPPING':'EXPEDICIÓN', // UTLASTING
'RESERVE PLOT':'TERRENO DE RESERVA', // RESERVETOMT
'CONTROL ROOM':'SALA DE CONTROL', // KONTROLLROM
'ENDLESS LINE':'LÍNEA SIN FIN', // ENDELØS LINJE
'CASTING TECH':'TÉCNICA DE COLADA', // STØPETEKNIKK
'BY-PRODUCTS':'SUBPRODUCTOS', // BIPRODUKTER
'ROBOT CELLS':'CELDAS ROBÓTICAS', // ROBOTCELLER
'HYDROGEN DRI':'DRI CON HIDRÓGENO', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'HORNO ELÉCTRICO DE FUSIÓN', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ELECTRÓLISIS DE ÓXIDO FUNDIDO', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'REACTOR DE PLASMA', // PLASMAREAKTOR
'ELECTROWINNING':'ELECTROOBTENCIÓN', // KALD ELEKTROLYSE
'STRIP CASTING':'COLADA DE BANDA', // BÅNDSTØPING
'SPACEPORT':'PUERTO ESPACIAL', // ROMHAVN
'LUNAR OPS':'OPERACIONES LUNARES', // MÅNEDRIFT
'ASTEROID OPS':'OPERACIONES EN EL ASTEROIDE', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'TERMINAL MAGLEV', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'El horno espera chatarra de la grúa',
'Production':'Producción', // tab§Produksjon
'2× income':'Dinero ×2', // tab§2× inntekt
'Stats':'Datos', // tab§Statistikk
'Settings':'Ajustes', // tab§Innstillinger
'Pads':'Casillas', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Llevas {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Resuelve el cuello de botella: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Ahorra para {0}: faltan {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'¡Gracias por ver el video!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>Los ingresos ×2 durante 10 minutos</b> están activos.<br>El tiempo restante aparece en el menú.',
'Doubled!':'¡Duplicado!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Ganaste <b>+{0}</b> extra.<br>{1} en total mientras no estabas.',
'Welcome back':'Hola de nuevo', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Mientras no estabas, la planta ganó <b>{0}</b>.<br>¿Ves un video corto para duplicarlo?',
'▶ Double it':'▶ Duplicar', // ▶ Doble
'+{0} · doubled!':'+{0} · ¡duplicado!', // +{0} · doblet!
'The mill is complete':'La planta está completa', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 años de acero: del Bessemer a la electroobtención',
'Skip':'Saltar', // Hopp over
'Heats':'Coladas', // Charger
'Steel cast':'Acero colado', // Stål støpt
'Products sold':'Productos vendidos', // Varer solgt
'CO₂ per tonne of steel':'CO₂ por tonelada de acero', // CO₂ per tonn stål
'Mill no. {0}':'Planta n.º {0}', // Verk nr. {0}
'Your steel mill':'Tu planta siderúrgica', // Ditt stålverk
'Keep running':'Seguir', // Fortsett
'The ending':'El final', // Avslutningen
'{0} h {1} min':'{0} h {1} min', // {0} t {1} min
'{0} min':'{0} min',
'CO₂: {0} t per tonne of steel':'CO₂: {0} t por tonelada de acero', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Todos los hornos que construiste siguen en pie: desde el convertidor Bessemer de 1880 hasta el horno de inducción de 2050.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Empieza una planta nueva y recibe <b>+{0} de experiencia</b>: todos los ingresos pasan a ×{1}.',
'Earn {0} in total to start a new mill.':'Gana {0} en total para empezar una planta nueva.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'HORNO DE ESPERA', // HOLDEOVN
'INDUCTION FURNACE':'HORNO DE INDUCCIÓN', // INDUKSJONSOVN
'Molten oxide electrolysis':'Electrólisis de óxido fundido', // Smelteelektrolyse
'Hydrogen plasma':'Plasma de hidrógeno', // Hydrogenplasma
'Low-temperature electrowinning':'Electroobtención a baja temperatura', // Kald elektrolyse
'Hydrogen plasma reactor':'Reactor de plasma de hidrógeno', // Hydrogenplasma-reaktor
'Holding furnace':'Horno de espera', // Holdeovn / fase§Holdeovn
'Induction furnace':'Horno de inducción', // Induksjonsovn
'Cell hall':'Sala de celdas', // Cellehall / fase§Cellehall
'Plasma reactor':'Reactor de plasma', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Sala de tanques', // Karhall / fase§Karhall
'≈6 s':'≈6 s',
'HOLDING':'H. DE ESPERA', // kart§HOLDEOVN
'INDUCTION':'INDUCCIÓN', // kart§INDUKSJON
'Induction':'Inducción', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Una larga sala de celdas de electrólisis: la corriente continua separa el mineral de hierro en acero líquido y oxígeno.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Un horno de inducción en la acería recibe el acero de la sala de celdas y lo vacía en las cucharas de colada. El convertidor LD queda en desuso.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Los finos de mineral se soplan en un arco de plasma de hidrógeno: salen acero líquido y vapor de agua. Reactiva los electrolizadores para tener hidrógeno.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'El hierro se deposita en placas dentro de tanques tibios. Unos robots cosechan las placas, que se funden en un horno de inducción.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'El horno de espera se convierte en un potente horno de inducción que funde las placas de hierro de la sala de tanques.',
'Iron plates':'Placas de hierro', // Jernplater
'Oxygen':'Oxígeno', // Oksygen
'cells':'celdas', // celler
'% running':'% en marcha', // % i drift
'O₂ price ×{0}':'Precio del O₂ ×{0}', // O₂-pris ×{0}
'torches':'antorchas', // brennere
'+{0} % ore fines':'+{0}% de finos de mineral', // +{0} % malmstøv
'% water back':'% de agua de vuelta', // % vann tilbake
'tanks':'tanques', // kar
'+{0} % plates':'+{0}% de placas', // +{0} % plater
'Resting – steel is made from ore':'En reposo: el acero se hace con mineral', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'En reposo: no hace falta cal ni carbón', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min de H₂ al reactor de plasma', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Lo llena: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'sala de celdas', // cellehallen
'plasma reactor':'reactor de plasma', // plasmareaktoren
'tank house':'sala de tanques', // karhallen
'Waiting for plates':'Esperando placas', // Venter på plater
'The plate stack is full':'La pila de placas está llena', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min de placas · {1} tanques', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Cuello de botella: carros de traslado', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Esperando a la acería', // Venter på stålverket
'Bottleneck: ore fines':'Cuello de botella: finos de mineral', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Cuello de botella: hidrógeno', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min de acero · {1} celdas', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min de acero · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'{0} t de acero que quedaban en la línea antigua se cuelan en lingotes',
'{0} is laid down – demolish it or leave it':'{0}: en desuso. Puedes demoler o dejar en pie', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'El hidrógeno va al reactor de plasma; el vapor se condensa y el agua vuelve a los electrolizadores',
'Cells':'Celdas', // Celler
'{0} of {1} · {2} kA':'{0} de {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Cambio de ánodos', // Anodebytte
'{0} % running':'{0}% en marcha', // {0} % i drift
'{0} t/min sold':'{0} t/min vendidas', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} antorchas', // {0} MW · {1} brennere
'Ore fines':'Finos de mineral', // Malmstøv
'Water back':'Agua de vuelta', // Vann tilbake
'Tanks':'Tanques', // Kar
'Harvest':'Cosecha', // Høsting
'{0} t/min':'{0} t/min',
'On the cathodes':'En los cátodos', // På katodene
'Cars':'Carros', // Vogner
'{0} kA per cell':'{0} kA por celda', // {0} kA per celle
'{0} t in the launder':'{0} t en la canaleta', // {0} t i renna
'{0} % of the time running':'{0}% del tiempo en marcha', // {0} % av tiden i drift
'{0} t/min O₂':'{0} t/min de O₂',
'{0} t/min in':'Entran {0} t/min', // {0} t/min inn
'{0} % water back':'{0}% de agua de vuelta', // {0} % vann tilbake
'{0} t/min H₂':'{0} t/min de H₂',
'{0} t':'{0} t',
'Plate bin {0}/{1} t':'Silo de placas {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Cuello de botella: agua para la electrólisis', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Cuello de botella: carros de placas', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Listo: esperando al horno de espera', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Listo: reactiva los electrolizadores', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Listo: esperando al horno de inducción', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Cuello de botella: robot de cosecha', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Cuello de botella: tanques de electrólisis', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: demolición hecha. No queda terreno de reserva libre', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Manejas la sala de celdas desde el puesto (+10% de corriente)',
'You run the plasma reactor from the desk (+10 % power)':'Manejas el reactor de plasma desde el puesto (+10% de potencia)',
'You run the tank house from the desk (+10 % current)':'Manejas la sala de tanques desde el puesto (+10% de corriente)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'El reactor de plasma necesita hidrógeno: reactiva los electrolizadores de la antigua planta de DRI.',
'Steel from ore and electricity':'Acero con mineral y electricidad', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'La sala de celdas separa el mineral de hierro con corriente continua: el acero líquido se junta en el fondo de las celdas; el oxígeno sube en los ánodos y se vende.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Los carros de traslado llevan el acero a un horno de espera por inducción en la acería, que lo vacía en las cucharas de colada. Compra más celdas y más corriente.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'El convertidor LD, el horno de fusión y la planta de DRI quedan en desuso. Toca para cerrar.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Los finos de mineral se soplan en un arco de plasma de hidrógeno. La reducción y la fusión ocurren en el mismo recipiente: salen acero líquido y vapor de agua.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Los electrolizadores de la antigua planta de DRI producen el hidrógeno. El condensador convierte el vapor otra vez en agua y la manda de vuelta: un ciclo que puedes ver.',
'The cell hall is laid down. Tap to close.':'La sala de celdas queda en desuso. Toca para cerrar.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'El mineral de hierro se disuelve en un baño cáustico a unos 110 °C, y la corriente deposita hierro puro en placas sobre los cátodos. Unos robots cosechan las placas.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Los carros de placas llevan las placas a la acería, donde el horno de espera es ahora un potente horno de inducción que las funde. Ahora el cuello de botella es el horno.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'El reactor de plasma y la planta de DRI quedan en desuso. Toca para cerrar.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Ingresos <b>{0}</b> · Acero líquido <b>{1} t/min</b>',
'STEEL?':'¿ACERO?', // STÅL?
'FILLING':'LLENANDO', // FYLLES
'PLATES?':'¿PLACAS?', // PLATER?
'Hydrogen DRI':'DRI con hidrógeno', // Hydrogen-DRI
'DRI CONVEYOR EAF':'HORNO DE ARCO CON CINTA DE DRI', // DRI-BÅNDOVN
'DRI EAF':'HORNO DRI', // kart§DRI-BÅNDOVN
'Electric smelting':'Fusión eléctrica', // Elektrisk smelteovn
'Electric smelting furnace':'Horno eléctrico de fusión', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Planta de DRI con hidrógeno', // Hydrogen-DRI-anlegg
'Smelting furnace':'Horno de fusión', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'La electrólisis produce hidrógeno, que reduce los pellets de mineral de hierro a DRI. El DRI caliente alimenta el horno de cinta.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Funde el DRI en arrabio líquido verde. Reactiva el convertidor LD para afinarlo.',
'Bigger rock cavern':'Caverna de roca mayor', // Større fjellhall
'DRI share':'Proporción de DRI', // DRI-andel
'Pellet type':'Tipo de pellets', // Pellettype
'BF grade':'Alto horno', // sw§Masovn
'DR grade':'Grado RD', // sw§DR-grad
'Blast-furnace pellets':'Pellets de alto horno', // Masovnspellets
'DR-grade pellets':'Pellets de grado RD', // DR-pellets
'Blast-furnace pellets (cheaper)':'Pellets de alto horno (más baratos)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Caverna de roca: reserva ×{0}', // Fjellhall: ×{0} lager
't H₂':'t H₂',
't/min':'t/min',
'+{0}% pellets':'+{0}% de pellets', // +{0} % pellets
'Bottleneck: electrolysis':'Cuello de botella: electrólisis', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Cuello de botella: reserva de H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Cuello de botella: horno de cuba', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Cuello de botella: faltan pellets', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Cuello de botella: cinta de DRI', // Flaskehals: DRI-bånd
'DRI bin full':'Silo de DRI lleno', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min de DRI · {1}% de la carga', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} t/min de DRI',
'Waiting for the LD converter':'Esperando al convertidor LD', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Cuello de botella: potencia del horno (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Esperando DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'El arrabio líquido verde del horno eléctrico de fusión va en vagón torpedo al convertidor',
'The scrap on the conveyor goes back to the scrap yard':'La chatarra de la cinta vuelve al patio de chatarra',
'Rebuild':'Reconstruir', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Meta: <span>{0}</span>. Ve a la casilla', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'El horno eléctrico de fusión necesita el convertidor: el arrabio líquido verde va en vagón torpedo al convertidor LD.',
'Hydrogen replaces coal':'El hidrógeno reemplaza al carbón', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Los electrolizadores producen hidrógeno. En el horno de cuba, el hidrógeno reduce los pellets de mineral a hierro esponja (DRI): por la chimenea sale vapor de agua, no CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'El DRI caliente viaja por una galería hasta la cinta de carga y se mezcla con la chatarra. Más DRI da un acero más limpio y menos CO₂ (mejor precio verde), pero pide más potencia y más cal. Ajusta la proporción en el selector.',
'The plant is run from the desk in the DRI plant. Tap to close.':'La planta se maneja desde el puesto de la planta de DRI. Toca para cerrar.',
'Electric smelting furnace + LD converter':'Horno eléctrico de fusión + convertidor LD', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'El horno eléctrico de fusión funde el DRI en arrabio líquido verde con seis electrodos en fila. La escoria sale sin parar por un extremo y se vende a la cementera.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'El convertidor LD vuelve a funcionar: los vagones torpedo le traen el arrabio líquido y él lo sopla hasta hacerlo acero con un poco de chatarra, como antes. Ahora también sirven los pellets más baratos.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'El horno de cinta queda en desuso en un terreno de reserva. Toca para cerrar.',
'the shaft furnace':'horno de cuba', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Manejas el horno de cuba desde el puesto (+10% de DRI)',
'Pellet yard':'Patio de pellets', // Pelletlager
'Hydrogen':'Hidrógeno',
'Shaft furnace':'Horno de cuba', // Sjaktovn
'Pellets':'Pellets',
'DRI (sponge iron)':'DRI (hierro esponja)', // DRI (jernsvamp)
'Electrolysis':'Electrólisis', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} MW · {1} t H₂/min',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · salen {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · entran {2} t/min', // {0}/{1} t · {2} t/min inn
'Grade':'Grado', // Kvalitet
'DRI bin':'Silo de DRI', // DRI-lager
'{0}% (set {1}%)':'{0}% (ajuste {1}%)', // {0} % (satt {1} %)
'CO₂':'CO₂',
'{0} t/t steel':'{0} t/t de acero', // {0} t/t stål
'Power':'Potencia', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min de arrabio líquido', // {0} MW · {1} t/min råjern
'Torpedo cars':'Vagones torpedo', // Torpedovogner
'{0} × {1} t':'{0} × {1} t',
'store full':'reserva llena', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t de H₂ · salen {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} de {1} t/min de DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'Proporción de DRI {0}%', // DRI-andel {0} %
'{0} t in the furnace':'{0} t en el horno', // {0} t i ovnen
'Endless rebar':'Varilla sin fin', // Endeløs armering
'Rebar cage':'Jaula de varilla', // Armeringskurv
'endless rebar':'varilla sin fin', // endeløs armering
'rebar cages':'jaulas de varilla', // armeringskurver
'Rebar cages':'Jaulas de varilla', // Armeringskurver
'Straight bars':'Barras rectas', // Rette stenger
'Robot cells':'Celdas robóticas', // Robotceller
'By-products':'Subproductos', // Biprodukter
'Cu {0} → {1} %':'Cu {0} → {1}%',
'Steadier superheat':'Sobrecalentamiento más estable', // Jevnere overheting
'Fewer defects':'Menos defectos', // Færre feilemner
'Finds and grinds defects':'Detecta y esmerila defectos', // Finner og sliper feil
'Green price +{0} %':'Precio verde +{0}%', // Grønn pris +{0} %
'Cast straight to rebar':'Del colado directo a la varilla', // Støp rett til armering
'Bends and welds cages':'Dobla y suelda jaulas', // Bøyer og sveiser kurver
'Slag price ×{0}':'Precio de la escoria ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'El calor del horno da ingresos', // Varme fra ovnen blir inntekt
't CO₂/t':'t CO₂/t',
'Ready for the endless line':'Listo para la línea sin fin', // Klar for endeløs linje
'The line comes with the UHP furnace':'La línea llega con el horno UHP', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Esperando a la línea de colada', // Venter på strengen
'Roll change – the loop takes the strand':'Cambio de rodillos: el bucle absorbe la barra', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'La colada va más rápido que los rodillos: se corta el {0}%', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Distribuidor demasiado caliente: baja la velocidad de colada', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Demasiado frío: las buzas se obstruyen', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Sobrecalentamiento {0} °C · {1}% de defectos', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'ΔT {0} °C',
'New order from a construction site – deliver within {0} min for a bonus':'Nuevo pedido de una obra: entrega en {0} min y gana un bono',
'Order delivered! Bonus +{0}':'¡Pedido entregado! Bono +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'El pedido venció, sin multa', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'La línea de colada inferior entra ahora directo en la línea sin fin: sin corte, sin lecho de enfriamiento y sin horno de recalentamiento.',
'Endless rebar → robot cells':'Varilla sin fin → celdas robóticas', // Endeløs armering → robotceller
'Site order #{0}':'Pedido de obra n.º {0}', // Byggeplassordre #{0}
'Bonus {0}':'Bono {0}',
'Delivered! +{0}':'¡Entregado! +{0}', // Levert! +{0}
'Expired – no penalty':'Vencido, sin multa', // Gikk ut – ingen straff
'{0}/{1} t':'{0}/{1} t',
'CO₂ per tonne':'CO₂ por tonelada', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t de acero', // {0} t CO₂/t stål
'Green price':'Precio verde', // Grønn pris
'Billet defects':'Defectos de palanquilla', // Emnefeil
'Superheat':'Sobrecalentamiento', // Overheting
'Copper in the scrap':'Cobre en la chatarra', // Kobber i skrapet
'Orders delivered':'Pedidos entregados', // Ordre levert
'{0} ground':'{0} esmeriladas', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Colada {0} · rodillos {1} t/min · bucle {2}%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}% a palanquillas', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Distribuidor {0} °C · margen 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}% de defectos', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · precio verde ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}% · precio ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} en subproductos', // {0} i biprodukter
'Income ×{0}':'Ingresos ×{0}', // Inntekt ×{0}
'{0} queued':'{0} en cola', // {0} i kø
'Ironworks':'Planta de arrabio', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: demolición hecha · +{1} t de chatarra al patio',
'{0} is restarted':'{0}: otra vez en marcha', // {0} startes igjen
'Demolish':'Demoler', // Riv
'Restart':'Reactivar', // Start igjen
'+{0} t scrap':'+{0} t de chatarra', // +{0} t skrap
'Needed now':'Hace falta ahora', // Trengs nå
'Locked':'Bloqueado', // Låst
'Locked – a later furnace needs it':'Bloqueado: un horno posterior lo necesita', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: en desuso en un terreno de reserva. Puedes demoler o dejar en pie',
'{0} pig iron sold · +{1}':'{0} de arrabio vendido · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Ve a la sala de control y maneja tú el horno (+10% de potencia)',
'the furnace':'horno', // ovnen
'the caster':'colada', // strengen
'The automation takes over again':'El automático vuelve a tomar el control', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Manejas el horno desde el puesto (+10% de potencia, vacía al instante)',
'You run the caster from the desk (+15 % casting speed)':'Manejas la colada desde el puesto (+15% de velocidad)',
'From now on the plant runs from control rooms':'Desde ahora la planta se maneja desde salas de control', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Grúas, cintas y carros mueven la chatarra, la escoria, las palanquillas y los productos terminados. Ya nadie carga nada.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Tus ayudantes pasan a ser operadores en los puestos. Tú caminas entre los puestos y tomas el control del horno, la colada o una grúa tocando su puesto. Las mejoras se siguen comprando en las casillas.',
'The old plant is still standing, mothballed. Tap to close.':'La planta antigua sigue en pie, en desuso. Toca para cerrar.',
'MOTHBALLED':'EN DESUSO', // LAGT NED
'FURNACE':'HORNO', // OVN
'LADLE CRANE':'GRÚA DE CUCHARA', // ØSEKRAN
'CASTER':'COLADA', // STRENG
'CRANE PULPIT':'PUESTO DE GRÚA', // KRANPULT
'DESK':'PUESTO', // PULT
'LOCKED':'BLOQUEADO', // LÅST
'Operators {0} of {1}':'Operadores {0} de {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} carros a {1}', // {0} vogner ved {1}
'load {0} pcs':'carga {0} uds.', // last {0} stk
'upkeep {0}':'mantenimiento {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Bloqueado · ningún horno lo necesita aún', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} operadores', // {0} operatører
'You are in control':'Tú tienes el control', // Du styrer
'Automatic':'Automático', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'En desuso: {0} · mantenimiento {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'TOLVA', // SJAKT
'charging crane':'grúa de carga', // chargeringskran
'Bottleneck: charging conveyor':'Cuello de botella: cinta de carga', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Cuello de botella: grúa de carga', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Cuello de botella: falta chatarra', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'La grúa de carga reparte la chatarra por toda la zona de carga: nadie tiene que llevarla a mano.',
'{0} t/min into the furnace':'{0} t/min al horno', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Chatarra al entrar al horno: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Gases en el horno: unos {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Gases en la salida: unos {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Última medición: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Esperando la primera medición', // Venter på første måling
'{0} readings':'{0} mediciones', // {0} målinger
'Slag {0}/{1}':'Escoria {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Izada {0} t', // Løft {0} t
'Crane':'Grúa', // Kran
'Conveyor':'Cinta', // Bånd
'Preheating':'Precalentamiento', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · izada {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · máx. {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'La grúa no logra mantener llena la cinta: compra Grúa de chatarra o Imán más grande.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'La cinta está llena pero va muy lenta: compra Cinta de carga más rápida.',
'The scrap yard is empty – buy Scrap supply.':'El patio de chatarra está vacío: compra Más chatarra.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Tubo protector puesto', // Skjermrør på
'Shroud parked':'Tubo protector apartado', // Skjermrør parkert
'Steel level {0} %':'Nivel de acero {0}%', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} palanquillas en el lecho de enfriamiento', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} de {1} líneas en uso', // {0} av {1} strenger i bruk
'ELECTRIC':'H. ELÉCTRICO', // EL-OVN
'BLAST FURNACE':'ALTO HORNO', // MASOVN
'CLOSED':'CERRADO', // NEDLAGT
'PLOT':'TERRENO', // TOMT
'SCRAP PILE 2':'PILA DE CHATARRA 2', // SKRAPHAUG 2
'BESSEMER':'BESSEMER', // kart§BESSEMER
'OPEN HEARTH':'SIEMENS-MARTIN', // SM-OVN / kart§SM
'LD CONVERTER':'CONVERTIDOR LD', // LD-KONVERTER
'ARC FURNACE':'HORNO DE ARCO', // LYSBUEOVN
'UHP ARC FURNACE':'HORNO DE ARCO UHP', // UHP-LYSBUEOVN
'CONVEYOR EAF':'HORNO DE CINTA', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'HORNO DE REDUCCIÓN', // EL-RÅJERNSOVN
'Pig iron':'Arrabio', // Masseljern
'Ingot':'Lingote', // Støpeblokk
'Billet':'Palanquilla', // Emne
'Rebar':'Varilla', // Armeringsstål / Armering
'Quenched rebar':'Varilla templada', // Bråkjølt armering
'Wire rod':'Alambrón', // Valstråd
'Rebar mesh':'Malla de varilla', // Armeringsnett
'Bent rebar':'Varilla doblada', // Bøyd armering
'Slag (aggregate)':'Escoria (árido)', // Slagg (pukk)
'scrap':'chatarra', // skrap
'ore':'mineral', // malm
'pig iron':'arrabio', // masseljern
'slag':'escoria', // slagg
'electrodes':'electrodos', // elektroder
'moulds':'lingoteras', // kokiller
'hot moulds':'lingoteras calientes', // varme kokiller
'runner bricks':'ladrillos de canal', // kanalstein
'hot-top compound':'polvo exotérmico', // varmholdsmasse
'ingots':'lingotes', // støpeblokker
'billets':'palanquillas', // emner
'rebar':'varilla', // armeringsstål / armering
'wire rod':'alambrón', // valstråd
'rebar mesh':'malla de varilla', // armeringsnett
'bent rebar':'varilla doblada', // bøyd armering
'bars':'barras', // stenger
'Bessemer converter':'Convertidor Bessemer', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Horno Siemens-Martin', // Siemens-Martin-ovn
'LD (BOF) converter':'Convertidor LD (BOF)', // LD-konverter
'Electric arc furnace':'Horno de arco eléctrico', // Lysbueovn
'UHP electric arc furnace':'Horno de arco eléctrico UHP', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Horno de arco con cinta', // Båndchargert ovn
's blow':'s de soplado', // s blåsing
'MW gas':'MW de gas', // MW gass
'≈20 min':'≈20 min',
'≈8 h':'≈8 h', // ≈8 t
'≈40 min':'≈40 min',
'≈2 h':'≈2 h', // ≈2 t
'<60 min':'<60 min',
'lime/dolomite':'cal/dolomita', // kalk/dolo
'oxygen':'oxígeno', // oksygen
'coal':'carbón', // kull
'coke':'coque', // koks
'hot stoves':'estufas Cowper', // cowpere
'Coke blast furnace':'Alto horno de coque', // Koksmasovn
'Electric iron smelter':'Horno eléctrico de reducción', // Elektrisk råjernsovn
'Open hearth':'Siemens-Martin', // SM-ovn
'Ladle furnace':'Horno cuchara', // Øseovn
'Caster':'Colada', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Colada continua', // Stranggjuting
'Rolling mill':'Laminador', // Valseverk
'Electric smelter':'Horno de reducción', // El-råjernsovn
'Railway':'Ferrocarril', // Jernbane
'Conversion':'Conversión', // Omlegging
'Conversion: arc furnace':'Conversión: horno de arco', // Omlegging: lysbueovn
'UHP furnace':'Horno UHP', // UHP-ovn
'Quench line':'Temple', // Bråkjøling
'Mesh welding':'Malla soldada', // Nettverk
'Conveyor charging':'Horno de cinta', // Båndchargering
'Cut & bend':'Corte y doblado', // Klipp og bøy
'Quay':'Muelle', // Kai
'Blast furnace & Bessemer':'Alto horno y Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'El arrabio líquido y la chatarra se cargan en cajas: coladas más grandes, pero necesita cal.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'La aleación y el control de temperatura en la cuchara dan mejor calidad y mejor precio.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Oxígeno puro soplado desde arriba con una lanza. Casi todo arrabio líquido, con un poco de chatarra.',
'Same price, but 97% yield instead of about 85%.':'Mismo precio, pero 97% de rendimiento en vez de cerca del 85%.',
'Reheating furnace and rolling line: billets become rebar.':'Horno de recalentamiento y tren de laminación: las palanquillas se convierten en varilla.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Tres electrodos Söderberg y techo cerrado. El coque solo es el agente reductor: la energía es electricidad.',
'The train pays more per tonne than the truck.':'El tren paga más por tonelada que el camión.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'La planta de arrabio cierra. El acero se hace con chatarra en un horno de arco eléctrico.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Paneles refrigerados por agua, un gran transformador, lanzas de O₂ e inyección de carbón.',
'Quenching gives B500 rebar without expensive alloys.':'El temple da varilla B500 sin aleaciones caras.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Bloque acabador, cabezal formador de espiras y cinta de enfriamiento. Con su propio camión.',
'Wire rod is welded into rebar mesh.':'El alambrón se suelda para hacer malla de varilla.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Carga continua por un túnel de precalentamiento, con baño plano.',
'Rebar cut and bent to order for each building project.':'Varilla cortada y doblada a medida para cada obra.',
'Ships pay the best price, for export.':'Los barcos pagan el mejor precio, para exportación.', // Skip gir best pris for eksport.
'More charging boxes':'Más cajas de carga', // Flere chargeringskasser
'Faster charging conveyor':'Cinta de carga más rápida', // Raskere chargeringsbånd
'Wall-mounted injectors':'Inyectores de pared', // Veggmonterte injektorer
'Door lance manipulator':'Manipulador de la lanza de puerta', // Dørlansemanipulator
'Bigger charging belt':'Cinta de carga más grande', // Større chargeringsbånd
'Ready for the next heat':'Listo para la próxima colada', // Klar for neste charge
'The ladle crane is on its way':'La grúa de cuchara está en camino', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Listo: una carga completa espera al horno', // Klar – full charge til ovnen
'The torpedo car is on its way':'El vagón torpedo está en camino', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Capacidad máxima: aquí todo está al máximo', // Full kapasitet – alt her er maks oppgradert
'maglev':'maglev',
'Zoom in to see and buy upgrades':'Acerca la vista para ver y comprar mejoras', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'LIMPIAR', // VASK
'The cleaning crew is on its way: {0}':'El equipo de limpieza va en camino: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Planta ordenada: +3% de ingresos por 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'La planta está limpia', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'La planta trabaja al <b>{0}%</b> de lo que puede dar el horno',
'Held back by <b class="bad">{0}</b>':'La frena: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Frena la planta: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Compra <b>{0}</b> ({1}) y se resuelve este cuello de botella.',
'Go there':'Ir allí', // Gå dit
'Everything runs, but {0} is waiting':'Todo funciona, pero está en espera: {0}', // Alt går, men {0} venter
'Everything flows':'Todo fluye', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Ahorra para la próxima construcción: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Mejora el horno para hacer más acero.', // Oppgrader ovnen for å lage mer stål.
'holding back':'frena', // bremser
'running fine':'va bien', // går fint
'Buy {0}':'Comprar {0}', // Kjøp {0}
'YOU':'TÚ', // DEG
'The numbers are tonnes per minute out of each station.':'Las cifras son toneladas por minuto a la salida de cada estación.',
'Product or money':'Producto o dinero', // Produkt eller penger
'Simple':'Simple', // Enkel
'Tiles':'Bloques', // Fliser
'Works':'Planta', // Verket
'Line':'Línea', // Linje
'Flow width':'Ancho del flujo', // Flytbredde
'Load':'Carga', // Belastning
'Got it':'Entendido', // Skjønner
'You carry {0} of {1}':'Llevas {0} de {1}', // Du bærer {0} av {1}
'{0} t in all':'{0} t en total', // {0} t til sammen
'Hide':'Ocultar', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Los puntos muestran cómo va cada estación: verde, va bien; amarillo, espera algo; rojo, frena toda la planta. La tarjeta de arriba te dice qué hacer.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Un bloque por estación, en el orden que sigue el acero. La barra muestra cuánta capacidad se usa.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Las naves están donde están en la planta. El color muestra su estado, las líneas muestran por dónde va el acero y el punto eres tú.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Las líneas gruesas significan mucho flujo. Cambia entre producto y dinero arriba.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'El río es el acero que pasa por la línea: cuanto más ancho, más pasa. Donde se estrecha está el cuello de botella.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Una barra llena significa que la estación trabaja al máximo. Casi vacía significa que espera algo de una estación anterior.',
'The cleaning crew washes {0} halls':'El equipo de limpieza lava {0} naves', // Vaskelaget vasker {0} haller
'Boss':'Jefe', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Los jefes recorren la planta con su portapapeles. No trabajan, pero lo vigilan todo.',
'Not enough money ({0})':'No alcanza el dinero ({0})', // For lite penger ({0})
'Cleans every {0} min':'Limpia cada {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'La planta nueva empieza en el nivel {0}', // Det nye anlegget starter på nivå {0}
'pcs':'uds.', // stk
'+{0}% speed':'+{0}% de velocidad', // +{0} % fart
'+{0}% capacity':'+{0}% de capacidad', // +{0} % kapasitet
'+{0}% scrap':'+{0}% de chatarra', // +{0} % skrap
'Fetches by itself':'Recoge sola', // Henter selv
'boxes':'cajas', // kasser
'+{0}% box':'+{0}% de caja', // +{0} % kasse
'+{0}% bucket':'+{0}% de cesta', // +{0} % kurv
'−{0}% time':'−{0}% de tiempo', // −{0} % tid
'Taps the furnace for you':'Vacía el horno por ti', // Tapper ovnen for deg
'ladles':'cucharas', // øser
'Empties by itself':'Se vacía sola', // Tømmer selv
'Refills by itself':'Se rellena solo', // Fyller selv
'Build the plant':'Construir la planta', // Bygg anlegget
'+{0}% O₂':'+{0}% de O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0}% de kWh/t', // −{0} % kWh/t
'Faster set-up':'Preparación más rápida', // Raskere oppsett
'Less crop loss':'Menos despunte', // Mindre kapp
'+{0}% yield':'+{0}% de rendimiento', // +{0} % utbytte
'Sequence casting':'Colada en secuencia', // Sekvensstøping
'Moves by itself':'Se mueve solo', // Flytter selv
'Roller table':'Camino de rodillos', // Rullebane
'+{0}% price':'+{0}% de precio', // +{0} % pris
'+{0}% all buyers':'+{0}% en todos los compradores', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0}% de laminación', // +{0} % valsefart
'+{0}% power':'+{0}% de potencia', // +{0} % effekt
'+{0}% hot metal':'+{0}% de arrabio líquido', // +{0} % råjern
'+{0}% ore':'+{0}% de mineral', // +{0} % malm
'cars':'carros', // vogner
'{0} → {1}% iron':'{0} → {1}% de hierro', // {0} → {1} % jern
'Hot metal':'Arrabio líquido', // Råjern
'Casting':'Colada', // Støping / Støper
'Mill program':'Programa de laminación', // Valseprogram
'Auto':'Auto',
'Ingots':'Lingotes', // Blokk / Støpeblokker
'Both':'Ambos', // Begge
'Melt shop':'Acería', // Stålverk
'Sale':'Venta', // Salg
'ONWARD':'SEGUIR', // VIDERE
'Build: {0}':'Construir: {0}', // Bygg: {0}
'New Mill':'Planta nueva', // Nytt verk
'Helpers {0} of {1}':'Ayudantes {0} de {1}', // Hjelpere {0} av {1}
'MAX':'MÁX.', // MAKS
'Level {0}/{1}':'Nivel {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Fase {0} · nueva estación', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} de experiencia', // +{0} ekspertise
'Earn {0} in total':'Gana {0} en total', // Tjen {0} totalt
'TAP':'VACIAR', // TRYKK / TAPP
'NEXT':'PRÓXIMO', // NESTE
'READY':'LISTO', // KLAR
'The charging area is full':'La zona de carga está llena', // Chargeringen er full
'Nowhere to deliver':'No hay dónde entregar', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Olla de escoria llena: ¡el horno está parado!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C: ¡LISTO!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'¡Listo para vaciar! Ve a VACIAR', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Colada {0}: {1} t de acero', // Charge {0}: {1} t stål
'Quality ×{0}':'Calidad ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Acero perdido en los canales: −{0}%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} lingotes', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'La grúa de mineral ya recoge el mineral sola.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'La grúa de chatarra ya recoge la chatarra sola.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0}: ¡comprado!', // {0} – kjøpt!
'New furnace: {0}!':'Nuevo horno: ¡{0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Sin energía externa: la oxidación da el calor',
'tap-to-tap {0} in real life':'de colada a colada: {0} en la vida real', // tap-til-tap {0}
'needs {0}':'necesita {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'La carga: {0}–{1}% de arrabio líquido; el resto, chatarra',
'New iron furnace: {0}!':'Nuevo horno de arrabio: ¡{0}!', // Ny råjernsovn: {0}!
'{0} is built!':'{0}: ¡construcción lista!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'La conversión: la planta de arrabio cierra. Desde ahora, chatarra y arco eléctrico',
'{0} pig iron are ready for sale at the ore train':'{0} de arrabio listos para vender en el tren de mineral',
'The ore helpers get new jobs · +{0} refunded':'Los ayudantes de mineral cambian de trabajo · +{0} de reembolso', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'¡Planta nueva! Ingresos ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Nueva partida iniciada', // Nytt spill startet
'No empty ladle under the tap':'No hay cuchara vacía bajo la piquera', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Falta una cuchara vacía bajo la piquera', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'¡Nivel {0} de la planta! Bono +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'La grúa vuelve a funcionar sola', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Manejas: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Mientras no estabas: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'¡Planta nueva! Ahora empiezas desde el mineral: alto horno, vagones torpedo y un convertidor Bessemer.',
'Starting bonus from your previous mill: +{0}':'Bono inicial de tu planta anterior: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Fase 1: alto horno y convertidor Bessemer', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Toca cualquier cosa para ver una explicación', // Trykk på hva som helst for en forklaring
'All rights reserved':'Todos los derechos reservados', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Mantén el dedo sobre algo para ver una explicación', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Toca para caminar · desliza para mirar alrededor', // Trykk for å gå · sveip for å se deg rundt
'presents':'presenta', // presenterer
'Drag anywhere to walk':'Arrastra en cualquier parte para caminar', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Cuello de botella: chatarra para el horno', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Caja de chatarra llena (algo de chatarra para enfriar)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Carga llena', // Chargering full
'Bottleneck: ladle ({0})':'Cuello de botella: cuchara ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Cuello de botella: cuchara', // Flaskehals: øse
'ingot casting':'colada de lingotes', // blokkstøping
'caster':'colada continua', // streng
'ladle furnace':'horno cuchara', // øseovn
'queue':'cola', // kø
'crane':'grúa', // kran
'Ready – step on TAP':'Listo: ve a VACIAR', // Klar – gå på TAPP
'Bottleneck: {0}':'Cuello de botella: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Cuello de botella: falta {0}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Esperando electrodos', // Venter på elektroder
'Hot metal goes to sale (switch)':'El arrabio líquido va a la venta (selector)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Esperando arrabio líquido', // Venter på råjern
'Bottleneck: the furnace':'Cuello de botella: el horno', // Flaskehals: ovnen
'Waiting for scrap':'Esperando chatarra', // Venter på skrap
'Waiting for an empty ladle':'Esperando una cuchara vacía', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Cuello de botella: esperando cuchara', // Flaskehals: venter på øse
'Charging':'Cargando', // Chargerer
'Refining':'Afinando', // Raffinerer
'Tapping soon':'Vaciado en breve', // Tapper snart
'Tapping':'Vaciando', // v§Tapper
'Blowing':'Soplando', // Blåser
'Switch: hot metal to sale':'Selector: arrabio líquido a la venta', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Cuello de botella: mineral para el horno', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Cuello de botella: vagones torpedo', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Cuello de botella: potencia del horno (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Cuello de botella: el alto horno', // Flaskehals: masovnen
'Waiting for ore':'Esperando mineral', // Venter på malm
'Surplus is cast into pig iron':'El sobrante se cuela como arrabio', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Esperando un vagón torpedo', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min de arrabio líquido', // {0} t/min råjern
'Missing {0}':'Falta {0}', // Mangler {0}
'Supply OK':'Suministro OK', // Nok forsyning
'Missing {0} plant':'Falta la planta: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Cuello de botella: la grúa de cuchara', // Flaskehals: øsekranen
'Treating':'Tratando', // Behandler
'Bottleneck: ladle furnace':'Cuello de botella: horno cuchara', // Flaskehals: øseovn
'Waiting for steel':'Esperando acero', // Venter på stål
'No moulds!':'¡Faltan lingoteras!', // Mangler kokiller!
'Bottleneck: ingot casting':'Cuello de botella: colada de lingotes', // Flaskehals: blokkstøping
'Bottom pouring':'Colando por el fondo', // Stigstøper
'The switch is set to Caster':'El selector está en Colada', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto: el acero va a la colada continua', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto: toma el sobrante', // Auto: tar overskuddet
'ladle car':'carro de cuchara', // øsevogn
'Ladle car on its way':'Carro de cuchara en camino', // Øsevogna kommer
'Under the tap – filling':'Bajo la piquera: llenando', // Under tappen – fylles
'Under the tap – ready':'Bajo la piquera: lista', // Under tappen – klar
'Under the tap':'Bajo la piquera', // Under tappen
'To the ladle furnace':'Hacia el horno cuchara', // Kjører til øseovnen
'In the ladle furnace':'En el horno cuchara', // I øseovnen
'To the ladle stand':'Hacia el soporte de cucharas', // Kjører til øsestolen
'Picking up an empty ladle':'Recogiendo una cuchara vacía', // Henter tom øse
'Empty ladle to the tap':'Cuchara vacía hacia la piquera', // Kjører tom øse til tappen
'{0} % busy':'{0}% en uso', // {0} % i bruk
'on the ladle stand':'en el soporte de cucharas', // på øsestolen
'on the ladle car':'en el carro de cuchara', // på øsevogna
'Bottleneck: strands':'Cuello de botella: líneas de colada', // Flaskehals: strenger
'Casting · {0} strands':'Colando · {0} líneas', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Colando · {0} líneas · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} de {1} líneas · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Velocidad de colada {0} m/min ({1}% del máx.)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Esperando la grúa de cuchara', // Venter på øsekranen
'The switch is set to Ingots':'El selector está en Lingotes', // Bryteren står på Blokk
'Bottleneck':'Cuello de botella', // Flaskehals
'Mill program: Rebar':'Programa de laminación: Varilla', // Valseprogram: Armering
'Mill program: Wire rod':'Programa de laminación: Alambrón', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Las palanquillas van a la venta (menú)', // Emner går til salg (meny)
'Carry {0} here':'Trae {0} aquí', // Bær {0} hit
'Waiting for {0}':'Esperando {0}', // Venter på {0}
'the skip':'el skip', // skipet
'the ore train':'el tren de mineral', // malmtoget
'the charging area':'la zona de carga', // chargeringen
'the electrode rack':'el soporte de electrodos', // elektrodestativet
'the bottom plate':'la placa base', // bunnplata
'the mould store':'el almacén de lingoteras', // kokillelageret
'the slag yard':'el patio de escoria', // slaggplassen
'the truck':'el camión', // lastebilen
'truck 2':'el camión 2', // lastebil 2
'the train':'el tren', // toget
'the quay':'el muelle', // kaia
'the reheating furnace':'el horno de recalentamiento', // gjennomvarmingsovnen
'the mesh welder':'la soldadora de mallas', // nettverket
'cut & bend':'corte y doblado', // klipp og bøy
'Carry {0} to {1}':'Lleva {0} hasta {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'Al alto horno le falta mineral', // Masovnen mangler malm
'The furnace is out of scrap':'Al horno le falta chatarra', // Ovnen mangler skrap
'The furnace is out of electrodes':'Al horno le faltan electrodos', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Recoge {0} en el patio de mineral', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Recoge {0} en la pila de chatarra', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Recoge {0} en el almacén de lingoteras', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Recoge {0} en la placa base', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Recoge {0} de la olla de escoria', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Recoge {0} en el almacén', // Hent {0} fra lageret
'Fetch {0}':'Recoge {0}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Ve a <span>VACIAR</span> para vaciar el horno', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Vende los lingotes en el <span>camión</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Pon las lingoteras en la <span>placa base</span>',
'Carry hot moulds to the <span>mould store</span>':'Lleva las lingoteras calientes al <span>almacén de lingoteras</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Pon el mineral en el <span>skip</span>: sube hasta el alto horno',
'Put the scrap in the <span>{0}</span>':'Pon la chatarra aquí: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'caja de chatarra', // skrapkassa
'charging boxes':'cajas de carga', // chargeringskassene
'Pick up the <span>ingots</span>':'Recoge los <span>lingotes</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Colada por el fondo: ¡el acero sube en las lingoteras!',
'The stripper crane lifts off the moulds':'La grúa de desmoldeo saca las lingoteras', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Los lingotes se solidifican…', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Recoge mineral en el <span>patio de mineral</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Recoge chatarra en la <span>pila de chatarra</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'¡El acero cae en la cuchara!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'El convertidor se inclina: entran la chatarra y el <span>arrabio líquido</span>',
'The converter blows air through the hot metal … <span>{0} °C</span>':'El convertidor sopla aire a través del arrabio… <span>{0} °C</span>',
'Taking a sample …':'Tomando una muestra…', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Esperando <span>arrabio líquido</span> del alto horno ({0} t listas)',
'Refining … <span>{0} °C</span>':'Afinando… <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'El horno está fundiendo… <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'El horno de espera aguarda acero de la planta',
'The induction furnace is waiting for iron plates':'El horno de inducción espera placas de hierro',
'The holding furnace is filling … <span>{0} %</span>':'El horno de espera se llena… <span>{0}%</span>',
'Goal: <span>New Mill</span> is ready':'Meta: <span>Planta nueva</span> disponible', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Meta: gana {0} → <span>Planta nueva</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Meta: construye <span>{0}</span>. Ve a la casilla',
'Goal: earn {0} → <span>{1}</span>':'Meta: gana {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'El horno está listo: ve a VACIAR', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'¡La olla de escoria está llena! Primero: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'¡El horno está parado!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'La olla de escoria está llena: lleva escoria al patio de escoria',
'fixes the bottleneck':'arregla el cuello de botella', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Nueva estación construida. Mejórala: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Compra: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Recoge {0} en {1}', // Hent {0} ved {1}
'Next: {0} – {1}':'Próximo: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'¡Todo construido! Gana todo lo que puedas.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Fase {0} · Nivel {1}', // Fase {0} · Nivå {1}
'charging':'cargando', // chargerer
'blowing {0}%':'soplando {0}%', // blåser {0} %
'waiting for hot metal':'esperando arrabio', // venter på råjern
'refining':'afinando', // raffinerer
'tapping soon':'vaciado en breve', // tapper snart
'tapping':'vaciando', // tapper
'hot metal {0} t':'arrabio {0} t', // råjern {0} t
'Release {0}':'Soltar: {0}', // Slipp {0}
'Drive {0}':'Manejar: {0}', // Styr {0}
'scrap crane':'grúa de chatarra', // skrapkran
'ore crane':'grúa de mineral', // malmkran
'ladle crane':'grúa de cuchara', // øsekran
'magnet crane':'grúa de imán', // magnetkran
'double load':'carga doble', // dobbel last
'faster':'más rápido', // raskere
'Sound':'Sonido', // Lyd
'Machines & footsteps':'Máquinas y pasos', // Maskinlyd og skritt
'Vibration':'Vibración', // Vibrasjon
'On':'Sí', // På
'Off':'No', // Av
'Automatic transport: onward or sale':'Transporte automático: seguir o vender', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Los ayudantes entregan en', // Hjelpere leverer til
'Best price':'Mejor precio', // Beste pris
'Truck':'Camión', // Lastebil
'Train':'Tren', // Tog
'Prices per tonne (truck)':'Precios por tonelada (camión)', // Priser per tonn (lastebil)
'Statistics':'Estadísticas', // Statistikk
'Reset the game':'Reiniciar el juego', // Nullstill spillet
'Reset':'Reiniciar', // Nullstill
'Delete everything?':'¿Borrar todo?', // Slette alt?
'Yes, delete':'Sí, borrar', // Ja, slett
'Cancel':'Cancelar', // Avbryt
'Menu':'Menú', // Meny
'Zoom out':'Alejar', // Zoom ut
'Zoom in':'Acercar', // Zoom inn
'Hot metal → melt shop':'Arrabio líquido → acería', // Råjern → stålverket
'Billets → reheating':'Palanquillas → recalentamiento', // Emner → gjennomvarming
'Rebar → cut & bend':'Varilla → corte y doblado', // Armering → klipp og bøy
'Quench → cut & bend':'Temple → corte y doblado', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Alambrón → malla soldada', // Valstråd → nettverk
'Onward':'Seguir', // Videre
'special steel':'acero especial', // spesialstål
'locked':'bloqueado', // låst
'Delivering to the {0} now · ×{1} the truck price':'Ahora se entrega en: {0} · ×{1} del precio del camión',
'truck':'camión', // lastebil
'train':'tren', // tog
'quay':'muelle', // kai
'Play time':'Tiempo de juego', // Spilletid
'Furnace':'Horno', // Ovn
'{0} t made':'{0} t producidas', // {0} t laget
'Heats tapped':'Coladas vaciadas', // Charger tappet
'Scrap melted':'Chatarra fundida', // Skrap smeltet
'Billets':'Palanquillas', // Emner
'Ingot yield':'Rendimiento en lingotes', // Utbytte blokk
'Sold':'Vendido', // Solgt / Selges
'Income':'Ingresos', // Inntekt
'Earned in total':'Ganado en total', // Tjent totalt
'Expertise':'Experiencia', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Necesitas más ingresos en esta planta. Gana <b>{0}</b> en total para tu primer punto de experiencia.',
'Start a New Mill?':'¿Empezar una planta nueva?', // Start nytt verk?
'Start New Mill':'Empezar planta nueva', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Construyes una planta siderúrgica desde cero. Recibes <b>+{0} de experiencia</b>: todos los ingresos pasan a <b>×{1}</b> para siempre.<br>El dinero, las estaciones y las mejoras se reinician.',
'How to play':'Cómo jugar', // Slik spiller du
'Show':'Ver', // Vis
'Start':'Empezar',
'Share anonymous play stats':'Compartir datos de juego anónimos', // Del anonym spillstatistikk
'Feedback':'Comentarios', // Tilbakemelding
'Send':'Enviar',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Te haces cargo de una pequeña planta de arrabio: un alto horno de coque y un convertidor Bessemer.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Lleva mineral y chatarra, párate en las casillas para comprar mejoras y contrata ayudantes.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Haz crecer la planta a lo largo de más de dos siglos de acero: desde 1880 hasta la Luna y los asteroides.',
'MAP':'MAPA', // KART
'Map':'Mapa', // Kart
'Map of the line':'Mapa de la línea', // Kart over linja
'Map of the production line':'Mapa de la línea de producción', // Kart over produksjonslinja
'Map view':'Vista del mapa', // Kartvisning
'Product flow':'Flujo de producto', // Produktflyt
'Money flow':'Flujo de dinero', // Pengeflyt
'Close the map':'Cerrar el mapa', // Lukk kartet
'Close':'Cerrar', // Lukk
'The line from scrap to sale':'La línea de la chatarra a la venta', // Linja fra skrap til salg
'Fit the map':'Ajustar el mapa', // Tilpass kartet
'Ore yard':'Patio de mineral', // Malmlager
'Iron furnace':'Horno de arrabio', // Råjernsovn
'Lime / dolo':'Cal / dolomita', // Kalk / dolo
'Scrap yard':'Patio de chatarra', // Skrapplass
'Ingot casting':'Colada de lingotes', // Blokkstøping
'Reheating':'Recalentamiento', // Gjennomvarming
'LD (BOF)':'LD (BOF)', // kart§LD
'EAF':'H. DE ARCO', // kart§EAF
'UHP EAF':'ARCO UHP', // kart§UHP EAF
'BLAST FURN.':'ALTO HORNO', // kart§MASOVN
'EL. SMELTER':'H. REDUCCIÓN', // kart§EL-RÅJERN
'Ore':'Mineral', // Malm
'Hot metal (liquid)':'Arrabio líquido', // Råjern (flytende)
'Scrap':'Chatarra', // Skrap
'Liquid steel':'Acero líquido', // Flytende stål
'Slag':'Escoria', // Slagg
'closed':'cerrado', // nedlagt
'next build':'próxima construcción', // neste bygg
'next · {0}':'próximo · {0}', // neste · {0}
'{0} to run':'{0} de operación', // {0} drift
'out {0} t/min':'salen {0} t/min', // ut {0} t/min
'bottleneck':'cuello de botella', // flaskehals
'truck · train · quay':'camión · tren · muelle', // bil · tog · kai
'truck · train':'camión · tren', // bil · tog
'per min':'por min',
'not built':'sin construir', // ikke bygget
'BOTTLENECK':'CUELLO DE BOTELLA', // FLASKEHALS
'WAITING':'ESPERANDO', // VENTER
'measured · rolling average · per game minute':'medido · promedio móvil · por minuto de juego', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Ingresos <b>{0}</b> · Fundiendo <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'sin cuello de botella', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Cuello de botella: {0} (muy poca capacidad)', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'La planta de arrabio cerró con la conversión. Ahora el acero se hace con chatarra.',
'{0} pig iron are left for sale.':'Quedan {0} de arrabio por vender.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Próxima construcción: <b>{0}</b> · {1}. Se construye en la casilla del terreno.',
'Capacity':'Capacidad', // Kapasitet
'{0} t/min of steel':'{0} t/min de acero', // {0} t/min stål
'Furnace wants':'El horno pide', // Ovnen vil
'{0} t/min while melting':'{0} t/min mientras funde', // {0} t/min når den smelter
'Avg. use':'Uso medio', // Snitt bruk
'Running cost':'Costo de operación', // Drift
'{0} · paid once':'{0} · se paga una vez', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Mientras el horno funde o sopla, necesita más de lo que da la planta, así que va más lento. El promedio es menor porque el horno también carga y vacía. Mejora la planta hasta al menos {0} t/min.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'La planta le sigue el ritmo al horno. El promedio es menor que la capacidad porque el horno también carga y vacía.',
'nothing yet':'nada todavía', // ingenting ennå
'Total':'Total', // Sum
'{0} · {1} from {2}':'{0} · {1} de {2}', // {0} · {1} fra {2}
'missing':'falta', // mangler
'In':'Entra', // Inn
'Out':'Sale', // Ut
'Value in {0} → out {1}':'Valor: entra {0} → sale {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Uso', // Utnyttelse
'Helpers':'Ayudantes', // Hjelpere
'{0} of {1}':'{0} de {1}', // {0} av {1}
'Upgr.':'Mejoras', // Oppgr.
'can be bought':'se puede comprar', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Cada mejora tiene su propia casilla en la estación: tú eliges el orden. Bloqueado = llega con un horno posterior o una construcción nueva.',
'BUCKET':'CESTA', // KURV
'BOXES':'CAJAS', // KASSER
'SCRAP':'CHATARRA', // SKRAP
'BELT':'CINTA', // BÅND
'AUTO':'AUTO',
'ORE':'MINERAL', // MALM
'TRAIN':'TREN', // TOG
'QUAY':'MUELLE', // KAI
'SLAG':'ESCORIA', // SLAGG
'PLATE':'PLACA',
'BILLETS':'PALANQUILLAS', // EMNER
'COILS':'BOBINAS', // KVEILER
'BARS':'BARRAS', // STENGER
'ELECTRODES':'ELECTRODOS', // ELEKTRODER
'RUNNER BRICKS':'LADRILLOS', // KANALSTEIN
'HOT-TOP':'POLVO EXO', // HETTEPULVER
'Runner bricks ready':'Ladrillos de canal listos', // Kanalstein klar
'Laying runners …':'Armando los canales…', // Murer kanaler …
'MOULDS · {0} ready':'LINGOTERAS · {0} listas', // KOKILLER · {0} klare
'{0} cooling':'{0} enfriándose', // {0} kjøles
'{0} hot':'{0} calientes', // {0} varme
'HOT METAL':'ARRABIO LÍQ.', // RÅJERN
'COKE IS BOUGHT IN':'EL COQUE SE COMPRA FUERA', // KOKS KJØPES INN
'COLD BLAST':'VIENTO FRÍO', // KALDBLÅST
'SKIP':'SKIP',
'CRANE DRIVER':'GRUISTA', // KRANFØRER
'OPERATOR':'OPERADOR', // OPERATØR
'TAPPER':'HORNERO',
'STOPPED':'PARADO', // STOPP
'TAPPING':'VACIANDO', // v§TAPPER
'BOILING':'HIRVIENDO', // KOKER
'SAMPLE':'MUESTRA', // PRØVE
'HEATING':'CALENTANDO', // VARMER
'SUPPLY':'SUMINISTRO', // FORSYNING
'CHARGING':'CARGANDO', // CHARGERER
'BLOWING':'SOPLANDO', // BLÅSER
'MELTING':'FUNDIENDO', // SMELTER
'IRON?':'¿ARRABIO?', // RÅJERN?
'LOADING':'CARGANDO', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'Conv. LD', // fase§LD-konverter
'El. smelter':'H. reducción', // fase§El-råjernsovn
'next: {0}':'próximo: {0}', // neste: {0}
'{0} of {1} t/min':'{0} de {1} t/min', // {0} av {1} t/min
'paid {0}':'pagado {0}', // betalt {0}
'Now: {0}':'Ahora: {0}', // Nå: {0}
'Filled {0}/{1} t':'Llenado {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Precio: camión ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} por recoger', // {0} å hente
'{0} of {1} electrodes':'{0} de {1} electrodos', // {0} av {1} elektroder
'Moulds {0}/{1}':'Lingoteras {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} listas · {1} enfriándose', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Cola {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Olla de escoria {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} en almacén', // {0} på lager
'{0} cars':'{0} carros', // {0} vogner
'{0} car':'{0} carro', // {0} vogn
'Needs {0}.':'Necesita {0}.', // Trenger {0}.
'in the furnace {0} t':'en el horno {0} t', // i ovnen {0} t
'scrap bucket':'cesta de chatarra', // skrapkurv
'Charging conveyor':'Cinta de carga', // Chargeringsbånd
'waiting':'esperando', // venter
'filling':'llenando', // fylles
'waiting for the crane':'esperando la grúa', // venter på kranen
'being lifted':'en izada', // løftes
'in the ladle furnace':'en el horno cuchara', // i øseovnen
'on the ladle turret':'en la torre de cucharas', // på øsetårnet
'casting':'colando', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Zona de juego de Molten Mill. Arrastra o usa las flechas para caminar. Párate en las casillas para comprar. Toca las cosas para ver una explicación.',
'CLEARED SITE':'TERRENO DESPEJADO', // RYDDET TOMT
'Cleared site':'Terreno despejado', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Aquí hubo una planta antigua. Se desmontó y se arregló el terreno: césped, árboles y bancos en la época del acero, un campo solar en el futuro. Ahora aquí no funciona nada.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Los hornos antiguos se desmontaron y los terrenos quedaron despejados · +{0} t de chatarra',
'Paid back for demolition · +{0}':'Devolución por demolición · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Oferta de contrato', // Kontrakttilbud
'Reward {0}':'Recompensa {0}', // Belønning {0}
'reputation':'reputación', // omdømme
'Decline':'Rechazar', // Avslå
'Accept':'Aceptar', // Godta
'Deliver {0} t of {1} within {2} min':'Entrega {0} t de {1} en {2} min', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Urgente: {0} t de {1} en {2} min', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Envía {0} t por mar en {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Enviado por mar', // Skipet ut
'Contract complete!':'¡Contrato cumplido!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 de reputación · ahora {0} (+{1}% en precios de venta)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Contrato vencido, sin multa', // Kontrakten gikk ut – ingen straff
'Reputation':'Reputación', // Omdømme
'sale prices':'precios de venta', // salgspris
'Contracts':'Contratos', // Kontrakter
'MOON BASE':'BASE LUNAR', // MÅNEBASE
'ASTEROID REFINERY':'REFINERÍA DE ASTEROIDES', // ASTEROIDERAFFINERI
'MAGLEV':'MAGLEV',
'Strip casting':'Colada de banda', // Båndstøping / fase§Båndstøping
'Maglev freight':'Carga maglev', // Maglev-frakt
'Moon base':'Base lunar', // Månebase
'Asteroid refinery':'Refinería de asteroides', // Asteroideraffineri
'Strip caster':'Máquina de colada de banda', // Båndstøpeanlegg
'Endless rolling':'Laminación sin fin', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Línea de laminación sin fin', // Endeløs valselinje
'Maglev':'Maglev',
'Maglev terminal':'Terminal maglev', // Maglev-terminal
'Spaceport':'Puerto espacial', // Romhavn
'Solar mirrors':'Espejos solares', // Solspeil / fase§Solspeil
'Solar mirror array':'Campo de espejos solares', // Solspeilfelt
'Asteroids':'Asteroides', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Las placas de hierro se funden en un distribuidor de inducción y se cuelan entre dos cintas de acero refrigeradas en una banda fina: directo a bobina en minutos.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Unos rodillos en la línea laminan la banda sin parar hasta su espesor final. Las bobinas más finas se venden mejor.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Cápsulas de carga con levitación magnética en un tubo de baja presión se encargan de la exportación. Todo lo vendido recibe el precio maglev.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Una plataforma de lanzamiento para naves reutilizables. Desde aquí se construye y se abastece la base lunar.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'En la Luna, el regolito se funde y se separa con electricidad: el hierro se junta en el cátodo y el oxígeno en el ánodo. El hierro se convierte en acero espacial.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Los láseres cortan un asteroide de hierro y níquel, los imanes separan el metal y la inducción lo funde: todo con energía solar.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Un enorme campo de espejos concentra la luz del sol en la refinería: los fundidores de inducción reciben un 50% más de potencia. La planta está completa.',
'Steel coil':'Bobina de acero', // Stålkveil
'Space-grade steel':'Acero espacial', // Romstål
'Asteroid nickel steel':'Acero al níquel de asteroide', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Esperando placas de la sala de tanques', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Cuello de botella: máquina de colada de banda', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Cuello de botella: distribuidor de inducción', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Cuello de botella: bobinadoras', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min de bobina de acero · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Cuello de botella: energía solar', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Cuello de botella: excavadoras de regolito', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Cuello de botella: módulos de carga', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min de acero espacial · {1} reactores', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Cuello de botella: láseres de corte', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Cuello de botella: separadores magnéticos', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Cuello de botella: fundidores de inducción', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Cuello de botella: remolcadores de vuelta', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min de acero al níquel', // {0} t/min nikkelstål
'{0} flights/min':'{0} vuelos/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Listo: esperando la base lunar', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Precio maglev: camión ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'bobinadoras', // haspler
'reactors':'reactores', // reaktorer
'+{0}% freight':'+{0}% de transporte', // +{0} % frakt
'Plates {0}/{1} t':'Placas {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} cajas de laminación', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} cajas de laminación. Próximo: laminación sin fin', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'camión · tren · muelle · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 años de acero: del Bessemer a los asteroides',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Todos los hornos que construiste siguen en pie: desde el convertidor Bessemer de 1880 hasta el horno de inducción de 2050. Ahora el hierro viene de la Luna y los asteroides.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Las placas de hierro de la sala de tanques se funden en un distribuidor de inducción y se cuelan entre dos cintas de acero refrigeradas por agua en una banda de pocos milímetros: de acero líquido a bobina en minutos.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'Esta máquina es mucho más pequeña que una colada continua normal y cuela mucho más rápido. Las bobinas de acero se pagan mejor que la varilla. La línea toma las placas antes que los carros de placas, así que compra más tanques de electrólisis.',
'The new line stands in a new area below the works. Tap to close.':'La nueva línea está en una zona nueva, debajo de la planta. Toca para cerrar.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Las cápsulas de carga flotan sobre imanes en un tubo de baja presión, casi sin resistencia del aire. Miles de contenedores al día, y sin rieles que se desgasten.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Toda la exportación va ahora en maglev, a mejor precio que en barco. Las cápsulas más rápidas y el vacío del tubo lo suben aún más.',
'The sales truck now takes the goods to the terminal. Tap to close.':'El camión de venta lleva ahora la mercancía a la terminal. Toca para cerrar.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'En la Luna se excava y se funde regolito. La electricidad separa la roca fundida: el hierro y el silicio se juntan en el cátodo, el oxígeno sube en el ánodo.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'El hierro se convierte en acero espacial para obras en órbita, y el oxígeno en propelente para cohetes. Los módulos de carga llevan el acero al puerto espacial.',
'The base is run from the lunar operations room. Tap to close.':'La base se maneja desde la sala de operaciones lunares. Toca para cerrar.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Los láseres cortan un asteroide de hierro y níquel. Los imanes separan el metal de la roca y los fundidores de inducción lo convierten en acero al níquel.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Todo funciona con energía solar. Los remolcadores de vuelta traen el metal a casa. Construye el campo de espejos solares para completar la planta.',
'The refinery is run from the asteroid operations room. Tap to close.':'La refinería se maneja desde la sala de operaciones del asteroide. Toca para cerrar.',
'Battery saver':'Ahorro de batería', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 cuadros por segundo y una imagen un poco menos nítida. La batería dura más.',
// ---- menus and cards ----
'MARS':'MARTE',
'Travel':'Viajar',
'City ship':'Nave ciudad',
'income':'ingresos',
'Production route':'Ruta de producción',
'Buy pads – what they mean':'Qué significan las casillas',
'Double income forever':'Ingresos dobles para siempre',
'Buy':'Comprar',
'✓ Owned':'✓ Comprado',
'Restore purchases':'Restaurar compras',
'Restore':'Restaurar',
'Privacy choices (ads)':'Opciones de privacidad (anuncios)',
'Open':'Abrir',
'Your stats':'Tus datos',
'Language':'Idioma',
'Zoom':'Zoom',
'Backup & restore code':'Copia de seguridad y código',
'Goal: fly to <b>Mars</b>':'Meta: vuela a <b>Marte</b>',
'The ship is ready at the spaceport':'La nave está lista en el puerto espacial',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Tú eliges adónde va el acero. Cámbialo aquí: algunas opciones también tienen un selector verde en la planta.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Más adelante podrás elegir adónde va el acero. Las opciones aparecerán aquí.',
'NEW':'NUEVO',
'You can choose the production route':'Puedes elegir la ruta de producción',
'New choice: {0}':'Nueva opción: {0}',
'You decide where the steel goes.':'Tú decides adónde va el acero.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Cámbialo cuando quieras en el menú, en <b>Producción</b>, o párate en el selector verde de la planta.',
'Change it any time in the menu under <b>Production</b>.':'Cámbialo cuando quieras en el menú, en <b>Producción</b>.',
'Show me':'Ver dónde',
'Later':'Más tarde',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Lo que se mueve: el marco de guiones gira despacio alrededor de cada casilla sin terminar. Solo el anillo amarillo (puedes comprar) late, y PRÓXIMO parpadea suavemente. Si en una casilla solo se mueve el marco, todavía no se puede comprar.',
// ---- Mars ----
'Better everything {0}':'Todo mejor {0}',
'Mars: {0}':'Marte: {0}',
'Mars: {0}!':'Marte: ¡{0}!',
'Everything on Mars is 40 % faster':'Todo en Marte va un 40% más rápido',
'Goal reached: {0} people':'Meta lograda: {0} personas',
'{0} people live on Mars! +{1} rare metal':'¡{0} personas viven en Marte! +{1} de metal raro',
'The rover found: {0}':'El róver encontró: {0}',
'The rover is back':'El róver volvió',
'+{0} rare metal':'+{0} de metal raro',
'{0}× {1}':'{0}× {1}',
'Robots work while you are away. Get the Ore line and the Steel line':'Los robots trabajan mientras no estás. Consigue la Línea de mineral y la Línea de acero',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> de acero en Marte',
'<b>+{0}</b> steel':'<b>+{0}</b> de acero',
'<b>+{0}</b> people':'<b>+{0}</b> personas',
'Back on Mars':'De vuelta en Marte',
'Mars worked for {0} while you were away:':'Marte trabajó {0} mientras no estabas:',
'While you were away:':'Mientras no estabas:',
'OK':'OK',
'Welcome to Mars!':'¡Te damos la bienvenida a Marte!',
'Money is no use here. Build with what you find':'Aquí el dinero no sirve. Construye con lo que encuentres',
'+{0} steel':'+{0} de acero',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'¡Paneles limpios! Todo en Marte va ×2 durante 90 segundos',
'Rover':'Róver',
'Call a ship':'Llamar una nave',
'A ship from Earth: +{0} people and {1} rare metal':'Una nave de la Tierra: +{0} personas y {1} de metal raro',
'{0}: everything flows by itself now!':'{0}: ¡ahora todo fluye solo!',
'{0} level {1}: twice as much!':'{0}, nivel {1}: ¡el doble!',
'{0} built!':'{0}: ¡construcción lista!',
'The first people are on their way':'Las primeras personas vienen en camino',
'Carry red ore to the furnace. It becomes steel':'Lleva mineral rojo al horno. Se convierte en acero',
'Carry ice to the plant. More water, more people':'Lleva hielo a la planta. Más agua, más gente',
'Carry food to the city':'Lleva comida a la ciudad',
'Send the rover out to find new places':'Manda el róver a buscar lugares nuevos',
'Mars is about to change. Watch the ground':'Marte está a punto de cambiar. Fíjate en el suelo',
'Settlers arrive all the time now':'Ahora llegan colonos todo el tiempo',
'{0} sec':'{0} s',
'{0} hours':'{0} horas',
'The rover is out looking for something new':'El róver anda buscando algo nuevo',
'The rover is out':'El róver está fuera',
'back in {0}':'vuelve en {0}',
'Where should the rover go?':'¿Adónde va el róver?',
'Signal {0}':'Señal {0}',
'something new':'algo nuevo',
'Collect rare metal':'Buscar metal raro',
'It drives by itself, also when the game is closed.':'Se conduce solo, también con el juego cerrado.',
'Not now':'Ahora no',
'The rover is on its way':'El róver está en camino',
'Goal: build <b>{0}</b>':'Meta: construye <b>{0}</b>',
'Carry the crates here':'Trae las cajas aquí',
'{0} to go':'faltan {0}',
'Fetch crates at the ship':'Recoge cajas en la nave',
'Mars: <b>{0}</b>':'Marte: <b>{0}</b>',
'Goal: <b>{0} people</b>':'Meta: <b>{0} personas</b>',
'Tip the ore into the furnace':'Echa el mineral en el horno',
'Bring the steel to the store':'Lleva el acero al almacén',
'Tip the ice into the water plant':'Echa el hielo en la planta de agua',
'Bring the food to the city':'Lleva la comida a la ciudad',
'Fill the backpack':'Llena la mochila',
'A meteorite! Fetch the rare metal':'¡Un meteorito! Recoge el metal raro',
'Sweep the dusty panels: 2× speed':'Barre los paneles con polvo: velocidad ×2',
'Send the rover out':'Manda el róver a explorar',
'New invention: {0}':'Nuevo invento: {0}',
'Fetch the steel':'Recoge el acero',
'Fetch red ore at the mine':'Recoge mineral rojo en la mina',
'Fetch ice':'Recoge hielo',
'Fetch food for the city':'Recoge comida para la ciudad',
'Saving for {0}':'Ahorrando para {0}',
'{0} steel':'{0} de acero',
'Mars is changing by itself':'Marte está cambiando solo',
'Mars':'Marte',
'{0} people':'{0} personas',
'{0} steel/min':'{0} de acero/min',
'{0} rare metal':'{0} de metal raro',
'LANDING SITE':'LUGAR DE ATERRIZAJE',
'{0} crates':'{0} cajas',
'2× {0} s':'×2 {0} s',
'TRAVEL':'VIAJAR',
'EARTH':'TIERRA',
'Fly to Earth':'Volar a la Tierra',
'Fly to Mars':'Volar a Marte',
'{0}/min':'{0}/min',
'Carry supply crates to the ring.':'Lleva las cajas de suministros al anillo.',
'{0} of {1} crates':'{0} de {1} cajas',
'In the backpack: {0}':'En la mochila: {0}',
'{0} for ever':'{0} para siempre',
'Unknown signal':'Señal desconocida',
'Something is hidden in the dust. Send the rover to find out.':'Hay algo escondido en el polvo. Manda el róver a averiguarlo.',
'The trip takes {0}':'El viaje dura {0}',
'Everything flows by itself.':'Todo fluye solo.',
'The last step: a line that carries everything by itself.':'El último paso: una línea que lo lleva todo sola.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Robots que cargan por ti. El último nivel es una línea que lo lleva todo sola.',
'Finished':'Terminado',
'next: {0} steel':'próximo: {0} de acero',
'Each level: {0}.':'Cada nivel: {0}.',
'Every 10th level doubles it.':'Cada 10 niveles se duplica.',
'Stay on the pad to keep buying.':'Quédate en la casilla para seguir comprando.',
'Level {0} of {1}':'Nivel {0} de {1}',
'Level {0}':'Nivel {0}',
'Back in {0}':'Vuelve en {0}',
'Ready':'Listo',
'costs {0} rare metal':'cuesta {0} de metal raro',
'A ship from Earth':'Una nave de la Tierra',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Trae más gente y {0} de metal raro. Se paga con dinero de la planta en la Tierra.',
'Ready again in {0}':'Lista otra vez en {0}',
'next they need more homes':'después necesitan más casas',
'next they need more water':'después necesitan más agua',
'next they need more food':'después necesitan más comida',
'digging {0}':'excava {0}',
'drilling {0}':'perfora {0}',
'{0} water of {1}':'{0} de agua de {1}',
'Up to {0} food':'Hasta {0} de comida',
'{0} food':'{0} de comida',
'room for {0}':'espacio para {0}',
'Power {0} %':'Energía {0}%',
'too little':'muy poca',
'Up to {0} steel':'Hasta {0} de acero',
'{0} inventions':'{0} inventos',
'next step in about {0}':'próximo paso en unos {0}',
'A meteorite has landed! Fetch the rare metal':'¡Cayó un meteorito! Recoge el metal raro',
'The storm is over. Sweep the panels for 2× speed':'La tormenta pasó. Barre los paneles para ir a velocidad ×2',
'A dust storm is coming!':'¡Viene una tormenta de polvo!',
'A ship to Mars is ready at the spaceport!':'¡Una nave a Marte está lista en el puerto espacial!',
'stand here to fly':'párate aquí para volar',
'{0} h {1}':'{0} h {1}',
'GO':'YA',
'Next: twice as much':'Próximo: el doble',
'BUILD':'CONSTRUIR',
'INVENTION':'INVENTO',
'on its way':'en camino',
'ready':'listo',
'on its way back':'ya de vuelta',
'people from Earth':'personas de la Tierra',
'STORE':'ALMACÉN',
'ICE':'HIELO',
'FOOD':'COMIDA',
'Hi!':'¡Hola!',
// ---- menus and cards ----
'To Mars':'A Marte',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Quédate quieto en el anillo y la nave te lleva a Marte, donde construyes tu propia ciudad. La planta de aquí sigue funcionando mientras no estás.',
// ---- 2x income ----
'2× income while you play':'Ingresos ×2 mientras juegas',
'{0} left':'quedan {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Mira un video corto: <b>+10 minutos de ingresos ×2</b>. Mira más para sumar tiempo, hasta 2 horas.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>El reloj sigue corriendo con el juego cerrado.</b> Duplica lo que ganas mientras juegas, no el dinero ganado mientras no estás (al volver hay otro video para duplicar ese).',
'▶ Watch video (+10 min)':'▶ Ver video (+10 min)',
'Full – 2 hours saved up.':'Lleno: 2 horas acumuladas.',
'No video available right now.':'Ahora no hay ningún video disponible.',
'2× income: {0}':'Ingresos ×2: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Tienes <b>{0}</b> de ingresos ×2.<br>El tiempo restante aparece abajo a la derecha. El reloj sigue corriendo con el juego cerrado. Duplica lo que ganas mientras juegas, no el dinero ganado mientras no estás: para ese hay otro video al volver. Mira más videos para sumar tiempo (hasta 2 horas).',
'Double income – thank you!':'Ingresos dobles: ¡gracias!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Todo lo que gana tu planta cuenta doble, para siempre, y sin más anuncios a pantalla completa. Se compra una vez.',
'2× income has ended – tap ▶ 2× for more':'Se acabaron los ingresos ×2. Toca ▶ 2× para más',
'2× income has ended':'Se acabaron los ingresos ×2',
'Tip: 2× income':'Consejo: ingresos ×2',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Mira un video corto y recibe <b>ingresos ×2 por 10 minutos</b>. Mira más para sumar tiempo, hasta 2 horas.<br>Duplica lo que ganas mientras juegas. El reloj sigue corriendo al cerrar el juego.<br><br>Toca <b>▶ 2×</b> abajo a la derecha cuando quieras.',
'▶ Watch video':'▶ Ver video',
'Tip: tap ▶ 2× for double income while you play':'Consejo: toca ▶ 2× y gana el doble mientras juegas',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'¿Nos ayudas a mejorar el juego?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Comparte datos de juego anónimos: cuánto juegas, hasta dónde llegas e informes de errores. Sin nombre ni ID de publicidad. Puedes cambiarlo cuando quieras en Ajustes.',
'Yes, share':'Sí, compartir',
'No thanks':'No, gracias',
'Privacy policy':'Política de privacidad',
'Players who share can see how they compare with other players.':'Quienes comparten pueden ver cómo van frente a otros jugadores.',
'Send feedback':'Enviar comentarios',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'¿Qué te gustó? ¿Qué fue difícil, lento o no funcionó? (Sin datos personales, por favor.)',
'Thanks! Your feedback was sent.':'¡Gracias! Tus comentarios se enviaron.',
'You can read this again under Send feedback.':'Puedes volver a leerla en «Enviar comentarios».',
'Replies from Studio.grane':'Respuestas de Studio.grane',
'Reply from Studio.grane':'Respuesta de Studio.grane',
'Write back':'Responder',
'We may reply here in the game.':'Puede que te respondamos aquí, en el juego.',
'Write a few words first.':'Escribe primero unas palabras.',
'Cloud save':'Guardado en la nube',
'Your restore code':'Tu código de restauración',
'Copy code':'Copiar código',
'Code copied.':'Código copiado.',
'Write it down: ':'Anótalo: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Guarda este código en un lugar seguro. En un teléfono nuevo, abre el juego, ve a Ajustes, Copia de seguridad y código, y escríbelo ahí.',
'Moving from another phone?':'¿Vienes de otro teléfono?',
'Type the code from your other phone. This replaces the progress on this phone.':'Escribe el código de tu otro teléfono. Reemplaza el progreso de este teléfono.',
'Tap Restore again to replace the progress on this phone.':'Toca Restaurar otra vez para reemplazar el progreso de este teléfono.',
'Restoring…':'Restaurando…',
'Restored! Starting again…':'¡Restaurado! Reiniciando…',
'The code has 12 letters and numbers.':'El código tiene 12 letras y números.',
'That is the code for this phone.':'Ese es el código de este teléfono.',
'No save found with that code.':'No hay ninguna partida guardada con ese código.',
'Could not reach the server. Check your connection and try again.':'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
'Not online':'Sin conexión',
'Back':'Atrás',
'Players who share anonymous play stats also see how they compare with other players.':'Quienes comparten datos de juego anónimos también ven cómo van frente a otros jugadores.',
'Share stats':'Compartir datos',
'Nothing to compare yet.':'Todavía no hay nada que comparar.',
'Opening store…':'Abriendo la tienda…',
'Update':'Actualizar',
'Game update ready':'Actualización lista',
'New version {0} in the App Store':'Nueva versión {0} en App Store',
'New version {0} in the Google Play':'Nueva versión {0} en Google Play',
'{0} · not enough players yet':'{0} · aún no hay suficientes jugadores',
'{0} · ahead of {1}% of players':'{0} · por delante del {1}% de los jugadores',
'TAP TO SKIP':'TOCA PARA SALTAR',
'Open your phone to play':'Abre tu teléfono para jugar',
'This screen is too small for {0}':'Esta pantalla es muy pequeña para {0}',
'Your ad choices cannot be changed right now. Try again later.':'Ahora no se pueden cambiar tus opciones de anuncios. Inténtalo más tarde.',
'The video was closed too early, so there is no reward.':'El vídeo se cerró demasiado pronto, así que no hay recompensa.',
'No video is ready right now. Try again in a moment.':'Ahora no hay ningún video listo. Inténtalo en un momento.',
'Purchases restored':'Compras restauradas',
'This item is not available right now.':'Este artículo no está disponible ahora.',
'Your purchase is safe. It is added when you are back online.':'Tu compra está a salvo. Se añade cuando vuelvas a tener conexión.',
'No purchases to restore on this account.':'No hay compras que restaurar en esta cuenta.',
'Could not reach the store. Try again in a moment.':'No se pudo conectar con la tienda. Inténtalo en un momento.',
'Could not load it. Check the connection and try again.':'No se pudo cargar. Revisa la conexión e inténtalo de nuevo.',
// ---- menus and cards ----
'Time played':'Tiempo jugado',
'Era reached':'Época alcanzada',
'Heats cast':'Coladas hechas',
'Money earned in total':'Dinero ganado en total',
'IDLE · STEEL TYCOON':'IDLE · STEEL TYCOON',
'What\'s new':'Novedades',
// ---- menu: production route ----
'Steel shop':'Acería',
'The hot metal goes to the furnace and becomes steel.':'El arrabio líquido va al horno y se convierte en acero.',
'The hot metal is cast into pig iron and sold.':'El arrabio líquido se cuela en lingotes de arrabio y se vende.',
'The caster takes all the steel it can; the rest is cast into ingots.':'La colada continua toma todo el acero que puede; el resto se cuela en lingotes.',
'All steel is cast into ingots. The caster stands still.':'Todo el acero se cuela en lingotes. La colada continua está parada.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Todo el acero va a la colada continua. El foso de lingotes está parado.',
'The mill rolls rebar only.':'El laminador hace solo varilla.',
'The mill rolls rebar and wire rod in turns.':'El laminador hace varilla y alambrón por turnos.',
'The mill rolls wire rod only.':'El laminador hace solo alambrón.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Menos DRI: necesita menos potencia y cal, pero el acero es menos limpio y hay más CO₂.',
'A mix in the middle.':'Una mezcla intermedia.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Más DRI: acero más limpio y menos CO₂, pero más potencia y cal.',
'DR pellets':'Pellets RD',
'Clean pellets: less slag and power.':'Pellets limpios: menos escoria y menos potencia.',
'Blast furnace':'Alto horno',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Pellets más baratos: más pellets por contrato, pero más escoria y potencia.',
'Goes on to the next station, which makes it worth more.':'Sigue a la próxima estación, donde gana valor.',
'Sold as it is, right here.':'Se vende tal cual, aquí mismo.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Aún no alcanza el dinero',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Marco gris de guiones y precio blanco. Igual puedes pararte encima: el dinero que tienes entra y se guarda (relleno verde).',
'You can buy it':'Puedes comprarlo',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Marco amarillo, precio amarillo y un anillo amarillo que late. Detente en la casilla y quédate quieto para comprar.',
'Partly paid':'Pagado en parte',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'El relleno verde sube mientras pagas. El precio muestra lo que falta. Lo pagado se guarda si te vas: vuelve para pagar el resto.',
'Bottleneck – buy this first':'Cuello de botella: compra esto primero',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Casilla roja, marco rojo y un ! en la esquina (su letrero también es rojo): esta mejora arregla lo que frena la planta ahora mismo.',
'Bought – next level ready':'Comprado: próximo nivel disponible',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'PRÓXIMO parpadea suavemente cuando ya compraste un nivel y te alcanza para el siguiente. Sal y vuelve a entrar, o toca la casilla, para comprarlo. Un nivel por visita, así nunca compras por error.',
'Hire a helper':'Contratar un ayudante',
'Filled figures are helpers you have, dashed ones are free places.':'Las figuras llenas son ayudantes que ya tienes; las de guiones son puestos libres.',
'Build something new':'Construir algo nuevo',
'Blue tile with a +: builds a new station or plant.':'Casilla azul con un +: construye una estación o planta nueva.',
'New mill':'Planta nueva',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Casilla dorada con una estrella. LISTO cuando puedes empezar de nuevo con un bono, — cuando todavía no.',
'Restart a mothballed plant':'Reactivar una planta en desuso',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'BLOQUEADO con un candado: antes la tiene que necesitar un horno posterior. Cuando el símbolo está verde, se puede reactivar.',
'Tears down an old plant that is no longer used.':'Derriba una planta antigua que ya no se usa.',
'Maxed':'Al máximo',
'A small tile with a check mark: nothing more to buy there.':'Una casilla pequeña con una marca de verificación: ahí no queda nada por comprar.',
'Zoomed far out':'Vista muy alejada',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Las casillas muy juntas se muestran como una sola con +2, +3… Acerca la vista para verlas todas.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Ahora en 8 idiomas más (Beta).',
 'You can change the language in Settings.':'Puedes cambiar el idioma en Ajustes.',
 'Bug fixes.':'Corrección de errores.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Hábitat',
'The first dome: air, beds and a kitchen for four people.':'La primera cúpula: aire, camas y cocina para cuatro personas.',
'Solar field':'Campo solar',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Energía para todo. A Marte le llega menos de la mitad de la luz solar que a la Tierra.',
'Steel furnace':'Horno de acero',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Marte es rojo porque está oxidado. El horno le quita el oxígeno al óxido y deja el acero.',
'Water plant':'Planta de agua',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Derrite y limpia el hielo de debajo de la arena. El agua da de beber y da aire.',
'Greenhouse':'Invernadero',
'Grows food under glass, with warm lamps and water from the plant.':'Cultiva comida bajo vidrio, con lámparas cálidas y agua de la planta.',
'Rover garage':'Garaje del róver',
'A rover that drives out alone and finds new places.':'Un róver que sale solo y encuentra lugares nuevos.',
'Laboratory':'Laboratorio',
'Turns rare metal into inventions that last for ever.':'Convierte el metal raro en inventos que duran para siempre.',
'Air factory':'Fábrica de aire',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Produce gases que retienen el calor. Marte empieza a descongelarse.',
'Mars spaceport':'Puerto espacial de Marte',
'Big ships from Earth bring settlers all the time.':'Grandes naves de la Tierra traen colonos todo el tiempo.',
'Sky mirrors':'Espejos celestes',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Espejos enormes en órbita que mandan más luz solar a Marte.',
'Magnetic shield':'Escudo magnético',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Marte no tiene campo magnético propio. El escudo evita que el Sol se lleve el aire nuevo.',
'Backpack':'Mochila',
'+4 to carry':'+4 de carga',
'Boots':'Botas',
'+7 % speed':'+7% de velocidad',
'Excavators':'Excavadoras',
'more ore':'más mineral',
'more steel':'más acero',
'Solar panels':'Paneles solares',
'more power':'más energía',
'Ice drills':'Taladros de hielo',
'more ice':'más hielo',
'more water':'más agua',
'Homes':'Casas',
'room for more people':'espacio para más gente',
'more food':'más comida',
'Mars changes faster':'Marte cambia más rápido',
'+25 % on the change of Mars':'+25% al cambio de Marte',
'Ore line':'Línea de mineral',
'drives ore to the furnace':'lleva mineral al horno',
'Steel line':'Línea de acero',
'drives steel to the store':'lleva acero al almacén',
'Ice line':'Línea de hielo',
'drives ice to the water plant':'lleva hielo a la planta de agua',
'Food line':'Línea de comida',
'drives food to the city':'lleva comida a la ciudad',
'Ice cliffs':'Acantilados de hielo',
'Clean blue ice, right at the surface.':'Hielo azul y limpio, justo en la superficie.',
'Red ridge':'Cresta roja',
'The richest iron ore on Mars.':'El mineral de hierro más rico de Marte.',
'An old probe':'Una sonda antigua',
'It landed here more than a hundred years ago. The metal can still be used.':'Aterrizó aquí hace más de cien años. El metal todavía sirve.',
'Lava tube':'Tubo de lava',
'A huge cave made by lava. A whole city district fits inside.':'Una cueva enorme hecha por la lava. Dentro cabe un barrio entero.',
'Warm ground':'Suelo cálido',
'Heat from deep down that can be turned into power.':'Calor de las profundidades que se puede convertir en energía.',
'Meteorite field':'Campo de meteoritos',
'Hundreds of iron meteorites lie on the sand.':'Hay cientos de meteoritos de hierro sobre la arena.',
'Salt flats':'Salares',
'Minerals the plants need.':'Minerales que necesitan las plantas.',
'Polar ice':'Hielo polar',
'Ice several kilometres thick.':'Hielo de varios kilómetros de espesor.',
'The great canyon':'El gran cañón',
'Ten times longer and four times deeper than any canyon on Earth.':'Diez veces más largo y cuatro veces más profundo que cualquier cañón de la Tierra.',
'Old river bed':'Antiguo lecho de río',
'Water ran here billions of years ago. It will again.':'Por aquí corrió agua hace miles de millones de años. Volverá a correr.',
'Better drills':'Mejores taladros',
'Warm suits':'Trajes abrigados',
'Red-light lamps':'Lámparas de luz roja',
'Double-sided panels':'Paneles de doble cara',
'Printed homes':'Casas impresas',
'Hydrogen furnace':'Horno de hidrógeno',
'Smart robots':'Robots inteligentes',
'Ice melter':'Fundidor de hielo',
'Moss that likes the cold':'Musgo que ama el frío',
'Fusion power':'Energía de fusión',
'Stronger glass':'Vidrio más resistente',
'City computer':'Computadora de la ciudad',
'Trees that grow fast':'Árboles de rápido crecimiento',
'The red planet':'El planeta rojo',
'The frost melts':'La escarcha se derrite',
'It is getting warmer. The frost in the craters turns to water.':'Hace menos frío. La escarcha de los cráteres se vuelve agua.',
'Thicker air':'Aire más denso',
'The sky is getting lighter, and the wind carries clouds.':'El cielo se aclara y el viento trae nubes.',
'The first lake':'El primer lago',
'Open water on Mars, for the first time in three billion years!':'¡Agua a cielo abierto en Marte, por primera vez en tres mil millones de años!',
'Moss':'Musgo',
'The first plants grow outdoors.':'Las primeras plantas crecen al aire libre.',
'Grass':'Hierba',
'The plains turn green.':'Las llanuras se ponen verdes.',
'Forest':'Bosque',
'Trees. Real trees.':'Árboles. Árboles de verdad.',
'Blue sky':'Cielo azul',
'Take off your helmet. The air is good. Mars is alive!':'Quítate el casco. El aire es bueno. ¡Marte está vivo!',
'ice and water':'hielo y agua',
'steel':'acero',
'food':'comida',
'room for people':'espacio para la gente',
'power':'energía',
'speed for the change of Mars':'velocidad del cambio de Marte',
'everything':'todo',
'Supply crates':'Cajas de suministros',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Piezas, aire y comida de la nave. Llegan cajas nuevas hasta que funcione el horno.',
'Red ore':'Mineral rojo',
'Sand and stone full of rust. That is what makes Mars red.':'Arena y piedra llenas de óxido. Por eso Marte es rojo.',
'Mars steel':'Acero de Marte',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Acero del horno. Llévalo al almacén. Todo en Marte se paga con él.',
'Ice':'Hielo',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Hielo antiguo de debajo de la arena. En la planta se convierte en agua y aire.',
'Food':'Comida',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Papas, frijoles y ensalada del invernadero. Más comida, más gente.',
'The ship':'La nave',
'It brought you here. The journey took seven months.':'Te trajo hasta aquí. El viaje duró siete meses.',
'To Earth':'A la Tierra',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Quédate quieto en el anillo para volar a casa. Marte sigue trabajando mientras no estás, y la planta de la Tierra gana dinero mientras estás aquí.',
'Steel store':'Almacén de acero',
'What you can build with.':'Lo que tienes para construir.',
'Ore hopper':'Tolva de mineral',
'Tip red ore in here. Two loads of ore become one load of steel.':'Echa aquí el mineral rojo. Dos cargas de mineral dan una carga de acero.',
'Ice hopper':'Tolva de hielo',
'Tip ice in here.':'Echa aquí el hielo.',
'Kitchen':'Cocina',
'The food for the whole city is brought here.':'Aquí se trae la comida de toda la ciudad.',
'The city':'La ciudad',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Casas para todos los que se mudan aquí. Con más gente todo va más rápido. Necesitan espacio, agua y comida, pero nadie se va nunca.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Energía para todo en Marte. Después de una tormenta de polvo puedes barrer los paneles: entonces todo va el doble de rápido por un rato.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Le quita el oxígeno al mineral oxidado. Lo que queda es acero, y el oxígeno sirve para respirar.',
'Ore mine':'Mina de mineral',
'Excavators dig the red ground.':'Las excavadoras cavan el suelo rojo.',
'Ice field':'Campo de hielo',
'Drills reach the ice under the sand.':'Los taladros llegan al hielo de debajo de la arena.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Derrite y limpia el hielo. El agua es para beber, para las plantas y para producir aire.',
'Warm and bright all year round.':'Cálido y luminoso todo el año.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'El róver se conduce solo, también con el juego cerrado. Encuentra lugares que te hacen más fuerte para siempre.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Aquí el metal raro se convierte en inventos. Lo consigues de los meteoritos, con el róver y cuando crece la ciudad.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Sus gases retienen el calor. Paso a paso, Marte se vuelve más cálido, húmedo y verde.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Llegan colonos todo el tiempo. También puedes llamar una nave grande de la Tierra. Es lo único que se paga con dinero.',
'Mirror station':'Estación de espejos',
'Steers the huge mirrors in the sky.':'Dirige los espejos enormes del cielo.',
'Protects the new air from the Sun.':'Protege el aire nuevo del Sol.',
'Meteorite':'Meteorito',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Acaba de caer del cielo. Contiene metal raro. Recógelo cuando quieras.',
'The rover':'El róver',
'On its way back with something.':'Viene de vuelta con algo.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Cargas más cosas a la vez, así cada viaje mueve más.',
'You walk faster between the stations.':'Caminas más rápido entre las estaciones.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Más entregas de chatarra a la pila: se rellena más rápido y le cabe más.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Un puente grúa con imán lleva la chatarra de la pila a la zona de carga por sí solo. Cada nivel levanta más y se mueve más rápido.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Más espacio para chatarra en el horno: una caja de chatarra mayor (convertidor), más cajas de carga (Siemens-Martin), una cesta mayor (horno de arco) o una cinta de carga más rápida.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Un imán más grande en la grúa de carga (horno de cinta): cada nivel levanta más chatarra por viaje.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Una segunda pila de chatarra con sus propias entregas: el doble de chatarra para recoger.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'La cesta de chatarra se precalienta con gases calientes antes de cargar. La chatarra caliente se funde con menos electricidad.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Un horno o convertidor más grande: más acero por colada. También necesita más chatarra, arrabio líquido y suministros.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Fusión o soplado más rápidos: una soplante más potente (Bessemer), quemadores más potentes (Siemens-Martin), una lanza de O₂ más potente (LD) o más potencia de transformador (horno de arco).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Menos tiempo entre el baño fundido y el acero listo para vaciar: muestra, temperatura y análisis van más rápido.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Vaciado automatizado: un robot llena la piquera de arena, la inclinación se controla sola y el carro de cuchara espera listo. Cada nivel acorta el vaciado (y la inclinación del convertidor para cargar), así que el horno pasa menos tiempo sin potencia.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Un hornero en el puesto junto a VACIAR. Vacía cada colada por ti, así no tienes que ir hasta allí.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Una cuchara más en circulación. Mientras una cuela, se trata o está en el foso de lingotes, la siguiente puede esperar en el carro bajo la piquera.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'En la olla cabe más escoria antes de tener que vaciarla. Una olla llena detiene el horno. Una olla mayor también da un poco más por la escoria.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Un carro recoge la olla llena y la vacía en el patio de escoria por sí solo. La escoria se vende como árido.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'La cal viva y la dolomita forman la escoria que absorbe el fósforo y el azufre y protege el revestimiento del horno. El horno no puede fundir más rápido de lo que entrega la planta de cal.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Una planta de separación de aire produce oxígeno puro. El convertidor LD lo sopla en el arrabio líquido; el horno de arco lo usa para cortar chatarra y quemar carbono.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Un manipulador de lanza en la puerta, y luego inyectores de pared, soplan el oxígeno en el baño con más eficacia: más capacidad de O₂.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'El horno de arco consume sus electrodos de grafito. La grúa de electrodos pone nuevos desde el almacén por sí sola.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Se inyecta carbón en polvo en la escoria. El gas forma una escoria espumosa que cubre el arco, así llega más energía al acero.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Un alto horno más grande da más arrabio líquido por minuto. En el horno eléctrico de reducción, cada nivel suma potencia de transformador (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Más trenes de mineral al patio: se rellena más rápido y le cabe más.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Una grúa con garra lleva el mineral del patio al skip por sí sola. Cada nivel da una garra mayor y una grúa más rápida.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'El skip es el carro que sube el mineral por la rampa hasta la boca del alto horno. En un skip mayor (o una cinta de carga mayor) cabe más mineral.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Los vagones torpedo llevan arrabio líquido del alto horno a la acería. Un vagón mayor lleva más por viaje y va un poco más rápido.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Un vagón torpedo más: uno puede llenarse mientras otro se vacía en la acería.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'La coquería convierte el carbón en coque. El coque es a la vez el combustible y el agente reductor del alto horno.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Las estufas Cowper calientan el viento a más de 1000 °C antes de soplarlo en el alto horno. Un viento más caliente da más hierro.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Una planta de sínter, y después una planta de pellets, convierte el mineral fino en trozos porosos. El horno trabaja mejor y saca más hierro de cada tonelada de mineral.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Mejor aleación y control de temperatura en el horno cuchara: más calidad y mejor precio para todo el acero que pasa por él.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Menos tiempo de tratamiento en el horno cuchara, y el carro de cuchara va un poco más rápido.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Una grúa de cuchara más rápida (también al izar) lleva las cucharas del horno cuchara a la colada y devuelve las vacías.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Más lingoteras en la placa base, para colar una cuchara llena de una sola vez.',
'Bigger moulds: every ingot is heavier.':'Lingoteras más grandes: cada lingote pesa más.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Los lingotes se solidifican más rápido en las lingoteras, así la placa base queda libre antes.',
'The mould crane moves empty and hot moulds faster by itself.':'La grúa de lingoteras mueve más rápido las lingoteras vacías y las calientes por sí sola.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'En la colada por el fondo, el acero corre por canales de ladrillo refractario bajo la placa y sube a las lingoteras. Los ladrillos de canal ya hechos aceleran mucho la preparación.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Un polvo aislante que da calor se esparce sobre cada lingote justo después de colar. Mantiene líquida la parte de arriba por más tiempo, y el rechupe queda en la cabeza que se corta: más acero bueno por lingote.',
'More strands on the continuous caster: more steel is cast at the same time.':'Más líneas en la colada continua: se cuela más acero a la vez.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Más velocidad de colada: las barras salen más rápido de los moldes.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Un soplete de corte en lugar de una cizalla: cortes más limpios y un poco menos de pérdida.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Una torre de cucharas sostiene dos cucharas. Mientras una cuela, la siguiente gira a su sitio: colada en secuencia sin parar.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'El precio base de todo lo que vendes: camión, tren y barco. El tren y el barco suman su prima encima, así que el contrato rinde aunque el camión esté parado. Cada planta nueva también sube el precio de mercado.',
'All helpers walk faster.':'Todos los ayudantes caminan más rápido.',
'All helpers carry more per trip.':'Todos los ayudantes cargan más por viaje.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'La planta gana durante más tiempo mientras no estás: cuentan 2 → 4 → 6 → 8 → 12 horas.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Un equipo de limpieza viene solo y lava la nave más sucia: cada 6 → 3 → 1.5 minutos. El polvo también se acumula más despacio.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Más de los ingresos mientras no estás: 30 → 40 → 50 → 60%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'El horno de recalentamiento lleva las palanquillas a temperatura de laminación (unos 1150–1200 °C). Más capacidad = más palanquillas por hora.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Un horno de vigas móviles lleva las palanquillas paso a paso por el horno y las calienta por igual desde todos los lados.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Una grúa de imán lleva las palanquillas del lecho de enfriamiento al horno de recalentamiento por sí sola.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Carga en caliente: las palanquillas van directo de la colada continua al horno por un camino de rodillos, todavía calientes. Ahorra energía y tiempo, y nadie tiene que cargarlas.',
'Faster rolling: the mill turns more billets into rebar.':'Laminación más rápida: el laminador convierte más palanquillas en varilla.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'La laminación slitter divide la barra en dos o más en el laminador, y salen varias varillas finas a la vez.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Un camino de rodillos del laminador a corte y doblado: la varilla llega sola.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'La línea de temple enfría de golpe la superficie de la barra con agua, justo después de los últimos rodillos. Más capacidad = más barras.',
'A faster finishing block on the wire-rod line.':'Un bloque acabador más rápido en la línea de alambrón.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Los ventiladores enfrían las espiras de alambrón de forma controlada sobre la cinta, para que el acero tenga la estructura correcta.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Una cinta de bobinas de la línea de alambrón a la malla soldada: las bobinas llegan solas.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Una soldadora más rápida: más alambrón se convierte en malla de varilla.',
'Faster bending machines at cut & bend.':'Dobladoras más rápidas en corte y doblado.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Un mejor contrato ferroviario: el tren paga más por tonelada, y también el barco cuando el muelle esté construido.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Un mejor contrato marítimo: el barco paga más por tonelada. Su precio parte del contrato del tren, así que el barco siempre es el que más paga.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Más módulos de electrólisis en la sala. La electricidad y el agua se convierten en hidrógeno y oxígeno; cada nivel da más hidrógeno al horno de cuba.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Reserva de hidrógeno: primero tanques, después una caverna de roca revestida. La reserva equilibra la producción, y una mayor entrega más hidrógeno por minuto al horno de cuba.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Un horno de cuba más grande: los pellets bajan por el horno mientras el hidrógeno caliente sube y les quita el oxígeno. Cada nivel da más DRI por minuto.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Más trenes de pellets por hora al patio. El horno de cuba necesita unas 1.4 toneladas de pellets por tonelada de DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Una cinta de galería más rápida para el DRI caliente, del horno de cuba a la cinta de carga del horno de arco.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Más potencia para el horno eléctrico de fusión: seis electrodos en fila funden el DRI en arrabio líquido. Más MW significan más arrabio líquido para el convertidor.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Vagones torpedo más grandes y rápidos entre el horno eléctrico de fusión y el convertidor LD.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Un vagón torpedo más en la línea, para que el arrabio líquido nunca espere un vagón vacío.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Una línea de clasificación con cámaras, láser y chorros de aire separa el cobre y otras impurezas de la chatarra que llega. Una chatarra más limpia da mejor acero: mejor precio y menos grietas. Cada nivel clasifica más.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'El calentamiento por inducción y plasma en el distribuidor mantiene el sobrecalentamiento cerca de 30 °C. Demasiado frío y las buzas se obstruyen; demasiado caliente y hay que colar más despacio. Cada nivel mantiene la temperatura más estable.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Una cámara infrarroja vigila si hay escoria en el chorro de la cuchara y cierra la válvula deslizante antes de que llegue al distribuidor. Menos palanquillas defectuosas.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Agitación electromagnética: unas bobinas alrededor de los moldes agitan el acero líquido para que la estructura sea más uniforme. Menos defectos, también cuando la colada va rápido.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Línea de alta velocidad: cada línea cuela un 12% más rápido por nivel. Sin agitación, la alta velocidad da más palanquillas defectuosas.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Un arco de inspección sobre la línea: cámaras y un láser leen la superficie de la palanquilla al rojo. Las defectuosas se marcan con un anillo rojo y un robot las esmerila en el lecho de enfriamiento en vez de venderlas baratas.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Pasaporte digital de producto: cada paquete lleva un código QR que muestra de dónde viene el acero y cuánto CO₂ costó. Los compradores pagan un precio verde: cuanto menos CO₂ por tonelada, más alto.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Del colado directo a la varilla: la línea inferior no se corta, sino que pasa por un calentador de inducción, rodillos con motor propio y un temple de agua en línea. Sin lecho de enfriamiento ni horno de recalentamiento: menos energía y menos CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Rodillos más rápidos en la línea sin fin. La velocidad de colada y la de laminación deben coincidir: si la colada va más rápido que los rodillos, el resto se corta en palanquillas.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Un bucle entre la colada y los rodillos absorbe la diferencia de velocidad y guarda la barra mientras se cambian los rodillos. Sin bucle suficiente, la barra se corta en palanquillas.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Celdas robóticas al final de la línea sin fin: dos robots doblan las barras según planos y dos robots soldadores arman jaulas de varilla, el producto más valioso.',
'Faster robot cells: more cages per minute.':'Celdas robóticas más rápidas: más jaulas por minuto.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'La escoria se tritura y se muele para sustituir cemento en vez de venderse como árido. Cada nivel sube el precio de la escoria.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'El calor residual del agua de refrigeración y de los gases va a la calefacción urbana. Da dinero cada segundo que funciona el horno, y más cuanto mayor es su potencia.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Captura de CO₂: un absorbedor lava el CO₂ de los gases y un compresor lo mete en un tanque. Menos CO₂ por tonelada da un precio verde más alto.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Gemelo digital: un modelo en vivo de toda la planta en la sala de control. Los operadores planifican mejor, y todo el acero se vende un poco mejor. El nivel más alto para los operadores.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Una celda de electrólisis más en la sala. Cada celda tiene su propio ánodo y se vacía en la canaleta común. Más celdas dan más acero.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Un transformador y un rectificador más potentes: más corriente (kA) en cada celda. La corriente es la que separa el óxido de hierro, así que más corriente da más acero.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Un robot de ánodos más rápido cambia los ánodos gastados en menos tiempo, y cada celda está menos tiempo parada.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'El oxígeno de los ánodos se comprime y se vende por tubería. Cada nivel gana más por tonelada de O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Cucharas más grandes (o carros de placas más grandes) en los carros de traslado, que además van un poco más rápido.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Un carro más en la línea de traslado, para que la planta nunca espere un carro vacío.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Un convertidor de potencia y una bobina más fuertes en el horno de inducción: funde más rápido las placas de hierro.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Más potencia en las antorchas de plasma: se reducen y se funden más finos de mineral por minuto.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Una antorcha de plasma más alrededor del electrodo hueco: más potencia en el reactor.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Más finos de mineral al silo por minuto. El reactor necesita unas 1.5 toneladas de finos por tonelada de acero.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'El condensador convierte el vapor del reactor otra vez en agua y la manda a los electrolizadores. Más agua de vuelta da más hidrógeno.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Un tanque de electrólisis más en la sala de tanques, con sus propias placas de cátodo.',
'A higher current density: the iron grows faster on the cathode plates.':'Mayor densidad de corriente: el hierro crece más rápido en las placas de cátodo.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Un robot de cosecha más rápido: saca las placas de hierro terminadas de los tanques y las apila para los carros de placas.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'La máquina de colada de banda: dos cintas de acero refrigeradas por agua avanzan con el acero en medio. Cintas más rápidas cuelan más banda por minuto.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'El distribuidor de inducción funde las placas de hierro y mantiene el acero caliente antes de la colada de banda. Más potencia de inducción funde más placas.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Una bobinadora más: mientras se retira una bobina, la siguiente ya se enrolla. Más bobinadoras se llevan más banda.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Los rodillos de la línea laminan la banda más fina. Las bobinas finas laminadas en caliente pueden reemplazar al acero laminado en frío y se pagan mejor.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Cápsulas más rápidas en el tubo: la mercancía llega antes y los compradores pagan más.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Menos presión en el tubo significa menos resistencia del aire: más cápsulas por hora con la misma energía.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'El puerto espacial lanza y recibe naves más seguido: los módulos de carga y los remolcadores de vuelta ganan capacidad.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Más paneles solares en la Luna dan más energía a los reactores, que funden y separan más regolito.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Más excavadoras, y más grandes, traen regolito de la mina. Solo cerca de un quinto de la roca se convierte en hierro.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Un reactor más para la electrólisis de regolito fundido: hierro en el cátodo, oxígeno en el ánodo.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Módulos de carga más grandes llevan más acero espacial de la Luna al puerto espacial.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Láseres más potentes en los drones que rodean el asteroide cortan más hierro y níquel.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Los separadores magnéticos sacan el metal de la roca y el polvo. Más separadores procesan más.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Los fundidores de inducción convierten el metal en acero al níquel. Más potencia funde más.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Los remolcadores de vuelta traen el metal del asteroide a casa. Más remolcadores traen más.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Los operadores de grúa manejan la grúa de chatarra desde el puesto y la cabina. Cada operador le da a la grúa más carga y un poco más de velocidad.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Los operadores manejan el horno desde la sala de control: el carro de escoria sale antes y va más rápido, así la olla de escoria nunca detiene el horno.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Los operadores de lingotes manejan la grúa de lingoteras desde el puesto (más rápido con cada operador) y mandan un carro de transporte más con lingotes.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Los operadores de colada trabajan en el puesto de colada de la sala de control y en la grúa de imán. Cada operador manda un carro de transporte más con palanquillas.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Los operadores manejan el laminador desde el puesto. Cada operador manda un carro de transporte más con varilla.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Los operadores del temple manejan la línea desde el puesto; cada uno manda un carro de transporte más.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Los operadores del alambrón manejan la línea desde el puesto; cada uno manda un carro de transporte más.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Los operadores de soldadura manejan la línea de mallas desde el puesto; cada uno manda un carro de transporte más.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Los operadores del doblado manejan corte y doblado desde el puesto; cada uno manda un carro de transporte más.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Los operadores de DRI manejan la electrólisis, la reserva y el horno de cuba desde el puesto. Cada operador da un poco más de hidrógeno y DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Los operadores vigilan las celdas desde el puesto: corriente, temperatura y cambios de ánodos. Cada operador da un poco más de acero.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Los operadores de plasma manejan el reactor desde el puesto. Cada operador da un poco más de acero.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Los operadores vigilan los tanques y los robots desde el puesto. Cada operador da unas placas más.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Los ayudantes de mineral llevan mineral del patio al skip, y arrabio a la venta.',
'Scrap helpers carry scrap from the pile to the charging area.':'Los ayudantes de chatarra llevan chatarra de la pila a la zona de carga.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Los ayudantes del horno vacían la olla de escoria y rellenan el soporte de electrodos.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Los ayudantes de lingotes ponen lingoteras en la placa base, llevan ladrillos de canal, polvo exotérmico y lingoteras calientes, y venden los lingotes.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Los ayudantes de palanquillas las llevan del lecho de enfriamiento a recalentamiento o a la venta.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Los ayudantes del laminador llevan la varilla a corte y doblado o a la venta.',
'Quench helpers carry Quenched rebar onward or to sale.':'Los ayudantes del temple llevan la varilla templada a la próxima estación o a la venta.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Los ayudantes del alambrón llevan las bobinas a la malla soldada o a la venta.',
'Mesh helpers take the rebar mesh to sale.':'Los ayudantes de mallas llevan la malla de varilla a la venta.',
'Bending helpers take the bent rebar to sale.':'Los ayudantes del doblado llevan la varilla doblada a la venta.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Cuando una grúa o una cinta hace el trabajo, esperan en el puesto de operadores.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Los operadores de DRI trabajan en el puesto de la planta de DRI: aquí nadie carga nada.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Los operadores de celdas trabajan en el puesto de la sala de celdas: aquí nadie carga nada.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Los operadores de plasma trabajan en el puesto junto al reactor: aquí nadie carga nada.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Los operadores de tanques trabajan en el puesto de la sala de tanques: los robots cosechan las placas.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'La sala de control: desde aquí se manejan el horno, la grúa de cuchara y la colada continua. Toca un puesto para tomar el control.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Suministros para el horno de arrabio: coquería y estufas Cowper (transformadores para el horno eléctrico de reducción). El horno no puede ir más rápido que sus suministros.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'La planta de arrabio: el mineral y el coque se convierten en arrabio líquido, que va en vagón torpedo a la acería. El sobrante se cuela en lingotes de arrabio.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'El patio de chatarra: la chatarra va de las pilas a la zona de carga junto al horno.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Plantas de suministro para el horno de acero: cal y dolomita, oxígeno y carbón. El horno nunca funde más rápido de lo que entrega la planta más débil.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'La acería: el arrabio líquido y la chatarra se convierten en acero líquido a unos 1600 °C. El tipo de horno cambia a lo largo del juego.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'El horno cuchara recalienta el acero en la cuchara con electrodos y ajusta las aleaciones. Mejor calidad da mejor precio.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Colada de lingotes: el acero entra por el fondo y sube en lingoteras colocadas sobre una placa. Cuando los lingotes están sólidos, se sacan las lingoteras.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Colada continua: el acero corre de la cuchara por el distribuidor a moldes de cobre refrigerados por agua y sale como una barra sin fin que se corta en palanquillas.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Ventas: el camión compra todo lo que traigas. El dinero de los ayudantes se apila al lado. Con el ferrocarril o el muelle construidos, el camión lleva allí su carga y recibes el precio del tren o del barco.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Recalentamiento: las palanquillas frías se calientan a unos 1200 °C para poder laminarlas.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'El laminador: la palanquilla al rojo pasa por muchos rodillos y se convierte en varillas finas.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Línea de temple: el enfriamiento con agua da una piel dura y un núcleo tenaz: varilla B500 resistente sin aleaciones caras.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'La línea de alambrón: el bloque acabador, el cabezal formador de espiras y la cinta de enfriamiento hacen bobinas de barra fina.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'La malla soldada convierte el alambrón en malla de refuerzo para concreto.',
'Sale 2: a second truck for the products at the far end of the line.':'Venta 2: un segundo camión para los productos del final de la línea.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Corte y doblado: la varilla se corta y se dobla según los planos de cada obra: el mayor valor por tonelada.',
'Shipping: train and ship pay more per tonne than the truck.':'Expedición: el tren y el barco pagan más por tonelada que el camión.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Terreno de reserva: aquí va una planta antigua cuando se construye una nueva. En desuso queda a oscuras y cuesta un poco de mantenimiento hasta que la demueles.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'DRI con hidrógeno: los electrolizadores producen hidrógeno, una reserva lo equilibra y el horno de cuba reduce los pellets de mineral a hierro esponja (DRI). Por la chimenea sale vapor de agua, no CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Horno eléctrico de fusión: un horno rectangular largo con seis electrodos en fila. El DRI se funde en arrabio líquido verde, que va en vagón torpedo al convertidor LD; la escoria sale por el otro extremo.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Línea sin fin: la barra va directo de la colada por el calentador, los rodillos y el temple hasta paquetes de varilla terminados.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Técnica de colada: fuentes de potencia y computadoras para calentar el distribuidor, detectar escoria, agitar, la línea de alta velocidad y la inspección. Aquí se cuidan el sobrecalentamiento y la calidad de las palanquillas.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Subproductos: lo que antes era residuo ahora da ingresos. La escoria se vuelve cemento, el calor residual va a la calefacción urbana y el CO₂ se captura.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Celdas robóticas: robots dobladores y soldadores hacen jaulas con la varilla de la línea sin fin. Carros sin conductor las sacan.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Electrólisis de óxido fundido: el mineral disuelto en un baño de óxido fundido se separa con corriente continua en acero líquido y oxígeno. Sin carbón ni hidrógeno, solo electricidad.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Plasma de hidrógeno: los finos de mineral se soplan en un arco de plasma de hidrógeno. La reducción y la fusión ocurren en el mismo recipiente; salen acero líquido y vapor de agua.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Electroobtención a baja temperatura: el mineral de hierro se disuelve en un baño cáustico a unos 110 °C, y la corriente deposita hierro puro en placas sobre los cátodos. Las placas se funden en el horno de inducción.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Colada de banda: las placas de hierro de la sala de tanques se funden y se cuelan entre dos cintas de acero refrigeradas en una banda fina, que se lamina y se enrolla: de acero líquido a bobina en minutos.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'El puerto espacial: naves reutilizables despegan con suministros y aterrizan con acero espacial de la Luna y acero al níquel del asteroide.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Operaciones lunares: desde aquí se maneja y se mejora la base lunar. El holograma muestra la base en vivo.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Operaciones en el asteroide: desde aquí se maneja y se mejora la refinería. El holograma muestra el asteroide y los drones de corte.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'La terminal maglev: la mercancía se carga en cápsulas que flotan sobre imanes por un tubo de baja presión.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Acero viejo para volver a fundir. Los hornos eléctricos pueden hacer acero nuevo casi solo con chatarra.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Mineral de hierro: óxido de hierro que hay que reducir con coque en el alto horno para convertirlo en hierro.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Arrabio: arrabio líquido colado en lingotes pequeños por la máquina de colar arrabio. Se vende cuando la acería no lo necesita.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Escoria: cal y óxidos que flotan sobre el acero. Se vierte en la olla de escoria y se vende triturada como árido.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Los electrodos de grafito llevan la corriente al horno de arco y se consumen poco a poco.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Lingoteras: moldes gruesos de hierro fundido donde se solidifica el acero.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Lingoteras calientes recién sacadas. Tienen que enfriarse en el almacén antes de volver a usarse.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Ladrillos de canal: tubos refractarios que llevan el acero desde el embudo, por debajo de la placa, hasta las lingoteras.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Polvo exotérmico: polvo aislante que mantiene líquida por más tiempo la parte de arriba del lingote, para que el rechupe quede en la cabeza que se corta.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Lingote: acero colado en una lingotera. Con la colada continua construida, los lingotes pasan a ser lotes pequeños de acero especial con mejor precio.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Palanquilla: una barra cuadrada de acero de la colada continua, la materia prima del laminador.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Varilla: barras corrugadas que dan al concreto su resistencia a la tracción.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Varilla templada: piel templada y núcleo tenaz; resistente y soldable.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Alambrón: barra fina en bobinas grandes, para mallas, clavos y productos de alambre.',
'Rebar mesh: welded grids for concrete floors and walls.':'Malla de varilla: mallas soldadas para pisos y muros de concreto.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Varilla doblada: cortada y doblada según el plano, lista para colocar en el encofrado.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Varilla directa de la línea sin fin: templada en línea, cortada y empaquetada. Sin horno de recalentamiento hay menos CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Jaulas de varilla soldadas que van directo a la obra: lo más valioso por tonelada.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'El convertidor Bessemer (inventado en 1856) sopla aire a través del arrabio líquido. Quemar carbono y silicio da todo el calor, sin combustible. Aquí: entran arrabio líquido y algo de chatarra para enfriar, sopla y luego se inclina para vaciar.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'El horno Siemens-Martin (década de 1860) se calienta con gas y aire precalentados y puede fundir mucha chatarra; una colada tarda horas. Aquí: chatarra y arrabio líquido en cajas, y necesita cal.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'El convertidor LD (BOF) (1952) sopla oxígeno puro desde arriba con una lanza. Unos 40 minutos por colada, 75–85% de arrabio líquido y el resto chatarra. Necesita cal y oxígeno.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'El horno de arco eléctrico funde chatarra con los arcos de tres electrodos de grafito, sin arrabio líquido. Aquí: cesta de chatarra, electricidad, cal y oxígeno.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'El horno de arco UHP (ultra alta potencia) tiene paneles refrigerados por agua, un gran transformador, lanzas de oxígeno e inyección de carbón para la escoria espumosa. Menos de una hora de colada a colada.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Horno de cinta: la chatarra entra sin parar por un túnel de precalentamiento directo a un baño plano. Cerca del 45% del acero se queda en el horno (el pie líquido), así que la chatarra se funde al hundirse en acero líquido. El techo sigue cerrado, el arco queda cubierto de escoria espumosa y el pie líquido mantiene la marcha estable, con poco parpadeo. Se vacía por el fondo (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'DRI con hidrógeno (hacia 2030): el mismo horno de arco con cinta, ahora también con DRI caliente hecho con hidrógeno. Más DRI da un acero más limpio y menos CO₂, pero pide más potencia y cal.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Fusión eléctrica (hacia 2035): el DRI se funde en arrabio líquido verde en un horno eléctrico, y el viejo convertidor LD se reactiva para soplarlo hasta hacerlo acero con un poco de chatarra, como en los tiempos del LD pero sin coque.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Electrólisis de óxido fundido (hacia 2040): la sala de celdas hace acero líquido con mineral y electricidad. Los carros de traslado traen el acero aquí; un horno de espera por inducción lo junta en una colada y lo vacía en las cucharas.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Plasma de hidrógeno (hacia 2045): el reactor de plasma convierte los finos de mineral en acero líquido en un solo paso. El horno de espera recibe el acero y lo vacía en las cucharas de colada.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Electroobtención a baja temperatura (hacia 2050): las placas de hierro de la sala de tanques se funden en el horno de inducción y se vacían en las cucharas de colada. Sin arco ni carbón, solo electricidad y hierro puro.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Colada de banda (hacia 2060): el horno de inducción sigue fundiendo placas para las cucharas, pero una línea nueva debajo de la planta cuela placas directo en una banda fina entre dos cintas de acero refrigeradas y la lamina hasta bobina en minutos.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Carga maglev (hacia 2070): cápsulas con levitación magnética en un tubo de baja presión llevan toda la exportación, a mejor precio que el barco.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Base lunar (hacia 2085): en la Luna se funde regolito y la electricidad lo separa en hierro y oxígeno. El hierro se convierte en acero espacial y baja en módulos de carga.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Refinería de asteroides (hacia 2100): los láseres cortan un asteroide de hierro y níquel, los imanes separan el metal y la inducción lo funde: todo con energía solar.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'El alto horno: el mineral, el coque y la caliza entran por arriba; el viento caliente se sopla por abajo. El coque arde y reduce el mineral a arrabio líquido con cerca de un 4% de carbono.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Horno eléctrico de reducción: tres electrodos Söderberg dan el calor y el coque solo es el agente reductor. Sin estufas Cowper: más potencia (MVA) da más hierro.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Caja de chatarra: chatarra para el convertidor. El Bessemer solo toma un poco para enfriar; el LD, cerca de un quinto.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Cajas de carga: la chatarra va en cajas que la máquina de carga vuelca por las puertas del horno.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Cesta de chatarra: la grúa levanta la cesta sobre el horno, el techo se aparta y la chatarra cae dentro.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Una tolva hacia la zona de carga: la chatarra que se trae aquí termina en la cinta de carga. La grúa de carga hace este trabajo sola.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'La carga descansa: el acero llega líquido de la planta nueva, así que aquí no se carga chatarra.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'La carga descansa: el horno de inducción recibe sus placas de hierro en carros de placas, así que aquí no se carga chatarra.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Párate aquí cuando el horno esté listo: el acero se vacía en la cuchara.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'El skip sube el mineral por la rampa hasta la boca del alto horno. Deja el mineral aquí.',
'Sale at the ore train':'Venta en el tren de mineral',
'Pig iron is sold here.':'Aquí se vende el arrabio.',
'Electrode rack':'Soporte de electrodos',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'El horno de arco consume electrodos. Con el soporte vacío, el arco es débil y el horno funde más despacio.',
'Bottom plate':'Placa base',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Pon aquí las lingoteras, los ladrillos de canal y el polvo exotérmico. El acero entra por el fondo y sube en las lingoteras.',
'Mould store':'Almacén de lingoteras',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'De aquí salen las lingoteras frías hacia la placa base. Las calientes vuelven aquí a enfriarse.',
'Slag yard':'Patio de escoria',
'Empty the slag pot here. The slag is sold as aggregate.':'Vacía aquí la olla de escoria. La escoria se vende como árido.',
'Buys every product at the sales-contract price.':'Compra todos los productos al precio del contrato de venta.',
'Truck 2':'Camión 2',
'The ship at the quay pays the best price, for export.':'El barco del muelle paga el mejor precio, para exportación.',
'Feed: billets':'Entrada: palanquillas',
'Drop billets here and they go into the reheating furnace.':'Deja aquí las palanquillas y entran al horno de recalentamiento.',
'Feed: coils':'Entrada: bobinas',
'Drop wire-rod coils here and they are welded into mesh.':'Deja aquí las bobinas de alambrón y se sueldan para hacer malla.',
'Feed: bars':'Entrada: barras',
'Drop rebar here and it is cut and bent.':'Deja aquí la varilla y se corta y se dobla.',
'Scrap pile':'Pila de chatarra',
'Refilled by scrap deliveries. Pick up scrap here.':'Se rellena con las entregas de chatarra. Recoge la chatarra aquí.',
'The ore train tips ore here. Take ore to the skip.':'El tren de mineral descarga aquí. Lleva el mineral al skip.',
'Electrode store':'Almacén de electrodos',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Electrodos de grafito nuevos. Llévalos al soporte de electrodos junto al horno.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Ladrillos de canal ya hechos. Llévalos a la placa base.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Sacos de polvo exotérmico. Llévalos a la placa base.',
'Hot moulds':'Lingoteras calientes',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Lingoteras recién sacadas. Llévalas al almacén de lingoteras para que se enfríen.',
'Slag pot':'Olla de escoria',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Se llena de escoria mientras el horno funde. ¡Una olla llena detiene el horno!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Selector: el arrabio líquido va a la acería o se cuela en lingotes para vender. Párate encima para cambiar.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Selector: Auto, solo lingotes o solo colada continua. Párate encima para cambiar.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Programa de laminación: varilla, alambrón o ambos. Párate encima para cambiar.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Selector: cuánto de la carga es DRI: 30, 50 o 70%. Más DRI da un acero más limpio y menos CO₂, pero necesita más potencia y cal. Párate encima para cambiar.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Selector: pellets de grado RD (limpios) o pellets de alto horno, más baratos. El horno de fusión admite más ganga que el horno de arco: los pellets de alto horno dan más pellets por contrato, pero más escoria y potencia. Párate encima para cambiar.',
'Transport car':'Carro de transporte',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Un carro sin conductor lleva los productos terminados de la pila al comprador o a la próxima estación. El dinero entra al instante.',
'Furnace desk':'Puesto del horno',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Desde aquí se maneja el horno. Toca el puesto (o el botón Manejar) para tomar el control: +10% de potencia, y vacía en cuanto el acero está listo. Aléjate y el automático vuelve a tomar el control.',
'Caster desk':'Puesto de colada',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'Desde aquí se maneja la colada continua. Toma el control: +15% de velocidad de colada mientras estés aquí.',
'Ladle-crane desk':'Puesto de la grúa de cuchara',
'The ladle crane is watched from here. It runs by itself.':'Desde aquí se vigila la grúa de cuchara. Funciona sola.',
'Crane pulpit':'Puesto de grúa',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Los operadores de grúa trabajan aquí y en la cabina. La grúa de chatarra funciona sola.',
'The magnet crane is watched from here. It runs by itself.':'Desde aquí se vigila la grúa de imán. Funciona sola.',
'Operator desk':'Puesto de operadores',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Los operadores manejan la estación desde aquí. Nadie carga nada: grúas, cintas y carros de transporte lo mueven todo.',
'Control room':'Sala de control',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Desde aquí se manejan el horno, la grúa de cuchara y la colada continua. Los operadores están en los puestos; tú también puedes tomar el control de uno.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'En desuso: frío, sin humo ni luz. Cuesta un poco de mantenimiento cada minuto. Demuélelo para liberar el terreno y recuperar algo de chatarra.',
'It can be restarted when a later furnace needs it.':'Se puede reactivar cuando un horno posterior lo necesite.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Paga por derribar la planta antigua: el terreno queda libre, termina el mantenimiento y algo de chatarra vuelve al patio.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Una planta en desuso se puede reactivar cuando un horno posterior la necesite. El convertidor LD y sus vagones torpedo vuelven con el horno eléctrico de fusión.',
'Torpedo car':'Vagón torpedo',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Un vagón aislado que lleva arrabio líquido a unos 1450 °C del alto horno a la acería.',
'Ladle':'Cuchara',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Una carcasa de acero con revestimiento refractario. Recibe el acero del horno, y la grúa la lleva al horno cuchara y a la colada.',
'Ladle car':'Carro de cuchara',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'El carro lleva la cuchara sobre rieles desde la piquera, bajo el horno, hasta el horno cuchara, donde el acero se trata con la cuchara todavía en el carro. La grúa de cuchara lleva la cuchara tratada a la colada y deja la vacía en el soporte; el carro la recoge y la devuelve bajo la piquera.',
'Hot-metal ladle':'Cuchara de arrabio',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'El vagón torpedo vierte su arrabio en esta cuchara, que luego lo carga en el horno.',
'Pig casting machine':'Máquina de colar arrabio',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Una cadena de moldes pequeños. Aquí se cuela en lingotes el arrabio líquido que no va a la acería.',
'Ore train':'Tren de mineral',
'The ore train tips iron ore into the ore yard.':'El tren descarga mineral de hierro en el patio de mineral.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Los ayudantes libres esperan aquí mientras una grúa o una cinta hace su trabajo, y vuelven a cargar cuando hacen falta.',
'Tapper’s desk':'Puesto del hornero',
'The tapper sits here and taps the furnace for you when it is ready.':'El hornero trabaja aquí y vacía el horno por ti cuando está listo.',
'Stand on the pad to pay; the money goes in bit by bit.':'Párate en la casilla para pagar; el dinero entra poco a poco.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Empieza una planta siderúrgica desde cero y gana experiencia que sube todos los ingresos para siempre.',
'Plot':'Terreno',
'{0} will be built here.':'Aquí se construirá: {0}.',
'Helper':'Ayudante',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Un vagón aislado que lleva arrabio líquido verde del horno eléctrico de fusión al convertidor LD.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'El convertidor LD fue demolido. El horno eléctrico de fusión necesita uno: aquí en la acería se construye uno nuevo.',
'Transfer car':'Carro de traslado',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Un carro autopropulsado con una cuchara aislada. Recibe acero líquido en la planta y lo vierte en el horno de espera de la acería.',
'Plate wagon':'Carro de placas',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Un carro plano con pilas de placas de hierro de la sala de tanques. En la acería, las placas se vuelcan en el silo de placas del horno de inducción.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'El reactor de plasma necesita hidrógeno: se reactivan los electrolizadores y la reserva de H₂ de la antigua planta de DRI. El horno de cuba sigue frío.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'La planta de DRI fue demolida. El reactor de plasma necesita hidrógeno: aquí se reconstruyen los electrolizadores y la reserva.',
'Cell desk':'Puesto de celdas',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'Desde aquí se maneja la sala de celdas. Toca el puesto para tomar el control: +10% de corriente en las celdas. Aléjate y el automático vuelve a tomar el control.',
'Plasma desk':'Puesto de plasma',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Desde aquí se maneja el reactor de plasma. Toca el puesto para tomar el control: +10% de potencia. Aléjate y el automático vuelve a tomar el control.',
'Tank desk':'Puesto de tanques',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'Desde aquí se maneja la sala de tanques. Toca el puesto para tomar el control: +10% de corriente en los tanques. Aléjate y el automático vuelve a tomar el control.',
'Ladle turret':'Torre de cucharas',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Una torre giratoria con dos brazos. La grúa pone la cuchara llena en el brazo libre de atrás. Cuando la cuchara sobre el distribuidor se vacía, la torre gira 180° y la siguiente cuela sin parar. La vacía se retira por atrás.',
'Ladle shroud':'Tubo protector',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Un tubo cerámico que baja de la válvula deslizante de la cuchara al distribuidor. Protege el acero del aire para que no absorba oxígeno ni nitrógeno.',
'Tundish':'Distribuidor',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Una artesa con revestimiento refractario y tapa, sobre un carro. Reparte el acero por igual entre todas las líneas y mantiene el nivel estable para que la escoria y las inclusiones floten. La colada sigue mientras la torre cambia de cuchara.',
'Moulds':'Moldes',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Tubos de cobre refrigerados por agua, uno por línea. El acero forma una costra sólida contra el cobre, y el molde oscila arriba y abajo para que no se pegue.',
'Spray chamber':'Cámara de rociado',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Unas boquillas rocían agua sobre la barra debajo del molde hasta que está sólida por completo. De la cámara sale vapor.',
'Withdrawal and straightening':'Extracción y enderezado',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Pares de rodillos con motor sacan la barra del molde a la velocidad de colada y la enderezan, del arco a una barra recta. La velocidad sigue al suministro de acero: si la próxima cuchara tarda, las líneas van más lento (y se cierra alguna si hace falta) para que el distribuidor nunca quede vacío durante el cambio.',
'Cutting':'Corte',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'La barra en movimiento se corta en palanquillas. Una cizalla hidráulica la corta de golpe; un soplete avanza con ella y la corta con menos pérdida de acero.',
'Cooling bed':'Lecho de enfriamiento',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Unas vigas dentadas mueven las palanquillas paso a paso por el lecho mientras pasan del rojo vivo al gris. De aquí van a recalentamiento o a la venta.',
'Charging section':'Zona de carga',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'La parte abierta de la cinta de carga, junto al patio de chatarra. La grúa de imán reparte la chatarra de manera uniforme en todo el largo, y la capa avanza despacio hacia el túnel.',
'Oscillating conveyor':'Transportador oscilante',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'No es una cinta sobre rodillos, sino una larga bandeja de acero que sacude un accionamiento: despacio hacia delante, rápido hacia atrás. La chatarra avanza un poco con cada golpe. La velocidad sigue el ritmo de fusión del horno.',
'Dynamic seal':'Sello dinámico',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'En la entrada del túnel, un ventilador y unas pesadas cortinas de cadenas cierran el paso al aire de fuera, para que los gases no se diluyan con aire frío.',
'Preheating tunnel':'Túnel de precalentamiento',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Los gases del horno (unos 1200 °C) vuelven por el túnel en contra de la chatarra. La chatarra se calienta, hasta un rojo apagado cerca del horno, y necesita menos electricidad para fundirse. Una cinta más rápida significa menos tiempo en el túnel.',
'Post-combustion':'Postcombustión',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Seis inyectores soplan aire en el túnel. El CO de los gases se quema a CO₂ y da calor extra a la chatarra. El aire se ajusta según el oxígeno del gas que sale del túnel.',
'Off-gas duct':'Conducto de gases',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Los gases salen por el extremo de carga del túnel, no por el techo del horno, y suben por un conducto refrigerado por agua hasta una cámara de sedimentación, donde caen las chispas y el polvo grueso.',
'Bag filter and stack':'Filtro de mangas y chimenea',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'El gas se limpia en un filtro de mangas: el polvo queda en mangas de tela que se limpian con pulsos de aire comprimido. Un ventilador de tiro inducido aspira el gas por toda la planta y lo expulsa por la chimenea.',
'Connecting car':'Carro de conexión',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'La última parte de la cinta, telescópica y con su propio carro. Entra por una abertura en la carcasa del horno, y la chatarra cae directo al baño líquido. La punta es la parte que más sufre.',
'Slag door':'Puerta de escoria',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'La escoria espumosa rebosa todo el tiempo por el umbral de la puerta y cae al foso. El oxígeno y el carbono mantienen la espuma, así el arco sigue cubierto.',
'Slag pit':'Foso de escoria',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Aquí cae la escoria y se solidifica. Una pala cargadora limpia el foso, y la escoria se vende como árido. ¡Un foso lleno detiene el horno!',
'Temperature robot':'Robot de temperatura',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'El robot toma del cargador una sonda con funda de cartón, mete la lanza en el baño por la puerta de escoria unos segundos, lee la temperatura y tira la sonda quemada a un cubo.',
'Charging crane':'Grúa de carga',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Un puente grúa con un gran imán. Toma chatarra del patio y la reparte por igual en la zona de carga: nadie tiene que llevarla a mano.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Un puente grúa con imán que recoge la chatarra por sí solo.',
'A grab crane that moves ore to the skip by itself.':'Una grúa con garra que lleva el mineral al skip por sí sola.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'La grúa de cuchara lleva las cucharas llenas de la piquera al horno cuchara y a la colada, y devuelve las vacías.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Una grúa de imán que lleva palanquillas del lecho de enfriamiento al horno de recalentamiento.',
'Electrolyser hall':'Sala de electrolizadores',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Filas de módulos de electrólisis separan el agua en hidrógeno y oxígeno con electricidad. El hidrógeno va a la reserva.',
'Hydrogen store':'Reserva de hidrógeno',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Tanques a presión para hidrógeno. La reserva guarda el sobrante cuando el horno de cuba usa menos y entrega más cuando usa más.',
'Rock cavern':'Caverna de roca',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Una caverna revestida bajo tierra: una reserva de hidrógeno mucho mayor que los tanques, con más caudal al horno de cuba.',
'Shaft furnace (DRI)':'Horno de cuba (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Los pellets se cargan arriba y van bajando. El hidrógeno caliente se sopla por abajo y le quita el oxígeno al mineral. Sale hierro esponja (DRI), y vapor de agua en vez de CO₂.',
'Steam stack':'Chimenea de vapor',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'El gas de salida se lava y se enfría; el agua se condensa, y por la chimenea sale vapor de agua. El hidrógeno sin usar vuelve al horno.',
'Hot DRI bin':'Silo de DRI caliente',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Un silo para el DRI caliente recién salido del horno de cuba. De aquí el DRI va al horno de arco o al horno eléctrico de fusión.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Los pellets de mineral de hierro llegan en tren y se descargan aquí. Una cinta los sube hasta la boca del horno de cuba.',
'DRI gallery':'Galería de DRI',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Una cinta cerrada y aislada en una galería lleva el DRI caliente del horno de cuba a la cinta de carga. Allí el DRI queda debajo de la chatarra, hasta la proporción que elegiste.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Un horno rectangular largo con seis electrodos Söderberg en fila. El DRI cae de los silos de arriba y se funde en la escoria; el arrabio líquido sale por el extremo este.',
'DRI bins':'Silos de DRI',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Tres silos sobre el horno reparten el DRI por igual a todo lo largo.',
'Slag tapping':'Salida de escoria',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'La escoria sale sin parar por el extremo oeste. Se granula y se vende a la cementera.',
'Hot-metal tapping':'Salida de arrabio',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'El arrabio líquido verde se vacía en el vagón torpedo. Los vagones torpedo lo llevan al convertidor LD.',
'Grinding robot':'Robot de esmerilado',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'El robot esmerila grietas y manchas de escoria en las palanquillas que el arco de inspección marcó con un anillo rojo. Se pierde un poco de acero, pero la palanquilla se vende a precio completo.',
'Tundish superheat':'Sobrecalentamiento del distribuidor',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'Cuántos grados está el acero del distribuidor por encima de su temperatura de solidificación. El margen es de 20–40 °C: más frío y las buzas se obstruyen; más caliente y hay que colar más despacio. El distribuidor caliente lo mantiene estable.',
'Loop':'Bucle',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'La barra se arquea cuando llega más rápido de lo que la toman los rodillos. El bucle también guarda la barra mientras se cambian los rodillos.',
'Induction heater':'Calentador de inducción',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Unas bobinas de cobre calientan la barra por igual hasta la temperatura de laminación con electricidad, en vez de un horno de recalentamiento a gas.',
'Roll stands':'Cajas de laminación',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Ocho cajas, horizontales y verticales alternadas, cada una con su propio motor. La barra sale más fina en cada pasada.',
'Inline quench':'Temple en línea',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Un fuerte enfriamiento con agua da una piel dura y un núcleo tenaz: varilla resistente sin aleaciones caras.',
'Laser and shear':'Láser y cizalla',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Un láser mide el tamaño, y una cizalla volante corta la barra a medida mientras avanza.',
'Bundler':'Empaquetadora',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Las barras se juntan y se atan en paquetes. Con el pasaporte de producto, cada paquete lleva un código QR.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Los transformadores y un rectificador convierten la corriente alterna en la fuerte corriente continua que necesitan las celdas. Unas barras conductoras la llevan por toda la sala.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Celdas en fila: en cada una, el mineral se disuelve en un baño de óxido a unos 1600 °C. La corriente continua separa el acero líquido en el fondo y el oxígeno en el ánodo.',
'Tapping launder':'Canaleta de vaciado',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Las celdas se vacían por el fondo en una canaleta caliente que lleva el acero al carro de traslado.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Un pórtico recorre la sala y cambia solo los ánodos gastados. La celda se detiene mientras se cambia su ánodo.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'El oxígeno de los ánodos se recoge, se comprime y se vende por tubería: un subproducto que da dinero.',
'Ore-fines silo':'Silo de finos de mineral',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Mineral de hierro molido fino. Se sopla en el reactor con aire a presión.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Los finos de mineral caen por un arco de plasma de hidrógeno del electrodo hueco y las antorchas. El hidrógeno les quita el oxígeno; el acero líquido se junta en el fondo.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'El gas de salida es vapor de agua. El condensador lo convierte otra vez en agua, que vuelve por tubería a los electrolizadores: un ciclo.',
'H₂ and water':'H₂ y agua',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'El hidrógeno de la reserva de la antigua planta de DRI baja al reactor; el agua del condensador sube de vuelta a los electrolizadores.',
'Dissolution tank':'Tanque de disolución',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'El mineral de hierro molido fino se disuelve en un baño cáustico fuerte y caliente. La solución rica se bombea a los tanques de electrólisis.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Filas de tanques de electrólisis. La corriente deposita hierro puro en placas sobre los cátodos, muy parecido a una refinería de zinc.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Un robot de pórtico saca las placas de hierro terminadas de los tanques y las deja en el apilador.',
'Plate stacker':'Apilador de placas',
'The iron plates are stacked here until the plate wagons take them.':'Las placas de hierro se apilan aquí hasta que se las llevan los carros de placas.',
'Transfer line':'Línea de traslado',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Dos vías: llenos de ida por una, vacíos de vuelta por la otra. La línea sube junto a las plantas y sigue por las antiguas vías de los torpedos hasta la acería.',
'Furnace inlet':'Entrada del horno',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'El carro de traslado vierte el acero por una canaleta en el horno de espera (o vuelca las placas en un alimentador hacia el horno de inducción).',
'Plate magazine':'Cargador de placas',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Un robot mete las placas de hierro de la sala de tanques en el distribuidor de inducción.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Las placas se funden por inducción y se mantienen calientes antes de colar, sin llama ni arco.',
'Belt caster':'Máquina de colada de banda',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'El acero se solidifica entre dos cintas de acero refrigeradas por agua que avanzan con él. La máquina es mucho más pequeña que una colada continua y cuela mucho más rápido.',
'In-line stands':'Rodillos en línea',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'La banda entra directo a los rodillos mientras está caliente, sin horno de recalentamiento ni corte.',
'Laminar cooling':'Enfriamiento laminar',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Unas cortinas de agua enfrían la banda de forma controlada para que el acero tenga la estructura correcta antes de enrollarse.',
'Down-coilers':'Bobinadoras',
'The strip is wound into 25 t coils that go straight to export.':'La banda se enrolla en bobinas de 25 t que van directo a la exportación.',
'Coil track':'Vía de bobinas',
'Driverless cars take the coils along the edge of the works to the harbour.':'Carros sin conductor llevan las bobinas por el borde de la planta hasta el puerto.',
'Maglev tube':'Tubo maglev',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Las cápsulas flotan sobre imanes en un tubo de baja presión. Las bobinas y la carga espacial viajan por él hasta la terminal.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Todo lo que vende la planta se carga en cápsulas y sale por el tubo sobre el mar.',
'Launch pad':'Plataforma de lanzamiento',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Naves reutilizables despegan con suministros y vuelven a aterrizar con carga del espacio.',
'Hologram: the Moon base':'Holograma: la base lunar',
'The base shown live: the reactors that run light up.':'La base en vivo: se iluminan los reactores en marcha.',
'Hologram: the asteroid':'Holograma: el asteroide',
'The asteroid and the cutter drones shown live.':'El asteroide y los drones de corte en vivo.',
'Earth':'La Tierra',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'La Tierra asoma sobre el horizonte lunar. De aquí vienen los suministros y allí va el acero.',
'The Moon':'La Luna',
'The Moon base will stand here. Build it from the lunar operations room.':'Aquí estará la base lunar. Constrúyela desde la sala de operaciones lunares.',
'The Moon base':'La base lunar',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Las excavadoras traen regolito; las cúpulas de vidrio lo funden y lo separan con electricidad: hierro y silicio en el cátodo, oxígeno en el ánodo. Los paneles solares dan la energía.',
'The iron-nickel asteroid':'El asteroide de hierro y níquel',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Un asteroide de metal casi puro. Unos drones lo cortan con láseres.',
'The asteroid refinery':'La refinería del asteroide',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'El anillo magnético separa el metal de la roca y el módulo de inducción lo funde. Unas alas solares, y al final un campo de espejos, dan la energía.',
'Space':'Espacio',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Naves, módulos de carga y remolcadores viajan entre el puerto espacial, la Luna y el asteroide.',
// ---- the same English for two things ----
'@Støping@Casting':'Tipo de colada', // the green switch and the route: Casting: Auto
'@TRYKK@TAP':'TOCA', // tap the pad
// the phase chip at the top has room for about 13 letters
'@fase§Holdeovn@Holding furnace':'H. de espera',
'@fase§Cellehall@Cell hall':'Celdas',
'@fase§Plasmareaktor@Plasma reactor':'Plasma',
'@fase§Karhall@Tank house':'Tanques',
'@fase§Båndstøping@Strip casting':'Banda',
'@fase§Endeløs valsing@Endless rolling':'Laminación',
'@fase§Solspeil@Solar mirrors':'Espejos',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Nadie ha estado aquí antes.',
'Everything on the planets works 10 % faster':'Todo en los planetas va un 10% más rápido',
'Planets +10 %':'Planetas +10%',
'A quarter of the order is loaded · +10 {0} in the hold':'Un cuarto del pedido está cargado · +10 en la bodega: {0}',
'Half of the order is loaded · +10 {0} in the hold':'La mitad del pedido está cargada · +10 en la bodega: {0}',
'Three quarters of the order is loaded · +10 {0} in the hold':'Tres cuartos del pedido están cargados · +10 en la bodega: {0}',
'{0} are mounted on the ship!':'Montado en la nave: ¡{0}!',
'The shipyard is open!':'¡El astillero está abierto!',
'Mars can build a ship as big as a city':'Marte puede construir una nave tan grande como una ciudad',
'{0} is finished!':'{0}: ¡construcción lista!',
'The ship has reached the new home!':'¡La nave llegó al nuevo hogar!',
'Go to the ship and look':'Ve a la nave a mirar',
'The ship has arrived at {0}':'La nave llegó a {0}',
'Launch the city ship?':'¿Lanzar la nave ciudad?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'Hay {0} personas a bordo. La nave deja Marte y no volverá.<br><b>Marte y la Tierra siguen trabajando.</b> Puedes viajar entre todos ellos como antes.',
'Launch!':'¡Lanzar!',
'+{0} {1} from the planet is in the hold':'+{0} del planeta en la bodega: {1}',
'Star metal':'Metal estelar',
'room for {0} people':'espacio para {0} personas',
'{0} h at {1} % while away':'{0} h al {1}% mientras no estás',
'+{0} % forms':'+{0}% de piezas',
'flights {0} % shorter':'vuelos un {0}% más cortos',
'the ore robot comes along':'viene el robot de mineral',
'the ingot robot comes along':'viene el robot de lingotes',
'the loading robot comes along':'viene el robot de carga',
'machines start at level {0}':'las máquinas empiezan en el nivel {0}',
'Welcome to {0}!':'¡Te damos la bienvenida a {0}!',
'The steelworks':'La planta siderúrgica',
'Order finished':'Pedido terminado',
'Order {0} %':'Pedido {0}%',
'You are here':'Estás aquí',
'On the way to {0}':'En camino a {0}',
'At {0}':'En {0}',
'Ready to leave':'Lista para partir',
'{0} of 12 sections':'{0} de 12 secciones',
'The city ship':'La nave ciudad',
'{0} is ready!':'{0}: ¡en marcha!',
'{0} comes up from the ground':'Sale del suelo: {0}',
'Carry the ore to the furnace':'Lleva el mineral al horno',
'Carry the glowing ingots to the press':'Lleva los lingotes al rojo a la prensa',
'Load the {0} on the shuttle':'Carga en el transbordador: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: una cinta. ¡Ahora todo fluye solo!',
'{0}: faster robots':'{0}: robots más rápidos',
'{0}: a robot carries now':'{0}: ahora carga un robot',
'A rich vein shines in the ground! Go and mark it':'¡Una veta rica brilla en el suelo! Ve a marcarla',
'A piece of a comet has landed! Fetch it':'¡Cayó un trozo de cometa! Recógelo',
'A trader has landed next to the shuttle':'Un comerciante aterrizó junto al transbordador',
'Rich ore! Everything here works 2× for 2 minutes':'¡Mineral rico! Aquí todo va ×2 durante 2 minutos',
'Metal from a comet: +5 {0}':'Metal de un cometa: +5 {0}',
'Everything here works 2× for 5 minutes':'Aquí todo va ×2 durante 5 minutos',
'+10 {0} in the hold':'+10 en la bodega: {0}',
'{0} +2 levels':'{0}: +2 niveles',
'A visiting trader':'Un comerciante de visita',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Llevan mucho tiempo por aquí y se alegran de conocerte. Elige un regalo:',
'Extra crew':'Tripulación extra',
'2× for 5 min':'×2 durante 5 min',
'A crate of metal':'Una caja de metal',
'+10 in the hold':'+10 en la bodega',
'Machine parts':'Piezas de máquina',
'+2 levels':'+2 niveles',
'Goal: build the <b>city ship</b>':'Meta: construye la <b>nave ciudad</b>',
'Goal: <b>launch the city ship</b>':'Meta: <b>lanza la nave ciudad</b>',
'Everybody is aboard. Go up to the ship':'Ya están todos a bordo. Sube a la nave',
'People are moving aboard':'La gente se está mudando a bordo',
'{0} is printed · {1} left':'Imprimiendo: {0} · faltan {1}',
'Print the next section: {0}':'Imprime la próxima sección: {0}',
'Saving for {0} · {1} steel':'Ahorrando para {0} · {1} de acero',
'{0} needs {1} rare metal':'{0}: necesita {1} de metal raro',
'Goal: <b>fly on</b>':'Meta: <b>sigue el viaje</b>',
'Order: <b>{0} {1}</b>':'Pedido: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'Próxima construcción: <b>{0}</b>',
'Empty the backpack first':'Vacía primero la mochila',
'Carry crates here · {0} to go':'Trae cajas aquí · faltan {0}',
'Fetch crates at the shuttle':'Recoge cajas en el transbordador',
'Bring the glowing ingots to the press':'Lleva los lingotes al rojo a la prensa',
'Load the shuttle':'Carga el transbordador',
'The order is finished. Go up to the ship':'El pedido está terminado. Sube a la nave',
'A rich vein: 2× for 2 minutes':'Una veta rica: ×2 durante 2 minutos',
'Fetch the metal from the comet':'Recoge el metal del cometa',
'Meet the trader':'Habla con el comerciante',
'{0}: a robot that carries':'{0}: un robot que carga',
'{0}: a belt':'{0}: una cinta',
'Fetch glowing ingots':'Recoge lingotes al rojo',
'Fetch ore':'Recoge mineral',
'Saving for {0} · {1} {2}':'Ahorrando para {0} · {1} {2}',
'The robots do the rest, also while you are away':'Los robots hacen el resto, también mientras no estás',
'Year {0}':'Año {0}',
'finished':'terminado',
'{0} {1}/min':'{0} {1}/min',
'Crates':'Cajas',
'Everything for the first station. The shuttle brought them.':'Todo para la primera estación. Lo trajo el transbordador.',
'Dug out of the ground. Two loads become one ingot.':'Sacado del suelo. Dos cargas dan un lingote.',
'Tip the ore in here.':'Echa aquí el mineral.',
'Glowing ingots':'Lingotes al rojo',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0}, directo del horno. La prensa necesita los lingotes mientras brillan.',
'Into the press':'A la prensa',
'Put the glowing ingots here.':'Pon aquí los lingotes al rojo.',
'Shaped by the press. The ship needs them.':'Hecho en la prensa. La nave lo necesita.',
'Loading ramp':'Rampa de carga',
'Every form counts for the order, and gives you one {0} to build with here.':'Cada pieza cuenta para el pedido y sirve para construir aquí: +1 {0}.',
'The shuttle':'El transbordador',
'It flies between the planet and the ship all day.':'Vuela entre el planeta y la nave todo el día.',
'Up to the ship':'Subir a la nave',
'Stand still on the ring to fly up. The planet keeps working.':'Quédate quieto en el anillo para subir. El planeta sigue trabajando.',
'The digger':'La excavadora',
'Digs {0}.':'Excava: {0}.',
'The furnace':'El horno',
'Melts {0} into glowing {1}.':'Convierte {0} en lingotes al rojo de {1}.',
'The press':'La prensa',
'Shapes glowing ingots into {0}.':'Convierte los lingotes al rojo en {0}.',
'A rich vein':'Una veta rica',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Ve allí y márcala. Entonces todo en el planeta va ×2 durante 2 minutos.',
'A piece of a comet':'Un trozo de cometa',
'Full of metal. Fetch it when you like.':'Lleno de metal. Recógelo cuando quieras.',
'Stand on the ring and choose a gift.':'Párate en el anillo y elige un regalo.',
'Shipyard':'Astillero',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Aquí Marte construye una nave tan grande como una ciudad. Unos robots grandes la imprimen sección por sección, también con el juego cerrado. Una sección más puede esperar en la cola.',
'Next: {0}.':'Próximo: {0}.',
'The ship has left':'La nave ya partió',
'next: {0} steel and {1} rare metal':'próximo: {0} de acero y {1} de metal raro',
'Carry crates to the ring.':'Lleva las cajas al anillo.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Primero un robot, luego robots más rápidos, luego una cinta que lo lleva todo sola.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Cada nivel: {0}. Cada 10 niveles se duplica. Quédate en la casilla para seguir comprando.',
'{0} of 3':'{0} de 3',
'next: {0} {1}':'próximo: {0} {1}',
'Up to {0}':'Hasta {0}',
'On the way to {0}!':'¡Rumbo a {0}!',
'Now you can improve the ship itself':'Ahora puedes mejorar la propia nave',
'Years':'Años',
'1880 to {0}':'De 1880 a {0}',
'Heats on Earth':'Coladas en la Tierra',
'Steel cast on Earth':'Acero colado en la Tierra',
'Steel made on Mars':'Acero hecho en Marte',
'People on Mars':'Personas en Marte',
'People aboard':'Personas a bordo',
'Planets':'Planetas',
'Forms made on the way':'Piezas hechas en el viaje',
'{0} h':'{0} h',
'Home':'Hogar',
'Our journey':'Nuestro viaje',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Empezó en 1880 con un horno y una carretilla de mineral. Ahora se encienden luces en una costa que nadie había visto.',
'Thank you for building all of it.':'Gracias por construirlo todo.',
'The ship can stay here, or fly on to new planets.':'La nave puede quedarse aquí o seguir hacia nuevos planetas.',
'A comet! +{0} steel and 4 rare metal':'¡Un cometa! +{0} de acero y 4 de metal raro',
'A comet! +4 {0} in the hold':'¡Un cometa! +4 en la bodega: {0}',
'Tap to go on':'Toca para seguir',
'{0}<br>Mars steel':'{0}<br>Acero de Marte',
'{0} {1}<br>you have {2}':'{0} {1}<br>tienes {2}',
'Section {0} of 12: <b>{1}</b>':'Sección {0} de 12: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} de 12 secciones terminadas',
'In line: <b>{0}</b>':'En cola: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Próximo: <b>{0}</b> · {1} de acero y {2} de metal raro, se paga en el astillero de Marte',
'The ship is finished!':'¡La nave está terminada!',
'{0} people have moved aboard of {1}':'Se mudaron a bordo {0} personas de {1}',
'{0} people have moved aboard':'Se mudaron a bordo {0} personas',
'Launch the ship':'Lanzar la nave',
'To the shipyard':'Al astillero',
'Tap a part of the ship to see what it is.':'Toca una parte de la nave para ver qué es.',
'Arrives in {0}':'Llega en {0}',
'Blue seas, green land, and the first lights along the shore.':'Mares azules, tierra verde y las primeras luces en la costa.',
'Fly on to {0}':'Seguir hacia {0}',
'In orbit: {0}':'En órbita: {0}',
'<b>{0}</b> are mounted: {1}':'Montado: <b>{0}</b>. {1}',
'Down to {0}':'Bajar a {0}',
'Order: {0} of {1} {2}':'Pedido: {0} de {1} {2}',
'Land on {0}':'Aterrizar en {0}',
'In the hold: {0}':'En la bodega: {0}',
'In the hold: nothing yet. Planets fill it':'En la bodega: nada todavía. Los planetas la llenan',
'Close the ship view':'Cerrar la vista de la nave',
'Next: a robot':'Próximo: un robot',
'Next: faster':'Próximo: más rápido',
'Next: a belt':'Próximo: una cinta',
'{0} is next in line':'Siguiente en la cola: {0}',
'The yard prints: {0}':'El astillero imprime: {0}',
'Section {0} of 12':'Sección {0} de 12',
'READY TO LEAVE':'LISTA PARA PARTIR',
'people move aboard':'la gente sube a bordo',
'is printed now':'se imprime ahora',
'GO UP':'SUBIR',
'The shipyard':'El astillero',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Marte está vivo y aquí viven {0} personas. Ahora quieren ver qué hay más allá.<br><b>Construye una nave tan grande como una ciudad</b>, en 12 secciones. Los robots las imprimen en el astillero del sureste, también con el juego cerrado.',
'SHIP':'NAVE',
'PRESS':'PRENSA',
'LOAD':'CARGAR',
'RICH VEIN':'VETA RICA',
'COMET METAL':'COMETA',
'TRADER':'COMERCIANTE',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Quilla',
'The backbone, forty kilometres long.':'La columna vertebral, de cuarenta kilómetros de largo.',
'All of Mars works 20 % faster':'Todo Marte trabaja un 20% más rápido',
'Assembly dock':'Muelle de montaje',
'Shuttles and cranes that build the rest.':'Transbordadores y grúas que construyen el resto.',
'Sections are printed 25 % faster':'Las secciones se imprimen un 25% más rápido',
'Star reactor':'Reactor estelar',
'A small sun for heat and light.':'Un pequeño sol para dar calor y luz.',
'All of Mars works 25 % faster':'Todo Marte trabaja un 25% más rápido',
'Fuel tanks':'Tanques de combustible',
'Hydrogen for centuries.':'Hidrógeno para siglos.',
'Every flight is a quarter shorter':'Cada vuelo es una cuarta parte más corto',
'First city ring':'Primer anillo urbano',
'It spins, so people can walk. Room for a million.':'Gira, así la gente puede caminar. Espacio para un millón.',
'Room for 1 million people. They start to move in':'Espacio para 1 millón de personas. Empiezan a mudarse',
'Farm ring':'Anillo agrícola',
'Fields, orchards and fish ponds under glass.':'Campos, huertos y estanques de peces bajo vidrio.',
'The planets work 2 hours longer while you are away':'Los planetas trabajan 2 horas más mientras no estás',
'Foundry deck':'Cubierta de fundición',
'Melts whatever the voyage finds.':'Funde todo lo que encuentra el viaje.',
'The furnaces on the planets work 25 % faster':'Los hornos de los planetas trabajan un 25% más rápido',
'Second city ring':'Segundo anillo urbano',
'Streets, schools, parks and a lake.':'Calles, escuelas, parques y un lago.',
'Room for 1.5 million more people':'Espacio para 1.5 millones de personas más',
'Shuttle bay':'Hangar',
'Carries people and metal between ship and planet.':'Lleva gente y metal entre la nave y el planeta.',
'Visitors come more often on the planets':'Llegan visitas más seguido a los planetas',
'Great dome':'Gran cúpula',
'A forest and a sky of its own.':'Un bosque y un cielo propios.',
'Room for half a million more people':'Espacio para medio millón de personas más',
'Bow shield':'Escudo de proa',
'Stops dust at a tenth of the speed of light.':'Frena el polvo a una décima parte de la velocidad de la luz.',
'From here you can catch comets: tap them':'Desde aquí puedes atrapar cometas: tócalos',
'Main engines':'Motores principales',
'Seven bells, each as wide as a town.':'Siete toberas, cada una tan ancha como un pueblo.',
'The ship is ready to leave':'La nave está lista para partir',
'Titanium sand':'Arena de titanio',
'Titanium':'Titanio',
'Hull plates':'Placas de casco',
'Grey dunes under two moons.':'Dunas grises bajo dos lunas.',
'Green copper ore':'Mineral verde de cobre',
'Copper':'Cobre',
'Cooling coils':'Serpentines',
'Green cliffs and warm rain.':'Acantilados verdes y lluvia tibia.',
'Lithium ice':'Hielo de litio',
'Lithium':'Litio',
'Power cells':'Baterías',
'An ocean under a roof of ice.':'Un océano bajo un techo de hielo.',
'Tungsten rock':'Roca de tungsteno',
'Tungsten':'Tungsteno',
'Engine bells':'Toberas',
'Rivers of lava. Only tungsten stays solid here.':'Ríos de lava. Aquí solo el tungsteno sigue sólido.',
'Crystal sand':'Arena de cristal',
'Star glass':'Vidrio estelar',
'Star windows':'Ventanas estelares',
'Crystal forests that sing in the wind.':'Bosques de cristal que cantan con el viento.',
'Gold gravel':'Grava de oro',
'Gold':'Oro',
'Sun sails':'Velas solares',
'A small world that glitters in the light of three suns.':'Un mundo pequeño que brilla a la luz de tres soles.',
'New home':'Nuevo hogar',
'Blue seas, green land, and nobody there yet.':'Mares azules, tierra verde, y todavía nadie.',
'Loose sand. Easy to dig, easy to melt.':'Arena suelta. Fácil de excavar, fácil de fundir.',
'Everything on the planets works 1.5× as fast':'Todo en los planetas va 1.5 veces más rápido',
'Planets 1.5×':'Planetas ×1.5',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'La lluvia saca el mineral a la luz. Hay de sobra, pero está mojado y se funde despacio.',
'Furnaces on the planets work 2× as fast':'Los hornos de los planetas van el doble de rápido',
'Furnaces 2×':'Hornos ×2',
'The ice is hard to dig, but the metal melts almost by itself.':'El hielo es duro de excavar, pero el metal se funde casi solo.',
'Robots carry 2× as much, and you walk 25 % faster':'Los robots cargan el doble y tú caminas un 25% más rápido',
'Robots 2×, faster walk':'Robots ×2, paso más rápido',
'The lava heats the furnace. Tungsten is very hard to press.':'La lava calienta el horno. El tungsteno es muy duro de prensar.',
'Every flight takes half the time':'Cada vuelo tarda la mitad',
'Flights ½':'Vuelos ½',
'The glass must melt slowly to be clear.':'El vidrio debe fundirse despacio para quedar transparente.',
'Room for 2× as many people on the ship':'Espacio para el doble de personas en la nave',
'Room 2×':'Espacio ×2',
'Gold is soft. The press flies through it.':'El oro es blando. Pasa volando por la prensa.',
'Everything on the planets works 2× as fast':'Todo en los planetas va el doble de rápido',
'Planets 2×':'Planetas ×2',
'Digger':'Excavadora',
'Digs the ground day and night.':'Excava el suelo día y noche.',
'Melts the ore. Glowing ingots come out.':'Funde el mineral. Salen lingotes al rojo.',
'Press':'Prensa',
'Shapes the glowing ingots before they cool.':'Da forma a los lingotes al rojo antes de que se enfríen.',
'From here the shuttle takes everything up to the ship.':'Desde aquí el transbordador lo sube todo a la nave.',
'more ingots':'más lingotes',
'more forms':'más piezas',
'Ingot line':'Línea de lingotes',
'drives glowing ingots to the press':'lleva los lingotes al rojo a la prensa',
'Loading line':'Línea de carga',
'drives the forms to the shuttle':'lleva las piezas al transbordador',
'More people aboard means more hands: the planets work faster.':'Más gente a bordo son más manos: los planetas trabajan más rápido.',
'Farm':'Granja',
'Good food for long shifts: the planets work longer and faster while you are away.':'Buena comida para turnos largos: los planetas trabajan más tiempo y más rápido mientras no estás.',
'Foundry':'Fundición',
'Finer casting. Every ingot becomes more forms.':'Colada más fina. De cada lingote salen más piezas.',
'Engines':'Motores',
'Shorter flights between the planets.':'Vuelos más cortos entre los planetas.',
'Shuttles':'Transbordadores',
'Robots and machines come down with you and are ready when you land.':'Robots y máquinas bajan contigo y están listos al aterrizar.',
'Cobalt rock':'Roca de cobalto',
'Cobalt':'Cobalto',
'Drill heads':'Cabezales de perforación',
'Silver gravel':'Grava de plata',
'Silver':'Plata',
'Mirrors':'Espejos',
'Nickel sand':'Arena de níquel',
'Nickel':'Níquel',
'Heat pipes':'Tubos de calor',
'Chrome ore':'Mineral de cromo',
'Chrome':'Cromo',
'Bright armour':'Blindaje brillante',
'Tin stone':'Piedra de estaño',
'Tin':'Estaño',
'Organ pipes':'Tubos de órgano',
'Platinum grains':'Granos de platino',
'Platinum':'Platino',
'Sensors':'Sensores',
'Bismuth crystals':'Cristales de bismuto',
'Bismuth':'Bismuto',
'Rainbow panels':'Paneles arcoíris',
'Magnesium salt':'Sal de magnesio',
'Magnesium':'Magnesio',
'Light frames':'Marcos ligeros',
'Iridium dust':'Polvo de iridio',
'Iridium':'Iridio',
'Star anchors':'Anclas estelares',
'Zinc bloom':'Flor de zinc',
'Zinc':'Zinc',
'Roof plates':'Placas de techo',
'Red plains and slow storms.':'Llanuras rojas y tormentas lentas.',
'Blue sand under a green sun.':'Arena azul bajo un sol verde.',
'Black rock and white rivers of cloud.':'Roca negra y ríos blancos de nubes.',
'Pink dunes and warm evenings.':'Dunas rosadas y tardes cálidas.',
'Yellow grass as far as you can see.':'Hierba amarilla hasta donde alcanza la vista.',
'White salt and total silence.':'Sal blanca y silencio total.',
'Violet moss on every stone.':'Musgo violeta en cada piedra.',
'Copper red canyons, one inside the other.':'Cañones de rojo cobre, uno dentro de otro.',
'A sea of teal glass.':'Un mar de vidrio turquesa.',
}});
