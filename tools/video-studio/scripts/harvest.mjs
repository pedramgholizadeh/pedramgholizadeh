#!/usr/bin/env node
/* harvest.mjs — copy the proven video tooling that already lives in this repo
 * and in the local skill libraries into the studio's own assets, so the studio
 * renders from files it owns (no runtime dependency on a skill folder).
 *
 *   node tools/video-studio/scripts/harvest.mjs          # copy what is missing
 *   node tools/video-studio/scripts/harvest.mjs --force  # recopy everything
 *
 * Sources are optional: a missing library is reported and skipped, never fatal.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(here, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '../..');
const SKILL_ROOT = path.join(REPO_ROOT, '.qoder/skills/pedram');
const DEST = path.join(STUDIO_ROOT, 'assets');
const force = process.argv.includes('--force');

const SHOTCRAFT = path.join(os.homedir(), '.agents/skills/video-creation/references/video-shotcraft');

/** Sound effects: one file per motion action, grouped by category. */
const SFX = {
  ui: ['pop', 'ui-click-tone', 'ui-message-pop', 'ui-confirm-tone', 'ui-tone-quick', 'ui-select-modern',
    'chime-crystal', 'ui-success-soft', 'ui-notify-tech', 'switch-tap', 'hitech-touch-magnet'],
  glass: ['glass-hit-cine', 'glass-plate-slide', 'glass-break-hammer'],
  data: ['data-scan', 'data-compute', 'data-load-os', 'sweep-digital', 'glitch-virtual-quick',
    'power-up-electronic', 'whoosh-electric'],
  text: ['typewriter-digital', 'typewriter-hit-single', 'keyboard', 'write-fast', 'marker-pen-line'],
  transition: ['whoosh-fast', 'sweep-fast', 'swoosh-quick', 'transition-tech-slide', 'air-woosh-quick',
    'warp-slide', 'whoosh-big', 'transition-soft'],
  counter: ['clock-tick-single', 'countdown-bleeps', 'clock-knob-spin'],
  impact: ['hit-fast-exciting', 'bass-hit-short', 'impact-zoom-quick', 'hit-weak', 'impact-transition'],
  riser: ['riser-cine'],
  fluid: ['water-bubble', 'liquid-bubble', 'water-drop-cave'],
  light: ['sparkle-touch', 'sparkle', 'shimmer-sparkle-sweep', 'light-aura'],
};

const SFX_SOURCES = [
  path.join(SHOTCRAFT, 'assets/audio/sfx'),
  path.join(REPO_ROOT, 'videos/overlay-claude/assets/audio'), // flat fallback, category unknown
];

let copied = 0;
let skipped = 0;
const missing = [];

function copy(src, dest) {
  if (fs.existsSync(dest) && !force) {
    skipped++;
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  copied++;
}

function findSfx(name) {
  for (const root of SFX_SOURCES) {
    if (!fs.existsSync(root)) continue;
    const flat = path.join(root, `${name}.mp3`);
    if (fs.existsSync(flat)) return flat;
    for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      const hit = path.join(root, dir.name, `${name}.mp3`);
      if (fs.existsSync(hit)) return hit;
    }
  }
  return null;
}

for (const [cat, names] of Object.entries(SFX)) {
  for (const name of names) {
    const src = findSfx(name);
    if (!src) {
      missing.push(`${cat}/${name}`);
      continue;
    }
    copy(src, path.join(DEST, 'sfx', cat, `${name}.mp3`));
  }
}

/* The motion starter: liquid glass, icon module, beat pattern. Copied into the
 * studio so the motion writer owns its own template, independent of the skill. */
const OVERLAY_TEMPLATE = path.join(SKILL_ROOT, 'templates/overlay-2x1');
for (const rel of [
  'compositions/overlays.html',
  'modules/icons.js',
  'index.html',
  'assets/hypermotion.js',
  'assets/vendor/gsap.min.js',
  'assets/fonts/vazirmatn.css',
  'assets/fonts/vazirmatn-arabic-100-900.woff2',
  'assets/fonts/vazirmatn-latin-100-900.woff2',
  'assets/fonts/vazirmatn-latin-ext-100-900.woff2',
]) {
  const src = path.join(OVERLAY_TEMPLATE, rel);
  if (fs.existsSync(src)) copy(src, path.join(DEST, 'overlay-template', rel));
  else missing.push(`overlay/${rel}`);
}

/* The 125 shot cards stay where they are (they are prose references, not build
 * inputs); record where they live so the handoff can point an agent at them. */
const provenance = {
  harvestedAt: new Date().toISOString(),
  sfxLibrary: fs.existsSync(path.join(SHOTCRAFT, 'assets/audio/sfx')) ? path.join(SHOTCRAFT, 'assets/audio/sfx') : null,
  shotCards: fs.existsSync(path.join(SHOTCRAFT, 'references/shots')) ? path.join(SHOTCRAFT, 'references/shots') : null,
  overlayTemplate: OVERLAY_TEMPLATE,
  iconsTool: path.join(SKILL_ROOT, 'scripts/fetch-icons.mjs'),
  onsetsTool: path.join(SKILL_ROOT, 'scripts/measure-onsets.mjs'),
  collageGraph: path.join(REPO_ROOT, 'videos/reel-clean/tools'),
};
fs.mkdirSync(DEST, { recursive: true });
fs.writeFileSync(path.join(DEST, 'harvest.json'), JSON.stringify(provenance, null, 2) + '\n', 'utf8');

const count = (dir) =>
  fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.mp3')).length : 0;
const cats = fs.existsSync(path.join(DEST, 'sfx'))
  ? fs.readdirSync(path.join(DEST, 'sfx'), { withFileTypes: true }).filter((d) => d.isDirectory())
  : [];

console.log(`sfx: ${cats.reduce((n, d) => n + count(path.join(DEST, 'sfx', d.name)), 0)} files in ${cats.length} categories`);
console.log(`copied ${copied}, already present ${skipped}`);
if (missing.length) console.log('NOT FOUND (skipped):', missing.join(', '));
