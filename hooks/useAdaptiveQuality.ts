'use client';

import { useEffect, useState } from 'react';

export function useAdaptiveQuality() {
  const [shouldReduce, setShouldReduce] = useState(false);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationFrameId: number;

    const checkFPS = () => {
      const currentTime = performance.now();
      frameCount++;

      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        if (fps < 40) {
          setShouldReduce(true);
        } else if (fps > 50) {
          setShouldReduce(false);
        }

        frameCount = 0;
        lastTime = currentTime;
      }

      animationFrameId = requestAnimationFrame(checkFPS);
    };

    animationFrameId = requestAnimationFrame(checkFPS);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return shouldReduce;
}
