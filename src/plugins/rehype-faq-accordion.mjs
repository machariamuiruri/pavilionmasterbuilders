// Turns a blog post's FAQ section into the same click-to-open accordion the
// product pages use (see the 'faq' block in ProductSection.astro).
//
// A post opts in the same way faqsOf() in src/utils/blog.js reads it: a
// `## Frequently asked questions` (or `## FAQs`) heading, then one `###`
// question per answer. Each question and the content under it, up to the next
// `###` or `##`, becomes
//   <details class="pfaq-item"><summary><h3>Q</h3></summary><div class="pfaq-answer">A</div></details>
// inside a <div class="pfaq">. The answers stay in the HTML, just collapsed,
// so the FAQPage schema still matches what's on the page.
const FAQ_HEADING = /^(frequently asked questions|faqs?)$/i;

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

const isHeading = (node, tag) => node.type === 'element' && node.tagName === tag;

const el = (tagName, className, children) => ({
  type: 'element',
  tagName,
  properties: className ? { className: [className] } : {},
  children,
});

export default function rehypeFaqAccordion() {
  return (tree) => {
    const kids = tree.children;
    const start = kids.findIndex((n) => isHeading(n, 'h2') && FAQ_HEADING.test(textOf(n).trim()));
    if (start === -1) return;

    let end = kids.findIndex((n, i) => i > start && isHeading(n, 'h2'));
    if (end === -1) end = kids.length;

    const section = kids.slice(start + 1, end);
    const items = [];
    const before = []; // anything between the FAQ heading and the first question
    let current = null;
    for (const node of section) {
      if (isHeading(node, 'h3')) {
        current = { q: node, a: [] };
        items.push(current);
      } else if (current) {
        current.a.push(node);
      } else {
        before.push(node);
      }
    }
    if (items.length === 0) return;

    const accordion = el(
      'div',
      'pfaq',
      items.map(({ q, a }) =>
        el('details', 'pfaq-item', [el('summary', null, [q]), el('div', 'pfaq-answer', a)]),
      ),
    );
    kids.splice(start + 1, end - start - 1, ...before, accordion);
  };
}
