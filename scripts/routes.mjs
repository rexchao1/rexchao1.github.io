// Copies dist/index.html to dist/<id>/index.html for each project, so /edition and the others load directly on
// GitHub Pages and Vercel without a rewrite rule. Ids are read from src/content.ts.
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';

const src = readFileSync('src/content.ts', 'utf8');
const ids = [...src.slice(src.indexOf('export const PROJECTS')).matchAll(/^    id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
for (const id of ids) {
  mkdirSync(`dist/${id}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${id}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`routes: ${ids.join(', ')}`);
