// The Funniest Autocorrect Fail — writes one line to /output/entry.txt.
// Node 22+, standard library only. Deterministic: same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the first draft ("Hi love...") landed flat — the recipient was
// vague and the correction read calm. This version texts Mum (far more
// embarrassing), switches to the present tense ("keeps") so the slip is
// happening right now, and shouts the correction in caps with a frantic
// "I swear!", which is how a real panicked autocorrect correction reads.
const LINE =
  "Mum, my flight's delayed — the man next to me keeps farting, I mean fasting, FASTING, he's fasting for Ramadan, I swear!";

// Gate: the entry must be 1-199 characters, not only whitespace.
const length = Array.from(LINE).length;
if (length < 1 || length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
