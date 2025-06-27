import { useEffect, useRef } from "react";

export function FrameRender(props: {
  fps: number,
  update: () => void,
}) {
  const load = useRef(false);

  useEffect(() => {
    if (load.current) return;

    const frame_interval = (1000 / props.fps) * 0.9;
    let lastFrame = 0;

    const update = () => {
      const time = new Date().valueOf();
      if (time - lastFrame < frame_interval) {
        requestAnimationFrame(update);
        return;
      }
      lastFrame = time;

      props.update();
      window.requestAnimationFrame(update);
    };
    update();
    load.current = true;
  }, []);
  return <></>;
}
