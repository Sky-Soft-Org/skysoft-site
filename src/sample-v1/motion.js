// One place that sets GSAP up for the sample
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations } from '../i18n/translations.js';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 0.8 });

// Motion is on unless the visitor's system asks for less of it. Windows PCs set to "best performance"
// ask for that too, so the hero then shows a button that turns it on (?motion=on).
// sample.css reads the answer from <html data-motion>.
const asked = new URLSearchParams(window.location.search).get('motion');
const motion = asked === 'on' || (asked !== 'off' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
document.documentElement.dataset.motion = motion ? 'on' : 'off';
export const motionOk = () => motion;
// shortcut: styles.css stops every animation under "reduce", which would also stop a visitor who
// turned motion on here. When the sample becomes the real page, that rule should read data-motion.
if (motion) {
  for (const sheet of document.styleSheets) {
    if (sheet.href && !sheet.href.startsWith(window.location.origin)) continue; // the fonts' sheet is not ours to read
    for (let i = sheet.cssRules.length - 1; i >= 0; i -= 1) {
      if (sheet.cssRules[i].media?.mediaText.includes('prefers-reduced-motion: reduce')) sheet.deleteRule(i);
    }
  }
}

// Phones and tablets get a calmer page: one screen at a time (the same width as in sample.css)
export const SMALL = '(max-width: 1023.98px)';

// Scroll positions were measured with the fallback font; measure again once the real one is in
document.fonts.ready.then(() => ScrollTrigger.refresh());

export const t = (key) => translations.ar[key] ?? key; // the sample is Arabic only

export { gsap, ScrollTrigger };
