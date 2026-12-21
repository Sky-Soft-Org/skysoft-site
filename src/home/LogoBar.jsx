import { CLIENT_LOGOS } from '../data/clientLogos.js';
import { useLang } from '../i18n/LanguageContext.jsx';

// Clients' logos passing in a bar: in Arabic they come in from the right and leave on the left, in
// English the other way (home.css). The track is the same run of logos twice, and moves by one run,
// so the loop has no seam. A run repeats the list until it is longer than the widest bar (2040px,
// .container in styles.css; a card and its gap take 192px).
const RUN_MIN = 11;
const RUN = Array.from({ length: Math.ceil(RUN_MIN / CLIENT_LOGOS.length) }, () => CLIENT_LOGOS).flat();
const TRACK = [...RUN, ...RUN];

export default function LogoBar() {
  const { t, lang } = useLang();
  return (
    <div className="container lb" data-reveal>
      <p className="lb-title" id="lb-title">{t('home.logos')}</p>
      <div className="lb-window">
        {/* the first of each logo is the real list; the rest only fill the bar, and are left out when motion is off */}
        <ul className="lb-track" aria-labelledby="lb-title" style={{ '--run': RUN.length }}>
          {TRACK.map((c, i) => {
            const copy = i >= CLIENT_LOGOS.length;
            return (
              <li key={`${c.id}-${i}`} className={[copy && 'lb-copy', c.fill && 'lb-fill'].filter(Boolean).join(' ') || undefined} aria-hidden={copy || undefined}>
                <img src={c.src} alt={copy ? '' : c.name[lang]} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
