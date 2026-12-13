// Contrôles de cohérence des données, lancés avant chaque build.
// Si un contrôle échoue, le build s'arrête et le site en ligne garde sa version précédente.
import { readFileSync } from 'node:fs';

const read = f => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url)));
const teams = read('teams.json');
const sbs = read('super-bowls.json');
const glossary = read('glossary.json');
const quiz = read('quiz.json');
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
const years = sbs.map(s => s.year);
check(new Set(years).size === years.length, 'Super Bowls en double');
for (const s of sbs) check(s.winner && s.loser && /^\d+-\d+/.test(s.score), `Super Bowl ${s.number} incomplet`);
check(new Set(glossary.map(g => g.id)).size === glossary.length, 'identifiants du lexique en double');
for (const g of glossary) check(g.def?.fr && g.def?.en, `lexique ${g.id} : définition incomplète`);
check(quiz.fr.length === quiz.en.length, 'le quiz n’a pas le même nombre de questions en FR et en EN');
for (const lang of ['fr', 'en']) quiz[lang].forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, `quiz ${lang} ${i + 1} : réponse hors limites`));

if (errors.length) {
  console.error('Données incohérentes :\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`Données OK : ${teams.length} équipes, ${sbs.length} Super Bowls, ${glossary.length} termes, ${quiz.fr.length} questions.`);
