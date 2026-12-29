// Fails the build when a page points at an image that is not in dist/.
//
// A missing file shows as a broken picture on the live site, and nothing else
// catches it: Astro does not check paths under public/, and a helper such as
// smallPhoto() in src/utils/photos.js can name a file that was never made.
// Checks src, srcset, data-full and poster on every element, and the
// link-preview images (og:image, twitter:image) on our own domain.
//
//   node .github/scripts/check-images.mjs [dist]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const ourSite = /^https?:\/\/(www\.)?pavilionmasterbuilders\.com(?=\/)/;

const pages = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.html')) pages.push(path);
  }
})(dist);

const missing = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const urls = [];
  for (const [, attr, value] of html.matchAll(/\s(src|srcset|data-full|poster)="([^"]*)"/g)) {
    if (attr === 'srcset') urls.push(...value.split(',').map((part) => part.trim().split(/\s+/)[0]));
    else urls.push(value);
  }
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/g)) {
    if (!/(property|name)="(og:image|twitter:image)"/.test(tag)) continue;
    const content = tag.match(/content="([^"]*)"/);
    if (content && ourSite.test(content[1])) urls.push(content[1].replace(ourSite, ''));
  }
  for (const url of urls) {
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    const path = decodeURIComponent(url.split(/[?#]/)[0]);
    const file = join(dist, path.endsWith('/') ? join(path, 'index.html') : path);
    if (!existsSync(file)) missing.push(`${relative(dist, page)}: ${url}`);
  }
}

if (missing.length) {
  console.log('::error::These pages point at files that do not exist:');
  for (const line of [...new Set(missing)]) console.log(`  ${line}`);
  process.exit(1);
}
console.log(`Every image on all ${pages.length} pages exists.`);
