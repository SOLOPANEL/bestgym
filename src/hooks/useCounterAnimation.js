import { useEffect, useState } from 'react';
import useIntersectionObserver from './useIntersectionObserver.js';

export default function useCounterAnimation(target, duration = 1300) {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.35 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isIntersecting) {
      return undefined;
    }

    let frameId;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((target * eased).toFixed(target % 1 === 0 ? 0 : 1)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [duration, isIntersecting, target]);

  return { ref, value };
}
