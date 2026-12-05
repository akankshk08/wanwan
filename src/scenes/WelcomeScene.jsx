import { motion } from 'framer-motion';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import Divider from '../components/ornaments/Divider';
import { Layer } from '../components/Parallax';
import { Swing, Toran } from '../components/HangingDecor';
import { Words } from '../components/RevealText';

/** Scene 1 — golden-hour palace courtyard with a slow push-in. */
export default function WelcomeScene({ config, duration }) {
  const { welcome } = config;
  return (
    <Scene id="welcome" label="Welcome">
      <Plate name="welcome" zoom={[1.0, 1.14]} duration={duration + 2} origin="50% 58%" />
      <div className="sun-bloom" />
      <Layer depth={22} className="frame-pillars" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}>
        <Sprite name="pillar-stone" className="pillar pillar--left" />
        <Sprite name="pillar-stone" className="pillar pillar--right" flip />
      </Layer>
      <Toran delay={0.3} />
      <Swing name="lamp-hanging" x={14} len={36} delay={0.6} />
      <Swing name="lamp-hanging" x={86} len={36} delay={0.8} period={5.6} />
      <Swing name="bell" x={28} len={24} delay={1} amp={3.5} period={4.2} className="swing--small" />
      <Swing name="bell" x={72} len={24} delay={1.1} amp={3.5} period={4.6} className="swing--small" />
      <Petals count={16} seed={11} />
      <div className="welcome-copy">
        <div className="halo" />
        <Words as="p" className="eyebrow" text={welcome.eyebrow} delay={1.4} />
        <Words as="h1" className="display-title" text={welcome.title} delay={1.9} stagger={0.14} />
        <Divider width={200} delay={3} className="gold" />
        <Words as="p" className="subtitle" text={welcome.subtitle} delay={3.4} />
      </div>
      <motion.div className="cinematic-bars" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 2.4, delay: 0.4 }} />
    </Scene>
  );
}
