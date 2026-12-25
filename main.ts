import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "Sorry I'm late — my calendar invited me to 'commute', then my train joined remotely from the wrong station.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.length > 160) {
  throw new Error(`Entry exceeds 160 characters: ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
