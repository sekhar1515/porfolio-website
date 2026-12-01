import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useSpring } from 'framer-motion';
import { Check, Bell } from 'lucide-react';
import { CountUp, ease } from '../lib/ui';

/* Synthetic demo numbers — illustrates the UI only. */
const pts = [12, 18, 15, 24, 22, 31, 29, 38, 35, 44, 49, 47, 58, 62];
const W = 420;
const H = 120;
const max = 66;
const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / (pts.length - 1)) * W} ${H - (p / max) * H}`).join(' ');
const area = `${path} L ${W} ${H} L 0 ${H} Z`;

const cats = [
  { n: 'Food & groceries', v: 32, c: '#ff9f0a' },
  { n: 'Rent', v: 28, c: '#ff6b2c' },
  { n: 'Travel', v: 14, c: '#bf5af2' },
  { n: 'Bills', v: 11, c: '#64d2ff' },
  { n: 'Shopping', v: 9, c: '#ff375f' },
];

const txns = [
  { who: 'PhonePe · Ravi Vegetables', note: 'sabzi', amt: 240, cat: 'Groceries' },
  { who: 'HDFC card · Swiggy', note: 'dinner', amt: 486, cat: 'Food' },
  { who: 'UPI · Indian Oil', note: 'petrol for bike', amt: 500, cat: 'Fuel' },
  { who: 'NACH · Axis MF SIP', note: 'sip', amt: 5000, cat: 'Investments' },
  { who: 'GPay · Lakshmi', note: 'maid salary', amt: 3500, cat: 'Household' },
];

const holdings = [
  { n: 'Mutual funds', v: 62 },
  { n: 'Stocks & ETFs', v: 24 },
  { n: 'EPF / PPF', v: 14 },
];

function TxnFeed() {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setDone(true), 1100);
    const b = setTimeout(() => {
      setDone(false);
      setI((v) => (v + 1) % txns.length);
    }, 2600);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [i]);
  const visible = [0, 1, 2].map((k) => txns[(i + k) % txns.length]);
  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout" initial={false}>
        {visible.map((t, k) => (
          <motion.div
            layout
            key={t.who}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: k === 2 ? 0.45 : 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-3 rounded-xl bg-white/[0.035] border border-white/[0.06] px-3 py-2.5"
          >
            <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-white/10 to-white/0 grid place-items-center font-mono text-[10px] text-white/70">
              {t.who[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] text-white/90 truncate">{t.who}</p>
              <p className="text-[11px] text-[#86868b] font-mono truncate">“{t.note}”</p>
            </div>
            <div className="text-right">
              <p className="text-[12px] font-mono text-white">−₹{t.amt.toLocaleString('en-IN')}</p>
              {k === 0 ? (
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.span
                      key="y"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center gap-1 text-[10px] text-[#30d158]"
                    >
                      <Check size={10} /> {t.cat}
                    </motion.span>
                  ) : (
                    <motion.span key="n" exit={{ opacity: 0 }} className="text-[10px] text-[#ff9f0a]">
                      Review…
                    </motion.span>
                  )}
                </AnimatePresence>
              ) : (
                <span className="text-[10px] text-[#86868b]">{t.cat}</span>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function ArthMock() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const rx = useSpring(tilt.y * -6, { stiffness: 120, damping: 20 });
  const ry = useSpring(tilt.x * 8, { stiffness: 120, damping: 20 });

  return (
    <div
      ref={ref}
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
        initial={{ opacity: 0, y: 60, rotateZ: 2 }}
        animate={inView ? { opacity: 1, y: 0, rotateZ: 0 } : {}}
        transition={{ duration: 1.1, ease }}
        className="relative rounded-[1.6rem] border border-white/10 bg-[#0B0B11]/90 shadow-[0_40px_120px_-30px_rgba(255,140,60,0.35)] overflow-hidden"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="mx-auto text-[11px] font-mono text-[#86868b]">Arth · demo data</span>
          <span className="w-10" />
        </div>

        <div className="p-4 sm:p-5 grid sm:grid-cols-5 gap-4">
          {/* Net worth */}
          <div className="sm:col-span-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] text-[#86868b] font-mono uppercase tracking-wider">Net worth</p>
                <p className="text-2xl sm:text-3xl font-bold mt-1 tabular-nums">
                  {inView ? <CountUp to={2486320} prefix="₹" duration={2.4} /> : '₹0'}
                </p>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.6, type: 'spring' }}
                className="rounded-full bg-[#30d158]/15 text-[#30d158] text-[11px] font-mono px-2 py-0.5"
              >
                ▲ 12.4% FY
              </motion.span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-24 mt-3 overflow-visible">
              <defs>
                <linearGradient id="arthFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="arthLine" x1="0" x2="1">
                  <stop offset="0%" stopColor="#FF6B2C" />
                  <stop offset="100%" stopColor="#FFD08A" />
                </linearGradient>
              </defs>
              <motion.path d={area} fill="url(#arthFill)" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.2, duration: 1 }} />
              <motion.path
                d={path}
                fill="none"
                stroke="url(#arthLine)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.circle
                cx={W}
                cy={H - (pts[pts.length - 1] / max) * H}
                r="4"
                fill="#FFD08A"
                initial={{ scale: 0 }}
                animate={inView ? { scale: [0, 1.6, 1] } : {}}
                transition={{ delay: 2.3, duration: 0.6 }}
              />
            </svg>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {holdings.map((h, i) => (
                <div key={h.n} className="rounded-lg bg-white/[0.03] p-2">
                  <p className="text-[10px] text-[#86868b] truncate">{h.n}</p>
                  <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#ff9f0a] to-[#ff6b2c]"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${h.v}%` } : {}}
                      transition={{ delay: 1 + i * 0.15, duration: 1.2, ease }}
                    />
                  </div>
                  <p className="text-[10px] font-mono mt-1 text-white/80">{h.v}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Spending */}
          <div className="sm:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
            <p className="text-[11px] text-[#86868b] font-mono uppercase tracking-wider">This month</p>
            <div className="mt-3 space-y-2.5">
              {cats.map((c, i) => (
                <div key={c.n}>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-white/80">{c.n}</span>
                    <span className="font-mono text-[#86868b]">{c.v}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: c.c }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${c.v * 2.6}%` } : {}}
                      transition={{ delay: 0.6 + i * 0.1, duration: 1, ease }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-[#ff9f0a]/25 bg-[#ff9f0a]/[0.06] p-2.5">
              <p className="text-[10px] font-mono text-[#ff9f0a]">Budget · Food</p>
              <p className="text-[11px] text-white/80 mt-0.5">75% used with 9 days left</p>
            </div>
          </div>

          {/* Review feed */}
          <div className="sm:col-span-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] text-[#86868b] font-mono uppercase tracking-wider">Review queue · learns from your notes</p>
              <span className="flex items-center gap-1.5 text-[10px] text-[#30d158] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#30d158] animate-pulse" /> live
              </span>
            </div>
            {inView && <TxnFeed />}
          </div>
        </div>
      </motion.div>

      {/* Floating notification */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 20 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ delay: 1.4, duration: 0.9, ease }}
        className="absolute -right-2 sm:-right-8 -top-8 hidden sm:block"
      >
        <div className="bg-[#2c2c2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-3 pr-4 flex items-center gap-3 shadow-2xl max-w-[260px]">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff9f0a] to-[#ff6b2c] grid place-items-center text-black shrink-0">
            <Bell size={16} />
          </span>
          <div>
            <p className="text-[12px] font-medium">UPI debit · ₹1,250</p>
            <p className="text-[11px] text-[#86868b]">What was this for?</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
