# Languages in Molten Mill Idle

One file per language, `src/lang/<code>.js`: the English text on the left, yours on the right (same idea as in Crusher Run).
A text without a translation is shown in English. English itself never goes through any of this.

## Adding or finishing a language
1. `node tools-lang.mjs --new pl` writes `src/lang/pl.js` with every text and an empty translation. Run again later it adds only what is new, at the end.
2. Fill in the head, then the texts. `// …` after a line is the Norwegian source: it often shows which meaning a short word has. `/* max N */` = letters that fit.
3. `node tools-lang.mjs --check pl` until it says 0 errors (read the notes too).
4. `sh build.sh`, then `node tests/langscan.js index.html pl` (page errors) and `node tests/langshot.js pl /tmp/shots` (pictures on small phones). Shorten the words first.
5. A new language also goes in `ORDER` in tools-lang.mjs. Another alphabet needs its letters in `src/fonts` + tools-fonts.mjs (now: Latin, Latin extended, Russian).

When English texts have changed: `sh build.sh && node tests/langkeys.js`, then `--new` for every language.

## The head
| | |
|---|---|
| `name` | the language's own name; `(Beta)` is added by `beta:true` |
| `dec`, `tho` | decimal sign and thousands separator (a space must be the no-break space `'\u00a0'`) |
| `plural` | `'one'` (de es it pt: 1 / the rest), `'one2'` (fr: 0 and 1 / the rest), `'none'` (tr), `'pl'`, `'ru'` (one, few, many; a 4th form for fractions if needed) |
| `keepCaps` | `true` in German: names keep their capital inside a sentence |
| `forms` | words in another case, keyed by YOUR word: `forms:{gen:{'сталь':'стали'}}`, asked for as `{0:gen}` |
| `units` | only when units are written in other letters: `{t:'т',min:'мин',h:'ч',s:'с',kg:'кг',km:'км',m:'м',kWh:'кВт·ч',MWh:'МВт·ч',MW:'МВт',kW:'кВт',MVA:'МВА'}`. Used for numbers the game writes itself; inside a text you write the unit yourself |

## Texts
- `{0}` `{1}` are filled in by the game: numbers (already in your format, with `$`), or names that are translated on their own, in the dictionary form. All of them must be there, in any order. A number that needs a word: `{0} {0|день|дня|дней}`. Where a name inside a sentence would need another case or gender, write around it (a colon, a dash, brackets).
- Tags (`<b>`, `<br>`) stay, same number. `·` stays. No line breaks. `\u00ad` = where a long word may break (names on the buy pads: two lines of about 12 letters).
- `'='` = the same as in English.
- The same English text for two things that need different words: add a line `'@<Norwegian source>@<English>':'…'`, e.g. `'@TRYKK@TAP':'TOQUE'` beside `'TAP'` = tapping steel. `node tools-lang.mjs --keys` shows the sources (`by`).
- Numbers written in a text: in your format.

## Style
- Informal (você, du, tú, tu, ty, ты, sen), short, plain, friendly. Say what the player does and what happens. No exclamation marks that are not in the English. No dashes that make it longer.
- The words of the trade as steelworkers and textbooks in your language say them: blast furnace, converter, open hearth, electric arc furnace, ladle, ladle furnace, tundish, continuous caster, billet, ingot, mould, slag, scrap, hot metal, pig iron, rebar, wire rod, mesh, rolling mill, reheating furnace, cooling bed, tapping. "Heat" is one batch of steel (pt corrida, de Schmelze/Charge, es colada, fr coulée, it colata, pl wytop, ru плавка, tr döküm), never warmth. "Tap" on a phone and "tap" steel are two words. "Mothballed" = shut down and kept. Write your choices in the comment at the top of the file and use the same word everywhere.
- Signs and labels in capitals are painted on the plant: short. Buttons: short, a verb.
- A button or menu a text mentions must have exactly that button's name in your language.
- `$` stays in front of the number. Names stay: Molten Mill, Studio.grane, App Store, Google Play, the planets Ilmen, Verdi, Glacia, Vulcan, Prisma, Aurum. Eras' years stay. Earth, Mars and the Moon in your language.
- No reference to a country, a real company, a real place or a brand.

## How it works
`tools-lang.mjs` packs the files into the page: the English keys once, then a list of values per language. `src/1i_i18n.js`: `t_('Norwegian key')` → English → the language; `tx('English text')` for texts written in English in the code; `langTab()` for data tables. New texts must go through one of them: `node tests/langscan.js index.html zz` lists what does not.
The first start takes the phone's first language when the game has it, otherwise English. The choice is in Settings → Language, kept on the phone (`molten.lng`), not in the save. Statistics (only for players who said yes): `lang` in every start/minute row, and an event `lang` {lang, phone, picked} per start and on every change.
Not translated by the game: the stores' and Google's own windows, privacy.html, the store pages.
