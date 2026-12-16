import { useLayoutEffect, useRef } from 'react';
import { equalEarth } from '../components/ClientsParts.jsx';
import { SHAPES } from '../data/worldShapes.js';
import { HQ, PLACES, TIERS } from '../data/clients.js';
import { gsap, motionOk, t } from './motion.js';

// The live page's simple map. When it comes on screen, the light from the hero's orbit leaves
// Mansoura and reaches every place where Sky Soft has clients.

// longitude and latitude → the map's own units
const point = (lon, lat) => {
  const [x, y] = equalEarth(lon, lat);
  return [(x - SHAPES.xMin) * SHAPES.k, (SHAPES.yMax - y) * SHAPES.k];
};
const at = ([x, y]) => ({ left: `${(x / SHAPES.width) * 100}%`, top: `${(y / SHAPES.height) * 100}%` });

const FRAME = { '--ratio': String(SHAPES.width / SHAPES.height) };
const HOME = point(HQ.lon, HQ.lat);
// Saudi Arabia's pin sits on its edge, where its name goes; its line ends inside the country
const ROUTES = PLACES.filter((p) => p.id !== 'eg').map((p) => {
  const [x, y] = p.id === 'sa' ? point(45, 24) : point(p.lon, p.lat);
  const lift = Math.hypot(x - HOME[0], y - HOME[1]) * (p.id === 'br' ? 0.5 : 0.3); // Brazil's goes round Guinea-Bissau
  return { id: p.id, d: `M${HOME.join(' ')}Q${(x + HOME[0]) / 2} ${(y + HOME[1]) / 2 - lift} ${x} ${y}` };
});

export default function Clients() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      const routes = gsap.utils.toArray('.cl-routes path');
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.smap', start: 'top 65%', once: true } });
      tl.from('.smap-main', { fill: '#D4E5F1', duration: 0.9, ease: 'power2.out' }, 0)
        .from('.cl-home', { scale: 0, duration: 0.7, ease: 'back.out(2.5)' }, 0.1);
      routes.forEach((path, i) => {
        const length = path.getTotalLength();
        const start = 0.5 + i * 0.16;
        tl.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, start)
          .from(`.pin[data-place="${path.dataset.to}"]`, { scale: 0, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)' }, start + 0.85);
      });
      tl.from('.smap-region', { fill: '#D4E5F1', duration: 0.6, ease: 'power2.out' }, 1.2);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section clients clients-simple" id="clients" aria-labelledby="clients-title" ref={root}>
      <div className="container clients-layout">
        <header className="section-head">
          <h2 id="clients-title">{t('clients.title')}</h2>
          <p className="sub">{t('clients.sub')}</p>
        </header>

        <div className="smap" role="img" aria-label={t('clients.mapAlt')} style={FRAME}>
          <svg viewBox={`0 0 ${SHAPES.width} ${SHAPES.height}`} aria-hidden="true" focusable="false">
            <path className="smap-land" d={SHAPES.land} />
            <path className="smap-region" d={PLACES.filter((p) => p.tier === 'region').map((p) => SHAPES[p.id]).join('')} />
            <path className="smap-main" d={SHAPES.eg + SHAPES.sa} />
          </svg>
          <svg className="cl-routes" viewBox={`0 0 ${SHAPES.width} ${SHAPES.height}`} aria-hidden="true" focusable="false">
            {ROUTES.map((r) => <path key={r.id} d={r.d} data-to={r.id} />)}
          </svg>
          <span className="cl-home" style={at(HOME)} />
          {PLACES.map((p) => (
            <span key={p.id} className={`pin pin-${p.tier} ${p.dot ? 'pin-dot ' : ''}${p.id === 'gw' ? 'at-down sm-down' : `at-${p.label} sm-${p.sm}`}`} data-place={p.id} style={at(point(p.lon, p.lat))}>
              <span className="pin-text">{t(`place.${p.id}`)}</span>
            </span>
          ))}
        </div>
        <p className="cl-key"><span><i aria-hidden="true" />{t('clients.hq')}</span> <span>{t('clients.more')} {t('clients.region.title')}</span></p>

        <ol className="tiers">
          {TIERS.map((id) => (
            <li className="tier" key={id}>
              <div className="tier-head">
                <p className="tier-title">{t(`clients.${id}.title`)}</p>
                {id === 'main' && <p className="tier-note">{t('clients.hq')}</p>}
              </div>
              <ul className="tier-places">
                {PLACES.filter((p) => p.tier === id).map((p) => (
                  <li key={p.id}><i className={`swatch swatch-${id}`} aria-hidden="true" />{t(`place.${p.id}`)}</li>
                ))}
                {id === 'region' && <li className="tier-more">{t('clients.more')}</li>}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
