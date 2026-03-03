import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/5531999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.15 }}
        transition={{ duration: 25, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="text-[#d4b896] text-xs tracking-[0.3em] uppercase mb-6"
        >
          Santo Agostinho & Savassi — Belo Horizonte
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="text-white font-serif text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-6"
        >
          Elegance<br />
          <span className="italic text-5xl md:text-7xl lg:text-8xl">Salon</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.3 }}
          className="text-white/80 text-sm md:text-base max-w-md mb-10"
        >
          Onde vidas são transformadas. Beleza, confiança e amor em cada detalhe.
        </motion.p>

        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 bg-[#b8956a] hover:bg-[#a07d56] text-white px-8 py-4 text-sm tracking-[0.15em] uppercase transition-colors rounded-full"
        >
          <MessageCircle size={18} />
          Agendar Horário
        </motion.a>
      </div>

      {/* Scroll indicator with bounce */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-px h-12 bg-white/40 mx-auto mb-2" />
        </motion.div>
        <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase">Scroll</p>
      </motion.div>
    </section>
  );
}
