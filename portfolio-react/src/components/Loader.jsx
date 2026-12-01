import { useEffect, useState } from 'react';
import { AnimatePresence, motion, animate } from 'framer-motion';
import { ease } from '../lib/ui';

/** Intro: a counter runs to 100, then the curtain lifts. */
export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(() => setShow(false), 180),
    });
    return () => c.stop();
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        onDone?.();
      }}
    >
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[400] bg-night flex flex-col justify-between p-6 sm:p-10"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex justify-between eyebrow">
            <span>Sekhar Reddy</span>
            <span>Portfolio · 2026</span>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="font-display text-[clamp(2.2rem,7vw,5rem)] font-semibold tracking-tight leading-none"
            >
              Building things that <span className="font-serif italic font-normal text-gradient">scale.</span>
            </motion.p>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px flex-1 mr-6 bg-white/10 relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-saffron to-ember" style={{ width: `${count}%` }} />
            </div>
            <span className="font-display font-semibold text-[clamp(3rem,12vw,8rem)] leading-none tabular-nums">{count}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
