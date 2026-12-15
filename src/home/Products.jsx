import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';
import { PICK_EVENT } from '../data/showcase.js';
import { productsIn } from './products.js';
import Devices from './Devices.jsx';
import ProductWindow from './ProductWindow.jsx';

// The six systems. The visitor picks one; nothing changes on its own.
export default function Products() {
  const { t, lang } = useLang();
  const PRODUCTS = productsIn(lang);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false); // product window
  const tabs = useRef([]);
  const opener = useRef(null);
  const item = PRODUCTS[active];

  const pick = (i, focus) => {
    const n = (i + PRODUCTS.length) % PRODUCTS.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
    // phones: keep the chosen tab in view inside its row, without moving the page
    tabs.current[n]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  // A product link elsewhere on the page (the footer) opens that product here
  useEffect(() => {
    const onPick = (e) => {
      const i = PRODUCTS.findIndex((p) => p.id === e.detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, []);

  const onKeyDown = (e, i) => {
    const fwd = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight'; // the next tab lies in the reading direction
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    const to = { [fwd]: i + 1, [back]: i - 1, Home: 0, End: PRODUCTS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to, true);
  };

  return (
    <section className="px" id="live" aria-labelledby="live-title">
      <div className="container">
        <header className="s-head" data-reveal>
          <h2 id="live-title">{t('home.live.title')}</h2>
          <p>{t('home.live.sub')}</p>
        </header>

        <div className="px-tabs" role="tablist" aria-label={t('label.live')} data-reveal>
          {PRODUCTS.map((p, i) => (
            <button
              key={p.id} type="button" role="tab" id={`px-tab-${p.id}`} className="px-tab"
              ref={(el) => { tabs.current[i] = el; }}
              aria-selected={active === i} aria-controls="px-panel" tabIndex={active === i ? 0 : -1}
              onClick={() => pick(i)} onKeyDown={(e) => onKeyDown(e, i)}
            >
              <Icon name={p.icon} />
              <span>{t(p.name)}</span>
            </button>
          ))}
        </div>

        <div className="px-body" id="px-panel" role="tabpanel" aria-labelledby={`px-tab-${item.id}`} key={item.id}>
          <div className="px-info">
            <h3>{t(item.name)}</h3>
            <p>{item.line}</p>
            <button type="button" className="btn btn-primary" ref={opener} onClick={() => setOpen(true)}>{t('home.details')}</button>
          </div>
          <div className="px-stage"><Devices item={item} /></div>
        </div>
      </div>

      {open && (
        <ProductWindow
          item={item}
          onStep={(d) => pick(active + d)}
          onClose={() => { setOpen(false); requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })); }}
        />
      )}
    </section>
  );
}
