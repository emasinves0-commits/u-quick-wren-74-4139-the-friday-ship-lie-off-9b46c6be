import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie that pushes the button is statistical self-hypnosis: three clean
// Fridays get promoted into evidence, and the fourth ship stops being a
// gamble. It becomes an obligation — the streak must be honored, the way
// a methodology would demand. The smug rigor of "sample size" is the voice
// a tired shipper actually thinks in at 4:58, and the punch lands last.
const ENTRY =
  "Three for three on Fridays. The fourth ship is just honoring the sample size.";

const FILE_NAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const MAX_CHARS = 140;

// Throws unless the text is 1-MAX_CHARS characters, not only whitespace,
// and has no trailing newline. Returns the text unchanged.
function guard(text: string): string {
  // The house gate counts characters, not bytes: 1-140 UTF-8 characters.
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain non-whitespace characters");
  }
  if (/[\r\n]$/.test(text)) {
    throw new Error("entry must not end with a newline (CR or LF)");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, FILE_NAME), guard(ENTRY), "utf8");
