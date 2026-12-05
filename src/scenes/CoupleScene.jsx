import { motion } from 'framer-motion';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import { Layer } from '../components/Parallax';
import { Words, Script } from '../components/RevealText';

/** Scene 6 — the bride and groom gaze towards the temple at dusk. */
export default function CoupleScene({ config, duration }) {
  const { bride, groom, couple } = config;
  return (
    <Scene id="couple" label="The couple">
      <Plate name="couple" zoom={[1.08, 1.0]} duration={duration + 1.5} origin="50% 40%" />
      <Layer depth={8} className="corner-blooms">
        <Sprite name="blossom-cluster" className="bloom bloom--tl" />
        <Sprite name="blossom-cluster" className="bloom bloom--tr" flip />
      </Layer>
      <Layer depth={20} className="couple-layer" initial={{ opacity: 0, y: 50, scale: 1.04 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 2.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}>
        <Sprite name="couple" className="couple" />
      </Layer>
      <Petals count={20} seed={61} />
      <div className="caption caption--top">
        <Words as="p" className="caption__line" text={couple.line} delay={1.6} stagger={0.12} />
        <Script as="h2" className="caption__names" text={`${bride.name} & ${groom.name}`} delay={2.8} duration={2.2} />
      </div>
      <motion.div className="dusk-glow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 4 }} />
    </Scene>
  );
}
