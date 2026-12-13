'use client';
import { useEffect, useState } from 'react';

const HASH = { beginner: 'debutant', intermediate: 'intermediaire', expert: 'expert' };

export default function LevelTabs({ levels }) {
  const [active, setActive] = useState(levels[0].key);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace('#', '');
      const found = Object.entries(HASH).find(([, v]) => v === h);
      if (found) setActive(found[0]);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const choose = key => {
    setActive(key);
    history.replaceState(null, '', `#${HASH[key]}`);
  };

  const current = levels.find(l => l.key === active);
  return (
    <>
      <div className="btn-row" role="group">
        {levels.map(l => (
          <button key={l.key} className="btn" aria-pressed={l.key === active} onClick={() => choose(l.key)}>{l.label}</button>
        ))}
      </div>
      <div className="figure">{current.field}</div>
      <div className="grid">
        {current.cards.map(c => (
          <article key={c.title} className="card accent">
            <h3>{c.title}</h3>
            <p className="pre-line">{c.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}
