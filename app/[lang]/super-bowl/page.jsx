import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { SITE_URL } from '@/config/site';
import { superBowls, nextGames, teamById, glossary } from '@/lib/data';
import { getLesson } from '@/lib/lessons';
import Term from '@/components/Term';
import Quiz from '@/components/Quiz';
import Countdown from '@/components/Countdown';
import ShareButton from '@/components/ShareButton';

const WORDS = ['touchdown', 'field-goal', 'extra-point', 'two-point-conversion', 'down', 'first-down', 'end-zone', 'snap',
  'line-of-scrimmage', 'quarterback', 'running-back', 'wide-receiver', 'sack', 'interception', 'fumble', 'turnover',
  'punt', 'holding', 'timeout', 'two-minute-warning'];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const k = getDict(lang).kit;
  const url = `${SITE_URL}/${lang}/super-bowl/`;
  return {
    title: k.title,
    description: k.lead,
    alternates: { canonical: url, languages: { fr: '/fr/super-bowl/', en: '/en/super-bowl/' } },
    openGraph: {
      title: k.title, description: k.lead, url, siteName: getDict(lang).siteName, type: 'website',
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      images: [{ url: '/og-super-bowl.png', width: 1200, height: 630, alt: k.title }],
    },
    twitter: { card: 'summary_large_image', title: k.title, description: k.lead, images: ['/og-super-bowl.png'] },
  };
}

function quickQuiz(lang) {
  const pick = [['saison-super-bowl', 2], ['marquer', 0], ['quatre-downs', 0], ['ecran-tv', 0], ['penalites', 1]];
  return pick.map(([slug, i]) => getLesson(lang, slug).quiz[i]);
}

export default async function SuperBowlKit({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const k = t.kit;
  const sbGame = nextGames.games.find(g => g.type === 'SB');
  const champ = superBowls[superBowls.length - 1];
  const played = champ.year === 2027 ? champ : null;
  const holder = played ? superBowls[superBowls.length - 2] : champ;
  const words = WORDS.map(id => glossary.find(g => g.id === id)).filter(Boolean);
  const countdownLabels = [k.countdown(0), k.countdown(1), k.countdown(2).replace('2', '{d}')];
  return (
    <>
      <section className="hero kit-hero">
        <p className="badge">Super Bowl LXI</p>
        <h1>{k.title}</h1>
        <p className="lead">{k.lead}</p>
        <Countdown day="2027-02-14" labels={countdownLabels} />
        <ShareButton url={`${SITE_URL}/${lang}/super-bowl/`} title={k.title} text={k.shareText} labels={{ share: k.share, copied: k.copied }} />
      </section>

      <div className="grid">
        <div className="card"><h3>{k.when}</h3><p className="muted">{k.whenText}</p></div>
        <div className="card"><h3>{k.where}</h3><p className="muted">{k.whereText}</p></div>
        <div className="card">
          <h3>{k.matchup}</h3>
          {played ? (
            <p>{played.winner} {played.score} {played.loser}</p>
          ) : sbGame ? (
            <p className="display kit-matchup">{teamById(sbGame.away)?.name} <span className="muted">vs</span> {teamById(sbGame.home)?.name}</p>
          ) : (
            <p className="muted">{k.matchupTbd}</p>
          )}
          <p className="muted small">{k.champion} : {holder.winner} ({holder.number}, {holder.score})</p>
        </div>
        <div className="card">
          <h3>{k.watch}</h3>
          <p className="muted">{k.watchText}</p>
          {k.usTv && <p className="muted small">{k.usTv}</p>}
        </div>
      </div>

      <h2>{k.nightTitle}</h2>
      <ol className="timeline kit-night">
        {k.night.map(([when, what]) => (
          <li key={when}><strong>{when}</strong> <span className="muted">{what}</span></li>
        ))}
      </ol>
      <p className="muted small">{k.nightNote}</p>

      <h2>{k.wordsTitle}</h2>
      <p className="muted">{k.wordsIntro}</p>
      <p className="kit-words">
        {words.map(g => (
          <Term key={g.id} id={g.id} name={g.abbr ? `${g.term} (${g.abbr})` : g.term} def={g.def[lang]}
            href={`/${lang}/apprendre/lexique/#${g.id}`} moreLabel={t.discover.termMore}>{g.term}</Term>
        ))}
      </p>

      <h2>{k.quizTitle}</h2>
      <Quiz questions={quickQuiz(lang)} labels={Object.fromEntries(Object.entries(t.play).filter(([, v]) => typeof v === 'string' || Array.isArray(v)))} />

      <div className="card accent" style={{ marginTop: '1.5rem' }}>
        <h3 style={{ marginTop: 0 }}>{k.learnTitle}</h3>
        <p className="muted">{k.learnText}</p>
        <Link className="btn primary" href={`/${lang}/apprendre/decouvrir/`}>{t.discover.start} →</Link>
      </div>
    </>
  );
}
