import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile.js';

const NAV_LINKS = [
  { id: 'home',           label: 'Home' },
  { id: 'about',          label: 'About' },
  { id: 'skills',         label: 'Skills' },
  { id: 'projects',       label: 'Projects' },
  { id: 'education',      label: 'Education' },
  { id: 'experience',     label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact',        label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState('home');
  const [open,     setOpen]     = useState(false);
  const [hidden,   setHidden]   = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY && y > 260 && !open);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.3, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? '-110%' : 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand-gold/20 bg-black/90 shadow-glow backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      {/* Gold scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left"
        style={{
          scaleX: progressScale,
          background: 'linear-gradient(90deg, #A0872A, #D4AF37, #F5D060)',
        }}
      />

      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          onClick={() => goTo('home')}
          className="group flex items-center gap-3"
          aria-label="Back to top"
        >
          <span
            className="glow-border flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-black transition-transform duration-300 group-hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F5D060)' }}
          >
            {profile.initials}
          </span>
          <span className="font-serif text-sm font-bold tracking-wide text-brand-white sm:text-base">
            {profile.name}
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <button
                  onClick={() => goTo(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-brand-gold' : 'text-brand-white/60 hover:text-brand-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full"
                      style={{ background: 'linear-gradient(90deg, #D4AF37, #F5D060)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.cvPath}
            download={profile.cvDownloadName}
            className="btn-primary hidden !px-5 !py-2 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-brand-gold/40 p-2 text-brand-gold transition-colors hover:bg-brand-gold/10 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-brand-gold/20 bg-black/95 backdrop-blur-xl xl:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <button
                    onClick={() => goTo(link.id)}
                    className={`w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      active === link.id
                        ? 'bg-brand-gold/15 text-brand-gold'
                        : 'text-brand-white/60 hover:bg-white/5 hover:text-brand-white'
                    }`}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <li className="pt-2 sm:hidden">
                <a
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  className="btn-primary w-full"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
