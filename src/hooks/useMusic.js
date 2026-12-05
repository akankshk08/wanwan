import { useCallback, useEffect, useRef, useState } from 'react';
import { createAmbientMusic } from '../lib/ambientMusic';

/**
 * Background music that only starts after a user gesture (browser autoplay rules).
 * Uses config.src if given, otherwise the built-in generative ambience.
 */
export function useMusic({ enabled = true, src = '', volume = 0.5 } = {}) {
  const [on, setOn] = useState(false);
  const engine = useRef(null);

  const begin = useCallback(() => {
    if (!enabled || engine.current) return;
    try {
      if (src) {
        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = volume;
        engine.current = {
          play: () => audio.play().catch(() => setOn(false)),
          pause: () => audio.pause(),
          suspend: () => audio.pause(),
          resume: () => audio.play().catch(() => {}),
        };
      } else {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const music = createAmbientMusic(ctx, ctx.destination);
        let started = false;
        engine.current = {
          play: () => {
            ctx.resume();
            if (!started) { music.start(volume); started = true; } else music.fadeTo(volume, 1);
          },
          pause: () => music.fadeTo(0, 0.8),
          suspend: () => ctx.suspend(),
          resume: () => ctx.resume(),
        };
      }
      engine.current.play();
      setOn(true);
    } catch {
      setOn(false);
    }
  }, [enabled, src, volume]);

  const toggle = useCallback(() => {
    if (!engine.current) { begin(); return; }
    setOn((prev) => {
      if (prev) engine.current.pause(); else engine.current.play();
      return !prev;
    });
  }, [begin]);

  // Pause audio while the tab is hidden.
  useEffect(() => {
    const onVis = () => {
      if (!engine.current) return;
      if (document.hidden) engine.current.suspend(); else if (on) engine.current.resume();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [on]);

  return { on, begin, toggle, available: enabled };
}
