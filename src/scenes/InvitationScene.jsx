import { motion } from 'framer-motion';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import Ganesha from '../components/ornaments/Ganesha';
import Divider from '../components/ornaments/Divider';
import Corner from '../components/ornaments/Corner';
import { Layer } from '../components/Parallax';
import { Swing } from '../components/HangingDecor';
import { Words, Script, FadeUp } from '../components/RevealText';

/** Scene 3 — the ornate ivory invitation card is revealed. */
export default function InvitationScene({ config, duration }) {
  const { bride, groom, invitation } = config;
  return (
    <Scene id="invitation" label="Invitation">
      <Plate name="invitation" zoom={[1.0, 1.06]} duration={duration + 1.5} />
      <Layer depth={10} className="corner-blooms">
        <Sprite name="blossom-cluster" className="bloom bloom--tl" />
        <Sprite name="blossom-cluster" className="bloom bloom--tr" flip />
      </Layer>
      <Swing name="lamp-hanging" x={9} len={30} delay={0.4} />
      <Swing name="lamp-hanging" x={91} len={30} delay={0.6} period={5.8} />
      <Layer depth={26} className="leaves" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}>
        <Sprite name="banana-leaf" className="leaf leaf--bl" />
        <Sprite name="banana-leaf" className="leaf leaf--br" flip />
      </Layer>
      <div className="card-wrap">
        <motion.article className="card card--ivory"
          initial={{ opacity: 0, scale: 0.9, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}>
          <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />
          <FadeUp delay={1.2} className="card__emblem"><Ganesha size={74} delay={1.3} /></FadeUp>
          <Words className="card__blessing" text={invitation.blessing} delay={2.4} stagger={0.06} />
          <Words className="card__message" text={invitation.message} delay={3} stagger={0.05} />
          <Script as="h2" className="name name--bride" text={bride.name} delay={3.9} />
          <FadeUp delay={5} className="amp" y={6}>&amp;</FadeUp>
          <Script as="h2" className="name name--groom" text={groom.name} delay={5.3} />
          <Divider width={170} delay={6.4} className="gold" />
        </motion.article>
      </div>
      <Petals count={12} seed={31} />
    </Scene>
  );
}
