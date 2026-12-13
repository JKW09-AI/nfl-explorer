'use client';
import { useState } from 'react';
import { saveLesson } from '@/lib/progress';

// Les 3 questions de fin de leçon, affichées d'un coup.
export default function LessonCheck({ slug, questions, labels }) {
  const [answers, setAnswers] = useState({});
  const answered = Object.keys(answers).length;
  const score = questions.filter((q, i) => answers[i] === q.a).length;

  const pick = (qi, oi) => {
    if (qi in answers) return;
    const next = { ...answers, [qi]: oi };
    setAnswers(next);
    if (Object.keys(next).length === questions.length) {
      saveLesson(slug, questions.filter((q, i) => next[i] === q.a).length);
    }
  };

  return (
    <section className="lesson-check" aria-labelledby="check-title">
      <h2 id="check-title">{labels.checkTitle}</h2>
      {questions.map((q, qi) => (
        <div key={q.q} className="card">
          <p style={{ marginTop: 0 }}><strong>{qi + 1}.</strong> {q.q}</p>
          <div className="options">
            {q.o.map((o, oi) => {
              let cls = 'option';
              if (qi in answers && oi === q.a) cls += ' good';
              else if (answers[qi] === oi) cls += ' bad';
              return <button key={o} className={cls} disabled={qi in answers} onClick={() => pick(qi, oi)}>{o}</button>;
            })}
          </div>
          {qi in answers && <p className="muted" aria-live="polite" style={{ marginBottom: 0 }}>{answers[qi] === q.a ? '✓ ' : '✗ '}{q.e}</p>}
        </div>
      ))}
      {answered === questions.length && (
        <div className="card feedback" aria-live="polite">
          <p className="display" style={{ fontSize: '1.6rem', color: 'var(--gold)', margin: 0 }}>{labels.checkDone.replace('{s}', score).replace('{n}', questions.length)}</p>
          <button className="btn" onClick={() => setAnswers({})}>{labels.retry}</button>
        </div>
      )}
    </section>
  );
}
