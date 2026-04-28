import { Link } from 'react-router-dom';
import { Building2, Instagram, Facebook, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-accent flex items-center justify-center rounded-lg">
              <Building2 className="text-brand-primary h-6 w-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter uppercase">Megabuild</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Designing and building the future of premium living. Excellence in every detail, precision in every structure.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-brand-accent hover:text-brand-primary transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-brand-accent hover:text-brand-primary transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-brand-accent hover:text-brand-primary transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-brand-accent hover:text-brand-primary transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Our Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-brand-accent transition-colors">Projects Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Request a Quote</Link></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">Download Brochure</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-widest text-sm mb-6">Our Expertise</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Residential Design</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Commercial Construction</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Luxury Modern Villas</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Renovation & Restomod</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-widest text-sm mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-accent shrink-0" />
              <span>123 Architecture Plaza, <br />Design District, NY 10001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-accent shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-accent shrink-0" />
              <span>info@structura.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest font-medium">
        <p>© 2024 Megabuild Premium Construction. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
