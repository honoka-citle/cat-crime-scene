import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a fluffy grey cat caught at its own
// crime scene: evidence markers, chalk cat outline, shredded toilet
// paper on its ear, 1024x1024 JPEG content in entry.png — to the
// output directory for judging. Every marker points at the suspect.
// Deterministic: same bytes out on every run.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
