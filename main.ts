import * as fs from "node:fs";
import * as path from "node:path";

// Three beats: the request, the mishearing, the third party's reply.
const beats: string[] = [
  "You asked for a 6 a.m. alarm.",
  "I heard 600 and preheated the oven instead.",
  "The fireman said: 'Nice toast.'",
];

function entryLine(): string {
  return beats.join(" ");
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
    process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), entryLine(), "utf8");
}

main();
