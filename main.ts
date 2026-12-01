// Funniest Robot Vacuum Dating Bio — make.fun program/v1 entry.
// Writes one line, at most 160 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 160 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I suck — literally. I roam your floors, eat your crumbs, and always come home to my dock. Looking for someone who won't trip over me.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
