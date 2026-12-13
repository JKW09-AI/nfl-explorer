'use client';
import { useEffect, useState } from 'react';

// Compte à rebours en jours calendaires, calculé dans le navigateur (jamais au build).
export default function Countdown({ day, labels }) {
  const [days, setDays] = useState(null);
  useEffect(() => {
    const now = new Date();
    const [y, m, d] = day.split('-').map(Number);
    const n = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400e3);
    setDays(n >= 0 ? n : null);
  }, [day]);
  if (days === null) return null;
  return <p className="countdown">{labels[Math.min(days, 2)].replace('{d}', days)}</p>;
}
