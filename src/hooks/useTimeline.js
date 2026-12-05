import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives automatic scene progression. durations: seconds per scene (0 = hold).
 * Pausing keeps the remaining time so resuming continues where it left off.
 */
export function useTimeline(durations, { running }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const remaining = useRef(null);
  const deadline = useRef(0);
  const count = durations.length;
  const clamp = useCallback((i) => Math.max(0, Math.min(count - 1, i)), [count]);

  const goTo = useCallback((i) => { remaining.current = null; setIndex(clamp(i)); }, [clamp]);
  const next = useCallback(() => { remaining.current = null; setIndex((i) => clamp(i + 1)); }, [clamp]);
  const prev = useCallback(() => { remaining.current = null; setIndex((i) => clamp(i - 1)); }, [clamp]);
  const replay = useCallback(() => { remaining.current = null; setPaused(false); setIndex(0); }, []);
  const togglePause = useCallback(() => {
    setPaused((p) => {
      if (!p) remaining.current = Math.max(400, deadline.current - performance.now());
      return !p;
    });
  }, []);

  useEffect(() => {
    const total = (durations[index] || 0) * 1000;
    if (!running || paused || !total || index >= count - 1) return undefined;
    const ms = remaining.current ?? total;
    remaining.current = null;
    deadline.current = performance.now() + ms;
    const id = setTimeout(() => setIndex((i) => clamp(i + 1)), ms);
    return () => clearTimeout(id);
  }, [index, paused, running, durations, count, clamp]);

  return { index, paused, goTo, next, prev, replay, togglePause, count };
}
