# Endringer gjort av Claude-chatter (nyeste øverst)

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
