import { motion } from 'framer-motion';

/** Stylised line-art Ganesha emblem, traditionally placed at the top of an invitation. */
function Stroke({ d, i = 0, delay }) {
  return (
    <motion.path d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
      transition={{ pathLength: { duration: 1.6, delay: delay + i * 0.12, ease: 'easeInOut' }, opacity: { duration: 0.3, delay: delay + i * 0.12 } }} />
  );
}

export default function Ganesha({ size = 64, delay = 0, className = '' }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} role="img" aria-label="Lord Ganesha emblem"
      fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <Stroke delay={delay} i={0} d="M46 31 L50 15 L55 24 L60 8 L65 24 L70 15 L74 31" />
      <Stroke delay={delay} i={1} d="M44 31 H76 V37 H44 Z" />
      <Stroke delay={delay} i={2} d="M45 38 C 42 50 45 59 52 64" />
      <Stroke delay={delay} i={2} d="M75 38 C 78 50 75 59 68 64" />
      <Stroke delay={delay} i={3} d="M45 41 C 28 31 13 45 21 62 C 27 74 41 71 47 60" />
      <Stroke delay={delay} i={3} d="M75 41 C 92 31 107 45 99 62 C 93 74 79 71 73 60" />
      <Stroke delay={delay} i={4} d="M50 47 q3 -3 6 0 M64 47 q3 -3 6 0" />
      <Stroke delay={delay} i={5} d="M56 52 C 53 67 55 80 63 87 C 71 93 82 88 78 80 C 75 75 69 78 71 83" />
      <Stroke delay={delay} i={5} d="M64 52 C 63 63 63 72 67 78" />
      <Stroke delay={delay} i={6} d="M68 63 L75 71" />
      <Stroke delay={delay} i={7} d="M36 98 C 46 92 54 96 60 102 C 66 96 74 92 84 98 C 76 106 66 108 60 108 C 54 108 44 106 36 98 Z" />
      <motion.circle cx="60" cy="41" r="1.8" fill="#B3243C" stroke="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 1.2 }} />
    </svg>
  );
}
