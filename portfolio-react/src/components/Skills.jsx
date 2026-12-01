import { motion } from 'framer-motion';
import { Server, Code2, Database, Cloud, ShieldCheck, Boxes, Layout, Bot, Zap } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { SectionHeading, ease, spotlightHandlers } from '../lib/ui';

const icons = { Server, Code2, Database, Cloud, ShieldCheck, Boxes, Layout, Bot, Zap };

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="03" eyebrow="Toolkit" title="The stack I" accent="reach for." sub="Backend-first, comfortable across the stack, and obsessed with things that stay up." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map((g, gi) => {
            const Icon = icons[g.icon];
            return (
              <motion.div
                key={g.id}
                {...spotlightHandlers()}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (gi % 4) * 0.07, ease }}
                className={`spotlight group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 ${g.span ?? ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-saffron/20 to-ember/5 text-saffron border border-saffron/20 group-hover:rotate-[-8deg] group-hover:scale-110 transition-transform duration-500">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-[11px] text-dim">{String(gi + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{g.label}</h3>
                <motion.div
                  className="mt-4 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } } }}
                >
                  {g.skills.map((s) => (
                    <motion.span
                      key={s}
                      variants={{ hidden: { opacity: 0, y: 10, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                      whileHover={{ y: -3, borderColor: 'rgba(255,159,28,0.5)', color: '#FFD08A' }}
                      className="chip cursor-default"
                    >
                      {s}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
