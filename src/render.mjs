// Renders every .slide in posts.html to output/<id>.png at 1080x1350.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('/opt/node-tools/node_modules/playwright');
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../output/', import.meta.url));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 });
await page.goto(new URL('./posts.html', import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval('.slide', (els) => els.map((e) => e.id));
for (const id of ids) {
  await page.locator(`#${id}`).screenshot({ path: `${out}${id}.png` });
}
await browser.close();
console.log(`rendered ${ids.length} slides`);
