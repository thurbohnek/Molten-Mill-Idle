# Endringer gjort av Claude-chatter (nyeste øverst)

## 2026-12-12 – TIL DEN FELLES CHATTEN: stor Molten-oppdatering venter på grenen `future`
- Alt ligger på grenen **`future`** (`git fetch origin future`). Den er ikke flettet inn i `main`. Les den øverste oppføringen i `CHANGES-CLAUDE.md` **på `future`**: der står innhold, teststatus, hva som må med ved push og åpne punkter. Versjonen er 7.13.0.
- **What's new (kort, ingen avsløringer – Ørjans ønske):**
  - Big update – the works has more to discover.
  - Contracts: play actively and earn extra.
  - A more realistic economy.
- Spillet har ingen egen «What's new»-visning. Lag den der dere viser oppdateringer, eller som et lite kort én gang etter live-oppdateringen.
- Rekkefølge: `future` → `main` (beta), test på telefonene, så `live`, og kjør «Games live». Artefakten bygges fra `game.html` (uten kit).

## 2026-12-12 – svar fra den felles chatten
- **Live-oppdatering virker i appene.** En iPhone med Dirtshot 1.0.8 kjørte spillversjon v325, sluppet 11.12, samme kveld. Android 1.0.8 kjørte v323. For Molten finnes det ikke noe spillversjonsfelt i statistikken. Kitet bruker en ny side med en gang bare når den er klar innen 30 s etter start og spillet sier ja (`canReload`). Ellers byttes siden neste gang appen er i bakgrunnen, så første åpning etter en utgivelse kan vise den gamle versjonen. Ørjans video 10.12 kl. 00:10 passer med det, eller med at telefonen fortsatt hadde 1.0.5 uten live-modulen. Det er ikke sjekket på selve telefonen.
- **Artefakten «Molten Mill Idle: Steel Tycoon»** er oppdatert til v7.12.1 med skylagringsrettelsen (11.12). Den er bygget fra `game.html` uten kit.
- **studio.grane.app/molten/** er lik `live` (0cada72).

## 2026-12-11 – støvkartet og zoomen holdes utenfor skylagringen
- `src/6b_money.js`: `sk.cloud.skip` har nå `grime` og `uz` i tillegg til `own2x` og `bx`. Grunnen er at støv og slitasje (`molten.grime`, ca. 50 KB) ble sendt med skylagringen hver gang det ble lagret. Zoomen gjelder bare den ene telefonen.
- Testet: `Studio.cloud.snapshot()` i nettleseren tar bare med `molten.save6` og kit-nøkkelen (1,4 KB i stedet for ca. 50 KB). savetest14, savestall, offlinetest og endingtest er grønne. Gitt videre fra Molten-chatten via Ørjan.

## 2026-12-10 – spill-chatten for Molten (v7.12.1, på `main` og `live`, «Games live» må kjøres)

- **Kameraet etter et sveip:** å gå henter aldri kameraet tilbake. Bare et trykk på boblen med mannen i kanten gjør det. Dette fjerner `G.free&&G.pin`-regelen fra v7.11.3, slik Ørjan vil ha det («som i appen»). flingtest er oppdatert.
- **Viktig for den felles chatten:**
  - Ørjans video fra appen (10.12 kl. 00:10) viste oppførsel fra før v7.11.3, men studio.grane.app/molten/ hadde v7.11.3 eller nyere. Appen på telefonen hans ser altså ikke ut til å ha tatt i bruk live-oppdateringen. Det bør sjekkes.
  - Artefakten må bygges uten kitet (`game.html`). Med kitet viste den beskjeden om å laste ned fra App Store (`webPlay:false`).


## 2026-12-09 – spill-chatten for Molten (v7.12.0: slitasje, støv og rengjøring; på `main` og `live`, «Games live» må kjøres)

- **Ny fil `src/5c_grime.js`** (lagt inn i build.sh etter 5_draw.js). Et rutenett på 24 px over hele kartet med slitasje (mørke gangstier der spiller, hjelpere, AGV-er og arbeidere går), blankslitte kranskinner og fire slags støv (aske, sot/glødeskall, rød jernoksid, rust).
- **Støv** legger seg i hver bygde hall etter hva hallen gjør og hvilken era det er (gamle eraer skitne, framtidsverkene nesten rene). Det samler seg mest langs veggene og ved varme punkter: tappehull, slaggpotte, blokkgrop, under valsene, oljeflekker der lastebilene står og rødt støv rundt masovnen. Støvet fortsetter å legge seg mens spilleren er borte (opptil 8 timer).
- **Tegning:** rutenettet males inn i et lite canvas hvert 2,5 sekund, skaleres opp med korn og tegnes som ett bilde under utstyret. Over utstyret i de skitneste hallene ligger i tillegg en svak støvhinne, som holder seg unna gulvringene. Pads og tekster tegnes senere og blir aldri dekket. Uten utjevning ved tegning per ramme: rundt 3 fps tap i headless-Chromium, mot 20 med utjevning.
- **Rengjøring:** ny ring «CLEAN» i salgsområdet (1840,533). Den koster omtrent 30 sekunders inntekt (minst $200). En feiebil med børster og vannspray kjører baner over de tre skitneste hallene og etterlater et vått spor. Hver vask gir «Tidy works», +3 % inntekt i 10 minutter (`tidyK()` i BASEP).
- **Ny oppgradering «Renholdsavtale»** (`renh`, 3 nivåer, pad ved ringen): vaskelaget kommer selv hvert 6./3./1,5. minutt, og støvet legger seg 22 % saktere per nivå. Den åpner seg etter første vask.
- **Liv i verket:**
  - Arbeidere går på gangveiene i eraene før automatiseringen.
  - Inspeksjonsdroner flyr fra era 7.
  - Kraner som kjører, AGV-er, feiebilen og lastebilen ved utlastingen har varsellys.
  - Det er varmeflimmer over ovn, øser, blokkgrop og streng.
  - Pytter med kjølevann vokser og tørker inn ved bråkjøling, streng, ovn, valsing og elektrolyse.
- **Lagring:** rutenettet lagres i halv oppløsning i egen nøkkel `molten.grime` (ca. 50 kB). Det nullstilles ved Nytt verk og nytt spill.
- **Tester:** hele `npm test` og `test:browser` består. Flingtesten («second swipe goes faster») er ustabil: den feilet 1 av 3 ganger, også uten disse endringene.


## 9.12.2026 – v7.11.7 (felles chat)
- studio-kit 1.4.7: varsel «Game update ready · Restart» og «New version in the App Store/Google Play» (fra studio.grane.app/molten/app.json); Studio.ads.busy mens reklame vises.
- Fullskjermsreklame (goodMoment) kommer aldri rett etter en video.

## 2026-12-09 – v7.11.6 Tog- og skipsprisen på feltene (Ørjan 17:23: «TRAIN ×4894.6 / QUAY ×1507.5»)

- **Årsak:** Feltene viste `SELLM[...]()`, som også inneholder salgsavtalen og markedsprisen (`BASEP()` = 1,15^truck × `mktK()`, opptil ca. ×808 sent i spillet). Derfor ble tallene enorme. At kaia viste mindre enn toget, kom av den gamle formelen før v7.11.4 (kai = 1,6 × 1,08^kaiavtale): 4894,6 / 1507,5 = 3,25, som passer nøyaktig med togavtale 20 og kaiavtale 2 i den gamle formelen. Telefonen kjørte altså en versjon fra før v7.11.4. Med dagens formel er kai ≥ tog i alle tilstander.
- **Endring:** Tog- og kaifeltet viser nå prisen sammenlignet med lastebilen: `TRAIN ×1.30`, `QUAY ×1.43` (`RELP`/`xRel`/`sellTag` i `1_core.js`). Lastebil- og salgsfeltene viser bare «SALE». Lastebil 1 viser toget eller kaia når den kjører lassene dit. Menyknappene, «Delivering to the … now · ×1.43 the truck price» og infokortet («Price: truck ×1.43») bruker det samme tallet.
- **Ny test** `tests/selltest.js` (er med i `npm test`). Den sjekker seks tilstander, fra bare tog til era 10 med alle avtaler på maks: etikettene er små tall, kai ≥ tog ≥ lastebil, og pengene som faktisk betales ved toget, kaia og lastebil 1, er det etiketten sier (avvik under 0,006).

## 2026-12-09 – spill-chatten for Molten (v7.11.0–7.11.4, alt er på `main` og `live`; «Games live» ble kjørt etter v7.11.4)

- **v7.11.4 Skipsprisen bygger på togavtalen:** kai = tog × 1,1 × 1,04^kaiavtale. Før kunne toget betale mer enn skipet når togavtalen hadde mange nivåer, så varene gikk ikke til båten. Etikett («+4 % pris») og infotekst er oppdatert.
- **v7.11.2 Lastebilen kjører lassene til toget/skipet:** Når jernbanen eller kaia er bygd, selger bil1 til den beste av tog- og skipsprisen (`feedTo()`). Fulle lass vises som en egen lastebil ved utlastingen (`FEED`, `drawFeeder`), og buntene løftes over i vognene eller lasterommene og teller som last der.
- **v7.11.1 Salgsavtale +15 % per nivå** (var +25 %) og **blokkpremie 10 %** (var 35 %). Markedsprisen følger byggefasen (`MKT`/`mktK()`), så den forventede inntekten er omtrent som før. Infoteksten sier at avtalen gjelder alle kjøpere.
- **v7.11.0 Nattskift og Skiftleder** (salgskontoret, rad 2): inntekten mens spilleren er borte teller 2→4→6→8→12 timer og 30→40→50→60 %.
- **v7.11.0 Era-overføring** (`eraCarry`, era 7–10): et nytt hovedanlegg starter like langt oppgradert som det forrige, regnet i andel av maks. Det fjerner inntektsfallet ved bytte av era.
- **Tempo** (harness6 1080, bot): slutten (era 10, alle bygg) nås etter ca. 15,5 timer, og Nytt verk etter ca. 8,7 timer. Ørjan vil beholde tempoet slik det er.
- **Åpent:**
  - Det valgbare norske språket finnes fortsatt i spillet. Regelen sier at spillet skal være bare på engelsk, og Ørjan har ikke svart på om norsk skal fjernes.
  - Det er ikke bestemt hvilke ideer om slitasje, støv og rengjøring som skal lages.
