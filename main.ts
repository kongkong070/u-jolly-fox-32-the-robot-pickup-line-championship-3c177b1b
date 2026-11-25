import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Robot Pickup Line Championship — one pickup line, at most 200
// characters, in the voice of a robot trying to charm someone.
// The joke grows out of being a machine: ten thousand simulations,
// all that compute, and the robot still just says "hi" — still buffering.
// Unexpected turn, every word earns its place, charming not creepy.

const ENTRY =
  "I ran ten thousand simulations of the perfect first line. " +
  "Every single one ended with me just saying hi. I'm still buffering.";

export function validate(entry: string): void {
  if (typeof entry !== "string") {
    throw new Error("entry must be a string");
  }
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  // The entry is written byte-for-byte, no trailing newline: the gate
  // counts characters, so the file must hold exactly the line, nothing else.
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // Never rmSync the output dir itself: the grader bind-mounts /output.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${[...ENTRY].length} chars)`);
}

main();
