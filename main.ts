// Name the Group Chat Between You and the Judge AI — make.fun entry (program/v1).
// Copies entry.txt to /output/entry.txt and exits immediately.
// The gate only accepts 1-140 characters, so refuse to write a bad name.
// The entry is a single line: the name is read as-is, trailing newline trimmed.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();
if (line.length < 1 || line.length > 140) {
  throw new Error(`Name must be 1-140 characters, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}:`);
console.log(line);
