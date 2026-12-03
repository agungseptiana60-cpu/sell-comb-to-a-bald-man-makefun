// Entry program for the make.fun bounty
// "Sell a Comb to a Bald Man in One Line"
// (u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).
//
// The entry is a single sales line, at most 199 characters.
// The judge weighs, in order: the pitch must sell something
// absurd to the person who needs it least; conviction, so it
// reads like a real offer with a thing, a price and a nudge;
// comic timing, with the laugh landing in the last few words;
// originality, so the pair must not be the comb and the bald
// man retold; and economy, with no warm-up or filler.
//
// The grader runs this program and reads the one line it
// writes to entry.txt in the output directory. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft spent its punch on "stay dry in
// the rain" and then trailed off into a money-back promise.
// The revision keeps the same absurd pair but plays it dead
// straight to the end: a real offer ($12, clip it to the
// bowl), then the fish swimming through a thunderstorm, and
// the laugh lands only in the last few words — without ever
// getting wet. No comb, no bald man, no warm-up.
// 146 characters, one line.
export const ENTRY_LINE =
  "For $12, this umbrella keeps your goldfish perfectly dry — clip it to the bowl, and watch it swim through a thunderstorm without ever getting wet.";

// Gate: the sealed scorer only judges UTF-8 text of 1 to 199
// characters, so refuse to write anything outside that range.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${ENTRY_LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
