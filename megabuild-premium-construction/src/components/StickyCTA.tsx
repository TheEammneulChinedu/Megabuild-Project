import { motion } from 'motion/react';
import { Phone, MessageSquare } from 'lucide-react';

export default function StickyCTA() {
  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4 pointer-events-none">
      <motion.a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-green-600 transition-colors"
        id="cta-whatsapp"
      >
        <MessageSquare size={24} />
      </motion.a>
      
      <motion.a
        href="tel:+1234567890"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-14 h-14 bg-brand-accent rounded-full flex items-center justify-center text-brand-primary shadow-xl hover:brightness-110 transition-all"
        id="cta-call"
      >
        <Phone size={24} />
      </motion.a>
    </div>
  );
}
