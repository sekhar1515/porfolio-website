import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { easeOut } from '../lib/ui';

const items = [
  { id: 'experience', label: 'Experience' },
  { id: 'arth', label: 'Arth' },
  { id: 'skills', label: 'Skills' },
  { id: 'companies', label: 'Offers' },
  { id: 'contact', label: 'Contact' },
];

function go(id) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 48, behavior: 'smooth' });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...items.map((i) => i.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 h-12 border-b border-white/[0.08]"
        style={{ background: 'rgba(22,22,23,0.72)', backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)' }}
      >
        <nav className="container-x flex h-full items-center justify-between">
          <button onClick={() => go('home')} className="text-[15px] font-semibold tracking-[-0.01em] text-white/90 hover:text-white transition-colors">
            Sekhar Reddy
          </button>
          <ul className="hidden md:flex items-center gap-8">
            {items.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => go(id)}
                  className={`text-[12px] tracking-[0.01em] transition-colors duration-300 ${active === id ? 'text-white' : 'text-[#d2d2d7]/80 hover:text-white'}`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a href="mailto:sekharreddy1515@gmail.com" className="hidden sm:inline-flex rounded-full bg-blue px-3 py-1 text-[12px] text-white hover:bg-blue-hover transition-colors">
              Say hello
            </a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="md:hidden relative w-8 h-8">
              <motion.span className="absolute left-2 right-2 h-[1.5px] bg-white rounded" animate={open ? { top: 15, rotate: 45 } : { top: 12, rotate: 0 }} transition={{ duration: 0.3, ease: easeOut }} />
              <motion.span className="absolute left-2 right-2 h-[1.5px] bg-white rounded" animate={open ? { top: 15, rotate: -45 } : { top: 19, rotate: 0 }} transition={{ duration: 0.3, ease: easeOut }} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-12 z-40 bg-[#161617] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="container-x pt-8">
              {items.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: easeOut }}>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => go(id), 250);
                    }}
                    className="py-2 text-[28px] font-semibold tracking-[-0.02em] text-[#e8e8ed]"
                  >
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
