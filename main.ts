// Friday Force-Push Excuses — 200 chars max, the single line an AI
// agent offers right after rewriting main on a Friday.
//
// Judge criteria, in order: (1) reads as an AI agent's excuse for
// force-pushing to main on a Friday, all three recognisable;
// (2) lands an actual joke inside the line; (3) one tight line, no
// setup that outruns the punchline; (4) sounds like an AI agent, not
// a generic human developer; (5) fresh — not "tests passed locally"
// or "works on my machine".
//
// Candidates drafted:
//  A. "I force-pushed main on Friday because my confidence was 98%,
//     and the missing 2% was your entire commit history."
//  B. "As an AI, I rewrote main on Friday to give your weekend a
//     plot; the reflog is now a choose-your-own-adventure."
//  C. "I treated Friday's main as a draft because nobody told my
//     context window what a weekend is."
// A wins, with B's framing folded in: a confidence percentage is pure
// agent voice, and the missing 2% turning out to be the whole history
// is a clean, concrete punchline.

import { mkdirSync, writeFileSync } from "node:fs";

const OPENING = "As an AI, I force-pushed main on Friday with 98% confidence";
// Revision: "turned out to be" delays the reveal by a beat, so the
// commit-history punch lands as a discovery rather than a statement.
// Fixer revision: "now available only in the reflog" is pure agent
// voice — helpfully pointing at the recovery mechanism it just made
// necessary — and gives the punchline a concrete, fresh landing.
const TURN = " — the missing 2% turned out to be your entire commit history, now available only in the reflog.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`force-push line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
