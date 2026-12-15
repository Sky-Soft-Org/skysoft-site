// One place that sets GSAP up for the homepage
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 0.8 });

// Motion is on unless the visitor's system asks for less of it (Windows PCs set to "best performance"
// ask for that too). ?motion=on|off overrides it, to check either case. home.css reads the answer
// from <html data-motion>.
const asked = new URLSearchParams(window.location.search).get('motion');
const motion = asked === 'on' || (asked !== 'off' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
document.documentElement.dataset.motion = motion ? 'on' : 'off';
export const motionOk = () => motion;
// shortcut: styles.css stops every animation under "reduce", which would also stop ?motion=on,
// so that override drops those rules. Ordinary visits leave them alone.
if (motion) {
  for (const sheet of document.styleSheets) {
    if (sheet.href && !sheet.href.startsWith(window.location.origin)) continue; // the fonts' sheet is not ours to read
    for (let i = sheet.cssRules.length - 1; i >= 0; i -= 1) {
      if (sheet.cssRules[i].media?.mediaText.includes('prefers-reduced-motion: reduce')) sheet.deleteRule(i);
    }
  }
}

// Scroll positions were measured with the fallback font; measure again once the real one is in
document.fonts.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger };
