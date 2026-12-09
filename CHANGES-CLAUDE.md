# Endringer gjort av Claude-chatter (nyeste øverst)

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
