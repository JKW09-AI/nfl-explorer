// Mise à jour automatique des données à partir de nflverse (https://github.com/nflverse/nflverse-data).
// Lancé chaque nuit par GitHub Actions (.github/workflows/update-data.yml), ou à la main : node scripts/update-data.mjs
// N'écrit un fichier que si son contenu change ; data/meta.json n'est mis à jour que si quelque chose a changé.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const DATA = new URL('../data/', import.meta.url);
const BASE = 'https://github.com/nflverse/nflverse-data/releases/download';

// Codes nflverse -> codes du site (y compris les anciens noms de franchises)
const TEAM_CODE = { LA: 'LAR', STL: 'LAR', WAS: 'WSH', OAK: 'LV', SD: 'LAC' };
const code = c => TEAM_CODE[c] || c;

const ROUND = { WC: 1, DIV: 2, CON: 3, SB: 4 };

// ---------- utilitaires ----------
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter(r => r.length === head.length).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

async function getCSV(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`Téléchargement impossible (${res.status}) : ${url}`);
  return parseCSV(await res.text());
}

const readJSON = f => JSON.parse(readFileSync(new URL(f, DATA), 'utf8'));
const changed = [];
function writeJSON(f, data) {
  const next = JSON.stringify(data, null, 2) + '\n';
  const path = new URL(f, DATA);
  if (existsSync(path) && readFileSync(path, 'utf8') === next) return;
  writeFileSync(path, next);
  changed.push(f);
}

const num = v => (v === '' || v == null ? 0 : Number(v));

function roman(n) {
  if (n === 50) return '50';
  const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let s = '';
  for (const [v, r] of map) while (n >= v) { s += r; n -= v; }
  return s;
}

// Heure de New York (heure des matchs dans nflverse) -> date UTC ISO
function etToUtc(day, time) {
  if (!day) return null;
  const [h, m] = (time || '13:00').split(':').map(Number);
  const guess = new Date(`${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00Z`);
  for (const offset of [4, 5]) {
    const utc = new Date(guess.getTime() + offset * 3600e3);
    const ny = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(utc);
    if (ny === `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`) return utc.toISOString();
  }
  return new Date(guess.getTime() + 5 * 3600e3).toISOString();
}

// ---------- programme ----------
const teams = readJSON('teams.json');
const ids = new Set(teams.map(t => t.id));
const nameOf = id => teams.find(t => t.id === id)?.name || id;

const games = await getCSV(`${BASE}/schedules/games.csv`);
const played = games.filter(g => g.home_score !== '' && g.away_score !== '');
const season = Math.max(...games.map(g => Number(g.season)));
console.log(`Calendrier : ${games.length} matchs, saison ${season}, ${played.length} joués`);

// 1. Coach actuel = coach du dernier match joué
const lastGame = {};
for (const g of [...played].sort((a, b) => a.gameday.localeCompare(b.gameday))) {
  lastGame[code(g.home_team)] = g.home_coach;
  lastGame[code(g.away_team)] = g.away_coach;
}
for (const t of teams) if (lastGame[t.id]) t.coach = lastGame[t.id];
writeJSON('teams.json', teams);

// 2. Bilans saison par saison depuis 1999 (saison régulière + parcours en playoffs)
const seasons = {};
const rec = (id, s) => {
  seasons[id] ??= {};
  return (seasons[id][s] ??= { season: Number(s), w: 0, l: 0, t: 0, pf: 0, pa: 0, playoff: null, champion: false });
};
for (const g of played) {
  const h = code(g.home_team), a = code(g.away_team);
  if (!ids.has(h) || !ids.has(a)) continue;
  const hs = num(g.home_score), as = num(g.away_score);
  if (g.game_type === 'REG') {
    for (const [id, f, ag] of [[h, hs, as], [a, as, hs]]) {
      const r = rec(id, g.season);
      r.pf += f; r.pa += ag;
      if (f > ag) r.w++; else if (f < ag) r.l++; else r.t++;
    }
  } else if (ROUND[g.game_type]) {
    for (const id of [h, a]) {
      const r = rec(id, g.season);
      if (!r.playoff || ROUND[g.game_type] > ROUND[r.playoff]) r.playoff = g.game_type;
    }
    if (g.game_type === 'SB') rec(hs > as ? h : a, g.season).champion = true;
  }
}
const seasonsOut = Object.fromEntries(Object.entries(seasons).sort().map(([id, bySeason]) =>
  [id, Object.values(bySeason).sort((x, y) => y.season - x.season)]));
writeJSON('seasons.json', seasonsOut);

// 3. Classement de la saison en cours (simplifié : % de victoires, puis différence de points)
const standings = teams.map(t => {
  const r = seasons[t.id]?.[season] || { w: 0, l: 0, t: 0, pf: 0, pa: 0 };
  const gp = r.w + r.l + r.t;
  return { id: t.id, conf: t.conf, div: t.div, w: r.w, l: r.l, t: r.t, pf: r.pf, pa: r.pa, pct: gp ? (r.w + r.t / 2) / gp : 0 };
}).sort((a, b) => b.pct - a.pct || (b.pf - b.pa) - (a.pf - a.pa));
writeJSON('standings.json', { season, teams: standings });

// 4. Prochaine journée
const upcoming = games.filter(g => g.season === String(season) && g.home_score === '' && g.gameday);
const nextWeek = upcoming.length ? upcoming.map(g => Number(g.week)).sort((a, b) => a - b)[0] : null;
const nextGames = upcoming.filter(g => Number(g.week) === nextWeek)
  .map(g => ({ week: Number(g.week), type: g.game_type, kickoff: etToUtc(g.gameday, g.gametime), away: code(g.away_team), home: code(g.home_team), stadium: g.stadium }))
  .sort((a, b) => (a.kickoff || '').localeCompare(b.kickoff || ''));
writeJSON('next-games.json', { season, week: nextWeek, games: nextGames });

// 5. Nouveaux Super Bowls (le MVP n'est pas dans nflverse : il reste à compléter à la main)
const sbs = readJSON('super-bowls.json');
for (const g of played.filter(g => g.game_type === 'SB')) {
  const year = Number(g.gameday.slice(0, 4));
  if (sbs.some(s => s.year === year)) continue;
  const h = code(g.home_team), a = code(g.away_team), hs = num(g.home_score), as = num(g.away_score);
  const [w, l, ws, ls] = hs > as ? [h, a, hs, as] : [a, h, as, hs];
  sbs.push({ number: roman(Number(g.season) - 1965), year, winner: nameOf(w), loser: nameOf(l), score: `${ws}-${ls}${g.overtime === '1' ? ' OT' : ''}`, mvp: null, venue: g.stadium });
  const t = teams.find(x => x.id === w);
  if (t) t.superBowls += 1;
}
sbs.sort((a, b) => a.year - b.year);
writeJSON('super-bowls.json', sbs);
writeJSON('teams.json', teams);

// 6. Effectifs actuels et universités d'origine
const roster = await getCSV(`${BASE}/rosters/roster_${season}.csv`);
const ORDER = ['QB', 'RB', 'FB', 'WR', 'TE', 'OL', 'T', 'G', 'C', 'DL', 'DE', 'DT', 'NT', 'LB', 'OLB', 'ILB', 'MLB', 'DB', 'CB', 'S', 'SS', 'FS', 'K', 'P', 'LS'];
const rank = p => { const i = ORDER.indexOf(p); return i === -1 ? 99 : i; };
const active = roster.filter(p => p.status === 'ACT' && ids.has(code(p.team)));
const rosters = {};
for (const p of active) {
  (rosters[code(p.team)] ??= []).push({
    name: p.full_name, pos: p.position, num: p.jersey_number ? Number(p.jersey_number) : null,
    college: (p.college || '').replace(/;\s*/g, ' / ') || null, exp: p.years_exp === '' ? null : Number(p.years_exp),
  });
}
for (const id of Object.keys(rosters)) rosters[id].sort((a, b) => rank(a.pos) - rank(b.pos) || a.name.localeCompare(b.name));
writeJSON('rosters.json', Object.fromEntries(Object.entries(rosters).sort()));

const colleges = {};
for (const p of active) {
  const c = (p.college || '').split(';')[0].trim();
  if (c) colleges[c] = (colleges[c] || 0) + 1;
}
writeJSON('colleges.json', Object.entries(colleges).map(([college, players]) => ({ college, players }))
  .sort((a, b) => b.players - a.players || a.college.localeCompare(b.college)).slice(0, 15));

// 7. Leaders statistiques de la saison régulière
let stats = [];
try {
  stats = await getCSV(`${BASE}/stats_player/stats_player_reg_${season}.csv`);
} catch (e) {
  console.warn('Stats joueurs indisponibles :', e.message);
}
if (stats.length) {
  const top = (col, n = 5) => stats.filter(s => num(s[col]) > 0)
    .sort((a, b) => num(b[col]) - num(a[col])).slice(0, n)
    .map(s => ({ name: s.player_display_name, team: code(s.recent_team), value: num(s[col]) }));
  writeJSON('leaders.json', {
    season,
    passingYards: top('passing_yards'),
    passingTds: top('passing_tds'),
    rushingYards: top('rushing_yards'),
    receivingYards: top('receiving_yards'),
    sacks: top('def_sacks'),
    interceptions: top('def_interceptions'),
  });
}

// 8. Méta : date de mise à jour, seulement si des données ont changé
if (changed.length || !existsSync(new URL('meta.json', DATA))) {
  const lastPlayed = played.map(g => g.gameday).sort().at(-1);
  writeJSON('meta.json', { updatedAt: new Date().toISOString(), season, lastPlayed, source: 'nflverse' });
}
console.log(changed.length ? `Fichiers mis à jour : ${changed.join(', ')}` : 'Aucune donnée nouvelle.');
