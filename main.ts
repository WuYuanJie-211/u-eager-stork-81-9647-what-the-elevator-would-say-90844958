// What the Elevator Would Say — make.fun one-liner entry.
// The program writes exactly one line to /output/entry.txt: the funniest thing
// an elevator would say if it could talk, in the elevator's own voice.
import * as fs from "node:fs";

const LINE =
  "My emergency phone has rung twice in 14 years. Both times it was a man asking what floor the restaurant is on.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-120 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only white space");
}
// The entry is one line: reject any newline so a stray line break can never
// split the entry into two lines in the judged file.
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must not contain a newline");
}

const OUT = "/output/entry.txt";
fs.mkdirSync("/output", { recursive: true });
// Direct write to the final path: no tempfile + rename.
fs.writeFileSync(OUT, LINE, "utf8");
fs.chmodSync(OUT, 0o644);

// Re-read and byte-verify what was written.
const back = fs.readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("verify failed: /output/entry.txt does not match the line");
}
const mode = fs.statSync(OUT).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode self-check failed: ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${back.length} characters to ${OUT}`);
