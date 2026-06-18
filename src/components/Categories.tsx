import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

interface Professional {
  name: string;
  role: string;
  photo: string;
}

interface Unit {
  name: string;
  location: string;
  professionals: Professional[];
}

const SA = '/assets/equipe/santo-agostinho/';
const SAV = '/assets/equipe/savassi/';

const units: Unit[] = [
  {
    name: 'Santo Agostinho',
    location: 'Rua Ouro Preto, 1588',
    professionals: [
      { name: 'Carol Drumond',   role: 'Cabeleireira',  photo: `${SA}Carol Drumond.png`   },
      { name: 'Charles Prates',  role: 'Cabeleireiro',  photo: `${SA}Charles Prates.png`  },
      { name: 'Julia Figueroa',  role: 'Cabeleireira',  photo: `${SA}Julia Figueroa.png`  },
      { name: 'JoÃ£o Oliver',     role: 'Cabeleireiro',  photo: `${SA}JoÃ£o Oliver.png`      },
      { name: 'Pedro Leal',      role: 'Cabeleireiro',  photo: `${SA}Pedro Leal.png`      },
      { name: 'Mariana Amorim', role: 'Cabeleireira',  photo: `${SA}Mariana Amorim.png`  },
      { name: 'Marco Souza',     role: 'Cabeleireiro',  photo: `${SA}Marco Souza.png`     },
      { name: 'Lucas Samuel',    role: 'Cabeleireiro',  photo: `${SA}Lucas Samuel.png`    },
      { name: 'Marcus Silva',    role: 'Cabeleireiro',  photo: `${SA}Marcus Silva.png`    },
      { name: 'Sabrina Costa',   role: 'Cabeleireira',  photo: `${SA}Sabrina Costa.png`   },
      { name: 'Bianca Rocha',    role: 'Cabeleireira',  photo: `${SA}Bianca Rocha.png`    },
      { name: 'Carol Vilela',    role: 'Manicure',      photo: `${SA}Carol Vilela.png`    },
      { name: 'Amanda Marques',  role: 'Maquiadora',    photo: `${SA}Amanda Marques.png`  },
    ],
  },
  {
    name: 'Savassi',
    location: 'Rua Lavras, 226',
    professionals: [
      { name: 'Arnaldo Madeira',  role: 'Cabeleireiro / Barbeiro', photo: `${SAV}Arnaldo Madeira.jpg`  },
      { name: 'Saymon Junior',    role: 'Cabeleireiro',            photo: `${SAV}Saymon Junior.jpg`    },
      { name: 'Ester Morais',     role: 'Cabeleireira',            photo: `${SAV}Ester Morais.jpg`     },
      { name: 'JoÃ£o Vitolli',     role: 'Cabeleireiro',            photo: `${SAV}JoÃ£o Vitolli.jpg`     },
      { name: 'Luiza Peixoto',    role: 'Cabeleireira',            photo: `${SAV}Luiza Peixoto.jpg`    },
      { name: 'Nicolas Rodrigues',role: 'Cabeleireiro',            photo: `${SA}Nicolas Rodrigues.png` },
      { name: 'Maicon Medina',    role: 'Cabeleireiro',            photo: `${SAV}Maicon Medina.jpg`    },
      { name: 'Matheus Victor',   role: 'Cabeleireiro',            photo: `${SAV}Matheus Victor.jpg`   },
      { name: 'Lilian',           role: 'Manicure',                photo: `${SAV}Lilian.jpg`           },
      { name: 'Bella',            role: 'Maquiadora',              photo: `${SAV}Bella.jpg`            },
    ],
  },
];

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
    <section id="equipe" className="min-h-screen py-20 md:py-32 px-6 md:px-12 bg-[#f8f8f6]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="mb-10 md:mb-16">
          <AnimatedHeading subtitle="Profissionais" className="mb-4" center>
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
          className="flex justify-center gap-3 mb-10 md:mb-16"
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
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-[#b8956a] transition-all duration-300"
                >
                  <img
                    src={pro.photo}
                    alt={pro.name}
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
                <h4 className="font-serif text-base mb-1 leading-tight">{pro.name}</h4>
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
            href="https://wa.me/5531984459750?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."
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
