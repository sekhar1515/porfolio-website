import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare, FileText } from 'lucide-react';
import { arth } from '../data/projects';
import ArthMock from './ArthMock';
import { CountUp, Magnetic, Reveal, SectionHeading, ease, spotlightHandlers } from '../lib/ui';

const Github = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.5.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

const icons = { Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare };

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-36 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="02"
          eyebrow="Projects"
          title="What I’m"
          accent="building."
          sub="My side project, where I own every decision — schema to pixels. Click through and try it."
        />

        {/* ── Arth featured ── */}
        <div className="relative rounded-[2.2rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-10 lg:p-14 overflow-hidden">
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute -right-6 -bottom-16 font-deva text-[clamp(10rem,28vw,22rem)] leading-none text-white/[0.03] select-none pointer-events-none"
          >
            {arth.devanagari}
          </motion.span>
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-saffron/10 blur-[120px] pointer-events-none" />

          <div className="relative grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-14 items-center">
            <div>
              <Reveal className="flex flex-wrap items-center gap-2 mb-6">
                <span className="chip !text-saffron !border-saffron/30 !bg-saffron/10">Featured</span>
                <span className="chip">Full-stack · 2026</span>
                <span className="chip">Open source</span>
              </Reveal>
              <Reveal delay={0.05}>
                <a href={arth.live} target="_blank" rel="noreferrer" className="group inline-block">
                  <h3 className="font-display font-bold text-6xl md:text-7xl tracking-[-0.04em] flex items-baseline gap-4">
                    {arth.name}
                    <span className="font-deva font-normal text-4xl md:text-5xl text-gradient">{arth.devanagari}</span>
                    <ArrowUpRight size={34} className="self-center text-muted group-hover:text-saffron group-hover:rotate-45 transition duration-500" />
                  </h3>
                </a>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 font-serif italic text-2xl md:text-3xl text-ink/90 leading-snug">{arth.tagline}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-5 text-muted leading-relaxed">{arth.description}</p>
              </Reveal>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {arth.stats.map((s, i) => (
                  <Reveal key={s.label} delay={0.2 + i * 0.08} className="rounded-2xl border border-white/10 bg-night/50 p-3 sm:p-4">
                    <p className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                      <CountUp to={s.value} />
                      <span className="text-saffron">{s.suffix}</span>
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted mt-1 leading-snug">{s.label}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={arth.live}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-ember text-night font-semibold px-6 py-3.5"
                  >
                    <ExternalLink size={18} /> Open Arth
                    <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={arth.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 hover:bg-white/5 transition"
                  >
                    <Github size={18} /> GitHub
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={arth.architecture}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 hover:bg-white/5 transition"
                  >
                    <FileText size={16} /> Architecture
                  </a>
                </Magnetic>
              </Reveal>
            </div>

            <a href={arth.live} target="_blank" rel="noreferrer" aria-label="Open the Arth app" className="group relative block">
              <ArthMock />
              <span className="absolute left-1/2 -bottom-5 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-ink text-night text-sm font-semibold px-4 py-2 shadow-2xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500">
                Try the live app <ArrowUpRight size={14} />
              </span>
            </a>
          </div>

          {/* Features */}
          <div className="relative mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {arth.features.map((f, i) => {
              const Icon = icons[f.icon];
              return (
                <motion.div
                  key={f.title}
                  {...spotlightHandlers()}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }}
                  className="spotlight rounded-2xl border border-white/[0.07] bg-night/40 p-5 group"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-saffron/10 text-saffron group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <Icon size={18} />
                  </span>
                  <h4 className="mt-4 font-display font-semibold text-lg tracking-tight">{f.title}</h4>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{f.text}</p>
                </motion.div>
              );
            })}
          </div>

          <Reveal className="relative mt-10 flex flex-wrap gap-2">
            {arth.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </Reveal>
        </div>

      </div>
    </section>
  );
}
