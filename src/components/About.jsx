import { motion } from 'framer-motion';
import { BrainCircuit, Code2, GraduationCap, Lightbulb, Sparkles } from 'lucide-react';
import ProfileImage from './ProfileImage.jsx';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/profile.js';

const highlightIcons = [Code2, BrainCircuit, Lightbulb, GraduationCap];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Get to know me" title="About" highlight="Me" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative mx-auto w-fit"
          >
            <div className="glass-card relative overflow-hidden p-8">
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(ellipse at top left, rgba(212,175,55,0.12), transparent 60%),' +
                    'radial-gradient(ellipse at bottom right, rgba(160,135,42,0.10), transparent 60%)',
                }}
              />
              <div className="relative flex justify-center">
                <ProfileImage size="sm" />
              </div>
              <motion.div
                aria-hidden="true"
                className="absolute -right-2 -bottom-2 flex h-14 w-14 items-center justify-center rounded-2xl shadow-glow"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #F5D060)' }}
                animate={{ rotate: [0, 6, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Code2 className="h-7 w-7 text-black" />
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="text-lg leading-relaxed text-brand-white/75"
            >
              {profile.about}
            </motion.p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {profile.aboutHighlights.map((highlight, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <motion.li
                    key={highlight}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="glass-card glow-border group flex items-center gap-4 p-5 transition-shadow duration-300 hover:shadow-glow"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-brand-gold/25"
                      style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37' }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-brand-white/90">{highlight}</span>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex items-center gap-2 text-sm text-brand-white/45"
            >
              <Sparkles className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              Always exploring something new in web and AI development.
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
