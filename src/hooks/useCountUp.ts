import { useEffect, useState } from 'react';

export function useCountUp(
  target: number,
  durationMs = 950,
  delayMs = 200,
  decimals = 0,
): string {
  const [value, setValue] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const timeoutId = window.setTimeout(() => {
      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(target * eased);
        if (progress < 1) {
          frameId = window.requestAnimationFrame(step);
        } else {
          setValue(target);
        }
      };
      frameId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [target, durationMs, delayMs]);

  return value.toFixed(decimals);
}
