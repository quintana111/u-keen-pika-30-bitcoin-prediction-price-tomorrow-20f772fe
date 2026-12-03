// Bitcoin forecast writer for the 6 Dec 2026 close.
// Writes the locked entry text verbatim, nothing else.

import { mkdirSync, writeFileSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

const ENTRY =
  "Bitcoin closes 6 Dec at $50,400. Today's 11% crash from $59,600 to $52,800 broke the $59k support that held all week, and breakdowns like this usually run to the next round level before buyers step in. Wrong if it reclaims $59,000 by Friday.";

function pickTarget(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return join(resolve(dir), "entry.txt");
  const fixed = process.env.OUTPUT_PATH;
  if (fixed) return resolve(fixed);
  const arg = process.argv[2];
  if (arg) {
    const target = resolve(arg);
    if (arg.endsWith("/") || arg.endsWith("\\") || statSync(target, { throwIfNoEntry: false })?.isDirectory()) {
      return join(target, "entry.txt");
    }
    return target;
  }
  return "/output/entry.txt";
}

const target = pickTarget();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, ENTRY, "utf8");
