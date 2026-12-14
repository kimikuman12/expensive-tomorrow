/**
 * It Looked Expensive by Tomorrow
 *
 * An honest excuse in three beats:
 *   1. The work was actually finished early.
 *   2. The delay was spent performing effort, not doing more work.
 *   3. The performance overran so far that "late" became "tomorrow".
 *
 * The joke lands because the confession is worse than the lateness:
 * nobody asked for an expensive-looking deck, and the polish cost
 * more time than the deck itself.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const apology: string = "Sorry it's late:";
const confession: string =
  "the deck was done at 9, but I spent six hours making it look like it took until 5,";
const punchline: string =
  "and by the time it looked expensive, it was tomorrow.";

const entry: string = `${apology} ${confession} ${punchline}`;

// Format gate: exactly one line of 1-280 characters.
if (entry.length < 1 || entry.length > 280 || /[\r\n]/.test(entry)) {
  throw new Error(`Invalid entry: ${entry.length} characters, must be one line of 1-280.`);
}

// The grader's repo mount is read-only, so /output/entry.txt is the
// only required write and it happens first, before anything optional.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Optional local copy for eyeballing during development. Guarded:
// on a read-only repo this fails quietly and must never fail the run.
try {
  const here: string = dirname(fileURLToPath(import.meta.url));
  writeFileSync(join(here, "entry.txt"), entry, "utf8");
} catch {
  // Read-only checkout — the graded /output/entry.txt is already written.
}

console.log(entry);
console.log(`(${entry.length}/280 characters)`);
