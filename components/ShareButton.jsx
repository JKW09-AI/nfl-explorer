'use client';
import { useState } from 'react';

// Partage natif sur mobile, sinon copie du lien.
export default function ShareButton({ url, title, text, labels }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title, text, url }); return; }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* partage annulé */ }
  };
  return (
    <button className="btn primary" onClick={share} aria-live="polite">
      {copied ? labels.copied : labels.share}
    </button>
  );
}
