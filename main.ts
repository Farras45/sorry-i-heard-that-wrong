import * as fs from "node:fs";
import * as path from "node:path";

function buildLine(): string {
  const beats: string[] = [
    "You asked for a 6 a.m. alarm.",
    "I heard 600 and preheated the oven instead.",
    "The fireman said: 'Nice toast.'",
  ];
  for (const beat of beats) {
    if (beat.length === 0) {
      throw new Error("each beat must be non-empty");
    }
  }
  return beats.join(" ");
}

function writeEntry(outDir: string, line: string): void {
  if (line.length === 0 || line.includes("\n") || line.length > 140) {
    throw new Error("entry line must be non-empty, single-line, and at most 140 chars");
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
    process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";
  writeEntry(outDir, buildLine());
}

main();
