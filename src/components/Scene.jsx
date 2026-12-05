import { motion } from 'framer-motion';

/** Wrapper for one scene: cross-fades in/out so consecutive scenes overlap without flicker. */
export default function Scene({ id, label, children, className = '' }) {
  return (
    <motion.section
      className={`scene scene--${id} ${className}`}
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.4, ease: 'easeInOut' } }}
      exit={{ opacity: 0, transition: { duration: 1.4, ease: 'easeInOut' } }}
    >
      {children}
    </motion.section>
  );
}
