'use client';
import { useState } from 'react';
import Quiz from '@/components/Quiz';

const sample = (arr, n) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};

// Choix du niveau, puis 10 questions tirées au hasard (le tirage se fait au clic, jamais au rendu).
export default function QuizByLevel({ pools, levels, labels }) {
  const [level, setLevel] = useState(null);
  const [round, setRound] = useState({ n: 0, qs: [] });

  const draw = lv => {
    const p = pools[lv];
    const nGen = Math.min(p.gen.length, 4);
    const qs = sample([...sample(p.hand, 10 - nGen), ...sample(p.gen, nGen)], 10);
    setRound(r => ({ n: r.n + 1, qs }));
  };

  if (!level) {
    return (
      <div className="grid">
        {levels.map(l => (
          <button key={l.key} className="card card-link level-pick" onClick={() => { setLevel(l.key); draw(l.key); }}>
            <h3>{l.label}</h3>
            <p className="muted">{l.text}</p>
            <span className="cta">{labels.start} →</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <>
      <p className="muted">{labels.levelLabel} : <strong>{levels.find(l => l.key === level).label}</strong></p>
      <Quiz key={round.n} questions={round.qs} labels={labels} onRestart={() => draw(level)}
        extra={{ label: labels.changeLevel, onClick: () => setLevel(null) }} />
    </>
  );
}
