// Renders the procedural SVG artwork in art-src/ to WebP files in public/assets/.
// Usage: npm run art            (all assets)
//        npm run art -- couple  (only assets whose path contains "couple")
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { svg } from '../art-src/lib.mjs';
import { assets } from '../art-src/manifest.mjs';

// Playwright is pre-installed globally in the build environment (not a project dependency).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'assets');
const filter = process.argv[2];

const browser = await chromium.launch();
const page = await browser.newPage();
try {
  for (const a of assets) {
    if (filter && !a.out.includes(filter)) continue;
    const markup = svg(a.W, a.H, a.body(a.W, a.H));
    await page.setViewportSize({ width: a.W, height: a.H });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${markup}</body></html>`);
    const png = await page.screenshot({ omitBackground: !!a.transparent, clip: { x: 0, y: 0, width: a.W, height: a.H } });
    const dest = join(outDir, a.out);
    await mkdir(dirname(dest), { recursive: true });
    const webp = await sharp(png).webp({ quality: a.quality ?? 82, alphaQuality: 90, effort: 5 }).toBuffer();
    await writeFile(dest, webp);
    console.log(`${a.out.padEnd(44)} ${(webp.length / 1024).toFixed(0)} KB`);
  }
} finally {
  await browser.close();
}
