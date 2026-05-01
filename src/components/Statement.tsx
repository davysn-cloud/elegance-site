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
    <section id="sobre" className="min-h-screen py-20 md:py-32 px-6 md:px-16 bg-[#f8f8f6]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <AnimatedHeading subtitle="Sobre nós" className="mb-10 md:mb-16 leading-tight">
          Nossa <span className="italic">História</span>
        </AnimatedHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - All text */}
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
            <ScrollParagraph>
              Ao longo de dois anos, construímos uma das melhores equipes de Minas Gerais. Profissionais dedicados que vestem a camisa da empresa desde o primeiro dia. Alguns colaboradores cresceram conosco de forma que muitos não alcançam em cinco anos.
            </ScrollParagraph>
            <ScrollParagraph>
              Depois de superar desafios com resiliência e fé, o Elegance cresceu e se fortalece. E agora, conta com mais uma unidade no charmoso bairro da <strong className="text-[#1a1a1a]">Savassi</strong>. O que começou como um sonho agora se multiplica para atender ainda mais pessoas e espalhar beleza, confiança e amor.
            </ScrollParagraph>
          </div>

          {/* Right - Image 3:4 */}
          <motion.div
            ref={parallaxRef}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full overflow-hidden rounded-2xl max-h-80 lg:max-h-none"
            style={{ aspectRatio: '3 / 4' }}
          >
            <motion.img
              style={{ y: parallaxY }}
              src="/assets/criamos-um-ambiente.png"
              alt="Interior do Elegance Salon"
              className="w-full h-[110%] object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-serif text-2xl italic">
                Criamos um ambiente onde todos podem crescer
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
