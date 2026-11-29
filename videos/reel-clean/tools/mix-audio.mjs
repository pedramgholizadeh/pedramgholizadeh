#!/usr/bin/env node
/* mix-audio.mjs — mux the composited silent video with the voice track plus the
 * SFX cue list, in one ffmpeg pass.
 *
 *   node mix-audio.mjs <silent-video.mp4> <out.mp4> [voice-source.mp4]
 *
 * voice-source defaults to assets/master.mp4 (the 1.2x reel master); for the
 * source-clock (144s) deliverables pass the original take instead.
 * Reads assets/cues.json (t seconds, file, vol). Voice stays untouched;
 * SFX sit far under it. Output AAC 192k @ 48 kHz, faststart.
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const [video, out, voiceArg] = process.argv.slice(2);
if (!video || !out) {
  console.error('usage: node mix-audio.mjs <silent-video.mp4> <out.mp4> [voice-source.mp4]');
  process.exit(1);
}
const root = path.resolve(import.meta.dirname, '..');
const cues = JSON.parse(readFileSync(path.join(root, 'assets/cues.json'), 'utf8'));

/* input 0 = silent video, input 1 = voice, inputs 2.. = sfx */
const voice = voiceArg ? path.resolve(voiceArg) : path.resolve(root, 'assets/master.mp4');
const inputs = ['-i', path.resolve(video), '-i', voice];
const chains = ['[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.0[voice]'];
const labels = ['[voice]'];
cues.forEach((c, i) => {
  inputs.push('-i', path.join(root, 'assets/sfx', c.file));
  const ms = Math.round(c.t * 1000);
  chains.push(
    `[${i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${c.vol},` +
    `adelay=${ms}:all=1[s${i}]`,
  );
  labels.push(`[s${i}]`);
});
chains.push(
  `${labels.join('')}amix=inputs=${labels.length}:duration=first:normalize=0:dropout_transition=0,` +
  `volume=7.6dB,alimiter=limit=0.82:level=false[aout]`,
);

const args = [
  '-v', 'error', '-y', ...inputs,
  '-filter_complex', chains.join(';'),
  '-map', '0:v', '-map', '[aout]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-movflags', '+faststart', '-shortest',
  path.resolve(out),
];
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
process.exit(r.status ?? 1);
