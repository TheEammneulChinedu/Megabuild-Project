import { motion } from 'motion/react';
import { ArrowRight, Star, Award, Shield, Timer, Users, Hammer, Ruler, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import CostEstimator from '../components/CostEstimator';
import TimelineCalculator from '../components/TimelineCalculator';

export default function Home() {
  const stats = [
    { label: 'Built Projects', value: '250+' },
    { label: 'Combined Experience', value: '45 Yrs' },
    { label: 'Awards Winning', value: '18' },
    { label: 'Regions Covered', value: '12' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Architectural" 
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 border border-brand-accent text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-6 rounded-full">
              Excellence Since 1979
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] mb-8 text-gradient">
              BUILDING <br /> THE EXTRAORDINARY
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-xl mb-10 leading-relaxed font-light">
              Megabuild translates bold architectural visions into enduring realities. We build high-premium living spaces that redefine luxury.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/portfolio" className="px-10 py-5 bg-brand-accent text-brand-primary font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all flex items-center gap-3">
                View Portfolio <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="px-10 py-5 border border-white/20 hover:border-white text-white font-bold uppercase tracking-widest text-sm transition-all text-center">
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="absolute bottom-0 left-0 w-full border-t border-white/10 premium-blur py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center md:text-left"
              >
                <div className="text-2xl md:text-4xl font-display font-bold gold-gradient mb-1">{stat.value}</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 inline-block italic">Our Craft</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                Precision Engineering <br /> & Artistic Vision
              </h2>
              <p className="text-gray-400 leading-relaxed mb-10 text-lg">
                Megabuild is more than a construction firm; we are a design-led builder focused on complex architectural projects. From cantilevered coastal villas to brutalist urban headquarters, we bring rigor to every weld and artistry to every joint.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="bg-white/5 p-3 rounded-lg h-fit">
                    <Shield className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase mb-2">Unfailing Security</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Certified safety standards across all construction sites globally.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white/5 p-3 rounded-lg h-fit">
                    <Timer className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase mb-2">On-Time Delivery</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Our proprietary timeline technology ensures zero project drift.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-accent/20 blur-3xl rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1541913080211-137bc394621c?q=80&w=2075&auto=format&fit=crop" 
                alt="Construction close-up" 
                className="relative z-10 rounded-2xl w-full h-[500px] object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-accent p-8 rounded-xl z-20 hidden md:block">
                <Award size={48} className="text-brand-primary mb-4" />
                <p className="text-brand-primary font-display font-bold text-lg leading-tight italic">
                  Architect's Choice <br /> Award 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects with Before/After Slider */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 inline-block italic">Portfólio</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">Iconic Renovations</h2>
            </div>
            <Link to="/portfolio" className="text-brand-accent text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
              View All Projects <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <BeforeAfterSlider 
                beforeImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" 
                afterImage="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
              />
            </div>
            <div className="lg:col-span-2 space-y-8">
              <div className="premium-blur p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-display font-bold mb-4">The Glass Pavillion</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  A legacy 1960s structure transformed into a carbon-neutral masterpiece. We preserved the historic skeletal structure while introducing state-of-the-art smart glass and geothermal heating.
                </p>
                <div className="flex gap-4 flex-wrap">
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest">Renovation</span>
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest">Luxury Residential</span>
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest">A+ Efficiency</span>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1621815561724-0397753738e8?q=80&w=2071&auto=format&fit=crop" 
                alt="Interior detail" 
                className="w-full h-48 object-cover rounded-2xl grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Tools Section */}
      <section className="py-32 px-6 bg-brand-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 inline-block italic">Planning</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Transparency by Design</h2>
            <p className="text-gray-400 leading-relaxed">
              We believe in data-driven planning. Use our proprietary calculators to get an early estimate on your vision's scope and scale.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <CostEstimator />
            <TimelineCalculator />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop" 
            alt="Abstract Construction" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-primary/95" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 text-gradient italic">
            READY TO LAY THE <br /> FIRST STONE?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our directors are ready to discuss your project needs. Experience a new level of construction professionalism.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="px-12 py-6 bg-brand-accent text-brand-primary font-bold uppercase tracking-[0.2em] text-sm hover:scale-105 transition-all">
              Request Executive Quote
            </Link>
            <Link to="/services" className="px-12 py-6 border border-white/20 hover:border-white text-white font-bold uppercase tracking-[0.2em] text-sm transition-all">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
