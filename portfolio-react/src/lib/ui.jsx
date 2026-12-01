import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';

export const ease = [0.16, 1, 0.3, 1];

/** Fade + rise + un-blur when scrolled into view. */
export function Reveal({ children, delay = 0, y = 36, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  );
}

/** Words slide up from a mask, one after another. */
export function SplitWords({ text, className = '', delay = 0, stagger = 0.06 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const words = text.split(' ');
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 0.85, delay: delay + i * stagger, ease }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Section header: numbered eyebrow, big title with an italic serif accent. */
export function SectionHeading({ index, eyebrow, title, accent, sub, align = 'left' }) {
  const center = align === 'center';
  return (
    <div className={`mb-14 md:mb-20 ${center ? 'text-center mx-auto' : ''} max-w-3xl`}>
      <Reveal className={`flex items-center gap-3 mb-5 ${center ? 'justify-center' : ''}`}>
        <span className="font-mono text-[11px] text-saffron">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-saffron/70 to-transparent" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <h2 className="font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.4rem,6.5vw,4.75rem)]">
        <SplitWords text={title} />{' '}
        {accent && <SplitWords text={accent} delay={0.15} className="font-serif italic font-normal text-gradient tracking-[-0.01em]" />}
      </h2>
      {sub && (
        <Reveal delay={0.2}>
          <p className={`mt-6 text-muted text-base md:text-lg leading-relaxed max-w-xl ${center ? 'mx-auto' : ''}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Element that leans toward the cursor. */
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Tracks the cursor inside an element for the .spotlight CSS effect. */
export function spotlightHandlers() {
  return {
    onMouseMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
    },
  };
}

/** Number that counts up when visible. */
export function CountUp({ to, suffix = '', prefix = '', duration = 2, locale = 'en-IN', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease, onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(val).toLocaleString(locale)}
      {suffix}
    </span>
  );
}

/** Render "**bold:** rest" strings. */
export function RichText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith('**') ? (
      <strong key={i} className="text-ink font-medium">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}
