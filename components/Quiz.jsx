'use client';
import { useState } from 'react';

export default function Quiz({ questions, labels, onRestart, extra }) {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = questions[idx];
  const last = idx + 1 >= questions.length;

  const pick = i => {
    if (answer !== null) return;
    setAnswer(i);
    if (i === q.a) setScore(s => s + 1);
  };
  const next = () => {
    if (last) { setDone(true); return; }
    setIdx(i => i + 1);
    setAnswer(null);
  };
  const restart = () => { setIdx(0); setAnswer(null); setScore(0); setDone(false); onRestart?.(); };

  if (done) {
    const ratio = score / questions.length;
    const verdict = labels.verdicts[ratio === 1 ? 3 : ratio >= 0.8 ? 2 : ratio >= 0.5 ? 1 : 0];
    return (
      <div className="quiz card" aria-live="polite">
        <h2 style={{ marginTop: 0 }}>{labels.done}</h2>
        <p className="display" style={{ fontSize: '3rem', color: 'var(--gold)', margin: '0.5rem 0' }}>{score} / {questions.length}</p>
        <p>{verdict}</p>
        <div className="btn-row">
          <button className="btn primary" onClick={restart}>{labels.restart}</button>
          {extra && <button className="btn" onClick={extra.onClick}>{extra.label}</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <p className="muted">{labels.question} {idx + 1} / {questions.length} · {labels.score} : {score}</p>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(idx / questions.length) * 100}%` }} /></div>
      <div className="card"><p style={{ fontSize: '1.1rem', margin: 0 }}>{q.q}</p></div>
      <div className="options">
        {q.o.map((opt, i) => {
          let cls = 'option';
          if (answer !== null && i === q.a) cls += ' good';
          else if (answer === i) cls += ' bad';
          return (
            <button key={opt} className={cls} onClick={() => pick(i)} disabled={answer !== null} aria-pressed={answer === i}>
              {opt}
            </button>
          );
        })}
      </div>
      {answer !== null && (
        <div className="card feedback" aria-live="polite">
          <p><strong>{answer === q.a ? labels.correct : labels.wrong}</strong></p>
          <p className="muted" style={{ margin: 0 }}>{q.e}</p>
        </div>
      )}
      {answer !== null && (
        <div className="btn-row"><button className="btn primary" onClick={next}>{last ? labels.finish : labels.next} →</button></div>
      )}
    </div>
  );
}
