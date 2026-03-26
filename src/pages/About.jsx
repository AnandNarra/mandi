import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Flame, Clock, ShieldCheck, Award, Users, Star } from 'lucide-react';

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

const timeline = [
  { year: '2012', title: 'The Origin', desc: 'Hiyya Jail Mandi was born out of a small kitchen with one clay oven and a dream to serve the most authentic mandi in the region.' },
  { year: '2015', title: 'First Cell Block', desc: 'We opened our first restaurant — styled like a prison yard — and the concept of "dining under lockdown" immediately went viral.' },
  { year: '2019', title: 'Most Wanted Award', desc: 'Awarded Best Mandi Restaurant in the city three years running. The Warden was proud.' },
  { year: '2022', title: 'National Expansion', desc: 'Expanded to 5 cities, with 50,000+ loyal prisoners served and zero plans of parole.' },
  { year: '2026', title: 'Online Ordering', desc: 'Launched online ordering so you can get arrested by taste without leaving your cell.' },
];

const team = [
  { name: 'The Warden', role: 'Head Chef & Founder', desc: 'With 20 years of experience in authentic Middle Eastern cuisine, the Warden runs a tight ship — and an even tighter kitchen.' },
  { name: 'The Deputy', role: 'Spice Master', desc: 'Hand-picks every spice blend. If something is too mild, it\'s back in the cell until it\'s ready.' },
  { name: 'The Guard', role: 'Operations Manager', desc: 'Ensures every order leaves the kitchen on time and every prisoner is served with respect.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20 overflow-hidden">
      {/* Hero Banner */}
      <div className="relative py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(/images/hero.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeUp>
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Our Story</span>
            <h1 className="text-6xl md:text-8xl font-black text-[#f5f5f5] uppercase tracking-widest mb-6 leading-none">
              About <span className="text-[#ff2c2c] drop-shadow-[0_0_20px_rgba(255,44,44,0.6)]">Us</span>
            </h1>
            <p className="text-[#9ca3af] text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto border-l-4 border-[#ff2c2c] pl-6 text-left">
              We didn't open a restaurant. We built a sentence. A conviction of flavour that keeps you coming back, again and again — no appeal, no parole.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Flame size={28} className="text-[#ff2c2c]" />, number: '12+', label: 'Years of Sentence' },
            { icon: <Users size={28} className="text-[#ff2c2c]" />, number: '50K+', label: 'Prisoners Served' },
            { icon: <Award size={28} className="text-[#ff2c2c]" />, number: '#1', label: 'Rated Mandi' },
            { icon: <Star size={28} className="text-[#ff2c2c]" />, number: '4.9★', label: 'Avg Rating' },
          ].map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.1}>
              <div className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/60 transition-colors rounded-xl p-6 text-center group">
                <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <p className="text-4xl font-black text-[#ff2c2c] drop-shadow-[0_0_10px_rgba(255,44,44,0.5)] mb-1">{stat.number}</p>
                <p className="text-[#9ca3af] text-xs uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#ff2c2c]/40 to-transparent my-4" />

      {/* Story / Mission */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">The Mission</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#f5f5f5] uppercase tracking-wider mb-6 leading-tight">
              Serving <span className="text-[#ff2c2c]">Life Sentences</span> of Flavour
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-5 border-l-4 border-[#ff2c2c] pl-5">
              Our mission is simple: serve the most authentic, deeply flavourful Mandi you've ever tasted. We use century-old Middle Eastern recipes passed down through the generations, combined with locally sourced premium meats.
            </p>
            <p className="text-[#9ca3af] text-lg leading-relaxed border-l-4 border-[#1f1f1f] pl-5">
              Every dish that leaves our kitchen has served a 12-hour sentence inside our signature underground clay ovens. The result? Meat so tender, rice so aromatic — it's a crime NOT to eat here.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="grid grid-cols-1 gap-5">
              {[
                { icon: <Flame size={22} className="text-[#ff2c2c]" />, title: 'Authentic Recipes', desc: 'Century-old Middle Eastern techniques, preserved and perfected.' },
                { icon: <Clock size={22} className="text-[#ff2c2c]" />, title: '12-Hour Slow Cook', desc: 'No shortcuts. Every dish earns its sentence before it reaches you.' },
                { icon: <ShieldCheck size={22} className="text-[#ff2c2c]" />, title: 'Premium Ingredients', desc: 'Fresh meats, hand-picked spices, zero compromise on quality.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-5 p-5 bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/50 rounded-xl transition-colors">
                  <div className="mt-1 shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="text-[#f5f5f5] font-black uppercase tracking-wider mb-1">{item.title}</h4>
                    <p className="text-[#9ca3af] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#1f1f1f] to-transparent my-4" />

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-14">
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Criminal Record</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#f5f5f5] uppercase tracking-widest">Our <span className="text-[#ff2c2c]">History</span></h2>
          </FadeUp>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff2c2c] via-[#8b0000] to-transparent" />
            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <FadeUp key={item.year} delay={i * 0.1}>
                  <div className={`flex items-start gap-6 md:gap-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <p className="text-5xl font-black text-[#ff2c2c]/30">{item.year}</p>
                    </div>
                    <div className="relative flex items-center justify-center w-12 h-12 shrink-0 bg-[#111111] border-2 border-[#ff2c2c] rounded-full shadow-[0_0_15px_rgba(255,44,44,0.5)] z-10">
                      <span className="text-xs font-black text-[#ff2c2c]">{item.year.slice(-2)}</span>
                    </div>
                    <div className="flex-1 bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/50 transition-colors rounded-xl p-6">
                      <p className="text-[#ff2c2c] text-xs uppercase tracking-widest font-bold mb-1 md:hidden">{item.year}</p>
                      <h3 className="text-lg font-black text-[#f5f5f5] uppercase tracking-wider mb-2">{item.title}</h3>
                      <p className="text-[#9ca3af] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#ff2c2c]/40 to-transparent my-4" />

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-14">
            <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">The Authorities</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#f5f5f5] uppercase tracking-widest">Meet the <span className="text-[#ff2c2c]">Team</span></h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.15}>
                <div className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/60 hover:shadow-[0_0_20px_rgba(255,44,44,0.15)] transition-all rounded-xl p-8 text-center flex flex-col items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-[#8b0000]/30 border-2 border-[#ff2c2c]/50 flex items-center justify-center shadow-[0_0_15px_rgba(255,44,44,0.3)]">
                    <span className="text-3xl font-black text-[#ff2c2c]">{member.name[0]}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#f5f5f5] uppercase tracking-wider">{member.name}</h3>
                    <p className="text-[#ff2c2c] text-xs uppercase tracking-widest font-bold mt-1">{member.role}</p>
                  </div>
                  <p className="text-[#9ca3af] text-sm leading-relaxed">{member.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
