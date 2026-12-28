// Puts the Rubik font (SIL OFL, src/fonts/) into the page instead of loading it from Google Fonts:
// works offline in the apps and sends nothing to Google.   node tools-fonts.mjs <file.html>   (build.sh runs it)
import fs from 'node:fs';
const f = process.argv[2];
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
let css = '/* Rubik 500/700/800 (SIL Open Font License 1.1, src/fonts/OFL-Rubik.txt) */\n';
const CYR = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116';/* Russian: only decoded when a text uses it */
for (const w of [500, 700, 800]) for (const [sub, range] of [['cyrillic', CYR], ['latin-ext', EXT], ['latin', LAT]]) {
  const b = fs.readFileSync(new URL(`./src/fonts/rubik-${sub}-${w}-normal.woff2`, import.meta.url)).toString('base64');
  css += `@font-face{font-family:'Rubik';font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b}) format('woff2');unicode-range:${range}}\n`;
}
let h = fs.readFileSync(f, 'utf8');
const n = h.split('<!--@RUBIK-->').length - 1;
if (n !== 1) { console.error(`tools-fonts: expected one <!--@RUBIK--> in ${f}, found ${n}`); process.exit(1); }
fs.writeFileSync(f, h.replace('<!--@RUBIK-->', () => '<style>' + css + '</style>'));
