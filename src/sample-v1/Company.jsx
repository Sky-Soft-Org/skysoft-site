import { useLayoutEffect, useRef } from 'react';
import { SkyS } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { gsap, motionOk, t } from './motion.js';

const REASONS = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'];
const STEPS = ['s1', 's2', 's3', 's4'];
const QUESTIONS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

// Who Sky Soft is and why to pick it. The logo's three bars close into the S as the section scrolls in.
export function Why() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 20%', scrub: 0.5 } })
        .from('.s-bar-1, .s-bar-3', { x: -190 }, 0)
        .from('.s-bar-2', { x: 190 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="wy" id="about" aria-labelledby="why-title" ref={root}>
      <div className="container wy-grid">
        <div className="wy-mark"><SkyS /></div>
        <div className="wy-copy">
          <h2 id="why-title">{t('why.title')}</h2>
          <p className="sub">{t('about.title')}. {t('about.p2')}</p>
        </div>
        <dl className="wy-list">
          {REASONS.map((key) => (
            <div key={key}>
              <dt>{t(`${key}.h`)}</dt>
              <dd>{t(`${key}.p`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// The four steps on one line that fills as the page scrolls past it
export function Process() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const mm = gsap.matchMedia(root);
    const fill = (from, end) => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.pr-steps', start: 'top 80%', end, scrub: 0.4 } });
      tl.from('.pr-line i', { ...from, duration: 3 }, 0);
      gsap.utils.toArray('.pr-num').forEach((el, i) => tl.from(el, { backgroundColor: '#CFE4F3', color: '#00368D', scale: 0.8, duration: 0.3 }, Math.max(0, i - 0.15)));
    };
    mm.add('(min-width: 768px)', () => fill({ scaleX: 0 }, 'top 35%'));
    mm.add('(max-width: 767.98px)', () => fill({ scaleY: 0 }, 'bottom 60%'));
    return () => mm.revert();
  }, []);

  return (
    <section className="pr" id="process" aria-labelledby="proc-title" ref={root}>
      <div className="container">
        <h2 id="proc-title">{t('proc.title')}</h2>
        <div className="pr-steps">
          <span className="pr-line" aria-hidden="true"><i /></span>
          <ol>
            {STEPS.map((key, i) => (
              <li key={key}>
                <span className="pr-num num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{t(`${key}.h`)}</h3>
                  <p>{t(`${key}.p`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="fq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <header className="section-head">
          <h2 id="faq-title">{t('faq.title')}</h2>
          <a href="#contact" className="text-link">{t('faq.ask')}</a>
        </header>
        {/* Native disclosure: works without JS; name="faq" keeps one answer open at a time */}
        <div className="faq">
          {QUESTIONS.map((q) => (
            <details key={q} name="faq">
              <summary>
                <span>{t(`faq.${q}`)}</span>
                <Icon name="plus" />
              </summary>
              <p>{t(`faq.${q}a`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
