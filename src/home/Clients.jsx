import { equalEarth } from '../components/ClientsParts.jsx';
import { SHAPES } from '../data/worldShapes.js';
import { HQ, PLACES, TIERS } from '../data/clients.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import LogoBar from './LogoBar.jsx';

// The live page's simple map, with the head office marked in Giza

// longitude and latitude → the map's own units
const point = (lon, lat) => {
  const [x, y] = equalEarth(lon, lat);
  return [(x - SHAPES.xMin) * SHAPES.k, (SHAPES.yMax - y) * SHAPES.k];
};
const at = ([x, y]) => ({ left: `${(x / SHAPES.width) * 100}%`, top: `${(y / SHAPES.height) * 100}%` });

const FRAME = { '--ratio': String(SHAPES.width / SHAPES.height) };
const HOME = point(HQ.lon, HQ.lat);
export default function Clients() {
  const { t } = useLang();
  return (
    <section className="section clients clients-simple" id="clients" aria-labelledby="clients-title">
      <div className="container clients-layout">
        <header className="s-head" data-reveal data-stagger>
          <h2 id="clients-title">{t('clients.title')}</h2>
          <p>{t('clients.sub')}</p>
        </header>

        {/* the map comes in, then the head office and the places light up one by one */}
        <div className="smap" role="img" aria-label={t('clients.mapAlt')} style={FRAME} data-reveal data-pop=".cl-home, .pin">
          <svg viewBox={`0 0 ${SHAPES.width} ${SHAPES.height}`} aria-hidden="true" focusable="false">
            <path className="smap-land" d={SHAPES.land} />
            <path className="smap-region" d={PLACES.filter((p) => p.tier === 'region').map((p) => SHAPES[p.id]).join('')} />
            <path className="smap-main" d={SHAPES.eg + SHAPES.sa} />
          </svg>
          <span className="cl-home" style={at(HOME)} />
          {PLACES.map((p) => (
            <span key={p.id} className={`pin pin-${p.tier} ${p.dot ? 'pin-dot ' : ''}${p.id === 'gw' ? 'at-down sm-down' : `at-${p.label} sm-${p.sm}`}`} data-place={p.id} style={at(point(p.lon, p.lat))}>
              <span className="pin-text">{t(`place.${p.id}`)}</span>
            </span>
          ))}
        </div>
        <p className="cl-key" data-reveal><span><i aria-hidden="true" />{t('clients.hq')}</span> <span className="cl-more">{t('home.clients.more')}</span><span className="cl-more-sm">{t('home.clients.moreSm')}</span></p>

        <ol className="tiers" data-reveal data-stagger>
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
      <LogoBar />
    </section>
  );
}
