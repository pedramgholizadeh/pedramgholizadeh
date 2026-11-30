import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const frameDir = path.join(process.cwd(), 'public', 'images', 'frame');
const outputFile = path.join(process.cwd(), 'src', 'data', 'frameProjects.generated.ts');
const allowed = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif', '.svg']);

let files = [];
try {
  files = await readdir(frameDir, { withFileTypes: true });
} catch {
  files = [];
}

const projects = files
  .filter(
    (entry) =>
      entry.isFile() &&
      allowed.has(path.extname(entry.name).toLowerCase()) &&
      !entry.name.startsWith('.'),
  )
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))
  .map((entry, index) => {
    const stem = path.basename(entry.name, path.extname(entry.name));
    const cleaned = stem
      .replace(/^\d+[\s._-]*/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const title =
      cleaned && !/^screenshot(?:\(\d+\))?$/i.test(cleaned)
        ? cleaned
        : `Project ${String(index + 1).padStart(2, '0')}`;

    return {
      id: stem,
      src: `/images/frame/${encodeURIComponent(entry.name)}`,
      title,
    };
  });

await writeFile(
  outputFile,
  `export interface FrameProject {
  id: string;
  src: string;
  title: string;
}

export const frameProjects: FrameProject[] = ${JSON.stringify(projects, null, 2)};
`,
  'utf8',
);

console.log(`Generated ${projects.length} project frame(s).`);
