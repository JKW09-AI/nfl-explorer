'use client';
import { useEffect, useRef, useState } from 'react';
import { FORMATIONS, FILLERS, ORDER, unitOf } from '@/lib/positions';

const COLORS = { offense: '#cfd6e6', defense: '#f59a9a', special: '#7fe0c0' };
const viewOf = key => Object.keys(ORDER).find(v => ORDER[v].includes(key));

function Pitch({ children, label }) {
  return (
    <svg viewBox="0 70 340 290" role="group" aria-label={label} className="pos-field">
      <rect y="70" width="340" height="290" rx="8" fill="#1e541e" />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1="0" x2="340" y1={84 + i * 30} y2={84 + i * 30} stroke="#fff" strokeOpacity="0.18" />
      ))}
      <line x1="0" x2="340" y1="234" y2="234" stroke="#3B82F6" strokeWidth="3" />
      {children}
    </svg>
  );
}

// Terrain cliquable : toucher un joueur ouvre la fiche de son poste.
export default function PositionsExplorer({ positions, labels }) {
  const [view, setView] = useState('offense');
  const [sel, setSel] = useState('qb');

  useEffect(() => {
    const fromHash = () => {
      const k = window.location.hash.replace('#', '');
      if (positions[k]) { setView(viewOf(k)); setSel(k); }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [positions]);

  const cardRef = useRef(null);
  const pick = (k, fromField) => {
    setSel(k);
    if (fromField) requestAnimationFrame(() => cardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  };
  const changeView = v => { setView(v); setSel(ORDER[v][0]); };
  const p = positions[sel];
  const other = view === 'offense' ? 'defense' : view === 'defense' ? 'offense' : null;
  const unit = view === 'special' ? unitOf(sel) : view;
  const dots = FORMATIONS[unit];
  const onField = new Set(view === 'special' ? [...FORMATIONS.special, ...FORMATIONS.fg].map(d => d.key) : dots.map(d => d.key));
  const caption = view === 'special' ? labels.captions[unit] : labels.captions[view];

  return (
    <div className="pos-explorer">
      <div className="btn-row" role="tablist">
        {['offense', 'defense', 'special'].map(v => (
          <button key={v} role="tab" aria-selected={view === v} className="chip" aria-pressed={view === v} onClick={() => changeView(v)}>{labels.views[v]}</button>
        ))}
      </div>
      <div className="pos-layout">
        <figure className="figure">
          <Pitch label={caption}>
            <text x="8" y="230" fill="#93C5FD" fontSize="10">{labels.los}</text>
            <text x="332" y="88" fill="#fff" fillOpacity="0.6" fontSize="10" textAnchor="end">↑ {labels.direction}</text>
            {other && FORMATIONS[other].map((d, i) => (
              <circle key={`o${i}`} cx={d.x} cy={d.y} r="7" fill={COLORS[other]} opacity="0.22" />
            ))}
            {FILLERS[unit]?.map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r="9" fill="#9aa8c2" opacity="0.5" />)}
            {dots.map((d, i) => {
              const on = d.key === sel;
              return (
                <g key={i} role="button" tabIndex={0} aria-label={positions[d.key].name} aria-pressed={on} className="pos-dot"
                  onClick={() => pick(d.key, true)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(d.key, true); } }}>
                  <circle cx={d.x} cy={d.y} r="22" fill="transparent" />
                  {on && <circle cx={d.x} cy={d.y} r="17" fill="none" stroke="#D4AF37" strokeWidth="3" />}
                  <circle cx={d.x} cy={d.y} r="13" fill={on ? '#D4AF37' : COLORS[view]} />
                  <text x={d.x} y={d.y + 3.5} textAnchor="middle" fontSize={d.l.length > 2 ? 8 : 10} fontWeight="700" fill="#06091A">{d.l}</text>
                </g>
              );
            })}
          </Pitch>
          <figcaption className="muted small">{caption} · {labels.tap}</figcaption>
        </figure>

        <div>
          <div className="btn-row pos-chips">
            {ORDER[view].map(k => (
              <button key={k} className="chip" aria-pressed={sel === k} onClick={() => pick(k)}>
                {positions[k].abbr}{!onField.has(k) ? ' *' : ''}
              </button>
            ))}
          </div>
          {ORDER[view].some(k => !onField.has(k)) && <p className="muted small">* {labels.notOnField}</p>}
          <article ref={cardRef} className="card pos-card" aria-live="polite">
            <p className="muted small" style={{ margin: 0 }}>{p.group}</p>
            <h2 style={{ margin: '0.2rem 0 0.5rem' }}>{p.name} <span className="muted">({p.abbr})</span></h2>
            <p>{p.role}</p>
            <dl className="facts">
              <div className="fact"><dt>{labels.profile}</dt><dd>{p.profile}</dd></div>
              <div className="fact"><dt>{labels.skills}</dt><dd>{p.skills}</dd></div>
              {p.legend && <div className="fact"><dt>{labels.legend}</dt><dd>{p.legend}</dd></div>}
            </dl>
          </article>
        </div>
      </div>
    </div>
  );
}
