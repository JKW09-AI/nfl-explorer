'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Un terme cliquable : sa définition s'ouvre dans une carte en bas de l'écran.
export default function Term({ id, name, def, href, moreLabel, children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const other = e => { if (e.detail !== id) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('term-open', other);
    document.addEventListener('keydown', esc);
    return () => { window.removeEventListener('term-open', other); document.removeEventListener('keydown', esc); };
  }, [id]);

  const toggle = () => {
    if (!open) window.dispatchEvent(new CustomEvent('term-open', { detail: id }));
    setOpen(o => !o);
  };

  return (
    <>
      <button type="button" className="tlink" onClick={toggle} aria-expanded={open}>{children}</button>
      {open && (
        <span className="term-sheet" role="dialog" aria-label={name}>
          <span className="term-sheet-head">
            <strong>{name}</strong>
            <button type="button" className="term-close" onClick={() => setOpen(false)} aria-label="×">×</button>
          </span>
          <span className="term-def">{def}</span>
          <Link href={href} className="term-more">{moreLabel} →</Link>
        </span>
      )}
    </>
  );
}
