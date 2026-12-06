import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie that pushes the button is not optimism about the code. It is the
// paperwork that already escaped: the release notes went out claiming a
// clean Friday ship, so the deploy stops being the risk. Retracting the
// announcement becomes the incident, and shipping becomes damage control.
const ENTRY =
  "The release notes already say 'shipped Friday, zero downtime' — unpublishing them now would be the real incident.";

const FILE_NAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const MAX_CHARS = 140;

// Throws unless the text is 1-MAX_CHARS characters, not only whitespace,
// and has no trailing newline. Returns the text unchanged.
function guard(text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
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
