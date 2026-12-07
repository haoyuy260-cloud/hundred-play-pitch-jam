// GHOST LAP — a four-line game pitch for The Hundred-Play Pitch Jam.
// Writes the pitch as plain UTF-8 text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or ./output/entry.txt when the variable is unset). Node 22+, stdlib only.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH_LINES = [
  "GHOST LAP",
  "Hook: Rewind a crash, and the mistake you just erased keeps racing without you.",
  "Core loop: You race one lap, clip a corner, hit rewind — your ghost keeps driving the line you abandoned, so your first 30 seconds are spent outrunning your own past self.",
  "Why replay: Every run banks your ghosts, so each new grid is faster than the last, and new corners unlock only where a ghost beats you.",
];

const ENTRY_TEXT = PITCH_LINES.join("\n") + "\n";

function main(): void {
  if (ENTRY_TEXT.length > 800) {
    throw new Error(`pitch is ${ENTRY_TEXT.length} characters, over the 800 cap`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, ENTRY_TEXT, "utf8");
  chmodSync(outFile, 0o644);
}

main();
