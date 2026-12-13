import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDict, formatNumber } from '@/lib/i18n';
import { teams, getTeam, superBowlsOf, seasons, rosters, standings, currentRecord } from '@/lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return teams.map(t => ({ team: t.slug }));
}

export async function generateMetadata({ params }) {
  const { team } = await params;
  const t = getTeam(team);
  return { title: t ? t.name : '' };
}

export default async function TeamPage({ params }) {
  const { lang, team } = await params;
  const t = getTeam(team);
  if (!t) notFound();
  const dict = getDict(lang);
  const d = dict.teams;
  const L = dict.live;
  const cur = currentRecord(t.id);
  const hist = seasons[t.id] || [];
  const roster = rosters[t.id] || [];
  const totalW = hist.reduce((n, x) => n + x.w, 0), totalL = hist.reduce((n, x) => n + x.l, 0);
  const playoffLabel = x => x.champion ? L.playoff.champion : x.playoff ? L.playoff[x.playoff] : '—';
  const sbs = superBowlsOf(t.id);
  const facts = [
    [d.facts.stadium, t.stadium],
    [d.facts.capacity, formatNumber(t.capacity, lang)],
    [d.facts.founded, t.founded],
    [d.facts.superBowls, t.superBowls],
    [d.facts.owner, t.owner],
    [d.facts.coach, t.coach],
  ];
  return (
    <>
      <Link href={`/${lang}/equipes/`} className="back">← {d.back}</Link>
      <div className="team-hero" style={{ '--team': t.colors[0] === '#000000' ? t.colors[1] : t.colors[0] }}>
        <span className="badge">{t.conf} {d.divisions[t.div]}</span>
        <h1 style={{ color: 'var(--text)', marginTop: '0.5rem' }}>{t.name}</h1>
        <p className="muted">{t.city}</p>
      </div>
      <p>{t.bio[lang]}</p>
      <dl className="facts">
        {facts.map(([k, v]) => (
          <div key={k} className="fact"><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      <div className="card accent" style={{ marginTop: '1rem' }}>
        <h3>{L.currentSeason(standings.season)}</h3>
        <p style={{ margin: 0 }}>
          {L.record} <strong>{cur.w}-{cur.l}{cur.t ? `-${cur.t}` : ''}</strong> · {L.divRank(cur.divRank, `${t.conf} ${d.divisions[t.div]}`)}
        </p>
      </div>

      <h2>{d.keyPlayers}</h2>
      <div className="grid">
        {t.keyPlayers.map(p => (
          <div key={p.n} className="card">
            <span className="abbr">{p.pos}</span>
            <h3 style={{ marginTop: '0.4rem' }}>{p.n}</h3>
            <p className="muted">{p.s[lang]}</p>
          </div>
        ))}
      </div>

      <h2>{d.moments}</h2>
      <ol className="timeline">
        {t.moments.map(m => (
          <li key={m.yr + m.t.en}><span className="year">{m.yr}</span>{m.t[lang]}</li>
        ))}
      </ol>

      <h2>{d.sbSince}</h2>
      {sbs.length === 0 ? <p className="muted">{d.none}</p> : (
        <div className="table-wrap">
          <table>
            <tbody>
              {sbs.map(s => (
                <tr key={s.number}>
                  <td className="year">{s.number}</td>
                  <td>{s.year}</td>
                  <td className={s.won ? 'win' : ''}>{s.won ? d.won : d.lost}</td>
                  <td>{s.score}</td>
                  <td>{s.won ? s.loser : s.winner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2>{L.history}</h2>
      <p className="muted">{L.totalSince(totalW, totalL)}</p>
      <details className="term">
        <summary><strong>{L.history}</strong></summary>
        <div className="table-wrap" style={{ border: 0 }}>
          <table>
            <thead><tr><th scope="col">{L.historyCols.season}</th><th scope="col">{L.historyCols.record}</th><th scope="col">{L.historyCols.playoffs}</th></tr></thead>
            <tbody>
              {hist.map(x => (
                <tr key={x.season}>
                  <td className="year">{x.season}</td>
                  <td className="nowrap">{x.w}-{x.l}{x.t ? `-${x.t}` : ''}</td>
                  <td className={x.champion ? 'win' : ''}>{playoffLabel(x)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      {roster.length > 0 && (
        <>
          <h2>{L.roster(roster.length)}</h2>
          <details className="term">
            <summary><strong>{L.roster(roster.length)}</strong></summary>
            <div className="table-wrap" style={{ border: 0 }}>
              <table>
                <thead><tr>{['num', 'name', 'pos', 'college'].map(k => <th key={k} scope="col">{L.rosterCols[k]}</th>)}</tr></thead>
                <tbody>
                  {roster.map(p => (
                    <tr key={p.name + p.pos}>
                      <td className="muted">{p.num ?? ''}</td>
                      <td>{p.name}</td>
                      <td>{p.pos}</td>
                      <td className="muted">{p.college || ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </>
  );
}
