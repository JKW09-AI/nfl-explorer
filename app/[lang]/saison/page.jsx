import { getDict, formatNumber } from '@/lib/i18n';
import { SEASON_FORMAT } from '@/lib/content';
import { superBowls, passers, teams } from '@/lib/data';
import Bracket from '@/components/Bracket';
import SuperBowlTable from '@/components/SuperBowlTable';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).season.title };
}

function Bars({ items, lang }) {
  const max = Math.max(...items.map(i => i.value));
  return (
    <div className="bars">
      {items.map(i => (
        <div key={i.label} className="bar">
          <span>{i.label}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(i.value / max) * 100}%`, display: 'block' }} />
            <span className="bar-value">{formatNumber(i.value, lang)}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default async function Season({ params }) {
  const { lang } = await params;
  const s = getDict(lang).season;
  const rows = [...superBowls].sort((a, b) => b.year - a.year);
  const titles = [...teams].sort((a, b) => b.superBowls - a.superBowls || a.name.localeCompare(b.name)).slice(0, 10)
    .map(t => ({ label: t.name.split(' ').slice(-1)[0], value: t.superBowls }));
  const pass = passers.map(p => ({ label: p.name, value: p.yards }));
  const tableLabels = { filter: s.filter, cols: s.cols, editions: s.editions };
  return (
    <>
      <h1>{s.title}</h1>
      <nav className="subnav" aria-label={s.title}>
        {Object.entries(s.sub).map(([k, v]) => <a key={k} className="chip" href={`#${k}`}>{v}</a>)}
      </nav>

      <section id="structure">
        <h2>{s.sub.structure}</h2>
        <div className="grid">
          {SEASON_FORMAT[lang].map(c => (
            <div key={c.title} className="card accent"><h3>{c.title}</h3><p className="muted">{c.body}</p></div>
          ))}
        </div>
      </section>

      <section id="playoffs">
        <h2>{s.sub.playoffs}</h2>
        <p className="muted">{s.playoffsIntro}</p>
        <div className="figure scroll"><Bracket lang={lang} /></div>
      </section>

      <section id="superbowls">
        <h2>{s.sub.superbowls}</h2>
        <p className="muted">{s.sbIntro(rows.length)}</p>
        <SuperBowlTable rows={rows} labels={tableLabels} />
      </section>

      <section id="records">
        <h2>{s.sub.records}</h2>
        <h3>{s.titlesTitle}</h3>
        <Bars items={titles} lang={lang} />
        <h3 style={{ marginTop: '1.5rem' }}>{s.passersTitle}</h3>
        <Bars items={pass} lang={lang} />
      </section>
    </>
  );
}
