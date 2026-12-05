// Your Job in 2027: The Sharpest Line — make.fun bounty entry.
// The program writes one original one-line prediction to /output/entry.txt:
// by 2027 junior lawyers stop drafting briefs and spend their days checking
// whether the AI that drafted them invented the case citations — the
// hallucinated-precedent failure every junior lawyer already knows from
// the Mata v. Avianca sanctions, now as the whole job.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, junior lawyers won\u2019t write briefs \u2014 they\u2019ll just check whether the AI invented the cases it cited.";

// The gate only accepts UTF-8 text of 1 to 140 characters, not only
// whitespace, and a single line with no leading/trailing whitespace and
// no carriage returns: refuse to write anything that would fail it.
// (The entry is 107 chars, one line, no surrounding whitespace, so it
// passes every check below; the checks exist to catch any future edit
// that would silently break the gate.)
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim() === "" ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
