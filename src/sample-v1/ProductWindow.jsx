// A product's details in a window over the page. Its header and footer stay put and the middle scrolls.
import { useLayoutEffect, useRef } from 'react';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { gsap, motionOk, t } from './motion.js';
import Devices from './Devices.jsx';

export default function ProductWindow({ item, origin, onStep, onClose }) {
  const box = useRef(null);
  const scroller = useRef(null);
  const name = t(item.name);
  const frames = (item.desktop || item.phone).frames || [];

  // Grows out of the screens it was opened from, and goes back into them
  const fromOrigin = () => {
    const r = origin();
    const w = box.current.offsetWidth;
    const h = box.current.offsetHeight;
    return {
      x: r.left + r.width / 2 - window.innerWidth / 2,
      y: r.top + r.height / 2 - (box.current.offsetTop + h / 2),
      scale: Math.min(r.width / w, 1),
    };
  };

  useLayoutEffect(() => {
    const el = box.current;
    el.showModal();
    const grow = motionOk() && gsap.from(el, { ...fromOrigin(), autoAlpha: 0, duration: 0.65, clearProps: 'all' });
    return () => { if (grow) grow.revert(); el.close(); };
    // runs once, when the window opens
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Stepping to another product starts it from the top
  useLayoutEffect(() => { scroller.current.scrollTop = 0; }, [item.id]);

  const close = () => {
    if (!motionOk()) { onClose(); return; }
    box.current.dataset.closing = '';
    gsap.to(box.current, { ...fromOrigin(), autoAlpha: 0, duration: 0.3, ease: 'power3.in', onComplete: onClose });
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
          <button type="button" className="pw-icon" onClick={() => onStep(-1)} aria-label="المنتج السابق"><Chevron /></button>
          <button type="button" className="pw-icon" onClick={() => onStep(1)} aria-label="المنتج التالي"><Chevron left /></button>
          <button type="button" className="pw-icon" onClick={close} aria-label="إغلاق"><Icon name="close" /></button>
        </header>

        <div className="pw-body" ref={scroller} tabIndex={0} role="region" aria-label={`تفاصيل ${name}`}>
          <div className="pw-sky" key={item.id}><Devices item={item} on play /></div>

          <div className="pw-intro">
            <p>{t(`live.${item.id === 'restaurant' ? 'rest' : item.id}.desc`)}</p>
            <dl>
              <div><dt>يعمل على</dt><dd>{item.runs}</dd></div>
              <div><dt>اللغة</dt><dd>العربية والإنجليزية</dd></div>
              <div><dt>يناسب</dt><dd>{item.fits}</dd></div>
            </dl>
          </div>

          <h3 className="pw-h">ماذا يدير</h3>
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

          <div className="pw-link"><h3>كيف يترابط مع البقية</h3><p>{item.link}</p></div>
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
