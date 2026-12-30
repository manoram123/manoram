import { useEffect, useRef, useState } from "react";
import {
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

// A clock that runs from 0 to 1 and starts over. It rests while off screen, and
// starts paused at `still` for visitors who prefer reduced motion.
export const useLoop = (seconds: number, still: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const progress = useMotionValue(still);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useAnimationFrame((_, delta) => {
    if (!playing || !inView) return;
    // Capped, so returning to the tab doesn't make the loop skip.
    const step = Math.min(delta, 50) / 1000 / seconds;
    progress.set((progress.get() + step) % 1);
  });

  return { ref, progress, playing, toggle: () => setPlaying((val) => !val) };
};
