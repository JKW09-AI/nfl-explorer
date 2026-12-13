import { splitTerms, termById } from '@/lib/terms';
import Term from '@/components/Term';

// Texte dont les termes du lexique deviennent cliquables (première occurrence seulement).
export default function TermText({ text, lang, used, moreLabel }) {
  return splitTerms(text, used).map((part, i) => {
    if (typeof part === 'string') return part;
    const g = termById(part.id);
    return (
      <Term key={i} id={part.id} name={g.abbr ? `${g.term} (${g.abbr})` : g.term} def={g.def[lang]}
        href={`/${lang}/apprendre/lexique/#${part.id}`} moreLabel={moreLabel}>
        {part.text}
      </Term>
    );
  });
}
