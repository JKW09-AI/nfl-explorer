// Contrôles de cohérence des données, lancés avant chaque build.
// Si un contrôle échoue, le build s'arrête et le site en ligne garde sa version précédente.
import { readFileSync } from 'node:fs';

const read = f => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url)));
const teams = read('teams.json');
const sbs = read('super-bowls.json');
const glossary = read('glossary.json');
const quiz = read('quiz.json');
const lessons = read('lessons.json');
const standings = read('standings.json');
const seasons = read('seasons.json');
const rosters = read('rosters.json');
const nextGames = read('next-games.json');
const leaders = read('leaders.json');
const meta = read('meta.json');
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

check(teams.length === 32, `32 équipes attendues, ${teams.length} trouvées`);
check(new Set(teams.map(t => t.slug)).size === teams.length, 'slugs d’équipes en double');
for (const conf of ['AFC', 'NFC']) for (const div of ['East', 'West', 'North', 'South']) {
  const n = teams.filter(t => t.conf === conf && t.div === div).length;
  check(n === 4, `${conf} ${div} : 4 équipes attendues, ${n} trouvées`);
}
for (const t of teams) {
  for (const k of ['name', 'stadium', 'coach', 'owner']) check(t[k], `${t.id} : champ ${k} vide`);
  check(t.bio?.fr && t.bio?.en, `${t.id} : bio incomplète`);
  check(typeof t.lat === 'number' && typeof t.lon === 'number', `${t.id} : coordonnées manquantes`);
}
// Parcours « Je découvre » : 8 leçons, mêmes slugs en FR et EN, 3 questions valides chacune.
for (const lang of ['fr', 'en']) {
  check(lessons[lang]?.length === 8, `${lang} : 8 leçons attendues`);
  for (const l of lessons[lang] || []) {
    check(l.title && l.intro && l.sections?.length >= 3, `${lang}/${l.slug} : leçon incomplète`);
    check(l.quiz?.length === 3, `${lang}/${l.slug} : 3 questions attendues`);
    for (const q of l.quiz || []) check(q.o?.length === 4 && q.a >= 0 && q.a < 4 && q.e, `${lang}/${l.slug} : question invalide « ${q.q} »`);
  }
}
check(JSON.stringify(lessons.fr.map(l => l.slug)) === JSON.stringify(lessons.en.map(l => l.slug)), 'leçons : slugs FR et EN différents');
const years = sbs.map(s => s.year);
check(new Set(years).size === years.length, 'Super Bowls en double');
for (const s of sbs) check(s.winner && s.loser && /^\d+-\d+/.test(s.score), `Super Bowl ${s.number} incomplet`);
const ids = new Set(teams.map(t => t.id));
check(standings.teams.length === 32 && standings.teams.every(r => ids.has(r.id)), 'classement : 32 équipes connues attendues');
check(Object.keys(seasons).length === 32, `bilans : 32 équipes attendues, ${Object.keys(seasons).length} trouvées`);
for (const [id, list] of Object.entries(seasons)) check(ids.has(id) && list.every(x => x.w + x.l + x.t <= 17), `bilans incohérents pour ${id}`);
check(Object.keys(rosters).length === 32, `effectifs : 32 équipes attendues, ${Object.keys(rosters).length} trouvées`);
for (const [id, list] of Object.entries(rosters)) check(list.length >= 40 && list.length <= 60, `effectif anormal pour ${id} : ${list.length} joueurs`);
for (const g of nextGames.games) check(ids.has(g.home) && ids.has(g.away), `match à venir avec une équipe inconnue : ${g.away} @ ${g.home}`);
for (const k of ['passingYards', 'rushingYards', 'receivingYards']) check(leaders[k]?.length > 0, `leaders ${k} vides`);
check(!Number.isNaN(Date.parse(meta.updatedAt)), 'date de mise à jour invalide');
check(new Set(glossary.map(g => g.id)).size === glossary.length, 'identifiants du lexique en double');
for (const g of glossary) check(g.def?.fr && g.def?.en, `lexique ${g.id} : définition incomplète`);
check(quiz.fr.length === quiz.en.length, 'le quiz n’a pas le même nombre de questions en FR et en EN');
for (const lang of ['fr', 'en']) quiz[lang].forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, `quiz ${lang} ${i + 1} : réponse hors limites`));
for (const lang of ['fr', 'en']) quiz[lang].forEach((q, i) => check(['beginner', 'intermediate', 'expert'].includes(q.level), `quiz ${lang} ${i + 1} : niveau inconnu`));

if (errors.length) {
  console.error('Données incohérentes :\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`Données OK : ${teams.length} équipes, ${sbs.length} Super Bowls, ${Object.values(rosters).flat().length} joueurs, ${glossary.length} termes, ${quiz.fr.length} questions, ${lessons.fr.length} leçons.`);
