import { motion } from 'framer-motion';

export default function SectionHeading({ label, title, highlight, description }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="section-label"
        >
          {label}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="section-title mt-3 font-serif text-brand-white"
      >
        {title}{' '}
        <span className="gradient-text">{highlight}</span>
      </motion.h2>

      {/* Gold divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="gold-divider"
      />

      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 text-sm leading-relaxed text-brand-white/60"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
