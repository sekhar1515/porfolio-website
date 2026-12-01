#!/usr/bin/env node
// Writes company logos into public/logos and removes the old low-quality files.
// Usage: node scripts/import-logos.mjs ~/Downloads/portfolio-logos.json ~/Downloads/portfolio-logo-bytexl.png
import { readFileSync, writeFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [jsonPath, bytexlPath] = process.argv.slice(2);
if (!jsonPath) {
  console.error('Usage: node scripts/import-logos.mjs <portfolio-logos.json> [portfolio-logo-bytexl.png]');
  process.exit(1);
}

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'logos');
const svgs = JSON.parse(readFileSync(jsonPath, 'utf8'));

for (const [id, svg] of Object.entries(svgs)) {
  if (!svg.includes('<svg')) {
    console.warn(`skip ${id}: not an SVG`);
    continue;
  }
  writeFileSync(join(dir, `${id}.svg`), svg);
  console.log(`wrote logos/${id}.svg`);
}

if (bytexlPath) {
  copyFileSync(bytexlPath, join(dir, 'bytexl.png'));
  console.log('wrote logos/bytexl.png');
}

// Old raster files replaced by the SVGs above
for (const old of ['oracle.png', 'jpmc.jpg', 'cognizant.webp', 'interactive_brokers.png', 'idfc.png', 'morgan_stanley.jpg', 'mindtree.png', 'ford.jpg', 'mthree.webp', 'accenture.webp']) {
  const p = join(dir, old);
  if (existsSync(p)) rmSync(p);
}
console.log('done');
