import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import JailBarsAnimation from './JailBarsAnimation';
import { useState } from 'react';

export default function Hero() {
  const [animationDone, setAnimationDone] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#0a0a0a]">
      {!animationDone && <JailBarsAnimation onComplete={() => setAnimationDone(true)} />}
      
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: 'url(/images/hero.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a] z-10" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={animationDone ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-8xl lg:text-9xl font-black text-[#f5f5f5] uppercase tracking-[0.2em] mb-4 leading-none"
          style={{ textShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
        >
          Hiyya Jail <span className="text-[#ff2c2c] drop-shadow-[0_0_15px_rgba(255,44,44,0.6)]">Mandi</span>
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={animationDone ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-xl md:text-3xl text-[#9ca3af] uppercase tracking-widest mb-12 font-medium"
        >
          Get Arrested by <span className="text-white">Taste</span>
        </motion.p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={animationDone ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
        >
          <Link to="/menu" className="relative group overflow-hidden inline-flex items-center justify-center px-10 py-5 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest text-lg hover:border-[#ff2c2c] transition-all duration-300 shadow-[0_0_20px_rgba(139,0,0,0.5)] hover:shadow-[0_0_30px_rgba(255,44,44,0.8)]">
            <span className="relative z-10">Enter the Cell</span>
            <div className="absolute inset-0 bg-[#ff2c2c] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-in-out z-0"></div>
          </Link>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-[#9ca3af] text-sm uppercase tracking-widest mb-2 font-bold">Scroll Down</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#ff2c2c] to-transparent"></div>
      </motion.div>
    </div>
  );
}
