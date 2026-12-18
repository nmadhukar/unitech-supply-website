import { useId } from 'react';
import type { ArtKey } from '@/lib/products';
import {
  ArtDefs,
  BioBag,
  Canister,
  DbsCard,
  IceBrick,
  KitSleeve,
  Lancet,
  Mailer,
  PrepPad,
  SalivaTube,
  Snowflake,
  Stopper,
  SwabTube,
  Syringe,
  TempBadge,
  UrineCup,
  Vial,
} from './pieces';

// Illustrations for the four product lines (and the diagnostic kits, which have no photos).
// Drawn for light backgrounds, 400 x 300.

function Frame({ p, children, accent = '#3fbbe3' }: { p: string; children: React.ReactNode; accent?: string }) {
  return (
    <>
      <ArtDefs p={p} />
      <defs>
        <radialGradient id={`${p}-bg`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor={accent} stopOpacity="0.22" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${p}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#152985" opacity="0.13" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${p}-dots)`} />
      <circle cx="200" cy="165" r="150" fill={`url(#${p}-bg)`} />
      <ellipse cx="200" cy="262" rx="150" ry="13" fill="#101f63" opacity="0.08" />
      {children}
    </>
  );
}

export type ArtVariant = ArtKey | 'swab' | 'saliva' | 'urine' | 'dbs';

export function CategoryArt({ kind, className = '', fill = false }: { kind: ArtVariant; className?: string; fill?: boolean }) {
  const p = `c${useId().replace(/:/g, '')}`;
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      preserveAspectRatio={fill ? 'xMidYMid slice' : 'xMidYMid meet'}
      aria-hidden="true"
      focusable="false"
    >
      {kind === 'cold-chain' && (
        <Frame p={p}>
          <g filter={`url(#${p}-shadow-soft)`}>
            <Canister p={p} x={248} y={52} s={0.92} />
            <Mailer p={p} x={92} y={52} s={0.84} r={-4} />
            <IceBrick p={p} x={226} y={214} s={0.9} r={-6} />
            <IceBrick p={p} x={270} y={224} s={0.8} r={8} />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <TempBadge p={p} x={318} y={44} s={0.95} />
          </g>
          <Snowflake x={64} y={70} s={0.7} color="#3fbbe3" />
          <Snowflake x={352} y={150} s={0.5} color="#3fbbe3" />
        </Frame>
      )}

      {kind === 'vials' && (
        <Frame p={p} accent="#4560cc">
          {/* tray */}
          <g filter={`url(#${p}-shadow-soft)`}>
            <path d="M52 236h296l-14 26H66Z" fill="#e2e8fa" stroke="#c6d1f4" />
            <rect x="52" y="226" width="296" height="12" rx="3" fill="#f1f4fd" stroke="#c6d1f4" />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <Vial p={p} x={72} y={150} s={0.7} />
            <Vial p={p} x={112} y={122} s={0.95} cap="#152985" />
            <Vial p={p} x={164} y={86} s={1.27} />
            <Vial p={p} x={232} y={122} s={0.95} cap="#7eba24" />
            <Vial p={p} x={284} y={150} s={0.7} cap="#152985" />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <Stopper p={p} x={322} y={78} s={1} r={12} />
            <Stopper p={p} x={52} y={70} s={0.85} r={-14} />
          </g>
          <circle cx="98" cy="56" r="13" fill="#2f7de1" />
          <circle cx="98" cy="56" r="6" fill="#fff" opacity="0.35" />
          <circle cx="330" cy="52" r="10" fill="#7eba24" />
          <circle cx="330" cy="52" r="4.5" fill="#fff" opacity="0.4" />
        </Frame>
      )}

      {kind === 'pharmacy' && (
        <Frame p={p} accent="#7eba24">
          <g filter={`url(#${p}-shadow-soft)`}>
            <KitSleeve p={p} x={56} y={128} s={1.05} r={-3} />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <Syringe p={p} x={88} y={58} s={0.95} r={-10} />
            <Syringe p={p} x={104} y={88} s={0.95} r={-4} />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <PrepPad p={p} x={292} y={92} s={0.95} r={8} />
            <PrepPad p={p} x={306} y={170} s={0.85} r={-6} />
          </g>
          <circle cx="318" cy="56" r="16" fill="#fff" stroke="#7eba24" strokeWidth="2" />
          <path d="M311 56h14M318 49v14" stroke="#1f9d4b" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      )}

      {kind === 'diagnostics' && (
        <Frame p={p} accent="#a78bfa">
          <g filter={`url(#${p}-shadow-soft)`}>
            <BioBag p={p} x={30} y={70} s={0.95} r={-6} />
          </g>
          <g filter={`url(#${p}-shadow-soft)`}>
            <SwabTube p={p} x={138} y={60} s={1} />
            <SalivaTube p={p} x={214} y={56} s={0.95} />
            <UrineCup p={p} x={290} y={136} s={0.88} />
            <DbsCard p={p} x={150} y={196} s={0.6} r={-4} />
          </g>
        </Frame>
      )}

      {kind === 'swab' && (
        <Frame p={p} accent="#fb7185">
          <g filter={`url(#${p}-shadow-soft)`}>
            <BioBag p={p} x={70} y={70} s={1} r={-6} />
            <SwabTube p={p} x={200} y={50} s={1.15} />
          </g>
        </Frame>
      )}

      {kind === 'saliva' && (
        <Frame p={p} accent="#3fbbe3">
          <g filter={`url(#${p}-shadow-soft)`}>
            <BioBag p={p} x={60} y={74} s={0.98} r={-6} />
            <SalivaTube p={p} x={196} y={42} s={1.12} />
          </g>
        </Frame>
      )}

      {kind === 'urine' && (
        <Frame p={p} accent="#facc15">
          <g filter={`url(#${p}-shadow-soft)`}>
            <BioBag p={p} x={56} y={74} s={0.98} r={-6} />
            <UrineCup p={p} x={190} y={104} s={1.1} />
            <SwabTube p={p} x={318} y={92} s={0.8} />
          </g>
        </Frame>
      )}

      {kind === 'dbs' && (
        <Frame p={p} accent="#f87171">
          <g filter={`url(#${p}-shadow-soft)`}>
            <DbsCard p={p} x={74} y={86} s={1.25} r={-5} />
            <Lancet p={p} x={290} y={70} s={1.4} r={14} />
            <Lancet p={p} x={322} y={96} s={1.2} r={-10} />
            <PrepPad p={p} x={262} y={176} s={0.8} r={-8} />
          </g>
        </Frame>
      )}
    </svg>
  );
}
