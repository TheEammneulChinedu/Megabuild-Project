import { useState, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { motion } from 'motion/react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleMouseMove = (e: ReactMouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: ReactTouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-xl cursor-col-resize select-none"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
      
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden" 
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={beforeImage} alt="Before" className="absolute inset-0 w-full h-full object-cover max-w-none" style={{ width: '100vw' }} referrerPolicy="no-referrer" />
      </div>

      <div 
        className="absolute top-0 bottom-0 w-1 bg-brand-accent cursor-col-resize"
        style={{ left: `${sliderPosition}%`, marginLeft: '-2.5px' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-brand-accent rounded-full border-4 border-brand-primary flex items-center justify-center shadow-2xl">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-brand-primary">
            <path d="m18 8 4 4-4 4M6 8l-4 4 4 4" />
          </svg>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-4 bg-brand-primary/50 backdrop-blur-md px-3 py-1 rounded text-xs uppercase font-bold tracking-widest pointer-events-none">Before</div>
      <div className="absolute bottom-4 right-4 bg-brand-accent px-3 py-1 rounded text-xs uppercase font-bold tracking-widest text-brand-primary pointer-events-none">After</div>
    </div>
  );
}
