import Link from 'next/link';
import { getDict, formatNumber, formatDateTime } from '@/lib/i18n';
import { SEASON_FORMAT } from '@/lib/content';
import { superBowls, passers, teams, standings, nextGames, leaders, divisionStandings, teamById, winsSince1999 } from '@/lib/data';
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

const short = id => teamById(id).name.split(' ').slice(-1)[0];

export default async function Season({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const s = t.season;
  const L = t.live;
  const rows = [...superBowls].sort((a, b) => b.year - a.year);
  const titles = [...teams].sort((a, b) => b.superBowls - a.superBowls || a.name.localeCompare(b.name)).slice(0, 10)
    .map(x => ({ label: short(x.id), value: x.superBowls }));
  const wins = winsSince1999().sort((a, b) => b.w - a.w).slice(0, 10).map(x => ({ label: short(x.team.id), value: x.w }));
  const pass = passers.map(p => ({ label: p.name, value: p.yards }));
  const tableLabels = { filter: s.filter, cols: s.cols, editions: s.editions };
  const sub = { standings: L.standingsTitle(standings.season), next: s.sub.next || (lang === 'fr' ? 'À venir' : 'Up next'), leaders: L.leadersTitle(leaders.season), ...s.sub };

  return (
    <>
      <h1>{s.title} {standings.season}</h1>
      <nav className="subnav" aria-label={s.title}>
        {Object.entries(sub).map(([k, v]) => <a key={k} className="chip" href={`#${k}`}>{v}</a>)}
      </nav>

      <Link href={`/${lang}/super-bowl/`} className="card card-link kit-banner" style={{ margin: '1rem 0' }}>
        <span aria-hidden="true" style={{ fontSize: '1.6rem' }}>🏆</span>
        <strong>{getDict(lang).kit.banner} →</strong>
      </Link>

      <section id="standings">
        <h2>{L.standingsTitle(standings.season)}</h2>
        {divisionStandings().map(c => (
          <div key={c.conf}>
            <h3 style={{ marginTop: '1rem' }}>{c.conf}</h3>
            <div className="grid">
              {c.divisions.map(d => (
                <div key={d.div} className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">{c.conf} {t.teams.divisions[d.div]}</th>
                        <th scope="col">{L.cols.w}</th><th scope="col">{L.cols.l}</th><th scope="col">{L.cols.diff}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {d.rows.map(r => (
                        <tr key={r.id}>
                          <td><Link href={`/${lang}/equipes/${r.id.toLowerCase()}/`}>{short(r.id)}</Link></td>
                          <td>{r.w}</td>
                          <td>{r.l}{r.t ? `-${r.t}` : ''}</td>
                          <td className="nowrap">{r.pf - r.pa > 0 ? '+' : ''}{r.pf - r.pa}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="muted" style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>{L.standingsNote}</p>
      </section>

      <section id="next">
        <h2>{nextGames.week ? L.nextTitle(nextGames.week) : L.nextNone}</h2>
        {nextGames.games.length > 0 && (
          <>
            <div className="grid">
              {nextGames.games.map(g => (
                <div key={g.away + g.home} className="card">
                  <p className="muted" style={{ margin: 0 }}>{g.kickoff ? formatDateTime(g.kickoff, lang) : ''}</p>
                  <p style={{ margin: '0.25rem 0 0' }}>
                    <Link href={`/${lang}/equipes/${g.away.toLowerCase()}/`}>{teamById(g.away).name}</Link>
                    {' @ '}
                    <Link href={`/${lang}/equipes/${g.home.toLowerCase()}/`}>{teamById(g.home).name}</Link>
                  </p>
                </div>
              ))}
            </div>
            <p className="muted" style={{ fontSize: '0.9rem' }}>{L.timeNote}</p>
          </>
        )}
      </section>

      <section id="leaders">
        <h2>{L.leadersTitle(leaders.season)}</h2>
        <div className="grid">
          {Object.entries(L.leaders).map(([k, label]) => (
            <div key={k} className="card">
              <h3>{label}</h3>
              <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {(leaders[k] || []).map(p => (
                  <li key={p.name}>{p.name} <span className="muted">({p.team})</span> — <strong>{formatNumber(p.value, lang)}</strong></li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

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
        <h3>{L.winsTitle}</h3>
        <Bars items={wins} lang={lang} />
        <h3 style={{ marginTop: '1.5rem' }}>{s.titlesTitle}</h3>
        <Bars items={titles} lang={lang} />
        <h3 style={{ marginTop: '1.5rem' }}>{s.passersTitle}</h3>
        <Bars items={pass} lang={lang} />
      </section>
    </>
  );
}
