// Your Dog's One-Line Yelp Review of Living With You
// make.fun round 9 entry #5. Exactly one line, in the dog's voice.
// Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after judging 14 candidates: the bath line was generic dog
// humour. The champion is pure Yelp — five stars, a specific crime
// (shared cheese), and a reviewer's verdict to close.
const line =
  "★★★★★ Talks to me like a person and shares cheese like a criminal " +
  "— perfect human, would live here again.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), line + "\n", "utf8");
process.stdout.write(line + "\n");
