import { motion } from 'framer-motion';
import { companies } from '../data/companiesData';
import CompanyLogo from './CompanyLogo';
import { Reveal } from '../lib/ui';

/* Laid out like a home screen: app icons with labels, popping in one by one. */
export default function Companies() {
  return (
    <section id="companies" className="bg-mist text-ink py-28 sm:py-40">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="headline">Offers from 13+ companies.</h2>
          <p className="mx-auto mt-4 text-[21px] text-gray-soft max-w-[560px] leading-snug">Rigorous interview loops, selective teams — from global banks to Amazon.</p>
        </Reveal>

        <motion.ul
          className="mx-auto mt-16 grid max-w-[880px] grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-x-4 gap-y-10"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
        >
          {companies.map((c) => (
            <motion.li
              key={c.id}
              variants={{ hidden: { opacity: 0, scale: 0.6, y: 20 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } } }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="flex flex-col items-center gap-2.5"
            >
              <CompanyLogo id={c.id} name={c.name} size={76} />
              <span className="text-[13px] leading-tight text-ink/80 max-w-[96px]">{c.name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
