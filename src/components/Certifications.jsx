import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { certifications } from '../data/timeline.js';

const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0d0d00"/>
        <stop offset="1" stop-color="#D4AF37" stop-opacity="0.4"/>
      </linearGradient></defs>
      <rect width="640" height="400" fill="url(#g)"/>
      <circle cx="320" cy="150" r="46" fill="#D4AF37" opacity="0.4"/>
      <rect x="270" y="210" width="100" height="14" rx="7" fill="#F5D060" opacity="0.75"/>
      <rect x="290" y="240" width="60"  height="10" rx="5" fill="#F5D060" opacity="0.55"/>
      <text x="320" y="330" font-family="Segoe UI,Arial" font-size="22" font-weight="600" fill="#D4AF37" text-anchor="middle">Certificate Preview</text>
    </svg>`
  );

function CertificateCard({ cert, index }) {
  const [failed, setFailed] = useState(false);
  const src = cert.image && !failed ? cert.image : PLACEHOLDER;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="glass-card glow-border group flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-glow-lg"
    >
      <div className="relative aspect-[8/5] overflow-hidden bg-[#0A0A0A]">
        <img
          src={src}
          alt={`${cert.title} certificate preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gold shine sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-brand-gold/15 blur-md transition-all duration-700 ease-out group-hover:left-[150%]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-brand-gold">
          <Award
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-wider">{cert.date}</span>
        </div>
        <h3 className="font-serif text-base font-bold text-brand-white">{cert.title}</h3>
        <p className="mb-4 mt-1 flex-1 text-sm text-brand-white/50">Issued by {cert.issuer}</p>
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline w-full !px-4 !py-2 text-xs"
        >
          View Certificate
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Credentials"
          title="My"
          highlight="Certifications"
          description="Courses and certifications that support my growth as a developer."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, i) => (
            <CertificateCard key={i} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
