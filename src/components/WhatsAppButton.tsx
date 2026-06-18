import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/5531984459750?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

export function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 3.0 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white pl-5 pr-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      title="Agendar pelo WhatsApp"
    >
      {/* Pulse ring */}
      <motion.span
        animate={{ scale: [1, 1.5, 1.5], opacity: [0.4, 0, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', repeatDelay: 1 }}
        className="absolute inset-0 rounded-full bg-[#25D366]"
      />
      <MessageCircle size={20} className="shrink-0 relative z-10" />
      <span className="text-sm font-medium hidden sm:inline relative z-10">Agendar HorÃ¡rio</span>
    </motion.a>
  );
}
