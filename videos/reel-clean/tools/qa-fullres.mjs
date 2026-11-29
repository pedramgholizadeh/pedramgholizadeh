#!/usr/bin/env node
/* qa-fullres.mjs — full-res composite frames at given times, saved individually.
 *   node qa-fullres.mjs 39.0 47.0 54.5 out_dir
 */
import { chromium } from 'playwright';
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const times = process.argv.slice(2, -1).map(Number);
const outDir = path.resolve(process.argv[process.argv.length - 1]);
mkdirSync(outDir, { recursive: true });
const root = path.resolve(import.meta.dirname, '..');
const url = pathToFileURL(path.join(root, 'src/index.html')).href + '?render';
const base = path.join(root, 'assets/master.mp4');

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.VIDEO && typeof window.seek === 'function');
await page.evaluate(async () => {
  await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
  await document.fonts.ready;
});
for (const t of times) {
  await page.evaluate((x) => window.seek(x), t);
  const png = path.join(outDir, `ovl-${t}.png`);
  await page.screenshot({ path: png, omitBackground: true, animations: 'disabled' });
  spawnSync('ffmpeg', [
    '-v', 'error', '-y', '-i', png, '-ss', String(t), '-i', base,
    '-filter_complex', '[1:v]setsar=1[bg];[0:v]format=rgba[ovl];[bg][ovl]overlay=0:0:format=auto[o]',
    '-map', '[o]', '-frames:v', '1', '-q:v', '2', path.join(outDir, `full-${t}.jpg`),
  ], { stdio: 'inherit' });
  console.log('full res ->', `full-${t}.jpg`);
}
await browser.close();
