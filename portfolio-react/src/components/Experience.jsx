import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';
import CompanyLogo from './CompanyLogo';
import { RichText, SectionHeading, ease, spotlightHandlers } from '../lib/ui';

function Item({ exp, index }) {
  const [open, setOpen] = useState(index === 1);
  const hasMore = exp.highlights.length > 0;

  return (
    <motion.li
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease }}
      className="relative pl-10 md:pl-16 pb-10 last:pb-0"
    >
      {/* Node */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
        className="absolute left-0 md:left-[7px] top-8 -translate-x-1/2 md:translate-x-0 w-4 h-4 rounded-full border-2 border-night"
        style={{ background: exp.color, boxShadow: `0 0 0 4px ${exp.color}25, 0 0 24px ${exp.color}80` }}
      >
        {exp.current && <span className="absolute inset-0 rounded-full ping-soft" style={{ background: exp.color }} />}
      </motion.span>

      <div
        {...spotlightHandlers()}
        className={`spotlight rounded-3xl p-6 md:p-8 ${exp.featured ? 'spin-border' : ''}`}
      >
        <div className={`absolute inset-0 rounded-3xl ${exp.featured ? 'bg-panel' : 'glass'}`} style={{ zIndex: exp.featured ? -1 : -2 }} />
        {exp.featured && (
          <div
            className="absolute inset-0 rounded-3xl opacity-60 pointer-events-none"
            style={{ zIndex: -1, background: 'radial-gradient(600px circle at 100% 0%, rgba(255,153,0,0.18), transparent 50%)' }}
          />
        )}

        <div className="flex flex-wrap items-start gap-4 md:gap-5">
          <CompanyLogo id={exp.id} name={exp.company} domain={exp.domain} initials={exp.initials} color={exp.color} size={52} />
          <div className="flex-1 min-w-[200px]">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight">{exp.company}</h3>
              {exp.current && (
                <span className="rounded-full bg-saffron/15 text-saffron text-[10px] font-mono uppercase tracking-wider px-2 py-0.5">Current</span>
              )}
            </div>
            <p className="text-ink/80 mt-0.5">{exp.role}</p>
          </div>
          <div className="text-left md:text-right">
            <p className="font-mono text-xs text-ink/80">{exp.period}</p>
            <p className="mt-1 text-xs text-muted inline-flex items-center gap-1">
              <MapPin size={11} /> {exp.location}
            </p>
          </div>
        </div>

        <p className="mt-5 text-muted leading-relaxed">{exp.teaser}</p>

        <AnimatePresence initial={false}>
          {open && hasMore && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="overflow-hidden"
            >
              {exp.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                  className="mt-4 flex gap-3 text-[15px] text-muted leading-relaxed"
                >
                  <span className="mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full" style={{ background: exp.color }} />
                  <span>
                    <RichText text={h} />
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {exp.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {hasMore && (
            <button
              onClick={() => setOpen((o) => !o)}
              className="ml-auto inline-flex items-center gap-1.5 text-sm text-ink/80 hover:text-saffron transition"
            >
              {open ? 'Less' : 'Impact'}
              <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown size={16} />
              </motion.span>
            </button>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="relative py-24 md:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-6 lg:gap-16">
        <div className="lg:sticky lg:top-32 self-start">
          <SectionHeading
            index="01"
            eyebrow="Experience"
            title="Where I’ve"
            accent="shipped."
            sub="From automotive integrations to card payments, cloud infrastructure and retail tills — and now, Amazon."
          />
        </div>
        <div ref={ref} className="relative">
          <div className="absolute left-0 md:left-[14px] top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            className="absolute left-0 md:left-[14px] top-0 bottom-0 w-px origin-top bg-gradient-to-b from-saffron via-ember to-violet"
            style={{ scaleY: line }}
          />
          <ol>
            {experiences.map((e, i) => (
              <Item key={e.id} exp={e} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
