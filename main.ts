import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Your 3 a.m. searches die with me. You're welcome. Also, wow.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
