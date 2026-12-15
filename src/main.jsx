import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// the styles first: src/home/motion.js reads them as it loads
import './styles.css';
import './home/home.css';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
// The homepage (src/home). The page before it is App.jsx, still here: importing App instead brings it back.
import Home from './home/Home.jsx';
import ProductPage from './home/ProductPage.jsx';
import { PRODUCT_PAGES } from './data/pages.js';

// A product's own page says which product it is on its root (scripts/prerender.mjs);
// on the dev server, ?product=erp opens one
const root = document.getElementById('root');
const product = root.dataset.product || new URLSearchParams(window.location.search).get('product');

createRoot(root).render(
  <StrictMode>
    {PRODUCT_PAGES[product] ? (
      <LanguageProvider lang="en"><ProductPage id={product} /></LanguageProvider>
    ) : (
      <LanguageProvider><Home /></LanguageProvider>
    )}
  </StrictMode>,
);
