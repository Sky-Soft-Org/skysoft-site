import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { translations } from './translations.js';

const LanguageContext = createContext(null);

// The address says the language: /en/ is the English page, the site's root is Arabic (the main
// language). ?lang=ar|en still works, for links made before /en/ existed.
const EN_PATH = /\/en(\/(index\.html)?)?$/;
function getInitialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl;
  return EN_PATH.test(window.location.pathname) ? 'en' : 'ar';
}

// The language's own address: the site's root for Arabic, en/ under it for English.
// The root may be a folder, as on the GitHub Pages copy (/skysoft-site/).
function addressFor(lang) {
  const root = window.location.pathname.replace(/(en\/?)?(index\.html)?$/, '');
  const query = new URLSearchParams(window.location.search);
  query.delete('lang');
  const search = query.toString();
  return `${lang === 'en' ? `${root}en/` : root}${search ? `?${search}` : ''}${window.location.hash}`;
}

// `lang` is given at build time (scripts/prerender.mjs), where there is no address to read, and on a
// product page (main.jsx), which is in English only and keeps its own address, title and description
export function LanguageProvider({ lang: given, children }) {
  const [lang, setLang] = useState(() => given ?? getInitialLang());

  // Runs before paint so Arabic visitors never see a left-to-right flash
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (given) return;
    document.title = translations[lang]['meta.title'];
    document.querySelector('meta[name="description"]')?.setAttribute('content', translations[lang]['meta.desc']);
    // the switch changes the language in place, so the address follows it
    const address = addressFor(lang);
    if (address !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState(window.history.state, '', address);
    }
  }, [lang, given]);

  const t = useCallback(
    (key) => {
      const value = translations[lang][key];
      if (value === undefined) {
        if (import.meta.env.DEV) console.warn(`Missing ${lang} translation:`, key);
        return translations.en[key] ?? key;
      }
      return value;
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, t, toggleLang: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')) }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
