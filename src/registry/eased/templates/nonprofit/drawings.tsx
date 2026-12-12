/**
 * The template's scenes, drawn in the same manner as art.tsx: bold flat shapes in the sea, the
 * sun, the water and paper, no outlines. People are figures, never faces; each project, way to
 * give and way in has its own scene. All decoration, hidden from screen readers; the words beside
 * each say what it shows. Colours come from the `--nf-*` tokens, so every scene follows the theme.
 */

const SEA = "var(--nf-sea)";
const DEEP = "var(--nf-sea-deep)";
const SUN = "var(--nf-sun)";
const WATER = "var(--nf-water)";
const PAPER = "var(--nf-jar)";
const INK = "var(--nf-ink)";

/** A person, shoulders up: a paper head and a rounded body in the palette's colours, with one of four hair shapes. No face, no skin tone. */
export function Figure({ index = 0, className = "" }: { index?: number; className?: string }) {
  const looks = [
    { body: SEA, hair: INK, bg: SUN },
    { body: SUN, hair: DEEP, bg: WATER },
    { body: WATER, hair: INK, bg: SEA },
    { body: DEEP, hair: SUN, bg: WATER },
  ];
  const l = looks[index % looks.length];
  const hair = [
    <path key="h" d="M33 30a15 15 0 0 1 30 0v4H33Z" fill={l.hair} />,
    <path key="h" d="M31 34c0-12 8-18 17-18s17 6 17 18c-4-5-10-7-17-7s-13 2-17 7Z" fill={l.hair} />,
    <circle key="h" cx="48" cy="17" r="8" fill={l.hair} />,
    <path key="h" d="M33 30a15 15 0 0 1 30 0v14h-6V30H39v14h-6Z" fill={l.hair} />,
  ][index % 4];
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden>
      <rect width="96" height="96" rx="20" fill={l.bg} />
      <path d="M20 96c0-20 12-34 28-34s28 14 28 34Z" fill={l.body} />
      <circle cx="48" cy="38" r="15" fill={PAPER} />
      {hair}
    </svg>
  );
}

/* ---------- One scene per project -------------------------------------------------------- */

const ground = <rect x="0" y="118" width="240" height="42" fill={DEEP} />;

/** Each project's own scene, by slug: a house with its filter, a school with its tank, tap stands by the lake, the clinic tank, a well's hand pump. */
export function ProjectArt({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="240" height="160" fill={SEA} />
      <circle cx="200" cy="34" r="16" fill={SUN} />
      {ground}
      {slug === "hill-villages" && (
        <>
          <path d="M-10 118 50 62l50 56Z" fill="oklch(100% 0 0 / 0.14)" />
          <path d="M120 118V78l40-26 40 26v40Z" fill={PAPER} />
          <rect x="146" y="88" width="16" height="30" rx="3" fill={SEA} />
          <rect x="172" y="90" width="16" height="22" rx="5" fill={WATER} />
          <rect x="174" y="85" width="12" height="5" rx="2" fill={SUN} />
        </>
      )}
      {slug === "river-schools" && (
        <>
          <rect x="40" y="72" width="110" height="46" fill={PAPER} />
          <path d="M34 74 95 46l61 28Z" fill={SUN} />
          {[52, 76, 100, 124].map((x) => (
            <rect key={x} x={x} y="84" width="14" height="14" rx="2" fill={SEA} />
          ))}
          <rect x="172" y="60" width="36" height="40" rx="6" fill={WATER} />
          <rect x="176" y="100" width="4" height="18" fill={PAPER} />
          <rect x="200" y="100" width="4" height="18" fill={PAPER} />
          <path d="M150 104h22" stroke={PAPER} strokeWidth="4" />
        </>
      )}
      {slug === "lake-shore" && (
        <>
          <ellipse cx="70" cy="122" rx="62" ry="12" fill={WATER} />
          {[146, 176, 206].map((x) => (
            <g key={x}>
              <rect x={x} y="84" width="8" height="34" rx="2" fill={PAPER} />
              <path d={`M${x + 8} 88h10v8`} stroke={SUN} strokeWidth="5" fill="none" strokeLinecap="round" />
              <circle cx={x + 18} cy="104" r="3" fill={WATER} />
            </g>
          ))}
        </>
      )}
      {slug === "market-clinic" && (
        <>
          <rect x="30" y="68" width="100" height="50" fill={PAPER} />
          <rect x="70" y="92" width="20" height="26" fill={SEA} />
          <path d="M24 70h112l-8-12H32Z" fill={SUN} />
          <rect x="160" y="96" width="6" height="22" fill={PAPER} />
          <rect x="196" y="96" width="6" height="22" fill={PAPER} />
          <rect x="154" y="60" width="54" height="38" rx="8" fill={WATER} />
          <rect x="154" y="60" width="54" height="10" rx="4" fill={PAPER} opacity="0.6" />
        </>
      )}
      {slug === "south-plain" && (
        <>
          <path d="M-10 118c60-14 120-14 260 0Z" fill="oklch(100% 0 0 / 0.14)" />
          <rect x="100" y="104" width="50" height="14" rx="3" fill={PAPER} />
          <rect x="118" y="58" width="12" height="48" rx="3" fill={SUN} />
          <path d="M124 64 166 52" stroke={SUN} strokeWidth="7" strokeLinecap="round" />
          <path d="M118 80h-14v8" stroke={PAPER} strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M104 96c0 0-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8Z" fill={WATER} />
        </>
      )}
    </svg>
  );
}

/* ---------- Ways to give and ways in ---------------------------------------------------- */

/** A scene for each way to give or way in, by id: a month of drops, a finishing flag, an office, a sealed letter, a packed crate, a medal. */
export function WayArt({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden>
      <rect width="120" height="90" rx="14" fill={SEA} />
      {id === "monthly" && (
        <>
          <rect x="26" y="16" width="68" height="60" rx="8" fill={PAPER} />
          <rect x="26" y="16" width="68" height="14" rx="6" fill={SUN} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${36 + (i % 4) * 16} ${36 + Math.floor(i / 4) * 13}c0 0-4 5-4 7a4 4 0 0 0 8 0c0-2-4-7-4-7Z`} fill={WATER} />
          ))}
        </>
      )}
      {id === "fundraise" && (
        <>
          <rect x="30" y="18" width="5" height="58" rx="2" fill={PAPER} />
          <rect x="85" y="18" width="5" height="58" rx="2" fill={PAPER} />
          <rect x="35" y="20" width="50" height="16" fill={SUN} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={35 + i * 10} y={i % 2 ? 20 : 28} width="10" height="8" fill={INK} opacity="0.85" />
          ))}
          <path d="M20 76h80" stroke={DEEP} strokeWidth="6" />
        </>
      )}
      {id === "workplace" && (
        <>
          <rect x="34" y="18" width="52" height="58" rx="4" fill={PAPER} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={42 + c * 14} y={26 + r * 14} width="8" height="8" rx="1.5" fill={r === 1 && c === 1 ? SUN : SEA} />),
          )}
          <rect x="54" y="64" width="12" height="12" fill={DEEP} />
        </>
      )}
      {id === "will" && (
        <>
          <rect x="24" y="24" width="72" height="46" rx="6" fill={PAPER} />
          <path d="M24 28 60 52l36-24" fill="none" stroke={SEA} strokeWidth="4" strokeLinejoin="round" />
          <circle cx="60" cy="56" r="8" fill={SUN} />
        </>
      )}
      {id === "volunteer" && (
        <>
          <rect x="24" y="40" width="72" height="34" rx="5" fill={SUN} />
          {[34, 52, 70].map((x) => (
            <g key={x}>
              <rect x={x + 2} y="22" width="12" height="5" rx="2" fill={PAPER} />
              <rect x={x} y="27" width="16" height="22" rx="5" fill={WATER} />
            </g>
          ))}
          <rect x="24" y="40" width="72" height="7" fill={INK} opacity="0.15" />
        </>
      )}
      {id === "medal" && (
        <>
          <path d="M48 12h10l6 26h-10ZM72 12H62l-6 26h10Z" fill={WATER} />
          <circle cx="60" cy="54" r="20" fill={SUN} />
          <path d="M60 44c0 0-8 9-8 13a8 8 0 0 0 16 0c0-4-8-13-8-13Z" fill={SEA} />
        </>
      )}
    </svg>
  );
}
