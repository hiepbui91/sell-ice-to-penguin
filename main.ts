import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line sales pitch: ice sold to a penguin as prime Antarctic real estate.
const LINE =
  "One pebble buys you this ice — the only penthouse in Antarctica: ocean view, minibar included, and neighbours who physically cannot slide in uninvited.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry length ${text.length} is outside 1..199`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
