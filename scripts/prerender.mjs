// Writes the homepage's text into the built pages, so search engines and link previews read it
// without running JavaScript: dist/index.html in Arabic, and a new dist/en/index.html in English
// (the English page's own address, title and descriptions). Runs at the end of `npm run build`,
// after the site's build and a server build of src/entry-server.jsx into dist-ssr, which it deletes.
// In the browser, src/main.jsx renders the page over this copy as it starts.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE = 'https://skysoft-erb.com/';
const { render, translations } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
const template = readFileSync('dist/index.html', 'utf8');

// One change to the page. One that finds nothing stops the build, so an edit to index.html
// can't quietly leave the English page with an Arabic title or address.
function swap(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: ${from} is not in dist/index.html`);
  return html.replaceAll(from, to);
}

const attr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The page in one language. `up` leads from that page's folder back to the site's root.
function page(html, lang, up) {
  const text = render(lang)
    .replace(/<link rel="preload" as="image"[^>]*>/g, '') // image hints React adds on its own; the page never asked for them
    .replace(/ style="[^"]*"/g, '') // the security policy blocks style attributes in HTML; React sets them as it starts
    .replaceAll('="/assets/', `="${up}assets/`); // the server build links files from the root; the site links them relatively
  // data-pre marks this copy until React replaces it (home.css keeps its entrances hidden till then)
  return swap(html, '<div id="root"></div>', `<div id="root"><div data-pre>${text}</div></div>`);
}

// Arabic, at the root
writeFileSync('dist/index.html', page(template, 'ar', './'));

// English, at en/: the same page with its own language, address, title and descriptions
const en = translations.en;
let html = template;
html = swap(html, '<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
html = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(en['meta.title'])}</title>`);
for (const name of ['name="description"', 'property="og:title"', 'property="og:description"']) {
  const value = name.includes('title') ? en['meta.title'] : en['meta.desc'];
  const tag = new RegExp(`<meta ${name} content="[^"]*">`);
  if (!tag.test(html)) throw new Error(`prerender: <meta ${name}> is not in dist/index.html`);
  html = html.replace(tag, `<meta ${name} content="${attr(value)}">`);
}
html = swap(html, `<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}en/">`);
html = swap(html, `<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}en/">`);
html = swap(html, '<meta property="og:locale" content="ar_EG">', '<meta property="og:locale" content="en_US">');
html = swap(html, '<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="ar_EG">');
html = swap(html, '="./', '="../'); // the icons, script and styles are one folder up
mkdirSync('dist/en', { recursive: true });
writeFileSync('dist/en/index.html', page(html, 'en', '../'));

rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerender: wrote dist/index.html (ar) and dist/en/index.html (en)');
