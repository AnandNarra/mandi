import { useCartStore } from '../store/cartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Lock, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCartStore();
  const navigate = useNavigate();

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-20 px-4 md:px-8 flex justify-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-widest border-b border-[#1f1f1f] pb-6 mb-10 flex items-center gap-4">
          <Lock className="text-[#ff2c2c]" size={40} /> Cell Tray
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-[#111111] rounded-lg border border-[#1f1f1f] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <p className="text-[#9ca3af] text-xl uppercase tracking-widest mb-6">Your tray is empty.</p>
            <Link to="/menu" className="inline-block px-8 py-4 bg-[#8b0000] text-[#f5f5f5] font-bold uppercase tracking-wider hover:bg-[#ff2c2c] transition-colors border-2 border-[#1f1f1f] shadow-lg">
              Return to Lineup
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <AnimatePresence>
              {cart.map((item, index) => (
                <motion.div 
                  key={`${item.id}-${item.portion}-${item.spiceLevel}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex flex-col md:flex-row items-center gap-6 bg-[#111111] p-4 rounded-lg border border-[#1f1f1f] hover:border-[#ff2c2c] transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)] group"
                >
                  <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-md block border border-[#1f1f1f] group-hover:border-[#ff2c2c]/50 transition-colors" />
                  <div className="flex-1 flex flex-col justify-center text-center md:text-left">
                    <h3 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-wider mb-2">{item.name}</h3>
                    <p className="text-[#9ca3af] text-sm uppercase tracking-widest font-bold">
                      Sentence: <span className="text-white">{item.portion}</span> | Danger: <span className="text-[#ff2c2c]">{item.spiceLevel}</span>
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-4 md:items-end">
                    <span className="text-2xl font-black text-[#f5f5f5]">₹{item.price * item.quantity}</span>
                    <div className="flex items-center gap-4 bg-[#0a0a0a] rounded-lg border border-[#1f1f1f] px-2 py-1">
                      <button 
                        onClick={() => updateQuantity(index, Math.max(1, item.quantity - 1))}
                        className="text-[#9ca3af] hover:text-[#ff2c2c] p-1"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-white font-bold w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(index, item.quantity + 1)}
                        className="text-[#9ca3af] hover:text-[#ff2c2c] p-1"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="text-[#9ca3af] hover:text-[#ff2c2c] flex items-center gap-1 uppercase text-xs font-bold tracking-widest transition-colors mt-2"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="mt-10 p-8 bg-[#111111] border border-[#1f1f1f] rounded-lg shadow-[0_0_30px_rgba(255,44,44,0.1)] flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6">
              <div>
                <p className="text-[#9ca3af] text-lg uppercase tracking-widest font-bold mb-2">Bail Amount</p>
                <p className="text-5xl font-black text-[#f5f5f5]">₹{totalAmount}</p>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="relative group overflow-hidden px-10 py-5 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest hover:border-[#ff2c2c] transition-all shadow-[0_0_15px_rgba(139,0,0,0.5)] hover:shadow-[0_0_25px_rgba(255,44,44,0.8)] w-full md:w-auto"
              >
                <span className="relative z-10 flex flex-col items-center gap-1">
                  Serve My Sentence
                </span>
                <div className="absolute inset-0 bg-[#ff2c2c] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-in-out z-0"></div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
