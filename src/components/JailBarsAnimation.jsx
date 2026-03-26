import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function JailBarsAnimation({ onComplete }) {
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setComplete(true);
      if (onComplete) onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (complete) return null;

  return (
    <div className="fixed inset-0 z-[100] flex pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 bg-black border-r border-[#1f1f1f] border-l"
          initial={{ y: 0 }}
          animate={{ y: i % 2 === 0 ? '-100%' : '100%' }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 0, scale: 1.5 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <h1 className="text-[#ff2c2c] text-6xl md:text-8xl font-black uppercase tracking-widest drop-shadow-[0_0_20px_rgba(255,44,44,1)]">
          LOCKED IN
        </h1>
      </motion.div>
    </div>
  );
}
