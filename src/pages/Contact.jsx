import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Clock, Globe, MessageCircle, Play } from 'lucide-react';
import { useState } from 'react';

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20 overflow-hidden">
      {/* Hero Banner */}
      <div className="py-20 px-4 text-center">
        <FadeUp>
          <span className="text-[#ff2c2c] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Get in Touch</span>
          <h1 className="text-6xl md:text-8xl font-black text-[#f5f5f5] uppercase tracking-widest mb-4 leading-none">
            Contact <span className="text-[#ff2c2c] drop-shadow-[0_0_20px_rgba(255,44,44,0.6)]">Us</span>
          </h1>
          <p className="text-[#9ca3af] text-xl max-w-2xl mx-auto">
            Got a question, feedback, or want to book a table? Send a letter to the Warden. We respond to every prisoner.
          </p>
        </FadeUp>
      </div>

      {/* Contact Info Cards */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: <MapPin size={26} className="text-[#ff2c2c]" />,
              title: 'Our Location',
              lines: ['Cell Block 1, Jail Road', 'Your City — 560001', 'India']
            },
            {
              icon: <Phone size={26} className="text-[#ff2c2c]" />,
              title: 'Call the Warden',
              lines: ['+91 98765 43210', '+91 91234 56789', 'Mon–Sun, 10am–11pm']
            },
            {
              icon: <Mail size={26} className="text-[#ff2c2c]" />,
              title: 'Drop a Letter',
              lines: ['orders@hiyyajailmandi.com', 'support@hiyyajailmandi.com']
            },
            {
              icon: <Clock size={26} className="text-[#ff2c2c]" />,
              title: 'Opening Hours',
              lines: ['Mon – Thu: 10am – 10pm', 'Fri – Sat: 10am – 11pm', 'Sunday: 11am – 10pm']
            }
          ].map((card, i) => (
            <FadeUp key={card.title} delay={i * 0.1}>
              <div className="bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c]/60 hover:shadow-[0_0_20px_rgba(255,44,44,0.15)] transition-all rounded-xl p-6 flex flex-col gap-4 h-full">
                <div className="flex items-center gap-3">
                  {card.icon}
                  <h3 className="text-[#f5f5f5] font-black uppercase tracking-wider text-sm">{card.title}</h3>
                </div>
                <div className="border-t border-[#1f1f1f] pt-4 flex flex-col gap-1">
                  {card.lines.map((line) => (
                    <p key={line} className="text-[#9ca3af] text-sm">{line}</p>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#ff2c2c]/40 to-transparent mb-16" />

      {/* Contact Form + Map */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <FadeUp>
            <h2 className="text-3xl font-black text-[#f5f5f5] uppercase tracking-wider mb-8">
              Send a <span className="text-[#ff2c2c]">Message</span>
            </h2>
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-80 bg-[#111111] border border-[#ff2c2c] rounded-xl text-center p-10 shadow-[0_0_30px_rgba(255,44,44,0.2)]"
              >
                <h3 className="text-4xl font-black text-[#ff2c2c] uppercase tracking-widest mb-4">Message Sent!</h3>
                <p className="text-[#9ca3af] text-lg">The Warden has received your letter. You'll hear back shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {[
                  { label: 'Your Name', name: 'name', type: 'text', placeholder: 'e.g. Ahmed Khan' },
                  { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                  { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@example.com' },
                ].map((field) => (
                  <div key={field.name} className="flex flex-col gap-2">
                    <label className="text-[#9ca3af] text-xs uppercase tracking-widest font-bold">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5f5f5] px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff2c2c] placeholder-[#9ca3af]/50 text-sm transition-colors"
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-2">
                  <label className="text-[#9ca3af] text-xs uppercase tracking-widest font-bold">Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message here..."
                    required
                    className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5f5f5] px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff2c2c] placeholder-[#9ca3af]/50 text-sm resize-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="relative group overflow-hidden px-8 py-5 bg-[#8b0000] border-2 border-[#1f1f1f] text-[#f5f5f5] font-black uppercase tracking-widest hover:border-[#ff2c2c] hover:shadow-[0_0_25px_rgba(255,44,44,0.6)] transition-all w-full"
                >
                  <span className="relative z-10">Send to the Warden</span>
                  <div className="absolute inset-0 bg-[#ff2c2c] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 z-0" />
                </button>
              </form>
            )}
          </FadeUp>

          {/* Map + Social */}
          <FadeUp delay={0.3} className="flex flex-col gap-8">
            <div>
              <h2 className="text-3xl font-black text-[#f5f5f5] uppercase tracking-wider mb-6">
                Find the <span className="text-[#ff2c2c]">Cell</span>
              </h2>
              <div className="rounded-xl overflow-hidden border border-[#1f1f1f] h-80 bg-[#111111] relative">
                <iframe
                  title="Hiyya Jail Mandi Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497698.9973874144!2d77.35073573519029!3d12.95406677326829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                  style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)' }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-black text-[#f5f5f5] uppercase tracking-wider mb-5">Follow the <span className="text-[#ff2c2c]">Warden</span></h3>
              <div className="flex gap-4">
                {[
                  { icon: <Globe size={22} />, label: 'Instagram', href: '#' },
                  { icon: <MessageCircle size={22} />, label: 'Twitter', href: '#' },
                  { icon: <Play size={22} />, label: 'YouTube', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex items-center gap-3 px-5 py-3 bg-[#111111] border border-[#1f1f1f] hover:border-[#ff2c2c] hover:text-[#ff2c2c] hover:shadow-[0_0_15px_rgba(255,44,44,0.3)] text-[#9ca3af] rounded-lg transition-all text-sm font-bold uppercase tracking-wider"
                  >
                    {social.icon} {social.label}
                  </a>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
