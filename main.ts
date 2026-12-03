// Name the Final Boss — make.fun entry
// Writes one short original video-game final-boss name to /output/entry.txt.
// The name is hardcoded deterministically: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Vexmar the Unmade";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME + "\n", "utf8");
