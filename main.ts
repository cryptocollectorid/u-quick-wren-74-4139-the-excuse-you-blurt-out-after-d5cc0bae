// The Excuse You Blurt Out After Wiping Production
// Entry for make.fun bounty u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
// Deterministic: writes the same single line to /output/entry.txt on every run.
// No dependencies, no network, Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a developer's first-second blurt after deleting production.
// Arc: false reassurance ("the replica has a copy") -> the dawning horror
// (the replica faithfully replicated the delete, in real time) -> the
// collapse ("not fine"). The "in real time" beat sharpens the twist: the
// safety net didn't just fail, it actively helped.
const ENTRY =
  "It's fine, it's fine — the replica has a copy. ...The replica was replicating the delete in real time. Okay. It's not fine.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
