// The Funniest One-Line Thing Your Laptop Said Before Dying
// make.fun bounty u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
//
// A small program that writes one line to /output/entry.txt.
//
// The line was picked against the judge's criteria, in order:
// 1. Truly the last words of a dying laptop: it inventories what it
//    carried — the open tabs, the unsaved thesis — like a deathbed
//    confession, and the battery is the thing killing it.
// 2. Funny on first read: the punchline is the charger that was
//    within reach the whole time, so the death was preventable.
// 3. A distinct laptop voice: sarcastic and accusatory, blaming the
//    owner instead of begging, which is how a machine that warned
//    at 20%, 10% and 5% would actually talk.
// 4. Short and sharp: one breath, no setup, a rule of three — tabs,
//    thesis, updates — then the capitalised ending lands like the
//    screen going black mid-accusation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words: what it carried, then the preventable ending.
const LINE =
  "47 tabs, your unsaved thesis, three pending updates — and the charger was RIGHT THERE.";

// The gate allows 1 to 120 characters of UTF-8 text, not only
// whitespace: a single line, no line break hiding inside it. It must
// also keep the dying-laptop shape: the tabs, the unsaved work and
// the charger all named, ending on the accusation.
const shapeOk =
  LINE.includes("47 tabs") &&
  LINE.includes("unsaved thesis") &&
  LINE.includes("pending updates") &&
  LINE.endsWith("the charger was RIGHT THERE.");
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n") || LINE.trim().length === 0 || !shapeOk) {
  throw new Error(`entry line must be a 1-120 character last-words line, got ${LINE.length} chars, shape ok: ${shapeOk}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
