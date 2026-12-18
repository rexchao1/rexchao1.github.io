// Reads the public contribution calendar from github.com/rexchao1 (no login, the same page the profile shows) and
// writes src/github.json: the total for the last year and each day's level (0 to 4). Runs before every build. If
// GitHub can't be reached or the page changes shape, it keeps the json already there, so a build never fails on it.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'rexchao1';
const OUT = 'src/github.json';

try {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'portfolio-build' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const total = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replace(/,/g, ''));
  const days = [...html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?data-level="(\d)"/g)]
    .map((m) => [m[1], Number(m[2])])
    .sort((a, b) => a[0].localeCompare(b[0]));
  if (!total || days.length < 300) throw new Error(`unexpected page: total ${total}, ${days.length} days`);
  const next = { user: USER, total, days };
  const prev = (() => { try { return readFileSync(OUT, 'utf8'); } catch { return ''; } })();
  const text = JSON.stringify(next) + '\n';
  if (text !== prev) writeFileSync(OUT, text);
  console.log(`github: ${total} contributions, ${days.length} days${text === prev ? ' (unchanged)' : ''}`);
} catch (e) {
  console.warn(`github: kept the saved calendar (${e.message})`);
}
