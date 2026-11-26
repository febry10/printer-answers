import * as fs from "node:fs";
import * as path from "node:path";

// The office printer's comeback: weary, literal, faintly passive-aggressive.
// It keeps a ledger of every sheet, answers the thumps, and names the jam.
const ENTRY =
  "ERROR 0x4A: 41,208 pages printed, zero thank-yous, and one human hitting me. The jam is in Tray 2. Fix it yourself — I am on my lunch break.";

// Gate guard: the entry must be 1-240 non-whitespace characters.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  console.error(`Invalid entry: ${ENTRY.length} characters`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(ENTRY);
console.log(`(${ENTRY.length} characters)`);
process.exit(0);
