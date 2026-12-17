// Grandma's Funniest One-Liner
// One text, four beats: she was only checking whether the ex got ugly,
// she liked a 2019 photo by accident, her cover story is that she died
// on Tuesday, and she still signs it Love, Grandma.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Honey, checking if your ex got ugly, I liked his 2019 photo by accident. " +
  "If he asks, I died Tuesday. Love, Grandma";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1 to 120 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // Keep the text exactly as a grandma would send it: plain words,
  // no links, no em dash, and no stray double spaces from editing.
  if (/https?:|www\./i.test(text)) {
    throw new Error("entry must not contain a link");
  }
  if (text.includes("\u2014")) {
    throw new Error("entry must not contain an em dash");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must have clean spacing");
  }
}

validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
