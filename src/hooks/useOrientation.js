import { useEffect, useState } from 'react';

const query = '(orientation: portrait)';

/** 'portrait' or 'landscape', kept in sync with the viewport. */
export function useOrientation() {
  const get = () => (typeof window !== 'undefined' && window.matchMedia(query).matches ? 'portrait' : 'landscape');
  const [orientation, setOrientation] = useState(get);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setOrientation(mql.matches ? 'portrait' : 'landscape');
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return orientation;
}
