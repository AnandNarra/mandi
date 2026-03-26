import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { menuData } from '../data/menuData';
import Hero from '../components/Hero';
import { Flame, Clock, ShieldCheck, Star, MapPin, Phone, Mail } from 'lucide-react';

// Reusable fade-up animation wrapper
function FadeUp({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const features = [
  {
    icon: <Flame size={32} className="text-[#ff2c2c]" />,
    title: 'Flame-Kissed Flavour',
    desc: 'Our meats are slow-roasted over real wood flames for hours, locking in every drop of smoky, spiced juice.'
  },
  {
    icon: <Clock size={32} className="text-[#ff2c2c]" />,
    title: '12-Hour Sentence',
    desc: 'Every mandi dish serves a 12-hour slow-cook sentence inside our signature underground clay ovens.'
  },
  {
    icon: <ShieldCheck size={32} className="text-[#ff2c2c]" />,
    title: 'No Bail on Quality',
    desc: 'Premium fresh meats. Zero compromises. Hand-picked spices imported straight from the Middle East.'
  },
  {
    icon: <Star size={32} className="text-[#ff2c2c]" />,
    title: 'Most Wanted in Town',
    desc: 'Rated #1 Mandi Experience in the city. Once you\'re in, there\'s no parole — you keep coming back.'
  }
];

const testimonials = [
  {
    name: 'Ahmed R.',
    quote: 'This is the real deal. The mutton mandi was so tender it fell off the bone. I am officially a prisoner of this place.',
    stars: 5
  },
  {
    name: 'Priya S.',
    quote: 'The vibe, the food, the experience — absolutely cinematic. I\'ve been "arrested" three times this month.',
    stars: 5
  },
  {
    name: 'Nithin K.',
    quote: 'Never had mandi like this. The special combo was a full-on flavour lockdown. Highly recommended!',
    stars: 5
  }
];

export default function Landing() {
  return (
    <div className="w-full bg-[#0a0a0a] overflow-hidden">
      {/* Hero */}
      <Hero />

      {/* About / Welcome Section */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Established in Flavour</span>
            <h2 className="text-5xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-wider leading-tight mb-6">
              Welcome to the <span className="text-[#ff2c2c] drop-shadow-[0_0_15px_rgba(255,44,44,0.6)]">Cell Block</span>
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed border-l-4 border-[#ff2c2c] pl-6 mb-8">
              Step into a world where flavour takes you hostage. Our slow-cooked, deeply spiced meats are locked up with aromatic rice for hours, waiting to be unleashed.
            </p>
            <p className="text-[#9ca3af] text-lg leading-relaxed border-l-4 border-[#1f1f1f] pl-6">
              Surrender your cravings and serve your sentence with the most wanted Mandi in town. Every plate is a conviction. Every bite, a life sentence.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '12+', label: 'Years of Sentence' },
                { number: '50K+', label: 'Prisoners Served' },
                { number: '#1', label: 'Most Wanted Mandi' },
                { number: '100%', label: 'No Bail Quality' }
              ].map((stat) => (
                <div key={stat.label} className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/50 transition-colors rounded-xl p-6 text-center group">
                  <p className="text-4xl font-black text-[#ff2c2c] drop-shadow-[0_0_10px_rgba(255,44,44,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(255,44,44,0.9)] transition-all mb-2">
                    {stat.number}
                  </p>
                  <p className="text-[#9ca3af] text-xs uppercase tracking-widest font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#ff2c2c]/40 to-transparent" />

      {/* Why Us / Features Section */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Why Surrender?</span>
            <h2 className="text-5xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-widest">
              Your <span className="text-[#ff2c2c]">Charges</span>
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <FadeUp key={feat.title} delay={i * 0.15}>
                <div className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/60 hover:shadow-[0_0_20px_rgba(255,44,44,0.15)] transition-all rounded-xl p-8 h-full group">
                  <div className="mb-5 group-hover:scale-110 transition-transform inline-block">{feat.icon}</div>
                  <h3 className="text-xl font-black text-[#f5f5f5] uppercase tracking-wider mb-3">{feat.title}</h3>
                  <p className="text-[#9ca3af] leading-relaxed text-sm">{feat.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#1f1f1f] to-transparent" />

      {/* Menu Preview Section */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Pick Your Crime</span>
            <h2 className="text-5xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-widest">
              The <span className="text-[#ff2c2c]">Lineup</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menuData.map((item, i) => (
              <FadeUp key={item.id} delay={i * 0.15}>
                <Link to={`/product/${item.id}`} className="group block relative overflow-hidden rounded-xl border border-[#1f1f1f] hover:border-[#ff2c2c]/60 hover:shadow-[0_0_30px_rgba(255,44,44,0.2)] transition-all">
                  <div className="overflow-hidden h-56">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  </div>
                  <div className="p-6 bg-[#111111]">
                    <h3 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-wider mb-2">{item.name}</h3>
                    <p className="text-[#9ca3af] text-sm leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#ff2c2c] font-black text-xl">From ₹{item.priceHalf}</span>
                      <span className="text-xs text-[#9ca3af] uppercase tracking-widest font-bold border border-[#ff2c2c]/40 text-[#ff2c2c] px-3 py-1 rounded-full group-hover:bg-[#ff2c2c] group-hover:text-white transition-colors">
                        Order Now
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.4} className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center gap-3 px-10 py-5 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest hover:border-[#ff2c2c] hover:shadow-[0_0_25px_rgba(255,44,44,0.6)] transition-all relative group overflow-hidden">
              <span className="relative z-10">View Full Lineup</span>
              <div className="absolute inset-0 bg-[#ff2c2c] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 z-0" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#ff2c2c]/40 to-transparent" />

      {/* Testimonials */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Confessions</span>
            <h2 className="text-5xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-widest">
              Prisoner <span className="text-[#ff2c2c]">Reviews</span>
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.15}>
                <div className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/50 transition-colors rounded-xl p-8 flex flex-col gap-5 h-full">
                  <div className="flex gap-1">
                    {[...Array(t.stars)].map((_, s) => (
                      <Star key={s} size={18} className="text-[#ff2c2c] fill-[#ff2c2c]" />
                    ))}
                  </div>
                  <p className="text-[#9ca3af] text-base leading-relaxed italic flex-1">"{t.quote}"</p>
                  <p className="text-[#f5f5f5] font-black uppercase tracking-widest text-sm border-t border-[#1f1f1f] pt-4">— {t.name}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#1f1f1f] to-transparent" />

      {/* Contact / Location Section */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Find the Cell</span>
            <h2 className="text-5xl md:text-6xl font-black text-[#f5f5f5] uppercase tracking-wider mb-8">
              Visit <span className="text-[#ff2c2c]">Us</span>
            </h2>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-[#ff2c2c] mt-1 shrink-0" />
                <div>
                  <p className="text-[#f5f5f5] font-bold uppercase tracking-wider">Our Location</p>
                  <p className="text-[#9ca3af]">Cell Block 1, Jail Road, Your City — 560001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={24} className="text-[#ff2c2c] mt-1 shrink-0" />
                <div>
                  <p className="text-[#f5f5f5] font-bold uppercase tracking-wider">Call the Warden</p>
                  <p className="text-[#9ca3af]">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={24} className="text-[#ff2c2c] mt-1 shrink-0" />
                <div>
                  <p className="text-[#f5f5f5] font-bold uppercase tracking-wider">Drop a Letter</p>
                  <p className="text-[#9ca3af]">orders@hiyyajailmandi.com</p>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-8 flex flex-col gap-5">
              <h3 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-wider">Send a Message</h3>
              <input
                className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5f5f5] px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff2c2c] placeholder-[#9ca3af] uppercase tracking-wide text-sm"
                placeholder="Your Name"
              />
              <input
                className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5f5f5] px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff2c2c] placeholder-[#9ca3af] uppercase tracking-wide text-sm"
                placeholder="Your Phone / Email"
              />
              <textarea
                rows={4}
                className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5f5f5] px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff2c2c] placeholder-[#9ca3af] uppercase tracking-wide text-sm resize-none"
                placeholder="Your Message..."
              />
              <button className="relative group overflow-hidden px-8 py-4 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest hover:border-[#ff2c2c] hover:shadow-[0_0_20px_rgba(255,44,44,0.6)] transition-all w-full">
                <span className="relative z-10">Send to the Warden</span>
                <div className="absolute inset-0 bg-[#ff2c2c] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 z-0" />
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1f1f1f] py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-2xl font-black tracking-widest text-[#f5f5f5] uppercase">
            Hiyya Jail <span className="text-[#ff2c2c]">Mandi</span>
          </p>
          <div className="flex gap-8">
            <Link to="/" className="text-[#9ca3af] text-xs uppercase tracking-widest hover:text-[#ff2c2c] transition-colors font-bold">Home</Link>
            <Link to="/menu" className="text-[#9ca3af] text-xs uppercase tracking-widest hover:text-[#ff2c2c] transition-colors font-bold">Lineup</Link>
            <Link to="/cart" className="text-[#9ca3af] text-xs uppercase tracking-widest hover:text-[#ff2c2c] transition-colors font-bold">Cell Tray</Link>
          </div>
          <p className="text-[#9ca3af] text-xs uppercase tracking-widest">© 2026 Hiyya Jail Mandi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
