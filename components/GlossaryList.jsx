'use client';
import { useEffect, useMemo, useState } from 'react';

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function GlossaryList({ terms, lang, labels }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [openId, setOpenId] = useState(null);
  const other = lang === 'fr' ? 'en' : 'fr';

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.replace('#', ''));
      if (!id) return;
      setQ(''); setCat('all'); setOpenId(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return terms.filter(t => (cat === 'all' || t.cat === cat) &&
      (!nq || norm(t.term).includes(nq) || norm(t.abbr || '').includes(nq) || norm(t.def[lang]).includes(nq)));
  }, [terms, q, cat, lang]);

  return (
    <>
      <label className="sr-only" htmlFor="glossary-search">{labels.search}</label>
      <input id="glossary-search" className="input" type="search" placeholder={labels.search} value={q} onChange={e => setQ(e.target.value)} />
      <div className="btn-row" role="group">
        {Object.entries(labels.cats).map(([k, v]) => (
          <button key={k} className="chip" aria-pressed={cat === k} onClick={() => setCat(k)}>{v}</button>
        ))}
      </div>
      <p className="muted">{list.length} / {terms.length}</p>
      {list.map(t => (
        <details key={t.id} id={t.id} className="term" open={openId === t.id} onToggle={e => { if (e.currentTarget.open) setOpenId(t.id); }}>
          <summary>
            <strong>{t.term}</strong>
            {t.abbr && <span className="abbr">{t.abbr}</span>}
            <span className="tag">{labels.cats[t.cat]}</span>
          </summary>
          <div className="body">
            <p>{t.def[lang]}</p>
            <p className="other" lang={other}>{labels.otherLang} : {t.def[other]}</p>
          </div>
        </details>
      ))}
    </>
  );
}
