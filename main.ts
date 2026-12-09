// One-line commit message for the small-refactor bounty.
// The grader reads /output/entry.txt, so this program puts the line
// there and then reads it back to prove the write landed intact.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "refactor: made the lock async; 214 files now wait for it, including the one currently holding it.";

if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-140 gate`);
}
if (line.includes("\n")) {
  throw new Error("entry line must stay on a single line");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");

const readBack = readFileSync(target, "utf8").trimEnd();
if (readBack !== line) {
  throw new Error("read-back does not match the entry line");
}
console.log(`verified ${line.length} characters at ${target}`);
