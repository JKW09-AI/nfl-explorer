// Schémas simples des leçons « Je découvre » (SVG, pas d'images externes).
const L = {
  fr: {
    downs: { title: 'Avancer par paliers de 10 yards', los: 'Ligne de mêlée', first: 'Ligne du first down', gain: '10 yards à gagner en 4 essais' },
    scorebug: { title: 'Le bandeau télé, décodé', score: 'Score', quarter: 'Quart-temps et chrono', down: 'Down et distance', clock: 'Play clock', timeouts: 'Temps morts restants' },
    season: { title: 'De septembre à février', steps: [['272 matchs', 'Saison régulière', 'sept. → janv.'], ['14 équipes', 'Playoffs', 'janvier'], ['2 équipes', 'Super Bowl', '14 février 2027']] },
  },
  en: {
    downs: { title: 'Moving forward 10 yards at a time', los: 'Line of scrimmage', first: 'First-down line', gain: '10 yards to gain in 4 tries' },
    scorebug: { title: 'The TV score bar, decoded', score: 'Score', quarter: 'Quarter and game clock', down: 'Down and distance', clock: 'Play clock', timeouts: 'Timeouts left' },
    season: { title: 'From September to February', steps: [['272 games', 'Regular season', 'Sept. → Jan.'], ['14 teams', 'Playoffs', 'January'], ['2 teams', 'Super Bowl', 'Feb. 14, 2027']] },
  },
};

function Downs({ t }) {
  return (
    <svg viewBox="0 0 360 170" role="img" aria-label={t.title}>
      <rect x="0" y="20" width="360" height="110" rx="6" fill="#1D5A2C" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={30 + i * 50} y1="20" x2={30 + i * 50} y2="130" stroke="#fff" strokeOpacity="0.35" />)}
      <line x1="105" y1="20" x2="105" y2="130" stroke="#3B82F6" strokeWidth="4" />
      <line x1="255" y1="20" x2="255" y2="130" stroke="#FACC15" strokeWidth="4" />
      <ellipse cx="105" cy="75" rx="9" ry="5.5" fill="#8B4513" stroke="#fff" strokeWidth="1" />
      <path d="M118 75 H244" stroke="#fff" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr)" />
      <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#fff" /></marker></defs>
      <text x="180" y="66" textAnchor="middle" fill="#fff" fontSize="11">{t.gain}</text>
      <text x="105" y="150" textAnchor="middle" fill="#93C5FD" fontSize="11">{t.los}</text>
      <text x="255" y="150" textAnchor="middle" fill="#FDE047" fontSize="11">{t.first}</text>
    </svg>
  );
}

function ScoreBug({ t }) {
  return (
    <svg viewBox="0 0 360 190" role="img" aria-label={t.title}>
      <rect x="10" y="30" width="340" height="44" rx="6" fill="#0C1428" stroke="#D4AF37" />
      <rect x="10" y="30" width="62" height="44" rx="6" fill="#1E3A8A" />
      <text x="41" y="58" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">AAA</text>
      <text x="92" y="59" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">21</text>
      <rect x="112" y="30" width="62" height="44" fill="#7F1D1D" />
      <text x="143" y="58" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">BBB</text>
      <text x="194" y="59" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">17</text>
      <text x="250" y="58" textAnchor="middle" fill="#DCE4F2" fontSize="13">4th 2:14</text>
      <text x="316" y="58" textAnchor="middle" fill="#FACC15" fontSize="13" fontWeight="700">3rd &amp; 4</text>
      {[0, 1].map(i => <circle key={i} cx={30 + i * 10} cy="68" r="2.5" fill="#FACC15" />)}
      {[0, 1, 2].map(i => <circle key={i} cx={130 + i * 10} cy="68" r="2.5" fill="#FACC15" />)}
      <rect x="290" y="82" width="52" height="22" rx="4" fill="#C8102E" />
      <text x="316" y="98" textAnchor="middle" fill="#fff" fontSize="12">:24</text>
      <g fontSize="10" fill="#9FB0CC" stroke="none">
        <path d="M92 26 V14" stroke="#9FB0CC" /><text x="92" y="10" textAnchor="middle">{t.score}</text>
        <path d="M316 26 V14" stroke="#9FB0CC" /><text x="350" y="10" textAnchor="end">{t.down}</text>
        <path d="M35 74 V146" stroke="#9FB0CC" /><text x="12" y="160">{t.timeouts}</text>
        <path d="M250 74 V112 H205 V146" stroke="#9FB0CC" fill="none" /><text x="205" y="160" textAnchor="middle">{t.quarter}</text>
        <path d="M316 104 V146" stroke="#9FB0CC" /><text x="350" y="160" textAnchor="end">{t.clock}</text>
      </g>
    </svg>
  );
}

function Season({ t }) {
  return (
    <svg viewBox="0 0 360 150" role="img" aria-label={t.title}>
      {t.steps.map(([big, label, when], i) => {
        const x = 10 + i * 120;
        const w = 100 - i * 18;
        return (
          <g key={label}>
            <rect x={x + (100 - w) / 2} y={20 + i * 9} width={w} height={90 - i * 18} rx="8" fill={i === 2 ? '#D4AF37' : '#0C1428'} stroke="#D4AF37" />
            <text x={x + 50} y="60" textAnchor="middle" fill={i === 2 ? '#06091A' : '#fff'} fontSize="13" fontWeight="700">{big}</text>
            <text x={x + 50} y="78" textAnchor="middle" fill={i === 2 ? '#06091A' : '#DCE4F2'} fontSize="10">{label}</text>
            <text x={x + 50} y="135" textAnchor="middle" fill="#9FB0CC" fontSize="10">{when}</text>
            {i < 2 && <path d={`M${x + 103} 65 H${x + 117}`} stroke="#D4AF37" strokeWidth="2" />}
          </g>
        );
      })}
    </svg>
  );
}

export default function LessonFigure({ kind, lang }) {
  const t = L[lang][kind];
  const Fig = { downs: Downs, scorebug: ScoreBug, season: Season }[kind];
  if (!Fig) return null;
  return (
    <figure className="figure lesson-figure">
      <Fig t={t} />
      <figcaption className="muted">{t.title}</figcaption>
    </figure>
  );
}
