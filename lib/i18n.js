import { SITE_NAME } from '@/config/site';

const fr = {
  tagline: 'Comprendre la NFL en français, du premier match au débat tactique',
  nav: { home: 'Accueil', learn: 'Apprendre', teams: 'Équipes', season: 'Saison', play: 'Jouer' },
  search: {
    placeholder: 'Équipe, joueur, terme…',
    label: 'Rechercher',
    teams: 'Équipes',
    players: 'Joueurs',
    terms: 'Lexique',
    none: 'Aucun résultat',
  },
  switchLang: 'English',
  switchLangShort: 'EN',
  footer: {
    independent: 'Guide indépendant, non affilié à la NFL.',
    checked: 'Données vérifiées le',
  },
  home: {
    badges: ['32 franchises', 'Super Bowls depuis 1994', 'Bilingue FR / EN'],
    startTitle: 'Par où commencer ?',
    paths: [
      { title: 'Je découvre', text: 'Les règles et les postes, pour comprendre un match en 10 minutes.', href: 'apprendre/#debutant' },
      { title: 'Je suis la saison', text: 'Le calendrier, les playoffs et l’historique des Super Bowls.', href: 'saison/' },
      { title: 'Je décortique', text: 'Formations, couvertures, RPO : lire le jeu comme un coach.', href: 'apprendre/#expert' },
    ],
    newsTitle: 'À la une',
    news: [
      { title: 'Super Bowl LXI', text: 'Dimanche 14 février 2027, au SoFi Stadium d’Inglewood (Los Angeles).' },
      { title: 'Champion en titre', text: 'Les Seattle Seahawks, vainqueurs des Patriots 29-13 au Super Bowl LX.' },
    ],
    exploreTitle: 'Explorer',
    explore: {
      learn: 'Règles, tactiques par niveau et lexique',
      teams: 'Les 32 franchises sur la carte',
      season: 'Saison, playoffs, Super Bowls, records',
      play: 'Quiz pour tester tes connaissances',
    },
  },
  learn: {
    title: 'Apprendre',
    intro: 'Choisis ton niveau. Chaque fiche tient en une minute de lecture.',
    levels: { beginner: 'Débutant', intermediate: 'Intermédiaire', expert: 'Expert' },
    glossaryCta: 'Ouvrir le lexique',
    quizCta: 'Tester mes connaissances',
  },
  glossary: {
    title: 'Lexique',
    count: n => `${n} termes, en français et en anglais`,
    search: 'Chercher un terme…',
    cats: { all: 'Tout', off: 'Attaque', def: 'Défense', rules: 'Règles', biz: 'Business NFL' },
    otherLang: 'EN',
  },
  teams: {
    title: 'Équipes',
    intro: 'Les 32 franchises, rangées par conférence et par division.',
    mapTitle: 'Sur la carte',
    divisions: { East: 'Est', West: 'Ouest', North: 'Nord', South: 'Sud' },
    facts: { stadium: 'Stade', capacity: 'Capacité', founded: 'Fondée en', superBowls: 'Super Bowls gagnés', owner: 'Propriétaire', coach: 'Head coach 2026' },
    keyPlayers: 'Joueurs emblématiques',
    moments: 'Grands moments',
    sbSince: 'Ses Super Bowls depuis 1994',
    won: 'Victoire',
    lost: 'Défaite',
    none: 'Aucun Super Bowl disputé depuis 1994.',
    back: 'Toutes les équipes',
  },
  season: {
    title: 'Saison',
    sub: { structure: 'Format', playoffs: 'Playoffs', superbowls: 'Super Bowls', records: 'Records' },
    playoffsIntro: '14 équipes qualifiées, 7 par conférence. La tête de série n°1 de chaque conférence est exemptée du premier tour.',
    sbIntro: n => `Les ${n} derniers Super Bowls, du plus récent au plus ancien.`,
    filter: 'Filtrer par équipe ou MVP…',
    cols: { number: 'SB', year: 'Année', winner: 'Vainqueur', loser: 'Finaliste', score: 'Score', mvp: 'MVP', venue: 'Lieu' },
    editions: 'éditions',
    passersTitle: 'Meilleurs passeurs de l’histoire (yards en carrière)',
    titlesTitle: 'Franchises les plus titrées (Super Bowls gagnés)',
  },
  play: {
    title: 'Jouer',
    question: 'Question',
    score: 'Score',
    next: 'Suivant',
    finish: 'Voir mon score',
    correct: 'Bonne réponse !',
    wrong: 'Raté !',
    done: 'Quiz terminé',
    restart: 'Recommencer',
    verdicts: ['Continue à explorer, tu progresses !', 'Bien joué !', 'Excellent !', 'Parfait, tu es prêt pour le Super Bowl !'],
  },
};

const en = {
  tagline: 'Understand the NFL, from your first game to deep tactical debates',
  nav: { home: 'Home', learn: 'Learn', teams: 'Teams', season: 'Season', play: 'Play' },
  search: {
    placeholder: 'Team, player, term…',
    label: 'Search',
    teams: 'Teams',
    players: 'Players',
    terms: 'Glossary',
    none: 'No results',
  },
  switchLang: 'Français',
  switchLangShort: 'FR',
  footer: {
    independent: 'Independent guide, not affiliated with the NFL.',
    checked: 'Data checked on',
  },
  home: {
    badges: ['32 franchises', 'Super Bowls since 1994', 'Bilingual FR / EN'],
    startTitle: 'Where to start?',
    paths: [
      { title: 'I\'m new', text: 'Rules and positions, to follow a game in 10 minutes.', href: 'apprendre/#debutant' },
      { title: 'I follow the season', text: 'Schedule, playoffs and Super Bowl history.', href: 'saison/' },
      { title: 'I break it down', text: 'Formations, coverages, RPO: read the game like a coach.', href: 'apprendre/#expert' },
    ],
    newsTitle: 'Featured',
    news: [
      { title: 'Super Bowl LXI', text: 'Sunday, February 14, 2027, at SoFi Stadium in Inglewood (Los Angeles).' },
      { title: 'Reigning champion', text: 'The Seattle Seahawks, who beat the Patriots 29-13 in Super Bowl LX.' },
    ],
    exploreTitle: 'Explore',
    explore: {
      learn: 'Rules, tactics by level and glossary',
      teams: 'All 32 franchises on the map',
      season: 'Season, playoffs, Super Bowls, records',
      play: 'Quiz to test your knowledge',
    },
  },
  learn: {
    title: 'Learn',
    intro: 'Pick your level. Each card takes a minute to read.',
    levels: { beginner: 'Beginner', intermediate: 'Intermediate', expert: 'Expert' },
    glossaryCta: 'Open the glossary',
    quizCta: 'Test my knowledge',
  },
  glossary: {
    title: 'Glossary',
    count: n => `${n} terms, in English and French`,
    search: 'Search a term…',
    cats: { all: 'All', off: 'Offense', def: 'Defense', rules: 'Rules', biz: 'NFL business' },
    otherLang: 'FR',
  },
  teams: {
    title: 'Teams',
    intro: 'All 32 franchises, by conference and division.',
    mapTitle: 'On the map',
    divisions: { East: 'East', West: 'West', North: 'North', South: 'South' },
    facts: { stadium: 'Stadium', capacity: 'Capacity', founded: 'Founded', superBowls: 'Super Bowls won', owner: 'Owner', coach: '2026 head coach' },
    keyPlayers: 'Iconic players',
    moments: 'Great moments',
    sbSince: 'Super Bowls since 1994',
    won: 'Win',
    lost: 'Loss',
    none: 'No Super Bowl appearance since 1994.',
    back: 'All teams',
  },
  season: {
    title: 'Season',
    sub: { structure: 'Format', playoffs: 'Playoffs', superbowls: 'Super Bowls', records: 'Records' },
    playoffsIntro: '14 teams qualify, 7 per conference. Each conference\'s No. 1 seed gets a first-round bye.',
    sbIntro: n => `The last ${n} Super Bowls, most recent first.`,
    filter: 'Filter by team or MVP…',
    cols: { number: 'SB', year: 'Year', winner: 'Winner', loser: 'Runner-up', score: 'Score', mvp: 'MVP', venue: 'Venue' },
    editions: 'games',
    passersTitle: 'All-time leading passers (career yards)',
    titlesTitle: 'Most successful franchises (Super Bowls won)',
  },
  play: {
    title: 'Play',
    question: 'Question',
    score: 'Score',
    next: 'Next',
    finish: 'See my score',
    correct: 'Correct!',
    wrong: 'Not quite!',
    done: 'Quiz complete',
    restart: 'Play again',
    verdicts: ['Keep exploring, you\'re getting there!', 'Well played!', 'Excellent!', 'Perfect, you\'re ready for the Super Bowl!'],
  },
};

const dicts = { fr, en };

export function getDict(lang) {
  return { ...(dicts[lang] || fr), siteName: SITE_NAME };
}

export const otherLang = lang => (lang === 'fr' ? 'en' : 'fr');

export function formatNumber(n, lang) {
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(n);
}

export function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
}
