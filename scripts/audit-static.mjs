import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('out');
const pages = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full);
    else if (item.name.endsWith('.html')) pages.push(full);
  }
}
walk(root);
const failures = [];
let checked = 0;
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/.test(href)) continue;
    const url = new URL(href, `https://sleektown.github.io/${path.relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '')}`);
    if (url.host !== 'sleektown.github.io') continue;
    const target = path.join(root, decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
    const resolved = fs.existsSync(target) ? target : fs.existsSync(`${target}/index.html`) ? `${target}/index.html` : target;
    checked++;
    if (!fs.existsSync(resolved)) failures.push(`${path.relative(root, file)}: missing ${href}`);
    else if (url.hash && resolved.endsWith('.html') && !fs.readFileSync(resolved, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) failures.push(`${path.relative(root, file)}: missing anchor ${href}`);
  }
}
console.log(`Checked ${checked} local links and assets across ${pages.length} HTML pages.`);
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
