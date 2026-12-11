import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Don't worry, your embarrassing 3 a.m. search history dies with me. You're welcome, and also: wow.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
