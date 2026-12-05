import { motion } from 'framer-motion';

const paths = [
  'M72 118 C 80 90 130 76 180 78 C 230 80 262 86 282 98 C 300 84 334 86 346 108 C 356 126 354 150 346 166 C 342 176 340 188 342 204 C 344 222 350 236 362 240 C 372 243 378 234 370 228 C 364 224 360 232 364 236',
  'M330 172 C 326 196 328 222 344 238',
  'M330 172 C 322 180 312 182 304 176',
  'M322 178 C 330 190 342 194 354 189',
  'M300 168 L302 238 Q304 246 296 246 L276 246 Q270 246 272 238 L276 186',
  'M276 196 C 240 210 160 210 128 196',
  'M128 196 L130 238 Q130 246 122 246 L102 246 Q96 246 98 238 L96 200 C 82 180 72 150 72 118',
  'M72 118 C 60 130 56 150 58 172 M54 172 l4 10 l4 -10',
  'M286 104 C 268 112 262 140 270 160 C 278 172 298 168 306 152 C 312 136 304 112 286 104 Z',
  'M330 98 L352 118 L350 160 L338 172 L330 150 L322 118 Z',
  'M150 82 L250 86 L246 150 Q200 162 154 150 Z',
  'M158 150 l0 10 M170 153 l0 10 M182 155 l0 10 M194 156 l0 10 M206 156 l0 10 M218 155 l0 10 M230 153 l0 10 M242 151 l0 10',
  'M176 100 l10 14 l-10 14 l-10 -14 Z M200 102 l10 14 l-10 14 l-10 -14 Z M224 104 l10 14 l-10 14 l-10 -14 Z',
  'M200 80 L200 26',
  'M158 34 Q200 0 242 34 Z',
  'M196 10 q4 -10 8 0',
  'M276 230 h24 M100 230 h28',
];

/** Caparisoned temple elephant with a ceremonial umbrella, drawn as animated gold line art. */
export default function Elephant({ width = 260, delay = 0, className = '' }) {
  return (
    <svg viewBox="40 0 350 260" width={width} className={className} role="img" aria-label="Decorated elephant illustration"
      fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d, i) => (
        <motion.path key={i} d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ pathLength: { duration: 2.2, delay: delay + i * 0.08, ease: 'easeInOut' }, opacity: { duration: 0.2, delay: delay + i * 0.08 } }} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <motion.circle key={i} cx={162 + i * 9.5} cy={36 + Math.abs(4 - i) * 0.6} r="3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 2 + i * 0.05 }} />
      ))}
      <motion.circle cx="326" cy="128" r="2.4" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 1.8 }} />
      {[[336, 112], [340, 126], [338, 140], [342, 154]].map(([x, y], i) => (
        <motion.circle key={`d${i}`} cx={x} cy={y} r="2" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 2 + i * 0.1 }} />
      ))}
    </svg>
  );
}
