import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const springX = useSpring(x, { stiffness: 90, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 90, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(hover: none)').matches) return;
    const onMove = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[5] hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{
        left: springX,
        top: springY,
        background: 'radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)',
      }}
    />
  );
}
