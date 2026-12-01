import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experiences } from '../data/experience';
import CompanyLogo from './CompanyLogo';
import { Reveal, RichText, easeOut } from '../lib/ui';

function PlusButton({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? 'Show less' : 'Show more'}
      className="grid place-items-center w-9 h-9 rounded-full bg-ink text-white hover:bg-black transition-colors shrink-0"
    >
      <motion.svg viewBox="0 0 16 16" width="14" height="14" animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35, ease: easeOut }}>
        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </motion.svg>
    </button>
  );
}

function Role({ exp, i }) {
  const [open, setOpen] = useState(false);
  const more = exp.highlights.length > 0;
  return (
    <Reveal delay={Math.min(i * 0.05, 0.2)} className="rounded-[28px] bg-white p-7 sm:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-shadow duration-500">
      <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
        <CompanyLogo id={exp.id} name={exp.company} size={64} />
        <div className="flex-1 min-w-0">
          {exp.current && <p className="text-[14px] font-semibold text-[#bf4800] mb-1">Current role</p>}
          <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-ink leading-tight">{exp.role}</h3>
          <p className="mt-1 text-[17px] text-gray-soft">
            {exp.company} · {exp.location}
          </p>
          <p className="mt-5 text-[17px] leading-[1.5] text-ink/80 max-w-[640px]">{exp.teaser}</p>

          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: easeOut }}
                className="overflow-hidden"
              >
                <div className="pt-6 space-y-4 max-w-[680px]">
                  {exp.highlights.map((h, k) => (
                    <li key={k} className="text-[16px] leading-[1.55] text-gray-soft list-none">
                      <RichText text={h} />
                    </li>
                  ))}
                </div>
              </motion.ul>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-[14px] text-gray">{exp.tags.join('  ·  ')}</p>
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4 sm:self-stretch">
          <p className="text-[14px] text-gray whitespace-nowrap">{exp.period}</p>
          {more && <PlusButton open={open} onClick={() => setOpen((o) => !o)} />}
        </div>
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-mist text-ink py-28 sm:py-40">
      <div className="container-x max-w-[1000px]">
        <Reveal>
          <h2 className="headline">Experience.</h2>
          <p className="mt-4 text-[21px] text-gray-soft max-w-[560px] leading-snug">
            From automotive integrations to card payments, cloud infrastructure and retail — and now, Amazon.
          </p>
        </Reveal>
        <div className="mt-14 space-y-5">
          {experiences.map((e, i) => (
            <Role key={e.id} exp={e} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
