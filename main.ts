// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
//
// Entry: a single-sentence museum wall card, written by this program to
// $MAKEFUN_OUTPUT_DIR/entry.txt. One ordinary 2026 household object, explained
// straight-faced to readers in the year 3026: a Wi-Fi router, and the one
// repair ritual every household knew by heart.
//
// Run with Node 22: `node main.ts` (the grader runs Node 22.23.4).
// Writes only to MAKEFUN_OUTPUT_DIR (default /output). No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard itself: one sentence, deadpan museum-label voice.
// Specifics a real 2026 household knew: the blinking box behind the
// television, the whole household's internet passing through it, and the
// universal repair of unplugging it for ten seconds and plugging it back in.
const PLACARD =
  "Wi-Fi router, 2026: a small blinking box kept behind the television, " +
  "through which a household's entire internet passed, and which was repaired, " +
  "without exception, by unplugging it for ten seconds and plugging it back in.";

// The gate allows 1 to 280 characters; fail loudly instead of shipping
// an invalid entry.
if (PLACARD.length < 1 || PLACARD.length > 280) {
  throw new Error(`placard is ${PLACARD.length} characters, outside 1-280`);
}
if (PLACARD.trim() !== PLACARD || /\n/.test(PLACARD)) {
  throw new Error("placard must be a single line with no surrounding whitespace");
}
// One sentence: exactly one sentence-ending mark, at the very end.
const stops = PLACARD.match(/[.!?]/g) ?? [];
if (stops.length !== 1 || !PLACARD.endsWith(".")) {
  throw new Error("placard must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
