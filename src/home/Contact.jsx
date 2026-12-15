import { Brand } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { PRODUCTS } from '../data/products.js';
import { PICK_EVENT } from '../data/showcase.js';
import { COMPANY, whatsappUrl } from '../data/company.js';
import { useLang } from '../i18n/LanguageContext.jsx';

// WhatsApp only: one button that opens the chat with a greeting already typed
export function Contact() {
  const { t } = useLang();
  return (
    <section className="ct" id="contact" aria-labelledby="cta-title">
      <div className="container">
        <div className="ct-panel" data-reveal data-pop=".ct-go .btn">
          <div>
            <h2 id="cta-title">{t('home.ct.title')}</h2>
            <p className="ct-sub">{t('home.ct.sub')}</p>
          </div>
          <div className="ct-go">
            <a className="btn btn-primary" href={whatsappUrl(t('wa.hello'))} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />{t('cta.wa')}<span className="visually-hidden">{t('label.newTab')}</span>
            </a>
            <p className="ct-num">{t('home.ct.number')} <b className="ltr">{COMPANY.whatsappShown}</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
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
          <a href="#clients">{t('home.clients')}</a>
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
