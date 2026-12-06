import { useEffect, useState } from 'react';

function query() {
  return window.matchMedia('(prefers-reduced-motion: reduce)');
}

export default function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() =>
    typeof window !== 'undefined' ? query().matches : false
  );

  useEffect(() => {
    const media = query();
    const onChange = () => setReduce(media.matches);

    if (media.addEventListener) {
      media.addEventListener('change', onChange);
    } else {
      media.addListener(onChange);
    }

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener('change', onChange);
      } else {
        media.removeListener(onChange);
      }
    };
  }, []);

  return reduce;
}
