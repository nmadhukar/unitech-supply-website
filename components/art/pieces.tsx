// Reusable SVG illustration pieces. Each piece draws at its own origin; place it with
// <g transform="translate(x y) scale(s)">. Every piece takes `p`, the id prefix of the
// <ArtDefs> block in the same <svg>, so gradients never collide between illustrations.

type PieceProps = { p: string; x?: number; y?: number; s?: number; r?: number; tone?: 'light' | 'dark' };

function place({ x = 0, y = 0, s = 1, r = 0 }: PieceProps) {
  return `translate(${x} ${y}) rotate(${r}) scale(${s})`;
}

export function ArtDefs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f7f9fc" />
        <stop offset="0.35" stopColor="#d3dbe7" />
        <stop offset="0.55" stopColor="#f2f5fa" />
        <stop offset="0.8" stopColor="#b8c4d6" />
        <stop offset="1" stopColor="#e3e9f2" />
      </linearGradient>
      <linearGradient id={`${p}-metal-dark`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#c3cddb" />
        <stop offset="0.5" stopColor="#e9eef5" />
        <stop offset="1" stopColor="#aebbd0" />
      </linearGradient>
      <linearGradient id={`${p}-sheen`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}-can`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3b4668" />
        <stop offset="0.28" stopColor="#1a2238" />
        <stop offset="0.62" stopColor="#0c1120" />
        <stop offset="1" stopColor="#2a3452" />
      </linearGradient>
      <linearGradient id={`${p}-ice`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e6f8fd" />
        <stop offset="1" stopColor="#9fdcf1" />
      </linearGradient>
      <linearGradient id={`${p}-alu`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#c9d2de" />
        <stop offset="0.45" stopColor="#f6f8fb" />
        <stop offset="1" stopColor="#aab6c6" />
      </linearGradient>
      <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
        <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.12" />
        <stop offset="0.75" stopColor="#ffffff" stopOpacity="0.08" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.45" />
      </linearGradient>
      <linearGradient id={`${p}-glass-light`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#e2e8fa" />
        <stop offset="0.3" stopColor="#f8fafe" />
        <stop offset="0.75" stopColor="#f1f4fd" />
        <stop offset="1" stopColor="#d5ddf5" />
      </linearGradient>
      <linearGradient id={`${p}-leaf`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#1f9d4b" />
        <stop offset="1" stopColor="#8cc63f" />
      </linearGradient>
      <pattern id={`${p}-bubbles`} width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="3.6" fill="none" stroke="#7d8ca5" strokeWidth="0.7" />
      </pattern>
      <filter id={`${p}-shadow`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#020617" floodOpacity="0.32" />
      </filter>
      <filter id={`${p}-shadow-soft`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#101f63" floodOpacity="0.16" />
      </filter>
    </defs>
  );
}

// Small version of the Unitech mark for use on packaging.
export function MarkGlyph({ x = 0, y = 0, s = 1, mono = false }: { x?: number; y?: number; s?: number; mono?: boolean }) {
  const navy = mono ? '#fff' : '#152985';
  const green = mono ? '#fff' : '#1f9d4b';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M15 29A13.5 13.5 0 0 1 3.8 9.5" fill="none" stroke={green} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17 3A13.5 13.5 0 0 1 28.2 22.5" fill="none" stroke={navy} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3.5 12C4 6 9 2.2 16.5 2.4 15.6 8.4 10.6 12.4 3.5 12Z" fill={green} opacity="0.9" />
      <path d="M28.5 20C28 26 23 29.8 15.5 29.6 16.4 23.6 21.4 19.6 28.5 20Z" fill={navy} opacity="0.9" />
      <path d="M13.8 8.5h4.4v5.2h5.2v4.4h-5.2v5.2h-4.4v-5.2H8.6v-4.4h5.2Z" fill={navy} />
      <path d="M18.2 13.7h5.2v4.4h-5.2v5.2h-4.4v-5.2" fill={green} />
    </g>
  );
}

export function Snowflake({ x = 0, y = 0, s = 1, color = '#fff', w = 1.6 }: { x?: number; y?: number; s?: number; color?: string; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
      <path d="M0 -10V10M-8.7 -5L8.7 5M-8.7 5L8.7 -5" />
      <path d="M-2.5 -7.5L0 -5L2.5 -7.5M-2.5 7.5L0 5L2.5 7.5" />
    </g>
  );
}

/** ThermPak insulated mailer, 200 x 250. */
export function Mailer({ label = 'ThermPak', ...props }: PieceProps & { label?: string }) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      <rect width="200" height="250" rx="16" fill={`url(#${p}-metal)`} />
      <rect width="200" height="250" rx="16" fill={`url(#${p}-bubbles)`} opacity="0.32" />
      <path d="M0 16A16 16 0 0 1 16 0h168a16 16 0 0 1 16 16v26H0Z" fill={`url(#${p}-metal-dark)`} />
      <path d="M12 42h176" stroke="#8a9bb3" strokeWidth="1.2" strokeDasharray="5 4" />
      <rect x="10" y="12" width="180" height="5" rx="2.5" fill="#fff" opacity="0.7" />
      <path d="M22 250L78 0h44L66 250Z" fill={`url(#${p}-sheen)`} opacity="0.45" />
      {/* label */}
      <rect x="36" y="82" width="128" height="92" rx="9" fill="#fff" />
      <MarkGlyph x={50} y={96} s={0.95} />
      <text x="86" y="110" fontSize="15" fontWeight="800" fill="#152985" fontStyle="italic" fontFamily="Inter, system-ui, sans-serif">
        Unitech
      </text>
      <text x="86" y="124" fontSize="8.5" fontWeight="600" fill="#066a32" letterSpacing="1.6" fontFamily="Inter, system-ui, sans-serif">
        {label.toUpperCase()}
      </text>
      <rect x="50" y="140" width="100" height="5" rx="2.5" fill="#dbe2ee" />
      <rect x="50" y="151" width="70" height="5" rx="2.5" fill="#dbe2ee" />
      {/* cold sticker */}
      <rect x="128" y="192" width="54" height="40" rx="7" fill="#7eba24" />
      <Snowflake x={155} y={212} s={0.95} />
      <rect x="18" y="196" width="72" height="30" rx="6" fill="#fff" opacity="0.85" />
      <text x="54" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="#147fab" fontFamily="Inter, system-ui, sans-serif">
        2-8 °C
      </text>
    </g>
  );
}

/** Medical Insulated Canister, 70 x 230. */
export function Canister(props: PieceProps) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      <rect x="0" y="22" width="70" height="208" rx="13" fill={`url(#${p}-can)`} />
      <rect x="-3" y="0" width="76" height="34" rx="9" fill="#0b0f1c" />
      <rect x="-3" y="28" width="76" height="6" fill="#1f2942" />
      <rect x="10" y="42" width="7" height="176" rx="3.5" fill="#fff" opacity="0.14" />
      <MarkGlyph x={19} y={86} s={1} mono />
      <text x="35" y="136" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" opacity="0.85" fontStyle="italic" fontFamily="Inter, system-ui, sans-serif">
        Unitech
      </text>
    </g>
  );
}

/** Ice brick / gel pack, 70 x 44. */
export function IceBrick(props: PieceProps) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      <rect width="70" height="44" rx="9" fill={`url(#${p}-ice)`} stroke="#7cd5f0" strokeWidth="1.2" />
      <rect x="6" y="5" width="58" height="6" rx="3" fill="#fff" opacity="0.6" />
      <Snowflake x={35} y={26} s={0.85} color="#147fab" w={1.8} />
    </g>
  );
}

/** Sterile glass vial with flip-off seal, 46 x 112. */
export function Vial({ cap = '#2f7de1', liquid = true, ...props }: PieceProps & { cap?: string; liquid?: boolean }) {
  const { p, tone = 'light' } = props;
  const dark = tone === 'dark';
  return (
    <g transform={place(props)}>
      <rect x="5" y="0" width="36" height="12" rx="4" fill={cap} />
      <rect x="5" y="0" width="36" height="4" rx="2" fill="#fff" opacity="0.35" />
      <rect x="7" y="11" width="32" height="11" rx="2" fill={`url(#${p}-alu)`} />
      <path
        d="M12 22h22v7c0 2 6 4 8 8 1.3 2.4 2 4 2 7v58a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8V44c0-3 .7-4.6 2-7 2-4 8-6 8-8Z"
        fill={dark ? `url(#${p}-glass)` : `url(#${p}-glass-light)`}
        stroke={dark ? '#ffffff' : '#9caeea'}
        strokeOpacity={dark ? 0.75 : 0.9}
        strokeWidth="1.3"
      />
      {liquid && <path d="M4 74h38v28a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7Z" fill="#7cd5f0" opacity={dark ? 0.4 : 0.35} />}
      <rect x="8" y="46" width="4" height="52" rx="2" fill="#fff" opacity={dark ? 0.55 : 0.9} />
    </g>
  );
}

/** Rubber stopper, 34 x 22. */
export function Stopper(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect x="0" y="0" width="34" height="9" rx="3" fill="#5b6475" />
      <path d="M6 9h22l-2 13H8Z" fill="#4a5262" />
      <ellipse cx="17" cy="3" rx="6" ry="1.6" fill="#7a8394" />
    </g>
  );
}

/** Insulin syringe with orange needle cap, 240 x 26 (horizontal). */
export function Syringe(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect x="0" y="8" width="44" height="11" rx="4" fill="#f97316" />
      <rect x="2" y="9.5" width="40" height="3" rx="1.5" fill="#fff" opacity="0.35" />
      <rect x="44" y="4" width="146" height="19" rx="3" fill="#fff" stroke="#b6c2d4" strokeWidth="1.2" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${54 + i * 9.5} 4v${i % 2 === 0 ? 7 : 4.5}`} stroke="#152985" strokeWidth="0.9" opacity="0.7" />
      ))}
      <rect x="148" y="5.5" width="10" height="16" rx="1.5" fill="#4b5563" />
      <rect x="158" y="11" width="44" height="5" rx="2" fill="#cbd5e1" />
      <rect x="186" y="0" width="6" height="27" rx="2" fill="#e2e8f0" stroke="#b6c2d4" />
      <rect x="200" y="2" width="8" height="23" rx="3" fill="#e2e8f0" stroke="#b6c2d4" />
    </g>
  );
}

/** Alcohol prep pad sachet, 72 x 72. */
export function PrepPad(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect width="72" height="72" rx="6" fill="#fff" stroke="#c6d1f4" strokeWidth="1.2" />
      <path d="M0 6a6 6 0 0 1 6-6h60a6 6 0 0 1 6 6v8H0Z" fill="#2f46b3" />
      <text x="36" y="34" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#152985" fontFamily="Inter, system-ui, sans-serif">
        Alcohol
      </text>
      <text x="36" y="46" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#152985" fontFamily="Inter, system-ui, sans-serif">
        Prep Pad
      </text>
      <rect x="16" y="54" width="40" height="3" rx="1.5" fill="#c6d1f4" />
      <rect x="22" y="60" width="28" height="3" rx="1.5" fill="#c6d1f4" />
    </g>
  );
}

/** Injection kit sleeve, 230 x 130. */
export function KitSleeve(props: PieceProps) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      <rect width="230" height="130" rx="12" fill="#fff" stroke="#c6d1f4" strokeWidth="1.3" />
      <rect x="0" y="0" width="230" height="14" rx="7" fill={`url(#${p}-metal-dark)`} />
      <rect x="14" y="28" width="96" height="18" rx="4" fill="#e2e8fa" />
      <text x="20" y="41" fontSize="9" fontWeight="700" fill="#152985" fontFamily="Inter, system-ui, sans-serif">
        Medication tracking card
      </text>
      <text x="115" y="84" textAnchor="middle" fontSize="22" fontWeight="900" fill="#152985" letterSpacing="0.5" fontFamily="Inter, system-ui, sans-serif">
        INJECTION KIT
      </text>
      <rect x="14" y="98" width="46" height="20" rx="3" fill="#f1f4fd" stroke="#c6d1f4" />
      <rect x="66" y="98" width="46" height="20" rx="3" fill="#f1f4fd" stroke="#c6d1f4" />
      <circle cx="200" cy="108" r="13" fill="#effaf1" stroke="#7eba24" strokeWidth="1.4" />
      <MarkGlyph x={190} y={98} s={0.62} />
    </g>
  );
}

/** Swab with screw-cap transport tube, 70 x 180. */
export function SwabTube(props: PieceProps) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      {/* swab */}
      <rect x="4" y="18" width="4" height="150" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="0.6" />
      <ellipse cx="6" cy="166" rx="6" ry="12" fill="#f8fafc" stroke="#cbd5e1" />
      <path d="M2 160h8M2 166h8M2 172h8" stroke="#cbd5e1" strokeWidth="0.8" />
      {/* tube */}
      <rect x="28" y="20" width="36" height="24" rx="5" fill="#dc2626" />
      <path d="M28 26h36M28 32h36M28 38h36" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
      <path d="M30 44h32v118a16 16 0 0 1-32 0Z" fill={`url(#${p}-glass-light)`} stroke="#9caeea" strokeWidth="1.2" />
      <path d="M31 120h30v42a15 15 0 0 1-30 0Z" fill="#fda4af" opacity="0.55" />
      <rect x="32" y="62" width="28" height="40" rx="2" fill="#fff" stroke="#c6d1f4" />
      <rect x="36" y="70" width="20" height="3" rx="1.5" fill="#9caeea" />
      <rect x="36" y="78" width="14" height="3" rx="1.5" fill="#c6d1f4" />
      <path d="M36 88h2M40 88h1M43 88h3M48 88h1M51 88h2M55 88h1" stroke="#152985" strokeWidth="6" />
    </g>
  );
}

/** Saliva collection tube with funnel plus 2 mL preservative tube, 110 x 190. */
export function SalivaTube(props: PieceProps) {
  const { p } = props;
  return (
    <g transform={place(props)}>
      <path d="M0 0h70l-20 46H20Z" fill="#fff" stroke="#9caeea" strokeWidth="1.2" />
      <path d="M8 6h54" stroke="#e2e8fa" strokeWidth="4" strokeLinecap="round" />
      <path d="M21 46h28v124a14 14 0 0 1-28 0Z" fill={`url(#${p}-glass-light)`} stroke="#9caeea" strokeWidth="1.2" />
      <path d="M22 128h26v42a13 13 0 0 1-26 0Z" fill="#e0f2fe" />
      {[70, 90, 110].map((y) => (
        <path key={y} d={`M21 ${y}h8`} stroke="#9caeea" strokeWidth="1" />
      ))}
      {/* 2 mL tube */}
      <rect x="80" y="104" width="24" height="16" rx="4" fill="#2f46b3" />
      <path d="M82 120h20v48a10 10 0 0 1-20 0Z" fill={`url(#${p}-glass-light)`} stroke="#9caeea" strokeWidth="1.1" />
      <path d="M83 146h18v22a9 9 0 0 1-18 0Z" fill="#c4b5fd" opacity="0.55" />
    </g>
  );
}

/** Urine specimen cup, 110 x 120. */
export function UrineCup(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect x="0" y="0" width="110" height="22" rx="6" fill="#e5e7eb" stroke="#cbd5e1" />
      <path d="M8 3v16M18 3v16M28 3v16M38 3v16M48 3v16M58 3v16M68 3v16M78 3v16M88 3v16M98 3v16" stroke="#fff" strokeWidth="2" opacity="0.7" />
      <path d="M6 22h98l-8 92a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6Z" fill="#fefce8" stroke="#cbd5e1" strokeWidth="1.2" />
      <path d="M10 60h90l-5 54a6 6 0 0 1-6 6H21a6 6 0 0 1-6-6Z" fill="#fde68a" opacity="0.45" />
      <rect x="28" y="36" width="54" height="30" rx="3" fill="#fff" stroke="#c6d1f4" />
      <rect x="34" y="43" width="40" height="3" rx="1.5" fill="#9caeea" />
      <rect x="34" y="51" width="28" height="3" rx="1.5" fill="#c6d1f4" />
      {[80, 92, 104].map((y) => (
        <path key={y} d={`M14 ${y}h10`} stroke="#94a3b8" strokeWidth="1" />
      ))}
    </g>
  );
}

/** Dried blood spot filter card, 150 x 96. */
export function DbsCard(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect width="150" height="96" rx="6" fill="#fff" stroke="#c6d1f4" strokeWidth="1.2" />
      <rect x="0" y="0" width="150" height="20" rx="6" fill="#e2e8fa" />
      <path d="M0 14h150v6H0Z" fill="#e2e8fa" />
      <text x="10" y="14" fontSize="9" fontWeight="800" fill="#152985" fontFamily="Inter, system-ui, sans-serif">
        DBS CARD
      </text>
      {[22, 49, 76, 103, 130].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="52" r="11" fill="#fffdf7" stroke="#cbd5e1" strokeDasharray="2.5 2" />
          {i < 3 && <circle cx={cx + (i - 1) * 0.6} cy={52 + (i % 2)} r={i === 1 ? 9 : 8} fill="#b91c1c" opacity={0.82 - i * 0.06} />}
        </g>
      ))}
      <rect x="10" y="74" width="80" height="4" rx="2" fill="#e2e8fa" />
      <rect x="10" y="82" width="56" height="4" rx="2" fill="#e2e8fa" />
    </g>
  );
}

/** Lancet, 22 x 60. */
export function Lancet(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect x="0" y="0" width="22" height="34" rx="6" fill="#7c3aed" />
      <rect x="3" y="4" width="4" height="24" rx="2" fill="#fff" opacity="0.3" />
      <path d="M5 34h12l-2 16H7Z" fill="#ede9fe" stroke="#c4b5fd" />
      <path d="M11 50v8" stroke="#94a3b8" strokeWidth="1.4" />
    </g>
  );
}

/** Clear specimen bag with biohazard label, 120 x 160. */
export function BioBag(props: PieceProps) {
  return (
    <g transform={place(props)}>
      <rect width="120" height="160" rx="8" fill="#fff" fillOpacity="0.75" stroke="#cbd5e1" strokeWidth="1.2" />
      <rect x="0" y="0" width="120" height="14" rx="7" fill="#e2e8f0" />
      <rect x="22" y="40" width="76" height="76" rx="4" fill="#facc15" />
      <g transform="translate(60 74)" fill="none" stroke="#111827" strokeWidth="3.6">
        <circle r="5" />
        <circle cx="0" cy="-12" r="10" strokeDasharray="44 20" strokeDashoffset="-10" />
        <circle cx="10.4" cy="6" r="10" strokeDasharray="44 20" strokeDashoffset="-30" />
        <circle cx="-10.4" cy="6" r="10" strokeDasharray="44 20" strokeDashoffset="10" />
      </g>
      <text x="60" y="108" textAnchor="middle" fontSize="8" fontWeight="800" fill="#111827" fontFamily="Inter, system-ui, sans-serif">
        BIOHAZARD
      </text>
    </g>
  );
}

/** Thermometer badge, 64 x 64 circle with value. */
export function TempBadge({ value = '< 8 °C', ...props }: PieceProps & { value?: string }) {
  return (
    <g transform={place(props)}>
      <circle cx="32" cy="32" r="32" fill="#fff" />
      <circle cx="32" cy="32" r="28" fill="#effbfe" stroke="#7cd5f0" />
      <path d="M28.5 34V18a3.5 3.5 0 1 1 7 0v16a6.5 6.5 0 1 1-7 0Z" fill="#fff" stroke="#147fab" strokeWidth="1.6" />
      <circle cx="32" cy="39.5" r="3.4" fill="#1a9ecb" />
      <path d="M32 25v12" stroke="#1a9ecb" strokeWidth="2.4" strokeLinecap="round" />
      <text x="32" y="58" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#147fab" fontFamily="Inter, system-ui, sans-serif">
        {value}
      </text>
    </g>
  );
}
