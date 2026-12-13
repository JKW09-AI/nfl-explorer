// Contenus rédigés (hors données automatiques). Corrigés selon l'audit du 6 décembre 2026.

export const TACTICS = {
  fr: {
    beginner: [
      { title: 'Le but du jeu', body: '11 contre 11. L’attaque fait avancer le ballon jusqu’à l’en-but adverse (la end zone) pour marquer un touchdown. La défense doit l’en empêcher.' },
      { title: 'Les 4 downs', body: 'L’attaque a 4 tentatives (downs) pour avancer de 10 yards. Si elle y arrive, elle repart pour 4 nouvelles tentatives. Sinon, le ballon change de camp, souvent par un punt au 4e down.' },
      { title: 'Marquer des points', body: '• Touchdown : 6 pts\n• Transformation au pied : 1 pt\n• Transformation à 2 points : 2 pts\n• Field goal : 3 pts\n• Safety : 2 pts pour la défense' },
      { title: 'Qui fait quoi', body: '• QB : le meneur de jeu\n• RB : le coureur\n• WR : les receveurs\n• OL : 5 bloqueurs qui protègent le QB\n• LB : défenseurs polyvalents\n• CB : défenseurs qui couvrent les WR' },
    ],
    intermediate: [
      { title: 'La formation shotgun', body: 'Le QB se place 5 à 7 yards derrière le center. Il gagne du temps pour lire la défense : c’est la formation dominante du football moderne, idéale pour les passes.' },
      { title: 'Les défenses de base', body: 'La 4-3 (4 linemen, 3 linebackers) et la 3-4 sont les deux défenses de base historiques. Aujourd’hui, la défense nickel, avec 5 defensive backs, est la plus jouée.' },
      { title: 'Le blitz', body: 'La défense envoie des linebackers ou des safeties en plus sur le QB pour le plaquer avant qu’il passe. Le risque : laisser des receveurs sans surveillance.' },
      { title: 'Zone ou homme à homme', body: 'Homme à homme : chaque défenseur suit un receveur précis.\nZone : chaque défenseur surveille une partie du terrain.\nLa zone protège mieux contre les passes longues, l’homme à homme est plus agressif.' },
    ],
    expert: [
      { title: 'Le RPO (Run-Pass Option)', body: 'Après le snap, le QB lit un défenseur et décide de donner le ballon au coureur ou de passer. La défense doit se dévoiler tôt. C’est la base des attaques modernes.' },
      { title: 'Cover 2 et Tampa 2', body: 'Cover 2 : 2 safeties protègent le fond, 5 défenseurs couvrent des zones intermédiaires.\nTampa 2 : le linebacker central recule au milieu. Popularisée par Tony Dungy, efficace contre les passes courtes.' },
      { title: 'L’Air Raid', body: 'Système à 4 ou 5 receveurs, passes courtes et rapides, tempo très élevé. Créé par Hal Mumme et Mike Leach, il a inspiré beaucoup d’attaques NFL actuelles.' },
      { title: 'No-huddle et tempo', body: 'L’attaque enchaîne les actions sans se regrouper. La défense ne peut pas faire de remplacements et s’épuise. Arme favorite en fin de mi-temps.' },
    ],
  },
  en: {
    beginner: [
      { title: 'The objective', body: '11 vs 11. The offense moves the ball into the opponent’s end zone to score a touchdown. The defense tries to stop it.' },
      { title: 'The 4 downs', body: 'The offense gets 4 attempts (downs) to gain 10 yards. If it does, it gets 4 new downs. If not, the ball changes hands, usually through a punt on 4th down.' },
      { title: 'Scoring', body: '• Touchdown: 6 pts\n• Extra point: 1 pt\n• Two-point conversion: 2 pts\n• Field goal: 3 pts\n• Safety: 2 pts for the defense' },
      { title: 'Who does what', body: '• QB: the playmaker\n• RB: the runner\n• WR: the receivers\n• OL: 5 blockers protecting the QB\n• LB: versatile defenders\n• CB: defenders covering the WRs' },
    ],
    intermediate: [
      { title: 'Shotgun formation', body: 'The QB lines up 5-7 yards behind the center, buying time to read the defense. It is the dominant formation in modern football, ideal for passing.' },
      { title: 'Base defenses', body: 'The 4-3 (4 linemen, 3 linebackers) and the 3-4 are the two historic base defenses. Today, nickel defense, with 5 defensive backs, is the most used.' },
      { title: 'The blitz', body: 'The defense sends extra linebackers or safeties after the QB to sack him before he throws. The risk: leaving receivers uncovered.' },
      { title: 'Zone vs man coverage', body: 'Man: each defender follows a specific receiver.\nZone: each defender guards an area of the field.\nZone protects better against deep passes; man is more aggressive.' },
    ],
    expert: [
      { title: 'RPO (Run-Pass Option)', body: 'After the snap, the QB reads one defender and either hands off or throws. The defense must commit early. It is the foundation of modern offenses.' },
      { title: 'Cover 2 and Tampa 2', body: 'Cover 2: 2 safeties protect deep, 5 defenders cover intermediate zones.\nTampa 2: the middle linebacker drops into the deep middle. Popularized by Tony Dungy, effective against short passes.' },
      { title: 'Air Raid', body: 'A 4-5 receiver system with quick short passes at a very high tempo. Created by Hal Mumme and Mike Leach, it shaped many of today’s NFL offenses.' },
      { title: 'No-huddle and tempo', body: 'The offense runs plays without huddling. The defense can’t substitute and tires out. A favorite weapon before halftime and at the end of games.' },
    ],
  },
};

export const SEASON_FORMAT = {
  fr: [
    { title: '17 matchs en 18 semaines', body: '2 conférences (AFC et NFC), 8 divisions de 4 équipes. Chaque équipe a une semaine de repos (bye week).' },
    { title: '14 équipes en playoffs', body: '7 par conférence : les 4 champions de division et 3 wild cards, classés par bilan.' },
    { title: 'Wild Card', body: '6 matchs : le 2e reçoit le 7e, le 3e le 6e, le 4e le 5e. La tête de série n°1 est exemptée.' },
    { title: 'Divisional', body: '4 matchs. La tête de série n°1 entre en jeu et reçoit l’équipe la moins bien classée encore qualifiée.' },
    { title: 'Finales de conférence', body: 'Finale AFC et finale NFC : les deux vainqueurs se retrouvent au Super Bowl.' },
    { title: 'Super Bowl', body: 'Finale sur terrain neutre, avec son célèbre spectacle de la mi-temps. L’un des événements les plus regardés au monde.' },
  ],
  en: [
    { title: '17 games in 18 weeks', body: '2 conferences (AFC and NFC), 8 divisions of 4 teams. Each team gets one bye week.' },
    { title: '14 playoff teams', body: '7 per conference: the 4 division winners and 3 wild cards, seeded by record.' },
    { title: 'Wild Card', body: '6 games: 2 hosts 7, 3 hosts 6, 4 hosts 5. The No. 1 seed gets a bye.' },
    { title: 'Divisional', body: '4 games. The No. 1 seed enters and hosts the lowest remaining seed.' },
    { title: 'Conference championships', body: 'AFC and NFC title games: the two winners meet in the Super Bowl.' },
    { title: 'Super Bowl', body: 'A final at a neutral site, with its famous halftime show. One of the most-watched events in the world.' },
  ],
};
