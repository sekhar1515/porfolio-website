import { companies } from '../data/companiesData';
import CompanyLogo from './CompanyLogo';
import VelocityMarquee from './VelocityMarquee';
import { SectionHeading } from '../lib/ui';

function Pill({ c }) {
  return (
    <div className="group mx-2.5 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-3.5 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
      <div className="grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition duration-500">
        <CompanyLogo id={c.id} name={c.name} domain={c.domain} initials={c.initials} color={c.color} size={40} />
      </div>
      <div>
        <p className="text-sm font-medium text-ink/80 group-hover:text-ink transition">{c.name}</p>
        <p className="text-[11px] text-dim font-mono">{c.subtitle}</p>
      </div>
    </div>
  );
}

export default function Companies() {
  const half = Math.ceil(companies.length / 2);
  return (
    <section id="companies" className="relative py-24 md:py-32">
      <div className="px-5 sm:px-8 max-w-7xl mx-auto">
        <SectionHeading
          index="04"
          eyebrow="Offers"
          title="Cracked 13+"
          accent="companies."
          sub="Rigorous loops, selective teams — from global banks to Amazon."
          align="center"
        />
      </div>
      <div className="relative space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <VelocityMarquee baseVelocity={-1.2}>
          {companies.slice(0, half).map((c) => (
            <Pill key={c.id} c={c} />
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={1.2}>
          {companies.slice(half).map((c) => (
            <Pill key={c.id} c={c} />
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
