import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

const LINKS = [
  { id: 'home',           label: 'Home' },
  { id: 'about',          label: 'About' },
  { id: 'skills',         label: 'Skills' },
  { id: 'projects',       label: 'Projects' },
  { id: 'education',      label: 'Education' },
  { id: 'experience',     label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact',        label: 'Contact' },
];

export default function Footer() {
  const socials = [
    { href: profile.github,            label: 'GitHub',   Icon: Github },
    { href: profile.linkedin,          label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: 'Email',    Icon: Mail },
  ];
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative z-10 border-t border-brand-gold/15 bg-[#050500]/80 backdrop-blur-md">
      {/* Top gold line */}
      <div
        className="h-[1px] w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">

          {/* Brand */}
          <div className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-black shadow-glow"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #F5D060)' }}
              >
                {profile.initials}
              </span>
              <span className="font-serif text-base font-bold text-brand-white">
                {profile.name}
              </span>
            </div>
            <p className="text-sm tracking-wide text-brand-gold/70">{profile.tagline}</p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => goTo(link.id)}
                    className="text-sm text-brand-white/40 transition-colors duration-200 hover:text-brand-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <ul className="flex items-center gap-3" aria-label="Social links">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/35 text-brand-gold transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold/15 hover:shadow-glow"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 border-t border-brand-gold/10 pt-6 text-center text-xs text-brand-white/25">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
