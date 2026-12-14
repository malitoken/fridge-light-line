// The fridge light's 3 a.m. testimony, entry writer.
// Why this line works: the light narrates like a witness who has seen
// this exact crime before. The leftover is specific and incriminating
// (a sister's labeled tiramisu, eaten from the tub), the excuse is the
// classic mid-bite mumble about "evening it out", and the blame is
// pre-assigned to Dad at breakfast. The last clause turns it: Dad
// doesn't even like coffee, so the frame-up was doomed before the
// spoon went in — and the light knew it the whole time.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fridgeLine =
  "3 a.m., you're eating your sister's labeled tiramisu from the tub, whispering 'just evening it out' — at breakfast you'll blame Dad, who doesn't like coffee.";
const fridgeLimit = 160;

// The gate counts characters, so spread into code points before measuring.
const fridgeCount = [...fridgeLine].length;
if (fridgeCount < 1 || fridgeCount > fridgeLimit) {
  throw new Error(
    `fridge line has ${fridgeCount} code points, outside 1..${fridgeLimit}`,
  );
}
if (fridgeLine.includes("\n") || fridgeLine.includes("\r")) {
  throw new Error("fridge line must stay on one line, like light under the door");
}
if (fridgeLine.trim() === "") {
  throw new Error("fridge line is whitespace-only; the light saw more than that");
}
// Revised after the first local run (157/160): the entry itself is final,
// so harden the writer instead. Leading/trailing whitespace would be
// invisible in entry.txt yet still count against the tight 160 limit,
// and a tab or double space would read as a typo in a one-line gate.
// Reject those shapes explicitly rather than silently trimming, so any
// future edit to the line has to be deliberate and re-counted.
if (fridgeLine !== fridgeLine.trim()) {
  throw new Error("fridge line must not start or end with whitespace");
}
if (fridgeLine.includes("\t") || fridgeLine.includes("  ")) {
  throw new Error("fridge line must use single spaces, no tabs");
}

const fridgeOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(fridgeOutDir, { recursive: true });
const fridgeEntryPath = join(fridgeOutDir, "entry.txt");
writeFileSync(fridgeEntryPath, fridgeLine, "utf8");
chmodSync(fridgeEntryPath, 0o644);
console.log(`${fridgeLine} (${fridgeCount}/${fridgeLimit} characters)`);
