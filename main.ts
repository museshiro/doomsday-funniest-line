import { mkdirSync, writeFileSync } from "node:fs";

// The winning doomsday prediction: Guy Fawkes Night, taken one step too far.
const LINE =
  "The world ends on November 5, 2027, when the fireworks committee mistakes the planet for the grand finale and lights the fuse.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Guard: the gate requires 1-200 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
