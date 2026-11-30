// The One-Liner Room: Funniest Programmer Joke — a standup confession.
// Deterministic, standard library only: no randomness, no wall-clock time,
// no network, no environment secrets. Writes exactly one line to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. First-person standup confession a programmer recognises from
// their own week: a ticket "almost done" for 11 days straight, then on
// day 12 it is renamed "legacy" and handed to the intern. The twist lands
// in the last clause — the ticket becomes somebody else's problem.
const LINE =
  "I told standup my ticket was 'almost done' for 11 days straight. On day 12 I renamed it 'legacy' and handed it to the intern.";

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only
// whitespace. Validate before writing so a bad line fails loudly here
// instead of silently at grading time. Count Unicode code points, not
// UTF-16 units, so any non-ASCII character is measured the way the
// sealed scorer measures it.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  console.error(`entry must be 1-140 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
// The gate counts characters, and this line is plain ASCII, so its byte
// length must equal its character length. If that ever stops being true,
// the line changed and the entry needs a human look before it ships.
const byteLen = Buffer.byteLength(LINE, "utf8");
if (byteLen !== chars.length) {
  console.error(
    `entry must be plain ASCII: ${chars.length} characters but ${byteLen} bytes`,
  );
  process.exit(1);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte the line
// we intended, so a partial write or encoding surprise fails here. Then
// re-run the gate on what was actually written, not just on the constant,
// so a disk or encoding fault cannot smuggle a bad entry past the check.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the line");
  process.exit(1);
}
if ([...back].length < 1 || [...back].length > 140 || back.trim().length === 0) {
  console.error("read-back failed the 1-140 character gate");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
