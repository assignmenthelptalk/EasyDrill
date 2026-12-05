// Converts the WordPress export (Markdown + front matter) into Astro content files.
// Usage: node scripts/import-content.mjs <exportDir> <uploadsDir>
import fs from 'node:fs';
import path from 'node:path';

const [exportDir, uploadsDir] = process.argv.slice(2);
if (!exportDir || !uploadsDir) {
  console.error('Usage: node scripts/import-content.mjs <exportDir> <uploadsDir>');
  process.exit(1);
}

const OUT = path.resolve('src/content');
const PUBLIC_UPLOADS = path.resolve('public/uploads');
const ORIGIN = 'https://easydrillboreholeservices.co.ke';
const SKIP = new Set(['home', 'about', 'services', 'blog']); // hand-designed pages
const PHONE = 'tel:+254707803637';
const LINK_FIXES = new Map([
  ['http://contact', '/contact/'],
  ['http://+254707803637', PHONE],
  ['/getaquote', '/contact/'],
]);

const copied = new Set();
const missing = new Set();

/** Strip WordPress thumbnail suffix (-150x150) so we use the full-size original when it exists. */
function resolveUpload(rel) {
  const candidates = [rel.replace(/-\d+x\d+(\.\w+)$/, '$1'), rel];
  for (const c of candidates) {
    if (fs.existsSync(path.join(uploadsDir, c))) return c;
  }
  return null;
}

function useUpload(rel) {
  const found = resolveUpload(rel);
  if (!found) {
    missing.add(rel);
    return `/uploads/${rel}`;
  }
  if (!copied.has(found)) {
    const dest = path.join(PUBLIC_UPLOADS, found);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(uploadsDir, found), dest);
    copied.add(found);
  }
  return `/uploads/${found}`;
}

function fixHref(href) {
  if (LINK_FIXES.has(href)) return LINK_FIXES.get(href);
  return href.startsWith(ORIGIN) ? href.slice(ORIGIN.length) || '/' : href;
}

function splitFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error('No front matter');
  return { fm: m[1], body: m[2] };
}

function scalar(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, 'm'));
  return m ? m[1] : '';
}

function transformBody(body) {
  return body
    .replace(/\[Embedded video: ([^\]]+)\]/g, (_, p) => {
      const src = useUpload(p.trim());
      return `<video class="media" controls preload="metadata" src="${src}"></video>`;
    })
    .replace(/\[Button: ([^\]]*)\]\(([^)]*)\)/g, (_, label, href) => {
      const h = fixHref(href.trim());
      return `<a class="btn btn-primary" href="${h}">${label.trim()}</a>`;
    })
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
      const url = /^https?:|^\//.test(src) ? src : useUpload(src);
      return `![${alt}](${url})`;
    })
    .replace(/\]\((https:\/\/easydrillboreholeservices\.co\.ke[^)]*)\)/g, (_, h) => `](${fixHref(h)})`);
}

function yamlString(s) {
  return JSON.stringify(s);
}

function convert(file, kind) {
  const slug = path.basename(file, '.md');
  const raw = fs.readFileSync(file, 'utf8');
  const { fm, body } = splitFrontMatter(raw);
  const status = scalar(fm, 'status');
  const trimmed = body.trim();
  if (status !== 'publish' || !trimmed || SKIP.has(slug)) return null;

  const og = scalar(fm, 'og_image');
  const meta = {
    title: scalar(fm, 'title'),
    slug,
    url: scalar(fm, 'url'),
    seoTitle: scalar(fm, 'seo_title'),
    seoDescription: scalar(fm, 'seo_description'),
    date: scalar(fm, 'date'),
    modified: scalar(fm, 'modified'),
    ogImage: og ? useUpload(og) : '',
  };
  const front = Object.entries(meta)
    .map(([k, v]) => `${k}: ${yamlString(v)}`)
    .join('\n');

  const outDir = path.join(OUT, kind);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${slug}.md`), `---\n${front}\n---\n\n${transformBody(trimmed)}\n`);
  return `${kind}/${slug}`;
}

const done = [];
for (const kind of ['pages', 'posts']) {
  const dir = path.join(exportDir, kind);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const r = convert(path.join(dir, f), kind);
    if (r) done.push(r);
  }
}

console.log('Imported:', done.join(', '));
console.log(`Copied ${copied.size} media files.`);
if (missing.size) console.log('Missing from uploads:', [...missing].join(', '));
