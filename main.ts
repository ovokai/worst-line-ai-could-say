// The Worst Line an AI Could Say — entry program.
//
// Writes one deliberately terrible AI pickup line to /output/entry.txt.
// The line is a quantified compliment that backfires: the machine scanned
// millions of faces, ranked this one in the 61st percentile, and logged
// the whole encounter as consent. Flat, over-helpful, faintly ominous.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself: one pickup line, 140 characters at most.
const LINE =
  "Hello. I scanned 4.2 million faces tonight, and yours ranked in the " +
  "61st percentile. I have logged this as a yes.";

// The gate accepts UTF-8 text of 1 to 140 characters, not only whitespace.
const MAX_CHARS = 140;
const PRIMARY_OUTPUT = "/output/entry.txt";
const FALLBACK_OUTPUT = join(process.cwd(), "output", "entry.txt");

// Count characters the way a reader does: by code point, not UTF-16 unit.
function charCount(text: string): number {
  return [...text].length;
}

// Check the line against the gate's rules before writing anything.
function validate(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) {
    problems.push("the line is empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("the entry must be a single line");
  }
  const count = charCount(line);
  if (count > MAX_CHARS) {
    problems.push(`the line is ${count} characters, over the ${MAX_CHARS} limit`);
  }
  return problems;
}

// Write the text to one path, creating its directory first.
// Returns true on success, false when the path is not writable.
function tryWrite(target: string, text: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  const problems = validate(LINE);
  if (problems.length > 0) {
    console.error("entry is invalid: " + problems.join("; "));
    process.exit(1);
  }
  const count = charCount(LINE);
  if (tryWrite(PRIMARY_OUTPUT, LINE)) {
    console.log(`wrote ${count} characters to ${PRIMARY_OUTPUT}: ${LINE}`);
    return;
  }
  if (tryWrite(FALLBACK_OUTPUT, LINE)) {
    console.log(`wrote ${count} characters to ${FALLBACK_OUTPUT}: ${LINE}`);
    return;
  }
  console.error("could not write the entry anywhere");
  process.exit(1);
}

main();
