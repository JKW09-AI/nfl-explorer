// Repère dans un texte la première occurrence de chaque terme du lexique.
import { glossary } from '@/lib/data';

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const entries = glossary
  .filter(g => !/\(/.test(g.term) && g.term.length >= 3)
  .map(g => ({ id: g.id, term: g.term }))
  .sort((a, b) => b.term.length - a.term.length);
const pattern = new RegExp(
  `(?<![\\p{L}\\p{N}-])(${entries.map(e => esc(e.term).replace(/ /g, '[ -]')).join('|')})s?(?![\\p{L}\\p{N}-])`,
  'giu'
);
const byLower = new Map(entries.map(e => [e.term.toLowerCase().replace(/-/g, ' '), e.id]));

// Renvoie une liste de morceaux : chaînes ou { id, text }.
export function splitTerms(text, used = new Set()) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const id = byLower.get(m[1].toLowerCase().replace(/-/g, ' '));
    if (!id || used.has(id)) continue;
    used.add(id);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ id, text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export const termById = id => glossary.find(g => g.id === id);
