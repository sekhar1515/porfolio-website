import VelocityMarquee from './VelocityMarquee';
import { marqueeWords } from '../data/skills';
import { CountUp, Reveal } from '../lib/ui';

const stats = [
  { to: 5, suffix: '+', label: 'Years building backends' },
  { to: 5, suffix: '', label: 'Companies shipped at' },
  { to: 80, suffix: '%', label: 'Faster deployments delivered' },
  { to: 157, suffix: '', label: 'Tests guarding Arth' },
];

export default function TechStrip() {
  return (
    <section className="relative py-10 md:py-16">
      <div className="-rotate-2 border-y border-white/10 bg-gradient-to-r from-saffron to-ember text-night py-4 md:py-5">
        <VelocityMarquee baseVelocity={-1.5}>
          {marqueeWords.map((w) => (
            <span key={w} className="flex items-center font-display font-bold text-2xl md:text-4xl tracking-tight px-5 md:px-7">
              {w}
              <span className="ml-10 md:ml-14 text-night/40">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
      <div className="rotate-1 -mt-2 border-y border-white/10 bg-panel/80 backdrop-blur py-3 md:py-4">
        <VelocityMarquee baseVelocity={1.2}>
          {['Amazon SDE II', 'Distributed systems', 'Payments', 'Observability', 'Arth', 'Clean architecture', 'Performance'].map((w) => (
            <span key={w} className="flex items-center font-serif italic text-xl md:text-3xl text-ink/70 px-5 md:px-8">
              {w}
              <span className="ml-10 md:ml-16 text-saffron/60 not-italic">●</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-20 md:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-night p-6 md:p-8 group hover:bg-panel transition-colors">
            <p className="font-display font-bold text-5xl md:text-6xl tracking-tight">
              <CountUp to={s.to} />
              <span className="text-saffron">{s.suffix}</span>
            </p>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
            <div className="mt-6 h-px w-8 bg-saffron/60 group-hover:w-full transition-all duration-700" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
