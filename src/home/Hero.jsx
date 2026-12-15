import { useLayoutEffect, useRef } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { gsap, ScrollTrigger, motionOk } from './motion.js';

// "One sky for all your businesses": a street of different businesses (a factory, offices, a supermarket,
// a restaurant, a clothing shop, a warehouse and a delivery van) under the same pale sky.
// The drawing is 1600×260; the ground and the far skyline run past both sides for very wide screens.

// sign glyphs, from the site's line icons (24×24)
const GLYPH = {
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /><path d="M3 4h2l2.5 11h11L21 7H6.5" /></>,
  utensils: <path d="M7 3v18M4.5 3v5.5A2.5 2.5 0 0 0 7 11a2.5 2.5 0 0 0 2.5-2.5V3M18 21V3c-2.5 1.5-4 4.5-4 8v3h4" />,
  shirt: <path d="M8.5 3.5 4 6l1.8 4.2 2.2-1V20h8V9.2l2.2 1L20 6l-4.5-2.5c-.6 1.4-1.9 2.3-3.5 2.3s-2.9-.9-3.5-2.3z" />,
};

// the far skyline: [x, top, width], each standing on the ground at y=250
const FAR = [
  [-420, 140, 60], [-300, 104, 46], [-200, 160, 70], [-90, 120, 48], [0, 160, 36], [120, 92, 50], [250, 140, 40],
  [418, 110, 70], [540, 104, 48], [676, 150, 60], [850, 86, 60], [1090, 122, 70], [1200, 84, 40], [1335, 128, 70],
  [1490, 52, 40], [1560, 140, 50], [1640, 112, 50], [1730, 160, 64], [1840, 98, 44], [1930, 146, 60],
];

function Sign({ cx, cy, w, glyph }) {
  return (
    <>
      <rect className="st-sign" x={cx - w / 2} y={cy - 12} width={w} height="24" rx="5" />
      <g className="st-glyph" transform={`translate(${cx - 9} ${cy - 9}) scale(.75)`}>{GLYPH[glyph]}</g>
    </>
  );
}

function Windows({ xs, ys, w, h }) {
  return xs.flatMap((x) => ys.map((y) => <rect key={`${x}-${y}`} className="st-w" x={x} y={y} width={w} height={h} rx="2" />));
}

function Tree({ x, r }) {
  return (
    <g className="st-house">
      <path className="st-trunk" d={`M${x} ${250 - r}V250`} />
      <circle className="st-tree" cx={x} cy={250 - r * 2} r={r} />
    </g>
  );
}

// the lines of a roller door
const roller = (x, y, w, h, step) => {
  let d = '';
  for (let ly = y + step; ly < y + h; ly += step) d += `M${x} ${ly}h${w}`;
  return d;
};

function Street() {
  return (
    <svg className="h-street" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="st-stripes" width="24" height="20" patternUnits="userSpaceOnUse">
          <rect className="st-stripe-a" width="24" height="20" />
          <rect className="st-stripe-b" width="12" height="20" />
        </pattern>
      </defs>

      <g className="st-far">{FAR.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={250 - y} />)}</g>
      <rect className="st-ground" x="-1200" y="250" width="4000" height="10" />

      {/* factory */}
      <g className="st-house">
        <rect className="st-b" x="205" y="84" width="20" height="60" />
        <path className="st-b" d="M30 250V118L103 150V118L176 150V118L250 150V250Z" />
        <Windows xs={[48, 92, 206]} ys={[172]} w={28} h={24} />
        <rect className="st-b" x="140" y="190" width="50" height="60" />
        <path className="st-line" d={roller(140, 190, 50, 60, 12)} />
      </g>
      <Tree x={270} r={13} />

      {/* office tower */}
      <g className="st-house">
        <path className="st-line" d="M350 28V46" />
        <rect className="st-b" x="330" y="46" width="40" height="14" />
        <rect className="st-b" x="290" y="60" width="120" height="190" />
        <Windows xs={[305, 339, 373]} ys={[78, 104, 130, 156, 182]} w={22} h={16} />
        <rect className="st-b" x="335" y="214" width="30" height="36" />
      </g>

      {/* supermarket */}
      <g className="st-house">
        <rect className="st-b" x="500" y="142" width="200" height="108" />
        <rect className="st-b" x="494" y="130" width="212" height="12" />
        <Sign cx={600} cy={162} w={72} glyph="cart" />
        <rect className="st-b st-stripes" x="508" y="182" width="184" height="16" />
        <Windows xs={[516, 622]} ys={[206]} w={62} h={36} />
        <rect className="st-b" x="586" y="204" width="28" height="46" />
      </g>
      <Tree x={715} r={11} />

      {/* restaurant */}
      <g className="st-house">
        <rect className="st-b" x="730" y="120" width="140" height="130" />
        <rect className="st-b" x="724" y="112" width="152" height="10" />
        <Sign cx={800} cy={142} w={64} glyph="utensils" />
        <path className="st-b st-awn" d={`M738 162H862V172${'a7.75 7.75 0 0 1-15.5 0'.repeat(8)}Z`} />
        <rect className="st-w" x="746" y="194" width="56" height="42" rx="2" />
        <rect className="st-b" x="814" y="190" width="36" height="60" />
      </g>

      {/* clothing shop */}
      <g className="st-house">
        <rect className="st-b" x="900" y="100" width="200" height="150" />
        <rect className="st-b" x="894" y="92" width="212" height="10" />
        <Windows xs={[922, 985, 1048]} ys={[114]} w={30} h={32} />
        <Sign cx={1000} cy={168} w={88} glyph="shirt" />
        <Windows xs={[914, 1020]} ys={[196]} w={66} h={46} />
        <rect className="st-b" x="986" y="192" width="28" height="58" />
      </g>
      <Tree x={1125} r={13} />

      {/* warehouse and the delivery van */}
      <g className="st-house">
        <path className="st-b" d="M1150 250V156L1245 116L1340 156V250Z" />
        <circle className="st-w" cx="1245" cy="142" r="8" />
        <rect className="st-b" x="1200" y="178" width="90" height="72" />
        <path className="st-line" d={roller(1200, 178, 90, 72, 12)} />
      </g>

      {/* offices */}
      <g className="st-house">
        <rect className="st-b" x="1400" y="80" width="160" height="170" />
        <rect className="st-b" x="1394" y="72" width="172" height="10" />
        <Windows xs={[1416, 1452, 1488, 1524]} ys={[98, 126, 154, 182]} w={20} h={18} />
        <rect className="st-b" x="1465" y="214" width="30" height="36" />
      </g>

      {/* the delivery van, parked by the warehouse; drawn last so it passes in front of the buildings */}
      <g className="st-van">
        <rect className="st-b" x="1300" y="208" width="56" height="34" rx="3" />
        <path className="st-b" d="M1356 216h18l12 12v14h-30z" />
        <path className="st-w" d="M1361 221h11l8 8h-19z" />
        <rect className="st-stripe" x="1306" y="222" width="44" height="4" rx="2" />
        <circle className="st-b" cx="1318" cy="243" r="7" />
        <circle className="st-b" cx="1370" cy="243" r="7" />
      </g>

      <path className="st-ground-line" d="M-1200 250H2800" />
    </svg>
  );
}

// The words, and the street under them. When the page opens the words rise, the street is built from
// the middle out, the shop signs come on, the windows light up, the number counts up and the van drives
// in to the warehouse. On computers the van then makes a delivery now and then.
export default function Hero() {
  const { t } = useLang();
  const root = useRef(null);
  const count = useRef(null);
  const [before, after] = t('home.proof').split('{n}');

  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    // the clients number counts up. React wrote it and still owns it, so only its text changes,
    // and the number keeps its final width meanwhile so the centred line does not shift
    const num = count.current;
    const digits = num.firstChild;
    const final = digits.nodeValue;
    const target = Number(final.replace(/\D/g, ''));

    const mm = gsap.matchMedia();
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
        .from('.st-far', { autoAlpha: 0, duration: 1 }, 0.2)
        .from('.st-house', { y: 26, autoAlpha: 0, duration: 0.8, stagger: { each: 0.06, from: 'center' } }, 0.3)
        .from('.st-w', { opacity: 0.2, duration: 0.3, ease: 'none', stagger: { each: 0.025, from: 'random' } }, 1)
        .from('.st-sign', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.2)', stagger: 0.12 }, 1)
        .from('.st-glyph', { autoAlpha: 0, duration: 0.3, stagger: 0.12 }, 1.25);

      // phones and tablets show only the middle of the street, so the van just comes in with the buildings
      mm.add('(max-width: 1023.98px)', () => {
        gsap.from('.st-van', { y: 26, autoAlpha: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 });
      });
      // computers: the van drives in and parks by the warehouse. Every so often it drives off to the right,
      // then comes back from the left and parks again, only while the street is on screen. Its trip ends and
      // starts past the edges of even a 3840px-wide window (the street is drawn 1600 wide, centred).
      mm.add('(min-width: 1024px)', () => {
        gsap.from('.st-van', { x: -320, autoAlpha: 0, duration: 1.8, ease: 'power2.out', delay: 0.8 });
        const trip = gsap.timeline({ repeat: -1, repeatDelay: 7, delay: 6 })
          .to('.st-van', { x: 1550, duration: 4.5, ease: 'power1.in' })
          .set('.st-van', { x: -2600 })
          .to('.st-van', { x: 0, duration: 8, ease: 'power2.out' });
        const seen = ScrollTrigger.create({
          trigger: root.current, start: 'top bottom', end: 'bottom top',
          onToggle: (self) => (self.isActive ? trip.resume() : trip.pause()),
        });
        if (!seen.isActive) trip.pause(); // the page opened further down
      });
    }, root);
    return () => { mm.revert(); ctx.revert(); digits.nodeValue = final; };
  }, []);

  return (
    <section className="h" id="top" ref={root} aria-labelledby="hero-title">
      <div className="container h-copy">
        <h1 id="hero-title">{t('hero.title')}</h1>
        <p className="h-lead">{t('home.lead')}<span className="h-more">{t('home.leadMore')}</span>.</p>
        <div className="h-cta">
          <a href="#live" className="btn btn-primary">{t('hero.cta1')}</a>
          <a href="#contact" className="btn btn-secondary">{t('hero.cta2')}</a>
        </div>
        <p className="h-proof">{before}<b className="num" ref={count}>60,000</b>{after}</p>
      </div>
      <Street />
    </section>
  );
}
