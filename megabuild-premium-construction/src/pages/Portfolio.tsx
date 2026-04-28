import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Eye, MapPin, Calendar } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Industrial'];

const projects = [
  { id: 1, title: 'The Obsidian Tower', category: 'Commercial', location: 'Dubai, UAE', year: '2023', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, title: 'Azure Coastal Estate', category: 'Residential', location: 'Malibu, CA', year: '2022', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
  { id: 3, title: 'Nexus Tech Center', category: 'Commercial', location: 'Seattle, WA', year: '2024', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' },
  { id: 4, title: 'The Gilded Loft', category: 'Renovation', location: 'London, UK', year: '2021', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, title: 'Zenith Logistics Hub', category: 'Industrial', location: 'Rotterdam, NL', year: '2023', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, title: 'The White Cube Villa', category: 'Residential', location: 'Santorini, GR', year: '2024', img: 'https://images.unsplash.com/photo-1493397212122-2b85edf59fd6?q=80&w=2070&auto=format&fit=crop' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-32"
    >
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6 inline-block">Portfolio</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight uppercase">Masterworks</h1>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-full border ${
                    activeCategory === cat ? 'bg-brand-accent border-brand-accent text-brand-primary' : 'border-white/20 text-gray-400 hover:border-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[450px] overflow-hidden rounded-2xl cursor-pointer"
                >
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                    <span className="text-brand-accent text-[10px] font-bold uppercase tracking-widest mb-2">{p.category}</span>
                    <h3 className="text-2xl font-display font-bold mb-4">{p.title}</h3>
                    <div className="flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 transition-transform">
                      <div className="flex items-center gap-2 text-xs text-gray-300 font-medium tracking-widest uppercase">
                        <MapPin size={14} className="text-brand-accent" />
                        {p.location}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-300 font-medium tracking-widest uppercase">
                        <Calendar size={14} className="text-brand-accent" />
                        {p.year}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 p-4 bg-brand-accent text-brand-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity scale-0 group-hover:scale-100 transition-transform shadow-2xl">
                    <Eye size={20} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
