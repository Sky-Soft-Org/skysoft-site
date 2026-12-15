import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { whatsappUrl } from '../data/company.js';
import { useLang } from '../i18n/LanguageContext.jsx';

// A system built to order. The visitor picks a kind of business and sees what its system would manage.
// These are examples of what can be built, not past projects. The titles come from custom.*.h.
const TYPES = [
  { id: 'clinic', ar: ['عيادات', 'مواعيد المرضى', 'ملفات المرضى', 'الفواتير', 'نسبة كل طبيب'],
    en: ['Clinics', 'Patient appointments', 'Patient files', 'Invoices', "Each doctor's share"] },
  { id: 'school', ar: ['مدارس', 'تسجيل الطلاب', 'الحضور والدرجات', 'المصروفات الدراسية', 'الأقساط'],
    en: ['Schools', 'Student registration', 'Attendance and grades', 'Tuition fees', 'Installments'] },
  { id: 'repair', ar: ['صيانة', 'أوامر الشغل', 'المتابعة حتى التسليم', 'قطع الغيار', 'الضمان'],
    en: ['Repair', 'Work orders', 'Tracking until delivery', 'Spare parts', 'Warranty'] },
  { id: 'build', ar: ['مقاولات', 'تكلفة كل مشروع', 'مستخلصات المقاولين', 'عقود الوحدات', 'الأقساط'],
    en: ['Contracting', 'The cost of each project', "Contractors' progress bills", 'Unit contracts', 'Installments'] },
  { id: 'ship', ar: ['شحن', 'البوالص', 'توزيعها على المندوبين', 'تتبّع الشحنات', 'التحصيل عند التسليم'],
    en: ['Shipping', 'Waybills', 'Assigning them to couriers', 'Shipment tracking', 'Cash on delivery'] },
  { id: 'gym', ar: ['جيم', 'اشتراكات الأعضاء', 'مواعيد التجديد', 'حجز الحصص', 'تسجيل الدخول'],
    en: ['Gyms', 'Member subscriptions', 'Renewal dates', 'Class booking', 'Check-in'] },
]; // [the button's label, then the four parts]

export default function Custom() {
  const { t, lang } = useLang();
  const [active, setActive] = useState(0);
  const type = TYPES[active];
  const parts = type[lang].slice(1);

  return (
    <section className="cu" id="custom" aria-labelledby="custom-title">
      <div className="container cu-grid">
        <div data-reveal data-stagger data-pop=".cu-types button">
          <header className="s-head">
            <h2 id="custom-title">{t('custom.title')}</h2>
            <p>{t('home.custom.sub')}</p>
          </header>
          <div className="cu-types" role="group" aria-label={t('home.custom.pick')}>
            {TYPES.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{x[lang][0]}</button>
            ))}
          </div>
        </div>

        <div className="cu-card" aria-live="polite" data-reveal data-stagger>
          <p className="cu-title">{t('home.custom.example').replace('{x}', t(`custom.${type.id}.h`))}</p>
          <ul key={type.id}>
            {parts.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <a className="btn btn-primary" href={whatsappUrl(t('wa.custom'))} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />{t('custom.cta')}<span className="visually-hidden">{t('label.newTab')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
