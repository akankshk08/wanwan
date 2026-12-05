import { motion } from 'framer-motion';
import { plate } from '../lib/assets';

/**
 * Full-bleed background plate with portrait/landscape art direction and a slow cinematic zoom.
 * zoom: [from, to] scale; origin: CSS transform-origin.
 */
export default function Plate({ name, zoom = [1.02, 1.12], duration = 10, origin = '50% 50%', alt = '' }) {
  const src = plate(name);
  return (
    <motion.div className="plate" style={{ transformOrigin: origin }}
      initial={{ scale: zoom[0] }} animate={{ scale: zoom[1] }} transition={{ duration, ease: [0.25, 0.1, 0.25, 1] }}>
      <picture>
        <source media="(orientation: portrait)" srcSet={src.portrait} />
        <img src={src.landscape} alt={alt} draggable="false" decoding="async" />
      </picture>
    </motion.div>
  );
}
