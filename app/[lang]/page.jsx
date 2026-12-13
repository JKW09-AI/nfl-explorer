import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { standings, teamById } from '@/lib/data';

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;
  const best = standings.teams[0];
  const bestTeam = teamById(best.id);
  const explore = [
    { key: 'learn', href: 'apprendre/' },
    { key: 'teams', href: 'equipes/' },
    { key: 'season', href: 'saison/' },
    { key: 'play', href: 'jouer/' },
  ];
  return (
    <>
      <section className="hero">
        <h1>{t.siteName}</h1>
        <p className="muted">{t.tagline}</p>
        <div className="badges">{h.badges.map(b => <span key={b} className="badge">{b}</span>)}</div>
      </section>

      <Link href={`/${lang}/super-bowl/`} className="card card-link kit-banner">
        <span aria-hidden="true" style={{ fontSize: '1.6rem' }}>🏆</span>
        <span><strong>{t.kit.banner}</strong><span className="cta" style={{ display: 'block' }}>→</span></span>
      </Link>

      <h2>{h.startTitle}</h2>
      <div className="grid">
        {h.paths.map(p => (
          <Link key={p.title} href={`/${lang}/${p.href}`} className="card card-link accent">
            <h3>{p.title}</h3>
            <p className="muted">{p.text}</p>
            <span className="cta">→</span>
          </Link>
        ))}
      </div>

      <h2>{h.newsTitle}</h2>
      <div className="grid">
        <Link href={`/${lang}/saison/#standings`} className="card card-link">
          <h3>{t.live.bestRecord} {standings.season}</h3>
          <p className="muted">{bestTeam.name} : {best.w}-{best.l}{best.t ? `-${best.t}` : ''}</p>
        </Link>
        {h.news.map(n => (
          <div key={n.title} className="card">
            <h3>{n.title}</h3>
            <p className="muted">{n.text}</p>
          </div>
        ))}
      </div>

      <h2>{h.exploreTitle}</h2>
      <div className="grid">
        {explore.map(e => (
          <Link key={e.key} href={`/${lang}/${e.href}`} className="card card-link">
            <h3>{t.nav[e.key]}</h3>
            <p className="muted">{h.explore[e.key]}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
