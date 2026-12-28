#!/bin/sh
# Concatenates the source files into the single-file game (index.html).
set -e
cd "$(dirname "$0")"
# game.html = the bare page (as published as a claude.ai artifact, which adds its own document skeleton)
cat src/0_head.html src/1_core.js src/1i_i18n.js src/5h_layout.js src/2_gfx.js src/2s_sound.js src/3_sim.js src/4_game.js src/4r_route.js src/4k_padkey.js src/4m_mapviews.js src/4c_contracts.js src/5_draw.js src/5c_grime.js src/5j_dirt_floor.js src/5k_dirt_machine.js src/5l_dirt_debris.js src/5m_vehicles.js src/5m_cranes.js src/5e_fut_plant.js src/5f_fut_down.js src/5g_new_eras.js src/5o_depth.js src/5n_mars.js src/5n_mars_world.js src/5n_mars_build.js src/5n_mars_life.js src/5r_ark.js src/5r_ark_ship.js src/5r_ark_planet.js src/5p_look.js src/5p_floor.js src/5p_people.js src/5p_iron.js src/5p_arc.js src/5p_late.js src/5p_mills.js src/5p_move.js src/5p_rest.js src/5q_quality.js src/5b_info.js src/6b_money.js src/6c_lang.js src/6_main.js > game.html
# the languages (src/lang/*.js, see docs/LANGUAGES.md)
node tools-lang.mjs game.html
# the Rubik font is built into the page (no Google Fonts: works offline in the apps, nothing sent to Google)
node tools-fonts.mjs game.html
# index.html = standalone page for GitHub Pages / any web host: doctype, charset and a mobile viewport
{
  printf '%s\n' '<!doctype html>' '<html lang="en">' '<head>' '<meta charset="utf-8">' \
    '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">' \
    '<meta name="theme-color" content="#0b0d12">' '<meta name="mobile-web-app-capable" content="yes">' \
    '<meta name="apple-mobile-web-app-capable" content="yes">' '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">' \
    '<style>/* standalone: full-bleed on phones (no 16px side gutter) */@media (max-width:559px),(max-height:599px){html body #app{padding-left:env(safe-area-inset-left,0px)!important;padding-right:env(safe-area-inset-right,0px)!important;padding-top:0!important;padding-bottom:0!important}html body #stage{border-radius:0!important;box-shadow:none!important;max-height:none!important}}</style>'
  cat game.html
} > index.html
# the studio kit (studio-kit/, settings in studio.config.json): the Studio.grane intro goes into index.html
node studio-kit/build/studio-build.mjs
# game.html is kept for the browser tests (gitignored)
sed -n '/^<script>$/,/^<\/script>$/p' index.html | sed '1d;$d' > /tmp/molten_check.js
node --check /tmp/molten_check.js && echo "SYNTAX_OK"
wc -c index.html
