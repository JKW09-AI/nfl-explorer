import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { TACTICS } from '@/lib/content';
import Field from '@/components/Field';
import LevelTabs from '@/components/LevelTabs';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).learn.title };
}

export default async function Learn({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const levels = ['beginner', 'intermediate', 'expert'].map(key => ({
    key,
    label: t.learn.levels[key],
    cards: TACTICS[lang][key],
    field: <Field level={key} title={t.learn.levels[key]} />,
  }));
  return (
    <>
      <h1>{t.learn.title}</h1>
      <Link href={`/${lang}/apprendre/decouvrir/`} className="card card-link accent" style={{ margin: '1rem 0' }}>
        <h3 style={{ marginTop: 0 }}>{t.discover.title}</h3>
        <p className="muted">{t.discover.intro}</p>
        <span className="cta">{t.discover.start} →</span>
      </Link>
      <div className="grid">
        <Link href={`/${lang}/apprendre/postes/`} className="card card-link">
          <h3 style={{ marginTop: 0 }}>{t.positions.title}</h3>
          <p className="muted">{t.positions.cardText}</p>
          <span className="cta">→</span>
        </Link>
        <Link href={`/${lang}/apprendre/strategies/`} className="card card-link">
          <h3 style={{ marginTop: 0 }}>{t.strategies.title}</h3>
          <p className="muted">{t.strategies.cardText}</p>
          <span className="cta">→</span>
        </Link>
      </div>
      <p className="muted">{t.learn.intro}</p>
      <LevelTabs levels={levels} />
      <div className="btn-row">
        <Link className="btn" href={`/${lang}/apprendre/lexique/`}>{t.learn.glossaryCta}</Link>
        <Link className="btn primary" href={`/${lang}/jouer/`}>{t.learn.quizCta}</Link>
      </div>
    </>
  );
}
