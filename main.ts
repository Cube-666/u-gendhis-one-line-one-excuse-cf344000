// One Line, One Excuse — make.fun bounty entry.
// Writes a single funny sentence (at most 200 characters) excusing
// another delay of a game studio's biggest game to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 200;
const OUTPUT_PATH = "/output/entry.txt";

// The whole entry: one sentence, no setup, no lists. It is phrased as a
// sober studio statement that quietly falls apart — the delay is blamed
// on the motion-capture horse, which has seen the ending, refused its
// NDA, and started talking to the press.
const EXCUSE =
  "We are delaying our biggest game again because our motion-capture horse has seen the ending, refused to sign its NDA, and is now giving interviews.";

function validateExcuse(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_CHARACTERS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (line.trim() !== line) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  // One sentence only: it must end with a full stop and contain no other
  // sentence-ending punctuation that would split it into two sentences.
  if (!line.endsWith(".")) {
    throw new Error("entry must be one complete sentence ending in a full stop");
  }
  const innerEnders = line.slice(0, -1).match(/[.!?]/g);
  if (innerEnders !== null) {
    throw new Error("entry must be a single sentence, not several");
  }
  if (/\t| {2,}/.test(line)) {
    throw new Error("entry line must use single spaces only");
  }
}

function main(): void {
  validateExcuse(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
  console.log(EXCUSE);
}

main();
