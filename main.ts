import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty spec: one line of English, at most 199 characters (code points).
const MAX_CHARS = 199;

// Setup: the one-star rating and the wallet's long-stagnant contents.
const setup = "★☆☆☆☆ — I have held the same $11 since March.";
// Twist: the owner's habits, seen from inside the wallet.
const twist =
  " He opens me at 2 a.m. like a fridge, buys a $340 ergonomic chair for a bed he works from,";
// Kicker: the overdraft as a shared confidence.
const kicker = " and calls the overdraft 'our little secret.'";

const entry = setup + twist + kicker;

// Guards: non-empty, single line (any line terminator), within the length cap.
if (entry.trim().length === 0) throw new Error("entry must be non-empty");
if (/[\n\v\f\r\u0085\u2028\u2029]/.test(entry)) throw new Error("entry must be a single line");
if (Array.from(entry).length > MAX_CHARS) {
  throw new Error(`entry must be at most ${MAX_CHARS} characters`);
}

// Write the entry plus exactly one trailing LF.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
