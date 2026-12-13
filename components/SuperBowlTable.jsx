'use client';
import { useMemo, useState } from 'react';

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function SuperBowlTable({ rows, labels }) {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const nq = norm(q.trim());
    return rows.filter(r => !nq || [r.winner, r.loser, r.mvp || ''].some(v => norm(v).includes(nq)));
  }, [q, rows]);
  return (
    <>
      <label className="sr-only" htmlFor="sb-filter">{labels.filter}</label>
      <input id="sb-filter" className="input" type="search" placeholder={labels.filter} value={q} onChange={e => setQ(e.target.value)} />
      <p className="muted">{list.length} {labels.editions}</p>
      <div className="table-wrap">
        <table className="sb-table">
          <thead>
            <tr>{['number', 'year', 'winner', 'score', 'loser', 'mvp', 'venue'].map(k => <th key={k} scope="col">{labels.cols[k]}</th>)}</tr>
          </thead>
          <tbody>
            {list.map(r => (
              <tr key={r.number}>
                <td className="year">{r.number}</td>
                <td className="nowrap">{r.year}</td>
                <td className="win">{r.winner}</td>
                <td className="nowrap">{r.score}</td>
                <td>{r.loser}</td>
                <td>{r.mvp || '—'}</td>
                <td className="muted">{r.venue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
