import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

const PROFILE_SRC = import.meta.env.BASE_URL + 'images/profile.jpg';

export default function ProfileImage({ size = 'lg' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!failed) return;
    const onFocus = () => setFailed(false);
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [failed]);

  const sizeClass =
    size === 'lg'
      ? 'h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96'
      : 'h-48 w-48 sm:h-56 sm:w-56';

  return (
    <div className={`relative ${sizeClass} flex items-center justify-center`}>
      {/* Rotating gold conic ring */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #A0872A, #D4AF37, #F5D060, #FFFACD, #F5D060, #D4AF37, #A0872A)',
          filter: 'blur(2px)',
        }}
        animate={{ rotate: 360, opacity: [0.7, 1, 0.7] }}
        transition={{
          rotate:  { duration: 14, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 3,  repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Dashed orbital ring */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-5 rounded-full border-2 border-dashed border-brand-gold/35"
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      />

      {/* Orbiting gold dot */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
      >
        <span
          className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-glow"
          style={{ background: '#D4AF37' }}
        />
      </motion.div>

      {/* Photo */}
      <div className="relative h-full w-full overflow-hidden rounded-full border-4 bg-[#0A0A0A]" style={{ borderColor: '#1a1500' }}>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(212,175,55,0.30), transparent 55%),' +
              'radial-gradient(circle at 75% 70%, rgba(160,135,42,0.25), transparent 55%),' +
              'linear-gradient(160deg, #0d0d00, #1a1500)',
          }}
        />
        {failed ? (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Code2
                className="h-14 w-14 drop-shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                style={{ color: '#D4AF37' }}
                aria-hidden="true"
              />
            </motion.div>
            <span className="px-6 text-sm font-semibold tracking-wide" style={{ color: '#D4AF37' }}>
              Your Photo Here
            </span>
          </div>
        ) : (
          <img
            src={PROFILE_SRC}
            alt="Portrait of Elaveny Sivanesan"
            loading="lazy"
            onError={() => setFailed(true)}
            className="relative h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
