import type { RegionId } from "./world";

/* One emblem per region. Each has its own visual character — an orb, a
 * rising arc, layered tiles, a dot field, rings, an organic form — but all
 * draw from the same palette, so they read as one world. Pure SVG. */

const S = 460;
const C = S / 2;

function Glow({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <radialGradient id={id} cx="38%" cy="32%" r="75%">
      <stop offset="0%" style={{ stopColor: from }} />
      <stop offset="55%" style={{ stopColor: to }} />
      <stop offset="100%" style={{ stopColor: "var(--color-ink)", stopOpacity: 0 }} />
    </radialGradient>
  );
}

export function RegionArt({ id }: { id: RegionId }) {
  const gid = `art-${id}`;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="h-auto w-full overflow-visible" aria-hidden>
      <defs>
        {id === "about" && <Glow id={gid} from="var(--color-accent)" to="var(--color-violet)" />}
        {id === "experience" && <Glow id={gid} from="var(--color-peach)" to="var(--color-champagne)" />}
        {id === "projects" && <Glow id={gid} from="var(--color-teal)" to="var(--color-accent-dim)" />}
        {id === "skills" && <Glow id={gid} from="var(--color-champagne)" to="var(--color-peach)" />}
        {id === "education" && <Glow id={gid} from="var(--color-teal)" to="var(--color-violet)" />}
        {id === "connect" && <Glow id={gid} from="var(--color-peach)" to="var(--color-accent)" />}
      </defs>

      {id === "about" && (
        <g>
          <circle cx={C} cy={C} r={180} fill={`url(#${gid})`} opacity={0.9} />
          <circle cx={C} cy={C} r={206} fill="none" stroke="var(--color-accent)" strokeOpacity={0.35} strokeWidth={1} />
          <circle cx={C} cy={C} r={228} fill="none" stroke="var(--color-accent)" strokeOpacity={0.15} strokeWidth={1} strokeDasharray="2 7" />
          <circle cx={C + 92} cy={C - 96} r={14} fill="var(--color-peach)" opacity={0.9} />
        </g>
      )}

      {id === "experience" && (
        <g fill="none" strokeLinecap="round">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${40 + i * 14} ${330 - i * 22} Q ${C} ${60 - i * 18} ${S - 40 - i * 14} ${330 - i * 22}`}
              stroke={i % 2 ? "var(--color-champagne)" : "var(--color-peach)"}
              strokeOpacity={0.9 - i * 0.14}
              strokeWidth={i === 0 ? 2.5 : 1.4}
            />
          ))}
          <circle cx={C} cy={C - 6} r={6} fill="var(--color-peach)" stroke="none" />
        </g>
      )}

      {id === "projects" && (
        <g style={{ mixBlendMode: "screen" }}>
          <rect x={70} y={110} width={220} height={150} rx={22} transform="rotate(-8 180 185)" fill="var(--color-teal)" opacity={0.5} />
          <rect x={150} y={150} width={220} height={150} rx={22} transform="rotate(5 260 225)" fill="var(--color-violet)" opacity={0.55} />
          <rect x={110} y={210} width={220} height={150} rx={22} transform="rotate(-2 220 285)" fill="var(--color-accent)" opacity={0.35} />
          <rect x={190} y={80} width={180} height={120} rx={20} transform="rotate(12 280 140)" fill="var(--color-peach)" opacity={0.4} />
        </g>
      )}

      {id === "skills" && (
        <g>
          {Array.from({ length: 7 }).flatMap((_, row) =>
            Array.from({ length: 7 }).map((__, col) => {
              const x = 80 + col * 50;
              const y = 80 + row * 50;
              const d = Math.hypot(x - C, y - C);
              if (d > 190) return null;
              const r = Math.max(1.6, 5.2 - d / 48);
              return <circle key={`${row}-${col}`} cx={x} cy={y} r={r} fill="var(--color-champagne)" opacity={0.95 - d / 260} />;
            }),
          )}
        </g>
      )}

      {id === "education" && (
        <g fill="none">
          <circle cx={C} cy={C} r={70} fill={`url(#${gid})`} stroke="none" opacity={0.9} />
          <circle cx={C} cy={C} r={120} stroke="var(--color-teal)" strokeOpacity={0.7} strokeWidth={1.2} />
          <circle cx={C} cy={C} r={170} stroke="var(--color-teal)" strokeOpacity={0.4} strokeWidth={1} strokeDasharray="6 8" />
          <circle cx={C} cy={C} r={214} stroke="var(--color-violet)" strokeOpacity={0.35} strokeWidth={1} />
        </g>
      )}

      {id === "connect" && (
        <g>
          <path
            d="M230 92 C 330 80, 390 160, 372 250 C 356 336, 292 388, 214 372 C 128 356, 84 292, 96 210 C 108 122, 152 102, 230 92 Z"
            fill={`url(#${gid})`}
            opacity={0.85}
          />
          <path d="M180 230 L 290 230 M 250 190 L 290 230 L 250 270" stroke="var(--color-ink)" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
