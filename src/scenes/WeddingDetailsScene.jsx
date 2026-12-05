import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import Scene from '../components/Scene';
import Plate from '../components/Plate';
import Sprite from '../components/Sprite';
import Petals from '../components/Petals';
import Divider from '../components/ornaments/Divider';
import Corner from '../components/ornaments/Corner';
import { Layer } from '../components/Parallax';
import { Script, FadeUp, Words } from '../components/RevealText';

function Person({ person, delay }) {
  return (
    <FadeUp delay={delay} className="person">
      <p className="person__name">{person.fullName}</p>
      {person.parents && <p className="person__parents">{person.parents}</p>}
    </FadeUp>
  );
}

function Row({ icon: Icon, label, children, delay }) {
  return (
    <motion.li className="detail-row" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      <Icon className="detail-row__icon" aria-hidden="true" strokeWidth={1.5} />
      <div><span className="sr-only">{label}: </span>{children}</div>
    </motion.li>
  );
}

/** Scene 4 — ceremony details over a temple tank at sunset. */
export default function WeddingDetailsScene({ config, duration }) {
  const { bride, groom, ceremony, venue } = config;
  return (
    <Scene id="details" label="Wedding details">
      <Plate name="temple" zoom={[1.1, 1.0]} duration={duration + 1.5} origin="30% 50%" />
      <Layer depth={24} className="pond-front" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2 }}>
        <Sprite name="lotus" className="lotus lotus--l" />
        <Sprite name="lotus" className="lotus lotus--r" flip />
        <Sprite name="banana-leaf" className="leaf leaf--tr" flip />
      </Layer>
      <Petals count={10} seed={41} />
      <div className="details-wrap">
        <motion.article className="card card--details" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <Corner pos="tl" size={48} /><Corner pos="tr" size={48} /><Corner pos="bl" size={48} /><Corner pos="br" size={48} />
          <Script as="h2" className="details__title" text={ceremony.title} delay={1.2} />
          <div className="people">
            <Person person={bride} delay={2} />
            <FadeUp delay={2.4} className="amp amp--small" y={4}>&amp;</FadeUp>
            <Person person={groom} delay={2.7} />
          </div>
          <Divider width={150} delay={3.2} className="gold" />
          <ul className="details-list">
            {ceremony.dateDisplay && <Row icon={CalendarDays} label="Date" delay={3.6}>{ceremony.dateDisplay}</Row>}
            {ceremony.muhurtham && <Row icon={Clock} label="Muhurtham" delay={4}><span className="muted">Muhurtham · </span>{ceremony.muhurtham}</Row>}
            {venue.name && (
              <Row icon={MapPin} label="Venue" delay={4.4}>
                {venue.name}
                {(venue.address || venue.city) && <span className="detail-row__sub">{[venue.address, venue.city].filter(Boolean).join(', ')}</span>}
              </Row>
            )}
          </ul>
          <Words className="details__message" text={ceremony.message} delay={5.2} stagger={0.05} />
        </motion.article>
      </div>
    </Scene>
  );
}
