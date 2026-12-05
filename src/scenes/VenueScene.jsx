import { motion } from 'framer-motion';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import { Layer } from '../components/Parallax';
import { Words, Script } from '../components/RevealText';

const drape = { duration: 3.4, delay: 0.3, ease: [0.65, 0, 0.35, 1] };

/** Scene 5 — the camera glides towards the decorated mandapam. */
export default function VenueScene({ config, duration }) {
  const { venue } = config;
  return (
    <Scene id="venue" label="The wedding venue">
      <Plate name="venue" zoom={[1.0, 1.28]} duration={duration + 1} origin="50% 50%" />
      <div className="warm-glow" />
      <Layer depth={30} className="venue-front" initial={{ scale: 1 }} animate={{ scale: 1.18 }} transition={{ duration: duration + 1, ease: [0.25, 0.1, 0.25, 1] }}>
        <Sprite name="lamp-standing" className="stand-lamp stand-lamp--l" />
        <Sprite name="lamp-standing" className="stand-lamp stand-lamp--r" />
        <span className="flicker flicker--l" /><span className="flicker flicker--r" />
      </Layer>
      <Layer depth={40} className="curtains">
        <motion.div className="curtain curtain--left" initial={{ x: '18%' }} animate={{ x: '-38%' }} transition={drape}><Sprite name="curtain-left" /></motion.div>
        <motion.div className="curtain curtain--right" initial={{ x: '-18%' }} animate={{ x: '38%' }} transition={drape}><Sprite name="curtain-right" /></motion.div>
      </Layer>
      <Petals count={18} seed={53} />
      <div className="caption caption--bottom">
        <Words as="p" className="eyebrow" text="The Venue" delay={2.2} />
        <Script as="h2" className="caption__script" text={venue.name} delay={2.6} />
        <Words as="p" className="caption__sub" text={venue.city} delay={3.6} />
      </div>
    </Scene>
  );
}
