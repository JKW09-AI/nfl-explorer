'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Search({ items, labels }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, []);

  const groups = useMemo(() => {
    const nq = norm(q.trim());
    if (nq.length < 2) return null;
    const hit = items.filter(i => norm(i.label).includes(nq) || norm(i.sub).includes(nq));
    const seen = new Set();
    const uniq = hit.filter(i => { const k = i.type + i.label; if (seen.has(k)) return false; seen.add(k); return true; });
    return ['lesson', 'team', 'player', 'term'].map(type => ({ type, list: uniq.filter(i => i.type === type).slice(0, 5) })).filter(g => g.list.length);
  }, [q, items]);

  const names = { lesson: labels.lessons, team: labels.teams, player: labels.players, term: labels.terms };

  return (
    <div className="search" ref={ref}>
      <label className="sr-only" htmlFor="site-search">{labels.label}</label>
      <input
        id="site-search"
        type="search"
        placeholder={labels.placeholder}
        value={q}
        autoComplete="off"
        onChange={e => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
      />
      {open && groups && (
        <ul className="search-results">
          {groups.length === 0 && <li className="group">{labels.none}</li>}
          {groups.map(g => (
            <li key={g.type}>
              <div className="group">{names[g.type]}</div>
              {g.list.map(i => (
                <Link key={i.href + i.label} href={i.href} onClick={() => { setOpen(false); setQ(''); }}>
                  {i.label}
                  <small>{i.sub}</small>
                </Link>
              ))}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
