/* pt. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check pt */
/* Glossary (pt-BR), the same word everywhere:
   works/mill usina · plant planta/instalação · melt shop aciaria · ironworks guseira · blast furnace alto-forno · hot metal gusa líquido · pig iron gusa (barras)
   BOF conversor LD · open hearth Siemens-Martin · EAF forno (elétrico) a arco, FEA · conveyor EAF forno a arco com esteira · electric smelter forno elétrico de redução
   electric smelting furnace forno elétrico de fusão · holding furnace forno de espera · shaft furnace forno de cuba · hot stoves regeneradores · coke plant coqueria
   heat corrida · to tap vazar (the pad: VAZAR) · tapper forneiro · to charge carregar, charge carga · ladle panela · ladle furnace forno-panela · ladle car carro-panela
   ladle turret torre de panelas · ladle stand suporte de panelas · shroud tubo longo · tundish distribuidor · strand veio · mould (caster) molde · ingot mould lingoteira
   ingot lingote · ingot casting fundição de lingotes · bottom pouring enchimento por baixo · bottom plate placa-base · runner bricks tijolos de canal · hot-top pó exotérmico
   caster lingotamento (contínuo) · billet tarugo · slag escória · slag pot pote de escória · slag pit fosso · scrap sucata · scrap bucket cestão · charging box caixa de carga
   crane ponte (rolante) · conveyor esteira · charging conveyor esteira de carga · reheating reaquecimento · rolling mill laminador · stand cadeira · quench têmpera · loop laço
   rebar vergalhão · wire rod fio-máquina (bobinas) · rebar mesh tela soldada · cut & bend corte e dobra · rebar cage gaiola de armação · strip tira · steel belt cinta · coil bobina
   cell hall sala de células · tank house sala de tanques · electrowinning eletro-obtenção · iron plates placas de ferro · launder calha · ore fines finos de minério
   buy pad quadrado (de compra) · switch chave · desk mesa · helper ajudante · mothballed desativado · demolish demolir · restart religar · upgrade melhoria · income renda */
I18N.add('pt',{name:'Português (Brasil)',beta:true,dec:',',tho:'.',plural:'one',forms:{},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Carregar mais', // Større bæring
'Walk faster':'Andar mais rápido', // Raskere gange
'Scrap supply':'Mais sucata', // Skraptilførsel
'Scrap crane':'Ponte de sucata', // Skrapkran
'Bigger scrap box':'Caixa de sucata maior', // Større skrapkasse
'Scrap pile 2':'Pilha de sucata 2', // Skraphaug 2
'Bigger magnet':'Ímã maior', // Større magnet
'Bucket preheating':'Pré-aquecer o cestão', // Kurvforvarming
'Scrap sorting':'Triagem de sucata', // Skrapsortering
'Bigger converter':'Conversor maior', // Større konverter
'Stronger blowing engine':'Soprador mais forte', // Sterkere blåsemaskin
'Faster tapping':'Vazamento mais rápido', // Raskere tapping
'Tapper':'Forneiro',
'Extra ladle':'Panela extra', // Ekstra øse
'Bigger slag pot':'Pote de escória maior', // Større slaggpotte
'Slag pot carrier':'Carro de escória', // Slaggbil
'Tap automation':'Vazamento automático', // Tappeautomatikk
'Lime & dolomite':'Cal e dolomita', // Kalk og dolo
'Oxygen plant':'Fábrica de oxigênio', // Oksygenanlegg
'Door lance':'Lança de porta', // Dørlanse
'Electrode crane':'Ponte de eletrodos', // Elektrodekran
'Coal injection':'Injeção de carvão', // Kullinjeksjon
'Bigger blast furnace':'Alto-forno maior', // Større masovn
'Ore supply':'Mais minério', // Malmtilførsel
'Ore crane':'Ponte de minério', // Malmkran
'Bigger skip':'Skip maior', // Større skip
'Bigger torpedo car':'Carro-torpedo maior', // Større torpedovogn
'Extra torpedo car':'Carro-torpedo extra', // Ekstra torpedovogn
'Coke plant':'Coqueria', // Koksverk
'Hot stoves':'Regenera\u00addores', // Cowpere
'Sinter plant':'Sinterização', // Sinterverk
'Better metallurgy':'Metalurgia melhor', // Bedre metallurgi
'Faster treatment':'Tratamento mais rápido', // Raskere behandling
'New ladle crane':'Nova ponte de panela', // Ny øsekran
'More moulds':'Mais lingoteiras', // Flere kokiller
'Bigger moulds':'Lingoteiras maiores', // Større kokiller
'Faster solidi\u00adfication':'Solidifi\u00adcação mais rápida', // Raskere størkning
'Faster mould crane':'Ponte de lingoteiras rápida', // Raskere kokillekran
'Runner-brick store':'Tijolos de canal', // Kanalsteinlager
'Hot-top compound':'Pó exotérmico', // Varmholdsmasse
'More strands':'Mais veios', // Flere strenger
'Casting speed':'Lingotamento mais rápido', // Støpefart
'Cutting torch':'Maçarico de corte', // Skjærebrenner
'Ladle turret (sequence)':'Torre de panelas (sequência)', // Øsetårn (sekvens)
'Sales contract':'Contrato de venda', // Salgsavtale
'Helper speed':'Ajudantes mais rápidos', // Hjelperfart
'Helper capacity':'Ajudantes mais fortes', // Hjelperkapasitet
'Night shift':'Turno da noite', // Nattskift
'Cleaning contract':'Contrato de limpeza', // Renholdsavtale
'Shift supervisor':'Supervisor de turno', // Skiftleder
'Furnace capacity':'Capacidade do forno', // Ovnskapasitet
'Walking-beam furnace':'Forno de vigas móveis', // Bjelkeovn
'Magnet crane':'Ponte de ímã', // Magnetkran
'Hot charging':'Enforna\u00admento a quente', // Varminnsetting
'Rolling speed':'Laminação mais rápida', // Valsefart
'Slit rolling':'Laminação slitter', // Splittvalsing
'Roller table to cut & bend':'Mesa de rolos p/ corte e dobra', // Rullebane til klipp og bøy
'Quench capacity':'Têmpera maior', // Bråkjølingskapasitet
'Finishing-block speed':'Acabador mais rápido', // Finverksfart
'Cooling fans':'Ventiladores', // Kjølevifter
'Coil conveyor':'Esteira de bobinas', // Kveiletransport
'Welding speed':'Solda mais rápida', // Sveisefart
'Bending speed':'Dobra mais rápida', // Bøyefart
'Rail contract':'Contrato ferroviário', // Togavtale
'Shipping contract':'Contrato marítimo', // Kaiavtale
'Tundish heating':'Distribuidor aquecido', // Fordelervarme
'Slag detection':'Detector de escória', // Slaggvakt
'EM stirring':'Agitação EM', // EM-omrøring
'High-speed strand':'Veio de alta velocidade', // Hurtigstreng
'Inspection arch':'Arco de inspeção', // Inspeksjonsbue
'Product passport':'Passaporte do produto', // Produktpass
'Endless line':'Linha sem fim', // Endeløs linje
'Line speed':'Linha mais rápida', // Linjefart
'Loop buffer':'Pulmão do laço', // Sløyfebuffer
'Robot cell':'Célula robótica', // Robotcelle
'Robot speed':'Robôs mais rápidos', // Robotfart
'Slag to cement':'Escória para cimento', // Slagg til sement
'District heating':'Aquecimento urbano', // Fjernvarme
'CO₂ capture':'Captura de CO₂', // CO₂-fangst
'Digital twin':'Gêmeo digital', // Digital tvilling
'Electrolysers':'Eletroli\u00adsadores', // Elektrolysører
'H₂ storage':'Estoque de H₂', // H₂-lager
'Bigger shaft furnace':'Forno de cuba maior', // Større sjaktovn
'Pellet supply':'Mais pelotas', // Pellettilførsel
'DRI conveyor':'Esteira de DRI', // DRI-bånd
'More power (MW)':'Mais potência (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Carros-torpedo maiores', // Større torpedovogner
'More cells':'Mais células', // Flere celler
'Rectifier':'Retificador', // Likeretter
'Anode robot':'Robô de anodos', // Anoderobot
'O₂ compressor':'Compressor de O₂', // O₂-kompressor
'Bigger transfer ladle':'Carros com panela maior', // Større overføringsøse
'Extra transfer car':'Carro de transfe\u00adrência extra', // Ekstra overføringsvogn
'Induction power':'Potência de indução', // Induksjonseffekt
'Plasma power (MW)':'Potência do plasma (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Mais tochas de plasma', // Flere plasmabrennere
'Ore fines supply':'Mais finos de minério', // Malmstøvtilførsel
'Steam condenser':'Condensador de vapor', // Dampkondensator
'More tanks':'Mais tanques', // Flere elektrolysekar
'Current density':'Densidade de corrente', // Strømtetthet
'Harvest robot':'Robô de colheita', // Høsterobot
'Belt speed':'Cintas mais rápidas', // Båndfart
'Induction tundish':'Distribuidor de indução', // Induksjonsfordeler
'Extra down-coiler':'Bobinadeira extra', // Ekstra haspel
'Thinner gauge':'Tira mais fina', // Tynnere bånd
'Pod speed':'Cápsulas mais rápidas', // Kapselfart
'Tube vacuum':'Vácuo do tubo', // Rørvakuum
'Launch cadence':'Ritmo de lançamento', // Oppskytningstakt
'Solar arrays':'Painéis solares', // Solcellefelt
'Regolith excavators':'Escavadeiras de regolito', // Regolittgravere
'More reactors':'Mais reatores', // Flere reaktorer
'Cargo landers':'Módulos de carga', // Lastelandere
'Cutting lasers':'Lasers de corte', // Skjærelasere
'Magnetic separators':'Separadores magnéticos', // Magnetseparatorer
'Induction melters':'Fusores de indução', // Induksjonssmelter
'Return tugs':'Rebocadores de retorno', // Returslepere
'Wall injectors':'Injetores de parede', // Vegginjektorer
'Pellet plant':'Pelotização', // Pelletverk
'More boxes':'Mais caixas', // Flere kasser
'Bigger furnace':'Forno maior', // Større ovn
'Stronger burners':'Queimadores mais fortes', // Sterkere brennere
'Faster refining':'Refino mais rápido', // Raskere raffinering
'Stronger O₂ lance':'Lança de O₂ mais forte', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Cestão de sucata maior', // Større skrapkurv
'More power':'Mais potência', // Mer effekt
'More power (MVA)':'Mais potência (MVA)', // Mer effekt (MVA)
'Bigger belt':'Esteira maior', // Større bånd
'Car speed':'Carros mais rápidos', // Vognfart
'Car capacity':'Carros maiores', // Vognkapasitet
'Faster conveyor':'Esteira mais rápida', // Raskere bånd
'Bigger plate wagons':'Carros de placas maiores', // Større platevogner
'Extra plate wagon':'Carro de placas extra', // Ekstra platevogn
'Ore helper':'Ajudante de minério', // Malmhjelper
'Scrap helper':'Ajudante de sucata', // Skraphjelper
'Crane operator':'Operador de ponte', // Kranfører
'Furnace helper':'Ajudante do forno', // Ovnshjelper
'Control-room operator':'Operador da sala de controle', // Kontrollromsoperatør
'Ingot helper':'Ajudante de lingotes', // Blokkhjelper
'Teeming operator':'Operador de lingotes', // Blokkoperatør
'Billet helper':'Ajudante de tarugos', // Emnehjelper
'Caster operator':'Operador do lingotamento', // Strengoperatør
'Rolling-mill helper':'Ajudante do laminador', // Valseverkshjelper
'Mill operator':'Operador do laminador', // Valseoperatør
'Quench helper':'Ajudante da têmpera', // Bråkjølingshjelper
'Quench operator':'Operador da têmpera', // Bråkjølingsoperatør
'Wire-rod helper':'Ajudante do fio-máquina', // Valstrådhjelper
'Wire-rod operator':'Operador do fio-máquina', // Valstrådoperatør
'Mesh helper':'Ajudante da tela', // Netthjelper
'Welding operator':'Operador de solda', // Sveiseoperatør
'Bending helper':'Ajudante da dobra', // Bøyehjelper
'Bending operator':'Operador da dobra', // Bøyeoperatør
'DRI operator':'Operador de DRI', // DRI-operatør
'Cell operator':'Operador de células', // Celleoperatør
'Plasma operator':'Operador de plasma', // Plasmaoperatør
'Tank operator':'Operador de tanques', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'SUPRIMENTOS · GUSA', // FORSYNING · RÅJERN
'IRONMAKING':'GUSEIRA', // RÅJERNSVERK
'SCRAP YARD':'PÁTIO DE SUCATA', // SKRAPPLASS
'SUPPLY · FURNACE':'SUPRIMENTOS · FORNO', // FORSYNING · OVN
'MELT SHOP':'ACIARIA', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'FORNO-PANELA', // ØSEOVN
'INGOT CASTING':'LINGOTES', // BLOKKSTØPING
'CONTINUOUS CASTER':'LINGOTAMENTO CONTÍNUO', // STRANGGJUTING
'SALE':'VENDA', // SALG
'REHEATING':'REAQUECIMENTO', // GJENNOMVARMING
'ROLLING MILL':'LAMINADOR', // VALSEVERK
'QUENCH LINE':'TÊMPERA', // BRÅKJØLING
'WIRE ROD':'FIO-MÁQUINA', // VALSTRÅD
'MESH WELDING':'TELA SOLDADA', // NETTVERK
'SALE 2':'VENDA 2', // SALG 2
'CUT & BEND':'CORTE E DOBRA', // KLIPP OG BØY
'SHIPPING':'EXPEDIÇÃO', // UTLASTING
'RESERVE PLOT':'TERRENO RESERVA', // RESERVETOMT
'CONTROL ROOM':'SALA DE CONTROLE', // KONTROLLROM
'ENDLESS LINE':'LINHA SEM FIM', // ENDELØS LINJE
'CASTING TECH':'TÉCNICA DE LINGOTAMENTO', // STØPETEKNIKK
'BY-PRODUCTS':'SUBPRODUTOS', // BIPRODUKTER
'ROBOT CELLS':'CÉLULAS ROBÓTICAS', // ROBOTCELLER
'HYDROGEN DRI':'DRI A HIDROGÊNIO', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'FORNO ELÉTRICO DE FUSÃO', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ELETRÓLISE DE ÓXIDO FUNDIDO', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'REATOR DE PLASMA', // PLASMAREAKTOR
'ELECTROWINNING':'ELETRO-OBTENÇÃO', // KALD ELEKTROLYSE
'STRIP CASTING':'LINGOTAMENTO DE TIRAS', // BÅNDSTØPING
'SPACEPORT':'ESPAÇOPORTO', // ROMHAVN
'LUNAR OPS':'OPERAÇÕES LUNARES', // MÅNEDRIFT
'ASTEROID OPS':'OPERAÇÕES NO ASTEROIDE', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'TERMINAL MAGLEV', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'O forno está esperando sucata da ponte rolante',
'Production':'Produção', // tab§Produksjon
'2× income':'Renda 2×', // tab§2× inntekt
'Stats':'Dados', // tab§Statistikk
'Settings':'Ajustes', // tab§Innstillinger
'Pads':'Quadrados', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Carregando {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Resolva o gargalo: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Junte para {0}: faltam {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'Obrigado por assistir!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'A <b>renda 2× por 10 minutos</b> está ligada.<br>O tempo restante aparece no menu.',
'Doubled!':'Dobrou!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Você ganhou <b>+{0}</b> extra.<br>No total, {1} enquanto esteve fora.',
'Welcome back':'Que bom ver você de volta', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Enquanto você esteve fora, a usina ganhou <b>{0}</b>.<br>Quer ver um vídeo curto para dobrar?',
'▶ Double it':'▶ Dobrar', // ▶ Doble
'+{0} · doubled!':'+{0} · dobrado!', // +{0} · doblet!
'The mill is complete':'A usina está completa', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 anos de aço – do Bessemer à eletro-obtenção',
'Skip':'Pular', // Hopp over
'Heats':'Corridas', // Charger
'Steel cast':'Aço lingotado', // Stål støpt
'Products sold':'Produtos vendidos', // Varer solgt
'CO₂ per tonne of steel':'CO₂ por tonelada de aço', // CO₂ per tonn stål
'Mill no. {0}':'Usina nº {0}', // Verk nr. {0}
'Your steel mill':'Sua usina de aço', // Ditt stålverk
'Keep running':'Continuar', // Fortsett
'The ending':'O final', // Avslutningen
'{0} h {1} min':'{0} h {1} min', // {0} t {1} min
'{0} min':'{0} min',
'CO₂: {0} t per tonne of steel':'CO₂: {0} t por tonelada de aço', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Todos os fornos que você construiu continuam de pé – do conversor Bessemer de 1880 ao forno de indução de 2050.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Comece uma nova usina e ganhe <b>+{0} de expertise</b>: toda a renda passa a ×{1}.',
'Earn {0} in total to start a new mill.':'Ganhe {0} no total para começar uma nova usina.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'FORNO DE ESPERA', // HOLDEOVN
'INDUCTION FURNACE':'FORNO DE INDUÇÃO', // INDUKSJONSOVN
'Molten oxide electrolysis':'Eletrólise de óxido fundido', // Smelteelektrolyse
'Hydrogen plasma':'Plasma de hidrogênio', // Hydrogenplasma
'Low-temperature electrowinning':'Eletro-obtenção a baixa temperatura', // Kald elektrolyse
'Hydrogen plasma reactor':'Reator de plasma de hidrogênio', // Hydrogenplasma-reaktor
'Holding furnace':'Forno de espera', // Holdeovn / fase§Holdeovn
'Induction furnace':'Forno de indução', // Induksjonsovn
'Cell hall':'Sala de células', // Cellehall / fase§Cellehall
'Plasma reactor':'Reator de plasma', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Sala de tanques', // Karhall / fase§Karhall
'≈6 s':'≈6 s',
'HOLDING':'F. DE ESPERA', // kart§HOLDEOVN
'INDUCTION':'F. INDUÇÃO', // kart§INDUKSJON
'Induction':'Indução', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Uma sala comprida de células de eletrólise: a corrente contínua separa o minério de ferro em aço líquido e oxigênio.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Um forno de indução na aciaria recebe o aço da sala de células e o vaza nas panelas de lingotamento. O conversor LD é desativado.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Finos de minério são soprados num arco de plasma de hidrogênio: saem aço líquido e vapor d\'água. Religue os eletrolisadores para ter hidrogênio.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'O ferro se deposita em placas dentro de tanques mornos. Robôs colhem as placas, que são fundidas num forno de indução.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'O forno de espera vira um potente forno de indução, que funde as placas de ferro da sala de tanques.',
'Iron plates':'Placas de ferro', // Jernplater
'Oxygen':'Oxigênio', // Oksygen
'cells':'células', // celler
'% running':'% em operação', // % i drift
'O₂ price ×{0}':'Preço do O₂ ×{0}', // O₂-pris ×{0}
'torches':'tochas', // brennere
'+{0} % ore fines':'+{0}% de finos de minério', // +{0} % malmstøv
'% water back':'% de água de volta', // % vann tilbake
'tanks':'tanques', // kar
'+{0} % plates':'+{0}% de placas', // +{0} % plater
'Resting – steel is made from ore':'Em repouso – o aço é feito de minério', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Em repouso – não precisa de cal nem carvão', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} t/min de H₂ para o reator de plasma', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Abastecido por: {0} · {1} t/min', // Fylles fra {0} · {1} t/min
'cell hall':'sala de células', // cellehallen
'plasma reactor':'reator de plasma', // plasmareaktoren
'tank house':'sala de tanques', // karhallen
'Waiting for plates':'Esperando placas', // Venter på plater
'The plate stack is full':'A pilha de placas está cheia', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/min de placas · {1} tanques', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Gargalo: carros de transferência', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Esperando a aciaria', // Venter på stålverket
'Bottleneck: ore fines':'Gargalo: finos de minério', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Gargalo: hidrogênio', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/min de aço · {1} células', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/min de aço · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'{0} t de aço que sobraram na linha antiga viram lingotes',
'{0} is laid down – demolish it or leave it':'{0}: fora de operação – demola ou deixe de pé', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'O hidrogênio vai para o reator de plasma – o vapor é condensado e a água volta para os eletrolisadores',
'Cells':'Células', // Celler
'{0} of {1} · {2} kA':'{0} de {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Troca de anodos', // Anodebytte
'{0} % running':'{0}% em operação', // {0} % i drift
'{0} t/min sold':'{0} t/min vendidas', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} tochas', // {0} MW · {1} brennere
'Ore fines':'Finos de minério', // Malmstøv
'Water back':'Água de volta', // Vann tilbake
'Tanks':'Tanques', // Kar
'Harvest':'Colheita', // Høsting
'{0} t/min':'{0} t/min',
'On the cathodes':'Nos catodos', // På katodene
'Cars':'Carros', // Vogner
'{0} kA per cell':'{0} kA por célula', // {0} kA per celle
'{0} t in the launder':'{0} t na calha', // {0} t i renna
'{0} % of the time running':'{0}% do tempo em operação', // {0} % av tiden i drift
'{0} t/min O₂':'{0} t/min de O₂',
'{0} t/min in':'{0} t/min entrando', // {0} t/min inn
'{0} % water back':'{0}% de água de volta', // {0} % vann tilbake
'{0} t/min H₂':'{0} t/min de H₂',
'{0} t':'{0} t',
'Plate bin {0}/{1} t':'Silo de placas {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Gargalo: água para a eletrólise', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Gargalo: carros de placas', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Pronto – esperando o forno de espera', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Pronto – religue os eletrolisadores', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Pronto – esperando o forno de indução', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Gargalo: robô de colheita', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Gargalo: tanques de eletrólise', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: demolição feita – nenhum terreno reserva livre', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Você controla a sala de células pela mesa (+10% de corrente)',
'You run the plasma reactor from the desk (+10 % power)':'Você controla o reator de plasma pela mesa (+10% de potência)',
'You run the tank house from the desk (+10 % current)':'Você controla a sala de tanques pela mesa (+10% de corrente)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'O reator de plasma precisa de hidrogênio: religue os eletrolisadores da antiga planta de DRI.',
'Steel from ore and electricity':'Aço de minério e eletricidade', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'A sala de células separa o minério de ferro com corrente contínua: o aço líquido se junta no fundo das células; o oxigênio sobe nos anodos e é vendido.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Carros de transferência levam o aço até um forno de espera por indução na aciaria, que o vaza nas panelas de lingotamento. Compre mais células e mais corrente.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'O conversor LD, o forno de fusão e a planta de DRI foram desativados. Toque para fechar.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Finos de minério são soprados num arco de plasma de hidrogênio. A redução e a fusão acontecem no mesmo vaso – saem aço líquido e vapor d\'água.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Os eletrolisadores da antiga planta de DRI produzem o hidrogênio. O condensador transforma o vapor em água de novo e a manda de volta – um ciclo que dá para ver.',
'The cell hall is laid down. Tap to close.':'A sala de células foi desativada. Toque para fechar.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'O minério de ferro é dissolvido num banho cáustico a cerca de 110 °C, e a corrente deposita ferro puro em placas nos catodos. Robôs colhem as placas.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Carros de placas levam as placas até a aciaria, onde o forno de espera agora é um potente forno de indução que as funde. Agora o gargalo é o forno.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'O reator de plasma e a planta de DRI foram desativados. Toque para fechar.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Renda <b>{0}</b> · Aço líquido <b>{1} t/min</b>',
'STEEL?':'AÇO?', // STÅL?
'FILLING':'ENCHENDO', // FYLLES
'PLATES?':'PLACAS?', // PLATER?
'Hydrogen DRI':'DRI a hidrogênio', // Hydrogen-DRI
'DRI CONVEYOR EAF':'FEA COM ESTEIRA DE DRI', // DRI-BÅNDOVN
'DRI EAF':'FEA DE DRI', // kart§DRI-BÅNDOVN
'Electric smelting':'Fusão elétrica', // Elektrisk smelteovn
'Electric smelting furnace':'Forno elétrico de fusão', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Planta de DRI a hidrogênio', // Hydrogen-DRI-anlegg
'Smelting furnace':'Forno de fusão', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'A eletrólise produz hidrogênio, que reduz pelotas de minério de ferro a DRI. O DRI quente alimenta o forno com esteira.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Funde o DRI em gusa líquido verde. Religue o conversor LD para refiná-lo.',
'Bigger rock cavern':'Caverna de rocha maior', // Større fjellhall
'DRI share':'Proporção de DRI', // DRI-andel
'Pellet type':'Tipo de pelota', // Pellettype
'BF grade':'Alto-forno', // sw§Masovn
'DR grade':'Grau RD', // sw§DR-grad
'Blast-furnace pellets':'Pelotas de alto-forno', // Masovnspellets
'DR-grade pellets':'Pelotas de grau RD', // DR-pellets
'Blast-furnace pellets (cheaper)':'Pelotas de alto-forno (mais baratas)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Caverna de rocha: estoque ×{0}', // Fjellhall: ×{0} lager
't H₂':'t H₂',
't/min':'t/min',
'+{0}% pellets':'+{0}% de pelotas', // +{0} % pellets
'Bottleneck: electrolysis':'Gargalo: eletrólise', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Gargalo: estoque de H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Gargalo: forno de cuba', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Gargalo: poucas pelotas', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Gargalo: esteira de DRI', // Flaskehals: DRI-bånd
'DRI bin full':'Silo de DRI cheio', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/min de DRI · {1}% da carga', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} t/min de DRI',
'Waiting for the LD converter':'Esperando o conversor LD', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Gargalo: potência do forno (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Esperando DRI', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'O gusa líquido verde do forno elétrico de fusão vai de carro-torpedo até o conversor',
'The scrap on the conveyor goes back to the scrap yard':'A sucata da esteira volta para o pátio de sucata',
'Rebuild':'Reconstruir', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Meta: <span>{0}</span> – pise no quadrado', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'O forno elétrico de fusão precisa do conversor: o gusa líquido verde vai de carro-torpedo até o conversor LD.',
'Hydrogen replaces coal':'O hidrogênio substitui o carvão', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Eletrolisadores produzem hidrogênio. No forno de cuba, ele reduz pelotas de minério de ferro a ferro-esponja (DRI) – da chaminé sai vapor d\'água, não CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'O DRI quente segue por uma galeria até a esteira de carga e se mistura à sucata. Mais DRI dá aço mais limpo e menos CO₂ (preço verde melhor), mas pede mais energia e cal. Escolha a proporção na chave.',
'The plant is run from the desk in the DRI plant. Tap to close.':'A planta é operada pela mesa na planta de DRI. Toque para fechar.',
'Electric smelting furnace + LD converter':'Forno elétrico de fusão + conversor LD', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'O forno elétrico de fusão transforma o DRI em gusa líquido verde com seis eletrodos em fila. A escória sai sem parar por uma ponta e é vendida para a fábrica de cimento.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'O conversor LD voltou a operar: carros-torpedo trazem o gusa líquido, e ele o sopra até virar aço, com um pouco de sucata – como antes. Agora pelotas mais baratas também servem.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'O forno com esteira está desativado num terreno reserva. Toque para fechar.',
'the shaft furnace':'o forno de cuba', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Você controla o forno de cuba pela mesa (+10% de DRI)',
'Pellet yard':'Pátio de pelotas', // Pelletlager
'Hydrogen':'Hidrogênio',
'Shaft furnace':'Forno de cuba', // Sjaktovn
'Pellets':'Pelotas',
'DRI (sponge iron)':'DRI (ferro-esponja)', // DRI (jernsvamp)
'Electrolysis':'Eletrólise', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} MW · {1} t H₂/min',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · vazão {2} t/min', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · {2} t/min entrando', // {0}/{1} t · {2} t/min inn
'Grade':'Qualidade', // Kvalitet
'DRI bin':'Silo de DRI', // DRI-lager
'{0}% (set {1}%)':'{0}% (ajuste: {1}%)', // {0} % (satt {1} %)
'CO₂':'CO₂',
'{0} t/t steel':'{0} t/t de aço', // {0} t/t stål
'Power':'Potência', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/min de gusa líquido', // {0} MW · {1} t/min råjern
'Torpedo cars':'Carros-torpedo', // Torpedovogner
'{0} × {1} t':'{0} × {1} t',
'store full':'estoque cheio', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t H₂ · vazão {2} t/min', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} de {1} t/min de DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'Proporção de DRI: {0}%', // DRI-andel {0} %
'{0} t in the furnace':'{0} t no forno', // {0} t i ovnen
'Endless rebar':'Vergalhão sem fim', // Endeløs armering
'Rebar cage':'Gaiola de armação', // Armeringskurv
'endless rebar':'vergalhão sem fim', // endeløs armering
'rebar cages':'gaiolas de armação', // armeringskurver
'Rebar cages':'Gaiolas de armação', // Armeringskurver
'Straight bars':'Barras retas', // Rette stenger
'Robot cells':'Células robóticas', // Robotceller
'By-products':'Subprodutos', // Biprodukter
'Cu {0} → {1} %':'Cu {0} → {1}%',
'Steadier superheat':'Superaquecimento mais estável', // Jevnere overheting
'Fewer defects':'Menos defeitos', // Færre feilemner
'Finds and grinds defects':'Acha e esmerilha defeitos', // Finner og sliper feil
'Green price +{0} %':'Preço verde +{0}%', // Grønn pris +{0} %
'Cast straight to rebar':'Do líquido direto ao vergalhão', // Støp rett til armering
'Bends and welds cages':'Dobra e solda gaiolas', // Bøyer og sveiser kurver
'Slag price ×{0}':'Preço da escória ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'O calor do forno vira renda', // Varme fra ovnen blir inntekt
't CO₂/t':'t CO₂/t',
'Ready for the endless line':'Pronto para a linha sem fim', // Klar for endeløs linje
'The line comes with the UHP furnace':'A linha chega com o forno UHP', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Esperando o veio', // Venter på strengen
'Roll change – the loop takes the strand':'Troca de cilindros – o laço segura o veio', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Veio mais rápido que as cadeiras – {0}% cortados', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Distribuidor quente demais – reduza a velocidade do lingotamento', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Frio demais – as válvulas estão entupindo', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Superaquecimento {0} °C · {1}% de defeitos', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'ΔT {0} °C',
'New order from a construction site – deliver within {0} min for a bonus':'Novo pedido de uma obra – entregue em {0} min e ganhe um bônus',
'Order delivered! Bonus +{0}':'Pedido entregue! Bônus +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'O pedido venceu – sem multa', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'Agora o veio de baixo entra direto na linha sem fim – sem corte, leito de resfriamento nem forno de reaquecimento.',
'Endless rebar → robot cells':'Vergalhão sem fim → células robóticas', // Endeløs armering → robotceller
'Site order #{0}':'Pedido de obra nº {0}', // Byggeplassordre #{0}
'Bonus {0}':'Bônus {0}',
'Delivered! +{0}':'Entregue! +{0}', // Levert! +{0}
'Expired – no penalty':'Venceu – sem multa', // Gikk ut – ingen straff
'{0}/{1} t':'{0}/{1} t',
'CO₂ per tonne':'CO₂ por tonelada', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t de aço', // {0} t CO₂/t stål
'Green price':'Preço verde', // Grønn pris
'Billet defects':'Defeitos nos tarugos', // Emnefeil
'Superheat':'Superaquecimento', // Overheting
'Copper in the scrap':'Cobre na sucata', // Kobber i skrapet
'Orders delivered':'Pedidos entregues', // Ordre levert
'{0} ground':'{0} esmerilhados', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Veio {0} · cadeiras {1} t/min · laço {2}%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}% para tarugos', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Distribuidor {0} °C · faixa 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}% de defeitos', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · preço verde ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}% · preço ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} em subprodutos', // {0} i biprodukter
'Income ×{0}':'Renda ×{0}', // Inntekt ×{0}
'{0} queued':'{0} na fila', // {0} i kø
'Ironworks':'Guseira', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: demolição feita · +{1} t de sucata no pátio',
'{0} is restarted':'{0}: de volta à operação', // {0} startes igjen
'Demolish':'Demolir', // Riv
'Restart':'Religar', // Start igjen
'+{0} t scrap':'+{0} t de sucata', // +{0} t skrap
'Needed now':'Precisa agora', // Trengs nå
'Locked':'Bloqueado', // Låst
'Locked – a later furnace needs it':'Bloqueado – um forno futuro vai precisar', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: fora de operação num terreno reserva – demola ou deixe de pé',
'{0} pig iron sold · +{1}':'{0} {0|barra|barras} de gusa {0|vendida|vendidas} · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Vá até a sala de controle e opere o forno você mesmo (+10% de potência)',
'the furnace':'o forno', // ovnen
'the caster':'o lingotamento', // strengen
'The automation takes over again':'A automação assume de novo', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Você controla o forno pela mesa (+10% de potência, vaza na hora)',
'You run the caster from the desk (+15 % casting speed)':'Você controla o lingotamento pela mesa (+15% de velocidade)',
'From now on the plant runs from control rooms':'A partir de agora, a usina é operada por salas de controle', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Pontes rolantes, esteiras e carros de transporte levam sucata, escória, tarugos e produtos prontos. Ninguém mais carrega peso.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Seus ajudantes viram operadores nas mesas. Você anda entre as mesas e assume o forno, o lingotamento ou uma ponte tocando na mesa – as melhorias continuam nos quadrados.',
'The old plant is still standing, mothballed. Tap to close.':'A planta antiga continua de pé, desativada. Toque para fechar.',
'MOTHBALLED':'DESATIVADO', // LAGT NED
'FURNACE':'FORNO', // OVN
'LADLE CRANE':'PONTE DE PANELA', // ØSEKRAN
'CASTER':'LINGOTAMENTO', // STRENG
'CRANE PULPIT':'PÚLPITO DA PONTE', // KRANPULT
'DESK':'MESA', // PULT
'LOCKED':'BLOQ.', // LÅST
'Operators {0} of {1}':'Operadores {0} de {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} carros · {1}', // {0} vogner ved {1}
'load {0} pcs':'carga de {0} un.', // last {0} stk
'upkeep {0}':'manutenção {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Bloqueado · nenhum forno precisa ainda', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} operadores', // {0} operatører
'You are in control':'Você está no controle', // Du styrer
'Automatic':'Automático', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'Desativados: {0} · manutenção {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'CALHA', // SJAKT
'charging crane':'ponte de carga', // chargeringskran
'Bottleneck: charging conveyor':'Gargalo: esteira de carga', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Gargalo: ponte de carga', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Gargalo: pouca sucata chegando', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'A ponte de carga espalha a sucata por todo o trecho de carga – ninguém precisa carregar sucata.',
'{0} t/min into the furnace':'{0} t/min entrando no forno', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Sucata na entrada do forno: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Gás no forno: cerca de {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Gás na saída do túnel: cerca de {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Última medição: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Esperando a primeira medição', // Venter på første måling
'{0} readings':'{0} medições', // {0} målinger
'Slag {0}/{1}':'Escória {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Içamento de {0} t', // Løft {0} t
'Crane':'Ponte', // Kran
'Conveyor':'Esteira', // Bånd
'Preheating':'Pré-aquecimento', // Forvarming
'{0} t/min · lift {1} t':'{0} t/min · içamento de {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/min · máx. {1} t/min', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'A ponte não consegue manter a linha cheia – compre Ponte de sucata ou Ímã maior.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'A linha está cheia, mas a esteira anda devagar demais – compre Esteira de carga mais rápida.',
'The scrap yard is empty – buy Scrap supply.':'O pátio de sucata está vazio – compre Mais sucata.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Tubo longo acoplado', // Skjermrør på
'Shroud parked':'Tubo longo recolhido', // Skjermrør parkert
'Steel level {0} %':'Nível do aço: {0}%', // Stålnivå {0} %
'{0} billets on the cooling bed':'{0} tarugos no leito de resfriamento', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} de {1} veios em uso', // {0} av {1} strenger i bruk
'ELECTRIC':'FORNO ELÉTRICO', // EL-OVN
'BLAST FURNACE':'ALTO-FORNO', // MASOVN
'CLOSED':'FECHADO', // NEDLAGT
'PLOT':'TERRENO', // TOMT
'SCRAP PILE 2':'PILHA DE SUCATA 2', // SKRAPHAUG 2
'BESSEMER':'BESSEMER', // kart§BESSEMER
'OPEN HEARTH':'SIEMENS-MARTIN', // SM-OVN / kart§SM
'LD CONVERTER':'CONVERSOR LD', // LD-KONVERTER
'ARC FURNACE':'FORNO A ARCO', // LYSBUEOVN
'UHP ARC FURNACE':'FORNO A ARCO UHP', // UHP-LYSBUEOVN
'CONVEYOR EAF':'FEA COM ESTEIRA', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'FORNO ELÉTRICO DE REDUÇÃO', // EL-RÅJERNSOVN
'Pig iron':'Gusa', // Masseljern
'Ingot':'Lingote', // Støpeblokk
'Billet':'Tarugo', // Emne
'Rebar':'Vergalhão', // Armeringsstål / Armering
'Quenched rebar':'Vergalhão temperado', // Bråkjølt armering
'Wire rod':'Fio-máquina', // Valstråd
'Rebar mesh':'Tela soldada', // Armeringsnett
'Bent rebar':'Vergalhão dobrado', // Bøyd armering
'Slag (aggregate)':'Escória (brita)', // Slagg (pukk)
'scrap':'sucata', // skrap
'ore':'minério', // malm
'pig iron':'gusa', // masseljern
'slag':'escória', // slagg
'electrodes':'eletrodos', // elektroder
'moulds':'lingoteiras', // kokiller
'hot moulds':'lingoteiras quentes', // varme kokiller
'runner bricks':'tijolos de canal', // kanalstein
'hot-top compound':'pó exotérmico', // varmholdsmasse
'ingots':'lingotes', // støpeblokker
'billets':'tarugos', // emner
'rebar':'vergalhão', // armeringsstål / armering
'wire rod':'fio-máquina', // valstråd
'rebar mesh':'tela soldada', // armeringsnett
'bent rebar':'vergalhão dobrado', // bøyd armering
'bars':'barras', // stenger
'Bessemer converter':'Conversor Bessemer', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Forno Siemens-Martin', // Siemens-Martin-ovn
'LD (BOF) converter':'Conversor LD', // LD-konverter
'Electric arc furnace':'Forno elétrico a arco', // Lysbueovn
'UHP electric arc furnace':'Forno a arco UHP', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Forno a arco com esteira', // Båndchargert ovn
's blow':'s de sopro', // s blåsing
'MW gas':'MW de gás', // MW gass
'≈20 min':'≈20 min',
'≈8 h':'≈8 h', // ≈8 t
'≈40 min':'≈40 min',
'≈2 h':'≈2 h', // ≈2 t
'<60 min':'<60 min',
'lime/dolomite':'cal/dolomita', // kalk/dolo
'oxygen':'oxigênio', // oksygen
'coal':'carvão', // kull
'coke':'coque', // koks
'hot stoves':'regeneradores', // cowpere
'Coke blast furnace':'Alto-forno a coque', // Koksmasovn
'Electric iron smelter':'Forno elétrico de redução', // Elektrisk råjernsovn
'Open hearth':'Siemens-Martin', // SM-ovn
'Ladle furnace':'Forno-panela', // Øseovn
'Caster':'Lingot. contínuo', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Lingotamento contínuo', // Stranggjuting
'Rolling mill':'Laminador', // Valseverk
'Electric smelter':'Forno elétrico de redução', // El-råjernsovn
'Railway':'Ferrovia', // Jernbane
'Conversion':'Conversão', // Omlegging
'Conversion: arc furnace':'Conversão: forno a arco', // Omlegging: lysbueovn
'UHP furnace':'Forno UHP', // UHP-ovn
'Quench line':'Linha de têmpera', // Bråkjøling
'Mesh welding':'Tela soldada', // Nettverk
'Conveyor charging':'FEA esteira', // Båndchargering
'Cut & bend':'Corte e dobra', // Klipp og bøy
'Quay':'Cais', // Kai
'Blast furnace & Bessemer':'Alto-forno e Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Gusa líquido e sucata entram em caixas – corridas maiores, mas precisa de cal.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'O ajuste de ligas e de temperatura na panela dá mais qualidade e um preço maior.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Oxigênio puro soprado de cima por uma lança. Quase tudo gusa líquido, com um pouco de sucata.',
'Same price, but 97% yield instead of about 85%.':'Mesmo preço, mas rendimento de 97% em vez de uns 85%.',
'Reheating furnace and rolling line: billets become rebar.':'Forno de reaquecimento e linha de laminação: tarugos viram vergalhão.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Três eletrodos Söderberg e topo fechado. O coque é só o redutor – a energia vem da eletricidade.',
'The train pays more per tonne than the truck.':'O trem paga mais por tonelada do que o caminhão.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'A guseira fecha. O aço passa a ser feito de sucata num forno elétrico a arco.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Painéis refrigerados a água, um transformador grande, lanças de O₂ e injeção de carvão.',
'Quenching gives B500 rebar without expensive alloys.':'A têmpera dá vergalhão B500 sem ligas caras.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Bloco acabador, formador de espiras e esteira de resfriamento. Com caminhão próprio.',
'Wire rod is welded into rebar mesh.':'O fio-máquina vira tela soldada.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Carga contínua por um túnel de pré-aquecimento, com banho sempre plano.',
'Rebar cut and bent to order for each building project.':'Vergalhão cortado e dobrado sob medida para cada obra.',
'Ships pay the best price, for export.':'Navios pagam o melhor preço, para exportação.', // Skip gir best pris for eksport.
'More charging boxes':'Mais caixas de carga', // Flere chargeringskasser
'Faster charging conveyor':'Esteira de carga mais rápida', // Raskere chargeringsbånd
'Wall-mounted injectors':'Injetores de parede', // Veggmonterte injektorer
'Door lance manipulator':'Manipulador de lança', // Dørlansemanipulator
'Bigger charging belt':'Correia de carga maior', // Større chargeringsbånd
'Ready for the next heat':'Pronto para a próxima corrida', // Klar for neste charge
'The ladle crane is on its way':'A ponte de panela está a caminho', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Pronto – uma carga completa espera o forno', // Klar – full charge til ovnen
'The torpedo car is on its way':'O carro-torpedo está a caminho', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Capacidade total – aqui está tudo no máximo', // Full kapasitet – alt her er maks oppgradert
'maglev':'maglev',
'Zoom in to see and buy upgrades':'Aproxime o zoom para ver e comprar melhorias', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'LIMPAR', // VASK
'The cleaning crew is on its way: {0}':'A equipe de limpeza está a caminho: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Usina arrumada: +3% de renda por 10 min', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'A usina está limpa', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'A usina roda a <b>{0}%</b> do que o forno consegue',
'Held back by <b class="bad">{0}</b>':'Travada por: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'{0}: é aqui que a usina trava', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Compre <b>{0}</b> ({1}) – isso resolve o gargalo daqui.',
'Go there':'Ir até lá', // Gå dit
'Everything runs, but {0} is waiting':'Tudo funciona, mas tem espera em: {0}', // Alt går, men {0} venter
'Everything flows':'Tudo flui', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Junte para a próxima construção: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Melhore o forno para fazer mais aço.', // Oppgrader ovnen for å lage mer stål.
'holding back':'travando', // bremser
'running fine':'tudo certo', // går fint
'Buy {0}':'Comprar {0}', // Kjøp {0}
'YOU':'VOCÊ', // DEG
'The numbers are tonnes per minute out of each station.':'Os números são toneladas por minuto na saída de cada estação.',
'Product or money':'Produto ou dinheiro', // Produkt eller penger
'Simple':'Simples', // Enkel
'Tiles':'Blocos', // Fliser
'Works':'Usina', // Verket
'Line':'Linha', // Linje
'Flow width':'Largura do fluxo', // Flytbredde
'Load':'Ocupação', // Belastning
'Got it':'Entendi', // Skjønner
'You carry {0} of {1}':'Você carrega {0} de {1}', // Du bærer {0} av {1}
'{0} t in all':'{0} t no total', // {0} t til sammen
'Hide':'Ocultar', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'As bolinhas mostram como está cada estação: verde vai bem, amarelo espera alguma coisa, vermelho trava a usina inteira. O cartão no topo diz o que fazer.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Um bloco por estação, na ordem em que o aço passa. A barra mostra quanto da capacidade está em uso.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Os galpões aparecem onde ficam na usina. A cor mostra o estado, as linhas mostram o caminho do aço, e a bolinha é você.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Linhas grossas são muito fluxo. Alterne entre produto e dinheiro no topo.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'O rio é o aço passando pela linha: quanto mais largo, mais passa. Onde ele estreita está o gargalo.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Barra cheia quer dizer que a estação trabalha no limite. Quase vazia, que ela espera algo que vem antes.',
'The cleaning crew washes {0} halls':'A equipe de limpeza lava {0} galpões', // Vaskelaget vasker {0} haller
'Boss':'Chefe', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Os chefes fazem a ronda pela usina de prancheta na mão. Eles não põem a mão na massa, mas ficam de olho em tudo.',
'Not enough money ({0})':'Dinheiro insuficiente ({0})', // For lite penger ({0})
'Cleans every {0} min':'Limpa a cada {0} min', // Vask hvert {0}. min
'The new plant starts at level {0}':'A nova instalação começa no nível {0}', // Det nye anlegget starter på nivå {0}
'pcs':'un.', // stk
'+{0}% speed':'+{0}% de velocidade', // +{0} % fart
'+{0}% capacity':'+{0}% de capacidade', // +{0} % kapasitet
'+{0}% scrap':'+{0}% de sucata', // +{0} % skrap
'Fetches by itself':'Busca sozinha', // Henter selv
'boxes':'caixas', // kasser
'+{0}% box':'+{0}% na caixa', // +{0} % kasse
'+{0}% bucket':'+{0}% no cestão', // +{0} % kurv
'−{0}% time':'−{0}% de tempo', // −{0} % tid
'Taps the furnace for you':'Vaza o forno para você', // Tapper ovnen for deg
'ladles':'panelas', // øser
'Empties by itself':'Esvazia sozinho', // Tømmer selv
'Refills by itself':'Repõe sozinha', // Fyller selv
'Build the plant':'Construir a instalação', // Bygg anlegget
'+{0}% O₂':'+{0}% de O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0}% kWh/t', // −{0} % kWh/t
'Faster set-up':'Preparo mais rápido', // Raskere oppsett
'Less crop loss':'Menos perda no corte', // Mindre kapp
'+{0}% yield':'+{0}% de rendimento', // +{0} % utbytte
'Sequence casting':'Lingotamento em sequência', // Sekvensstøping
'Moves by itself':'Move sozinha', // Flytter selv
'Roller table':'Mesa de rolos', // Rullebane
'+{0}% price':'+{0}% no preço', // +{0} % pris
'+{0}% all buyers':'+{0}% em todos os compradores', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0}% de velocidade de laminação', // +{0} % valsefart
'+{0}% power':'+{0}% de potência', // +{0} % effekt
'+{0}% hot metal':'+{0}% de gusa líquido', // +{0} % råjern
'+{0}% ore':'+{0}% de minério', // +{0} % malm
'cars':'carros', // vogner
'{0} → {1}% iron':'{0} → {1}% de ferro', // {0} → {1} % jern
'Hot metal':'Gusa líquido', // Råjern
'Casting':'Lingotando', // Støping / Støper
'Mill program':'Programa do laminador', // Valseprogram
'Auto':'Auto',
'Ingots':'Lingotes', // Blokk / Støpeblokker
'Both':'Ambos', // Begge
'Melt shop':'Aciaria', // Stålverk
'Sale':'Venda', // Salg
'ONWARD':'ADIANTE', // VIDERE
'Build: {0}':'Construir: {0}', // Bygg: {0}
'New Mill':'Nova usina', // Nytt verk
'Helpers {0} of {1}':'Ajudantes {0} de {1}', // Hjelpere {0} av {1}
'MAX':'MÁX.', // MAKS
'Level {0}/{1}':'Nível {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Fase {0} · nova estação', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} de expertise', // +{0} ekspertise
'Earn {0} in total':'Ganhe {0} no total', // Tjen {0} totalt
'TAP':'VAZAR', // TRYKK / TAPP
'NEXT':'PRÓXIMO', // NESTE
'READY':'PRONTO', // KLAR
'The charging area is full':'A área de carga está cheia', // Chargeringen er full
'Nowhere to deliver':'Não há onde entregar', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Pote de escória cheio – o forno parou!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – PRONTO!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Pronto para vazar! Pise em VAZAR', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Corrida {0}: {1} t de aço', // Charge {0}: {1} t stål
'Quality ×{0}':'Qualidade ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Aço preso nos canais: −{0}%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} lingotes', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Agora a ponte de minério busca o minério sozinha.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Agora a ponte de sucata busca a sucata sozinha.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0} – compra feita!', // {0} – kjøpt!
'New furnace: {0}!':'Novo forno: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Sem energia externa – a oxidação fornece o calor',
'tap-to-tap {0} in real life':'{0} por corrida na vida real', // tap-til-tap {0}
'needs {0}':'precisa de {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'A carga: {0}–{1}% de gusa líquido, o resto é sucata',
'New iron furnace: {0}!':'Novo forno de gusa: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'Construção pronta: {0}!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'A conversão: a guseira fecha – daqui em diante é sucata e arco elétrico',
'{0} pig iron are ready for sale at the ore train':'{0} {0|barra|barras} de gusa para vender no trem de minério',
'The ore helpers get new jobs · +{0} refunded':'Os ajudantes de minério ganham novas funções · +{0} devolvidos', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Nova usina! Renda ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Novo jogo iniciado', // Nytt spill startet
'No empty ladle under the tap':'Nenhuma panela vazia sob o forno', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Precisa de uma panela vazia sob o forno', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Usina no nível {0}! Bônus +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'A ponte voltou a trabalhar sozinha', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'No seu controle: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Enquanto você esteve fora: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Nova usina! Agora você começa direto do minério: alto-forno, carros-torpedo e um conversor Bessemer.',
'Starting bonus from your previous mill: +{0}':'Bônus inicial da usina anterior: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Fase 1: alto-forno e conversor Bessemer', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Toque em qualquer coisa para ver uma explicação', // Trykk på hva som helst for en forklaring
'All rights reserved':'Todos os direitos reservados', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Toque e segure em qualquer coisa para ver uma explicação', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Toque para andar · deslize para olhar em volta', // Trykk for å gå · sveip for å se deg rundt
'presents':'apresenta', // presenterer
'Drag anywhere to walk':'Arraste em qualquer lugar para andar', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Gargalo: sucata para o forno', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Caixa de sucata cheia (um pouco de sucata de resfriamento)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Carga completa', // Chargering full
'Bottleneck: ladle ({0})':'Gargalo: panela ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Gargalo: panela', // Flaskehals: øse
'ingot casting':'fundição de lingotes', // blokkstøping
'caster':'lingotamento contínuo', // streng
'ladle furnace':'forno-panela', // øseovn
'queue':'fila', // kø
'crane':'ponte', // kran
'Ready – step on TAP':'Pronto – pise em VAZAR', // Klar – gå på TAPP
'Bottleneck: {0}':'Gargalo: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Gargalo: sem {0}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Esperando eletrodos', // Venter på elektroder
'Hot metal goes to sale (switch)':'O gusa líquido vai para a venda (chave)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Esperando gusa líquido', // Venter på råjern
'Bottleneck: the furnace':'Gargalo: o forno', // Flaskehals: ovnen
'Waiting for scrap':'Esperando sucata', // Venter på skrap
'Waiting for an empty ladle':'Esperando uma panela vazia', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Gargalo: esperando panela', // Flaskehals: venter på øse
'Charging':'Carregando', // Chargerer
'Refining':'Refinando', // Raffinerer
'Tapping soon':'Vaza daqui a pouco', // Tapper snart
'Tapping':'Vazando', // v§Tapper
'Blowing':'Soprando', // Blåser
'Switch: hot metal to sale':'Chave: gusa líquido para a venda', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Gargalo: minério para o forno', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Gargalo: carros-torpedo', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Gargalo: potência do forno (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Gargalo: o alto-forno', // Flaskehals: masovnen
'Waiting for ore':'Esperando minério', // Venter på malm
'Surplus is cast into pig iron':'O excedente vira gusa sólido', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Esperando um carro-torpedo', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/min de gusa líquido', // {0} t/min råjern
'Missing {0}':'Falta: {0}', // Mangler {0}
'Supply OK':'Suprimentos OK', // Nok forsyning
'Missing {0} plant':'Falta fábrica: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Gargalo: a ponte de panela', // Flaskehals: øsekranen
'Treating':'Tratando', // Behandler
'Bottleneck: ladle furnace':'Gargalo: forno-panela', // Flaskehals: øseovn
'Waiting for steel':'Esperando aço', // Venter på stål
'No moulds!':'Sem lingoteiras!', // Mangler kokiller!
'Bottleneck: ingot casting':'Gargalo: fundição de lingotes', // Flaskehals: blokkstøping
'Bottom pouring':'Enchendo por baixo', // Stigstøper
'The switch is set to Caster':'A chave está em Lingot. contínuo', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Auto: o aço vai para o lingotamento contínuo', // Auto: stålet går til strengen
'Auto: takes the surplus':'Auto: fica com o excedente', // Auto: tar overskuddet
'ladle car':'carro-panela', // øsevogn
'Ladle car on its way':'Carro-panela a caminho', // Øsevogna kommer
'Under the tap – filling':'Sob o forno – enchendo', // Under tappen – fylles
'Under the tap – ready':'Sob o forno – pronta', // Under tappen – klar
'Under the tap':'Sob o forno', // Under tappen
'To the ladle furnace':'Indo para o forno-panela', // Kjører til øseovnen
'In the ladle furnace':'No forno-panela', // I øseovnen
'To the ladle stand':'Indo para o suporte de panelas', // Kjører til øsestolen
'Picking up an empty ladle':'Buscando uma panela vazia', // Henter tom øse
'Empty ladle to the tap':'Levando panela vazia ao forno', // Kjører tom øse til tappen
'{0} % busy':'{0}% ocupado', // {0} % i bruk
'on the ladle stand':'no suporte de panelas', // på øsestolen
'on the ladle car':'no carro-panela', // på øsevogna
'Bottleneck: strands':'Gargalo: veios', // Flaskehals: strenger
'Casting · {0} strands':'Lingotando · {0} veios', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Lingotando · {0} veios · {1} m/min', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} de {1} veios · {2} m/min', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Velocidade de lingotamento {0} m/min ({1}% do máx.)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Esperando a ponte de panela', // Venter på øsekranen
'The switch is set to Ingots':'A chave está em Lingotes', // Bryteren står på Blokk
'Bottleneck':'Gargalo', // Flaskehals
'Mill program: Rebar':'Programa do laminador: Vergalhão', // Valseprogram: Armering
'Mill program: Wire rod':'Programa do laminador: Fio-máquina', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Os tarugos vão para a venda (menu)', // Emner går til salg (meny)
'Carry {0} here':'Traga {0} para cá', // Bær {0} hit
'Waiting for {0}':'Esperando {0}', // Venter på {0}
'the skip':'o skip', // skipet
'the ore train':'o trem de minério', // malmtoget
'the charging area':'a área de carga', // chargeringen
'the electrode rack':'o suporte de eletrodos', // elektrodestativet
'the bottom plate':'a placa-base', // bunnplata
'the mould store':'o depósito de lingoteiras', // kokillelageret
'the slag yard':'o pátio de escória', // slaggplassen
'the truck':'o caminhão', // lastebilen
'truck 2':'o caminhão 2', // lastebil 2
'the train':'o trem', // toget
'the quay':'o cais', // kaia
'the reheating furnace':'o forno de reaquecimento', // gjennomvarmingsovnen
'the mesh welder':'a solda de tela', // nettverket
'cut & bend':'o corte e dobra', // klipp og bøy
'Carry {0} to {1}':'Leve {0} até {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'O alto-forno está sem minério', // Masovnen mangler malm
'The furnace is out of scrap':'O forno está sem sucata', // Ovnen mangler skrap
'The furnace is out of electrodes':'O forno está sem eletrodos', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Pegue {0} no pátio de minério', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Pegue {0} na pilha de sucata', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Pegue {0} no depósito de lingoteiras', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Pegue {0} na placa-base', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Pegue {0} no pote de escória', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Pegue {0} no estoque', // Hent {0} fra lageret
'Fetch {0}':'Pegue {0}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Pise em <span>VAZAR</span> para vazar o forno', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Venda os lingotes no <span>caminhão</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Coloque as lingoteiras na <span>placa-base</span>',
'Carry hot moulds to the <span>mould store</span>':'Leve as lingoteiras quentes ao <span>depósito de lingoteiras</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Coloque o minério no <span>skip</span> – ele sobe até o alto-forno',
'Put the scrap in the <span>{0}</span>':'Coloque a sucata aqui: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'caixa de sucata', // skrapkassa
'charging boxes':'caixas de carga', // chargeringskassene
'Pick up the <span>ingots</span>':'Pegue os <span>lingotes</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Enchimento por baixo: o aço sobe nas lingoteiras!',
'The stripper crane lifts off the moulds':'A ponte retira as lingoteiras', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Os lingotes estão solidificando …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Pegue minério no <span>pátio de minério</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Pegue sucata na <span>pilha de sucata</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'O aço está vazando para a panela!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'O conversor se inclina: entram sucata e <span>gusa líquido</span>',
'The converter blows air through the hot metal … <span>{0} °C</span>':'O conversor sopra ar pelo gusa líquido … <span>{0} °C</span>',
'Taking a sample …':'Tirando uma amostra …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Esperando <span>gusa líquido</span> do alto-forno ({0} t prontas)',
'Refining … <span>{0} °C</span>':'Refinando … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'O forno está fundindo … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'O forno de espera aguarda o aço da planta',
'The induction furnace is waiting for iron plates':'O forno de indução aguarda placas de ferro',
'The holding furnace is filling … <span>{0} %</span>':'O forno de espera está enchendo … <span>{0}%</span>',
'Goal: <span>New Mill</span> is ready':'Meta: <span>Nova usina</span> disponível', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Meta: ganhe {0} → <span>Nova usina</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Meta: construir <span>{0}</span> – pise no quadrado',
'Goal: earn {0} → <span>{1}</span>':'Meta: ganhe {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'O forno está pronto – pise em VAZAR', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'O pote de escória está cheio! Primeiro: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'O forno parou!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'O pote de escória está cheio – leve a escória ao pátio de escória',
'fixes the bottleneck':'resolve o gargalo', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Nova estação pronta – melhore: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Compre: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Vá até {1} e pegue {0}', // Hent {0} ved {1}
'Next: {0} – {1}':'Próximo: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Tudo construído! Ganhe o máximo que puder.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Fase {0} · Nível {1}', // Fase {0} · Nivå {1}
'charging':'carregando', // chargerer
'blowing {0}%':'soprando {0}%', // blåser {0} %
'waiting for hot metal':'esperando gusa líquido', // venter på råjern
'refining':'refinando', // raffinerer
'tapping soon':'vaza daqui a pouco', // tapper snart
'tapping':'vazando', // tapper
'hot metal {0} t':'gusa {0} t', // råjern {0} t
'Release {0}':'Soltar {0}', // Slipp {0}
'Drive {0}':'Controlar {0}', // Styr {0}
'scrap crane':'ponte de sucata', // skrapkran
'ore crane':'ponte de minério', // malmkran
'ladle crane':'ponte de panela', // øsekran
'magnet crane':'ponte de ímã', // magnetkran
'double load':'carga dobrada', // dobbel last
'faster':'mais rápida', // raskere
'Sound':'Som', // Lyd
'Machines & footsteps':'Máquinas e passos', // Maskinlyd og skritt
'Vibration':'Vibração', // Vibrasjon
'On':'Sim', // På
'Off':'Não', // Av
'Automatic transport: onward or sale':'Transporte automático: adiante ou venda', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Os ajudantes entregam para', // Hjelpere leverer til
'Best price':'Melhor preço', // Beste pris
'Truck':'Caminhão', // Lastebil
'Train':'Trem', // Tog
'Prices per tonne (truck)':'Preços por tonelada (caminhão)', // Priser per tonn (lastebil)
'Statistics':'Estatísticas', // Statistikk
'Reset the game':'Zerar o jogo', // Nullstill spillet
'Reset':'Zerar', // Nullstill
'Delete everything?':'Apagar tudo?', // Slette alt?
'Yes, delete':'Sim, apagar', // Ja, slett
'Cancel':'Cancelar', // Avbryt
'Menu':'Menu', // Meny
'Zoom out':'Afastar o zoom', // Zoom ut
'Zoom in':'Aproximar o zoom', // Zoom inn
'Hot metal → melt shop':'Gusa líquido → aciaria', // Råjern → stålverket
'Billets → reheating':'Tarugos → reaquecimento', // Emner → gjennomvarming
'Rebar → cut & bend':'Vergalhão → corte e dobra', // Armering → klipp og bøy
'Quench → cut & bend':'Têmpera → corte e dobra', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Fio-máquina → tela soldada', // Valstråd → nettverk
'Onward':'Adiante', // Videre
'special steel':'aço especial', // spesialstål
'locked':'bloqueado', // låst
'Delivering to the {0} now · ×{1} the truck price':'Entrega agora: {0} · ×{1} do preço do caminhão',
'truck':'caminhão', // lastebil
'train':'trem', // tog
'quay':'cais', // kai
'Play time':'Tempo de jogo', // Spilletid
'Furnace':'Forno', // Ovn
'{0} t made':'{0} t feitas', // {0} t laget
'Heats tapped':'Corridas vazadas', // Charger tappet
'Scrap melted':'Sucata fundida', // Skrap smeltet
'Billets':'Tarugos', // Emner
'Ingot yield':'Rendimento dos lingotes', // Utbytte blokk
'Sold':'Vendas', // Solgt / Selges
'Income':'Renda', // Inntekt
'Earned in total':'Total ganho', // Tjent totalt
'Expertise':'Expertise', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Você precisa de mais renda nesta usina. Ganhe <b>{0}</b> no total para o seu primeiro ponto de expertise.',
'Start a New Mill?':'Começar uma nova usina?', // Start nytt verk?
'Start New Mill':'Começar nova usina', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Você constrói uma nova usina de aço do zero e ganha <b>+{0} de expertise</b> – toda a renda passa a <b>×{1}</b> para sempre.<br>Dinheiro, estações e melhorias voltam ao zero.',
'How to play':'Como jogar', // Slik spiller du
'Show':'Mostrar', // Vis
'Start':'Começar',
'Share anonymous play stats':'Compartilhar dados de jogo anônimos', // Del anonym spillstatistikk
'Feedback':'Opinião', // Tilbakemelding
'Send':'Enviar',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Você assume uma pequena guseira: um alto-forno a coque e um conversor Bessemer.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Carregue minério e sucata, fique sobre os quadrados para comprar melhorias e contrate ajudantes.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Faça a usina crescer por mais de dois séculos de siderurgia – de 1880 até a Lua e os asteroides.',
'MAP':'MAPA', // KART
'Map':'Mapa', // Kart
'Map of the line':'Mapa da linha', // Kart over linja
'Map of the production line':'Mapa da linha de produção', // Kart over produksjonslinja
'Map view':'Visão do mapa', // Kartvisning
'Product flow':'Fluxo de produto', // Produktflyt
'Money flow':'Fluxo de dinheiro', // Pengeflyt
'Close the map':'Fechar o mapa', // Lukk kartet
'Close':'Fechar', // Lukk
'The line from scrap to sale':'A linha, da sucata à venda', // Linja fra skrap til salg
'Fit the map':'Ajustar o mapa', // Tilpass kartet
'Ore yard':'Pátio de minério', // Malmlager
'Iron furnace':'Forno de gusa', // Råjernsovn
'Lime / dolo':'Cal / dolomita', // Kalk / dolo
'Scrap yard':'Pátio de sucata', // Skrapplass
'Ingot casting':'Fundição de lingotes', // Blokkstøping
'Reheating':'Reaquecimento', // Gjennomvarming
'LD (BOF)':'LD', // kart§LD
'EAF':'FEA', // kart§EAF
'UHP EAF':'FEA UHP', // kart§UHP EAF
'BLAST FURN.':'ALTO-FORNO', // kart§MASOVN
'EL. SMELTER':'F. REDUÇÃO', // kart§EL-RÅJERN
'Ore':'Minério', // Malm
'Hot metal (liquid)':'Gusa (líquido)', // Råjern (flytende)
'Scrap':'Sucata', // Skrap
'Liquid steel':'Aço líquido', // Flytende stål
'Slag':'Escória', // Slagg
'closed':'fora de uso', // nedlagt
'next build':'próxima construção', // neste bygg
'next · {0}':'próxima · {0}', // neste · {0}
'{0} to run':'{0} de operação', // {0} drift
'out {0} t/min':'sai {0} t/min', // ut {0} t/min
'bottleneck':'gargalo', // flaskehals
'truck · train · quay':'caminhão · trem · cais', // bil · tog · kai
'truck · train':'caminhão · trem', // bil · tog
'per min':'por min',
'not built':'não construído', // ikke bygget
'BOTTLENECK':'GARGALO', // FLASKEHALS
'WAITING':'ESPERANDO', // VENTER
'measured · rolling average · per game minute':'medido · média móvel · por minuto de jogo', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Renda <b>{0}</b> · Fundindo <b>{1} t/min</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'sem gargalo', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Gargalo: {0} – capacidade pequena demais', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'A guseira fechou na conversão. Agora o aço é feito de sucata.',
'{0} pig iron are left for sale.':'Barras de gusa para vender: {0}.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Próxima construção: <b>{0}</b> · {1}. Você constrói no quadrado do terreno.',
'Capacity':'Capacidade', // Kapasitet
'{0} t/min of steel':'{0} t/min de aço', // {0} t/min stål
'Furnace wants':'O forno pede', // Ovnen vil
'{0} t/min while melting':'{0} t/min durante a fusão', // {0} t/min når den smelter
'Avg. use':'Uso médio', // Snitt bruk
'Running cost':'Custo de operação', // Drift
'{0} · paid once':'{0} · pago uma vez', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Enquanto funde ou sopra, o forno precisa de mais do que a instalação consegue dar, então trabalha mais devagar. A média é menor porque o forno também carrega e vaza. Melhore a instalação até pelo menos {0} t/min.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'A instalação dá conta do forno. A média é menor que a capacidade porque o forno também carrega e vaza.',
'nothing yet':'nada ainda', // ingenting ennå
'Total':'Total', // Sum
'{0} · {1} from {2}':'{0} · {1} de {2}', // {0} · {1} fra {2}
'missing':'falta', // mangler
'In':'Entra', // Inn
'Out':'Sai', // Ut
'Value in {0} → out {1}':'Valor: entra {0} → sai {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Utilização', // Utnyttelse
'Helpers':'Ajudantes', // Hjelpere
'{0} of {1}':'{0} de {1}', // {0} av {1}
'Upgr.':'Melhorias', // Oppgr.
'can be bought':'à venda', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Cada melhoria tem o próprio quadrado na estação – você escolhe a ordem. Bloqueado = chega com um forno futuro ou uma nova construção.',
'BUCKET':'CESTÃO', // KURV
'BOXES':'CAIXAS', // KASSER
'SCRAP':'SUCATA', // SKRAP
'BELT':'ESTEIRA', // BÅND
'AUTO':'AUTO',
'ORE':'MINÉRIO', // MALM
'TRAIN':'TREM', // TOG
'QUAY':'CAIS', // KAI
'SLAG':'ESCÓRIA', // SLAGG
'PLATE':'PLACA',
'BILLETS':'TARUGOS', // EMNER
'COILS':'BOBINAS', // KVEILER
'BARS':'BARRAS', // STENGER
'ELECTRODES':'ELETRODOS', // ELEKTRODER
'RUNNER BRICKS':'TIJOLOS DE CANAL', // KANALSTEIN
'HOT-TOP':'PÓ EXOTÉRMICO', // HETTEPULVER
'Runner bricks ready':'Tijolos de canal prontos', // Kanalstein klar
'Laying runners …':'Montando os canais …', // Murer kanaler …
'MOULDS · {0} ready':'LINGOTEIRAS · {0} prontas', // KOKILLER · {0} klare
'{0} cooling':'{0} esfriando', // {0} kjøles
'{0} hot':'{0} quentes', // {0} varme
'HOT METAL':'GUSA LÍQUIDO', // RÅJERN
'COKE IS BOUGHT IN':'COQUE COMPRADO FORA', // KOKS KJØPES INN
'COLD BLAST':'SOPRO FRIO', // KALDBLÅST
'SKIP':'SKIP',
'CRANE DRIVER':'OPERADOR DE PONTE', // KRANFØRER
'OPERATOR':'OPERADOR', // OPERATØR
'TAPPER':'FORNEIRO',
'STOPPED':'PARADO', // STOPP
'TAPPING':'VAZANDO', // v§TAPPER
'BOILING':'FERVENDO', // KOKER
'SAMPLE':'AMOSTRA', // PRØVE
'HEATING':'AQUECENDO', // VARMER
'SUPPLY':'SUPRIMENTOS', // FORSYNING
'CHARGING':'CARREGANDO', // CHARGERER
'BLOWING':'SOPRANDO', // BLÅSER
'MELTING':'FUNDINDO', // SMELTER
'IRON?':'GUSA?', // RÅJERN?
'LOADING':'CARREGANDO', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'Conversor LD', // fase§LD-konverter
'El. smelter':'F. redução', // fase§El-råjernsovn
'next: {0}':'próxima: {0}', // neste: {0}
'{0} of {1} t/min':'{0} de {1} t/min', // {0} av {1} t/min
'paid {0}':'pago {0}', // betalt {0}
'Now: {0}':'Agora: {0}', // Nå: {0}
'Filled {0}/{1} t':'Cheio {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Preço: caminhão ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'{0} para pegar', // {0} å hente
'{0} of {1} electrodes':'{0} de {1} eletrodos', // {0} av {1} elektroder
'Moulds {0}/{1}':'Lingoteiras {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} prontas · {1} esfriando', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Fila {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Pote de escória {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'{0} no estoque', // {0} på lager
'{0} cars':'{0} carros', // {0} vogner
'{0} car':'{0} carro', // {0} vogn
'Needs {0}.':'Precisa de {0}.', // Trenger {0}.
'in the furnace {0} t':'no forno {0} t', // i ovnen {0} t
'scrap bucket':'cestão de sucata', // skrapkurv
'Charging conveyor':'Esteira de carga', // Chargeringsbånd
'waiting':'esperando', // venter
'filling':'enchendo', // fylles
'waiting for the crane':'esperando a ponte', // venter på kranen
'being lifted':'sendo içada', // løftes
'in the ladle furnace':'no forno-panela', // i øseovnen
'on the ladle turret':'na torre de panelas', // på øsetårnet
'casting':'lingotando', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Área de jogo do Molten Mill. Arraste ou use as setas para andar. Fique sobre os quadrados para comprar. Toque nas coisas para ver uma explicação.',
'CLEARED SITE':'TERRENO LIMPO', // RYDDET TOMT
'Cleared site':'Terreno limpo', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Aqui ficava uma planta antiga. Ela foi desmontada e o terreno, arrumado – gramado, árvores e bancos na época da siderurgia, um campo solar no futuro. Agora nada funciona aqui.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Os fornos antigos foram desmontados – agora os terrenos estão limpos · +{0} t de sucata',
'Paid back for demolition · +{0}':'O que você pagou pela demolição foi devolvido · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Oferta de contrato', // Kontrakttilbud
'Reward {0}':'Recompensa {0}', // Belønning {0}
'reputation':'de reputação', // omdømme
'Decline':'Recusar', // Avslå
'Accept':'Aceitar', // Godta
'Deliver {0} t of {1} within {2} min':'Entregue {0} t de {1} em até {2} min', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Urgente: {0} t de {1} em {2} min', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Embarque {0} t por mar em até {1} min', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Embarcado por mar', // Skipet ut
'Contract complete!':'Contrato cumprido!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 de reputação · agora {0} (+{1}% nos preços de venda)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'O contrato venceu – sem multa', // Kontrakten gikk ut – ingen straff
'Reputation':'Reputação', // Omdømme
'sale prices':'nos preços de venda', // salgspris
'Contracts':'Contratos', // Kontrakter
'MOON BASE':'BASE LUNAR', // MÅNEBASE
'ASTEROID REFINERY':'REFINARIA DO ASTEROIDE', // ASTEROIDERAFFINERI
'MAGLEV':'MAGLEV',
'Strip casting':'Lingotamento de tiras', // Båndstøping / fase§Båndstøping
'Maglev freight':'Carga maglev', // Maglev-frakt
'Moon base':'Base lunar', // Månebase
'Asteroid refinery':'Refinaria do asteroide', // Asteroideraffineri
'Strip caster':'Máquina de tiras', // Båndstøpeanlegg
'Endless rolling':'Laminação sem fim', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Linha de laminação sem fim', // Endeløs valselinje
'Maglev':'Maglev',
'Maglev terminal':'Terminal maglev', // Maglev-terminal
'Spaceport':'Espaçoporto', // Romhavn
'Solar mirrors':'Espelhos solares', // Solspeil / fase§Solspeil
'Solar mirror array':'Campo de espelhos solares', // Solspeilfelt
'Asteroids':'Asteroides', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Placas de ferro são fundidas num distribuidor de indução e lingotadas entre duas cintas de aço resfriadas, formando uma tira fina – direto à bobina em minutos.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Cadeiras na própria linha laminam a tira sem parar até a espessura final. Bobinas mais finas valem mais.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Cápsulas de carga em levitação magnética, num tubo de baixa pressão, assumem as exportações. Tudo o que você vende recebe o preço maglev.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Uma plataforma de lançamento para ônibus espaciais reutilizáveis. A base lunar é construída e abastecida daqui.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Na Lua, o regolito é fundido e separado por eletricidade: o ferro se junta no catodo, o oxigênio no anodo. O ferro vira aço espacial.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Um asteroide de ferro e níquel é cortado por lasers; o metal é separado por ímãs e fundido por indução – tudo com energia solar.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Um enorme campo de espelhos concentra a luz do sol na refinaria: os fusores de indução ganham 50% mais potência. A usina está completa.',
'Steel coil':'Bobina de aço', // Stålkveil
'Space-grade steel':'Aço espacial', // Romstål
'Asteroid nickel steel':'Aço-níquel do asteroide', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Esperando placas da sala de tanques', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Gargalo: máquina de cintas', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Gargalo: distribuidor de indução', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Gargalo: bobinadeiras', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/min de bobina de aço · {1} m/min', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Gargalo: energia solar', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Gargalo: escavadeiras de regolito', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Gargalo: módulos de carga', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/min de aço espacial · {1} reatores', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Gargalo: lasers de corte', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Gargalo: separadores magnéticos', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Gargalo: fusores de indução', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Gargalo: rebocadores de retorno', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/min de aço-níquel', // {0} t/min nikkelstål
'{0} flights/min':'{0} voos/min', // {0} ferder/min
'Ready – waiting for the Moon base':'Pronto – esperando a base lunar', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Preço maglev: caminhão ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'bobinadeiras', // haspler
'reactors':'reatores', // reaktorer
'+{0}% freight':'+{0}% de carga', // +{0} % frakt
'Plates {0}/{1} t':'Placas {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} cadeiras de laminação', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} cadeiras de laminação – depois vem a laminação sem fim', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'caminhão · trem · cais · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 anos de aço – do Bessemer aos asteroides',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Todos os fornos que você construiu continuam de pé – do conversor Bessemer de 1880 ao forno de indução de 2050. Agora o ferro vem da Lua e dos asteroides.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'As placas de ferro da sala de tanques são fundidas num distribuidor de indução e lingotadas entre duas cintas de aço refrigeradas a água, virando uma tira de poucos milímetros – do aço líquido à bobina em minutos.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'A máquina é bem menor que um lingotamento contínuo comum e muito mais rápida. Bobinas de aço pagam mais que vergalhão. A linha pega placas antes dos carros de placas, então compre mais tanques de eletrólise.',
'The new line stands in a new area below the works. Tap to close.':'A nova linha fica numa área nova abaixo da usina. Toque para fechar.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Cápsulas de carga flutuam sobre ímãs num tubo de baixa pressão – quase sem resistência do ar. Milhares de contêineres por dia, e nenhum trilho para gastar.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Agora toda a exportação vai de maglev, a um preço melhor que o do navio. A velocidade das cápsulas e o vácuo do tubo somam mais.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Agora o caminhão de venda leva os produtos ao terminal. Toque para fechar.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Na Lua, o regolito é escavado e fundido. A eletricidade separa a rocha derretida: ferro e silício se juntam no catodo, o oxigênio sobe no anodo.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'O ferro vira aço espacial para obras em órbita; o oxigênio vira propelente de foguete. Módulos de carga levam o aço até o espaçoporto.',
'The base is run from the lunar operations room. Tap to close.':'A base é operada da sala de operações lunares. Toque para fechar.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Um asteroide de ferro e níquel é cortado por lasers. Ímãs separam o metal da rocha, e fusores de indução o transformam em aço-níquel.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Tudo funciona com energia solar. Rebocadores de retorno trazem o metal para casa. Construa o campo de espelhos solares para completar a usina.',
'The refinery is run from the asteroid operations room. Tap to close.':'A refinaria é operada da sala de operações do asteroide. Toque para fechar.',
'Battery saver':'Economia de bateria', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 quadros por segundo e imagem um pouco menos nítida. A bateria dura mais.',
// ---- menus and cards ----
'MARS':'MARTE',
'Travel':'Viajar',
'City ship':'Nave-cidade',
'income':'renda',
'Production route':'Rota de produção',
'Buy pads – what they mean':'Quadrados de compra – o que significam',
'Double income forever':'Renda em dobro para sempre',
'Buy':'Comprar',
'✓ Owned':'✓ Já é seu',
'Restore purchases':'Restaurar compras',
'Restore':'Restaurar',
'Privacy choices (ads)':'Opções de privacidade (anúncios)',
'Open':'Abrir',
'Your stats':'Seus números',
'Language':'Idioma',
'Zoom':'Zoom',
'Backup & restore code':'Código de backup e restauração',
'Goal: fly to <b>Mars</b>':'Meta: voar até <b>Marte</b>',
'The ship is ready at the spaceport':'A nave está pronta no espaçoporto',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Você escolhe para onde o aço vai. Mude aqui – algumas opções também têm uma chave verde na usina.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Mais adiante no jogo, você vai poder escolher para onde o aço vai – as opções aparecem aqui.',
'NEW':'NOVO',
'You can choose the production route':'Você já pode escolher a rota de produção',
'New choice: {0}':'Nova opção: {0}',
'You decide where the steel goes.':'Você decide para onde o aço vai.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Mude quando quiser no menu, em <b>Produção</b> – ou fique sobre a chave verde na usina.',
'Change it any time in the menu under <b>Production</b>.':'Mude quando quiser no menu, em <b>Produção</b>.',
'Show me':'Mostrar',
'Later':'Depois',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'O que se mexe: a moldura tracejada gira devagar em volta de todo quadrado que ainda não está completo. Só o anel amarelo (dá para comprar) pulsa, e PRÓXIMO pisca de leve. Um quadrado em que só a moldura se mexe ainda não pode ser comprado.',
// ---- menus and cards ----
'To Mars':'Para Marte',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Fique parado no anel e a nave leva você a Marte, onde você constrói a sua própria cidade. A usina aqui continua funcionando enquanto você está fora.',
// ---- 2x income ----
'2× income while you play':'Renda 2× enquanto você joga',
'{0} left':'faltam {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Assista a um vídeo curto: <b>+10 minutos de renda 2×</b>. Assista a mais para somar tempo – até 2 horas.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>O relógio continua correndo com o jogo fechado.</b> Dobra o que você ganha jogando – não o dinheiro ganho enquanto você está fora (para dobrar esse, há outro vídeo quando você volta).',
'▶ Watch video (+10 min)':'▶ Ver vídeo (+10 min)',
'Full – 2 hours saved up.':'Cheio – 2 horas acumuladas.',
'No video available right now.':'Nenhum vídeo disponível agora.',
'2× income: {0}':'Renda 2×: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'Você tem <b>{0}</b> de renda 2×.<br>O tempo restante aparece embaixo, à direita. O relógio continua correndo com o jogo fechado. Dobra o que você ganha jogando, não o dinheiro ganho enquanto você está fora – esse tem um vídeo próprio quando você volta. Assista a mais vídeos para somar tempo (até 2 horas).',
'Double income – thank you!':'Renda em dobro – obrigado!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Tudo o que a sua usina ganha vale em dobro, para sempre – e sem anúncios de tela cheia. Compra única.',
'2× income has ended – tap ▶ 2× for more':'A renda 2× acabou – toque em ▶ 2× para ter mais',
'2× income has ended':'A renda 2× acabou',
'Tip: 2× income':'Dica: renda 2×',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Assista a um vídeo curto e ganhe <b>renda 2× por 10 minutos</b>. Assista a mais para somar tempo – até 2 horas.<br>Dobra o que você ganha jogando. O relógio continua correndo quando você fecha o jogo.<br><br>Toque em <b>▶ 2×</b> embaixo, à direita, quando quiser.',
'▶ Watch video':'▶ Ver vídeo',
'Tip: tap ▶ 2× for double income while you play':'Dica: toque em ▶ 2× para ter renda em dobro enquanto joga',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Quer ajudar a melhorar o jogo?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Compartilhe dados de jogo anônimos – quanto tempo você joga, até onde chega e relatórios de falhas. Sem nome, sem ID de anúncio. Dá para mudar isso quando quiser em Ajustes.',
'Yes, share':'Sim, compartilhar',
'No thanks':'Não, obrigado',
'Privacy policy':'Política de privacidade',
'Players who share can see how they compare with other players.':'Quem compartilha pode ver como está em comparação com outros jogadores.',
'Send feedback':'Enviar opinião',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Do que você gostou? O que foi difícil, lento ou deu problema? (Não inclua dados pessoais, por favor.)',
'Thanks! Your feedback was sent.':'Obrigado! Sua opinião foi enviada.',
'You can read this again under Send feedback.':'Você pode ler de novo em “Enviar opinião”.',
'Replies from Studio.grane':'Respostas do Studio.grane',
'Reply from Studio.grane':'Resposta do Studio.grane',
'Write back':'Responder',
'We may reply here in the game.':'Talvez a gente responda aqui no jogo.',
'Write a few words first.':'Escreva algumas palavras primeiro.',
'Cloud save':'Salvar na nuvem',
'Your restore code':'Seu código de restauração',
'Copy code':'Copiar código',
'Code copied.':'Código copiado.',
'Write it down: ':'Anote: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Guarde este código em um lugar seguro. No celular novo, abra o jogo, vá em Ajustes, Código de backup e restauração, e digite o código.',
'Moving from another phone?':'Vindo de outro celular?',
'Type the code from your other phone. This replaces the progress on this phone.':'Digite o código do seu outro celular. Ele substitui o progresso deste celular.',
'Tap Restore again to replace the progress on this phone.':'Toque em Restaurar de novo para substituir o progresso deste celular.',
'Restoring…':'Restaurando…',
'Restored! Starting again…':'Restaurado! Reiniciando…',
'The code has 12 letters and numbers.':'O código tem 12 letras e números.',
'That is the code for this phone.':'Esse é o código deste celular.',
'No save found with that code.':'Nenhum jogo salvo com esse código.',
'Could not reach the server. Check your connection and try again.':'Não foi possível acessar o servidor. Verifique sua conexão e tente de novo.',
'Not online':'Sem conexão',
'Back':'Voltar',
'Players who share anonymous play stats also see how they compare with other players.':'Quem compartilha dados de jogo anônimos também vê como está em comparação com outros jogadores.',
'Share stats':'Compartilhar dados',
'Nothing to compare yet.':'Ainda não há nada para comparar.',
'Opening store…':'Abrindo a loja…',
'Update':'Atualizar',
'Game update ready':'Atualização do jogo pronta',
'New version {0} in the App Store':'Nova versão {0} na App Store',
'New version {0} in the Google Play':'Nova versão {0} no Google Play',
'{0} · not enough players yet':'{0} · ainda não há jogadores suficientes',
'{0} · ahead of {1}% of players':'{0} · à frente de {1}% dos jogadores',
'TAP TO SKIP':'TOQUE PARA PULAR',
'Open your phone to play':'Desdobre o celular para jogar',
'This screen is too small for {0}':'Esta tela é pequena demais para {0}',
'Your ad choices cannot be changed right now. Try again later.':'Não dá para mudar suas opções de anúncios agora. Tente de novo mais tarde.',
'The video was closed too early, so there is no reward.':'O vídeo foi fechado cedo demais, então não há recompensa.',
'No video is ready right now. Try again in a moment.':'Nenhum vídeo pronto agora. Tente de novo daqui a pouco.',
'Purchases restored':'Compras restauradas',
'This item is not available right now.':'Este item não está disponível agora.',
'Your purchase is safe. It is added when you are back online.':'Sua compra está garantida. Ela será adicionada quando você voltar a ficar on-line.',
'No purchases to restore on this account.':'Nenhuma compra para restaurar nesta conta.',
'Could not reach the store. Try again in a moment.':'Não foi possível acessar a loja. Tente de novo daqui a pouco.',
'Could not load it. Check the connection and try again.':'Não foi possível carregar. Verifique a conexão e tente de novo.',
// ---- menus and cards ----
'Time played':'Tempo jogado',
'Era reached':'Era alcançada',
'Heats cast':'Corridas lingotadas',
'Money earned in total':'Total de dinheiro ganho',
'IDLE · STEEL TYCOON':'IDLE · MAGNATA DO AÇO',
'What\'s new':'Novidades',
// ---- menu: production route ----
'Steel shop':'Aciaria',
'The hot metal goes to the furnace and becomes steel.':'O gusa líquido vai para o forno e vira aço.',
'The hot metal is cast into pig iron and sold.':'O gusa líquido é moldado em barras de gusa e vendido.',
'The caster takes all the steel it can; the rest is cast into ingots.':'O lingotamento contínuo pega todo o aço que consegue; o resto vira lingotes.',
'All steel is cast into ingots. The caster stands still.':'Todo o aço vira lingotes. O lingotamento contínuo fica parado.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Todo o aço vai para o lingotamento contínuo. A fundição de lingotes fica parada.',
'The mill rolls rebar only.':'O laminador faz só vergalhão.',
'The mill rolls rebar and wire rod in turns.':'O laminador alterna entre vergalhão e fio-máquina.',
'The mill rolls wire rod only.':'O laminador faz só fio-máquina.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Menos DRI: pede menos energia e cal, mas o aço é mais sujo e sai mais CO₂.',
'A mix in the middle.':'Uma mistura no meio-termo.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Mais DRI: aço mais limpo e menos CO₂, mas mais energia e cal.',
'DR pellets':'Pelotas RD',
'Clean pellets: less slag and power.':'Pelotas limpas: menos escória e energia.',
'Blast furnace':'Alto-forno',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Pelotas mais baratas: mais pelotas por contrato, porém mais escória e energia.',
'Goes on to the next station, which makes it worth more.':'Segue para a próxima estação, onde passa a valer mais.',
'Sold as it is, right here.':'Vendido do jeito que está, aqui mesmo.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Ainda falta dinheiro',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Moldura cinza tracejada e preço branco. Mesmo assim você pode parar em cima: o dinheiro que você tem entra e fica guardado (enchimento verde).',
'You can buy it':'Dá para comprar',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Moldura amarela, preço amarelo e um anel amarelo pulsando. Pare sobre o quadrado e fique parado para comprar.',
'Partly paid':'Pago em parte',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'O enchimento verde sobe conforme você paga. O preço mostra quanto falta. O que foi pago continua lá quando você sai – volte para pagar o resto.',
'Bottleneck – buy this first':'Gargalo – compre este primeiro',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Quadrado vermelho, moldura vermelha e um ! no canto (a plaquinha com o nome também fica vermelha): esta melhoria resolve o que está travando a usina agora.',
'Bought – next level ready':'Comprado – próximo nível disponível',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'PRÓXIMO pisca de leve depois que você compra um nível e já pode pagar o seguinte. Saia e pise de novo – ou toque no quadrado – para comprar. Um nível por visita, para você nunca comprar sem querer.',
'Hire a helper':'Contratar um ajudante',
'Filled figures are helpers you have, dashed ones are free places.':'Figuras cheias são ajudantes que você tem; tracejadas são vagas livres.',
'Build something new':'Construir algo novo',
'Blue tile with a +: builds a new station or plant.':'Quadrado azul com um +: constrói uma nova estação ou instalação.',
'New mill':'Nova usina',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Um quadrado dourado com uma estrela. PRONTO quando dá para recomeçar com um bônus, — quando ainda não dá.',
'Restart a mothballed plant':'Religar uma planta desativada',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'BLOQ. com um cadeado: um forno futuro precisa dela antes. Quando o símbolo fica verde, dá para religar.',
'Tears down an old plant that is no longer used.':'Derruba uma planta antiga que não é mais usada.',
'Maxed':'No máximo',
'A small tile with a check mark: nothing more to buy there.':'Um quadrado pequeno com um sinal de visto: não há mais nada para comprar ali.',
'Zoomed far out':'Zoom bem afastado',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Quadrados próximos aparecem como um só com +2, +3 … Aproxime o zoom para ver todos.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Agora em mais 8 idiomas (Beta).',
 'You can change the language in Settings.':'Você pode mudar o idioma em Ajustes.',
 'Bug fixes.':'Correções de erros.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Você carrega mais itens de cada vez, então cada viagem rende mais.',
'You walk faster between the stations.':'Você anda mais rápido entre as estações.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Mais entregas de sucata na pilha: ela se repõe mais rápido e guarda mais.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Uma ponte rolante com eletroímã leva a sucata da pilha à área de carga sozinha. A cada nível, ela iça mais e anda mais rápido.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Mais espaço para sucata junto ao forno: caixa de sucata maior (conversor), mais caixas de carga (Siemens-Martin), cestão maior (forno a arco) ou esteira de carga mais rápida.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Um eletroímã maior na ponte de carga (carga por esteira): a cada nível, ela iça mais sucata por viagem.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Uma segunda pilha de sucata com entregas próprias – o dobro de sucata para pegar.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'O cestão de sucata é pré-aquecido com o gás quente do forno antes da carga. Sucata quente funde com menos eletricidade.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Um forno ou conversor maior: mais aço por corrida. Ele também precisa de mais sucata, gusa líquido e suprimentos.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Fusão ou sopro mais rápidos: soprador mais forte (Bessemer), queimadores mais fortes (Siemens-Martin), lança de O₂ mais forte (LD) ou mais potência no transformador (forno a arco).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Menos tempo entre o banho fundido e o aço pronto para vazar: amostra, temperatura e análise ficam mais rápidas.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Vazamento automatizado: um robô enche o furo de vazamento com areia, a inclinação é automática e o carro-panela já fica a postos. Cada nível encurta o próprio vazamento (e a inclinação do conversor para a carga), então o forno passa menos tempo desligado.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Um forneiro na mesa ao lado de VAZAR. Ele vaza todas as corridas para você, sem que você precise ir até lá.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Mais uma panela em circulação. Enquanto uma está lingotando, em tratamento ou na fundição de lingotes, a próxima pode esperar no carro-panela sob o forno.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'O pote de escória comporta mais antes de precisar ser esvaziado. Um pote cheio faz o forno parar. Um pote maior também rende um pouco mais pela escória.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Um carro de escória busca o pote cheio e o esvazia no pátio de escória sozinho. A escória é vendida como brita.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'A cal virgem e a dolomita formam a escória que retira o fósforo e o enxofre e protege o revestimento do forno. O forno não funde mais rápido do que a fábrica de cal entrega.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Uma unidade de separação do ar produz oxigênio puro. O conversor LD o sopra no gusa líquido; o forno a arco o usa para cortar sucata e queimar carbono.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Um manipulador de lança na porta e, depois, injetores de parede sopram o oxigênio no banho com mais eficiência: mais capacidade de O₂.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'O forno a arco consome seus eletrodos de grafite. A ponte de eletrodos coloca novos do estoque sozinha.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Carvão em pó é injetado na escória. O gás forma uma escória espumante que cobre o arco, e mais energia vai para o aço.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Um alto-forno maior faz mais gusa líquido por minuto – no forno elétrico de redução, cada nível aumenta a potência do transformador (MVA).',
'More ore trains to the ore yard: it refills faster and holds more.':'Mais trens de minério para o pátio: ele se repõe mais rápido e guarda mais.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Uma ponte com caçamba leva o minério do pátio ao skip sozinha. Cada nível traz uma caçamba maior e uma ponte mais rápida.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'O skip é o carrinho que sobe a rampa com minério até o topo do alto-forno. Um skip maior (ou uma correia de carga maior) leva mais minério.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Carros-torpedo levam o gusa líquido do alto-forno à aciaria. Um carro maior leva mais por viagem e anda um pouco mais rápido.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Mais um carro-torpedo: enquanto um enche, o outro descarrega na aciaria.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'A coqueria transforma carvão em coque. O coque é ao mesmo tempo o combustível e o redutor do alto-forno.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Os regeneradores (cowpers) aquecem o ar do sopro a mais de 1.000 °C antes de ele entrar no alto-forno. Sopro mais quente dá mais ferro.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'A sinterização e, depois, a pelotização transformam minério fino em pedaços porosos. O forno trabalha melhor e tira mais ferro de cada tonelada de minério.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Melhor ajuste de ligas e temperatura no forno-panela: mais qualidade e um preço maior para todo o aço que passa por ele.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Tratamento mais curto no forno-panela, e o carro-panela anda um pouco mais rápido.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Uma ponte de panela mais rápida (que também iça mais depressa) leva as panelas do forno-panela ao lingotamento e traz as vazias de volta.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Mais lingoteiras na placa-base, para lingotar uma panela cheia de uma só vez.',
'Bigger moulds: every ingot is heavier.':'Lingoteiras maiores: cada lingote pesa mais.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Os lingotes solidificam mais rápido nas lingoteiras, então a placa-base fica livre antes.',
'The mould crane moves empty and hot moulds faster by itself.':'A ponte de lingoteiras leva as vazias e as quentes mais rápido, sozinha.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'No enchimento por baixo, o aço corre por canais de tijolo refratário sob a placa e sobe para as lingoteiras. Tijolos de canal prontos deixam a montagem muito mais rápida.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Pó isolante que gera calor, espalhado sobre cada lingote logo depois do enchimento. Ele mantém o topo líquido por mais tempo, e o vazio de contração (rechupe) fica na ponta que é cortada – mais aço bom por lingote.',
'More strands on the continuous caster: more steel is cast at the same time.':'Mais veios no lingotamento contínuo: mais aço lingotado ao mesmo tempo.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Maior velocidade de lingotamento: os veios saem mais rápido dos moldes.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Um maçarico de corte no lugar da tesoura: cortes mais limpos e um pouco menos de perda.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'A torre de panelas segura duas panelas. Enquanto uma lingota, a próxima gira para o lugar – lingotamento em sequência, sem parar.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'O preço-base de tudo o que você vende: caminhão, trem e navio. Trem e navio somam o adicional deles por cima, então o contrato compensa mesmo com o caminhão parado. Cada nova instalação também eleva o preço de mercado.',
'All helpers walk faster.':'Todos os ajudantes andam mais rápido.',
'All helpers carry more per trip.':'Todos os ajudantes carregam mais por viagem.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'A usina ganha por mais tempo enquanto você está fora: contam 2 → 4 → 6 → 8 → 12 horas.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Uma equipe de limpeza vem sozinha e lava o galpão mais sujo: a cada 6 → 3 → 1,5 minutos. A poeira também se acumula mais devagar.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Mais da renda enquanto você está fora: 30 → 40 → 50 → 60%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'O forno de reaquecimento leva os tarugos à temperatura de laminação (cerca de 1.150–1.200 °C). Mais capacidade = mais tarugos por hora.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'O forno de vigas móveis leva os tarugos passo a passo pelo forno e os aquece por igual de todos os lados.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Uma ponte de ímã leva os tarugos do leito de resfriamento ao forno de reaquecimento sozinha.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Enfornamento a quente: os tarugos vão direto do lingotamento ao forno por uma mesa de rolos, ainda quentes. Economiza energia e tempo, e ninguém precisa carregá-los.',
'Faster rolling: the mill turns more billets into rebar.':'Laminação mais rápida: o laminador transforma mais tarugos em vergalhão.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'A laminação slitter divide a barra em duas ou mais dentro do laminador, e várias barras finas saem de uma vez.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Uma mesa de rolos do laminador até o corte e dobra: o vergalhão vai para lá sozinho.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'A linha de têmpera resfria a superfície da barra com água logo depois da última cadeira. Mais capacidade = mais barras.',
'A faster finishing block on the wire-rod line.':'Um bloco acabador mais rápido na linha de fio-máquina.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Ventiladores resfriam as espiras de fio-máquina na esteira de forma controlada, para o aço ganhar a estrutura certa.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Uma esteira da linha de fio-máquina até a tela soldada: as bobinas vão para lá sozinhas.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Uma máquina de solda mais rápida: mais fio-máquina vira tela soldada.',
'Faster bending machines at cut & bend.':'Dobradeiras mais rápidas no corte e dobra.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Um contrato ferroviário melhor: o trem paga mais por tonelada – e o navio também, depois que o cais for construído.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Um contrato marítimo melhor: o navio paga mais por tonelada. O preço do navio parte do contrato ferroviário, então o navio é sempre quem paga mais.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Mais pilhas de eletrolisadores no galpão. Energia e água viram hidrogênio e oxigênio; cada nível produz mais hidrogênio para o forno de cuba.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Estoque de hidrogênio: primeiro tanques, depois uma caverna revestida na rocha. O estoque equilibra a produção, e um estoque maior entrega mais hidrogênio por minuto ao forno de cuba.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Um forno de cuba maior: as pelotas descem pelo forno enquanto o hidrogênio quente sobe e tira o oxigênio delas. Cada nível faz mais DRI por minuto.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Mais trens de pelotas por hora para o pátio. O forno de cuba precisa de cerca de 1,4 tonelada de pelotas por tonelada de DRI.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Uma galeria mais rápida para o DRI quente, do forno de cuba até a esteira de carga do forno a arco.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Mais potência para o forno elétrico de fusão: seis eletrodos em fila fundem o DRI em gusa líquido. Mais MW é mais gusa líquido para o conversor.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Carros-torpedo maiores e mais rápidos entre o forno elétrico de fusão e o conversor LD.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Mais um carro-torpedo na linha, para o gusa líquido nunca esperar por um carro vazio.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Uma linha de triagem com câmeras, laser e jatos de ar tira o cobre e outros contaminantes da sucata que chega. Sucata mais limpa faz aço melhor: preço maior e menos trincas na superfície. Cada nível separa mais.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'O aquecimento por indução e plasma no distribuidor mantém o superaquecimento perto de 30 °C. Frio demais, as válvulas entopem; quente demais, o veio precisa andar mais devagar. Cada nível segura melhor a temperatura.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Uma câmera infravermelha vigia o jato que sai da panela e fecha a válvula gaveta antes que a escória caia no distribuidor. Menos tarugos com defeito.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Agitação eletromagnética: bobinas em volta dos moldes agitam o aço líquido e deixam a estrutura mais uniforme. Menos defeitos – mesmo com o veio rápido.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Veio de alta velocidade: cada veio lingota 12% mais rápido por nível. Sem agitação, a velocidade alta gera mais tarugos com defeito.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Um arco de inspeção sobre o veio: câmeras e um laser leem a superfície do tarugo em brasa. Os defeituosos são marcados com um anel vermelho e esmerilhados por um robô no leito de resfriamento, em vez de vendidos barato.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Passaporte digital do produto: cada feixe recebe um QR code que mostra de onde vem o aço e quanto CO₂ ele custou. Os compradores pagam um preço verde – quanto menos CO₂ por tonelada, maior.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Do líquido ao vergalhão sem parar: o veio de baixo não é cortado; passa direto por um aquecedor de indução, por cadeiras com motor próprio e por uma têmpera a água na linha. Sem leito de resfriamento nem forno de reaquecimento – menos energia e CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Cadeiras mais rápidas na linha sem fim. As velocidades de lingotamento e de laminação precisam combinar: se o veio anda mais rápido que as cadeiras, o que sobra é cortado em tarugos.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Um laço entre o veio e as cadeiras absorve a diferença de velocidade e segura o veio durante a troca dos cilindros. Sem laço suficiente, o veio precisa ser cortado em tarugos.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Células robóticas no fim da linha sem fim: dois robôs dobram as barras conforme o desenho e dois robôs de solda montam gaiolas de armação – o produto mais valioso.',
'Faster robot cells: more cages per minute.':'Células robóticas mais rápidas: mais gaiolas por minuto.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'A escória é britada e moída para substituir parte do cimento, em vez de ser vendida como brita. Cada nível aumenta o preço da escória.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'O calor que sobra da água de resfriamento e dos gases vai para o aquecimento urbano. Dá dinheiro a cada segundo em que o forno funciona – quanto mais potência, mais.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Captura de CO₂: um absorvedor lava o CO₂ dos gases, e um compressor o guarda num tanque. Menos CO₂ por tonelada dá um preço verde maior.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Gêmeo digital: um modelo ao vivo da usina inteira na sala de controle. Os operadores planejam melhor, e todo o aço vende por um pouco mais. É o nível mais alto dos operadores.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Mais uma célula de eletrólise ao longo da sala. Cada célula tem o próprio anodo e vaza na calha comum. Mais células fazem mais aço.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Transformador e retificador mais fortes: mais corrente (kA) em cada célula. É a corrente que separa o óxido de ferro, então mais corrente faz mais aço.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Um robô mais rápido troca os anodos gastos em menos tempo, e cada célula fica menos tempo parada.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'O oxigênio dos anodos é comprimido e vendido por tubulação. Cada nível rende mais por tonelada de O₂.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Panelas (ou carros de placas) maiores na linha de transferência, e os carros andam um pouco mais rápido.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Mais um carro na linha de transferência, para a planta nunca esperar por um carro vazio.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Um conversor de potência e uma bobina mais fortes no forno de indução: ele funde as placas de ferro mais rápido.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Mais potência nas tochas de plasma: mais finos de minério reduzidos e fundidos por minuto.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Mais uma tocha de plasma em volta do eletrodo oco: mais potência no reator.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Mais finos de minério no silo por minuto. O reator precisa de cerca de 1,5 tonelada de finos por tonelada de aço.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'O condensador transforma o vapor do reator em água de novo e a manda para os eletrolisadores. Mais água de volta dá mais hidrogênio.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Mais um tanque de eletrólise na sala de tanques, com as próprias placas de catodo.',
'A higher current density: the iron grows faster on the cathode plates.':'Maior densidade de corrente: o ferro cresce mais rápido nas placas de catodo.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Um robô de colheita mais rápido: tira as placas de ferro prontas dos tanques e as empilha para os carros de placas.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'A máquina de cintas: duas cintas de aço refrigeradas a água correm com o aço entre elas. Cintas mais rápidas lingotam mais tira por minuto.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'O distribuidor de indução funde as placas de ferro e mantém o aço quente antes da máquina de cintas. Mais potência de indução funde mais placas.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Mais uma bobinadeira: enquanto uma bobina é retirada, a próxima já está enrolando. Mais bobinadeiras dão conta de mais tira.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'As cadeiras da linha deixam a tira mais fina. Bobinas finas laminadas a quente podem substituir aço laminado a frio e valem mais.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Cápsulas mais rápidas no tubo: os produtos chegam antes e os compradores pagam mais.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Menos pressão no tubo é menos resistência do ar: mais cápsulas por hora com a mesma energia.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'O espaçoporto lança e recebe ônibus espaciais com mais frequência: módulos de carga e rebocadores de retorno ganham capacidade.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Painéis solares maiores na Lua dão mais energia aos reatores, que fundem e separam mais regolito.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Mais escavadeiras, e maiores, trazem regolito da cava. Só cerca de um quinto da rocha vira ferro.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Mais um reator para eletrólise de regolito fundido: ferro no catodo, oxigênio no anodo.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Módulos de carga maiores levam mais aço espacial da Lua ao espaçoporto.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Lasers de corte mais fortes nos drones em volta do asteroide soltam mais ferro-níquel.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Os separadores magnéticos tiram o metal do meio da rocha e do pó. Mais separadores dão conta de mais.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Os fusores de indução transformam o metal em aço-níquel. Mais potência funde mais.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Rebocadores de retorno trazem o metal do asteroide para casa. Mais rebocadores trazem mais.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Os operadores de ponte comandam a ponte de sucata do púlpito e da cabine. Com cada operador, a ponte iça mais e anda um pouco mais rápido.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Os operadores da sala de controle comandam o forno de lá: o carro de escória sai antes e anda mais rápido, então o pote de escória nunca faz o forno parar.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Os operadores de lingotes comandam a ponte de lingoteiras pela mesa (mais rápida a cada operador) e despacham mais um carro de transporte com lingotes.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Os operadores do lingotamento ficam na mesa do lingotamento, na sala de controle, e na ponte de ímã. Cada um despacha mais um carro de transporte com tarugos.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Os operadores do laminador comandam o laminador pela mesa. Cada um despacha mais um carro de transporte com vergalhão.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Os operadores da têmpera comandam a linha pela mesa; cada um despacha mais um carro de transporte.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Os operadores do fio-máquina comandam a linha pela mesa; cada um despacha mais um carro de transporte.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Os operadores de solda comandam a linha de tela pela mesa; cada um despacha mais um carro de transporte.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Os operadores da dobra comandam o corte e dobra pela mesa; cada um despacha mais um carro de transporte.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Os operadores de DRI comandam a eletrólise, o estoque e o forno de cuba pela mesa. Cada um traz um pouco mais de hidrogênio e DRI.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Os operadores de células vigiam as células pela mesa: corrente, temperatura e troca de anodos. Cada um traz um pouco mais de aço.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Os operadores de plasma comandam o reator pela mesa. Cada um traz um pouco mais de aço.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Os operadores de tanques vigiam os tanques e os robôs pela mesa. Cada um traz mais algumas placas.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Os ajudantes de minério levam minério do pátio ao skip e gusa para a venda.',
'Scrap helpers carry scrap from the pile to the charging area.':'Os ajudantes de sucata levam sucata da pilha à área de carga.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Os ajudantes do forno esvaziam o pote de escória e repõem o suporte de eletrodos.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Os ajudantes de lingotes põem lingoteiras na placa-base, carregam tijolos de canal, pó exotérmico e lingoteiras quentes, e vendem os lingotes.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Os ajudantes de tarugos levam tarugos do leito de resfriamento ao reaquecimento ou à venda.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Os ajudantes do laminador levam vergalhão ao corte e dobra ou à venda.',
'Quench helpers carry Quenched rebar onward or to sale.':'Os ajudantes da têmpera levam vergalhão temperado adiante ou à venda.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Os ajudantes do fio-máquina levam bobinas à tela soldada ou à venda.',
'Mesh helpers take the rebar mesh to sale.':'Os ajudantes da tela levam a tela soldada à venda.',
'Bending helpers take the bent rebar to sale.':'Os ajudantes da dobra levam o vergalhão dobrado à venda.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Quando uma ponte ou esteira faz o trabalho, eles esperam na mesa dos operadores.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Os operadores de DRI ficam na mesa da planta de DRI – aqui ninguém carrega nada.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Os operadores de células ficam na mesa da sala de células – aqui ninguém carrega nada.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Os operadores de plasma ficam na mesa junto ao reator – aqui ninguém carrega nada.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Os operadores de tanques ficam na mesa da sala de tanques – os robôs colhem as placas.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'A sala de controle: daqui se operam o forno, a ponte de panela e o lingotamento. Toque numa mesa para assumir.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Suprimentos do forno de gusa: coqueria e regeneradores (transformadores no forno elétrico de redução). O forno não anda mais rápido que os suprimentos.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'A guseira: minério e coque viram gusa líquido, que vai de carro-torpedo para a aciaria. O que sobra é moldado em barras de gusa.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'O pátio de sucata: a sucata sai das pilhas para a área de carga ao lado do forno.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Fábricas de suprimentos do forno de aço: cal e dolomita, oxigênio e carvão. O forno nunca funde mais rápido do que a mais fraca delas entrega.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'A aciaria: gusa líquido e sucata viram aço líquido a cerca de 1.600 °C. O tipo de forno muda ao longo do jogo.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'O forno-panela reaquece o aço na panela com eletrodos e acerta as ligas. Mais qualidade dá um preço maior.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Fundição de lingotes: o aço entra por baixo nas lingoteiras, que ficam sobre uma placa. Quando os lingotes estão sólidos, as lingoteiras são retiradas.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Lingotamento contínuo: o aço corre da panela, pelo distribuidor, até moldes de cobre refrigerados a água e sai como um veio sem fim, que é cortado em tarugos.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Venda: o caminhão compra tudo o que você traz. O dinheiro das vendas dos ajudantes fica empilhado ao lado. Depois que a ferrovia ou o cais estiver pronto, o caminhão leva as cargas para lá e você recebe o preço do trem ou do navio.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Reaquecimento: tarugos frios são aquecidos a cerca de 1.200 °C para poderem ser laminados.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'O laminador: o tarugo em brasa passa por muitas cadeiras de laminação e vira barras finas para concreto armado.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Linha de têmpera: o resfriamento com água dá casca dura e miolo tenaz – vergalhão B500 forte sem ligas caras.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'A linha de fio-máquina: bloco acabador, formador de espiras e esteira de resfriamento fazem bobinas de fio fino.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'A tela soldada: aqui o fio-máquina vira tela de aço para concreto.',
'Sale 2: a second truck for the products at the far end of the line.':'Venda 2: um segundo caminhão para os produtos da outra ponta da linha.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Corte e dobra: o vergalhão é cortado e dobrado conforme o projeto de cada obra – o maior valor por tonelada.',
'Shipping: train and ship pay more per tonne than the truck.':'Expedição: trem e navio pagam mais por tonelada do que o caminhão.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Terreno reserva: uma planta antiga vem para cá quando uma nova é construída. Desativada, ela fica às escuras e custa um pouco de manutenção até você demolir.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'DRI a hidrogênio: eletrolisadores fazem hidrogênio, um estoque equilibra a vazão e o forno de cuba reduz pelotas de minério a ferro-esponja (DRI). Da chaminé sai vapor d\'água, não CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Forno elétrico de fusão: um forno retangular comprido com seis eletrodos em fila. O DRI vira gusa líquido verde, que vai de carro-torpedo ao conversor LD; a escória sai pela outra ponta.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Linha sem fim: o veio vai direto do lingotamento, passando por aquecedor, cadeiras e têmpera, até feixes prontos de vergalhão.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Técnica de lingotamento: fontes de energia e computadores para aquecer o distribuidor, detectar escória, agitar o aço, acelerar o veio e inspecionar. É aqui que se cuida do superaquecimento e da qualidade dos tarugos.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Subprodutos: o que antes era lixo vira renda – a escória vira cimento, o calor que sobra vira aquecimento urbano, e o CO₂ é capturado.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Células robóticas: robôs de dobra e de solda montam gaiolas de armação com o vergalhão sem fim. Carros sem motorista as levam embora.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Eletrólise de óxido fundido: o minério dissolvido num banho de óxido fundido é separado por corrente contínua em aço líquido e oxigênio. Sem carvão, sem hidrogênio – só eletricidade.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Plasma de hidrogênio: finos de minério são soprados num arco de plasma de hidrogênio. A redução e a fusão acontecem no mesmo vaso; saem aço líquido e vapor d\'água.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Eletro-obtenção a baixa temperatura: o minério de ferro é dissolvido num banho cáustico a cerca de 110 °C, e a corrente deposita ferro puro em placas nos catodos. As placas são fundidas no forno de indução.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Lingotamento de tiras: placas de ferro da sala de tanques são fundidas e lingotadas entre duas cintas de aço resfriadas, formando uma tira fina que é laminada e enrolada – do aço líquido à bobina em minutos.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'O espaçoporto: ônibus espaciais reutilizáveis decolam com suprimentos e pousam com aço espacial da Lua e aço-níquel do asteroide.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Operações lunares: daqui se opera e melhora a base lunar. O holograma mostra a base ao vivo.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Operações no asteroide: daqui se opera e melhora a refinaria do asteroide. O holograma mostra o asteroide e os drones de corte.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'O terminal maglev: os produtos entram em cápsulas que flutuam sobre ímãs por um tubo de baixa pressão.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Aço velho para fundir de novo. Fornos elétricos fazem aço novo quase só com sucata.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Minério de ferro: óxido de ferro que precisa ser reduzido com coque no alto-forno para virar ferro.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Gusa: gusa líquido moldado em barras pequenas pela máquina de moldar gusa. É vendido quando a aciaria não precisa do ferro.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Escória: cal e óxidos que boiam sobre o aço. Vai para o pote de escória, é triturada e vendida como brita.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Eletrodos de grafite levam a corrente para dentro do forno a arco e se gastam aos poucos.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Lingoteiras: moldes grossos de ferro fundido onde o aço solidifica.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Lingoteiras quentes, recém-retiradas dos lingotes. Precisam esfriar no depósito de lingoteiras antes de serem usadas de novo.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Tijolos de canal: tubos refratários que levam o aço do funil, por baixo da placa, até as lingoteiras.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Pó exotérmico: pó isolante que mantém o topo do lingote líquido por mais tempo, para o vazio de contração ficar na ponta que é cortada.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Lingote: aço solidificado numa lingoteira. Depois do lingotamento contínuo, os lingotes viram pequenos lotes de aço especial com preço maior.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Tarugo: barra quadrada de aço do lingotamento contínuo – a matéria-prima do laminador.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Vergalhão: barras nervuradas que dão ao concreto a resistência à tração.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Vergalhão temperado: casca temperada e miolo tenaz – forte e soldável.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Fio-máquina: fio fino em bobinas grandes, para telas, pregos e arames.',
'Rebar mesh: welded grids for concrete floors and walls.':'Tela soldada: malhas de aço para pisos e paredes de concreto.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Vergalhão dobrado: cortado e dobrado conforme o desenho, pronto para ir para a fôrma.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Vergalhão direto da linha sem fim – temperado na linha, cortado e enfeixado. Sem forno de reaquecimento, sai menos CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Gaiolas de armação soldadas que vão direto para a obra – o produto mais valioso por tonelada.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'O conversor Bessemer (inventado em 1856) sopra ar pelo gusa líquido. A queima do carbono e do silício dá todo o calor – sem combustível. Aqui: entram gusa líquido e um pouco de sucata de resfriamento, ele sopra e depois se inclina para vazar.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'O forno Siemens-Martin (década de 1860) é aquecido com gás e ar pré-aquecidos e consegue fundir bastante sucata; uma corrida leva horas. Aqui: sucata e gusa líquido em caixas, e ele precisa de cal.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'O conversor LD (1952) sopra oxigênio puro de cima por uma lança. Cerca de 40 minutos por corrida, 75–85% de gusa líquido e o resto de sucata. Precisa de cal e oxigênio.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'O forno elétrico a arco funde sucata com os arcos de três eletrodos de grafite – sem precisar de gusa líquido. Aqui: cestão de sucata, potência, cal e oxigênio.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'O forno a arco UHP (ultra-alta potência) tem painéis refrigerados a água, um transformador grande, lanças de oxigênio e injeção de carvão para a escória espumante. Menos de uma hora de uma corrida à outra.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Carga por esteira: a sucata entra sem parar, por um túnel de pré-aquecimento, direto num banho plano. Cerca de 45% do aço fica no forno (o pé líquido), então a sucata funde mergulhando no aço líquido. A abóbada fica fechada, o arco fica coberto pela escória espumante, e o pé líquido mantém a operação estável, com pouca oscilação na rede. O vazamento é pelo fundo (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'DRI a hidrogênio (por volta de 2030): o mesmo forno a arco com esteira, agora também com DRI quente feito com hidrogênio. Mais DRI dá aço mais limpo e menos CO₂, mas consome mais energia e cal.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Fusão elétrica (por volta de 2035): o DRI vira gusa líquido verde num forno elétrico, e o antigo conversor LD é religado para soprá-lo até virar aço, com um pouco de sucata – como na época do LD, só que sem coque.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Eletrólise de óxido fundido (por volta de 2040): a sala de células faz aço líquido com minério e eletricidade. Carros de transferência trazem o aço para cá, e um forno de espera por indução junta uma corrida e a vaza nas panelas de lingotamento.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Plasma de hidrogênio (por volta de 2045): o reator de plasma transforma finos de minério em aço líquido numa só etapa. O forno de espera recebe o aço e o vaza nas panelas de lingotamento.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Eletro-obtenção a baixa temperatura (por volta de 2050): placas de ferro da sala de tanques são fundidas no forno de indução e vazadas nas panelas de lingotamento. Sem arco, sem carvão – só eletricidade e ferro puro.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Lingotamento de tiras (por volta de 2060): o forno de indução ainda funde placas para as panelas de lingotamento, mas uma nova linha abaixo da usina transforma placas direto em tira fina entre duas cintas de aço resfriadas e a lamina em bobina em minutos.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Carga maglev (por volta de 2070): cápsulas em levitação magnética num tubo de baixa pressão levam toda a exportação – a um preço melhor que o do navio.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Base lunar (por volta de 2085): na Lua, o regolito é fundido e separado por eletricidade em ferro e oxigênio. O ferro vira aço espacial e desce em módulos de carga.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Refinaria do asteroide (por volta de 2100): um asteroide de ferro e níquel é cortado por lasers; o metal é separado por ímãs e fundido por indução – tudo com energia solar.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'O alto-forno: minério, coque e calcário entram por cima; o sopro quente entra por baixo. O coque queima e reduz o minério a gusa líquido, com cerca de 4% de carbono.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Forno elétrico de redução: três eletrodos Söderberg fornecem o calor, e o coque é só o redutor. Sem regeneradores – mais potência (MVA) dá mais gusa.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Caixa de sucata: sucata para o conversor. O Bessemer só aceita um pouco de sucata de resfriamento; o LD aceita cerca de um quinto de sucata.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Caixas de carga: a sucata vai em caixas que a máquina de carga vira para dentro do forno pelas portas.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Cestão de sucata: a ponte iça o cestão sobre o forno, a abóbada gira para o lado e a sucata cai lá dentro.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Uma calha para o trecho de carga: a sucata trazida aqui cai na esteira de carga. A ponte de carga faz esse trabalho sozinha.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'A área de carga está em repouso: o aço chega líquido da nova planta, então aqui não entra sucata.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'A área de carga está em repouso: o forno de indução recebe as placas de ferro em carros de placas, então aqui não entra sucata.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Fique aqui quando o forno estiver pronto para vazar o aço na panela.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'O skip sobe a rampa com o minério até o topo do alto-forno. Largue o minério aqui.',
'Sale at the ore train':'Venda no trem de minério',
'Pig iron is sold here.':'O gusa é vendido aqui.',
'Electrode rack':'Suporte de eletrodos',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'O forno a arco consome eletrodos. Com o suporte vazio, o arco fica fraco e o forno funde mais devagar.',
'Bottom plate':'Placa-base',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Coloque aqui as lingoteiras, mais os tijolos de canal e o pó exotérmico. O aço sobe por baixo para dentro das lingoteiras.',
'Mould store':'Depósito de lingoteiras',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'As lingoteiras frias vão daqui para a placa-base. As quentes voltam para cá para esfriar.',
'Slag yard':'Pátio de escória',
'Empty the slag pot here. The slag is sold as aggregate.':'Esvazie o pote de escória aqui. A escória é vendida como brita.',
'Buys every product at the sales-contract price.':'Compra todos os produtos pelo preço do contrato de venda.',
'Truck 2':'Caminhão 2',
'The ship at the quay pays the best price, for export.':'O navio no cais paga o melhor preço, para exportação.',
'Feed: billets':'Entrada: tarugos',
'Drop billets here and they go into the reheating furnace.':'Largue tarugos aqui e eles entram no forno de reaquecimento.',
'Feed: coils':'Entrada: bobinas',
'Drop wire-rod coils here and they are welded into mesh.':'Largue bobinas de fio-máquina aqui e elas viram tela soldada.',
'Feed: bars':'Entrada: barras',
'Drop rebar here and it is cut and bent.':'Largue vergalhão aqui e ele é cortado e dobrado.',
'Scrap pile':'Pilha de sucata',
'Refilled by scrap deliveries. Pick up scrap here.':'Reposta pelas entregas de sucata. Pegue sucata aqui.',
'The ore train tips ore here. Take ore to the skip.':'O trem descarrega o minério aqui. Leve o minério ao skip.',
'Electrode store':'Estoque de eletrodos',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Eletrodos de grafite novos. Leve-os ao suporte de eletrodos junto ao forno.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Tijolos de canal prontos. Leve-os à placa-base.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Sacos de pó exotérmico. Leve-os à placa-base.',
'Hot moulds':'Lingoteiras quentes',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Lingoteiras recém-retiradas. Leve-as ao depósito de lingoteiras para esfriar.',
'Slag pot':'Pote de escória',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Enche de escória enquanto o forno funde. Um pote cheio faz o forno parar!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Chave: o gusa líquido vai para a aciaria ou é moldado em barras para vender. Fique em cima para trocar.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Chave: Auto, só fundição de lingotes ou só lingotamento contínuo. Fique em cima para trocar.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Programa do laminador: vergalhão, fio-máquina ou ambos. Fique em cima para trocar.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Chave: quanto da carga é DRI – 30, 50 ou 70%. Mais DRI dá aço mais limpo e menos CO₂, mas pede mais energia e cal. Fique em cima para trocar.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Chave: pelotas de grau RD (limpas) ou pelotas de alto-forno, mais baratas. O forno de fusão aceita mais ganga que o forno a arco: pelotas de alto-forno dão mais pelotas por contrato, porém mais escória e energia. Fique em cima para trocar.',
'Transport car':'Carro de transporte',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Um carro sem motorista leva os produtos prontos da pilha ao comprador ou à próxima estação. O dinheiro entra na hora.',
'Furnace desk':'Mesa do forno',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'O forno é operado daqui. Toque na mesa (ou no botão Controlar) para assumir: +10% de potência, e ele vaza assim que o aço fica pronto. Saia de perto e a automação assume de novo.',
'Caster desk':'Mesa do lingotamento',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'O lingotamento contínuo é operado daqui. Assuma e ganhe +15% de velocidade de lingotamento enquanto estiver aqui.',
'Ladle-crane desk':'Mesa da ponte de panela',
'The ladle crane is watched from here. It runs by itself.':'A ponte de panela é vigiada daqui. Ela trabalha sozinha.',
'Crane pulpit':'Púlpito da ponte',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Os operadores de ponte ficam aqui e na cabine. A ponte de sucata trabalha sozinha.',
'The magnet crane is watched from here. It runs by itself.':'A ponte de ímã é vigiada daqui. Ela trabalha sozinha.',
'Operator desk':'Mesa dos operadores',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Os operadores comandam a estação daqui. Ninguém carrega nada – pontes, esteiras e carros de transporte movem tudo.',
'Control room':'Sala de controle',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'O forno, a ponte de panela e o lingotamento são operados daqui. Os operadores ficam nas mesas; você também pode assumir uma mesa.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'Desativada: fria, sem fumaça nem luz. Custa um pouco de manutenção por minuto. Demola para liberar o terreno e recuperar um pouco de sucata.',
'It can be restarted when a later furnace needs it.':'Pode ser religada quando um forno futuro precisar dela.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Pague para derrubar a planta antiga: o terreno fica livre, a manutenção acaba e um pouco de sucata volta para o pátio de sucata.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Uma planta desativada pode ser religada quando um forno futuro precisar dela. O conversor LD, com seus carros-torpedo, volta com o forno elétrico de fusão.',
'Torpedo car':'Carro-torpedo',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Um vagão com isolamento térmico que leva gusa líquido a cerca de 1.450 °C do alto-forno à aciaria.',
'Ladle':'Panela',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Um casco de aço com revestimento refratário. Recebe o aço do forno, e a ponte a leva ao forno-panela e ao lingotamento.',
'Ladle car':'Carro-panela',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'O carro-panela leva a panela sobre trilhos, de baixo do forno até o forno-panela, onde o aço é tratado com a panela ainda no carro. A ponte iça a panela tratada para o lingotamento e deixa a vazia no suporte de panelas, onde o carro a pega e a leva de volta para baixo do forno.',
'Hot-metal ladle':'Panela de gusa',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'O carro-torpedo despeja o gusa nesta panela, que depois carrega o forno.',
'Pig casting machine':'Máquina de moldar gusa',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Uma corrente de moldes pequenos. O gusa líquido que não vai para a aciaria é moldado em barras aqui.',
'Ore train':'Trem de minério',
'The ore train tips iron ore into the ore yard.':'O trem descarrega o minério de ferro no pátio de minério.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Os ajudantes sem serviço esperam aqui enquanto uma ponte ou esteira faz o trabalho deles, e voltam a carregar quando for preciso.',
'Tapper’s desk':'Mesa do forneiro',
'The tapper sits here and taps the furnace for you when it is ready.':'O forneiro fica aqui e vaza o forno para você quando ele está pronto.',
'Stand on the pad to pay; the money goes in bit by bit.':'Fique sobre o quadrado para pagar; o dinheiro entra aos poucos.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Comece uma nova usina de aço do zero e ganhe expertise, que aumenta toda a renda para sempre.',
'Plot':'Terreno',
'{0} will be built here.':'Obra prevista para este terreno: {0}.',
'Helper':'Ajudante',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Um vagão com isolamento térmico que leva gusa líquido verde do forno elétrico de fusão ao conversor LD.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'O conversor LD foi demolido. O forno elétrico de fusão precisa de um conversor – um novo é construído aqui na aciaria.',
'Transfer car':'Carro de transferência',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Um carro autopropelido com panela isolada. Ele pega aço líquido na planta e o despeja no forno de espera da aciaria.',
'Plate wagon':'Carro de placas',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Um carro plano com pilhas de placas de ferro da sala de tanques. Na aciaria, as placas são viradas no silo de placas do forno de indução.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'O reator de plasma precisa de hidrogênio: os eletrolisadores e o estoque de H₂ da antiga planta de DRI são religados. O forno de cuba continua frio.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'A planta de DRI foi demolida. O reator de plasma precisa de hidrogênio – os eletrolisadores e o estoque são reconstruídos aqui.',
'Cell desk':'Mesa das células',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'A sala de células é operada daqui. Toque na mesa para assumir: +10% de corrente nas células. Saia da mesa e a automação assume de novo.',
'Plasma desk':'Mesa do plasma',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'O reator de plasma é operado daqui. Toque na mesa para assumir: +10% de potência. Saia da mesa e a automação assume de novo.',
'Tank desk':'Mesa dos tanques',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'A sala de tanques é operada daqui. Toque na mesa para assumir: +10% de corrente nos tanques. Saia da mesa e a automação assume de novo.',
'Ladle turret':'Torre de panelas',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Uma torre giratória com dois braços. A ponte põe a panela cheia no braço livre, atrás. Quando a panela sobre o distribuidor esvazia, a torre gira 180° e a próxima lingota sem parada. A vazia é retirada por trás.',
'Ladle shroud':'Tubo longo',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Um tubo de cerâmica que desce da válvula gaveta da panela até o distribuidor. Ele protege o aço do ar, para que não absorva oxigênio nem nitrogênio.',
'Tundish':'Distribuidor',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Uma calha refratária com tampa, sobre um carro. Distribui o aço por igual entre todos os veios e mantém o nível estável, para que escória e inclusões subam. Com ele, o lingotamento continua enquanto a torre troca de panela.',
'Moulds':'Moldes',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Tubos de cobre refrigerados a água, um por veio. O aço solidifica numa casca contra o cobre, e o molde oscila para cima e para baixo para a casca não grudar.',
'Spray chamber':'Câmara de sprays',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Bicos jogam água no veio abaixo do molde até ele ficar sólido por inteiro. O vapor sobe da câmara.',
'Withdrawal and straightening':'Extração e desempeno',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Pares de rolos motorizados puxam o veio do molde na velocidade de lingotamento e o desempenam, da curva até uma barra reta. A velocidade acompanha a chegada do aço: quando a próxima panela atrasa, os veios andam mais devagar (e alguns fecham, se preciso), para o distribuidor nunca secar durante a troca.',
'Cutting':'Corte',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'O veio em movimento é cortado em tarugos. Uma tesoura hidráulica o corta de um golpe; um maçarico acompanha o veio e corta com menos perda de aço.',
'Cooling bed':'Leito de resfriamento',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Vigas dentadas fazem os tarugos atravessar o leito passo a passo, enquanto esfriam do vermelho ao cinza. Daqui eles vão para o reaquecimento ou para a venda.',
'Charging section':'Trecho de carga',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'A parte aberta da esteira de carga, ao lado do pátio de sucata. A ponte com ímã espalha a sucata por igual em todo o comprimento, e a camada avança devagar para o túnel.',
'Oscillating conveyor':'Transportador oscilante',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Não é uma correia sobre rolos, e sim uma longa bandeja de aço sacudida por um acionamento: devagar para a frente, rápido para trás. A cada golpe a sucata desliza um pouco mais. A velocidade acompanha o ritmo de fusão do forno.',
'Dynamic seal':'Selo dinâmico',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'Na entrada do túnel, um ventilador e cortinas de correntes pesadas barram o ar falso, para o gás não se misturar com ar frio.',
'Preheating tunnel':'Túnel de pré-aquecimento',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'O gás do forno (cerca de 1.200 °C) volta pelo túnel, no sentido contrário ao da sucata. A sucata esquenta – fica vermelho-escura perto do forno – e precisa de menos eletricidade para fundir. Esteira mais rápida é menos tempo no túnel.',
'Post-combustion':'Pós-combustão',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Seis injetores sopram ar no túnel. O CO do gás queima, vira CO₂ e dá calor extra à sucata. O ar é regulado pelo oxigênio do gás que sai do túnel.',
'Off-gas duct':'Duto de gases',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'O gás sai pela ponta de carga do túnel – não pela abóbada do forno – e sobe por um duto refrigerado a água até uma câmara de decantação, onde caem as fagulhas e o pó grosso.',
'Bag filter and stack':'Filtro de mangas e chaminé',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'O gás é limpo num filtro de mangas: o pó fica em mangas de tecido, limpas por pulsos de ar comprimido. Um exaustor puxa o gás por toda a instalação até sair pela chaminé.',
'Connecting car':'Carro de conexão',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'A última parte da esteira, telescópica, sobre um carro próprio. Ela entra por uma abertura na carcaça do forno, e a sucata cai direto no banho líquido. A ponta é a peça que mais sofre.',
'Slag door':'Porta de escória',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'A escória espumante transborda o tempo todo pela soleira da porta de escória e cai no fosso de escória. Oxigênio e carbono mantêm a escória espumando, e o arco fica coberto.',
'Slag pit':'Fosso de escória',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'A escória escorre para cá e solidifica. Uma pá-carregadeira limpa o fosso, e a escória é vendida como brita. Um fosso cheio faz o forno parar!',
'Temperature robot':'Robô de temperatura',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'O robô pega uma sonda com capa de papelão no magazine, enfia a lança no banho pela porta de escória por alguns segundos, lê a temperatura e joga a sonda queimada num cesto.',
'Charging crane':'Ponte de carga',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Uma ponte rolante com um grande eletroímã. Ela pega sucata no pátio e a espalha por igual no trecho de carga – ninguém precisa carregar sucata.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Uma ponte rolante com eletroímã que busca a sucata sozinha.',
'A grab crane that moves ore to the skip by itself.':'Uma ponte com caçamba que leva o minério ao skip sozinha.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'A ponte de panela leva as panelas cheias do forno ao forno-panela e ao lingotamento, e traz as vazias de volta.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Uma ponte com ímã que leva os tarugos do leito de resfriamento ao forno de reaquecimento.',
'Electrolyser hall':'Galpão dos eletrolisadores',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Fileiras de eletrolisadores separam a água em hidrogênio e oxigênio com eletricidade. O hidrogênio vai para o estoque.',
'Hydrogen store':'Estoque de hidrogênio',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Tanques de pressão para hidrogênio. O estoque guarda a sobra quando o forno de cuba usa menos e entrega mais quando ele usa mais.',
'Rock cavern':'Caverna de rocha',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Uma caverna revestida no subsolo: um estoque de hidrogênio muito maior que os tanques, com mais vazão para o forno de cuba.',
'Shaft furnace (DRI)':'Forno de cuba (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'As pelotas entram por cima e descem. O hidrogênio quente entra embaixo e tira o oxigênio do minério. Sai ferro-esponja (DRI) – e vapor d\'água em vez de CO₂.',
'Steam stack':'Chaminé de vapor',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'O gás do topo é lavado e resfriado; a água condensa, e o que sai pela chaminé é vapor d\'água. O hidrogênio não usado volta para o forno.',
'Hot DRI bin':'Silo de DRI quente',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Um silo para o DRI quente que vem direto do forno de cuba. Daqui o DRI vai para o forno a arco ou para o forno elétrico de fusão.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'As pelotas de minério de ferro chegam de trem e são descarregadas aqui. Uma esteira as leva até o topo do forno de cuba.',
'DRI gallery':'Galeria de DRI',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Uma galeria fechada e isolada leva o DRI quente do forno de cuba à esteira de carga. Lá o DRI vai por baixo da sucata, até a proporção que você escolheu.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Um forno retangular comprido com seis eletrodos Söderberg em fila. O DRI cai dos silos acima e funde na escória; o gusa líquido é vazado na ponta leste.',
'DRI bins':'Silos de DRI',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Três silos acima do forno distribuem o DRI por igual em todo o comprimento.',
'Slag tapping':'Vazamento de escória',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'A escória sai sem parar na ponta oeste. Ela é granulada e vendida para a fábrica de cimento.',
'Hot-metal tapping':'Vazamento de gusa',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'O gusa líquido verde é vazado no carro-torpedo. Os carros-torpedo o levam ao conversor LD.',
'Grinding robot':'Robô esmerilhador',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'O robô esmerilha trincas e manchas de escória nos tarugos que o arco de inspeção marcou com um anel vermelho. Perde-se um pouco de aço, mas o tarugo é vendido pelo preço cheio.',
'Tundish superheat':'Superaquecimento no distribuidor',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'Quantos graus o aço no distribuidor está acima da temperatura de solidificação. A faixa é 20–40 °C: mais frio, as válvulas entopem; mais quente, o veio precisa andar mais devagar. O aquecimento do distribuidor mantém tudo estável.',
'Loop':'Laço',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'O veio faz uma curva para cima quando chega mais rápido do que as cadeiras o puxam. O laço também segura o veio durante a troca dos cilindros.',
'Induction heater':'Aquecedor de indução',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Bobinas de cobre aquecem o veio por igual até a temperatura de laminação com eletricidade – em vez de um forno de reaquecimento a gás.',
'Roll stands':'Cadeiras de laminação',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Oito cadeiras, ora horizontais, ora verticais, cada uma com motor próprio. A barra fica mais fina a cada passe.',
'Inline quench':'Têmpera na linha',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Um forte resfriamento com água dá casca dura e miolo tenaz – vergalhão forte sem ligas caras.',
'Laser and shear':'Laser e tesoura',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Um laser mede a bitola, e uma tesoura volante corta a barra no comprimento sem ela parar.',
'Bundler':'Enfeixadeira',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'As barras são reunidas e amarradas em feixes. Com o passaporte do produto, cada feixe recebe um QR code.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Transformadores e um retificador convertem a corrente alternada na forte corrente contínua de que as células precisam. Barramentos a levam por toda a sala.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Células em fila: em cada uma, o minério é dissolvido num banho de óxido a cerca de 1.600 °C. A corrente contínua separa o aço líquido no fundo e o oxigênio no anodo.',
'Tapping launder':'Calha de vazamento',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'As células vazam por baixo numa calha aquecida, que leva o aço ao carro de transferência.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Um pórtico percorre a sala e troca os anodos gastos automaticamente. A célula fica parada durante a troca.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'O oxigênio dos anodos é coletado, comprimido e vendido por tubulação – um subproduto que dá dinheiro.',
'Ore-fines silo':'Silo de finos de minério',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Minério de ferro moído bem fino. É soprado no reator com ar comprimido.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Os finos de minério caem por um arco de plasma de hidrogênio vindo do eletrodo oco e das tochas. O hidrogênio tira o oxigênio; o aço líquido se junta no fundo.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'O gás que sai é vapor d\'água. O condensador o transforma em água de novo, e ela volta por tubos aos eletrolisadores – um ciclo.',
'H₂ and water':'H₂ e água',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'O hidrogênio do estoque da antiga planta de DRI desce até o reator; a água do condensador sobe de volta aos eletrolisadores.',
'Dissolution tank':'Tanque de dissolução',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'O minério de ferro moído fino é dissolvido num banho cáustico quente e forte. A solução rica é bombeada para os tanques de eletrólise.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Fileiras de tanques de eletrólise. A corrente deposita ferro puro em placas nos catodos – bem parecido com uma refinaria de zinco.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Um robô de pórtico tira as placas de ferro prontas dos tanques e as põe no empilhador.',
'Plate stacker':'Empilhador de placas',
'The iron plates are stacked here until the plate wagons take them.':'As placas de ferro ficam empilhadas aqui até os carros de placas as levarem.',
'Transfer line':'Linha de transferência',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Duas vias: cheios indo por uma, vazios voltando pela outra. A linha sobe passando pelas plantas e segue pela antiga via dos carros-torpedo até a aciaria.',
'Furnace inlet':'Entrada do forno',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'O carro de transferência despeja o aço numa calha para o forno de espera (ou vira as placas num alimentador para o forno de indução).',
'Plate magazine':'Magazine de placas',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Um robô põe as placas de ferro da sala de tanques no distribuidor de indução.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'As placas são fundidas por indução e mantidas quentes antes do lingotamento – sem chama, sem arco.',
'Belt caster':'Máquina de cintas',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'O aço solidifica entre duas cintas de aço refrigeradas a água que correm junto com ele. A máquina é bem menor que um lingotamento contínuo e muito mais rápida.',
'In-line stands':'Cadeiras na linha',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'A tira entra direto nas cadeiras enquanto está quente – sem forno de reaquecimento, sem corte.',
'Laminar cooling':'Resfriamento laminar',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Cortinas de água resfriam a tira de forma controlada, para o aço ganhar a estrutura certa antes de ser enrolado.',
'Down-coilers':'Bobinadeiras',
'The strip is wound into 25 t coils that go straight to export.':'A tira é enrolada em bobinas de 25 t que vão direto para a exportação.',
'Coil track':'Via das bobinas',
'Driverless cars take the coils along the edge of the works to the harbour.':'Carros sem motorista levam as bobinas pela borda da usina até o porto.',
'Maglev tube':'Tubo maglev',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'As cápsulas flutuam sobre ímãs num tubo de baixa pressão. Bobinas e carga espacial viajam por ele até o terminal.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Tudo o que a usina vende entra em cápsulas e sai pelo tubo, por cima do mar.',
'Launch pad':'Plataforma de lançamento',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Ônibus espaciais reutilizáveis decolam com suprimentos e pousam de volta com carga do espaço.',
'Hologram: the Moon base':'Holograma: a base lunar',
'The base shown live: the reactors that run light up.':'A base ao vivo: os reatores em operação ficam acesos.',
'Hologram: the asteroid':'Holograma: o asteroide',
'The asteroid and the cutter drones shown live.':'O asteroide e os drones de corte, ao vivo.',
'Earth':'Terra',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'A Terra nascendo no horizonte lunar. Os suprimentos vêm daqui, e o aço vai para lá.',
'The Moon':'A Lua',
'The Moon base will stand here. Build it from the lunar operations room.':'A base lunar vai ficar aqui. Construa-a na sala de operações lunares.',
'The Moon base':'A base lunar',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Escavadeiras trazem regolito; as cúpulas de vidro o fundem e separam com eletricidade: ferro e silício no catodo, oxigênio no anodo. Painéis solares fornecem a energia.',
'The iron-nickel asteroid':'O asteroide de ferro e níquel',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Um asteroide de metal quase puro. Drones o cortam com lasers.',
'The asteroid refinery':'A refinaria do asteroide',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'O anel magnético separa o metal da rocha, o módulo de indução o funde. Asas solares – e, no fim, um campo de espelhos – fornecem a energia.',
'Space':'Espaço',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Ônibus espaciais, módulos de carga e rebocadores viajam entre o espaçoporto, a Lua e o asteroide.',
// ---- the same English for two things ----
'@Støping@Casting':'Lingotamento', // the green switch and the route: Casting: Auto
'@TRYKK@TAP':'TOQUE', // tap the pad
// the phase chip at the top has room for about 13 letters
'@fase§Holdeovn@Holding furnace':'F. de espera',
'@fase§Cellehall@Cell hall':'Células',
'@fase§Plasmareaktor@Plasma reactor':'Plasma',
'@fase§Karhall@Tank house':'Tanques',
'@fase§Båndstøping@Strip casting':'Tiras de aço',
'@fase§Endeløs valsing@Endless rolling':'Laminação',
'@fase§Solspeil@Solar mirrors':'Espelhos',
// ---- Mars ----
'Better everything {0}':'Tudo melhor {0}',
'Mars: {0}':'Marte: {0}',
'Mars: {0}!':'Marte: {0}!',
'Everything on Mars is 40 % faster':'Tudo em Marte fica 40% mais rápido',
'Goal reached: {0} people':'Meta alcançada: {0} {0|habitante|habitantes}',
'{0} people live on Mars! +{1} rare metal':'Marte já tem {0} {0|habitante|habitantes}! +{1} de metal raro',
'The rover found: {0}':'O rover encontrou: {0}',
'The rover is back':'O rover voltou',
'+{0} rare metal':'+{0} de metal raro',
'{0}× {1}':'{0}× {1}',
'Robots work while you are away. Get the Ore line and the Steel line':'Robôs trabalham enquanto você está fora. Compre a Linha de minério e a Linha de aço',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> de aço em Marte',
'<b>+{0}</b> steel':'<b>+{0}</b> de aço',
'<b>+{0}</b> people':'<b>+{0}</b> {0|habitante|habitantes}',
'Back on Mars':'De volta a Marte',
'Mars worked for {0} while you were away:':'Marte trabalhou por {0} enquanto você esteve fora:',
'While you were away:':'Enquanto você esteve fora:',
'OK':'OK',
'Welcome to Mars!':'Boas-vindas a Marte!',
'Money is no use here. Build with what you find':'Aqui dinheiro não serve para nada. Construa com o que encontrar',
'+{0} steel':'+{0} de aço',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Painéis limpos! Tudo em Marte anda 2× por 90 segundos',
'Rover':'Rover',
'Call a ship':'Chamar uma nave',
'A ship from Earth: +{0} people and {1} rare metal':'Uma nave da Terra: +{0} {0|habitante|habitantes} e {1} de metal raro',
'{0}: everything flows by itself now!':'{0}: agora tudo flui sozinho!',
'{0} level {1}: twice as much!':'{0}, nível {1}: o dobro!',
'{0} built!':'Construção pronta: {0}!',
'The first people are on their way':'Os primeiros habitantes estão a caminho',
'Carry red ore to the furnace. It becomes steel':'Leve minério vermelho ao forno. Ele vira aço',
'Carry ice to the plant. More water, more people':'Leve gelo à estação de água. Mais água, mais gente',
'Carry food to the city':'Leve comida à cidade',
'Send the rover out to find new places':'Mande o rover descobrir lugares novos',
'Mars is about to change. Watch the ground':'Marte está prestes a mudar. Fique de olho no chão',
'Settlers arrive all the time now':'Agora chegam colonos o tempo todo',
'{0} sec':'{0} s',
'{0} hours':'{0} h',
'The rover is out looking for something new':'O rover saiu em busca de algo novo',
'The rover is out':'O rover está fora',
'back in {0}':'volta em {0}',
'Where should the rover go?':'Para onde o rover deve ir?',
'Signal {0}':'Sinal {0}',
'something new':'algo novo',
'Collect rare metal':'Buscar metal raro',
'It drives by itself, also when the game is closed.':'Ele anda sozinho, mesmo com o jogo fechado.',
'Not now':'Agora não',
'The rover is on its way':'O rover está a caminho',
'Goal: build <b>{0}</b>':'Meta: construir <b>{0}</b>',
'Carry the crates here':'Leve as caixas para cá',
'{0} to go':'faltam {0}',
'Fetch crates at the ship':'Pegue caixas na nave',
'Mars: <b>{0}</b>':'Marte: <b>{0}</b>',
'Goal: <b>{0} people</b>':'Meta: <b>{0} {0|habitante|habitantes}</b>',
'Tip the ore into the furnace':'Despeje o minério no forno',
'Bring the steel to the store':'Leve o aço ao depósito',
'Tip the ice into the water plant':'Despeje o gelo na estação de água',
'Bring the food to the city':'Leve a comida à cidade',
'Fill the backpack':'Encha a mochila',
'A meteorite! Fetch the rare metal':'Um meteorito! Pegue o metal raro',
'Sweep the dusty panels: 2× speed':'Varra os painéis empoeirados: velocidade 2×',
'Send the rover out':'Mande o rover sair',
'New invention: {0}':'Nova invenção: {0}',
'Fetch the steel':'Pegue o aço',
'Fetch red ore at the mine':'Pegue minério vermelho na mina',
'Fetch ice':'Pegue gelo',
'Fetch food for the city':'Pegue comida para a cidade',
'Saving for {0}':'Juntando para: {0}',
'{0} steel':'{0} de aço',
'Mars is changing by itself':'Marte está mudando sozinho',
'Mars':'Marte',
'{0} people':'{0} {0|habitante|habitantes}',
'{0} steel/min':'{0} de aço/min',
'{0} rare metal':'{0} de metal raro',
'LANDING SITE':'LOCAL DE POUSO',
'{0} crates':'{0} {0|caixa|caixas}',
'2× {0} s':'2× {0} s',
'TRAVEL':'VIAJAR',
'EARTH':'TERRA',
'Fly to Earth':'Voar para a Terra',
'Fly to Mars':'Voar para Marte',
'{0}/min':'{0}/min',
'Carry supply crates to the ring.':'Leve caixas de suprimentos até o anel.',
'{0} of {1} crates':'{0} de {1} caixas',
'In the backpack: {0}':'Na mochila: {0}',
'{0} for ever':'{0} para sempre',
'Unknown signal':'Sinal desconhecido',
'Something is hidden in the dust. Send the rover to find out.':'Há algo escondido na poeira. Mande o rover descobrir.',
'The trip takes {0}':'A viagem leva {0}',
'Everything flows by itself.':'Tudo flui sozinho.',
'The last step: a line that carries everything by itself.':'O último passo: uma linha que leva tudo sozinha.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Robôs que carregam para você. O último nível é uma linha que leva tudo sozinha.',
'Finished':'Completo',
'next: {0} steel':'próximo: {0} de aço',
'Each level: {0}.':'Cada nível: {0}.',
'Every 10th level doubles it.':'A cada 10 níveis, dobra.',
'Stay on the pad to keep buying.':'Fique no quadrado para continuar comprando.',
'Level {0} of {1}':'Nível {0} de {1}',
'Level {0}':'Nível {0}',
'Back in {0}':'Volta em {0}',
'Ready':'Pronto',
'costs {0} rare metal':'custa {0} de metal raro',
'A ship from Earth':'Uma nave da Terra',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Traz mais gente e {0} de metal raro. Você paga com o dinheiro da usina na Terra.',
'Ready again in {0}':'Pronta de novo em {0}',
'next they need more homes':'agora faltam casas',
'next they need more water':'agora falta água',
'next they need more food':'agora falta comida',
'digging {0}':'escavando {0}',
'drilling {0}':'perfurando {0}',
'{0} water of {1}':'água: {0} de {1}',
'Up to {0} food':'Até {0} de comida',
'{0} food':'{0} de comida',
'room for {0}':'lugar para {0}',
'Power {0} %':'Energia {0}%',
'too little':'é pouco',
'Up to {0} steel':'Até {0} de aço',
'{0} inventions':'{0} {0|invenção|invenções}',
'next step in about {0}':'próxima etapa em cerca de {0}',
'A meteorite has landed! Fetch the rare metal':'Caiu um meteorito! Pegue o metal raro',
'The storm is over. Sweep the panels for 2× speed':'A tempestade passou. Varra os painéis e ganhe velocidade 2×',
'A dust storm is coming!':'Vem aí uma tempestade de poeira!',
'A ship to Mars is ready at the spaceport!':'Uma nave para Marte está pronta no espaçoporto!',
'stand here to fly':'fique aqui para voar',
'{0} h {1}':'{0} h {1}',
'GO':'IR',
'Next: twice as much':'Próximo: o dobro',
'BUILD':'CONSTRUIR',
'INVENTION':'INVENÇÃO',
'on its way':'a caminho',
'ready':'pronto',
'on its way back':'voltando',
'people from Earth':'gente da Terra',
'STORE':'DEPÓSITO',
'ICE':'GELO',
'FOOD':'COMIDA',
'Hi!':'Oi!',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Habitat',
'The first dome: air, beds and a kitchen for four people.':'A primeira cúpula: ar, camas e cozinha para quatro pessoas.',
'Solar field':'Campo solar',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Energia para tudo. Marte recebe menos da metade da luz do sol que chega à Terra.',
'Steel furnace':'Forno de aço',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Marte é vermelho porque está enferrujado. O forno tira o oxigênio da ferrugem e deixa o aço.',
'Water plant':'Estação de água',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Derrete e limpa o gelo que fica sob a areia. A água serve para beber e para fazer ar.',
'Greenhouse':'Estufa',
'Grows food under glass, with warm lamps and water from the plant.':'Cultiva comida sob o vidro, com lâmpadas quentes e água da estação.',
'Rover garage':'Garagem do rover',
'A rover that drives out alone and finds new places.':'Um rover que sai sozinho e encontra lugares novos.',
'Laboratory':'Laboratório',
'Turns rare metal into inventions that last for ever.':'Transforma metal raro em invenções que duram para sempre.',
'Air factory':'Fábrica de ar',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Produz gases que seguram o calor. Marte degela.',
'Mars spaceport':'Espaçoporto de Marte',
'Big ships from Earth bring settlers all the time.':'Grandes naves da Terra trazem colonos o tempo todo.',
'Sky mirrors':'Espelhos no céu',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Espelhos enormes em órbita que mandam mais luz do sol para Marte.',
'Magnetic shield':'Escudo magnético',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Marte não tem um campo magnético próprio. O escudo impede que o Sol sopre o ar novo para longe.',
'Backpack':'Mochila',
'+4 to carry':'+4 na carga',
'Boots':'Botas',
'+7 % speed':'+7% de velocidade',
'Excavators':'Escavadeiras',
'more ore':'mais minério',
'more steel':'mais aço',
'Solar panels':'Painéis solares',
'more power':'mais energia',
'Ice drills':'Brocas de gelo',
'more ice':'mais gelo',
'more water':'mais água',
'Homes':'Casas',
'room for more people':'lugar para mais gente',
'more food':'mais comida',
'Mars changes faster':'Marte muda mais rápido',
'+25 % on the change of Mars':'+25% na mudança de Marte',
'Ore line':'Linha de minério',
'drives ore to the furnace':'leva minério ao forno',
'Steel line':'Linha de aço',
'drives steel to the store':'leva aço ao depósito',
'Ice line':'Linha de gelo',
'drives ice to the water plant':'leva gelo à estação de água',
'Food line':'Linha de comida',
'drives food to the city':'leva comida à cidade',
'Ice cliffs':'Penhascos de gelo',
'Clean blue ice, right at the surface.':'Gelo azul e limpo, bem na superfície.',
'Red ridge':'Serra vermelha',
'The richest iron ore on Mars.':'O minério de ferro mais rico de Marte.',
'An old probe':'Uma sonda antiga',
'It landed here more than a hundred years ago. The metal can still be used.':'Pousou aqui há mais de cem anos. O metal ainda serve.',
'Lava tube':'Tubo de lava',
'A huge cave made by lava. A whole city district fits inside.':'Uma caverna enorme feita pela lava. Cabe um bairro inteiro dentro.',
'Warm ground':'Solo quente',
'Heat from deep down that can be turned into power.':'Calor das profundezas que pode virar energia.',
'Meteorite field':'Campo de meteoritos',
'Hundreds of iron meteorites lie on the sand.':'Centenas de meteoritos de ferro espalhados pela areia.',
'Salt flats':'Salinas',
'Minerals the plants need.':'Minerais de que as plantas precisam.',
'Polar ice':'Gelo polar',
'Ice several kilometres thick.':'Gelo com vários quilômetros de espessura.',
'The great canyon':'O grande cânion',
'Ten times longer and four times deeper than any canyon on Earth.':'Dez vezes mais comprido e quatro vezes mais fundo que qualquer cânion da Terra.',
'Old river bed':'Leito de rio antigo',
'Water ran here billions of years ago. It will again.':'A água correu aqui há bilhões de anos. E vai correr de novo.',
'Better drills':'Brocas melhores',
'Warm suits':'Trajes quentes',
'Red-light lamps':'Lâmpadas de luz vermelha',
'Double-sided panels':'Painéis de dupla face',
'Printed homes':'Casas impressas',
'Hydrogen furnace':'Forno a hidrogênio',
'Smart robots':'Robôs inteligentes',
'Ice melter':'Derretedor de gelo',
'Moss that likes the cold':'Musgo que gosta de frio',
'Fusion power':'Energia de fusão',
'Stronger glass':'Vidro mais forte',
'City computer':'Computador da cidade',
'Trees that grow fast':'Árvores que crescem rápido',
'The red planet':'O planeta vermelho',
'The frost melts':'O gelo derrete',
'It is getting warmer. The frost in the craters turns to water.':'Está esquentando. O gelo das crateras vira água.',
'Thicker air':'Ar mais denso',
'The sky is getting lighter, and the wind carries clouds.':'O céu está clareando, e o vento traz nuvens.',
'The first lake':'O primeiro lago',
'Open water on Mars, for the first time in three billion years!':'Água a céu aberto em Marte, pela primeira vez em três bilhões de anos!',
'Moss':'Musgo',
'The first plants grow outdoors.':'As primeiras plantas crescem ao ar livre.',
'Grass':'Grama',
'The plains turn green.':'As planícies ficam verdes.',
'Forest':'Floresta',
'Trees. Real trees.':'Árvores. Árvores de verdade.',
'Blue sky':'Céu azul',
'Take off your helmet. The air is good. Mars is alive!':'Tire o capacete. O ar é bom. Marte está vivo!',
'ice and water':'gelo e água',
'steel':'aço',
'food':'comida',
'room for people':'lugar para gente',
'power':'energia',
'speed for the change of Mars':'velocidade na mudança de Marte',
'everything':'tudo',
'Supply crates':'Caixas de suprimentos',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Peças de construção, ar e comida da nave. Chegam caixas novas até o forno começar a funcionar.',
'Red ore':'Minério vermelho',
'Sand and stone full of rust. That is what makes Mars red.':'Areia e pedra cheias de ferrugem. É isso que deixa Marte vermelho.',
'Mars steel':'Aço de Marte',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Aço do forno. Leve-o ao depósito. Tudo em Marte se paga com ele.',
'Ice':'Gelo',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Gelo antigo que fica sob a areia. Na estação, vira água e ar.',
'Food':'Comida',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Batata, feijão e salada da estufa. Mais comida, mais gente.',
'The ship':'A nave',
'It brought you here. The journey took seven months.':'Ela trouxe você até aqui. A viagem durou sete meses.',
'To Earth':'Para a Terra',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Fique parado no anel para voar para casa. Marte continua trabalhando enquanto você está fora, e a usina na Terra ganha dinheiro enquanto você está aqui.',
'Steel store':'Depósito de aço',
'What you can build with.':'O que você tem para construir.',
'Ore hopper':'Funil de minério',
'Tip red ore in here. Two loads of ore become one load of steel.':'Despeje o minério vermelho aqui. Duas cargas de minério viram uma de aço.',
'Ice hopper':'Funil de gelo',
'Tip ice in here.':'Despeje o gelo aqui.',
'Kitchen':'Cozinha',
'The food for the whole city is brought here.':'A comida da cidade inteira é trazida para cá.',
'The city':'A cidade',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Casas para todos que se mudam para cá. Mais gente faz tudo andar mais rápido. Todos precisam de espaço, água e comida – mas ninguém vai embora.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Energia para tudo em Marte. Depois de uma tempestade de poeira, você pode varrer os painéis: tudo anda duas vezes mais rápido por um tempo.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Tira o oxigênio do minério enferrujado. O que sobra é aço, e o oxigênio é bom para respirar.',
'Ore mine':'Mina de minério',
'Excavators dig the red ground.':'Escavadeiras cavam o solo vermelho.',
'Ice field':'Campo de gelo',
'Drills reach the ice under the sand.':'As brocas alcançam o gelo sob a areia.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Derrete e limpa o gelo. A água serve para beber, para as plantas e para fazer ar.',
'Warm and bright all year round.':'Quente e iluminada o ano inteiro.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'O rover anda sozinho, mesmo com o jogo fechado. Ele encontra lugares que deixam você mais forte para sempre.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Aqui o metal raro vira invenções. Você consegue metal raro com meteoritos, com o rover e quando a cidade cresce.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Os gases dela seguram o calor. Aos poucos, Marte fica mais quente, úmido e verde.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Chegam colonos o tempo todo. Você também pode chamar uma grande nave da Terra. É a única coisa que se paga com dinheiro.',
'Mirror station':'Estação dos espelhos',
'Steers the huge mirrors in the sky.':'Controla os espelhos enormes no céu.',
'Protects the new air from the Sun.':'Protege o ar novo contra o Sol.',
'Meteorite':'Meteorito',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Acabou de cair do céu. Tem metal raro dentro. Pegue quando quiser.',
'The rover':'O rover',
'On its way back with something.':'Está voltando com alguma coisa.',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Ninguém nunca esteve aqui.',
'Everything on the planets works 10 % faster':'Tudo nos planetas trabalha 10% mais rápido',
'Planets +10 %':'Planetas +10%',
'A quarter of the order is loaded · +10 {0} in the hold':'Um quarto do pedido embarcado · +10 {0} no porão',
'Half of the order is loaded · +10 {0} in the hold':'Metade do pedido embarcada · +10 {0} no porão',
'Three quarters of the order is loaded · +10 {0} in the hold':'Três quartos do pedido embarcados · +10 {0} no porão',
'{0} are mounted on the ship!':'Instalação na nave concluída: {0}!',
'The shipyard is open!':'O estaleiro está aberto!',
'Mars can build a ship as big as a city':'Marte pode construir uma nave do tamanho de uma cidade',
'{0} is finished!':'Seção pronta: {0}!',
'The ship has reached the new home!':'A nave chegou ao novo lar!',
'Go to the ship and look':'Vá até a nave e veja',
'The ship has arrived at {0}':'A nave chegou a {0}',
'Launch the city ship?':'Lançar a nave-cidade?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'{0} {0|pessoa está|pessoas estão} a bordo. A nave deixa Marte e não volta mais.<br><b>Marte e a Terra continuam trabalhando.</b> Você pode viajar entre todos eles como antes.',
'Launch!':'Lançar!',
'+{0} {1} from the planet is in the hold':'+{0} {1} do planeta no porão',
'Star metal':'Metal estelar',
'room for {0} people':'lugar para {0} {0|pessoa|pessoas}',
'{0} h at {1} % while away':'{0} h a {1}% enquanto está fora',
'+{0} % forms':'+{0}% de peças',
'flights {0} % shorter':'voos {0}% mais curtos',
'the ore robot comes along':'o robô de minério vai junto',
'the ingot robot comes along':'o robô de lingotes vai junto',
'the loading robot comes along':'o robô de embarque vai junto',
'machines start at level {0}':'as máquinas começam no nível {0}',
'Welcome to {0}!':'Boas-vindas a {0}!',
'The steelworks':'A usina de aço',
'Order finished':'Pedido concluído',
'Order {0} %':'Pedido {0}%',
'You are here':'Você está aqui',
'On the way to {0}':'Rumo a {0}',
'At {0}':'Em {0}',
'Ready to leave':'Pronta para partir',
'{0} of 12 sections':'{0} de 12 seções',
'The city ship':'A nave-cidade',
'{0} is ready!':'Construção pronta: {0}!',
'{0} comes up from the ground':'Agora sai do chão: {0}',
'Carry the ore to the furnace':'Leve o minério ao forno',
'Carry the glowing ingots to the press':'Leve os lingotes em brasa à prensa',
'Load the {0} on the shuttle':'Carregue no ônibus espacial: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: uma esteira. Agora tudo flui sozinho!',
'{0}: faster robots':'{0}: robôs mais rápidos',
'{0}: a robot carries now':'{0}: agora um robô carrega',
'A rich vein shines in the ground! Go and mark it':'Um veio rico brilha no chão! Vá marcá-lo',
'A piece of a comet has landed! Fetch it':'Caiu um pedaço de cometa! Pegue-o',
'A trader has landed next to the shuttle':'Um mercador pousou ao lado do ônibus espacial',
'Rich ore! Everything here works 2× for 2 minutes':'Minério rico! Tudo aqui trabalha 2× por 2 minutos',
'Metal from a comet: +5 {0}':'Metal de um cometa: +5 {0}',
'Everything here works 2× for 5 minutes':'Tudo aqui trabalha 2× por 5 minutos',
'+10 {0} in the hold':'+10 {0} no porão',
'{0} +2 levels':'{0}: +2 níveis',
'A visiting trader':'Um mercador de visita',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Eles estão por aqui há muito tempo e ficam felizes em conhecer você. Escolha um presente:',
'Extra crew':'Tripulação extra',
'2× for 5 min':'2× por 5 min',
'A crate of metal':'Uma caixa de metal',
'+10 in the hold':'+10 no porão',
'Machine parts':'Peças de máquina',
'+2 levels':'+2 níveis',
'Goal: build the <b>city ship</b>':'Meta: construir a <b>nave-cidade</b>',
'Goal: <b>launch the city ship</b>':'Meta: <b>lançar a nave-cidade</b>',
'Everybody is aboard. Go up to the ship':'Todos estão a bordo. Suba até a nave',
'People are moving aboard':'As pessoas estão embarcando',
'{0} is printed · {1} left':'Imprimindo: {0} · faltam {1}',
'Print the next section: {0}':'Imprima a próxima seção: {0}',
'Saving for {0} · {1} steel':'Juntando para: {0} · {1} de aço',
'{0} needs {1} rare metal':'{0}: precisa de {1} de metal raro',
'Goal: <b>fly on</b>':'Meta: <b>seguir viagem</b>',
'Order: <b>{0} {1}</b>':'Pedido: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'Meta: construir <b>{0}</b>',
'Empty the backpack first':'Esvazie a mochila primeiro',
'Carry crates here · {0} to go':'Traga caixas para cá · faltam {0}',
'Fetch crates at the shuttle':'Pegue caixas no ônibus espacial',
'Bring the glowing ingots to the press':'Leve os lingotes em brasa à prensa',
'Load the shuttle':'Carregue o ônibus espacial',
'The order is finished. Go up to the ship':'O pedido está pronto. Suba até a nave',
'A rich vein: 2× for 2 minutes':'Um veio rico: 2× por 2 minutos',
'Fetch the metal from the comet':'Pegue o metal do cometa',
'Meet the trader':'Fale com o mercador',
'{0}: a robot that carries':'{0}: um robô que carrega',
'{0}: a belt':'{0}: uma esteira',
'Fetch glowing ingots':'Pegue lingotes em brasa',
'Fetch ore':'Pegue minério',
'Saving for {0} · {1} {2}':'Juntando para: {0} · {1} {2}',
'The robots do the rest, also while you are away':'Os robôs fazem o resto, mesmo com você fora',
'Year {0}':'Ano {0}',
'finished':'concluído',
'{0} {1}/min':'{0} {1}/min',
'Crates':'Caixas',
'Everything for the first station. The shuttle brought them.':'Tudo para a primeira estação. Vieram no ônibus espacial.',
'Dug out of the ground. Two loads become one ingot.':'Tirado do chão. Duas cargas viram um lingote.',
'Tip the ore in here.':'Despeje o minério aqui.',
'Glowing ingots':'Lingotes em brasa',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0} saindo do forno. A prensa precisa dos lingotes ainda em brasa.',
'Into the press':'Entrada da prensa',
'Put the glowing ingots here.':'Coloque os lingotes em brasa aqui.',
'Shaped by the press. The ship needs them.':'A prensa molda, a nave usa.',
'Loading ramp':'Rampa de embarque',
'Every form counts for the order, and gives you one {0} to build with here.':'Cada peça conta para o pedido e rende uma unidade de {0} para você construir aqui.',
'The shuttle':'O ônibus espacial',
'It flies between the planet and the ship all day.':'Ele voa entre o planeta e a nave o dia todo.',
'Up to the ship':'Subir para a nave',
'Stand still on the ring to fly up. The planet keeps working.':'Fique parado no anel para subir. O planeta continua trabalhando.',
'The digger':'A escavadeira',
'Digs {0}.':'Escava {0}.',
'The furnace':'O forno',
'Melts {0} into glowing {1}.':'Funde {0} e solta {1} em brasa.',
'The press':'A prensa',
'Shapes glowing ingots into {0}.':'Transforma lingotes em brasa em {0}.',
'A rich vein':'Um veio rico',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Vá até lá e marque. Aí tudo no planeta trabalha 2× por 2 minutos.',
'A piece of a comet':'Um pedaço de cometa',
'Full of metal. Fetch it when you like.':'Cheio de metal. Pegue quando quiser.',
'Stand on the ring and choose a gift.':'Fique no anel e escolha um presente.',
'Shipyard':'Estaleiro',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Aqui Marte constrói uma nave do tamanho de uma cidade. Robôs enormes a imprimem seção por seção, mesmo com o jogo fechado. Mais uma seção pode esperar na fila.',
'Next: {0}.':'Próxima: {0}.',
'The ship has left':'A nave partiu',
'next: {0} steel and {1} rare metal':'próxima: {0} de aço e {1} de metal raro',
'Carry crates to the ring.':'Leve caixas até o anel.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Primeiro um robô, depois robôs mais rápidos e, por fim, uma esteira que leva tudo sozinha.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Cada nível: {0}. A cada 10 níveis, dobra. Fique no quadrado para continuar comprando.',
'{0} of 3':'{0} de 3',
'next: {0} {1}':'próximo: {0} {1}',
'Up to {0}':'Até {0}',
'On the way to {0}!':'Rumo a {0}!',
'Now you can improve the ship itself':'Agora você pode melhorar a própria nave',
'Years':'Anos',
'1880 to {0}':'1880 a {0}',
'Heats on Earth':'Corridas na Terra',
'Steel cast on Earth':'Aço lingotado na Terra',
'Steel made on Mars':'Aço feito em Marte',
'People on Mars':'Habitantes de Marte',
'People aboard':'Pessoas a bordo',
'Planets':'Planetas',
'Forms made on the way':'Peças feitas no caminho',
'{0} h':'{0} h',
'Home':'Nosso lar',
'Our journey':'Nossa jornada',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Começou em 1880, com um forno e um carrinho de mão cheio de minério. Agora as luzes se acendem numa costa que ninguém jamais viu.',
'Thank you for building all of it.':'Obrigado por construir tudo isso.',
'The ship can stay here, or fly on to new planets.':'A nave pode ficar aqui ou seguir para novos planetas.',
'A comet! +{0} steel and 4 rare metal':'Um cometa! +{0} de aço e 4 de metal raro',
'A comet! +4 {0} in the hold':'Um cometa! +4 {0} no porão',
'Tap to go on':'Toque para continuar',
'{0}<br>Mars steel':'{0}<br>aço de Marte',
'{0} {1}<br>you have {2}':'{0} {1}<br>você tem {2}',
'Section {0} of 12: <b>{1}</b>':'Seção {0} de 12: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} de 12 seções prontas',
'In line: <b>{0}</b>':'Na fila: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Próxima: <b>{0}</b> · {1} de aço e {2} de metal raro, pagos no estaleiro em Marte',
'The ship is finished!':'A nave está pronta!',
'{0} people have moved aboard of {1}':'{0} de {1} pessoas já embarcaram',
'{0} people have moved aboard':'{0} {0|pessoa já embarcou|pessoas já embarcaram}',
'Launch the ship':'Lançar a nave',
'To the shipyard':'Ir ao estaleiro',
'Tap a part of the ship to see what it is.':'Toque numa parte da nave para ver o que é.',
'Arrives in {0}':'Chega em {0}',
'Blue seas, green land, and the first lights along the shore.':'Mares azuis, terra verde e as primeiras luzes ao longo da costa.',
'Fly on to {0}':'Seguir para {0}',
'In orbit: {0}':'Em órbita: {0}',
'<b>{0}</b> are mounted: {1}':'Instalação concluída: <b>{0}</b>. {1}',
'Down to {0}':'Descer para {0}',
'Order: {0} of {1} {2}':'Pedido: {0} de {1} {2}',
'Land on {0}':'Pousar em {0}',
'In the hold: {0}':'No porão: {0}',
'In the hold: nothing yet. Planets fill it':'No porão: nada ainda. Os planetas vão enchê-lo',
'Close the ship view':'Fechar a vista da nave',
'Next: a robot':'Próximo: um robô',
'Next: faster':'Próximo: mais rápido',
'Next: a belt':'Próximo: uma esteira',
'{0} is next in line':'Próxima da fila: {0}',
'The yard prints: {0}':'O estaleiro está imprimindo: {0}',
'Section {0} of 12':'Seção {0} de 12',
'READY TO LEAVE':'PRONTA PARA PARTIR',
'people move aboard':'todos embarcando',
'is printed now':'imprimindo agora',
'GO UP':'SUBIR',
'The shipyard':'O estaleiro',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Marte está vivo, e {0} {0|pessoa vive|pessoas vivem} aqui. Agora todos querem ver o que há lá fora.<br><b>Construa uma nave do tamanho de uma cidade</b>, em 12 seções. Robôs as imprimem no estaleiro, no sudeste, mesmo com o jogo fechado.',
'SHIP':'NAVE',
'PRESS':'PRENSA',
'LOAD':'EMBARQUE',
'RICH VEIN':'VEIO RICO',
'COMET METAL':'METAL DE COMETA',
'TRADER':'MERCADOR',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Quilha',
'The backbone, forty kilometres long.':'A espinha dorsal, com quarenta quilômetros de comprimento.',
'All of Mars works 20 % faster':'Marte inteiro trabalha 20% mais rápido',
'Assembly dock':'Doca de montagem',
'Shuttles and cranes that build the rest.':'Ônibus espaciais e guindastes que constroem o resto.',
'Sections are printed 25 % faster':'As seções são impressas 25% mais rápido',
'Star reactor':'Reator estelar',
'A small sun for heat and light.':'Um pequeno sol para dar calor e luz.',
'All of Mars works 25 % faster':'Marte inteiro trabalha 25% mais rápido',
'Fuel tanks':'Tanques de combustível',
'Hydrogen for centuries.':'Hidrogênio para séculos.',
'Every flight is a quarter shorter':'Cada voo fica um quarto mais curto',
'First city ring':'Primeiro anel da cidade',
'It spins, so people can walk. Room for a million.':'Ele gira, para as pessoas poderem andar. Cabe um milhão.',
'Room for 1 million people. They start to move in':'Lugar para 1 milhão de pessoas. Elas começam a embarcar',
'Farm ring':'Anel agrícola',
'Fields, orchards and fish ponds under glass.':'Campos, pomares e tanques de peixes sob o vidro.',
'The planets work 2 hours longer while you are away':'Os planetas trabalham 2 horas a mais enquanto você está fora',
'Foundry deck':'Convés da fundição',
'Melts whatever the voyage finds.':'Funde tudo o que a viagem encontrar.',
'The furnaces on the planets work 25 % faster':'Os fornos dos planetas trabalham 25% mais rápido',
'Second city ring':'Segundo anel da cidade',
'Streets, schools, parks and a lake.':'Ruas, escolas, parques e um lago.',
'Room for 1.5 million more people':'Lugar para mais 1,5 milhão de pessoas',
'Shuttle bay':'Hangar',
'Carries people and metal between ship and planet.':'Leva gente e metal entre a nave e o planeta.',
'Visitors come more often on the planets':'Os planetas recebem visitas com mais frequência',
'Great dome':'Grande cúpula',
'A forest and a sky of its own.':'Uma floresta com seu próprio céu.',
'Room for half a million more people':'Lugar para mais meio milhão de pessoas',
'Bow shield':'Escudo de proa',
'Stops dust at a tenth of the speed of light.':'Barra a poeira a um décimo da velocidade da luz.',
'From here you can catch comets: tap them':'Daqui você pode pegar cometas: toque neles',
'Main engines':'Motores principais',
'Seven bells, each as wide as a town.':'Sete bocais, cada um da largura de uma cidade.',
'The ship is ready to leave':'A nave está pronta para partir',
'Titanium sand':'Areia de titânio',
'Titanium':'Titânio',
'Hull plates':'Placas de casco',
'Grey dunes under two moons.':'Dunas cinzentas sob duas luas.',
'Green copper ore':'Minério verde de cobre',
'Copper':'Cobre',
'Cooling coils':'Serpentinas',
'Green cliffs and warm rain.':'Penhascos verdes e chuva morna.',
'Lithium ice':'Gelo de lítio',
'Lithium':'Lítio',
'Power cells':'Células de energia',
'An ocean under a roof of ice.':'Um oceano sob um teto de gelo.',
'Tungsten rock':'Rocha de tungstênio',
'Tungsten':'Tungstênio',
'Engine bells':'Bocais de motor',
'Rivers of lava. Only tungsten stays solid here.':'Rios de lava. Aqui só o tungstênio continua sólido.',
'Crystal sand':'Areia de cristal',
'Star glass':'Vidro estelar',
'Star windows':'Janelas estelares',
'Crystal forests that sing in the wind.':'Florestas de cristal que cantam ao vento.',
'Gold gravel':'Cascalho de ouro',
'Gold':'Ouro',
'Sun sails':'Velas solares',
'A small world that glitters in the light of three suns.':'Um mundo pequeno que cintila à luz de três sóis.',
'New home':'Novo Lar',
'Blue seas, green land, and nobody there yet.':'Mares azuis, terra verde e ninguém por lá ainda.',
'Loose sand. Easy to dig, easy to melt.':'Areia solta. Fácil de escavar, fácil de fundir.',
'Everything on the planets works 1.5× as fast':'Tudo nos planetas trabalha 1,5× mais rápido',
'Planets 1.5×':'Planetas 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'A chuva traz o minério à tona. Há bastante, mas ele é úmido e funde devagar.',
'Furnaces on the planets work 2× as fast':'Os fornos dos planetas trabalham 2× mais rápido',
'Furnaces 2×':'Fornos 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'O gelo é duro de escavar, mas o metal funde quase sozinho.',
'Robots carry 2× as much, and you walk 25 % faster':'Os robôs carregam 2× mais, e você anda 25% mais rápido',
'Robots 2×, faster walk':'Robôs 2×, passo mais rápido',
'The lava heats the furnace. Tungsten is very hard to press.':'A lava aquece o forno. O tungstênio é muito duro de prensar.',
'Every flight takes half the time':'Cada voo leva metade do tempo',
'Flights ½':'Voos ½',
'The glass must melt slowly to be clear.':'O vidro precisa fundir devagar para ficar transparente.',
'Room for 2× as many people on the ship':'Lugar para 2× mais pessoas na nave',
'Room 2×':'Lugares 2×',
'Gold is soft. The press flies through it.':'O ouro é macio. Passa voando pela prensa.',
'Everything on the planets works 2× as fast':'Tudo nos planetas trabalha 2× mais rápido',
'Planets 2×':'Planetas 2×',
'Digger':'Escavadeira',
'Digs the ground day and night.':'Escava o chão dia e noite.',
'Melts the ore. Glowing ingots come out.':'Funde o minério. Saem lingotes em brasa.',
'Press':'Prensa',
'Shapes the glowing ingots before they cool.':'Molda os lingotes em brasa antes que esfriem.',
'From here the shuttle takes everything up to the ship.':'Daqui o ônibus espacial leva tudo para a nave.',
'more ingots':'mais lingotes',
'more forms':'mais peças',
'Ingot line':'Linha de lingotes',
'drives glowing ingots to the press':'leva lingotes em brasa à prensa',
'Loading line':'Linha de embarque',
'drives the forms to the shuttle':'leva as peças ao ônibus espacial',
'More people aboard means more hands: the planets work faster.':'Mais gente a bordo significa mais mãos: os planetas trabalham mais rápido.',
'Farm':'Fazenda',
'Good food for long shifts: the planets work longer and faster while you are away.':'Comida boa para turnos longos: os planetas trabalham por mais tempo e mais rápido enquanto você está fora.',
'Foundry':'Fundição',
'Finer casting. Every ingot becomes more forms.':'Fundição mais fina. Cada lingote rende mais peças.',
'Engines':'Motores',
'Shorter flights between the planets.':'Voos mais curtos entre os planetas.',
'Shuttles':'Ônibus espaciais',
'Robots and machines come down with you and are ready when you land.':'Robôs e máquinas descem com você e já estão prontos quando você pousa.',
'Cobalt rock':'Rocha de cobalto',
'Cobalt':'Cobalto',
'Drill heads':'Pontas de broca',
'Silver gravel':'Cascalho de prata',
'Silver':'Prata',
'Mirrors':'Espelhos',
'Nickel sand':'Areia de níquel',
'Nickel':'Níquel',
'Heat pipes':'Tubos de calor',
'Chrome ore':'Minério de cromo',
'Chrome':'Cromo',
'Bright armour':'Blindagens brilhantes',
'Tin stone':'Pedra de estanho',
'Tin':'Estanho',
'Organ pipes':'Tubos de órgão',
'Platinum grains':'Grãos de platina',
'Platinum':'Platina',
'Sensors':'Sensores',
'Bismuth crystals':'Cristais de bismuto',
'Bismuth':'Bismuto',
'Rainbow panels':'Painéis arco-íris',
'Magnesium salt':'Sal de magnésio',
'Magnesium':'Magnésio',
'Light frames':'Armações leves',
'Iridium dust':'Pó de irídio',
'Iridium':'Irídio',
'Star anchors':'Âncoras estelares',
'Zinc bloom':'Flor de zinco',
'Zinc':'Zinco',
'Roof plates':'Telhas metálicas',
'Red plains and slow storms.':'Planícies vermelhas e tempestades lentas.',
'Blue sand under a green sun.':'Areia azul sob um sol verde.',
'Black rock and white rivers of cloud.':'Rocha negra e rios brancos de nuvens.',
'Pink dunes and warm evenings.':'Dunas cor-de-rosa e noites mornas.',
'Yellow grass as far as you can see.':'Capim amarelo até onde a vista alcança.',
'White salt and total silence.':'Sal branco e silêncio total.',
'Violet moss on every stone.':'Musgo violeta em cada pedra.',
'Copper red canyons, one inside the other.':'Cânions vermelho-cobre, um dentro do outro.',
'A sea of teal glass.':'Um mar de vidro azul-petróleo.',
}});
