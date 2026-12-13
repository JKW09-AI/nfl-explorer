// Schéma de terrain par niveau (SVG statique, rendu côté serveur)
const GOLD = '#D4AF37';

function Pitch({ children, title }) {
  return (
    <svg viewBox="0 0 500 280" role="img" aria-label={title}>
      <rect width="500" height="280" fill="#1a4a1a" rx="6" />
      <rect x="40" width="420" height="280" fill="#1e541e" />
      {[40, 82, 124, 166, 208, 250, 292, 334, 376, 418, 460].map(x => (
        <line key={x} x1={x} y1="0" x2={x} y2="280" stroke="white" strokeOpacity="0.25" />
      ))}
      <rect x="0" width="40" height="280" fill="#8a1c1c" opacity="0.7" />
      <rect x="460" width="40" height="280" fill="#13407a" opacity="0.7" />
      <text x="20" y="140" fill="white" fontSize="10" textAnchor="middle" transform="rotate(-90,20,140)">END ZONE</text>
      <text x="480" y="140" fill="white" fontSize="10" textAnchor="middle" transform="rotate(90,480,140)">END ZONE</text>
      {children}
    </svg>
  );
}

const dot = (x, y, fill, r = 7) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />;

export default function Field({ level, title }) {
  if (level === 'beginner') {
    return (
      <Pitch title={title}>
        <line x1="250" y1="20" x2="250" y2="260" stroke={GOLD} strokeDasharray="5 5" />
        <text x="256" y="32" fill={GOLD} fontSize="11">LINE OF SCRIMMAGE</text>
        {[110, 125, 140, 155, 170].map(y => dot(238, y, '#cfd6e6', 6))}
        <text x="226" y="100" fill="#cfd6e6" fontSize="10">OL</text>
        {dot(222, 140, GOLD, 8)}
        <text x="200" y="128" fill={GOLD} fontSize="11">QB</text>
        {dot(196, 140, '#7fe0c0')}
        <text x="170" y="160" fill="#7fe0c0" fontSize="11">RB</text>
        {[45, 235].map(y => dot(238, y, '#7fe0c0'))}
        <text x="212" y="66" fill="#7fe0c0" fontSize="11">WR</text>
        {[117, 133, 148, 164].map(y => dot(262, y, '#f59a9a', 6))}
        {[100, 180].map(y => dot(292, y, '#f59a9a'))}
        {[45, 235].map(y => dot(270, y, '#f59a9a'))}
        <text x="300" y="144" fill="#f59a9a" fontSize="11">DÉFENSE · DEFENSE</text>
        <text x="60" y="270" fill="white" fontSize="10" opacity="0.8">ATTAQUE · OFFENSE →</text>
      </Pitch>
    );
  }
  if (level === 'intermediate') {
    return (
      <Pitch title={title}>
        <line x1="250" y1="20" x2="250" y2="260" stroke={GOLD} strokeDasharray="5 5" />
        <text x="140" y="24" fill="white" fontSize="11" opacity="0.8">SHOTGUN</text>
        {[110, 125, 140, 155, 170].map(y => dot(238, y, '#cfd6e6', 6))}
        {dot(200, 140, GOLD, 8)}
        <text x="186" y="126" fill={GOLD} fontSize="11">QB</text>
        {dot(200, 165, '#7fe0c0')}
        {[40, 70, 210, 240].map(y => dot(238, y, '#7fe0c0'))}
        <text x="252" y="44" fill="#7fe0c0" fontSize="11">WR</text>
        {[117, 133, 148, 164].map(y => dot(262, y, '#f59a9a', 6))}
        {[110, 140, 170].map(y => dot(290, y, '#f59a9a'))}
        <text x="300" y="194" fill="#f59a9a" fontSize="11">4-3</text>
        {[40, 240].map(y => dot(268, y, '#f59a9a'))}
        {[100, 180].map(y => dot(380, y, '#f59a9a'))}
        <text x="390" y="104" fill="#f59a9a" fontSize="11">S</text>
      </Pitch>
    );
  }
  return (
    <Pitch title={title}>
      <line x1="250" y1="20" x2="250" y2="260" stroke={GOLD} strokeDasharray="5 5" />
      <text x="140" y="24" fill="white" fontSize="11" opacity="0.8">RPO</text>
      {[110, 125, 140, 155, 170].map(y => dot(238, y, '#cfd6e6', 6))}
      {dot(205, 140, GOLD, 8)}
      {dot(205, 165, '#7fe0c0')}
      {[35, 65, 215, 245].map(y => dot(238, y, '#7fe0c0'))}
      <path d="M205 165 Q 230 190 300 200" stroke="#ffe066" strokeWidth="2" fill="none" strokeDasharray="5 4" />
      <text x="304" y="204" fill="#ffe066" fontSize="11">RUN ?</text>
      <path d="M205 140 Q 260 80 330 70" stroke="#9fd3ff" strokeWidth="2" fill="none" strokeDasharray="5 4" />
      <text x="334" y="68" fill="#9fd3ff" fontSize="11">PASS ?</text>
      {dot(290, 120, '#f59a9a')}
      <text x="276" y="108" fill="#f59a9a" fontSize="10">LB lu / read</text>
    </Pitch>
  );
}
