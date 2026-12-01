import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { Magnetic, Reveal, SplitWords, ease } from '../lib/ui';

const EMAIL = 'sekharreddy1515@gmail.com';
const links = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sekharreddy8' },
  { label: 'GitHub', href: 'https://github.com/sekhar1515' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/sekharreddy1515' },
];

function Clock() {
  const fmt = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t} IST</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative pt-24 md:pt-40 pb-10 px-5 sm:px-8 overflow-hidden">
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-gradient-to-r from-saffron/15 via-ember/10 to-violet/15 blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <Reveal className="flex items-center gap-3 mb-8">
          <span className="font-mono text-[11px] text-saffron">05</span>
          <span className="h-px w-10 bg-gradient-to-r from-saffron/70 to-transparent" />
          <span className="eyebrow">Contact</span>
        </Reveal>

        <h2 className="font-display font-bold tracking-[-0.045em] leading-[0.9] text-[clamp(3rem,11vw,9.5rem)]">
          <SplitWords text="Let’s build" />
          <br />
          <SplitWords text="something" delay={0.1} className="text-outline" />{' '}
          <SplitWords text="great." delay={0.2} className="font-serif italic font-normal text-gradient tracking-[-0.02em]" />
        </h2>

        <div className="mt-14 md:mt-20 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-end">
          <Reveal>
            <p className="text-muted max-w-md leading-relaxed mb-8">
              Want to talk distributed systems, payments, Arth, or just swap notes on interviewing? My inbox is open.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink text-night pl-7 pr-2 py-2 font-semibold text-lg"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-saffron to-ember translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" />
                  <span className="relative">{EMAIL}</span>
                  <span className="relative grid place-items-center w-11 h-11 rounded-full bg-night text-ink">
                    <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-500" />
                  </span>
                </a>
              </Magnetic>
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-4 text-sm hover:bg-white/5 transition"
              >
                <motion.span key={copied ? 'c' : 'n'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
                </motion.span>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </Reveal>

          <ul className="border-t border-white/10">
            {links.map((l, i) => (
              <motion.li
                key={l.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.7, ease }}
              >
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-white/10 py-5 overflow-hidden relative"
                >
                  <span className="absolute inset-0 bg-white/[0.03] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                  <span className="relative font-display text-2xl md:text-3xl font-semibold tracking-tight group-hover:translate-x-3 transition-transform duration-500">
                    {l.label}
                  </span>
                  <ArrowUpRight className="relative text-muted group-hover:text-saffron group-hover:rotate-45 transition duration-500" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        <footer className="mt-24 md:mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-sm text-muted">
          <p>© {new Date().getFullYear()} Sekhar Reddy</p>
          <p className="font-mono text-xs flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" /> Local time · <Clock />
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 hover:text-ink transition"
          >
            Back to top
            <span className="grid place-items-center w-9 h-9 rounded-full border border-white/15 group-hover:bg-ink group-hover:text-night transition">
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition" />
            </span>
          </button>
        </footer>
      </div>
    </section>
  );
}
