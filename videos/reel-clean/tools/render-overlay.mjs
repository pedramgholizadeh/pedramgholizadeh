#!/usr/bin/env node
/* render-overlay.mjs — render a transparent seek(t) overlay page (PNG+alpha via
 * Playwright) and composite it directly over base footage, one ffmpeg pass per
 * worker segment. Fork of the video-production skill's render-html.mjs.
 *
 *   node render-overlay.mjs page.html out.mp4 [fps=30] [workers=4] --base=master.mp4 [--crf=16]
 *   node render-overlay.mjs page.html qa/stills.jpg --stills=0.5,2.4 --base=master.mp4
 *
 * Requirements: ffmpeg on PATH, playwright (PW_CHANNEL=chrome reuses installed Chrome).
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const flags = {};
const pos = [];
for (const a of argv) {
  if (a.startsWith('--')) {
    const [k, v] = a.slice(2).split('=');
    flags[k] = v === undefined ? true : v;
  } else pos.push(a);
}
const [html, out] = pos;
if (!html || !out) {
  console.error('usage: node render-overlay.mjs page.html out.mp4 [fps=30] [workers=4] --base=master.mp4 [--crf=16]');
  console.error('       node render-overlay.mjs page.html sheet.jpg --stills=0.5,2.4 --base=master.mp4');
  process.exit(1);
}
if (spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status !== 0) {
  console.error('ffmpeg not found on PATH.');
  process.exit(1);
}
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('playwright is not installed. Run: npm i playwright (in tools/)');
  process.exit(1);
}

const fps = Math.max(1, Number(pos[2] || 30));
const workers = Math.max(1, Number(pos[3] || 4));
const crf = String(Number(flags.crf || 16));
const base = flags.base ? path.resolve(String(flags.base)) : null;
const stillsArg = typeof flags.stills === 'string' ? flags.stills : null;
if (!base) {
  console.error('--base=<footage.mp4> is required (overlay is composited over it).');
  process.exit(1);
}

mkdirSync(path.dirname(path.resolve(out)), { recursive: true });

const run = (args) =>
  new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'inherit'] });
    p.on('close', (code) => (code ? reject(new Error('ffmpeg exited ' + code)) : resolve()));
  });

const url = pathToFileURL(path.resolve(html)).href + '?render';
const launchOpts = {
  args: ['--allow-file-access-from-files', '--disable-web-security', '--autoplay-policy=no-user-gesture-required'],
};
if (process.env.PW_CHANNEL) launchOpts.channel = process.env.PW_CHANNEL;
const browser = await chromium.launch(launchOpts);

let pageCount = 0;
async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pageCount++;
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.VIDEO && typeof window.seek === 'function', null, { timeout: 60000 });
  const missing = await page.evaluate(async () => {
    await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status !== 'loaded').map((f) => f.family);
  });
  if (missing.length) {
    console.warn('WARNING: fonts did not load (fallback in use):', [...new Set(missing)].join(', '));
  }
  return page;
}

/* alpha screenshot — the overlay is drawn on a transparent page */
const shot = async (page, t) => {
  if (typeof t === 'number') await page.evaluate((x) => window.seek(x), t);
  return page.screenshot({ type: 'png', omitBackground: true, animations: 'disabled', caret: 'hide' });
};

const probe = await browser.newPage();
await probe.goto(url, { waitUntil: 'load', timeout: 60000 });
await probe.waitForFunction(() => window.VIDEO && typeof window.seek === 'function', null, { timeout: 60000 });
const V = await probe.evaluate(() => window.VIDEO);
await probe.close();
if (!V || !V.w || !V.h || !V.duration) {
  console.error('window.VIDEO is missing w/h/duration.');
  process.exit(1);
}
console.log(`stage ${V.w}x${V.h} (alpha)  duration ${V.duration}s  fps ${fps}  workers ${workers}  base ${path.basename(base)}`);

try {
  /* ---- stills: composite each alpha PNG over the matching base frame ---- */
  if (stillsArg) {
    const times = stillsArg.split(',').map(Number).filter((n) => Number.isFinite(n));
    if (!times.length) throw new Error('--stills needs comma-separated seconds');
    const page = await openPage();
    const dir = path.resolve(out) + '.frames';
    mkdirSync(dir, { recursive: true });
    for (let i = 0; i < times.length; i++) {
      writeFileSync(`${dir}/ovl-${i}.png`, await shot(page, times[i]));
      /* collage composite: brand panel (top 640, painted by the overlay itself)
       * + face video re-framed to 1080x1280 at y 640 */
      const fc =
        '[1:v]crop=1080:1280:0:90,setsar=1[vid];' +
        'color=c=0x1d1d1d:s=1080x1920:r=30[bg];' +
        '[bg][vid]overlay=0:640[base];' +
        '[0:v]format=rgba[ovl];[base][ovl]overlay=0:0[o]';
      await run([
        '-v', 'error', '-y',
        '-i', `${dir}/ovl-${i}.png`,
        '-ss', String(times[i]), '-i', base,
        '-filter_complex', fc,
        '-map', '[o]', '-frames:v', '1', '-q:v', '2', `${dir}/${String(i).padStart(3, '0')}.jpg`,
      ]);
    }
    await page.close();
    const cols = Math.min(3, times.length);
    const rows = Math.ceil(times.length / cols);
    await run([
      '-v', 'error', '-y',
      '-framerate', '1', '-i', `${dir}/%03d.jpg`,
      '-vf', `scale=540:-1,tile=${cols}x${rows}:padding=8:color=0x222222`,
      '-frames:v', '1', out,
    ]);
    rmSync(dir, { recursive: true, force: true });
    console.log('stills ->', out, times.join(', '));
    await browser.close();
    process.exit(0);
  }

  /* ---- video: per-worker segments, overlay composited in the same pass ---- */
  const N = Math.round(V.duration * fps);
  const baseDur = V.duration;
  const per = Math.ceil(N / workers);
  const segs = [];
  const t0 = Date.now();
  let done = 0;

  await Promise.all(
    Array.from({ length: workers }, async (_, w) => {
      const a = w * per;
      const b = Math.min(N, a + per);
      if (a >= b) return;
      const seg = path.resolve(out.replace(/\.mp4$/i, '') + `_seg${w}.mp4`);
      segs[w] = seg;
      const page = await openPage();
      const inputs = [
        '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
        '-ss', (a / fps).toFixed(6), '-t', ((b - a) / fps).toFixed(6), '-i', base,
      ];
      /* collage composite: brand panel (top 640, painted by the overlay itself)
       * + face video re-framed to 1080x1280 at y 640 */
      const fgChain =
        'color=c=0x1d1d1d:s=1080x1920:r=' + fps + '[bg];' +
        '[1:v]crop=1080:1280:0:90,fps=' + fps + ',setsar=1[vid];' +
        '[bg][vid]overlay=0:640:shortest=1[base];' +
        '[0:v]format=rgba[ovl];[base][ovl]overlay=0:0:shortest=1[o]';
      const ff = spawn('ffmpeg', [
        '-v', 'error', '-y', ...inputs,
        '-filter_complex', fgChain,
        '-map', '[o]', '-an',
        '-r', String(fps),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', crf, '-threads', '4',
        '-pix_fmt', 'yuv420p', '-color_range', 'tv',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        seg,
      ], { stdio: ['pipe', 'inherit', 'inherit'] });
      const closed = new Promise((resolve, reject) =>
        ff.on('close', (code) => (code ? reject(new Error('ffmpeg segment ' + code)) : resolve())),
      );
      for (let f = a; f < b; f++) {
        const buf = await shot(page, f / fps);
        if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
        if (++done % 60 === 0) {
          process.stdout.write(`\r${done}/${N} frames  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
        }
      }
      ff.stdin.end();
      await closed;
      await page.close();
    }),
  );
  process.stdout.write('\n');

  const listFile = path.resolve(out.replace(/\.mp4$/i, '') + '_segs.txt');
  writeFileSync(listFile, segs.filter(Boolean).map((s) => `file '${s}'`).join('\n'));
  await run([
    '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile,
    '-c', 'copy', '-movflags', '+faststart', out,
  ]);
  segs.filter(Boolean).forEach((s) => rmSync(s, { force: true }));
  rmSync(listFile, { force: true });
  console.log(`composited -> ${out}  (${((Date.now() - t0) / 1000).toFixed(0)}s, ${N} frames, ${baseDur}s @ ${fps}fps)`);
} catch (err) {
  console.error('render failed:', err.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
