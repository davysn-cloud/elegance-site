import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

interface Professional {
  name: string;
  role: string;
}

interface Unit {
  name: string;
  location: string;
  professionals: Professional[];
}

const units: Unit[] = [
  {
    name: 'Santo Agostinho',
    location: 'Rua Ouro Preto, 1588',
    professionals: [
      { name: 'Carol Drumond', role: 'Cabeleireira' },
      { name: 'Charles Prates', role: 'Cabeleireiro' },
      { name: 'Julia Figueroa', role: 'Cabeleireira' },
      { name: 'João Oliver', role: 'Cabeleireiro' },
      { name: 'Pedro Leal', role: 'Cabeleireiro' },
      { name: 'Lucca Ferreira', role: 'Cabeleireiro' },
      { name: 'Mari Amorim', role: 'Cabeleireira' },
      { name: 'Marco Souza', role: 'Cabeleireiro' },
      { name: 'Lucas Samuel', role: 'Cabeleireiro' },
      { name: 'Marcus Vinicius', role: 'Cabeleireiro' },
      { name: 'Sabrina Costa', role: 'Cabeleireira' },
      { name: 'Bianca', role: 'Cabeleireira' },
      { name: 'Carolina', role: 'Manicure' },
      { name: 'Vanda', role: 'Manicure' },
      { name: 'Amanda', role: 'Maquiadora' },
      { name: 'Hellen', role: 'Maquiadora' },
    ],
  },
  {
    name: 'Savassi',
    location: 'Rua Lavras, 226',
    professionals: [
      { name: 'Arnaldo', role: 'Cabeleireiro / Barbeiro' },
      { name: 'Saymon Junior', role: 'Cabeleireiro' },
      { name: 'Estes Morais', role: 'Cabeleireira' },
      { name: 'João Vítoli', role: 'Cabeleireiro' },
      { name: 'Luiza Peixoto', role: 'Cabeleireira' },
      { name: 'Nicolas Rodrigues', role: 'Cabeleireiro' },
      { name: 'Lilian Nail', role: 'Manicure' },
      { name: 'Silvânia', role: 'Manicure' },
      { name: 'Bella', role: 'Maquiadora' },
    ],
  },
];

function getInitials(name: string) {
  const parts = name.split(' ');
  if (parts.length === 1) return parts[0][0];
  return parts[0][0] + parts[parts.length - 1][0];
}

function getRoleColor(role: string) {
  if (role.toLowerCase().includes('manicure')) return 'bg-pink-100 text-pink-700';
  if (role.toLowerCase().includes('maqui')) return 'bg-purple-100 text-purple-700';
  return 'bg-[#f0ebe4] text-[#b8956a]';
}

export function Categories() {
  const [activeUnit, setActiveUnit] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="equipe" className="min-h-screen py-32 px-8 md:px-12 bg-[#f8f8f6]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="mb-16">
          <AnimatedHeading
            subtitle="Profissionais"
            className="mb-4"
            center
          >
            Nossa <span className="italic">Equipe</span>
          </AnimatedHeading>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-gray-500 max-w-md mx-auto text-center"
          >
            Uma das melhores equipes de Minas Gerais. Profissionais dedicados que vestem a camisa desde o primeiro dia.
          </motion.p>
        </div>

        {/* Unit Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 mb-16"
        >
          {units.map((unit, index) => (
            <button
              key={unit.name}
              onClick={() => setActiveUnit(index)}
              className="relative flex items-center gap-2 px-6 py-3 text-sm tracking-wider uppercase transition-colors duration-300 rounded-full"
            >
              {activeUnit === index && (
                <motion.div
                  layoutId="unit-tab-bg"
                  className="absolute inset-0 bg-[#1a1a1a] rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {activeUnit !== index && (
                <span className="absolute inset-0 border border-black/20 rounded-full" />
              )}
              <span className={`relative z-10 flex items-center gap-2 ${
                activeUnit === index ? 'text-white' : 'text-gray-600'
              }`}>
                <MapPin size={14} />
                {unit.name}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Professionals Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeUnit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          >
            {units[activeUnit].professionals.map((pro, index) => (
              <motion.div
                key={pro.name}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group text-center"
              >
                {/* Avatar placeholder */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-20 h-20 mx-auto mb-3 bg-[#f0ebe4] rounded-full flex items-center justify-center group-hover:bg-[#b8956a] transition-colors duration-300"
                >
                  <span className="font-serif text-xl text-[#b8956a] group-hover:text-white transition-colors duration-300">
                    {getInitials(pro.name)}
                  </span>
                </motion.div>
                <h4 className="font-serif text-lg mb-1">{pro.name}</h4>
                <span className={`inline-block text-[10px] tracking-wider uppercase px-2 py-1 rounded-full ${getRoleColor(pro.role)}`}>
                  {pro.role}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/5531999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-[#b8956a] text-[#b8956a] hover:bg-[#b8956a] hover:text-white px-8 py-3 text-xs tracking-[0.15em] uppercase transition-colors duration-300 rounded-full"
          >
            Agendar com nossa equipe
          </a>
        </motion.div>
      </div>
    </section>
  );
}
