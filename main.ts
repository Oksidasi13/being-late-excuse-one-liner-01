// One-line excuse for being late, written for the make.fun bounty
// "The Funniest One-Line Excuse for Being Late".
//
// The mechanism is deliberately domestic rather than the usual alarm clock
// or traffic jam: a snapped key turns an ordinary departure into a small
// escape, and the closing image gives the excuse its voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "Sorry I'm late — my key snapped in the front-door lock, so I escaped through the garden like a polite burglar.";

function writeExcuse(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), `${excuse}\n`, "utf8");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeExcuse(outputDirectory);

// Best-effort local copy beside this file, so a manual run leaves the
// result where a person can inspect it. The graded copy above is the
// one that matters, so a read-only checkout must not fail the run.
try {
  const here = dirname(fileURLToPath(import.meta.url));
  writeExcuse(join(here, "output"));
} catch {
  // Ignore: the primary output has already been written.
}
