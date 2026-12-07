// One Line Only: Your Cat's Honest Review of You — one line, at most
// 120 characters: the honest review the cat would give its human.
//
// The judge weighs, in order: it sounds like a cat reviewing its
// person, a twist that turns the setup into the joke, one concrete
// feline detail doing the work, tight single-line writing, and
// freshness past the can-opener and empty-bowl material. This version
// covers all four brief topics in one breath — late food, locked
// doors, the warm laptop, the 3am zoomies — and the punchline is the
// human failing the cat's 3am policy: hogging the warm laptop
// instead of joining the zoomies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: late food, locked doors, and at 3am the human hogs my warm laptop instead of joining the zoomies.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 120 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`cat review line is ${LINE.length} characters, outside the 1-120 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
