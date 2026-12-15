import Icon from '../components/Icon.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

const REASONS = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'];
const STEPS = ['s1', 's2', 's3', 's4'];
const QUESTIONS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

// Who Sky Soft is and why to pick it
export function Why() {
  const { t } = useLang();
  return (
    <section className="wy" id="about" aria-labelledby="why-title">
      <div className="container wy-grid">
        <header className="s-head" data-reveal data-stagger>
          <h2 id="why-title">{t('why.title')}</h2>
          <p>{t('about.title')}. {t('about.p2')}</p>
        </header>
        <dl className="wy-list" data-reveal data-stagger>
          {REASONS.map((key) => (
            <div key={key}>
              <dt>{t(`${key}.h`)}</dt>
              <dd>{t(`${key}.p`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Process() {
  const { t } = useLang();
  return (
    <section className="pr" id="process" aria-labelledby="proc-title">
      <div className="container">
        <header className="s-head" data-reveal data-stagger><h2 id="proc-title">{t('proc.title')}</h2></header>
        <ol className="pr-steps" data-reveal data-stagger data-pop=".pr-num">
          {STEPS.map((key, i) => (
            <li key={key}>
              <span className="pr-num num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{t(`${key}.h`)}</h3>
                <p>{t(`${key}.p`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  return (
    <section className="fq" id="faq" aria-labelledby="faq-title">
      <div className="container fq-grid">
        <header className="s-head" data-reveal data-stagger>
          <h2 id="faq-title">{t('faq.title')}</h2>
          <a href="#contact" className="text-link">{t('faq.ask')}</a>
        </header>
        {/* Native disclosure: works without JS; name="faq" keeps one answer open at a time */}
        <div className="faq" data-reveal data-stagger>
          {QUESTIONS.map((q) => (
            <details key={q} name="faq">
              <summary>
                <span>{t(`faq.${q}`)}</span>
                <Icon name="plus" />
              </summary>
              <p>{t(`faq.${q}a`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
