// Lists every TODO a visitor would see on the built site (anything marked class="todo").
// Run `npm run todos` before going live; it builds first and exits with an error while any remain.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const hits = [];
const walk = (p) => {
  if (statSync(p).isDirectory()) return readdirSync(p).forEach((f) => walk(join(p, f)));
  if (!p.endsWith('.html')) return;
  for (const m of readFileSync(p, 'utf8').matchAll(/class="todo"[^>]*>([^<]*)/g)) {
    hits.push(`${p.replace(/^dist\//, '/').replace(/index\.html$/, '')}  ${m[1].trim()}`);
  }
};
walk('dist');
if (hits.length) {
  console.log(`${hits.length} TODOs left:\n` + hits.join('\n'));
  process.exit(1);
}
console.log('No TODOs left.');
