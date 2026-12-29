import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { experience } from '../data/timeline.js';

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.6'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Where I have worked" title="My" highlight="Experience" />

        <div className="relative" ref={timelineRef}>
          <motion.span
            aria-hidden="true"
            className="absolute left-4 top-2 h-full w-[2px] origin-top rounded-full sm:left-1/2 sm:-translate-x-1/2"
            style={{
              scaleY: lineScale,
              background: 'linear-gradient(to bottom, #D4AF37, rgba(212,175,55,0.3), transparent)',
              boxShadow: '0 0 10px rgba(212,175,55,0.35)',
            }}
          />

          <ul className="flex flex-col gap-12">
            {experience.map((entry, i) => (
              <motion.li
                key={`${entry.role}-${i}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`relative flex flex-col gap-4 pl-14 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:ml-auto sm:pl-12'
                }`}
              >
                <motion.span
                  aria-hidden="true"
                  className={`absolute left-4 top-6 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full shadow-glow sm:left-auto ${
                    i % 2 === 0 ? 'sm:-right-4 sm:translate-x-1/2' : 'sm:-left-4'
                  }`}
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #F5D060)' }}
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                >
                  <Briefcase className="h-4 w-4 text-black" />
                </motion.span>

                <div className="glass-card glow-border p-6 text-left transition-shadow duration-300 hover:shadow-glow sm:text-inherit">
                  <span className="section-label">{entry.period}</span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-brand-white">{entry.role}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-gold">{entry.company}</p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {entry.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-brand-white/55 sm:flex-row-reverse"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: '#D4AF37' }}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
