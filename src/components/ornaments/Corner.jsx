/** Filigree corner flourish. Rotate via the `pos` prop: tl | tr | bl | br. */
const rot = { tl: 0, tr: 90, br: 180, bl: 270 };

export default function Corner({ pos = 'tl', size = 64, className = '' }) {
  return (
    <svg viewBox="0 0 80 80" width={size} height={size} className={`corner corner--${pos} ${className}`} aria-hidden="true"
      style={{ transform: `rotate(${rot[pos]}deg)` }} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M6 74 V18 Q6 6 18 6 H74" />
      <path d="M12 74 V22 Q12 12 22 12 H74" opacity="0.6" />
      <path d="M22 22 C 30 22 34 28 30 34 C 26 38 20 34 22 30" />
      <path d="M22 22 C 22 30 28 34 34 30" />
      <path d="M34 14 C 40 20 48 20 54 14 M14 34 C 20 40 20 48 14 54" />
      <circle cx="22" cy="22" r="3" fill="currentColor" />
      <circle cx="58" cy="10" r="1.6" fill="currentColor" />
      <circle cx="10" cy="58" r="1.6" fill="currentColor" />
    </svg>
  );
}
