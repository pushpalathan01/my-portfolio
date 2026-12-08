// Build-time prerender (ARCHITECTURE.md §4, PRD AC9): writes the fully rendered page
// into dist/index.html so every word is visible without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const templatePath = `${root}dist/index.html`;
const template = readFileSync(templatePath, 'utf8');
if (!template.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> placeholder');

const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);
const html = render();
if (!html || html.length < 1000) throw new Error('Prerender produced too little HTML');

writeFileSync(templatePath, template.replace('<!--app-->', html));
rmSync(`${root}dist-ssr`, { recursive: true, force: true });
console.log(`prerender: wrote dist/index.html (${html.length} characters of rendered markup)`);
