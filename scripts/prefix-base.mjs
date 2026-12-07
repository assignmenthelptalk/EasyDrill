// Prefixes root-relative URLs in the built site with a base path, so the site can be
// served from a sub-path such as https://user.github.io/EasyDrill/.
// Usage: node scripts/prefix-base.mjs /EasyDrill   (run after `npm run build`)
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!base || !base.startsWith('/')) {
  console.error('Usage: node scripts/prefix-base.mjs /base-path');
  process.exit(1);
}

const DIST = new URL('../dist/', import.meta.url);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

// "/x" -> "/base/x", but never "//host" and never an already-prefixed path.
const root = `/(?!/|${base.slice(1)}/)`;
const attr = new RegExp(`\\b(href|src|poster|action)=(["'])${root}`, 'g');
const meta = new RegExp(`(url=)${root}`, 'gi');
const cssUrl = new RegExp(`url\\((["']?)${root}`, 'g');
const srcset = new RegExp(`\\b(srcset)=(["'])([^"']*)\\2`, 'g');

const prefixSrcset = (value) =>
  value.replace(/(^|,\s*)\/(?!\/)/g, (_, lead) => `${lead}${base}/`);

let changed = 0;
for await (const file of walk(DIST.pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  if (!/\.(html|css)$/.test(file)) continue;
  const before = await readFile(file, 'utf8');
  const after = before
    .replace(attr, `$1=$2${base}/`)
    .replace(meta, `$1${base}/`)
    .replace(cssUrl, `url($1${base}/`)
    .replace(srcset, (_, name, q, v) => `${name}=${q}${prefixSrcset(v)}${q}`);
  if (after !== before) {
    await writeFile(file, after);
    changed++;
  }
}
console.log(`Prefixed ${changed} files with ${base}`);
