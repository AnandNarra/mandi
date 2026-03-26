import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { cart } = useCartStore();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Food Lineup', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1f1f1f] shadow-lg shadow-black/50 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold tracking-widest text-[#f5f5f5] uppercase flex items-center gap-2 group">
            <span className="text-[#ff2c2c] group-hover:drop-shadow-[0_0_8px_rgba(255,44,44,0.8)] transition-all">Hiyya Jail</span> Mandi
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className={`text-sm uppercase tracking-wider font-semibold transition-colors hover:text-[#ff2c2c] ${location.pathname === link.path ? 'text-[#ff2c2c]' : 'text-[#9ca3af]'}`}>
                {link.name}
              </Link>
            ))}
            <Link to="/cart" className="relative group">
              <span className="flex items-center gap-2 text-sm uppercase tracking-wider font-semibold text-[#f5f5f5] hover:text-[#ff2c2c] transition-colors">
                <ShoppingCart size={20} className="group-hover:drop-shadow-[0_0_10px_rgba(255,44,44,1)]" />
                Cell Tray
              </span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#ff2c2c] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart size={24} className="text-[#f5f5f5]" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ff2c2c] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#f5f5f5]">
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 w-full bg-[#111111] border-b border-[#1f1f1f] p-4 flex flex-col space-y-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} onClick={() => setMobileMenuOpen(false)} className={`text-lg uppercase tracking-wider font-semibold ${location.pathname === link.path ? 'text-[#ff2c2c]' : 'text-[#f5f5f5]'}`}>
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
