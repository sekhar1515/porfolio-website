import { useEffect, useState } from 'react';
import { Chevron, Reveal } from '../lib/ui';

const EMAIL = 'sekharreddy1515@gmail.com';
const links = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sekharreddy8' },
  { label: 'GitHub', href: 'https://github.com/sekhar1515' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/sekharreddy1515' },
];

function Clock() {
  const fmt = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000);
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
    <section id="contact" className="on-dark bg-black pt-28 sm:pt-40 pb-8">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="font-semibold tracking-tightest leading-[1] text-white" style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)' }}>
            Let’s talk.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[21px] sm:text-[24px] leading-[1.35] text-gray">
            Distributed systems, payments, Arth — or swapping notes on interviews. My inbox is open.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${EMAIL}`} className="btn-primary">
            Email me
          </a>
          <button onClick={copy} className="btn-secondary">
            {copied ? 'Copied ✓' : 'Copy address'}
          </button>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-6 text-[15px] text-gray">{EMAIL}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="link-apple">
                {l.label} <Chevron />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <footer className="container-x mt-28 sm:mt-36">
        <div className="border-t border-gray-dark pt-5 flex flex-col sm:flex-row gap-2 sm:items-center justify-between text-[12px] text-gray">
          <p>Copyright © {new Date().getFullYear()} Sekhar Reddy. All rights reserved.</p>
          <p>
            Local time · <Clock />
          </p>
        </div>
      </footer>
    </section>
  );
}
