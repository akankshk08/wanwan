import { createContext, useContext, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ParallaxContext = createContext(null);

/** Tracks the pointer (desktop) so layers can drift at different depths. */
export function ParallaxProvider({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 40, damping: 18, mass: 0.8 });
  const sy = useSpring(y, { stiffness: 40, damping: 18, mass: 0.8 });
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || still) return undefined;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 2);
      y.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [x, y]);
  return <ParallaxContext.Provider value={{ x: sx, y: sy }}>{children}</ParallaxContext.Provider>;
}

/** A positioned layer that shifts with the pointer by `depth` pixels. */
export function Layer({ depth = 0, className = '', style, children, ...motionProps }) {
  const ctx = useContext(ParallaxContext);
  const tx = useTransform(ctx.x, (v) => v * -depth);
  const ty = useTransform(ctx.y, (v) => v * -depth * 0.6);
  return (
    <motion.div className={`layer ${className}`} style={{ x: tx, y: ty, ...style }}>
      <motion.div className="layer__inner" {...motionProps}>{children}</motion.div>
    </motion.div>
  );
}
