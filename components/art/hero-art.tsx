import { useId } from 'react';
import { ArtDefs, Canister, IceBrick, Mailer, Snowflake, Vial, Syringe } from './pieces';

// Home page hero illustration, drawn for a navy background: a ThermPak mailer, the insulated
// canister, a sterile vial and a syringe on a cold "supply route", with a hold-time card.
// The hold-time curve is illustrative of the published claim (below 8 °C for up to 55 h).
export function HeroArt({ className = '' }: { className?: string }) {
  const p = `h${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 600 560" className={className} aria-hidden="true" focusable="false">
      <ArtDefs p={p} />
      <defs>
        <radialGradient id={`${p}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3fbbe3" stopOpacity="0.38" />
          <stop offset="0.6" stopColor="#3fbbe3" stopOpacity="0.08" />
          <stop offset="1" stopColor="#3fbbe3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-glow2`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7eba24" stopOpacity="0.28" />
          <stop offset="1" stopColor="#7eba24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-route`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7eba24" />
          <stop offset="1" stopColor="#3fbbe3" />
        </linearGradient>
        <linearGradient id={`${p}-curve`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f9d4b" />
          <stop offset="1" stopColor="#7eba24" />
        </linearGradient>
      </defs>

      {/* backdrop */}
      <circle cx="320" cy="280" r="250" fill={`url(#${p}-glow)`} />
      <circle cx="320" cy="280" r="200" fill="none" stroke="#fff" strokeOpacity="0.08" />
      <circle cx="320" cy="280" r="258" fill="none" stroke="#fff" strokeOpacity="0.06" strokeDasharray="2 8" />
      <ellipse cx="300" cy="478" rx="230" ry="26" fill="#020617" opacity="0.35" />

      {/* supply route */}
      <path
        d="M36 500C150 470 170 360 270 330S470 300 520 170 560 70 572 52"
        fill="none"
        stroke={`url(#${p}-route)`}
        strokeWidth="2.2"
        strokeDasharray="6 10"
        strokeLinecap="round"
        className="animate-dash-flow"
        opacity="0.9"
      />
      <g>
        <circle cx="36" cy="500" r="9" fill="#0a1440" stroke="#7eba24" strokeWidth="2.4" />
        <circle cx="36" cy="500" r="3.4" fill="#7eba24" />
        <circle cx="572" cy="52" r="9" fill="#0a1440" stroke="#3fbbe3" strokeWidth="2.4" />
        <circle cx="572" cy="52" r="3.4" fill="#3fbbe3" />
      </g>

      {/* canister behind */}
      <g filter={`url(#${p}-shadow)`}>
        <Canister p={p} x={398} y={150} s={1.08} />
      </g>

      {/* mailer */}
      <g filter={`url(#${p}-shadow)`}>
        <Mailer p={p} x={148} y={176} s={1.12} r={-5} />
      </g>

      {/* ice bricks */}
      <g filter={`url(#${p}-shadow)`}>
        <IceBrick p={p} x={338} y={418} s={1} r={-8} />
        <IceBrick p={p} x={380} y={436} s={0.9} r={6} />
      </g>

      {/* vial and syringe, front left */}
      <g filter={`url(#${p}-shadow)`}>
        <Vial p={p} x={92} y={360} s={1.05} tone="dark" />
        <Vial p={p} x={142} y={392} s={0.78} tone="dark" cap="#7eba24" />
      </g>
      <g filter={`url(#${p}-shadow)`}>
        <Syringe p={p} x={196} y={470} s={0.9} r={-4} />
      </g>

      {/* hold-time card */}
      <g transform="translate(404 302)">
        <g filter={`url(#${p}-shadow)`} className="animate-float">
        <rect width="178" height="132" rx="16" fill="#fff" />
        <text x="16" y="26" fontSize="10" fontWeight="700" fill="#5b6b80" letterSpacing="1.2" fontFamily="Inter, system-ui, sans-serif">
          HOLD TIME
        </text>
        <text x="16" y="56" fontSize="28" fontWeight="800" fill="#0a1440" fontFamily="Inter, system-ui, sans-serif">
          55 h
        </text>
        <text x="80" y="56" fontSize="11" fontWeight="600" fill="#147fab" fontFamily="Inter, system-ui, sans-serif">
          below 8 °C
        </text>
        {/* mini chart */}
        <path d="M16 112h148" stroke="#e2e8f0" />
        <path d="M16 78h148" stroke="#f97316" strokeOpacity="0.7" strokeDasharray="3 3" />
        <text x="164" y="74" textAnchor="end" fontSize="7.5" fontWeight="700" fill="#c2410c" fontFamily="Inter, system-ui, sans-serif">
          8 °C
        </text>
        <path
          d="M16 110C20 98 24 96 30 96S60 95.5 90 95 130 93 146 88 158 80 162 78"
          fill="none"
          stroke={`url(#${p}-curve)`}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <text x="16" y="124" fontSize="7" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif">
          0 h
        </text>
        <text x="164" y="124" textAnchor="end" fontSize="7" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif">
          55 h
        </text>
        </g>
      </g>

      {/* validated chip */}
      <g transform="translate(40 96)">
        <g className="animate-float" style={{ animationDelay: '-3s' }}>
        <rect width="196" height="58" rx="14" fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.22" />
        <circle cx="29" cy="29" r="15" fill="#7eba24" />
        <path d="m22.5 29.5 4.3 4.3 8.5-9" fill="none" stroke="#0a1440" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="54" y="26" fontSize="12.5" fontWeight="700" fill="#fff" fontFamily="Inter, system-ui, sans-serif">
          Validated packouts
        </text>
        <text x="54" y="42" fontSize="10" fill="#c6d1f4" fontFamily="Inter, system-ui, sans-serif">
          Seasonal SOP support
        </text>
        </g>
      </g>

      {/* frost sparkles */}
      <g opacity="0.75">
        <Snowflake x={500} y={120} s={0.8} color="#b1e7f7" />
        <Snowflake x={300} y={130} s={0.55} color="#b1e7f7" />
        <Snowflake x={92} y={300} s={0.6} color="#b1e7f7" />
        <Snowflake x={548} y={260} s={0.5} color="#b1e7f7" />
      </g>
      <g fill="#fff">
        <circle cx="250" cy="96" r="1.6" opacity="0.7" />
        <circle cx="470" cy="70" r="1.2" opacity="0.6" />
        <circle cx="560" cy="400" r="1.6" opacity="0.5" />
        <circle cx="60" cy="230" r="1.3" opacity="0.6" />
        <circle cx="380" cy="110" r="1.1" opacity="0.6" />
      </g>
    </svg>
  );
}
