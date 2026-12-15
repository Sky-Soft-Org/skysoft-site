import { useLayoutEffect, useRef, useState } from 'react';
import { SkyS } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { gsap, ScrollTrigger, motionOk, SMALL, t } from './motion.js';
import wear from './img/hero-wear.webp';
import reports from './img/hero-reports.webp';
import market from './img/hero-market.webp';
import rest from './img/hero-rest.webp';
import sales from './img/hero-sales.webp';

const MENU = ['erp.m1', 'erp.m2', 'erp.m3', 'erp.m4', 'erp.m5', 'erp.m6', 'erp.m7', 'erp.m8', 'erp.m9', 'erp.m10'];
const FAVORITES = ['erp.f1', 'erp.f2', 'erp.f3'];

// The five products around the ERP. When the light on the orbit reaches one, it lifts,
// `note` shows in the ERP and the ERP menu in `menu` lights up. `depth` is how far it follows the pointer.
const SATELLITES = [
  { id: 'reports', src: reports, shape: 'window', depth: 10, menu: 'erp.m9', note: 'تقرير اليوم جاهز في سمارت ريبورتس' },
  { id: 'wear', src: wear, shape: 'window', depth: 12, menu: 'erp.m5', note: 'طلب جديد من سكاي وير' },
  { id: 'restaurant', src: rest, shape: 'phone', depth: 22, menu: 'erp.m7', note: 'طلب صالة من سكاي ريستورانت' },
  { id: 'sales', src: sales, shape: 'wide', depth: 30, menu: 'erp.m2', note: 'فاتورة مبيعات من سمارت سيلز' },
  { id: 'market', src: market, shape: 'phone', depth: 26, menu: 'erp.m2', note: 'طلب جديد من سكاي ماركت' },
];

const LAP = 15; // seconds the light takes to go round
const TURN = 3.4; // seconds each product stays up on small screens

function today() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return {
    day: new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(now),
    date: `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())}`,
  };
}

function ErpWindow() {
  const { day, date } = today();
  return (
    <div className="erp x-erp">
      <div className="erp-title">
        <SkyS className="erp-title-mark" />
        <span>SKY SOFT</span>
        <span className="erp-controls"><i /><i /><i /></span>
      </div>
      <div className="erp-menu">{MENU.map((key) => <span key={key} data-menu={key}>{t(key)}</span>)}</div>
      <div className="erp-body">
        <div className="erp-main">
          <SkyS className="erp-mark" />
          <span className="erp-word">SKY <b>SOFT</b></span>
        </div>
        <div className="erp-side">
          <div className="erp-day">{day}</div>
          <div className="erp-date">{date}</div>
          <div className="erp-fav">{t('erp.fav')}</div>
          <ul>{FAVORITES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const root = useRef(null);
  const loop = useRef(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    loop.current?.paused(pausedRef.current);
  };

  // The hero's loop starts `at` seconds into the opening, and runs only while the hero is on
  // screen and the visitor has not paused it
  const runWhileSeen = (tl, intro, at) => {
    let seen = true;
    let opened = false;
    const sync = () => tl.paused(!opened || !seen || pausedRef.current);
    intro.call(() => { opened = true; sync(); }, null, at);
    ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom 15%', onToggle: (s) => { seen = s.isActive; sync(); } });
    loop.current = tl;
  };

  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const mm = gsap.matchMedia(root);

    // Phones and tablets: the ERP with one product in front of it. The products take turns.
    mm.add(SMALL, () => {
      const q = gsap.utils.selector(root);
      const intro = gsap.timeline();
      intro
        .from('.x-sweep', { scale: 0.5, duration: 1.4 }, 0)
        .from('.x-line > span', { yPercent: 115, duration: 1, stagger: 0.12 }, 0.1)
        .from('.x-fade', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.4)
        .from('.x-erp', { y: 90, scale: 0.85, autoAlpha: 0, duration: 1.1 }, 0.3)
        .from('.erp-mark .s-bar-1, .erp-mark .s-bar-3', { x: -220, duration: 0.9, stagger: 0.12 }, 0.6)
        .from('.erp-mark .s-bar-2', { x: 220, duration: 0.9 }, 0.67);

      const turn = gsap.timeline({ repeat: -1, paused: true });
      gsap.set('.x-sat-in, .x-note', { autoAlpha: 0 });
      [...SATELLITES].reverse().forEach((s, i) => {
        const at = i * TURN;
        const el = q(`.x-sat-${s.id} .x-sat-in`);
        const note = q(`[data-note="${s.id}"]`);
        const menu = q(`[data-menu="${s.menu}"]`);
        turn
          .fromTo(el, { y: 90, rotation: -7, scale: 0.8, autoAlpha: 0 }, { y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.8, immediateRender: false }, at)
          .fromTo(note, { y: 16, scale: 0.7, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, at + 0.5)
          .to(menu, { backgroundColor: '#001685', color: '#fff', duration: 0.2, ease: 'none' }, at + 0.5)
          .to(menu, { backgroundColor: 'rgba(0,22,133,0)', color: '#001685', duration: 0.3, ease: 'none' }, at + TURN - 0.5)
          .to(el, { y: -30, scale: 0.92, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, at + TURN - 0.4)
          .to(note, { y: -10, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, at + TURN - 0.4);
      });
      runWhileSeen(turn, intro, 1.1);

      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top 70px', end: 'bottom top', scrub: 0.5 } })
        .to('.x-erp-place', { y: 40, scale: 0.95 }, 0)
        .to('.x-sweep-place', { scale: 1.25 }, 0);
    });

    // Everything wider: all six products on the orbit
    mm.add('(min-width: 1024px)', () => {
      const q = gsap.utils.selector(root);
      const stage = q('.x-stage')[0];
      const erpBox = q('.x-erp')[0];
      const centre = (el) => {
        const r = el.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      };
      const [cx, cy] = centre(erpBox);
      const sats = q('.x-sat');
      const inner = q('.x-sat-in');
      const orbit = q('.x-orbit-line')[0];
      const L = orbit.getTotalLength();

      // ---------- The opening: the old hero's small sweep grows into a sky, the ERP opens on it,
      // and the other five products come out of the ERP to their places.
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro
        .from('.x-sweep', { scale: 0.5, duration: 1.5 }, 0)
        .from('.x-line > span', { yPercent: 115, duration: 1, stagger: 0.12 }, 0.1)
        .from('.x-fade', { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.45)
        .from('.x-erp', { y: 120, rotationX: -28, scale: 0.72, autoAlpha: 0, duration: 1.1 }, 0.2)
        .from('.erp-mark .s-bar-1, .erp-mark .s-bar-3', { x: -220, duration: 0.9, stagger: 0.12 }, 0.55)
        .from('.erp-mark .s-bar-2', { x: 220, duration: 0.9 }, 0.62)
        .from(inner, {
          x: (i) => cx - centre(sats[i])[0],
          y: (i) => cy - centre(sats[i])[1],
          scale: 0.25,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
        }, 0.95)
        .from('.x-notes', { scale: 0.4, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.6)' }, 1.6)
        .fromTo(orbit, { strokeDasharray: `0 ${L}` }, { strokeDasharray: `${L} 0`, duration: 1.4, ease: 'power2.inOut' }, 0.8);

      // ---------- The loop: a light rides the orbit. At each product, the product lifts and the ERP records it.
      const toScreen = orbit.getScreenCTM();
      const reach = (el) => { // share of the lap at which the light passes closest to this product
        const [x, y] = centre(el);
        let best = [Infinity, 0];
        for (let i = 0; i < 160; i += 1) {
          const p = orbit.getPointAtLength((i / 160) * L).matrixTransform(toScreen);
          const d = Math.hypot(p.x - x, p.y - y);
          if (d < best[0]) best = [d, i / 160];
        }
        return best[1];
      };

      // The lap starts at the product with the longest quiet stretch before it, so the last one
      // has settled by the time the light comes round again and the loop never stalls
      const stops = SATELLITES.map((s, i) => ({ ...s, el: inner[i], at: reach(sats[i]) * LAP })).sort((a, b) => a.at - b.at);
      const quiet = (s, i) => (s.at - stops.at(i - 1).at + LAP) % LAP;
      const start = stops.reduce((best, s, i) => (quiet(s, i) > quiet(best, stops.indexOf(best)) ? s : best)).at;
      stops.forEach((s) => { s.at = (s.at - start + LAP) % LAP; });
      stops.sort((a, b) => a.at - b.at);

      const lap = gsap.timeline({ repeat: -1, paused: true });
      q('.x-light').forEach((el) => {
        const seg = L * Number(el.dataset.len);
        gsap.set(el, { strokeDasharray: `${seg} ${L - seg}`, autoAlpha: 1 });
        const from = seg - (start / LAP) * L;
        lap.fromTo(el, { strokeDashoffset: from }, { strokeDashoffset: from - L, duration: LAP, ease: 'none' }, 0);
      });
      gsap.set('.x-note', { autoAlpha: 0, y: 14 });
      stops.forEach((s, i) => {
        const before = q(`[data-note="${stops.at(i - 1).id}"]`);
        const menu = q(`[data-menu="${s.menu}"]`);
        lap
          .to(s.el, { scale: 1.12, y: -16, duration: 0.35, ease: 'power3.out' }, s.at)
          .to(s.el, { scale: 1, y: 0, duration: 0.9, ease: 'power3.inOut' }, s.at + 0.9)
          .to(before, { autoAlpha: 0, y: -14, duration: 0.25, ease: 'power2.in' }, s.at + 0.1)
          .fromTo(q(`[data-note="${s.id}"]`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, immediateRender: false }, s.at + 0.36)
          .to(menu, { backgroundColor: '#001685', color: '#fff', duration: 0.2, ease: 'none' }, s.at + 0.3)
          .to(menu, { backgroundColor: 'rgba(0,22,133,0)', color: '#001685', duration: 0.5, ease: 'none' }, s.at + 1.8);
      });
      runWhileSeen(lap, intro, intro.duration());

      // ---------- Leaving: the products spread out and the next section's sky rises over the edge
      const leave = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top 80px', end: 'bottom top', scrub: 0.5 },
      });
      sats.forEach((el) => {
        const [x, y] = centre(el);
        leave.to(el, { x: (x - cx) * 0.35, y: (y - cy) * 0.35 - 40 }, 0);
      });
      leave.to('.x-erp-place', { y: 90, scale: 0.94 }, 0).to('.x-sweep-place', { scale: 1.22 }, 0);

      // ---------- The stage leans towards the pointer, nearer products more
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!fine) return undefined;
      const lean = q('.x-lean').map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
      }));
      const onMove = (e) => {
        const r = stage.getBoundingClientRect();
        const nx = gsap.utils.clamp(-1, 1, (e.clientX - r.left) / r.width * 2 - 1);
        const ny = gsap.utils.clamp(-1, 1, (e.clientY - r.top) / r.height * 2 - 1);
        lean.forEach((l) => { l.x(nx * l.depth); l.y(ny * l.depth * 0.7); });
      };
      const el = root.current;
      el.addEventListener('pointermove', onMove);
      return () => el.removeEventListener('pointermove', onMove);
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="x-hero" id="top" ref={root}>
      <div className="x-sweep-place" aria-hidden="true"><div className="x-sweep" /></div>

      <div className="container x-hero-grid">
        <div className="x-copy">
          <h1 aria-label={t('hero.title')}>
            <span className="x-line" aria-hidden="true"><span>سماء واحدة</span></span>
            <span className="x-line" aria-hidden="true"><span>لأعمالك كلها.</span></span>
          </h1>
          <p className="x-lead x-fade">
            نظام ERP للحسابات والفواتير والمخازن<span className="x-more">، ومعه التقارير على الويب، وتطبيق المندوبين، والمتاجر الإلكترونية، والمطاعم</span>.
          </p>
          <div className="x-cta x-fade">
            <a href="#live" className="btn btn-primary">{t('hero.cta1')}</a>
            <a href="#contact" className="btn btn-secondary x-more">{t('hero.cta2')}</a>
          </div>
          <p className="x-proof x-fade">أكثر من <b className="num">60,000</b> عميل، معظمهم في مصر والسعودية.</p>
        </div>

        <div className="x-stage" role="img" aria-label="سكاي سوفت ERP وحوله سمارت ريبورتس وسمارت سيلز وسكاي ماركت وسكاي وير وسكاي ريستورانت">
          <svg className="x-orbit" viewBox="0 0 100 70" aria-hidden="true">
            <ellipse className="x-orbit-line" cx="50" cy="35" rx="46" ry="28" transform="rotate(-7 50 35)" />
            <g transform="rotate(-7 50 35)">
              {[[0.16, 0.22], [0.09, 0.5], [0.03, 1]].map(([len, opacity]) => (
                <ellipse key={len} className="x-light" data-len={len} cx="50" cy="35" rx="46" ry="28" strokeOpacity={opacity} />
              ))}
            </g>
          </svg>
          {SATELLITES.filter((s) => s.shape === 'window').map((s) => <Satellite key={s.id} {...s} />)}
          <div className="x-erp-place"><div className="x-lean" data-depth="5"><ErpWindow /></div></div>
          {SATELLITES.filter((s) => s.shape !== 'window').map((s) => <Satellite key={s.id} {...s} />)}
          <div className="x-notes">
            {SATELLITES.map((s) => <span key={s.id} className="x-note" data-note={s.id}><i />{s.note}</span>)}
          </div>
        </div>

        {motionOk() ? (
          <button type="button" className="x-pause" onClick={toggle} aria-label={paused ? 'تشغيل الحركة' : 'إيقاف الحركة'}>
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        ) : (
          <a className="x-pause x-pause-on" href="?motion=on"><Icon name="play" />شغّل الحركة</a>
        )}
      </div>
    </section>
  );
}

function Satellite({ id, src, shape, depth }) {
  return (
    <div className={`x-sat x-sat-${id}`}>
      <div className="x-lean" data-depth={depth}>
        <div className={`x-sat-in x-${shape}`}><img src={src} alt="" decoding="async" /></div>
      </div>
    </div>
  );
}
