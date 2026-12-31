import { useLayoutEffect, useRef } from 'react';
import Icon from '../components/Icon.jsx';
import { SkyS } from '../components/Logo.jsx';
import logoSky from '../assets/logo-sky.png';
import { PRODUCTS } from '../data/products.js';
import { PICK_EVENT } from '../data/showcase.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import { gsap, motionOk } from './motion.js';

const MENU = ['erp.m1', 'erp.m2', 'erp.m3', 'erp.m4', 'erp.m5', 'erp.m6', 'erp.m7', 'erp.m8', 'erp.m9', 'erp.m10'];

// Today's date the way the program shows it: weekday name, then yyyy/mm/dd in Latin digits.
// Left empty when the page is written into the HTML at build time, so no old date is ever read there.
function today(lang) {
  if (typeof document === 'undefined') return { day: '\u00a0', date: '\u00a0' };
  const now = new Date();
  const day = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long' }).format(now);
  const pad = (n) => String(n).padStart(2, '0');
  return { day, date: `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())}` };
}

// The Sky Soft program's own main screen: the company's logo over the blue sweep, the menu bar and
// the date. Where the program lists the user's favorites, this one lists Sky Soft's seven systems;
// pressing one opens it in the section below. The frame's styles are the first homepage's (.erp in styles.css).
function Screen() {
  const { t, lang } = useLang();
  const { day, date } = today(lang);
  return (
    <div className="erp">
      <div className="erp-title" aria-hidden="true">
        <SkyS className="erp-title-mark" />
        <span>SKY SOFT</span>
        <span className="erp-controls"><i /><i /><i /></span>
      </div>
      <div className="erp-menu" aria-hidden="true">{MENU.map((key) => <span key={key}>{t(key)}</span>)}</div>
      <div className="erp-body">
        <div className="erp-main" aria-hidden="true">
          <span className="h-sweep" />
          {/* the S is laid over its place in the logo file, so its three bars can move on their own */}
          <span className="h-logo"><SkyS /><img src={logoSky} alt="" width="495" height="176" /></span>
        </div>
        <div className="erp-side">
          <div className="erp-day" aria-hidden="true">{day}</div>
          <div className="erp-date" aria-hidden="true">{date}</div>
          <div className="erp-fav" id="hero-systems">{t('home.hero.systems')}</div>
          <ul aria-labelledby="hero-systems">
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <a href="#live" onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: p.id }))}>
                  <Icon name={p.icon} />
                  <span><b>{t(`home.for.${p.id}`)}</b> <span>{t(p.title)}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Who Sky Soft is and what it makes: the words, and the program's screen with the seven systems on it.
export default function Hero() {
  const { t } = useLang();
  const root = useRef(null);
  const count = useRef(null);
  const [before, after] = t('home.proof').split('{n}');
  const [name, what] = t('home.hero.title').split('\n'); // in the logo's two colours: blue, then grey

  // When the page opens the words and the window rise, the sweep comes up from its corner, the bars of
  // the S slide in as on the program's own start screen, the systems are listed one after another and
  // the number counts up. Then only the logo moves, floating a little while it is on screen.
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    // React wrote the number and still owns it, so only its text changes, and it keeps its final
    // width meanwhile so the line does not shift
    const num = count.current;
    const digits = num.firstChild;
    const final = digits.nodeValue;
    const target = Number(final.replace(/\D/g, ''));

    const ctx = gsap.context(() => {
      const shown = { v: 0 };
      gsap.set(num, { display: 'inline-block', width: num.getBoundingClientRect().width });
      digits.nodeValue = '0';
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.h-copy > *', { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0)
        .to(shown, {
          v: target, duration: 1.8, ease: 'power2.out',
          onUpdate: () => { digits.nodeValue = (Math.round(shown.v / 100) * 100).toLocaleString('en-US'); },
          onComplete: () => { digits.nodeValue = final; gsap.set(num, { clearProps: 'display,width' }); },
        }, 0.3)
        .from('.erp', { y: 36, autoAlpha: 0, duration: 0.9 }, 0.15)
        .from('.h-sweep', { yPercent: 45, autoAlpha: 0, duration: 1.4 }, 0.5)
        // in the S's own units (180 wide), so each bar starts outside the mark
        .from('.h-logo .s-bar', { x: (i) => (i === 1 ? 220 : -220), autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 0.6)
        .from('.h-logo img', { autoAlpha: 0, x: 12, duration: 0.7 }, 1.1)
        .from('.erp-side li', { y: 10, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, 0.8);
      gsap.to('.h-logo', {
        y: -7, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2,
        scrollTrigger: { trigger: '.erp', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      });
    }, root);
    return () => { ctx.revert(); digits.nodeValue = final; };
  }, []);

  return (
    <section className="h" id="top" ref={root} aria-labelledby="hero-title">
      <div className="container h-grid">
        <div className="h-copy">
          <h1 id="hero-title"><span>{name}</span>{`\n${what}`}</h1>
          <p className="h-lead">{t('home.hero.who')} <span className="h-more">{t('home.hero.start')}</span></p>
          <div className="h-cta">
            <a href="#live" className="btn btn-primary">{t('hero.cta1')}</a>
            <a href="#contact" className="btn btn-secondary">{t('hero.cta2')}</a>
          </div>
          <p className="h-proof">{before}<b className="num" ref={count}>60,000</b>{after}</p>
        </div>
        <Screen />
      </div>
    </section>
  );
}
