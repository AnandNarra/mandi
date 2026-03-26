import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { menuData } from '../data/menuData';
import { useInView } from 'react-intersection-observer';

function MenuCard({ item, index }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative overflow-hidden rounded-lg cursor-pointer h-[500px]"
    >
      <Link to={`/product/${item.id}`} className="block h-full">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 p-8 transform group-hover:translate-y-[-10px] transition-transform duration-300">
          <h3 className="text-4xl font-black text-[#f5f5f5] uppercase tracking-wider mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {item.name}
          </h3>
          <p className="text-[#ff2c2c] font-bold text-lg uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,44,44,0.8)]">
            View Lineup
          </p>
        </div>
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff2c2c] group-hover:shadow-[inset_0_0_30px_rgba(255,44,44,0.5)] transition-all duration-500 rounded-lg pointer-events-none" />
      </Link>
    </motion.div>
  );
}

export default function Menu() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-[#f5f5f5] uppercase tracking-widest mb-4">
            The <span className="text-[#ff2c2c] drop-shadow-[0_0_15px_rgba(255,44,44,0.6)]">Lineup</span>
          </h1>
          <p className="text-[#9ca3af] text-xl uppercase tracking-widest">Select Your Sentence</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuData.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
