// Les postes : textes FR/EN et coordonnées sur le terrain (SVG vertical 340 x 420, l'attaque monte vers le haut).
// Gabarits indicatifs : moyennes approximatives observées en NFL, chaque joueur est différent.

export const VIEWS = ['offense', 'defense', 'special'];

// Placement de chaque joueur. key = poste décrit plus bas.
export const FORMATIONS = {
  // Attaque en I-formation : 2 WR, 1 TE, FB, RB.
  offense: [
    { key: 'wr', x: 28, y: 246, l: 'WR' }, { key: 'ot', x: 110, y: 246, l: 'LT' }, { key: 'og', x: 140, y: 246, l: 'LG' },
    { key: 'c', x: 170, y: 246, l: 'C' }, { key: 'og', x: 200, y: 246, l: 'RG' }, { key: 'ot', x: 230, y: 246, l: 'RT' },
    { key: 'te', x: 262, y: 246, l: 'TE' }, { key: 'wr', x: 310, y: 262, l: 'WR' }, { key: 'qb', x: 170, y: 270, l: 'QB' },
    { key: 'fb', x: 170, y: 302, l: 'FB' }, { key: 'rb', x: 170, y: 334, l: 'RB' },
  ],
  // Défense de base 4-3.
  defense: [
    { key: 'cb', x: 28, y: 204, l: 'CB' }, { key: 'de', x: 98, y: 222, l: 'DE' }, { key: 'dt', x: 154, y: 222, l: 'DT' },
    { key: 'dt', x: 192, y: 222, l: 'DT' }, { key: 'de', x: 250, y: 222, l: 'DE' }, { key: 'cb', x: 310, y: 204, l: 'CB' },
    { key: 'olb', x: 108, y: 184, l: 'OLB' }, { key: 'mlb', x: 170, y: 178, l: 'MLB' }, { key: 'olb', x: 244, y: 184, l: 'OLB' },
    { key: 'fs', x: 132, y: 112, l: 'FS' }, { key: 'ss', x: 226, y: 128, l: 'SS' },
  ],
  // Équipes spéciales : unité de punt (en bas) face au retourneur adverse (en haut), plus l'unité de field goal décrite à part.
  special: [
    { key: 'gun', x: 28, y: 246, l: 'G' }, { key: 'ls', x: 170, y: 246, l: 'LS' }, { key: 'gun', x: 310, y: 246, l: 'G' },
    { key: 'pp', x: 170, y: 286, l: 'PP' }, { key: 'p', x: 170, y: 340, l: 'P' }, { key: 'ret', x: 170, y: 96, l: 'PR' },
  ],
};
// Unité de field goal : long snapper, holder à ~7 yards, kicker juste derrière.
FORMATIONS.fg = [
  { key: 'ls', x: 170, y: 246, l: 'LS' }, { key: 'h', x: 170, y: 300, l: 'H' }, { key: 'k', x: 186, y: 330, l: 'K' },
];
// Joueurs sans rôle propre dans ces unités (bloqueurs), dessinés en gris.
export const FILLERS = {
  special: [[110, 246], [140, 246], [200, 246], [230, 246], [140, 270], [200, 270]],
  fg: [[80, 252], [110, 246], [140, 246], [200, 246], [230, 246], [260, 252], [56, 262], [284, 262]],
};
export const unitOf = key => (key === 'k' || key === 'h' ? 'fg' : 'special');

const P = {
  fr: {
    qb: { name: 'Quarterback', abbr: 'QB', group: 'Attaque', role: 'Le chef d’orchestre. Il reçoit le ballon à chaque action, annonce le jeu, lit la défense et décide : passer, donner le ballon au coureur ou courir lui-même.', profile: '~1,90 m, ~100 kg', skills: 'Précision, vision du jeu, sang-froid sous la pression, leadership', legend: 'Tom Brady (Patriots, Buccaneers), 7 Super Bowls' },
    rb: { name: 'Running Back', abbr: 'RB', group: 'Attaque', role: 'Le coureur principal. Il reçoit le ballon du QB et cherche une ouverture dans la défense. Il attrape aussi des passes courtes et aide à protéger le QB.', profile: '~1,80 m, ~95 kg', skills: 'Accélération, équilibre, changements d’appuis, résistance aux chocs', legend: 'Barry Sanders (Lions)' },
    fb: { name: 'Fullback', abbr: 'FB', group: 'Attaque', role: 'Bloqueur placé devant le RB. Il ouvre le chemin en percutant le premier défenseur. Poste devenu rare : beaucoup d’équipes n’en alignent plus.', profile: '~1,83 m, ~110 kg', skills: 'Puissance, courage, technique de blocage', legend: 'Larry Csonka (Dolphins)' },
    wr: { name: 'Wide Receiver', abbr: 'WR', group: 'Attaque', role: 'Le receveur écarté. Il court un tracé précis (route) pour se démarquer et attraper les passes. Le « slot receiver » joue plus près de la ligne, à l’intérieur.', profile: '~1,85 m, ~90 kg', skills: 'Vitesse, mains sûres, précision des tracés', legend: 'Jerry Rice (49ers), recordman des yards en réception' },
    te: { name: 'Tight End', abbr: 'TE', group: 'Attaque', role: 'Hybride entre bloqueur et receveur, placé au bout de la ligne. Il bloque comme un lineman ou part en passe : la défense ne sait jamais lequel des deux.', profile: '~1,96 m, ~115 kg', skills: 'Polyvalence, puissance, mains sûres', legend: 'Rob Gronkowski (Patriots, Buccaneers)' },
    c: { name: 'Center', abbr: 'C', group: 'Attaque · ligne offensive', role: 'Au centre de la ligne, il lance chaque action par le snap. Il annonce aussi les blocages de la ligne selon la défense en face.', profile: '~1,91 m, ~140 kg', skills: 'Intelligence de jeu, communication, force', legend: 'Mike Webster (Steelers)' },
    og: { name: 'Guard', abbr: 'OG', group: 'Attaque · ligne offensive', role: 'De part et d’autre du center. Ils ouvrent des brèches pour la course et bloquent les defensive tackles qui foncent sur le QB.', profile: '~1,93 m, ~145 kg', skills: 'Force brute, appuis, technique de mains', legend: 'Larry Allen (Cowboys)' },
    ot: { name: 'Offensive Tackle', abbr: 'OT', group: 'Attaque · ligne offensive', role: 'Aux extrémités de la ligne. Ils affrontent les pass rushers les plus rapides. Le left tackle protège le côté que le QB droitier ne voit pas : c’est souvent un des joueurs les mieux payés.', profile: '~1,96 m, ~145 kg', skills: 'Longs bras, jeu de jambes, équilibre', legend: 'Anthony Muñoz (Bengals)' },
    de: { name: 'Defensive End', abbr: 'DE', group: 'Défense · ligne défensive', role: 'Aux extrémités de la ligne défensive. Mission prioritaire : atteindre le QB (le sack) et empêcher la course de contourner la ligne par l’extérieur.', profile: '~1,95 m, ~120 kg', skills: 'Explosivité au départ, vitesse, technique de contournement', legend: 'Reggie White (Eagles, Packers)' },
    dt: { name: 'Defensive Tackle', abbr: 'DT', group: 'Défense · ligne défensive', role: 'Au centre de la ligne défensive, face aux guards et au center. Il bouche le milieu contre la course et pousse au cœur de la poche. Le « nose tackle » se place pile face au center.', profile: '~1,91 m, ~140 kg', skills: 'Force, centre de gravité bas, ténacité', legend: 'Aaron Donald (Rams)' },
    olb: { name: 'Outside Linebacker', abbr: 'OLB', group: 'Défense · linebackers', role: 'Sur les côtés, derrière la ligne. Selon l’appel, il charge le QB, plaque le coureur ou couvre le tight end et le running back.', profile: '~1,90 m, ~110 kg', skills: 'Polyvalence, vitesse, plaquage', legend: 'Lawrence Taylor (Giants)' },
    mlb: { name: 'Middle Linebacker', abbr: 'MLB', group: 'Défense · linebackers', role: 'Le « quarterback de la défense ». Il reçoit l’appel du coach, organise les placements et plaque partout sur le terrain.', profile: '~1,88 m, ~110 kg', skills: 'Lecture du jeu, leadership, plaquage', legend: 'Ray Lewis (Ravens)' },
    cb: { name: 'Cornerback', abbr: 'CB', group: 'Défense · arrière-garde', role: 'Face aux wide receivers. Il les suit ou couvre une zone pour empêcher les réceptions, et peut intercepter le ballon.', profile: '~1,83 m, ~88 kg', skills: 'Vitesse, réactivité, jeu de jambes en reculant', legend: 'Deion Sanders (Cowboys, 49ers…)' },
    fs: { name: 'Free Safety', abbr: 'FS', group: 'Défense · arrière-garde', role: 'Le dernier rempart, très en profondeur. Il lit le QB, vient en aide sur les passes longues et ne doit jamais se faire dépasser.', profile: '~1,83 m, ~92 kg', skills: 'Lecture du jeu, vitesse, instinct pour l’interception', legend: 'Ed Reed (Ravens)' },
    ss: { name: 'Strong Safety', abbr: 'SS', group: 'Défense · arrière-garde', role: 'Safety placé du côté fort de l’attaque (celui du tight end). Plus proche de la ligne que le free safety, il aide beaucoup contre la course.', profile: '~1,83 m, ~95 kg', skills: 'Plaquage, polyvalence, agressivité', legend: 'Troy Polamalu (Steelers)' },
    nb: { name: 'Nickel Back', abbr: 'NB', group: 'Défense · variante', role: 'Un 5e defensive back qui remplace un linebacker face aux attaques à 3 receveurs. Il couvre le slot receiver. La défense « nickel » est aujourd’hui la plus jouée en NFL.', profile: '~1,80 m, ~88 kg', skills: 'Vivacité, couverture à l’intérieur, plaquage', legend: '' },
    k: { name: 'Kicker', abbr: 'K', group: 'Équipes spéciales', role: 'Il tire les field goals, les extra points et les coups d’envoi. Un match serré se joue souvent sur son pied.', profile: '~1,85 m, ~90 kg', skills: 'Précision, régularité, nerfs solides', legend: 'Adam Vinatieri (Patriots, Colts)' },
    p: { name: 'Punter', abbr: 'P', group: 'Équipes spéciales', role: 'Au 4e down, il dégage le ballon au pied le plus loin possible, ou le fait tomber près de l’en-but adverse.', profile: '~1,88 m, ~95 kg', skills: 'Puissance, temps de vol du ballon, précision', legend: 'Ray Guy (Raiders)' },
    ls: { name: 'Long Snapper', abbr: 'LS', group: 'Équipes spéciales', role: 'Spécialiste du snap long : il envoie le ballon au punter (environ 14 yards) ou au holder du field goal, vite et sans erreur.', profile: '~1,88 m, ~110 kg', skills: 'Précision, régularité absolue', legend: '' },
    h: { name: 'Holder', abbr: 'H', group: 'Équipes spéciales', role: 'Sur les field goals, il attrape le snap et pose le ballon au sol, lacets tournés vers l’avant, pour le kicker. Souvent le punter lui-même.', profile: 'Souvent le punter', skills: 'Mains sûres, rapidité', legend: '' },
    ret: { name: 'Kick / Punt Returner', abbr: 'KR / PR', group: 'Équipes spéciales', role: 'Il attrape les coups de pied adverses et remonte le terrain, voire marque. Un bon retour change la position de départ de toute l’attaque.', profile: '~1,80 m, ~88 kg', skills: 'Vitesse, vision, mains sûres sous pression', legend: 'Devin Hester (Bears)' },
    gun: { name: 'Gunner', abbr: 'G', group: 'Équipes spéciales', role: 'Écarté sur le côté lors des punts, il sprinte dès le snap pour plaquer le retourneur avant qu’il ne prenne de la vitesse.', profile: '~1,83 m, ~90 kg', skills: 'Vitesse, esquive des bloqueurs, plaquage', legend: 'Matthew Slater (Patriots)' },
    pp: { name: 'Personal Protector', abbr: 'PP', group: 'Équipes spéciales', role: 'Placé entre la ligne et le punter, il annonce les protections et bloque le joueur qui tente de contrer le punt.', profile: '~1,88 m, ~105 kg', skills: 'Lecture, communication, blocage', legend: '' },
  },
  en: {
    qb: { name: 'Quarterback', abbr: 'QB', group: 'Offense', role: 'The conductor. He gets the ball on every play, calls the play, reads the defense and decides: throw, hand off or run himself.', profile: '~6\'3", ~220 lb', skills: 'Accuracy, vision, poise under pressure, leadership', legend: 'Tom Brady (Patriots, Buccaneers), 7 Super Bowls' },
    rb: { name: 'Running Back', abbr: 'RB', group: 'Offense', role: 'The main ball carrier. He takes the handoff and looks for a crease in the defense. He also catches short passes and helps protect the QB.', profile: '~5\'11", ~210 lb', skills: 'Burst, balance, cutting ability, toughness', legend: 'Barry Sanders (Lions)' },
    fb: { name: 'Fullback', abbr: 'FB', group: 'Offense', role: 'A lead blocker in front of the RB who clears the way by hitting the first defender. Now rare: many teams no longer use one.', profile: '~6\'0", ~245 lb', skills: 'Power, courage, blocking technique', legend: 'Larry Csonka (Dolphins)' },
    wr: { name: 'Wide Receiver', abbr: 'WR', group: 'Offense', role: 'Split out wide, he runs a precise route to get open and catch passes. The slot receiver lines up inside, closer to the line.', profile: '~6\'1", ~200 lb', skills: 'Speed, reliable hands, route precision', legend: 'Jerry Rice (49ers), all-time receiving yards leader' },
    te: { name: 'Tight End', abbr: 'TE', group: 'Offense', role: 'Half blocker, half receiver, lined up at the end of the line. He blocks like a lineman or runs a route: the defense never knows which.', profile: '~6\'5", ~255 lb', skills: 'Versatility, power, reliable hands', legend: 'Rob Gronkowski (Patriots, Buccaneers)' },
    c: { name: 'Center', abbr: 'C', group: 'Offense · offensive line', role: 'In the middle of the line, he starts every play with the snap. He also calls the line’s blocking assignments against the defense in front.', profile: '~6\'3", ~310 lb', skills: 'Football IQ, communication, strength', legend: 'Mike Webster (Steelers)' },
    og: { name: 'Guard', abbr: 'OG', group: 'Offense · offensive line', role: 'On each side of the center. Guards open holes for the run and block the defensive tackles rushing the QB.', profile: '~6\'4", ~315 lb', skills: 'Raw strength, footwork, hand technique', legend: 'Larry Allen (Cowboys)' },
    ot: { name: 'Offensive Tackle', abbr: 'OT', group: 'Offense · offensive line', role: 'At the ends of the line, facing the fastest pass rushers. The left tackle protects a right-handed QB’s blind side and is often among the best-paid players.', profile: '~6\'5", ~315 lb', skills: 'Long arms, footwork, balance', legend: 'Anthony Muñoz (Bengals)' },
    de: { name: 'Defensive End', abbr: 'DE', group: 'Defense · defensive line', role: 'At the ends of the defensive line. Top priority: get to the QB (the sack) and keep runs from bouncing outside.', profile: '~6\'4", ~265 lb', skills: 'Get-off, speed, pass-rush moves', legend: 'Reggie White (Eagles, Packers)' },
    dt: { name: 'Defensive Tackle', abbr: 'DT', group: 'Defense · defensive line', role: 'In the middle of the defensive line, against the guards and center. He clogs the middle against the run and collapses the pocket. A nose tackle lines up right over the center.', profile: '~6\'3", ~310 lb', skills: 'Strength, low center of gravity, motor', legend: 'Aaron Donald (Rams)' },
    olb: { name: 'Outside Linebacker', abbr: 'OLB', group: 'Defense · linebackers', role: 'On the edges behind the line. Depending on the call, he rushes the QB, tackles the runner or covers the tight end and running back.', profile: '~6\'2", ~240 lb', skills: 'Versatility, speed, tackling', legend: 'Lawrence Taylor (Giants)' },
    mlb: { name: 'Middle Linebacker', abbr: 'MLB', group: 'Defense · linebackers', role: 'The “quarterback of the defense”. He gets the call from the coach, sets the alignment and makes tackles all over the field.', profile: '~6\'2", ~240 lb', skills: 'Reading plays, leadership, tackling', legend: 'Ray Lewis (Ravens)' },
    cb: { name: 'Cornerback', abbr: 'CB', group: 'Defense · secondary', role: 'Across from the wide receivers. He follows them or covers a zone to stop catches, and can intercept the ball.', profile: '~6\'0", ~195 lb', skills: 'Speed, reaction time, backpedal footwork', legend: 'Deion Sanders (Cowboys, 49ers…)' },
    fs: { name: 'Free Safety', abbr: 'FS', group: 'Defense · secondary', role: 'The last line of defense, lined up deep. He reads the QB, helps on deep passes and must never be beaten over the top.', profile: '~6\'0", ~205 lb', skills: 'Reading the QB, range, ball skills', legend: 'Ed Reed (Ravens)' },
    ss: { name: 'Strong Safety', abbr: 'SS', group: 'Defense · secondary', role: 'Safety on the offense’s strong side (the tight end’s). Closer to the line than the free safety, he helps a lot against the run.', profile: '~6\'0", ~210 lb', skills: 'Tackling, versatility, physicality', legend: 'Troy Polamalu (Steelers)' },
    nb: { name: 'Nickel Back', abbr: 'NB', group: 'Defense · variant', role: 'A fifth defensive back who replaces a linebacker against three-receiver sets and covers the slot. Nickel is now the most-used defense in the NFL.', profile: '~5\'11", ~195 lb', skills: 'Quickness, inside coverage, tackling', legend: '' },
    k: { name: 'Kicker', abbr: 'K', group: 'Special teams', role: 'He kicks field goals, extra points and kickoffs. Close games are often decided by his leg.', profile: '~6\'1", ~200 lb', skills: 'Accuracy, consistency, nerves of steel', legend: 'Adam Vinatieri (Patriots, Colts)' },
    p: { name: 'Punter', abbr: 'P', group: 'Special teams', role: 'On 4th down, he kicks the ball as far as possible, or pins it near the opponent’s goal line.', profile: '~6\'2", ~210 lb', skills: 'Leg power, hang time, placement', legend: 'Ray Guy (Raiders)' },
    ls: { name: 'Long Snapper', abbr: 'LS', group: 'Special teams', role: 'A snapping specialist: he fires the ball to the punter (about 14 yards back) or to the field-goal holder, fast and error-free.', profile: '~6\'2", ~240 lb', skills: 'Accuracy, total consistency', legend: '' },
    h: { name: 'Holder', abbr: 'H', group: 'Special teams', role: 'On field goals, he catches the snap and sets the ball down, laces forward, for the kicker. Often the punter himself.', profile: 'Often the punter', skills: 'Soft hands, speed', legend: '' },
    ret: { name: 'Kick / Punt Returner', abbr: 'KR / PR', group: 'Special teams', role: 'He catches the opponent’s kicks and runs them back, sometimes for a score. A good return changes where the whole offense starts.', profile: '~5\'11", ~195 lb', skills: 'Speed, vision, sure hands under pressure', legend: 'Devin Hester (Bears)' },
    gun: { name: 'Gunner', abbr: 'G', group: 'Special teams', role: 'Split wide on punts, he sprints downfield at the snap to tackle the returner before he gets going.', profile: '~6\'0", ~200 lb', skills: 'Speed, beating blockers, tackling', legend: 'Matthew Slater (Patriots)' },
    pp: { name: 'Personal Protector', abbr: 'PP', group: 'Special teams', role: 'Lined up between the line and the punter, he calls the protection and blocks anyone trying to block the punt.', profile: '~6\'2", ~230 lb', skills: 'Reading, communication, blocking', legend: '' },
  },
};

// Ordre d'affichage par vue (les postes sans point sur le terrain sont listés en fin de vue).
export const ORDER = {
  offense: ['qb', 'rb', 'fb', 'wr', 'te', 'c', 'og', 'ot'],
  defense: ['de', 'dt', 'olb', 'mlb', 'cb', 'fs', 'ss', 'nb'],
  special: ['k', 'h', 'ls', 'p', 'pp', 'gun', 'ret'],
};

export const getPositions = lang => P[lang];
