import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { STRATEGIES } from '@/lib/strategies';
import StrategyDiagram from '@/components/StrategyDiagram';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang).strategies;
  return { title: t.title, description: t.intro };
}

export default async function Strategies({ params }) {
  const { lang } = await params;
  const d = getDict(lang);
  const t = d.strategies;
  const S = STRATEGIES[lang];
  const groups = ['offense', 'defense', 'situation'];
  return (
    <>
      <Link href={`/${lang}/apprendre/`} className="back">← {d.learn.title}</Link>
      <h1>{t.title}</h1>
      <p className="muted">{t.intro}</p>

      <nav className="card strat-index" aria-label={t.index}>
        {groups.map(g => (
          <div key={g}>
            <strong>{S.groups[g]}</strong>
            <div className="btn-row">
              {S.items.filter(i => i.g === g).map(i => <a key={i.id} className="chip" href={`#${i.id}`}>{i.title}</a>)}
            </div>
          </div>
        ))}
      </nav>
      <p className="muted small">{t.howTo}</p>

      {groups.map(g => (
        <section key={g}>
          <h2>{S.groups[g]}</h2>
          {S.items.filter(i => i.g === g).map(i => (
            <article key={i.id} id={i.id} className="card strat-card">
              <h3 style={{ marginTop: 0, marginBottom: 0 }}>{i.title}</h3>
              <p className="muted small" style={{ marginTop: '0.2rem' }}>{i.sub}</p>
              <div className="strat-body">
                <StrategyDiagram id={i.id} notes={S.notes} legend={S.legend} fourth={t.fourth} title={i.title} />
                <div>
                  <p style={{ marginTop: 0 }}>{i.what}</p>
                  <div className="proscons">
                    <div className="pros"><h4>✓ {t.pros}</h4><ul>{i.pros.map(x => <li key={x}>{x}</li>)}</ul></div>
                    <div className="cons"><h4>✗ {t.cons}</h4><ul>{i.cons.map(x => <li key={x}>{x}</li>)}</ul></div>
                  </div>
                  <p className="small"><strong>{t.when} :</strong> {i.when}</p>
                  <p className="small muted" style={{ marginBottom: 0 }}><strong>{t.example} :</strong> {i.example}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
      ))}
      <div className="btn-row">
        <Link className="btn" href={`/${lang}/apprendre/postes/`}>{d.positions.title} →</Link>
        <Link className="btn primary" href={`/${lang}/jouer/`}>{d.learn.quizCta} →</Link>
      </div>
    </>
  );
}
