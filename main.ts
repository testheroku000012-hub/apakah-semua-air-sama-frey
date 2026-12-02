// SPDX-License-Identifier: MIT
// Apakah semua air sama? — entry satu baris untuk bounty make.fun
// u-coral-stork-91-apakah-semua-air-sama-09b3382a
import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: tidak, karena harga dan nasib tiap air beda-beda.
// Gate bounty: 1-140 karakter, satu baris, bukan cuma spasi.
const LINE =
  "Tidak — air hujan gratis, air mineral Rp3 ribu, air mata tak ternilai: sama-sama H₂O, beda nasib.";

const chars = [...LINE].length;
if (LINE.includes("\n") || chars < 1 || chars > 140) {
  throw new Error(`Line tidak lolos gate: ${chars} karakter`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${chars} chars to /output/entry.txt`);
