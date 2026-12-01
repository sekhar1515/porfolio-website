import { motion } from 'framer-motion';
import { Server, Code2, Database, Cloud, ShieldCheck, Boxes, Layout, Bot, Zap } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { Reveal, easeOut } from '../lib/ui';

const icons = { Server, Code2, Database, Cloud, ShieldCheck, Boxes, Layout, Bot, Zap };
const tints = ['#0071e3', '#bf4800', '#008009', '#5e5ce6', '#e30000', '#1d1d1f', '#0071e3', '#a54bd6', '#bf4800'];

export default function Skills() {
  return (
    <section id="skills" className="bg-white text-ink py-28 sm:py-40">
      <div className="container-x">
        <Reveal>
          <h2 className="headline">Toolkit.</h2>
          <p className="mt-4 text-[21px] text-gray-soft max-w-[560px] leading-snug">Backend-first, comfortable across the stack, and serious about things that stay up.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: easeOut }}
                whileHover={{ y: -4 }}
                className="rounded-[28px] bg-mist p-8"
              >
                <Icon size={30} strokeWidth={1.7} color={tints[i]} />
                <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.015em]">{g.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s} className="rounded-full bg-white px-3 py-1.5 text-[14px] text-ink/80 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
