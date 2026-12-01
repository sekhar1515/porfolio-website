import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Soft ring that trails the pointer and swells over links. Desktop only. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!e.target.closest?.('a, button, [data-cursor]'));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', d);
    window.addEventListener('pointerup', u);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', d);
      window.removeEventListener('pointerup', u);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = hover ? 56 : 28;
  return (
    <>
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 z-[300] pointer-events-none rounded-full border mix-blend-difference"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          borderColor: hover ? 'rgba(255,159,28,0.9)' : 'rgba(255,255,255,0.5)',
          backgroundColor: hover ? 'rgba(255,159,28,0.15)' : 'rgba(255,255,255,0)',
          scale: down ? 0.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 z-[300] pointer-events-none w-1.5 h-1.5 rounded-full bg-saffron"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  );
}
