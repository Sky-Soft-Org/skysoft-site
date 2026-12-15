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

  // The entrance for the page below the hero, once, as each marked block comes into view:
  // [data-reveal] rises a little; with data-stagger its children rise one after another instead;
  // data-pop="selector" then pops those parts in turn (the custom-system buttons, the map's places).
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const parts = (el) => (el.hasAttribute('data-stagger') ? [...el.children] : [el]);
    const pops = (el) => (el.dataset.pop ? [...el.querySelectorAll(el.dataset.pop)] : []);
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray('[data-reveal]');
      blocks.forEach((el) => {
        // opacity, not visibility: a hidden block can still take keyboard focus, which scrolls it into view
        gsap.set(parts(el), { y: 22, opacity: 0 });
        gsap.set(pops(el), { opacity: 0, scale: 0.6 });
      });
      ScrollTrigger.batch(blocks, {
        start: 'top 88%', once: true,
        onEnter: (els) => {
          let k = 0;
          els.forEach((el) => {
            // a jump down the page (a header link) passes blocks that are already above the screen: just show them
            if (el.getBoundingClientRect().bottom < 0) {
              gsap.set([...parts(el), ...pops(el)], { clearProps: 'transform,opacity' });
              return;
            }
            gsap.timeline({ delay: Math.min(k, 3) * 0.1 })
              .to(parts(el), { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' })
              .to(pops(el), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.07, clearProps: 'transform,opacity' }, 0.3);
            k += 1;
          });
        },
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
