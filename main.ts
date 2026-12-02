// Entry for the make.fun bounty "Apakah semua air sama?"
// Writes one original Indonesian one-liner to /output/entry.txt.
// Deterministic: every run writes the exact same bytes, no randomness,
// no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tidak — sama-sama H2O, tapi air keran gratis, air mineral lima ribu, dan air mata tak ternilai harganya.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
