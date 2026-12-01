import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare } from 'lucide-react';
import { arth } from '../data/projects';
import ArthMock from './ArthMock';
import { Chevron, CountUp, Reveal, easeOut } from '../lib/ui';

const icons = { Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare };
const tints = ['#ff9f0a', '#bf5af2', '#30d158', '#0a84ff', '#64d2ff', '#ff375f'];

function Tile({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1, delay, ease: easeOut }}
      className={`rounded-[28px] bg-tile p-8 sm:p-10 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const deviceRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: deviceRef, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);

  return (
    <section id="arth" className="on-dark bg-black py-28 sm:py-40 overflow-hidden">
      <div className="container-x text-center">
        <Reveal>
          <p className="eyebrow text-gray">Side project</p>
          <h2 className="text-arth font-semibold tracking-tightest leading-[0.95] mt-2" style={{ fontSize: 'clamp(4.5rem, 14vw, 10rem)' }}>
            {arth.name}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 font-semibold tracking-tighter2 text-white leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3rem)' }}>
            {arth.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <a href={arth.live} target="_blank" rel="noreferrer" className="btn-primary">
            Open Arth
          </a>
          <a href={arth.repo} target="_blank" rel="noreferrer" className="link-apple">
            View on GitHub <Chevron />
          </a>
        </Reveal>
      </div>

      {/* Device: tilts up and scales in as you scroll */}
      <div ref={deviceRef} className="container-x mt-20 sm:mt-24" style={{ perspective: 1400 }}>
        <motion.a
          href={arth.live}
          target="_blank"
          rel="noreferrer"
          aria-label="Open the Arth app"
          style={{ scale, rotateX, y, opacity, transformOrigin: 'center bottom' }}
          className="block mx-auto max-w-[980px]"
        >
          <ArthMock />
        </motion.a>
      </div>

      <div className="container-x mt-20 sm:mt-28">
        <Reveal>
          <p className="mx-auto max-w-[760px] text-center text-[21px] sm:text-[24px] leading-[1.4] text-gray tracking-[-0.01em]">
            <span className="text-white font-semibold">Arth reads your bank alerts and statements</span>, asks what each payment was for, learns from your
            answers, and keeps a live net worth across mutual funds, stocks, EPF, PPF and more.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <Tile className="md:col-span-2 flex flex-col justify-between min-h-[280px]">
            <p className="text-[17px] font-semibold text-gray">Built properly</p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {arth.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-semibold tracking-tighter2 text-white" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}>
                    <CountUp to={s.value} />
                    {s.suffix}
                  </p>
                  <p className="mt-1 text-[14px] sm:text-[15px] leading-snug text-gray">{s.label}</p>
                </div>
              ))}
            </div>
          </Tile>

          {arth.features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <Tile key={f.title} delay={(i % 3) * 0.08} className="min-h-[280px]">
                <Icon size={36} strokeWidth={1.6} color={tints[i]} />
                <h3 className="mt-8 text-[24px] font-semibold tracking-[-0.02em] text-white">{f.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.45] text-gray">{f.text}</p>
              </Tile>
            );
          })}

          <Tile className="min-h-[280px]" delay={0.16}>
            <p className="text-[17px] font-semibold text-gray">Stack</p>
            <p className="mt-4 text-[17px] leading-[1.6] text-white">{arth.stack.join(' · ')}</p>
            <a href={arth.architecture} target="_blank" rel="noreferrer" className="link-apple mt-6">
              Read the architecture <Chevron />
            </a>
          </Tile>
        </div>
      </div>
    </section>
  );
}
