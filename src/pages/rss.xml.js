// Build-time RSS feed, emitted as a static /rss.xml.
//
// Reads the same blog collection, and the same published/newest-first rules,
// as the listing pages — so a draft hidden from /blog/ is hidden here too.
// Links are made absolute from `site` in astro.config.mjs.

import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { publishedPosts } from '../utils/blog.js';

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET(context) {
  const posts = publishedPosts(await getCollection('blog'));

  return rss({
    title: 'Pavilion Master Builders Blog',
    description:
      'Practical guidance on Light Gauge Steel, Fibre Cement, Decra Roofing and alternative building in Kenya.',
    site: context.site,
    // Trailing slash matches the canonical form of every page (trailingSlash: 'always').
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.slug}/`,
      categories: [post.data.category, ...post.data.tags],
      // RSS's own <author> must be an email address, so the writer's name goes
      // in dc:creator, which feed readers show as the author.
      customData: `<dc:creator>${escapeXml(post.data.author)}</dc:creator>`,
    })),
    // atom:link rel="self" tells feed readers the feed's own canonical address;
    // the W3C Feed Validator recommends it for RSS 2.0.
    xmlns: { atom: 'http://www.w3.org/2005/Atom', dc: 'http://purl.org/dc/elements/1.1/' },
    customData: [
      '<language>en-ke</language>',
      `<atom:link href="${new URL('rss.xml', context.site)}" rel="self" type="application/rss+xml" />`,
    ].join(''),
  });
}
