import { readdirSync, readFileSync } from 'node:fs';
import { slugify } from '../utils/blog.js';

// Real "last changed" dates for the sitemap, keyed by URL path.
//
// Stamping every URL with the build time told Google that all pages changed on
// every deploy. Google ignores lastmod once it finds it unreliable, so only
// pages whose date is actually known get one:
//   - a blog post: its updatedDate, or pubDate if it was never updated
//   - /blog/ and each category page: the newest date among the posts listed
// Every other page is left without a date, which is valid.
const BLOG_DIR = new URL('../content/blog/', import.meta.url);

const field = (frontmatter, name) =>
  frontmatter
    .match(new RegExp(`^${name}:[ \\t]*(.+)$`, 'm'))?.[1]
    .replace(/\s+#.*$/, '')
    .trim()
    .replace(/^(["'])(.*)\1$/, '$2');

export function sitemapDates() {
  const dates = new Map();
  const keepNewest = (path, date) => {
    if (!dates.has(path) || date > dates.get(path)) dates.set(path, date);
  };

  for (const file of readdirSync(BLOG_DIR).filter((name) => name.endsWith('.md'))) {
    // Windows checkouts have CRLF endings; normalise before matching.
    const text = readFileSync(new URL(file, BLOG_DIR), 'utf8').replace(/\r\n/g, '\n');
    const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1];
    if (!frontmatter || field(frontmatter, 'draft') === 'true') continue;

    const date = new Date(field(frontmatter, 'updatedDate') ?? field(frontmatter, 'pubDate'));
    if (Number.isNaN(date.valueOf())) continue;

    keepNewest(`/blog/${file.replace(/\.md$/, '')}/`, date);
    keepNewest('/blog/', date);
    const category = field(frontmatter, 'category');
    if (category) keepNewest(`/blog/category/${slugify(category)}/`, date);
  }
  return dates;
}
