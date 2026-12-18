// The Unitech mark as plain SVG markup for next/og image routes (no gradients, no ids).
export function MarkForImage({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <path d="M31 59.5A27.5 27.5 0 0 1 8.2 19" fill="none" stroke="#00833a" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 4.5A27.5 27.5 0 0 1 55.8 45" fill="none" stroke="#152985" strokeWidth="3" strokeLinecap="round" />
      <path d="M7.5 24.5C8 12.6 18.6 4.2 34 4.6 32.2 16.8 22 25.2 7.5 24.5Z" fill="#4fae32" />
      <path d="M56.5 39.5C56 51.4 45.4 59.8 30 59.4 31.8 47.2 42 38.8 56.5 39.5Z" fill="#152985" />
      <path d="M27.6 17.5h8.8a1.8 1.8 0 0 1 1.8 1.8v8.3h8.3a1.8 1.8 0 0 1 1.8 1.8v8.8a1.8 1.8 0 0 1-1.8 1.8h-8.3v8.3a1.8 1.8 0 0 1-1.8 1.8h-8.8a1.8 1.8 0 0 1-1.8-1.8V40h-8.3a1.8 1.8 0 0 1-1.8-1.8v-8.8a1.8 1.8 0 0 1 1.8-1.8h8.3v-8.3a1.8 1.8 0 0 1 1.8-1.8Z" fill="#152985" />
      <path d="M38.2 27.6h8.3a1.8 1.8 0 0 1 1.8 1.8v8.8a1.8 1.8 0 0 1-1.8 1.8h-8.3v8.3a1.8 1.8 0 0 1-1.8 1.8h-8.8a1.8 1.8 0 0 1-1.8-1.8V40Z" fill="#1f9d4b" />
      <path d="M17.5 44.5C24 38.8 33 30.5 46.5 19.5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
