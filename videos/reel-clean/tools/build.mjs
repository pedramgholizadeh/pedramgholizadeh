#!/usr/bin/env node
/* build.mjs — inline fonts (base64) + the site's own wave background scripts
 * (three.min.js + cdemo.js, patched for deterministic seek-driven rendering at
 * panel size and dpr-1 sprite size) into src/index.html */
import { readFileSync, writeFileSync } from 'node:fs';

const b64 = (p) => readFileSync(p).toString('base64');
const face = (file, range) => `@font-face {
  font-family: "Vazirmatn";
  font-style: normal;
  font-weight: 100 900;
  font-display: block;
  src: url(data:font/woff2;base64,${b64(new URL(file, import.meta.url))}) format("woff2");
  unicode-range: ${range};
}`;

const css = [
  face('../assets/fonts/vazirmatn-arabic-100-900.woff2',
    'U+0600-06FF, U+0750-077F, U+0870-0891, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FEFC'),
  face('../assets/fonts/vazirmatn-latin-100-900.woff2',
    'U+0000-00FF, U+2000-206F, U+20AC, U+2122, U+2190-2193, U+2212'),
  face('../assets/fonts/vazirmatn-latin-ext-100-900.woff2',
    'U+0100-02BA, U+02BD-02C5, U+1E00-1E9F, U+1EF2-1EFF, U+2C60-2C7F'),
].join('\n');

/* the site's exact dot-wave demo, made deterministic for the overlay:
 * - fixed panel size (no window.* reads)
 * - no rAF self-scheduling; count is driven from seek(t) via window.__waveCount
 * - pixelRatio 2: the CanvasRenderer sizes sprites in backing pixels, so dpr=1
 *   renders dots 2x bigger than the site's retina look; render the canvas at
 *   2160x1280 and let CSS downscale to 1080x640 = exactly what retina visitors see */
const SITE = '/Users/pedram/Developer/pedramgholizadeh/assets/js';
const patch = (s, from, to) => {
  if (!s.includes(from)) throw new Error('wave patch source not found: ' + from.slice(0, 60));
  return s.split(from).join(to);
};
const three = readFileSync(`${SITE}/three.min.js`, 'utf8').replace(/<\/script>/gi, '<\\/script>');
let cdemo = readFileSync(`${SITE}/cdemo.js`, 'utf8');
cdemo = patch(cdemo, "if ($('#home_wave').length > 0) {", 'if (true) {');
cdemo = patch(cdemo, "container = $('#home_wave');", "container = document.querySelector('#home_wave');");
cdemo = patch(cdemo, 'window.innerWidth', '1080');
cdemo = patch(cdemo, 'window.innerHeight', '640');
cdemo = patch(cdemo, 'requestAnimationFrame(animate);', ';');
cdemo = patch(cdemo, 'count += 0.1;', 'count = (window.__waveCount != null ? window.__waveCount : count);');
cdemo = patch(cdemo, 'renderer.setPixelRatio(window.devicePixelRatio);', 'renderer.setPixelRatio(2);');
cdemo = patch(cdemo, '    init();\r\n    animate();',
  '    init();\r\n    window.__waveRender = render;\r\n    animate();');
cdemo = cdemo.replace(/<\/script>/gi, '<\\/script>');

const bgScripts =
  `<script>/* site background stack (three.min.js r-old + cdemo.js, patched deterministic) */\n${three}\n</script>\n` +
  `<script>${cdemo}\n</script>`;

const html = readFileSync(new URL('../src/template.html', import.meta.url), 'utf8');
if (!html.includes('@@FONT_CSS@@')) throw new Error('template is missing @@FONT_CSS@@');
if (!html.includes('@@BG_SCRIPTS@@')) throw new Error('template is missing @@BG_SCRIPTS@@');
const out = html.replace('@@FONT_CSS@@', css).replace('@@BG_SCRIPTS@@', bgScripts);
writeFileSync(new URL('../src/index.html', import.meta.url), out);
console.log('built src/index.html (' + (out.length / 1024).toFixed(0) + 'K incl. fonts + wave scripts)');
