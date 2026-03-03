import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { AnimatedHeading } from './animations/AnimatedHeading';
import { ScrollParagraph } from './animations/ScrollParagraph';
import { useParallax } from './animations/useParallax';

export function Statement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { ref: parallaxRef, y: parallaxY } = useParallax(0.12);

  return (
    <section id="sobre" className="min-h-screen py-32 px-8 md:px-16 bg-[#f8f8f6]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <AnimatedHeading subtitle="Sobre nós" className="mb-16 leading-tight">
          Nossa <span className="italic">História</span>
        </AnimatedHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left - Story text */}
          <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
            <ScrollParagraph>
              O Elegance Salon nasceu de um sonho alimentado pela fé, desenvolvimento pessoal e pela vontade de criar algo maior. A jornada do fundador <strong className="text-[#1a1a1a]">Nicolas Rodrigues</strong> foi marcada por aprendizado constante, maturidade e a certeza de que Deus abriu portas além do que ele poderia imaginar.
            </ScrollParagraph>
            <ScrollParagraph>
              Tudo começou com muita dedicação e superação. Noites sem dormir, ansiedade controlada com chocolates e o cansaço mental foram parte do processo. Mas a alegria de ver clientes saindo do salão com a autoestima renovada e profissionais crescendo de forma extraordinária fez cada desafio valer a pena.
            </ScrollParagraph>
            <ScrollParagraph>
              O Elegance não é apenas um salão de beleza — é um espaço <strong className="text-[#1a1a1a]">onde vidas são transformadas</strong>. Temos a honra de fazer parte de momentos especiais: formaturas, casamentos, início de namoro, gravidez e tantos outros marcos importantes.
            </ScrollParagraph>
          </div>

          {/* Right - Continuation + Image */}
          <div className="space-y-6">
            <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
              <ScrollParagraph>
                Ao longo de dois anos, construímos uma das melhores equipes de Minas Gerais. Profissionais dedicados que vestem a camisa da empresa desde o primeiro dia. Alguns colaboradores cresceram conosco de forma que muitos não alcançam em cinco anos.
              </ScrollParagraph>
              <ScrollParagraph>
                Depois de superar desafios com resiliência e fé, o Elegance cresceu e se fortalece. E agora, conta com mais uma unidade no charmoso bairro da <strong className="text-[#1a1a1a]">Savassi</strong>. O que começou como um sonho agora se multiplica para atender ainda mais pessoas e espalhar beleza, confiança e amor.
              </ScrollParagraph>
            </div>

            <motion.div
              ref={parallaxRef}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-72 overflow-hidden mt-8 rounded-2xl"
            >
              <motion.img
                style={{ y: parallaxY }}
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop"
                alt="Interior do Elegance Salon"
                className="w-full h-[120%] object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-serif text-2xl italic">
                  Criamos um ambiente onde todos podem crescer
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
