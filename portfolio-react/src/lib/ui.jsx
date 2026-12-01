import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, animate } from 'framer-motion';

/* Apple's easing: quick start, long gentle settle */
export const ease = [0.25, 0.1, 0.25, 1];
export const easeOut = [0.22, 1, 0.36, 1];

/** Fade + rise into view. */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', once = true }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px' }}
      transition={{ duration: 1, delay, ease: easeOut }}
    >
      {children}
    </M>
  );
}

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export function ScrubText({ text, className = '', style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <Word key={i} progress={scrollYProgress} range={[start, end]} word={w} last={i === words.length - 1} />;
      })}
    </p>
  );
}

function Word({ progress, range, word, last }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }}>
      {word}
      {last ? '' : ' '}
    </motion.span>
  );
}

/** Number that counts up once visible. */
export function CountUp({ to, duration = 1.6, locale = 'en-IN', prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: easeOut, onUpdate: setVal });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {Math.round(val).toLocaleString(locale)}
      {suffix}
    </span>
  );
}

/** Render "**bold:** rest" strings. */
export function RichText({ text, strongClass = 'font-semibold text-ink' }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith('**') ? (
      <strong key={i} className={strongClass}>
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

export const Chevron = ({ className = '' }) => (
  <svg viewBox="0 0 8 14" width="7" height="12" className={className} aria-hidden>
    <path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
