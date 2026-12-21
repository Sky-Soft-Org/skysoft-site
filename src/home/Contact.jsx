import { Brand } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { PRODUCTS } from '../data/products.js';
import { PICK_EVENT } from '../data/showcase.js';
import { PRODUCT_PAGES } from '../data/pages.js';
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

// `home` leads from a product page up to its homepage (ProductPage.jsx); on the homepage it is empty
export function Footer({ home = '' }) {
  const { t, lang } = useLang();
  return (
    <footer className="footer ft">
      <div className="container foot-grid">
        <div className="foot-brand">
          <Brand />
          <p>{t('foot.about')}</p>
        </div>
        <div className="foot-col">
          <h2>{t('nav.products')}</h2>
          {/* English: each product's own page. Arabic: href scrolls to the showcase, and the event opens
              this product's tab there */}
          {PRODUCTS.map((p) => (lang === 'en'
            ? <a key={p.id} href={`${home}${PRODUCT_PAGES[p.id].slug}/`}>{t(p.title)}</a>
            : <a key={p.id} href="#live" onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: p.id }))}>{t(p.title)}</a>
          ))}
          <a href={`${home}#custom`}>{t('custom.name')}</a>
        </div>
        <div className="foot-col">
          <h2>{t('foot.company')}</h2>
          <a href={`${home}#about`}>{t('foot.about2')}</a>
          <a href={`${home}#clients`}>{t('home.clients')}</a>
          <a href={`${home}#process`}>{t('foot.process')}</a>
          <a href={`${home}#faq`}>{t('foot.faq')}</a>
        </div>
        <div className="foot-col">
          <h2>{t('nav.contact')}</h2>
          <a href={COMPANY.phoneHref} className="ltr">{COMPANY.phone}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t('ch.whatsapp')}</a>
          {COMPANY.email && <a href={`mailto:${COMPANY.email}`} className="ltr">{COMPANY.email}</a>}
          {/* the offices; index.html's structured data names the same two */}
          <address className="ft-places">
            <p><b>{t('foot.hq')}</b>{t('foot.hqAddr')}</p>
            <p><b>{t('foot.samannoud')}</b>{t('foot.samannoudAddr')}</p>
          </address>
        </div>
      </div>
      <div className="container foot-bottom"><span>{t('foot.copy')}</span></div>
    </footer>
  );
}
