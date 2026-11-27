// The Printer Finally Answers — make.fun entry
// Writes one line (1-240 chars) in the office printer's own voice
// to /output/entry.txt. No network, no input, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "ERROR E-47: paper jam, page 3 of 47. I've fed 12,847 sheets without a single thank-you, and you thump me like I'M the problem. Fine. Your report is mine now.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
