// Copy dist/ to <out>/ with every root-absolute URL rewritten to a relative one,
// and directory URLs pointed at index.html, so the static build works when served
// from an unknown sub-path (e.g. a Claude artifact or a file:// preview).
// Usage: node scripts/relativize.mjs dist out/site
import { readdir, readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { join, relative, dirname, extname, posix } from 'node:path';

const [src, out] = process.argv.slice(2);
const files = [];
async function walk(d) { for (const e of await readdir(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? await walk(p) : files.push(p); } }
await walk(src);

const fix = (url, fromDir) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  let [path, rest = ''] = url.split(/(?=[?#])/);
  if (path.endsWith('/')) path += 'index.html';
  else if (!extname(path)) path += '/index.html';
  let rel = posix.relative(fromDir, path.slice(1)) || 'index.html';
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel + rest;
};

for (const f of files) {
  const relPath = relative(src, f).split('\\').join('/');
  const dest = join(out, relPath);
  await mkdir(dirname(dest), { recursive: true });
  const ext = extname(f);
  if (!['.html', '.css', '.js'].includes(ext)) { await copyFile(f, dest); continue; }
  const fromDir = posix.dirname(relPath) === '.' ? '' : posix.dirname(relPath);
  let s = await readFile(f, 'utf8');
  // attributes
  s = s.replace(/\b(href|src|action|poster|data-src)=(["'])(\/[^"']*)\2/g, (_, a, q, u) => `${a}=${q}${fix(u, fromDir)}${q}`);
  // srcset lists
  s = s.replace(/\b(srcset|imagesrcset)=(["'])([^"']*)\2/g, (_, a, q, list) =>
    `${a}=${q}${list.split(',').map((part) => part.trim().replace(/^(\/\S+)/, (u) => fix(u, fromDir))).join(', ')}${q}`);
  // css url()
  s = s.replace(/url\((["']?)(\/[^)"']+)\1\)/g, (_, q, u) => `url(${q}${fix(u, fromDir)}${q})`);
  // js string imports of /_astro/
  s = s.replace(/(["'`])\/_astro\//g, (_, q) => `${q}${fix('/_astro/', fromDir).replace(/index\.html$/, '')}`);
  // remove speculation rules (cross-origin sandbox can't use them) — harmless if kept, but noisy
  await writeFile(dest, s);
}
console.log(`relativized ${files.length} files into ${out}`);
