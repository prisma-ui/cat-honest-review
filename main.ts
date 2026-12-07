// One Line Only: Your Cat's Honest Review of You — one line, at most
// 120 characters: the honest review the cat would give its human.
//
// The judge weighs, in order: it sounds like a cat reviewing its
// person, a twist that turns the setup into the joke, one concrete
// feline detail doing the work, tight single-line writing, and
// freshness past the can-opener and empty-bowl material. The review
// format is the voice; the laptop is the concrete detail; the twist
// is that the cat, not the human, is the one with a complaint — and
// the 3am zoomies get reframed as the human's problem, not the cat's.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Three stars: decent food service, but he keeps sitting on my warm laptop and calls my 3am zoomies 'a problem'.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 120 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`cat review line is ${LINE.length} characters, outside the 1-120 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
