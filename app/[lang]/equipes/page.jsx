import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { teams, byDivision, colleges } from '@/lib/data';
import TeamMap from '@/components/TeamMap';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).teams.title };
}

export default async function Teams({ params }) {
  const { lang } = await params;
  const dict = getDict(lang);
  const t = dict.teams;
  const L = dict.live;
  const max = colleges[0]?.players || 1;
  return (
    <>
      <h1>{t.title}</h1>
      <p className="muted">{t.intro}</p>
      {byDivision().map(c => (
        <section key={c.conf}>
          <h2>{c.conf}</h2>
          <div className="grid">
            {c.divisions.map(d => (
              <div key={d.div} className="division">
                <h3>{c.conf} {t.divisions[d.div]}</h3>
                {d.teams.map(team => (
                  <Link key={team.id} href={`/${lang}/equipes/${team.slug}/`} className="team-row">
                    <span className="team-dot" style={{ background: team.colors[0], borderColor: team.colors[1] }}>{team.id}</span>
                    <span>
                      <strong>{team.name}</strong>
                      <br /><small className="muted">{team.city}</small>
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
      <h2>{t.mapTitle}</h2>
      <div className="map-wrap">
        <TeamMap teams={teams} lang={lang} label={t.mapTitle} />
      </div>
      <h2>{L.collegesTitle}</h2>
      <p className="muted">{L.collegesNote}</p>
      <div className="bars">
        {colleges.map(c => (
          <div key={c.college} className="bar">
            <span>{c.college}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${(c.players / max) * 100}%`, display: 'block' }} />
              <span className="bar-value">{c.players}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
