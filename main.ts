// One Line: The Funniest Excuse for Being Late — make.fun entry.
// Writes the one-line excuse to /output/entry.txt as required.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "Traffic was fine; I sat in the parking lot for 20 minutes finishing, out loud, an argument I'd already won in the shower.";

if ([...excuse].length > 200) throw new Error("over 200 characters");

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, excuse + "\n", "utf8");
}
try { writeEntry("/output/entry.txt"); }
catch { writeEntry(join(process.cwd(), "output", "entry.txt")); }
console.log(excuse);
