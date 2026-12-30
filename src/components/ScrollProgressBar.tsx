import { useEffect, useState } from 'react';
import { calculateScrollProgress } from '../utils/scrollAnimation';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const next = calculateScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setProgress(next);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04] overflow-hidden"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
