/* ru. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check ru */
/* Glossary (ru), ты, the same word everywhere:
   works/mill завод · plant цех · melt shop стальцех · ironworks доменный цех · blast furnace домна (доменная печь) · hot metal жидкий чугун · pig iron чугун в чушках
   LD/BOF кислородный конвертер · open hearth мартен · EAF дуговая печь · UHP сверхмощная · conveyor EAF печь с конвейером · electric smelter электродомна
   electric smelting furnace электроплавильная печь · holding furnace печь-миксер · shaft furnace шахтная печь · DRI ПВЖ · hot stoves воздухонагреватели
   heat плавка · to tap / the pad выпуск, ВЫПУСК · tapper сталевар · charging загрузка · refining доводка · ladle ковш · ladle furnace печь-ковш · ladle car сталевоз
   ladle turret поворотный стенд · tundish промковш · strand ручей · mould (caster) кристаллизатор · ingot mould изложница · ingot слиток · bottom pouring сифонная разливка
   bottom plate поддон · runner bricks сифонный кирпич · hot-top утепляющая смесь · caster МНЛЗ · billet заготовка · cooling bed холодильник · slag pot шлаковая чаша
   scrap лом · scrap box совок · charging box мульда · scrap bucket бадья · torpedo car чугуновоз · transfer/transport car тележка · reheating нагрев · stand клеть · loop петля
   rebar арматура · wire rod катанка · its coil бунт · strip coil рулон · mesh сетка · rebar cage каркас · cells ячейки (электролизный цех) · tanks ванны (ванный цех)
   electrolysers электролизёры · iron plates пластины · ore fines рудная мелочь · launder жёлоб · buy pad плитка · desk пульт · control room пультовая
   mothballed на консервации · demolish снести · restart запустить · upgrade улучшение · income доход · bottleneck узкое место
   forms: acc, gen, ins (what stands after a verb or a number), at (the place, for «Забери {0} {1:at}») */
I18N.add('ru',{name:'Русский',beta:true,dec:',',tho:'\u00a0',plural:'ru',units:{t:'т',min:'мин',h:'ч',s:'с',kg:'кг',km:'км',m:'м',kWh:'кВт·ч',MWh:'МВт·ч',MW:'МВт',kW:'кВт',MVA:'МВА'},
forms:{
 acc:{'зелёная медная руда':'зелёную медную руду','вольфрамовая порода':'вольфрамовую породу','кобальтовая порода':'кобальтовую породу','хромовая руда':'хромовую руду','магниевая соль':'магниевую соль','иридиевая пыль':'иридиевую пыль','блестящая броня':'блестящую броню',
  'руда':'руду','арматура':'арматуру','закалённая арматура':'закалённую арматуру','гнутая арматура':'гнутую арматуру','катанка':'катанку','арматурная сетка':'арматурную сетку','утепляющая смесь':'утепляющую смесь','бесконечная арматура':'бесконечную арматуру','космическая сталь':'космическую сталь','астероидная никелевая сталь':'астероидную никелевую сталь','бадья':'бадью'},
 gen:{'титан':'титана','Титан':'титана','медь':'меди','Медь':'меди','литий':'лития','Литий':'лития','вольфрам':'вольфрама','Вольфрам':'вольфрама','звёздное стекло':'звёздного стекла','Звёздное стекло':'звёздного стекла','золото':'золота','Золото':'золота','звёздный металл':'звёздного металла','Звёздный металл':'звёздного металла','кобальт':'кобальта','Кобальт':'кобальта','серебро':'серебра','Серебро':'серебра','никель':'никеля','Никель':'никеля','хром':'хрома','Хром':'хрома','олово':'олова','Олово':'олова','платина':'платины','Платина':'платины','висмут':'висмута','Висмут':'висмута','магний':'магния','Магний':'магния','иридий':'иридия','Иридий':'иридия','цинк':'цинка','Цинк':'цинка',
  'лом':'лома','руда':'руды','чугун в чушках':'чугуна в чушках','шлак':'шлака','шлак (щебень)':'шлака (щебня)','электроды':'электродов','изложницы':'изложниц','горячие изложницы':'горячих изложниц','сифонный кирпич':'сифонного кирпича','утепляющая смесь':'утепляющей смеси','слитки':'слитков','слиток':'слитков','заготовки':'заготовок','заготовка':'заготовок','арматура':'арматуры','закалённая арматура':'закалённой арматуры','катанка':'катанки','арматурная сетка':'арматурной сетки','гнутая арматура':'гнутой арматуры','стержни':'стержней','бесконечная арматура':'бесконечной арматуры','арматурные каркасы':'арматурных каркасов','арматурный каркас':'арматурных каркасов','стальной рулон':'стальных рулонов','космическая сталь':'космической стали','астероидная никелевая сталь':'астероидной никелевой стали','известь/доломит':'извести и доломита','кислород':'кислорода','уголь':'угля','кокс':'кокса','воздухонагреватели':'воздухонагревателей','жидкий чугун':'жидкого чугуна','водород':'водорода','окатыши':'окатышей'},
 ins:{'кран для лома':'краном для лома','рудный кран':'рудным краном','кран ковшей':'краном ковшей','магнитный кран':'магнитным краном','загрузочный кран':'загрузочным краном'},
 at:{'в скип':'у скипа','к рудному поезду':'у рудного поезда','на загрузку':'у загрузки','к стойке электродов':'у стойки электродов','на поддон':'у поддона','на склад изложниц':'на складе изложниц','на шлаковый двор':'на шлаковом дворе','к грузовику':'у грузовика','к грузовику 2':'у грузовика 2','к поезду':'у поезда','на причал':'на причале','в нагревательную печь':'у нагревательной печи','к сварке сетки':'у сварки сетки','на резку и гибку':'у резки и гибки'}},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Больше груза', // Større bæring
'Walk faster':'Ходить быстрее', // Raskere gange
'Scrap supply':'Больше лома', // Skraptilførsel
'Scrap crane':'Кран для лома', // Skrapkran
'Bigger scrap box':'Большой совок для лома', // Større skrapkasse
'Scrap pile 2':'Куча лома 2', // Skraphaug 2
'Bigger magnet':'Большой магнит', // Større magnet
'Bucket preheating':'Подогрев бадьи', // Kurvforvarming
'Scrap sorting':'Сортировка лома', // Skrapsortering
'Bigger converter':'Большой конвертер', // Større konverter
'Stronger blowing engine':'Мощная воздуходувка', // Sterkere blåsemaskin
'Faster tapping':'Быстрый выпуск', // Raskere tapping
'Tapper':'Сталевар',
'Extra ladle':'Ещё один ковш', // Ekstra øse
'Bigger slag pot':'Большая шлаковая чаша', // Større slaggpotte
'Slag pot carrier':'Шлаковоз', // Slaggbil
'Tap automation':'Автомат выпуска', // Tappeautomatikk
'Lime & dolomite':'Известь и доломит', // Kalk og dolo
'Oxygen plant':'Кислородный цех', // Oksygenanlegg
'Door lance':'Фурма в окне печи', // Dørlanse
'Electrode crane':'Кран для электродов', // Elektrodekran
'Coal injection':'Вдувание угля', // Kullinjeksjon
'Bigger blast furnace':'Большая домна', // Større masovn
'Ore supply':'Больше руды', // Malmtilførsel
'Ore crane':'Рудный кран', // Malmkran
'Bigger skip':'Большой скип', // Større skip
'Bigger torpedo car':'Большой чугуновоз', // Større torpedovogn
'Extra torpedo car':'Ещё один чугуновоз', // Ekstra torpedovogn
'Coke plant':'Коксовый цех', // Koksverk
'Hot stoves':'Воздухо\u00adнагреватели', // Cowpere
'Sinter plant':'Аглофабрика', // Sinterverk
'Better metallurgy':'Лучшая металлургия', // Bedre metallurgi
'Faster treatment':'Быстрая обработка', // Raskere behandling
'New ladle crane':'Новый кран для ковшей', // Ny øsekran
'More moulds':'Больше изложниц', // Flere kokiller
'Bigger moulds':'Большие изложницы', // Større kokiller
'Faster solidi\u00adfication':'Быстрое затвер\u00adдевание', // Raskere størkning
'Faster mould crane':'Быстрый кран изложниц', // Raskere kokillekran
'Runner-brick store':'Склад сифонного кирпича', // Kanalsteinlager
'Hot-top compound':'Утепляющая смесь', // Varmholdsmasse
'More strands':'Больше ручьёв', // Flere strenger
'Casting speed':'Скорость разливки', // Støpefart
'Cutting torch':'Газовый резак', // Skjærebrenner
'Ladle turret (sequence)':'Стенд для ковшей (серия)', // Øsetårn (sekvens)
'Sales contract':'Договор на сбыт', // Salgsavtale
'Helper speed':'Скорость помощников', // Hjelperfart
'Helper capacity':'Груз помощников', // Hjelperkapasitet
'Night shift':'Ночная смена', // Nattskift
'Cleaning contract':'Договор на уборку', // Renholdsavtale
'Shift supervisor':'Начальник смены', // Skiftleder
'Furnace capacity':'Ёмкость печи', // Ovnskapasitet
'Walking-beam furnace':'Печь с шаг. балками', // Bjelkeovn
'Magnet crane':'Магнитный кран', // Magnetkran
'Hot charging':'Горячий посад', // Varminnsetting
'Rolling speed':'Скорость прокатки', // Valsefart
'Slit rolling':'Слиттинг-прокатка', // Splittvalsing
'Roller table to cut & bend':'Рольганг к резке и гибке', // Rullebane til klipp og bøy
'Quench capacity':'Мощность закалки', // Bråkjølingskapasitet
'Finishing-block speed':'Скорость чистового блока', // Finverksfart
'Cooling fans':'Вентиляторы охлаждения', // Kjølevifter
'Coil conveyor':'Конвейер для бунтов', // Kveiletransport
'Welding speed':'Скорость сварки', // Sveisefart
'Bending speed':'Скорость гибки', // Bøyefart
'Rail contract':'Договор с ж/д', // Togavtale
'Shipping contract':'Договор с портом', // Kaiavtale
'Tundish heating':'Подогрев промковша', // Fordelervarme
'Slag detection':'Контроль шлака', // Slaggvakt
'EM stirring':'ЭМ-переме\u00adшивание', // EM-omrøring
'High-speed strand':'Скоростной ручей', // Hurtigstreng
'Inspection arch':'Арка контроля', // Inspeksjonsbue
'Product passport':'Паспорт продукта', // Produktpass
'Endless line':'Бесконечная линия', // Endeløs linje
'Line speed':'Скорость линии', // Linjefart
'Loop buffer':'Петлевой накопитель', // Sløyfebuffer
'Robot cell':'Роботизиро\u00adванная ячейка', // Robotcelle
'Robot speed':'Скорость роботов', // Robotfart
'Slag to cement':'Шлак в цемент', // Slagg til sement
'District heating':'Тепло для города', // Fjernvarme
'CO₂ capture':'Улавливание CO₂', // CO₂-fangst
'Digital twin':'Цифровой двойник', // Digital tvilling
'Electrolysers':'Электро\u00adлизёры', // Elektrolysører
'H₂ storage':'Хранилище H₂', // H₂-lager
'Bigger shaft furnace':'Большая шахтная печь', // Større sjaktovn
'Pellet supply':'Больше окатышей', // Pellettilførsel
'DRI conveyor':'Конвейер ПВЖ', // DRI-bånd
'More power (MW)':'Больше мощности (МВт)', // Mer effekt (MW)
'Bigger torpedo cars':'Большие чугуновозы', // Større torpedovogner
'More cells':'Больше ячеек', // Flere celler
'Rectifier':'Выпрямитель', // Likeretter
'Anode robot':'Анодный робот', // Anoderobot
'O₂ compressor':'Компрессор O₂', // O₂-kompressor
'Bigger transfer ladle':'Большой передаточ\u00adный ковш', // Større overføringsøse
'Extra transfer car':'Ещё одна тележка', // Ekstra overføringsvogn
'Induction power':'Мощность индукции', // Induksjonseffekt
'Plasma power (MW)':'Мощность плазмы (МВт)', // Plasmaeffekt (MW)
'More plasma torches':'Больше плазмотронов', // Flere plasmabrennere
'Ore fines supply':'Больше рудной мелочи', // Malmstøvtilførsel
'Steam condenser':'Конденсатор пара', // Dampkondensator
'More tanks':'Больше ванн', // Flere elektrolysekar
'Current density':'Плотность тока', // Strømtetthet
'Harvest robot':'Робот-сборщик', // Høsterobot
'Belt speed':'Скорость ленты', // Båndfart
'Induction tundish':'Индукцион\u00adный промковш', // Induksjonsfordeler
'Extra down-coiler':'Ещё одна моталка', // Ekstra haspel
'Thinner gauge':'Тоньше полоса', // Tynnere bånd
'Pod speed':'Скорость капсул', // Kapselfart
'Tube vacuum':'Вакуум в трубе', // Rørvakuum
'Launch cadence':'Частота запусков', // Oppskytningstakt
'Solar arrays':'Солнечные панели', // Solcellefelt
'Regolith excavators':'Экскаваторы реголита', // Regolittgravere
'More reactors':'Больше реакторов', // Flere reaktorer
'Cargo landers':'Грузовые модули', // Lastelandere
'Cutting lasers':'Режущие лазеры', // Skjærelasere
'Magnetic separators':'Магнитные сепараторы', // Magnetseparatorer
'Induction melters':'Индукцион\u00adные плавильни', // Induksjonssmelter
'Return tugs':'Обратные буксиры', // Returslepere
'Wall injectors':'Стеновые инжекторы', // Vegginjektorer
'Pellet plant':'Цех окатышей', // Pelletverk
'More boxes':'Больше мульд', // Flere kasser
'Bigger furnace':'Большая печь', // Større ovn
'Stronger burners':'Мощные горелки', // Sterkere brennere
'Faster refining':'Быстрая доводка', // Raskere raffinering
'Stronger O₂ lance':'Мощная фурма O₂', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Большая бадья для лома', // Større skrapkurv
'More power':'Больше мощности', // Mer effekt
'More power (MVA)':'Больше мощности (МВА)', // Mer effekt (MVA)
'Bigger belt':'Большая лента', // Større bånd
'Car speed':'Скорость тележек', // Vognfart
'Car capacity':'Груз тележек', // Vognkapasitet
'Faster conveyor':'Быстрый конвейер', // Raskere bånd
'Bigger plate wagons':'Большие вагонетки', // Større platevogner
'Extra plate wagon':'Ещё одна вагонетка', // Ekstra platevogn
'Ore helper':'Помощник по руде', // Malmhjelper
'Scrap helper':'Помощник по лому', // Skraphjelper
'Crane operator':'Крановщик', // Kranfører
'Furnace helper':'Помощник у печи', // Ovnshjelper
'Control-room operator':'Оператор пультовой', // Kontrollromsoperatør
'Ingot helper':'Помощник по слиткам', // Blokkhjelper
'Teeming operator':'Разливщик', // Blokkoperatør
'Billet helper':'Помощник по заготовкам', // Emnehjelper
'Caster operator':'Оператор МНЛЗ', // Strengoperatør
'Rolling-mill helper':'Помощник в прокатке', // Valseverkshjelper
'Mill operator':'Оператор стана', // Valseoperatør
'Quench helper':'Помощник на закалке', // Bråkjølingshjelper
'Quench operator':'Оператор закалки', // Bråkjølingsoperatør
'Wire-rod helper':'Помощник по катанке', // Valstrådhjelper
'Wire-rod operator':'Оператор катанки', // Valstrådoperatør
'Mesh helper':'Помощник по сетке', // Netthjelper
'Welding operator':'Оператор сварки', // Sveiseoperatør
'Bending helper':'Помощник на гибке', // Bøyehjelper
'Bending operator':'Оператор гибки', // Bøyeoperatør
'DRI operator':'Оператор ПВЖ', // DRI-operatør
'Cell operator':'Оператор ячеек', // Celleoperatør
'Plasma operator':'Оператор плазмы', // Plasmaoperatør
'Tank operator':'Оператор ванн', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'СЫРЬЁ · ЧУГУН', // FORSYNING · RÅJERN
'IRONMAKING':'ДОМЕННЫЙ ЦЕХ', // RÅJERNSVERK
'SCRAP YARD':'СКЛАД ЛОМА', // SKRAPPLASS
'SUPPLY · FURNACE':'СЫРЬЁ · ПЕЧЬ', // FORSYNING · OVN
'MELT SHOP':'СТАЛЬЦЕХ', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'ПЕЧЬ-КОВШ', // ØSEOVN
'INGOT CASTING':'РАЗЛИВКА В СЛИТКИ', // BLOKKSTØPING
'CONTINUOUS CASTER':'МНЛЗ', // STRANGGJUTING
'SALE':'ПРОДАЖА', // SALG
'REHEATING':'НАГРЕВ', // GJENNOMVARMING
'ROLLING MILL':'ПРОКАТНЫЙ СТАН', // VALSEVERK
'QUENCH LINE':'ЗАКАЛКА', // BRÅKJØLING
'WIRE ROD':'КАТАНКА', // VALSTRÅD
'MESH WELDING':'СВАРКА СЕТКИ', // NETTVERK
'SALE 2':'ПРОДАЖА 2', // SALG 2
'CUT & BEND':'РЕЗКА И ГИБКА', // KLIPP OG BØY
'SHIPPING':'ОТГРУЗКА', // UTLASTING
'RESERVE PLOT':'РЕЗЕРВ', // RESERVETOMT
'CONTROL ROOM':'ПУЛЬТОВАЯ', // KONTROLLROM
'ENDLESS LINE':'БЕСКОНЕЧНАЯ ЛИНИЯ', // ENDELØS LINJE
'CASTING TECH':'ТЕХНИКА РАЗЛИВКИ', // STØPETEKNIKK
'BY-PRODUCTS':'ПОБОЧНЫЕ ПРОДУКТЫ', // BIPRODUKTER
'ROBOT CELLS':'РОБОТЫ', // ROBOTCELLER
'HYDROGEN DRI':'ВОДОРОДНОЕ ПВЖ', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'ЭЛЕКТРОПЛАВИЛЬНАЯ ПЕЧЬ', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ЭЛЕКТРОЛИЗ РАСПЛАВА', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'ПЛАЗМЕННЫЙ РЕАКТОР', // PLASMAREAKTOR
'ELECTROWINNING':'ХОЛОДНЫЙ ЭЛЕКТРОЛИЗ', // KALD ELEKTROLYSE
'STRIP CASTING':'ЛИТЬЁ ПОЛОСЫ', // BÅNDSTØPING
'SPACEPORT':'КОСМОПОРТ', // ROMHAVN
'LUNAR OPS':'РАБОТА НА ЛУНЕ', // MÅNEDRIFT
'ASTEROID OPS':'РАБОТА НА АСТЕРОИДЕ', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'ТЕРМИНАЛ МАГЛЕВ', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Печь ждёт лом с крана',
'Production':'Завод', // tab§Produksjon
'2× income':'Доход ×2', // tab§2× inntekt
'Stats':'Статистика', // tab§Statistikk
'Settings':'Настройки', // tab§Innstillinger
'Pads':'Плитки', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Несёшь {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Устрани узкое место: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Копи: {0}. Осталось {1}', // Spar til {0}: {1} igjen
'Thanks for watching!':'Спасибо за просмотр!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>Доход ×2 на 10 минут</b> включён.<br>Оставшееся время видно в меню.',
'Doubled!':'Удвоено!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'Ты получаешь ещё <b>+{0}</b>.<br>Всего {1}, пока тебя не было.',
'Welcome back':'С возвращением', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Пока тебя не было, завод заработал <b>{0}</b>.<br>Посмотришь короткое видео, чтобы удвоить?',
'▶ Double it':'▶ Удвоить', // ▶ Doble
'+{0} · doubled!':'+{0} · удвоено!', // +{0} · doblet!
'The mill is complete':'Завод построен', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 лет стали – от бессемера до холодного электролиза',
'Skip':'Пропустить', // Hopp over
'Heats':'Плавки', // Charger
'Steel cast':'Разлито стали', // Stål støpt
'Products sold':'Продано изделий', // Varer solgt
'CO₂ per tonne of steel':'CO₂ на тонну стали', // CO₂ per tonn stål
'Mill no. {0}':'Завод № {0}', // Verk nr. {0}
'Your steel mill':'Твой завод', // Ditt stålverk
'Keep running':'Играть дальше', // Fortsett
'The ending':'Финал', // Avslutningen
'{0} h {1} min':'{0} ч {1} мин', // {0} t {1} min
'{0} min':'{0} мин',
'CO₂: {0} t per tonne of steel':'CO₂: {0} т на тонну стали', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Все построенные тобой печи ещё стоят – от бессемеровского конвертера 1880 года до индукционной печи 2050 года.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Начни новый завод и получи <b>+{0} опыта</b>: весь доход станет ×{1}.',
'Earn {0} in total to start a new mill.':'Заработай всего {0}, чтобы начать новый завод.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'ПЕЧЬ-МИКСЕР', // HOLDEOVN
'INDUCTION FURNACE':'ИНДУКЦИОННАЯ ПЕЧЬ', // INDUKSJONSOVN
'Molten oxide electrolysis':'Электролиз расплава', // Smelteelektrolyse
'Hydrogen plasma':'Водородная плазма', // Hydrogenplasma
'Low-temperature electrowinning':'Холодный электролиз', // Kald elektrolyse
'Hydrogen plasma reactor':'Реактор водородной плазмы', // Hydrogenplasma-reaktor
'Holding furnace':'Печь-миксер', // Holdeovn / fase§Holdeovn
'Induction furnace':'Индукционная печь', // Induksjonsovn
'Cell hall':'Электролизный цех', // Cellehall / fase§Cellehall
'Plasma reactor':'Плазменный реактор', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Ванный цех', // Karhall / fase§Karhall
'≈6 s':'≈6 с',
'HOLDING':'МИКСЕР', // kart§HOLDEOVN
'INDUCTION':'ИНДУКЦИЯ', // kart§INDUKSJON
'Induction':'Индукция', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Длинный цех с электролизными ячейками: постоянный ток разделяет железную руду на жидкую сталь и кислород.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Индукционная печь в стальцехе принимает сталь из электролизного цеха и выпускает её в ковши. Кислородный конвертер уходит на консервацию.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Рудную мелочь вдувают в дугу водородной плазмы: получаются жидкая сталь и водяной пар. Запусти электролизёры снова, чтобы был водород.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Железо оседает пластинами в тёплых ваннах. Роботы собирают пластины, и их плавят в индукционной печи.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Печь-миксер перестраивают в мощную индукционную печь, которая плавит железные пластины из ванного цеха.',
'Iron plates':'Железные пластины', // Jernplater
'Oxygen':'Кислород', // Oksygen
'cells':'ячеек', // celler
'% running':'% в работе', // % i drift
'O₂ price ×{0}':'Цена O₂ ×{0}', // O₂-pris ×{0}
'torches':'плазмотронов', // brennere
'+{0} % ore fines':'+{0}% рудной мелочи', // +{0} % malmstøv
'% water back':'% воды обратно', // % vann tilbake
'tanks':'ванн', // kar
'+{0} % plates':'+{0}% пластин', // +{0} % plater
'Resting – steel is made from ore':'Отдых – сталь делают из руды', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Отдых – известь и уголь не нужны', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'{0} т/мин H₂ в плазменный реактор', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Источник: {0} · {1} т/мин', // Fylles fra {0} · {1} t/min
'cell hall':'электролизный цех', // cellehallen
'plasma reactor':'плазменный реактор', // plasmareaktoren
'tank house':'ванный цех', // karhallen
'Waiting for plates':'Ждём пластины', // Venter på plater
'The plate stack is full':'Штабель пластин полон', // Platestabelen er full
'{0} t/min plates · {1} tanks':'Пластины: {0} т/мин · ванн: {1}', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Узкое место: передаточные тележки', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Ждём стальцех', // Venter på stålverket
'Bottleneck: ore fines':'Узкое место: рудная мелочь', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Узкое место: водород', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'Сталь: {0} т/мин · ячеек: {1}', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'Сталь: {0} т/мин · {1} МВт', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'{0} т стали со старой линии разливают в слитки',
'{0} is laid down – demolish it or leave it':'{0}: на консервации – снеси или оставь', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'Водород идёт в плазменный реактор – пар конденсируется, и вода возвращается в электролизёры',
'Cells':'Ячейки', // Celler
'{0} of {1} · {2} kA':'{0} из {1} · {2} кА', // {0} av {1} · {2} kA
'Anode change':'Замена анодов', // Anodebytte
'{0} % running':'{0}% в работе', // {0} % i drift
'{0} t/min sold':'{0} т/мин продано', // {0} t/min solgt
'{0} MW · {1} torches':'{0} МВт · плазмотронов: {1}', // {0} MW · {1} brennere
'Ore fines':'Рудная мелочь', // Malmstøv
'Water back':'Возврат воды', // Vann tilbake
'Tanks':'Ванны', // Kar
'Harvest':'Сбор', // Høsting
'{0} t/min':'{0} т/мин',
'On the cathodes':'На катодах', // På katodene
'Cars':'Тележки', // Vogner
'{0} kA per cell':'{0} кА на ячейку', // {0} kA per celle
'{0} t in the launder':'{0} т в жёлобе', // {0} t i renna
'{0} % of the time running':'{0}% времени в работе', // {0} % av tiden i drift
'{0} t/min O₂':'{0} т/мин O₂',
'{0} t/min in':'{0} т/мин на входе', // {0} t/min inn
'{0} % water back':'{0}% воды обратно', // {0} % vann tilbake
'{0} t/min H₂':'{0} т/мин H₂',
'{0} t':'{0} т',
'Plate bin {0}/{1} t':'Бункер пластин {0}/{1} т', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Узкое место: вода для электролиза', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Узкое место: вагонетки для пластин', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Готово – ждём печь-миксер', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Готово – запусти электролизёры', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Готово – ждём индукционную печь', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Узкое место: робот-сборщик', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Узкое место: электролизные ванны', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0}: снесено – нет свободного места в резерве', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Ты управляешь электролизным цехом с пульта (+10% тока)',
'You run the plasma reactor from the desk (+10 % power)':'Ты управляешь плазменным реактором с пульта (+10% мощности)',
'You run the tank house from the desk (+10 % current)':'Ты управляешь ванным цехом с пульта (+10% тока)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Плазменному реактору нужен водород: запусти снова электролизёры в старом цехе ПВЖ.',
'Steel from ore and electricity':'Сталь из руды и электричества', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'Электролизный цех разделяет железную руду постоянным током: жидкая сталь собирается на дне ячеек, а кислород поднимается у анодов и идёт на продажу.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Передаточные тележки везут сталь в индукционную печь-миксер стальцеха, а та выпускает её в ковши. Покупай больше ячеек и тока.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'Кислородный конвертер, плавильная печь и цех ПВЖ на консервации. Коснись, чтобы закрыть.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Рудную мелочь вдувают в дугу водородной плазмы. Восстановление и плавка идут в одном агрегате – выходят жидкая сталь и водяной пар.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Электролизёры в старом цехе ПВЖ делают водород. Конденсатор превращает пар снова в воду и отправляет её назад – весь круговорот на виду.',
'The cell hall is laid down. Tap to close.':'Электролизный цех на консервации. Коснись, чтобы закрыть.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Железную руду растворяют в щёлочи примерно при 110 °C, и ток осаждает чистое железо пластинами на катодах. Роботы собирают пластины.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Вагонетки везут пластины в стальцех, где печь-миксер стала мощной индукционной печью и плавит их. Теперь узкое место – печь.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Плазменный реактор и цех ПВЖ на консервации. Коснись, чтобы закрыть.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Доход <b>{0}</b> · Жидкая сталь <b>{1} т/мин</b>',
'STEEL?':'СТАЛЬ?', // STÅL?
'FILLING':'НАЛИВ', // FYLLES
'PLATES?':'ПЛАСТИНЫ?', // PLATER?
'Hydrogen DRI':'Водородное ПВЖ', // Hydrogen-DRI
'DRI CONVEYOR EAF':'ДУГОВАЯ ПЕЧЬ НА ПВЖ', // DRI-BÅNDOVN
'DRI EAF':'ПЕЧЬ ПВЖ', // kart§DRI-BÅNDOVN
'Electric smelting':'Электроплавка', // Elektrisk smelteovn
'Electric smelting furnace':'Электроплавильная печь', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Цех водородного ПВЖ', // Hydrogen-DRI-anlegg
'Smelting furnace':'Плавильная печь', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'Электролиз даёт водород, который восстанавливает железорудные окатыши до ПВЖ. Горячее ПВЖ идёт в печь с конвейером.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'Плавит ПВЖ в зелёный жидкий чугун. Запусти снова кислородный конвертер, чтобы переделать его в сталь.',
'Bigger rock cavern':'Большая пещера в скале', // Større fjellhall
'DRI share':'Доля ПВЖ', // DRI-andel
'Pellet type':'Тип окатышей', // Pellettype
'BF grade':'Доменные', // sw§Masovn
'DR grade':'Для ПВЖ', // sw§DR-grad
'Blast-furnace pellets':'Доменные окатыши', // Masovnspellets
'DR-grade pellets':'Окатыши для ПВЖ', // DR-pellets
'Blast-furnace pellets (cheaper)':'Доменные окатыши (дешевле)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Пещера в скале: ×{0} к запасу', // Fjellhall: ×{0} lager
't H₂':'т H₂',
't/min':'т/мин',
'+{0}% pellets':'+{0}% окатышей', // +{0} % pellets
'Bottleneck: electrolysis':'Узкое место: электролиз', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Узкое место: хранилище H₂', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Узкое место: шахтная печь', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Узкое место: подача окатышей', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Узкое место: конвейер ПВЖ', // Flaskehals: DRI-bånd
'DRI bin full':'Бункер ПВЖ полон', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} т/мин ПВЖ · {1}% шихты', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} т/мин ПВЖ',
'Waiting for the LD converter':'Ждём кислородный конвертер', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Узкое место: мощность печи (МВт)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'Ждём ПВЖ', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'Зелёный жидкий чугун из электроплавильной печи едет в конвертер на чугуновозе',
'The scrap on the conveyor goes back to the scrap yard':'Лом с конвейера возвращается на склад лома',
'Rebuild':'Восстановить', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Цель: <span>{0}</span> – встань на плитку', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Электроплавильной печи нужен конвертер: чугуновозы везут зелёный жидкий чугун в кислородный конвертер.',
'Hydrogen replaces coal':'Водород вместо угля', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Электролизёры делают водород. В шахтной печи он восстанавливает железорудные окатыши до губчатого железа (ПВЖ) – из трубы идёт водяной пар, а не CO₂.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Горячее ПВЖ едет по галерее на конвейер загрузки и смешивается с ломом. Чем больше ПВЖ, тем чище сталь и меньше CO₂ (выше зелёная цена), но нужно больше энергии и извести. Доля задаётся переключателем.',
'The plant is run from the desk in the DRI plant. Tap to close.':'Цехом управляют с пульта в цехе ПВЖ. Коснись, чтобы закрыть.',
'Electric smelting furnace + LD converter':'Электроплавильная печь + кислородный конвертер', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Электроплавильная печь плавит ПВЖ в зелёный жидкий чугун шестью электродами в ряд. Шлак непрерывно вытекает с одного конца и продаётся цементному заводу.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'Кислородный конвертер снова работает: чугуновозы привозят жидкий чугун, и он продувает его в сталь с небольшой добавкой лома – совсем как раньше. Теперь годятся и окатыши подешевле.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Печь с конвейером на консервации, на резервной площадке. Коснись, чтобы закрыть.',
'the shaft furnace':'шахтная печь', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Ты управляешь шахтной печью с пульта (+10% ПВЖ)',
'Pellet yard':'Склад окатышей', // Pelletlager
'Hydrogen':'Водород',
'Shaft furnace':'Шахтная печь', // Sjaktovn
'Pellets':'Окатыши',
'DRI (sponge iron)':'ПВЖ (губчатое железо)', // DRI (jernsvamp)
'Electrolysis':'Электролиз', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} МВт · {1} т H₂/мин',
'{0}/{1} t · flow {2} t/min':'{0}/{1} т · расход {2} т/мин', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} т · приход {2} т/мин', // {0}/{1} t · {2} t/min inn
'Grade':'Сорт', // Kvalitet
'DRI bin':'Бункер ПВЖ', // DRI-lager
'{0}% (set {1}%)':'{0}% (задано {1}%)', // {0} % (satt {1} %)
'CO₂':'=',
'{0} t/t steel':'{0} т/т стали', // {0} t/t stål
'Power':'Мощность', // Effekt
'{0} MW · {1} t/min hot metal':'{0} МВт · {1} т/мин чугуна', // {0} MW · {1} t/min råjern
'Torpedo cars':'Чугуновозы', // Torpedovogner
'{0} × {1} t':'{0} × {1} т',
'store full':'склад полон', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} т H₂ · расход {2} т/мин', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} из {1} т/мин ПВЖ', // {0} av {1} t/min DRI
'DRI share {0}%':'Доля ПВЖ {0}%', // DRI-andel {0} %
'{0} t in the furnace':'{0} т в печи', // {0} t i ovnen
'Endless rebar':'Бесконечная арматура', // Endeløs armering
'Rebar cage':'Арматурный каркас', // Armeringskurv
'endless rebar':'бесконечная арматура', // endeløs armering
'rebar cages':'арматурные каркасы', // armeringskurver
'Rebar cages':'Арматурные каркасы', // Armeringskurver
'Straight bars':'Прямые стержни', // Rette stenger
'Robot cells':'Роботизированные ячейки', // Robotceller
'By-products':'Побочные продукты', // Biprodukter
'Cu {0} → {1} %':'Cu {0} → {1}%',
'Steadier superheat':'Ровнее перегрев', // Jevnere overheting
'Fewer defects':'Меньше брака', // Færre feilemner
'Finds and grinds defects':'Находит и зачищает дефекты', // Finner og sliper feil
'Green price +{0} %':'Зелёная цена +{0}%', // Grønn pris +{0} %
'Cast straight to rebar':'Разливка сразу в арматуру', // Støp rett til armering
'Bends and welds cages':'Гнёт и сваривает каркасы', // Bøyer og sveiser kurver
'Slag price ×{0}':'Цена шлака ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'Тепло печи приносит доход', // Varme fra ovnen blir inntekt
't CO₂/t':'т CO₂/т',
'Ready for the endless line':'Готово для бесконечной линии', // Klar for endeløs linje
'The line comes with the UHP furnace':'Линия появится со сверхмощной печью', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Ждём ручей', // Venter på strengen
'Roll change – the loop takes the strand':'Смена валков – петля принимает полосу', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Ручей быстрее клетей – {0}% в обрезь', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Промковш перегрет – разливка медленнее', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Слишком холодно – стаканы зарастают', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Перегрев {0} °C · брак {1}%', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'=',
'New order from a construction site – deliver within {0} min for a bonus':'Новый заказ со стройки – успей за {0} мин и получи бонус',
'Order delivered! Bonus +{0}':'Заказ доставлен! Бонус +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'Срок заказа вышел – штрафа нет', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'Нижний ручей теперь идёт прямо в бесконечную линию – без резки, холодильника и нагревательной печи.',
'Endless rebar → robot cells':'Бесконечная арматура → роботы', // Endeløs armering → robotceller
'Site order #{0}':'Заказ со стройки № {0}', // Byggeplassordre #{0}
'Bonus {0}':'Бонус {0}',
'Delivered! +{0}':'Доставлено! +{0}', // Levert! +{0}
'Expired – no penalty':'Срок вышел – штрафа нет', // Gikk ut – ingen straff
'{0}/{1} t':'{0}/{1} т',
'CO₂ per tonne':'CO₂ на тонну', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} т CO₂/т стали', // {0} t CO₂/t stål
'Green price':'Зелёная цена', // Grønn pris
'Billet defects':'Брак заготовок', // Emnefeil
'Superheat':'Перегрев', // Overheting
'Copper in the scrap':'Медь в ломе', // Kobber i skrapet
'Orders delivered':'Заказы выполнены', // Ordre levert
'{0} ground':'{0} зачищено', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Ручей {0} · клети {1} т/мин · петля {2}%', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'{0}% в заготовки', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Промковш {0} °C · окно 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'{0}% брака', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} т/т · зелёная цена ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu {0}% · цена ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'{0} с побочных продуктов', // {0} i biprodukter
'Income ×{0}':'Доход ×{0}', // Inntekt ×{0}
'{0} queued':'{0} в очереди', // {0} i kø
'Ironworks':'Доменный цех', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0}: снесено · +{1} т лома на склад',
'{0} is restarted':'{0}: снова в работе', // {0} startes igjen
'Demolish':'Снести', // Riv
'Restart':'Запустить', // Start igjen
'+{0} t scrap':'+{0} т лома', // +{0} t skrap
'Needed now':'Нужно сейчас', // Trengs nå
'Locked':'Закрыто', // Låst
'Locked – a later furnace needs it':'Закрыто – понадобится одной из следующих печей', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0}: на консервации в резерве – снеси или оставь',
'{0} pig iron sold · +{1}':'{0} чугуна продано · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Иди в пультовую и возьми печь на себя (+10% мощности)',
'the furnace':'печь', // ovnen
'the caster':'МНЛЗ', // strengen
'The automation takes over again':'Автоматика снова за пультом', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Ты управляешь печью с пульта (+10% мощности, выпуск сразу)',
'You run the caster from the desk (+15 % casting speed)':'Ты управляешь МНЛЗ с пульта (+15% к скорости разливки)',
'From now on the plant runs from control rooms':'Теперь заводом управляют из пультовых', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Краны, конвейеры и тележки перевозят лом, шлак, заготовки и готовую продукцию. Больше никто ничего не носит.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Твои помощники становятся операторами за пультами. Ты ходишь между пультами и берёшь на себя печь, МНЛЗ или кран: просто коснись пульта. Улучшения по-прежнему покупаются на плитках.',
'The old plant is still standing, mothballed. Tap to close.':'Старый завод ещё стоит на консервации. Коснись, чтобы закрыть.',
'MOTHBALLED':'КОНСЕРВАЦИЯ', // LAGT NED
'FURNACE':'ПЕЧЬ', // OVN
'LADLE CRANE':'КРАН КОВШЕЙ', // ØSEKRAN
'CASTER':'МНЛЗ', // STRENG
'CRANE PULPIT':'ПУЛЬТ КРАНА', // KRANPULT
'DESK':'ПУЛЬТ', // PULT
'LOCKED':'ЗАКРЫТО', // LÅST
'Operators {0} of {1}':'Операторы {0} из {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{1}: {0} {0|тележка|тележки|тележек}', // {0} vogner ved {1}
'load {0} pcs':'груз {0} шт.', // last {0} stk
'upkeep {0}':'содержание {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Закрыто · пока не нужно ни одной печи', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} {0|оператор|оператора|операторов}', // {0} operatører
'You are in control':'Управляешь ты', // Du styrer
'Automatic':'Автоматика', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'На консервации: {0} · содержание {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'ЖЁЛОБ', // SJAKT
'charging crane':'загрузочный кран', // chargeringskran
'Bottleneck: charging conveyor':'Узкое место: конвейер загрузки', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Узкое место: загрузочный кран', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Узкое место: подача лома', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'Загрузочный кран укладывает лом вдоль всего участка загрузки – носить лом больше не нужно.',
'{0} t/min into the furnace':'{0} т/мин в печь', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Лом на входе в печь: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Газы у печи: около {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Газы на отводе: около {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Последний замер: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'Ждём первый замер', // Venter på første måling
'{0} readings':'{0} {0|замер|замера|замеров}', // {0} målinger
'Slag {0}/{1}':'Шлак {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Подъём {0} т', // Løft {0} t
'Crane':'Кран', // Kran
'Conveyor':'Конвейер', // Bånd
'Preheating':'Подогрев', // Forvarming
'{0} t/min · lift {1} t':'{0} т/мин · подъём {1} т', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} т/мин · макс. {1} т/мин', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'Кран не успевает заполнять линию – купи «Кран для лома» или «Большой магнит».',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'Линия полна, но конвейер идёт слишком медленно – купи «Быстрый конвейер загрузки».',
'The scrap yard is empty – buy Scrap supply.':'Склад лома пуст – купи «Больше лома».', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Защитная труба надета', // Skjermrør på
'Shroud parked':'Защитная труба убрана', // Skjermrør parkert
'Steel level {0} %':'Уровень стали {0}%', // Stålnivå {0} %
'{0} billets on the cooling bed':'На холодильнике: {0} {0|заготовка|заготовки|заготовок}', // {0} emner på kjølesenga
'{0} of {1} strands in use':'Ручьёв в работе: {0} из {1}', // {0} av {1} strenger i bruk
'ELECTRIC':'ЭЛЕКТРО', // EL-OVN
'BLAST FURNACE':'ДОМНА', // MASOVN
'CLOSED':'ЗАКРЫТ', // NEDLAGT
'PLOT':'УЧАСТОК', // TOMT
'SCRAP PILE 2':'КУЧА ЛОМА 2', // SKRAPHAUG 2
'BESSEMER':'БЕССЕМЕР', // kart§BESSEMER
'OPEN HEARTH':'МАРТЕН', // SM-OVN / kart§SM
'LD CONVERTER':'КОНВЕРТЕР', // LD-KONVERTER
'ARC FURNACE':'ДУГОВАЯ ПЕЧЬ', // LYSBUEOVN
'UHP ARC FURNACE':'СВЕРХМОЩНАЯ ПЕЧЬ', // UHP-LYSBUEOVN
'CONVEYOR EAF':'КОНВЕЙЕР-ПЕЧЬ', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'ЭЛЕКТРОДОМНА', // EL-RÅJERNSOVN
'Pig iron':'Чугун в чушках', // Masseljern
'Ingot':'Слиток', // Støpeblokk
'Billet':'Заготовка', // Emne
'Rebar':'Арматура', // Armeringsstål / Armering
'Quenched rebar':'Закалённая арматура', // Bråkjølt armering
'Wire rod':'Катанка', // Valstråd
'Rebar mesh':'Арматурная сетка', // Armeringsnett
'Bent rebar':'Гнутая арматура', // Bøyd armering
'Slag (aggregate)':'Шлак (щебень)', // Slagg (pukk)
'scrap':'лом', // skrap
'ore':'руда', // malm
'pig iron':'чугун в чушках', // masseljern
'slag':'шлак', // slagg
'electrodes':'электроды', // elektroder
'moulds':'изложницы', // kokiller
'hot moulds':'горячие изложницы', // varme kokiller
'runner bricks':'сифонный кирпич', // kanalstein
'hot-top compound':'утепляющая смесь', // varmholdsmasse
'ingots':'слитки', // støpeblokker
'billets':'заготовки', // emner
'rebar':'арматура', // armeringsstål / armering
'wire rod':'катанка', // valstråd
'rebar mesh':'арматурная сетка', // armeringsnett
'bent rebar':'гнутая арматура', // bøyd armering
'bars':'стержни', // stenger
'Bessemer converter':'Бессемеровский конвертер', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Мартеновская печь', // Siemens-Martin-ovn
'LD (BOF) converter':'Кислородный конвертер', // LD-konverter
'Electric arc furnace':'Дуговая печь', // Lysbueovn
'UHP electric arc furnace':'Сверхмощная дуговая печь', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Дуговая печь с конвейером', // Båndchargert ovn
's blow':'с продувки', // s blåsing
'MW gas':'МВт газа', // MW gass
'≈20 min':'≈20 мин',
'≈8 h':'≈8 ч', // ≈8 t
'≈40 min':'≈40 мин',
'≈2 h':'≈2 ч', // ≈2 t
'<60 min':'<60 мин',
'lime/dolomite':'известь/доломит', // kalk/dolo
'oxygen':'кислород', // oksygen
'coal':'уголь', // kull
'coke':'кокс', // koks
'hot stoves':'воздухонагреватели', // cowpere
'Coke blast furnace':'Коксовая домна', // Koksmasovn
'Electric iron smelter':'Электродоменная печь', // Elektrisk råjernsovn
'Open hearth':'Мартен', // SM-ovn
'Ladle furnace':'Печь-ковш', // Øseovn
'Caster':'МНЛЗ', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Машина непрерывного литья', // Stranggjuting
'Rolling mill':'Прокатный стан', // Valseverk
'Electric smelter':'Электродомна', // El-råjernsovn
'Railway':'Железная дорога', // Jernbane
'Conversion':'Перестройка', // Omlegging
'Conversion: arc furnace':'Перестройка: дуговая печь', // Omlegging: lysbueovn
'UHP furnace':'Сверхмощная печь', // UHP-ovn
'Quench line':'Закалка', // Bråkjøling
'Mesh welding':'Сварка сетки', // Nettverk
'Conveyor charging':'С конвейером', // Båndchargering
'Cut & bend':'Резка и гибка', // Klipp og bøy
'Quay':'Причал', // Kai
'Blast furnace & Bessemer':'Домна и бессемер', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Жидкий чугун и лом загружают мульдами – плавки больше, но нужна известь.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Легирование и контроль температуры в ковше дают лучшее качество и цену выше.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Чистый кислород вдувают сверху через фурму. В основном жидкий чугун, немного лома.',
'Same price, but 97% yield instead of about 85%.':'Цена та же, но выход годного 97% вместо примерно 85%.',
'Reheating furnace and rolling line: billets become rebar.':'Нагревательная печь и прокатная линия: заготовки становятся арматурой.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Три электрода Сёдерберга и закрытый колошник. Кокс нужен только для восстановления – энергию даёт электричество.',
'The train pays more per tonne than the truck.':'Поезд платит за тонну больше, чем грузовик.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'Доменный цех закрывается. Сталь делают из лома в дуговой печи.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Водоохлаждаемые панели, мощный трансформатор, кислородные фурмы и вдувание угля.',
'Quenching gives B500 rebar without expensive alloys.':'Закалка даёт арматуру B500 без дорогих сплавов.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Чистовой блок, виткоукладчик и охлаждающий конвейер. Со своим грузовиком.',
'Wire rod is welded into rebar mesh.':'Катанку сваривают в арматурную сетку.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Непрерывная загрузка через туннель подогрева, работа с плоской ванной.',
'Rebar cut and bent to order for each building project.':'Арматуру режут и гнут на заказ для каждой стройки.',
'Ships pay the best price, for export.':'Корабли дают лучшую цену – на экспорт.', // Skip gir best pris for eksport.
'More charging boxes':'Больше мульд', // Flere chargeringskasser
'Faster charging conveyor':'Быстрый конвейер загрузки', // Raskere chargeringsbånd
'Wall-mounted injectors':'Стеновые инжекторы', // Veggmonterte injektorer
'Door lance manipulator':'Манипулятор для фурмы', // Dørlansemanipulator
'Bigger charging belt':'Большая лента загрузки', // Større chargeringsbånd
'Ready for the next heat':'Готово к следующей плавке', // Klar for neste charge
'The ladle crane is on its way':'Кран с ковшом уже едет', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Готово – полная загрузка ждёт печь', // Klar – full charge til ovnen
'The torpedo car is on its way':'Чугуновоз уже едет', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Полная мощность – здесь всё улучшено до конца', // Full kapasitet – alt her er maks oppgradert
'maglev':'маглев',
'Zoom in to see and buy upgrades':'Приблизь, чтобы видеть и покупать улучшения', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'МОЙКА', // VASK
'The cleaning crew is on its way: {0}':'Бригада уборки в пути: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Чистый завод: +3% дохода на 10 мин', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'На заводе чисто', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'Завод работает на <b>{0}%</b> от возможностей печи',
'Held back by <b class="bad">{0}</b>':'Тормозит: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Завод тормозит: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Купи: <b>{0}</b> ({1}) – и узкого места здесь не будет.',
'Go there':'Идти туда', // Gå dit
'Everything runs, but {0} is waiting':'Всё работает, но в ожидании: {0}', // Alt går, men {0} venter
'Everything flows':'Всё идёт гладко', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Копи на следующую стройку: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Улучши печь, чтобы делать больше стали.', // Oppgrader ovnen for å lage mer stål.
'holding back':'тормозит', // bremser
'running fine':'всё хорошо', // går fint
'Buy {0}':'Купить: {0}', // Kjøp {0}
'YOU':'ТЫ', // DEG
'The numbers are tonnes per minute out of each station.':'Цифры – тонны в минуту с каждого участка.',
'Product or money':'Продукт или деньги', // Produkt eller penger
'Simple':'Просто', // Enkel
'Tiles':'Карточки', // Fliser
'Works':'Завод', // Verket
'Line':'Линия', // Linje
'Flow width':'Поток', // Flytbredde
'Load':'Загрузка', // Belastning
'Got it':'Понятно', // Skjønner
'You carry {0} of {1}':'Ты несёшь {0} из {1}', // Du bærer {0} av {1}
'{0} t in all':'всего {0} т', // {0} t til sammen
'Hide':'Скрыть', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Точки показывают, как дела на участках: зелёная – всё хорошо, жёлтая – чего-то ждёт, красная – тормозит весь завод. Карточка сверху подскажет, что делать.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Одна карточка на участок, в том порядке, в каком идёт сталь. Полоска показывает, насколько он загружен.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Цеха стоят там же, где на заводе. Цвет показывает их состояние, линии – путь стали, а точка – это ты.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Чем толще линия, тем больше поток. Сверху можно переключить продукт и деньги.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'Река – это сталь, идущая по линии: чем шире, тем её больше. Где река сужается, там узкое место.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Полная полоска – участок работает изо всех сил. Почти пустая – он ждёт чего-то от предыдущих.',
'The cleaning crew washes {0} halls':'Бригада уборки моет {0} {0|цех|цеха|цехов}', // Vaskelaget vasker {0} haller
'Boss':'Начальник', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Начальники обходят завод с планшетом в руках. Сами они не работают, зато за всем следят.',
'Not enough money ({0})':'Не хватает денег ({0})', // For lite penger ({0})
'Cleans every {0} min':'Уборка каждые {0} мин', // Vask hvert {0}. min
'The new plant starts at level {0}':'Новый цех начинает с уровня {0}', // Det nye anlegget starter på nivå {0}
'pcs':'шт.', // stk
'+{0}% speed':'+{0}% скорости', // +{0} % fart
'+{0}% capacity':'+{0}% груза', // +{0} % kapasitet
'+{0}% scrap':'+{0}% лома', // +{0} % skrap
'Fetches by itself':'Приносит сам', // Henter selv
'boxes':'мульд', // kasser
'+{0}% box':'+{0}% к совку', // +{0} % kasse
'+{0}% bucket':'+{0}% к бадье', // +{0} % kurv
'−{0}% time':'−{0}% времени', // −{0} % tid
'Taps the furnace for you':'Делает выпуск за тебя', // Tapper ovnen for deg
'ladles':'ковшей', // øser
'Empties by itself':'Вывозит сам', // Tømmer selv
'Refills by itself':'Пополняет сам', // Fyller selv
'Build the plant':'Построй цех', // Bygg anlegget
'+{0}% O₂':'+{0}% O₂', // +{0} % O₂
'−{0}% kWh/t':'−{0}% кВт·ч/т', // −{0} % kWh/t
'Faster set-up':'Быстрее подготовка', // Raskere oppsett
'Less crop loss':'Меньше обрези', // Mindre kapp
'+{0}% yield':'+{0}% выхода', // +{0} % utbytte
'Sequence casting':'Разливка серией', // Sekvensstøping
'Moves by itself':'Перевозит сам', // Flytter selv
'Roller table':'Рольганг', // Rullebane
'+{0}% price':'+{0}% к цене', // +{0} % pris
'+{0}% all buyers':'+{0}% у всех покупателей', // +{0} % alle kjøpere
'+{0}% rolling speed':'+{0}% скорости прокатки', // +{0} % valsefart
'+{0}% power':'+{0}% мощности', // +{0} % effekt
'+{0}% hot metal':'+{0}% жидкого чугуна', // +{0} % råjern
'+{0}% ore':'+{0}% руды', // +{0} % malm
'cars':'тележек', // vogner
'{0} → {1}% iron':'{0} → {1}% железа', // {0} → {1} % jern
'Hot metal':'Жидкий чугун', // Råjern
'Casting':'Разливка', // Støping / Støper
'Mill program':'Программа стана', // Valseprogram
'Auto':'Авто',
'Ingots':'Слитки', // Blokk / Støpeblokker
'Both':'Оба', // Begge
'Melt shop':'Стальцех', // Stålverk
'Sale':'Продажа', // Salg
'ONWARD':'ДАЛЬШЕ', // VIDERE
'Build: {0}':'Строй: {0}', // Bygg: {0}
'New Mill':'Новый завод', // Nytt verk
'Helpers {0} of {1}':'Помощники {0} из {1}', // Hjelpere {0} av {1}
'MAX':'МАКС', // MAKS
'Level {0}/{1}':'Уровень {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Фаза {0} · новый участок', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} опыта', // +{0} ekspertise
'Earn {0} in total':'Заработай всего {0}', // Tjen {0} totalt
'TAP':'ВЫПУСК', // TRYKK / TAPP
'NEXT':'ДАЛЕЕ', // NESTE
'READY':'ГОТОВО', // KLAR
'The charging area is full':'Место загрузки заполнено', // Chargeringen er full
'Nowhere to deliver':'Некуда отдать', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Шлаковая чаша полна – печь стоит!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – ГОТОВО!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Плавка готова! Встань на ВЫПУСК', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'Плавка {0}: {1} т стали', // Charge {0}: {1} t stål
'Quality ×{0}':'Качество ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Сталь застыла в каналах: −{0}%', // Ben i kanalene: −{0} %
'{0} ingots':'{0} {0|слиток|слитка|слитков}', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Рудный кран теперь сам подаёт руду.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Кран для лома теперь сам подаёт лом.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0} – куплено!', // {0} – kjøpt!
'New furnace: {0}!':'Новая печь: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Без внешней энергии – тепло даёт окисление',
'tap-to-tap {0} in real life':'от выпуска до выпуска {0} в реальности', // tap-til-tap {0}
'needs {0}':'нужно: {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'Шихта: {0}–{1}% жидкого чугуна, остальное лом',
'New iron furnace: {0}!':'Новая печь для чугуна: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'{0} – построено!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'Перестройка: доменный цех закрывается – теперь только лом и электрическая дуга',
'{0} pig iron are ready for sale at the ore train':'Чугун в чушках ждёт продажи у рудного поезда: {0}',
'The ore helpers get new jobs · +{0} refunded':'Помощники по руде получают новую работу · +{0} возвращено', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Новый завод! Доход ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Новая игра началась', // Nytt spill startet
'No empty ladle under the tap':'Под выпуском нет пустого ковша', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Под выпуском нужен пустой ковш', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Уровень завода {0}! Бонус +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'Кран снова работает сам', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Ты управляешь {0:ins} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Пока тебя не было: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Новый завод! Теперь ты начинаешь прямо с руды: домна, чугуновозы и бессемеровский конвертер.',
'Starting bonus from your previous mill: +{0}':'Стартовый бонус с прошлого завода: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Фаза 1: домна и бессемеровский конвертер', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Коснись чего угодно, чтобы узнать, что это', // Trykk på hva som helst for en forklaring
'All rights reserved':'Все права защищены', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Коснись и держи палец на чём угодно, чтобы узнать, что это', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Коснись, чтобы идти · проведи, чтобы осмотреться', // Trykk for å gå · sveip for å se deg rundt
'presents':'представляет', // presenterer
'Drag anywhere to walk':'Веди пальцем где угодно, чтобы идти', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Узкое место: лом для печи', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Совок полон (немного лома для охлаждения)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Загрузка заполнена', // Chargering full
'Bottleneck: ladle ({0})':'Узкое место: ковш ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Узкое место: ковш', // Flaskehals: øse
'ingot casting':'разливка в слитки', // blokkstøping
'caster':'МНЛЗ', // streng
'ladle furnace':'печь-ковш', // øseovn
'queue':'очередь', // kø
'crane':'кран', // kran
'Ready – step on TAP':'Готово – встань на ВЫПУСК', // Klar – gå på TAPP
'Bottleneck: {0}':'Узкое место: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Узкое место: не хватает {0:gen}', // Flaskehals: {0} mangler
'Waiting for electrodes':'Ждём электроды', // Venter på elektroder
'Hot metal goes to sale (switch)':'Жидкий чугун идёт на продажу (переключатель)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Ждём жидкий чугун', // Venter på råjern
'Bottleneck: the furnace':'Узкое место: печь', // Flaskehals: ovnen
'Waiting for scrap':'Ждём лом', // Venter på skrap
'Waiting for an empty ladle':'Ждём пустой ковш', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Узкое место: ждём ковш', // Flaskehals: venter på øse
'Charging':'Загрузка', // Chargerer
'Refining':'Доводка', // Raffinerer
'Tapping soon':'Скоро выпуск', // Tapper snart
'Tapping':'Выпуск', // v§Tapper
'Blowing':'Продувка', // Blåser
'Switch: hot metal to sale':'Переключатель: жидкий чугун на продажу', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Узкое место: руда для печи', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Узкое место: чугуновозы', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Узкое место: мощность печи (МВА)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Узкое место: домна', // Flaskehals: masovnen
'Waiting for ore':'Ждём руду', // Venter på malm
'Surplus is cast into pig iron':'Излишек разливают в чушки', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Ждём чугуновоз', // Venter på torpedovogn
'{0} t/min hot metal':'{0} т/мин жидкого чугуна', // {0} t/min råjern
'Missing {0}':'Не хватает {0:gen}', // Mangler {0}
'Supply OK':'Сырья хватает', // Nok forsyning
'Missing {0} plant':'Не построено: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Узкое место: кран ковшей', // Flaskehals: øsekranen
'Treating':'Обработка', // Behandler
'Bottleneck: ladle furnace':'Узкое место: печь-ковш', // Flaskehals: øseovn
'Waiting for steel':'Ждём сталь', // Venter på stål
'No moulds!':'Нет изложниц!', // Mangler kokiller!
'Bottleneck: ingot casting':'Узкое место: разливка в слитки', // Flaskehals: blokkstøping
'Bottom pouring':'Сифонная разливка', // Stigstøper
'The switch is set to Caster':'Переключатель стоит на МНЛЗ', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Авто: сталь идёт на МНЛЗ', // Auto: stålet går til strengen
'Auto: takes the surplus':'Авто: принимает излишек', // Auto: tar overskuddet
'ladle car':'сталевоз', // øsevogn
'Ladle car on its way':'Сталевоз уже едет', // Øsevogna kommer
'Under the tap – filling':'Под выпуском – наливается', // Under tappen – fylles
'Under the tap – ready':'Под выпуском – готов', // Under tappen – klar
'Under the tap':'Под выпуском', // Under tappen
'To the ladle furnace':'К печи-ковшу', // Kjører til øseovnen
'In the ladle furnace':'В печи-ковше', // I øseovnen
'To the ladle stand':'К стенду для ковшей', // Kjører til øsestolen
'Picking up an empty ladle':'Забирает пустой ковш', // Henter tom øse
'Empty ladle to the tap':'Везёт пустой ковш под выпуск', // Kjører tom øse til tappen
'{0} % busy':'{0}% занято', // {0} % i bruk
'on the ladle stand':'на стенде для ковшей', // på øsestolen
'on the ladle car':'на сталевозе', // på øsevogna
'Bottleneck: strands':'Узкое место: ручьи', // Flaskehals: strenger
'Casting · {0} strands':'Разливка · {0} {0|ручей|ручья|ручьёв}', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Разливка · {0} {0|ручей|ручья|ручьёв} · {1} м/мин', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'Ручьи: {0} из {1} · {2} м/мин', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Скорость разливки {0} м/мин ({1}% от макс.)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Ждём кран ковшей', // Venter på øsekranen
'The switch is set to Ingots':'Переключатель стоит на «Слитки»', // Bryteren står på Blokk
'Bottleneck':'Узкое место', // Flaskehals
'Mill program: Rebar':'Программа стана: арматура', // Valseprogram: Armering
'Mill program: Wire rod':'Программа стана: катанка', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Заготовки идут на продажу (меню)', // Emner går til salg (meny)
'Carry {0} here':'Неси сюда {0:acc}', // Bær {0} hit
'Waiting for {0}':'Ждём {0:acc}', // Venter på {0}
'the skip':'в скип', // skipet
'the ore train':'к рудному поезду', // malmtoget
'the charging area':'на загрузку', // chargeringen
'the electrode rack':'к стойке электродов', // elektrodestativet
'the bottom plate':'на поддон', // bunnplata
'the mould store':'на склад изложниц', // kokillelageret
'the slag yard':'на шлаковый двор', // slaggplassen
'the truck':'к грузовику', // lastebilen
'truck 2':'к грузовику 2', // lastebil 2
'the train':'к поезду', // toget
'the quay':'на причал', // kaia
'the reheating furnace':'в нагревательную печь', // gjennomvarmingsovnen
'the mesh welder':'к сварке сетки', // nettverket
'cut & bend':'на резку и гибку', // klipp og bøy
'Carry {0} to {1}':'Неси {0:acc} {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'В домне кончилась руда', // Masovnen mangler malm
'The furnace is out of scrap':'В печи кончился лом', // Ovnen mangler skrap
'The furnace is out of electrodes':'В печи кончились электроды', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Возьми {0:acc} на складе руды', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Возьми {0:acc} из кучи лома', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Возьми {0:acc} на складе изложниц', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Возьми {0:acc} у поддона', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Возьми {0:acc} из шлаковой чаши', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Возьми {0:acc} на складе', // Hent {0} fra lageret
'Fetch {0}':'Возьми {0:acc}', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Встань на <span>ВЫПУСК</span>, чтобы выпустить сталь', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'Продай слитки у <span>грузовика</span>', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Поставь изложницы на <span>поддон</span>',
'Carry hot moulds to the <span>mould store</span>':'Отнеси горячие изложницы на <span>склад изложниц</span>',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Положи руду в <span>скип</span> – он поднимет её в домну',
'Put the scrap in the <span>{0}</span>':'Загрузи лом в <span>{0:acc}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'совок', // skrapkassa
'charging boxes':'мульды', // chargeringskassene
'Pick up the <span>ingots</span>':'Забери <span>слитки</span>', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Сифонная разливка: сталь поднимается в изложницах!',
'The stripper crane lifts off the moulds':'Стрипперный кран снимает изложницы', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'Слитки затвердевают …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'Возьми руду на <span>складе руды</span>', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'Возьми лом из <span>кучи лома</span>', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'Сталь льётся в ковш!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Конвертер наклоняется: загружаем лом и <span>жидкий чугун</span>',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Конвертер продувает чугун воздухом … <span>{0} °C</span>',
'Taking a sample …':'Берём пробу …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Ждём <span>жидкий чугун</span> из домны ({0} т готово)',
'Refining … <span>{0} °C</span>':'Доводка … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Печь плавит … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Печь-миксер ждёт сталь из цеха',
'The induction furnace is waiting for iron plates':'Индукционная печь ждёт железные пластины',
'The holding furnace is filling … <span>{0} %</span>':'Печь-миксер наполняется … <span>{0}%</span>',
'Goal: <span>New Mill</span> is ready':'Цель: <span>Новый завод</span> доступен', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Цель: заработай {0} → <span>Новый завод</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Цель: <span>{0}</span> – встань на плитку, чтобы построить',
'Goal: earn {0} → <span>{1}</span>':'Цель: заработай {0} → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Плавка готова – встань на ВЫПУСК', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'Шлаковая чаша полна! Сначала: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Печь стоит!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'Шлаковая чаша полна – отнеси шлак на шлаковый двор',
'fixes the bottleneck':'устранит узкое место', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Новый участок построен – улучши его: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Купи: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'Забери {0} {1:at}', // Hent {0} ved {1}
'Next: {0} – {1}':'Дальше: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Всё построено! Зарабатывай сколько сможешь.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Фаза {0} · Ур. {1}', // Fase {0} · Nivå {1}
'charging':'загрузка', // chargerer
'blowing {0}%':'продувка {0}%', // blåser {0} %
'waiting for hot metal':'ждём жидкий чугун', // venter på råjern
'refining':'доводка', // raffinerer
'tapping soon':'скоро выпуск', // tapper snart
'tapping':'выпуск', // tapper
'hot metal {0} t':'чугун {0} т', // råjern {0} t
'Release {0}':'Отпустить {0:acc}', // Slipp {0}
'Drive {0}':'Взять {0:acc}', // Styr {0}
'scrap crane':'кран для лома', // skrapkran
'ore crane':'рудный кран', // malmkran
'ladle crane':'кран ковшей', // øsekran
'magnet crane':'магнитный кран', // magnetkran
'double load':'двойной груз', // dobbel last
'faster':'быстрее', // raskere
'Sound':'Звук', // Lyd
'Machines & footsteps':'Машины и шаги', // Maskinlyd og skritt
'Vibration':'Вибрация', // Vibrasjon
'On':'Вкл.', // På
'Off':'Выкл.', // Av
'Automatic transport: onward or sale':'Автоперевозка: дальше или на продажу', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Помощники везут', // Hjelpere leverer til
'Best price':'Лучшая цена', // Beste pris
'Truck':'Грузовик', // Lastebil
'Train':'Поезд', // Tog
'Prices per tonne (truck)':'Цены за тонну (грузовик)', // Priser per tonn (lastebil)
'Statistics':'Статистика', // Statistikk
'Reset the game':'Сбросить игру', // Nullstill spillet
'Reset':'Сбросить', // Nullstill
'Delete everything?':'Удалить всё?', // Slette alt?
'Yes, delete':'Да, удалить', // Ja, slett
'Cancel':'Отмена', // Avbryt
'Menu':'Меню', // Meny
'Zoom out':'Отдалить', // Zoom ut
'Zoom in':'Приблизить', // Zoom inn
'Hot metal → melt shop':'Жидкий чугун → стальцех', // Råjern → stålverket
'Billets → reheating':'Заготовки → нагрев', // Emner → gjennomvarming
'Rebar → cut & bend':'Арматура → резка и гибка', // Armering → klipp og bøy
'Quench → cut & bend':'Закалка → резка и гибка', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Катанка → сварка сетки', // Valstråd → nettverk
'Onward':'Дальше', // Videre
'special steel':'спецсталь', // spesialstål
'locked':'закрыто', // låst
'Delivering to the {0} now · ×{1} the truck price':'Сейчас доставка: {0} · ×{1} к цене грузовика',
'truck':'грузовик', // lastebil
'train':'поезд', // tog
'quay':'причал', // kai
'Play time':'Время в игре', // Spilletid
'Furnace':'Печь', // Ovn
'{0} t made':'{0} т сделано', // {0} t laget
'Heats tapped':'Выпущено плавок', // Charger tappet
'Scrap melted':'Переплавлено лома', // Skrap smeltet
'Billets':'Заготовки', // Emner
'Ingot yield':'Выход слитков', // Utbytte blokk
'Sold':'Продано', // Solgt / Selges
'Income':'Доход', // Inntekt
'Earned in total':'Всего заработано', // Tjent totalt
'Expertise':'Опыт', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Этому заводу нужно больше дохода. Заработай всего <b>{0}</b>, чтобы получить первое очко опыта.',
'Start a New Mill?':'Начать новый завод?', // Start nytt verk?
'Start New Mill':'Начать новый завод', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Ты строишь новый завод с нуля. Ты получаешь <b>+{0} опыта</b> – весь доход навсегда становится <b>×{1}</b>.<br>Деньги, участки и улучшения сбрасываются.',
'How to play':'Как играть', // Slik spiller du
'Show':'Показать', // Vis
'Start':'Старт',
'Share anonymous play stats':'Делиться анонимной статистикой игры', // Del anonym spillstatistikk
'Feedback':'Отзыв', // Tilbakemelding
'Send':'Отправить',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Тебе достаётся маленький чугуноплавильный завод: коксовая домна и бессемеровский конвертер.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Носи руду и лом, вставай на плитки, чтобы покупать улучшения и нанимать помощников.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Развивай завод сквозь два с лишним века истории стали – от 1880 года до самой Луны и астероидов.',
'MAP':'КАРТА', // KART
'Map':'Карта', // Kart
'Map of the line':'Карта линии', // Kart over linja
'Map of the production line':'Карта производственной линии', // Kart over produksjonslinja
'Map view':'Вид карты', // Kartvisning
'Product flow':'Поток продукта', // Produktflyt
'Money flow':'Поток денег', // Pengeflyt
'Close the map':'Закрыть карту', // Lukk kartet
'Close':'Закрыть', // Lukk
'The line from scrap to sale':'Линия от лома до продажи', // Linja fra skrap til salg
'Fit the map':'Показать всю карту', // Tilpass kartet
'Ore yard':'Склад руды', // Malmlager
'Iron furnace':'Печь для чугуна', // Råjernsovn
'Lime / dolo':'Известь / доломит', // Kalk / dolo
'Scrap yard':'Склад лома', // Skrapplass
'Ingot casting':'Разливка в слитки', // Blokkstøping
'Reheating':'Нагрев', // Gjennomvarming
'LD (BOF)':'КОНВЕРТЕР', // kart§LD
'EAF':'ДУГ. ПЕЧЬ', // kart§EAF
'UHP EAF':'МОЩН. ПЕЧЬ', // kart§UHP EAF
'BLAST FURN.':'ДОМНА', // kart§MASOVN
'EL. SMELTER':'ЭЛ. ДОМНА', // kart§EL-RÅJERN
'Ore':'Руда', // Malm
'Hot metal (liquid)':'Жидкий чугун', // Råjern (flytende)
'Scrap':'Лом', // Skrap
'Liquid steel':'Жидкая сталь', // Flytende stål
'Slag':'Шлак', // Slagg
'closed':'закрыт', // nedlagt
'next build':'следующая стройка', // neste bygg
'next · {0}':'далее · {0}', // neste · {0}
'{0} to run':'{0} расходы', // {0} drift
'out {0} t/min':'выход {0} т/мин', // ut {0} t/min
'bottleneck':'узкое место', // flaskehals
'truck · train · quay':'грузовик · поезд · причал', // bil · tog · kai
'truck · train':'грузовик · поезд', // bil · tog
'per min':'в мин',
'not built':'не построено', // ikke bygget
'BOTTLENECK':'УЗКОЕ МЕСТО', // FLASKEHALS
'WAITING':'ЖДЁТ', // VENTER
'measured · rolling average · per game minute':'измерено · скользящее среднее · за минуту игры', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Доход <b>{0}</b> · Плавка <b>{1} т/мин</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'узких мест нет', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Узкое место: {0} – не хватает мощности', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'Доменный цех закрыли при перестройке. Теперь сталь делают из лома.',
'{0} pig iron are left for sale.':'Осталось продать чугуна в чушках: {0}.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Следующая стройка: <b>{0}</b> · {1}. Строится на плитке участка.',
'Capacity':'Мощность', // Kapasitet
'{0} t/min of steel':'{0} т/мин стали', // {0} t/min stål
'Furnace wants':'Печи нужно', // Ovnen vil
'{0} t/min while melting':'{0} т/мин во время плавки', // {0} t/min når den smelter
'Avg. use':'Ср. расход', // Snitt bruk
'Running cost':'Затраты', // Drift
'{0} · paid once':'{0} · платишь один раз', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Во время плавки или продувки печи нужно больше, чем даёт цех, поэтому она работает медленнее. Среднее ниже, потому что у печи есть ещё загрузка и выпуск. Улучши цех хотя бы до {0} т/мин.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'Цех успевает за печью. Среднее ниже мощности, потому что у печи есть ещё загрузка и выпуск.',
'nothing yet':'пока ничего', // ingenting ennå
'Total':'Итого', // Sum
'{0} · {1} from {2}':'{0} · {1} из {2}', // {0} · {1} fra {2}
'missing':'нет', // mangler
'In':'Вход', // Inn
'Out':'Выход', // Ut
'Value in {0} → out {1}':'Стоимость на входе {0} → на выходе {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Загруженность', // Utnyttelse
'Helpers':'Помощники', // Hjelpere
'{0} of {1}':'{0} из {1}', // {0} av {1}
'Upgr.':'Улучш.', // Oppgr.
'can be bought':'можно купить', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'У каждого улучшения своя плитка на участке – порядок выбираешь ты. Закрыто = появится с новой печью или новым зданием.',
'BUCKET':'БАДЬЯ', // KURV
'BOXES':'МУЛЬДЫ', // KASSER
'SCRAP':'ЛОМ', // SKRAP
'BELT':'ЛЕНТА', // BÅND
'AUTO':'АВТО',
'ORE':'РУДА', // MALM
'TRAIN':'ПОЕЗД', // TOG
'QUAY':'ПРИЧАЛ', // KAI
'SLAG':'ШЛАК', // SLAGG
'PLATE':'ПОДДОН',
'BILLETS':'ЗАГОТОВКИ', // EMNER
'COILS':'БУНТЫ', // KVEILER
'BARS':'СТЕРЖНИ', // STENGER
'ELECTRODES':'ЭЛЕКТРОДЫ', // ELEKTRODER
'RUNNER BRICKS':'КИРПИЧ', // KANALSTEIN
'HOT-TOP':'СМЕСЬ', // HETTEPULVER
'Runner bricks ready':'Сифонный кирпич готов', // Kanalstein klar
'Laying runners …':'Выкладка каналов …', // Murer kanaler …
'MOULDS · {0} ready':'ИЗЛОЖНИЦЫ · готово {0}', // KOKILLER · {0} klare
'{0} cooling':'остывает: {0}', // {0} kjøles
'{0} hot':'горячих: {0}', // {0} varme
'HOT METAL':'ЖИДКИЙ ЧУГУН', // RÅJERN
'COKE IS BOUGHT IN':'КОКС ПОКУПНОЙ', // KOKS KJØPES INN
'COLD BLAST':'ХОЛОДНОЕ ДУТЬЁ', // KALDBLÅST
'SKIP':'СКИП',
'CRANE DRIVER':'КРАНОВЩИК', // KRANFØRER
'OPERATOR':'ОПЕРАТОР', // OPERATØR
'TAPPER':'СТАЛЕВАР',
'STOPPED':'СТОП', // STOPP
'TAPPING':'ВЫПУСК', // v§TAPPER
'BOILING':'КИПЕНИЕ', // KOKER
'SAMPLE':'ПРОБА', // PRØVE
'HEATING':'НАГРЕВ', // VARMER
'SUPPLY':'СЫРЬЁ', // FORSYNING
'CHARGING':'ЗАГРУЗКА', // CHARGERER
'BLOWING':'ПРОДУВКА', // BLÅSER
'MELTING':'ПЛАВКА', // SMELTER
'IRON?':'ЧУГУН?', // RÅJERN?
'LOADING':'ПОГРУЗКА', // LADER
'Iron & Bessemer':'Бессемер', // fase§Masovn og Bessemer
'LD converter':'Конвертер', // fase§LD-konverter
'El. smelter':'Электродомна', // fase§El-råjernsovn
'next: {0}':'далее: {0}', // neste: {0}
'{0} of {1} t/min':'{0} из {1} т/мин', // {0} av {1} t/min
'paid {0}':'оплачено {0}', // betalt {0}
'Now: {0}':'Сейчас: {0}', // Nå: {0}
'Filled {0}/{1} t':'Заполнено {0}/{1} т', // Fylt {0}/{1} t
'Price: truck ×{0}':'Цена: грузовик ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'забери {0}', // {0} å hente
'{0} of {1} electrodes':'{0} из {1} электродов', // {0} av {1} elektroder
'Moulds {0}/{1}':'Изложницы {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'готово {0} · остывает {1}', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Очередь {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Шлаковая чаша {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'на складе {0}', // {0} på lager
'{0} cars':'{0} {0|тележка|тележки|тележек}', // {0} vogner
'{0} car':'{0} {0|тележка|тележки|тележек}', // {0} vogn
'Needs {0}.':'Нужно: {0}.', // Trenger {0}.
'in the furnace {0} t':'в печи {0} т', // i ovnen {0} t
'scrap bucket':'бадья', // skrapkurv
'Charging conveyor':'Конвейер загрузки', // Chargeringsbånd
'waiting':'ждёт', // venter
'filling':'наполняется', // fylles
'waiting for the crane':'ждёт кран', // venter på kranen
'being lifted':'поднимают', // løftes
'in the ladle furnace':'в печи-ковше', // i øseovnen
'on the ladle turret':'на поворотном стенде', // på øsetårnet
'casting':'разливка', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Игровое поле Molten Mill. Веди пальцем или жми стрелки, чтобы идти. Встань на плитку, чтобы купить. Коснись предмета, чтобы узнать, что это.',
'CLEARED SITE':'ПУСТЫРЬ', // RYDDET TOMT
'Cleared site':'Расчищенный участок', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Здесь стоял старый цех. Его разобрали, а участок привели в порядок: газон, деревья и скамейки в эпоху завода, солнечные панели в будущем. Сейчас здесь ничего не работает.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Старые печи разобраны, их участки расчищены · +{0} т лома',
'Paid back for demolition · +{0}':'Возврат денег за снос · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Предложение контракта', // Kontrakttilbud
'Reward {0}':'Награда {0}', // Belønning {0}
'reputation':'репутация', // omdømme
'Decline':'Отказаться', // Avslå
'Accept':'Принять', // Godta
'Deliver {0} t of {1} within {2} min':'Доставь {0} т {1:gen} за {2} мин', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Срочно: {0} т {1:gen} за {2} мин', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'Отправь {0} т морем за {1} мин', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Отправлено морем', // Skipet ut
'Contract complete!':'Контракт выполнен!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 к репутации · теперь {0} (+{1}% к ценам продажи)', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Срок контракта вышел – штрафа нет', // Kontrakten gikk ut – ingen straff
'Reputation':'Репутация', // Omdømme
'sale prices':'к ценам продажи', // salgspris
'Contracts':'Контракты', // Kontrakter
'MOON BASE':'ЛУННАЯ БАЗА', // MÅNEBASE
'ASTEROID REFINERY':'ЗАВОД НА АСТЕРОИДЕ', // ASTEROIDERAFFINERI
'MAGLEV':'МАГЛЕВ',
'Strip casting':'Литьё полосы', // Båndstøping / fase§Båndstøping
'Maglev freight':'Грузовой маглев', // Maglev-frakt
'Moon base':'Лунная база', // Månebase
'Asteroid refinery':'Завод на астероиде', // Asteroideraffineri
'Strip caster':'Машина литья полосы', // Båndstøpeanlegg
'Endless rolling':'Бесконечная прокатка', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Линия бесконечной прокатки', // Endeløs valselinje
'Maglev':'Маглев',
'Maglev terminal':'Терминал маглев', // Maglev-terminal
'Spaceport':'Космопорт', // Romhavn
'Solar mirrors':'Солнечные зеркала', // Solspeil / fase§Solspeil
'Solar mirror array':'Поле солнечных зеркал', // Solspeilfelt
'Asteroids':'Астероиды', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Железные пластины плавят в индукционном промковше и льют между двумя охлаждаемыми стальными лентами в тонкую полосу – за считаные минуты сразу в рулон.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Клети в линии без остановки катают полосу до конечной толщины. Рулоны потоньше стоят дороже.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'Экспорт переходит на грузовые капсулы: они летят на магнитной подвеске в трубе с низким давлением. Всё продаётся по цене маглева.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Стартовая площадка для многоразовых челноков. Отсюда строят и снабжают лунную базу.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'На Луне реголит плавят и разделяют электричеством: железо собирается на катоде, кислород – на аноде. Из железа делают космическую сталь.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Железоникелевый астероид режут лазерами, металл отделяют магнитами и плавят индукцией – всё на солнечной энергии.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Огромное поле зеркал собирает солнечный свет на заводе: индукционные плавильни получают на 50% больше мощности. Завод построен полностью.',
'Steel coil':'Стальной рулон', // Stålkveil
'Space-grade steel':'Космическая сталь', // Romstål
'Asteroid nickel steel':'Астероидная никелевая сталь', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Ждём пластины из ванного цеха', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Узкое место: машина литья полосы', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Узкое место: индукционный промковш', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Узкое место: моталки', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} т/мин рулонов · {1} м/мин', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Узкое место: солнечная энергия', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Узкое место: экскаваторы реголита', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Узкое место: грузовые модули', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} т/мин космической стали · реакторов: {1}', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Узкое место: режущие лазеры', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Узкое место: магнитные сепараторы', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Узкое место: индукционные плавильни', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Узкое место: обратные буксиры', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} т/мин никелевой стали', // {0} t/min nikkelstål
'{0} flights/min':'{0} {0|рейс|рейса|рейсов|рейса}/мин', // {0} ferder/min
'Ready – waiting for the Moon base':'Готово – ждём лунную базу', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Цена маглева: грузовик ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'моталок', // haspler
'reactors':'реакторов', // reaktorer
'+{0}% freight':'+{0}% груза', // +{0} % frakt
'Plates {0}/{1} t':'Пластины {0}/{1} т', // Plater {0}/{1} t
'{0} rolling stands':'Прокатных клетей: {0}', // {0} valseverk
'{0} rolling stands – endless rolling is next':'Прокатных клетей: {0} – дальше бесконечная прокатка', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'грузовик · поезд · причал · маглев', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 лет стали – от бессемера до астероидов',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Все построенные тобой печи ещё стоят – от бессемеровского конвертера 1880 года до индукционной печи 2050 года. Теперь железо привозят с Луны и астероидов.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Железные пластины из ванного цеха плавят в индукционном промковше и льют между двумя водоохлаждаемыми стальными лентами в полосу толщиной всего несколько миллиметров – от жидкой стали до рулона за считаные минуты.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'Эта машина намного меньше обычной МНЛЗ и льёт гораздо быстрее. За рулоны платят больше, чем за арматуру. Линия забирает пластины раньше вагонеток, так что докупи электролизных ванн.',
'The new line stands in a new area below the works. Tap to close.':'Новая линия стоит на новой территории ниже завода. Коснись, чтобы закрыть.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Грузовые капсулы парят на магнитах в трубе с низким давлением – почти без сопротивления воздуха. Тысячи контейнеров в день, и никаких рельсов, которые изнашиваются.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Весь экспорт теперь идёт маглевом, и цена лучше, чем у корабля. Скорость капсул и вакуум в трубе добавят ещё.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Грузовик с продукцией теперь едет к терминалу. Коснись, чтобы закрыть.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'На Луне выкапывают и плавят реголит. Электричество разделяет расплавленную породу: железо и кремний собираются на катоде, кислород поднимается у анода.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Железо становится космической сталью для орбитальных строек, кислород – ракетным топливом. Грузовые модули доставляют сталь в космопорт.',
'The base is run from the lunar operations room. Tap to close.':'Базой управляют из лунной пультовой. Коснись, чтобы закрыть.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Астероид из железа и никеля режут лазерами. Магниты отделяют металл от породы, а индукционные плавильни делают из него никелевую сталь.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Всё работает на солнечной энергии. Обратные буксиры везут металл домой. Построй поле солнечных зеркал, чтобы завершить завод.',
'The refinery is run from the asteroid operations room. Tap to close.':'Заводом управляют из астероидной пультовой. Коснись, чтобы закрыть.',
'Battery saver':'Экономия заряда', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'30 кадров в секунду и чуть менее чёткая картинка. Батареи хватает дольше.',
// ---- menus and cards ----
'MARS':'МАРС',
'Travel':'Полететь',
'City ship':'Корабль-город',
'income':'доход',
'Production route':'Маршрут производства',
'Buy pads – what they mean':'Плитки – что они значат',
'Double income forever':'Двойной доход навсегда',
'Buy':'Купить',
'✓ Owned':'✓ Куплено',
'Restore purchases':'Восстановить покупки',
'Restore':'Вернуть',
'Privacy choices (ads)':'Выбор конфиденциальности (реклама)',
'Open':'Открыть',
'Your stats':'Твоя статистика',
'Language':'Язык',
'Zoom':'Масштаб',
'Backup & restore code':'Копия и код восстановления',
'Goal: fly to <b>Mars</b>':'Цель: лети на <b>Марс</b>',
'The ship is ready at the spaceport':'Корабль ждёт на космопорте',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Ты решаешь, куда идёт сталь. Меняй это здесь – для некоторых участков на заводе есть и зелёный переключатель.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Позже в игре ты сможешь выбирать, куда идёт сталь, – выбор появится здесь.',
'NEW':'НОВОЕ',
'You can choose the production route':'Можно выбрать маршрут производства',
'New choice: {0}':'Новый выбор: {0}',
'You decide where the steel goes.':'Ты решаешь, куда идёт сталь.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'Меняй это когда угодно в меню, вкладка <b>Завод</b>, – или встань на зелёный переключатель на заводе.',
'Change it any time in the menu under <b>Production</b>.':'Меняй это когда угодно в меню, вкладка <b>Завод</b>.',
'Show me':'Покажи',
'Later':'Позже',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Что движется: пунктирная рамка медленно ползёт вокруг каждой плитки, где ещё есть что купить. Пульсирует только жёлтое кольцо (можно купить), а надпись ДАЛЕЕ мягко мигает. Если движется только рамка, купить пока нельзя.',
// ---- Mars ----
'Better everything {0}':'Всё лучше {0}',
'Mars: {0}':'Марс: {0}',
'Mars: {0}!':'Марс: {0}!',
'Everything on Mars is 40 % faster':'Всё на Марсе работает на 40% быстрее',
'Goal reached: {0} people':'Цель достигнута: {0} {0|житель|жителя|жителей}',
'{0} people live on Mars! +{1} rare metal':'На Марсе уже {0} {0|житель|жителя|жителей}! +{1} редкого металла',
'The rover found: {0}':'Марсоход нашёл: {0}',
'The rover is back':'Марсоход вернулся',
'+{0} rare metal':'+{0} редкого металла',
'{0}× {1}':'{1} {0}×',
'Robots work while you are away. Get the Ore line and the Steel line':'Роботы работают, пока тебя нет. Построй линию руды и линию стали',
'<b>+{0}</b> steel on Mars':'<b>+{0}</b> стали на Марсе',
'<b>+{0}</b> steel':'<b>+{0}</b> стали',
'<b>+{0}</b> people':'<b>+{0}</b> {0|житель|жителя|жителей}',
'Back on Mars':'Снова на Марсе',
'Mars worked for {0} while you were away:':'Марс работал без тебя {0}:',
'While you were away:':'Пока тебя не было:',
'OK':'ОК',
'Welcome to Mars!':'Добро пожаловать на Марс!',
'Money is no use here. Build with what you find':'Деньги тут ни к чему. Строй из того, что найдёшь',
'+{0} steel':'+{0} стали',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Панели чистые! Всё на Марсе работает ×2 целых 90 секунд',
'Rover':'Марсоход',
'Call a ship':'Вызвать корабль',
'A ship from Earth: +{0} people and {1} rare metal':'Корабль с Земли: +{0} {0|житель|жителя|жителей} и {1} редкого металла',
'{0}: everything flows by itself now!':'{0}: теперь всё идёт само!',
'{0} level {1}: twice as much!':'{0}, уровень {1}: вдвое больше!',
'{0} built!':'{0}: построено!',
'The first people are on their way':'Первые жители уже в пути',
'Carry red ore to the furnace. It becomes steel':'Носи красную руду в печь. Она станет сталью',
'Carry ice to the plant. More water, more people':'Носи лёд на станцию. Больше воды – больше жителей',
'Carry food to the city':'Носи еду в город',
'Send the rover out to find new places':'Отправь марсоход искать новые места',
'Mars is about to change. Watch the ground':'Марс вот-вот изменится. Смотри на землю',
'Settlers arrive all the time now':'Теперь поселенцы прибывают постоянно',
'{0} sec':'{0} с',
'{0} hours':'{0} ч',
'The rover is out looking for something new':'Марсоход ищет что-то новое',
'The rover is out':'Марсоход в пути',
'back in {0}':'вернётся через {0}',
'Where should the rover go?':'Куда отправить марсоход?',
'Signal {0}':'Сигнал {0}',
'something new':'что-то новое',
'Collect rare metal':'Собрать редкий металл',
'It drives by itself, also when the game is closed.':'Он едет сам, даже когда игра закрыта.',
'Not now':'Не сейчас',
'The rover is on its way':'Марсоход выехал',
'Goal: build <b>{0}</b>':'Цель: построить · <b>{0}</b>',
'Carry the crates here':'Неси ящики сюда',
'{0} to go':'осталось {0}',
'Fetch crates at the ship':'Возьми ящики у корабля',
'Mars: <b>{0}</b>':'Марс: <b>{0}</b>',
'Goal: <b>{0} people</b>':'Цель: <b>{0} {0|житель|жителя|жителей}</b>',
'Tip the ore into the furnace':'Высыпь руду в печь',
'Bring the steel to the store':'Отнеси сталь на склад',
'Tip the ice into the water plant':'Высыпь лёд в водную станцию',
'Bring the food to the city':'Отнеси еду в город',
'Fill the backpack':'Наполни рюкзак',
'A meteorite! Fetch the rare metal':'Метеорит! Забери редкий металл',
'Sweep the dusty panels: 2× speed':'Смети пыль с панелей: скорость ×2',
'Send the rover out':'Отправь марсоход',
'New invention: {0}':'Новое изобретение: {0}',
'Fetch the steel':'Забери сталь',
'Fetch red ore at the mine':'Возьми красную руду в карьере',
'Fetch ice':'Возьми лёд',
'Fetch food for the city':'Возьми еду для города',
'Saving for {0}':'Копим: {0}',
'{0} steel':'{0} стали',
'Mars is changing by itself':'Марс меняется сам',
'Mars':'Марс',
'{0} people':'{0} {0|житель|жителя|жителей}',
'{0} steel/min':'{0} стали/мин',
'{0} rare metal':'{0} редкого металла',
'LANDING SITE':'МЕСТО ПОСАДКИ',
'{0} crates':'{0} {0|ящик|ящика|ящиков}',
'2× {0} s':'2× {0} с',
'TRAVEL':'ПОЛЁТ',
'EARTH':'ЗЕМЛЯ',
'Fly to Earth':'Лететь на Землю',
'Fly to Mars':'Лететь на Марс',
'{0}/min':'{0}/мин',
'Carry supply crates to the ring.':'Носи ящики с припасами к кольцу.',
'{0} of {1} crates':'Ящики: {0} из {1}',
'In the backpack: {0}':'В рюкзаке: {0}',
'{0} for ever':'{0} навсегда',
'Unknown signal':'Неизвестный сигнал',
'Something is hidden in the dust. Send the rover to find out.':'Что-то скрыто в пыли. Отправь марсоход на разведку.',
'The trip takes {0}':'Поездка займёт {0}',
'Everything flows by itself.':'Всё идёт само.',
'The last step: a line that carries everything by itself.':'Последний шаг: линия, которая сама всё возит.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Роботы, которые носят за тебя. Последний уровень – линия, которая сама всё возит.',
'Finished':'Готово',
'next: {0} steel':'дальше: {0} стали',
'Each level: {0}.':'Каждый уровень: {0}.',
'Every 10th level doubles it.':'Каждый 10-й уровень удваивает результат.',
'Stay on the pad to keep buying.':'Стой на плитке, чтобы покупать дальше.',
'Level {0} of {1}':'Уровень {0} из {1}',
'Level {0}':'Уровень {0}',
'Back in {0}':'Вернётся через {0}',
'Ready':'Готово',
'costs {0} rare metal':'цена: {0} редкого металла',
'A ship from Earth':'Корабль с Земли',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Привозит новых жителей и {0} редкого металла. Оплата деньгами с завода на Земле.',
'Ready again in {0}':'Снова доступно через {0}',
'next they need more homes':'дальше им нужно больше домов',
'next they need more water':'дальше им нужно больше воды',
'next they need more food':'дальше им нужно больше еды',
'digging {0}':'добыча {0}',
'drilling {0}':'бурение {0}',
'{0} water of {1}':'вода: {0} из {1}',
'Up to {0} food':'До {0} еды',
'{0} food':'{0} еды',
'room for {0}':'места на {0}',
'Power {0} %':'Энергия {0}%',
'too little':'мало',
'Up to {0} steel':'До {0} стали',
'{0} inventions':'{0} {0|изобретение|изобретения|изобретений}',
'next step in about {0}':'следующий шаг примерно через {0}',
'A meteorite has landed! Fetch the rare metal':'Упал метеорит! Забери редкий металл',
'The storm is over. Sweep the panels for 2× speed':'Буря кончилась. Смети пыль с панелей – скорость ×2',
'A dust storm is coming!':'Идёт пыльная буря!',
'A ship to Mars is ready at the spaceport!':'Корабль на Марс ждёт на космопорте!',
'stand here to fly':'встань сюда, чтобы лететь',
'{0} h {1}':'{0} ч {1}',
'GO':'ПУСК',
'Next: twice as much':'Дальше: вдвое больше',
'BUILD':'СТРОЙ',
'INVENTION':'ИДЕЯ',
'on its way':'в пути',
'ready':'готово',
'on its way back':'едет назад',
'people from Earth':'людей с Земли',
'STORE':'СКЛАД',
'ICE':'ЛЁД',
'FOOD':'ЕДА',
'Hi!':'Привет!',
// ---- menus and cards ----
'To Mars':'На Марс',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Постой на кольце, и корабль отвезёт тебя на Марс, где ты построишь собственный город. Завод здесь работает и без тебя.',
// ---- 2x income ----
'2× income while you play':'Доход ×2, пока ты играешь',
'{0} left':'осталось {0}',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Посмотри короткое видео: <b>+10 минут дохода ×2</b>. Смотри ещё, чтобы добавить время, – до 2 часов.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Время идёт, даже когда игра закрыта.</b> Удваивается то, что ты зарабатываешь во время игры, а не деньги, заработанные без тебя (для них есть отдельное видео, когда вернёшься).',
'▶ Watch video (+10 min)':'▶ Смотреть видео (+10 мин)',
'Full – 2 hours saved up.':'Полный запас – 2 часа.',
'No video available right now.':'Сейчас видео нет.',
'2× income: {0}':'Доход ×2: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'У тебя есть <b>{0}</b> дохода ×2.<br>Оставшееся время видно справа внизу. Оно идёт, даже когда игра закрыта. Удваивается то, что ты зарабатываешь во время игры, а не деньги, заработанные без тебя, – для них есть отдельное видео, когда вернёшься. Смотри ещё видео, чтобы добавить время (до 2 часов).',
'Double income – thank you!':'Двойной доход – спасибо!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Всё, что зарабатывает твой завод, считается вдвойне, навсегда – и больше никакой полноэкранной рекламы. Покупается один раз.',
'2× income has ended – tap ▶ 2× for more':'Доход ×2 закончился – коснись ▶ 2×, чтобы продлить',
'2× income has ended':'Доход ×2 закончился',
'Tip: 2× income':'Совет: доход ×2',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'Посмотри короткое видео и получи <b>доход ×2 на 10 минут</b>. Смотри ещё, чтобы добавить время, – до 2 часов.<br>Удваивается то, что ты зарабатываешь во время игры. Время идёт, даже когда игра закрыта.<br><br>Кнопка <b>▶ 2×</b> всегда справа внизу.',
'▶ Watch video':'▶ Смотреть видео',
'Tip: tap ▶ 2× for double income while you play':'Совет: коснись ▶ 2×, чтобы удвоить доход во время игры',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Поможешь сделать игру лучше?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Делись анонимной статистикой: сколько играешь, как далеко доходишь, и отчёты о сбоях. Без имени и рекламного ID. Это всегда можно изменить в настройках.',
'Yes, share':'Да, делиться',
'No thanks':'Нет, спасибо',
'Privacy policy':'Политика конфиденциальности',
'Players who share can see how they compare with other players.':'Игроки, которые делятся, могут сравнить себя с другими.',
'Send feedback':'Отправить отзыв',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Что понравилось? Что было трудно, медленно или сломано? (Пожалуйста, без личных данных.)',
'Thanks! Your feedback was sent.':'Спасибо! Отзыв отправлен.',
'You can read this again under Send feedback.':'Его можно снова прочитать в разделе «Отправить отзыв».',
'Replies from Studio.grane':'Ответы от Studio.grane',
'Reply from Studio.grane':'Ответ от Studio.grane',
'Write back':'Ответить',
'We may reply here in the game.':'Мы можем ответить прямо здесь, в игре.',
'Write a few words first.':'Сначала напиши пару слов.',
'Cloud save':'Облачное сохранение',
'Your restore code':'Твой код восстановления',
'Copy code':'Копировать код',
'Code copied.':'Код скопирован.',
'Write it down: ':'Запиши его: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Храни этот код в надёжном месте. На новом телефоне открой игру, зайди в «Настройки», «Копия и код восстановления» и введи его.',
'Moving from another phone?':'Переходишь с другого телефона?',
'Type the code from your other phone. This replaces the progress on this phone.':'Введи код с другого телефона. Он заменит прогресс на этом телефоне.',
'Tap Restore again to replace the progress on this phone.':'Нажми «Вернуть» ещё раз, чтобы заменить прогресс на этом телефоне.',
'Restoring…':'Восстанавливаем…',
'Restored! Starting again…':'Восстановлено! Перезапускаем…',
'The code has 12 letters and numbers.':'В коде 12 букв и цифр.',
'That is the code for this phone.':'Это код этого телефона.',
'No save found with that code.':'Сохранение с таким кодом не найдено.',
'Could not reach the server. Check your connection and try again.':'Нет связи с сервером. Проверь подключение и попробуй ещё раз.',
'Not online':'Нет сети',
'Back':'Назад',
'Players who share anonymous play stats also see how they compare with other players.':'Игроки, которые делятся анонимной статистикой, видят и сравнение с другими.',
'Share stats':'Делиться статистикой',
'Nothing to compare yet.':'Пока не с чем сравнивать.',
'Opening store…':'Открываем магазин…',
'Update':'Обновить',
'Game update ready':'Обновление готово',
'New version {0} in the App Store':'Новая версия {0} в App Store',
'New version {0} in the Google Play':'Новая версия {0} в Google Play',
'{0} · not enough players yet':'{0} · пока мало игроков',
'{0} · ahead of {1}% of players':'{0} · впереди {1}% игроков',
'TAP TO SKIP':'КОСНИСЬ, ЧТОБЫ ПРОПУСТИТЬ',
'Open your phone to play':'Раскрой телефон, чтобы играть',
'This screen is too small for {0}':'Этот экран слишком мал для {0}',
'Your ad choices cannot be changed right now. Try again later.':'Сейчас нельзя изменить выбор по рекламе. Попробуй позже.',
'The video was closed too early, so there is no reward.':'Видео закрыто слишком рано, поэтому награды нет.',
'No video is ready right now. Try again in a moment.':'Видео пока не готово. Попробуй через минуту.',
'Purchases restored':'Покупки восстановлены',
'This item is not available right now.':'Этот товар сейчас недоступен.',
'Your purchase is safe. It is added when you are back online.':'Твоя покупка в безопасности. Она появится, когда ты снова будешь в сети.',
'No purchases to restore on this account.':'На этом аккаунте нет покупок для восстановления.',
'Could not reach the store. Try again in a moment.':'Нет связи с магазином. Попробуй через минуту.',
'Could not load it. Check the connection and try again.':'Не удалось загрузить. Проверь подключение и попробуй ещё раз.',
// ---- menus and cards ----
'Time played':'Время в игре',
'Era reached':'Достигнутая эпоха',
'Heats cast':'Разлито плавок',
'Money earned in total':'Всего заработано денег',
'IDLE · STEEL TYCOON':'IDLE · СТАЛЬНОЙ МАГНАТ',
'What\'s new':'Что нового',
// ---- menu: production route ----
'Steel shop':'Стальцех',
'The hot metal goes to the furnace and becomes steel.':'Жидкий чугун идёт в печь и становится сталью.',
'The hot metal is cast into pig iron and sold.':'Жидкий чугун разливают в чушки и продают.',
'The caster takes all the steel it can; the rest is cast into ingots.':'МНЛЗ берёт всю сталь, какую может; остальное разливают в слитки.',
'All steel is cast into ingots. The caster stands still.':'Всю сталь разливают в слитки. МНЛЗ стоит.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Вся сталь идёт на МНЛЗ. Разливка в слитки стоит.',
'The mill rolls rebar only.':'Стан катает только арматуру.',
'The mill rolls rebar and wire rod in turns.':'Стан катает арматуру и катанку по очереди.',
'The mill rolls wire rod only.':'Стан катает только катанку.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Меньше ПВЖ: нужно меньше энергии и извести, но сталь грязнее и CO₂ больше.',
'A mix in the middle.':'Золотая середина.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Больше ПВЖ: сталь чище и CO₂ меньше, но нужно больше энергии и извести.',
'DR pellets':'Окатыши для ПВЖ',
'Clean pellets: less slag and power.':'Чистые окатыши: меньше шлака и расхода энергии.',
'Blast furnace':'Доменные',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Дешёвые окатыши: больше окатышей по контракту, но больше шлака и расхода энергии.',
'Goes on to the next station, which makes it worth more.':'Идёт на следующий участок и становится дороже.',
'Sold as it is, right here.':'Продаётся как есть, прямо здесь.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Пока не хватает денег',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Серая пунктирная рамка и белая цена. Остановиться всё равно можно: твои деньги пойдут в оплату и сохранятся (зелёная заливка).',
'You can buy it':'Можно купить',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Жёлтая рамка, жёлтая цена и пульсирующее жёлтое кольцо. Встань на плитку и постой, чтобы купить.',
'Partly paid':'Оплачено частично',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Зелёная заливка растёт, пока ты платишь. Цена показывает остаток. Если уйдёшь, оплата сохранится – вернись и доплати.',
'Bottleneck – buy this first':'Узкое место – купи это первым',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Красная плитка, красная рамка и ! в углу (табличка с названием тоже красная): это улучшение исправит то, что сейчас тормозит завод.',
'Bought – next level ready':'Куплено – следующий уровень доступен',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'ДАЛЕЕ мягко мигает, когда уровень куплен и денег хватает на следующий. Сойди и встань снова – или коснись плитки, – чтобы купить. Один уровень за раз, так что случайно ничего не купишь.',
'Hire a helper':'Нанять помощника',
'Filled figures are helpers you have, dashed ones are free places.':'Закрашенные фигурки – твои помощники, пунктирные – свободные места.',
'Build something new':'Построить новое',
'Blue tile with a +: builds a new station or plant.':'Синяя плитка с +: строит новый участок или цех.',
'New mill':'Новый завод',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Золотая плитка со звездой. ГОТОВО – можно начать заново с бонусом, — ещё нельзя.',
'Restart a mothballed plant':'Запустить цех с консервации',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'ЗАКРЫТО и замок: сначала он понадобится одной из следующих печей. Когда значок зелёный, цех можно запустить.',
'Tears down an old plant that is no longer used.':'Сносит старый цех, который больше не нужен.',
'Maxed':'Максимум',
'A small tile with a check mark: nothing more to buy there.':'Маленькая плитка с галочкой: здесь больше нечего покупать.',
'Zoomed far out':'Сильно отдалено',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Близкие плитки показаны как одна с +2, +3 … Приблизь, чтобы увидеть все.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Теперь ещё на 8 языках (Beta).',
 'You can change the language in Settings.':'Язык можно сменить в разделе «Настройки».',
 'Bug fixes.':'Исправления ошибок.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Жилой купол',
'The first dome: air, beds and a kitchen for four people.':'Первый купол: воздух, кровати и кухня на четверых.',
'Solar field':'Поле панелей',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Энергия для всего. Марс получает меньше половины солнечного света Земли.',
'Steel furnace':'Печь для стали',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Марс красный, потому что он ржавый. Печь забирает из ржавчины кислород и оставляет сталь.',
'Water plant':'Водная станция',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Топит и очищает лёд из-под песка. Вода – это питьё и воздух.',
'Greenhouse':'Теплица',
'Grows food under glass, with warm lamps and water from the plant.':'Растит еду под стеклом, с тёплыми лампами и водой со станции.',
'Rover garage':'Гараж марсохода',
'A rover that drives out alone and finds new places.':'Марсоход, который ездит один и находит новые места.',
'Laboratory':'Лаборатория',
'Turns rare metal into inventions that last for ever.':'Превращает редкий металл в изобретения, которые работают навсегда.',
'Air factory':'Завод воздуха',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Делает газы, которые удерживают тепло. Марс начинает оттаивать.',
'Mars spaceport':'Космопорт Марса',
'Big ships from Earth bring settlers all the time.':'Большие корабли с Земли постоянно привозят поселенцев.',
'Sky mirrors':'Небесные зеркала',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Огромные зеркала на орбите, которые шлют на Марс больше солнца.',
'Magnetic shield':'Магнитный щит',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'У Марса нет своего магнитного поля. Щит не даёт Солнцу сдуть новый воздух.',
'Backpack':'Рюкзак',
'+4 to carry':'+4 к грузу',
'Boots':'Ботинки',
'+7 % speed':'+7% скорости',
'Excavators':'Экскаваторы',
'more ore':'больше руды',
'more steel':'больше стали',
'Solar panels':'Солнечные панели',
'more power':'больше энергии',
'Ice drills':'Ледовые буры',
'more ice':'больше льда',
'more water':'больше воды',
'Homes':'Дома',
'room for more people':'места для новых жителей',
'more food':'больше еды',
'Mars changes faster':'Марс меняется быстрее',
'+25 % on the change of Mars':'+25% к изменению Марса',
'Ore line':'Линия руды',
'drives ore to the furnace':'возит руду к печи',
'Steel line':'Линия стали',
'drives steel to the store':'возит сталь на склад',
'Ice line':'Линия льда',
'drives ice to the water plant':'возит лёд на водную станцию',
'Food line':'Линия еды',
'drives food to the city':'возит еду в город',
'Ice cliffs':'Ледяные утёсы',
'Clean blue ice, right at the surface.':'Чистый голубой лёд прямо на поверхности.',
'Red ridge':'Красный хребет',
'The richest iron ore on Mars.':'Самая богатая железная руда на Марсе.',
'An old probe':'Старый зонд',
'It landed here more than a hundred years ago. The metal can still be used.':'Он сел здесь больше ста лет назад. Его металл ещё пригодится.',
'Lava tube':'Лавовая трубка',
'A huge cave made by lava. A whole city district fits inside.':'Огромная пещера, созданная лавой. Внутри поместится целый район.',
'Warm ground':'Тёплая земля',
'Heat from deep down that can be turned into power.':'Тепло из глубины, которое можно превратить в энергию.',
'Meteorite field':'Поле метеоритов',
'Hundreds of iron meteorites lie on the sand.':'Сотни железных метеоритов лежат на песке.',
'Salt flats':'Солончаки',
'Minerals the plants need.':'Минералы, нужные растениям.',
'Polar ice':'Полярный лёд',
'Ice several kilometres thick.':'Лёд толщиной в несколько километров.',
'The great canyon':'Великий каньон',
'Ten times longer and four times deeper than any canyon on Earth.':'В десять раз длиннее и в четыре раза глубже любого каньона на Земле.',
'Old river bed':'Старое русло',
'Water ran here billions of years ago. It will again.':'Миллиарды лет назад здесь текла вода. И потечёт снова.',
'Better drills':'Улучшенные буры',
'Warm suits':'Тёплые скафандры',
'Red-light lamps':'Лампы красного света',
'Double-sided panels':'Двусторонние панели',
'Printed homes':'Печатные дома',
'Hydrogen furnace':'Водородная печь',
'Smart robots':'Умные роботы',
'Ice melter':'Плавитель льда',
'Moss that likes the cold':'Мох, который любит холод',
'Fusion power':'Термоядерная энергия',
'Stronger glass':'Прочное стекло',
'City computer':'Компьютер города',
'Trees that grow fast':'Быстрорастущие деревья',
'The red planet':'Красная планета',
'The frost melts':'Иней тает',
'It is getting warmer. The frost in the craters turns to water.':'Становится теплее. Иней в кратерах превращается в воду.',
'Thicker air':'Плотный воздух',
'The sky is getting lighter, and the wind carries clouds.':'Небо светлеет, и ветер несёт облака.',
'The first lake':'Первое озеро',
'Open water on Mars, for the first time in three billion years!':'Открытая вода на Марсе – впервые за три миллиарда лет!',
'Moss':'Мох',
'The first plants grow outdoors.':'Первые растения растут под открытым небом.',
'Grass':'Трава',
'The plains turn green.':'Равнины зеленеют.',
'Forest':'Лес',
'Trees. Real trees.':'Деревья. Настоящие деревья.',
'Blue sky':'Голубое небо',
'Take off your helmet. The air is good. Mars is alive!':'Сними шлем. Воздух хороший. Марс жив!',
'ice and water':'лёд и вода',
'steel':'сталь',
'food':'еда',
'room for people':'место для жителей',
'power':'энергия',
'speed for the change of Mars':'изменение Марса',
'everything':'всё',
'Supply crates':'Ящики с припасами',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Детали для стройки, воздух и еда с корабля. Новые ящики будут появляться, пока не заработает печь.',
'Red ore':'Красная руда',
'Sand and stone full of rust. That is what makes Mars red.':'Песок и камни, полные ржавчины. От неё Марс и красный.',
'Mars steel':'Марсианская сталь',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Сталь из печи. Отнеси её на склад. Ею платят за всё на Марсе.',
'Ice':'Лёд',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Древний лёд из-под песка. На станции он становится водой и воздухом.',
'Food':'Еда',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Картошка, фасоль и салат из теплицы. Больше еды – больше жителей.',
'The ship':'Корабль',
'It brought you here. The journey took seven months.':'Он привёз тебя сюда. Путь занял семь месяцев.',
'To Earth':'На Землю',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Постой на кольце, чтобы полететь домой. Марс работает, пока тебя нет, а завод на Земле зарабатывает, пока ты здесь.',
'Steel store':'Склад стали',
'What you can build with.':'Из этого можно строить.',
'Ore hopper':'Бункер руды',
'Tip red ore in here. Two loads of ore become one load of steel.':'Высыпай красную руду сюда. Из двух порций руды выходит одна порция стали.',
'Ice hopper':'Бункер льда',
'Tip ice in here.':'Высыпай лёд сюда.',
'Kitchen':'Кухня',
'The food for the whole city is brought here.':'Сюда приносят еду для всего города.',
'The city':'Город',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Дома для всех, кто сюда переезжает. Чем больше жителей, тем быстрее идёт всё. Им нужны место, вода и еда – но никто никогда не уезжает.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Энергия для всего на Марсе. После пыльной бури смети пыль с панелей – и какое-то время всё пойдёт вдвое быстрее.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Забирает кислород из ржавой руды. Остаётся сталь, а кислородом можно дышать.',
'Ore mine':'Рудный карьер',
'Excavators dig the red ground.':'Экскаваторы копают красную землю.',
'Ice field':'Ледяное поле',
'Drills reach the ice under the sand.':'Буры добираются до льда под песком.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Топит и очищает лёд. Вода нужна для питья, для растений и для воздуха.',
'Warm and bright all year round.':'Тепло и светло круглый год.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Марсоход ездит сам, даже когда игра закрыта. Он находит места, которые усиливают тебя навсегда.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Здесь редкий металл превращается в изобретения. Его дают метеориты, марсоход и рост города.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Его газы удерживают тепло. Шаг за шагом Марс становится теплее, влажнее и зеленее.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Поселенцы прибывают постоянно. Можно вызвать и большой корабль с Земли. Это единственное, за что ты платишь деньгами.',
'Mirror station':'Станция зеркал',
'Steers the huge mirrors in the sky.':'Управляет огромными зеркалами в небе.',
'Protects the new air from the Sun.':'Защищает новый воздух от Солнца.',
'Meteorite':'Метеорит',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Только что упал с неба. В нём есть редкий металл. Забери, когда захочешь.',
'The rover':'Марсоход',
'On its way back with something.':'Возвращается с находкой.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Ты несёшь больше за раз, и каждая ходка даёт больше.',
'You walk faster between the stations.':'Ты быстрее ходишь между участками.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Лом привозят чаще: куча быстрее пополняется и больше вмещает.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Мостовой кран с магнитом сам переносит лом из кучи на загрузку. С каждым уровнем он поднимает больше и движется быстрее.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Больше места для лома у печи: большой совок (конвертер), больше мульд (мартен), большая бадья (дуговая печь) или быстрый конвейер загрузки.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Магнит побольше для загрузочного крана (печь с конвейером): с каждым уровнем он берёт больше лома за раз.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Вторая куча лома со своим подвозом – вдвое больше лома под рукой.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'Бадью с ломом перед загрузкой подогревают горячими газами. Тёплый лом плавится с меньшим расходом электричества.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Печь или конвертер побольше: больше стали за плавку. Но и лома, жидкого чугуна и сырья нужно больше.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Быстрее плавка или продувка: мощная воздуходувка (бессемер), мощные горелки (мартен), мощная фурма O₂ (кислородный конвертер) или трансформатор посильнее (дуговая печь).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Меньше времени от расплава до готовой к выпуску стали: проба, температура и анализ идут быстрее.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Автоматический выпуск: робот засыпает лётку песком, наклон идёт сам, а сталевоз уже стоит наготове. С каждым уровнем выпуск (и наклон конвертера при загрузке) короче, и печь меньше стоит без тока.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'Сталевар за пультом рядом с плиткой ВЫПУСК. Он выпускает каждую плавку за тебя, и ходить туда не нужно.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Ещё один ковш в обороте. Пока один разливают, обрабатывают или держат у слитков, следующий ждёт на сталевозе под выпуском.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'Шлаковая чаша вмещает больше, и вывозить её нужно реже. Полная чаша останавливает печь. За шлак из большой чаши ещё и платят чуть больше.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Шлаковоз сам забирает полную чашу и опорожняет её на шлаковом дворе. Шлак продают как щебень.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'Обожжённая известь и доломит образуют шлак, который забирает фосфор и серу и бережёт футеровку печи. Печь не может плавить быстрее, чем цех даёт известь.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Воздухоразделительная установка делает чистый кислород. Конвертер вдувает его в жидкий чугун, а дуговая печь режет им лом и выжигает углерод.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Манипулятор для фурмы, а позже стеновые инжекторы вдувают кислород в ванну эффективнее: мощность по O₂ растёт.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Дуговая печь сжигает свои графитовые электроды. Кран для электродов сам добавляет новые со склада.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Угольный порошок вдувают в шлак. Газ вспенивает его, пенистый шлак укрывает дугу, и больше энергии достаётся стали.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Домна побольше даёт больше жидкого чугуна в минуту. У электродомны каждый уровень добавляет мощность трансформатора (МВА).',
'More ore trains to the ore yard: it refills faster and holds more.':'Поезда с рудой приходят чаще: склад руды быстрее пополняется и больше вмещает.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Грейферный кран сам носит руду со склада в скип. С каждым уровнем грейфер больше, а кран быстрее.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Скип – это тележка, которая поднимает руду по наклонному мосту на верх домны. Большой скип (или лента загрузки) вмещает больше руды.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Чугуновозы везут жидкий чугун из домны в стальцех. Большой берёт больше за рейс и едет чуть быстрее.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Ещё один чугуновоз: один наливается, пока другой сливает чугун в стальцехе.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'Коксовый цех выжигает из угля кокс. В домне кокс – и топливо, и восстановитель.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Воздухонагреватели (кауперы) греют дутьё выше 1000 °C, прежде чем оно попадёт в домну. Чем горячее дутьё, тем больше чугуна.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Аглофабрика, а позже цех окатышей превращают мелкую руду в пористые куски. Печь идёт ровнее и берёт больше железа из каждой тонны руды.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Лучше легирование и контроль температуры в печи-ковше: выше качество и цена всей стали, которая через неё проходит.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Обработка в печи-ковше короче, а сталевоз едет чуть быстрее.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Быстрый кран ковшей (он и поднимает быстрее) переносит ковши от печи-ковша на разливку и возвращает пустые.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Больше изложниц на поддоне – полный ковш можно разлить за один раз.',
'Bigger moulds: every ingot is heavier.':'Изложницы побольше: каждый слиток тяжелее.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'Слитки быстрее затвердевают в изложницах, и поддон раньше освобождается.',
'The mould crane moves empty and hot moulds faster by itself.':'Кран изложниц сам быстрее переносит пустые и горячие изложницы.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'При сифонной разливке сталь течёт по каналам из огнеупорного кирпича под поддоном и поднимается в изложницы. С готовым сифонным кирпичом подготовка намного быстрее.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Утепляющий порошок, который сам выделяет тепло: им засыпают верх слитка сразу после разливки. Верх дольше остаётся жидким, и усадочная раковина уходит в ту часть, которую отрежут, – из слитка выходит больше годной стали.',
'More strands on the continuous caster: more steel is cast at the same time.':'Больше ручьёв на МНЛЗ: больше стали разливается одновременно.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Выше скорость разливки: ручьи быстрее вытягивают из кристаллизаторов.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Газовый резак вместо ножниц: рез чище, а потерь чуть меньше.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Поворотный стенд держит два ковша. Пока один разливают, другой встаёт на его место – разливка серией без остановки.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Базовая цена всего, что ты продаёшь: грузовик, поезд и корабль. Поезд и корабль добавляют к ней свою надбавку, так что договор окупается, даже если грузовик стоит. Каждый новый цех тоже поднимает рыночную цену.',
'All helpers walk faster.':'Все помощники ходят быстрее.',
'All helpers carry more per trip.':'Все помощники носят больше за ходку.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'Завод дольше зарабатывает без тебя: засчитывается 2 → 4 → 6 → 8 → 12 часов.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Бригада уборки приходит сама и моет самый грязный цех: каждые 6 → 3 → 1,5 минуты. Пыль к тому же оседает медленнее.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Больше дохода, пока тебя нет: 30 → 40 → 50 → 60%.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Нагревательная печь греет заготовки до температуры прокатки (около 1150–1200 °C). Больше мощность – больше заготовок в час.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Печь с шагающими балками шаг за шагом проводит заготовки через печь и греет их ровно со всех сторон.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Магнитный кран сам переносит заготовки с холодильника в нагревательную печь.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Горячий посад: заготовки прямо с МНЛЗ, ещё горячие, идут по рольгангу в печь. Это экономит энергию и время, и никому не надо их носить.',
'Faster rolling: the mill turns more billets into rebar.':'Прокатка быстрее: стан превращает в арматуру больше заготовок.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'При слиттинг-прокатке стан делит полосу на две и больше ниток, и сразу выходит несколько тонких стержней.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Рольганг от прокатного стана к резке и гибке – арматура идёт туда сама.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'Линия закалки охлаждает поверхность стержня водой сразу за последней клетью. Больше мощность – больше стержней.',
'A faster finishing block on the wire-rod line.':'Чистовой блок на линии катанки работает быстрее.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Вентиляторы плавно охлаждают витки катанки на конвейере, и сталь получает нужную структуру.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Конвейер для бунтов от линии катанки к сварке сетки – бунты едут туда сами.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Сварочная машина быстрее: больше катанки становится сеткой.',
'Faster bending machines at cut & bend.':'Гибочные станки на участке резки и гибки работают быстрее.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Выгодный договор с железной дорогой: поезд платит за тонну больше. И корабль тоже, когда построен причал.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Выгодный договор с портом: корабль платит за тонну больше. Его цена опирается на договор с железной дорогой, поэтому корабль всегда платит лучше всех.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Больше электролизёров в зале. Из электричества и воды получаются водород и кислород; каждый уровень даёт больше водорода для шахтной печи.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Хранилище водорода: сначала баки, потом облицованная пещера в скале. Оно сглаживает производство, а большое ещё и даёт шахтной печи больше водорода в минуту.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Шахтная печь побольше: окатыши опускаются вниз, а горячий водород идёт навстречу и забирает у них кислород. С каждым уровнем больше ПВЖ в минуту.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Поезда с окатышами приходят на склад чаще. Шахтной печи нужно около 1,4 тонны окатышей на тонну ПВЖ.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Конвейер в галерее быстрее везёт горячее ПВЖ от шахтной печи к конвейеру загрузки дуговой печи.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Больше мощности электроплавильной печи: шесть электродов в ряд плавят ПВЖ в жидкий чугун. Больше МВт – больше чугуна для конвертера.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Чугуновозы между электроплавильной печью и конвертером больше и быстрее.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Ещё один чугуновоз на линии, чтобы жидкий чугун никогда не ждал пустого.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Линия сортировки с камерами, лазером и струями воздуха выбирает из лома медь и другие примеси. Из чистого лома сталь лучше: выше цена и меньше трещин. С каждым уровнем сортировка тщательнее.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Индукционный и плазменный подогрев держит перегрев в промковше около 30 °C. Слишком холодно – зарастают стаканы, слишком горячо – ручей приходится замедлять. С каждым уровнем температура ровнее.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Инфракрасная камера следит за струёй из ковша и закрывает шиберный затвор раньше, чем шлак попадёт в промковш. Меньше бракованных заготовок.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Электромагнитное перемешивание: катушки вокруг кристаллизаторов мешают жидкую сталь, и структура получается ровнее. Меньше брака, даже когда ручей идёт быстро.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Скоростной ручей: каждый уровень ускоряет разливку на 12%. Без перемешивания высокая скорость даёт больше брака.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Арка контроля над ручьём: камеры и лазер читают поверхность раскалённой заготовки. Брак помечают красным кольцом, и робот зачищает его на холодильнике, вместо того чтобы продавать дёшево.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Цифровой паспорт: на каждой пачке QR-код, который показывает, откуда сталь и сколько CO₂ она стоила. Покупатели платят зелёную цену: чем меньше CO₂ на тонну, тем она выше.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Бесконечная линия от разливки до арматуры: нижний ручей не режут, он идёт прямо через индукционный нагрев, клети со своими моторами и водяную закалку. Ни холодильника, ни нагревательной печи – меньше энергии и CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Клети бесконечной линии быстрее. Скорости разливки и прокатки должны совпадать: если ручей быстрее клетей, лишнее режут на заготовки.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Петля между ручьём и клетями сглаживает разницу скоростей и держит ручей, пока меняют валки. Если петли не хватает, ручей приходится резать на заготовки.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Роботы в конце бесконечной линии: два гнут стержни по чертежам, а два сварочных собирают арматурные каркасы – самый дорогой продукт.',
'Faster robot cells: more cages per minute.':'Роботы работают быстрее: больше каркасов в минуту.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'Шлак дробят и мелют в заменитель цемента, а не продают щебнем. Каждый уровень поднимает цену шлака.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'Тепло охлаждающей воды и газов идёт на отопление города. Оно приносит деньги каждую секунду, пока печь работает, – тем больше, чем выше её мощность.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'Улавливание CO₂: абсорбер вымывает CO₂ из газов, а компрессор закачивает его в бак. Меньше CO₂ на тонну – выше зелёная цена.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Цифровой двойник: живая модель всего завода в пультовой. Операторы планируют умнее, и вся сталь продаётся чуть дороже. Высшая ступень для операторов.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Ещё одна ячейка в цехе. У каждой свой анод, а сталь из всех стекает в общий жёлоб. Больше ячеек – больше стали.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Трансформатор и выпрямитель мощнее: больше тока (кА) через каждую ячейку. Оксид железа разделяет именно ток, так что больше тока – больше стали.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Анодный робот быстрее меняет изношенные аноды, и ячейки меньше простаивают.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'Кислород с анодов сжимают и продают по трубопроводу. С каждым уровнем тонна O₂ приносит больше.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Ковши на передаточных тележках (или вагонетки) больше, и едут они чуть быстрее.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Ещё одна тележка на передаточной линии, чтобы цех никогда не ждал пустую.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'Преобразователь и катушка индукционной печи мощнее: железные пластины плавятся быстрее.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Больше мощности плазмотронов: за минуту восстанавливается и плавится больше рудной мелочи.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'Ещё один плазмотрон вокруг полого электрода: больше мощности в реакторе.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Больше рудной мелочи в бункер за минуту. Реактору нужно около 1,5 тонны мелочи на тонну стали.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Конденсатор превращает пар реактора снова в воду и отправляет её в электролизёры. Больше воды обратно – больше водорода.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Ещё одна электролизная ванна в ванном цехе, со своими катодными листами.',
'A higher current density: the iron grows faster on the cathode plates.':'Плотность тока выше: железо быстрее нарастает на катодах.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Робот-сборщик быстрее: достаёт готовые железные пластины из ванн и складывает их для вагонеток.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'Ленточная машина: сталь идёт между двумя водоохлаждаемыми стальными лентами, которые движутся вместе с ней. Быстрее ленты – больше полосы в минуту.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'Индукционный промковш плавит железные пластины и держит сталь горячей перед разливкой. Больше мощность – больше расплавленных пластин.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Ещё одна моталка: пока один рулон снимают, уже мотается следующий. Больше моталок – больше убранной полосы.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Клети в линии катают полосу тоньше. Тонкие горячекатаные рулоны заменяют холоднокатаную сталь и стоят дороже.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Капсулы в трубе быстрее: товар приезжает раньше, и покупатели платят больше.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Чем ниже давление в трубе, тем меньше сопротивление воздуха: больше капсул в час при той же мощности.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Космопорт чаще отправляет и принимает челноки: грузовые модули и обратные буксиры везут больше.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Больше солнечных панелей на Луне – больше энергии для реакторов: они плавят и разделяют больше реголита.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Больше экскаваторов, и сами они крупнее: они возят реголит из карьера. Лишь около пятой части породы становится железом.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Ещё один реактор для электролиза расплавленного реголита: железо на катоде, кислород на аноде.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Грузовые модули побольше везут больше космической стали с Луны в космопорт.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Мощные лазеры на дронах вокруг астероида отрезают больше железа с никелем.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Магнитные сепараторы выбирают металл из камня и пыли. Больше сепараторов – больше металла.',
'The induction melters melt the metal into nickel steel. More power melts more.':'Индукционные плавильни делают из металла никелевую сталь. Больше мощность – больше стали.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Обратные буксиры везут металл с астероида домой. Больше буксиров – больше груза.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Крановщики ведут кран для лома с пульта и из кабины. С каждым крановщиком кран поднимает больше и едет чуть быстрее.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Операторы ведут печь из пультовой: шлаковоз выезжает раньше и едет быстрее, и чаша со шлаком никогда не останавливает печь.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'Разливщики управляют краном изложниц с пульта (с каждым он быстрее), и каждый выпускает ещё одну тележку со слитками.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Операторы МНЛЗ сидят за её пультом в пультовой и в магнитном кране. Каждый выпускает ещё одну тележку с заготовками.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Операторы ведут прокатный стан с пульта. Каждый выпускает ещё одну тележку с арматурой.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Операторы закалки ведут линию с пульта; каждый выпускает ещё одну тележку.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Операторы катанки ведут линию с пульта; каждый выпускает ещё одну тележку.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Операторы сварки ведут линию сетки с пульта; каждый выпускает ещё одну тележку.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Операторы гибки ведут резку и гибку с пульта; каждый выпускает ещё одну тележку.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'Операторы ПВЖ управляют электролизом, хранилищем и шахтной печью с пульта. Каждый даёт чуть больше водорода и ПВЖ.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Операторы следят за ячейками с пульта: ток, температура, замена анодов. Каждый даёт чуть больше стали.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Операторы плазмы ведут реактор с пульта. Каждый даёт чуть больше стали.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Операторы следят за ваннами и роботами с пульта. Каждый даёт чуть больше пластин.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Помощники по руде носят руду со склада в скип, а чугун в чушках – на продажу.',
'Scrap helpers carry scrap from the pile to the charging area.':'Помощники по лому носят лом из кучи на загрузку.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Помощники у печи вывозят шлак из чаши и пополняют стойку электродов.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'Помощники по слиткам ставят изложницы на поддон, носят сифонный кирпич, утепляющую смесь и горячие изложницы и продают слитки.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Помощники по заготовкам носят их с холодильника на нагрев или на продажу.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Помощники в прокатке носят арматуру на резку и гибку или на продажу.',
'Quench helpers carry Quenched rebar onward or to sale.':'Помощники на закалке носят закалённую арматуру дальше или на продажу.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Помощники по катанке носят бунты на сварку сетки или на продажу.',
'Mesh helpers take the rebar mesh to sale.':'Помощники по сетке носят арматурную сетку на продажу.',
'Bending helpers take the bent rebar to sale.':'Помощники на гибке носят гнутую арматуру на продажу.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'Когда эту работу делает кран или конвейер, они ждут у пульта.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'Операторы ПВЖ сидят за пультом в цехе ПВЖ – здесь никто ничего не носит.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Операторы ячеек сидят за пультом в электролизном цехе – здесь никто ничего не носит.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Операторы плазмы сидят за пультом у реактора – здесь никто ничего не носит.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Операторы ванн сидят за пультом в ванном цехе – пластины собирают роботы.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'Пультовая: отсюда управляют печью, краном ковшей и МНЛЗ. Коснись пульта, чтобы взять управление.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Снабжение печи для чугуна: коксовый цех и воздухонагреватели (трансформаторы для электродомны). Печь не может работать быстрее, чем её снабжают.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'Доменный цех: из руды и кокса выплавляют жидкий чугун, и чугуновозы везут его в стальцех. Излишек разливают в чушки.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Склад лома: лом берут из куч и несут на загрузку рядом с печью.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Цеха снабжения печи: известь и доломит, кислород и уголь. Печь никогда не плавит быстрее, чем позволяет самый слабый из них.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'Стальцех: жидкий чугун и лом становятся жидкой сталью примерно при 1600 °C. По ходу игры печи меняются.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Печь-ковш подогревает сталь в ковше электродами и доводит состав. Лучше качество – выше цена.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'Разливка в слитки: сталь снизу, через сифон, поднимается в изложницы на поддоне. Когда слитки затвердеют, изложницы снимают.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Непрерывная разливка: сталь из ковша через промковш попадает в медные кристаллизаторы с водяным охлаждением и выходит бесконечным ручьём, который режут на заготовки.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Продажа: грузовик покупает всё, что ты принесёшь. Деньги от помощников складываются рядом. Когда построена железная дорога или причал, грузовик возит товар туда, и ты получаешь цену поезда или корабля.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Нагрев: холодные заготовки греют примерно до 1200 °C, чтобы их можно было катать.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Прокатный стан: раскалённая заготовка проходит через много клетей и становится тонкой арматурой.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Линия закалки: охлаждение водой даёт твёрдую корку и вязкую сердцевину – прочную арматуру B500 без дорогих сплавов.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'Линия катанки: чистовой блок, виткоукладчик и охлаждающий конвейер делают бунты тонкой проволоки.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Сварка сетки превращает катанку в сварную арматурную сетку для бетона.',
'Sale 2: a second truck for the products at the far end of the line.':'Продажа 2: второй грузовик для продукции с дальнего конца линии.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Резка и гибка: арматуру режут и гнут по чертежам для каждой стройки – самая высокая цена за тонну.',
'Shipping: train and ship pay more per tonne than the truck.':'Отгрузка: поезд и корабль платят за тонну больше, чем грузовик.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Резерв: сюда ставят старый цех, когда построен новый. На консервации он стоит тёмный, и его содержание стоит немного денег, пока ты его не снесёшь.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'Водородное ПВЖ: электролизёры делают водород, хранилище сглаживает подачу, а шахтная печь восстанавливает железорудные окатыши до губчатого железа (ПВЖ). Из трубы идёт водяной пар, а не CO₂.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Электроплавильная печь: длинная прямоугольная печь с шестью электродами в ряд. ПВЖ плавится в зелёный жидкий чугун, который чугуновозы везут в кислородный конвертер; шлак вытекает с другого конца.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Бесконечная линия: ручей идёт прямо с МНЛЗ через нагрев, клети и закалку и становится готовыми пачками арматуры.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Техника разливки: питание и компьютеры для подогрева промковша, контроля шлака, перемешивания, скоростного ручья и арки контроля. Отсюда управляют перегревом и качеством заготовок.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Побочные продукты: бывшие отходы приносят доход – шлак становится цементом, тепло греет город, а CO₂ улавливают.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Роботы гнут и сваривают арматуру с бесконечной линии в арматурные каркасы. Их увозят тележки без водителя.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Электролиз расплава: руду растворяют в расплавленных оксидах, и постоянный ток разделяет её на жидкую сталь и кислород. Ни угля, ни водорода – только электричество.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Водородная плазма: рудную мелочь вдувают в дугу водородной плазмы. Восстановление и плавка идут в одном агрегате; выходят жидкая сталь и водяной пар.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Холодный электролиз: железную руду растворяют в щёлочи примерно при 110 °C, и ток осаждает чистое железо пластинами на катодах. Пластины плавят в индукционной печи.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Литьё полосы: железные пластины из ванного цеха плавят и льют между двумя охлаждаемыми стальными лентами в тонкую полосу, которую катают и сматывают, – от жидкой стали до рулона за считаные минуты.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Космопорт: многоразовые челноки взлетают с припасами и садятся с космической сталью с Луны и никелевой сталью с астероида.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Лунная пультовая: отсюда управляют лунной базой и улучшают её. Голограмма показывает базу вживую.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Астероидная пультовая: отсюда управляют заводом на астероиде и улучшают его. Голограмма показывает астероид и дронов-резчиков.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Терминал маглев: товар грузят в капсулы, которые парят на магнитах в трубе с низким давлением.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Старая сталь на переплавку. Электропечи делают новую сталь почти из одного лома.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Железная руда: оксид железа, который нужно восстановить коксом в домне, чтобы получить чугун.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Чугун в чушках: жидкий чугун, который разливочная машина отлила в небольшие бруски. Его продают, когда стальцеху чугун не нужен.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Шлак: известь и оксиды, которые плавают на стали. Его сливают в шлаковую чашу, дробят и продают как щебень.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Графитовые электроды проводят ток в дуговую печь и медленно сгорают.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Изложницы: толстые чугунные формы, в которых затвердевает сталь.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Горячие изложницы сразу после снятия. Они должны остыть на складе изложниц, прежде чем пойдут в дело снова.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Сифонный кирпич: огнеупорные трубки, по которым сталь идёт от литника под поддоном и вверх в изложницы.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Утепляющая смесь: порошок, который дольше держит верх слитка жидким, и усадочная раковина уходит в ту часть, которую отрежут.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'Слиток: сталь, застывшая в изложнице. Когда построена МНЛЗ, слитки становятся малыми партиями спецстали по высокой цене.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Заготовка: квадратный стальной брус с МНЛЗ – сырьё для прокатного стана.',
'Rebar: ribbed bars that give concrete its tensile strength.':'Арматура: ребристые стержни, которые не дают бетону разорваться.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Закалённая арматура: твёрдая корка и вязкая сердцевина – прочная и хорошо сваривается.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Катанка: тонкая проволока в больших бунтах – для сетки, гвоздей и другой мелочи.',
'Rebar mesh: welded grids for concrete floors and walls.':'Арматурная сетка: сварные решётки для бетонных полов и стен.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Гнутая арматура: нарезана и согнута по чертежу, сразу готова к укладке в опалубку.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Арматура прямо с бесконечной линии – закалена, нарезана и связана на ходу. Без нагревательной печи меньше CO₂.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Сварные арматурные каркасы, которые едут прямо на стройку, – самый дорогой продукт за тонну.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Бессемеровский конвертер (изобретён в 1856 году) продувает жидкий чугун воздухом. Всё тепло дают сгорающие углерод и кремний – топливо не нужно. Здесь: загружаем жидкий чугун и немного лома для охлаждения, продуваем и наклоняем для выпуска.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Мартеновскую печь (1860-е) греют подогретым газом и воздухом, и она переплавляет много лома; плавка идёт часами. Здесь: лом и жидкий чугун загружают мульдами, и ещё нужна известь.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'Кислородный конвертер (1952) вдувает чистый кислород сверху через фурму. Около 40 минут на плавку, 75–85% жидкого чугуна, остальное лом. Нужны известь и кислород.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Дуговая печь плавит лом дугами от трёх графитовых электродов – жидкий чугун не нужен. Здесь: бадья с ломом, электричество, известь и кислород.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'У сверхмощной дуговой печи (UHP) водоохлаждаемые панели, большой трансформатор, кислородные фурмы и вдувание угля для пенистого шлака. Меньше часа от выпуска до выпуска.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Печь с конвейером: лом непрерывно идёт через туннель подогрева прямо в плоскую ванну. Около 45% стали остаётся в печи (это «болото»), и лом плавится, погружаясь в жидкую сталь. Свод закрыт, дуга спрятана в пенистом шлаке, а «болото» держит ход печи ровным. Выпуск идёт через дно (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'Водородное ПВЖ (около 2030 года): та же дуговая печь с конвейером, но теперь в неё идёт и горячее ПВЖ, сделанное с водородом. Больше ПВЖ – сталь чище и CO₂ меньше, но нужно больше энергии и извести.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Электроплавка (около 2035 года): ПВЖ плавят в зелёный жидкий чугун в электропечи, а старый кислородный конвертер снова продувает его в сталь с добавкой лома – как раньше, только без кокса.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Электролиз расплава (около 2040 года): электролизный цех делает жидкую сталь из руды и электричества. Передаточные тележки везут её сюда, а индукционная печь-миксер собирает плавку и выпускает её в ковши.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Водородная плазма (около 2045 года): плазменный реактор за один шаг превращает рудную мелочь в жидкую сталь. Печь-миксер принимает сталь и выпускает её в ковши.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Холодный электролиз (около 2050 года): железные пластины из ванного цеха плавят в индукционной печи и выпускают сталь в ковши. Ни дуги, ни угля – только электричество и чистое железо.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Литьё полосы (около 2060 года): индукционная печь по-прежнему плавит пластины для ковшей, а новая линия ниже завода льёт их сразу в тонкую полосу между двумя охлаждаемыми стальными лентами и за минуты катает в рулон.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Грузовой маглев (около 2070 года): капсулы на магнитной подвеске в трубе с низким давлением везут весь экспорт – по цене лучше, чем у корабля.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Лунная база (около 2085 года): на Луне реголит плавят и электричеством разделяют на железо и кислород. Железо становится космической сталью, и грузовые модули везут её вниз.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Завод на астероиде (около 2100 года): железоникелевый астероид режут лазерами, металл отделяют магнитами и плавят индукцией – всё на солнечной энергии.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'Домна: руду, кокс и известняк загружают сверху, горячее дутьё подают снизу. Кокс горит и восстанавливает руду до жидкого чугуна, в котором около 4% углерода.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Электродоменная печь: тепло дают три электрода Сёдерберга, а кокс нужен только для восстановления. Воздухонагревателей нет – больше мощность (МВА), больше чугуна.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Совок: лом для конвертера. Бессемеру нужно лишь немного лома для охлаждения, а кислородному конвертеру – около пятой части загрузки.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Мульды: в них грузят лом, а завалочная машина опрокидывает их в печь через окна.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Бадья: кран поднимает её над печью, свод отъезжает в сторону, и лом падает внутрь.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Жёлоб на участок загрузки: принесённый сюда лом попадает на конвейер загрузки. Загрузочный кран делает это сам.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'Загрузка отдыхает: сталь приходит из нового цеха уже жидкой, и лом здесь не нужен.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'Загрузка отдыхает: железные пластины для индукционной печи привозят вагонетки, и лом здесь не нужен.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Встань сюда, когда плавка готова, и сталь польётся в ковш.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Скип поднимает руду по наклонному мосту на верх домны. Клади руду сюда.',
'Sale at the ore train':'Продажа у рудного поезда',
'Pig iron is sold here.':'Здесь продают чугун в чушках.',
'Electrode rack':'Стойка электродов',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Дуговая печь расходует электроды. Если стойка пуста, дуга слабая и печь плавит медленнее.',
'Bottom plate':'Поддон',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Ставь сюда изложницы, клади сифонный кирпич и утепляющую смесь. Сталь поднимается в изложницы снизу.',
'Mould store':'Склад изложниц',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Холодные изложницы берут отсюда на поддон. Горячие возвращаются сюда остывать.',
'Slag yard':'Шлаковый двор',
'Empty the slag pot here. The slag is sold as aggregate.':'Высыпай сюда шлак из чаши. Его продают как щебень.',
'Buys every product at the sales-contract price.':'Покупает любую продукцию по цене договора на сбыт.',
'Truck 2':'Грузовик 2',
'The ship at the quay pays the best price, for export.':'Корабль у причала платит лучшую цену – на экспорт.',
'Feed: billets':'Подача: заготовки',
'Drop billets here and they go into the reheating furnace.':'Клади заготовки сюда, и они пойдут в нагревательную печь.',
'Feed: coils':'Подача: бунты',
'Drop wire-rod coils here and they are welded into mesh.':'Клади бунты катанки сюда, и их сварят в сетку.',
'Feed: bars':'Подача: стержни',
'Drop rebar here and it is cut and bent.':'Клади арматуру сюда, и её нарежут и согнут.',
'Scrap pile':'Куча лома',
'Refilled by scrap deliveries. Pick up scrap here.':'Пополняется подвозом лома. Бери лом здесь.',
'The ore train tips ore here. Take ore to the skip.':'Рудный поезд высыпает руду сюда. Неси её в скип.',
'Electrode store':'Склад электродов',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Новые графитовые электроды. Неси их к стойке у печи.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Готовый сифонный кирпич. Неси его на поддон.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Мешки с утепляющей смесью. Неси их на поддон.',
'Hot moulds':'Горячие изложницы',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Изложницы сразу после снятия. Отнеси их остывать на склад изложниц.',
'Slag pot':'Шлаковая чаша',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Наполняется шлаком, пока печь плавит. Полная чаша останавливает печь!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Переключатель: жидкий чугун идёт в стальцех или разливается в чушки на продажу. Встань на него, чтобы переключить.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Переключатель: авто, только слитки или только МНЛЗ. Встань на него, чтобы переключить.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Программа стана: арматура, катанка или оба вида. Встань на переключатель, чтобы сменить.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Переключатель: какую долю шихты составляет ПВЖ – 30, 50 или 70%. Больше ПВЖ – сталь чище и CO₂ меньше, но нужно больше энергии и извести. Встань на него, чтобы переключить.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Переключатель: чистые окатыши для ПВЖ или доменные подешевле. Плавильная печь терпит больше пустой породы, чем дуговая: доменных окатышей по контракту больше, но больше и шлака, и расхода энергии. Встань на него, чтобы переключить.',
'Transport car':'Тележка',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Тележка без водителя везёт готовую продукцию со штабеля к покупателю или на следующий участок. Деньги приходят сразу.',
'Furnace desk':'Пульт печи',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Отсюда управляют печью. Коснись пульта (или кнопки «Взять печь»): +10% мощности, и выпуск идёт сразу, как только сталь готова. Отойдёшь – снова включится автоматика.',
'Caster desk':'Пульт МНЛЗ',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'Отсюда управляют машиной непрерывного литья. Пока ты за пультом, скорость разливки выше на 15%.',
'Ladle-crane desk':'Пульт крана ковшей',
'The ladle crane is watched from here. It runs by itself.':'Отсюда следят за краном ковшей. Он работает сам.',
'Crane pulpit':'Пульт крана',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Крановщики сидят здесь и в кабине. Кран для лома работает сам.',
'The magnet crane is watched from here. It runs by itself.':'Отсюда следят за магнитным краном. Он работает сам.',
'Operator desk':'Пульт операторов',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Отсюда операторы ведут участок. Никто ничего не носит – всё перевозят краны, конвейеры и тележки.',
'Control room':'Пультовая',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Отсюда управляют печью, краном ковшей и МНЛЗ. За пультами сидят операторы, но за пульт можешь сесть и ты.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'На консервации: холодно, ни дыма, ни света. Содержание стоит немного денег каждую минуту. Снеси цех, чтобы освободить место и вернуть часть лома.',
'It can be restarted when a later furnace needs it.':'Его можно запустить снова, когда он понадобится одной из следующих печей.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Заплати за снос старого цеха: место освободится, содержание прекратится, а часть лома вернётся на склад лома.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Цех с консервации можно запустить снова, когда он понадобится одной из следующих печей. Кислородный конвертер с чугуновозами вернётся вместе с электроплавильной печью.',
'Torpedo car':'Чугуновоз',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Утеплённый вагон, который везёт жидкий чугун с температурой около 1450 °C из домны в стальцех.',
'Ladle':'Ковш',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Стальной кожух с огнеупорной футеровкой. Он принимает сталь из печи, а кран несёт его к печи-ковшу и на разливку.',
'Ladle car':'Сталевоз',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Сталевоз везёт ковш по рельсам из-под выпуска к печи-ковшу, где сталь обрабатывают, не снимая ковш. Кран ковшей переносит обработанный ковш на разливку, а пустой ставит на стенд, откуда сталевоз забирает его обратно под выпуск.',
'Hot-metal ladle':'Ковш для чугуна',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Чугуновоз сливает в него чугун, а потом его заливают в печь.',
'Pig casting machine':'Разливочная машина',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Цепь из маленьких форм. Жидкий чугун, который не идёт в стальцех, здесь разливают в чушки.',
'Ore train':'Рудный поезд',
'The ore train tips iron ore into the ore yard.':'Рудный поезд высыпает железную руду на склад руды.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'Свободные помощники ждут здесь, пока их работу делает кран или конвейер, и вернутся к делу, когда понадобятся.',
'Tapper’s desk':'Пульт сталевара',
'The tapper sits here and taps the furnace for you when it is ready.':'Здесь сидит сталевар и делает выпуск за тебя, когда плавка готова.',
'Stand on the pad to pay; the money goes in bit by bit.':'Встань на плитку, чтобы платить; деньги уходят понемногу.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Начни новый завод с нуля и получи опыт, который навсегда поднимает весь доход.',
'Plot':'Участок',
'{0} will be built here.':'Здесь будет: {0}.',
'Helper':'Помощник',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Утеплённый вагон, который везёт зелёный жидкий чугун из электроплавильной печи в кислородный конвертер.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'Кислородный конвертер был снесён. Электроплавильной печи нужен конвертер – здесь, в стальцехе, строят новый.',
'Transfer car':'Передаточная тележка',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Самоходная тележка с утеплённым ковшом. Она забирает жидкую сталь в цехе и сливает её в печь-миксер в стальцехе.',
'Plate wagon':'Вагонетка для пластин',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Плоская вагонетка со стопками железных пластин из ванного цеха. В стальцехе пластины ссыпают в бункер индукционной печи.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Плазменному реактору нужен водород: электролизёры и хранилище H₂ старого цеха ПВЖ снова работают. Шахтная печь остаётся холодной.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'Цех ПВЖ был снесён. Плазменному реактору нужен водород – электролизёры и хранилище строят здесь заново.',
'Cell desk':'Пульт ячеек',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'Отсюда управляют электролизным цехом. Коснись пульта, чтобы взять управление: +10% тока в ячейках. Отойдёшь – снова включится автоматика.',
'Plasma desk':'Пульт плазмы',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Отсюда управляют плазменным реактором. Коснись пульта, чтобы взять управление: +10% мощности. Отойдёшь – снова включится автоматика.',
'Tank desk':'Пульт ванн',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'Отсюда управляют ванным цехом. Коснись пульта, чтобы взять управление: +10% тока в ваннах. Отойдёшь – снова включится автоматика.',
'Ladle turret':'Поворотный стенд',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'Стенд с двумя рукавами. Кран ставит полный ковш на свободный рукав сзади. Когда ковш над промковшом пустеет, стенд поворачивается на 180°, и разливка идёт из следующего без остановки. Пустой ковш снимают сзади.',
'Ladle shroud':'Защитная труба',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Керамическая труба от шиберного затвора ковша до промковша. Она укрывает сталь от воздуха, чтобы та не набрала кислорода и азота.',
'Tundish':'Промковш',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Огнеупорный жёлоб с крышкой на тележке. Он ровно раздаёт сталь по всем ручьям и держит постоянный уровень, чтобы шлак и примеси всплывали. Благодаря ему разливка не прерывается, пока меняют ковши.',
'Moulds':'Кристалли\u00adзаторы',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Медные трубы с водяным охлаждением, по одной на ручей. Сталь застывает о медь коркой, а кристаллизатор качается вверх-вниз, чтобы корка не прилипла.',
'Spray chamber':'Зона вторичного охлаждения',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Форсунки поливают ручей водой под кристаллизатором, пока он не затвердеет насквозь. Из камеры поднимается пар.',
'Withdrawal and straightening':'Вытягивание и правка',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Пары приводных роликов вытягивают ручей из кристаллизатора со скоростью разливки и выпрямляют его из дуги в прямой брус. Скорость зависит от подачи стали: если следующий ковш опаздывает, ручьи замедляются (а некоторые закрываются), чтобы промковш не опустел во время смены ковша.',
'Cutting':'Резка',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'Ручей на ходу режут на заготовки. Гидравлические ножницы рубят его, а газовый резак едет вместе с ручьём и прожигает его с меньшими потерями стали.',
'Cooling bed':'Холодильник',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Балки с вырезами шаг за шагом переносят заготовки по столу, пока те остывают от красного до серого. Отсюда они идут на нагрев или на продажу.',
'Charging section':'Участок загрузки',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'Открытая часть конвейера загрузки вдоль склада лома. Магнитный кран ровно укладывает лом по всей длине, и слой ползёт к туннелю.',
'Oscillating conveyor':'Виброконвейер',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Не лента на роликах, а длинный стальной лоток, который трясёт привод: медленно вперёд, быстро назад. С каждым ходом лом проскальзывает чуть дальше. Скорость зависит от того, как быстро плавит печь.',
'Dynamic seal':'Динамическое уплотнение',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'У входа в туннель вентилятор и тяжёлые цепные завесы не пускают лишний воздух, чтобы холод не разбавлял газы.',
'Preheating tunnel':'Туннель подогрева',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Газы из печи (около 1200 °C) идут по туннелю назад, навстречу лому. Лом разогревается – ближе к печи до тёмно-красного – и плавится с меньшим расходом электричества. Чем быстрее конвейер, тем меньше времени в туннеле.',
'Post-combustion':'Дожигание',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Шесть инжекторов подают в туннель воздух. CO из газов сгорает до CO₂ и дополнительно греет лом. Подачу воздуха задают по кислороду в газе на выходе из туннеля.',
'Off-gas duct':'Газоход',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Газы уходят у загрузочного конца туннеля, а не через свод печи, и поднимаются по водоохлаждаемому газоходу в осадительную камеру, где выпадают искры и крупная пыль.',
'Bag filter and stack':'Рукавный фильтр и труба',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Газ чистят в рукавном фильтре: пыль оседает на тканевых рукавах, которые продувают импульсами сжатого воздуха. Дымосос тянет газ через всю установку и выбрасывает в трубу.',
'Connecting car':'Стыковочная тележка',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'Последняя, выдвижная часть конвейера на своей тележке. Она входит в окно в кожухе печи, и лом падает прямо в жидкую ванну. Её носу достаётся сильнее всего.',
'Slag door':'Шлаковое окно',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'Пенистый шлак всё время переливается через порог окна и стекает в шлаковую яму. Кислород и углерод поддерживают пену, и дуга остаётся укрытой.',
'Slag pit':'Шлаковая яма',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Шлак стекает сюда и застывает. Погрузчик чистит яму, а шлак продают как щебень. Полная яма останавливает печь!',
'Temperature robot':'Робот для замера',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Робот берёт из кассеты зонд в картонной гильзе, на несколько секунд вводит его через шлаковое окно в ванну, считывает температуру и бросает сгоревший зонд в контейнер.',
'Charging crane':'Загрузочный кран',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Мостовой кран с большим магнитом. Он берёт лом со склада и ровно укладывает его вдоль участка загрузки – носить лом больше не нужно.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Мостовой кран с магнитом, который сам носит лом.',
'A grab crane that moves ore to the skip by itself.':'Грейферный кран, который сам носит руду в скип.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'Кран ковшей носит полные ковши от выпуска к печи-ковшу и на разливку, а пустые – обратно.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Магнитный кран, который переносит заготовки с холодильника в нагревательную печь.',
'Electrolyser hall':'Зал электролизёров',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Ряды электролизёров электричеством разделяют воду на водород и кислород. Водород идёт в хранилище.',
'Hydrogen store':'Хранилище водорода',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Баки с водородом под давлением. Хранилище забирает излишек, когда шахтной печи нужно меньше, и отдаёт, когда нужно больше.',
'Rock cavern':'Пещера в скале',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Облицованная пещера под землёй: водорода в ней намного больше, чем в баках, и в шахтную печь он идёт быстрее.',
'Shaft furnace (DRI)':'Шахтная печь (ПВЖ)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Окатыши загружают сверху, и они опускаются. Снизу вдувают горячий водород, который забирает кислород у руды. Выходит губчатое железо (ПВЖ) – и водяной пар вместо CO₂.',
'Steam stack':'Паровая труба',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Газ с верха печи промывают и охлаждают; вода конденсируется, и из трубы выходит водяной пар. Лишний водород возвращается в печь.',
'Hot DRI bin':'Бункер горячего ПВЖ',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Бункер для горячего ПВЖ прямо из шахтной печи. Отсюда ПВЖ идёт в дуговую или электроплавильную печь.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Железорудные окатыши привозит поезд и высыпает сюда. Конвейер поднимает их на верх шахтной печи.',
'DRI gallery':'Галерея ПВЖ',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Закрытый утеплённый конвейер везёт горячее ПВЖ от шахтной печи к конвейеру загрузки. Там ПВЖ ложится под лом – в той доле, которую ты выберешь.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Длинная прямоугольная печь с шестью электродами Сёдерберга в ряд. ПВЖ падает из бункеров сверху и плавится в шлаке; жидкий чугун выпускают с восточного конца.',
'DRI bins':'Бункеры ПВЖ',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Три бункера над печью ровно подают ПВЖ по всей её длине.',
'Slag tapping':'Выпуск шлака',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'Шлак непрерывно вытекает с западного конца. Его гранулируют и продают цементному заводу.',
'Hot-metal tapping':'Выпуск чугуна',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'Зелёный жидкий чугун льётся в чугуновоз. Чугуновозы везут его в кислородный конвертер.',
'Grinding robot':'Робот-зачистчик',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Робот счищает трещины и пятна шлака на заготовках, которые арка контроля пометила красным кольцом. Немного стали теряется, зато заготовка продаётся за полную цену.',
'Tundish superheat':'Перегрев в промковше',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'На сколько градусов сталь в промковше горячее точки затвердевания. Окно – 20–40 °C: холоднее – зарастают стаканы, горячее – ручей приходится замедлять. Подогрев промковша держит температуру ровной.',
'Loop':'Петля',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'Ручей выгибается вверх, когда идёт быстрее, чем его берут клети. Петля держит ручей и тогда, когда меняют валки.',
'Induction heater':'Индукционный нагрев',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Медные катушки ровно греют ручей электричеством до температуры прокатки – вместо газовой нагревательной печи.',
'Roll stands':'Прокатные клети',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Восемь клетей, по очереди горизонтальные и вертикальные, каждая со своим мотором. С каждым проходом стержень тоньше.',
'Inline quench':'Закалка в линии',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Сильное охлаждение водой даёт твёрдую корку и вязкую сердцевину – прочную арматуру без дорогих сплавов.',
'Laser and shear':'Лазер и ножницы',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Лазер измеряет размер, а летучие ножницы на ходу режут стержень по длине.',
'Bundler':'Вязальная машина',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Стержни собирают и связывают в пачки. С паспортом продукта каждая пачка получает QR-код.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Трансформаторы и выпрямитель превращают переменный ток в мощный постоянный, нужный ячейкам. Шины ведут его вдоль всего цеха.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Ячейки в ряд: в каждой руда растворена в ванне оксидов примерно при 1600 °C. Постоянный ток отделяет жидкую сталь на дне и кислород на аноде.',
'Tapping launder':'Сливной жёлоб',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Сталь выпускают из ячеек снизу в обогреваемый жёлоб, который ведёт её к передаточной тележке.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Портал едет вдоль цеха и сам меняет изношенные аноды. Пока анод меняют, ячейка стоит.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'Кислород с анодов собирают, сжимают и продают по трубопроводу – побочный продукт, который приносит деньги.',
'Ore-fines silo':'Бункер рудной мелочи',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'Тонко помолотая железная руда. Её вдувают в реактор сжатым воздухом.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Рудная мелочь падает сквозь дугу водородной плазмы от полого электрода и плазмотронов. Водород забирает кислород, а жидкая сталь собирается на дне.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'Из реактора выходит водяной пар. Конденсатор превращает его снова в воду, и она по трубам возвращается к электролизёрам – получается круг.',
'H₂ and water':'H₂ и вода',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'Водород из хранилища старого цеха ПВЖ идёт вниз к реактору, вода из конденсатора – обратно вверх к электролизёрам.',
'Dissolution tank':'Бак растворения',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'Тонко помолотую железную руду растворяют в горячей крепкой щёлочи. Насыщенный раствор качают в электролизные ванны.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Ряды электролизных ванн. Ток осаждает чистое железо пластинами на катодах – почти как на цинковом заводе.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Портальный робот достаёт готовые железные пластины из ванн и кладёт их на укладчик.',
'Plate stacker':'Укладчик пластин',
'The iron plates are stacked here until the plate wagons take them.':'Железные пластины лежат здесь, пока их не заберут вагонетки.',
'Transfer line':'Передаточная линия',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'Два пути: по одному едут полные, по другому возвращаются пустые. Линия идёт вверх мимо цехов и дальше по старым путям чугуновозов к стальцеху.',
'Furnace inlet':'Вход в печь',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Передаточная тележка сливает сталь по жёлобу в печь-миксер (или ссыпает пластины на питатель индукционной печи).',
'Plate magazine':'Магазин пластин',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Робот подаёт железные пластины из ванного цеха в индукционный промковш.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Пластины плавит индукция, и перед разливкой сталь остаётся горячей – без пламени и дуги.',
'Belt caster':'Ленточная машина',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'Сталь застывает между двумя водоохлаждаемыми стальными лентами, которые движутся вместе с ней. Машина намного меньше МНЛЗ и льёт гораздо быстрее.',
'In-line stands':'Клети в линии',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'Горячая полоса идёт прямо в клети – без нагревательной печи и без резки.',
'Laminar cooling':'Ламинарное охлаждение',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Водяные завесы плавно охлаждают полосу, чтобы перед смоткой сталь получила нужную структуру.',
'Down-coilers':'Моталки',
'The strip is wound into 25 t coils that go straight to export.':'Полосу сматывают в рулоны по 25 т, которые сразу идут на экспорт.',
'Coil track':'Путь для рулонов',
'Driverless cars take the coils along the edge of the works to the harbour.':'Тележки без водителя везут рулоны по краю завода в порт.',
'Maglev tube':'Труба маглева',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Капсулы парят на магнитах в трубе с низким давлением. Рулоны и космический груз едут по ней к терминалу.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Всё, что продаёт завод, грузят в капсулы и отправляют по трубе через море.',
'Launch pad':'Стартовая площадка',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Многоразовые челноки взлетают с припасами и возвращаются с грузом из космоса.',
'Hologram: the Moon base':'Голограмма: лунная база',
'The base shown live: the reactors that run light up.':'База вживую: работающие реакторы светятся.',
'Hologram: the asteroid':'Голограмма: астероид',
'The asteroid and the cutter drones shown live.':'Астероид и дроны-резчики вживую.',
'Earth':'Земля',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'Земля восходит над лунным горизонтом. Отсюда идут припасы, а туда – сталь.',
'The Moon':'Луна',
'The Moon base will stand here. Build it from the lunar operations room.':'Здесь будет лунная база. Построй её из лунной пультовой.',
'The Moon base':'Лунная база',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Экскаваторы возят реголит, а стеклянные купола плавят и разделяют его электричеством: железо и кремний на катоде, кислород на аноде. Энергию дают солнечные панели.',
'The iron-nickel asteroid':'Железоникелевый астероид',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Астероид почти из чистого металла. Дроны режут его лазерами.',
'The asteroid refinery':'Завод на астероиде',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'Магнитное кольцо отделяет металл от камня, индукционный модуль плавит его. Энергию дают солнечные крылья, а в конце и поле зеркал.',
'Space':'Космос',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Челноки, грузовые модули и буксиры летают между космопортом, Луной и астероидом.',
// ---- the same English, another word ----
'@TRYKK@TAP':'ЖМИ', // tap the pad
'@Automatisk@Automatic':'Авто',
'@Selges@Sold':'Продаётся',
'@fase§Holdeovn@Holding furnace':'Миксер',
'@fase§Cellehall@Cell hall':'Электролиз',
'@fase§Plasmareaktor@Plasma reactor':'Плазма',
'@fase§Karhall@Tank house':'Ванны',
'@fase§Båndstøping@Strip casting':'Литьё полосы',
'@fase§Endeløs valsing@Endless rolling':'Прокатка',
'@fase§Solspeil@Solar mirrors':'Зеркала',
'@kart§BÅNDOVN@CONVEYOR EAF':'С КОНВЕЙЕРОМ',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Здесь ещё никто не бывал.',
'Everything on the planets works 10 % faster':'Всё на планетах работает на 10% быстрее',
'Planets +10 %':'Планеты +10%',
'A quarter of the order is loaded · +10 {0} in the hold':'Погружена четверть заказа · +10 {0:gen} в трюме',
'Half of the order is loaded · +10 {0} in the hold':'Погружена половина заказа · +10 {0:gen} в трюме',
'Three quarters of the order is loaded · +10 {0} in the hold':'Погружено три четверти заказа · +10 {0:gen} в трюме',
'{0} are mounted on the ship!':'Установлено на корабль: {0}!',
'The shipyard is open!':'Верфь открыта!',
'Mars can build a ship as big as a city':'Марс может построить корабль размером с город',
'{0} is finished!':'{0}: готово!',
'The ship has reached the new home!':'Корабль долетел до нового дома!',
'Go to the ship and look':'Поднимись на корабль и посмотри',
'The ship has arrived at {0}':'Корабль прибыл: {0}',
'Launch the city ship?':'Запустить корабль-город?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'На борту {0} {0|человек|человека|человек}. Корабль покинет Марс и больше не вернётся.<br><b>Марс и Земля продолжат работать.</b> Между ними всеми можно летать, как и раньше.',
'Launch!':'Пуск!',
'+{0} {1} from the planet is in the hold':'В трюме +{0} {1:gen} с планеты',
'Star metal':'Звёздный металл',
'room for {0} people':'места на {0} {0|человека|человека|человек}',
'{0} h at {1} % while away':'{0} ч по {1}%, пока тебя нет',
'+{0} % forms':'+{0}% деталей',
'flights {0} % shorter':'полёты на {0}% короче',
'the ore robot comes along':'рудный робот летит с тобой',
'the ingot robot comes along':'робот для слитков летит с тобой',
'the loading robot comes along':'робот-погрузчик летит с тобой',
'machines start at level {0}':'машины начинают с уровня {0}',
'Welcome to {0}!':'{0}: добро пожаловать!',
'The steelworks':'Стальной завод',
'Order finished':'Заказ выполнен',
'Order {0} %':'Заказ {0}%',
'You are here':'Ты здесь',
'On the way to {0}':'В пути: {0}',
'At {0}':'На орбите: {0}',
'Ready to leave':'Готов к отлёту',
'{0} of 12 sections':'{0} из 12 секций',
'The city ship':'Корабль-город',
'{0} is ready!':'{0}: готово!',
'{0} comes up from the ground':'Теперь здесь добывают: {0}',
'Carry the ore to the furnace':'Неси руду в печь',
'Carry the glowing ingots to the press':'Неси раскалённые слитки к прессу',
'Load the {0} on the shuttle':'Грузи {0:acc} на челнок',
'{0}: a belt. Everything flows by itself now!':'{0}: это уже лента. Теперь всё идёт само!',
'{0}: faster robots':'{0}: роботы быстрее',
'{0}: a robot carries now':'{0}: теперь носит робот',
'A rich vein shines in the ground! Go and mark it':'В земле блестит богатая жила! Сходи и отметь её',
'A piece of a comet has landed! Fetch it':'Упал кусок кометы! Забери его',
'A trader has landed next to the shuttle':'Рядом с челноком сел торговец',
'Rich ore! Everything here works 2× for 2 minutes':'Богатая руда! Всё здесь работает ×2 целых 2 минуты',
'Metal from a comet: +5 {0}':'Металл из кометы: +5 {0:gen}',
'Everything here works 2× for 5 minutes':'Всё здесь работает ×2 целых 5 минут',
'+10 {0} in the hold':'+10 {0:gen} в трюме',
'{0} +2 levels':'{0} +2 уровня',
'A visiting trader':'Гость-торговец',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Они здесь уже давно и рады тебя видеть. Выбери подарок:',
'Extra crew':'Ещё люди',
'2× for 5 min':'×2 на 5 мин',
'A crate of metal':'Ящик металла',
'+10 in the hold':'+10 в трюм',
'Machine parts':'Детали машин',
'+2 levels':'+2 уровня',
'Goal: build the <b>city ship</b>':'Цель: построй <b>корабль-город</b>',
'Goal: <b>launch the city ship</b>':'Цель: <b>запусти корабль-город</b>',
'Everybody is aboard. Go up to the ship':'Все на борту. Поднимайся на корабль',
'People are moving aboard':'Люди переезжают на борт',
'{0} is printed · {1} left':'Печатается: {0} · осталось {1}',
'Print the next section: {0}':'Печатай следующую секцию: {0}',
'Saving for {0} · {1} steel':'Копим: {0} · {1} стали',
'{0} needs {1} rare metal':'{0}: нужно {1} редкого металла',
'Goal: <b>fly on</b>':'Цель: <b>лететь дальше</b>',
'Order: <b>{0} {1}</b>':'Заказ: <b>{0} · {1}</b>',
'Goal: build the <b>{0}</b>':'Цель: построить · <b>{0}</b>',
'Empty the backpack first':'Сначала освободи рюкзак',
'Carry crates here · {0} to go':'Неси ящики сюда · осталось {0}',
'Fetch crates at the shuttle':'Возьми ящики у челнока',
'Bring the glowing ingots to the press':'Отнеси раскалённые слитки к прессу',
'Load the shuttle':'Загрузи челнок',
'The order is finished. Go up to the ship':'Заказ выполнен. Поднимайся на корабль',
'A rich vein: 2× for 2 minutes':'Богатая жила: ×2 на 2 минуты',
'Fetch the metal from the comet':'Забери металл кометы',
'Meet the trader':'Встреться с торговцем',
'{0}: a robot that carries':'{0}: робот-носильщик',
'{0}: a belt':'{0}: лента',
'Fetch glowing ingots':'Возьми раскалённые слитки',
'Fetch ore':'Возьми руду',
'Saving for {0} · {1} {2}':'Копим: {0} · {1} {2:gen}',
'The robots do the rest, also while you are away':'Остальное сделают роботы, даже пока тебя нет',
'Year {0}':'{0} год',
'finished':'готово',
'{0} {1}/min':'{1} · {0}/мин',
'Crates':'Ящики',
'Everything for the first station. The shuttle brought them.':'Всё для первой станции. Их привёз челнок.',
'Dug out of the ground. Two loads become one ingot.':'Выкопано из земли. Из двух порций выходит один слиток.',
'Tip the ore in here.':'Высыпай руду сюда.',
'Glowing ingots':'Раскалённые слитки',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0} прямо из печи. Отнеси к прессу, пока слитки светятся.',
'Into the press':'В пресс',
'Put the glowing ingots here.':'Клади раскалённые слитки сюда.',
'Shaped by the press. The ship needs them.':'Сделано прессом. Это нужно кораблю.',
'Loading ramp':'Погрузочная рампа',
'Every form counts for the order, and gives you one {0} to build with here.':'Каждая деталь идёт в счёт заказа и приносит металл для стройки здесь: {0}.',
'The shuttle':'Челнок',
'It flies between the planet and the ship all day.':'Весь день летает между планетой и кораблём.',
'Up to the ship':'Наверх, на корабль',
'Stand still on the ring to fly up. The planet keeps working.':'Постой на кольце, чтобы взлететь. Планета продолжит работать.',
'The digger':'Копатель',
'Digs {0}.':'Добывает {0:acc}.',
'The furnace':'Печь',
'Melts {0} into glowing {1}.':'Плавит {0:acc}. На выходе раскалённый металл: {1}.',
'The press':'Пресс',
'Shapes glowing ingots into {0}.':'Прессует раскалённые слитки в {0:acc}.',
'A rich vein':'Богатая жила',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Сходи и отметь её. Тогда всё на планете 2 минуты работает ×2.',
'A piece of a comet':'Кусок кометы',
'Full of metal. Fetch it when you like.':'Полон металла. Забери, когда захочешь.',
'Stand on the ring and choose a gift.':'Встань на кольцо и выбери подарок.',
'Shipyard':'Верфь',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Здесь Марс строит корабль размером с город. Большие роботы печатают его секция за секцией, даже когда игра закрыта. Ещё одна секция может ждать в очереди.',
'Next: {0}.':'Дальше: {0}.',
'The ship has left':'Корабль улетел',
'next: {0} steel and {1} rare metal':'дальше: {0} стали и {1} редкого металла',
'Carry crates to the ring.':'Носи ящики к кольцу.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Сначала робот, потом роботы быстрее, потом лента, которая сама всё возит.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Каждый уровень: {0}. Каждый 10-й уровень удваивает результат. Стой на плитке, чтобы покупать дальше.',
'{0} of 3':'{0} из 3',
'next: {0} {1}':'дальше: {0} {1:gen}',
'Up to {0}':'До {0}',
'On the way to {0}!':'Летим: {0}!',
'Now you can improve the ship itself':'Теперь можно улучшать сам корабль',
'Years':'Годы',
'1880 to {0}':'1880 – {0}',
'Heats on Earth':'Плавок на Земле',
'Steel cast on Earth':'Стали разлито на Земле',
'Steel made on Mars':'Стали сделано на Марсе',
'People on Mars':'Жителей на Марсе',
'People aboard':'Людей на борту',
'Planets':'Планеты',
'Forms made on the way':'Деталей сделано в пути',
'{0} h':'{0} ч',
'Home':'Дом',
'Our journey':'Наш путь',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'Он начался в 1880 году с одной печи и тачки руды. А теперь вдоль берега, которого никто прежде не видел, зажигаются огни.',
'Thank you for building all of it.':'Спасибо тебе за всё, что построено.',
'The ship can stay here, or fly on to new planets.':'Корабль может остаться здесь или лететь дальше, к новым планетам.',
'A comet! +{0} steel and 4 rare metal':'Комета! +{0} стали и 4 редкого металла',
'A comet! +4 {0} in the hold':'Комета! +4 {0:gen} в трюме',
'Tap to go on':'Коснись, чтобы продолжить',
'{0}<br>Mars steel':'{0}<br>марсианской стали',
'{0} {1}<br>you have {2}':'{0} {1:gen}<br>у тебя {2}',
'Section {0} of 12: <b>{1}</b>':'Секция {0} из 12: <b>{1}</b>',
'{0} of 12 sections are finished':'Готово секций: {0} из 12',
'In line: <b>{0}</b>':'В очереди: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Дальше: <b>{0}</b> · {1} стали и {2} редкого металла, оплата на верфи на Марсе',
'The ship is finished!':'Корабль готов!',
'{0} people have moved aboard of {1}':'На борту уже {0} из {1} человек',
'{0} people have moved aboard':'На борту уже {0} {0|человек|человека|человек}',
'Launch the ship':'Запустить корабль',
'To the shipyard':'На верфь',
'Tap a part of the ship to see what it is.':'Коснись части корабля, чтобы узнать, что это.',
'Arrives in {0}':'Прибытие через {0}',
'Blue seas, green land, and the first lights along the shore.':'Синие моря, зелёная земля и первые огни вдоль берега.',
'Fly on to {0}':'Лететь дальше: {0}',
'In orbit: {0}':'На орбите: {0}',
'<b>{0}</b> are mounted: {1}':'Установлено: <b>{0}</b>. {1}',
'Down to {0}':'Вниз: {0}',
'Order: {0} of {1} {2}':'Заказ: {0} из {1} · {2}',
'Land on {0}':'Сесть: {0}',
'In the hold: {0}':'В трюме: {0}',
'In the hold: nothing yet. Planets fill it':'В трюме пока пусто. Его наполнят планеты',
'Close the ship view':'Закрыть вид корабля',
'Next: a robot':'Дальше: робот',
'Next: faster':'Дальше: быстрее',
'Next: a belt':'Дальше: лента',
'{0} is next in line':'Следующая в очереди: {0}',
'The yard prints: {0}':'Верфь печатает: {0}',
'Section {0} of 12':'Секция {0} из 12',
'READY TO LEAVE':'ГОТОВ К ОТЛЁТУ',
'people move aboard':'люди едут на борт',
'is printed now':'печатается',
'GO UP':'НАВЕРХ',
'The shipyard':'Верфь',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Марс жив, и здесь уже {0} {0|житель|жителя|жителей}. Теперь им хочется узнать, что там, дальше.<br><b>Построй корабль размером с город</b> из 12 секций. Роботы печатают их на верфи на юго-востоке, даже когда игра закрыта.',
'SHIP':'КОРАБЛЬ',
'PRESS':'ПРЕСС',
'LOAD':'ПОГРУЗКА',
'RICH VEIN':'ЖИЛА',
'COMET METAL':'КОМЕТА',
'TRADER':'ТОРГОВЕЦ',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Киль',
'The backbone, forty kilometres long.':'Хребет корабля длиной в сорок километров.',
'All of Mars works 20 % faster':'Весь Марс работает на 20% быстрее',
'Assembly dock':'Сборочный док',
'Shuttles and cranes that build the rest.':'Челноки и краны, которые строят остальное.',
'Sections are printed 25 % faster':'Секции печатаются на 25% быстрее',
'Star reactor':'Звёздный реактор',
'A small sun for heat and light.':'Маленькое солнце для тепла и света.',
'All of Mars works 25 % faster':'Весь Марс работает на 25% быстрее',
'Fuel tanks':'Топливные баки',
'Hydrogen for centuries.':'Водорода хватит на века.',
'Every flight is a quarter shorter':'Каждый полёт на четверть короче',
'First city ring':'Первое городское кольцо',
'It spins, so people can walk. Room for a million.':'Оно вращается, и люди могут ходить. Места на миллион.',
'Room for 1 million people. They start to move in':'Место для 1 миллиона человек. Они начинают переезжать',
'Farm ring':'Кольцо ферм',
'Fields, orchards and fish ponds under glass.':'Поля, сады и рыбные пруды под стеклом.',
'The planets work 2 hours longer while you are away':'Планеты работают без тебя на 2 часа дольше',
'Foundry deck':'Литейная палуба',
'Melts whatever the voyage finds.':'Переплавляет всё, что найдётся в пути.',
'The furnaces on the planets work 25 % faster':'Печи на планетах работают на 25% быстрее',
'Second city ring':'Второе городское кольцо',
'Streets, schools, parks and a lake.':'Улицы, школы, парки и озеро.',
'Room for 1.5 million more people':'Место ещё для 1,5 миллиона человек',
'Shuttle bay':'Ангар челноков',
'Carries people and metal between ship and planet.':'Возит людей и металл между кораблём и планетой.',
'Visitors come more often on the planets':'На планетах чаще бывают гости',
'Great dome':'Большой купол',
'A forest and a sky of its own.':'Свой лес и своё небо.',
'Room for half a million more people':'Место ещё для полумиллиона человек',
'Bow shield':'Носовой щит',
'Stops dust at a tenth of the speed of light.':'Держит удары пыли на одной десятой скорости света.',
'From here you can catch comets: tap them':'Отсюда можно ловить кометы: просто касайся их',
'Main engines':'Главные двигатели',
'Seven bells, each as wide as a town.':'Семь сопел, каждое шириной с городок.',
'The ship is ready to leave':'Корабль готов к отлёту',
'Titanium sand':'Титановый песок',
'Titanium':'Титан',
'Hull plates':'Плиты обшивки',
'Grey dunes under two moons.':'Серые дюны под двумя лунами.',
'Green copper ore':'Зелёная медная руда',
'Copper':'Медь',
'Cooling coils':'Змеевики охлаждения',
'Green cliffs and warm rain.':'Зелёные скалы и тёплый дождь.',
'Lithium ice':'Литиевый лёд',
'Lithium':'Литий',
'Power cells':'Батареи',
'An ocean under a roof of ice.':'Океан под ледяной крышей.',
'Tungsten rock':'Вольфрамовая порода',
'Tungsten':'Вольфрам',
'Engine bells':'Сопла двигателей',
'Rivers of lava. Only tungsten stays solid here.':'Реки лавы. Здесь твёрдым остаётся только вольфрам.',
'Crystal sand':'Хрустальный песок',
'Star glass':'Звёздное стекло',
'Star windows':'Звёздные окна',
'Crystal forests that sing in the wind.':'Хрустальные леса, которые поют на ветру.',
'Gold gravel':'Золотой гравий',
'Gold':'Золото',
'Sun sails':'Солнечные паруса',
'A small world that glitters in the light of three suns.':'Маленький мир, сверкающий в свете трёх солнц.',
'New home':'Новый дом',
'Blue seas, green land, and nobody there yet.':'Синие моря, зелёная земля – и пока ни души.',
'Loose sand. Easy to dig, easy to melt.':'Рыхлый песок. Легко копать, легко плавить.',
'Everything on the planets works 1.5× as fast':'Всё на планетах работает в 1,5 раза быстрее',
'Planets 1.5×':'Планеты 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'Дождь вымывает руду. Её много, но она мокрая и плавится медленно.',
'Furnaces on the planets work 2× as fast':'Печи на планетах работают в 2 раза быстрее',
'Furnaces 2×':'Печи 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'Лёд трудно копать, зато металл плавится почти сам.',
'Robots carry 2× as much, and you walk 25 % faster':'Роботы носят в 2 раза больше, а ты ходишь на 25% быстрее',
'Robots 2×, faster walk':'Роботы 2×, шаг быстрее',
'The lava heats the furnace. Tungsten is very hard to press.':'Лава греет печь. Вольфрам очень трудно прессовать.',
'Every flight takes half the time':'Каждый полёт вдвое короче',
'Flights ½':'Полёты ½',
'The glass must melt slowly to be clear.':'Стекло должно плавиться медленно, чтобы стать прозрачным.',
'Room for 2× as many people on the ship':'На корабле в 2 раза больше места для людей',
'Room 2×':'Место 2×',
'Gold is soft. The press flies through it.':'Золото мягкое. Пресс справляется с ним мгновенно.',
'Everything on the planets works 2× as fast':'Всё на планетах работает в 2 раза быстрее',
'Planets 2×':'Планеты 2×',
'Digger':'Копатель',
'Digs the ground day and night.':'Копает землю днём и ночью.',
'Melts the ore. Glowing ingots come out.':'Плавит руду. Выходят раскалённые слитки.',
'Press':'Пресс',
'Shapes the glowing ingots before they cool.':'Прессует раскалённые слитки, пока они не остыли.',
'From here the shuttle takes everything up to the ship.':'Отсюда челнок забирает всё наверх, на корабль.',
'more ingots':'больше слитков',
'more forms':'больше деталей',
'Ingot line':'Линия слитков',
'drives glowing ingots to the press':'возит раскалённые слитки к прессу',
'Loading line':'Линия погрузки',
'drives the forms to the shuttle':'возит детали к челноку',
'More people aboard means more hands: the planets work faster.':'Больше людей на борту – больше рук: планеты работают быстрее.',
'Farm':'Ферма',
'Good food for long shifts: the planets work longer and faster while you are away.':'Хорошая еда для долгих смен: планеты работают без тебя дольше и быстрее.',
'Foundry':'Литейная',
'Finer casting. Every ingot becomes more forms.':'Литьё точнее. Из каждого слитка выходит больше деталей.',
'Engines':'Двигатели',
'Shorter flights between the planets.':'Полёты между планетами короче.',
'Shuttles':'Челноки',
'Robots and machines come down with you and are ready when you land.':'Роботы и машины спускаются с тобой и готовы, как только ты сядешь.',
'Cobalt rock':'Кобальтовая порода',
'Cobalt':'Кобальт',
'Drill heads':'Буровые головки',
'Silver gravel':'Серебряный гравий',
'Silver':'Серебро',
'Mirrors':'Зеркала',
'Nickel sand':'Никелевый песок',
'Nickel':'Никель',
'Heat pipes':'Тепловые трубки',
'Chrome ore':'Хромовая руда',
'Chrome':'Хром',
'Bright armour':'Блестящая броня',
'Tin stone':'Оловянный камень',
'Tin':'Олово',
'Organ pipes':'Органные трубы',
'Platinum grains':'Крупицы платины',
'Platinum':'Платина',
'Sensors':'Датчики',
'Bismuth crystals':'Кристаллы висмута',
'Bismuth':'Висмут',
'Rainbow panels':'Радужные панели',
'Magnesium salt':'Магниевая соль',
'Magnesium':'Магний',
'Light frames':'Лёгкие рамы',
'Iridium dust':'Иридиевая пыль',
'Iridium':'Иридий',
'Star anchors':'Звёздные якоря',
'Zinc bloom':'Цинковые цветы',
'Zinc':'Цинк',
'Roof plates':'Листы кровли',
'Red plains and slow storms.':'Красные равнины и медленные бури.',
'Blue sand under a green sun.':'Синий песок под зелёным солнцем.',
'Black rock and white rivers of cloud.':'Чёрные скалы и белые реки облаков.',
'Pink dunes and warm evenings.':'Розовые дюны и тёплые вечера.',
'Yellow grass as far as you can see.':'Жёлтая трава до самого горизонта.',
'White salt and total silence.':'Белая соль и полная тишина.',
'Violet moss on every stone.':'Лиловый мох на каждом камне.',
'Copper red canyons, one inside the other.':'Медно-красные каньоны, один внутри другого.',
'A sea of teal glass.':'Море бирюзового стекла.',
}});
