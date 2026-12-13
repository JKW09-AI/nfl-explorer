'use client';
import { useEffect, useState } from 'react';

// Progression du parcours, gardée dans le navigateur (aucun compte, aucun serveur).
const KEY = 'premier-down-lessons';

export function readProgress() {
  try { return JSON.parse(window.localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function saveLesson(slug, score) {
  try {
    const p = readProgress();
    p[slug] = Math.max(score, p[slug] ?? 0);
    window.localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new Event('lessons-progress'));
  } catch { /* stockage indisponible : on continue sans */ }
}

export function useProgress() {
  const [p, setP] = useState(null);
  useEffect(() => {
    const load = () => setP(readProgress());
    load();
    window.addEventListener('lessons-progress', load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener('lessons-progress', load); window.removeEventListener('storage', load); };
  }, []);
  return p;
}
