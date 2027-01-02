# Endringer gjort av Claude-chatter (nyeste øverst)

## 2.1.2027 – «Chat with Studio.grane», og svaret kommer midt i spillet, studio-kit 1.4.20 (felles chat, bare main/beta – IKKE live)
- «Send feedback» heter nå «Chat with Studio.grane» og ligger øverst i Settings (Ørjans ønske).
- Et svar kommer som kort midt på skjermen også mens man spiller, og spillet står stille bak (`hooks.canShowReply`, `hooks.replyHold`/`pause`). Spillet spør hvert minutt det første døgnet etter en melding, ellers hvert tiende.

## 2.1.2027 – Send feedback er en chat, studio-kit 1.4.19 (felles chat, bare main/beta – IKKE live)
- Spillerens meldinger til høyre, våre svar til venstre, skrivefeltet nederst. Erstatter knappen «Replies from Studio.grane» fra 1.4.18. Boksen blir stående etter Send, og lukkes med ✕.
- De 30 siste meldingene ligger på telefonen. Et svar som kommer mens boksen er åpen, legger seg rett i chatten.

## 2.1.2027 – svarene kan leses igjen, studio-kit 1.4.18 (felles chat, bare main/beta – IKKE live)
- De 10 siste svarene ligger på telefonen. Kortet sier «You can read this again under Send feedback», og meldingsboksen har knappen «Replies from Studio.grane» når det finnes svar.
- Databasen for svar er lagt inn 2.1, og et ekte svar er sett på Ørjans telefon (Crusher beta).

## 2.1.2027 – svar til spillere, studio-kit 1.4.17 (felles chat, bare main/beta – IKKE live)
- «Send feedback» sender med en tilfeldig kode som også ligger på telefonen. Studio.grane kan svare på den, og spilleren ser svaret én gang i spillet («Reply from Studio.grane», OK / Write back). Ny modul `replies` i `studio.config.json`.
- `hooks.isPlaying()` er nesten alltid sann i Molten, så kortet har sin egen regel, `hooks.canShowReply` (`src/6_main.js`): ikke over kort, kart, meny eller video. Tekstene er på alle ni språk.
- Personvernsiden har fått et punkt om koden. Testet i nettleser med etterlignet server på 360×640: sendt, vist, lukket, ikke vist igjen.
- **Må ikke til `live` før databasedelen er lagt inn** (`studio-kit/supabase/migrations/2027-01-02-replies.sql`) og Ørjan har prøvd på beta.

## 30.12.2026 – web page: Google Play button (shared chat; live `a25559e` + main)
- `android.playLive` is now true in `studio.config.json`: the page on studio.grane.app links to Google Play instead of "Android: coming soon". Nothing changes in the game or the apps.

## 28.12.2026 – v7.19.1: What's new could be closed unseen (live + main, What's new shown once more)
- A player did not see What's new for 7.19.0 although his save said it was shown. It opens 2.5 s after the start, and a tap beside a card closed it: whoever was already tapping in the game closed it in the same moment (`tests/wntest.js`: open for 2 ms).
- What's new now closes only with OK and counts as seen only then. Other cards ignore a tap beside them for the first 0.8 s.
## 28.12.2026 – studio-kit 1.4.15: ads wait until they are closed (shared chat; live + main)
- The ad plugin answers when a full-screen ad OPENS and when a video's reward is EARNED, so sound and game went on behind the ad. The kit now waits until it is closed. A video closed too early says so (8 languages).
- Also 1.4.14: looking for updates no longer downloads the whole page when nothing is new.
- Tested with a faked ad plugin (iPhone and Android answers), `asktest`, `langtest`. Not on a real phone.

## 28.12.2026 – v7.19.0: eight languages (Beta), released (live + main) with What's new
- Portuguese (Brazil), German, Spanish, French, Italian, Polish, Russian, Turkish: 2,371 texts each, also Mars, the city ship, the voyage and the kit's own windows. How it works: `docs/LANGUAGES.md`; texts in `src/lang/`.
- Settings > Language. The phone's language is followed the first time, the choice stays on the phone (`molten.lng`). No Norwegian: those phones get English.
- English is unchanged: `LD` is null and every text is returned as before. Compared old and new build: canvas and page texts in all 15 eras, the whole menu in all 15 eras, Mars and the voyage. Only new text: "Language".
- Stats: `statsInfo.lang`, and the event `lang` {lang, phone, picked} at every start and change.
- Letters: Cyrillic part of Rubik added (3 × 7 KB). Polish and Turkish were already there.
- The page grows from 2.78 to 3.85 MB (1.07 to 1.42 MB packed). The kit fetches the whole page to look for updates: worth knowing.
- New texts: write them in English with `tx()` or in EN as before, then `node tools-lang.mjs --new <code>` and translate; `--check` finds what is missing. `tests/langtest.js` stops on missing texts.
- Not checked: native speakers, real phones, iPhone. English "Tap the desk (or TAKE OVER)" names a button that is called "Drive"; left as it was.

## 24.12.2026 – v7.18.3: the furnace could stop for good after a restart (shared chat)
- A player (6 h played, "Machines are paused") had no income: furnace at 183/184 t. The load cut a full bath to capacity - 1 t while the scrap count stayed full, and the self-heal only took more than 1 t. Closing the app with a full bath did it, in eras 1, 3-6 and 10-14.
- Load keeps the full bath; `updFurnace` heals saves that are already stuck (checked with a copy of that save: runs again).
- New test `tests/fullbath.js`: all 15 eras, full bath and old save (20 failures on 7.18.2, 0 now). Not checked on a real phone.

## 24.12.2026 – v7.18.2: full-screen ads on good moments are back (shared chat, Ørjan: "do what you think is best")
- They were blocked by the same rule as the offer and the rating box (once in the stats, 12.12). Now one may come after a build: never before 20 min of play, at least 4 min apart, never for 2x buyers, never over a card, the menu or a video, and never right after the 2x offer or the rating box.
- To switch it off again: remove `G.adAsk=true;` in `adMoment` (src/6b_money.js).
- `tests/asktest.js` covers all of this. Not checked on a real phone.

## 24.12.2026 – v7.18.1: the rating box and the 2x offer come again (shared chat)
- Since 7.14.1 (14.12) the kit saw the game as "playing" nearly all the time, so `Studio.goodMoment` never showed the 2x offer (0 in the stats) and hardly ever the rating box (3 of 84 app players). `adMoment` now opens the door for just these questions (`G.calm`), and waits until the new-furnace card is gone.
- Full-screen ads are unchanged: they are still blocked by the same rule and are not switched back on here.
- New test `tests/asktest.js` (fails on 7.18.0, passes now). Not checked on a real phone.

## 23.12.2026 – new store pictures, preview film and texts, app 1.0.11 (shared chat)
- App Store + Google Play: 8 new pictures, feature graphic, tablet pictures, preview film and texts (15 eras, Mars, city ship). Only pictures and version: the game code is v7.18.0.
- How they were filmed: scripts in `thurbohnek/Stable`, branch `promo-tools`, folder `m3/`.
- `studio-play.yml` has a new action `images` (phone pictures + feature graphic from `store/play`).
- Tests run: savetest14, i18ntest, marstest. Not checked on a real phone.

## 23.12.2026 – v7.18.0 released (live + main), no What's new
- The graphics hunt, the growing Mars city, the city ship and the voyage (entries below) go out here. Saves from 7.17.1 opened in this build at eras 0, 3, 7, 12, early Mars and finished Mars: nothing lost, the shipyard opens for finished Mars.
- Not checked: real phones, iPhone / Safari.

## 23.12.2026 – graphics error hunt in the whole game (branch `voyage`, NOT pushed)
- Ørjan's film: the converter tipped, its dirt stood still. Dirt, rivets and light now belong to the turning shell (5p_iron.js). This error is in v7.17.0 and 7.17.1.
- About 80 more errors fixed in eras 0–14, people, floor, vehicles, cranes, Mars, ship and planets: streams that missed, loads that popped, parts in the air, wrong order, cut pictures.
- One ladle drawing (`eaLadle`, 5p_arc.js) in all eras up to 7. `stream()` draws nothing at width 0. The player shows faintly through tall Mars buildings (`mrBehind`).
- Left: sweeper drives through furnaces, carts wait inside each other, settlers off the crossings still overlap cars. Not looked at: reduced motion, real phones.

## 23.12.2026 – the city ship and the voyage (branch `voyage`, NOT pushed)
- Mars city grows over the map with the people (new quarters, skyline, harbour, elevated track); cars, buses and trucks in the right size. `5n_mars_build/world/life.js`.
- After stage 7 and 10 million people: shipyard on Mars, a city ship in 12 sections, launch, six planets (dig, melt, form, load), finale at the new home, then endless made-up planets. Core `5r_ark.js`, ship and films `5r_ark_ship.js`, planets `5r_ark_planet.js`. State `S.mars.ark`.
- Pacing by `tests/voyagebot.js` (20 min sessions, 8 h pauses): launch day 2.4, finale day 10.8. Tests: voyagetest, planetwalk; pictures: voyageshot, arkshot, planetshot.
- Not checked: real phones, slow phones in the ship view and films.

## 23.12.2026 – v7.17.1 released (live + main): battery and the wash
- The two entries below go out here. Tried by Ørjan in the preview. Not checked: iPhone / Safari, real battery use.

## 23.12.2026 – the wash sees spills (branch `battery`, NOT pushed; the bug is in v7.17.0 and older)
- "The works is clean" came while slag, spatter and scrap bits lay all over: `dirtiest` only looked at dust. `dbZone` (5l) adds the worst visible heap of a hall. More halls can count as dirty, so a wash can cost more than before.
- `grimeReset` also clears the spills. Test: `tests/cleantest.js`.

## 23.12.2026 – battery (branch `battery`, NOT pushed)
Players complain about battery use. Whole browser's processor time per picture (software renderer, 390x800@2x), v7.17.0 -> now: era 0 42 -> 15 ms, era 5 37 -> 17, era 9 21 -> 12, era 14 23 -> 12. Not measured: real battery use, real graphics chips.
- Drawing: ground, dirt, debris and still shadows are one picture while the camera is still (`GB`, 5_draw.js); smoke in a small canvas (`SM`); the dirt cache no longer bakes for ever (a bug, also in older versions). Off switches for comparing: `__ground.off=1`, `__smoke.off=1`. `gbFloor` copies the cell rule of `flDraw`: change both together.
- Loop: 30 fps after 6 s without a touch (was 15), and under cards, menu, map and ads. 90 Hz screens: 45 when the camera has been still for 2.5 s. Walking, swiping and paying a pad keep full speed.
- Settings: "Battery saver" (off by default, `molten.saver` on the device): 30 fps, lower resolution, fewer effects.
- Sound: `auSync` (2_gfx.js) stops the audio context when the sound is off or nothing is heard; silent voices are unplugged.
- Hidden app: no autosaves. The time away counts from when the app was put away.
- Tests/tools: batterytest, groundtest, batprof, drawcost, drawdiff.
- WANTED in studio-kit (not touched here): runtime/50-live-update.js:67 downloads the whole page (2.4 MB) every 10 min, also when hidden, and again on every return (line 66): skip when document.hidden, once an hour, or ask for a small version file first. runtime/25-stats.js: the 60 s beat sends at once; every 5 min and on hide is enough. 25-stats.js:88 and 15-login-backup.js:33 should return early when hidden.

## 23.12.2026 – v7.17.0 released (live + main)
- Everything below marked NOT pushed (Mars, the new look, bug fixes, speed, the three phone fixes) goes out here. Branches `look`, `mars`, `depth`, `r2-*` are all in it.
- Saves made by the previous live version (7.16.7) at eras 0, 2, 5, 8 and 14 were opened in this build: buildings, levels and money kept, What's new shown.
- Not checked: iPhone / Safari, older Android phones.

## 23.12.2026 – three things from Ørjan's phone (branch `look`, NOT pushed)
- Ladle in the caster's turret / ladle furnace in eras 0–2 hung below the fork: `irArm` in 5p_iron.js hands it to 5p_arc's ladle, which follows the turret's lift.
- The game went down to 30 fps after 15 s without a touch, also while a pad was filling: `G.payAt` (3_sim updPads, 5n_mars mrPads) keeps 60 while paying. Measured 30.3 -> 60.3 pictures/s. Test: `tests/payfps.js`.
- Site order card: shows for 7 s, then becomes a pill (number, % delivered, time left). Tap opens/closes; a player who has closed one gets only the pill for new orders (`molten.ordmin` on the device).
- The electrolysis hall in era 7 (before the holding furnace) has the new drawing.

## 23.12.2026 – ytelse (gren r2-perf, ikke ute)
- Gulvet males i små ruter over flere bilder (før: hele verket på én gang, opptil over ett sekund ved ny era). Skyggene ligger i små fliser.
- Bildene av verket frigis på Mars og omvendt; mellomlagrene har et tak i MB.
- Ny fil `src/5q_quality.js`: senker oppløsning eller effekter bare på telefoner som ikke holder følge, og går forsiktig opp igjen (lagres på enheten, `molten.q`).
- Måler for utvikler: `#fps` i adressen (bare file:, localhost eller Studio.dev(true)).

## 23.12.2026 – the look of the Moon in the whole works (branch `look`, contains `mars`, NOT pushed)
- Every draw… / fut… / crn… / neDraw… function can be taken over by `LK.<name>`; `LOOK=0` (`__smelt.setLook(0)`) gives the old drawings. Kit and style guide: `src/5p_look.js`. New drawings: `5p_floor`, `5p_people`, `5p_iron` (eras 0–2), `5p_arc` (3–7), `5p_late` (8–14). Shadows: `5o_depth.js`. Visual only: no positions, saves or economy changed.
- Tall parts stand between the people (`lkTall`) and turn half see-through when the player is behind them.
- Round 2 (23.12): also `5p_mills`, `5p_move` (vehicles, trains, ship, cranes, drones), `5p_rest` (mothballed plants, hydrogen plant, piles, space).
- Bug hunt 23.12: Mars backpack emptied by every building, reset on Mars, Earth pads paying while on Mars, ship timer, contracts on Mars, zoom, What's new and the 2× tip repeating after New Mill (the last one is also in live). Test: `tests/marsbugs.js`. Pictures: `node tests/lookshot.js outdir 0,3,5,8`.

## 22.12 – branch `depth` (proof, not pushed): light and cast shadows for the works
- New `src/5o_depth.js`: one light from the left; static shadows as one path in a view-sized canvas (redrawn only when the camera leaves it or something is built), moving shadows per frame, lit/shaded edges on boxes, window light in the dark halls. Small hooks in 2_gfx, 5_draw, 5e, 5f, 5m_vehicles, 6_main (test hook `depth(0|1)`).
- Tuned for eras 0 and 9. Other eras get the same tables but are not reviewed. No logic, positions, hit areas or saves changed.




## 22.12.2026 – Mars, the chapter after the last build (branch `mars`, NOT pushed)
- Replaces the walkable Moon prototype. Files: `src/5n_mars.js` (core), `5n_mars_world.js`, `5n_mars_build.js`, `5n_mars_life.js`; all hooks are listed at the top of the core file. Pacing bot: `tests/marsbot.js [hours] [hours away] [session length]`.
- Pacing: about 20 min to the laboratory, blue sky after roughly three days of normal play; endless after that. Tests: `tests/marstest.js`, `tests/marswalk.js` (every walk between stations), `tests/marsbot.js`.
- After the first trip a planet button switches between Earth and Mars from anywhere.
- Known: Stats, Production and How to play in the menu still only cover the works on Earth.
- State in `S.mars`, kept through New Mill. Runs while the player is on Earth and while the app is closed.

## 22.12.2026 – the walkable Moon, prototype (branch `moon`, NOT pushed, waiting for Ørjan to try it)
- New file `src/5n_moon.js`: MOON ring at the spaceport (needs `lpad`) → shuttle → own map, own player. Steps: habitat, solar field, smelter (carried crates), then moon dust → iron and 7 upgrades paid in Moon iron. Surplus iron can be sold on Earth.
- Saved in `S.mn`. Rovers keep working while the player is on Earth, not while the app is closed. The works on Earth keeps running while the player is on the Moon; its toasts and sounds are muted there (`G.mnMute`).
- Camera as on Earth: stays where it was swiped, also when tapping to walk; edge bubble (astronaut) brings it back.
- Selling from the store on the SHIP ring speeds up (any amount in a few seconds).
- Hold on anything on the Moon = explanation bubble (`mnHit`/`mnInfo`, called from 5b_info). Cards about the works (production route, 2× tip) wait until the player is back on Earth.
- Bot following the goal arrow: 27 min to max everything.
- Price of Moon iron (`mnPrice`): 0.25 s of the works' income each (S.rate, like the contracts), at least the space-steel price. Paid with earnAway, so it never feeds S.rate / the away money.

## 22.12 – v7.16.7: late furnaces told apart, bigger signs
- 5e_fut_plant.js: holding furnace (eras 8–9) = closed domed vessel with an inspection window and two channel inductors; induction furnace (era 10 →) = open crucible in a bare frame with the copper coil in the open, bus bars and a stirred bath. FACC: one accent colour per era. Floor round the furnace: ring with ticks, lit cable ducts, power cabinet, stencil (HF-1, IF-3 …). Centre, spout, feeder and hit areas unchanged.
- Signs: desks 7.5 → 10, switches 8 → 9.5, furnace gauge 9 → 10.5 on a taller bar, coke/blast labels 8.5 → 10.

## 2026-12-21 – tests repaired, kit 1.4.13, app 1.0.10 (shared chat)
- The GitHub tests failed since 19.12: the "New choice" card (v7.16.0) pauses the game until it is answered, so the simulated player stood still. `tests/harness6.js` now counts every choice as seen. No bug in the game.
- `tests/flingtest.js`: the two-swipes check runs with its own clock (it depended on how fast the test machine was, also before 7.16).
- studio-kit 1.4.13: `Studio.haptic(...)` (works from app 1.0.10), and the release script puts the purchase in the same submission as the version.
- `molten_income2x` was never approved by Apple (READY_TO_SUBMIT). Goes with 1.0.10. No change in the game itself.
## 21.12 – v7.16.6: review of the game: four fixes
- Save: a second copy (molten.save6b, stays on the phone) of the last save that loaded well, refreshed every 10 min. A damaged save used to start a new game and be written over; now the copy is used. Not used when there is no save (reset, new phone).
- Goal text from 1975: no longer sends the player to the scrap pile / ingots he cannot pick up; says "The furnace is waiting for scrap from the crane" when it starves.
- Toasts were squeezed to half the screen (left:50% shrink-to-fit): width:max-content, max 86 %. "Tap to walk" is not drawn under a toast or card.
- Tests: the route-choice card (19.12) had broken contracttest, automationtest, endingtest, era14test, future3test and infotest without anybody noticing (off in tests now, ROUTECARD=1 turns it on); startcard14 opens the Settings tab. Still stale: zoomtest6 (the map opens in the simple view now, without the zoom buttons it clicks). padlabel did not finish in 280 s here. pacingtest needs a faster machine (fails on live too).

## 20.12 – v7.16.5: late builds dearer
- LATEK in 1_core.js: from h2 each build costs ×1.5 → ×5.5 in design dollars (smir $1.5B → $4.8B shown); the start up to the quay is untouched. Time to save up for each grows by the same factor (DEF follows). Why: Andreas earned 72 % of his money in two breaks and bought the last five builds in two minutes. The away-earnings cap tried first was dropped (Ørjan: keep away earnings, late game has little active play).
- Pacing bot fixed (it stood still behind the route-choice card after 5 heats; it now closes cards like a player). STREAM=1 prints each phase as it is reached. Measured (`STREAM=1 SEED=7 PACE=1 LONGMIN=99999 node harness6.js 2600 bot`, active play only): up to the quay unchanged (8.3 h); end 20.5 h → 34.0 h; wait per build from h2 rises from 1–1½ h to ~3 h for the last ones. contracttest fails the same way before and after.

## 20.12 – v7.16.4: pig iron left after the ironworks closed is sold
- From 1975 (AUTO) nobody carries, so pig iron on the ironworks pile could never be sold (a player had 223 pigs lying there). pigSweep() sells any such pile at once at the dock price (also old saves). Cause: closeRJ put the ironworks helpers' pigs on the pile AFTER selling it; now before.

## 19.12 – v7.16.3: goal arrow, double-it offer after 10 min, sound mixes with other apps
- Goal arrow see-through (60 %); on a pad the pad's name plate moves up (goalLift) so the arrow sits between plate and pad with its tip on the pad.
- Sound mixes with other apps' music (a player's Spotify stopped when the game opened): navigator.audioSession.type='ambient' before the AudioContext (WebKit/iOS 16.4+). Not checked on a phone. Android: if WebView takes audio focus, that needs a native fix (shared chat / kit).
- Offer to double the away money only after at least 10 min away (OFF_MIN); the away money itself still comes after 60 s.

## 19.12 – v7.16.2: machines keep their dirt when they move
- Tilting converter: the dirt used to be skipped whenever it tipped; now the upright overlay is turned/stretched to the axis and clipped to the tipped outline (5k converter wrapper).
- Arc-furnace roof swung out for charging: the roof's dirt goes with the roof, the shell ring keeps its own (was skipped).
- Any box turned past ~11° (tipping scrap boxes etc.) no longer switches to a new, unbaked record: orientation is no longer in the record key.
- Lifted hot-metal ladle and carried steel ladle (their size changes) keep one record (p.sz) instead of never being baked while lifted.

## 19.12 – v7.16.1: buy-pad guide in the menu (Pads tab)
- Menu tab "Pads" (between Stats and Settings, Ørjan) shows a page with every look a pad can have, drawn small with the real colours: can't afford, can buy (pulsing ring), partly paid (green fill), bottleneck (red + !), NEXT, hire, build, new mill, restart/LOCKED, demolish, maxed, +n when zoomed out, and what moves (src/4k_padkey.js).

## 2026-12-19 – v7.16.0 live: `menu2x` merged (shared chat)
- Merged `menu2x` into `main` (stacking 2× boost, menu in tabs, production route cards, boss names, zoom 2.6, torpedo streams). package.json 7.16.0.
- What's new (`WN_ID` 7.16.0, shown to Ørjan first): "Stack 2× income videos – up to 2 hours." / "New menu: choose your production route." / "Bug fixes."
- tests/soundtest.js: opens the Settings tab before clicking `#mAmb` (the sound toggle moved into the tabbed menu).
- Tests: i18ntest, era10test, inputtest14, savetest14, torptest, mothballtest, mapviews, carryinfo, enroute, pinchzoom, soundtest and harness6 60 pass.

## 19.12 – POINTER: next release waits on branch `menu2x`
- Built on v7.15.3 (fa68400), tested (i18ntest, era10test, inputtest14, harness6, torptest, mothballtest, mapviews, carryinfo, enroute, pinchzoom). Contents: entries below dated 19.12 (stacking 2× boost with HUD button and tips, menu in tabs, production route cards, boss names, zoom 2.6, torpedo streams/sparks). To release: merge into main, bump package.json to 7.16.0, set WN_ID '7.16.0' in src/6_main.js with a short What's new (suggestion: 'Stack 2× income videos – up to 2 hours.', 'New menu: choose your production route.', 'Bug fixes.'), sh build.sh, push main + live, run Games live.

## 2026-12-19 – v7.15.3 live: `convfx` merged (shared chat)
- Merged `convfx` into `main` (effects review eras 0–14, zoomed-out pads, smoke and converter without rings, tap streams, double-it offer after updates). Removed the stray symlink `studio-kit/node_modules` that the branch had committed.
- package.json 7.15.3. What's new (`WN_ID` 7.15.3): "Bug fixes." / "Better effects: furnaces, sparks and smoke now follow what the plant is doing." / "Smoother smoke and converter."
- Tests: i18ntest, era10test, era7test, consteeltest, soundtest, carryinfo, inputtest14, savetest14 and harness6 60 pass.
## 19.12 – torpedo cars: tap stream and sparks at the car's mouth (sparks were under it), pour stream from the tilted mouth into the middle of the ladle (drawn after the station, used to stop at its rim), tapping in runs (tapGo hysteresis) instead of one-frame flashes

## 19.12 – max zoom in 1.9 → 2.6 (Ørjan: a little closer)

## 19.12 – bosses: tapping boss 1 shows "Boss Breen", boss 2 "Boss Tustervatn", the other two "Boss" (Ørjan)

## 19.12 – stacking 2× boost, menu in tabs, production route choices (not pushed)
- 2× income video stacks: +10 min per video, up to 2 h. The time is clock time (Ørjan: keeps running when the game is closed; localStorage molten.bx = end time). S.rate leaves the ad boost out (adMul in earn); away money is never doubled by it (it has its own video on return), but the clock keeps running while away. The time stands still while any ad plays (adRun + kit adStart/adEnd).
- 2× button bottom right (▶ 2× / time left), tap opens the 2× income tab. Tips: a card the first time (after 4 min of play), then a toast + pulse once per session; toast when it runs out.
- Menu in tabs: Production · 2× income · Stats · Settings (src/4r_route.js, 0_head.html).
- Production tab: one card per route choice (hot metal, casting, mill program, DRI share, pellets, onward/sale transports) with what the chosen option does. A newly possible choice gets a card ("Show me"), red dot on the menu, NEW on its card and a pulsing ring + NEW on its switch in the works. Not before 5 heats, not within 15 s of a new era, and after the double-it offer.

## 19.12 – POINTER: next release waits on branch `convfx`
- Everything since v7.15.2 (effects review, zoomed-out pads, converter/smoke without rings, tap streams, double-it offer after updates) is on branch `convfx`, tested (i18ntest, era10test, inputtest14, harness6). To release: merge into main, bump package.json to 7.15.3, set WN_ID '7.15.3' in src/6_main.js with a short What's new (suggestion: 'Bug fixes and better effects.'), sh build.sh, push main + live, run Games live.

## 19.12 – double-it offer survives an update (convfx)
- The offer to double the away earnings is tried every second for 2 min (was 30 s) after start, return and quiet update, and again when any card closes. Before, with What's new open and ads slow to get ready, the offer gave up and never came (checked: live 8edf147 shows no offer in that case, this build does).

## 2026-12-19 – Tap streams start where the steel comes out (branch `convfx`)
- Ørjan: "the taphole seemed strange – the stream doesn't come out of it. Check the other furnaces too."
- **LD (eras 2 and 7):** the stream started at the mouth. It now starts at the taphole on the cone; `SK2.convTap()` is shared by the drawn dot and the stream. Bessemer still pours over the mouth, as it really did.
- **Arc furnace:** the stream started at a fixed F.x+86 even while the furnace tilts to tap (it is drawn with rotate(tilt·.25)). It now starts at the EBT nose (R·1.02), or at the tip of the long spout in 1975 (R·1.46), turned with the tilt.
- Checked unchanged: the SM spout (F.x+100), the blast-furnace taphole → runner → spout, the ESF taphole box, the hot-metal ladle and teeming. Checked with frozen tapping poses in eras 0–5.

## 2026-12-19 – Smoke without rings (branch `convfx`)
- Ørjan (marked on a screenshot of the LD blow): round "smoke rings" next to the flame that rise in step. These were the plume puffs: identical round glow sprites at even phases, rising at the same speed.
- `plume()` (5_draw) now draws from `smokeSpr`: four lumpy cloud shapes per colour with a gaussian falloff. Each puff has its own size, speed, sway, rotation and phase, and there are twice as many at lower alpha, so the column reads as one billowing plume. This applies to every plume in every era (Bessemer brown, open hearth black, LD fume, stacks).

## 2026-12-19 – Converter shell without rings (branch `convfx`)
- Ørjan (video, LD tilting to tap): "the smoke rings move in time with the flame". These were the 30 separately shaded slices of the converter body; their edges showed as rings that slid over the vessel while it tilted.
- `SK2.converter` (2_gfx): the shell is now one outline of 60 slices, shaded once across the vessel's axis with light from the upper left, plus the trunnion ring as one band. The dark dot near the mouth is the taphole on the cone; it faces up while charging and the steel runs out of it when tapping, as on a real BOF. Unchanged.

## 2026-12-19 – Eras 4–7: effects only while the process does it (branch `fxb`)
- Ørjan asked to go through the rest of the game for effects like the converter's (sparks/fume while it waited). Eras 4–7 checked in code and screenshots.
- **Arc furnace (5_draw `arcVis()`):** the arc light, the burner/lance flames, the arc sparks, the 4th-hole duct fume and the arc crackle/hum (2s_sound) now follow the power, not the sim's .25 "warm bath" value. Off while the roof is swung for a bucket, while the furnace stands (slag pot full) and after 1.5 s waiting for scrap. Before, flames and sparks fired into the open furnace during a bucket charge, and the arc glowed on the swung-away roof. The big furnace plume drops to .35 while the power is off.
- **Converter sound (era 7 LD, also era 2):** no blow roar while it waits for hot metal (it used F.arc, which is 1 with scrap in it); follows `convBlow()` like the sparks.
- **Electric smelting furnace (era 7):** the closed roof is steel panels with a dull heat tint, not a uniform orange slab; the electrode-port arcs only show while it melts (not at the idle heat .3).
- **Endless line:** during a roll change (loop takes the strand) the quench steam, the stand drive marks and the laser gauge stop.
- **Consteel gas cleaning:** the stack plume follows the off-gas load (`CSB.gasK`).
- Sim/economy untouched. Before/after: /home/claude/fut_shots/fx/b/ (e4_charge, e4_starve, e5_stop, e5_starve, e7_esf, e5_endless_rollchange; *_before / *_after).
- Tests: i18n, harness6 60, era10, inputtest14, soundtest, era7test, consteeltest pass.











## 2026-12-19 – Zoomed out: the pads look like pads (branch `convfx`)
- Ørjan: "Can't the buy pads show when you zoom out? Why are they swapped for other yellow icons?"
- `drawPadDots` (5_draw, below PLAY_ZMIN): every pad you can pay for now is drawn like the real pad (dark tile, dashed yellow frame, up-arrow or build icon, price) at a fixed size on screen (about 30 px), instead of a "$" coin. Pads that would cover each other merge into one tile with "+n" and the lowest price. The name plates still come only when zoomed in.
## 2026-12-19 – Effects review, eras 0–3: effects only while the process really runs (branch `fxa`)
- Ørjan: "go through the rest of the game and look for other things like this". Graphics and sound only; no economy or sim change.
- `emSparks` (5_draw): the converter check did `return` from the whole function, so while the LD/Bessemer stood waiting the tap stream, teeming, blast-furnace taphole, cutter and ladle-furnace sparks vanished too. Now only the converter shower is skipped.
- `convBlow` no longer counts 'refine' (turned down for a sample: flame and lance already stopped, but sparks and the brown fume went on).
- New `arcVis()` (5_draw): the arc furnace's arcs (sprite glow, electrode sparks, oxygen-lance flames, duct smoke, blue arc glow, spark shower, flicker, plume, crackle/hum in 2s_sound) only while melting with the roof on and the pot not full, or refining. The sim's standby F.arc = .25 (waiting for scrap, bucket charging with the roof swung off, slag pot full) showed and sounded as power on. Conveyor-fed furnaces (Consteel, era 5+) unchanged.
- Converter sound: no blow roar/hiss while it stands waiting; steam-age clanks only near a working furnace.
- Open hearth: no more blue-white arc sparks in the bath (3_sim `spark` call, visual only: now skipped for `sm`).
- `SK.fan` / `SK.belt` (2_gfx): speed 0 fell back to the default (`sp||6`, `speed||16`), so "stopped" fans spun and belts ran. Fixed (cold-blast fan, by-pass fans, 5g belts). Lime/coke belts now stand while nothing is used; the coke belt stands with the blast furnace stopped or closed.
- Mothballed open hearth (`smFurnace` `cold`): no glowing checkers, door glow, bath colour or stack smoke.
- Ore-train shunter: no exhaust and beacon off with the ironworks closed.
- Caster cooling-bed walking beams and the reheating furnace's walking beams only move with billets on them.
- Shots: `/home/claude/fut_shots/fx/a/` (before/after). Tests: i18n, harness6 60, era10, inputtest14, soundtest pass.
## 2026-12-19 – Effects follow what the plant does (eras 8–14 and the whole works) (branch `fxc`)
- Ørjan, after the converter fix: "go through the rest of the game and look for other things like this". Graphics, sound and texts only; the sim is unchanged (seeded harness run identical to before).
- Root cause in several plants: the heat value settles at .3 when a plant stands, and the drawing tested `>.3`, so it stayed "hot" for ever.
- MOE (2040): O₂ bubbles, the spinning rectifier rings, the blinking lamps and the anode changes only while the cells electrolyse. Standing warm, the cells keep their glow and the gantry parks.
- Plasma reactor (2045): the violet plasma, the torch tips and the dome light only while it reduces. Standing warm it shows a dull ember.
- Electrowinning (2050+): the stirrer, gas bubbles and rectifier lamps only while plates grow. The harvest gantry lifts plates only while it harvests.
- Moon base / asteroid refinery: the reactors and the induction module are hot (and glow) only while they melt. The excavators drive only while they dig and otherwise stand still where they are. The separator ring turns only while it separates. The habitat windows no longer blink twice a second.
- Strip line: the plate robot rests while the line stands. Maglev terminal: the loading arm swings only at the bay whose pod is being filled.
- Laid-down plants: a steady standby light, no pulsing ring or strip.
- All eras: the caster's walking-beam cooling bed steps only with billets on it or strands running (old and future look). The reheating furnace's walking beam moves only with stock in it. The Stelmor fans turn only while rod is being laid.
- Sound: the Stelmor fan hiss only while rod runs. The strip caster's rumble and the laminar-cooling hiss only while the line casts. The asteroid lasers' whine only while they cut. No induction/holding-furnace hum while the furnace stands (full slag pot).
- Goal line: the holding furnace (2040/45) said "The furnace is melting … 1530 °C" while the status line said 0 % and 0 t/min. It now says "The holding furnace is waiting for steel from the plant" or "… is filling … n %". The induction furnace without plates says "The induction furnace is waiting for iron plates". There are 3 new i18n keys.
- Toasts: the same message is not queued again while it waits or is on screen.
- Checked, no change needed:
  - The goal arrow never pointed at an unreachable spot (3857 samples, eras 0–14, three upgrade levels).
  - The "darker eras 9 and 12" is the one-time 2040 reveal sweep (S.futRev). It dims the screen ahead of its scan line and plays the first time a save shows the future look, so test saves that jump straight to era 9/12 catch it. It is not a night mode; same-spot screenshots of eras 8–14 have the same brightness.
- Before/after: /home/claude/fut_shots/fx/c (cmp_*.png idle plants; motion_*.png = two frames 0.45 s apart, red = what moved).
- Tests: i18ntest, harness6 60, era14test, inputtest14, soundtest and mapviews pass.

## 2026-12-19 – Converter quiet while waiting; softer heat haze (branch `convfx`)
- Ørjan (screen recording, LD waiting for hot metal): "strange smoke stripes, and that spark on top – was it like that?" No: the effects ran in `F.state==='melt'` even with an empty converter (status "waiting").
- `convBlow()` (5_draw) is true only while the converter really blows: a charge in it, not charging, not starved. Sparks (`emSparks`) and the big fume (`furnAct` → .12 when waiting) follow it. A real converter waiting for hot metal stands quiet.
- `shimmer` (5c): seven faint, short wisps that fade as they rise, instead of four solid wavy stripes, and only weak (.35) when the furnace is waiting.
- Tests: harness6 60, i18n, era10 and inputtest14 pass.

## 2026-12-18 – v7.15.2: floor dust shows at once when swiping (branch `dustfast`)
- Ørjan (screen recording): when swiping, the floor dust loaded in too slowly; whole chunks stayed clean, then popped in.
- 5j: a chunk with nothing to show is first baked coarse (lod .25), then sharp. The budget is 3 ms while anything on screen is bare (6 ms over 30 %), 1.5 ms while only sharpening and 1 ms otherwise.
- Idle time pre-bakes coarse chunks over the whole works, nearest first (`dfPre`); about 14 KB each, ~4 MB for the whole works. Eviction drops the coarse layer last.
- Measured headless (390×844 dpr 3, zoom fully out, era 2, 4 h of dust), jumping to a new spot with no warm-up: the old code still had chunks bare after 240 frames, the new one fills the screen in 14 frames; after warm-up 0 frames.
- Steady draw time is unchanged (e0/e4/e9: 1.9/2.4/1.7 against 2.0/2.4/1.7 ms).
- Tests: harness6 60, i18n, era10, inputtest14 and savetest14 pass.
- What's new (Ørjan): one card "Bug fixes." (`WN_ID` 7.15.2).

## 2026-12-18 – v7.15.1 live: cranes, carry info, goal arrow, double-it offer
- Pushed to `main` and `live` on Ørjan's "Push". This release adds:
  - the realistic cranes (5m_cranes.js, optimised; draw time is the same as 7.15.0 within noise)
  - hold on the worker to see what he carries
  - the goal arrow on the pad's top edge
  - the double-it offer surviving a quiet update
- No new What's new card (`WN_ID` stays 7.15.0).
- Tests: harness6 60, mapviews, soundtest, pinchzoom, era14, padlabel, carryinfo, enroute, offline, savetest14, i18n and inputtest14 pass.

## 2026-12-18 – Goal arrow lower on pads; the double-it offer survives updates (branch `cranes`)
- **Goal arrow:** on a pad, the tip now sits on the pad's top edge, with a smaller bounce. It used to hang 86 units up, so in a row it seemed to point at the pad above.
- **Double-it offer:** coming back from the background with a game update ready, the kit swaps the page at once (freshUntil), so the "watch a video to double" offer vanished after the money was paid.
  - The pending amount is now kept in the save (`S.offPend`, 15 min). `offerOffline()` picks it up after the reload, and it is cleared when the card shows.
  - `hooks.canReload` is also false while a card is open.
  - Not testable headless, because there are no ads there; check on a phone.

## 2026-12-18 – Hold on the worker: what he carries (branch `carryinfo`)
- Ørjan: when you carry something, you must be able to find out what it is: hold on it or on the man, and everything he has on his head comes up with an explanation.
- `hitInfo`: a long press on the worker's upper body or his stack (when he carries something) gives type `carry`. The info card shows "You carry n of cap", one paragraph per kind ("2 × Scrap: …" with the `IX.kind` text) and the total tonnes. `#info p` now keeps line breaks (pre-line).
- New test `tests/carryinfo.js`; infotest, i18n and inputtest14 pass.

## 2026-12-18 – v7.15.0 released without the new cranes
- Ørjan: "Push everything except the crane job – we push that later." The crane merge (951c01a) is reverted on `release-715` (b7e7d40), so the cranes are drawn as before. The new cranes (`up-crn`, `src/5m_cranes.js`) cost about 20 ms per frame in rasterising and are being optimised; they go in a later update.
- v7.15.0 contains:
  - map views
  - livelier people, incl. seated operators, cab drivers and the future eras
  - new vehicles
  - machine sounds and footsteps, with a menu switch
  - sound stops during phone calls
  - picking up and buying only where you were sent; CLEAN needs a stop
  - pinch zoom at the fingers
  - the menu fits on iPhone
  - harness ph8 fix
  - What's new card: "New map views…", "Livelier workers and vehicles, and the works now sounds alive.", "Many small fixes."

## 2026-12-18 – Pinch zoom at the fingers; the menu fits on iPhone (part of v7.15.0)
- **Pinch and wheel zoom:** they changed only the zoom, so from fully zoomed out the picture zoomed towards the middle or the worker, not where the fingers were. Now the world point under the pinch midpoint (or the mouse) stays under it, and two fingers moving together pan. The camera then stays free (`G.free`), as after a swipe. New test `tests/pinchzoom.js`, using CDP touch: the drift is 6 world units now, against 291 before.
- **Menu on iPhone (Ørjan):** the last rows could not be seen and bounced back up. `#menu` had `max-height: 100% - 90px` with its top under the safe area + 62 px, so the bottom ended below the screen on phones with a notch and home bar. The height now subtracts both safe areas.

## 2026-12-18 – Only act where you were sent; CLEAN needs a stop (part of v7.15.0)
- Ørjan: "Cleaning is bought automatically when you walk across it – it must be like the other things, you stand on it to buy. And when you have tapped a place for the man to walk to, he must not pick things up on the way, only where you tapped."
- `goAway(x,y,r)` (3_sim.js) is true while the worker walks to a tapped spot (`G.go`, not the crane) that is somewhere else. While it is true, `act()` neither picks up from sources nor delivers to rings, and `updPads()` does not pay into pads. When he arrives (`G.go` cleared), everything works as before.
- CLEAN (`cleanTick`): pays only after about 0.5 s standing still on the ring (speed ≤ 70, as for pads) and not while walking elsewhere; one wash per visit.
- New test `tests/enroute.js` passes. harness6 60 (the bot walks by taps) PASS.

## 2026-12-18 – Sound stops during a phone call (part of v7.15.0)
- Ørjan: the game's sound went on during a phone call. Only `visibilitychange`/`pagehide` used to suspend the AudioContext. A call does not always hide the page: on Android the call screen only pauses the app (Capacitor sends `pause`/`resume` on document), and on iPhone the audio session goes `interrupted`.
- 6_main.js now also listens to `pause`/`resume`, `freeze`, window `blur`/`focus`, `pageshow` and the context's `statechange`. Any of them sets the master gain to 0 and suspends at once (`AU.hold`). The sound comes back only when nothing holds it.
- `initAudio` does not wake the sound while `AU.hold` is set. A tap in the visible game clears it (`AU.wake`), because some WebViews never send focus/resume back.
- Checked by dispatching pause/resume/blur/focus in headless: suspended / running as expected.
## 2026-12-18 – Crane perf fix (branch `up-crn`, on top of `mapviews`, not pushed)
- The new cranes (5m_cranes.js) cost +20–25 ms a frame measured round all of draw() (headless, 874×402 dpr 2, UZ 0.8): `drawImage` of the tall baked bridge canvases made Chrome flush the whole frame inside draw() every frame (CPU profile: 80 % in that drawImage).
- Fix: the bridge is baked as short pieces (top end, bottom end with the cab, up to 3 girder pieces of one 120-px pattern period that repeat along the span, wear per piece, patterns made periodic) and every piece and the trolley are drawn as **pattern fills** (`createPattern` + `setTransform`), not drawImage; falls back to drawImage where DOMMatrix / pattern transforms are missing. Cache resolution = screen resolution (rounded to ½, 1–4), canvas width trimmed; future light strips baked (thin line per frame).
- Measured (draw() wrapper, mean over 3 s, eras 0/4/7/9/12): UZ 0.8 camera on the player: before 2.5/25.9/26.7/2.0/2.2 ms, after 2.6/3.5/4.8/2.3/2.4, no cranes 2.3/3.0/3.8/2.0/2.1. UZ 1.8 camera on the ladle crane: after 2.0/2.9/2.9/2.4/2.4, no cranes 1.6/2.3/2.9/2.0/2.3. Crane JS ≈0.22 ms/frame. Headless timings are noisy (±1 ms between runs).
- Tests: i18ntest, harness6 60, inputtest14 PASS.

## 2026-12-18 – People, part 2: seated operators, crane drivers, the future suits (branch `up-ppl`)
- **Seated operators (`drawSeated`, 5_draw.js):** they now face the desk (and so the camera), in a chair with a high back, eyes down on the screens, forearms to the keys, gloves, own skin tone and the same era clothes and headgear as the walkers. Kept inside the 22 px seat width so a full desk does not overlap.
- **Shared pieces:** `personTorso` (era clothes), `personHead` (face/back of head + headgear) and `personFace` (facing) are split out of `drawPerson`, so walkers, seated operators and crane drivers stay alike. Seen from behind, a person now shows hair and ears under the cap/helmet, braces or overall straps on the back.
- **Crane drivers (`drawCabDriver`):** a small seated figure in profile facing the cab window, one hand on a lever, in his own colour and era headgear (was two circles).
- **Future eras (`futWorker`/`futSeated`/`futHead`, 5e_fut_plant.js):** clean suits face where they walk (front, back, side), swing their arms, have dark gloves, a visor that wraps round in profile, a power pack with a status light on the back, their own skin tone, and small differences (tablet or free hands, an antenna on every fourth helmet). Seated: front view in a white pod chair, visor down, headset mic. The per-frame gradient on the suit is gone (flat shading only). The route colour band is kept, with a thin dark line under it so pale colours still read on white.
- **Off-screen pointer bubble:** the player in it is dressed for the era (flat cap and apron, helmet, or white helmet with visor).
- Sizes, stacks, labels and hit areas unchanged.
- Tests: i18n, era10, inputtest14, mapviews pass. harness6 60 FAILs only on the known "ph8 overlap: pad:u_shiftl × solid".
## 2026-12-18 – Real overhead cranes (branch `up-crn`, not pushed)
- **New `src/5m_cranes.js`** (added to `build.sh`): every crane (scrap/charging magnet crane, ore grab crane, ladle crane, billet magnet crane) is drawn as an overhead travelling crane seen from above: two girders, walkway with toe board and handrail, trolley power on the other side (bare wires on insulators → festoon → drag chain), end carriages on the runway rails with wheels between the side plates, buffers, long-travel drives, collector to the runway conductor, operator cab hanging under one girder at the bottom end.
- Trolley (crab): hoist drum(s), gearbox, motor + brake, travel drive, beacon; rope falls to a hook block with a lifting magnet (chains + power cable), a clamshell grab (opens to bite/dump), a billet magnet beam, or the ladle crane's lifting beam with two hanger plates/laminated hooks on the ladle trunnions.
- Eras: 1880 riveted lattice + rope drive (square line shaft, open platform, hook + scrap box), 1910 riveted plate, 1960 riveted grey-green box, 1975–1995 welded yellow with hazard paint and cab, 2030+ no cab (radio receiver + antenna; the operator stands on the walkway with a remote), era 8+ white enclosed robot gantry (`futCrane` now calls `crnDraw`).
- Motion cues (graphics only, from position changes): wheel marks turn, drum turns and the wound rope grows/shrinks, the hook swings after acceleration, end-carriage beacons flash while travelling, festoon loops follow the trolley.
- Runways (floor bake, `crnRunway` in 2_gfx and 5e): runway beam, rail with clips, hall columns, conductor along the top runway, drive rope in 1880. The scrap-bucket flight (eras 3–4) has a bail and hook block.
- Static parts baked per crane × style × dirt level × resolution (seeded wear via `drand`: dust, grease at wheels/drum, soot over the furnace, rust on riveted cranes). Crane drawing ≈0.1–0.2 ms/frame (874×402, dpr 2, headless), +≈0.05–0.15 ms vs before; bakes ≈10–40 ms on era change.
- Crane logic, positions and hit areas unchanged. Tests: i18ntest, harness6 60, era10test, inputtest14, padlabel (PLERAS=0,4,9) PASS. Screenshots: `/home/claude/fut_shots/up/crn/` (before_*/after_*).
## 2026-12-18 – Vehicle graphics (branch `up-veh`)
- New file `src/5m_vehicles.js` (in build.sh after 5k). It now holds the vehicles that were in 5_draw.js / 5c: `drawTruckV`, `drawTruckH`, `drawFeeder` (+`FEEDP`), `drawTrain`, `drawShip`, `drawOreTrain`, `drawLadleCar`, `drawAGV`, `drawSweeper`. Same positions, sizes, cargo slots and sim.
- Each vehicle is a baked sprite (cache `VCC`, 3 px per unit): proportions, cab with glass and roof detail, wheels/bogies, shading and light from the NW, and seeded wear like the machines (`drand`/`dirtSeed`): dust on roofs, rust streaks on old wagons, soot round chimneys, chipped edges. The amount is era `dirt()` × the vehicle's own age, in 5 steps, so a sprite is rebaked rarely.
- Era styles:
  - 0–1: steam wagon, green steam loco with tender and brass bands, wooden wagons, a coal-fired steamer with a wooden deck and derricks, a saddle-tank shunter.
  - 2–3: bonneted truck, hood diesel, steel stake wagons, a cargo liner, a yellow diesel shunter.
  - 4–5: cab-over truck with a flatbed trailer, full-width loco, bulk carrier with deck cranes.
  - 6–7: battery truck and pantograph loco.
- Live parts each frame: turning wheels and steam-loco rods, brake/reverse/indicator lights and the loading beacon from the truck state, headlights, navigation lights, a wake and bow wave, chimney/funnel smoke and steam, the sweeper's brushes and light bar, the AGV status bar, the ladle car's cable reel.
- Torpedo car (`SK2.torpedo` in 2_gfx.js): bogies with turning wheels, frame and cradles, riveted shell with girth bands, gear ring and crust round the mouth. The body is baked once.
- Future eras: small additions only (5e/5f): tread and brake bar on the pods, wheels and a spinning lidar on the AGVs, turning brushes on the sweeper, head lamps on the guideway train, navigation lights on the ship.
- Cost: all vehicle draws together, headless 874×402 dpr 2, measured with them on and off in turn: about +0.3 ms a frame on average over eras 0–7 (base 0.76 → 1.06 ms). Sprites are 2 px per unit, which halved the cost of the first try at 3.
- Tests: i18n, era10, sell and padlabel (eras 0, 4, 9) pass. harness6 60 FAILs only on the known "ph8 overlap: pad:u_shiftl × solid".
- Screenshots before/after: `/home/claude/fut_shots/up/veh/` (eras 0, 2, 4, 6, 7, 9, 12, user zoom 0.8 and 1.6).





## 2026-12-18 – Ambience part 2: Phase 6 lines + real vehicle positions (branch `up-snd`, rebased on `mapviews` f8e6857; not live – not checked on GitHub)
- `ambNE` in `src/2s_sound.js`, same fixed voice set (no new nodes): strip casting (induction-tundish hum, belt-caster rumble, laminar-cooling hiss), endless rolling (stand hum + a soft clean beat every 0.42 s), coils on the rail car (rumble) / in the feeder tube (whoosh), maglev hall hum + pods whooshing along the export tube, spaceport launch/landing roar + rumble (launch ≈0.03 roar / 0.04 rumble at the pad, rises and falls over ~4 s), landers/tugs along their drawn arcs, Moon base reactors/excavators + hologram table, asteroid lasers (sine whine) + induction hum + hologram table, solar mirror shimmer.
- Vehicle sounds now sit where 5_draw draws them: truck 1 cab (truck1 + off + 85), truck 2 cab (truck2 + off + 120), train (rumble mid-train 3755 + off, puffs at the locomotive 3955 + off), ship hull centre (QX+370+off, QY+180), and the feeder truck (FEEDP, with its in/out drive).
- soundtest also covers eras 11–14; gains log for a launch in `/home/claude/fut_shots/up/snd/gains_launch.txt`. soundtest (4 of 5 runs PASS; one early run had a FAIL whose line was not captured), i18ntest PASS, harness6 60 PASS.

## 2026-12-18 – Machine ambience + footsteps (branch `up-snd`, not live – not checked on GitHub)
- New file `src/2s_sound.js` (build.sh, after 2_gfx.js). A fixed set of shared WebAudio voices built once per AudioContext from `initAudio` (6 loops: roar, crackle, hum, rumble, hiss, crane whine; 4 event voices: thump/puff/clank, crane bell/beep, player steps, helper steps; StereoPanner each where available). No nodes per frame: measured 10 nodes made in 60 s of play, all from the existing one-shot sfx.
- `ambTick` (~11–14×/s) gathers running machines near the **camera centre**: furnace by type (arc = crackle + hum + low roar, converter = blowing roar, open hearth = swelling burner whoosh, induction = clean hum), blast furnace, ESF, DRI shaft, MOE/plasma/electrowinning, roller tables and belts (louder with a bar on them), Consteel belt + off-gas fan, caster spray hiss, quench hiss, mill motor hum + a thump per stand as a bar passes, wire-rod cooling fans, the sweeper, cranes (motor whine by speed; bell in eras 0–1, travel beep eras 2–7), trucks/train/ship engines (steam puffs on the 1880s train), random clanks in the steam age. Gain = energy sum of sources × (1−d/R)², pan ±0.55 by screen x. Eras 8+: hum/whine become sines, noise voices ×0.6, no bells.
- Footsteps: two per walk cycle (`floor(walk/π)`), random pitch/level, brighter ringing on the chequer-plate rail crossing and the tap platform, lower/firmer with a big stack, quieter on future floors; helpers very faint (max one step per 70 ms, nearest).
- The old global `AU.hum`/`AU.cr` arc loops are gone (now positional); `AU.roar` (tapping / ingot pour near the player) is unchanged.
- Bus `AMB.bus` → master `AU.m`: off with Sound off (S.mute), ducked to 0.4 under modals, the map, the menu and the ending; the context is still suspended when the app is hidden (6_main). Levels: loops ≤ ~0.055 before the master 0.7 in the test walk, steps ≈0.05 peak.
- Menu: new row **Machines & footsteps** (`Maskinlyd og skritt`, `S.ambOff`, kept through New mill/reset).
- New test `tests/soundtest.js` (Chromium: graph built once, gains rise/fall past furnace and mill, switch/duck, eras 0/5/8/10); gains log in `/home/claude/fut_shots/up/snd/gains.txt`. i18ntest, harness6 60 (only the known ph8 overlap FAIL), inputtest14, offlinetest pass.

## 2026-12-18 – v7.15.0: livelier people + What's new (branch `mapviews`)
- **People (`drawPerson` in 5_draw.js):**
  - Workers, helpers, bosses and the player face where they walk: front, back or side. They have eyes, a nose in profile, arms that swing (held up when carrying), gloves, boots and shaded clothes, and each has his own skin tone.
  - Clothes follow the era:
    - eras 0–1: flat caps or felt hats, a shirt in the person's colour, braces and a leather apron
    - eras 2–3: blue-toned overalls and a helmet
    - eras 4–7: hi-vis with reflective bands and a cross on the back
    - eras 8+: unchanged (`futWorker`)
  - Same size as before, so labels and stacks are unaffected.
- **What's new is back for this update:** the code from 7.13.0 (`whatsNew`, `WN_ID='7.15.0'`) now runs from `endIntro`, once, for players who already have a works. It says "New map views: see the flow of the works the way you like." and "Livelier workers in every era."
- package.json is 7.15.0.

## 2026-12-18 – Map views (part of v7.15.0)
- New file `src/4m_mapviews.js` (added to build.sh after 4_game.js). Six views at the top of the map, remembered in `S.mapView`:
  - **Simple:** a card about what holds the works back and the upgrade that fixes it (`urgentIds`), with a "Go there" button, then the stations as a list with coloured dots.
  - **Tiles:** one tile per station in flow order, showing load, t/min, a bottleneck/waiting flag and what to buy.
  - **Works:** the halls (ZONES) drawn where they stand, coloured by state, with flow arrows between them and a "YOU" dot.
  - **Line:** the old schematic, unchanged (product/money).
  - **Flow width:** the main line as a river; the band width is t/min.
  - **Load:** stations by load, fullest first, with the cause text.
- The new views share the same data as the line drawing (`mUtil`, `mStat`, `edgeV`), and a tap selects the station for the detail panel.
- One headline in every view: "The works runs at X % of what the furnace can do · Held back by …".
- A first-time hint per view (`S.mapHint`), dismissed with "Got it".
- In portrait the detail panel stays hidden until you tap a station, so the map gets the room.
- `mapBase`/`mapZoom` in 4_game.js: the works and river views start fitted to the width, and the works view can zoom to 12×.
- Test `tests/mapviews.js`: all views in all eras, the choice is remembered, "Go there" walks.
- Tests: mapviews, i18n, info, era10, savetest14, inputtest14, offline and padlabel pass. harness6 60 FAILs on "ph8 overlap: pad:u_shiftl × solid", the same as on live, so it was there before this branch.

## 2026-12-14 (3) – v7.14.1 (`fix-lbl`) flettet og lagt ut (felles chat)
- `fix-lbl` er flettet inn i `main`. `index.html` er bygget på nytt med kit 1.4.12, så tilbudet (`hooks.offer`) er med.
- Tester grønne: padlabel (590 s), i18n, savetest14, inputtest14, offline, sell, era10, padlock og contract.

## 2026-12-14 – Pointer: Molten v7.14.1 (fixes from Ørjan's play) waits on branch `fix-lbl`
- Branch `fix-lbl` @ 06db3ed is based on main e4b2323 and is ready to merge into main and then live. Ørjan asked for it to be made ready.
- Contents are in its CHANGES entry:
  - no input lock while the kit looks for an ad (the player was frozen about 5 s after a new furnace)
  - no cleaning bought on load
  - pad plates no longer hidden (the cash pile and Renholdsavtale were moved)
  - new test `tests/padlabel.js`
  - the walkers became bosses
  - CLEAN washes every dirty hall at a per-hall price
- Tests: padlabel, i18n, info, era10, savetest14, inputtest14, offline, sell and padlock pass. harness6 60 FAILs on "ph8 overlap: pad:u_shiftl × solid", the same as on live e4b2323, so it was there before this branch.
- package.json is 7.14.1. studio.config.json is not touched.
- What's new: none needed (fixes).
## 2026-12-14 – v7.14.1: fixes from Ørjan's play (branch `fix-lbl`, waiting for main/live)
- **Frozen player after a new furnace:** `adMoment` set `G.modal=true` for as long as `Studio.goodMoment` was working. That includes looking for and loading an ad that never shows. Taps were ignored for seconds while the rest kept moving. It now uses `G.adWait`, so input is not locked. Native ads and the kit dialogs lie on top and catch taps themselves.
- **Cleaning bought by itself:** loading a save while standing on the CLEAN ring counted as stepping onto it, so the crew started and $200 was taken. `cleanTick` now starts from `G.clnOn = on`: you have to step off and on again.
- **Pad plates hidden:**
  - The truck ring's cash pile sat on the Night shift pad, so its plate was dropped. `cashAt(bil1)` is now below the CLEAN ring, left of the bay.
  - The plate for the cleaning contract always hit the Shift supervisor pad and was never drawn, so the pad was moved from 1960,533 to 1962,582.
- **New test `tests/padlabel.js`:** sweeps every era (portrait and landscape, zoom 0.9 and 1.5) and fails if a row-pad plate is hidden by something fixed in the scene. HUD, status chips and hall signs that slide with the view do not count.
  - `G.lblMiss` (5_draw) records misses. Obstacles that slide are marked `chip:1`.
  - textcol6 only finds text drawn on top of things; it cannot see a plate that is never drawn.
- **Tests:** padlabel, i18n, era10, savetest14, inputtest14, offline, sell and padlock pass.
  - harness6 60 FAILs on "ph8 overlap: pad:u_shiftl × solid". It fails the same way on live e4b2323, so this change did not cause it.
  - textcol6 gives KANT findings like before.
- **Bosses (Ørjan: "they can be bosses"):** the 4 walkers (`WALK` in 5c, eras < 7) are now bosses doing their round. They have white helmets, dark jackets, a shirt with a tie and a clipboard, and stop more often to look around. Long-press gives "Boss – they walk their round with a clipboard …".
- **Cleaning is thorough and more expensive (Ørjan: "rather more expensive if they are thorough"):** CLEAN now washes every hall with visible dirt (`dirtiest(99)`, cached for 1 s in `cleanPlan`). The price is half the old 3-hall price per hall, and never less than the old price. Example: 7 halls cost $700 where it used to be $200. With more than 3 halls the toast says "The cleaning crew washes {0} halls". The cleaning contract (renh) still does one hall each time.

## 2026-12-14 (2) – kjøpet tilbys på et godt øyeblikk (studio-kit 1.4.12, felles chat)
- Ørjan: kjøpet («dobbel for alltid») lå bare i innstillingene. Nå tilbys det rolig i `Studio.goodMoment` via `hooks.offer`: et kort nederst med tittel, tekst, pris og «No thanks».
- Kitets regler:
  - spilleren er hektet: 20 min spilt totalt og 2. økt eller senere
  - ikke de første 2 min av en økt
  - aldri etter tap og aldri mens man spiller
  - høyst én gang per døgn og 5 ganger totalt
  - bare når butikken har en pris
  - vises i stedet for en mellomreklame i det øyeblikket
- Eier man kjøpet allerede, vises ingenting. Hendelsen `offer` logges i statistikken.
- Røyktestet i alle fire spill, og tilbudet ble vist med riktig tekst og pris. Det kommer ikke etter tap og ikke to ganger samme dag.

## 2026-12-14 – studio-kit 1.4.11 (felles chat)
Rettinger fra Crusher-chattens QA-liste:
- **Tilbakeknappen:** `Studio.kitBack()` lukker kitets egne vinduer (feedback, «your stats», gjenopprettingskode og oppdateringsstriper). Statistikkspørsmålet blir stående til spilleren har svart.
- **Skylagring:** `kit.noads` står i `KIT_KEYS`, så en gjenopprettingskode kopierer aldri «ingen reklame» videre.
- **Uten nett ved oppstart:** reklame og butikk starter også fra bryteren som er lagret på telefonen.
- **Belønningsvideo:** lastingen gir opp etter 15 s, med melding, og visningen etter 120 s.
- **Gjenopprett kjøp:** `iap.restore()` gir `{ok, found}` og sier «No purchases to restore» når det ikke er noe å hente.
- **Kjøpssperren** på 10 s gjelder bare etter et ekte kjøp, ikke etter et avbrutt kjøp.
- **Kitets egen toast** ligger øverst, ikke over spillknappene.
- Merk: Molten har ingen egen håndtering av tilbakeknappen, og kitets app-modul er ikke med i `modules`. `kitBack` brukes derfor ikke av tilbakeknappen ennå.
- Bygget på nytt og røyktestet: kit 1.4.11, ingen feil i konsollen, og feedback-vinduet lukkes med `kitBack`.

## 2026-12-13 – v7.14.0 (dirt) til live (felles chat)
- `dirt` er flettet inn i `main`. Konflikten i CHANGES er løst ved at pekeren er fjernet og spill-chattens oppføring beholdt. Ombygd `index.html` ble byte-lik den på `dirt`. Ingen What's new.
- Testene består (30): harness6 60, i18n, savetest14, ending, offline, sell, contract, era6/7/8/9/10/14, bottleneck, automation, endgame, ladlecar, consteel, torp, eratest6, helpertest6, bottest6, mothball, future3, savestall, optest6, startcard14, inputtest14, info og padlock.
- Ikke sjekket: hakking (enkeltbilder på 5 ms) på ekte telefon.


## 2026-12-12 – v7.14.0: Dirt and wear v2 (branch `dirt`, waiting for main/live)
- Removed the blurred dust overlay. Dirt is now drawn as real marks in three layers, seeded per save (`S.dirtSeed`/`drand`):
  - 5j floor: joints, cracks, patches, steel plates, traffic lanes, dust drifts, oil stains, wet floor and swirl marks after the sweeper.
  - 5k machines: top dust, rust streaks, oil, chipped edges, soot and slag on furnaces, converters and the blast furnace; pipes, silos, belts.
  - 5l debris: scrap, slag spatter/beads, lime/coal/ore spill, mill scale, cutting-torch marks, water rings; fed by real events.
- Shared API in 5c: dirtAt, zoneDirtK, CLEANCB. Hook in SK.box (DIRT_ON/DIRT_W). Future eras (8+) stay nearly clean.
- Tests: i18n, era10, era14, harness6 60, savetest14 and offlinetest pass; textcol6 has the same findings as the base.
- Open: check single-frame spikes on a real phone.
## 2026-12-12 – v7.13.2: alt flyter når alt er maks oppgradert (felles chat, Ørjans ønske)
Ørjan: «når alt er oppgradert i en era så skal alt være likestilt. Ingenting skal vente på hverandre. Alt skal flyte på.»
- **Takt i valselinjene** (`taktDur` i `3_sim.js`): en fullt oppgradert linje (gjv, vv, tc, stel, nett, kob, rob) arbeider nå i takt med det som kommer inn (`n.inR`, glidende t/s). Den går jevnt i stedet for å ta seg fram i rykk og så vente. Linja strekker aldri mer enn ×6 og bare mens køen er under halv kapasitet, så den holder aldri igjen linja oppstrøms. Før lå tc/stel/nett/kob 70–76 % av tiden på «Waiting for …», og gjv/vv lå på 30–50 %.
- **Rytmen fra chargene er rolig status:** når stasjonen er maks oppgradert, vises venting som bare skyldes chargerytmen grønt (`CALM`/`status()`):
  - «Venter på stål» blir «Ready for the next heat».
  - «Venter på øsekranen» blir «The ladle crane is on its way».
  - «Chargering full» og «Skrapkassa er full» blir «Ready – a full charge waits for the furnace».
  - «Venter på torpedovogn» blir «The torpedo car is on its way».
  - «Auto: tar overskuddet», «Overskudd støpes til masseljern» og «Valsebytte – sløyfa tar strengen» beholder teksten, men grønt.
  - Ikke når støpebryteren holder ovnen til én linje.
- **Prøvd og forkastet:** å strekke øseovnsbehandlingen til chargetakten. Det ga 20–25 % lavere inntekt fordi stålet kom for sent til strengstøpingen.
- **Probe** (`toEra` + alt maks + alle bygg i eraen, 90 s innsving + 240 s): ingen gule eller røde statuser i era 0–14. Unntaket er stasjoner bygget for neste era, som esf i era 6, moe i 7, pls i 8 og ew i 9, og endl før UHP-ovnen.
- **Inntekt per min ved maks** (300 s, før → etter): lik innenfor støyen, for eksempel era 5 7,13e6 → 7,33e6, era 10 1,86e7 → 1,89e7 og era 14 2,01e8 → 2,02e8. Era 2 veksler mellom 5,36e5 og 5,74e5 både før og etter (tilfeldighet).
- **Tester (31):** alle består, blant annet harness6 60, i18ntest, savetest14, endingtest, offlinetest, selltest, contracttest, era6/7/8/9/10/14test, bottlenecktest, automationtest, endgame, ladlecar, consteeltest, torptest, eratest6, helpertest6, bottest6, mothballtest, future3test, savestall, longwalk, optest6, startcard14, inputtest14, infotest og padlock.

## 2026-12-12 – v7.13.1 (flow) til live (felles chat)
- `flow` er flettet inn i `main`. Konflikten i CHANGES er løst ved at pekeren er fjernet og spill-chattens oppføring beholdt. Ombygd `index.html` ble byte-lik den som ligger på `flow`.
- Testene består: harness6 60, i18ntest, savetest14, endingtest, offlinetest, selltest, contracttest, era14test, bottlenecktest, automationtest, endgame, ladlecar, consteeltest, era10test, startcard14 og inputtest14.
- Pushet til `main` og `live`. «Games live» er kjørt. Hashen fra `live` og siden er sjekket med live-status (se svaret i den felles chatten / claude/LIVE-SJEKK.md).

## 2026-12-12 – spill-chatten for Molten: v7.13.1 «perfekt flyt ved maks» klar på grenen `flow` – til den felles chatten
- **Hvor:** grenen `origin/flow`. Den er flettet med `main` (b0ad674) og ikke pushet til `main` eller `live`. Ørjan har bedt om at den gjøres klar.
- **Hva:** når alt er maks oppgradert i en era, er ovnen den eneste flaskehalsen. Ingenting annet lyser rødt, og ovnen venter aldri. Spilleren Jonathan meldte dette fra era 12. Endringer:
  - Karhallen dekker også båndstøpingen i era 11–14 (`ewStrip`/`ewTot` i `1_core.js`).
  - Øsekrana får fart av de siste ovnsnivåene i era 0–1.
  - Parkerte øser dytter ikke lenger bort øsa under tappen.
  - Blokkstøpingen og DRI-båndet lyste rødt uten at noe faktisk stoppet. Det er rettet.
  - En fullt utbygd ovn viser «Full capacity – everything here is maxed», men bare når ingen annen rød stasjon kan oppgraderes.
  - Leveringslinja sier «maglev» der det sto et tomt navn.
- **Tester:** i18ntest, era6–10, era14test, bottlenecktest, automationtest, endgame, ladlecar, consteeltest, contracttest, savetest14 og offlinetest består. flowtest6: 0 problemer i 8116 sjekker.
- **Tempo for boten:** era 11–14 er ca. 6 % raskere (seed 1: siste bygg 1315 mot 1354 min). Inntekten etter 2060 er ca. 15 % høyere. Ørjan har ikke bedt om å justere kostnadene.
- **What's new:** ikke nødvendig, dette er en balanserettelse.
- **Ved push:** `index.html` er bygd med kitet. Versjonen i `studio.config.json` er ikke rørt. Det trengs ingen ny butikkversjon.

## 2026-12-12 – v7.13.0 til live, uten What's new (felles chat)
- Ørjan: «Push siste molten oppdatering. Ingen whats new». `whatsNew()`/`WN_ID`/`WN_LINES` er fjernet fra `src/6_main.js`.
- RETTELSE 12.12 kl. 20.40: påstanden «`live` sto fortsatt på v7.12.1 (0cada72)» var feil. Den bygde på en lokal `origin/live` som ikke ble oppdatert. Ifølge Stable-historikken (c4987db, 11.12 23:55 UTC) var v7.13.0 med What's new live fra natt til 12.12, og Jonathan fikk den kl. 09:15 UTC. Pushen kl. 15.20 fjernet bare What's new-kortet.
- Tester: harness6 60, i18ntest, savetest14, endingtest, offlinetest, selltest, contracttest, era14test, startcard14 og inputtest14 består alle.

## 2026-12-12 – flyt når alt er maks oppgradert (gren `flow-bal`, ikke pushet)
Regelen fra toppspilleren: når alt er fullt oppgradert, før neste ovn/epoke, skal ingenting være flaskehals – ovnen setter takten. Sjekket med en node-probe for era 0–14 (alt maks, 90 s innsving, 240 s måling) både rett etter epokebygget og med alle bygg i epoken på plass.
- **Era 0–1 (før øseovnen):** øsekrana hadde ingen oppgradering (paden står i øseovn-raden) og holdt igjen konverteren og blokkstøpingen. Nå får krana fart med de siste ovnsnivåene (`oseSpd`: +20 % per `furnace`-nivå over 8, ca. som en maks oppgradert kran ved nivå 20). Tidlige nivåer er uendret.
- **Parkerte øser:** en nyparkert øse dyttet bort øsa som allerede sto under tappen, så ovnen ventet et øyeblikk. Nå beholder øsa under tappen plassen (`updParked`).
- **Blokkstøping:** «Flaskehals: blokkstøping» (og hastepadene) gjelder nå bare når en full øse venter mens gropa er opptatt, ikke mens krana er på vei med den (`pitBusy`). «Mangler kokiller!» vises bare når det heller ikke står klare kokiller på lager (`noMoulds`).
- **Ovnen:** når øsa eller øsevogna kommer under 0,6 s etter at chargen er klar, står det «Tapping soon» i stedet for rødt.
- **Era 6:** «DRI-bånd» er nå flaskehals bare når båndet faktisk går for fullt (`DRI.beltLim`), og «elektrolyse» slipper når DRI-binga er full. Før kom de feilaktig i ca. ett minutt etter start, fordi den målte DRI-andelen henger etter.
- **Era 11–14:** båndstøpingens platerobot tar plater før induksjonsovnen. Nå får karhallen et eget kartrinn for båndstøpingen (`ewStrip`/`ewTot`). Det er like stort som båndlinjas kapasitet × utbyggingen av karhallen (1/3 → 1). Fullt oppgradert sulter derfor ikke ovnen lenger. Med få kar venter ovnen og karhallen flagges (før ventet båndlinja).
- **Rolig status (7ab75d3):** «Full kapasitet» vises nå bare når ingen annen stasjon som fortsatt kan oppgraderes er rød, og ikke når støpebryteren står på Streng/Blokk. Ellers skjulte den ekte årsaker som for få overføringsvogner eller manglende kondensator. Det rettet era8test og era9test, som feilet på 7ab75d3.
- **Probe etter endringen:** alle eraer er rene i likevekt. Bare ovnen selv er rød/rolig, og eraene 8–9 viser «fylles av anlegget». Unntaket er **era 2 rett etter LD-bygget**, før strengstøping og el-råjernsovn: der holder koksmasovnen og blokkstøpingen igjen. Det løses av byggene i samme epoke, og alt maks før de byggene er ikke oppnåelig økonomisk. Rett etter en hopp-start (testhjelperen `toEra`) viser era 6 og 7 et oppstartsforløp i 20–40 s mens H₂-lageret og råjernsbufferen fylles.
- **Tempo (harness6 1400 min, bot):** botløpene uten SEED varierer ±40 min mellom like kjøringer, så tallene er fra SEED=1. Før: era 10 ved 982,6 min og siste bygg ved 1353,6. Etter: 965,4 og 1314,8. Uten SEED: 975,5/1347,5 → 975,1/1323,6. Fram til era 10 er forskjellen innenfor støyen. Eraene 11–14 tar 349 i stedet for 371 min (ca. −6 %), fordi ovnen ikke lenger sulter, og det gir ca. 15 % mer inntekt etter 2060. Forslag hvis tempoet skal tilbake: bygg etter `strip` (eroll, mag, lpad, moon, ast, smir) ×1,1 i kostnad. Ingenting er endret i kostnader, priser, DEF eller MKT.
- **Tester:** i18ntest, era6/7/8/9/10/14test, bottlenecktest, automationtest, endgame, ladlecar, consteeltest og harness6 60 består. flowtest6 ga 792 tilstander, 8116 sjekker og 0 problemer (ca. 40 min). era10test og era14test er oppdatert: rå status er «Flaskehals: ovnen» og vises rolig, og med få kar venter ovnen, ikke båndlinja.

## 2026-12-12 – Android vc12: live-oppdateringer virker også i Molten
- Android 1.0.8 (vc11) har kit 1.4.4 bygget inn. Der byttes en nedlastet side bare inn når `isPlaying` er false, og i Molten er det nesten aldri. Derfor fikk Android-telefonene aldri v7.13. iPhone fikk den (Jonathan).
- **vc12 (1.0.8)**, run 48958600263, er bygget fra 117398f med kit 1.4.9 og purchases+ads. Den ble lastet opp til Lukket testing – Alpha 12.12 og sendt til gjennomgang. **Neste versionCode er 13.**
- Midlertidig løsning på gamle bygg: åpne menyen eller kartet og legg appen bort, så tas oppdateringen i bruk.

## 2026-12-12 – ingen lyd når appen er lagt bort (main + live)
- Samme feil som Ørjan fant i Crusher: lyden gikk videre når appen ble lagt bort. AudioContext settes nå på pause ved `visibilitychange` (skjult) og `pagehide`, og vekkes igjen når siden er synlig.
- Testet i Playwright: running → suspended når skjult → running når synlig, ingen feil.

## 2026-12-12 – felles chat: `future` (v7.13.0) flettet inn i `main` (beta) + What's new-kort
- `origin/future` er flettet inn i `main`, og konflikten i CHANGES er løst. Siden er bygget med kitet. **Den er ikke pushet til `live` ennå.** Den venter på test på telefonen (beta-kanalen).
- **What's new** (`whatsNew()` i `src/6_main.js`): et kort med de tre linjene, som vises én gang per oppdatering (`S.wn = '7.13.0'`) for spillere som allerede har et verk. Nye spillere og Nytt verk/reset markerer det som sett uten å vise noe. Kortet venter hvis et annet kort eller reklame er oppe. Ved neste store oppdatering bytter dere `WN_ID` og `WN_LINES`.
- **Tester:** savetest14, endingtest, offlinetest, era14test, contracttest, i18ntest, mothballtest og selltest består, og det samme gjør startcard14, inputtest14, pintest, tapwalk, infotest og padlock. I Playwright vises kortet én gang for en gammel lagring og ikke etter omstart. `flowtest6` går gjennom alle byggetilstander for 15 eraer og ble stoppet etter 30 min uten resultat. Den feilet ikke, men tar svært lang tid på 2 kjerner.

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

## 2026-12-11 – spill-chatten for Molten: STOR OPPDATERING klar på grenen `future` (v7.13.0) – til den felles chatten

**Status:** Alt ligger på grenen `origin/future` (flettet med siste `main`). Den er IKKE flettet inn i `main` og ikke pushet til `live`. Ørjan har sett den i forhåndsvisningen https://claude.ai/artifact/J1tyL8SWnrzJkMZjCRuwAw. Den felles chatten tar push: `future` → `main` (beta) → `live`, og kjører deretter «Games live».

**«What's new» – kort tekst til spillerne (Ørjan: ikke avslør hva som venter, ingen detaljer):**
- Big update – the works has more to discover.
- Contracts: play actively and earn extra.
- A more realistic economy.

**Zoom (lagt til 11.12 kveld):** Spilleren kan igjen zoome ut til hele verket. Gulvet fra v7.11.3 (`PLAY_ZMIN`) er fjernet fra `uzMin()`. Under zoom 0,5 vises pads man har råd til som pulserende myntmarkører (`drawPadDots` i `5_draw.js`), og første gang kommer hintet «Zoom in to see and buy upgrades». Testeren som trodde spillet hadde stoppet ser dermed hva som kan kjøpes. `flingtest` er oppdatert.

**Innhold (kort):**
- Nye eraer 11–14: båndstøping 2060, maglev 2070, månebase 2085 og asteroideraffineri 2100 (`src/5g_new_eras.js`). Slutten er flyttet til era 14.
- Framtidslook fra era 8: `src/5e_fut_plant.js` og `src/5f_fut_down.js`, med lyssveip ved første besøk.
- Kontrakter for aktive spillere med omdømme (`src/4c_contracts.js`).
- Ryddig oppsett (`src/5h_layout.js`):
  - En revet tomt blir en ryddet tomt.
  - Gamle ovner demonteres gratis når 2040 kommer.
  - Flytlinje på gulvet.
  - Reserveraden står i tidsrekkefølge.
- Flatere økonomi med et prisnivå per fase (`DEF()`/`dfl()` i `1_core.js`). Siste bygg koster $1,5B, ikke $1T. Gamle lagringer regnes om én gang ved lasting.
- Bot-tempo: ca. 16 t til era 10, ca. 22,4 t til slutten.
- QA-runder for spillogikk og UI med flere rettelser. Se oppføringene under.

**Tester:** Hele `npm test` består, det samme gjør `npm run test:browser`. `flingtest` er ustabil når CPU-en er belastet, men består når den kjøres alene.

**Viktig ved push:**
- `index.html` er bygd med kitet (`sh build.sh` etter `npm install` i `studio-kit/`).
- Versjonen i `studio.config.json` er ikke endret.
- Ingen nye native plugins, kjøp eller tillatelser, så det trengs ingen ny butikkversjon.
- Artefakter: bruk `game.html` (uten kit). Med kitet viser artefakten «last ned fra App Store».

**Åpne punkter (ikke blokkerende):**
- Lange ventetider i plasmaeraen: karhall + induksjonsovn tar ca. 140 min til sammen. Må løses med inntekten i den eraen.
- Båndtomtene i era 11–14 er store og ganske tomme.
- Penger spart over et bygg er verdt ca. 30 % mer i neste fase (bevisst valg).
- Videoen fra Ørjans telefon 10.12 viste at appen kjørte en eldre versjon enn den som lå ute. Det bør sjekkes at live-oppdatering faktisk tas i bruk.

## 2026-12-11 – støvkartet og zoomen holdes utenfor skylagringen
- `src/6b_money.js`: `sk.cloud.skip` har nå `grime` og `uz` i tillegg til `own2x` og `bx`. Grunnen er at støv og slitasje (`molten.grime`, ca. 50 KB) ble sendt med skylagringen hver gang det ble lagret. Zoomen gjelder bare den ene telefonen.
- Testet: `Studio.cloud.snapshot()` i nettleseren tar bare med `molten.save6` og kit-nøkkelen (1,4 KB i stedet for ca. 50 KB). savetest14, savestall, offlinetest og endingtest er grønne. Gitt videre fra Molten-chatten via Ørjan.

## 2026-12-11 – ryddigere verk: ryddede tomter, flytlinje, gamle ovner demonteres ved 2040 (gren `lay-plant`, ikke pushet)

- **Feil fra layout-gjennomgangen:** DRI- og ESF-rester (pelletsgård, spor, fundament) blir ikke liggende etter riving. Fjernvarmerørene i era 8–14 stopper ved verkets kant (y 1548) i stedet for å gå ut i båndet og rommet. Restart-puten vises bare når en senere era fortsatt trenger anlegget (`mbFuture`), så DRI-puten blir ikke stående «Låst» fra era 10. Et anlegg ingen senere era trenger kan nå foreslås revet. Ingen nye sjø-kontrakter når maglev er utløpet, og en løpende sjø-kontrakt teller maglev-frakt. Målbanneret sier «New station built – upgrade it: Cutting lasers · $72.6B» i stedet for «New station: Cutting lasers». På kartet beholder Månebase, Asteroideraffineri og båndstøping lenkene sine (dempet) når de ikke leverer noe.
- **Ryddet tomt** (ny fil `src/5h_layout.js`, lastes rett etter 1i_i18n): en revet tomt beholder rammen og får skiltet «CLEARED SITE». Før 2040 er det grus, plen, trær og benker, og fra 2040 et solcellefelt med lys plenkant. Tomten gir ingen kollisjon og ingen bonus. Trær og paneler holdes unna skinner, bånd, puter og flytlinja. Trykk på tomten forklarer hva den er. Hvilke reservetomter som er ryddet lagres i `S.clr`, og gamle lagringer får dette regnet ut én gang.
- **Når framtida kommer (første gang era 8):** de gamle ovnene ingen senere era bruker (Bessemer, SM, LD, råjernsverket, lysbueovnene og båndovnen) demonteres gratis. Skrapet går til skrapplassen slik `demolish()` gir det, og penger som allerede er betalt inn på riving betales tilbake. Det skjer én gang per lagring (`S.futClr`), også for lagringer som allerede er i era ≥ 8. Nytt verk og reset starter uten flagget. DRI, ESF, MOE og plasma står igjen, og DRI trengs i era 9.
- **Flytlinje på gulvet:** viser materialveien i den eraen som går (råstoff → ovn → øseovn → støping → valseverk → utløp), fra 2040 med kildeanlegget og overføringsbanen, og i era 11–14 også båndlinja og koblingen fra overføringskorridoren. Før 2040 er den gule piler, fra 2040 en cyan ledning med lyspulser (ikke med redusert bevegelse). Den er bakt inn i gulvet under maskiner, puter og skilt. Båndet tegnes som før fra en hurtigbuffer, og gulvet bakes på nytt når ruta endres.
- **Reserveraden i tidsrekkefølge** for nye nedleggelser fra venstre: Bessemer, SM, LD/båndovn, lysbue, [KR], UHP. Lagringer flyttes ikke.
- **Tester:** mothballtest er utvidet med radrekkefølge, ryddede tomter, demonteringen i era 8, lagre/laste, Nytt verk og en gammel era-10-lagring. contracttest har fått 7b (maglev og sjø). i18ntest, era8test, era10test, era14test, endingtest, savetest14, contracttest og harness6 60 består. textcol6 gir de samme to gamle funnene som før, og solidshot6 er uten funn. Tiden per bilde i era 5 og 12 er innenfor ±5 % (støy). Skjermbilder ligger i `/home/claude/fut_shots/layout_after/`.

## 2026-12-11 – feiljakt i spillogikken etter future-endringene (gren `rev-plant`, ikke pushet)

- **Kontrakter ser salget fra era 11–14:** `neSell()` (5g) gikk utenom `sell()`, så stålkveil, romstål og nikkelstål ble aldri tilbudt som kontrakt og telte ikke på en løpende kontrakt. Nå meldes hvert salg til `ctSold()`. Test: contracttest 10b.
- **Pengeformat over $1T:** `fmt()` stoppet på T («$1000000T» ved 1e18). Nå Qa, Qi, Sx … Dc og så e-notasjon, ∞ for uendelig. Test: era14test 7.
- **devBuild** (testkroken) setter byggeruta på plass før kjøpet (konfetti og tekst havnet på NaN).
- Ingen balansetall er endret. Prober: alle eraer 0–14 med devMax i Playwright (874×402 og 390×844) uten sidefeil, lagre/laste i hver era og midt i sekvenser, nytt verk fra era 14, slutten (hopp over, fortsett, se igjen, nytt verk), vaskelaget, tilfeldig fuzzing med lagring/lasting.

## 2026-12-11 – UI-gjennomgang av era 0–14 på mobil (gren `rev-down`, ikke pushet)

- **Sonenavnskilt:** skiltene ble bakt inn i gulvet der målbanneret sto da gulvet ble bakt, så «MELT SHOP · …» havnet under oppgraderingsputene (også i era 7). Gulvet bakes nå alltid på riktig plass (`zonePlate0`); et skilt (og statusbrikken) glir bare ned under banneret når det er helt skjult og det er fri plass uten puter (`plateFree`), og tegnes da live i `drawStatus`. Ingen doble skilt og ingen skjulte putenavn under brikken lenger.
- **Røde statusbrikker** blinker bare med ramme og prikk; fyllet er tett, så de ble ikke grå/utvaska på det lyse gulvet.
- **Månen** slutter ikke lenger med en loddrett kant ute i rommet (x 1560): overflaten bøyer ned som en horisont (`neLmb`, også i trykk-forklaringen).
- **Havet** under verket og i båndet har samme fargeforløp (synlig skjøt ved y 1560 er borte).
- **Avslutningen (40 s):** kamerabildene for 2050–2100 ligger midt i sin eratekst (Månen ble vist under «Maglev freight»), ingen puter/priser/brikker i filmen, ikke svart tomrom under/til venstre for verket, og oppsummeringskortet får plass på 874×402 (knappene var kuttet, tittelen dekket).
- **Lyssveipen 7 → 8** vises ikke igjen etter Nytt verk (`S.futRev` beholdes i `doPrestige`).
- **Tester:** textcol6 dekker era 11–14, båndet, zoom (`TCZ=0.5,0.8,1.3`), viewporter (`TCVP=390x844,874x402`), `TCONLY` og sjekker sonenavnskilt mot puter; contractshot kjører også era 8/11/14 (`CTERAS`); solidshot6 har era 8–14 (`SOLONLY`, `OUT`). Skjermbilder: `/home/claude/fut_shots/rev_ui/`.

## 2026-12-11 – framtidslooken gjort ferdig for era 8–14 (gren `fut2-plant`, ikke pushet)

- **Venstre tomter med nytt innhold** (5e): H₂-DRI (hvite pelletvogner, lukket rørtransportør, hvit elektrolysørhall, hvit sjaktovn og pipe), smelteelektrolyse (hvit likeretter og cellehall, hvit anodeportal), plasmareaktor (hvit silo, reaktor, kondensator) og kald elektrolyse (hvit tankhall med turkise bad, hvit høsteportal). Statiske haller ligger i hurtigbuffer (fSpr). De mørke glassrammene over hallene er fjernet.
- **Støping og blokkstøping:** hvit dreietårn med turkise armer, hvit fordelervogn med glassluker, lyse kjølebedder og rullebaner, og støpeteknikken (EMS, induksjonsvarme, IR-kamera, inspeksjonsbue, sliperobot) i samme stil (5f). Blokkstøpeplaten og kokillelageret (den mørke klumpen øverst midt på kartet) er hvite (5e).
- **Felles deler i era ≥ 8:** øser, kokiller, robotarmer, rør, transportbånd og vifter tegnes lyse (kroker øverst i SK.pipe/belt/fan/ladle/mould i 2_gfx og robotArm i 5_draw). Rullebanene i gulvet er lyse, og alle gulvringer (også TAP, PLATE, CLEAN) er hologrammer.
- **5f:** mørkt glass er byttet til lyst himmelblått glass (samme som 5e), og lastebilbåsene, gjennomføringen, kaia, vognene og skipslasterommet er lyse.
- **5g:** båndgulvet bruker samme flis og LED-linjer som verket over, og tomtene har samme hvite glassvegg. Kontrollrommet og maglevhallen har lyst dekke.
- **Lagt ned:** hele det kalde bildet er frostet, så transformatorene stikker ikke ut mørke.
- **Overgang 7 → 8:** en lyssveip over skjermen (2,3 s). Foran linja ligger det gamle verket dempet, bak den kommer det lyse fram. Den venter til erakortet er lukket, vises én gang per lagring (`S.futRev`), hoppes over ved trykk og vises ikke med redusert bevegelse. Krok: `futReveal()` i draw().
- **Era 7 er uendret** (sammenlignet piksel for piksel). FPS i headless Chromium er innenfor ±5 % før og etter (era 9 og 13).
- **Tester:** i18ntest, era10test, era14test, endingtest og harness6 60 består. textcol6 gir de samme gamle funnene i tidlige eraer og ingen i era 8–10. Skjermbilder ligger i `/home/claude/fut_shots/polish/` (before_*/after_*).

## 2026-12-11 – flatere økonomi og nytt tempo (gren `fut2-contracts`, ikke pushet)

- **Prisnivå per fase (deflator):** Alle tabeller står fortsatt i «designdollar». Spilleren ser og betaler dem × `DEFT[fase]`: 1 opp til $10k, deretter (1e4/C)^0,3 etter det dyreste bygget så langt. Beskrivelsen står i kommentaren «ECONOMY SCALE» ved `BASEP` i `1_core.js`.
  - Inntekt: `BASEP()` × `DEF()` dekker alt salg (bil, tog, kai, maglev, linjeprodukter, slagg, O₂, fjernvarme, ordrer, prisvisning). Offline, kontrakter og vask følger av seg selv via `S.rate`.
  - Kostnad: `upCost`, `hireCost`, `mbCost`, getteren `b.cost` for bygg, vedlikehold og nivåbonus.
  - Ved nytt bygg blir `S.rate` regnet om. Penger i hånda blir ikke regnet om, så de krymper ikke på skjermen. De er i stedet verdt litt mer i neste fase (×1/r, vanligvis ca. 1,3).
  - Nivåer og Nytt verk teller `S.lvE` (opptjent i designdollar). `PRES_NEED` er 8e9 designdollar, så første poeng kommer ved kaia og ca. 12 poeng ved slutten. Teksten viser målet i dagens penger (`presNeed()`).
  - Gamle lagringer (uten `S.dv`) blir regnet om én gang (`defMigrate`).
- **Tall nå:** første bygg $450, valseverk $22k, kai $73M, era 10-bygg $110–240M, siste bygg (Solspeil) $1,5B. Inntekt ved slutten ca. $37M/min (før: $1T-bygg).
- **Tempo (harness-bot, SEED 7):** strang $3,5k (før 7k), billigere valseverk og el-råjernsovn, `MKT` høyere i LD-eraen. Dyrere bygg i midtspillet (uhp→kai, h2, hold, ind) og billigere bygg i era 11–14. LD-restart og DRI-restart er billigere.
  - Før: era 10 etter 998 min, slutten etter >1460 min, verste ventetid 191 min (strang).
  - Nå: era 10 etter ca. 16 t, slutten etter ca. 22 t, de fleste byggene 30–60 min.
- **Tester:** ny del E i `savetest14` (konvertering av gammel lagring). `contracttest`, `mothballtest` og `harness6` (prestisjedelen) setter nå `S.lvE`. Den utrackede `tests/hlog.js` logger fasebytter og snapshots.

## 2026-12-11 – future-grenen: fire nye eraer etter 2050 (lokal gren `future`, ikke pushet)

- **Ny fil-innhold `src/5g_new_eras.js`** (designnotat øverst i fila). Spillet slutter nå i era 14 (2100) i stedet for era 10:
  - **Era 11 · 2060 Båndstøping** (bygg `strip` 3e10, `eroll` 5e10): plater tas rett fra katodene i karhallen (før høsterobotene), smeltes i induksjonsfordeler, støpes mellom to stålbånd, valses endeløst, kveiles. Produkt `scoil` (34/t, ×1,3 med endeløs valsing).
  - **Era 12 · 2070 Maglev** (bygg `mag` 8e10): nytt utløp `SELLM.mag` = skip ×1,2 (+ Kapselfart/Rørvakuum). `feedTo()` gir `mag`, lastebilen ved SALG blir mater til terminalen.
  - **Era 13 · 2085 Månebase** (bygg `lpad` 1,3e11, `moon` 2,2e11): regolitt → smelteelektrolyse → romstål `lsteel` (120/t) + O₂ som drivstoff.
  - **Era 14 · 2100 Asteroideraffineri** (bygg `ast` 4,5e11, `smir` 1e12 = siste bygg): lasere, magneter, induksjon, solkraft → `feni` (160/t).
- **Kart:** jordbåndet y 1560–2400 under hele verket blir gåbart (fem tomter), romområdet y 2440–3400 (WHS) åpnes for kameraet når romhavna står, men er aldri gåbart.
- **Delte filer:** 1_core (data, era(), SELLM.mag, S.ne), 2_gfx (L-kant), 3_sim (blockedPt/collide/setWorldH, solids, feedTo, bestSell, status/urgentIds/onBuild/updEW-kroker), 4_game (neUpd, endDone i siste era, 40 s avslutning med Måne/asteroide), 5_draw (tegnekroker), 5b_info (tekster), 5c_grime (FEEDP-vakt), 6_main (toEra 11–14).
- **Tester:** ny `tests/era14test.js`; i18ntest, endingtest og harness6 oppdatert til 15 eraer. Skjermbilder i `/home/claude/fut_shots/eras/`.

## 2026-12-11 – kontrakter for aktive spillere (gren `fut-contracts`, ikke pushet)

- **Ny fil `src/4c_contracts.js`.** Mens spilleren faktisk spiller (appen synlig, i spillet, trykk eller tast siste 60 s) kommer det av og til et kontrakttilbud: «Deliver N t of <produkt> within M min», «Rush: N t of … in 3 min» eller «Ship N t by sea» (bare med kai). Første tilbud kommer etter ca. 3 min aktiv spilling, deretter hvert 3.–6. aktive minutt. Tilbudet går bort etter 45 s, og det er bare én om gangen. Tidtakerne står stille når spilleren er inaktiv eller borte.
- **Produktet** hentes fra det verket faktisk selger nå (et glidende 3-minutters salgsvindu per varenøkkel, uten slagg), så nye produkter fra nye eraer virker uten endringer. N er 1,3–1,9 × det som selges av varen på M minutter (rush 1,25–1,5).
- **Belønning:** S.rate × 240–360 s i penger pluss +1 omdømme (S.rep). Pengene telles mot Nytt verk, men mates ikke inn i S.rate (da ville offline-betalingen blitt blåst opp). Omdømme gir +2 % på grunnprisen (repK() i BASEP) per poeng, med avtagende effekt etter 20. Det beholdes ved Nytt verk og vises på belønningskortet og i menyens statistikk. Mislykket kontrakt gir en stille toast og ingen straff.
- **UI:** tilbudskort med Accept/Decline og en tidslinje, en liten fremdriftspille (vare, x/N t, tid) og et belønningskort med myntlyd og konfetti. På stående skjerm ligger det under målbaren, og kameraet flytter mannen ned så han og rutene nær ham ikke dekkes. På lav og bred skjerm ligger det i kolonnen til venstre for målbaren, og tekstene i verden flytter seg unna. Alle tall står i CT_CFG øverst i fila.
- **Kroker i delte filer:** BASEP ×repK() (1_core) · ctSold() i sell() og omdømmet i keep i doPrestige (3_sim) · ctTick() i update, kameraforskyvning, HUDM.top og ctStats() i menyen (4_game) · etikettpasset unngår kortet (5_draw) · `ct` i testkroken (6_main).
- **Tester:** `tests/contracttest.js` (node) og `tests/contractshot.js` (Playwright, 390×844 og 874×402).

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
