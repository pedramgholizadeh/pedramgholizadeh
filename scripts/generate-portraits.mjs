import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const portraitSource = path.join(process.cwd(), 'assets', 'images', 'me');
const logoSource = path.join(process.cwd(), 'assets', 'images', 'logos');
const outputDir = path.join(process.cwd(), 'src', 'data');
const allowed = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif', '.svg']);

async function listImages(source) {
  try {
    return (await readdir(source, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && allowed.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

const portraitFiles = await listImages(portraitSource);
const profileFile = portraitFiles.find(
  (file) => path.basename(file, path.extname(file)).toLowerCase() === 'profile',
);
const timelineFiles = portraitFiles.filter((file) => file !== profileFile);

const logoFiles = await listImages(logoSource);
const businessLogos = {};
for (const file of logoFiles) {
  const stem = path.basename(file, path.extname(file)).toLowerCase();
  const url = `/assets/images/logos/${file}`;
  businessLogos[stem] = url;
  businessLogos[stem.replace(/[-\s_]/g, '')] = url;
}

await mkdir(outputDir, { recursive: true });
await writeFile(
  path.join(outputDir, 'portraits.generated.ts'),
  `// Generated from assets/images/me by scripts/generate-portraits.mjs
export const portraitImages: string[] = ${JSON.stringify(
    timelineFiles.map((file) => `/assets/images/me/${file}`),
    null,
    2,
  )};
export const profileImage: string = ${JSON.stringify(
    profileFile ? `/assets/images/me/${profileFile}` : '',
  )};
`,
  'utf8',
);
await writeFile(
  path.join(outputDir, 'logos.generated.ts'),
  `// Generated from assets/images/logos by scripts/generate-portraits.mjs
export const businessLogos: Record<string, string> = ${JSON.stringify(businessLogos, null, 2)};
`,
  'utf8',
);
