import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const WHATSAPP_LINK = 'https://wa.me/5531999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

// Imagens horizontais (landscape) usadas no slideshow de fundo
const HERO_IMAGES = [
  '/imagens/IMG_8110.JPG.jpeg',
  '/imagens/IMG_9812.JPG.jpeg',
  '/imagens/IMG_9814.JPG.jpeg',
  '/imagens/IMG_9815.JPG.jpeg',
];

const SLIDE_DURATION = 5000; // troca a cada 5 segundos

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_IMAGES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">
      {/* Background slideshow com crossfade suave + Ken Burns */}
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.5, ease: 'easeInOut' },
            scale: { duration: 7, ease: 'easeOut' },
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${HERO_IMAGES[current]}")` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/75" />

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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="mb-6"
        >
          <img
            src="/logo.png"
            alt="Elegance Salon"
            className="w-72 md:w-96 lg:w-[28rem] h-auto brightness-0 invert mx-auto"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.3 }}
          className="text-white/80 text-sm md:text-base max-w-md mb-10"
        >
          Onde vidas são transformadas.<br />Beleza, confiança e amor em cada detalhe.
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
