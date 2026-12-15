// The site's pages as HTML, for scripts/prerender.mjs: the build writes the homepage into index.html
// (Arabic) and en/index.html (English), and each product's English page into en/<slug>/index.html,
// so search engines read the pages' text without running them. In the browser, src/main.jsx
// renders the same page over it.
import { renderToString } from 'react-dom/server';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import Home from './home/Home.jsx';
import ProductPage from './home/ProductPage.jsx';

export { translations } from './i18n/translations.js';
export { PRODUCT_PAGES } from './data/pages.js';
export { PRODUCTS } from './data/products.js';

// `product` is a key of PRODUCT_PAGES; without one, the homepage
export const render = (lang, product) =>
  renderToString(
    <LanguageProvider lang={lang}>
      {product ? <ProductPage id={product} /> : <Home />}
    </LanguageProvider>,
  );
