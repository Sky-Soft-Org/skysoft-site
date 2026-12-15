// Writes the pages' text into the built HTML, so search engines and link previews read it without
// running JavaScript: dist/index.html in Arabic, a new dist/en/index.html in English, and each
// product's English page at dist/en/<slug>/index.html (src/data/pages.js), each with its own
// address, title and descriptions. Runs at the end of `npm run build`, after the site's build and
// a server build of src/entry-server.jsx into dist-ssr, which it deletes.
// In the browser, src/main.jsx renders the page over this copy as it starts.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE = 'https://skysoft-erb.com/';
const { render, translations, PRODUCT_PAGES, PRODUCTS } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
const template = readFileSync('dist/index.html', 'utf8');

// One change to the page. One that finds nothing stops the build, so an edit to index.html
// can't quietly leave the English page with an Arabic title or address.
function swap(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: ${from} is not in dist/index.html`);
  return html.replaceAll(from, to);
}

const attr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The page in one language. `up` leads from that page's folder back to the site's root.
// `product` (a key of PRODUCT_PAGES) makes it that product's page; main.jsx reads it off the root.
function page(html, lang, up, product) {
  const text = render(lang, product)
    .replace(/<link rel="preload" as="image"[^>]*>/g, '') // image hints React adds on its own; the page never asked for them
    .replace(/ style="[^"]*"/g, '') // the security policy blocks style attributes in HTML; React sets them as it starts
    .replaceAll('="/assets/', `="${up}assets/`); // the server build links files from the root; the site links them relatively
  const root = product ? `<div id="root" data-product="${product}">` : '<div id="root">';
  // data-pre marks this copy until React replaces it (home.css keeps its entrances hidden till then)
  return swap(html, '<div id="root"></div>', `${root}<div data-pre>${text}</div></div>`);
}

// The template's head, for an English page at `address` (under SITE) whose files are `up` from it
function english(address, title, desc, up) {
  let html = template;
  html = swap(html, '<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(title)}</title>`);
  for (const name of ['name="description"', 'property="og:title"', 'property="og:description"']) {
    const value = name.includes('title') ? title : desc;
    const tag = new RegExp(`<meta ${name} content="[^"]*">`);
    if (!tag.test(html)) throw new Error(`prerender: <meta ${name}> is not in dist/index.html`);
    html = html.replace(tag, `<meta ${name} content="${attr(value)}">`);
  }
  html = swap(html, `<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}${address}">`);
  html = swap(html, `<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}${address}">`);
  html = swap(html, '<meta property="og:locale" content="ar_EG">', '<meta property="og:locale" content="en_US">');
  html = swap(html, '<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="ar_EG">');
  return swap(html, '="./', `="${up}`); // the icons, script and styles are up at the root
}

// Arabic, at the root
writeFileSync('dist/index.html', page(template, 'ar', './'));

// English, at en/: the same page with its own language, address, title and descriptions
const en = translations.en;
mkdirSync('dist/en', { recursive: true });
writeFileSync('dist/en/index.html', page(english('en/', en['meta.title'], en['meta.desc'], '../'), 'en', '../'));

// Each product's English page, at en/<slug>/. It has no Arabic twin, so the homepages' language
// links (hreflang) are taken out, and a breadcrumb trail tells search engines where it sits.
const HREFLANG = /\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g;
for (const [id, { slug, title, desc }] of Object.entries(PRODUCT_PAGES)) {
  const address = `en/${slug}/`;
  let html = english(address, title, desc, '../../');
  if ((html.match(HREFLANG) || []).length !== 3) throw new Error('prerender: expected 3 hreflang links in dist/index.html');
  html = html.replace(HREFLANG, '');
  html = swap(html, '<meta property="og:locale:alternate" content="ar_EG">', '');
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Sky Soft', item: `${SITE}en/` },
      { '@type': 'ListItem', position: 2, name: en[PRODUCTS.find((p) => p.id === id).title] },
    ],
  };
  html = swap(html, '</head>', `  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n</head>`);
  mkdirSync(`dist/${address}`, { recursive: true });
  writeFileSync(`dist/${address}index.html`, page(html, 'en', '../../', id));
}

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerender: wrote dist/index.html (ar), dist/en/index.html (en) and ${Object.keys(PRODUCT_PAGES).length} product pages under dist/en/`);
