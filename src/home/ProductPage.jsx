// One product's own page, in English, at en/<slug>/: what the product window shows, as a page that
// search engines can find by the product's name. Its links lead up one folder, to the English homepage.
import Header from '../components/Header.jsx';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { PRODUCT_PAGES } from '../data/pages.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import { productsIn } from './products.js';
import Devices from './Devices.jsx';
import { Contact, Footer } from './Contact.jsx';

const HOME = '../'; // the English homepage, one folder up
const textKey = (id) => (id === 'restaurant' ? 'rest' : id); // live.<x>.kind and live.<x>.desc

export default function ProductPage({ id }) {
  const { t } = useLang();
  const products = productsIn('en');
  const item = products.find((p) => p.id === id);
  const name = t(item.name);
  const frames = (item.desktop || item.phone).frames || [];

  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      {/* the language button leads to the Arabic homepage: these pages are in English only */}
      <Header home={HOME} otherLang="../../" />
      <main id="main" className="pp">
        <div className="container">
          <nav className="pp-crumbs" aria-label={t('pp.crumbs')}>
            <a href={HOME}>Sky Soft</a>
            <span aria-hidden="true">/</span>
            <a href={`${HOME}#live`}>{t('nav.products')}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>

          <header className="pp-head">
            <p className="pp-kind">{t(`live.${textKey(id)}.kind`)}</p>
            <h1>{name}</h1>
            <p className="pp-line">{item.line}</p>
            <div className="pp-go">
              <a className="btn btn-primary" href={whatsappUrl(t('wa.ask').replace('{x}', name))} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" className="ico ico-fill" />{t('live.ask')}<span className="visually-hidden">{t('label.newTab')}</span>
              </a>
              {item.url && <a className="pw-more" href={item.url} target="_blank" rel="noopener noreferrer">{t(item.open)}<Icon name="external" /></a>}
              {item.stores && (
                <>
                  <a className="pw-more" href={item.stores.play} target="_blank" rel="noopener noreferrer"><Icon name="googleplay" className="ico ico-fill" />Google Play</a>
                  <a className="pw-more" href={item.stores.apple} target="_blank" rel="noopener noreferrer"><Icon name="apple" className="ico ico-fill" />App Store</a>
                </>
              )}
            </div>
          </header>
        </div>

        <div className="pw-sky pp-sky"><Devices item={item} on /></div>

        <div className="container pp-body">
          <div className="pw-intro">
            <p>{t(`live.${textKey(id)}.desc`)}</p>
            <dl>
              <div><dt>{t('home.pw.runs')}</dt><dd>{item.runs}</dd></div>
              <div><dt>{t('home.pw.lang')}</dt><dd>{t('home.pw.langs')}</dd></div>
              <div><dt>{t('home.pw.fits')}</dt><dd>{item.fits}</dd></div>
            </dl>
          </div>

          <h2 className="pw-h">{t('home.pw.what')}</h2>
          <dl className="pw-features">
            {item.features.map(([h, p]) => <div key={h}><dt>{h}</dt><dd>{p}</dd></div>)}
          </dl>

          {item.gallery && (
            <div className="pw-gallery">
              {frames.map((src, i) => (
                <figure key={src}><img src={src} alt={item.gallery[i]} loading="lazy" /><figcaption>{item.gallery[i]}</figcaption></figure>
              ))}
            </div>
          )}

          <div className="pw-link"><h2>{t('home.pw.link')}</h2><p>{item.link}</p></div>

          <h2 className="pw-h">{t('pp.others')}</h2>
          <ul className="pp-others">
            {products.filter((p) => p.id !== id).map((p) => (
              <li key={p.id}>
                <a href={`${HOME}${PRODUCT_PAGES[p.id].slug}/`}>
                  <Icon name={p.icon} />
                  <span><b>{t(p.name)}</b>{p.line}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Contact />
      </main>
      <Footer home={HOME} />
    </>
  );
}
