import { motion } from 'motion/react';
import { Shield, Hammer, Building2, Paintbrush, Ruler, Zap, HardHat, LandPlot } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Luxury Residential',
    icon: Building2,
    desc: 'Bespoke modern villas and smart estates designed for the ultimate living experience.',
    features: ['Smart Home Integration', 'Sustainable Materials', 'Infinity Pools', 'Custom Cabinetry'],
  },
  {
    title: 'Commercial Infrastructure',
    icon: LandPlot,
    desc: 'High-performance office towers, retail hubs, and industrial centers with long-term durability.',
    features: ['LEED Certification', 'Steel Frame Support', 'Advanced HV-AC', 'Seismic Reinforcement'],
  },
  {
    title: 'Renovation & Restoration',
    icon: Paintbrush,
    desc: 'Restoring historic structures and modernizing outdated properties with surgical precision.',
    features: ['Historical Preservation', 'System Overhauls', 'Façade Upgrades', 'Interior Redesign'],
  },
  {
    title: 'Design-Build Advisory',
    icon: Ruler,
    desc: 'Full-cycle strategic planning from initial sketches to final architectural handover.',
    features: ['3D Visualization', 'Cost Engineering', 'Permit Management', 'Material Sourcing'],
  },
];

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32"
    >
      <section className="px-6 py-20 pb-32 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6 inline-block">Our Expertise</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
              Full Spectrum <br /> Engineering
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-12">
              We offer integrated construction services tailored for high-complexity projects. At Megabuild, we blend technical expertise with artistic vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-brand-primary border border-white/10 rounded-2xl group hover:border-brand-accent transition-all"
              >
                <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors">
                  <s.icon className="text-brand-accent group-hover:text-brand-primary transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">{s.desc}</p>
                <ul className="grid grid-cols-2 gap-4">
                  {s.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-widest">
                      <Zap size={12} className="text-brand-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialised Section */}
      <section className="py-32 px-6 bg-brand-primary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="order-2 lg:order-1">
               <img 
                 src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
                 alt="Technical detail" 
                 className="rounded-2xl w-full h-[500px] object-cover grayscale"
                 referrerPolicy="no-referrer"
               />
             </div>
             <div className="order-1 lg:order-2">
               <h2 className="text-4xl font-display font-bold mb-8">Specialised Technical Units</h2>
               <p className="text-gray-400 leading-relaxed mb-8">
                 Beyond standard construction, Megabuild maintains in-house specialist teams for hyper-niche requirements. From deep-sea pylon installation to high-vacuum laboratory conditions.
               </p>
               <div className="space-y-6">
                 {[
                   { t: 'Cleanroom Technology', d: 'Building environments for semiconductor and biotech industries.' },
                   { t: 'Nuclear Hardening', d: 'Protective structures for critical energy infrastructure.' },
                   { t: 'Sub-Zero Construction', d: 'Specialised logistics for extreme arctic environments.' },
                 ].map((unit, i) => (
                   <div key={i} className="flex gap-4 p-6 border border-white/5 rounded-xl hover:bg-white/[0.02] transition-colors">
                     <div className="w-10 h-10 bg-brand-accent/10 rounded flex items-center justify-center shrink-0">
                       <HardHat className="text-brand-accent" size={20} />
                     </div>
                     <div>
                       <h5 className="font-bold uppercase text-sm mb-1">{unit.t}</h5>
                       <p className="text-xs text-gray-500">{unit.d}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <div className="py-16 bg-brand-accent">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-primary font-display font-bold uppercase tracking-widest text-lg">
          <p>Need a specialized construction partner?</p>
          <Link to="/contact" className="px-10 py-4 border-2 border-brand-primary hover:bg-brand-primary hover:text-brand-accent transition-all text-sm">
            Consult Our Experts
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
