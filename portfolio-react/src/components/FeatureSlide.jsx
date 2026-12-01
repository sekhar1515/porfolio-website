import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare } from 'lucide-react';
import { easeOut } from '../lib/ui';

const icons = { Inbox, Sparkles, TrendingUp, PieChart, Repeat, MessageSquare };
const tints = ['#ff9f0a', '#bf5af2', '#30d158', '#0a84ff', '#64d2ff', '#ff375f'];
const DURATION = 4500;

/** One panel that walks through every feature: a tab list with a filling progress bar, and the active feature shown large. */
export default function FeatureSlide({ features }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % features.length), DURATION);
    return () => clearTimeout(t);
  }, [active, running, features.length]);

  const f = features[active];
  const Icon = icons[f.icon];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 md:gap-12 items-stretch"
    >
      {/* Tabs */}
      <ul className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible -mx-2 px-2 pb-1 md:pb-0" role="tablist">
        {features.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title} className="shrink-0 md:shrink">
              <button
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`relative w-full text-left rounded-2xl px-4 py-3 md:px-5 md:py-4 transition-colors duration-300 ${on ? 'bg-[#2c2c2e]' : 'hover:bg-white/[0.04]'}`}
              >
                <span className={`block text-[15px] md:text-[17px] font-semibold tracking-[-0.01em] whitespace-nowrap md:whitespace-normal transition-colors ${on ? 'text-white' : 'text-gray'}`}>
                  {item.title}
                </span>
                {on && (
                  <span className="absolute left-4 right-4 md:left-5 md:right-5 bottom-1.5 h-[2px] rounded-full bg-white/10 overflow-hidden">
                    <motion.span
                      key={`${active}-${running}`}
                      className="block h-full rounded-full"
                      style={{ background: tints[i] }}
                      initial={{ width: running ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Active feature */}
      <div className="relative min-h-[260px] md:min-h-[340px] rounded-[24px] bg-black/40 border border-white/[0.06] overflow-hidden">
        <motion.div
          key={`glow-${active}`}
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px]"
          style={{ background: tints[active] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.22 }}
          transition={{ duration: 0.8 }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="relative h-full p-8 sm:p-10 flex flex-col justify-end"
          >
            <span className="grid place-items-center w-16 h-16 rounded-[20px] mb-auto" style={{ background: `${tints[active]}1f` }}>
              <Icon size={30} strokeWidth={1.7} color={tints[active]} />
            </span>
            <p className="mt-10 text-[13px] font-semibold text-gray tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
            </p>
            <h3 className="mt-2 font-semibold tracking-tighter2 text-white leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}>
              {f.title}
            </h3>
            <p className="mt-3 text-[17px] sm:text-[19px] leading-[1.45] text-gray max-w-[460px]">{f.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
