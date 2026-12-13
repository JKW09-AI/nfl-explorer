// Carte des États-Unis avec les 32 franchises (rendue au build, sans JavaScript côté navigateur)
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import us from 'us-atlas/states-10m.json';

const W = 975, H = 610;
const projection = geoAlbersUsa().scale(1300).translate([W / 2, H / 2]);
const path = geoPath(projection);
const nation = path(feature(us, us.objects.nation));
const borders = path(mesh(us, us.objects.states, (a, b) => a !== b));

// Décalages pour les équipes qui partagent un stade
const OFFSET = { NYJ: [-15, 6], NYG: [15, -6], LAC: [-15, 6], LAR: [15, -6] };

export default function TeamMap({ teams, lang, label }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <path d={nation} fill="#0f2040" stroke="#2a4170" strokeWidth="1" />
      <path d={borders} fill="none" stroke="#1f335c" strokeWidth="0.6" />
      {teams.map(t => {
        const p = projection([t.lon, t.lat]);
        if (!p) return null;
        const [dx, dy] = OFFSET[t.id] || [0, 0];
        const x = p[0] + dx, y = p[1] + dy;
        return (
          <a key={t.id} href={`/${lang}/equipes/${t.slug}/`}>
            <title>{t.name}</title>
            <circle cx={x} cy={y} r="15" fill={t.colors[0]} stroke={t.colors[1]} strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" style={{ fontFamily: 'var(--display)' }}>{t.id}</text>
          </a>
        );
      })}
    </svg>
  );
}
