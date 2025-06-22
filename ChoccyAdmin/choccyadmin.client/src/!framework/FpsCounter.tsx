import { useEffect, useRef } from 'react';

export function FpsCounter(props: {
  onFpsChange?: (fps: number) => void;
}) {
  const lastTime = useRef(Date.now());
  const fps = useRef(0);
  const load = useRef(false);

  useEffect(() => {
    if (load.current) return;

    const updateFps = () => {
      const now = Date.now();
      fps.current += 1;
      if (now - lastTime.current >= 1000) {
        lastTime.current = now;
        if (props.onFpsChange) {
          props.onFpsChange?.(fps.current);
          fps.current = 0;
        }
      }
      requestAnimationFrame(updateFps);
    };
    updateFps();
    load.current = true;
  }, []);

  return undefined;
}
