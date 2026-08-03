# Font sources

Build-time sources for `plugins/subset-fonts.ts`. Nothing here ships to
production — the plugin cuts charset-scanned WOFF2 subsets into `src/fonts/`
and only those are served. The deployment carries the required license and
copyright notice at `/fonts/LICENSE-ChillRoundGothic-OFL.txt`.

## Chill Round Gothic 寒蝉圆黑 — the site's single typeface

- Files: `ChillRoundGothic_{Regular,Medium,Bold,Heavy}.otf`
  (weights 400 / 500 / 700 / 900)
- Source: https://github.com/Warren2060/ChillRoundGothic (v3.750)
- License: SIL OFL 1.1 — see `LICENSE-ChillRoundGothic-OFL.txt`. The reserved
  font names are "Source" and "ChillRounded"; the shipped family name
  "Chill Round Gothic" contains neither, so subsets keep the family name.

Maple Mono (OFL) serves code containers only and ships from its `@fontsource`
npm package; its license lives in `node_modules/@fontsource/maple-mono`.

Earlier iterations used Noto Serif/Sans SC, 霞鹜新致宋 Screen and LXGW WenKai;
all were removed on 2026-08-02 when the site moved to a single-typeface system.
