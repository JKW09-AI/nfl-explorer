import teams from '@/data/teams.json';
import superBowls from '@/data/super-bowls.json';
import glossary from '@/data/glossary.json';
import quiz from '@/data/quiz.json';
import passers from '@/data/passers.json';

export { teams, superBowls, glossary, quiz, passers };

export const getTeam = slug => teams.find(t => t.slug === slug);

// Noms historiques des franchises qui ont déménagé, pour relier les Super Bowls aux équipes actuelles
const ALIASES = {
  'St. Louis Rams': 'LAR',
  'Oakland Raiders': 'LV',
  'San Diego Chargers': 'LAC',
};

export function teamIdFromName(name) {
  if (ALIASES[name]) return ALIASES[name];
  const t = teams.find(x => x.name === name);
  return t ? t.id : null;
}

export function superBowlsOf(teamId) {
  return superBowls
    .filter(s => teamIdFromName(s.winner) === teamId || teamIdFromName(s.loser) === teamId)
    .map(s => ({ ...s, won: teamIdFromName(s.winner) === teamId }))
    .sort((a, b) => b.year - a.year);
}

export function byDivision() {
  const order = ['East', 'North', 'South', 'West'];
  return ['AFC', 'NFC'].map(conf => ({
    conf,
    divisions: order.map(div => ({
      div,
      teams: teams.filter(t => t.conf === conf && t.div === div).sort((a, b) => a.name.localeCompare(b.name)),
    })),
  }));
}

// Index léger pour la recherche côté navigateur
export function searchIndex(lang) {
  const items = [];
  for (const t of teams) {
    items.push({ type: 'team', label: t.name, sub: t.city, href: `/${lang}/equipes/${t.slug}/`, color: t.colors[0] });
    for (const p of t.keyPlayers) {
      items.push({ type: 'player', label: p.n, sub: `${p.pos} · ${t.name}`, href: `/${lang}/equipes/${t.slug}/` });
    }
  }
  for (const g of glossary) {
    items.push({ type: 'term', label: g.abbr ? `${g.term} (${g.abbr})` : g.term, sub: g.def[lang].slice(0, 60) + '…', href: `/${lang}/apprendre/lexique/#${g.id}` });
  }
  return items;
}
