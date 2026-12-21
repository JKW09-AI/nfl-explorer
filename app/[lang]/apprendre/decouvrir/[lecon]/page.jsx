import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDict } from '@/lib/i18n';
import { LESSONS, lessonSlugs, getLesson } from '@/lib/lessons';
import TermText from '@/components/TermText';
import LessonFigure from '@/components/LessonFigure';
import LessonCheck from '@/components/LessonCheck';

export const dynamicParams = false;

export function generateStaticParams() {
  return lessonSlugs.map(lecon => ({ lecon }));
}

export async function generateMetadata({ params }) {
  const { lang, lecon } = await params;
  const l = getLesson(lang, lecon);
  return l ? { title: l.title, description: l.intro } : {};
}

export default async function Lesson({ params }) {
  const { lang, lecon } = await params;
  const l = getLesson(lang, lecon);
  if (!l) notFound();
  const d = getDict(lang).discover;
  const i = lessonSlugs.indexOf(lecon);
  const prev = LESSONS[lang][i - 1];
  const next = LESSONS[lang][i + 1];
  const used = new Set();
  const base = `/${lang}/apprendre/decouvrir/`;
  return (
    <article className="lesson">
      <p className="muted small"><Link href={base}>{d.title}</Link> · {d.lesson} {i + 1} / {lessonSlugs.length} · {d.minutes}</p>
      <h1>{l.title}</h1>
      <p className="lead">{l.intro}</p>
      <p className="muted small">{d.tapHint}</p>
      {l.figure && <LessonFigure kind={l.figure} lang={lang} />}
      {l.sections.map(s => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          <p><TermText text={s.p} lang={lang} used={used} moreLabel={d.termMore} /></p>
        </section>
      ))}
      {l.slug === 'postes' && (
        <Link href={`/${lang}/apprendre/postes/`} className="card card-link accent" style={{ margin: '1.5rem 0' }}>
          <strong>{getDict(lang).positions.title} →</strong>
          <span className="muted" style={{ display: 'block' }}>{getDict(lang).positions.cardText}</span>
        </Link>
      )}
      <LessonCheck slug={l.slug} questions={l.quiz} labels={{ checkTitle: d.checkTitle, checkDone: d.checkDone, retry: d.retry }} />
      {!next && (
        <div className="card accent">
          <h3 style={{ marginTop: 0 }}>{d.finishTitle}</h3>
          <p className="muted">{d.finishText}</p>
          <div className="btn-row">
            <Link className="btn" href={`/${lang}/apprendre/#intermediaire`}>{getDict(lang).learn.levels.intermediate} →</Link>
            <Link className="btn primary" href={`/${lang}/jouer/`}>{getDict(lang).learn.quizCta} →</Link>
          </div>
        </div>
      )}
      <nav className="lesson-nav" aria-label={d.title}>
        {prev ? <Link className="btn" href={`${base}${prev.slug}/`}>← {d.prev}</Link> : <Link className="btn" href={base}>← {d.back}</Link>}
        {next && <Link className="btn primary" href={`${base}${next.slug}/`}>{d.next} →</Link>}
      </nav>
    </article>
  );
}
