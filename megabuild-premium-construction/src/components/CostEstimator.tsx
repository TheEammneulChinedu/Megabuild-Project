import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, HardHat, Home, Building2, Paintbrush } from 'lucide-react';

const projectTypes = [
  { id: 'residential', name: 'Residential', icon: Home, basePrice: 150 },
  { id: 'commercial', name: 'Commercial', icon: Building2, basePrice: 200 },
  { id: 'renovation', name: 'Renovation', icon: Paintbrush, basePrice: 100 },
];

export default function CostEstimator() {
  const [type, setType] = useState('residential');
  const [area, setArea] = useState(1000);
  const [quality, setQuality] = useState(1.2); // Mid-range to high-end

  const basePrice = projectTypes.find(t => t.id === type)?.basePrice || 150;
  const estimate = Math.round(area * basePrice * quality);

  return (
    <div className="bg-brand-primary p-8 rounded-2xl border border-white/10 shadow-2xl">
      <div className="flex items-center gap-3 mb-8">
        <Calculator className="text-brand-accent" size={28} />
        <h3 className="text-2xl font-display font-bold">Project Cost Estimator</h3>
      </div>

      <div className="space-y-8">
        {/* Project Type */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">Project Category</label>
          <div className="grid grid-cols-3 gap-4">
            {projectTypes.map(p => (
              <button
                key={p.id}
                onClick={() => setType(p.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                  type === p.id ? 'border-brand-accent bg-brand-accent/10 border-2' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <p.icon size={24} className={type === p.id ? 'text-brand-accent' : 'text-gray-400'} />
                <span className="text-xs font-semibold">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Square Footage */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs uppercase tracking-widest font-bold">
            <label className="text-gray-400">Total Area (Sq Ft)</label>
            <span className="text-brand-accent">{area.toLocaleString()} SQ FT</span>
          </div>
          <input
            type="range"
            min="200"
            max="10000"
            step="50"
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-accent"
          />
        </div>

        {/* Finishes Quality */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">Finishes & Quality</label>
          <div className="flex gap-2 p-1 bg-white/5 rounded-lg">
            {[
              { id: 1.0, name: 'Standard' },
              { id: 1.25, name: 'Premium' },
              { id: 1.6, name: 'Ultra Luxury' }
            ].map(q => (
              <button
                key={q.id}
                onClick={() => setQuality(q.id)}
                className={`flex-grow py-2 text-xs font-bold rounded ${
                  quality === q.id ? 'bg-brand-accent text-brand-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                {q.name}
              </button>
            ))}
          </div>
        </div>

        {/* Result */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-2">Estimated Investment</p>
          <div className="text-4xl md:text-5xl font-display font-bold gold-gradient">
            ${estimate.toLocaleString()}
          </div>
          <p className="text-[10px] text-gray-500 mt-4 leading-relaxed italic">
            *This is an approximate estimation and may vary based on specific blueprints, environmental factors, and market rates.
          </p>
        </div>
      </div>
    </div>
  );
}
