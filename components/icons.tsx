// Line icons, 24px grid, 1.6 stroke. Decorative: aria-hidden by default.
type P = { className?: string };

function Svg({ className = 'h-5 w-5', children }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const Icon = {
  Phone: (p: P) => (
    <Svg {...p}>
      <path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
    </Svg>
  ),
  Mail: (p: P) => (
    <Svg {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </Svg>
  ),
  Pin: (p: P) => (
    <Svg {...p}>
      <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  ),
  Arrow: (p: P) => (
    <Svg {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
  Check: (p: P) => (
    <Svg {...p}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </Svg>
  ),
  ChevronDown: (p: P) => (
    <Svg {...p}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  ),
  Menu: (p: P) => (
    <Svg {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  ),
  Close: (p: P) => (
    <Svg {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  ),
  Snow: (p: P) => (
    <Svg {...p}>
      <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />
    </Svg>
  ),
  Thermometer: (p: P) => (
    <Svg {...p}>
      <path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z" />
      <path d="M12 9v7" />
    </Svg>
  ),
  Vial: (p: P) => (
    <Svg {...p}>
      <path d="M9 3h6M10 3v3.5h4V3M9.5 6.5h5a1 1 0 0 1 1 1V19a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7.5a1 1 0 0 1 1-1Z" />
      <path d="M8.5 13h7" />
    </Svg>
  ),
  Syringe: (p: P) => (
    <Svg {...p}>
      <path d="m18 2 4 4M20 4l-4.5 4.5M14 6l4 4M16.5 7.5 8 16l-2.5.5.5-2.5 8.5-8.5M6 18l-4 4M9.5 11.5l1.5 1.5M12 9l1.5 1.5" />
    </Svg>
  ),
  Flask: (p: P) => (
    <Svg {...p}>
      <path d="M9 3h6M10 3v6l-5.2 9A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3L14 9V3" />
      <path d="M7.5 15h9" />
    </Svg>
  ),
  Kit: (p: P) => (
    <Svg {...p}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M12 10.5v6M9 13.5h6" />
    </Svg>
  ),
  Shield: (p: P) => (
    <Svg {...p}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
    </Svg>
  ),
  Doc: (p: P) => (
    <Svg {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </Svg>
  ),
  Truck: (p: P) => (
    <Svg {...p}>
      <path d="M3 6.5h11v9.5H3zM14 9.5h3.8l3.2 3.4V16h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </Svg>
  ),
  Building: (p: P) => (
    <Svg {...p}>
      <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5V21M2.5 21h19" />
      <path d="M9.5 7.5v4M7.5 9.5h4M8 15.5h3M8 18h3" />
    </Svg>
  ),
  Microscope: (p: P) => (
    <Svg {...p}>
      <path d="M6 21h12M8.5 17.5h7M12 17.5a5 5 0 0 0 4.6-7M9 4l3 1.5-2.6 5.4-3-1.5L9 4Z" />
      <path d="m10.5 11 1.5 3" />
    </Svg>
  ),
  Factory: (p: P) => (
    <Svg {...p}>
      <path d="M3 21V10l5 3V10l5 3V7l8 4v10H3Z" />
      <path d="M7 17h2M12 17h2M17 17h1" />
    </Svg>
  ),
  Pill: (p: P) => (
    <Svg {...p}>
      <rect x="2.8" y="8.2" width="18.4" height="7.6" rx="3.8" transform="rotate(-40 12 12)" />
      <path d="m9.4 9.1 5.6 5.8" />
    </Svg>
  ),
  Clock: (p: P) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  ),
  Box: (p: P) => (
    <Svg {...p}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </Svg>
  ),
  Tag: (p: P) => (
    <Svg {...p}>
      <path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9-9-9Z" />
      <circle cx="7.8" cy="7.8" r="1.4" />
    </Svg>
  ),
  Layers: (p: P) => (
    <Svg {...p}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" />
    </Svg>
  ),
  Globe: (p: P) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.3-3.6-8.5S9.6 5.9 12 3.5Z" />
    </Svg>
  ),
  Sparkle: (p: P) => (
    <Svg {...p}>
      <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
    </Svg>
  ),
  Gauge: (p: P) => (
    <Svg {...p}>
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
      <path d="m12 13 4-4.5" />
      <circle cx="12" cy="13" r="1.3" />
    </Svg>
  ),
  Handshake: (p: P) => (
    <Svg {...p}>
      <path d="m11 6.5-2-1.5-6 3.5V15l2 1M13 6.5l2-1.5 6 3.5V15l-4.5 3.2a1.6 1.6 0 0 1-2.1-.2L9 12.5l2.2-1.8a1.6 1.6 0 0 1 2 0L16 13" />
      <path d="m8.5 16.5 2 2M11 14.5l2.5 2.5" />
    </Svg>
  ),
  LinkedIn: ({ className = 'h-5 w-5' }: P) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.6 4.78 6v5.55h-4v-4.9c0-1.17-.02-2.68-1.65-2.68-1.65 0-1.9 1.28-1.9 2.6v4.98h-4v-11Z" />
    </svg>
  ),
  YouTube: ({ className = 'h-5 w-5' }: P) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  ),
};
