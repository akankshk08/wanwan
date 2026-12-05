import { motion } from 'framer-motion';

/** Gold line-and-lotus divider that draws itself in. */
export default function Divider({ width = 180, delay = 0, className = '' }) {
  const draw = (d) => ({ initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 1.4, delay: delay + d, ease: 'easeInOut' } });
  return (
    <svg viewBox="0 0 200 30" width={width} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <motion.path d="M4 15 H78" {...draw(0)} />
      <motion.path d="M122 15 H196" {...draw(0)} />
      <motion.path d="M100 4 C 92 10 92 20 100 26 C 108 20 108 10 100 4 Z" {...draw(0.3)} />
      <motion.path d="M100 26 C 90 24 84 18 84 12 C 92 12 98 18 100 26 Z M100 26 C 110 24 116 18 116 12 C 108 12 102 18 100 26 Z" {...draw(0.45)} />
      <motion.circle cx="80" cy="15" r="2" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.9 }} />
      <motion.circle cx="120" cy="15" r="2" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.9 }} />
    </svg>
  );
}
