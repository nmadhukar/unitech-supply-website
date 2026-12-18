import { useId } from 'react';

// Vector redraw of the Unitech logo: a medical cross inside a ring, split navy / green, with a
// green leaf top-left and a navy leaf bottom-right. `mono` renders it white for dark surfaces.
export function LogoMark({ className = 'h-10 w-10', mono = false }: { className?: string; mono?: boolean }) {
  const id = useId().replace(/:/g, '');
  const navy = mono ? '#ffffff' : '#152985';
  const green = mono ? '#ffffff' : '#00833a';
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Unitech logo">
      <defs>
        <linearGradient id={`${id}-leaf`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={mono ? '#ffffff' : '#1f9d4b'} />
          <stop offset="1" stopColor={mono ? '#ffffff' : '#8cc63f'} />
        </linearGradient>
        <linearGradient id={`${id}-cross`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.5" stopColor={navy} />
          <stop offset="0.5" stopColor={mono ? '#ffffff' : '#1f9d4b'} />
          <stop offset="1" stopColor={mono ? '#ffffff' : '#0a8f40'} />
        </linearGradient>
      </defs>
      {/* ring */}
      <path d="M31 59.5A27.5 27.5 0 0 1 8.2 19" fill="none" stroke={green} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M33 4.5A27.5 27.5 0 0 1 55.8 45" fill="none" stroke={navy} strokeWidth="2.6" strokeLinecap="round" />
      {/* leaves */}
      <path d="M7.5 24.5C8 12.6 18.6 4.2 34 4.6 32.2 16.8 22 25.2 7.5 24.5Z" fill={`url(#${id}-leaf)`} opacity={mono ? 0.9 : 1} />
      <path d="M11.5 22.5C17.5 16 24 11 31.5 7.2" stroke="#fff" strokeOpacity={mono ? 0 : 0.85} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M56.5 39.5C56 51.4 45.4 59.8 30 59.4 31.8 47.2 42 38.8 56.5 39.5Z" fill={navy} opacity={mono ? 0.9 : 1} />
      <path d="M52.5 41.5C46.5 48 40 53 32.5 56.8" stroke="#fff" strokeOpacity={mono ? 0 : 0.6} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* cross */}
      <path
        d="M27.6 17.5h8.8a1.8 1.8 0 0 1 1.8 1.8v8.3h8.3a1.8 1.8 0 0 1 1.8 1.8v8.8a1.8 1.8 0 0 1-1.8 1.8h-8.3v8.3a1.8 1.8 0 0 1-1.8 1.8h-8.8a1.8 1.8 0 0 1-1.8-1.8V40h-8.3a1.8 1.8 0 0 1-1.8-1.8v-8.8a1.8 1.8 0 0 1 1.8-1.8h8.3v-8.3a1.8 1.8 0 0 1 1.8-1.8Z"
        fill={`url(#${id}-cross)`}
        transform="rotate(-2 32 32)"
      />
      <path d="M17.5 44.5C24 38.8 33 30.5 46.5 19.5" stroke={mono ? '#0a1440' : '#fff'} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ mono = false, className = '' }: { mono?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" mono={mono} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.45rem] font-extrabold italic tracking-[-0.03em] ${mono ? 'text-white' : 'text-navy-800'}`}
        >
          Unitech
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] ${mono ? 'text-white/70' : 'text-leaf-700'}`}
        >
          Supply
        </span>
      </span>
    </span>
  );
}
