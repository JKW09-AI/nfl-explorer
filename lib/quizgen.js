// Construit les banques de questions du quiz par niveau :
// questions écrites à la main + leçons + questions générées depuis les données.
import { quiz, teams, superBowls, leaders } from '@/lib/data';
import { LESSONS } from '@/lib/lessons';
import { getDict } from '@/lib/i18n';

// Générateur pseudo-aléatoire déterministe : même build, mêmes questions.
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function mcq(q, right, wrongPool, e, seed) {
  const r = rng(seed);
  const wrong = shuffle([...new Set(wrongPool.filter(w => w && w !== right))], r).slice(0, 3);
  if (wrong.length < 3) return null;
  const o = shuffle([right, ...wrong], r);
  return { q, o, a: o.indexOf(right), e, gen: true };
}

const TXT = {
  fr: {
    div: n => `Dans quelle division jouent les ${n} ?`,
    divE: (n, d) => `Les ${n} jouent en ${d}.`,
    stadium: n => `Quel est le stade des ${n} ?`,
    stadiumE: (n, s) => `Les ${n} jouent au ${s}.`,
    sbWin: (num, y) => `Qui a gagné le Super Bowl ${num} (${y}) ?`,
    sbWinE: (w, l, sc) => `Les ${w} ont battu les ${l} ${sc}.`,
    sbMvp: (num, y) => `Qui a été élu MVP du Super Bowl ${num} (${y}) ?`,
    sbMvpE: (m, w) => `${m}, avec les ${w}.`,
    lead: (cat, s) => `Qui mène la NFL ${cat} en ${s}, à ce jour ?`,
    leadE: (n, v) => `${n}, avec ${v}.`,
    cats: { passingYards: ['aux yards à la passe', 'yards'], rushingYards: ['aux yards à la course', 'yards'], receivingYards: ['aux yards en réception', 'yards'], sacks: ['aux sacks', 'sacks'] },
  },
  en: {
    div: n => `Which division do the ${n} play in?`,
    divE: (n, d) => `The ${n} play in the ${d}.`,
    stadium: n => `What is the home stadium of the ${n}?`,
    stadiumE: (n, s) => `The ${n} play at ${s}.`,
    sbWin: (num, y) => `Who won Super Bowl ${num} (${y})?`,
    sbWinE: (w, l, sc) => `The ${w} beat the ${l} ${sc}.`,
    sbMvp: (num, y) => `Who was MVP of Super Bowl ${num} (${y})?`,
    sbMvpE: (m, w) => `${m}, with the ${w}.`,
    lead: (cat, s) => `Who leads the NFL in ${cat} in ${s}, so far?`,
    leadE: (n, v) => `${n}, with ${v}.`,
    cats: { passingYards: ['passing yards', 'yards'], rushingYards: ['rushing yards', 'yards'], receivingYards: ['receiving yards', 'yards'], sacks: ['sacks', 'sacks'] },
  },
};

export function quizPools(lang) {
  const t = TXT[lang];
  const divs = getDict(lang).teams.divisions;
  const divName = tm => `${tm.conf} ${divs[tm.div]}`;
  const allDivs = [...new Set(teams.map(divName))];
  const hand = quiz[lang];
  const pools = {
    beginner: { hand: [...hand.filter(q => q.level === 'beginner'), ...LESSONS[lang].flatMap(l => l.quiz)], gen: [] },
    intermediate: { hand: hand.filter(q => q.level === 'intermediate'), gen: [] },
    expert: { hand: hand.filter(q => q.level === 'expert'), gen: [] },
  };

  teams.forEach((tm, i) => {
    pools.intermediate.gen.push(mcq(t.div(tm.name), divName(tm), allDivs, t.divE(tm.name, divName(tm)), 100 + i));
    pools.intermediate.gen.push(mcq(t.stadium(tm.name), tm.stadium, teams.map(x => x.stadium), t.stadiumE(tm.name, tm.stadium), 200 + i));
  });

  const sbTeams = [...new Set(superBowls.flatMap(s => [s.winner, s.loser]))];
  const mvps = superBowls.map(s => s.mvp).filter(Boolean);
  superBowls.forEach((s, i) => {
    pools.expert.gen.push(mcq(t.sbWin(s.number, s.year), s.winner, [s.loser, ...sbTeams], t.sbWinE(s.winner, s.loser, s.score), 300 + i));
    if (s.mvp) pools.expert.gen.push(mcq(t.sbMvp(s.number, s.year), s.mvp, mvps, t.sbMvpE(s.mvp, s.winner), 400 + i));
  });

  Object.entries(t.cats).forEach(([key, [label, unit]], i) => {
    const list = leaders[key];
    if (!list || list.length < 4 || list[0].value === list[1].value) return;
    const fmt = p => `${p.name} (${p.team})`;
    pools.expert.gen.push(mcq(t.lead(label, leaders.season), fmt(list[0]), list.slice(1).map(fmt), t.leadE(fmt(list[0]), `${list[0].value} ${unit}`), 500 + i));
  });

  for (const p of Object.values(pools)) p.gen = p.gen.filter(Boolean);
  return pools;
}
