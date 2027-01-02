/* tr. How to: docs/LANGUAGES.md · check: node tools-lang.mjs --check tr */
/* Glossary (informal sen, percent before the number: %30, nouns singular after a number), the same word everywhere:
   works/mill fabrika · plant tesis · melt shop çelikhane · ironworks ham demir tesisi · blast furnace yüksek fırın · hot metal (sıvı) ham demir · pig iron pik demir
   BOF LD konverteri · open hearth Siemens-Martin ocağı · EAF (elektrik) ark ocağı, EAO · conveyor EAF konveyörlü ark ocağı · electric pig-iron smelter elektrikli ham demir fırını
   electric smelting furnace elektrikli ergitme fırını · holding furnace bekletme fırını · induction furnace indüksiyon ocağı · shaft furnace şaft fırını · hot stoves hava sobaları
   steel furnace in general ocak · iron, reheating and DRI furnaces fırın · to melt ergitmek (ice: eritmek) · heat döküm · to tap döküm almak (the pad: DÖKÜM AL) · tapper ocakçı · charge şarj
   ladle pota · ladle furnace pota ocağı · ladle car pota arabası · ladle turret pota tareti · ladle stand pota sehpası · shroud koruma borusu · tundish tandiş
   caster sürekli döküm (makinesi) · strand (döküm) yolu, the steel in it kütük · mould (caster) kalıp · ingot mould kokil · ingot ingot · bottom pouring dipten döküm · bottom plate alt plaka
   runner bricks yolluk tuğlası · hot-top compound örtü tozu · billet kütük · superheat aşırı ısı · slag cüruf · slag pot cüruf potası · scrap hurda · scrap bucket sepet · scrap box kutu · charging box kasa
   crane vinç · conveyor konveyör · reheating tavlama, tav fırını · rolling mill haddehane · stand tezgah · quench su verme · loop luper · rebar inşaat demiri · wire rod filmaşin (kangal)
   rebar mesh çelik hasır · cut & bend kes-bük · rebar cage donatı kafesi · strip şerit · coil (strip) rulo · cell hall hücre salonu · tank house tank salonu · electrowinning elektrokazanım
   ore fines toz cevher · launder oluk · buy pad kare · switch şalter · desk masa · helper yardımcı · mothballed devre dışı · demolish yık · restart yeniden çalıştır · upgrade geliştirme · income gelir */
I18N.add('tr',{name:'Türkçe',beta:true,dec:',',tho:'.',plural:'none',forms:{},units:{min:'dk',h:'sa',s:'sn'},texts:{
// ---- names on the buy pads: two lines of about 12 letters; put \u00ad where a long word may break ----
'Carry more':'Daha çok taşı', // Større bæring
'Walk faster':'Daha hızlı yürü', // Raskere gange
'Scrap supply':'Hurda tedariği', // Skraptilførsel
'Scrap crane':'Hurda vinci', // Skrapkran
'Bigger scrap box':'Büyük hurda kutusu', // Større skrapkasse
'Scrap pile 2':'Hurda yığını 2', // Skraphaug 2
'Bigger magnet':'Büyük mıknatıs', // Større magnet
'Bucket preheating':'Sepet ön ısıtma', // Kurvforvarming
'Scrap sorting':'Hurda ayıklama', // Skrapsortering
'Bigger converter':'Büyük konverter', // Større konverter
'Stronger blowing engine':'Güçlü üfleyici', // Sterkere blåsemaskin
'Faster tapping':'Hızlı döküm alma', // Raskere tapping
'Tapper':'Ocakçı',
'Extra ladle':'Ek pota', // Ekstra øse
'Bigger slag pot':'Büyük cüruf potası', // Større slaggpotte
'Slag pot carrier':'Cüruf taşıyıcı', // Slaggbil
'Tap automation':'Otomatik döküm alma', // Tappeautomatikk
'Lime & dolomite':'Kireç ve dolomit', // Kalk og dolo
'Oxygen plant':'Oksijen tesisi', // Oksygenanlegg
'Door lance':'Kapı lansı', // Dørlanse
'Electrode crane':'Elektrot vinci', // Elektrodekran
'Coal injection':'Kömür enjeksiyonu', // Kullinjeksjon
'Bigger blast furnace':'Büyük yüksek fırın', // Større masovn
'Ore supply':'Cevher tedariği', // Malmtilførsel
'Ore crane':'Cevher vinci', // Malmkran
'Bigger skip':'Büyük skip', // Større skip
'Bigger torpedo car':'Büyük torpido vagonu', // Større torpedovogn
'Extra torpedo car':'Ek torpido vagonu', // Ekstra torpedovogn
'Coke plant':'Kok tesisi', // Koksverk
'Hot stoves':'Hava sobaları', // Cowpere
'Sinter plant':'Sinter tesisi', // Sinterverk
'Better metallurgy':'Daha iyi metalurji', // Bedre metallurgi
'Faster treatment':'Hızlı işlem', // Raskere behandling
'New ladle crane':'Yeni pota vinci', // Ny øsekran
'More moulds':'Daha çok kokil', // Flere kokiller
'Bigger moulds':'Büyük kokiller', // Større kokiller
'Faster solidi\u00adfication':'Hızlı katılaşma', // Raskere størkning
'Faster mould crane':'Hızlı kokil vinci', // Raskere kokillekran
'Runner-brick store':'Yolluk tuğlası deposu', // Kanalsteinlager
'Hot-top compound':'Örtü tozu', // Varmholdsmasse
'More strands':'Daha çok yol', // Flere strenger
'Casting speed':'Döküm hızı', // Støpefart
'Cutting torch':'Kesme şalo\u00adması', // Skjærebrenner
'Ladle turret (sequence)':'Pota tareti (sekans)', // Øsetårn (sekvens)
'Sales contract':'Satış sözleşmesi', // Salgsavtale
'Helper speed':'Yardımcı hızı', // Hjelperfart
'Helper capacity':'Yardımcı kapasitesi', // Hjelperkapasitet
'Night shift':'Gece vardiyası', // Nattskift
'Cleaning contract':'Temizlik sözleşmesi', // Renholdsavtale
'Shift supervisor':'Vardiya amiri', // Skiftleder
'Furnace capacity':'Fırın kapasitesi', // Ovnskapasitet
'Walking-beam furnace':'Yürüyen kirişli fırın', // Bjelkeovn
'Magnet crane':'Mıknatıslı vinç', // Magnetkran
'Hot charging':'Sıcak şarj', // Varminnsetting
'Rolling speed':'Haddeleme hızı', // Valsefart
'Slit rolling':'Yarma haddeleme', // Splittvalsing
'Roller table to cut & bend':'Kes-bük\'e rulo yolu', // Rullebane til klipp og bøy
'Quench capacity':'Su verme kapasitesi', // Bråkjølingskapasitet
'Finishing-block speed':'Bitirme bloğu hızı', // Finverksfart
'Cooling fans':'Soğutma fanları', // Kjølevifter
'Coil conveyor':'Kangal konveyörü', // Kveiletransport
'Welding speed':'Kaynak hızı', // Sveisefart
'Bending speed':'Bükme hızı', // Bøyefart
'Rail contract':'Demiryolu sözleşmesi', // Togavtale
'Shipping contract':'Deniz yolu sözleşmesi', // Kaiavtale
'Tundish heating':'Tandiş ısıtma', // Fordelervarme
'Slag detection':'Cüruf algılama', // Slaggvakt
'EM stirring':'EM karıştırma', // EM-omrøring
'High-speed strand':'Yüksek hızlı yol', // Hurtigstreng
'Inspection arch':'Kontrol kemeri', // Inspeksjonsbue
'Product passport':'Ürün pasaportu', // Produktpass
'Endless line':'Sonsuz hat', // Endeløs linje
'Line speed':'Hat hızı', // Linjefart
'Loop buffer':'Luper tamponu', // Sløyfebuffer
'Robot cell':'Robot hücresi', // Robotcelle
'Robot speed':'Robot hızı', // Robotfart
'Slag to cement':'Cüruftan çimento', // Slagg til sement
'District heating':'Bölgesel ısıtma', // Fjernvarme
'CO₂ capture':'CO₂ yakalama', // CO₂-fangst
'Digital twin':'Dijital ikiz', // Digital tvilling
'Electrolysers':'Elektro\u00adlizörler', // Elektrolysører
'H₂ storage':'H₂ deposu', // H₂-lager
'Bigger shaft furnace':'Büyük şaft fırını', // Større sjaktovn
'Pellet supply':'Pelet tedariği', // Pellettilførsel
'DRI conveyor':'DRI konveyörü', // DRI-bånd
'More power (MW)':'Daha çok güç (MW)', // Mer effekt (MW)
'Bigger torpedo cars':'Büyük torpido vagonları', // Større torpedovogner
'More cells':'Daha çok hücre', // Flere celler
'Rectifier':'Doğrultucu', // Likeretter
'Anode robot':'Anot robotu', // Anoderobot
'O₂ compressor':'O₂ kompresörü', // O₂-kompressor
'Bigger transfer ladle':'Büyük transfer potası', // Større overføringsøse
'Extra transfer car':'Ek transfer arabası', // Ekstra overføringsvogn
'Induction power':'İndüksiyon gücü', // Induksjonseffekt
'Plasma power (MW)':'Plazma gücü (MW)', // Plasmaeffekt (MW)
'More plasma torches':'Daha çok plazma torcu', // Flere plasmabrennere
'Ore fines supply':'Toz cevher tedariği', // Malmstøvtilførsel
'Steam condenser':'Buhar kondenseri', // Dampkondensator
'More tanks':'Daha çok tank', // Flere elektrolysekar
'Current density':'Akım yoğunluğu', // Strømtetthet
'Harvest robot':'Hasat robotu', // Høsterobot
'Belt speed':'Bant hızı', // Båndfart
'Induction tundish':'İndüksiyon tandişi', // Induksjonsfordeler
'Extra down-coiler':'Ek rulo sarıcı', // Ekstra haspel
'Thinner gauge':'Daha ince şerit', // Tynnere bånd
'Pod speed':'Kapsül hızı', // Kapselfart
'Tube vacuum':'Tüp vakumu', // Rørvakuum
'Launch cadence':'Fırlatma temposu', // Oppskytningstakt
'Solar arrays':'Güneş panelleri', // Solcellefelt
'Regolith excavators':'Regolit kazıcıları', // Regolittgravere
'More reactors':'Daha çok reaktör', // Flere reaktorer
'Cargo landers':'Kargo iniş araçları', // Lastelandere
'Cutting lasers':'Kesici lazerler', // Skjærelasere
'Magnetic separators':'Manyetik ayırıcılar', // Magnetseparatorer
'Induction melters':'İndüksiyon ergiticiler', // Induksjonssmelter
'Return tugs':'Dönüş römorkörleri', // Returslepere
'Wall injectors':'Duvar enjek\u00adtörleri', // Vegginjektorer
'Pellet plant':'Pelet tesisi', // Pelletverk
'More boxes':'Daha çok kasa', // Flere kasser
'Bigger furnace':'Büyük ocak', // Større ovn
'Stronger burners':'Güçlü brülörler', // Sterkere brennere
'Faster refining':'Hızlı arıtma', // Raskere raffinering
'Stronger O₂ lance':'Güçlü O₂ lansı', // Kraftigere O₂-lanse
'Bigger scrap bucket':'Büyük hurda sepeti', // Større skrapkurv
'More power':'Daha çok güç', // Mer effekt
'More power (MVA)':'Daha çok güç (MVA)', // Mer effekt (MVA)
'Bigger belt':'Büyük bant', // Større bånd
'Car speed':'Araba hızı', // Vognfart
'Car capacity':'Araba kapasitesi', // Vognkapasitet
'Faster conveyor':'Hızlı konveyör', // Raskere bånd
'Bigger plate wagons':'Büyük plaka vagonları', // Større platevogner
'Extra plate wagon':'Ek plaka vagonu', // Ekstra platevogn
'Ore helper':'Cevher yardımcısı', // Malmhjelper
'Scrap helper':'Hurda yardımcısı', // Skraphjelper
'Crane operator':'Vinç operatörü', // Kranfører
'Furnace helper':'Ocak yardımcısı', // Ovnshjelper
'Control-room operator':'Kumanda operatörü', // Kontrollromsoperatør
'Ingot helper':'İngot yardımcısı', // Blokkhjelper
'Teeming operator':'İngot operatörü', // Blokkoperatør
'Billet helper':'Kütük yardımcısı', // Emnehjelper
'Caster operator':'Döküm operatörü', // Strengoperatør
'Rolling-mill helper':'Haddehane yardımcısı', // Valseverkshjelper
'Mill operator':'Hadde operatörü', // Valseoperatør
'Quench helper':'Su verme yardımcısı', // Bråkjølingshjelper
'Quench operator':'Su verme operatörü', // Bråkjølingsoperatør
'Wire-rod helper':'Filmaşin yardımcısı', // Valstrådhjelper
'Wire-rod operator':'Filmaşin operatörü', // Valstrådoperatør
'Mesh helper':'Hasır yardımcısı', // Netthjelper
'Welding operator':'Kaynak operatörü', // Sveiseoperatør
'Bending helper':'Bükme yardımcısı', // Bøyehjelper
'Bending operator':'Bükme operatörü', // Bøyeoperatør
'DRI operator':'DRI operatörü', // DRI-operatør
'Cell operator':'Hücre operatörü', // Celleoperatør
'Plasma operator':'Plazma operatörü', // Plasmaoperatør
'Tank operator':'Tank operatörü', // Karoperatør
// ---- signs of the halls, in capitals ----
'SUPPLY · IRONMAKING':'TEDARİK · HAM DEMİR', // FORSYNING · RÅJERN
'IRONMAKING':'HAM DEMİR', // RÅJERNSVERK
'SCRAP YARD':'HURDA SAHASI', // SKRAPPLASS
'SUPPLY · FURNACE':'TEDARİK · OCAK', // FORSYNING · OVN
'MELT SHOP':'ÇELİKHANE', // SMELTEVERK / STÅLVERK
'LADLE FURNACE':'POTA OCAĞI', // ØSEOVN
'INGOT CASTING':'İNGOT DÖKÜM', // BLOKKSTØPING
'CONTINUOUS CASTER':'SÜREKLİ DÖKÜM', // STRANGGJUTING
'SALE':'SATIŞ', // SALG
'REHEATING':'TAVLAMA', // GJENNOMVARMING
'ROLLING MILL':'HADDEHANE', // VALSEVERK
'QUENCH LINE':'SU VERME', // BRÅKJØLING
'WIRE ROD':'FİLMAŞİN', // VALSTRÅD
'MESH WELDING':'HASIR KAYNAK', // NETTVERK
'SALE 2':'SATIŞ 2', // SALG 2
'CUT & BEND':'KES-BÜK', // KLIPP OG BØY
'SHIPPING':'SEVKİYAT', // UTLASTING
'RESERVE PLOT':'YEDEK ARSA', // RESERVETOMT
'CONTROL ROOM':'KUMANDA ODASI', // KONTROLLROM
'ENDLESS LINE':'SONSUZ HAT', // ENDELØS LINJE
'CASTING TECH':'DÖKÜM TEKNİĞİ', // STØPETEKNIKK
'BY-PRODUCTS':'YAN ÜRÜNLER', // BIPRODUKTER
'ROBOT CELLS':'ROBOT HÜCRELERİ', // ROBOTCELLER
'HYDROGEN DRI':'HİDROJENLİ DRI', // HYDROGEN-DRI
'ELECTRIC SMELTING FURNACE':'ELEKTRİKLİ ERGİTME FIRINI', // ELEKTRISK SMELTEOVN
'MOLTEN OXIDE ELECTROLYSIS':'ERGİMİŞ OKSİT ELEKTROLİZİ', // SMELTEELEKTROLYSE
'PLASMA REACTOR':'PLAZMA REAKTÖRÜ', // PLASMAREAKTOR
'ELECTROWINNING':'ELEKTROKAZANIM', // KALD ELEKTROLYSE
'STRIP CASTING':'ŞERİT DÖKÜM', // BÅNDSTØPING
'SPACEPORT':'UZAY LİMANI', // ROMHAVN
'LUNAR OPS':'AY OPERASYONU', // MÅNEDRIFT
'ASTEROID OPS':'ASTEROİT OPERASYONU', // ASTEROIDEDRIFT
'MAGLEV TERMINAL':'MAGLEV TERMİNALİ', // MAGLEV-TERMINAL
// ---- the works ----
'The furnace is waiting for scrap from the crane':'Ocak, vincin getireceği hurdayı bekliyor',
'Production':'Üretim', // tab§Produksjon
'2× income':'2× gelir', // tab§2× inntekt
'Stats':'Veriler', // tab§Statistikk
'Settings':'Ayarlar', // tab§Innstillinger
'Pads':'Kareler', // tab§Kjøpsruter
'Carrying {0}/{1}: {2}':'Taşınan {0}/{1}: {2}', // Bærer {0}/{1}: {2}
'Fix the bottleneck: {0} – {1}':'Darboğazı gider: {0} – {1}', // Fiks flaskehalsen: {0} – {1}
'Save up for {0}: {1} to go':'Para biriktir: {0} – {1} kaldı', // Spar til {0}: {1} igjen
'Thanks for watching!':'İzlediğin için teşekkürler!', // Takk for at du så videoen!
'<b>2× income for 10 minutes</b> is on.<br>The time left is shown in the menu.':'<b>10 dakika boyunca 2× gelir</b> açık.<br>Kalan süre menüde yazıyor.',
'Doubled!':'İkiye katlandı!', // Doblet!
'You got <b>+{0}</b> extra.<br>{1} in total while you were away.':'<b>+{0}</b> ekstra kazandın.<br>Sen yokken toplam {1}.',
'Welcome back':'Tekrar hoş geldin', // Velkommen tilbake
'While you were away the mill earned <b>{0}</b>.<br>Watch a short video to double it?':'Sen yokken fabrika <b>{0}</b> kazandı.<br>İkiye katlamak için kısa bir video izlemek ister misin?',
'▶ Double it':'▶ İkiye katla', // ▶ Doble
'+{0} · doubled!':'+{0} · ikiye katlandı!', // +{0} · doblet!
'The mill is complete':'Fabrika tamamlandı', // Verket er komplett
'170 years of steel – from Bessemer to electrowinning':'170 yıllık çelik: Bessemer\'den elektrokazanıma',
'Skip':'Geç', // Hopp over
'Heats':'Dökümler', // Charger
'Steel cast':'Dökülen çelik', // Stål støpt
'Products sold':'Satılan ürün', // Varer solgt
'CO₂ per tonne of steel':'Ton çelik başına CO₂', // CO₂ per tonn stål
'Mill no. {0}':'Fabrika no. {0}', // Verk nr. {0}
'Your steel mill':'Çelik fabrikan', // Ditt stålverk
'Keep running':'Devam et', // Fortsett
'The ending':'Final', // Avslutningen
'{0} h {1} min':'{0} sa {1} dk', // {0} t {1} min
'{0} min':'{0} dk',
'CO₂: {0} t per tonne of steel':'CO₂: ton çelik başına {0} t', // CO₂: {0} t per tonn stål
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050.':'Kurduğun bütün ocaklar hâlâ ayakta: 1880\'in Bessemer konverterinden 2050\'nin indüksiyon ocağına kadar.',
'Start a new mill and get <b>+{0} expertise</b>: all income becomes ×{1}.':'Yeni bir fabrika kur ve <b>+{0} uzmanlık</b> kazan: tüm gelir ×{1} olur.',
'Earn {0} in total to start a new mill.':'Yeni bir fabrika kurmak için toplam {0} kazan.', // Tjen {0} totalt for å starte et nytt verk.
'HOLDING FURNACE':'BEKLETME FIRINI', // HOLDEOVN
'INDUCTION FURNACE':'İNDÜKSİYON OCAĞI', // INDUKSJONSOVN
'Molten oxide electrolysis':'Ergimiş oksit elektrolizi', // Smelteelektrolyse
'Hydrogen plasma':'Hidrojen plazması', // Hydrogenplasma
'Low-temperature electrowinning':'Düşük sıcaklıkta elektrokazanım', // Kald elektrolyse
'Hydrogen plasma reactor':'Hidrojen plazma reaktörü', // Hydrogenplasma-reaktor
'Holding furnace':'Bekletme fırını', // Holdeovn / fase§Holdeovn
'Induction furnace':'İndüksiyon ocağı', // Induksjonsovn
'Cell hall':'Hücre salonu', // Cellehall / fase§Cellehall
'Plasma reactor':'Plazma reaktörü', // Plasmareaktor / fase§Plasmareaktor
'Tank house':'Tank salonu', // Karhall / fase§Karhall
'≈6 s':'≈6 sn',
'HOLDING':'BEKLETME', // kart§HOLDEOVN
'INDUCTION':'İNDÜKSİYON', // kart§INDUKSJON
'Induction':'İndüksiyon', // fase§Induksjonsovn
'A long hall of electrolysis cells: direct current splits iron ore into liquid steel and oxygen.':'Uzun bir elektroliz hücreleri salonu: doğru akım, demir cevherini sıvı çelik ve oksijene ayırır.',
'An induction furnace in the melt shop takes the steel from the cell hall and taps it into the casting ladles. The LD converter is laid down.':'Çelikhanedeki indüksiyon ocağı, hücre salonundan gelen çeliği alıp döküm potalarına boşaltır. LD konverteri devre dışı kalır.',
'Ore fines are blown into an arc of hydrogen plasma: liquid steel and water vapour. Restart the electrolysers for the hydrogen.':'Toz cevher, hidrojen plazması arkına üflenir: sıvı çelik ve su buharı çıkar. Hidrojen için elektrolizörleri yeniden çalıştır.',
'Iron is deposited as plates in warm tanks. Robots harvest the plates; they are melted in an induction furnace.':'Demir, ılık tanklarda plaka hâlinde birikir. Robotlar plakaları toplar; plakalar indüksiyon ocağında ergitilir.',
'The holding furnace is rebuilt into a powerful induction furnace that melts the iron plates from the tank house.':'Bekletme fırını, tank salonundan gelen demir plakaları ergiten güçlü bir indüksiyon ocağına dönüştürülür.',
'Iron plates':'Demir plakalar', // Jernplater
'Oxygen':'Oksijen', // Oksygen
'cells':'hücre', // celler
'% running':'% çalışıyor', // % i drift
'O₂ price ×{0}':'O₂ fiyatı ×{0}', // O₂-pris ×{0}
'torches':'torç', // brennere
'+{0} % ore fines':'+%{0} toz cevher', // +{0} % malmstøv
'% water back':'% su geri dönüyor', // % vann tilbake
'tanks':'tank', // kar
'+{0} % plates':'+%{0} plaka', // +{0} % plater
'Resting – steel is made from ore':'Dinleniyor: çelik cevherden üretiliyor', // Hviler – stålet lages av malm
'Resting – no lime or coal needed':'Dinleniyor: kireç ve kömüre gerek yok', // Hviler – ingen kalk eller kull trengs
'{0} t/min H₂ to the plasma reactor':'Plazma reaktörüne {0} t/dk H₂', // {0} t/min H₂ til plasmareaktoren
'Filled by the {0} · {1} t/min':'Kaynak: {0} · {1} t/dk', // Fylles fra {0} · {1} t/min
'cell hall':'hücre salonu', // cellehallen
'plasma reactor':'plazma reaktörü', // plasmareaktoren
'tank house':'tank salonu', // karhallen
'Waiting for plates':'Plaka bekleniyor', // Venter på plater
'The plate stack is full':'Plaka istifi dolu', // Platestabelen er full
'{0} t/min plates · {1} tanks':'{0} t/dk plaka · {1} tank', // {0} t/min plater · {1} kar
'Bottleneck: transfer cars':'Darboğaz: transfer arabaları', // Flaskehals: overføringsvogner
'Waiting for the melt shop':'Çelikhane bekleniyor', // Venter på stålverket
'Bottleneck: ore fines':'Darboğaz: toz cevher', // Flaskehals: malmstøv
'Bottleneck: hydrogen':'Darboğaz: hidrojen', // Flaskehals: hydrogen
'{0} t/min steel · {1} cells':'{0} t/dk çelik · {1} hücre', // {0} t/min stål · {1} celler
'{0} t/min steel · {1} MW':'{0} t/dk çelik · {1} MW', // {0} t/min stål · {1} MW
'{0} t of steel left in the old line is cast into ingots':'Eski hatta kalan {0} t çelik ingot olarak dökülüyor',
'{0} is laid down – demolish it or leave it':'{0} devre dışı: yık ya da dursun', // {0} er lagt ned – riv det eller la det stå
'The hydrogen goes to the plasma reactor – the steam is condensed and the water returns to the electrolysers':'Hidrojen plazma reaktörüne gidiyor; buhar yoğuşturulup su olarak elektrolizörlere dönüyor',
'Cells':'Hücreler', // Celler
'{0} of {1} · {2} kA':'{0} / {1} · {2} kA', // {0} av {1} · {2} kA
'Anode change':'Anot değişimi', // Anodebytte
'{0} % running':'%{0} çalışıyor', // {0} % i drift
'{0} t/min sold':'{0} t/dk satılıyor', // {0} t/min solgt
'{0} MW · {1} torches':'{0} MW · {1} torç', // {0} MW · {1} brennere
'Ore fines':'Toz cevher', // Malmstøv
'Water back':'Geri dönen su', // Vann tilbake
'Tanks':'Tanklar', // Kar
'Harvest':'Hasat', // Høsting
'{0} t/min':'{0} t/dk',
'On the cathodes':'Katotlarda', // På katodene
'Cars':'Arabalar', // Vogner
'{0} kA per cell':'Hücre başına {0} kA', // {0} kA per celle
'{0} t in the launder':'Olukta {0} t', // {0} t i renna
'{0} % of the time running':'Sürenin %{0} kadarı çalışıyor', // {0} % av tiden i drift
'{0} t/min O₂':'{0} t/dk O₂',
'{0} t/min in':'{0} t/dk giriş', // {0} t/min inn
'{0} % water back':'%{0} su geri dönüyor', // {0} % vann tilbake
'{0} t/min H₂':'{0} t/dk H₂',
'{0} t':'{0} t',
'Plate bin {0}/{1} t':'Plaka deposu {0}/{1} t', // Platebinge {0}/{1} t
'Bottleneck: water for the electrolysis':'Darboğaz: elektroliz suyu', // Flaskehals: vann til elektrolysen
'Bottleneck: plate wagons':'Darboğaz: plaka vagonları', // Flaskehals: platevogner
'Ready – waiting for the holding furnace':'Hazır: bekletme fırınını bekliyor', // Klar – venter på holdeovnen
'Ready – restart the electrolysers':'Hazır: elektrolizörleri yeniden çalıştır', // Klar – start elektrolysørene
'Ready – waiting for the induction furnace':'Hazır: indüksiyon ocağını bekliyor', // Klar – venter på induksjonsovnen
'Bottleneck: harvest robot':'Darboğaz: hasat robotu', // Flaskehals: høsterobot
'Bottleneck: electrolysis tanks':'Darboğaz: elektroliz tankları', // Flaskehals: elektrolysekar
'{0} is demolished – no free reserve plot':'{0} yıkıldı: boş yedek arsa yok', // {0} er revet – ingen ledig reservetomt
'You run the cell hall from the desk (+10 % current)':'Hücre salonunu masadan sen yönetiyorsun (+%10 akım)',
'You run the plasma reactor from the desk (+10 % power)':'Plazma reaktörünü masadan sen yönetiyorsun (+%10 güç)',
'You run the tank house from the desk (+10 % current)':'Tank salonunu masadan sen yönetiyorsun (+%10 akım)',
'The plasma reactor needs hydrogen: restart the electrolysers in the old DRI plant.':'Plazma reaktörüne hidrojen gerekiyor: eski DRI tesisindeki elektrolizörleri yeniden çalıştır.',
'Steel from ore and electricity':'Cevher ve elektrikten çelik', // Stål av malm og strøm
'The cell hall splits iron ore with direct current: liquid steel collects at the bottom of the cells, oxygen rises at the anodes and is sold.':'Hücre salonu demir cevherini doğru akımla ayrıştırır: sıvı çelik hücrelerin dibinde toplanır, oksijen anotlardan yükselir ve satılır.',
'Transfer cars take the steel to an induction holding furnace in the melt shop, which taps it into the casting ladles. Buy more cells and more current.':'Transfer arabaları çeliği çelikhanedeki indüksiyonlu bekletme fırınına taşır; fırın da onu döküm potalarına boşaltır. Daha çok hücre ve akım satın al.',
'The LD converter, the smelting furnace and the DRI plant are laid down. Tap to close.':'LD konverteri, ergitme fırını ve DRI tesisi devre dışı kaldı. Kapatmak için dokun.',
'Ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel – out come liquid steel and water vapour.':'Toz cevher, hidrojen plazması arkına üflenir. İndirgeme ve ergitme aynı kapta olur; sıvı çelik ve su buharı çıkar.',
'The electrolysers in the old DRI plant make the hydrogen. The steam condenser turns the water vapour back into water and sends it back – a circle you can see.':'Hidrojeni eski DRI tesisindeki elektrolizörler üretir. Buhar kondenseri su buharını yeniden suya çevirip geri yollar: gözle görebileceğin bir döngü.',
'The cell hall is laid down. Tap to close.':'Hücre salonu devre dışı kaldı. Kapatmak için dokun.', // Cellehallen er lagt ned. Trykk for å lukke.
'Iron ore is dissolved in a caustic bath at about 110 °C, and the current deposits pure iron as plates on the cathodes. Robots harvest the plates.':'Demir cevheri yaklaşık 110 °C\'lik kostik banyoda çözünür, akım da saf demiri katotlarda plaka olarak biriktirir. Plakaları robotlar toplar.',
'Plate wagons take the plates to the melt shop, where the holding furnace is now a powerful induction furnace that melts them. Now the furnace is the bottleneck.':'Plaka vagonları plakaları çelikhaneye taşır. Bekletme fırını artık onları ergiten güçlü bir indüksiyon ocağı. Şimdi darboğaz ocağın kendisi.',
'The plasma reactor and the DRI plant are laid down. Tap to close.':'Plazma reaktörü ve DRI tesisi devre dışı kaldı. Kapatmak için dokun.',
'Income <b>{0}</b> · Liquid steel <b>{1} t/min</b>':'Gelir <b>{0}</b> · Sıvı çelik <b>{1} t/dk</b>',
'STEEL?':'ÇELİK?', // STÅL?
'FILLING':'DOLUYOR', // FYLLES
'PLATES?':'PLAKA?', // PLATER?
'Hydrogen DRI':'Hidrojenli DRI', // Hydrogen-DRI
'DRI CONVEYOR EAF':'DRI\'LI KONVEYÖRLÜ OCAK', // DRI-BÅNDOVN
'DRI EAF':'DRI OCAĞI', // kart§DRI-BÅNDOVN
'Electric smelting':'Elektrikli ergitme', // Elektrisk smelteovn
'Electric smelting furnace':'Elektrikli ergitme fırını', // bygg§Elektrisk smelteovn
'Hydrogen DRI plant':'Hidrojenli DRI tesisi', // Hydrogen-DRI-anlegg
'Smelting furnace':'Ergitme fırını', // El. smelteovn
'Electrolysis makes hydrogen that reduces iron-ore pellets to DRI. Hot DRI is fed into the conveyor furnace.':'Elektroliz, demir cevheri peletlerini DRI\'ya indirgeyen hidrojeni üretir. Sıcak DRI konveyörlü ocağa beslenir.',
'Melts DRI into green hot metal. Restart the LD converter to refine it.':'DRI\'yı yeşil sıvı ham demire çevirir. Arıtmak için LD konverterini yeniden çalıştır.',
'Bigger rock cavern':'Büyük kaya mağarası', // Større fjellhall
'DRI share':'DRI payı', // DRI-andel
'Pellet type':'Pelet türü', // Pellettype
'BF grade':'YF tipi', // sw§Masovn
'DR grade':'DR tipi', // sw§DR-grad
'Blast-furnace pellets':'Yüksek fırın peleti', // Masovnspellets
'DR-grade pellets':'DR tipi pelet', // DR-pellets
'Blast-furnace pellets (cheaper)':'Yüksek fırın peleti (daha ucuz)', // Masovnspellets (billigere)
'Rock cavern: ×{0} storage':'Kaya mağarası: ×{0} depo', // Fjellhall: ×{0} lager
't H₂':'t H₂',
't/min':'t/dk',
'+{0}% pellets':'+%{0} pelet', // +{0} % pellets
'Bottleneck: electrolysis':'Darboğaz: elektroliz', // Flaskehals: elektrolyse
'Bottleneck: H₂ storage':'Darboğaz: H₂ deposu', // Flaskehals: H₂-lager
'Bottleneck: shaft furnace':'Darboğaz: şaft fırını', // Flaskehals: sjaktovn
'Bottleneck: pellet supply':'Darboğaz: pelet tedariği', // Flaskehals: pellettilførsel
'Bottleneck: DRI conveyor':'Darboğaz: DRI konveyörü', // Flaskehals: DRI-bånd
'DRI bin full':'DRI deposu dolu', // DRI-lageret er fullt
'{0} t/min DRI · {1}% of the charge':'{0} t/dk DRI · şarjın %{1} kadarı', // {0} t/min DRI · {1} % i chargen
'{0} t/min DRI':'{0} t/dk DRI',
'Waiting for the LD converter':'LD konverteri bekleniyor', // Venter på LD-konverteren
'Bottleneck: furnace power (MW)':'Darboğaz: fırın gücü (MW)', // Flaskehals: ovnseffekt (MW)
'Waiting for DRI':'DRI bekleniyor', // Venter på DRI
'Green hot metal from the electric smelting furnace goes by torpedo car to the converter':'Elektrikli ergitme fırınının yeşil sıvı ham demiri konvertere torpido vagonuyla gidiyor',
'The scrap on the conveyor goes back to the scrap yard':'Konveyördeki hurda, hurda sahasına geri dönüyor',
'Rebuild':'Yeniden kur', // Bygg opp igjen
'Goal: <span>{0}</span> – step on the pad':'Hedef: <span>{0}</span> – kareye bas', // Mål: <span>{0}</span> – gå på ruta
'The electric smelting furnace needs the converter: green hot metal goes by torpedo car to the LD converter.':'Elektrikli ergitme fırınına konverter gerekiyor: yeşil sıvı ham demir LD konverterine torpido vagonuyla gider.',
'Hydrogen replaces coal':'Kömürün yerini hidrojen alıyor', // Hydrogen erstatter kull
'Electrolysers make hydrogen. In the shaft furnace the hydrogen reduces iron-ore pellets to sponge iron (DRI) – the stack lets out water vapour, not CO₂.':'Elektrolizörler hidrojen üretir. Şaft fırınında hidrojen, demir cevheri peletlerini sünger demire (DRI) indirger; bacadan CO₂ değil su buharı çıkar.',
'Hot DRI rides a gallery conveyor to the charging conveyor and mixes with the scrap. More DRI gives cleaner steel and lower CO₂ (a better green price), but needs more power and lime. Set the share on the switch.':'Sıcak DRI, galeri konveyörüyle şarj konveyörüne gelip hurdayla karışır. Daha çok DRI daha temiz çelik ve daha düşük CO₂ (daha iyi yeşil fiyat) demek ama daha çok güç ve kireç ister. Payı şalterden ayarla.',
'The plant is run from the desk in the DRI plant. Tap to close.':'Tesis, DRI tesisindeki masadan yönetilir. Kapatmak için dokun.',
'Electric smelting furnace + LD converter':'Elektrikli ergitme fırını + LD konverteri', // Elektrisk smelteovn + LD-konverter
'The electric smelting furnace melts DRI into green hot metal with six electrodes in a row. The slag runs out continuously at one end and is sold to the cement works.':'Elektrikli ergitme fırını, yan yana altı elektrotla DRI\'yı yeşil sıvı ham demire çevirir. Cüruf bir uçtan sürekli akar ve çimento fabrikasına satılır.',
'The LD converter is running again: torpedo cars bring it the hot metal, and it blows it into steel with a little scrap – just like before. Cheaper pellets work now too.':'LD konverteri yeniden çalışıyor: torpido vagonları ona sıvı ham demiri getirir, o da biraz hurdayla üfleyip çeliğe çevirir, tıpkı eskisi gibi. Artık ucuz peletler de iş görür.',
'The conveyor furnace is mothballed on a reserve plot. Tap to close.':'Konveyörlü ocak yedek arsada devre dışı bekliyor. Kapatmak için dokun.',
'the shaft furnace':'şaft fırını', // sjaktovnen
'You run the shaft furnace from the desk (+10% DRI)':'Şaft fırınını masadan sen yönetiyorsun (+%10 DRI)',
'Pellet yard':'Pelet sahası', // Pelletlager
'Hydrogen':'Hidrojen',
'Shaft furnace':'Şaft fırını', // Sjaktovn
'Pellets':'Pelet',
'DRI (sponge iron)':'DRI (sünger demir)', // DRI (jernsvamp)
'Electrolysis':'Elektroliz', // Elektrolyse
'{0} MW · {1} t H₂/min':'{0} MW · {1} t H₂/dk',
'{0}/{1} t · flow {2} t/min':'{0}/{1} t · akış {2} t/dk', // {0}/{1} t · uttak {2} t/min
'{0}/{1} t · {2} t/min in':'{0}/{1} t · {2} t/dk giriş', // {0}/{1} t · {2} t/min inn
'Grade':'Kalite', // Kvalitet
'DRI bin':'DRI deposu', // DRI-lager
'{0}% (set {1}%)':'%{0} (ayar %{1})', // {0} % (satt {1} %)
'CO₂':'=',
'{0} t/t steel':'{0} t/t çelik', // {0} t/t stål
'Power':'Güç', // Effekt
'{0} MW · {1} t/min hot metal':'{0} MW · {1} t/dk ham demir', // {0} MW · {1} t/min råjern
'Torpedo cars':'Torpido vagonları', // Torpedovogner
'{0} × {1} t':'{0} × {1} t',
'store full':'depo dolu', // lageret er fullt
'{0}/{1} t H₂ · flow {2} t/min':'{0}/{1} t H₂ · akış {2} t/dk', // {0}/{1} t H₂ · uttak {2} t/min
'{0} of {1} t/min DRI':'{0} / {1} t/dk DRI', // {0} av {1} t/min DRI
'DRI share {0}%':'DRI payı %{0}', // DRI-andel {0} %
'{0} t in the furnace':'Fırında {0} t', // {0} t i ovnen
'Endless rebar':'Sonsuz inşaat demiri', // Endeløs armering
'Rebar cage':'Donatı kafesi', // Armeringskurv
'endless rebar':'sonsuz inşaat demiri', // endeløs armering
'rebar cages':'donatı kafesi', // armeringskurver
'Rebar cages':'Donatı kafesleri', // Armeringskurver
'Straight bars':'Düz çubuklar', // Rette stenger
'Robot cells':'Robot hücreleri', // Robotceller
'By-products':'Yan ürünler', // Biprodukter
'Cu {0} → {1} %':'Cu %{0} → %{1}',
'Steadier superheat':'Daha dengeli aşırı ısı', // Jevnere overheting
'Fewer defects':'Daha az kusur', // Færre feilemner
'Finds and grinds defects':'Kusurları bulur ve taşlar', // Finner og sliper feil
'Green price +{0} %':'Yeşil fiyat +%{0}', // Grønn pris +{0} %
'Cast straight to rebar':'Doğrudan inşaat demirine döküm', // Støp rett til armering
'Bends and welds cages':'Kafes büker ve kaynaklar', // Bøyer og sveiser kurver
'Slag price ×{0}':'Cüruf fiyatı ×{0}', // Slaggpris ×{0}
'Furnace heat becomes income':'Ocak ısısı gelire dönüşür', // Varme fra ovnen blir inntekt
't CO₂/t':'=',
'Ready for the endless line':'Sonsuz hat için hazır', // Klar for endeløs linje
'The line comes with the UHP furnace':'Hat, UHP ocağıyla birlikte gelir', // Linja kommer med UHP-ovnen
'Waiting for the strand':'Kütük bekleniyor', // Venter på strengen
'Roll change – the loop takes the strand':'Merdane değişimi: kütüğü luper tutuyor', // Valsebytte – sløyfa tar strengen
'Strand faster than the stands – {0} % cut':'Kütük tezgahlardan hızlı: %{0} kesiliyor', // Strengen går fortere enn valsene – {0} % kappes
'Tundish too hot – lower casting speed':'Tandiş çok sıcak: döküm hızı düşük', // For varmt i fordeleren – lavere støpefart
'Too cold – nozzles clogging':'Çok soğuk: nozullar tıkanıyor', // For kaldt – dysene gror igjen
'Superheat {0} °C · {1} % defects':'Aşırı ısı {0} °C · %{1} kusur', // Overheting {0} °C · {1} % feil
'ΔT {0} °C':'=',
'New order from a construction site – deliver within {0} min for a bonus':'Bir şantiyeden yeni sipariş: {0} dk içinde teslim et, primi kap',
'Order delivered! Bonus +{0}':'Sipariş teslim edildi! Prim +{0}', // Ordren er levert! Bonus +{0}
'The order expired – no penalty':'Siparişin süresi doldu, ceza yok', // Ordren gikk ut – ingen straff
'The bottom strand now runs straight into the endless line – no cutting, cooling bed or reheating furnace.':'En alttaki yol artık doğrudan sonsuz hatta akıyor: kesme, soğutma yatağı ve tav fırını yok.',
'Endless rebar → robot cells':'Sonsuz inşaat demiri → robot hücreleri', // Endeløs armering → robotceller
'Site order #{0}':'Şantiye siparişi #{0}', // Byggeplassordre #{0}
'Bonus {0}':'Prim {0}',
'Delivered! +{0}':'Teslim edildi! +{0}', // Levert! +{0}
'Expired – no penalty':'Süre doldu, ceza yok', // Gikk ut – ingen straff
'{0}/{1} t':'{0}/{1} t',
'CO₂ per tonne':'Ton başına CO₂', // CO₂ per tonn
'{0} t CO₂/t steel':'{0} t CO₂/t çelik', // {0} t CO₂/t stål
'Green price':'Yeşil fiyat', // Grønn pris
'Billet defects':'Kütük kusurları', // Emnefeil
'Superheat':'Aşırı ısı', // Overheting
'Copper in the scrap':'Hurdadaki bakır', // Kobber i skrapet
'Orders delivered':'Teslim edilen sipariş', // Ordre levert
'{0} ground':'{0} taşlandı', // {0} slipt
'Strand {0} · stands {1} t/min · loop {2} %':'Yol {0} · tezgahlar {1} t/dk · luper %{2}', // Strengfart {0} · valser {1} t/min · sløyfe {2} %
'{0} % to billets':'%{0} kütüğe', // {0} % til emner
'Tundish {0} °C · window 20–40 °C':'Tandiş {0} °C · aralık 20–40 °C', // Fordeler {0} °C · vindu 20–40 °C
'{0} % defects':'%{0} kusur', // {0} % feil
'CO₂ {0} t/t · green price ×{1}':'CO₂ {0} t/t · yeşil fiyat ×{1}', // CO₂ {0} t/t · grønn pris ×{1}
'Cu {0} % · price ×{1}':'Cu %{0} · fiyat ×{1}', // Cu {0} % · pris ×{1}
'{0} from by-products':'Yan ürünlerden {0}', // {0} i biprodukter
'Income ×{0}':'Gelir ×{0}', // Inntekt ×{0}
'{0} queued':'{0} sırada', // {0} i kø
'Ironworks':'Ham demir tesisi', // Råjernsverk
'{0} demolished · +{1} t scrap to the scrap yard':'{0} yıkıldı · hurda sahasına +{1} t hurda',
'{0} is restarted':'{0} yeniden çalışıyor', // {0} startes igjen
'Demolish':'Yık', // Riv
'Restart':'Yeniden çalıştır', // Start igjen
'+{0} t scrap':'+{0} t hurda', // +{0} t skrap
'Needed now':'Şimdi gerekli', // Trengs nå
'Locked':'Kilitli', // Låst
'Locked – a later furnace needs it':'Kilitli: ileride bir ocak buna ihtiyaç duyacak', // Låst – en senere ovn trenger den
'{0} is mothballed on a reserve plot – demolish it or leave it standing':'{0} yedek arsada devre dışı: yık ya da dursun',
'{0} pig iron sold · +{1}':'{0} pik demir satıldı · +{1}', // {0} masseljern solgt · +{1}
'Go to the control room and run the furnace yourself (+10 % power)':'Kumanda odasına git ve ocağı kendin yönet (+%10 güç)',
'the furnace':'ocak', // ovnen
'the caster':'döküm makinesi', // strengen
'The automation takes over again':'Otomasyon yeniden devrede', // Automatikken tar over igjen
'You run the furnace from the desk (+10 % power, taps at once)':'Ocağı masadan sen yönetiyorsun (+%10 güç, hemen döküm alır)',
'You run the caster from the desk (+15 % casting speed)':'Döküm makinesini masadan sen yönetiyorsun (+%15 döküm hızı)',
'From now on the plant runs from control rooms':'Artık fabrika kumanda odalarından yönetiliyor', // Fra nå av styres verket fra kontrollrom
'Cranes, conveyors and transport cars move scrap, slag, billets and finished products. Nobody carries any more.':'Hurdayı, cürufu, kütükleri ve bitmiş ürünleri vinçler, konveyörler ve taşıma arabaları taşır. Artık kimse elinde yük taşımıyor.',
'Your helpers become operators at the desks. You walk between the desks and take over the furnace, the caster or a crane by tapping its desk – upgrades are still bought on the pads.':'Yardımcıların masalarda operatör oluyor. Sen masalar arasında dolaşırsın; bir masaya dokununca ocağı, döküm makinesini ya da bir vinci devralırsın. Geliştirmeler yine karelerden alınır.',
'The old plant is still standing, mothballed. Tap to close.':'Eski tesis hâlâ yerinde, devre dışı. Kapatmak için dokun.',
'MOTHBALLED':'DEVRE DIŞI', // LAGT NED
'FURNACE':'OCAK', // OVN
'LADLE CRANE':'POTA VİNCİ', // ØSEKRAN
'CASTER':'DÖKÜM', // STRENG
'CRANE PULPIT':'VİNÇ KABİNİ', // KRANPULT
'DESK':'MASA', // PULT
'LOCKED':'KİLİTLİ', // LÅST
'Operators {0} of {1}':'Operatör {0} / {1}', // Operatører {0} av {1}
'{0} cars at {1}':'{0} araba · {1}', // {0} vogner ved {1}
'load {0} pcs':'yük {0} adet', // last {0} stk
'upkeep {0}':'bakım {0}', // vedlikehold {0}
'Locked · no furnace needs it yet':'Kilitli · henüz hiçbir ocak istemiyor', // Låst · ingen ovn trenger den ennå
'{0} operators':'{0} operatör', // {0} operatører
'You are in control':'Kontrol sende', // Du styrer
'Automatic':'Otomatik', // Automatikk / Automatisk
'Mothballed: {0} · upkeep {1}':'Devre dışı: {0} · bakım {1}', // Lagt ned: {0} · vedlikehold {1}
'CHUTE':'OLUK', // SJAKT
'charging crane':'şarj vinci', // chargeringskran
'Bottleneck: charging conveyor':'Darboğaz: şarj konveyörü', // Flaskehals: chargeringsbåndet
'Bottleneck: charging crane':'Darboğaz: şarj vinci', // Flaskehals: chargeringskranen
'Bottleneck: scrap supply':'Darboğaz: hurda tedariği', // Flaskehals: skraptilførsel
'The charging crane lays the scrap along the whole charging section – nobody needs to carry scrap.':'Şarj vinci hurdayı şarj bölümü boyunca serer; kimsenin hurda taşımasına gerek kalmaz.',
'{0} t/min into the furnace':'Ocağa {0} t/dk giriyor', // {0} t/min inn i ovnen
'Scrap into the furnace: {0} °C':'Ocağa giren hurda: {0} °C', // Skrapet inn i ovnen: {0} °C
'Off-gas at the furnace: about {0} °C':'Ocaktaki baca gazı: yaklaşık {0} °C', // Avgass ved ovnen: ca. {0} °C
'Off-gas at the takeoff: about {0} °C':'Çıkıştaki baca gazı: yaklaşık {0} °C', // Avgass ved uttaket: ca. {0} °C
'Last reading: {0} °C':'Son ölçüm: {0} °C', // Siste måling: {0} °C
'Waiting for the first reading':'İlk ölçüm bekleniyor', // Venter på første måling
'{0} readings':'{0} ölçüm', // {0} målinger
'Slag {0}/{1}':'Cüruf {0}/{1}', // Slagg {0}/{1}
'Lift {0} t':'Kaldırma {0} t', // Løft {0} t
'Crane':'Vinç', // Kran
'Conveyor':'Konveyör', // Bånd
'Preheating':'Ön ısıtma', // Forvarming
'{0} t/min · lift {1} t':'{0} t/dk · kaldırma {1} t', // {0} t/min · løft {1} t
'{0} t/min · max {1} t/min':'{0} t/dk · en çok {1} t/dk', // {0} t/min · maks {1} t/min
'The crane cannot keep the line full – buy Scrap crane or Bigger magnet.':'Vinç hattı dolu tutamıyor: Hurda vinci ya da Büyük mıknatıs satın al.',
'The line is full but the conveyor runs too slowly – buy Faster charging conveyor.':'Hat dolu ama konveyör çok yavaş: Hızlı şarj konveyörü satın al.',
'The scrap yard is empty – buy Scrap supply.':'Hurda sahası boş: Hurda tedariği satın al.', // Skrapplassen er tom – kjøp Skraptilførsel.
'Shroud attached':'Koruma borusu takılı', // Skjermrør på
'Shroud parked':'Koruma borusu beklemede', // Skjermrør parkert
'Steel level {0} %':'Çelik seviyesi %{0}', // Stålnivå {0} %
'{0} billets on the cooling bed':'Soğutma yatağında {0} kütük', // {0} emner på kjølesenga
'{0} of {1} strands in use':'{0} / {1} yol çalışıyor', // {0} av {1} strenger i bruk
'ELECTRIC':'ELEKTRİK', // EL-OVN
'BLAST FURNACE':'YÜKSEK FIRIN', // MASOVN
'CLOSED':'KAPALI', // NEDLAGT
'PLOT':'ARSA', // TOMT
'SCRAP PILE 2':'HURDA YIĞINI 2', // SKRAPHAUG 2
'BESSEMER':'=', // kart§BESSEMER
'OPEN HEARTH':'S-M OCAĞI', // SM-OVN / kart§SM
'LD CONVERTER':'LD KONVERTERİ', // LD-KONVERTER
'ARC FURNACE':'ARK OCAĞI', // LYSBUEOVN
'UHP ARC FURNACE':'UHP ARK OCAĞI', // UHP-LYSBUEOVN
'CONVEYOR EAF':'KONVEYÖRLÜ OCAK', // BÅNDOVN / kart§BÅNDOVN
'ELECTRIC SMELTER':'ELEKTRİKLİ FIRIN', // EL-RÅJERNSOVN
'Pig iron':'Pik demir', // Masseljern
'Ingot':'İngot', // Støpeblokk
'Billet':'Kütük', // Emne
'Rebar':'İnşaat demiri', // Armeringsstål / Armering
'Quenched rebar':'Su verilmiş inşaat demiri', // Bråkjølt armering
'Wire rod':'Filmaşin', // Valstråd
'Rebar mesh':'Çelik hasır', // Armeringsnett
'Bent rebar':'Bükülmüş demir', // Bøyd armering
'Slag (aggregate)':'Cüruf (agrega)', // Slagg (pukk)
'scrap':'hurda', // skrap
'ore':'cevher', // malm
'pig iron':'pik demir', // masseljern
'slag':'cüruf', // slagg
'electrodes':'elektrot', // elektroder
'moulds':'kokil', // kokiller
'hot moulds':'sıcak kokil', // varme kokiller
'runner bricks':'yolluk tuğlası', // kanalstein
'hot-top compound':'örtü tozu', // varmholdsmasse
'ingots':'ingot', // støpeblokker
'billets':'kütük', // emner
'rebar':'inşaat demiri', // armeringsstål / armering
'wire rod':'filmaşin', // valstråd
'rebar mesh':'çelik hasır', // armeringsnett
'bent rebar':'bükülmüş demir', // bøyd armering
'bars':'çubuk', // stenger
'Bessemer converter':'Bessemer konverteri', // Bessemer-konverter
'Open-hearth (Siemens-Martin) furnace':'Siemens-Martin ocağı', // Siemens-Martin-ovn
'LD (BOF) converter':'LD konverteri (BOF)', // LD-konverter
'Electric arc furnace':'Elektrik ark ocağı', // Lysbueovn
'UHP electric arc furnace':'UHP elektrik ark ocağı', // UHP-lysbueovn
'Conveyor-fed arc furnace':'Konveyörlü ark ocağı', // Båndchargert ovn
's blow':'sn üfleme', // s blåsing
'MW gas':'MW gaz', // MW gass
'≈20 min':'≈20 dk',
'≈8 h':'≈8 sa', // ≈8 t
'≈40 min':'≈40 dk',
'≈2 h':'≈2 sa', // ≈2 t
'<60 min':'<60 dk',
'lime/dolomite':'kireç/dolomit', // kalk/dolo
'oxygen':'oksijen', // oksygen
'coal':'kömür', // kull
'coke':'kok', // koks
'hot stoves':'hava sobaları', // cowpere
'Coke blast furnace':'Koklu yüksek fırın', // Koksmasovn
'Electric iron smelter':'Elektrikli ham demir fırını', // Elektrisk råjernsovn
'Open hearth':'Siemens-Martin', // SM-ovn
'Ladle furnace':'Pota ocağı', // Øseovn
'Caster':'Sürekli döküm', // Strang / Streng / kart§Stranggjuting
'Continuous caster':'Sürekli döküm', // Stranggjuting
'Rolling mill':'Haddehane', // Valseverk
'Electric smelter':'Elektrikli fırın', // El-råjernsovn
'Railway':'Demiryolu', // Jernbane
'Conversion':'Dönüşüm', // Omlegging
'Conversion: arc furnace':'Dönüşüm: ark ocağı', // Omlegging: lysbueovn
'UHP furnace':'UHP ocağı', // UHP-ovn
'Quench line':'Su verme hattı', // Bråkjøling
'Mesh welding':'Hasır kaynağı', // Nettverk
'Conveyor charging':'Konveyörlü şarj', // Båndchargering
'Cut & bend':'Kes-bük', // Klipp og bøy
'Quay':'Rıhtım', // Kai
'Blast furnace & Bessemer':'Yüksek fırın ve Bessemer', // Masovn og Bessemer
'Hot metal and scrap charged in boxes – bigger heats, but it needs lime.':'Sıvı ham demir ve kasalarla şarj edilen hurda: daha büyük dökümler, ama kireç ister.',
'Alloying and temperature control in the ladle give better quality and a higher price.':'Potada alaşımlama ve sıcaklık kontrolü daha iyi kalite ve daha yüksek fiyat getirir.',
'Pure oxygen blown through a lance from above. Mostly hot metal, a little scrap.':'Üstten lansla saf oksijen üflenir. Çoğu sıvı ham demir, biraz da hurda.',
'Same price, but 97% yield instead of about 85%.':'Fiyat aynı, ama verim yaklaşık %85 yerine %97.',
'Reheating furnace and rolling line: billets become rebar.':'Tav fırını ve hadde hattı: kütükler inşaat demirine dönüşür.',
'Three Söderberg electrodes and a closed top. Coke is only the reducing agent – the energy is electricity.':'Üç Söderberg elektrodu ve kapalı bir üst. Kok yalnızca indirgeyici; enerji elektrikten gelir.',
'The train pays more per tonne than the truck.':'Tren, ton başına kamyondan fazla öder.', // Toget betaler mer per tonn enn lastebilen.
'The ironworks closes. Steel is made from scrap in an electric arc furnace.':'Ham demir tesisi kapanıyor. Çelik artık elektrik ark ocağında hurdadan üretiliyor.',
'Water-cooled panels, a big transformer, O₂ lances and coal injection.':'Su soğutmalı paneller, büyük bir trafo, O₂ lansları ve kömür enjeksiyonu.',
'Quenching gives B500 rebar without expensive alloys.':'Su verme, pahalı alaşımlar olmadan B500 inşaat demiri verir.',
'Finishing block, laying head and cooling conveyor. With its own truck.':'Bitirme bloğu, serme kafası ve soğutma konveyörü. Kendi kamyonuyla.',
'Wire rod is welded into rebar mesh.':'Filmaşin kaynaklanıp çelik hasır olur.', // Valstråd sveises til armeringsnett.
'Continuous charging through a preheating tunnel, flat-bath operation.':'Ön ısıtma tünelinden sürekli şarj, düz banyo ile çalışma.',
'Rebar cut and bent to order for each building project.':'Her inşaat projesi için siparişe göre kesilip bükülen inşaat demiri.',
'Ships pay the best price, for export.':'En iyi fiyatı ihracat gemileri öder.', // Skip gir best pris for eksport.
'More charging boxes':'Daha çok şarj kasası', // Flere chargeringskasser
'Faster charging conveyor':'Hızlı şarj konveyörü', // Raskere chargeringsbånd
'Wall-mounted injectors':'Duvar tipi enjektörler', // Veggmonterte injektorer
'Door lance manipulator':'Kapı lansı manipülatörü', // Dørlansemanipulator
'Bigger charging belt':'Büyük şarj bandı', // Større chargeringsbånd
'Ready for the next heat':'Sıradaki döküme hazır', // Klar for neste charge
'The ladle crane is on its way':'Pota vinci yolda', // Øsekrana kommer
'Ready – a full charge waits for the furnace':'Hazır: tam şarj ocağı bekliyor', // Klar – full charge til ovnen
'The torpedo car is on its way':'Torpido vagonu yolda', // Torpedovogna kommer
'Full capacity – everything here is maxed':'Tam kapasite: burada her şey son seviyede', // Full kapasitet – alt her er maks oppgradert
'maglev':'=',
'Zoom in to see and buy upgrades':'Geliştirmeleri görüp almak için yakınlaştır', // Zoom inn for å se og kjøpe oppgraderinger
'CLEAN':'TEMİZLE', // VASK
'The cleaning crew is on its way: {0}':'Temizlik ekibi yolda: {0}', // Vaskelaget rydder: {0}
'Tidy works: +3% income for 10 min':'Tertipli fabrika: 10 dk boyunca +%3 gelir', // Ryddig verk: +3 % inntekt i 10 min
'The works is clean':'Fabrika tertemiz', // Verket er rent
'The works runs at <b>{0} %</b> of what the furnace can do':'Fabrika, ocağın yapabileceğinin <b>%{0}</b> kadarıyla çalışıyor',
'Held back by <b class="bad">{0}</b>':'Yavaşlatan: <b class="bad">{0}</b>', // Bremses av <b class="bad">{0}</b>
'{0} is holding the works back':'Fabrikayı yavaşlatan: {0}', // {0} bremser verket
'Buy <b>{0}</b> ({1}) – that fixes the bottleneck here.':'Satın al: <b>{0}</b> ({1}). Buradaki darboğazı giderir.',
'Go there':'Oraya git', // Gå dit
'Everything runs, but {0} is waiting':'Her şey çalışıyor, ama bekleyen var: {0}', // Alt går, men {0} venter
'Everything flows':'Her şey akıyor', // Alt flyter
'Save up for the next build: <b>{0}</b> ({1}).':'Sıradaki yapı için biriktir: <b>{0}</b> ({1}).', // Spar til neste bygg: <b>{0}</b> ({1}).
'Upgrade the furnace to make more steel.':'Daha çok çelik için ocağı geliştir.', // Oppgrader ovnen for å lage mer stål.
'holding back':'yavaşlatıyor', // bremser
'running fine':'iyi çalışıyor', // går fint
'Buy {0}':'Satın al: {0}', // Kjøp {0}
'YOU':'SEN', // DEG
'The numbers are tonnes per minute out of each station.':'Sayılar, her istasyondan dakikada kaç ton çıktığını gösterir.',
'Product or money':'Ürün ya da para', // Produkt eller penger
'Simple':'Basit', // Enkel
'Tiles':'Karolar', // Fliser
'Works':'Fabrika', // Verket
'Line':'Hat', // Linje
'Flow width':'Akış', // Flytbredde
'Load':'Yük', // Belastning
'Got it':'Anladım', // Skjønner
'You carry {0} of {1}':'Taşıdığın: {0} / {1}', // Du bærer {0} av {1}
'{0} t in all':'toplam {0} t', // {0} t til sammen
'Hide':'Gizle', // Skjul
'The dots show how each station is doing: green runs fine, yellow waits for something, red holds the whole works back. The card at the top says what to do.':'Noktalar istasyonların durumunu gösterir: yeşil iyi çalışıyor, sarı bir şey bekliyor, kırmızı bütün fabrikayı yavaşlatıyor. Üstteki kart ne yapacağını söyler.',
'One tile per station, in the order the steel goes. The bar shows how much of its capacity is used.':'Her istasyon için bir karo, çeliğin izlediği sırayla. Çubuk, kapasitenin ne kadarının kullanıldığını gösterir.',
'The halls are where they stand in the works. The colour shows their state, the lines show where the steel goes, and the dot is you.':'Salonlar fabrikadaki yerlerinde durur. Renk durumlarını, çizgiler çeliğin nereye gittiğini gösterir; nokta sensin.',
'Thick lines mean a lot of flow. Switch between product and money at the top.':'Kalın çizgi bol akış demek. Ürün ve para arasında üstten geçiş yap.',
'The river is the steel through the line: the wider, the more goes through. Where it narrows is the bottleneck.':'Nehir, hattan geçen çeliktir: ne kadar genişse o kadar çok akar. Daraldığı yer darboğazdır.',
'A full bar means the station works as hard as it can. Nearly empty means it is waiting for something before it.':'Dolu çubuk, istasyonun son gücüyle çalıştığını gösterir. Neredeyse boşsa kendinden önceki bir şeyi bekliyordur.',
'The cleaning crew washes {0} halls':'Temizlik ekibi {0} salonu yıkıyor', // Vaskelaget vasker {0} haller
'Boss':'Şef', // Sjef
'The bosses walk their round of the works with a clipboard. They do no work themselves, but keep an eye on everything.':'Şefler ellerinde dosyayla fabrikada tur atar. Kendileri iş yapmaz ama gözleri her şeyin üstündedir.',
'Not enough money ({0})':'Para yetmiyor ({0})', // For lite penger ({0})
'Cleans every {0} min':'Her {0} dakikada bir temizler', // Vask hvert {0}. min
'The new plant starts at level {0}':'Yeni tesis {0}. seviyeden başlar', // Det nye anlegget starter på nivå {0}
'pcs':'adet', // stk
'+{0}% speed':'+%{0} hız', // +{0} % fart
'+{0}% capacity':'+%{0} kapasite', // +{0} % kapasitet
'+{0}% scrap':'+%{0} hurda', // +{0} % skrap
'Fetches by itself':'Kendisi alıp getirir', // Henter selv
'boxes':'kasa', // kasser
'+{0}% box':'+%{0} kutu', // +{0} % kasse
'+{0}% bucket':'+%{0} sepet', // +{0} % kurv
'−{0}% time':'−%{0} süre', // −{0} % tid
'Taps the furnace for you':'Dökümü senin yerine alır', // Tapper ovnen for deg
'ladles':'pota', // øser
'Empties by itself':'Kendisi boşaltır', // Tømmer selv
'Refills by itself':'Kendisi doldurur', // Fyller selv
'Build the plant':'Tesisi kur', // Bygg anlegget
'+{0}% O₂':'+%{0} O₂', // +{0} % O₂
'−{0}% kWh/t':'−%{0} kWh/t', // −{0} % kWh/t
'Faster set-up':'Daha hızlı kurulum', // Raskere oppsett
'Less crop loss':'Daha az kırpıntı', // Mindre kapp
'+{0}% yield':'+%{0} verim', // +{0} % utbytte
'Sequence casting':'Sekans döküm', // Sekvensstøping
'Moves by itself':'Kendisi taşır', // Flytter selv
'Roller table':'Rulo yolu', // Rullebane
'+{0}% price':'+%{0} fiyat', // +{0} % pris
'+{0}% all buyers':'+%{0} tüm alıcılar', // +{0} % alle kjøpere
'+{0}% rolling speed':'+%{0} haddeleme hızı', // +{0} % valsefart
'+{0}% power':'+%{0} güç', // +{0} % effekt
'+{0}% hot metal':'+%{0} ham demir', // +{0} % råjern
'+{0}% ore':'+%{0} cevher', // +{0} % malm
'cars':'araba', // vogner
'{0} → {1}% iron':'%{0} → %{1} demir', // {0} → {1} % jern
'Hot metal':'Ham demir', // Råjern
'Casting':'Döküm', // Støping / Støper
'Mill program':'Hadde programı', // Valseprogram
'Auto':'Oto',
'Ingots':'İngot', // Blokk / Støpeblokker
'Both':'İkisi de', // Begge
'Melt shop':'Çelikhane', // Stålverk
'Sale':'Satış', // Salg
'ONWARD':'İLERİ', // VIDERE
'Build: {0}':'Kur: {0}', // Bygg: {0}
'New Mill':'Yeni Fabrika', // Nytt verk
'Helpers {0} of {1}':'Yardımcı {0} / {1}', // Hjelpere {0} av {1}
'MAX':'MAKS', // MAKS
'Level {0}/{1}':'Seviye {0}/{1}', // Nivå {0}/{1}
'Phase {0} · new station':'Aşama {0} · yeni istasyon', // Fase {0} · ny stasjon
'+{0} expertise':'+{0} uzmanlık', // +{0} ekspertise
'Earn {0} in total':'Toplam {0} kazan', // Tjen {0} totalt
'TAP':'DÖKÜM AL', // TRYKK / TAPP
'NEXT':'SIRADA', // NESTE
'READY':'HAZIR', // KLAR
'The charging area is full':'Şarj alanı dolu', // Chargeringen er full
'Nowhere to deliver':'Teslim edecek yer yok', // Ingen plass å levere
'Slag pot full – the furnace has stopped!':'Cüruf potası dolu: ocak durdu!', // Slaggpotta er full – ovnen står!
'1625 °C – READY!':'1625 °C – HAZIR!', // 1625 °C – KLAR!
'Ready to tap! Step on TAP':'Döküme hazır! DÖKÜM AL karesine bas', // Klar for tapping! Gå på TAPP
'Heat {0}: {1} t of steel':'{0}. döküm: {1} t çelik', // Charge {0}: {1} t stål
'Quality ×{0}':'Kalite ×{0}', // Kvalitet ×{0}
'Steel left in the runners: −{0}%':'Yolluklarda kalan çelik: −%{0}', // Ben i kanalene: −{0} %
'{0} ingots':'{0} ingot', // {0} støpeblokker
'The ore crane now fetches ore by itself.':'Cevher vinci artık cevheri kendisi alıyor.', // Malmkranen henter malm selv.
'The scrap crane now fetches scrap by itself.':'Hurda vinci artık hurdayı kendisi alıyor.', // Skrapkranen henter skrap selv.
'{0} – bought!':'{0} – satın alındı!', // {0} – kjøpt!
'New furnace: {0}!':'Yeni ocak: {0}!', // Ny ovn: {0}!
'No external energy – oxidation supplies the heat':'Dış enerji yok: ısıyı oksitlenme sağlar',
'tap-to-tap {0} in real life':'gerçekte dökümden döküme {0}', // tap-til-tap {0}
'needs {0}':'gereken: {0}', // trenger {0}
'The charge: {0}–{1}% hot metal, the rest scrap':'Şarj: %{0}–{1} sıvı ham demir, gerisi hurda',
'New iron furnace: {0}!':'Yeni ham demir fırını: {0}!', // Ny råjernsovn: {0}!
'{0} is built!':'{0} kuruldu!', // {0} er bygget!
'The conversion: the ironworks closes – from now on it is scrap and electric arc':'Dönüşüm: ham demir tesisi kapanıyor, bundan sonra hurda ve elektrik arkı var',
'{0} pig iron are ready for sale at the ore train':'{0} pik demir cevher treninde satışa hazır',
'The ore helpers get new jobs · +{0} refunded':'Cevher yardımcıları yeni işlere geçiyor · +{0} iade', // Malmhjelperne får nye jobber · +{0} tilbake
'New Mill! Income ×{0}':'Yeni Fabrika! Gelir ×{0}', // Nytt verk! Inntekt ×{0}
'New game started':'Yeni oyun başladı', // Nytt spill startet
'No empty ladle under the tap':'Döküm deliğinin altında boş pota yok', // Ingen tom øse under tappen
'Need an empty ladle under the tap':'Döküm deliğinin altına boş pota gerek', // Trenger en tom øse under tappen
'Mill level {0}! Bonus +{1}':'Fabrika seviyesi {0}! Prim +{1}', // Verksnivå {0}! Bonus +{1}
'The crane runs by itself again':'Vinç yeniden kendi başına çalışıyor', // Kranen kjører selv igjen
'You are driving the {0} ({1})':'Kontrol sende: {0} ({1})', // Du styrer {0} ({1})
'While you were away: +{0}':'Sen yokken: +{0}', // Mens du var borte: +{0}
'New Mill! You now start right from the ore: blast furnace, torpedo cars and a Bessemer converter.':'Yeni Fabrika! Artık doğrudan cevherden başlıyorsun: yüksek fırın, torpido vagonları ve Bessemer konverteri.',
'Starting bonus from your previous mill: +{0}':'Önceki fabrikandan başlangıç primi: +{0}', // Startbonus fra forrige verk: +{0}
'Phase 1: Blast furnace and Bessemer converter':'Aşama 1: Yüksek fırın ve Bessemer konverteri', // Fase 1: Masovn og Bessemer-konverter
'Tap anything for an explanation':'Açıklama için herhangi bir şeye dokun', // Trykk på hva som helst for en forklaring
'All rights reserved':'Tüm hakları saklıdır', // Alle rettigheter forbeholdt
'Press and hold anything for an explanation':'Açıklama için herhangi bir şeye basılı tut', // Hold fingeren på en ting for å få en forklaring
'Tap to walk · swipe to look around':'Yürümek için dokun · bakınmak için kaydır', // Trykk for å gå · sveip for å se deg rundt
'presents':'sunar', // presenterer
'Drag anywhere to walk':'Yürümek için ekranı sürükle', // Dra hvor som helst for å gå
'Bottleneck: scrap to the furnace':'Darboğaz: ocağa giden hurda', // Flaskehals: skrap til ovnen
'Scrap box full (a little cooling scrap)':'Hurda kutusu dolu (biraz soğutma hurdası)', // Skrapkassa er full (litt kjøleskrap)
'Charging full':'Şarj dolu', // Chargering full
'Bottleneck: ladle ({0})':'Darboğaz: pota ({0})', // Flaskehals: øse ({0})
'Bottleneck: ladle':'Darboğaz: pota', // Flaskehals: øse
'ingot casting':'ingot döküm', // blokkstøping
'caster':'sürekli döküm', // streng
'ladle furnace':'pota ocağı', // øseovn
'queue':'sıra', // kø
'crane':'vinç', // kran
'Ready – step on TAP':'Hazır: DÖKÜM AL karesine bas', // Klar – gå på TAPP
'Bottleneck: {0}':'Darboğaz: {0}', // Flaskehals: {0}
'Bottleneck: no {0}':'Darboğaz: {0} yok', // Flaskehals: {0} mangler
'Waiting for electrodes':'Elektrot bekleniyor', // Venter på elektroder
'Hot metal goes to sale (switch)':'Sıvı ham demir satışa gidiyor (şalter)', // Råjernet går til salg (bryter)
'Waiting for hot metal':'Sıvı ham demir bekleniyor', // Venter på råjern
'Bottleneck: the furnace':'Darboğaz: ocak', // Flaskehals: ovnen
'Waiting for scrap':'Hurda bekleniyor', // Venter på skrap
'Waiting for an empty ladle':'Boş pota bekleniyor', // Venter på tom øse
'Bottleneck: waiting for a ladle':'Darboğaz: pota bekleniyor', // Flaskehals: venter på øse
'Charging':'Şarj ediliyor', // Chargerer
'Refining':'Arıtılıyor', // Raffinerer
'Tapping soon':'Döküm yakında', // Tapper snart
'Tapping':'Döküm alınıyor', // v§Tapper
'Blowing':'Üfleniyor', // Blåser
'Switch: hot metal to sale':'Şalter: ham demir satışa', // Bryter: råjern til salg
'Bottleneck: ore to the furnace':'Darboğaz: fırına giden cevher', // Flaskehals: malm til ovnen
'Bottleneck: torpedo cars':'Darboğaz: torpido vagonları', // Flaskehals: torpedovogner
'Bottleneck: furnace power (MVA)':'Darboğaz: fırın gücü (MVA)', // Flaskehals: ovnseffekt (MVA)
'Bottleneck: the blast furnace':'Darboğaz: yüksek fırın', // Flaskehals: masovnen
'Waiting for ore':'Cevher bekleniyor', // Venter på malm
'Surplus is cast into pig iron':'Fazlası pik demir olarak dökülüyor', // Overskudd støpes til masseljern
'Waiting for a torpedo car':'Torpido vagonu bekleniyor', // Venter på torpedovogn
'{0} t/min hot metal':'{0} t/dk ham demir', // {0} t/min råjern
'Missing {0}':'Eksik: {0}', // Mangler {0}
'Supply OK':'Tedarik yeterli', // Nok forsyning
'Missing {0} plant':'Eksik tesis: {0}', // Mangler {0}anlegg
'Bottleneck: the ladle crane':'Darboğaz: pota vinci', // Flaskehals: øsekranen
'Treating':'İşleniyor', // Behandler
'Bottleneck: ladle furnace':'Darboğaz: pota ocağı', // Flaskehals: øseovn
'Waiting for steel':'Çelik bekleniyor', // Venter på stål
'No moulds!':'Kokil yok!', // Mangler kokiller!
'Bottleneck: ingot casting':'Darboğaz: ingot döküm', // Flaskehals: blokkstøping
'Bottom pouring':'Dipten dökülüyor', // Stigstøper
'The switch is set to Caster':'Şalter şurada: Sürekli döküm', // Bryteren står på Streng
'Auto: the steel goes to the caster':'Oto: çelik sürekli döküme gidiyor', // Auto: stålet går til strengen
'Auto: takes the surplus':'Oto: fazlasını alıyor', // Auto: tar overskuddet
'ladle car':'pota arabası', // øsevogn
'Ladle car on its way':'Pota arabası yolda', // Øsevogna kommer
'Under the tap – filling':'Döküm deliğinin altında: doluyor', // Under tappen – fylles
'Under the tap – ready':'Döküm deliğinin altında: hazır', // Under tappen – klar
'Under the tap':'Döküm deliğinin altında', // Under tappen
'To the ladle furnace':'Pota ocağına gidiyor', // Kjører til øseovnen
'In the ladle furnace':'Pota ocağında', // I øseovnen
'To the ladle stand':'Pota sehpasına gidiyor', // Kjører til øsestolen
'Picking up an empty ladle':'Boş potayı alıyor', // Henter tom øse
'Empty ladle to the tap':'Boş pota döküm deliğine gidiyor', // Kjører tom øse til tappen
'{0} % busy':'%{0} dolu', // {0} % i bruk
'on the ladle stand':'pota sehpasında', // på øsestolen
'on the ladle car':'pota arabasında', // på øsevogna
'Bottleneck: strands':'Darboğaz: döküm yolları', // Flaskehals: strenger
'Casting · {0} strands':'Dökülüyor · {0} yol', // Støper · {0} strenger
'Casting · {0} strands · {1} m/min':'Dökülüyor · {0} yol · {1} m/dk', // Støper · {0} strenger · {1} m/min
'{0} of {1} strands · {2} m/min':'{0} / {1} yol · {2} m/dk', // {0} av {1} strenger · {2} m/min
'Casting speed {0} m/min ({1} % of max)':'Döküm hızı {0} m/dk (en çoğun %{1} kadarı)', // Støpefart {0} m/min ({1} % av maks)
'Waiting for the ladle crane':'Pota vinci bekleniyor', // Venter på øsekranen
'The switch is set to Ingots':'Şalter şurada: İngot', // Bryteren står på Blokk
'Bottleneck':'Darboğaz', // Flaskehals
'Mill program: Rebar':'Hadde programı: İnşaat demiri', // Valseprogram: Armering
'Mill program: Wire rod':'Hadde programı: Filmaşin', // Valseprogram: Valstråd
'Billets go to sale (menu)':'Kütükler satışa gidiyor (menü)', // Emner går til salg (meny)
'Carry {0} here':'Buraya {0} taşı', // Bær {0} hit
'Waiting for {0}':'Bekleniyor: {0}', // Venter på {0}
'the skip':'skip', // skipet
'the ore train':'cevher treni', // malmtoget
'the charging area':'şarj alanı', // chargeringen
'the electrode rack':'elektrot rafı', // elektrodestativet
'the bottom plate':'alt plaka', // bunnplata
'the mould store':'kokil deposu', // kokillelageret
'the slag yard':'cüruf sahası', // slaggplassen
'the truck':'kamyon', // lastebilen
'truck 2':'kamyon 2', // lastebil 2
'the train':'tren', // toget
'the quay':'rıhtım', // kaia
'the reheating furnace':'tav fırını', // gjennomvarmingsovnen
'the mesh welder':'hasır kaynak makinesi', // nettverket
'cut & bend':'kes-bük', // klipp og bøy
'Carry {0} to {1}':'{0} taşı → {1}', // Bær {0} til {1}
'The blast furnace is out of ore':'Yüksek fırında cevher bitti', // Masovnen mangler malm
'The furnace is out of scrap':'Ocakta hurda bitti', // Ovnen mangler skrap
'The furnace is out of electrodes':'Ocakta elektrot bitti', // Ovnen mangler elektroder
'Fetch {0} from the ore yard':'Cevher sahasından {0} al', // Hent {0} fra malmlageret
'Fetch {0} from the scrap pile':'Hurda yığınından {0} al', // Hent {0} fra skraphaugen
'Fetch {0} from the mould store':'Kokil deposundan {0} al', // Hent {0} fra kokillelageret
'Fetch {0} at the bottom plate':'Alt plakadan {0} al', // Hent {0} ved bunnplata
'Fetch {0} from the slag pot':'Cüruf potasından {0} al', // Hent {0} fra slaggpotta
'Fetch {0} from the store':'Depodan {0} al', // Hent {0} fra lageret
'Fetch {0}':'{0} al', // Hent {0}
'Step on <span>TAP</span> to tap the furnace':'Ocaktan döküm almak için <span>DÖKÜM AL</span> karesine bas', // Gå på <span>TAPP</span> for å tappe ovnen
'Sell the ingots at the <span>truck</span>':'İngotları <span>kamyonda</span> sat', // Selg støpeblokkene på <span>lastebilen</span>
'Put the moulds on the <span>bottom plate</span>':'Kokilleri <span>alt plakaya</span> koy',
'Carry hot moulds to the <span>mould store</span>':'Sıcak kokilleri <span>kokil deposuna</span> taşı',
'Put the ore in the <span>skip</span> – it goes up into the blast furnace':'Cevheri <span>skipe</span> koy: yüksek fırının tepesine çıkar',
'Put the scrap in the <span>{0}</span>':'Hurdayı buraya koy: <span>{0}</span>', // Legg skrapet i <span>{0}</span>
'scrap box':'hurda kutusu', // skrapkassa
'charging boxes':'şarj kasaları', // chargeringskassene
'Pick up the <span>ingots</span>':'<span>İngotları</span> al', // Hent <span>støpeblokkene</span>
'Bottom pouring: the steel rises in the moulds!':'Dipten döküm: çelik kokillerin içinde yükseliyor!',
'The stripper crane lifts off the moulds':'Sıyırma vinci kokilleri kaldırıyor', // Strippekranen løfter av kokillene
'The ingots are solidifying …':'İngotlar katılaşıyor …', // Blokkene størkner …
'Fetch ore from the <span>ore yard</span>':'<span>Cevher sahasından</span> cevher al', // Hent malm i <span>malmlageret</span>
'Fetch scrap from the <span>scrap pile</span>':'<span>Hurda yığınından</span> hurda al', // Hent skrap fra <span>skraphaugen</span>
'Tapping steel into the ladle!':'Çelik potaya dökülüyor!', // Tapper stål i øsa!
'The converter tilts: scrap and <span>hot metal</span> go in':'Konverter eğiliyor: hurda ve <span>sıvı ham demir</span> giriyor',
'The converter blows air through the hot metal … <span>{0} °C</span>':'Konverter sıvı ham demire hava üflüyor … <span>{0} °C</span>',
'Taking a sample …':'Numune alınıyor …', // Prøvetaking …
'Waiting for <span>hot metal</span> from the blast furnace ({0} t ready)':'Yüksek fırından <span>sıvı ham demir</span> bekleniyor ({0} t hazır)',
'Refining … <span>{0} °C</span>':'Arıtılıyor … <span>{0} °C</span>', // Raffinerer … <span>{0} °C</span>
'The furnace is melting … <span>{0} °C</span>':'Ocak ergitiyor … <span>{0} °C</span>', // Ovnen smelter … <span>{0} °C</span>
'The holding furnace is waiting for steel from the plant':'Bekletme fırını tesisten çelik bekliyor',
'The induction furnace is waiting for iron plates':'İndüksiyon ocağı demir plaka bekliyor',
'The holding furnace is filling … <span>{0} %</span>':'Bekletme fırını doluyor … <span>%{0}</span>',
'Goal: <span>New Mill</span> is ready':'Hedef: <span>Yeni Fabrika</span> hazır', // Mål: <span>Nytt verk</span> er klart
'Goal: earn {0} → <span>New Mill</span>':'Hedef: {0} kazan → <span>Yeni Fabrika</span>', // Mål: tjen {0} → <span>Nytt verk</span>
'Goal: build <span>{0}</span> – step on the pad':'Hedef: <span>{0}</span> kur – kareye bas',
'Goal: earn {0} → <span>{1}</span>':'Hedef: {0} kazan → <span>{1}</span>', // Mål: tjen {0} → <span>{1}</span>
'The furnace is ready – step on TAP':'Ocak hazır: DÖKÜM AL karesine bas', // Ovnen er klar – gå på TAPP
'The slag pot is full! {0} first':'Cüruf potası dolu! Önce: {0}', // Slaggpotta er full! {0} først
'The furnace has stopped!':'Ocak durdu!', // Ovnen står!
'The slag pot is full – carry slag to the slag yard':'Cüruf potası dolu: cürufu cüruf sahasına taşı',
'fixes the bottleneck':'darboğazı giderir', // fikser flaskehalsen
'New station built – upgrade it: {0} · {1}':'Yeni istasyon kuruldu, geliştir: {0} · {1}', // Ny stasjon bygget – oppgrader den: {0} · {1}
'Buy: {0} – {1}':'Satın al: {0} – {1}', // Kjøp: {0} – {1}
'Collect {0} at {1}':'{0} topla: {1}', // Hent {0} ved {1}
'Next: {0} – {1}':'Sırada: {0} – {1}', // Neste: {0} – {1}
'Fully built! Earn as much as you can.':'Her şey kuruldu! Kazanabildiğin kadar kazan.', // Fullt utbygd! Tjen mest mulig.
'Phase {0} · Level {1}':'Aşama {0} · Seviye {1}', // Fase {0} · Nivå {1}
'charging':'şarj ediliyor', // chargerer
'blowing {0}%':'üfleniyor %{0}', // blåser {0} %
'waiting for hot metal':'sıvı ham demir bekleniyor', // venter på råjern
'refining':'arıtılıyor', // raffinerer
'tapping soon':'döküm yakında', // tapper snart
'tapping':'döküm alınıyor', // tapper
'hot metal {0} t':'demir {0} t', // råjern {0} t
'Release {0}':'Bırak: {0}', // Slipp {0}
'Drive {0}':'Devral: {0}', // Styr {0}
'scrap crane':'hurda vinci', // skrapkran
'ore crane':'cevher vinci', // malmkran
'ladle crane':'pota vinci', // øsekran
'magnet crane':'mıknatıslı vinç', // magnetkran
'double load':'çift yük', // dobbel last
'faster':'daha hızlı', // raskere
'Sound':'Ses', // Lyd
'Machines & footsteps':'Makine ve ayak sesleri', // Maskinlyd og skritt
'Vibration':'Titreşim', // Vibrasjon
'On':'Açık', // På
'Off':'Kapalı', // Av
'Automatic transport: onward or sale':'Otomatik taşıma: ileri ya da satış', // Automatiske transporter: videre eller salg
'Helpers deliver to':'Yardımcıların teslim yeri', // Hjelpere leverer til
'Best price':'En iyi fiyat', // Beste pris
'Truck':'Kamyon', // Lastebil
'Train':'Tren', // Tog
'Prices per tonne (truck)':'Ton başına fiyatlar (kamyon)', // Priser per tonn (lastebil)
'Statistics':'İstatistikler', // Statistikk
'Reset the game':'Oyunu sıfırla', // Nullstill spillet
'Reset':'Sıfırla', // Nullstill
'Delete everything?':'Her şey silinsin mi?', // Slette alt?
'Yes, delete':'Evet, sil', // Ja, slett
'Cancel':'Vazgeç', // Avbryt
'Menu':'Menü', // Meny
'Zoom out':'Uzaklaştır', // Zoom ut
'Zoom in':'Yakınlaştır', // Zoom inn
'Hot metal → melt shop':'Ham demir → çelikhane', // Råjern → stålverket
'Billets → reheating':'Kütük → tavlama', // Emner → gjennomvarming
'Rebar → cut & bend':'İnşaat demiri → kes-bük', // Armering → klipp og bøy
'Quench → cut & bend':'Su verme → kes-bük', // Bråkjøling → klipp og bøy
'Wire rod → mesh welding':'Filmaşin → hasır kaynağı', // Valstråd → nettverk
'Onward':'İleri', // Videre
'special steel':'özel çelik', // spesialstål
'locked':'kilitli', // låst
'Delivering to the {0} now · ×{1} the truck price':'Şimdiki teslim yeri: {0} · kamyon fiyatının ×{1} katı',
'truck':'kamyon', // lastebil
'train':'tren', // tog
'quay':'rıhtım', // kai
'Play time':'Oyun süresi', // Spilletid
'Furnace':'Fırın', // Ovn
'{0} t made':'{0} t üretildi', // {0} t laget
'Heats tapped':'Alınan döküm', // Charger tappet
'Scrap melted':'Ergitilen hurda', // Skrap smeltet
'Billets':'Kütük', // Emner
'Ingot yield':'İngot verimi', // Utbytte blokk
'Sold':'Satılan', // Solgt / Selges
'Income':'Gelir', // Inntekt
'Earned in total':'Toplam kazanç', // Tjent totalt
'Expertise':'Uzmanlık', // Ekspertise
'You need more income in this mill. Earn <b>{0}</b> in total for your first expertise point.':'Bu fabrikada daha çok gelir gerek. İlk uzmanlık puanın için toplam <b>{0}</b> kazan.',
'Start a New Mill?':'Yeni Fabrika kurulsun mu?', // Start nytt verk?
'Start New Mill':'Yeni Fabrika Kur', // Start nytt verk
'You build a new steel mill from scratch. You get <b>+{0} expertise</b> – all income becomes <b>×{1}</b> for good.<br>Money, stations and upgrades are reset.':'Sıfırdan yeni bir çelik fabrikası kurarsın. <b>+{0} uzmanlık</b> alırsın: tüm gelir kalıcı olarak <b>×{1}</b> olur.<br>Para, istasyonlar ve geliştirmeler sıfırlanır.',
'How to play':'Nasıl oynanır?', // Slik spiller du
'Show':'Göster', // Vis
'Start':'Başla',
'Share anonymous play stats':'Anonim oyun verilerini paylaş', // Del anonym spillstatistikk
'Feedback':'Geri bildirim', // Tilbakemelding
'Send':'Gönder',
'{0}. You take over a small ironworks: a coke blast furnace and a Bessemer converter.':'{0}. Küçük bir demir tesisini devralıyorsun: koklu bir yüksek fırın ve bir Bessemer konverteri.',
'Carry ore and scrap, stand on the pads to buy upgrades and hire helpers.':'Cevher ve hurda taşı, karelerin üstünde durup geliştirme al ve yardımcı tut.',
'Grow the works through more than two centuries of steelmaking – from 1880 all the way to the Moon and the asteroids.':'Fabrikanı iki yüzyılı aşan çelik tarihinde büyüt: 1880\'den Ay\'a ve asteroitlere kadar.',
'MAP':'HARİTA', // KART
'Map':'Harita', // Kart
'Map of the line':'Hattın haritası', // Kart over linja
'Map of the production line':'Üretim hattının haritası', // Kart over produksjonslinja
'Map view':'Harita görünümü', // Kartvisning
'Product flow':'Ürün akışı', // Produktflyt
'Money flow':'Para akışı', // Pengeflyt
'Close the map':'Haritayı kapat', // Lukk kartet
'Close':'Kapat', // Lukk
'The line from scrap to sale':'Hurdadan satışa üretim hattı', // Linja fra skrap til salg
'Fit the map':'Haritayı sığdır', // Tilpass kartet
'Ore yard':'Cevher sahası', // Malmlager
'Iron furnace':'Ham demir fırını', // Råjernsovn
'Lime / dolo':'Kireç / dolomit', // Kalk / dolo
'Scrap yard':'Hurda sahası', // Skrapplass
'Ingot casting':'İngot döküm', // Blokkstøping
'Reheating':'Tavlama', // Gjennomvarming
'LD (BOF)':'LD (BOF)', // kart§LD
'EAF':'EAO', // kart§EAF
'UHP EAF':'UHP EAO', // kart§UHP EAF
'BLAST FURN.':'YÜKSEK FIRIN', // kart§MASOVN
'EL. SMELTER':'ELEK. FIRIN', // kart§EL-RÅJERN
'Ore':'Cevher', // Malm
'Hot metal (liquid)':'Sıvı ham demir', // Råjern (flytende)
'Scrap':'Hurda', // Skrap
'Liquid steel':'Sıvı çelik', // Flytende stål
'Slag':'Cüruf', // Slagg
'closed':'kapalı', // nedlagt
'next build':'sıradaki yapı', // neste bygg
'next · {0}':'sırada · {0}', // neste · {0}
'{0} to run':'{0} işletme', // {0} drift
'out {0} t/min':'çıkış {0} t/dk', // ut {0} t/min
'bottleneck':'darboğaz', // flaskehals
'truck · train · quay':'kamyon · tren · rıhtım', // bil · tog · kai
'truck · train':'kamyon · tren', // bil · tog
'per min':'dakikada',
'not built':'kurulmadı', // ikke bygget
'BOTTLENECK':'DARBOĞAZ', // FLASKEHALS
'WAITING':'BEKLİYOR', // VENTER
'measured · rolling average · per game minute':'ölçülen · hareketli ortalama · oyun dakikası başına', // målt · glidende snitt · per spillminutt
'Income <b>{0}</b> · Melting <b>{1} t/min</b>':'Gelir <b>{0}</b> · Ergitme <b>{1} t/dk</b>', // Inntekt <b>{0}</b> · Smelter <b>{1} t/min</b>
'no bottleneck':'darboğaz yok', // ingen flaskehals
'Bottleneck: {0} – too little capacity':'Darboğaz: {0} – kapasite çok düşük', // Flaskehals: {0} – for liten kapasitet
'The ironworks was closed at the conversion. Steel is now made from scrap.':'Ham demir tesisi dönüşümde kapandı. Çelik artık hurdadan üretiliyor.',
'{0} pig iron are left for sale.':'Satılacak {0} pik demir kaldı.', // {0} masseljern ligger igjen for salg.
'Next build: <b>{0}</b> · {1}. Built on the pad in the plot.':'Sıradaki yapı: <b>{0}</b> · {1}. Arsadaki karede kurulur.',
'Capacity':'Kapasite', // Kapasitet
'{0} t/min of steel':'{0} t/dk çelik', // {0} t/min stål
'Furnace wants':'Ocağın isteği', // Ovnen vil
'{0} t/min while melting':'ergitirken {0} t/dk', // {0} t/min når den smelter
'Avg. use':'Ort. kullanım', // Snitt bruk
'Running cost':'İşletme gideri', // Drift
'{0} · paid once':'{0} · tek ödeme', // {0} · kjøpes én gang
'While the furnace melts or blows it needs more than the plant can give, so it runs slower. The average is lower because the furnace also charges and taps. Upgrade the plant to at least {0} t/min.':'Ocak ergitirken ya da üflerken tesisin verebileceğinden fazlasını ister, bu yüzden yavaşlar. Ocak ayrıca şarj edilip döküm verdiği için ortalama daha düşüktür. Tesisi en az {0} t/dk olacak şekilde geliştir.',
'The plant keeps up with the furnace. The average is lower than the capacity because the furnace also charges and taps.':'Tesis ocağa yetişiyor. Ocak ayrıca şarj edilip döküm verdiği için ortalama, kapasiteden düşüktür.',
'nothing yet':'henüz bir şey yok', // ingenting ennå
'Total':'Toplam', // Sum
'{0} · {1} from {2}':'{0} · {2} içinden {1}', // {0} · {1} fra {2}
'missing':'eksik', // mangler
'In':'Giriş', // Inn
'Out':'Çıkış', // Ut
'Value in {0} → out {1}':'Değer: giriş {0} → çıkış {1}', // Verdi inn {0} → ut {1}
'Utilisation':'Kullanım', // Utnyttelse
'Helpers':'Yardımcılar', // Hjelpere
'{0} of {1}':'{0} / {1}', // {0} av {1}
'Upgr.':'Gelişt.', // Oppgr.
'can be bought':'satın alınabilir', // kan kjøpes
'Every upgrade has its own pad in the station – you choose the order. Locked = comes with a later furnace or a new building.':'Her geliştirmenin istasyonda kendi karesi var; sırayı sen seçersin. Kilitli = ilerideki bir ocak ya da yeni bir yapıyla gelir.',
'BUCKET':'SEPET', // KURV
'BOXES':'KASALAR', // KASSER
'SCRAP':'HURDA', // SKRAP
'BELT':'BANT', // BÅND
'AUTO':'OTO',
'ORE':'CEVHER', // MALM
'TRAIN':'TREN', // TOG
'QUAY':'RIHTIM', // KAI
'SLAG':'CÜRUF', // SLAGG
'PLATE':'PLAKA',
'BILLETS':'KÜTÜK', // EMNER
'COILS':'KANGAL', // KVEILER
'BARS':'ÇUBUK', // STENGER
'ELECTRODES':'ELEKTROT', // ELEKTRODER
'RUNNER BRICKS':'YOLLUK TUĞLASI', // KANALSTEIN
'HOT-TOP':'ÖRTÜ TOZU', // HETTEPULVER
'Runner bricks ready':'Yolluk tuğlaları hazır', // Kanalstein klar
'Laying runners …':'Yolluklar örülüyor …', // Murer kanaler …
'MOULDS · {0} ready':'KOKİL · {0} hazır', // KOKILLER · {0} klare
'{0} cooling':'{0} soğuyor', // {0} kjøles
'{0} hot':'{0} sıcak', // {0} varme
'HOT METAL':'HAM DEMİR', // RÅJERN
'COKE IS BOUGHT IN':'KOK DIŞARIDAN ALINIYOR', // KOKS KJØPES INN
'COLD BLAST':'SOĞUK HAVA', // KALDBLÅST
'SKIP':'SKİP',
'CRANE DRIVER':'VİNÇ OPERATÖRÜ', // KRANFØRER
'OPERATOR':'OPERATÖR', // OPERATØR
'TAPPER':'OCAKÇI',
'STOPPED':'DURDU', // STOPP
'TAPPING':'DÖKÜM', // v§TAPPER
'BOILING':'KAYNIYOR', // KOKER
'SAMPLE':'NUMUNE', // PRØVE
'HEATING':'ISINIYOR', // VARMER
'SUPPLY':'TEDARİK', // FORSYNING
'CHARGING':'ŞARJ', // CHARGERER
'BLOWING':'ÜFLEME', // BLÅSER
'MELTING':'ERGİTME', // SMELTER
'IRON?':'DEMİR?', // RÅJERN?
'LOADING':'YÜKLEME', // LADER
'Iron & Bessemer':'Bessemer', // fase§Masovn og Bessemer
'LD converter':'LD konverteri', // fase§LD-konverter
'El. smelter':'Elek. fırın', // fase§El-råjernsovn
'next: {0}':'sırada: {0}', // neste: {0}
'{0} of {1} t/min':'{0} / {1} t/dk', // {0} av {1} t/min
'paid {0}':'ödenen {0}', // betalt {0}
'Now: {0}':'Şimdi: {0}', // Nå: {0}
'Filled {0}/{1} t':'Dolan {0}/{1} t', // Fylt {0}/{1} t
'Price: truck ×{0}':'Fiyat: kamyon ×{0}', // Pris: lastebil ×{0}
'{0} to collect':'toplanacak {0}', // {0} å hente
'{0} of {1} electrodes':'{0} / {1} elektrot', // {0} av {1} elektroder
'Moulds {0}/{1}':'Kokil {0}/{1}', // Kokiller {0}/{1}
'{0} ready · {1} cooling':'{0} hazır · {1} soğuyor', // {0} klare · {1} kjøles
'Queue {0}/{1}':'Sıra {0}/{1}', // Kø {0}/{1}
'Slag pot {0}/{1}':'Cüruf potası {0}/{1}', // Slaggpotte {0}/{1}
'{0} in store':'depoda {0}', // {0} på lager
'{0} cars':'{0} araba', // {0} vogner
'{0} car':'{0} araba', // {0} vogn
'Needs {0}.':'Gereken: {0}.', // Trenger {0}.
'in the furnace {0} t':'ocakta {0} t', // i ovnen {0} t
'scrap bucket':'hurda sepeti', // skrapkurv
'Charging conveyor':'Şarj konveyörü', // Chargeringsbånd
'waiting':'bekliyor', // venter
'filling':'doluyor', // fylles
'waiting for the crane':'vinci bekliyor', // venter på kranen
'being lifted':'kaldırılıyor', // løftes
'in the ladle furnace':'pota ocağında', // i øseovnen
'on the ladle turret':'pota taretinde', // på øsetårnet
'casting':'dökülüyor', // støper
'Molten Mill play area. Drag or use the arrow keys to walk. Stand on the pads to buy. Tap things for an explanation.':'Molten Mill oyun alanı. Yürümek için sürükle ya da ok tuşlarını kullan. Satın almak için karelerin üstünde dur. Açıklama için nesnelere dokun.',
'CLEARED SITE':'BOŞALTILMIŞ ARSA', // RYDDET TOMT
'Cleared site':'Boşaltılmış arsa', // Ryddet tomt
'An old plant stood here. It was taken down and the plot tidied up – lawn, trees and benches in the steelworks days, a solar field in the future. Nothing runs here now.':'Burada eski bir tesis vardı. Söküldü ve arsa düzenlendi: çelikhane günlerinde çimen, ağaç ve banklar, gelecekte bir güneş tarlası. Artık burada hiçbir şey çalışmıyor.',
'The old furnaces were dismantled – the plots are now cleared sites · +{0} t scrap':'Eski ocaklar söküldü, yerleri artık boşaltılmış arsa · +{0} t hurda',
'Paid back for demolition · +{0}':'Yıkım ödemesi iade edildi · +{0}', // Innbetalt til riving tilbake · +{0}
'Contract offer':'Sözleşme teklifi', // Kontrakttilbud
'Reward {0}':'Ödül {0}', // Belønning {0}
'reputation':'itibar', // omdømme
'Decline':'Reddet', // Avslå
'Accept':'Kabul et', // Godta
'Deliver {0} t of {1} within {2} min':'{2} dk içinde teslim et: {0} t {1}', // Lever {0} t {1} innen {2} min
'Rush: {0} t of {1} in {2} min':'Acele iş: {2} dk içinde {0} t {1}', // Hastejobb: {0} t {1} på {2} min
'Ship {0} t by sea within {1} min':'{1} dk içinde deniz yoluyla {0} t gönder', // Skip {0} t sjøveien innen {1} min
'Shipped by sea':'Denizden gönderildi', // Skipet ut
'Contract complete!':'Sözleşme tamamlandı!', // Kontrakt fullført!
'+1 reputation · now {0} (+{1} % sale prices)':'+1 itibar · şimdi {0} (satış fiyatları +%{1})', // +1 omdømme · nå {0} (+{1} % salgspris)
'Contract expired – no penalty':'Sözleşmenin süresi doldu, ceza yok', // Kontrakten gikk ut – ingen straff
'Reputation':'İtibar', // Omdømme
'sale prices':'satış fiyatları', // salgspris
'Contracts':'Sözleşmeler', // Kontrakter
'MOON BASE':'AY ÜSSÜ', // MÅNEBASE
'ASTEROID REFINERY':'ASTEROİT RAFİNERİSİ', // ASTEROIDERAFFINERI
'MAGLEV':'=',
'Strip casting':'Şerit döküm', // Båndstøping / fase§Båndstøping
'Maglev freight':'Maglev taşımacılığı', // Maglev-frakt
'Moon base':'Ay üssü', // Månebase
'Asteroid refinery':'Asteroit rafinerisi', // Asteroideraffineri
'Strip caster':'Şerit döküm makinesi', // Båndstøpeanlegg
'Endless rolling':'Sonsuz haddeleme', // Endeløs valsing / fase§Endeløs valsing
'Endless rolling line':'Sonsuz hadde hattı', // Endeløs valselinje
'Maglev':'=',
'Maglev terminal':'Maglev terminali', // Maglev-terminal
'Spaceport':'Uzay limanı', // Romhavn
'Solar mirrors':'Güneş aynaları', // Solspeil / fase§Solspeil
'Solar mirror array':'Güneş aynası tarlası', // Solspeilfelt
'Asteroids':'Asteroitler', // fase§Asteroideraffineri
'Iron plates are melted in an induction tundish and cast between two cooled steel belts into a thin strip – straight to coil in minutes.':'Demir plakalar indüksiyon tandişinde ergitilir ve soğutulan iki çelik bant arasında ince şerit olarak dökülür: dakikalar içinde doğrudan rulo.',
'Stands in the line roll the strip endlessly down to its final gauge. Thinner coils fetch a better price.':'Hattaki tezgahlar şeridi kesintisiz olarak son kalınlığına indirir. Daha ince rulolar daha iyi fiyat getirir.',
'Magnetically levitated cargo pods in a low-pressure tube take over the exports. Everything sold gets the maglev price.':'İhracatı artık düşük basınçlı tüpte manyetik olarak havada duran kargo kapsülleri taşır. Satılan her şey maglev fiyatını alır.',
'A launch pad for reusable shuttles. The Moon base is built and supplied from here.':'Yeniden kullanılabilir mekikler için bir fırlatma rampası. Ay üssü buradan kurulur ve beslenir.',
'On the Moon regolith is melted and split by electricity: iron collects at the cathode, oxygen at the anode. The iron becomes space-grade steel.':'Ay\'da regolit ergitilir ve elektrikle ayrıştırılır: demir katotta, oksijen anotta toplanır. Demir, uzay sınıfı çelik olur.',
'An iron-nickel asteroid is cut by lasers, the metal is separated by magnets and melted by induction – all on solar power.':'Demir-nikel bir asteroit lazerlerle kesilir, metal mıknatıslarla ayrılır ve indüksiyonla ergitilir. Hepsi güneş enerjisiyle.',
'A huge mirror array concentrates sunlight on the refinery: the induction melters get 50% more power. The works are complete.':'Dev bir ayna tarlası güneş ışığını rafineriye toplar: indüksiyon ergiticiler %50 daha çok güç alır. Fabrika tamamlandı.',
'Steel coil':'Çelik rulo', // Stålkveil
'Space-grade steel':'Uzay sınıfı çelik', // Romstål
'Asteroid nickel steel':'Asteroit nikel çeliği', // Nikkelstål fra asteroide
'Waiting for plates from the tank house':'Tank salonundan plaka bekleniyor', // Venter på plater fra karhallen
'Bottleneck: belt caster':'Darboğaz: bantlı döküm makinesi', // Flaskehals: båndstøperen
'Bottleneck: induction tundish':'Darboğaz: indüksiyon tandişi', // Flaskehals: induksjonsfordeleren
'Bottleneck: down-coilers':'Darboğaz: rulo sarıcılar', // Flaskehals: haspler
'{0} t/min steel coil · {1} m/min':'{0} t/dk çelik rulo · {1} m/dk', // {0} t/min stålkveil · {1} m/min
'Bottleneck: solar power':'Darboğaz: güneş enerjisi', // Flaskehals: solkraft
'Bottleneck: regolith excavators':'Darboğaz: regolit kazıcıları', // Flaskehals: regolittgravere
'Bottleneck: cargo landers':'Darboğaz: kargo iniş araçları', // Flaskehals: lastelandere
'{0} t/min space steel · {1} reactors':'{0} t/dk uzay çeliği · {1} reaktör', // {0} t/min romstål · {1} reaktorer
'Bottleneck: cutting lasers':'Darboğaz: kesici lazerler', // Flaskehals: skjærelasere
'Bottleneck: magnetic separators':'Darboğaz: manyetik ayırıcılar', // Flaskehals: magnetseparatorer
'Bottleneck: induction melters':'Darboğaz: indüksiyon ergiticiler', // Flaskehals: induksjonssmelter
'Bottleneck: return tugs':'Darboğaz: dönüş römorkörleri', // Flaskehals: returslepere
'{0} t/min nickel steel':'{0} t/dk nikel çeliği', // {0} t/min nikkelstål
'{0} flights/min':'{0} uçuş/dk', // {0} ferder/min
'Ready – waiting for the Moon base':'Hazır: Ay üssünü bekliyor', // Klar – venter på månebasen
'Maglev price: truck ×{0}':'Maglev fiyatı: kamyon ×{0}', // Maglev-pris: lastebil ×{0}
'coilers':'sarıcı', // haspler
'reactors':'reaktör', // reaktorer
'+{0}% freight':'+%{0} taşıma', // +{0} % frakt
'Plates {0}/{1} t':'Plaka {0}/{1} t', // Plater {0}/{1} t
'{0} rolling stands':'{0} hadde tezgahı', // {0} valseverk
'{0} rolling stands – endless rolling is next':'{0} hadde tezgahı: sırada sonsuz haddeleme var', // {0} valseverk – endeløs valsing kommer
'truck · train · quay · maglev':'kamyon · tren · rıhtım · maglev', // bil · tog · kai · maglev
'220 years of steel – from Bessemer to the asteroids':'220 yıllık çelik: Bessemer\'den asteroitlere',
'Every furnace you built is still standing – from the Bessemer converter of 1880 to the induction furnace of 2050. Now the iron comes from the Moon and the asteroids.':'Kurduğun bütün ocaklar hâlâ ayakta: 1880\'in Bessemer konverterinden 2050\'nin indüksiyon ocağına kadar. Demir artık Ay\'dan ve asteroitlerden geliyor.',
'The iron plates from the tank house are melted in an induction tundish and cast between two water-cooled steel belts into a strip only a few millimetres thick – from liquid steel to coil in minutes.':'Tank salonundan gelen demir plakalar indüksiyon tandişinde ergitilir ve su soğutmalı iki çelik bant arasında yalnızca birkaç milimetre kalınlığında şerit olarak dökülür: sıvı çelikten ruloya dakikalar içinde.',
'The caster is far smaller than a normal continuous caster and casts much faster. Steel coils pay better than rebar. The line takes plates before the plate wagons, so buy more electrolysis tanks.':'Bu makine normal bir sürekli döküm makinesinden çok daha küçük ve çok daha hızlıdır. Çelik rulo, inşaat demirinden fazla kazandırır. Hat plakaları plaka vagonlarından önce alır, o yüzden daha çok elektroliz tankı satın al.',
'The new line stands in a new area below the works. Tap to close.':'Yeni hat, fabrikanın altındaki yeni alanda. Kapatmak için dokun.',
'Cargo pods float on magnets through a low-pressure tube – almost without air drag. Thousands of containers a day, and no rails to wear out.':'Kargo kapsülleri düşük basınçlı bir tüpte mıknatıslar üzerinde süzülür: neredeyse hiç hava direnci yok. Günde binlerce konteyner ve aşınacak ray yok.',
'All exports now go by maglev at a better price than the ship. Pod speed and tube vacuum add more.':'Tüm ihracat artık gemiden daha iyi fiyata maglev ile gidiyor. Kapsül hızı ve tüp vakumu fiyatı daha da artırır.',
'The sales truck now takes the goods to the terminal. Tap to close.':'Satış kamyonu ürünleri artık terminale götürüyor. Kapatmak için dokun.',
'On the Moon regolith is dug up and melted. Electricity splits the molten rock: iron and silicon collect at the cathode, oxygen rises at the anode.':'Ay\'da regolit kazılıp ergitilir. Elektrik, ergimiş kayayı ayrıştırır: demir ve silisyum katotta toplanır, oksijen anottan yükselir.',
'The iron becomes space-grade steel for building sites in orbit, the oxygen becomes rocket propellant. Cargo landers fly the steel to the spaceport.':'Demir, yörüngedeki şantiyeler için uzay sınıfı çelik olur; oksijen de roket yakıtına gider. Kargo iniş araçları çeliği uzay limanına uçurur.',
'The base is run from the lunar operations room. Tap to close.':'Üs, Ay operasyon odasından yönetilir. Kapatmak için dokun.',
'An asteroid of iron and nickel is cut up by lasers. Magnets separate the metal from the rock, and induction melters turn it into nickel steel.':'Demir ve nikelden bir asteroit lazerlerle parçalanır. Mıknatıslar metali kayadan ayırır, indüksiyon ergiticiler onu nikel çeliğine çevirir.',
'Everything runs on solar power. Return tugs bring the metal home. Build the solar mirror array to complete the works.':'Her şey güneş enerjisiyle çalışır. Dönüş römorkörleri metali eve getirir. Fabrikayı tamamlamak için güneş aynası tarlasını kur.',
'The refinery is run from the asteroid operations room. Tap to close.':'Rafineri, asteroit operasyon odasından yönetilir. Kapatmak için dokun.',
'Battery saver':'Pil tasarrufu', // Strømsparing
'30 frames per second and a slightly less sharp picture. The battery lasts longer.':'Saniyede 30 kare ve biraz daha az keskin görüntü. Pil daha uzun dayanır.',
// ---- menus and cards ----
'MARS':'=',
'Travel':'Yolculuk',
'City ship':'Şehir gemisi',
'income':'gelir',
'Production route':'Üretim yolu',
'Buy pads – what they mean':'Satın alma kareleri: anlamları',
'Double income forever':'Sonsuza dek çift gelir',
'Buy':'Satın al',
'✓ Owned':'✓ Senin',
'Restore purchases':'Satın alımları geri yükle',
'Restore':'Geri yükle',
'Privacy choices (ads)':'Gizlilik tercihleri (reklamlar)',
'Open':'Aç',
'Your stats':'İstatistiklerin',
'Language':'Dil',
'Zoom':'Yakınlık',
'Backup & restore code':'Yedek ve geri yükleme kodu',
'Goal: fly to <b>Mars</b>':'Hedef: <b>Mars\'a</b> uç',
'The ship is ready at the spaceport':'Gemi uzay limanında hazır',
// ---- menu: production route ----
'You choose where the steel goes. Change it here – some of them also have a green switch in the works.':'Çeliğin nereye gideceğini sen seçersin. Buradan değiştir; bazılarının fabrikada yeşil bir şalteri de var.',
'Later in the game you can choose where the steel goes – the choices show up here.':'Oyunun ilerisinde çeliğin nereye gideceğini seçebilirsin. Seçenekler burada görünür.',
'NEW':'YENİ',
'You can choose the production route':'Üretim yolunu seçebilirsin',
'New choice: {0}':'Yeni seçenek: {0}',
'You decide where the steel goes.':'Çeliğin nereye gideceğine sen karar verirsin.',
'Change it any time in the menu under <b>Production</b> – or stand on the green switch in the works.':'İstediğin zaman menüde <b>Üretim</b> altından değiştir ya da fabrikadaki yeşil şalterin üstünde dur.',
'Change it any time in the menu under <b>Production</b>.':'İstediğin zaman menüde <b>Üretim</b> altından değiştir.',
'Show me':'Göster',
'Later':'Sonra',
// ---- menu: what the pads mean ----
'What moves: the dashed frame creeps slowly round every pad that is not finished. Only the yellow ring (you can buy) pulses, and NEXT blinks softly. A pad with nothing moving except the frame cannot be bought yet.':'Hareket edenler: kesik çizgili çerçeve, tamamlanmamış her karenin çevresinde yavaşça döner. Yalnızca sarı halka (satın alabilirsin) nabız gibi atar, SIRADA yazısı da hafifçe yanıp söner. Çerçevesinden başka bir şeyi kıpırdamayan kare henüz satın alınamaz.',
// ---- Mars ----
'Better everything {0}':'Her şey daha iyi {0}',
'Mars: {0}':'=',
'Mars: {0}!':'=',
'Everything on Mars is 40 % faster':'Mars\'ta her şey %40 daha hızlı',
'Goal reached: {0} people':'Hedefe ulaşıldı: {0} kişi',
'{0} people live on Mars! +{1} rare metal':'Mars\'ta {0} kişi yaşıyor! +{1} nadir metal',
'The rover found: {0}':'Gezicinin bulduğu: {0}',
'The rover is back':'Gezici döndü',
'+{0} rare metal':'+{0} nadir metal',
'{0}× {1}':'{0}× {1}',
'Robots work while you are away. Get the Ore line and the Steel line':'Sen yokken robotlar çalışır. Cevher hattını ve Çelik hattını kur',
'<b>+{0}</b> steel on Mars':'Mars\'ta <b>+{0}</b> çelik',
'<b>+{0}</b> steel':'<b>+{0}</b> çelik',
'<b>+{0}</b> people':'<b>+{0}</b> kişi',
'Back on Mars':'Yeniden Mars\'ta',
'Mars worked for {0} while you were away:':'Sen yokken Mars {0} çalıştı:',
'While you were away:':'Sen yokken:',
'OK':'Tamam',
'Welcome to Mars!':'Mars\'a hoş geldin!',
'Money is no use here. Build with what you find':'Burada para işe yaramaz. Bulduklarınla inşa et',
'+{0} steel':'+{0} çelik',
'Clean panels! Everything on Mars runs 2× for 90 seconds':'Paneller tertemiz! Mars\'ta her şey 90 saniye boyunca 2× çalışıyor',
'Rover':'Gezici',
'Call a ship':'Gemi çağır',
'A ship from Earth: +{0} people and {1} rare metal':'Dünya\'dan bir gemi: +{0} kişi ve {1} nadir metal',
'{0}: everything flows by itself now!':'{0}: artık her şey kendiliğinden akıyor!',
'{0} level {1}: twice as much!':'{0}, seviye {1}: iki katı!',
'{0} built!':'{0} kuruldu!',
'The first people are on their way':'İlk insanlar yolda',
'Carry red ore to the furnace. It becomes steel':'Kızıl cevheri fırına taşı. Çeliğe dönüşür',
'Carry ice to the plant. More water, more people':'Buzu tesise taşı. Daha çok su, daha çok insan',
'Carry food to the city':'Yiyecekleri şehre taşı',
'Send the rover out to find new places':'Yeni yerler bulması için geziciyi gönder',
'Mars is about to change. Watch the ground':'Mars değişmek üzere. Zemini izle',
'Settlers arrive all the time now':'Artık sürekli yerleşimci geliyor',
'{0} sec':'{0} sn',
'{0} hours':'{0} saat',
'The rover is out looking for something new':'Gezici yeni bir şey arıyor',
'The rover is out':'Gezici dışarıda',
'back in {0}':'dönüş: {0}',
'Where should the rover go?':'Gezici nereye gitsin?',
'Signal {0}':'Sinyal {0}',
'something new':'yeni bir şey',
'Collect rare metal':'Nadir metal topla',
'It drives by itself, also when the game is closed.':'Oyun kapalıyken bile kendi başına gider.',
'Not now':'Şimdi değil',
'The rover is on its way':'Gezici yola çıktı',
'Goal: build <b>{0}</b>':'Hedef: <b>{0}</b> kur',
'Carry the crates here':'Sandıkları buraya taşı',
'{0} to go':'{0} kaldı',
'Fetch crates at the ship':'Gemiden sandık al',
'Mars: <b>{0}</b>':'=',
'Goal: <b>{0} people</b>':'Hedef: <b>{0} kişi</b>',
'Tip the ore into the furnace':'Cevheri fırına boşalt',
'Bring the steel to the store':'Çeliği depoya götür',
'Tip the ice into the water plant':'Buzu su tesisine boşalt',
'Bring the food to the city':'Yiyecekleri şehre götür',
'Fill the backpack':'Sırt çantanı doldur',
'A meteorite! Fetch the rare metal':'Bir göktaşı! Nadir metali al',
'Sweep the dusty panels: 2× speed':'Tozlu panelleri süpür: 2× hız',
'Send the rover out':'Geziciyi gönder',
'New invention: {0}':'Yeni buluş: {0}',
'Fetch the steel':'Çeliği al',
'Fetch red ore at the mine':'Madenden kızıl cevher al',
'Fetch ice':'Buz al',
'Fetch food for the city':'Şehir için yiyecek al',
'Saving for {0}':'Biriktiriliyor: {0}',
'{0} steel':'{0} çelik',
'Mars is changing by itself':'Mars kendi kendine değişiyor',
'Mars':'=',
'{0} people':'{0} kişi',
'{0} steel/min':'{0} çelik/dk',
'{0} rare metal':'{0} nadir metal',
'LANDING SITE':'İNİŞ ALANI',
'{0} crates':'{0} sandık',
'2× {0} s':'2× {0} sn',
'TRAVEL':'UÇUŞ',
'EARTH':'DÜNYA',
'Fly to Earth':'Dünya\'ya uç',
'Fly to Mars':'Mars\'a uç',
'{0}/min':'{0}/dk',
'Carry supply crates to the ring.':'Malzeme sandıklarını halkaya taşı.',
'{0} of {1} crates':'{0} / {1} sandık',
'In the backpack: {0}':'Sırt çantasında: {0}',
'{0} for ever':'sonsuza dek {0}',
'Unknown signal':'Bilinmeyen sinyal',
'Something is hidden in the dust. Send the rover to find out.':'Tozun altında bir şey saklı. Öğrenmek için geziciyi gönder.',
'The trip takes {0}':'Yolculuk süresi: {0}',
'Everything flows by itself.':'Her şey kendiliğinden akıyor.',
'The last step: a line that carries everything by itself.':'Son adım: her şeyi kendi taşıyan bir hat.',
'Robots that carry for you. The last level is a line that carries everything by itself.':'Senin yerine taşıyan robotlar. Son seviye, her şeyi kendi taşıyan bir hattır.',
'Finished':'Tamamlandı',
'next: {0} steel':'sıradaki: {0} çelik',
'Each level: {0}.':'Her seviye: {0}.',
'Every 10th level doubles it.':'Her 10. seviye ikiye katlar.',
'Stay on the pad to keep buying.':'Satın almaya devam etmek için karede kal.',
'Level {0} of {1}':'Seviye {0} / {1}',
'Level {0}':'Seviye {0}',
'Back in {0}':'Dönüş: {0}',
'Ready':'Hazır',
'costs {0} rare metal':'bedeli {0} nadir metal',
'A ship from Earth':'Dünya\'dan bir gemi',
'Brings more people and {0} rare metal. Paid for with money from the works on Earth.':'Daha çok insan ve {0} nadir metal getirir. Parası Dünya\'daki fabrikadan ödenir.',
'Ready again in {0}':'Yeniden hazır: {0}',
'next they need more homes':'sırada: daha çok ev gerek',
'next they need more water':'sırada: daha çok su gerek',
'next they need more food':'sırada: daha çok yiyecek gerek',
'digging {0}':'kazılıyor: {0}',
'drilling {0}':'sondaj: {0}',
'{0} water of {1}':'{0} / {1} su',
'Up to {0} food':'En çok {0} yiyecek',
'{0} food':'{0} yiyecek',
'room for {0}':'{0} kişilik yer',
'Power {0} %':'Güç %{0}',
'too little':'yetersiz',
'Up to {0} steel':'En çok {0} çelik',
'{0} inventions':'{0} buluş',
'next step in about {0}':'sonraki adıma yaklaşık {0}',
'A meteorite has landed! Fetch the rare metal':'Bir göktaşı düştü! Nadir metali al',
'The storm is over. Sweep the panels for 2× speed':'Fırtına bitti. 2× hız için panelleri süpür',
'A dust storm is coming!':'Toz fırtınası geliyor!',
'A ship to Mars is ready at the spaceport!':'Mars gemisi uzay limanında hazır!',
'stand here to fly':'uçmak için burada dur',
'{0} h {1}':'{0} sa {1}',
'GO':'GİT',
'Next: twice as much':'Sıradaki: iki katı',
'BUILD':'KUR',
'INVENTION':'BULUŞ',
'on its way':'yolda',
'ready':'hazır',
'on its way back':'dönüş yolunda',
'people from Earth':'Dünya\'dan insanlar',
'STORE':'DEPO',
'ICE':'BUZ',
'FOOD':'YİYECEK',
'Hi!':'Selam!',
// ---- menus and cards ----
'To Mars':'Mars\'a',
'Stand still on the ring and the ship takes you to Mars, where you build a city of your own. The works here keeps running while you are away.':'Halkada kıpırdamadan dur, gemi seni Mars\'a götürsün. Orada kendi şehrini kurarsın. Sen yokken buradaki fabrika çalışmaya devam eder.',
// ---- 2x income ----
'2× income while you play':'Oynarken 2× gelir',
'{0} left':'{0} kaldı',
'Watch a short video: <b>+10 minutes of 2× income</b>. Watch more to add more time – up to 2 hours.':'Kısa bir video izle: <b>+10 dakika 2× gelir</b>. Daha çok süre için daha çok izle: en fazla 2 saat.',
'<b>The clock keeps running when the game is closed.</b> It doubles what you earn while playing – not the money earned while you are away (you get a separate video to double that when you come back).':'<b>Oyun kapalıyken de süre işler.</b> Oynarken kazandığını ikiye katlar, sen yokken kazanılan parayı değil (onu ikiye katlamak için dönüşünde ayrı bir video çıkar).',
'▶ Watch video (+10 min)':'▶ Video izle (+10 dk)',
'Full – 2 hours saved up.':'Dolu: 2 saat birikti.',
'No video available right now.':'Şu anda video yok.',
'2× income: {0}':'2× gelir: {0}',
'You have <b>{0}</b> of 2× income.<br>The time left is shown at the bottom right. The clock keeps running when the game is closed. It doubles what you earn while playing, not the money earned while you are away – that has its own video when you come back. Watch more videos to add more time (up to 2 hours).':'<b>{0}</b> 2× gelirin var.<br>Kalan süre sağ altta görünür. Oyun kapalıyken de süre işler. Oynarken kazandığını ikiye katlar, sen yokken kazanılan parayı değil; onun için dönüşünde ayrı bir video çıkar. Daha çok süre için daha çok video izle (en fazla 2 saat).',
'Double income – thank you!':'Çift gelir: teşekkürler!',
'Everything your works earns counts twice, for good – and no more full-screen ads. Bought once.':'Fabrikanın kazandığı her şey sonsuza dek iki kat sayılır ve tam ekran reklam da kalmaz. Tek seferlik ödeme.',
'2× income has ended – tap ▶ 2× for more':'2× gelir bitti: devamı için ▶ 2× düğmesine dokun',
'2× income has ended':'2× gelir bitti',
'Tip: 2× income':'İpucu: 2× gelir',
'Watch a short video to get <b>2× income for 10 minutes</b>. Watch more to add more time – up to 2 hours.<br>It doubles what you earn while playing. The clock keeps running when you close the game.<br><br>Tap <b>▶ 2×</b> at the bottom right any time.':'<b>10 dakika boyunca 2× gelir</b> için kısa bir video izle. Daha çok süre için daha çok izle: en fazla 2 saat.<br>Oynarken kazandığını ikiye katlar. Oyunu kapatsan da süre işler.<br><br>İstediğin zaman sağ alttaki <b>▶ 2×</b> düğmesine dokun.',
'▶ Watch video':'▶ Video izle',
'Tip: tap ▶ 2× for double income while you play':'İpucu: oynarken çift gelir için ▶ 2× düğmesine dokun',
// ---- small windows (feedback, cloud save, updates) ----
'Help us make the game better?':'Oyunu geliştirmemize yardım eder misin?',
'Share anonymous play stats – how long you play, how far you get and crash reports. No name, no ad ID. You can change this any time in Settings.':'Anonim oyun verilerini paylaş: ne kadar oynadığın, nereye kadar geldiğin ve çökme raporları. Ad yok, reklam kimliği yok. Bunu istediğin zaman Ayarlar\'dan değiştirebilirsin.',
'Yes, share':'Evet, paylaş',
'No thanks':'Hayır, sağ ol',
'Privacy policy':'Gizlilik politikası',
'Players who share can see how they compare with other players.':'Paylaşan oyuncular, diğer oyunculara göre nerede olduklarını görebilir.',
'Send feedback':'Geri bildirim gönder',
'What did you like? What was hard, slow or broken? (Please no personal information.)':'Neyi sevdin? Ne zor, yavaş ya da bozuktu? (Lütfen kişisel bilgi yazma.)',
'Thanks! Your feedback was sent.':'Teşekkürler! Geri bildirimin gönderildi.',
'You can read this again under Send feedback.':'Bunu “Geri bildirim gönder” bölümünde tekrar okuyabilirsin.',
'Replies from Studio.grane':'Studio.grane’den yanıtlar',
'Reply from Studio.grane':'Studio.grane’den yanıt',
'Write back':'Yanıt yaz',
'We may reply here in the game.':'Sana burada, oyunda yanıt verebiliriz.',
'Write a few words first.':'Önce birkaç kelime yaz.',
'Cloud save':'Bulut kaydı',
'Your restore code':'Geri yükleme kodun',
'Copy code':'Kodu kopyala',
'Code copied.':'Kod kopyalandı.',
'Write it down: ':'Bunu bir yere yaz: ',
'Keep this code somewhere safe. On a new phone, open the game, go to Settings, Backup and restore code, and type it in.':'Bu kodu güvenli bir yerde sakla. Yeni telefonda oyunu aç, Ayarlar\'da Yedek ve geri yükleme kodu\'na gir ve kodu yaz.',
'Moving from another phone?':'Başka bir telefondan mı geliyorsun?',
'Type the code from your other phone. This replaces the progress on this phone.':'Diğer telefonundaki kodu yaz. Bu telefondaki ilerlemenin yerine geçer.',
'Tap Restore again to replace the progress on this phone.':'Bu telefondaki ilerlemeyi değiştirmek için Geri yükle\'ye bir daha dokun.',
'Restoring…':'Geri yükleniyor…',
'Restored! Starting again…':'Geri yüklendi! Yeniden başlatılıyor…',
'The code has 12 letters and numbers.':'Kod 12 harf ve rakamdan oluşur.',
'That is the code for this phone.':'Bu, bu telefonun kodu.',
'No save found with that code.':'Bu kodla kayıt bulunamadı.',
'Could not reach the server. Check your connection and try again.':'Sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.',
'Not online':'Çevrimdışı',
'Back':'Geri',
'Players who share anonymous play stats also see how they compare with other players.':'Anonim oyun verilerini paylaşan oyuncular, diğer oyunculara göre nerede olduklarını da görür.',
'Share stats':'Verileri paylaş',
'Nothing to compare yet.':'Henüz karşılaştıracak bir şey yok.',
'Opening store…':'Mağaza açılıyor…',
'Update':'Güncelle',
'Game update ready':'Oyun güncellemesi hazır',
'New version {0} in the App Store':'App Store\'da yeni sürüm: {0}',
'New version {0} in the Google Play':'Google Play\'de yeni sürüm: {0}',
'{0} · not enough players yet':'{0} · henüz yeterli oyuncu yok',
'{0} · ahead of {1}% of players':'{0} · oyuncuların %{1} kadarından öndesin',
'TAP TO SKIP':'GEÇMEK İÇİN DOKUN',
'Open your phone to play':'Oynamak için telefonunun kapağını aç',
'This screen is too small for {0}':'Bu ekran şunun için çok küçük: {0}',
'Your ad choices cannot be changed right now. Try again later.':'Reklam tercihlerin şu anda değiştirilemiyor. Sonra yeniden dene.',
'The video was closed too early, so there is no reward.':'Video çok erken kapatıldı, bu yüzden ödül yok.',
'No video is ready right now. Try again in a moment.':'Şu anda hazır video yok. Birazdan yeniden dene.',
'Purchases restored':'Satın alımlar geri yüklendi',
'This item is not available right now.':'Bu ürün şu anda kullanılamıyor.',
'Your purchase is safe. It is added when you are back online.':'Satın alımın güvende. Yeniden çevrimiçi olduğunda eklenecek.',
'No purchases to restore on this account.':'Bu hesapta geri yüklenecek satın alım yok.',
'Could not reach the store. Try again in a moment.':'Mağazaya ulaşılamadı. Birazdan yeniden dene.',
'Could not load it. Check the connection and try again.':'Yüklenemedi. Bağlantını kontrol edip yeniden dene.',
// ---- menus and cards ----
'Time played':'Oynanan süre',
'Era reached':'Ulaşılan çağ',
'Heats cast':'Yapılan döküm',
'Money earned in total':'Toplam kazanılan para',
'IDLE · STEEL TYCOON':'IDLE · ÇELİK PATRONU',
'What\'s new':'Yenilikler',
// ---- menu: production route ----
'Steel shop':'Çelikhane',
'The hot metal goes to the furnace and becomes steel.':'Sıvı ham demir ocağa gider ve çelik olur.',
'The hot metal is cast into pig iron and sold.':'Sıvı ham demir, pik demir olarak dökülüp satılır.',
'The caster takes all the steel it can; the rest is cast into ingots.':'Sürekli döküm alabildiği kadar çeliği alır, gerisi ingot olarak dökülür.',
'All steel is cast into ingots. The caster stands still.':'Tüm çelik ingot olarak dökülür. Sürekli döküm durur.',
'All steel goes to the continuous caster. The ingot pit stands still.':'Tüm çelik sürekli döküme gider. İngot çukuru durur.',
'The mill rolls rebar only.':'Haddehane yalnızca inşaat demiri üretir.',
'The mill rolls rebar and wire rod in turns.':'Haddehane sırayla inşaat demiri ve filmaşin üretir.',
'The mill rolls wire rod only.':'Haddehane yalnızca filmaşin üretir.',
'Less DRI: needs less power and lime, but dirtier steel and more CO₂.':'Az DRI: daha az güç ve kireç ister, ama çelik daha kirli, CO₂ daha yüksek olur.',
'A mix in the middle.':'İkisinin ortası bir karışım.',
'More DRI: cleaner steel and lower CO₂, but more power and lime.':'Çok DRI: daha temiz çelik ve daha düşük CO₂, ama daha çok güç ve kireç.',
'DR pellets':'DR peleti',
'Clean pellets: less slag and power.':'Temiz pelet: daha az cüruf ve güç.',
'Blast furnace':'Yüksek fırın',
'Cheaper pellets: more pellets per contract, but more slag and power.':'Ucuz pelet: sözleşme başına daha çok pelet, ama daha çok cüruf ve güç.',
'Goes on to the next station, which makes it worth more.':'Sonraki istasyona geçer, orada değeri artar.',
'Sold as it is, right here.':'Olduğu gibi, hemen burada satılır.',
// ---- menu: what the pads mean ----
'Not enough money yet':'Para henüz yetmiyor',
'Grey dashed frame and a white price. You can still stop on it: the money you have goes in and is kept (green fill).':'Gri kesikli çerçeve ve beyaz fiyat. Yine de üstünde durabilirsin: elindeki para içine girer ve saklanır (yeşil dolgu).',
'You can buy it':'Satın alabilirsin',
'Yellow frame, yellow price and a pulsing yellow ring. Stop on the pad and stand still to buy.':'Sarı çerçeve, sarı fiyat ve nabız gibi atan sarı halka. Satın almak için karede kıpırdamadan dur.',
'Partly paid':'Bir kısmı ödendi',
'The green fill rises as you pay. The price shows what is left. It stays paid when you walk off – come back to pay the rest.':'Ödedikçe yeşil dolgu yükselir. Fiyat, kalan tutarı gösterir. Uzaklaşsan da ödediğin durur; gerisi için geri gel.',
'Bottleneck – buy this first':'Darboğaz: önce bunu al',
'Red tile, red frame and a ! in the corner (its name plate is red too): this upgrade fixes what is holding the works back right now.':'Kırmızı karo, kırmızı çerçeve ve köşede bir ! (ad levhası da kırmızı): bu geliştirme, şu anda fabrikayı yavaşlatan şeyi giderir.',
'Bought – next level ready':'Alındı, sonraki seviye hazır',
'NEXT blinks softly after you bought a level and can afford the next one. Step off and on again – or tap the pad – to buy it. One level per visit, so you never buy by mistake.':'Bir seviye aldıktan sonra paran sonrakine de yetiyorsa SIRADA yazısı hafifçe yanıp söner. Almak için kareden inip yeniden bas ya da kareye dokun. Her gelişte bir seviye: yanlışlıkla satın almazsın.',
'Hire a helper':'Yardımcı tut',
'Filled figures are helpers you have, dashed ones are free places.':'Dolu figürler tuttuğun yardımcılar, kesik çizgililer boş yerler.',
'Build something new':'Yeni bir şey kur',
'Blue tile with a +: builds a new station or plant.':'+ işaretli mavi karo: yeni bir istasyon ya da tesis kurar.',
'New mill':'Yeni fabrika',
'A gold tile with a star. READY when you can start over with a bonus, — when not yet.':'Yıldızlı altın karo. Bonusla baştan başlayabileceğin zaman HAZIR, henüz değilse — yazar.',
'Restart a mothballed plant':'Devre dışı bir tesisi yeniden çalıştır',
'LOCKED with a padlock: a later furnace needs it first. When the symbol is green it can be restarted.':'Asma kilitli KİLİTLİ yazısı: önce ilerideki bir ocağın buna ihtiyaç duyması gerekir. Simge yeşilse yeniden çalıştırılabilir.',
'Tears down an old plant that is no longer used.':'Artık kullanılmayan eski bir tesisi yıkar.',
'Maxed':'Son seviye',
'A small tile with a check mark: nothing more to buy there.':'Onay işaretli küçük karo: orada satın alınacak bir şey kalmadı.',
'Zoomed far out':'Çok uzaktan bakınca',
'Pads close to each other are shown as one tile with +2, +3 … Zoom in to see them all.':'Birbirine yakın kareler +2, +3 … yazan tek bir karo olarak görünür. Hepsini görmek için yakınlaştır.',
// ---- what's new ----
 'Now in 8 more languages (Beta).':'Artık 8 dilde daha (Beta).',
 'You can change the language in Settings.':'Dili Ayarlar bölümünden değiştirebilirsin.',
 'Bug fixes.':'Hata düzeltmeleri.',
// ---- Mars, the ship and the planets: names and descriptions ----
'Habitat':'Yaşam alanı',
'The first dome: air, beds and a kitchen for four people.':'İlk kubbe: dört kişi için hava, yatak ve bir mutfak.',
'Solar field':'Güneş tarlası',
'Power for everything. Mars gets less than half the sunlight of the Earth.':'Her şey için güç. Mars, Dünya\'ya gelen güneş ışığının yarısından azını alır.',
'Steel furnace':'Çelik fırını',
'Mars is red because it is rusty. The furnace takes the oxygen out of the rust and leaves steel.':'Mars kızıldır, çünkü paslıdır. Fırın pastaki oksijeni alır, geriye çelik kalır.',
'Water plant':'Su tesisi',
'Melts and cleans the ice from under the sand. Water gives drink and air.':'Kumun altındaki buzu eritir ve temizler. Su, içecek ve hava demektir.',
'Greenhouse':'Sera',
'Grows food under glass, with warm lamps and water from the plant.':'Cam altında, sıcak lambalar ve tesisten gelen suyla yiyecek yetiştirir.',
'Rover garage':'Gezici garajı',
'A rover that drives out alone and finds new places.':'Tek başına yola çıkıp yeni yerler bulan bir gezici.',
'Laboratory':'Laboratuvar',
'Turns rare metal into inventions that last for ever.':'Nadir metali sonsuza dek kalan buluşlara çevirir.',
'Air factory':'Hava fabrikası',
'Makes gases that hold on to the heat. Mars begins to thaw.':'Isıyı tutan gazlar üretir. Mars\'ın buzu çözülmeye başlar.',
'Mars spaceport':'Mars uzay limanı',
'Big ships from Earth bring settlers all the time.':'Dünya\'dan gelen büyük gemiler sürekli yerleşimci getirir.',
'Sky mirrors':'Gök aynaları',
'Huge mirrors in orbit that send more sunlight down to Mars.':'Yörüngedeki dev aynalar Mars\'a daha çok güneş ışığı yollar.',
'Magnetic shield':'Manyetik kalkan',
'Mars has no magnetic field of its own. The shield keeps the new air from being blown away by the Sun.':'Mars\'ın kendi manyetik alanı yok. Kalkan, yeni havanın Güneş tarafından savrulmasını önler.',
'Backpack':'Sırt çantası',
'+4 to carry':'taşıma +4',
'Boots':'Botlar',
'+7 % speed':'+%7 hız',
'Excavators':'Kazıcılar',
'more ore':'daha çok cevher',
'more steel':'daha çok çelik',
'Solar panels':'Güneş panelleri',
'more power':'daha çok güç',
'Ice drills':'Buz matkapları',
'more ice':'daha çok buz',
'more water':'daha çok su',
'Homes':'Evler',
'room for more people':'daha çok insana yer',
'more food':'daha çok yiyecek',
'Mars changes faster':'Mars daha hızlı değişir',
'+25 % on the change of Mars':'Mars\'ın değişimine +%25',
'Ore line':'Cevher hattı',
'drives ore to the furnace':'cevheri fırına taşır',
'Steel line':'Çelik hattı',
'drives steel to the store':'çeliği depoya taşır',
'Ice line':'Buz hattı',
'drives ice to the water plant':'buzu su tesisine taşır',
'Food line':'Yiyecek hattı',
'drives food to the city':'yiyecekleri şehre taşır',
'Ice cliffs':'Buz kayalıkları',
'Clean blue ice, right at the surface.':'Tam yüzeyde, tertemiz mavi buz.',
'Red ridge':'Kızıl sırt',
'The richest iron ore on Mars.':'Mars\'ın en zengin demir cevheri.',
'An old probe':'Eski bir sonda',
'It landed here more than a hundred years ago. The metal can still be used.':'Yüz yılı aşkın süre önce buraya indi. Metali hâlâ işe yarar.',
'Lava tube':'Lav tüneli',
'A huge cave made by lava. A whole city district fits inside.':'Lavın oyduğu dev bir mağara. İçine koca bir mahalle sığar.',
'Warm ground':'Sıcak toprak',
'Heat from deep down that can be turned into power.':'Derinden gelen ve elektriğe çevrilebilen ısı.',
'Meteorite field':'Göktaşı alanı',
'Hundreds of iron meteorites lie on the sand.':'Kumun üstünde yüzlerce demir göktaşı yatıyor.',
'Salt flats':'Tuz düzlükleri',
'Minerals the plants need.':'Bitkilerin ihtiyaç duyduğu mineraller.',
'Polar ice':'Kutup buzu',
'Ice several kilometres thick.':'Kilometrelerce kalınlıkta buz.',
'The great canyon':'Büyük kanyon',
'Ten times longer and four times deeper than any canyon on Earth.':'Dünya\'daki bütün kanyonlardan on kat uzun, dört kat derin.',
'Old river bed':'Eski nehir yatağı',
'Water ran here billions of years ago. It will again.':'Milyarlarca yıl önce burada su akardı. Yine akacak.',
'Better drills':'Daha iyi matkaplar',
'Warm suits':'Sıcak giysiler',
'Red-light lamps':'Kırmızı ışıklı lambalar',
'Double-sided panels':'Çift yüzlü paneller',
'Printed homes':'Basılmış evler',
'Hydrogen furnace':'Hidrojen fırını',
'Smart robots':'Akıllı robotlar',
'Ice melter':'Buz eritici',
'Moss that likes the cold':'Soğuğu seven yosun',
'Fusion power':'Füzyon enerjisi',
'Stronger glass':'Daha güçlü cam',
'City computer':'Şehir bilgisayarı',
'Trees that grow fast':'Hızlı büyüyen ağaçlar',
'The red planet':'Kızıl gezegen',
'The frost melts':'Kırağı eriyor',
'It is getting warmer. The frost in the craters turns to water.':'Hava ısınıyor. Kraterlerdeki kırağı suya dönüşüyor.',
'Thicker air':'Daha yoğun hava',
'The sky is getting lighter, and the wind carries clouds.':'Gökyüzü açılıyor, rüzgâr bulut taşıyor.',
'The first lake':'İlk göl',
'Open water on Mars, for the first time in three billion years!':'Mars\'ta açık su: üç milyar yıldır ilk kez!',
'Moss':'Yosun',
'The first plants grow outdoors.':'İlk bitkiler dışarıda yetişiyor.',
'Grass':'Çimen',
'The plains turn green.':'Ovalar yeşeriyor.',
'Forest':'Orman',
'Trees. Real trees.':'Ağaçlar. Gerçek ağaçlar.',
'Blue sky':'Mavi gökyüzü',
'Take off your helmet. The air is good. Mars is alive!':'Kaskını çıkar. Hava güzel. Mars yaşıyor!',
'ice and water':'buz ve su',
'steel':'çelik',
'food':'yiyecek',
'room for people':'insanlar için yer',
'power':'güç',
'speed for the change of Mars':'Mars\'ın değişim hızı',
'everything':'her şey',
'Supply crates':'Malzeme sandıkları',
'Building parts, air and food from the ship. New crates keep coming until the furnace runs.':'Gemiden yapı parçaları, hava ve yiyecek. Fırın çalışana kadar yeni sandıklar gelmeye devam eder.',
'Red ore':'Kızıl cevher',
'Sand and stone full of rust. That is what makes Mars red.':'Pas dolu kum ve taş. Mars\'ı kızıl yapan budur.',
'Mars steel':'Mars çeliği',
'Steel from the furnace. Bring it to the store. Everything on Mars is paid for with it.':'Fırından çıkan çelik. Depoya götür. Mars\'ta her şey onunla ödenir.',
'Ice':'Buz',
'Old ice from under the sand. Brought to the plant it becomes water and air.':'Kumun altından eski buz. Tesise götürünce su ve hava olur.',
'Food':'Yiyecek',
'Potatoes, beans and salad from the greenhouse. More food, more people.':'Seradan patates, fasulye ve salata. Daha çok yiyecek, daha çok insan.',
'The ship':'Gemi',
'It brought you here. The journey took seven months.':'Seni buraya o getirdi. Yolculuk yedi ay sürdü.',
'To Earth':'Dünya\'ya',
'Stand still on the ring to fly home. Mars keeps working while you are away, and the works on Earth earns while you are here.':'Eve uçmak için halkada kıpırdamadan dur. Sen yokken Mars çalışmaya devam eder, sen buradayken de Dünya\'daki fabrika kazanır.',
'Steel store':'Çelik deposu',
'What you can build with.':'Yapı kurmak için elindeki çelik.',
'Ore hopper':'Cevher haznesi',
'Tip red ore in here. Two loads of ore become one load of steel.':'Kızıl cevheri buraya boşalt. İki yük cevherden bir yük çelik çıkar.',
'Ice hopper':'Buz haznesi',
'Tip ice in here.':'Buzu buraya boşalt.',
'Kitchen':'Mutfak',
'The food for the whole city is brought here.':'Bütün şehrin yiyeceği buraya getirilir.',
'The city':'Şehir',
'Homes for everybody who moves here. More people make everything go faster. They need room, water and food – but nobody ever leaves.':'Buraya taşınan herkes için evler. İnsan arttıkça her şey hızlanır. Yer, su ve yiyecek isterler, ama kimse çekip gitmez.',
'Power for everything on Mars. After a dust storm you can sweep the panels: then everything goes twice as fast for a while.':'Mars\'taki her şey için güç. Toz fırtınasından sonra panelleri süpürebilirsin: o zaman her şey bir süre iki kat hızlı çalışır.',
'Takes the oxygen out of the rusty ore. What is left is steel, and the oxygen is good to breathe.':'Paslı cevherin oksijenini alır. Geriye çelik kalır, oksijen de solumaya yarar.',
'Ore mine':'Cevher madeni',
'Excavators dig the red ground.':'Kazıcılar kızıl toprağı kazar.',
'Ice field':'Buz sahası',
'Drills reach the ice under the sand.':'Matkaplar kumun altındaki buza ulaşır.',
'Melts and cleans the ice. Water is for drinking, for the plants and for making air.':'Buzu eritir ve temizler. Su; içmek, bitkiler ve hava üretmek içindir.',
'Warm and bright all year round.':'Bütün yıl sıcak ve aydınlık.',
'The rover drives alone, also when the game is closed. It finds places that make you stronger for ever.':'Gezici, oyun kapalıyken bile tek başına gider. Seni sonsuza dek güçlendiren yerler bulur.',
'Rare metal becomes inventions here. You get rare metal from meteorites, from the rover and when the city grows.':'Nadir metal burada buluşlara dönüşür. Nadir metali göktaşlarından, geziciden ve şehir büyüdükçe kazanırsın.',
'Its gases keep the heat in. Step by step Mars gets warmer, wetter and greener.':'Gazları ısıyı içeride tutar. Mars adım adım ısınır, sulanır ve yeşerir.',
'Settlers arrive all the time. You can also call a big ship from Earth. That is the one thing you pay for with money.':'Sürekli yerleşimci gelir. Dünya\'dan büyük bir gemi de çağırabilirsin. Parayla ödediğin tek şey budur.',
'Mirror station':'Ayna istasyonu',
'Steers the huge mirrors in the sky.':'Gökteki dev aynaları yönlendirir.',
'Protects the new air from the Sun.':'Yeni havayı Güneş\'ten korur.',
'Meteorite':'Göktaşı',
'Fell from the sky just now. It holds rare metal. Fetch it when you like.':'Az önce gökten düştü. İçinde nadir metal var. İstediğin zaman al.',
'The rover':'Gezici',
'On its way back with something.':'Bir şeyle geri dönüyor.',
// ---- explanations (hold a finger on a thing) ----
'You carry more items at a time, so every trip moves more.':'Bir seferde daha çok parça taşırsın, her tur daha çok iş görür.',
'You walk faster between the stations.':'İstasyonlar arasında daha hızlı yürürsün.',
'More scrap deliveries to the scrap pile: it refills faster and holds more.':'Hurda yığınına daha çok teslimat: daha hızlı dolar ve daha çok alır.',
'An overhead crane with a lifting magnet moves scrap from the pile to the charging area by itself. Each level lifts more and moves faster.':'Mıknatıslı bir tavan vinci, hurdayı yığından şarj alanına kendisi taşır. Her seviyede daha çok kaldırır ve hızlanır.',
'More room for scrap at the furnace: a bigger scrap box (converter), more charging boxes (open hearth), a bigger scrap bucket (arc furnace) or a faster charging conveyor.':'Ocakta hurdaya daha çok yer: daha büyük hurda kutusu (konverter), daha çok şarj kasası (Siemens-Martin), daha büyük hurda sepeti (ark ocağı) ya da daha hızlı şarj konveyörü.',
'A bigger lifting magnet on the charging crane (conveyor charging): each level lifts more scrap per trip.':'Şarj vincine daha büyük mıknatıs (konveyörlü şarj): her seviyede bir seferde daha çok hurda kaldırır.',
'A second scrap pile with its own deliveries – twice as much scrap to pick from.':'Kendi teslimatları olan ikinci bir hurda yığını: alabileceğin hurda iki katına çıkar.',
'The scrap bucket is preheated with hot off-gas before charging. Warm scrap melts with less electricity.':'Hurda sepeti şarjdan önce sıcak baca gazıyla ısıtılır. Sıcak hurda daha az elektrikle ergir.',
'A bigger furnace or converter: more steel per heat. It also needs more scrap, hot metal and supplies.':'Daha büyük ocak ya da konverter: döküm başına daha çok çelik. Ayrıca daha çok hurda, sıvı ham demir ve malzeme ister.',
'Faster melting or blowing: a stronger blowing engine (Bessemer), stronger burners (open hearth), a stronger O₂ lance (LD) or more transformer power (arc furnace).':'Daha hızlı ergitme ya da üfleme: daha güçlü üfleyici (Bessemer), daha güçlü brülörler (Siemens-Martin), daha güçlü O₂ lansı (LD) ya da daha çok trafo gücü (ark ocağı).',
'Less time from a melted bath to steel that is ready to tap: sampling, temperature and analysis go faster.':'Ergimiş banyodan döküme hazır çeliğe daha kısa süre: numune, sıcaklık ve analiz hızlanır.',
'Automated tapping: a robot fills the tap hole with sand, the tilting is controlled automatically and the ladle car stands ready. Each level makes the tap itself (and the converter’s charging tilt) shorter, so the furnace spends less time with the power off.':'Otomatik döküm alma: bir robot döküm deliğini kumla doldurur, eğilme otomatik ayarlanır, pota arabası hazır bekler. Her seviye döküm almayı (ve konverterin şarj için eğilmesini) kısaltır, böylece ocak enerjisiz daha az bekler.',
'A furnace tapper at the desk next to TAP. He taps every heat for you, so you don’t have to walk there.':'DÖKÜM AL karesinin yanındaki masada bir ocakçı. Her dökümü senin yerine alır, oraya yürümen gerekmez.',
'One more ladle in circulation. While one ladle is casting, being treated or standing at the ingot pit, the next can wait on the ladle car under the tap.':'Dolaşıma bir pota daha. Bir pota dökülürken, işlenirken ya da ingot çukurundayken sıradaki, döküm deliğinin altındaki pota arabasında bekleyebilir.',
'The slag pot holds more before it must be emptied. A full pot stops the furnace. A bigger pot also earns a little more for the slag.':'Cüruf potası boşaltılmadan önce daha çok alır. Dolu pota ocağı durdurur. Büyük pota cüruftan biraz daha fazla da kazandırır.',
'A slag pot carrier picks up the full pot and empties it at the slag yard by itself. The slag is sold as aggregate.':'Cüruf taşıyıcı dolu potayı alır ve cüruf sahasında kendisi boşaltır. Cüruf agrega olarak satılır.',
'Burnt lime and dolomite form the slag that takes up phosphorus and sulphur and protects the furnace lining. The furnace can’t melt faster than the lime plant delivers.':'Yanmış kireç ve dolomit, fosfor ile kükürdü alan ve ocağın astarını koruyan cürufu oluşturur. Ocak, kireç tesisinin verdiğinden hızlı ergitemez.',
'An air separation plant makes pure oxygen. The LD converter blows it into the hot metal; the arc furnace uses it to cut scrap and burn off carbon.':'Hava ayrıştırma tesisi saf oksijen üretir. LD konverteri onu sıvı ham demire üfler; ark ocağı hurdayı kesmek ve karbonu yakmak için kullanır.',
'A door lance manipulator, and later wall-mounted injectors, blow the oxygen into the bath more efficiently: more O₂ capacity.':'Kapı lansı manipülatörü ve sonradan duvar tipi enjektörler oksijeni banyoya daha verimli üfler: daha çok O₂ kapasitesi.',
'The arc furnace burns up its graphite electrodes. The electrode crane adds new ones from the store by itself.':'Ark ocağı grafit elektrotlarını yakıp tüketir. Elektrot vinci depodan yenilerini kendisi takar.',
'Powdered coal is injected into the slag. The gas makes a foaming slag that shields the arc, so more of the energy goes into the steel.':'Cürufa toz kömür enjekte edilir. Çıkan gaz, arkı örten köpüklü cürufu oluşturur; enerjinin daha çoğu çeliğe geçer.',
'A bigger blast furnace makes more hot metal per minute – with the electric smelter each level adds transformer power (MVA).':'Daha büyük yüksek fırın dakikada daha çok sıvı ham demir üretir. Elektrikli ham demir fırınında her seviye trafo gücünü (MVA) artırır.',
'More ore trains to the ore yard: it refills faster and holds more.':'Cevher sahasına daha çok cevher treni: daha hızlı dolar ve daha çok alır.',
'A grab crane moves ore from the ore yard to the skip by itself. Each level gives a bigger grab and a faster crane.':'Kepçeli bir vinç, cevheri sahadan skipe kendisi taşır. Her seviye daha büyük kepçe ve daha hızlı vinç demek.',
'The skip is the car that hauls ore up the incline to the top of the blast furnace. A bigger skip (or charging belt) holds more ore.':'Skip, cevheri eğik yoldan yüksek fırının tepesine çeken arabadır. Daha büyük skip (ya da şarj bandı) daha çok cevher alır.',
'Torpedo cars carry liquid hot metal from the blast furnace to the melt shop. A bigger car takes more per trip and runs a little faster.':'Torpido vagonları sıvı ham demiri yüksek fırından çelikhaneye taşır. Büyük vagon her seferde daha çok alır ve biraz daha hızlı gider.',
'One more torpedo car, so one can fill while another empties at the melt shop.':'Bir torpido vagonu daha: biri çelikhanede boşalırken öteki dolabilir.',
'The coke plant bakes coal into coke. Coke is both the fuel and the reducing agent in the blast furnace.':'Kok tesisi kömürü pişirip kok yapar. Kok, yüksek fırında hem yakıt hem indirgeyicidir.',
'Hot stoves (cowpers) heat the blast air to over 1000 °C before it is blown into the blast furnace. Hotter blast gives more iron.':'Hava sobaları (Cowper), üflenen havayı yüksek fırına girmeden önce 1000 °C\'nin üstüne ısıtır. Daha sıcak hava daha çok demir verir.',
'A sinter plant, and later a pellet plant, turns fine ore into porous lumps. The furnace runs smoother and gets more iron out of every tonne of ore.':'Sinter tesisi ve sonradan pelet tesisi, ince cevheri gözenekli topaklara çevirir. Fırın daha düzgün çalışır ve her ton cevherden daha çok demir alır.',
'Better alloying and temperature control in the ladle furnace: higher quality and a higher price for all steel that goes through it.':'Pota ocağında daha iyi alaşımlama ve sıcaklık kontrolü: oradan geçen tüm çelik için daha yüksek kalite ve fiyat.',
'Shorter treatment time in the ladle furnace, and the ladle car runs a little faster.':'Pota ocağında işlem süresi kısalır, pota arabası da biraz hızlanır.',
'A faster ladle crane (that also hoists faster) lifts the ladles from the ladle furnace to casting and brings the empty ones back.':'Daha hızlı bir pota vinci (kaldırması da daha hızlı) potaları pota ocağından döküme taşır, boşları geri getirir.',
'More moulds on the bottom plate, so a full ladle can be cast in one go.':'Alt plakada daha çok kokil: dolu bir pota tek seferde dökülebilir.',
'Bigger moulds: every ingot is heavier.':'Daha büyük kokiller: her ingot daha ağır olur.',
'The ingots solidify faster in the moulds, so the bottom plate is free sooner.':'İngotlar kokillerde daha hızlı katılaşır, alt plaka daha çabuk boşalır.',
'The mould crane moves empty and hot moulds faster by itself.':'Kokil vinci boş ve sıcak kokilleri kendisi, daha hızlı taşır.',
'In bottom pouring the steel runs through channels of refractory brick under the plate and up into the moulds. Ready-made runner bricks make the set-up much faster.':'Dipten dökümde çelik, plakanın altındaki refrakter tuğla kanallardan akıp kokillerin içinde yükselir. Hazır yolluk tuğlaları kurulumu çok hızlandırır.',
'Insulating, heat-giving powder spread on top of each ingot right after pouring. It keeps the top liquid longer so the shrinkage cavity (pipe) ends up in the top that is cut off – more good steel per ingot.':'Dökümden hemen sonra her ingotun üstüne serilen, ısı veren yalıtkan toz. Üst kısmı daha uzun süre sıvı tutar; çekme boşluğu (lunker) kesilip atılan tepede kalır. İngot başına daha çok sağlam çelik.',
'More strands on the continuous caster: more steel is cast at the same time.':'Sürekli dökümde daha çok yol: aynı anda daha çok çelik dökülür.',
'Higher casting speed: the strands are withdrawn faster from the moulds.':'Daha yüksek döküm hızı: kütükler kalıplardan daha hızlı çekilir.',
'A cutting torch instead of a shear: cleaner cuts and a little less loss.':'Makas yerine kesme şaloması: daha temiz kesim ve biraz daha az kayıp.',
'A ladle turret holds two ladles. While one casts, the next is swung in – sequence casting without stopping.':'Pota tareti iki pota taşır. Biri dökülürken sıradaki yerine döner: hiç durmadan sekans döküm.',
'The base price for everything you sell: truck, train and ship. Train and ship add their premium on top of it, so the contract pays even when the truck stands idle. Every new plant also lifts the market price.':'Sattığın her şeyin taban fiyatı: kamyon, tren ve gemi. Tren ve gemi primlerini bunun üstüne koyar; yani sözleşme, kamyon boş dururken bile kazandırır. Her yeni tesis de piyasa fiyatını yükseltir.',
'All helpers walk faster.':'Bütün yardımcılar daha hızlı yürür.',
'All helpers carry more per trip.':'Bütün yardımcılar her seferde daha çok taşır.',
'The works earns for longer while you are away: 2 → 4 → 6 → 8 → 12 hours count.':'Fabrika sen yokken daha uzun süre kazanır: 2 → 4 → 6 → 8 → 12 saat sayılır.',
'A cleaning crew comes by itself and washes the dirtiest hall: every 6 → 3 → 1.5 minutes. Dust also settles more slowly.':'Temizlik ekibi kendiliğinden gelip en kirli salonu yıkar: her 6 → 3 → 1,5 dakikada bir. Toz da daha yavaş çöker.',
'More of the income while you are away: 30 → 40 → 50 → 60 %.':'Sen yokken gelirin daha büyük payı: %30 → 40 → 50 → 60.',
'The reheating furnace heats billets to rolling temperature (about 1150–1200 °C). More capacity = more billets per hour.':'Tav fırını kütükleri haddeleme sıcaklığına ısıtır (yaklaşık 1150–1200 °C). Daha çok kapasite = saatte daha çok kütük.',
'A walking-beam furnace lifts the billets step by step through the furnace and heats them evenly from all sides.':'Yürüyen kirişli fırın kütükleri adım adım kaldırıp ilerletir ve her yandan eşit ısıtır.',
'A magnet crane moves billets from the cooling bed to the reheating furnace by itself.':'Mıknatıslı vinç kütükleri soğutma yatağından tav fırınına kendisi taşır.',
'Hot charging: billets go straight from the caster on a roller table into the furnace while still hot. Saves energy and time, and nobody has to carry them.':'Sıcak şarj: kütükler hâlâ sıcakken döküm makinesinden rulo yoluyla doğrudan fırına gider. Enerji ve zaman kazandırır, kimsenin taşıması da gerekmez.',
'Faster rolling: the mill turns more billets into rebar.':'Daha hızlı haddeleme: haddehane daha çok kütüğü inşaat demirine çevirir.',
'Slit rolling splits the bar into two or more strands in the mill, so several thin bars come out at once.':'Yarma haddeleme çubuğu haddede ikiye ya da daha fazlasına böler, aynı anda birkaç ince çubuk çıkar.',
'A roller table from the rolling mill to cut & bend, so the rebar goes there by itself.':'Haddehaneden kes-bük\'e bir rulo yolu: inşaat demiri oraya kendiliğinden gider.',
'The quench line quenches the surface of the bar with water right after the last stand. More capacity = more bars.':'Su verme hattı, son tezgahtan hemen sonra çubuğun yüzeyini suyla sertleştirir. Daha çok kapasite = daha çok çubuk.',
'A faster finishing block on the wire-rod line.':'Filmaşin hattında daha hızlı bir bitirme bloğu.',
'Cooling fans cool the wire-rod rings in a controlled way on the conveyor, so the steel gets the right structure.':'Soğutma fanları filmaşin halkalarını konveyörde kontrollü soğutur, çelik doğru iç yapıyı kazanır.',
'A coil conveyor from the wire-rod line to mesh welding, so the coils go there by themselves.':'Filmaşin hattından hasır kaynağına bir kangal konveyörü: kangallar oraya kendiliğinden gider.',
'A faster welding machine: more wire rod becomes rebar mesh.':'Daha hızlı kaynak makinesi: daha çok filmaşin çelik hasır olur.',
'Faster bending machines at cut & bend.':'Kes-bük\'te daha hızlı bükme makineleri.',
'A better rail contract: the train pays more per tonne – and so does the ship, once the quay is built.':'Daha iyi demiryolu sözleşmesi: tren ton başına daha çok öder; rıhtım kurulunca gemi de.',
'A better shipping contract: the ship pays more per tonne. The ship price builds on the train contract, so the ship always pays the most.':'Daha iyi deniz yolu sözleşmesi: gemi ton başına daha çok öder. Gemi fiyatı tren sözleşmesinin üstüne eklenir, bu yüzden en çok hep gemi öder.',
'More electrolyser stacks in the hall. Power and water become hydrogen and oxygen; each level makes more hydrogen for the shaft furnace.':'Salona daha çok elektrolizör. Elektrik ve su, hidrojen ve oksijene dönüşür; her seviye şaft fırını için daha çok hidrojen üretir.',
'Hydrogen storage: tanks first, then a lined rock cavern. The store evens out production, and a bigger store delivers more hydrogen per minute to the shaft furnace.':'Hidrojen deposu: önce tanklar, sonra kaplamalı bir kaya mağarası. Depo üretimi dengeler; büyük depo şaft fırınına dakikada daha çok hidrojen verir.',
'A bigger shaft furnace: the pellets sink down through the furnace while hot hydrogen flows up and takes their oxygen. Each level makes more DRI per minute.':'Daha büyük şaft fırını: peletler fırında aşağı inerken sıcak hidrojen yukarı akar ve oksijenlerini alır. Her seviye dakikada daha çok DRI üretir.',
'More pellet trains per hour to the pellet yard. The shaft furnace needs about 1.4 tonnes of pellets per tonne of DRI.':'Pelet sahasına saatte daha çok pelet treni. Şaft fırını, ton DRI başına yaklaşık 1,4 ton pelet ister.',
'A faster gallery conveyor for hot DRI from the shaft furnace to the arc furnace’s charging conveyor.':'Sıcak DRI\'yı şaft fırınından ark ocağının şarj konveyörüne götüren daha hızlı bir galeri konveyörü.',
'More power for the electric smelting furnace: six electrodes in a row melt DRI into hot metal. More MW means more hot metal for the converter.':'Elektrikli ergitme fırınına daha çok güç: yan yana altı elektrot DRI\'yı sıvı ham demire çevirir. Daha çok MW, konvertere daha çok sıvı ham demir demek.',
'Bigger and faster torpedo cars between the electric smelting furnace and the LD converter.':'Elektrikli ergitme fırını ile LD konverteri arasında daha büyük ve hızlı torpido vagonları.',
'One more torpedo car on the line, so the hot metal never waits for an empty car.':'Hatta bir torpido vagonu daha: sıvı ham demir hiç boş vagon beklemez.',
'A sorting line with cameras, a laser and air jets picks copper and other tramp material out of the scrap deliveries. Cleaner scrap makes better steel: a higher price and fewer surface cracks. Each level sorts more.':'Kameralı, lazerli ve hava jetli bir ayıklama hattı, gelen hurdadan bakırı ve öteki istenmeyen maddeleri çıkarır. Temiz hurda daha iyi çelik verir: daha yüksek fiyat, daha az yüzey çatlağı. Her seviye daha çok ayıklar.',
'Induction and plasma heating in the tundish keeps the superheat near 30 °C. Too cold and the nozzles clog, too hot and the strand must cast slower. Each level holds the temperature steadier.':'Tandişte indüksiyon ve plazma ısıtma, aşırı ısıyı 30 °C civarında tutar. Çok soğukta nozullar tıkanır, çok sıcakta kütük daha yavaş dökülür. Her seviye sıcaklığı daha dengeli tutar.',
'An IR camera watches the stream from the ladle for slag and closes the slide gate before slag runs into the tundish. Fewer defective billets.':'Kızılötesi kamera potadan akan çelikte cüruf arar ve cüruf tandişe kaçmadan sürgülü vanayı kapatır. Daha az kusurlu kütük.',
'Electromagnetic stirring: coils around the moulds stir the liquid steel so the structure is more even. Fewer defects – also when the strand runs fast.':'Elektromanyetik karıştırma: kalıpların çevresindeki bobinler sıvı çeliği karıştırır, iç yapı daha düzgün olur. Yüksek hızda bile daha az kusur.',
'High-speed strand: every strand casts 12 % faster per level. Without stirring, high speed gives more defective billets.':'Yüksek hızlı yol: her yol seviye başına %12 daha hızlı döker. Karıştırma yoksa yüksek hız daha çok kusurlu kütük verir.',
'An inspection arch over the strand: cameras and a laser read the surface of the glowing billet. Defective billets are marked with a red ring and ground by a robot on the cooling bed instead of being sold cheap.':'Yolun üstünde bir kontrol kemeri: kameralar ve lazer, kor hâlindeki kütüğün yüzeyini okur. Kusurlu kütükler ucuza satılmak yerine kırmızı halkayla işaretlenir ve soğutma yatağında robotla taşlanır.',
'Digital product passport: every bundle gets a QR code that shows where the steel comes from and how much CO₂ it cost. Buyers pay a green price – the lower the CO₂ per tonne, the higher.':'Dijital ürün pasaportu: her demete, çeliğin nereden geldiğini ve kaç CO₂\'ye mal olduğunu gösteren bir QR kod konur. Alıcılar yeşil fiyat öder: ton başına CO₂ ne kadar düşükse fiyat o kadar yüksek.',
'Endless cast-to-rebar: the bottom strand is not cut but runs straight through an induction heater, stands with their own motors and an inline water quench. No cooling bed and no reheating furnace – less energy and CO₂.':'Dökümden inşaat demirine sonsuz hat: en alttaki yolun kütüğü kesilmez; indüksiyon ısıtıcıdan, kendi motorları olan tezgahlardan ve hat içi su vermeden doğruca geçer. Soğutma yatağı ve tav fırını yok: daha az enerji ve CO₂.',
'Faster stands on the endless line. Casting and rolling speed must match: if the strand runs faster than the stands, the rest is cut to billets.':'Sonsuz hatta daha hızlı tezgahlar. Döküm ve haddeleme hızı uyuşmalı: kütük tezgahlardan hızlı gelirse fazlası kesilip kütük olarak ayrılır.',
'A loop between the strand and the stands takes up the difference in speed and holds the strand while the rolls are changed. Without enough loop the strand must be cut to billets.':'Kütük ile tezgahlar arasındaki luper, hız farkını karşılar ve merdaneler değişirken kütüğü tutar. Luper yetmezse hat kesilip kütüğe ayrılır.',
'Robot cells at the end of the endless line: two robots bend the bars to drawings, and two welding robots build rebar cages – the most valuable product.':'Sonsuz hattın ucunda robot hücreleri: iki robot çubukları çizime göre büker, iki kaynak robotu da donatı kafesi yapar. En değerli ürün budur.',
'Faster robot cells: more cages per minute.':'Daha hızlı robot hücreleri: dakikada daha çok kafes.',
'The slag is crushed and ground into a cement substitute instead of being sold as aggregate. Each level raises the slag price.':'Cüruf agrega olarak satılmak yerine kırılıp öğütülür ve çimento katkısı olur. Her seviye cüruf fiyatını artırır.',
'Waste heat from the cooling water and the off-gas goes to district heating. It earns money every second the furnace runs – more the higher its power.':'Soğutma suyunun ve baca gazının atık ısısı bölgesel ısıtmaya gider. Ocak çalıştığı her saniye para kazandırır; gücü arttıkça daha çok.',
'CO₂ capture: an absorber washes the CO₂ out of the off-gas and a compressor fills it into a tank. Lower CO₂ per tonne gives a higher green price.':'CO₂ yakalama: bir yıkayıcı baca gazındaki CO₂\'yi alır, bir kompresör de onu tanka doldurur. Ton başına daha düşük CO₂ daha yüksek yeşil fiyat getirir.',
'Digital twin: a live model of the whole plant in the control room. The operators plan smarter, so all steel sells a little better. The top tier for the operators.':'Dijital ikiz: bütün tesisin kumanda odasındaki canlı modeli. Operatörler daha akıllı planlar, tüm çelik biraz daha iyi satılır. Operatörlerin en üst kademesi.',
'One more electrolysis cell along the hall. Each cell has its own anode and is tapped into the common launder. More cells make more steel.':'Salona bir elektroliz hücresi daha. Her hücrenin kendi anodu vardır ve çeliği ortak oluğa akar. Daha çok hücre daha çok çelik üretir.',
'A stronger transformer and rectifier: more current (kA) through every cell. The current is what splits the iron oxide, so more current makes more steel.':'Daha güçlü trafo ve doğrultucu: her hücreden daha çok akım (kA) geçer. Demir oksidi ayrıştıran akımdır, yani daha çok akım daha çok çelik demek.',
'A faster anode robot changes worn anodes in less time, so every cell stands still for less time.':'Daha hızlı bir anot robotu aşınan anotları daha kısa sürede değiştirir, hücreler daha az durur.',
'The oxygen from the anodes is compressed and sold by pipeline. Each level earns more per tonne of O₂.':'Anotlardan çıkan oksijen sıkıştırılıp boru hattıyla satılır. Her seviye ton O₂ başına daha çok kazandırır.',
'Bigger ladles (or plate wagons) on the transfer cars, and the cars run a little faster.':'Transfer arabalarında daha büyük potalar (ya da plaka vagonları); arabalar biraz da hızlanır.',
'One more car on the transfer line, so the plant never waits for an empty car.':'Transfer hattında bir araba daha: tesis hiç boş araba beklemez.',
'A stronger power converter and coil on the induction furnace: it melts the iron plates faster.':'İndüksiyon ocağında daha güçlü bir güç dönüştürücü ve bobin: demir plakaları daha hızlı ergitir.',
'More power in the plasma torches: more ore fines are reduced and melted per minute.':'Plazma torçlarında daha çok güç: dakikada daha çok toz cevher indirgenip ergir.',
'One more plasma torch around the hollow electrode: more power in the reactor.':'İçi boş elektrodun çevresine bir plazma torcu daha: reaktörde daha çok güç.',
'More ore fines into the silo per minute. The reactor needs about 1.5 tonnes of fines per tonne of steel.':'Siloya dakikada daha çok toz cevher. Reaktör, ton çelik başına yaklaşık 1,5 ton toz cevher ister.',
'The steam condenser turns the reactor’s water vapour back into water and sends it to the electrolysers. More water back gives more hydrogen.':'Buhar kondenseri reaktörün su buharını yeniden suya çevirip elektrolizörlere yollar. Geri dönen su arttıkça hidrojen de artar.',
'One more electrolysis tank in the tank house, with its own cathode plates.':'Tank salonuna, kendi katot plakalarıyla bir elektroliz tankı daha.',
'A higher current density: the iron grows faster on the cathode plates.':'Daha yüksek akım yoğunluğu: demir, katot plakalarında daha hızlı büyür.',
'A faster harvest robot: lifts the finished iron plates out of the tanks and stacks them for the plate wagons.':'Daha hızlı bir hasat robotu: biten demir plakaları tanklardan kaldırır ve plaka vagonları için istifler.',
'The belt caster: two water-cooled steel belts run with the steel between them. Faster belts cast more strip per minute.':'Bantlı döküm makinesi: su soğutmalı iki çelik bant, aralarındaki çelikle birlikte ilerler. Hızlı bantlar dakikada daha çok şerit döker.',
'The induction tundish melts the iron plates and keeps the steel hot in front of the belt caster. More induction power melts more plates.':'İndüksiyon tandişi demir plakaları ergitir ve çeliği bantlı döküm makinesinin önünde sıcak tutar. Daha çok indüksiyon gücü daha çok plaka ergitir.',
'One more down-coiler: while one coil is taken off, the next is already winding. More coilers take away more strip.':'Bir rulo sarıcı daha: bir rulo alınırken öteki sarılmaya başlar. Daha çok sarıcı daha çok şerit alır.',
'The stands in the line roll the strip thinner. Thin hot-rolled coils can replace cold-rolled steel and fetch a better price.':'Hattaki tezgahlar şeridi daha da inceltir. İnce sıcak haddelenmiş rulolar soğuk haddelenmiş çeliğin yerini tutabilir ve daha iyi fiyat getirir.',
'Faster pods in the tube: the goods arrive sooner and the buyers pay more.':'Tüpte daha hızlı kapsüller: ürünler daha erken varır, alıcılar daha çok öder.',
'Lower pressure in the tube means less air drag: more pods an hour for the same power.':'Tüpte daha düşük basınç daha az hava direnci demek: aynı güçle saatte daha çok kapsül.',
'The spaceport launches and receives shuttles more often: cargo landers and return tugs get more capacity.':'Uzay limanı mekikleri daha sık fırlatır ve karşılar: kargo iniş araçlarının ve dönüş römorkörlerinin kapasitesi artar.',
'Bigger solar arrays on the Moon give the reactors more power, so they melt and split more regolith.':'Ay\'da daha büyük güneş panelleri reaktörlere daha çok güç verir, onlar da daha çok regoliti ergitip ayrıştırır.',
'More and bigger excavators bring regolith from the pit. Only about a fifth of the rock becomes iron.':'Daha çok ve daha büyük kazıcı, çukurdan regolit getirir. Kayanın yalnızca beşte biri kadarı demir olur.',
'One more reactor for molten regolith electrolysis: iron at the cathode, oxygen at the anode.':'Ergimiş regolit elektrolizi için bir reaktör daha: demir katotta, oksijen anotta.',
'Bigger cargo landers fly more space-grade steel from the Moon to the spaceport.':'Daha büyük kargo iniş araçları Ay\'dan uzay limanına daha çok uzay sınıfı çelik uçurur.',
'Stronger cutting lasers on the drones round the asteroid cut loose more iron-nickel.':'Asteroitin çevresindeki dronlarda daha güçlü kesici lazerler: daha çok demir-nikel koparır.',
'The magnetic separators pick the metal out of the rock and dust. More separators take in more.':'Manyetik ayırıcılar metali kaya ve tozdan ayıklar. Daha çok ayırıcı daha çoğunu işler.',
'The induction melters melt the metal into nickel steel. More power melts more.':'İndüksiyon ergiticiler metali nikel çeliğine çevirir. Daha çok güç daha çoğunu ergitir.',
'Return tugs bring the metal home from the asteroid. More tugs carry more.':'Dönüş römorkörleri metali asteroitten eve getirir. Daha çok römorkör daha çok taşır.',
'Crane operators run the scrap crane from the pulpit and the cab. Each operator gives the crane a bigger lift and a little more speed.':'Vinç operatörleri hurda vincini kumanda kabininden yönetir. Her operatör vincin kaldırma gücünü ve biraz da hızını artırır.',
'Control-room operators run the furnace from the control room: the slag pot carrier goes earlier and faster, so the slag pot never stops the furnace.':'Kumanda operatörleri ocağı kumanda odasından yönetir: cüruf taşıyıcı daha erken ve hızlı gider, cüruf potası ocağı hiç durdurmaz.',
'Teeming operators run the mould crane from the desk (faster for each operator) and dispatch one more transport car with ingots.':'İngot operatörleri kokil vincini masadan yönetir (her operatörle daha hızlı) ve ingotlar için bir taşıma arabası daha yollar.',
'Caster operators sit at the caster desk in the control room and in the magnet crane. Each operator dispatches one more transport car with billets.':'Döküm operatörleri kumanda odasındaki döküm masasında ve mıknatıslı vinçte oturur. Her operatör kütükler için bir taşıma arabası daha yollar.',
'Mill operators run the rolling mill from the desk. Each operator dispatches one more transport car with rebar.':'Hadde operatörleri haddehaneyi masadan yönetir. Her operatör inşaat demiri için bir taşıma arabası daha yollar.',
'Quench operators run the line from the desk; each dispatches one more transport car.':'Su verme operatörleri hattı masadan yönetir; her biri bir taşıma arabası daha yollar.',
'Wire-rod operators run the line from the desk; each dispatches one more transport car.':'Filmaşin operatörleri hattı masadan yönetir; her biri bir taşıma arabası daha yollar.',
'Welding operators run the mesh line from the desk; each dispatches one more transport car.':'Kaynak operatörleri hasır hattını masadan yönetir; her biri bir taşıma arabası daha yollar.',
'Bending operators run cut & bend from the desk; each dispatches one more transport car.':'Bükme operatörleri kes-bük\'ü masadan yönetir; her biri bir taşıma arabası daha yollar.',
'DRI operators run the electrolysis, the store and the shaft furnace from the desk. Each operator gives a little more hydrogen and DRI.':'DRI operatörleri elektrolizi, depoyu ve şaft fırınını masadan yönetir. Her operatör biraz daha hidrojen ve DRI kazandırır.',
'Cell operators watch the cells from the desk: current, temperature and anode changes. Each operator gives a little more steel.':'Hücre operatörleri hücreleri masadan izler: akım, sıcaklık ve anot değişimleri. Her operatör biraz daha çelik kazandırır.',
'Plasma operators run the reactor from the desk. Each operator gives a little more steel.':'Plazma operatörleri reaktörü masadan yönetir. Her operatör biraz daha çelik kazandırır.',
'Tank operators watch the tanks and the robots from the desk. Each operator gives a few more plates.':'Tank operatörleri tankları ve robotları masadan izler. Her operatör birkaç plaka daha kazandırır.',
'Ore helpers carry ore from the ore yard to the skip, and pig iron to sale.':'Cevher yardımcıları cevheri sahadan skipe, pik demiri de satışa taşır.',
'Scrap helpers carry scrap from the pile to the charging area.':'Hurda yardımcıları hurdayı yığından şarj alanına taşır.',
'Furnace helpers empty the slag pot and refill the electrode rack.':'Ocak yardımcıları cüruf potasını boşaltır ve elektrot rafını doldurur.',
'Ingot helpers set moulds on the bottom plate, carry runner bricks, hot-top compound and hot moulds, and sell the ingots.':'İngot yardımcıları kokilleri alt plakaya dizer; yolluk tuğlası, örtü tozu ve sıcak kokil taşır, ingotları satar.',
'Billet helpers carry billets from the cooling bed to reheating or to sale.':'Kütük yardımcıları kütükleri soğutma yatağından tavlamaya ya da satışa taşır.',
'Rolling-mill helpers carry rebar to cut & bend or to sale.':'Haddehane yardımcıları inşaat demirini kes-bük\'e ya da satışa taşır.',
'Quench helpers carry Quenched rebar onward or to sale.':'Su verme yardımcıları su verilmiş inşaat demirini ileri ya da satışa taşır.',
'Wire-rod helpers carry coils to mesh welding or to sale.':'Filmaşin yardımcıları kangalları hasır kaynağına ya da satışa taşır.',
'Mesh helpers take the rebar mesh to sale.':'Hasır yardımcıları çelik hasırı satışa götürür.',
'Bending helpers take the bent rebar to sale.':'Bükme yardımcıları bükülmüş demiri satışa götürür.',
'When a crane or conveyor covers the job, they wait at the operator desk.':'İşi bir vinç ya da konveyör yapıyorsa operatör masasında beklerler.',
'DRI operators sit at the desk in the DRI plant – nobody carries anything here.':'DRI operatörleri DRI tesisindeki masada oturur; burada kimse bir şey taşımaz.',
'Cell operators sit at the desk in the cell hall – nobody carries anything here.':'Hücre operatörleri hücre salonundaki masada oturur; burada kimse bir şey taşımaz.',
'Plasma operators sit at the desk by the reactor – nobody carries anything here.':'Plazma operatörleri reaktörün yanındaki masada oturur; burada kimse bir şey taşımaz.',
'Tank operators sit at the desk in the tank house – the robots harvest the plates.':'Tank operatörleri tank salonundaki masada oturur; plakaları robotlar toplar.',
'The control room: the furnace, the ladle crane and the caster are run from here. Take over a desk by tapping it.':'Kumanda odası: ocak, pota vinci ve döküm makinesi buradan yönetilir. Bir masayı devralmak için ona dokun.',
'Supplies for the iron furnace: coke plant and hot stoves (transformers for the electric smelter). The furnace can’t run faster than its supplies.':'Ham demir fırınının tedariği: kok tesisi ve hava sobaları (elektrikli fırın için trafolar). Fırın, tedariğinden hızlı çalışamaz.',
'The ironworks: ore and coke are smelted into liquid hot metal, which goes by torpedo car to the melt shop. Any surplus is cast into pig iron.':'Ham demir tesisi: cevher ve kok, sıvı ham demire dönüşür ve torpido vagonuyla çelikhaneye gider. Fazlası pik demir olarak dökülür.',
'The scrap yard: scrap is taken from the piles to the charging area next to the furnace.':'Hurda sahası: hurda, yığınlardan ocağın yanındaki şarj alanına taşınır.',
'Supply plants for the steel furnace: lime and dolomite, oxygen and coal. The furnace never melts faster than the weakest plant delivers.':'Çelik ocağının tedarik tesisleri: kireç ve dolomit, oksijen ve kömür. Ocak hiçbir zaman en zayıf tesisin verdiğinden hızlı ergitmez.',
'The melt shop: hot metal and scrap become liquid steel at about 1600 °C. The furnace type changes through the game.':'Çelikhane: sıvı ham demir ve hurda yaklaşık 1600 °C\'de sıvı çelik olur. Ocak tipi oyun boyunca değişir.',
'The ladle furnace reheats the steel in the ladle with electrodes and trims the alloys. Better quality gives a higher price.':'Pota ocağı, potadaki çeliği elektrotlarla yeniden ısıtır ve alaşımı ayarlar. Daha iyi kalite daha yüksek fiyat verir.',
'Ingot casting: the steel is bottom-poured up into moulds standing on a plate. When the ingots are solid, the moulds are stripped off.':'İngot döküm: çelik, plaka üstünde duran kokillere dipten dökülür. İngotlar katılaşınca kokiller sıyrılır.',
'Continuous casting: the steel runs from the ladle through the tundish into water-cooled copper moulds and is drawn out as an endless strand that is cut into billets.':'Sürekli döküm: çelik potadan tandişe, oradan su soğutmalı bakır kalıplara akar; sonsuz bir çubuk olarak çekilip kütüklere kesilir.',
'Sales: the truck buys everything you bring. Money from helpers is stacked next to it. Once the railway or the quay is built, the truck drives its loads there and you get the train or ship price.':'Satış: kamyon getirdiğin her şeyi alır. Yardımcıların kazandığı para yanında birikir. Demiryolu ya da rıhtım kurulunca kamyon yükünü oraya götürür, sen de tren ya da gemi fiyatını alırsın.',
'Reheating: cold billets are heated to about 1200 °C so they can be rolled.':'Tavlama: soğuk kütükler haddelenebilsin diye yaklaşık 1200 °C\'ye ısıtılır.',
'The rolling mill: the glowing billet passes through many roll stands and becomes thin reinforcing bars.':'Haddehane: kor hâlindeki kütük birçok hadde tezgahından geçer ve ince inşaat demirine dönüşür.',
'Quench line: water quenching gives a hard skin and a tough core – strong B500 rebar without costly alloys.':'Su verme hattı: suyla sertleştirme sert bir kabuk ve sünek bir çekirdek verir. Pahalı alaşımlar olmadan güçlü B500 inşaat demiri.',
'The wire-rod line: finishing block, laying head and cooling conveyor make coils of thin rod.':'Filmaşin hattı: bitirme bloğu, serme kafası ve soğutma konveyörü ince telden kangallar yapar.',
'Mesh welding turns wire rod into welded reinforcing mesh for concrete.':'Hasır kaynağı, filmaşini beton için kaynaklı çelik hasıra çevirir.',
'Sale 2: a second truck for the products at the far end of the line.':'Satış 2: hattın uzak ucundaki ürünler için ikinci bir kamyon.',
'Cut & bend: rebar is cut and bent to drawings for each building project – the highest value per tonne.':'Kes-bük: inşaat demiri her proje için çizime göre kesilip bükülür. Ton başına en yüksek değer.',
'Shipping: train and ship pay more per tonne than the truck.':'Sevkiyat: tren ve gemi, ton başına kamyondan fazla öder.',
'Reserve plot: an old plant is put here when a new one is built. Mothballed it stands dark and costs a little upkeep until you demolish it.':'Yedek arsa: yenisi kurulunca eski tesis buraya konur. Devre dışıyken karanlık durur ve sen yıkana kadar biraz bakım parası ister.',
'Hydrogen DRI: electrolysers make hydrogen, a store evens it out, and the shaft furnace reduces iron-ore pellets to sponge iron (DRI). The stack lets out water vapour, not CO₂.':'Hidrojenli DRI: elektrolizörler hidrojen üretir, depo dengeler, şaft fırını da demir cevheri peletlerini sünger demire (DRI) indirger. Bacadan CO₂ değil su buharı çıkar.',
'Electric smelting furnace: a long rectangular furnace with six electrodes in a row. DRI melts into green hot metal that goes by torpedo car to the LD converter; the slag runs out at the other end.':'Elektrikli ergitme fırını: yan yana altı elektrotlu, uzun dikdörtgen bir fırın. DRI, yeşil sıvı ham demire dönüşüp torpido vagonuyla LD konverterine gider; cüruf öteki uçtan akar.',
'Endless line: the strand runs straight from the caster through heater, stands and quench to finished bundles of rebar.':'Sonsuz hat: kütük döküm makinesinden çıkıp ısıtıcı, tezgahlar ve su vermeden geçer ve doğruca bitmiş inşaat demiri demetleri olur.',
'Casting tech: power supplies and computers for tundish heating, slag detection, stirring, the high-speed strand and inspection. This is where superheat and billet quality are managed.':'Döküm tekniği: tandiş ısıtma, cüruf algılama, karıştırma, yüksek hızlı yol ve kontrol için güç kaynakları ve bilgisayarlar. Aşırı ısı ve kütük kalitesi buradan yönetilir.',
'By-products: what used to be waste becomes income – slag becomes cement, waste heat becomes district heating, and CO₂ is captured.':'Yan ürünler: eskiden atık olan gelire dönüşür. Cüruf çimento, atık ısı bölgesel ısıtma olur, CO₂ de yakalanır.',
'Robot cells: bending and welding robots make rebar cages from the endless-line rebar. Driverless cars take them out.':'Robot hücreleri: bükme ve kaynak robotları sonsuz hattın inşaat demirinden donatı kafesi yapar. Sürücüsüz arabalar onları dışarı taşır.',
'Molten oxide electrolysis: ore dissolved in a molten oxide bath is split by direct current into liquid steel and oxygen. No coal, no hydrogen – only electricity.':'Ergimiş oksit elektrolizi: ergimiş oksit banyosunda çözünen cevher, doğru akımla sıvı çelik ve oksijene ayrılır. Kömür yok, hidrojen yok, yalnızca elektrik.',
'Hydrogen plasma: ore fines are blown into an arc of hydrogen plasma. Reduction and melting happen in the same vessel; out come liquid steel and water vapour.':'Hidrojen plazması: toz cevher, hidrojen plazması arkına üflenir. İndirgeme ve ergitme aynı kapta olur; sıvı çelik ve su buharı çıkar.',
'Low-temperature electrowinning: iron ore is dissolved in a caustic bath at about 110 °C, and current deposits pure iron as plates on the cathodes. The plates are melted in the induction furnace.':'Düşük sıcaklıkta elektrokazanım: demir cevheri yaklaşık 110 °C\'lik kostik banyoda çözünür, akım saf demiri katotlarda plaka olarak biriktirir. Plakalar indüksiyon ocağında ergitilir.',
'Strip casting: iron plates from the tank house are melted and cast between two cooled steel belts into a thin strip, which is rolled and coiled – from liquid steel to coil in minutes.':'Şerit döküm: tank salonundan gelen demir plakalar ergitilir, soğutulan iki çelik bant arasında ince şerit olarak dökülür, sonra haddelenip sarılır. Sıvı çelikten ruloya dakikalar içinde.',
'The spaceport: reusable shuttles launch with supplies and land with space-grade steel from the Moon and nickel steel from the asteroid.':'Uzay limanı: yeniden kullanılabilir mekikler malzemeyle kalkar, Ay\'dan uzay sınıfı çelik ve asteroitten nikel çeliğiyle iner.',
'Lunar operations: the Moon base is run and upgraded from here. The hologram shows the base live.':'Ay operasyonu: Ay üssü buradan yönetilir ve geliştirilir. Hologram üssü canlı gösterir.',
'Asteroid operations: the asteroid refinery is run and upgraded from here. The hologram shows the asteroid and the cutter drones.':'Asteroit operasyonu: asteroit rafinerisi buradan yönetilir ve geliştirilir. Hologram asteroiti ve kesici dronları gösterir.',
'The maglev terminal: goods are loaded into pods that float on magnets through a low-pressure tube.':'Maglev terminali: ürünler, düşük basınçlı tüpte mıknatıslar üzerinde süzülen kapsüllere yüklenir.',
'Old steel to be remelted. Electric furnaces can make new steel from almost nothing but scrap.':'Yeniden ergitilecek eski çelik. Elektrikli ocaklar neredeyse yalnızca hurdadan yeni çelik yapabilir.',
'Iron ore: iron oxide that has to be reduced with coke in the blast furnace to become iron.':'Demir cevheri: demir olması için yüksek fırında kokla indirgenmesi gereken demir oksit.',
'Pig iron: hot metal cast into small bars by the pig casting machine. It is sold when the melt shop doesn’t need the iron.':'Pik demir: pik döküm makinesinde küçük külçelere dökülen ham demir. Çelikhanenin ihtiyacı olmadığında satılır.',
'Slag: lime and oxides floating on top of the steel. It is tipped into the slag pot and sold crushed as aggregate.':'Cüruf: çeliğin üstünde yüzen kireç ve oksitler. Cüruf potasına dökülür, kırılıp agrega olarak satılır.',
'Graphite electrodes carry the current into the arc furnace and slowly burn away.':'Grafit elektrotlar akımı ark ocağına taşır ve yavaş yavaş yanıp tükenir.',
'Ingot moulds: thick cast-iron moulds that the steel solidifies in.':'Kokiller: çeliğin içinde katılaştığı kalın dökme demir kalıplar.',
'Hot moulds straight from stripping. They must cool in the mould store before they can be used again.':'Yeni sıyrılmış sıcak kokiller. Yeniden kullanılmadan önce kokil deposunda soğumaları gerekir.',
'Runner bricks: refractory tubes that lead the steel from the trumpet under the plate up into the moulds.':'Yolluk tuğlaları: çeliği döküm hunisinden plakanın altından kokillere götüren refrakter borular.',
'Hot-top compound: insulating powder that keeps the top of the ingot liquid longer, so the shrinkage cavity ends up in the top that is cut off.':'Örtü tozu: ingotun üstünü daha uzun süre sıvı tutan yalıtkan toz; çekme boşluğu kesilip atılan tepede kalır.',
'Ingot: steel cast in a mould. Once the caster is built, ingots become small special-steel batches with a higher price.':'İngot: kokilde dökülen çelik. Sürekli döküm kurulunca ingotlar daha yüksek fiyatlı, küçük özel çelik partileri olur.',
'Billet: a square steel bar from the continuous caster – the feedstock for the rolling mill.':'Kütük: sürekli dökümden çıkan kare kesitli çelik çubuk, haddehanenin hammaddesi.',
'Rebar: ribbed bars that give concrete its tensile strength.':'İnşaat demiri: betona çekme dayanımı veren nervürlü çubuklar.',
'Quenched rebar: a quenched skin and a tough core – strong and weldable.':'Su verilmiş inşaat demiri: sertleşmiş kabuk ve sünek çekirdek. Güçlü ve kaynaklanabilir.',
'Wire rod: thin rod in big coils, for mesh, nails and wire products.':'Filmaşin: hasır, çivi ve tel ürünleri için büyük kangallar hâlinde ince çubuk.',
'Rebar mesh: welded grids for concrete floors and walls.':'Çelik hasır: beton döşeme ve duvarlar için kaynaklı ızgaralar.',
'Bent rebar: cut and bent to the drawing, ready to place in the formwork.':'Bükülmüş demir: çizime göre kesilip bükülmüş, kalıba yerleştirilmeye hazır.',
'Rebar straight off the endless line – quenched inline, cut and bundled. No reheating furnace means less CO₂.':'Sonsuz hattan çıkan inşaat demiri: hat içinde su verilmiş, kesilmiş ve demetlenmiş. Tav fırını olmayınca CO₂ de azalır.',
'Welded rebar cages that go straight to the building site – the most valuable per tonne.':'Doğruca şantiyeye giden kaynaklı donatı kafesleri: ton başına en değerlisi.',
'The Bessemer converter (invented 1856) blows air through liquid hot metal. Burning off carbon and silicon gives all the heat – no fuel. Here: hot metal and a little cooling scrap go in, it blows, then tilts to tap.':'Bessemer konverteri (1856\'da icat edildi) sıvı ham demirin içinden hava üfler. Yanan karbon ve silisyum bütün ısıyı verir, yakıt gerekmez. Burada: sıvı ham demir ve biraz soğutma hurdası girer, üflenir, sonra döküm için eğilir.',
'The open-hearth (Siemens-Martin) furnace (1860s) is fired with preheated gas and air and can melt plenty of scrap; a heat takes hours. Here: scrap and hot metal in boxes, and it needs lime.':'Siemens-Martin ocağı (1860\'lar) önceden ısıtılmış gaz ve havayla yakılır ve bol hurda ergitebilir; bir döküm saatler sürer. Burada: kasalarla hurda ve sıvı ham demir; kireç de ister.',
'The LD (BOF) converter (1952) blows pure oxygen from above through a lance. About 40 minutes per heat, 75–85% hot metal and the rest scrap. Needs lime and oxygen.':'LD konverteri (BOF, 1952) üstten bir lansla saf oksijen üfler. Döküm başına yaklaşık 40 dakika; %75–85 sıvı ham demir, gerisi hurda. Kireç ve oksijen ister.',
'The electric arc furnace melts scrap with arcs from three graphite electrodes – no hot metal needed. Here: scrap bucket, power, lime and oxygen.':'Elektrik ark ocağı hurdayı üç grafit elektrottan çıkan arklarla ergitir; sıvı ham demir gerekmez. Burada: hurda sepeti, güç, kireç ve oksijen.',
'The UHP (ultra-high power) arc furnace has water-cooled panels, a big transformer, oxygen lances and coal injection for foaming slag. Under an hour from tap to tap.':'UHP (ultra yüksek güçlü) ark ocağında su soğutmalı paneller, büyük bir trafo, oksijen lansları ve köpüklü cüruf için kömür enjeksiyonu vardır. Dökümden döküme bir saatten kısa.',
'Conveyor charging: scrap is fed continuously through a preheating tunnel straight into a flat bath. About 45% of the steel stays in the furnace (the hot heel), so the scrap melts by sinking into liquid steel. The roof stays closed, the arc is buried in foaming slag, and the hot heel keeps the running steady with little flicker. Tapped through the bottom (EBT).':'Konveyörlü şarj: hurda, ön ısıtma tünelinden geçip kesintisiz olarak düz banyoya beslenir. Çeliğin yaklaşık %45 kadarı ocakta kalır (sıvı taban), hurda da sıvı çeliğe batarak ergir. Kapak kapalı kalır, ark köpüklü cürufun içinde gömülüdür ve sıvı taban çalışmayı dengeli, şebeke titremesini az tutar. Döküm alttan alınır (EBT).',
'Hydrogen DRI (around 2030): the same conveyor-fed arc furnace, now also fed hot DRI made with hydrogen. More DRI gives cleaner steel and lower CO₂, but takes more power and lime.':'Hidrojenli DRI (2030 civarı): aynı konveyörlü ark ocağı, artık hidrojenle üretilen sıcak DRI ile de beslenir. Daha çok DRI daha temiz çelik ve daha düşük CO₂ verir, ama daha çok güç ve kireç ister.',
'Electric smelting (around 2035): DRI is melted into green hot metal in an electric furnace, and the old LD converter is restarted to blow it into steel with a little scrap – like in the LD days, only without coke.':'Elektrikli ergitme (2035 civarı): DRI elektrikli bir fırında yeşil sıvı ham demire dönüşür, eski LD konverteri de onu biraz hurdayla çeliğe çevirmek için yeniden çalıştırılır. Tıpkı LD günlerindeki gibi, ama koksuz.',
'Molten oxide electrolysis (around 2040): the cell hall makes liquid steel from ore and electricity. Transfer cars bring the steel here, and an induction holding furnace collects it into a heat and taps it into the casting ladles.':'Ergimiş oksit elektrolizi (2040 civarı): hücre salonu cevher ve elektrikten sıvı çelik yapar. Transfer arabaları çeliği buraya getirir; indüksiyonlu bekletme fırını onu bir dökümlük toplayıp döküm potalarına boşaltır.',
'Hydrogen plasma (around 2045): the plasma reactor turns ore fines into liquid steel in one step. The holding furnace takes the steel and taps it into the casting ladles.':'Hidrojen plazması (2045 civarı): plazma reaktörü toz cevheri tek adımda sıvı çeliğe çevirir. Bekletme fırını çeliği alıp döküm potalarına boşaltır.',
'Low-temperature electrowinning (around 2050): iron plates from the tank house are melted in the induction furnace and tapped into the casting ladles. No arc, no coal – only electricity and pure iron.':'Düşük sıcaklıkta elektrokazanım (2050 civarı): tank salonundan gelen demir plakalar indüksiyon ocağında ergitilip döküm potalarına boşaltılır. Ark yok, kömür yok, yalnızca elektrik ve saf demir.',
'Strip casting (around 2060): the induction furnace still melts plates for the casting ladles, but a new line below the works casts plates straight into a thin strip between two cooled steel belts and rolls it to coil in minutes.':'Şerit döküm (2060 civarı): indüksiyon ocağı döküm potaları için hâlâ plaka ergitir, ama fabrikanın altındaki yeni hat plakaları soğutulan iki çelik bant arasında doğrudan ince şerit olarak döker ve dakikalar içinde haddeleyip rulo yapar.',
'Maglev freight (around 2070): magnetically levitated cargo pods in a low-pressure tube carry all exports – a better price than the ship.':'Maglev taşımacılığı (2070 civarı): düşük basınçlı tüpte manyetik olarak havada duran kargo kapsülleri tüm ihracatı taşır. Gemiden daha iyi fiyat.',
'Moon base (around 2085): on the Moon regolith is melted and split by electricity into iron and oxygen. The iron becomes space-grade steel and is flown down by cargo landers.':'Ay üssü (2085 civarı): Ay\'da regolit ergitilir ve elektrikle demir ve oksijene ayrılır. Demir uzay sınıfı çelik olur ve kargo iniş araçlarıyla aşağı uçurulur.',
'Asteroid refinery (around 2100): an iron-nickel asteroid is cut by lasers, the metal separated by magnets and melted by induction – all on solar power.':'Asteroit rafinerisi (2100 civarı): demir-nikel bir asteroit lazerlerle kesilir, metal mıknatıslarla ayrılır ve indüksiyonla ergitilir. Hepsi güneş enerjisiyle.',
'The blast furnace: ore, coke and limestone go in at the top, hot blast is blown in at the bottom. The coke burns and reduces the ore to liquid hot metal with about 4% carbon.':'Yüksek fırın: cevher, kok ve kireçtaşı üstten girer, sıcak hava alttan üflenir. Kok yanar ve cevheri yaklaşık %4 karbonlu sıvı ham demire indirger.',
'Electric pig-iron furnace: three Söderberg electrodes supply the heat and the coke is only the reducing agent. No hot stoves – more power (MVA) gives more iron.':'Elektrikli ham demir fırını: ısıyı üç Söderberg elektrodu verir, kok yalnızca indirgeyicidir. Hava sobası yok; daha çok güç (MVA) daha çok demir verir.',
'Scrap box: scrap for the converter. Bessemer only takes a little cooling scrap; LD takes about one fifth scrap.':'Hurda kutusu: konverterin hurdası. Bessemer yalnızca biraz soğutma hurdası alır; LD ise yaklaşık beşte bir hurda alır.',
'Charging boxes: scrap is loaded into boxes that the charging machine tips in through the furnace doors.':'Şarj kasaları: hurda kasalara yüklenir, şarj makinesi de onları ocak kapılarından içeri boşaltır.',
'Scrap bucket: the crane lifts the bucket over the furnace, the roof swings aside and the scrap drops in.':'Hurda sepeti: vinç sepeti ocağın üstüne kaldırır, kapak yana açılır ve hurda içeri düşer.',
'A chute onto the charging section: scrap carried here ends up on the charging conveyor. The charging crane does this job by itself.':'Şarj bölümüne inen bir oluk: buraya taşınan hurda şarj konveyörüne düşer. Bu işi şarj vinci kendisi yapar.',
'Charging is resting: the steel arrives liquid from the new plant, so no scrap is charged here.':'Şarj dinleniyor: çelik yeni tesisten sıvı geliyor, burada hurda şarj edilmiyor.',
'Charging is resting: the induction furnace gets its iron plates by plate wagon, so no scrap is charged here.':'Şarj dinleniyor: indüksiyon ocağı demir plakalarını plaka vagonuyla alıyor, burada hurda şarj edilmiyor.',
'Stand here when the furnace is ready and the steel is tapped into the ladle.':'Ocak hazır olunca burada dur, çelik potaya dökülsün.',
'The skip hauls ore up the incline to the top of the blast furnace. Drop ore here.':'Skip, cevheri eğik yoldan yüksek fırının tepesine çeker. Cevheri buraya bırak.',
'Sale at the ore train':'Cevher treninde satış',
'Pig iron is sold here.':'Pik demir burada satılır.',
'Electrode rack':'Elektrot rafı',
'The arc furnace uses up electrodes. With an empty rack the arc is weak and the furnace melts slower.':'Ark ocağı elektrot tüketir. Raf boşsa ark zayıflar ve ocak daha yavaş ergitir.',
'Bottom plate':'Alt plaka',
'Put moulds here, plus runner bricks and hot-top compound. The steel is bottom-poured up into the moulds.':'Kokilleri, yolluk tuğlasını ve örtü tozunu buraya koy. Çelik kokillere dipten dökülür.',
'Mould store':'Kokil deposu',
'Cold moulds are taken from here to the bottom plate. Hot moulds come back here to cool.':'Soğuk kokiller buradan alt plakaya götürülür. Sıcak kokiller soğumak için buraya döner.',
'Slag yard':'Cüruf sahası',
'Empty the slag pot here. The slag is sold as aggregate.':'Cüruf potasını burada boşalt. Cüruf agrega olarak satılır.',
'Buys every product at the sales-contract price.':'Her ürünü satış sözleşmesi fiyatından alır.',
'Truck 2':'Kamyon 2',
'The ship at the quay pays the best price, for export.':'Rıhtımdaki gemi, ihracat için en iyi fiyatı öder.',
'Feed: billets':'Besleme: kütük',
'Drop billets here and they go into the reheating furnace.':'Kütükleri buraya bırak, tav fırınına girsinler.',
'Feed: coils':'Besleme: kangal',
'Drop wire-rod coils here and they are welded into mesh.':'Filmaşin kangallarını buraya bırak, kaynaklanıp hasır olsunlar.',
'Feed: bars':'Besleme: çubuk',
'Drop rebar here and it is cut and bent.':'İnşaat demirini buraya bırak, kesilip bükülsün.',
'Scrap pile':'Hurda yığını',
'Refilled by scrap deliveries. Pick up scrap here.':'Hurda teslimatlarıyla dolar. Hurdayı buradan al.',
'The ore train tips ore here. Take ore to the skip.':'Cevher treni cevheri buraya boşaltır. Cevheri skipe götür.',
'Electrode store':'Elektrot deposu',
'New graphite electrodes. Carry them to the electrode rack by the furnace.':'Yeni grafit elektrotlar. Onları ocağın yanındaki elektrot rafına taşı.',
'Ready-made runner bricks. Carry them to the bottom plate.':'Hazır yolluk tuğlaları. Onları alt plakaya taşı.',
'Bags of hot-top compound. Carry them to the bottom plate.':'Torba torba örtü tozu. Onları alt plakaya taşı.',
'Hot moulds':'Sıcak kokiller',
'Moulds straight from stripping. Carry them to the mould store to cool.':'Yeni sıyrılmış kokiller. Soğumaları için kokil deposuna taşı.',
'Slag pot':'Cüruf potası',
'Fills with slag while the furnace melts. A full pot stops the furnace!':'Ocak ergitirken cürufla dolar. Dolu pota ocağı durdurur!',
'Switch: the hot metal goes to the melt shop, or it is cast into pig iron for sale. Stand on it to flip.':'Şalter: sıvı ham demir ya çelikhaneye gider ya da satılmak üzere pik demir olarak dökülür. Değiştirmek için üstünde dur.',
'Switch: Auto, ingot casting only or the caster only. Stand on it to flip.':'Şalter: Oto, yalnızca ingot döküm ya da yalnızca sürekli döküm. Değiştirmek için üstünde dur.',
'Mill program: rebar, wire rod or both. Stand on it to flip.':'Hadde programı: inşaat demiri, filmaşin ya da ikisi de. Değiştirmek için üstünde dur.',
'Switch: how much of the charge is DRI – 30, 50 or 70%. More DRI gives cleaner steel and lower CO₂, but needs more power and lime. Stand on it to flip.':'Şalter: şarjın ne kadarı DRI olsun: %30, 50 ya da 70. Daha çok DRI daha temiz çelik ve daha düşük CO₂ verir, ama daha çok güç ve kireç ister. Değiştirmek için üstünde dur.',
'Switch: DR-grade pellets (clean) or cheaper blast-furnace pellets. The smelting furnace takes more gangue than the arc furnace: blast-furnace pellets mean more pellets per contract, but more slag and power. Stand on it to flip.':'Şalter: DR tipi pelet (temiz) ya da daha ucuz yüksek fırın peleti. Ergitme fırını, ark ocağından daha çok gang kaldırır: yüksek fırın peleti sözleşme başına daha çok pelet, ama daha çok cüruf ve güç demek. Değiştirmek için üstünde dur.',
'Transport car':'Taşıma arabası',
'A driverless transport car takes finished products from the pile to the buyer or to the next station. The money comes in at once.':'Sürücüsüz taşıma arabası, bitmiş ürünleri istiften alıcıya ya da sonraki istasyona götürür. Para hemen gelir.',
'Furnace desk':'Ocak masası',
'The furnace is run from here. Tap the desk (or TAKE OVER) to take control: +10 % power, and it taps as soon as the steel is ready. Walk away and the automation takes over again.':'Ocak buradan yönetilir. Kontrolü almak için masaya (ya da DEVRAL\'a) dokun: +%10 güç, üstelik çelik hazır olur olmaz döküm alınır. Uzaklaşınca otomasyon yeniden devreye girer.',
'Caster desk':'Döküm masası',
'The continuous caster is run from here. Take over for +15 % casting speed while you sit here.':'Sürekli döküm makinesi buradan yönetilir. Devral, burada oturduğun sürece +%15 döküm hızı kazan.',
'Ladle-crane desk':'Pota vinci masası',
'The ladle crane is watched from here. It runs by itself.':'Pota vinci buradan izlenir. Kendi başına çalışır.',
'Crane pulpit':'Vinç kabini',
'The crane operators sit here and in the cab. The scrap crane runs by itself.':'Vinç operatörleri burada oturur. Hurda vinci kendi başına çalışır.',
'The magnet crane is watched from here. It runs by itself.':'Mıknatıslı vinç buradan izlenir. Kendi başına çalışır.',
'Operator desk':'Operatör masası',
'The operators run the station from here. Nobody carries – cranes, conveyors and transport cars move everything.':'Operatörler istasyonu buradan yönetir. Kimse yük taşımaz; her şeyi vinçler, konveyörler ve taşıma arabaları götürür.',
'Control room':'Kumanda odası',
'The furnace, the ladle crane and the caster are run from here. The operators sit at the desks; you can take over a desk yourself.':'Ocak, pota vinci ve döküm makinesi buradan yönetilir. Masalarda operatörler oturur; istersen bir masayı kendin devralabilirsin.',
'Mothballed: cold, no smoke or light. It costs a little upkeep every minute. Demolish it to free the plot and get some scrap back.':'Devre dışı: soğuk, duman da ışık da yok. Her dakika biraz bakım parası ister. Arsayı boşaltmak ve biraz hurda geri almak için yık.',
'It can be restarted when a later furnace needs it.':'İlerideki bir ocak ihtiyaç duyunca yeniden çalıştırılabilir.',
'Pay to tear down the old plant: the plot is freed, the upkeep stops and some scrap goes back to the scrap yard.':'Eski tesisi yıkmak için öde: arsa boşalır, bakım gideri biter ve hurda sahasına biraz hurda döner.',
'A mothballed plant can be restarted when a later furnace needs it. The LD converter with its torpedo cars returns with the electric smelting furnace.':'Devre dışı bir tesis, ilerideki bir ocak ihtiyaç duyunca yeniden çalıştırılabilir. LD konverteri, torpido vagonlarıyla birlikte elektrikli ergitme fırını gelince geri döner.',
'Torpedo car':'Torpido vagonu',
'An insulated rail car that carries hot metal at about 1450 °C from the blast furnace to the melt shop.':'Yaklaşık 1450 °C\'deki sıvı ham demiri yüksek fırından çelikhaneye taşıyan yalıtımlı vagon.',
'Ladle':'Pota',
'A steel shell with a refractory lining. It takes the steel from the furnace, and the crane carries it to the ladle furnace and to casting.':'Refrakter astarlı çelik bir kap. Çeliği ocaktan alır; vinç de onu pota ocağına ve döküme taşır.',
'Ladle car':'Pota arabası',
'The ladle car rolls the ladle on rails from the tap under the furnace to the ladle furnace, where the steel is treated with the ladle still on the car. The ladle crane lifts the treated ladle on to casting and sets the empty one on the ladle stand, where the car picks it up and takes it back under the tap.':'Pota arabası, potayı ocağın altındaki döküm deliğinden pota ocağına raylar üstünde götürür; çelik orada, pota arabadan inmeden işlenir. Pota vinci işlenen potayı döküme kaldırır, boşu pota sehpasına koyar; araba da onu alıp yeniden döküm deliğinin altına getirir.',
'Hot-metal ladle':'Ham demir potası',
'The torpedo car pours its iron into this ladle, which then charges it into the furnace.':'Torpido vagonu demirini bu potaya boşaltır, pota da onu ocağa şarj eder.',
'Pig casting machine':'Pik döküm makinesi',
'A chain of small moulds. Hot metal that doesn’t go to the melt shop is cast into pig iron here.':'Küçük kalıplardan bir zincir. Çelikhaneye gitmeyen sıvı ham demir burada pik demir olarak dökülür.',
'Ore train':'Cevher treni',
'The ore train tips iron ore into the ore yard.':'Cevher treni demir cevherini cevher sahasına boşaltır.',
'Idle helpers wait here while a crane or conveyor does their job, and go back to carrying when needed.':'İşini bir vinç ya da konveyör yapan yardımcılar burada bekler, gerekince taşımaya döner.',
'Tapper’s desk':'Ocakçının masası',
'The tapper sits here and taps the furnace for you when it is ready.':'Ocakçı burada oturur ve ocak hazır olunca dökümü senin yerine alır.',
'Stand on the pad to pay; the money goes in bit by bit.':'Ödemek için karede dur; para azar azar içine girer.',
'Start a new steel mill from scratch and earn expertise that raises all income for good.':'Sıfırdan yeni bir çelik fabrikası kur, tüm geliri kalıcı olarak artıran uzmanlık kazan.',
'Plot':'Arsa',
'{0} will be built here.':'Buraya kurulacak: {0}.',
'Helper':'Yardımcı',
'An insulated rail car that carries green hot metal from the electric smelting furnace to the LD converter.':'Yeşil sıvı ham demiri elektrikli ergitme fırınından LD konverterine taşıyan yalıtımlı vagon.',
'The LD converter was demolished. The electric smelting furnace needs a converter – a new one is built here in the melt shop.':'LD konverteri yıkılmıştı. Elektrikli ergitme fırınına konverter gerekiyor: yenisi burada, çelikhanede kurulur.',
'Transfer car':'Transfer arabası',
'A self-propelled car with an insulated ladle. It takes liquid steel at the plant and pours it into the holding furnace in the melt shop.':'Yalıtımlı potası olan, kendi yürüyen bir araba. Tesisten sıvı çeliği alıp çelikhanedeki bekletme fırınına boşaltır.',
'Plate wagon':'Plaka vagonu',
'A flat wagon with stacks of iron plates from the tank house. At the melt shop the plates are tipped into the induction furnace’s plate bin.':'Tank salonundan gelen demir plaka istiflerini taşıyan düz bir vagon. Çelikhanede plakalar indüksiyon ocağının plaka deposuna boşaltılır.',
'The plasma reactor needs hydrogen: the electrolysers and the H₂ store of the old DRI plant are restarted. The shaft furnace stays cold.':'Plazma reaktörüne hidrojen gerekiyor: eski DRI tesisinin elektrolizörleri ve H₂ deposu yeniden çalıştırılır. Şaft fırını soğuk kalır.',
'The DRI plant was demolished. The plasma reactor needs hydrogen – the electrolysers and the store are rebuilt here.':'DRI tesisi yıkılmıştı. Plazma reaktörüne hidrojen gerekiyor: elektrolizörler ve depo burada yeniden kurulur.',
'Cell desk':'Hücre masası',
'The cell hall is run from here. Tap the desk to take over: +10 % current in the cells. Leave the desk and the automation takes over again.':'Hücre salonu buradan yönetilir. Devralmak için masaya dokun: hücrelerde +%10 akım. Masadan ayrılınca otomasyon yeniden devreye girer.',
'Plasma desk':'Plazma masası',
'The plasma reactor is run from here. Tap the desk to take over: +10 % power. Leave the desk and the automation takes over again.':'Plazma reaktörü buradan yönetilir. Devralmak için masaya dokun: +%10 güç. Masadan ayrılınca otomasyon yeniden devreye girer.',
'Tank desk':'Tank masası',
'The tank house is run from here. Tap the desk to take over: +10 % current in the tanks. Leave the desk and the automation takes over again.':'Tank salonu buradan yönetilir. Devralmak için masaya dokun: tanklarda +%10 akım. Masadan ayrılınca otomasyon yeniden devreye girer.',
'Ladle turret':'Pota tareti',
'A slewing turret with two arms. The crane sets the full ladle on the free arm at the back. When the ladle over the tundish is empty, the turret swings 180° and the next ladle casts without a stop. The empty one is lifted off at the back.':'İki kollu döner bir taret. Vinç dolu potayı arkadaki boş kola koyar. Tandişin üstündeki pota boşalınca taret 180° döner, sıradaki pota ara vermeden dökülür. Boş pota arkadan kaldırılır.',
'Ladle shroud':'Koruma borusu',
'A ceramic tube from the ladle’s slide gate down into the tundish. It shields the steel from the air so it does not pick up oxygen and nitrogen.':'Potanın sürgülü vanasından tandişe inen seramik bir boru. Çeliği havadan korur, oksijen ve azot almasını önler.',
'Tundish':'Tandiş',
'A refractory-lined trough with a lid, on a car. It spreads the steel evenly to all strands and keeps a steady level so slag and inclusions float up. It keeps casting going while the turret changes ladles.':'Araba üstünde, kapaklı ve refrakter astarlı bir tekne. Çeliği bütün yollara eşit dağıtır ve seviyeyi sabit tutar; cüruf ve kalıntılar yukarı çıkar. Taret pota değiştirirken dökümü sürdürür.',
'Moulds':'Kalıplar',
'Water-cooled copper tubes, one per strand. The steel freezes into a shell against the copper, and the mould oscillates up and down so the shell does not stick.':'Her yol için bir tane, su soğutmalı bakır tüpler. Çelik bakıra değince kabuk bağlar; kalıp aşağı yukarı salınır ki kabuk yapışmasın.',
'Spray chamber':'Püskürtme odası',
'Water nozzles spray the strand below the mould until it is solid all the way through. Steam rises from the chamber.':'Su nozulları, kalıbın altındaki kütüğü tamamen katılaşana kadar soğutur. Odadan buhar yükselir.',
'Withdrawal and straightening':'Çekme ve doğrultma',
'Driven roll pairs pull the strand out of the mould at casting speed and straighten it from the arc into a straight bar. The speed follows the steel supply: when the next ladle is late the strands slow down (closing some if needed) so the tundish never runs dry during the ladle change.':'Tahrikli rulo çiftleri kütüğü döküm hızında kalıptan çeker ve yaydan düz bir çubuğa doğrultur. Hız gelen çeliğe uyar: sıradaki pota gecikirse yollar yavaşlar (gerekirse bazıları kapanır), böylece pota değişirken tandiş hiç boşalmaz.',
'Cutting':'Kesme',
'The moving strand is cut into billet lengths. A hydraulic shear chops it; a cutting torch travels with the strand and burns through with less steel lost.':'İlerleyen kütük boylara kesilir. Hidrolik makas keserek koparır; kesme şaloması ise kütükle birlikte ilerleyip daha az çelik kaybıyla yakarak keser.',
'Cooling bed':'Soğutma yatağı',
'Notched beams walk the billets step by step across the bed while they cool from red-hot to grey. From here they go to reheating or to sale.':'Çentikli kirişler, kütükleri kor kırmızıdan griye soğurken yatağın üstünde adım adım yürütür. Buradan tavlamaya ya da satışa giderler.',
'Charging section':'Şarj bölümü',
'The open part of the charging conveyor, alongside the scrap yard. The magnet crane lays the scrap in even lifts over its whole length, and the layer creeps on toward the tunnel.':'Şarj konveyörünün hurda sahası boyunca uzanan açık kısmı. Mıknatıslı vinç hurdayı bütün boyuna eşit serer, tabaka da tünele doğru ağır ağır ilerler.',
'Oscillating conveyor':'Titreşimli konveyör',
'Not a belt on rollers but a long steel pan shaken by a drive unit: slowly forward, quickly back. The scrap slides a little further with every stroke. The speed follows how fast the furnace melts.':'Rulolar üstünde bir bant değil, bir tahrik ünitesinin salladığı uzun bir çelik tekne: ileri yavaş, geri hızlı. Hurda her vuruşta biraz daha kayar. Hız, ocağın ergitme hızına uyar.',
'Dynamic seal':'Dinamik sızdırmazlık',
'At the tunnel entry a fan and heavy chain curtains keep false air out, so the off-gas is not diluted with cold air.':'Tünelin girişinde bir fan ve ağır zincir perdeler dışarıdaki havayı içeri sokmaz, böylece baca gazı soğuk havayla seyrelmez.',
'Preheating tunnel':'Ön ısıtma tüneli',
'The off-gas from the furnace (about 1200 °C) flows back through the tunnel, against the scrap. The scrap heats up – dull red toward the furnace end – and needs less electricity to melt. A faster conveyor means less time in the tunnel.':'Ocağın baca gazı (yaklaşık 1200 °C) tünelde hurdaya karşı geriye akar. Hurda ısınır, ocak ucuna doğru koyu kızıl olur ve daha az elektrikle ergir. Daha hızlı konveyör, tünelde daha kısa süre demek.',
'Post-combustion':'Art yakma',
'Six injectors blow air into the tunnel. The CO in the off-gas burns to CO₂ and gives the scrap extra heat. The air is set by the oxygen in the gas leaving the tunnel.':'Altı enjektör tünele hava üfler. Baca gazındaki CO yanıp CO₂ olur ve hurdaya ek ısı verir. Hava, tünelden çıkan gazdaki oksijene göre ayarlanır.',
'Off-gas duct':'Baca gazı kanalı',
'The off-gas leaves at the charging end of the tunnel – not through the furnace roof – and goes up a water-cooled duct to a drop-out box, where sparks and coarse dust fall out.':'Baca gazı ocağın kapağından değil, tünelin şarj ucundan çıkar; su soğutmalı bir kanaldan kıvılcımların ve iri tozun çöktüğü ayırma odasına gider.',
'Bag filter and stack':'Torbalı filtre ve baca',
'The gas is cleaned in a bag filter: the dust is caught on fabric bags that are cleaned by pulses of compressed air. An induced-draught fan pulls the gas through the whole plant and out of the stack.':'Gaz torbalı filtrede temizlenir: toz, basınçlı hava darbeleriyle temizlenen kumaş torbalarda kalır. Bir emiş fanı gazı bütün tesisten çekip bacadan dışarı verir.',
'Connecting car':'Bağlantı arabası',
'The last, telescopic part of the conveyor, on its own carriage. It runs in through an opening in the furnace shell, and the scrap drops straight into the liquid bath. Its tip is the hardest-worked part.':'Konveyörün kendi arabası üstündeki son, teleskopik parçası. Ocak gövdesindeki açıklıktan içeri girer, hurda doğruca sıvı banyoya düşer. En çok ucu yıpranır.',
'Slag door':'Cüruf kapısı',
'The foaming slag runs over the slag door sill all the time and down into the slag pit. Oxygen and carbon keep the slag foaming, so the arc stays covered.':'Köpüklü cüruf, cüruf kapısının eşiğinden sürekli taşıp cüruf çukuruna akar. Oksijen ve karbon cürufu köpük tutar, ark hep örtülü kalır.',
'Slag pit':'Cüruf çukuru',
'The slag runs in here and solidifies. A wheel loader clears the pit, and the slag is sold as aggregate. A full pit stops the furnace!':'Cüruf buraya akıp katılaşır. Bir yükleyici çukuru boşaltır, cüruf agrega olarak satılır. Dolu çukur ocağı durdurur!',
'Temperature robot':'Sıcaklık robotu',
'The robot takes a probe with a cardboard sleeve from the magazine, pushes the lance in through the slag door into the bath for a few seconds, reads the temperature and drops the burnt probe in a bin.':'Robot, hazneden karton kılıflı bir prob alır, lansı cüruf kapısından birkaç saniyeliğine banyoya daldırır, sıcaklığı okur ve yanmış probu kutuya atar.',
'Charging crane':'Şarj vinci',
'An overhead crane with a big lifting magnet. It takes scrap from the yard and lays the lifts evenly along the charging section – nobody needs to carry scrap.':'Büyük mıknatıslı bir tavan vinci. Sahadan hurda alır ve şarj bölümü boyunca eşit serer; kimsenin hurda taşımasına gerek kalmaz.',
'An overhead crane with a lifting magnet that fetches scrap by itself.':'Hurdayı kendisi getiren mıknatıslı bir tavan vinci.',
'A grab crane that moves ore to the skip by itself.':'Cevheri skipe kendisi taşıyan kepçeli bir vinç.',
'The ladle crane lifts full ladles from the tap to the ladle furnace and casting, and empty ones back.':'Pota vinci dolu potaları döküm deliğinden pota ocağına ve döküme, boşları da geri taşır.',
'A magnet crane that lifts billets from the cooling bed to the reheating furnace.':'Kütükleri soğutma yatağından tav fırınına kaldıran mıknatıslı bir vinç.',
'Electrolyser hall':'Elektrolizör salonu',
'Rows of electrolyser stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the store.':'Sıra sıra elektrolizörler suyu elektrikle hidrojen ve oksijene ayırır. Hidrojen depoya gider.',
'Hydrogen store':'Hidrojen deposu',
'Pressure tanks for hydrogen. The store takes up the surplus when the shaft furnace uses less and gives more when it uses more.':'Hidrojen için basınçlı tanklar. Depo, şaft fırını az kullanınca fazlasını alır, çok kullanınca daha çok verir.',
'Rock cavern':'Kaya mağarası',
'A lined cavern under the ground: a much bigger hydrogen store than the tanks, with more flow to the shaft furnace.':'Yer altında kaplamalı bir mağara: tanklardan çok daha büyük bir hidrojen deposu ve şaft fırınına daha çok akış.',
'Shaft furnace (DRI)':'Şaft fırını (DRI)',
'Pellets are charged at the top and sink down. Hot hydrogen is blown in low down and takes the oxygen from the ore. Out comes sponge iron (DRI) – and water vapour instead of CO₂.':'Peletler üstten yüklenir ve aşağı iner. Aşağıdan üflenen sıcak hidrojen cevherin oksijenini alır. Çıkan: sünger demir (DRI) ve CO₂ yerine su buharı.',
'Steam stack':'Buhar bacası',
'The top gas is scrubbed and cooled; the water condenses, and what leaves the stack is water vapour. Unused hydrogen goes back into the furnace.':'Üst gazı yıkanıp soğutulur; su yoğuşur, bacadan su buharı çıkar. Kullanılmayan hidrojen fırına geri döner.',
'Hot DRI bin':'Sıcak DRI deposu',
'A bin for hot DRI straight from the shaft furnace. From here the DRI goes to the arc furnace or the electric smelting furnace.':'Şaft fırınından yeni çıkan sıcak DRI için bir depo. DRI buradan ark ocağına ya da elektrikli ergitme fırınına gider.',
'Iron-ore pellets arrive by train and are tipped here. A conveyor takes them up to the top of the shaft furnace.':'Demir cevheri peletleri trenle gelir ve buraya boşaltılır. Bir konveyör onları şaft fırınının tepesine çıkarır.',
'DRI gallery':'DRI galerisi',
'A closed, insulated gallery conveyor carries hot DRI from the shaft furnace to the charging conveyor. There the DRI is laid under the scrap, up to the share you chose.':'Kapalı ve yalıtımlı bir galeri konveyörü sıcak DRI\'yı şaft fırınından şarj konveyörüne taşır. DRI orada, seçtiğin paya kadar hurdanın altına serilir.',
'A long rectangular furnace with six Söderberg electrodes in a row. DRI drops from the bins above and melts in the slag; the hot metal is tapped at the east end.':'Yan yana altı Söderberg elektrotlu, uzun dikdörtgen bir fırın. DRI üstteki depolardan düşüp cürufta ergir; sıvı ham demir doğu ucundan alınır.',
'DRI bins':'DRI hazneleri',
'Three bins above the furnace feed DRI evenly along the whole furnace.':'Fırının üstündeki üç hazne DRI\'yı fırın boyunca eşit besler.',
'Slag tapping':'Cüruf alma',
'The slag runs out continuously at the west end. It is granulated and sold to the cement works.':'Cüruf batı ucundan sürekli akar. Granüle edilip çimento fabrikasına satılır.',
'Hot-metal tapping':'Ham demir alma',
'Green hot metal is tapped into the torpedo car. The torpedo cars take it to the LD converter.':'Yeşil sıvı ham demir torpido vagonuna alınır. Torpido vagonları onu LD konverterine götürür.',
'Grinding robot':'Taşlama robotu',
'The robot grinds away cracks and slag spots on the billets the inspection arch marked with a red ring. A little steel is lost, but the billet sells at full price.':'Robot, kontrol kemerinin kırmızı halkayla işaretlediği kütüklerdeki çatlakları ve cüruf lekelerini taşlar. Biraz çelik gider, ama kütük tam fiyata satılır.',
'Tundish superheat':'Tandişte aşırı ısı',
'How many degrees the steel in the tundish is above its solidification temperature. The window is 20–40 °C: colder and the nozzles clog, hotter and the strand must cast slower. Tundish heating keeps it steady.':'Tandişteki çeliğin katılaşma sıcaklığının kaç derece üstünde olduğu. Aralık 20–40 °C: daha soğukta nozullar tıkanır, daha sıcakta kütük yavaş dökülmek zorunda kalır. Tandiş ısıtma onu dengede tutar.',
'Loop':'Luper',
'The strand bows up when it arrives faster than the stands take it. The loop also holds the strand while the rolls are changed.':'Kütük, tezgahların aldığından hızlı gelince yukarı doğru kavis yapar. Luper, merdaneler değişirken de kütüğü tutar.',
'Induction heater':'İndüksiyon ısıtıcı',
'Copper coils heat the strand evenly to rolling temperature with electricity – instead of a gas-fired reheating furnace.':'Bakır bobinler kütüğü elektrikle haddeleme sıcaklığına eşit ısıtır; gazlı tav fırınının yerini tutar.',
'Roll stands':'Hadde tezgahları',
'Eight stands, alternately horizontal and vertical, each with its own motor. The bar gets thinner with every pass.':'Sırayla yatay ve dikey sekiz tezgah, her birinin kendi motoru var. Çubuk her geçişte incelir.',
'Inline quench':'Hat içi su verme',
'Strong water cooling gives a hard skin and a tough core – strong rebar without expensive alloys.':'Güçlü su soğutması sert bir kabuk ve sünek bir çekirdek verir: pahalı alaşımlar olmadan güçlü inşaat demiri.',
'Laser and shear':'Lazer ve makas',
'A laser measures the size, and a flying shear cuts the bar to length while it runs.':'Bir lazer ölçüyü denetler, uçar makas da çubuğu akarken boyuna keser.',
'Bundler':'Demetleyici',
'The bars are gathered and tied into bundles. With the product passport each bundle gets a QR code.':'Çubuklar toplanıp demet hâlinde bağlanır. Ürün pasaportuyla her demete bir QR kod gelir.',
'Transformers and a rectifier turn alternating current into the strong direct current the cells need. Busbars carry it along the whole hall.':'Trafolar ve bir doğrultucu, alternatif akımı hücrelerin istediği güçlü doğru akıma çevirir. Baralar akımı bütün salon boyunca taşır.',
'Cells in a row: in each cell ore is dissolved in an oxide bath at about 1600 °C. Direct current separates liquid steel at the bottom and oxygen at the anode.':'Yan yana hücreler: her hücrede cevher, yaklaşık 1600 °C\'lik oksit banyosunda çözünür. Doğru akım, sıvı çeliği dipte, oksijeni anotta ayırır.',
'Tapping launder':'Döküm oluğu',
'The cells are tapped from the bottom into a heated launder that leads the steel to the transfer car.':'Hücreler dipten, çeliği transfer arabasına götüren ısıtmalı bir oluğa boşalır.',
'A gantry runs along the hall and changes worn anodes automatically. The cell stands still while its anode is changed.':'Salon boyunca ilerleyen portal, aşınan anotları otomatik değiştirir. Anodu değişirken hücre durur.',
'The oxygen from the anodes is collected, compressed and sold by pipeline – a by-product that earns money.':'Anotlardan çıkan oksijen toplanır, sıkıştırılır ve boru hattıyla satılır: para kazandıran bir yan ürün.',
'Ore-fines silo':'Toz cevher silosu',
'Finely ground iron ore. It is blown pneumatically into the reactor.':'İnce öğütülmüş demir cevheri. Reaktöre basınçlı havayla üflenir.',
'Ore fines fall through an arc of hydrogen plasma from the hollow electrode and the torches. The hydrogen takes the oxygen; liquid steel collects at the bottom.':'Toz cevher, içi boş elektrottan ve torçlardan gelen hidrojen plazması arkının içinden düşer. Hidrojen oksijeni alır; sıvı çelik dipte toplanır.',
'The off-gas is water vapour. The condenser turns it back into water, and the water is piped back to the electrolysers – a circle.':'Çıkan gaz su buharıdır. Kondenser onu yeniden suya çevirir, su da borularla elektrolizörlere döner: tam bir döngü.',
'H₂ and water':'H₂ ve su',
'Hydrogen from the old DRI plant’s store goes down to the reactor; water from the condenser goes back up to the electrolysers.':'Eski DRI tesisinin deposundaki hidrojen reaktöre iner; kondenserden gelen su yeniden elektrolizörlere çıkar.',
'Dissolution tank':'Çözündürme tankı',
'Finely ground iron ore is dissolved in a hot, strong caustic bath. The rich liquor is pumped to the electrolysis tanks.':'İnce öğütülmüş demir cevheri sıcak ve güçlü bir kostik banyoda çözünür. Zengin çözelti elektroliz tanklarına pompalanır.',
'Rows of electrolysis tanks. Current deposits pure iron as plates on the cathodes – much like a zinc refinery.':'Sıra sıra elektroliz tankları. Akım, saf demiri katotlarda plaka olarak biriktirir; çinko rafinerisine çok benzer.',
'A gantry robot lifts finished iron plates out of the tanks and sets them on the stacker.':'Portal robot, biten demir plakaları tanklardan kaldırıp istifleyiciye koyar.',
'Plate stacker':'Plaka istifleyici',
'The iron plates are stacked here until the plate wagons take them.':'Demir plakalar, plaka vagonları alana kadar burada istiflenir.',
'Transfer line':'Transfer hattı',
'Two tracks: full out on one, empty back on the other. The line runs up past the plants and on along the old torpedo tracks to the melt shop.':'İki ray: birinden dolu gider, öbüründen boş döner. Hat tesislerin yanından yukarı çıkar ve eski torpido rayları boyunca çelikhaneye uzanır.',
'Furnace inlet':'Fırın girişi',
'The transfer car pours the steel into a launder into the holding furnace (or tips the plates onto a feeder into the induction furnace).':'Transfer arabası çeliği bir oluktan bekletme fırınına boşaltır (ya da plakaları bir besleyiciyle indüksiyon ocağına verir).',
'Plate magazine':'Plaka haznesi',
'A robot feeds the iron plates from the tank house into the induction tundish.':'Bir robot, tank salonundan gelen demir plakaları indüksiyon tandişine besler.',
'Plates are melted by induction and kept hot before casting – no flame, no arc.':'Plakalar indüksiyonla ergitilir ve dökümden önce sıcak tutulur: alev yok, ark yok.',
'Belt caster':'Bantlı döküm makinesi',
'The steel freezes between two water-cooled steel belts that run with it. The machine is far smaller than a continuous caster and casts much faster.':'Çelik, kendisiyle birlikte ilerleyen su soğutmalı iki çelik bant arasında katılaşır. Makine sürekli döküm makinesinden çok daha küçüktür ve çok daha hızlı döker.',
'In-line stands':'Hat içi tezgahlar',
'The strip goes straight into the stands while it is hot – no reheating furnace, no cutting.':'Şerit hâlâ sıcakken doğruca tezgahlara girer: tav fırını yok, kesme yok.',
'Laminar cooling':'Laminer soğutma',
'Curtains of water cool the strip in a controlled way so the steel gets the right structure before coiling.':'Su perdeleri şeridi kontrollü soğutur, çelik sarılmadan önce doğru iç yapıyı kazanır.',
'Down-coilers':'Rulo sarıcılar',
'The strip is wound into 25 t coils that go straight to export.':'Şerit, doğruca ihracata giden 25 t\'luk rulolar hâlinde sarılır.',
'Coil track':'Rulo yolu',
'Driverless cars take the coils along the edge of the works to the harbour.':'Sürücüsüz arabalar ruloları fabrikanın kenarından limana taşır.',
'Maglev tube':'Maglev tüpü',
'The pods float on magnets in a low-pressure tube. Coils and space cargo ride it to the terminal.':'Kapsüller düşük basınçlı tüpte mıknatıslar üzerinde süzülür. Rulolar ve uzay kargosu terminale onunla gider.',
'Everything the works sells is loaded into pods and sent out through the tube over the sea.':'Fabrikanın sattığı her şey kapsüllere yüklenir ve denizin üstünden geçen tüple yollanır.',
'Launch pad':'Fırlatma rampası',
'Reusable shuttles launch with supplies and land again with cargo from space.':'Yeniden kullanılabilir mekikler malzemeyle kalkar, uzaydan kargoyla geri iner.',
'Hologram: the Moon base':'Hologram: Ay üssü',
'The base shown live: the reactors that run light up.':'Üssün canlı görüntüsü: çalışan reaktörler ışıldar.',
'Hologram: the asteroid':'Hologram: asteroit',
'The asteroid and the cutter drones shown live.':'Asteroit ve kesici dronlar canlı görünür.',
'Earth':'Dünya',
'Earth rising over the lunar horizon. The supplies come from here, and the steel goes there.':'Ay ufkunun üstünde yükselen Dünya. Malzeme buradan gelir, çelik oraya gider.',
'The Moon':'Ay',
'The Moon base will stand here. Build it from the lunar operations room.':'Ay üssü burada duracak. Onu Ay operasyon odasından kur.',
'The Moon base':'Ay üssü',
'Excavators bring regolith, the glass domes melt and split it with electricity: iron and silicon at the cathode, oxygen at the anode. Solar arrays supply the power.':'Kazıcılar regolit getirir, cam kubbeler onu ergitip elektrikle ayrıştırır: demir ve silisyum katotta, oksijen anotta. Gücü güneş panelleri sağlar.',
'The iron-nickel asteroid':'Demir-nikel asteroit',
'An asteroid of almost pure metal. Drones cut it up with lasers.':'Neredeyse saf metalden bir asteroit. Dronlar onu lazerlerle parçalar.',
'The asteroid refinery':'Asteroit rafinerisi',
'The magnetic ring separates the metal from the rock, the induction module melts it. Solar wings – and at last a mirror array – supply the power.':'Manyetik halka metali kayadan ayırır, indüksiyon modülü ergitir. Gücü güneş kanatları, sonunda da bir ayna tarlası sağlar.',
'Space':'Uzay',
'Shuttles, landers and tugs travel between the spaceport, the Moon and the asteroid.':'Mekikler, iniş araçları ve römorkörler uzay limanı, Ay ve asteroit arasında gidip gelir.',
// ---- the same English for two things ----
'@TRYKK@TAP':'DOKUN', // tap the pad
'@Ovn@Furnace':'Ocak', // the steel furnace in the works; the plain key is the one on Mars and the planets
// the phase chip at the top has room for about 13 letters
'@fase§Holdeovn@Holding furnace':'Bekletme',
'@fase§Cellehall@Cell hall':'Hücreler',
'@fase§Plasmareaktor@Plasma reactor':'Plazma',
'@fase§Karhall@Tank house':'Tanklar',
'@fase§Endeløs valsing@Endless rolling':'Sonsuz hadde',
// ---- the city ship and the voyage ----
'Nobody has been here before.':'Buraya daha önce kimse gelmedi.',
'Everything on the planets works 10 % faster':'Gezegenlerde her şey %10 daha hızlı çalışır',
'Planets +10 %':'Gezegenler +%10',
'A quarter of the order is loaded · +10 {0} in the hold':'Siparişin çeyreği yüklendi · ambarda +10 {0}',
'Half of the order is loaded · +10 {0} in the hold':'Siparişin yarısı yüklendi · ambarda +10 {0}',
'Three quarters of the order is loaded · +10 {0} in the hold':'Siparişin dörtte üçü yüklendi · ambarda +10 {0}',
'{0} are mounted on the ship!':'Gemiye takıldı: {0}!',
'The shipyard is open!':'Tersane açıldı!',
'Mars can build a ship as big as a city':'Mars şehir büyüklüğünde bir gemi yapabilir',
'{0} is finished!':'{0} tamamlandı!',
'The ship has reached the new home!':'Gemi yeni yuvasına ulaştı!',
'Go to the ship and look':'Gemiye gidip bak',
'The ship has arrived at {0}':'Gemi vardı: {0}',
'Launch the city ship?':'Şehir gemisi kalksın mı?',
'{0} people are aboard. The ship leaves Mars and will not come back.<br><b>Mars and Earth keep working.</b> You can travel between all of them as before.':'Gemide {0} kişi var. Gemi Mars\'tan ayrılır ve geri dönmez.<br><b>Mars ve Dünya çalışmaya devam eder.</b> Aralarında eskisi gibi yolculuk edebilirsin.',
'Launch!':'Fırlat!',
'+{0} {1} from the planet is in the hold':'Gezegenden ambara +{0} {1}',
'Star metal':'Yıldız metali',
'room for {0} people':'{0} kişilik yer',
'{0} h at {1} % while away':'sen yokken {0} sa, %{1} hızla',
'+{0} % forms':'+%{0} parça',
'flights {0} % shorter':'uçuşlar %{0} daha kısa',
'the ore robot comes along':'cevher robotu da gelir',
'the ingot robot comes along':'ingot robotu da gelir',
'the loading robot comes along':'yükleme robotu da gelir',
'machines start at level {0}':'makineler {0}. seviyeden başlar',
'Welcome to {0}!':'Hoş geldin: {0}!',
'The steelworks':'Çelik fabrikası',
'Order finished':'Sipariş tamam',
'Order {0} %':'Sipariş %{0}',
'You are here':'Buradasın',
'On the way to {0}':'Yolda: {0}',
'At {0}':'Konum: {0}',
'Ready to leave':'Kalkışa hazır',
'{0} of 12 sections':'{0} / 12 bölüm',
'The city ship':'Şehir gemisi',
'{0} is ready!':'{0} hazır!',
'{0} comes up from the ground':'{0} yerden yükseliyor',
'Carry the ore to the furnace':'Cevheri fırına taşı',
'Carry the glowing ingots to the press':'Kızgın ingotları prese taşı',
'Load the {0} on the shuttle':'Mekiğe yükle: {0}',
'{0}: a belt. Everything flows by itself now!':'{0}: bir bant. Artık her şey kendiliğinden akıyor!',
'{0}: faster robots':'{0}: daha hızlı robotlar',
'{0}: a robot carries now':'{0}: artık bir robot taşıyor',
'A rich vein shines in the ground! Go and mark it':'Toprakta zengin bir damar parlıyor! Git ve işaretle',
'A piece of a comet has landed! Fetch it':'Bir kuyruklu yıldız parçası düştü! Git al',
'A trader has landed next to the shuttle':'Mekiğin yanına bir tüccar indi',
'Rich ore! Everything here works 2× for 2 minutes':'Zengin cevher! Burada her şey 2 dakika boyunca 2× çalışıyor',
'Metal from a comet: +5 {0}':'Kuyruklu yıldızdan metal: +5 {0}',
'Everything here works 2× for 5 minutes':'Burada her şey 5 dakika boyunca 2× çalışıyor',
'+10 {0} in the hold':'ambarda +10 {0}',
'{0} +2 levels':'{0} +2 seviye',
'A visiting trader':'Konuk tüccar',
'They have been out here for a long time and are happy to meet you. Choose a gift:':'Uzun süredir buralardalar ve seninle tanıştıklarına seviniyorlar. Bir hediye seç:',
'Extra crew':'Ek ekip',
'2× for 5 min':'5 dk boyunca 2×',
'A crate of metal':'Bir sandık metal',
'+10 in the hold':'ambara +10',
'Machine parts':'Makine parçaları',
'+2 levels':'+2 seviye',
'Goal: build the <b>city ship</b>':'Hedef: <b>şehir gemisini</b> yap',
'Goal: <b>launch the city ship</b>':'Hedef: <b>şehir gemisini fırlat</b>',
'Everybody is aboard. Go up to the ship':'Herkes gemide. Gemiye çık',
'People are moving aboard':'İnsanlar gemiye taşınıyor',
'{0} is printed · {1} left':'Basılıyor: {0} · {1} kaldı',
'Print the next section: {0}':'Sıradaki bölümü bas: {0}',
'Saving for {0} · {1} steel':'Biriktiriliyor: {0} · {1} çelik',
'{0} needs {1} rare metal':'{0} için {1} nadir metal gerek',
'Goal: <b>fly on</b>':'Hedef: <b>yola devam et</b>',
'Order: <b>{0} {1}</b>':'Sipariş: <b>{0} {1}</b>',
'Goal: build the <b>{0}</b>':'Hedef: <b>{0}</b> kur',
'Empty the backpack first':'Önce sırt çantanı boşalt',
'Carry crates here · {0} to go':'Sandıkları buraya taşı · {0} kaldı',
'Fetch crates at the shuttle':'Mekikten sandık al',
'Bring the glowing ingots to the press':'Kızgın ingotları prese götür',
'Load the shuttle':'Mekiği yükle',
'The order is finished. Go up to the ship':'Sipariş tamam. Gemiye çık',
'A rich vein: 2× for 2 minutes':'Zengin bir damar: 2 dakika boyunca 2×',
'Fetch the metal from the comet':'Kuyruklu yıldızın metalini al',
'Meet the trader':'Tüccarla tanış',
'{0}: a robot that carries':'{0}: taşıyan bir robot',
'{0}: a belt':'{0}: bir bant',
'Fetch glowing ingots':'Kızgın ingot al',
'Fetch ore':'Cevher al',
'Saving for {0} · {1} {2}':'Biriktiriliyor: {0} · {1} {2}',
'The robots do the rest, also while you are away':'Gerisini robotlar yapar, sen yokken bile',
'Year {0}':'Yıl {0}',
'finished':'tamam',
'{0} {1}/min':'{0} {1}/dk',
'Crates':'Sandıklar',
'Everything for the first station. The shuttle brought them.':'İlk istasyon için gereken her şey. Mekik getirdi.',
'Dug out of the ground. Two loads become one ingot.':'Topraktan kazıldı. İki yükten bir ingot çıkar.',
'Tip the ore in here.':'Cevheri buraya boşalt.',
'Glowing ingots':'Kızgın ingotlar',
'{0}, fresh from the furnace. The press must have them while they glow.':'{0}, fırından yeni çıktı. Prese kızgınken girmeli.',
'Into the press':'Prese',
'Put the glowing ingots here.':'Kızgın ingotları buraya koy.',
'Shaped by the press. The ship needs them.':'Preste biçimlendi. Gemiye gerekiyor.',
'Loading ramp':'Yükleme rampası',
'Every form counts for the order, and gives you one {0} to build with here.':'Her parça siparişe sayılır ve burada inşa etmen için sana bir {0} kazandırır.',
'The shuttle':'Mekik',
'It flies between the planet and the ship all day.':'Bütün gün gezegenle gemi arasında uçar.',
'Up to the ship':'Gemiye çık',
'Stand still on the ring to fly up. The planet keeps working.':'Yukarı uçmak için halkada kıpırdamadan dur. Gezegen çalışmaya devam eder.',
'The digger':'Kazıcı',
'Digs {0}.':'Kazdığı: {0}.',
'The furnace':'Fırın',
'Melts {0} into glowing {1}.':'{0} ergitir. Çıkan: kızgın {1}.',
'The press':'Pres',
'Shapes glowing ingots into {0}.':'Kızgın ingotlara biçim verir: {0}.',
'A rich vein':'Zengin bir damar',
'Go there and mark it. Then everything on the planet works 2× for 2 minutes.':'Oraya git ve işaretle. Sonra gezegende her şey 2 dakika boyunca 2× çalışır.',
'A piece of a comet':'Bir kuyruklu yıldız parçası',
'Full of metal. Fetch it when you like.':'Metal dolu. İstediğin zaman al.',
'Stand on the ring and choose a gift.':'Halkada dur ve bir hediye seç.',
'Shipyard':'Tersane',
'Here Mars builds a ship as big as a city. Big robots print it section by section, also while the game is closed. One more section can wait in line.':'Mars burada şehir büyüklüğünde bir gemi yapıyor. Büyük robotlar onu bölüm bölüm basar, oyun kapalıyken bile. Bir bölüm daha sırada bekleyebilir.',
'Next: {0}.':'Sıradaki: {0}.',
'The ship has left':'Gemi kalktı',
'next: {0} steel and {1} rare metal':'sıradaki: {0} çelik ve {1} nadir metal',
'Carry crates to the ring.':'Sandıkları halkaya taşı.',
'First a robot, then faster robots, then a belt that carries everything by itself.':'Önce bir robot, sonra daha hızlı robotlar, sonra her şeyi kendi taşıyan bir bant.',
'Each level: {0}. Every 10th level doubles it. Stay on the pad to keep buying.':'Her seviye: {0}. Her 10. seviye ikiye katlar. Satın almaya devam etmek için karede kal.',
'{0} of 3':'{0} / 3',
'next: {0} {1}':'sıradaki: {0} {1}',
'Up to {0}':'En çok {0}',
'On the way to {0}!':'Yola çıktık: {0}!',
'Now you can improve the ship itself':'Artık geminin kendisini geliştirebilirsin',
'Years':'Yıllar',
'1880 to {0}':'1880 – {0}',
'Heats on Earth':'Dünya\'da yapılan döküm',
'Steel cast on Earth':'Dünya\'da dökülen çelik',
'Steel made on Mars':'Mars\'ta üretilen çelik',
'People on Mars':'Mars\'taki insanlar',
'People aboard':'Gemideki insanlar',
'Planets':'Gezegenler',
'Forms made on the way':'Yolda üretilen parçalar',
'{0} h':'{0} sa',
'Home':'Yuva',
'Our journey':'Yolculuğumuz',
'It began in 1880 with one furnace and a wheelbarrow of ore. Now the lights go on along a shore nobody has seen before.':'1880\'de tek bir ocak ve bir el arabası cevherle başladı. Şimdi daha önce kimsenin görmediği bir kıyıda ışıklar yanıyor.',
'Thank you for building all of it.':'Bunların hepsini kurduğun için teşekkürler.',
'The ship can stay here, or fly on to new planets.':'Gemi burada kalabilir ya da yeni gezegenlere doğru yola devam edebilir.',
'A comet! +{0} steel and 4 rare metal':'Bir kuyruklu yıldız! +{0} çelik ve 4 nadir metal',
'A comet! +4 {0} in the hold':'Bir kuyruklu yıldız! Ambarda +4 {0}',
'Tap to go on':'Devam etmek için dokun',
'{0}<br>Mars steel':'{0}<br>Mars çeliği',
'{0} {1}<br>you have {2}':'{0} {1}<br>sende {2}',
'Section {0} of 12: <b>{1}</b>':'Bölüm {0} / 12: <b>{1}</b>',
'{0} of 12 sections are finished':'{0} / 12 bölüm tamamlandı',
'In line: <b>{0}</b>':'Bekleyen: <b>{0}</b>',
'Next: <b>{0}</b> · {1} steel and {2} rare metal, paid at the shipyard on Mars':'Sıradaki: <b>{0}</b> · {1} çelik ve {2} nadir metal, Mars\'taki tersanede ödenir',
'The ship is finished!':'Gemi tamamlandı!',
'{0} people have moved aboard of {1}':'Gemiye taşınan: {0} / {1} kişi',
'{0} people have moved aboard':'Gemiye {0} kişi taşındı',
'Launch the ship':'Gemiyi fırlat',
'To the shipyard':'Tersaneye git',
'Tap a part of the ship to see what it is.':'Ne olduğunu görmek için geminin bir parçasına dokun.',
'Arrives in {0}':'Varışa {0}',
'Blue seas, green land, and the first lights along the shore.':'Mavi denizler, yeşil toprak ve kıyı boyunca ilk ışıklar.',
'Fly on to {0}':'Yola devam: {0}',
'In orbit: {0}':'Yörüngede: {0}',
'<b>{0}</b> are mounted: {1}':'<b>{0}</b> takıldı: {1}',
'Down to {0}':'İniş: {0}',
'Order: {0} of {1} {2}':'Sipariş: {0} / {1} {2}',
'Land on {0}':'İniş yap: {0}',
'In the hold: {0}':'Ambarda: {0}',
'In the hold: nothing yet. Planets fill it':'Ambar henüz boş. Gezegenler doldurur',
'Close the ship view':'Gemi görünümünü kapat',
'Next: a robot':'Sıradaki: bir robot',
'Next: faster':'Sıradaki: daha hızlı',
'Next: a belt':'Sıradaki: bir bant',
'{0} is next in line':'Sırada bekleyen: {0}',
'The yard prints: {0}':'Tersanede basılan: {0}',
'Section {0} of 12':'Bölüm {0} / 12',
'READY TO LEAVE':'KALKIŞA HAZIR',
'people move aboard':'insanlar gemiye taşınıyor',
'is printed now':'şimdi basılıyor',
'GO UP':'YUKARI',
'The shipyard':'Tersane',
'Mars is alive, and {0} people live here. Now they want to see what is out there.<br><b>Build a ship as big as a city</b>, in 12 sections. Robots print them at the shipyard in the south-east, also while the game is closed.':'Mars yaşıyor ve burada {0} kişi var. Şimdi dışarıda ne olduğunu görmek istiyorlar.<br><b>Şehir büyüklüğünde bir gemi yap</b>, 12 bölümde. Robotlar onları güneydoğudaki tersanede basar, oyun kapalıyken bile.',
'SHIP':'GEMİ',
'PRESS':'PRES',
'LOAD':'YÜKLE',
'RICH VEIN':'ZENGİN DAMAR',
'COMET METAL':'KUYRUKLU YILDIZ METALİ',
'TRADER':'TÜCCAR',
// ---- Mars, the ship and the planets: names and descriptions ----
'Keel':'Omurga',
'The backbone, forty kilometres long.':'Geminin belkemiği, kırk kilometre uzunluğunda.',
'All of Mars works 20 % faster':'Bütün Mars %20 daha hızlı çalışır',
'Assembly dock':'Montaj iskelesi',
'Shuttles and cranes that build the rest.':'Gerisini kuran mekikler ve vinçler.',
'Sections are printed 25 % faster':'Bölümler %25 daha hızlı basılır',
'Star reactor':'Yıldız reaktörü',
'A small sun for heat and light.':'Isı ve ışık için küçük bir güneş.',
'All of Mars works 25 % faster':'Bütün Mars %25 daha hızlı çalışır',
'Fuel tanks':'Yakıt tankları',
'Hydrogen for centuries.':'Yüzyıllar yetecek hidrojen.',
'Every flight is a quarter shorter':'Her uçuş dörtte bir kısalır',
'First city ring':'Birinci şehir halkası',
'It spins, so people can walk. Room for a million.':'Döner, böylece insanlar yürüyebilir. Bir milyon kişilik yer.',
'Room for 1 million people. They start to move in':'1 milyon kişilik yer. Taşınmaya başlarlar',
'Farm ring':'Çiftlik halkası',
'Fields, orchards and fish ponds under glass.':'Cam altında tarlalar, meyve bahçeleri ve balık havuzları.',
'The planets work 2 hours longer while you are away':'Gezegenler sen yokken 2 saat daha uzun çalışır',
'Foundry deck':'Dökümhane güvertesi',
'Melts whatever the voyage finds.':'Yolculukta ne bulunursa ergitir.',
'The furnaces on the planets work 25 % faster':'Gezegenlerdeki fırınlar %25 daha hızlı çalışır',
'Second city ring':'İkinci şehir halkası',
'Streets, schools, parks and a lake.':'Sokaklar, okullar, parklar ve bir göl.',
'Room for 1.5 million more people':'1,5 milyon kişilik yer daha',
'Shuttle bay':'Mekik hangarı',
'Carries people and metal between ship and planet.':'Gemiyle gezegen arasında insan ve metal taşır.',
'Visitors come more often on the planets':'Gezegenlere daha sık konuk gelir',
'Great dome':'Büyük kubbe',
'A forest and a sky of its own.':'Kendi ormanı ve kendi gökyüzü.',
'Room for half a million more people':'Yarım milyon kişilik yer daha',
'Bow shield':'Pruva kalkanı',
'Stops dust at a tenth of the speed of light.':'Işık hızının onda birinde tozu durdurur.',
'From here you can catch comets: tap them':'Buradan kuyruklu yıldız yakalayabilirsin: onlara dokun',
'Main engines':'Ana motorlar',
'Seven bells, each as wide as a town.':'Yedi lüle, her biri bir kasaba genişliğinde.',
'The ship is ready to leave':'Gemi kalkışa hazır',
'Titanium sand':'Titan kumu',
'Titanium':'Titan',
'Hull plates':'Gövde levhası',
'Grey dunes under two moons.':'İki ayın altında gri kumullar.',
'Green copper ore':'Yeşil bakır cevheri',
'Copper':'Bakır',
'Cooling coils':'Soğutma bobini',
'Green cliffs and warm rain.':'Yeşil kayalıklar ve ılık yağmur.',
'Lithium ice':'Lityum buzu',
'Lithium':'Lityum',
'Power cells':'Güç hücresi',
'An ocean under a roof of ice.':'Buzdan bir çatının altında bir okyanus.',
'Tungsten rock':'Volfram kayası',
'Tungsten':'Volfram',
'Engine bells':'Motor lülesi',
'Rivers of lava. Only tungsten stays solid here.':'Lav nehirleri. Burada yalnızca volfram katı kalır.',
'Crystal sand':'Kristal kumu',
'Star glass':'Yıldız camı',
'Star windows':'Yıldız penceresi',
'Crystal forests that sing in the wind.':'Rüzgârda şarkı söyleyen kristal ormanları.',
'Gold gravel':'Altın çakılı',
'Gold':'Altın',
'Sun sails':'Güneş yelkeni',
'A small world that glitters in the light of three suns.':'Üç güneşin ışığında parıldayan küçük bir dünya.',
'New home':'Yeni yuva',
'Blue seas, green land, and nobody there yet.':'Mavi denizler, yeşil toprak ve henüz kimse yok.',
'Loose sand. Easy to dig, easy to melt.':'Gevşek kum. Kazması kolay, ergitmesi kolay.',
'Everything on the planets works 1.5× as fast':'Gezegenlerde her şey 1,5× hızlı çalışır',
'Planets 1.5×':'Gezegenler 1,5×',
'The rain washes the ore out. There is plenty of it, but it is wet and melts slowly.':'Yağmur cevheri ortaya çıkarır. Bol bol var, ama ıslaktır ve yavaş ergir.',
'Furnaces on the planets work 2× as fast':'Gezegenlerdeki fırınlar 2× hızlı çalışır',
'Furnaces 2×':'Fırınlar 2×',
'The ice is hard to dig, but the metal melts almost by itself.':'Buzu kazmak zordur, ama metal neredeyse kendiliğinden ergir.',
'Robots carry 2× as much, and you walk 25 % faster':'Robotlar 2× yük taşır, sen de %25 daha hızlı yürürsün',
'Robots 2×, faster walk':'Robotlar 2×, hızlı yürüyüş',
'The lava heats the furnace. Tungsten is very hard to press.':'Fırını lav ısıtır. Volframı preslemek çok zordur.',
'Every flight takes half the time':'Her uçuş yarı sürede biter',
'Flights ½':'Uçuşlar ½',
'The glass must melt slowly to be clear.':'Cam berrak olsun diye yavaş ergimeli.',
'Room for 2× as many people on the ship':'Gemide 2× daha çok insana yer',
'Room 2×':'Yer 2×',
'Gold is soft. The press flies through it.':'Altın yumuşaktır. Presten su gibi geçer.',
'Everything on the planets works 2× as fast':'Gezegenlerde her şey 2× hızlı çalışır',
'Planets 2×':'Gezegenler 2×',
'Digger':'Kazıcı',
'Digs the ground day and night.':'Gece gündüz toprağı kazar.',
'Melts the ore. Glowing ingots come out.':'Cevheri ergitir. Kızgın ingotlar çıkar.',
'Press':'Pres',
'Shapes the glowing ingots before they cool.':'Kızgın ingotlara soğumadan biçim verir.',
'From here the shuttle takes everything up to the ship.':'Mekik her şeyi buradan gemiye çıkarır.',
'more ingots':'daha çok ingot',
'more forms':'daha çok parça',
'Ingot line':'İngot hattı',
'drives glowing ingots to the press':'kızgın ingotları prese taşır',
'Loading line':'Yükleme hattı',
'drives the forms to the shuttle':'parçaları mekiğe taşır',
'More people aboard means more hands: the planets work faster.':'Gemide daha çok insan, daha çok el demek: gezegenler daha hızlı çalışır.',
'Farm':'Çiftlik',
'Good food for long shifts: the planets work longer and faster while you are away.':'Uzun vardiyalara iyi yemek: gezegenler sen yokken daha uzun ve daha hızlı çalışır.',
'Foundry':'Dökümhane',
'Finer casting. Every ingot becomes more forms.':'Daha ince döküm. Her ingottan daha çok parça çıkar.',
'Engines':'Motorlar',
'Shorter flights between the planets.':'Gezegenler arasında daha kısa uçuşlar.',
'Shuttles':'Mekikler',
'Robots and machines come down with you and are ready when you land.':'Robotlar ve makineler seninle iner, sen indiğinde hazırdır.',
'Cobalt rock':'Kobalt kayası',
'Cobalt':'Kobalt',
'Drill heads':'Matkap ucu',
'Silver gravel':'Gümüş çakılı',
'Silver':'Gümüş',
'Mirrors':'Ayna',
'Nickel sand':'Nikel kumu',
'Nickel':'Nikel',
'Heat pipes':'Isı borusu',
'Chrome ore':'Krom cevheri',
'Chrome':'Krom',
'Bright armour':'Parlak zırh',
'Tin stone':'Kalay taşı',
'Tin':'Kalay',
'Organ pipes':'Org borusu',
'Platinum grains':'Platin taneleri',
'Platinum':'Platin',
'Sensors':'Sensör',
'Bismuth crystals':'Bizmut kristalleri',
'Bismuth':'Bizmut',
'Rainbow panels':'Gökkuşağı paneli',
'Magnesium salt':'Magnezyum tuzu',
'Magnesium':'Magnezyum',
'Light frames':'Hafif iskelet',
'Iridium dust':'İridyum tozu',
'Iridium':'İridyum',
'Star anchors':'Yıldız çapası',
'Zinc bloom':'Çinko çiçeği',
'Zinc':'Çinko',
'Roof plates':'Çatı levhası',
'Red plains and slow storms.':'Kızıl ovalar ve ağır fırtınalar.',
'Blue sand under a green sun.':'Yeşil bir güneşin altında mavi kum.',
'Black rock and white rivers of cloud.':'Kara kaya ve bembeyaz bulut nehirleri.',
'Pink dunes and warm evenings.':'Pembe kumullar ve ılık akşamlar.',
'Yellow grass as far as you can see.':'Göz alabildiğine sarı çimen.',
'White salt and total silence.':'Beyaz tuz ve tam bir sessizlik.',
'Violet moss on every stone.':'Her taşın üstünde mor yosun.',
'Copper red canyons, one inside the other.':'Bakır kızılı kanyonlar, iç içe.',
'A sea of teal glass.':'Camgöbeği camdan bir deniz.',
}});
