import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import config from './config/weddingConfig';
import { SCENES } from './scenes';
import { assetList } from './lib/assets';
import { useOrientation } from './hooks/useOrientation';
import { usePreloader } from './hooks/usePreloader';
import { useMusic } from './hooks/useMusic';
import { useTimeline } from './hooks/useTimeline';
import { ParallaxProvider } from './components/Parallax';
import Intro from './components/Intro';
import { MusicControl, PauseControl, ReplayControl, SceneNav } from './components/Controls';

export default function App() {
  const orientation = useOrientation();
  const urls = useMemo(() => assetList(orientation), [orientation]);
  const { progress, done, failed } = usePreloader(urls);
  const [started, setStarted] = useState(false);
  const [playId, setPlayId] = useState(0); // bump to remount scenes on replay
  const music = useMusic(config.music);
  const durations = useMemo(() => SCENES.map((s) => Number(config.timing[s.timingKey]) || 0), []);
  const tl = useTimeline(durations, { running: started });

  useEffect(() => { document.title = config.meta.pageTitle; }, []);

  const start = useCallback(() => { setStarted(true); music.begin(); }, [music]);
  const replay = useCallback(() => { setPlayId((n) => n + 1); tl.replay(); }, [tl]);

  // Keyboard: ← → navigate, space pauses, M toggles music.
  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => {
      if (e.target.closest('button, a')) { if (e.key === ' ') return; }
      if (e.key === 'ArrowRight') tl.next();
      else if (e.key === 'ArrowLeft') tl.prev();
      else if (e.key === ' ') { e.preventDefault(); tl.togglePause(); }
      else if (e.key.toLowerCase() === 'm') music.toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, tl, music]);

  const { Component, key } = SCENES[tl.index];

  return (
    <MotionConfig reducedMotion="user">
      <ParallaxProvider>
        <main className={`stage ${tl.paused ? 'stage--paused' : ''}`}>
          {started && (
            <AnimatePresence initial={false}>
              <Component key={`${key}-${playId}`} config={config} duration={durations[tl.index] || 10} onReplay={replay} />
            </AnimatePresence>
          )}
          <AnimatePresence>
            {!started && <Intro key="intro" config={config} progress={progress} ready={done} failed={failed.length} onStart={start} />}
          </AnimatePresence>
          {started && (
            <div className="hud">
              <SceneNav scenes={SCENES} index={tl.index} durations={durations} paused={tl.paused}
                onGo={tl.goTo} onPrev={tl.prev} onNext={tl.next} />
              <div className="hud__right">
                <PauseControl paused={tl.paused} onToggle={tl.togglePause} />
                {music.available && <MusicControl on={music.on} onToggle={music.toggle} />}
                <ReplayControl onReplay={replay} />
              </div>
            </div>
          )}
          <p className="sr-only" aria-live="polite">{started ? `Scene ${tl.index + 1} of ${SCENES.length}: ${SCENES[tl.index].title}` : ''}</p>
        </main>
      </ParallaxProvider>
    </MotionConfig>
  );
}
