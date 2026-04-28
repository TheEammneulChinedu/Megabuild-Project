import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';

const phases = [
  { id: 'design', name: 'Design & Permitting', weeks: 4 },
  { id: 'foundation', name: 'Foundation & Grading', weeks: 3 },
  { id: 'framing', name: 'Structural Framing', weeks: 6 },
  { id: 'rough-in', name: 'Mechanical Rough-in', weeks: 4 },
  { id: 'finishing', name: 'Interior Finishing', weeks: 8 },
];

export default function TimelineCalculator() {
  const [scale, setScale] = useState(1); // Complexity scale

  const totalWeeks = phases.reduce((acc, p) => acc + (p.weeks * scale), 0);

  return (
    <div className="bg-brand-primary p-8 rounded-2xl border border-white/10 shadow-2xl">
      <div className="flex items-center gap-3 mb-8">
        <Clock className="text-brand-accent" size={28} />
        <h3 className="text-2xl font-display font-bold">Project Timeline Guide</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">Project Complexity</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 1, label: 'Simple' },
              { val: 1.5, label: 'Standard' },
              { val: 2, label: 'Bespoke' }
            ].map(item => (
              <button
                key={item.val}
                onClick={() => setScale(item.val)}
                className={`py-3 rounded-lg border text-xs font-bold transition-all ${
                  scale === item.val ? 'border-brand-accent bg-brand-accent/10 text-white' : 'border-white/10 text-gray-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4">
          {phases.map((phase, idx) => (
            <div key={phase.id} className="flex items-center gap-4">
              <div className="relative flex flex-col items-center">
                <CheckCircle2 size={18} className="text-brand-accent z-10 bg-brand-primary" />
                {idx !== phases.length - 1 && <div className="absolute top-4 w-px h-full bg-white/10" />}
              </div>
              <div className="flex-grow pb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-300">{phase.name}</span>
                  <span className="text-xs font-mono text-gray-500">{Math.ceil(phase.weeks * scale)} Weeks</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-white/5 rounded-xl text-center border border-white/10">
          <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Total Estimated Duration</p>
          <div className="text-3xl font-display font-bold text-white">
            ~{Math.ceil(totalWeeks)} Weeks
          </div>
          <p className="text-[10px] text-gray-500 mt-2">
            Subject to weather, permits, and supply chain.
          </p>
        </div>
      </div>
    </div>
  );
}
