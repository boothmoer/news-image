// Front-page renderer: draws the world news of Sunday 29 November 2026 as a
// 1024x1024 newspaper front page, entirely from code (no images, no network).
// Every story below was reported on 29 November 2026.
import { drawText, drawTextCentred, textWidth, wrapText } from './font.mjs';

export const WIDTH = 1024;
export const HEIGHT = 1024;

// Palette: newsprint white, near-black ink, signal red, deep blue.
const PAPER = [255, 255, 255];
const INK = [17, 17, 17];
const RED = [200, 16, 46];
const BLUE = [11, 61, 145];
const DECK = [64, 64, 64];
const RULE = [200, 200, 200];
const WHITE = [255, 255, 255];

// ---- canvas ---------------------------------------------------------------
function createCanvas(w, h) {
  const data = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    data[i * 3] = PAPER[0];
    data[i * 3 + 1] = PAPER[1];
    data[i * 3 + 2] = PAPER[2];
  }
  const px = (x, y, c) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const o = (y * w + x) * 3;
    data[o] = c[0];
    data[o + 1] = c[1];
    data[o + 2] = c[2];
  };
  return { w, h, data, px };
}

function fillRect(cv, x, y, w, h, c) {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) cv.px(i, j, c);
}

function hline(cv, x0, x1, y, t, c) {
  for (let j = y; j < y + t; j++) for (let i = x0; i <= x1; i++) cv.px(i, j, c);
}

function vline(cv, x, y0, y1, t, c) {
  for (let i = x; i < x + t; i++) for (let j = y0; j <= y1; j++) cv.px(i, j, c);
}

// Bresenham line, thickness t (square brush).
function line(cv, x0, y0, x1, y1, t, c) {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  let x = x0;
  let y = y0;
  for (;;) {
    fillRect(cv, x - Math.floor(t / 2), y - Math.floor(t / 2), t, t, c);
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x += sx; }
    if (e2 <= dx) { err += dx; y += sy; }
  }
}

function polyline(cv, pts, t, c) {
  for (let i = 0; i + 1 < pts.length; i++) line(cv, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], t, c);
}

// Filled polygon (scanline fill, integer coordinates).
function fillPoly(cv, pts, c) {
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [, y] of pts) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  for (let y = minY; y <= maxY; y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % pts.length];
      if ((y0 <= y && y1 > y) || (y1 <= y && y0 > y)) {
        xs.push(Math.round(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)));
      }
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = xs[k]; x <= xs[k + 1]; x++) cv.px(x, y, c);
    }
  }
}

// ---- small pictograms (48px box, drawn with thick strokes) -----------------
function iconQuake(cv, x, y, c) {
  // Seismic zigzag over two wave lines.
  polyline(cv, [[x + 2, y + 16], [x + 10, y + 4], [x + 16, y + 26], [x + 24, y + 6], [x + 30, y + 26], [x + 38, y + 10], [x + 46, y + 18]], 4, c);
  polyline(cv, [[x + 2, y + 36], [x + 12, y + 32], [x + 22, y + 38], [x + 32, y + 32], [x + 46, y + 38]], 3, c);
  polyline(cv, [[x + 2, y + 44], [x + 12, y + 40], [x + 22, y + 46], [x + 32, y + 40], [x + 46, y + 46]], 3, c);
}

function iconShield(cv, x, y, c) {
  // Shield outline with a check.
  polyline(cv, [[x + 6, y + 2], [x + 42, y + 2], [x + 42, y + 22], [x + 24, y + 46], [x + 6, y + 22], [x + 6, y + 2]], 4, c);
  polyline(cv, [[x + 14, y + 22], [x + 21, y + 30], [x + 35, y + 12]], 4, c);
}

function iconTanker(cv, x, y, c) {
  // Oil tanker: hull, bow, containers, funnel.
  fillPoly(cv, [[x + 2, y + 28], [x + 46, y + 28], [x + 40, y + 44], [x + 8, y + 44]], c);
  fillRect(cv, x + 6, y + 16, 10, 12, c);
  fillRect(cv, x + 18, y + 18, 10, 10, c);
  fillRect(cv, x + 30, y + 20, 6, 8, c);
  line(cv, x + 40, y + 28, x + 40, y + 16, 3, c);
}

function iconScales(cv, x, y, c) {
  // Scales of justice: post, beam, two pans.
  vline(cv, x + 24, y + 2, y + 44, 3, c);
  hline(cv, x + 6, x + 42, y + 6, 3, c);
  line(cv, x + 8, y + 6, x + 4, y + 20, 2, c);
  line(cv, x + 8, y + 6, x + 12, y + 20, 2, c);
  line(cv, x + 40, y + 6, x + 36, y + 20, 2, c);
  line(cv, x + 40, y + 6, x + 44, y + 20, 2, c);
  fillPoly(cv, [[x + 2, y + 20], [x + 14, y + 20], [x + 8, y + 28]], c);
  fillPoly(cv, [[x + 34, y + 20], [x + 46, y + 20], [x + 40, y + 28]], c);
  hline(cv, x + 16, x + 32, y + 44, 3, c);
}

// ---- content: the day's news, as reported on 29 November 2026 --------------
const LEAD = {
  kicker: 'SPAIN DECIDES',
  head1: 'SPAIN SWINGS RIGHT',
  head2: 'SANCHEZ CONCEDES DEFEAT',
  stat: 'RIGHT-WING BLOC WINS 178 SEATS',
  deck: 'The People\'s Party wins the snap election and can govern with far-right Vox, taking 178 seats and ending eight years of Pedro Sanchez.',
};

const STORIES = [
  {
    kicker: 'EARTHQUAKE', color: BLUE, icon: iconQuake,
    head: ['7.5 QUAKE', 'OFF ALASKA'],
    deck: 'A powerful tremor in the Aleutian Islands brings a tsunami warning.',
  },
  {
    kicker: 'GAZA', color: BLUE, icon: iconShield,
    head: ['ISRAEL BACKS', 'GAZA FORCE'],
    deck: 'Israel approves an international force to disarm Hamas.',
  },
  {
    kicker: 'STRAIT OF HORMUZ', color: BLUE, icon: iconTanker,
    head: ['TANKERS HIT', 'BY MINES'],
    deck: 'Iran says three oil tankers struck mines in the Strait of Hormuz.',
  },
  {
    kicker: 'THE HAGUE', color: BLUE, icon: iconScales,
    head: ['DUTERTE ON', 'TRIAL AT ICC'],
    deck: 'The ex-president, 81, faces trial over drug-war killings.',
  },
];

const BRIEF_1 = 'KIM TO VISIT CHINA - EBOLA PASSES 6,000 - PAKISTAN TROOPS TO SAUDI';
const BRIEF_2 = 'LA QUAKE 5.0, 90+ AFTERSHOCKS - BLACK FRIDAY $13.1BN - MIKE LOVE DIES, 85';

// ---- layout -----------------------------------------------------------------
const M = 36; // side margin
const CW = WIDTH - 2 * M; // 952 content width
const COL_W = 464; // two-column width
const GAP_X = WIDTH - 2 * M - 2 * COL_W; // 24 gutter

function kicker(cv, x, y, label, color, s = 2) {
  const tw = textWidth(label, s);
  const w = tw + 18;
  const h = 7 * s + 12;
  fillRect(cv, x, y, w, h, color);
  drawText(cv.px, label, x + 9, y + 6, s, WHITE);
  return w;
}

function storyBlock(cv, x, y, st) {
  // Kicker + icon on the same row.
  kicker(cv, x, y, st.kicker, st.color, 2);
  st.icon(cv, x + COL_W - 48, y - 4, st.color);
  // Headline, two lines, scale 5.
  drawText(cv.px, st.head[0], x, y + 34, 5, INK);
  drawText(cv.px, st.head[1], x, y + 34 + 40, 5, INK);
  // Deck, scale 3, wrapped to the column.
  const lines = wrapText(st.deck, COL_W, 3);
  lines.forEach((ln, i) => drawText(cv.px, ln, x, y + 34 + 80 + i * 27, 3, DECK));
  return y + 34 + 80 + lines.length * 27;
}

export function renderFrontPage() {
  const cv = createCanvas(WIDTH, HEIGHT);

  // Masthead.
  hline(cv, M, WIDTH - M, 26, 4, INK);
  drawTextCentred(cv.px, 'THE WORLD TODAY', WIDTH / 2, 38, 9, INK);
  hline(cv, M, WIDTH - M, 108, 2, INK);
  drawTextCentred(cv.px, 'SUNDAY, 29 NOVEMBER 2026', WIDTH / 2, 120, 4, RED);
  hline(cv, M, WIDTH - M, 154, 3, RED);

  // Lead story: Spain.
  let y = 172;
  kicker(cv, M, y, LEAD.kicker, RED, 3);
  y += 46;
  drawText(cv.px, LEAD.head1, M, y, 8, INK);
  y += 62;
  drawText(cv.px, LEAD.head2, M, y, 6, INK);
  y += 50;
  drawText(cv.px, LEAD.stat, M, y, 4, RED);
  y += 40;
  const deckLines = wrapText(LEAD.deck, CW, 3);
  deckLines.forEach((ln, i) => drawText(cv.px, ln, M, y + i * 27, 3, DECK));
  y += deckLines.length * 27 + 14;

  // Divider.
  hline(cv, M, WIDTH - M, y, 2, INK);
  y += 16;

  // Two-column rows: Alaska | Gaza, then Hormuz | Duterte.
  const rowTop = y;
  const endA = storyBlock(cv, M, rowTop, STORIES[0]);
  const endB = storyBlock(cv, M + COL_W + GAP_X, rowTop, STORIES[1]);
  const rowEnd = Math.max(endA, endB);
  vline(cv, M + COL_W + GAP_X / 2 - 1, rowTop, rowEnd, 2, RULE);
  y = rowEnd + 12;
  hline(cv, M, WIDTH - M, y, 2, INK);
  y += 16;
  const row2Top = y;
  const endC = storyBlock(cv, M, row2Top, STORIES[2]);
  const endD = storyBlock(cv, M + COL_W + GAP_X, row2Top, STORIES[3]);
  const row2End = Math.max(endC, endD);
  vline(cv, M + COL_W + GAP_X / 2 - 1, row2Top, row2End, 2, RULE);
  y = row2End + 12;
  hline(cv, M, WIDTH - M, y, 2, INK);

  // Footer: the day in brief, white on black.
  const bandY = y + 14;
  fillRect(cv, 0, bandY, WIDTH, HEIGHT - bandY, INK);
  const fy = bandY + 14;
  kicker(cv, M, fy, 'IN BRIEF', RED, 2);
  drawText(cv.px, BRIEF_1, M, fy + 34, 2, WHITE);
  drawText(cv.px, BRIEF_2, M, fy + 58, 2, WHITE);

  return { width: WIDTH, height: HEIGHT, rgb: cv.data };
}
