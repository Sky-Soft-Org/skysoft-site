import { useLang } from '../i18n/LanguageContext.jsx';
import { whatsappUrl } from '../data/company.js';
import Icon from './Icon.jsx';

// Kinds of business we can build a system for, and what that system would handle.
// These are examples of what can be built, not past projects.
const EXAMPLES = ['clinic', 'school', 'repair', 'build', 'ship', 'gym'];

// Systems built to order, for businesses none of the seven products fit
export default function Custom() {
  const { t } = useLang();

  return (
    <section className="section" id="custom" aria-labelledby="custom-title">
      <div className="container custom-grid">
        <header className="section-head">
          <h2 id="custom-title">{t('custom.title')}</h2>
          <p className="sub">{t('custom.sub')}</p>
          <a className="btn btn-primary" href={whatsappUrl(t('wa.custom'))} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            <span>{t('custom.cta')}</span>
            <span className="visually-hidden">{t('label.newTab')}</span>
          </a>
        </header>

        <dl className="examples">
          {EXAMPLES.map((key) => (
            <div key={key}>
              <dt>{t(`custom.${key}.h`)}</dt>
              <dd>{t(`custom.${key}.p`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
