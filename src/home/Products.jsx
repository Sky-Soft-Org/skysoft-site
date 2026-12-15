import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';
import { gsap, motionOk } from './motion.js';
import { PICK_EVENT } from '../data/showcase.js';
import { productsIn } from './products.js';
import { PRODUCT_PAGES } from '../data/pages.js';
import Devices from './Devices.jsx';
import ProductWindow from './ProductWindow.jsx';

// The six systems. The visitor picks one; nothing switches on its own. The chosen system's screens
// scroll inside their frames while the section is on screen, and a newly picked one comes in gently.
export default function Products() {
  const { t, lang } = useLang();
  const PRODUCTS = productsIn(lang);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false); // product window
  const tabs = useRef([]);
  const opener = useRef(null);
  const section = useRef(null);
  const body = useRef(null);
  const shownId = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const item = PRODUCTS[active];

  // the screens play only while the section is in view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '-10% 0px' });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  // a newly picked system: its words, then its devices, rise into place (the first one comes in with the page)
  useLayoutEffect(() => {
    const first = shownId.current === null || shownId.current === item.id;
    shownId.current = item.id;
    if (first || !motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity,visibility' } })
        .from('.px-info > *', { y: 14, autoAlpha: 0, duration: 0.5, stagger: 0.06 })
        .from('.dev > *', { y: 26, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, 0.05);
    }, body);
    return () => ctx.revert();
  }, [item.id]);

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
    <section className="px" id="live" ref={section} aria-labelledby="live-title">
      <div className="container">
        <header className="s-head" data-reveal data-stagger>
          <h2 id="live-title">{t('home.live.title')}</h2>
          <p>{t('home.live.sub')}</p>
        </header>

        <div className="px-tabs" role="tablist" aria-label={t('label.live')} data-reveal data-stagger>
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

        <div className="px-body" id="px-panel" role="tabpanel" aria-labelledby={`px-tab-${item.id}`} key={item.id} ref={body} data-reveal>
          <div className="px-info">
            <h3>{t(item.name)}</h3>
            <p>{item.line}</p>
            <button type="button" className="btn btn-primary" ref={opener} onClick={() => setOpen(true)}>{t('home.details')}</button>
            {/* the product's own page; there are English ones only */}
            {lang === 'en' && <a className="pw-more px-page" href={`${PRODUCT_PAGES[item.id].slug}/`}>{t('pp.page').replace('{x}', t(item.name))}</a>}
          </div>
          <div className="px-stage"><Devices item={item} on={onScreen} /></div>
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
