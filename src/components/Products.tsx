import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Scissors, Sparkles, Hand } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

const services = [
  {
    icon: Scissors,
    category: 'Cabelo',
    description: 'Cortes, coloração, mechas, hidratação, progressivas, penteados e mais. Nossos profissionais são especialistas em transformar e realçar a beleza dos seus fios.',
    media: '/assets/cabelo.mp4',
    type: 'video' as const,
    highlights: ['Cortes Femininos & Masculinos', 'Coloração & Mechas', 'Hidratação & Tratamentos', 'Penteados & Escovas'],
  },
  {
    icon: Sparkles,
    category: 'Maquiagem',
    description: 'Maquiagem profissional para todas as ocasiões — do dia a dia aos eventos mais especiais. Realce sua beleza natural com técnicas modernas.',
    media: '/assets/galeria-modelo.png',
    type: 'image' as const,
    highlights: ['Maquiagem Social', 'Maquiagem para Noivas', 'Maquiagem para Eventos', 'Make Artística'],
  },
  {
    icon: Hand,
    category: 'Manicure',
    description: 'Unhas impecáveis com atenção aos detalhes. Nossas manicures cuidam das suas mãos e pés com carinho e profissionalismo.',
    media: '/assets/unha.png',
    type: 'image' as const,
    highlights: ['Manicure & Pedicure', 'Unhas em Gel', 'Nail Art', 'Esmaltação em Gel'],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col md:flex-row w-full overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow duration-500 group"
    >
      {/* Media — left side */}
      <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden shrink-0">
        {service.type === 'video' ? (
          <video
            src={service.media}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <motion.img
            initial={{ scale: 1.08 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            src={service.media}
            alt={service.category}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-300" />
        <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm p-3 rounded-xl">
          <service.icon size={22} strokeWidth={1.5} className="text-[#b8956a]" />
        </div>
      </div>

      {/* Content — right side */}
      <div className="flex flex-col justify-center px-6 md:px-12 py-8 md:py-10 w-full">
        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
          className="text-xs tracking-[0.2em] uppercase text-[#b8956a] mb-3"
        >
          Serviço
        </motion.p>

        <motion.h3
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          className="font-serif text-4xl md:text-5xl mb-4 text-[#1a1a1a]"
        >
          {service.category}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
          className="text-sm text-gray-500 leading-relaxed mb-6 max-w-md"
        >
          {service.description}
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {service.highlights.map((item) => (
            <li key={item} className="text-xs text-gray-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#b8956a] rounded-full shrink-0" />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}

export function Products() {
  return (
    <section id="servicos" className="min-h-screen py-20 md:py-32 px-4 md:px-12 bg-[#f8f8f6]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-20">
          <AnimatedHeading subtitle="O que fazemos" center>
            Nossos <span className="italic">Serviços</span>
          </AnimatedHeading>
        </div>

        <div className="flex flex-col gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.category} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
