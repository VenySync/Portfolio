import { motion } from 'framer-motion';

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base: deep matte black with subtle warm centre */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#1a1500_0%,#000000_65%)]" />

      {/* Gold ambient blobs */}
      <motion.div
        className="absolute -top-48 -left-48 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)' }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-56 h-[40rem] w-[40rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(160,135,42,0.10) 0%, transparent 70%)' }}
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-1/4 h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)' }}
        animate={{ x: [0, 35, 0], y: [0, -45, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle gold grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Floating gold particles */}
      {[
        { top: '10%', left: '7%',  size: 3, d: 14, dy: -20 },
        { top: '25%', left: '80%', size: 2, d: 18, dy:  18 },
        { top: '50%', left: '14%', size: 4, d: 16, dy: -16 },
        { top: '65%', left: '68%', size: 2, d: 20, dy:  22 },
        { top: '82%', left: '38%', size: 3, d: 15, dy: -18 },
        { top: '38%', left: '52%', size: 2, d: 22, dy:  14 },
        { top: '70%', left: '20%', size: 2, d: 19, dy: -12 },
      ].map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            top: p.top, left: p.left,
            height: p.size, width: p.size,
            background: 'rgba(212,175,55,0.6)',
          }}
          animate={{ y: [0, p.dy, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
        />
      ))}
    </div>
  );
}
