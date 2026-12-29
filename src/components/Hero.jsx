import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence, animate, motion,
  useMotionValue, useReducedMotion, useSpring, useTransform,
} from 'framer-motion';
import {
  ArrowRight, Braces, ChevronDown,
  Github, Linkedin, MessageSquare, Sparkles, TerminalSquare,
} from 'lucide-react';
import ProfileImage from './ProfileImage.jsx';
import { profile }        from '../data/profile.js';
import { projects }       from '../data/projects.js';
import { skillCategories } from '../data/skills.js';

const SPRING = { type: 'spring', stiffness: 260, damping: 20 };

const uniqueTechCount = new Set(
  skillCategories.flatMap((c) => c.skills.map((s) => s.name))
).size;

/* Rotating role text */
function RoleRotator({ roles }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, [roles]);
  return (
    <span className="relative inline-flex h-[1.6em] min-w-0 items-center overflow-hidden align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: '110%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%',   opacity: 1, filter: 'blur(0px)' }}
          exit={{   y: '-110%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="gradient-text"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Count-up stat */
function CountUp({ to, suffix = '', delay = 0 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      animate(0, to, {
        duration: 1.4, delay, ease: 'easeOut',
        onUpdate: (v) => setValue(Math.round(v)),
      });
    }, { threshold: 0.4 });
    obs.observe(node);
    return () => obs.disconnect();
  }, [to, delay]);
  return (
    <span ref={ref} className="text-2xl font-extrabold text-brand-white sm:text-3xl">
      {value}
      <span className="text-brand-gold">{suffix}</span>
    </span>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]),  { stiffness: 120, damping: 14 });
  const tiltY = useSpring(useTransform(pointerX, [-1, 1], [-8,  8]), { stiffness: 120, damping: 14 });

  const handlePointerMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width)  * 2 - 1);
    pointerY.set(((e.clientY - rect.top)  / rect.height) * 2 - 1);
  };

  const socials = [
    { href: profile.github,   label: 'GitHub',   Icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
  ];

  const stats = [
    { value: projects.length, suffix: '+', label: 'Projects Built' },
    { value: uniqueTechCount, suffix: '+', label: 'Technologies' },
    { value: 2,               suffix: '',  label: 'Domains — Web & AI' },
  ];

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const introLines = [
    'I am an aspiring Full Stack Developer passionate about building',
    'modern web applications and exploring innovative AI-powered technologies.',
    'I enjoy learning new technologies, solving problems and transforming',
    'ideas into practical digital solutions.',
  ];

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      {/* Subtle gold aurora */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl"
        style={{
          background:
            'conic-gradient(from 0deg, rgba(212,175,55,0.6), rgba(245,208,96,0.2), rgba(160,135,42,0.4), rgba(212,175,55,0.6))',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      />

      {/* Top gold divider ray */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)' }}
        animate={{ opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">

        {/* ── Left column ── */}
        <div className="order-2 text-center lg:order-1 lg:text-left">

          {/* Availability badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Internships &amp; Opportunities
          </motion.span>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, filter: 'blur(10px)', letterSpacing: '0.6em' }}
            animate={{ opacity: 1, filter: 'blur(0px)',  letterSpacing: '0.02em' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="mb-4 inline-flex items-center gap-2 text-lg font-medium text-brand-gold"
          >
            <motion.span
              animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </motion.span>
            {profile.greeting}
          </motion.p>

          {/* Name */}
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            <motion.span
              initial={{ opacity: 0, y: 60, skewY: 5 }}
              animate={{ opacity: 1, y: 0,  skewY: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="gradient-text inline-block font-serif"
            >
              {profile.name}
            </motion.span>
          </h1>

          {/* Role chips */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.5 }}
            className="mt-5 flex min-h-[2.4rem] flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            <span
              className="rounded-full border px-4 py-1 text-sm font-semibold text-brand-gold"
              style={{ borderColor: 'rgba(212,175,55,0.40)', background: 'rgba(212,175,55,0.08)' }}
            >
              AI Engineer
            </span>
            <span className="text-sm font-semibold text-brand-white/40">|</span>
            <span className="text-lg font-semibold">
              <RoleRotator roles={profile.roles.slice(1)} />
            </span>
          </motion.div>

          {/* Intro lines */}
          <div className="mx-auto mt-6 max-w-xl lg:mx-0" aria-label="Introduction">
            {introLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.35 + i * 0.14, duration: 0.5, ease: 'easeOut' }}
                className="leading-relaxed text-brand-white/55"
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* CTA buttons */}
          <motion.div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <motion.a
              href="#projects"
              onClick={scrollTo('projects')}
              initial={{ opacity: 0, x: reduceMotion ? 0 : -64 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING, delay: 1.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary relative overflow-hidden"
            >
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-3/4 w-1/2 bg-white/25 blur-md"
                animate={{ left: ['-75%', '175%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
              />
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={scrollTo('contact')}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 64 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING, delay: 2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social icons */}
          <motion.ul
            className="mt-9 flex items-center justify-center gap-4 lg:justify-start"
            aria-label="Social links"
          >
            {socials.map(({ href, label, Icon }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: -46 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 2.15 + i * 0.14 }}
              >
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -5, rotate: i % 2 === 0 ? -6 : 6 }}
                  whileTap={{ scale: 0.9 }}
                  className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/8 text-brand-gold transition-colors duration-300 hover:border-brand-gold hover:bg-brand-gold/20 hover:text-brand-gold-lt"
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-brand-gold/40"
                    animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
                  />
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Stats row */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.45, duration: 0.6 }}
            className="mt-10 grid grid-cols-3 divide-x divide-brand-gold/15 rounded-2xl border border-brand-gold/20 bg-brand-gold/[0.03] backdrop-blur-md"
            aria-label="Quick stats"
          >
            {stats.map((stat, i) => (
              <li key={stat.label} className="flex flex-col items-center gap-1 px-3 py-4">
                <CountUp to={stat.value} suffix={stat.suffix} delay={2.6 + i * 0.2} />
                <span className="text-[11px] font-medium uppercase tracking-wider text-brand-white/40 sm:text-xs">
                  {stat.label}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ── Right column: portrait ── */}
        <motion.div
          className="order-1 flex items-center justify-center lg:order-2"
          initial={{ opacity: 0, scale: 0.5, rotate: reduceMotion ? 0 : -16 }}
          animate={{ opacity: 1, scale: 1,   rotate: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 16, delay: 0.35 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
          style={{ perspective: 900 }}
        >
          <motion.div
            className="relative flex items-center justify-center py-6"
            style={{ rotateX: tiltX, rotateY: tiltY }}
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="cursor-pointer"
            >
              <ProfileImage />
            </motion.div>

            {/* Orbiting code badges */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              animate={{ rotate: reduceMotion ? 0 : 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            >
              <motion.span
                className="absolute left-[-6%] top-[12%] flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/40 bg-black/80 text-brand-gold shadow-glow-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Braces className="h-5 w-5" />
              </motion.span>
              <motion.span
                className="absolute right-[-5%] top-[64%] flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/40 bg-black/80 text-brand-gold shadow-glow-sm"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <TerminalSquare className="h-5 w-5" />
              </motion.span>
            </motion.div>

            {/* Counter-rotating sparkle */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              animate={{ rotate: reduceMotion ? 0 : -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            >
              <motion.span
                className="absolute left-[6%] bottom-[4%] flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/40 bg-black/80 text-brand-gold"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles className="h-4 w-4" />
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-brand-gold sm:flex"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: [0, 1, 1, 0.7], y: 0 }}
        transition={{ delay: 2.8, duration: 1.2 }}
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-brand-gold/50 p-1">
          <motion.span
            className="h-2 w-1 rounded-full bg-brand-gold"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
