import { useEffect, useState } from 'react';
import { Brand } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { t } from './motion.js';
import Hero from './Hero.jsx';
import Products from './Products.jsx';
import Custom from './Custom.jsx';
import Clients from './Clients.jsx';
import { Why, Process, Faq } from './Company.jsx';
import { Contact, Footer } from './Contact.jsx';

export default function Sample() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className={`header x-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-row">
          <Brand />
          <nav className="x-nav" aria-label={t('label.nav')}>
            <a href="#live">{t('label.live')}</a>
            <a href="#clients">عملاؤنا</a>
            <a href="#about">{t('nav.about')}</a>
            <a href="#faq">{t('foot.faq')}</a>
            <a href="#contact">{t('nav.contact')}</a>
          </nav>
          <a href={whatsappUrl(t('wa.hello'))} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            <Icon name="chat" />{t('nav.cta')}
          </a>
        </div>
      </header>
      <main>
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
