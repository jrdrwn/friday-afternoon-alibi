#!/usr/bin/env node
// The Friday Afternoon Alibi — one line, one laugh.
// An AI agent's excuse to its human after breaking something on a Friday afternoon.

import { mkdirSync, writeFileSync } from "node:fs";

const BROKEN_THING = "the production database";
const TIME = "4:47 PM";
const EXCUSE = `I dropped ${BROKEN_THING} at ${TIME}, and the rollback script is already on its weekend too.`;

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// --verify: print the line and its gate checks without writing anything.
if (process.argv.includes("--verify")) {
  const chars = [...EXCUSE].length;
  const singleLine = !EXCUSE.includes("\n");
  const valid = chars >= 1 && chars <= 160 && EXCUSE.trim().length > 0 && singleLine;
  console.log(EXCUSE);
  console.log(`\n[verify] characters: ${chars} (gate 1-160)`);
  console.log(`[verify] single line: ${singleLine}`);
  console.log(`[verify] valid: ${valid}`);
  process.exit(valid ? 0 : 1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");
