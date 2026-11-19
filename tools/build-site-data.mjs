#!/usr/bin/env node
// Bundles the editable sources into the single data file the site ships:
//
//   node tools/build-site-data.mjs
//
//   i18n/en.json + i18n/fa.json + i18n/ar.json  ->  SITE_DATA.i18n
//   services.json                               ->  SITE_DATA.services
//   data/open-source.json                       ->  SITE_DATA.repos
//
// The site loads nothing at runtime (no fetches), so after editing any of the
// sources this script must run again and its output committed.
import { readFile, writeFile } from 'node:fs/promises';

const i18n = {};
for (const lang of ['en', 'fa', 'ar']) {
  i18n[lang] = JSON.parse(await readFile(`i18n/${lang}.json`, 'utf8'));
}

const { services } = JSON.parse(await readFile('services.json', 'utf8'));
const { repos } = JSON.parse(await readFile('data/open-source.json', 'utf8'));

const data = { i18n, services, repos };

await writeFile(
  'assets/js/site-data.js',
  `(function () {\n  "use strict";\n  window.SITE_DATA = ${JSON.stringify(data)};\n})();\n`
);

console.log(`assets/js/site-data.js written: ${Object.keys(i18n).length} languages, ${services.length} services, ${repos.length} repos.`);
