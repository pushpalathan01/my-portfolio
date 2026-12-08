// Small inline icons (decorative; the text next to them carries the meaning).
const base = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false } as const;

export const ArrowUpRight = () => (
  <svg {...base} className="arrow-nudge"><path d="M5 11 11 5M6 5h5v5" /></svg>
);
export const CopyIcon = () => (
  <svg {...base}><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" /></svg>
);
export const CheckIcon = () => (
  <svg {...base}><path d="m3 8.5 3 3 7-7" /></svg>
);
export const PrintIcon = () => (
  <svg {...base}><path d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2" /><rect x="4.5" y="9.5" width="7" height="4.5" rx="0.5" /></svg>
);
