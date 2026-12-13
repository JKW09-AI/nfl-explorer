// Tableau des playoffs (format à 14 équipes), rendu côté serveur
const C = { gold: '#D4AF37', text: '#DCE4F2', muted: '#9aa8c2', line: '#3a5285', afc: '#7fb0ff', nfc: '#7fe0a0' };

const L = {
  fr: { cols: ['WILD CARD', 'DIVISIONAL', 'FINALE', 'SUPER BOWL'], bye: '1 : exempté', div1: '1 contre le moins bien classé', div2: 'Les 2 autres vainqueurs', final: c => `Finale ${c}`, sb: 'Terrain neutre' },
  en: { cols: ['WILD CARD', 'DIVISIONAL', 'CHAMPIONSHIP', 'SUPER BOWL'], bye: '1: bye', div1: '1 vs lowest remaining seed', div2: 'The other 2 winners', final: c => `${c} Championship`, sb: 'Neutral site' },
};

function Box({ x, y, w, h = 30, label, color, dim }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={color} fillOpacity={dim ? 0.04 : 0.12} stroke={color} strokeOpacity={dim ? 0.3 : 0.7} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="12" fill={dim ? C.muted : C.text}>{label}</text>
    </g>
  );
}

function Conference({ conf, y0, color, l }) {
  const wc = ['2 vs 7', '3 vs 6', '4 vs 5'];
  return (
    <g>
      <text x="10" y={y0 - 10} fontSize="13" fontWeight="700" fill={color}>{conf}</text>
      <Box x={10} y={y0} w={150} label={l.bye} color={color} dim />
      {wc.map((m, i) => <Box key={m} x={10} y={y0 + 40 * (i + 1)} w={150} label={m} color={color} />)}
      <Box x={200} y={y0 + 20} w={190} label={l.div1} color={color} />
      <Box x={200} y={y0 + 100} w={190} label={l.div2} color={color} />
      <Box x={430} y={y0 + 60} w={140} label={l.final(conf)} color={color} />
      <g stroke={C.line} fill="none">
        <path d={`M160 ${y0 + 15}H180V${y0 + 35}H200`} />
        <path d={`M160 ${y0 + 55}H180V${y0 + 115}H200`} />
        <path d={`M160 ${y0 + 95}H180`} />
        <path d={`M160 ${y0 + 135}H180V${y0 + 115}`} />
        <path d={`M390 ${y0 + 35}H410V${y0 + 75}H430`} />
        <path d={`M390 ${y0 + 115}H410V${y0 + 75}`} />
      </g>
    </g>
  );
}

export default function Bracket({ lang }) {
  const l = L[lang];
  return (
    <svg viewBox="0 0 720 430" role="img" aria-label="Playoffs NFL">
      {l.cols.map((c, i) => (
        <text key={c} x={[85, 295, 500, 650][i]} y="18" textAnchor="middle" fontSize="11" letterSpacing="1" fill={C.gold}>{c}</text>
      ))}
      <Conference conf="AFC" y0={50} color={C.afc} l={l} />
      <Conference conf="NFC" y0={250} color={C.nfc} l={l} />
      <g stroke={C.line} fill="none">
        <path d="M570 125H600V200H595" />
        <path d="M570 325H600V230" />
        <path d="M600 215H590" />
      </g>
      <rect x="590" y="190" width="120" height="50" rx="8" fill={C.gold} fillOpacity="0.15" stroke={C.gold} />
      <text x="650" y="212" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.gold}>SUPER BOWL</text>
      <text x="650" y="230" textAnchor="middle" fontSize="11" fill={C.muted}>{l.sb}</text>
    </svg>
  );
}
