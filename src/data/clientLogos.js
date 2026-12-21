// The clients whose logos pass in the bar under the map (src/home/LogoBar.jsx).
// To add one: put its logo in src/assets/client-logos and add a line here.
// - Drawn for a white background: SVG, or 240px tall. It sits on a white card in both themes.
// - Drawn for its own colour (white or gold on black, say): an image of the whole card, 528x336 with
//   that colour behind the logo, and `fill: true`.
import aboulgoud from '../assets/client-logos/aboulgoud.webp';
import activ from '../assets/client-logos/activ.webp';
import aljesr from '../assets/client-logos/aljesr.webp';
import elnekity from '../assets/client-logos/elnekity.webp';
import elshekh from '../assets/client-logos/elshekh.webp';
import eltantawy from '../assets/client-logos/eltantawy.svg';
import farmBox from '../assets/client-logos/farm-box.webp';
import patshaCrepe from '../assets/client-logos/patsha-crepe.webp';
import sadaAlmustaqbal from '../assets/client-logos/sada-almustaqbal.webp';
import safetyBoat from '../assets/client-logos/safety-boat.webp';

// In this order the coloured cards stay apart from each other.
export const CLIENT_LOGOS = [
  { id: 'eltantawy', src: eltantawy, name: { ar: 'مول الطنطاوي', en: 'El Tantawy Mall' } },
  { id: 'elshekh', src: elshekh, fill: true, name: { ar: 'الشيخ للبدل الرجالي', en: 'El Shekh Menswear' } },
  { id: 'safety-boat', src: safetyBoat, name: { ar: 'سيفتي بوت', en: 'Safety Boat' } },
  { id: 'elnekity', src: elnekity, name: { ar: 'النقيطي العطار', en: 'El Nekity El Attar' } },
  { id: 'patsha-crepe', src: patshaCrepe, fill: true, name: { ar: 'كريب باتشا', en: 'Patsha Crepe' } },
  { id: 'aljesr', src: aljesr, name: { ar: 'صالات الجسر المستهلك', en: 'AlJesr Almostahek' } },
  { id: 'activ', src: activ, name: { ar: 'أكتيف للأحذية', en: 'Activ Shoes' } },
  { id: 'aboulgoud', src: aboulgoud, fill: true, name: { ar: 'أبو الجود للبدل', en: 'Aboulgoud for Suits' } },
  { id: 'sada-almustaqbal', src: sadaAlmustaqbal, name: { ar: 'صدى المستقبل', en: 'Sada Almustaqbal' } },
  { id: 'farm-box', src: farmBox, fill: true, name: { ar: 'فارم بوكس', en: 'Farm Box' } },
];
