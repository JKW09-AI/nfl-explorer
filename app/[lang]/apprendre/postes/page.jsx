import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { getPositions, ORDER } from '@/lib/positions';
import PositionsExplorer from '@/components/PositionsExplorer';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang).positions;
  return { title: t.title, description: t.intro };
}

export default async function Positions({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const t = d.positions;
  const positions = getPositions(lang);
  const labels = { views: t.views, captions: t.captions, tap: t.tap, los: t.los, direction: t.direction, notOnField: t.notOnField, profile: t.profile, skills: t.skills, legend: t.legend };
  return (
    <>
      <Link href={`/${lang}/apprendre/`} className="back">← {d.learn.title}</Link>
      <h1>{t.title}</h1>
      <p className="muted">{t.intro}</p>
      <PositionsExplorer positions={positions} labels={labels} />

      <h2>{t.allTitle}</h2>
      {Object.entries(ORDER).map(([view, keys]) => (
        <section key={view}>
          <h3 className="division-title">{t.views[view]}</h3>
          {keys.map(k => {
            const p = positions[k];
            return (
              <details key={k} className="term" id={`fiche-${k}`}>
                <summary><strong>{p.name}</strong> <span className="tag">{p.abbr}</span></summary>
                <div style={{ padding: '0.75rem 0.9rem' }}>
                  <p style={{ marginTop: 0 }}>{p.role}</p>
                  <p className="muted small" style={{ marginBottom: 0 }}>{t.profile} : {p.profile} · {t.skills} : {p.skills}{p.legend ? ` · ${t.legend} : ${p.legend}` : ''}</p>
                </div>
              </details>
            );
          })}
        </section>
      ))}
      <p className="muted small">{t.note}</p>
      <div className="btn-row">
        <Link className="btn primary" href={`/${lang}/apprendre/strategies/`}>{d.strategies.title} →</Link>
      </div>
    </>
  );
}
