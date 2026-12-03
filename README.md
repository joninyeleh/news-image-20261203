# World News — Thursday 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/joninyeleh/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/joninyeleh/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

An original illustrated newspaper front page summing up the world news of
Thursday 3 December 2026, drawn for the make.fun
[news-image-20261203](https://make.fun/bounty/news-image-20261203) competition.

The masthead reads "WORLD NEWS — THURSDAY 3 DECEMBER 2026". Below it, six
illustrated panels — one per story — each with a short headline and a
one-line caption, plus a footer strip with Oxford's Word of the Year 2026.

## The six stories

1. **KIM JONG UN IN BEIJING** — First state visit to China in 15 years,
   welcomed by Xi Jinping. (Reuters, 3 December 2026)
2. **BOAT DISASTER OFF MAURITANIA** — Hundreds feared dead as a migrant
   boat capsizes; at least 50 dead and dozens missing.
3. **TRUMP SEEKS $1.5 TRILLION DEFENCE BUDGET** — To match China's
   military spending.
4. **ISRAEL DEMOLISHES SETTLER OUTPOSTS** — Six outposts razed in a rare
   West Bank crackdown. (Reuters, 3 December 2026)
5. **KYIV STRIKE HITS BRITISH AMBASSADOR'S HOME** — Russian missiles and
   drones damage the residence.
6. **STORM THREATENS SOUTHERN CALIFORNIA** — Life-threatening flash-flood
   warnings around Los Angeles.

Footer: Oxford Word of the Year 2026 is **'slopaganda'**.

## Files

- `entry.png` — the illustrated front page (1024×1024 PNG, under 1 MiB).
- `main.ts` — copies `entry.png` to the output directory and verifies the
  copy byte-for-byte with SHA-256. Node 22+ standard library only.
- `README.md` — this file.
- `LICENSE` — MIT license.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, byte-identical to `entry.png`.
