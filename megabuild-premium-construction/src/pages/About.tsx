import { motion } from 'motion/react';
import { Award, Briefcase, Users, History, CheckCircle2 } from 'lucide-react';

const milestones = [
  { year: '1979', event: 'Founded as a boutique masonry firm in New York.' },
  { year: '1995', event: 'Expansion into high-end residential architectural projects.' },
  { year: '2008', event: 'Established international division for luxury commercial builds.' },
  { year: '2023', event: 'Named "Sustainable Builder of the Year" by Architects Union.' },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32"
    >
      {/* Intro */}
      <section className="px-6 py-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
            <div>
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6 inline-block">Architecture & Integrity</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
                Legacies Built <br /> in Stone & Steel
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
                For over four decades, Megabuild has stood at the intersection of craftsmanship and modern engineering. We don't just build structures; we build enduring symbols of progress and luxury.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-3xl font-display font-bold mb-1">45+</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Years of Excellence</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold mb-1">1.2K</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Employees Worldwide</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dea58fe21?q=80&w=2062&auto=format&fit=crop" 
                alt="Architectural detail" 
                className="rounded-2xl w-full h-[600px] object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 bg-brand-accent p-10 rounded-2xl hidden xl:block">
                <History size={40} className="text-brand-primary mb-4" />
                <p className="text-brand-primary font-display font-bold text-xl uppercase tracking-tighter italic">Founding Principles <br /> Since Day One</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="bg-white/5 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">Our Evolution</h2>
            <div className="h-px w-20 bg-brand-accent mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {milestones.map((m, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-display font-bold opacity-10 mb-4">{m.year}</div>
                <div className="absolute top-6 left-0 text-brand-accent font-display font-bold text-2xl">{m.year}</div>
                <p className="text-gray-400 text-sm leading-relaxed mt-10">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-display font-bold mb-6">Built on Values</h2>
            <p className="text-gray-400 leading-relaxed">Our culture is defined by three non-negotiables that drive every decision at Megabuild.</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Radical Precision', desc: 'We measure success in millimeters and seconds. Tolerances are never negotiated.' },
              { title: 'Ethical Building', desc: 'Sustainability is not a feature; it is the foundation of our material selection.' },
              { title: 'Human Safety', desc: 'Our zero-harm policy ensures every team member returns home every single day.' },
            ].map((v, i) => (
              <div key={i} className="p-8 border border-white/10 rounded-xl hover:border-brand-accent transition-colors">
                <h4 className="text-lg font-display font-bold mb-4 text-brand-accent">{v.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Trust */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 mb-12 italic">Recognized Internationally By</h3>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale hover:grayscale-0 transition-all">
             <div className="font-display font-bold text-2xl uppercase tracking-tighter">LEED Platinum</div>
             <div className="font-display font-bold text-2xl uppercase tracking-tighter">OSHA Certified</div>
             <div className="font-display font-bold text-2xl uppercase tracking-tighter">AIA Member</div>
             <div className="font-display font-bold text-2xl uppercase tracking-tighter">GBC Certified</div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
