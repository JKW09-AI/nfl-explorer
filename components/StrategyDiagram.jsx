import { DIAGRAMS, DIAGRAM_DATA } from '@/lib/strategies';

// Schéma d'une stratégie : attaque (ronds) en bas, défense (croix) en haut, tracés fléchés.
const STYLE = {
  pass: { stroke: '#FACC15', dash: null, head: true },
  run: { stroke: '#7fe0c0', dash: null, head: true },
  block: { stroke: '#ffffff', dash: null, bar: true },
  rush: { stroke: '#f87171', dash: null, head: true },
  read: { stroke: '#c4b5fd', dash: '3 4', head: true },
  fake: { stroke: '#7fe0c0', dash: '5 4', head: true },
  cover: { stroke: '#f59a9a', dash: '2 3', head: false },
  drop: { stroke: '#93C5FD', dash: '3 3', head: true },
  bite: { stroke: '#f87171', dash: '3 3', head: true },
};

function Fourth({ t }) {
  return (
    <>
      <line x1="0" x2="300" y1="150" y2="150" stroke="#3B82F6" strokeWidth="3" />
      <line x1="0" x2="300" y1="132" y2="132" stroke="#FACC15" strokeWidth="3" />
      <text x="296" y="128" textAnchor="end" fill="#FDE047" fontSize="9">4th &amp; 2</text>
      <ellipse cx="150" cy="156" rx="8" ry="5" fill="#8B4513" stroke="#fff" />
      <path d="M150 146 L150 100" stroke="#7fe0c0" strokeWidth="2.5" markerEnd="url(#fourth-run)" />
      <text x="150" y="92" textAnchor="middle" fill="#7fe0c0" fontSize="11" fontWeight="700">{t.go}</text>
      <path d="M142 152 Q 70 60 60 24" stroke="#FACC15" strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#fourth-pass)" />
      <text x="58" y="16" textAnchor="middle" fill="#FDE047" fontSize="11">{t.punt}</text>
      <path d="M158 152 Q 220 80 240 40" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#fourth-read)" />
      <text x="244" y="32" textAnchor="middle" fill="#c4b5fd" fontSize="11">{t.fg}</text>
      <text x="150" y="208" textAnchor="middle" fill="#DCE4F2" fontSize="10">{t.choice}</text>
    </>
  );
}

export default function StrategyDiagram({ id, notes, legend, fourth, title }) {
  const d = DIAGRAMS[id];
  const pre = `sd-${id}`;
  const used = new Set((d.paths || []).map(p => p.k));
  return (
    <figure className="figure strat-figure">
      <svg viewBox="0 0 300 240" role="img" aria-label={title}>
        <defs>
          {Object.entries(STYLE).map(([k, s]) => (
            <marker key={k} id={`${d.custom ? 'fourth' : pre}-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10z" fill={s.stroke} />
            </marker>
          ))}
          <marker id={`${pre}-bar`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M5 0 L5 10" stroke="#fff" strokeWidth="2.5" />
          </marker>
        </defs>
        <rect width="300" height="240" rx="6" fill="#1e541e" />
        {[12, 42, 72, 102, 162, 192, 222].map(y => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#fff" strokeOpacity="0.15" />)}
        {d.custom === 'fourth' ? <Fourth t={fourth} /> : (
          <>
            <line x1="0" x2="300" y1="132" y2="132" stroke="#3B82F6" strokeWidth="2" />
            {(d.zones || []).map(([cx, cy, rx, ry, k], i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={k === 'deep' ? '#3B82F6' : '#22d3ee'} fillOpacity={k === 'deep' ? 0.28 : 0.2} stroke={k === 'deep' ? '#93C5FD' : '#67e8f9'} strokeOpacity="0.6" />
            ))}
            {(d.paths || []).map((p, i) => {
              const s = STYLE[p.k];
              return <path key={i} d={p.d} fill="none" stroke={s.stroke} strokeWidth={p.k === 'block' ? 2 : 2.2} strokeDasharray={s.dash || undefined}
                strokeLinejoin="round" markerEnd={s.bar ? `url(#${pre}-bar)` : s.head ? `url(#${pre}-${p.k})` : undefined} />;
            })}
            {DIAGRAM_DATA.DEF[d.def]?.map(([x, y, l], i) => {
              const hl = d.hl?.includes(l);
              return (
                <g key={`d${i}`}>
                  <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={hl ? '#D4AF37' : '#f59a9a'}>✕</text>
                  <text x={x} y={y - 7} textAnchor="middle" fontSize="7" fill={hl ? '#D4AF37' : '#fbd0d0'}>{l}</text>
                </g>
              );
            })}
            {DIAGRAM_DATA.OFF[d.off]?.map(([x, y, l], i) => (
              <g key={`o${i}`}>
                <circle cx={x} cy={y} r="7" fill={l === 'QB' ? '#D4AF37' : '#cfd6e6'} stroke="#06091A" />
                <text x={x} y={y + 16} textAnchor="middle" fontSize="7" fill="#DCE4F2">{l === 'OL' ? '' : l}</text>
              </g>
            ))}
            {d.clock && (
              <g transform="translate(250 196)">
                <circle r="16" fill="#0C1428" stroke="#D4AF37" strokeWidth="2" />
                <path d="M0 -10 L0 0 L7 4" stroke="#D4AF37" strokeWidth="2" fill="none" />
              </g>
            )}
            {(d.notes || []).map(([x, y, k], i) => (
              <text key={`n${i}`} x={x} y={y} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff" stroke="#06091A" strokeWidth="3" paintOrder="stroke">{notes[k]}</text>
            ))}
          </>
        )}
      </svg>
      {!d.custom && (
        <figcaption className="strat-legend small">
          {[...used].map(k => (
            <span key={k}><i style={{ background: STYLE[k].stroke }} />{legend[k]}</span>
          ))}
          {d.zones && <span><i style={{ background: '#3B82F6' }} />{legend.zone}</span>}
        </figcaption>
      )}
    </figure>
  );
}
