import {cpSync, readdirSync, readFileSync, writeFileSync, existsSync, statSync, mkdirSync} from 'node:fs';
import path from 'node:path';
const base = '/Florida-Future-Foundation';
const source = path.resolve('dist');
const output = path.resolve('_site');
mkdirSync(output, {recursive:true});
cpSync(source, output, {recursive:true});
const roots = readdirSync(source);
const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const rootUrl = new RegExp('(["\x27`(=]\\s*)/(' + roots.map(escape).join('|') + ')(?=[/\\s"\x27`?#)<]|$)', 'g');
let pages = 0;
function walk(directory) {
  for (const entry of readdirSync(directory, {withFileTypes:true})) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!/\.(html|css|js|json|svg)$/.test(entry.name) || file.includes(path.sep + 'vendor' + path.sep)) continue;
    let text = readFileSync(file, 'utf8').replace(rootUrl, `$1${base}/$2`);
    if (entry.name.endsWith(".html")) text = text.replace(/((?:href|src)=["'])\/(?=["'#?])/g, `$1${base}/`);
    writeFileSync(file, text);
    if (!entry.name.endsWith('.html')) continue;
    pages++;
    for (const match of text.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
      const value = match[1];
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) continue;
      const url = new URL(value, 'https://example.test' + base + '/' + path.relative(output, file).replaceAll('\\', '/'));
      if (!url.pathname.startsWith(base + '/')) throw new Error(`Link outside Pages base: ${file}: ${value}`);
      let target = path.join(output, decodeURIComponent(url.pathname.slice(base.length + 1)));
      if (existsSync(target) && statSync(target).isDirectory()) target = path.join(target, 'index.html');
      if (!existsSync(target)) throw new Error(`Missing local link: ${file}: ${value}`);
    }
  }
}
walk(output);
writeFileSync(path.join(output, '.nojekyll'), '');
console.log(`Prepared ${pages} HTML pages and verified their local links for ${base}/.`);

