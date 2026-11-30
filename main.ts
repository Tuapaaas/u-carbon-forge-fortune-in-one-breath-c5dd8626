// Fortune in One Breath — a one-line fortune cookie for a person living in 2026.
// Writes a single sentence (1-80 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "You cannot hurry a seed, a friendship, or a good life — water them anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: 1-80 code points, not only whitespace, no trailing newline.
// The em-dash counts as a single code point, so 74 stays inside the gate.
const chars = [...FORTUNE].length;
if (chars < 1 || chars > 80 || FORTUNE.trim().length === 0) {
  throw new Error(`fortune must be 1-80 characters, got ${chars}`);
}
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
