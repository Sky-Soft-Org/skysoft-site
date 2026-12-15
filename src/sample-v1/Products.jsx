import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { gsap, ScrollTrigger, motionOk, t } from './motion.js';
import { PICK_EVENT } from '../data/showcase.js';
import { PRODUCTS } from './products.js';
import Devices, { kindOf } from './Devices.jsx';
import ProductWindow from './ProductWindow.jsx';

export default function Products() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(motionOk);
  const [seen, setSeen] = useState(false); // on screen
  const [near, setNear] = useState(false); // close enough to fetch the screens
  const [held, setHeld] = useState(false); // pointer resting on the screens
  const [open, setOpen] = useState(false); // product window
  const root = useRef(null);
  const tabs = useRef([]);
  const rail = useRef(null);
  const pill = useRef(null);
  const slides = useRef([]);
  const prev = useRef(0);
  const opener = useRef(null);
  const item = PRODUCTS[active];
  const playing = seen && !held && !open;

  useEffect(() => {
    const el = root.current;
    const a = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
    const b = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); b.disconnect(); } }, { rootMargin: '900px 0px' });
    a.observe(el);
    b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);

  // The sky's edge rises over the hero, then the first product arrives
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.px-rise', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 35%', scrub: 0.4 },
      });
      gsap.from('.px-enter', {
        y: 70, scale: 0.94, duration: 1.1, stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 72%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // The white pill slides to the product on show
  useLayoutEffect(() => {
    const place = (duration) => {
      const tab = tabs.current[active];
      gsap.to(pill.current, { x: tab.offsetLeft, y: tab.offsetTop, width: tab.offsetWidth, height: tab.offsetHeight, duration, overwrite: true });
    };
    place(motionOk() && pill.current.dataset.ready ? 0.6 : 0);
    pill.current.dataset.ready = '1';
    const ro = new ResizeObserver(() => place(0));
    ro.observe(rail.current);
    // phones: keep the active tab in view inside its own rail, without moving the page
    const tab = tabs.current[active];
    rail.current.scrollTo({ left: tab.offsetLeft - (rail.current.clientWidth - tab.offsetWidth) / 2, behavior: motionOk() ? 'smooth' : 'auto' });
    return () => ro.disconnect();
  }, [active]);

  // Changing product: the old one leaves along the sky's curve, the new one lands from the other side
  useLayoutEffect(() => {
    const from = prev.current;
    prev.current = active;
    const all = slides.current;
    if (from === active) return undefined;
    const last = PRODUCTS.length - 1;
    const forward = from === last && active === 0 ? true : from === 0 && active === last ? false : active > from;
    const dir = forward ? 1 : -1; // Arabic reads right to left: what comes next arrives from the left
    const others = all.filter((_, i) => i !== from && i !== active);
    gsap.killTweensOf(all.flatMap((s) => [s, ...s.querySelectorAll('.px-chip, .phone')]));
    gsap.set(others, { autoAlpha: 0 });
    gsap.set(all[active], { clearProps: 'all' });
    if (!motionOk()) { gsap.set(all[from], { autoAlpha: 0 }); gsap.set(all[active], { autoAlpha: 1 }); return undefined; }
    const w = all[active].offsetWidth;
    const tl = gsap.timeline()
      .to(all[from], { x: dir * w * 0.55, y: 60, rotation: dir * 7, scale: 0.78, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 0)
      .fromTo(all[active],
        { x: -dir * w * 0.7, y: 90, rotation: -dir * 9, scale: 0.72, autoAlpha: 0 },
        { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.95 }, 0.22);
    const phone = all[active].querySelector('.live-stage-browser .phone');
    if (phone) tl.fromTo(phone, { y: 90, rotation: -dir * 8 }, { y: 0, rotation: 0, duration: 0.9, ease: 'back.out(1.3)' }, 0.5);
    tl.fromTo(all[active].querySelectorAll('.px-chip'), { scale: 0.3, autoAlpha: 0, y: 24 }, { scale: 1, autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.13, ease: 'back.out(1.7)' }, 0.75);
    return undefined;
  }, [active]);

  useEffect(() => { ScrollTrigger.refresh(); }, [near]);

  const pick = (i, focus) => {
    setActive((i + PRODUCTS.length) % PRODUCTS.length);
    setAuto(false); // the visitor is in control now
    if (focus) tabs.current[i]?.focus();
  };
  // A product link elsewhere on the page (the footer) opens that product here
  useEffect(() => {
    const onPick = (e) => {
      const i = PRODUCTS.findIndex((p) => p.id === e.detail);
      if (i >= 0) { setActive(i); setAuto(false); }
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, []);

  const onKeyDown = (e, i) => {
    const last = PRODUCTS.length - 1;
    const to = { ArrowLeft: i === last ? 0 : i + 1, ArrowRight: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to, true);
  };

  return (
    <section className="px" id="live" ref={root} aria-labelledby="live-title" data-playing={playing || undefined}>
      <div className="px-rise" aria-hidden="true" />
      <div className="container">
        <div className="px-head">
          <div>
            <h2 id="live-title">{t('live.title')}</h2>
            <p>اختر نظاماً وشاهده من الداخل. كلها شاشات حقيقية.</p>
          </div>
          {motionOk() && (
            <button type="button" className="px-toggle" onClick={() => setAuto((a) => !a)}>
              <Icon name={auto ? 'pause' : 'play'} />
              {t(auto ? 'live.pause' : 'live.play')}
            </button>
          )}
        </div>

        <div className="px-rail px-enter" role="tablist" aria-label={t('label.live')} ref={rail}>
          <span className="px-pill" ref={pill} aria-hidden="true" />
          {PRODUCTS.map((p, i) => (
            <button
              key={p.id} type="button" role="tab" id={`px-tab-${p.id}`} className="px-tab"
              ref={(el) => { tabs.current[i] = el; }}
              aria-selected={active === i} aria-controls="px-panel" tabIndex={active === i ? 0 : -1}
              onClick={() => pick(i)} onKeyDown={(e) => onKeyDown(e, i)}
            >
              <Icon name={p.icon} />
              <span>{t(p.name)}</span>
              {auto && active === i && (
                <i className="px-progress" style={{ '--dur': `${p.seconds}s` }} onAnimationEnd={() => setActive((n) => (n + 1) % PRODUCTS.length)} />
              )}
            </button>
          ))}
        </div>

        <div className="px-body" id="px-panel" role="tabpanel" aria-labelledby={`px-tab-${item.id}`}>
          <div className="px-info" key={item.id}>
            <h3>{t(item.name)}</h3>
            <p className="px-line">{item.line}</p>
            <div className="px-actions">
              <button type="button" className="btn px-open" ref={opener} onClick={() => setOpen(true)}>شاهد التفاصيل</button>
              {item.url && (
                <a className="px-link" href={item.url} target="_blank" rel="noopener noreferrer">
                  {t(item.open)}<Icon name="external" /><span className="visually-hidden">{t('label.newTab')}</span>
                </a>
              )}
            </div>
          </div>

          <div className="px-stage px-enter" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
            {PRODUCTS.map((p, i) => (
              <div key={p.id} className={`px-slide px-slide-${kindOf(p)}`} data-first={i === 0 || undefined} ref={(el) => { slides.current[i] = el; }} aria-hidden={active !== i}>
                {(near || i === 0) && (
                  <div className="px-fit">
                    <Devices item={p} on={active === i} play={active === i && playing} />
                    {p.chips.map((c) => <span key={c} className="px-chip">{c}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <ProductWindow
          item={item}
          origin={() => slides.current[active].querySelector('.dev').getBoundingClientRect()}
          onStep={(d) => pick(active + d)}
          onClose={() => { setOpen(false); requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })); }}
        />
      )}
    </section>
  );
}
