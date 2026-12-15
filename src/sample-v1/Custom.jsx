import { useLayoutEffect, useRef, useState } from 'react';
import { SkyS } from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { gsap, motionOk, t } from './motion.js';

// A system built to order, shown being put together: pick a business and its parts slide into the window.
// These are examples of what can be built, not past projects. The parts come from custom.*.p.
const TYPES = [
  { id: 'clinic', label: 'عيادات', parts: ['مواعيد المرضى', 'ملفات المرضى', 'الفواتير', 'نسبة كل طبيب'] },
  { id: 'school', label: 'مدارس', parts: ['تسجيل الطلاب', 'الحضور والدرجات', 'المصروفات الدراسية', 'الأقساط'] },
  { id: 'repair', label: 'صيانة', parts: ['أوامر الشغل', 'المتابعة حتى التسليم', 'قطع الغيار', 'الضمان'] },
  { id: 'build', label: 'مقاولات', parts: ['تكلفة كل مشروع', 'مستخلصات المقاولين', 'عقود الوحدات', 'الأقساط'] },
  { id: 'ship', label: 'شحن', parts: ['البوالص', 'توزيعها على المندوبين', 'تتبّع الشحنات', 'التحصيل عند التسليم'] },
  { id: 'gym', label: 'جيم', parts: ['اشتراكات الأعضاء', 'مواعيد التجديد', 'حجز الحصص', 'تسجيل الدخول'] },
];

export default function Custom() {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const picked = useRef(false);
  const type = TYPES[active];

  // The parts come in from both sides, the way the bars of the logo do
  useLayoutEffect(() => {
    if (!motionOk()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.cu-part', {
        x: (i) => (i % 2 ? -1 : 1) * 160, autoAlpha: 0, duration: 0.8, stagger: 0.09,
        scrollTrigger: picked.current ? undefined : { trigger: '.cu-window', start: 'top 78%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, [active]);

  return (
    <section className="cu" id="custom" aria-labelledby="custom-title" ref={root}>
      <div className="container cu-grid">
        <div>
          <h2 id="custom-title">{t('custom.title')}</h2>
          <p className="sub">نبرمج لك نظاماً يناسب طريقة عملك. اختر نشاطك وشاهد مثالاً.</p>
          <div className="cu-types" role="group" aria-label="اختر نشاطك">
            {TYPES.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={active === i} onClick={() => { picked.current = true; setActive(i); }}>{x.label}</button>
            ))}
          </div>
        </div>

        <div className="cu-window" aria-live="polite">
          <div className="cu-bar">
            <SkyS className="cu-mark" />
            <p>مثال: {t(`custom.${type.id}.h`)}</p>
          </div>
          <ul key={type.id}>
            {type.parts.map((p) => <li key={p}><span className="cu-part">{p}</span></li>)}
          </ul>
          <a className="btn btn-primary" href={whatsappUrl(t('wa.custom'))} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />{t('custom.cta')}<span className="visually-hidden">{t('label.newTab')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
