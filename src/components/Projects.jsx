import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { projects } from '../data/projects.js';

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-1, 1], [7, -7]),  { stiffness: 200, damping: 18 });
  const tiltY = useSpring(useTransform(pointerX, [-1, 1], [-9,  9]), { stiffness: 200, damping: 18 });

  const handlePointerMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width)  * 2 - 1);
    pointerY.set(((e.clientY - rect.top)  / rect.height) * 2 - 1);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
      style={{ perspective: 1000 }}
      className="glass-card glow-border group flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-glow-lg"
    >
      <motion.div className="flex flex-1 flex-col" style={{ rotateX: tiltX, rotateY: tiltY }}>
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)' }}
            aria-hidden="true"
          />
          {/* Shine sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-brand-gold/15 blur-md transition-all duration-700 ease-out group-hover:left-[150%]"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 font-serif text-lg font-bold text-brand-white transition-colors duration-300 group-hover:text-brand-gold">
            {project.title}
          </h3>
          <p className="mb-4 flex-1 text-sm leading-relaxed text-brand-white/55">
            {project.description}
          </p>

          <ul className="mb-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-brand-gold/25 bg-brand-gold/8 px-2.5 py-1 text-xs font-medium text-brand-gold transition-colors duration-300 group-hover:border-brand-gold/55"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline flex-1 !px-4 !py-2 text-xs"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={project.demo}
              className="btn-primary flex-1 !px-4 !py-2 text-xs"
            >
              Live Demo
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Selected work"
          title="My"
          highlight="Projects"
          description="A collection of projects exploring full stack development and applied artificial intelligence."
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
