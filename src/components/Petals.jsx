import { useMemo } from 'react';

const COLORS = ['#C8334E', '#E06A83', '#F09AAE', '#F7C3CF', '#F5B031', '#FFF8EC'];

function rng(seed) {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return (a - 1) / 2147483646;
  };
}

/**
 * Softly falling petals (and the odd jasmine bud), animated with CSS for smooth performance.
 * Hidden automatically when the visitor prefers reduced motion.
 */
export default function Petals({ count = 18, seed = 7, palette = COLORS, className = '' }) {
  const petals = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 8 + r() * 12,
      dur: 9 + r() * 9,
      delay: -r() * 18,
      sway: 20 + r() * 50,
      spin: 180 + r() * 540,
      color: palette[Math.floor(r() * palette.length)],
      round: r() > 0.6,
    }));
  }, [count, seed, palette]);
  return (
    <div className={`petals ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <span key={p.id} className="petal" style={{
          left: `${p.left}%`,
          '--size': `${p.size}px`,
          '--dur': `${p.dur}s`,
          '--delay': `${p.delay}s`,
          '--sway': `${p.sway}px`,
          '--spin': `${p.spin}deg`,
          '--color': p.color,
          borderRadius: p.round ? '50%' : '80% 0 80% 0',
        }} />
      ))}
    </div>
  );
}
