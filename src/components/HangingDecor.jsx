import { motion } from 'framer-motion';
import Sprite from './Sprite';

/** Gently swinging hanging lamp / bell. x = left position (%), len = drop length (vh). */
export function Swing({ name = 'lamp-hanging', x = 10, len = 32, delay = 0, amp = 2.5, period = 5, className = '' }) {
  return (
    <motion.div className={`swing ${className}`} style={{ left: `${x}%`, '--h': `${len}vh` }}
      initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 2.2, delay, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div className="swing__arm" animate={{ rotate: [amp, -amp, amp] }}
        transition={{ duration: period, repeat: Infinity, ease: 'easeInOut', delay }}>
        <Sprite name={name} />
        {name === 'lamp-hanging' && <span className="flicker" />}
      </motion.div>
    </motion.div>
  );
}

/** Mango-leaf and marigold toran across the top edge. */
export function Toran({ delay = 0.2 }) {
  return (
    <motion.div className="toran" initial={{ y: '-110%' }} animate={{ y: 0 }} transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      <Sprite name="toran" />
    </motion.div>
  );
}

/** Jasmine strands hanging along a side. */
export function Strands({ side = 'left', count = 3, delay = 0.4 }) {
  return (
    <div className={`strands strands--${side}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <motion.div key={i} className="strand" style={{ '--i': i }}
          initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 2, delay: delay + i * 0.18, ease: [0.22, 1, 0.36, 1] }}>
          <Sprite name="jasmine-strand" />
        </motion.div>
      ))}
    </div>
  );
}
