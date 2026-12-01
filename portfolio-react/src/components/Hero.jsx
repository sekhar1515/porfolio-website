import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Magnetic, ease } from '../lib/ui';

const roles = ['scalable backends.', 'payment platforms.', 'distributed systems.', 'Arth — money, for India.'];

const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sekharreddy8' },
  { label: 'GitHub', href: 'https://github.com/sekhar1515' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/sekharreddy1515' },
];

const chips = [
  { t: 'Java 21', c: 'top-[6%] -left-[18%]', d: 0 },
  { t: 'Spring Boot', c: 'top-[38%] -right-[22%]', d: 0.8 },
  { t: 'Kafka', c: 'bottom-[18%] -left-[14%]', d: 1.6 },
  { t: 'Kubernetes', c: '-bottom-[4%] right-[4%]', d: 2.4 },
];

function Letters({ text, ready, delay = 0, className = '' }) {
  return (
    <span className={`block ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: '115%', rotate: 10 }}
            animate={ready ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 1.1, delay: delay + i * 0.05, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom h-[1.3em] leading-[1.3em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease }}
          className="font-serif italic text-gradient whitespace-nowrap pr-1"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 0.9]), { stiffness: 100, damping: 20 });

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const rx = useSpring(tilt.y * -12, { stiffness: 150, damping: 20 });
  const ry = useSpring(tilt.x * 12, { stiffness: 150, damping: 20 });

  const show = (d) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 0.9, delay: d, ease },
  });

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] flex items-center pt-28 pb-20 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.25fr_0.75fr] gap-14 lg:gap-10 items-center">
        <motion.div style={{ y: yText, opacity: fade }} className="order-2 lg:order-1">
          <motion.div {...show(0.1)} className="mb-7">
            <a
              href="#experience"
              className="group inline-flex items-center gap-3 rounded-full glass pl-2 pr-4 py-1.5 text-sm hover:border-saffron/40 transition"
            >
              <span className="relative flex h-6 items-center gap-1.5 rounded-full bg-saffron/15 px-2.5 text-[11px] font-mono uppercase tracking-wider text-saffron">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inset-0 rounded-full bg-saffron ping-soft" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-saffron" />
                </span>
                New
              </span>
              <span className="text-ink/90">Joined <b className="font-semibold">Amazon</b> as SDE II</span>
              <ArrowUpRight size={14} className="text-muted group-hover:text-saffron group-hover:rotate-45 transition" />
            </a>
          </motion.div>

          <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.86] text-[clamp(4rem,14vw,10.5rem)]">
            <Letters text="Sekhar" ready={ready} delay={0.15} />
            <span className="flex items-end gap-4">
              <Letters text="Reddy" ready={ready} delay={0.45} className="text-outline" />
              <motion.span
                initial={{ scale: 0, rotate: -90 }}
                animate={ready ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 1.1, type: 'spring', stiffness: 200, damping: 12 }}
                className="mb-[0.18em] inline-block w-[0.18em] h-[0.18em] rounded-full bg-gradient-to-br from-saffron to-ember"
              />
            </span>
          </h1>

          <motion.p {...show(0.9)} className="mt-8 font-display text-[clamp(1.35rem,2.6vw,2rem)] tracking-tight text-ink/90 leading-snug">
            SDE II at Amazon. I build <RotatingRole />
          </motion.p>

          <motion.p {...show(1.05)} className="mt-5 max-w-xl text-muted leading-relaxed">
            5+ years designing high-performance backend systems with Java, Spring Boot, Kafka and microservices —
            from PCI-compliant card tokenization to production debugging at retail scale. On weekends I’m building{' '}
            <a href="#projects" className="text-ink underline decoration-saffron/60 underline-offset-4 hover:decoration-saffron">Arth</a>, a
            personal finance app for India.
          </motion.p>

          <motion.div {...show(1.2)} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink text-night font-semibold px-7 py-4"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-saffron to-ember translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" />
                <span className="relative">See my work</span>
                <ArrowDownRight size={18} className="relative group-hover:rotate-[-45deg] transition-transform duration-500" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 hover:bg-white/5 transition">
                Get in touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.div {...show(1.35)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group eyebrow hover:text-ink transition inline-flex items-center gap-1">
                <span className="relative">
                  {s.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-saffron transition-transform duration-500 group-hover:scale-x-100" />
                </span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div style={{ y: yImg, scale }} className="order-1 lg:order-2 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1.3, delay: 0.3, ease }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            className="relative w-[min(58vw,340px)] aspect-[4/5]"
            data-cursor
          >
            <div className="absolute -inset-10 rounded-full bg-gradient-to-br from-saffron/30 via-ember/10 to-violet/30 blur-3xl" />
            <div className="spin-border relative h-full w-full rounded-[2rem]">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-panel">
                <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Sekhar Reddy" className="h-full w-full object-cover object-top scale-105" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display font-semibold text-sm sm:text-base">SDE II</p>
                    <p className="text-[10px] sm:text-xs text-muted font-mono">@ Amazon · since Nov 2026</p>
                  </div>
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-saffron text-night font-display font-bold text-sm">a</span>
                </div>
              </div>
            </div>

            {chips.map(({ t, c, d }) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={ready ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.3 + d * 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                className={`absolute ${c} hidden sm:block`}
              >
                <span className="float chip glass !bg-night/60 !text-ink !text-[13px] !px-3.5 !py-1.5 shadow-xl" style={{ animationDelay: `${d}s` }}>
                  <span className="mr-2 inline-block w-1.5 h-1.5 rounded-full bg-saffron" />
                  {t}
                </span>
              </motion.span>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.8, duration: 0.8, ease }}
              className="absolute -top-5 -right-4 glass !bg-night/70 rounded-2xl px-4 py-3 shadow-2xl"
            >
              <p className="font-display text-3xl font-bold leading-none">
                5<span className="text-saffron">+</span>
              </p>
              <p className="text-[11px] text-muted font-mono mt-1">years shipping</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="eyebrow !text-[10px]">Scroll</span>
        <span className="relative w-5 h-8 rounded-full border border-white/20">
          <motion.span
            className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-1.5 rounded-full bg-saffron"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}
