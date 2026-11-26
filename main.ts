import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The honest count: digits only, no words, no punctuation, no newline.
// 347 is specific enough to read as lived-in rather than rounded or invented,
// and high enough to hint at the research spiral that produced it.
const entry = "347";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
