import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const source = path.join(process.cwd(), 'assets', 'images', 'me');
const output = path.join(process.cwd(), 'src', 'data', 'portraits.generated.ts');
const allowed = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif']);

let files = [];
try {
  files = (await readdir(source, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && allowed.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
} catch {
  files = [];
}

const images = files.map((file) => `/assets/images/me/${file}`);
await mkdir(path.dirname(output), { recursive: true });
await writeFile(
  output,
  `// Generated from assets/images/me by scripts/generate-portraits.mjs\nexport const portraitImages: string[] = ${JSON.stringify(images, null, 2)};\n`,
  'utf8',
);
