import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDict, formatNumber } from '@/lib/i18n';
import { teams, getTeam, superBowlsOf } from '@/lib/data';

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
  const d = getDict(lang).teams;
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
    </>
  );
}
