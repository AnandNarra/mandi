import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuData } from '../data/menuData';
import { useCartStore } from '../store/cartStore';
import { ChevronLeft } from 'lucide-react';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  
  const product = menuData.find((item) => item.id === id);
  
  const [portion, setPortion] = useState('full');
  const [spiceLevel, setSpiceLevel] = useState(product ? (product.spiceLevelOptions[1] || 'Medium') : 'Medium');

  if (!product) return <div className="text-center text-white pt-32 h-screen">Item Not Found</div>;

  const handleAddToCart = () => {
    addToCart({
      ...product,
      portion,
      spiceLevel,
      quantity: 1,
      price: portion === 'half' ? product.priceHalf : product.priceFull
    });
    // Optional: add a toast or sound effect here
  };

  const currentPrice = portion === 'half' ? product.priceHalf : product.priceFull;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative group"
        >
          <button 
            onClick={() => navigate('/menu')}
            className="absolute top-4 left-4 z-10 bg-[#111111]/80 text-[#f5f5f5] p-2 rounded-full border border-[#1f1f1f] hover:border-[#ff2c2c] hover:text-[#ff2c2c] transition-all flex items-center gap-2"
          >
            <ChevronLeft size={24} /> Back to Cell Block
          </button>
          <div className="rounded-xl overflow-hidden shadow-[0_0_30px_rgba(255,44,44,0.1)] group-hover:shadow-[0_0_50px_rgba(255,44,44,0.3)] transition-shadow duration-500 border border-[#1f1f1f]">
            <img src={product.image} alt={product.name} className="w-full h-[600px] object-cover scale-100 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60"></div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col justify-center"
        >
          <h1 className="text-5xl md:text-7xl font-black text-[#f5f5f5] uppercase tracking-wider mb-6 drop-shadow-[0_0_10px_rgba(0,0,0,1)]">
            {product.name}
          </h1>
          <p className="text-[#9ca3af] text-lg leading-relaxed mb-8 border-l-4 border-[#ff2c2c] pl-4">
            {product.description}
          </p>

          <div className="mb-8 p-6 bg-[#111111] rounded-lg border border-[#1f1f1f]">
            <h3 className="text-[#f5f5f5] text-sm uppercase tracking-widest font-bold mb-4">Select Sentence (Portion)</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => setPortion('half')}
                className={`flex-1 py-3 px-4 font-bold uppercase tracking-wider rounded-md border-2 transition-all ${portion === 'half' ? 'border-[#ff2c2c] text-[#ff2c2c] bg-[#8b0000]/20 shadow-[0_0_15px_rgba(255,44,44,0.4)]' : 'border-[#1f1f1f] text-[#9ca3af] hover:border-gray-600'}`}
              >
                Half (₹{product.priceHalf})
              </button>
              <button 
                onClick={() => setPortion('full')}
                className={`flex-1 py-3 px-4 font-bold uppercase tracking-wider rounded-md border-2 transition-all ${portion === 'full' ? 'border-[#ff2c2c] text-[#ff2c2c] bg-[#8b0000]/20 shadow-[0_0_15px_rgba(255,44,44,0.4)]' : 'border-[#1f1f1f] text-[#9ca3af] hover:border-gray-600'}`}
              >
                Full (₹{product.priceFull})
              </button>
            </div>
          </div>

          <div className="mb-10 p-6 bg-[#111111] rounded-lg border border-[#1f1f1f]">
            <h3 className="text-[#f5f5f5] text-sm uppercase tracking-widest font-bold mb-4">Danger Level (Spice)</h3>
            <div className="flex flex-wrap gap-3">
              {product.spiceLevelOptions.map((spice) => (
                <button
                  key={spice}
                  onClick={() => setSpiceLevel(spice)}
                  className={`py-2 px-6 rounded-full font-bold uppercase tracking-wider text-sm transition-all border ${spiceLevel === spice ? 'border-[#ff2c2c] text-[#ff2c2c] shadow-[0_0_15px_rgba(255,44,44,0.6)]' : 'border-[#1f1f1f] text-[#9ca3af] hover:border-gray-500 hover:text-white'}`}
                >
                  {spice}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <span className="text-4xl font-black text-[#f5f5f5]">
              ₹{currentPrice}
            </span>
            <button 
              onClick={handleAddToCart}
              className="relative group overflow-hidden px-10 py-5 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest hover:border-[#ff2c2c] transition-all shadow-[0_0_15px_rgba(139,0,0,0.5)] hover:shadow-[0_0_25px_rgba(255,44,44,0.8)]"
            >
              <span className="relative z-10">Lock My Order</span>
              <div className="absolute inset-0 bg-[#ff2c2c] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-in-out z-0"></div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
