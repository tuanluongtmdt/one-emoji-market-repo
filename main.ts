// One Emoji for the Market Today — make.fun entry
// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// Writes exactly one emoji to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one melting face (U+1FAE0 MELTING FACE).
// Written as a Unicode escape so the source stays plain ASCII and the
// emoji survives any editor or transport that mangles non-ASCII text.
// Why this emoji: the market melted down this week — BTC crashed toward
// $42k after the post-quantum warning sell-off, and prices across the
// board sagged like a face losing its shape. One 🫠 says it all; no
// caption, no ticker, no commentary needed.
const LINE = "\u{1FAE0}";

const MAX_CHARS = 280;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(LINE);

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (chars > MAX_CHARS) {
  throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS}-char limit`);
}
if (chars !== 1) {
  // The brief is ONE emoji: a second character, a caption, or a stray
  // combining mark would all break the entry.
  throw new Error(`entry must be exactly one emoji (1 code point), got ${chars} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must contain exactly the line,
// byte for byte, still a single line within the limit.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the entry line");
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("read-back shows a multi-line entry");
}
console.log(`Verified read-back: ${backChars} chars, single line, exact match`);
