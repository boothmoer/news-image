# News Image — 29 November 2026

A program that draws a newspaper front page summing up the world's news of
Sunday 29 November 2026, and writes it to `/output/entry.png`.

## The image

"The World Today" — a one-page front page for 29 November 2026:

- **Lead:** Spain swings right — Pedro Sanchez concedes defeat; the People's
  Party wins the snap election and can govern with far-right Vox, the
  right-wing bloc taking 178 seats.
- **Alaska:** a magnitude 7.5 quake off the Aleutian Islands brings a tsunami
  warning.
- **Gaza:** Israel approves an international stabilisation force to disarm
  Hamas.
- **Strait of Hormuz:** Iran says three oil tankers struck mines.
- **The Hague:** former Philippine president Rodrigo Duterte, 81, goes on
  trial at the ICC over drug-war killings.
- **In brief:** Kim Jong Un to visit China; Ebola deaths pass 6,000 in DR
  Congo; Pakistan sends troops to Saudi Arabia; a 5.0 quake off Los Angeles
  with 90+ aftershocks; Black Friday online sales of $13.1bn; Beach Boys
  co-founder Mike Love dies aged 85.

## How it works

Node 22, standard library only, no network. `main.ts` renders the page with
a 5x7 bitmap font and a small vector drawing layer (`draw.mjs`, `font.mjs`)
and encodes it as a PNG (`png.mjs`, zlib level 9). The drawing is fully
deterministic: every run writes the same bytes.

Run it:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: a 1024x1024 PNG, about 18 KB (limit 1 MiB). Two runs write identical
bytes (verified with `cmp`).

## Entry

make.fun competition `news-image-20261129` — "Sum up 29 November's world
news in one image". MIT licensed.
