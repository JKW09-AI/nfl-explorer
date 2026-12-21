# Premier Down

Guide bilingue FR/EN pour comprendre la NFL : règles et tactiques par niveau, 32 équipes, saison et playoffs, Super Bowls, lexique et quiz.

Version 0.3, phase 3 de la feuille de route (décembre 2026) : la V1 publique.

## Ce que contient la phase 1

- Site statique Next.js 16 : chaque page a sa propre adresse (`/fr/equipes/kc/`, `/en/saison/`…), le bouton retour fonctionne et Google peut tout indexer.
- Langue dans l'adresse (`/fr/`, `/en/`), avec un bouton pour passer de l'une à l'autre sur la même page.
- 5 onglets : Accueil, Apprendre, Équipes, Saison, Jouer. Recherche dans l'en-tête.
- Une page par équipe, une vraie carte des États-Unis, le lexique cliquable depuis la recherche.
- Données sorties du code et rangées dans `data/`, avec les corrections de l'audit (coachs 2026, Super Bowls LIX et LX, erreurs factuelles). Les chiffres inventés ont été retirés.
- Contrôle automatique des données avant chaque mise en ligne (`scripts/check-data.mjs`).
- Application installable sur téléphone (PWA), consultable hors ligne.

## Changer le nom

1. Ouvre `config/site.js` et remplace `Premier Down`.
2. Fais de même dans `public/manifest.webmanifest` (champs `name` et `short_name`).

## Où sont les données

| Fichier | Contenu |
| --- | --- |
| `data/teams.json` | Les 32 équipes : stade, coach, propriétaire, bio, joueurs, moments |
| `data/super-bowls.json` | Super Bowls depuis 1994 |
| `data/glossary.json` | Lexique FR/EN |
| `data/quiz.json` | Questions du quiz, avec leur niveau (`beginner`, `intermediate`, `expert`) |
| `data/lessons.json` | Les 8 leçons du parcours « Je découvre », avec leurs 3 questions |
| `data/passers.json` | Meilleurs passeurs de l'histoire |
| `data/standings.json` | Classement de la saison en cours (automatique) |
| `data/next-games.json` | Prochaine journée (automatique) |
| `data/leaders.json` | Leaders statistiques de la saison (automatique) |
| `data/seasons.json` | Bilans de chaque équipe depuis 1999 (automatique) |
| `data/rosters.json` | Effectifs actuels et universités (automatique) |
| `data/colleges.json` | Universités qui fournissent le plus de joueurs (automatique) |
| `data/meta.json` | Date de la dernière mise à jour (automatique) |

## Nouveautés de la phase 3

- **Parcours « Je découvre »** (`/fr/apprendre/decouvrir/`) : 8 leçons de 3 minutes, 3 questions chacune. La progression est gardée dans le navigateur.
- **Lexique cliquable** : dans les leçons, la première apparition d'un terme du lexique s'ouvre en fiche au toucher.
- **Quiz par niveau** (`/fr/jouer/`) : 10 questions tirées au hasard, dont une partie générée depuis les données (divisions, stades, Super Bowls, leaders de la saison).
- **Kit Super Bowl LXI** (`/fr/super-bowl/`) : page à partager, avec aperçu prévu pour les réseaux (`public/og-super-bowl.png`).

## Retours de John (21 décembre 2026)

- **Les postes** (`/fr/apprendre/postes/`) : terrain cliquable (attaque, défense, équipes spéciales avec punt et field goal) et fiche de chaque poste. Contenu dans `lib/positions.js`.
- **Stratégies et tactiques** (`/fr/apprendre/strategies/`) : 16 plans de jeu avec schéma, avantages et inconvénients. Contenu et schémas dans `lib/strategies.js`.
- Le badge « Powered by Netlify » se coupe dans Netlify : *Project configuration > General > Powered by Netlify badge*.

## Mise à jour automatique (phase 2)

Le robot `.github/workflows/update-data.yml` tourne deux fois par jour sur GitHub, vers 6 h et 14 h (heure de Paris). Il :

1. télécharge les données ouvertes de [nflverse](https://github.com/nflverse/nflverse-data) (calendrier et résultats, effectifs, stats) ;
2. met à jour les coachs, les classements, les bilans, les effectifs, les leaders et les nouveaux Super Bowls ;
3. lance les contrôles de cohérence ;
4. enregistre les fichiers seulement s'ils ont changé et si les contrôles passent. Netlify republie alors le site.

Pour le lancer à la main : onglet **Actions** du dépôt sur GitHub, **Mise à jour des données NFL**, puis **Run workflow**.

À compléter à la main : le MVP d'un nouveau Super Bowl (absent de nflverse), dans `data/super-bowls.json`. Les textes (bios, grands moments, lexique, quiz) restent rédigés.

## Lancer le site sur ton ordinateur (facultatif)

Il faut Node.js 20 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000/fr/

## Mise en ligne

Netlify lit `netlify.toml` : il vérifie les données, construit le site et publie le dossier `out`. Rien à régler à la main.

Guide indépendant, non affilié à la NFL.
