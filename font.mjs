// 5x7 bitmap font, drawn by this program. Each glyph is 7 rows; each row is a
// 5-bit number, bit 4 (16) the leftmost pixel. Lowercase sits on rows 2-6 so
// ascenders and descenders read. Text is rendered by scaling each font pixel
// by an integer factor, which keeps every edge crisp at any size.
export const FONT = {
  ' ': [0, 0, 0, 0, 0, 0, 0],
  '!': [4, 4, 4, 4, 4, 0, 4],
  '"': [10, 10, 10, 0, 0, 0, 0],
  '#': [10, 10, 31, 10, 31, 10, 10],
  '$': [4, 15, 18, 14, 5, 30, 4],
  '%': [25, 25, 2, 4, 8, 19, 19],
  '&': [12, 18, 18, 4, 21, 18, 13],
  "'": [4, 4, 8, 0, 0, 0, 0],
  '(': [2, 4, 8, 8, 8, 4, 2],
  ')': [8, 4, 2, 2, 2, 4, 8],
  '*': [0, 10, 14, 31, 14, 10, 0],
  '+': [0, 4, 4, 31, 4, 4, 0],
  ',': [0, 0, 0, 0, 12, 12, 8],
  '-': [0, 0, 0, 14, 0, 0, 0],
  '.': [0, 0, 0, 0, 0, 12, 12],
  '/': [1, 1, 2, 2, 4, 8, 16],
  '0': [14, 17, 19, 21, 25, 17, 14],
  '1': [4, 12, 4, 4, 4, 4, 14],
  '2': [14, 17, 1, 2, 4, 8, 31],
  '3': [30, 1, 1, 14, 1, 1, 30],
  '4': [2, 6, 10, 18, 31, 2, 2],
  '5': [31, 16, 30, 1, 1, 17, 14],
  '6': [14, 16, 16, 30, 17, 17, 14],
  '7': [31, 1, 2, 2, 4, 4, 4],
  '8': [14, 17, 17, 14, 17, 17, 14],
  '9': [14, 17, 17, 15, 1, 1, 14],
  ':': [0, 12, 12, 0, 12, 12, 0],
  ';': [0, 12, 12, 0, 12, 12, 8],
  '=': [0, 0, 31, 0, 31, 0, 0],
  '?': [14, 17, 1, 2, 4, 0, 4],
  '@': [14, 17, 23, 21, 20, 16, 14],
  'A': [14, 17, 17, 31, 17, 17, 17],
  'B': [30, 17, 17, 30, 17, 17, 30],
  'C': [15, 16, 16, 16, 16, 16, 15],
  'D': [30, 17, 17, 17, 17, 17, 30],
  'E': [31, 16, 16, 30, 16, 16, 31],
  'F': [31, 16, 16, 30, 16, 16, 16],
  'G': [15, 16, 16, 19, 17, 17, 14],
  'H': [17, 17, 17, 31, 17, 17, 17],
  'I': [14, 4, 4, 4, 4, 4, 14],
  'J': [7, 4, 4, 4, 4, 18, 12],
  'K': [17, 18, 20, 24, 20, 18, 17],
  'L': [16, 16, 16, 16, 16, 16, 31],
  'M': [17, 27, 21, 21, 17, 17, 17],
  'N': [17, 25, 25, 21, 19, 19, 17],
  'O': [14, 17, 17, 17, 17, 17, 14],
  'P': [30, 17, 17, 30, 16, 16, 16],
  'Q': [14, 17, 17, 17, 21, 18, 13],
  'R': [30, 17, 17, 30, 20, 18, 17],
  'S': [15, 16, 16, 14, 1, 1, 30],
  'T': [31, 4, 4, 4, 4, 4, 4],
  'U': [17, 17, 17, 17, 17, 17, 14],
  'V': [17, 17, 17, 17, 17, 10, 4],
  'W': [17, 17, 17, 21, 21, 27, 17],
  'X': [17, 17, 10, 4, 10, 17, 17],
  'Y': [17, 17, 10, 4, 4, 4, 4],
  'Z': [31, 1, 2, 4, 8, 16, 31],
  '_': [0, 0, 0, 0, 0, 0, 31],
  'a': [0, 14, 1, 15, 17, 17, 14],
  'b': [16, 16, 30, 17, 17, 17, 30],
  'c': [0, 14, 17, 16, 16, 17, 14],
  'd': [1, 1, 15, 17, 17, 17, 15],
  'e': [0, 14, 17, 31, 16, 17, 14],
  'f': [6, 9, 8, 30, 8, 8, 8],
  'g': [0, 15, 17, 17, 15, 1, 14],
  'h': [16, 16, 30, 17, 17, 17, 17],
  'i': [4, 0, 12, 4, 4, 4, 14],
  'j': [2, 0, 6, 2, 2, 2, 24],
  'k': [16, 16, 18, 20, 24, 20, 18],
  'l': [12, 4, 4, 4, 4, 4, 14],
  'm': [0, 0, 26, 21, 21, 21, 21],
  'n': [0, 0, 30, 17, 17, 17, 17],
  'o': [0, 14, 17, 17, 17, 17, 14],
  'p': [0, 0, 30, 17, 17, 30, 16],
  'q': [0, 0, 15, 17, 17, 15, 1],
  'r': [0, 0, 22, 25, 16, 16, 16],
  's': [0, 15, 16, 14, 1, 1, 30],
  't': [8, 8, 30, 8, 8, 8, 6],
  'u': [0, 0, 17, 17, 17, 17, 14],
  'v': [0, 0, 17, 17, 17, 10, 4],
  'w': [0, 0, 17, 21, 21, 21, 10],
  'x': [0, 0, 17, 10, 4, 10, 17],
  'y': [0, 0, 17, 17, 15, 1, 14],
  'z': [0, 0, 31, 2, 4, 8, 31],
};

// One glyph is 5 units wide plus 1 unit of space, 7 units tall.
export const GLYPH_W = 5;
export const GLYPH_H = 7;

/** Width in pixels of `text` at integer scale `s` (no trailing space). */
export function textWidth(text, s) {
  if (!text) return 0;
  return text.length * 6 * s - s;
}

/** Draw `text` with its top at (x, y). `px(x, y, color)` sets one pixel. */
export function drawText(px, text, x, y, s, color) {
  let cx = x;
  for (const ch of text) {
    const g = FONT[ch] ?? FONT[' '];
    for (let r = 0; r < 7; r++) {
      const row = g[r];
      for (let c = 0; c < 5; c++) {
        if (row & (16 >> c)) {
          for (let dy = 0; dy < s; dy++) {
            for (let dx = 0; dx < s; dx++) px(cx + c * s + dx, y + r * s + dy, color);
          }
        }
      }
    }
    cx += 6 * s;
  }
}

/** Greedy word wrap of `text` into lines no wider than `maxW` pixels at scale `s`. */
export function wrapText(text, maxW, s) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? line + ' ' + w : w;
    if (textWidth(next, s) <= maxW || !line) line = next;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draw `text` centred on `cx` with its top at `y`. */
export function drawTextCentred(px, text, cx, y, s, color) {
  drawText(px, text, cx - Math.floor(textWidth(text, s) / 2), y, s, color);
}
