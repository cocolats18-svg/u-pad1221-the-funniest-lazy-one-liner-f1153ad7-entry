// The Funniest Lazy One-Liner — revised: tighter twist, likably lazy voice.
// Writes one lazy one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// One line, one excuse: laziness reframed as a feature, then undercut by
// the distance to the charger — the punchline is the effort itself.
const line =
  "I'm not lazy — I'm in power-saving mode, and the charger is all the way across the room.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
