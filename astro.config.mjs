import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeFaqAccordion from './src/plugins/rehype-faq-accordion.mjs';
import { sitemapDates } from './src/plugins/sitemap-dates.mjs';

const lastChanged = sitemapDates();

// Static site — outputs plain HTML/CSS/JS to dist/, deploys anywhere (cPanel, Netlify, etc.)
// `site` is required by the sitemap integration and by the canonical URLs in BaseLayout.
export default defineConfig({
  site: 'https://www.pavilionmasterbuilders.com',

  // Every route builds to <dir>/index.html, so the canonical form of a URL ends
  // in a slash -- which is what the sitemap and the canonical tags have always
  // emitted. Internal hrefs did not, so Apache's DirectorySlash answered each
  // one with a 301 to the slashed form. Every internal link on the site was a
  // redirect hop. 'always' makes the dev server enforce in development what the
  // host enforces in production, so the mismatch cannot silently return.
  trailingSlash: 'always',

  // A blog post's FAQ section renders as a click-to-open accordion, the same
  // as the FAQs on the product pages.
  markdown: {
    rehypePlugins: [rehypeFaqAccordion],
  },

  integrations: [
    // lastmod only helps if Google can trust it, so it carries real content
    // dates rather than the build time. See src/plugins/sitemap-dates.mjs.
    sitemap({
      serialize(item) {
        const date = lastChanged.get(new URL(item.url).pathname);
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],
});
