import { Phone, MessageCircle } from 'lucide-react';
import { useLocation } from '../LocationContext';
import { motion } from 'motion/react';

export function FloatingContact() {
  const { activeLocation } = useLocation();

  if (!activeLocation) return null;

  const phoneNumberStr = activeLocation.phone1;
  const rawPhone = phoneNumberStr.replace(/\D/g, '');

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      <motion.a 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.5 }}
        href={`tel:${rawPhone}`}
        className="bg-gray-900 text-white p-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-transform flex items-center justify-center border border-gray-800"
        aria-label="Call Us"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
      <motion.a 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.6 }}
        href={`https://wa.me/${rawPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.3)] hover:-translate-y-1 transition-transform flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </motion.a>
    </div>
  );
}
