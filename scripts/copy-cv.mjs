import { cp } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();

// Keep the legacy CV routes available to every deployment target, including
// hosts that build directly from `next build` and only serve `public/`.
await cp(path.join(root, 'cv'), path.join(root, 'public', 'cv'), { recursive: true });
await cp(path.join(root, 'cv.pdf'), path.join(root, 'public', 'cv.pdf'));
