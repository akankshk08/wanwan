import { CalendarHeart } from 'lucide-react';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import Divider from '../components/ornaments/Divider';
import { Layer } from '../components/Parallax';
import { Script, FadeUp } from '../components/RevealText';

/** Scene 7 — a full-screen "Save the Date" card over a watercolour landscape. */
export default function SaveTheDateScene({ config, duration }) {
  const { bride, groom, saveTheDate } = config;
  return (
    <Scene id="save-the-date" label="Save the date">
      <Plate name="save-the-date" zoom={[1.0, 1.08]} duration={duration + 1.5} origin="50% 85%" />
      <Layer depth={10} className="corner-blooms">
        <Sprite name="blossom-cluster" className="bloom bloom--tl" />
        <Sprite name="blossom-cluster" className="bloom bloom--tr" flip />
      </Layer>
      <Layer depth={24} className="pond-front" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, delay: 0.3 }}>
        <Sprite name="lotus" className="lotus lotus--l" />
        <Sprite name="lotus" className="lotus lotus--r" flip />
      </Layer>
      <Petals count={14} seed={71} />
      <div className="std-copy">
        <Script as="h2" className="std__heading" text={saveTheDate.heading} delay={0.8} duration={2.2} />
        <FadeUp delay={2.6} className="std__icon"><CalendarHeart aria-hidden="true" strokeWidth={1.3} /></FadeUp>
        <FadeUp delay={3} as="p" className="std__names">{bride.name} &amp; {groom.name}</FadeUp>
        <FadeUp delay={3.6} as="p" className="std__date">{saveTheDate.dateDisplay}</FadeUp>
        <Divider width={190} delay={4.2} className="maroon" />
      </div>
    </Scene>
  );
}
