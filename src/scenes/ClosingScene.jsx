import { CalendarPlus, MapPinned, RotateCcw } from 'lucide-react';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import Elephant from '../components/ornaments/Elephant';
import Divider from '../components/ornaments/Divider';
import { Layer } from '../components/Parallax';
import { Swing } from '../components/HangingDecor';
import { Words, Script, FadeUp } from '../components/RevealText';
import { canBuildCalendar, downloadCalendar } from '../lib/calendar';
import { safeHttpsUrl } from '../lib/safeUrl';

const GOLD = ['#E9C46A', '#F6DE98', '#C9A24A', '#FFF8EC'];

/** Scene 8 — thank-you message with replay, calendar and map actions. */
export default function ClosingScene({ config, onReplay }) {
  const { bride, groom, closing, ceremony, venue } = config;
  const mapUrl = safeHttpsUrl(venue.mapUrl);
  const showCalendar = canBuildCalendar(ceremony);
  return (
    <Scene id="closing" label="Thank you">
      <Plate name="closing" zoom={[1.0, 1.06]} duration={14} />
      <Swing name="lamp-hanging" x={10} len={34} delay={0.3} />
      <Swing name="lamp-hanging" x={90} len={34} delay={0.5} period={5.8} />
      <Layer depth={24} className="leaves" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2 }}>
        <Sprite name="banana-leaf" className="leaf leaf--bl" />
        <Sprite name="banana-leaf" className="leaf leaf--br" flip />
      </Layer>
      <Petals count={14} seed={81} palette={GOLD} />
      <div className="closing-copy">
        <Elephant width={220} delay={0.4} className="gold elephant" />
        <Words as="p" className="closing__message" text={closing.message} delay={2.4} stagger={0.1} />
        <Script as="h2" className="closing__names" text={`${bride.name} & ${groom.name}`} delay={3.6} duration={2.2} />
        <Divider width={190} delay={5} className="gold" />
        {closing.signOff && <FadeUp delay={5.4} as="p" className="closing__signoff">{closing.signOff}</FadeUp>}
        {closing.hashtag && <FadeUp delay={5.6} as="p" className="closing__hashtag">{closing.hashtag}</FadeUp>}
        <FadeUp delay={5.8} className="closing__actions">
          <button type="button" className="btn btn--gold" onClick={onReplay}>
            <RotateCcw aria-hidden="true" size={18} /> Replay Invitation
          </button>
          {showCalendar && (
            <button type="button" className="btn btn--ghost" onClick={() => downloadCalendar(config)}>
              <CalendarPlus aria-hidden="true" size={18} /> Add to Calendar
            </button>
          )}
          {mapUrl && (
            <a className="btn btn--ghost" href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPinned aria-hidden="true" size={18} /> View Venue Map
            </a>
          )}
        </FadeUp>
      </div>
    </Scene>
  );
}
