import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { MapPin, Clock, Phone, Instagram, MessageCircle } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

const WHATSAPP_LINK = 'https://wa.me/5531984459750?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

const locations = [
  {
    name: 'Unidade Santo Agostinho',
    address: 'Rua Ouro Preto, 1588 â€“ Santo Agostinho',
    cep: 'CEP 30170-048',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.7!2d-43.9419!3d-19.9367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDU2JzEyLjEiUyA0M8KwNTYnMzAuOCJX!5e0!3m2!1spt-BR!2sbr!4v1',
  },
  {
    name: 'Unidade Savassi',
    address: 'Rua Lavras, 226 â€“ SÃ£o Pedro',
    cep: 'CEP 30330-010',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.7!2d-43.9369!3d-19.9367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDU2JzEyLjEiUyA0M8KwNTYnMTMuMyJX!5e0!3m2!1spt-BR!2sbr!4v1',
  },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contato" className="py-20 md:py-32 px-6 md:px-12 bg-[#f8f8f6]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="mb-20">
          <AnimatedHeading subtitle="Venha nos visitar" center>
            Contato & <span className="italic">LocalizaÃ§Ã£o</span>
          </AnimatedHeading>
        </div>

        {/* Hours & General Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12 md:mb-20"
        >
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <Clock size={18} className="text-[#b8956a]" />
            <span>TerÃ§a a Sexta â€” 9h Ã s 19h</span>
          </div>
          <a
            href="https://instagram.com/elegancesalonbh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#b8956a] transition-colors"
          >
            <Instagram size={18} className="text-[#b8956a]" />
            <span>@elegancesalonbh</span>
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#b8956a] transition-colors"
          >
            <Phone size={18} className="text-[#b8956a]" />
            <span>WhatsApp</span>
          </a>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((loc, index) => (
            <motion.div
              key={loc.name}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="border border-black/10 rounded-2xl overflow-hidden"
            >
              {/* Map */}
              <div className="h-64 bg-[#e8e8e3] relative overflow-hidden">
                <iframe
                  src={loc.mapEmbed}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={loc.name}
                />
              </div>

              {/* Info */}
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl mb-3">{loc.name}</h3>
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-1">
                  <MapPin size={14} className="text-[#b8956a] mt-0.5 shrink-0" />
                  <span>{loc.address}</span>
                </div>
                <p className="text-xs text-gray-400 ml-5 mb-4">{loc.cep}</p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-[#b8956a] hover:text-[#a07d56] transition-colors"
                >
                  <MessageCircle size={14} />
                  Agendar nesta unidade
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
