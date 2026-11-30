// News-image entry (Node 22, standard library only): draws the front page for
// Sunday 29 November 2026 and writes it to /output/entry.png. The drawing is
// deterministic, so every run writes the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { renderFrontPage } from './draw.mjs';
import { encodePNG } from './png.mjs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const { width, height, rgb } = renderFrontPage();
const png = encodePNG(width, height, rgb);
const outFile = join(outDir, 'entry.png');
writeFileSync(outFile, png);

// The gate's limits: a whole PNG of at most 1 MiB and 1024 by 1024 pixels.
// This program only reports them; the gate itself decides.
const bytes = statSync(outFile).size;
const problems: string[] = [];
if (bytes > 1048576) problems.push(`picture cap: entry.png is ${bytes.toLocaleString('en-US')} bytes (max 1,048,576)`);
if (width > 1024 || height > 1024) problems.push(`picture cap: entry.png is ${width}x${height} pixels (max 1024x1024)`);
if (problems.length) {
  console.error(`main.ts: wrote entry.png (${bytes.toLocaleString('en-US')} bytes, ${width}x${height} pixels), but the gate refuses it:`);
  for (const p of problems) console.error(`  ${p}`);
} else {
  console.log(`main.ts: wrote entry.png (${bytes.toLocaleString('en-US')} bytes, ${width}x${height} pixels)`);
}
