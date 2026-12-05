import { motion } from 'framer-motion';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import { sprite } from '../lib/assets';

function DoorArt({ side }) {
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={sprite(`door-${side}`)} />
      <img src={sprite(`door-${side}-wide`)} alt="" aria-hidden="true" draggable="false" />
    </picture>
  );
}
import Petals from '../components/Petals';
import { Layer } from '../components/Parallax';
import { Toran, Strands } from '../components/HangingDecor';

const doorEase = [0.55, 0.05, 0.25, 1];

/** Scene 2 — carved palace doors swing open onto an illuminated courtyard. */
export default function PalaceEntranceScene({ duration }) {
  return (
    <Scene id="entrance" label="The royal entrance">
      <Plate name="courtyard" zoom={[1.0, 1.2]} duration={duration + 1.5} origin="50% 55%" />
      <motion.div className="light-burst" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35] }} transition={{ duration: 4.5, delay: 1.6, times: [0, 0.45, 1] }} />
      <motion.div className="door-stage" initial={{ scale: 1 }} animate={{ scale: 1.35, opacity: [1, 1, 0] }}
        transition={{ duration: 3.2, delay: 3.6, ease: 'easeIn', times: [0, 0.7, 1] }}>
        <div className="doors">
          <motion.div className="door door--left" initial={{ rotateY: 0 }} animate={{ rotateY: -102 }} transition={{ duration: 3.6, delay: 1.2, ease: doorEase }}>
            <DoorArt side="left" />
            <motion.div className="door__shade" initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ duration: 3.6, delay: 1.2 }} />
          </motion.div>
          <motion.div className="door door--right" initial={{ rotateY: 0 }} animate={{ rotateY: 102 }} transition={{ duration: 3.6, delay: 1.2, ease: doorEase }}>
            <DoorArt side="right" />
            <motion.div className="door__shade" initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ duration: 3.6, delay: 1.2 }} />
          </motion.div>
          <motion.div className="door-seam" initial={{ opacity: 0, scaleY: 0.2 }} animate={{ opacity: [0, 1, 0], scaleY: 1 }} transition={{ duration: 1.6, delay: 0.6 }} />
        </div>
        <Layer depth={14} className="frame-pillars">
          <Sprite name="pillar-wood" className="pillar pillar--left" />
          <Sprite name="pillar-wood" className="pillar pillar--right" flip />
        </Layer>
        <Strands side="left" count={3} delay={0.2} />
        <Strands side="right" count={3} delay={0.3} />
        <Toran delay={0} />
      </motion.div>
      <Petals count={24} seed={23} />
    </Scene>
  );
}
