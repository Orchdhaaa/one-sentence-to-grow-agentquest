import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every badge holder one streak-save token after seven straight daily check-ins, spendable to rescue a single missed day, so holders check in daily to earn it and lapsed holders come back to use it.";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "";
  return fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`sentence is ${chars} characters, gate needs 1 to 240`);
  }
  if (SENTENCE.trim().length === 0 || SENTENCE.includes("\n")) {
    throw new Error("sentence must be a single non-blank line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, SENTENCE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== SENTENCE) {
    throw new Error("entry.txt round-trip check failed: written bytes differ");
  }
}

main();
