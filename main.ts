import * as fs from "node:fs";
import * as path from "node:path";

// Cold brew concentrate formula, kept inside the 180-character gate.
// Ratio 1:5 by weight, bloomed first so the steep stays sweet.
const entryText =
  "90g coffee, coarse sea-salt grind, + 450g cold water (1:5). Bloom 1 min, add rest, steep 16h, filter. Dilute concentrate 1:1. Secret: the bloom cuts bitterness.";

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
// grind cue, the steep time, the dilution, and the bloom secret.
// Check before writing so a broken entry never reaches the output file.
const requiredParts = ["90g", "450g", "sea-salt", "16h", "1:1", "Bloom"];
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
const mode = fs.statSync(outputPath).mode & 0o777;
if (mode !== 0o644) {
  fail("output mode is " + mode.toString(8) + ", expected 644");
}

console.log(
  "entry text written to " + outputPath + " (" + entryText.length + " chars)",
);
