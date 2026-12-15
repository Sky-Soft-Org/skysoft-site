import { useLayoutEffect, useRef, useState } from 'react';
import { Brand } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { COMPANY, whatsappUrl } from '../data/company.js';
import { PRODUCTS } from '../data/products.js';
import { PICK_EVENT } from '../data/showcase.js';
import { gsap, motionOk, t } from './motion.js';

// The WhatsApp message itself, ready to send: the visitor only picks what it asks about.
export function Contact() {
  const root = useRef(null);
  const [about, setAbout] = useState(t(PRODUCTS[0].title));
  const [before, after] = t('wa.ask').split('{x}');

  // The sky rises over the page once more, as it did under the hero
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.px-rise', { scaleY: 0 }, {
        scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 45%', scrub: 0.4 },
      });
      gsap.from('.ct-card', { y: 80, scale: 0.94, duration: 1.1, scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ct" id="contact" aria-labelledby="cta-title" ref={root}>
      <div className="px-rise" aria-hidden="true" />
      <div className="container ct-grid">
        <div>
          <h2 id="cta-title">{t('cta.title')}</h2>
          <p className="ct-sub">{t('cta.sub')}</p>
          <a className="ct-tel" href={COMPANY.phoneHref}>
            <Icon name="phone" /><span>{t('cta.call')}</span> <b className="ltr">{COMPANY.phone}</b>
          </a>
        </div>

        <div className="ct-card">
          <p className="ct-message">
            {before}
            <select value={about} onChange={(e) => setAbout(e.target.value)} aria-label={t('cta.asks')}>
              {PRODUCTS.map((p) => <option key={p.id}>{t(p.title)}</option>)}
              <option>{t('custom.name')}</option>
            </select>
            {after}
          </p>
          <a className="btn btn-primary" href={whatsappUrl(before + about + after)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />{t('cta.wa')}<span className="visually-hidden">{t('label.newTab')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer ft">
      <div className="container foot-grid">
        <div className="foot-brand">
          <Brand />
          <p>{t('foot.about')}</p>
        </div>
        <div className="foot-col">
          <h2>{t('nav.products')}</h2>
          {/* href scrolls to the showcase; the event opens this product's tab there */}
          {PRODUCTS.map((p) => (
            <a key={p.id} href="#live" onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: p.id }))}>{t(p.title)}</a>
          ))}
          <a href="#custom">{t('custom.name')}</a>
        </div>
        <div className="foot-col">
          <h2>{t('foot.company')}</h2>
          <a href="#about">{t('foot.about2')}</a>
          <a href="#clients">عملاؤنا</a>
          <a href="#process">{t('foot.process')}</a>
          <a href="#faq">{t('foot.faq')}</a>
        </div>
        <div className="foot-col">
          <h2>{t('nav.contact')}</h2>
          <a href={COMPANY.phoneHref} className="ltr">{COMPANY.phone}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t('ch.whatsapp')}</a>
          {COMPANY.email && <a href={`mailto:${COMPANY.email}`} className="ltr">{COMPANY.email}</a>}
          <span>{t('foot.addr')}</span>
        </div>
      </div>
      <div className="container foot-bottom"><span>{t('foot.copy')}</span></div>
    </footer>
  );
}
