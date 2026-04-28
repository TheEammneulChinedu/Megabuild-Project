import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-32"
    >
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info */}
            <div className="space-y-12">
              <div>
                <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6 inline-block">Connect</span>
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight uppercase mb-8">
                  Begin Your <br /> Masterpiece
                </h1>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  Whether you have architectural blueprints ready or just a spark of an idea, we want to hear about it.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-brand-accent shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-1">Direct Line</h4>
                    <p className="text-lg font-display font-bold">+1 (234) 567-890</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-brand-accent shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-1">Executive Inbox</h4>
                    <p className="text-lg font-display font-bold">concierge@structura.com</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-brand-accent shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-1">HQ Location</h4>
                    <p className="text-lg font-display font-bold">123 Architecture Plaza, NY 10001</p>
                  </div>
                </div>
              </div>

              <div className="p-8 border border-white/10 rounded-2xl bg-white/[0.02]">
                <div className="flex items-center gap-4 mb-4 text-green-500">
                  <MessageCircle size={24} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp Support Available</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed italic mb-6">
                  "Our team typically responds to initial project inquiries within 2-4 business hours during standard operation periods."
                </p>
                <a href="https://wa.me/1234567890" target="_blank" className="inline-block px-6 py-3 bg-green-600 text-white font-bold text-xs uppercase tracking-widest rounded transition-all hover:bg-green-700">
                  Instant Message
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-brand-primary p-8 md:p-12 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 blur-3xl rounded-full" />
               <h3 className="text-2xl font-display font-bold mb-10">Request a Private Quote</h3>
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Full Name</label>
                     <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:border-brand-accent outline-none transition-all placeholder:text-gray-700" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Email Address</label>
                     <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:border-brand-accent outline-none transition-all placeholder:text-gray-700" />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Project Category</label>
                   <select className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:border-brand-accent outline-none transition-all text-gray-400">
                     <option>Luxury Residential</option>
                     <option>Commercial Complex</option>
                     <option>Modern Renovation</option>
                     <option>Industrial Infrastructure</option>
                   </select>
                 </div>

                 <div className="space-y-2">
                   <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Estimated Budget</label>
                   <select className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:border-brand-accent outline-none transition-all text-gray-400">
                     <option>$500k - $1M</option>
                     <option>$1M - $5M</option>
                     <option>$5M - $20M</option>
                     <option>$20M+</option>
                   </select>
                 </div>

                 <div className="space-y-2">
                   <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Project Details</label>
                   <textarea rows={5} placeholder="Tell us about your vision..." className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:border-brand-accent outline-none transition-all placeholder:text-gray-700 resize-none" />
                 </div>

                 <button className="w-full py-5 bg-brand-accent text-brand-primary font-bold uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-3 transition-all hover:brightness-110 active:scale-[0.98]">
                   Submit Inquiry <Send size={18} />
                 </button>
                 <p className="text-[10px] text-gray-600 text-center uppercase tracking-widest font-medium">By submitting, you agree to our privacy policy regarding project data.</p>
               </form>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
