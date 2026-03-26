import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl text-center items-center flex flex-col p-12 bg-[#111111] rounded-2xl border border-[#ff2c2c] shadow-[0_0_50px_rgba(255,44,44,0.3)] gap-6 mt-20"
      >
        <h1 className="text-6xl md:text-8xl font-black text-[#f5f5f5] uppercase tracking-widest mb-4 drop-shadow-[0_0_20px_rgba(255,44,44,0.8)]">
          GUILTY
        </h1>
        <p className="text-[#9ca3af] text-xl md:text-2xl uppercase tracking-widest font-bold">
          Your Sentence Will Be Served Shortly.
        </p>
        <p className="text-[#ff2c2c] text-sm md:text-base font-bold border-t border-[#1f1f1f] pt-6 uppercase tracking-[0.2em]">
          The Warden is Preparing Your Mandi
        </p>
        
        <Link to="/" className="mt-8 relative group overflow-hidden px-8 py-4 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest text-sm hover:border-[#ff2c2c] transition-all shadow-[0_0_15px_rgba(139,0,0,0.5)]">
          <span className="relative z-10">Return to Cell Block</span>
          <div className="absolute inset-0 bg-[#ff2c2c] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-in-out z-0"></div>
        </Link>
      </motion.div>
    </div>
  );
}
