import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Ganesha from './ornaments/Ganesha';
import Divider from './ornaments/Divider';
import Corner from './ornaments/Corner';

/** Loading + "Open invitation" screen. Music may only start after this button is pressed. */
export default function Intro({ config, progress, ready, onStart, failed }) {
  const pct = Math.round(progress * 100);
  return (
    <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04, transition: { duration: 1.2, ease: 'easeInOut' } }}>
      <div className="intro__frame">
        <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />
        <Ganesha size={68} className="gold" />
        <p className="intro__eyebrow">{config.welcome.eyebrow}</p>
        <h1 className="intro__names script">
          {config.bride.name}<span className="amp"> &amp; </span>{config.groom.name}
        </h1>
        <Divider width={170} delay={0.6} className="gold" />
        <AnimatePresence mode="wait">
          {!ready ? (
            <motion.div key="loading" className="loader" exit={{ opacity: 0 }} role="status" aria-live="polite">
              <div className="loader__bar"><span style={{ transform: `scaleX(${progress})` }} /></div>
              <p className="loader__label">Preparing your invitation… {pct}%</p>
            </motion.div>
          ) : (
            <motion.div key="start" className="start" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <button type="button" className="btn btn--maroon btn--lg" onClick={onStart} autoFocus>
                <Sparkles aria-hidden="true" size={20} /> Open Invitation
              </button>
              <p className="start__hint">Best enjoyed with sound on</p>
              {failed > 0 && <p className="start__warn">Some artwork could not be loaded. Please check your connection.</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
