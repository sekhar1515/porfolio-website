import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { experiences } from '../data/experience';
import CompanyLogo from './CompanyLogo';
import { Chevron, Reveal, RichText, easeOut } from '../lib/ui';
import { lockScroll } from '../lib/smoothScroll';

const spring = { type: 'spring', stiffness: 260, damping: 30 };

/* Card scales and brightens as it scrolls into place, Apple-style. */
function ScrollIn({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 65%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);
  return (
    <motion.div ref={ref} style={{ scale, opacity, y }}>
      {children}
    </motion.div>
  );
}

function Card({ exp, onOpen }) {
  return (
    <motion.button
      layoutId={`card-${exp.id}`}
      onClick={onOpen}
      transition={spring}
      whileHover={{ scale: 1.012 }}
      whileTap={{ scale: 0.99 }}
      className="group w-full text-left rounded-[28px] bg-tile p-7 sm:p-10 border border-white/[0.06] hover:border-white/[0.14] transition-colors"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
        <motion.div layoutId={`logo-${exp.id}`} transition={spring}>
          <CompanyLogo id={exp.id} name={exp.company} size={64} />
        </motion.div>
        <div className="flex-1 min-w-0">
          {exp.current && <p className="text-[14px] font-semibold text-[#ff9f0a] mb-1">Current role</p>}
          <motion.h3 layoutId={`title-${exp.id}`} transition={spring} className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white leading-tight">
            {exp.role}
          </motion.h3>
          <p className="mt-1 text-[17px] text-gray">
            {exp.company} · {exp.period}
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[15px] text-blue-sky opacity-70 group-hover:opacity-100 transition-opacity">
          Details <Chevron />
        </span>
      </div>
      <p className="mt-5 sm:pl-[92px] text-[17px] leading-[1.5] text-white/70 max-w-[760px]">{exp.teaser}</p>
    </motion.button>
  );
}

function Detail({ exp, onClose }) {
  useEffect(() => {
    lockScroll(true);
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-8 overflow-y-auto" data-lenis-prevent>
      <motion.div
        className="fixed inset-0 bg-black/70"
        style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
      />
      <motion.article
        layoutId={`card-${exp.id}`}
        transition={spring}
        role="dialog"
        aria-modal="true"
        aria-label={`${exp.role} at ${exp.company}`}
        className="relative w-full max-w-[820px] my-auto rounded-[32px] bg-[#1d1d1f] p-8 sm:p-14 border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 sm:right-7 sm:top-7 grid place-items-center w-9 h-9 rounded-full bg-[#333336] text-white/80 hover:text-white hover:bg-[#424245] transition-colors"
        >
          <svg viewBox="0 0 16 16" width="12" height="12">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <motion.div layoutId={`logo-${exp.id}`} transition={spring} className="inline-block">
          <CompanyLogo id={exp.id} name={exp.company} size={80} />
        </motion.div>
        {exp.current && <p className="mt-6 text-[15px] font-semibold text-[#ff9f0a]">Current role</p>}
        <motion.h3
          layoutId={`title-${exp.id}`}
          transition={spring}
          className={`${exp.current ? 'mt-1' : 'mt-6'} font-semibold tracking-tighter2 leading-[1.08] text-white`}
          style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)' }}
        >
          {exp.role}
        </motion.h3>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ delay: 0.15, duration: 0.6, ease: easeOut }}>
          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5">
            {[
              ['Company', exp.company],
              ['Period', exp.period],
              ['Location', exp.location],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] text-gray">{k}</dt>
                <dd className="mt-0.5 text-[17px] text-white">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-7 text-[19px] sm:text-[21px] leading-[1.45] text-white/85 tracking-[-0.01em]">{exp.teaser}</p>

          {exp.highlights.length > 0 && (
            <>
              <h4 className="mt-10 text-[13px] font-semibold uppercase tracking-[0.08em] text-gray">Impact</h4>
              <ul className="mt-4 space-y-5">
                {exp.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: easeOut }}
                    className="flex gap-4 text-[16px] sm:text-[17px] leading-[1.55] text-gray"
                  >
                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-blue-sky" />
                    <span>
                      <RichText text={h} strongClass="font-semibold text-white" />
                    </span>
                  </motion.li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-10 flex flex-wrap gap-2">
            {exp.tags.map((t) => (
              <span key={t} className="rounded-full bg-[#2c2c2e] px-3.5 py-1.5 text-[14px] text-white/80">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export default function Experience() {
  const [openId, setOpenId] = useState(null);
  const open = experiences.find((e) => e.id === openId);
  const close = useCallback(() => setOpenId(null), []);

  return (
    <section id="experience" className="bg-black py-28 sm:py-40">
      <div className="container-x max-w-[1000px]">
        <Reveal>
          <h2 className="headline text-white">Experience.</h2>
          <p className="mt-4 text-[21px] text-gray max-w-[560px] leading-snug">
            From automotive integrations to card payments, cloud infrastructure and retail — and now, Amazon. Tap a role for the details.
          </p>
        </Reveal>
        <div className="mt-14 space-y-5">
          {experiences.map((e) => (
            <ScrollIn key={e.id}>
              <Card exp={e} onOpen={() => setOpenId(e.id)} />
            </ScrollIn>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <Detail key={open.id} exp={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
