import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I kept you dry through ninety-nine dog walks, so folding backward in a Tuesday squall outside your lawyer's building is barely a one-percent failure rate.";

/**
 * Validates and normalizes the single-sentence entry to satisfy the 1..200 char UTF-8 gate.
 */
function prepareEntry(raw: string): string {
  const cleaned = raw.replace(/[\r\n]+/g, " ").trim();
  const charCount = [...cleaned].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry length ${charCount} out of bounds (1..200)`);
  }
  return cleaned;
}

function main(): void {
  try {
    if (typeof process.umask === "function") {
      process.umask(0o022);
    }
  } catch {
    // Ignore on platforms or runtimes without process.umask support.
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  }

  const entry = prepareEntry(EXCUSE);
  const outFile = join(outputDir, "entry.txt");
  writeFileSync(outFile, entry, { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644);
}

main();
