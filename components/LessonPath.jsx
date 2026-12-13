'use client';
import Link from 'next/link';
import { useProgress } from '@/lib/progress';

// Liste des leçons avec l'état « terminée » lu dans le navigateur.
export default function LessonPath({ lang, lessons, labels }) {
  const p = useProgress();
  const done = p ? lessons.filter(l => l.slug in p).length : 0;
  const nextLesson = lessons.find(l => !p || !(l.slug in p)) || lessons[0];
  return (
    <>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(done / lessons.length) * 100}%` }} /></div>
      <p className="muted" aria-live="polite">{labels.progress.replace('{d}', done).replace('{n}', lessons.length)}</p>
      <div className="btn-row">
        <Link className="btn primary" href={`/${lang}/apprendre/decouvrir/${nextLesson.slug}/`}>
          {done === 0 ? labels.start : labels.resume} →
        </Link>
      </div>
      <ol className="lesson-list">
        {lessons.map((l, i) => (
          <li key={l.slug}>
            <Link href={`/${lang}/apprendre/decouvrir/${l.slug}/`} className="card card-link lesson-item">
              <span className={`lesson-num${p && l.slug in p ? ' done' : ''}`} aria-hidden="true">{p && l.slug in p ? '✓' : i + 1}</span>
              <span>
                <strong>{l.title}</strong>
                <small className="muted">{labels.minutes}{p && l.slug in p ? ` · ${labels.done}` : ''}</small>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
