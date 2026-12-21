import teams from '@/data/teams.json';
import { LESSONS } from '@/lib/lessons';
import { getPositions } from '@/lib/positions';
import { STRATEGIES } from '@/lib/strategies';
import superBowls from '@/data/super-bowls.json';
import glossary from '@/data/glossary.json';
import quiz from '@/data/quiz.json';
import passers from '@/data/passers.json';
import seasons from '@/data/seasons.json';
import standings from '@/data/standings.json';
import nextGames from '@/data/next-games.json';
import rosters from '@/data/rosters.json';
import colleges from '@/data/colleges.json';
import leaders from '@/data/leaders.json';
import meta from '@/data/meta.json';

export { teams, superBowls, glossary, quiz, passers, seasons, standings, nextGames, rosters, colleges, leaders, meta };

export const teamById = id => teams.find(t => t.id === id);

// Classement de chaque division, dans l'ordre du fichier standings (déjà trié)
export function divisionStandings() {
  const order = ['East', 'North', 'South', 'West'];
  return ['AFC', 'NFC'].map(conf => ({
    conf,
    divisions: order.map(div => ({ div, rows: standings.teams.filter(r => r.conf === conf && r.div === div) })),
  }));
}

export function currentRecord(id) {
  const rows = standings.teams.filter(r => {
    const t = teamById(id);
    return r.conf === t.conf && r.div === t.div;
  });
  const i = rows.findIndex(r => r.id === id);
  return { ...rows[i], divRank: i + 1 };
}

export function winsSince1999() {
  return teams.map(t => {
    const list = seasons[t.id] || [];
    return { team: t, w: list.reduce((n, s) => n + s.w, 0), l: list.reduce((n, s) => n + s.l, 0) };
  });
}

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
  for (const l of LESSONS[lang]) {
    items.push({ type: 'lesson', label: l.title, sub: l.intro, href: `/${lang}/apprendre/decouvrir/${l.slug}/` });
  }
  for (const [k, p] of Object.entries(getPositions(lang))) {
    items.push({ type: 'lesson', label: `${p.name} (${p.abbr})`, sub: p.group, href: `/${lang}/apprendre/postes/#${k}` });
  }
  for (const st of STRATEGIES[lang].items) {
    items.push({ type: 'lesson', label: st.title, sub: st.sub, href: `/${lang}/apprendre/strategies/#${st.id}` });
  }
  items.push({ type: 'lesson', label: 'Super Bowl LXI', sub: lang === 'fr' ? 'Le kit pour suivre la finale' : 'The kit to follow the big game', href: `/${lang}/super-bowl/` });
  for (const g of glossary) {
    items.push({ type: 'term', label: g.abbr ? `${g.term} (${g.abbr})` : g.term, sub: g.def[lang].slice(0, 60) + '…', href: `/${lang}/apprendre/lexique/#${g.id}` });
  }
  return items;
}
