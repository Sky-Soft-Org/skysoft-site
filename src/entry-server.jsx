// The homepage as HTML, for scripts/prerender.mjs: the build writes it into index.html (Arabic)
// and en/index.html (English), so search engines read the page's text without running it.
// In the browser, src/main.jsx renders the same page over it.
import { renderToString } from 'react-dom/server';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import Home from './home/Home.jsx';

export { translations } from './i18n/translations.js';

export const render = (lang) =>
  renderToString(
    <LanguageProvider lang={lang}>
      <Home />
    </LanguageProvider>,
  );
