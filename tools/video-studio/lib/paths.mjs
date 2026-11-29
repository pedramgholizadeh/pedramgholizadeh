import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const STUDIO_ROOT = path.resolve(here, '..');
export const REPO_ROOT = path.resolve(here, '../../..');
export const SKILL_ROOT = path.join(REPO_ROOT, '.qoder/skills/pedram');
export const TEMPLATE_DIR = path.join(SKILL_ROOT, 'templates/video-2x1');
export const OVERLAY_TEMPLATE_DIR = path.join(SKILL_ROOT, 'templates/overlay-2x1');
export const SRT_TOOL = path.join(SKILL_ROOT, 'scripts/srt.mjs');
export const FETCH_ICONS_TOOL = path.join(SKILL_ROOT, 'scripts/fetch-icons.mjs');

/* The studio's own harvested kit: sound effects by category, the liquid-glass
 * overlay starter and the icon module. Filled by scripts/harvest.mjs. */
export const STUDIO_ASSETS = path.join(STUDIO_ROOT, 'assets');
export const SFX_DIR = path.join(STUDIO_ASSETS, 'sfx');
export const SFX_INDEX = path.join(STUDIO_ASSETS, 'sfx-index.json');
export const MOTION_TEMPLATE = path.join(STUDIO_ASSETS, 'overlay-template');
export const ICON_MODULE = path.join(MOTION_TEMPLATE, 'modules/icons.js');
export const HARVEST_INFO = path.join(STUDIO_ASSETS, 'harvest.json');
export const JOBS_ROOT = path.join(REPO_ROOT, 'videos/studio');
export const CONFIG_DIR = path.join(REPO_ROOT, '.qoder-studio');
export const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

const coolCandidates = [
  path.join(REPO_ROOT, '.qoder/skills/cool-render/scripts/cool-run'),
  path.join(os.homedir(), '.qoder/skills/cool-render/scripts/cool-run'),
];

/** The cool-render wrapper, or null when the skill is not installed. */
export const COOL_RUN = coolCandidates.find((p) => fs.existsSync(p)) ?? null;
export const FIT_SIZE = COOL_RUN ? path.join(path.dirname(COOL_RUN), 'fit-size') : null;

/** HyperFrames is used through npx so the repo carries no dependency of its own. */
export const HYPERFRAMES_VERSION = process.env.HYPERFRAMES_VERSION || '0.9.8';

export function npxHyperframes(args, { version = HYPERFRAMES_VERSION } = {}) {
  return { cmd: 'npx', args: ['--yes', `hyperframes@${version}`, ...args] };
}

export function jobDir(id) {
  return path.join(JOBS_ROOT, id);
}
