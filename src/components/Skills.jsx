import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import { skillCategories } from '../data/skills.js';

const accentMap = [
  'from-brand-gold to-brand-gold-lt',
  'from-brand-gold-dk to-brand-gold',
  'from-brand-gold-lt to-brand-gold-dk',
  'from-brand-gold to-brand-gold-dk',
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What I work with"
          title="Technical"
          highlight="Skills"
          description="The technologies and tools I use to design, build and deliver modern applications."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: ci * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className="glass-card glow-border group p-6 transition-shadow duration-300 hover:shadow-glow-lg"
            >
              <span
                className={`mb-5 block h-[2px] w-14 rounded-full bg-gradient-to-r ${accentMap[ci % accentMap.length]} transition-all duration-500 group-hover:w-24`}
                aria-hidden="true"
              />
              <h3 className="mb-5 font-serif text-lg font-bold text-brand-white">{category.title}</h3>

              <ul className="flex flex-col gap-3">
                {category.skills.map((skill, si) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: 0.15 + si * 0.06 }}
                    className="flex items-center gap-3 rounded-xl border border-brand-gold/10 bg-brand-gold/[0.04] px-3.5 py-2.5 transition-all duration-300 hover:border-brand-gold/35 hover:bg-brand-gold/10"
                  >
                    <motion.img
                      src={skill.src}
                      alt=""
                      aria-hidden="true"
                      width={22}
                      height={22}
                      loading="lazy"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3 + si * 0.4, repeat: Infinity, ease: 'easeInOut', delay: si * 0.35 }}
                      className="h-[22px] w-[22px] shrink-0 rounded-sm transition-transform duration-300 group-hover:scale-125"
                    />
                    <span className="text-sm font-medium text-brand-white/80">{skill.name}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
