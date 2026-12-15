// A product's details in a window over the page. Its header and footer stay put and the middle scrolls.
import { useLayoutEffect, useRef } from 'react';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import { gsap, motionOk } from './motion.js';
import Devices from './Devices.jsx';

export default function ProductWindow({ item, onStep, onClose }) {
  const { t, lang } = useLang();
  const rtl = lang === 'ar';
  const box = useRef(null);
  const scroller = useRef(null);
  const name = t(item.name);
  const frames = (item.desktop || item.phone).frames || [];

  useLayoutEffect(() => {
    const el = box.current;
    el.showModal();
    // it fades in and rises a little; nothing more
    const grow = motionOk() && gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.35, ease: 'power2.out', clearProps: 'all' });
    return () => { if (grow) grow.revert(); el.close(); };
    // runs once, when the window opens
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Stepping to another product starts it from the top
  useLayoutEffect(() => { scroller.current.scrollTop = 0; }, [item.id]);

  const close = () => {
    if (!motionOk()) { onClose(); return; }
    box.current.dataset.closing = '';
    gsap.to(box.current, { y: 16, autoAlpha: 0, duration: 0.2, ease: 'power2.in', onComplete: onClose });
  };

  return (
    <dialog
      ref={box} className="pw" aria-labelledby="pw-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === box.current) close(); }}
    >
      <div className="pw-in">
        <header className="pw-head">
          <div>
            <h2 id="pw-title">{name}</h2>
            <p>{t(`live.${item.id === 'restaurant' ? 'rest' : item.id}.kind`)}</p>
          </div>
          {/* "previous" points back along the reading direction: right in Arabic, left in English */}
          <button type="button" className="pw-icon" onClick={() => onStep(-1)} aria-label={t('home.pw.prev')}><Chevron left={!rtl} /></button>
          <button type="button" className="pw-icon" onClick={() => onStep(1)} aria-label={t('home.pw.next')}><Chevron left={rtl} /></button>
          <button type="button" className="pw-icon" onClick={close} aria-label={t('home.pw.close')}><Icon name="close" /></button>
        </header>

        <div className="pw-body" ref={scroller} tabIndex={0} role="region" aria-label={t('home.pw.region').replace('{x}', name)}>
          <div className="pw-sky" key={item.id}><Devices item={item} on /></div>

          <div className="pw-intro">
            <p>{t(`live.${item.id === 'restaurant' ? 'rest' : item.id}.desc`)}</p>
            <dl>
              <div><dt>{t('home.pw.runs')}</dt><dd>{item.runs}</dd></div>
              <div><dt>{t('home.pw.lang')}</dt><dd>{t('home.pw.langs')}</dd></div>
              <div><dt>{t('home.pw.fits')}</dt><dd>{item.fits}</dd></div>
            </dl>
          </div>

          <h3 className="pw-h">{t('home.pw.what')}</h3>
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

          <div className="pw-link"><h3>{t('home.pw.link')}</h3><p>{item.link}</p></div>
        </div>

        <footer className="pw-foot">
          <a className="btn btn-primary" href={whatsappUrl(t('wa.ask').replace('{x}', name))} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" className="ico ico-fill" />{t('live.ask')}
          </a>
          {item.url && <a className="pw-more" href={item.url} target="_blank" rel="noopener noreferrer">{t(item.open)}<Icon name="external" /></a>}
          {item.stores && (
            <>
              <a className="pw-more" href={item.stores.play} target="_blank" rel="noopener noreferrer"><Icon name="googleplay" className="ico ico-fill" />Google Play</a>
              <a className="pw-more" href={item.stores.apple} target="_blank" rel="noopener noreferrer"><Icon name="apple" className="ico ico-fill" />App Store</a>
            </>
          )}
        </footer>
      </div>
    </dialog>
  );
}

const Chevron = ({ left }) => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={left ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
);
