import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Words rise and unblur one after another. */
export function Words({ text, as = 'p', className = '', delay = 0, stagger = 0.08 }) {
  if (!text) return null;
  const Tag = motion[as];
  const words = String(text).split(/\s+/);
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <motion.span key={`${w}-${i}`} aria-hidden="true" className="word"
          initial={{ opacity: 0, y: '0.5em', filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: delay + i * stagger, ease }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}

/** Calligraphy that appears as if written left-to-right with a pen. */
export function Script({ text, as = 'h2', className = '', delay = 0, duration = 1.8 }) {
  if (!text) return null;
  const Tag = motion[as];
  return (
    <Tag className={`script ${className}`}
      initial={{ clipPath: 'inset(-20% 100% -30% -5%)', opacity: 0.2 }}
      animate={{ clipPath: 'inset(-20% -5% -30% -5%)', opacity: 1 }}
      transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}>
      {text}
    </Tag>
  );
}

/** Simple fade-up for blocks. */
export function FadeUp({ children, delay = 0, className = '', y = 18, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay, ease }}>
      {children}
    </Tag>
  );
}
