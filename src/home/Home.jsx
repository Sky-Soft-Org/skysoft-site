// The homepage: one calm page, Arabic or English, light or dark.
// The header (language, theme, mobile menu) is the site's own Header.
import { useLayoutEffect, useEffect } from 'react';
import Header from '../components/Header.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';
import { gsap, ScrollTrigger, motionOk } from './motion.js';
import Hero from './Hero.jsx';
import Products from './Products.jsx';
import Custom from './Custom.jsx';
import Clients from './Clients.jsx';
import { Why, Process, Faq } from './Company.jsx';
import { Contact, Footer } from './Contact.jsx';

export default function Home() {
  const { t, lang } = useLang();

  // One quiet entrance for the page below the hero: each marked block rises a little, once, as it comes into view
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { y: 22, autoAlpha: 0 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
      });
    });
    return () => ctx.revert();
  }, []);

  // The other language sets the text at other lengths, so the blocks move: measure them again
  useEffect(() => {
    if (motionOk()) ScrollTrigger.refresh();
  }, [lang]);

  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <Products />
        <Custom />
        <Clients />
        <Why />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
