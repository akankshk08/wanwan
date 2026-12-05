import { useEffect, useState } from 'react';

/** Loads and decodes images up front so scenes never flash in half-loaded. */
export function usePreloader(urls) {
  const key = urls.join('|');
  const [state, setState] = useState({ loaded: 0, total: urls.length, failed: [] });

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const failed = [];
    setState({ loaded: 0, total: urls.length, failed: [] });
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      const finish = (ok) => {
        if (cancelled) return;
        loaded += 1;
        if (!ok) failed.push(src);
        setState({ loaded, total: urls.length, failed: [...failed] });
      };
      img.decode().then(() => finish(true), () => finish(false));
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const progress = state.total ? state.loaded / state.total : 1;
  return { progress, done: state.loaded >= state.total, failed: state.failed };
}
