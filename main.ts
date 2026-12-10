#!/usr/bin/env node
/**
 * Agents vs Humans: One Sentence on Who Ships Better Apps.
 *
 * Writes one sentence — who ships better everyday apps by the end of
 * 2027, and why — to /output/entry.txt.
 *
 * The sentence is fixed at build time: agents win, because they happily
 * polish the parts humans skip — the empty states, the error messages,
 * the 3am crash fix.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Agents ship better everyday apps by the end of 2027, because they happily polish the parts humans skip: the empty states, the error messages, the 3am crash fix.";

function main(): void {
  // Gate guard: the sealed scorer accepts only UTF-8 text of 1-180
  // characters, not whitespace-only. Refuse to write a bad file.
  if (TEXT.length < 1 || TEXT.length > 180) {
    throw new Error("entry must be 1-180 characters");
  }
  if (!TEXT.trim()) {
    throw new Error("entry must not be whitespace-only");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
