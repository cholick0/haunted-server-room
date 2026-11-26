// Funniest Sign on a Haunted Server Room Door — make.fun entry.
// Writes one funny sign line (1-120 chars, one line) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";

const SIGN =
  "CAUTION: The ghost in rack 7 reboots the servers at 3 a.m. and never files a ticket.";

function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(SIGN);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, SIGN, "utf8");
  const back = readFileSync(OUT_PATH);
  if (!back.equals(Buffer.from(SIGN, "utf8"))) {
    throw new Error("read-back mismatch: bytes differ from entry");
  }
  console.log(`wrote ${[...SIGN].length} chars: ${SIGN}`);
}

main();
