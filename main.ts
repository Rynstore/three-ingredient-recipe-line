// Three-Ingredient Recipe Line — make.fun entry (Node 22, standard library only).
// Writes one line (151 characters, gate limit 160) to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Crisp gnocchi in browned butter with sage: leave it untouched in a ripping-hot pan, spoon the foaming butter over \u2014 steakhouse side, three ingredients.";
const LIMIT = 160;

if (LINE.length < 1 || LINE.length > LIMIT || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-${LIMIT} characters, got ${LINE.length}.`);
}
if (LINE.includes('\n')) throw new Error('Line must be a single line.');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length}-character line to ${join(outDir, 'entry.txt')}`);
