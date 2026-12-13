# Foot US Explorer (nom provisoire)

Guide bilingue FR/EN pour comprendre la NFL : règles et tactiques par niveau, 32 équipes, saison et playoffs, Super Bowls, lexique et quiz.

Version 0.2, phase 1 de la feuille de route (décembre 2026).

## Ce que contient la phase 1

- Site statique Next.js 16 : chaque page a sa propre adresse (`/fr/equipes/kc/`, `/en/saison/`…), le bouton retour fonctionne et Google peut tout indexer.
- Langue dans l'adresse (`/fr/`, `/en/`), avec un bouton pour passer de l'une à l'autre sur la même page.
- 5 onglets : Accueil, Apprendre, Équipes, Saison, Jouer. Recherche dans l'en-tête.
- Une page par équipe, une vraie carte des États-Unis, le lexique cliquable depuis la recherche.
- Données sorties du code et rangées dans `data/`, avec les corrections de l'audit (coachs 2026, Super Bowls LIX et LX, erreurs factuelles). Les chiffres inventés ont été retirés.
- Contrôle automatique des données avant chaque mise en ligne (`scripts/check-data.mjs`).
- Application installable sur téléphone (PWA), consultable hors ligne.

## Changer le nom

1. Ouvre `config/site.js` et remplace `Foot US Explorer`.
2. Fais de même dans `public/manifest.webmanifest` (champs `name` et `short_name`).

## Où sont les données

| Fichier | Contenu |
| --- | --- |
| `data/teams.json` | Les 32 équipes : stade, coach, propriétaire, bio, joueurs, moments |
| `data/super-bowls.json` | Super Bowls depuis 1994 |
| `data/glossary.json` | Lexique FR/EN |
| `data/quiz.json` | Questions du quiz |
| `data/passers.json` | Meilleurs passeurs de l'histoire |

En phase 2, un robot GitHub mettra ces fichiers à jour chaque nuit à partir de nflverse.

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
