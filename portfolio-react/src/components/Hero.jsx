import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Chevron, CountUp, Reveal, ScrubText, easeOut } from '../lib/ui';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: easeOut },
});

const stats = [
  { to: 5, suffix: '+', label: 'Years building backend systems' },
  { to: 80, suffix: '%', label: 'Faster deployments, via runtime certificate loading' },
  { to: 40, suffix: '%', label: 'Less card-data exposure with NFC tokenization' },
  { to: 13, suffix: '+', label: 'Engineering offers, including Amazon' },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.35], [0, -40]);
  const imgScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.88]);

  return (
    <>
      <section id="home" ref={ref} className="relative bg-black pt-32 sm:pt-40 pb-10 overflow-hidden">
        <motion.div style={{ opacity: textOpacity, y: textY }} className="container-x text-center">
          <motion.p {...fadeUp(0.1)} className="eyebrow text-[#f5f5f7]">
            Software Development Engineer II <span className="text-gray">at</span> Amazon
          </motion.p>
          <motion.h1
            {...fadeUp(0.2)}
            className="mt-3 font-semibold tracking-tightest leading-[0.95] text-white"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 8rem)' }}
          >
            Sekhar Reddy.
          </motion.h1>
          <motion.p {...fadeUp(0.35)} className="mx-auto mt-6 max-w-[640px] text-[21px] sm:text-[24px] leading-[1.35] text-gray tracking-[-0.01em]">
            Backend engineer. I design distributed systems that stay <span className="text-white">fast</span>,{' '}
            <span className="text-white">secure</span> and <span className="text-white">reliable</span>.
          </motion.p>
          <motion.div {...fadeUp(0.5)} className="on-dark mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a href="#experience" className="btn-primary">
              See my work
            </a>
            <a href="#arth" className="link-apple">
              Explore Arth <Chevron />
            </a>
          </motion.div>
        </motion.div>

        <div className="container-x mt-16 sm:mt-20 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease: easeOut }}
            className="w-full max-w-[420px]"
          >
            <motion.div style={{ scale: imgScale }} className="relative overflow-hidden rounded-[36px] aspect-[4/5] bg-[#1d1d1f] origin-top">
              <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Sekhar Reddy" className="h-full w-full object-cover object-top" draggable={false} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statement + numbers */}
      <section className="bg-black py-28 sm:py-40">
        <div className="container-x max-w-[980px]">
          <ScrubText
            className="font-semibold tracking-tighter2 leading-[1.12] text-white"
            style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3.5rem)' }}
            text="Five years of building backends that matter — payment tokenization at Techolution, cloud infrastructure at Oracle, retail tills at Tesco. Now, Amazon."
          />
          <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 border-t border-white/10 pt-12">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="font-semibold tracking-tighter2 text-white" style={{ fontSize: 'clamp(2.75rem, 5vw, 4rem)' }}>
                  <CountUp to={s.to} />
                  {s.suffix}
                </p>
                <p className="mt-2 text-[15px] leading-snug text-gray max-w-[220px]">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
