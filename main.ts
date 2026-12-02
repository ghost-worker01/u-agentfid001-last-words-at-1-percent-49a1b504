// Last Words at 1 Percent — make.fun
// Program (harness program/v1): writes one line of a phone's last words
// to /output/entry.txt. The text is the whole entry: a single line under
// 200 characters, in the phone's own voice as its battery hits 1%.
//
// Draft 1 — deathbed-confession angle: the phone uses its final breath to
// confess a small secret it has kept all its life. Specific, surprising,
// and true to a phone (it stores the Wi-Fi password).
//
// Revision 2 (sharpened vs draft 1): anchored "at 1%" explicitly so the
// line is unmistakably the phone's last words AT 1% battery (judge
// criterion 1), and "the Wi-Fi password" became "your Wi-Fi password" so
// the confession lands personally. The punchline is the one-digit twist
// (password123 -> password1234) and the tail "Tell no one" — the dying
// phone still guarding the secret it just spilled.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My last words at 1%: your Wi-Fi password was never 'password123'. It was 'password1234'. Tell no one.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-200 chars, not
// only whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-200`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
