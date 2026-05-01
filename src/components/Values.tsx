import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

const testimonials = [
  {
    name: 'Mariana S.',
    text: 'O Elegance mudou completamente minha relação com meu cabelo. A equipe é incrível, atenciosa e super profissional. Saio de lá sempre me sentindo a melhor versão de mim!',
    rating: 5,
  },
  {
    name: 'Fernanda L.',
    text: 'Fiz minha maquiagem de casamento no Elegance e foi perfeita! A maquiadora entendeu exatamente o que eu queria. Recomendo de olhos fechados.',
    rating: 5,
  },
  {
    name: 'Camila R.',
    text: 'Ambiente lindo, acolhedor e com profissionais que realmente se importam. Desde que conheci o Elegance, não troco por nada. A experiência é completa!',
    rating: 5,
  },
  {
    name: 'Juliana M.',
    text: 'Faço minhas unhas e cabelo no Elegance há mais de um ano. A qualidade é sempre impecável e o atendimento faz a gente se sentir especial.',
    rating: 5,
  },
];

export function Values() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goTo = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  }, [current]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0, scale: 0.97 }),
  };

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-[#1a1a1a] text-white relative overflow-hidden">
      {/* Decorative floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 w-64 h-64 bg-[#b8956a]/5 rounded-full -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{ y: [0, 20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#b8956a]/5 rounded-full translate-x-1/3 translate-y-1/3"
      />
      <motion.div
        animate={{ y: [0, -15, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(184,149,106,0.08) 0%, transparent 70%)' }}
      />

      <div ref={sectionRef} className="max-w-6xl mx-auto relative z-10">
        <div className="mb-20">
          <AnimatedHeading
            subtitle="Depoimentos"
            subtitleClassName="text-[#d4b896]"
            center
          >
            O que dizem <span className="italic">nossos clientes</span>
          </AnimatedHeading>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Navigation arrows — hidden on mobile, shown on md+ */}
          <button
            onClick={prev}
            className="hidden md:block absolute md:-left-14 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors z-10 p-2"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={next}
            className="hidden md:block absolute md:-right-14 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors z-10 p-2"
          >
            <ChevronRight size={28} />
          </button>

          {/* Card */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="border border-white/10 p-8 md:p-12 text-center rounded-2xl"
              >
                <Quote size={32} className="text-[#b8956a]/40 mx-auto mb-6" />
                <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
                  "{testimonials[current].text}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  <span className="font-serif text-xl text-[#d4b896]">
                    {testimonials[current].name}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        <Star size={14} fill="#b8956a" className="text-[#b8956a]" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Depoimento ${i + 1}`}
              className={`h-3 md:h-2 rounded-full transition-all duration-300 ${
                i === current ? 'bg-[#b8956a] w-8 md:w-6' : 'bg-white/30 hover:bg-white/50 w-3 md:w-2'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
