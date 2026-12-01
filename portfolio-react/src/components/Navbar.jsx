import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ease } from '../lib/ui';

const items = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function go(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
}

export default function Navbar({ ready }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] z-[200] origin-left bg-gradient-to-r from-saffron via-ember to-pink-400" style={{ scaleX: progress }} />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -100 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.7, ease }}
        className="fixed top-4 inset-x-0 z-[150] flex justify-center px-4"
      >
        <nav className="glass rounded-full pl-5 pr-2 py-2 flex items-center gap-2 md:gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
          <button onClick={() => go('home')} className="font-display font-bold text-lg tracking-tight mr-1">
            SR<span className="text-saffron">.</span>
          </button>
          <ul className="hidden md:flex items-center gap-1">
            {items.map(({ id, label }) => (
              <li key={id} className="relative">
                <button
                  onClick={() => go(id)}
                  className={`relative z-10 px-4 py-2 text-sm rounded-full transition-colors duration-300 ${active === id ? 'text-night' : 'text-muted hover:text-ink'}`}
                >
                  {label}
                </button>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
              </li>
            ))}
          </ul>
          <a
            href="mailto:sekharreddy1515@gmail.com"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-ember text-night text-sm font-semibold px-4 py-2 hover:brightness-110 transition"
          >
            Say hi
          </a>
          <button onClick={() => setOpen((o) => !o)} className="md:hidden w-10 h-10 grid place-items-center rounded-full bg-white/5" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[140] bg-night/95 backdrop-blur-xl md:hidden flex flex-col justify-center px-8"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {items.map(({ id, label }, i) => (
              <div key={id} className="overflow-hidden">
                <motion.button
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }}
                  onClick={() => {
                    setOpen(false);
                    setTimeout(() => go(id), 300);
                  }}
                  className="font-display text-5xl font-semibold tracking-tight py-2 flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-saffron">0{i + 1}</span>
                  <span className={active === id ? 'text-gradient' : ''}>{label}</span>
                </motion.button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
