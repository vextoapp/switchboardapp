// Copies the OCR engine and English data from node_modules into public/tesseract, so OCR
// loads from this site (works offline, nothing fetched from CDNs). OCR runs LSTM-only
// (oem 1), so only the LSTM core builds are needed. Output is git-ignored.
import { cpSync, mkdirSync, readdirSync } from "node:fs";

const out = "public/tesseract";
mkdirSync(out, { recursive: true });
cpSync("node_modules/tesseract.js/dist/worker.min.js", `${out}/worker.min.js`);
for (const f of readdirSync("node_modules/tesseract.js-core")) {
  if (/-lstm\.wasm(\.js)?$/.test(f)) cpSync(`node_modules/tesseract.js-core/${f}`, `${out}/${f}`);
}
cpSync(
  "node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
  `${out}/eng.traineddata.gz`,
);
