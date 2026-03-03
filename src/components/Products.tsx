import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Scissors, Sparkles, Hand } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';
import { useTilt } from './animations/useTilt';
import { useParallax } from './animations/useParallax';

const services = [
  {
    icon: Scissors,
    category: 'Cabelo',
    description: 'Cortes, coloração, mechas, hidratação, progressivas, penteados e mais. Nossos profissionais são especialistas em transformar e realçar a beleza dos seus fios.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    highlights: ['Cortes Femininos & Masculinos', 'Coloração & Mechas', 'Hidratação & Tratamentos', 'Penteados & Escovas'],
  },
  {
    icon: Sparkles,
    category: 'Maquiagem',
    description: 'Maquiagem profissional para todas as ocasiões — do dia a dia aos eventos mais especiais. Realce sua beleza natural com técnicas modernas.',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800&auto=format&fit=crop',
    highlights: ['Maquiagem Social', 'Maquiagem para Noivas', 'Maquiagem para Eventos', 'Make Artística'],
  },
  {
    icon: Hand,
    category: 'Manicure',
    description: 'Unhas impecáveis com atenção aos detalhes. Nossas manicures cuidam das suas mãos e pés com carinho e profissionalismo.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
    highlights: ['Manicure & Pedicure', 'Unhas em Gel', 'Nail Art', 'Esmaltação em Gel'],
  },
];

const clipDirections = [
  'inset(0 100% 0 0)',   // from left
  'inset(100% 0 0 0)',   // from bottom
  'inset(0 0 0 100%)',   // from right
];

function ServiceCard({ service, index }: { key?: string; service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const tilt = useTilt(4);
  const { ref: parallaxRef, y: parallaxY } = useParallax(0.1);

  return (
    <motion.div
      ref={ref}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      initial={{ opacity: 0, y: 40, scale: 0.95, rotate: -1.5 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      {/* Image */}
      <motion.div
        ref={parallaxRef}
        initial={{ clipPath: clipDirections[index % 3] }}
        animate={isInView ? { clipPath: 'inset(0 0 0 0)' } : {}}
        transition={{ duration: 1, delay: 0.3 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-80 overflow-hidden mb-6 rounded-2xl"
      >
        <motion.img
          style={{ y: parallaxY }}
          src={service.image}
          alt={service.category}
          className="w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
        <div className="absolute top-6 left-6 bg-white/90 p-3 rounded-xl">
          <service.icon size={24} strokeWidth={1.5} className="text-[#b8956a]" />
        </div>
      </motion.div>

      {/* Content */}
      <h3 className="font-serif text-3xl mb-3">{service.category}</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-4">{service.description}</p>

      {/* Highlights */}
      <ul className="space-y-2">
        {service.highlights.map((item) => (
          <li key={item} className="text-xs text-gray-500 flex items-center gap-2">
            <span className="w-1 h-1 bg-[#b8956a] rounded-full" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Products() {
  return (
    <section id="servicos" className="min-h-screen py-32 px-8 md:px-12 bg-[#f8f8f6]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <AnimatedHeading subtitle="O que fazemos" center>
            Nossos <span className="italic">Serviços</span>
          </AnimatedHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.category} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
