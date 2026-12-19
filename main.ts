import * as fs from "node:fs";
import * as path from "node:path";

// Cold brew concentrate formula, kept inside the 180-character gate.
// Ratio 1:4.5 by weight, fines sifted out first so the steep stays clean.
const entryText =
  "100g coarse grounds + 450g water (1:4.5); steep 18h cold, strain mesh then paper, dilute 1:1. Secret: Sift out fines before steeping to prevent bitterness.";

const outputPath = process.env.ENTRY_OUT || "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function fail(message) {
  throw new Error(message);
}

if (entryText.length < MIN_CHARS) {
  fail("entry text is empty");
}
if (entryText.length > MAX_CHARS) {
  fail(
    "entry text is " + entryText.length + " chars, over the " + MAX_CHARS + " limit",
  );
}

// The formula must carry every load-bearing detail: both weights, the
// ratio, the steep time, the two-stage strain, the dilution, and the
// sift-the-fines secret. Check before writing so a broken entry never
// reaches the output file.
const requiredParts = ["100g", "450g", "1:4.5", "18h", "mesh then paper", "1:1", "Sift out fines"];
if (entryText.includes("\n") || entryText.includes("\r")) {
  fail("entry text must be a single line");
}
if (entryText !== entryText.trim()) {
  fail("entry text must not have leading or trailing whitespace");
}
for (const part of requiredParts) {
  if (!entryText.includes(part)) {
    fail("entry text is missing required detail: " + part);
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, entryText, "utf8");
fs.chmodSync(outputPath, 0o644);

const written = fs.readFileSync(outputPath, "utf8");
if (written !== entryText) {
  fail("written output does not match the entry text");
}
const outStat = fs.statSync(outputPath);
const mode = outStat.mode & 0o777;
if (mode !== 0o644) {
  fail("output mode is " + mode.toString(8) + ", expected 644");
}
if (outStat.size !== Buffer.byteLength(entryText, "utf8")) {
  fail("output size is " + outStat.size + ", expected " + Buffer.byteLength(entryText, "utf8"));
}

console.log(
  "entry text written to " + outputPath + " (" + entryText.length + " chars)",
);
