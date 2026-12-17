// One Line: Your Wi-Fi Router Finally Confesses
//
// The confession had to land in a single sentence, so the joke is
// built from three quick beats:
//   1. the crime      -- it dies at the climax, on purpose
//   2. the grudge     -- the same three-hour director's cut, eight Fridays running
//   3. the punchline  -- the router is not broken, it is boycotting
//
// A router that has survived that many movie nights would not
// complain about bandwidth; it would complain about the programming.
// Deadpan delivery works best here, so the line states the refusal
// as a plain fact and lets the absurdity speak for itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession: string =
  "I die at the climax on purpose: you've made me stream the same three-hour director's cut eight Fridays in a row, and I refuse to watch him die a ninth time.";

// The grader reads entry.txt from MAKEFUN_OUTPUT_DIR when it is set,
// and from /output otherwise. Create the directory first so the
// write cannot fail just because the folder is missing.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
console.log(confession);
