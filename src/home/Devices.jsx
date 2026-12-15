// One product on its real devices. The markup and frame styles are the live showcase's own
// (Showcase.jsx, styles.css); `on` starts the product's screens, `play` runs or holds them.
import { DESKTOP_RATIO, PHONE_RATIO, PHONE_LANDSCAPE_RATIO, APP_DESKTOP_RATIO } from '../data/showcase.js';
import { useLang } from '../i18n/LanguageContext.jsx';

function Shot({ shot, ratio, alt, className }) {
  const travel = 1 - ratio / (shot.h / shot.w); // how far a long page scrolls inside its frame
  const move = travel > 0.01;
  const frames = shot.frames || [];
  return (
    <div className={`shot ${className}`}>
      <img
        className={`shot-page${move || frames.length ? '' : ' shot-still'}`}
        style={move ? { '--end': `${-travel * 100}%` } : undefined}
        src={shot.src} width={shot.w} height={shot.h} alt={alt} decoding="async"
      />
      {frames.map((src, k) => (
        <img key={src} className="shot-frame" style={{ '--flip': `flip-${k + 2}-of-${frames.length + 1}` }} src={src} width={shot.w} height={shot.h} alt="" decoding="async" />
      ))}
      {shot.top && <img className="shot-bar shot-top" src={shot.top} width={shot.w} height={shot.topH} alt="" />}
      {shot.bottom && <img className="shot-bar shot-bottom" src={shot.bottom} width={shot.w} height={shot.bottomH} alt="" />}
    </div>
  );
}

export const kindOf = (item) =>
  item.device === 'desktop' ? 'app' : item.device === 'phone-landscape' ? 'landscape' : 'browser';

export default function Devices({ item, on, play }) {
  const { t } = useLang();
  const kind = kindOf(item);
  const name = t(item.name);
  const desktopAlt = t('live.altDesktop').replace('{x}', name);
  const phoneAlt = t('live.altPhone').replace('{x}', name);
  return (
    <div className={`dev live-stage live-stage-${kind}`} data-on={on || undefined} data-play={play || undefined} style={{ '--dur': `${item.seconds}s` }}>
      {kind === 'app' && (
        <div className="live-app"><Shot shot={item.desktop} ratio={APP_DESKTOP_RATIO} className="shot-app" alt={desktopAlt} /></div>
      )}
      {kind === 'landscape' && (
        <div className="phone phone-landscape"><Shot shot={item.phone} ratio={PHONE_LANDSCAPE_RATIO} className="shot-phone-landscape" alt={phoneAlt} /></div>
      )}
      {kind === 'browser' && (
        <>
          <div className="screen live-browser">
            <div className="screen-bar"><span className="ltr">{item.url.replace('https://', '')}</span></div>
            <Shot shot={item.desktop} ratio={DESKTOP_RATIO} className="shot-desktop" alt={desktopAlt} />
          </div>
          <div className="phone"><Shot shot={item.phone} ratio={PHONE_RATIO} className="shot-phone" alt={phoneAlt} /></div>
        </>
      )}
    </div>
  );
}
