import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Instagram, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { AnimatedHeading } from './animations/AnimatedHeading';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=600&auto=format&fit=crop',
    alt: 'Corte de cabelo',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop',
    alt: 'Interior do salão',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop',
    alt: 'Ambiente do salão',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=600&auto=format&fit=crop',
    alt: 'Maquiagem profissional',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&auto=format&fit=crop',
    alt: 'Penteado',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=600&auto=format&fit=crop',
    alt: 'Coloração',
    span: 'col-span-1 row-span-1',
  },
];

function getEntryAnimation(index: number, colCount: number) {
  const col = index % colCount;
  if (col === 0) return { x: -40, opacity: 0, scale: 1 };
  if (col === colCount - 1) return { x: 40, opacity: 0, scale: 1 };
  return { x: 0, opacity: 0, scale: 0.9 };
}

function GalleryItem({
  img,
  index,
  onClick,
}: {
  key?: number;
  img: typeof galleryImages[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const initial = getEntryAnimation(index, 3);

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { x: 0, opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, rotate: 1 }}
      className={`relative overflow-hidden group cursor-pointer rounded-xl ${img.span}`}
      onClick={onClick}
    >
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
        <ZoomIn
          size={28}
          className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
        />
      </div>
    </motion.div>
  );
}

export function Texture() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null);
  }, []);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => prev !== null ? (prev + 1) % galleryImages.length : null);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, prevImage, nextImage]);

  return (
    <>
      <section id="galeria" className="min-h-screen py-32 px-8 md:px-12 bg-[#f8f8f6]">
        <div ref={ref} className="max-w-6xl mx-auto">
          <div className="mb-16">
            <AnimatedHeading
              subtitle="Nosso trabalho"
              className="mb-4"
              center
            >
              <span className="italic">Galeria</span>
            </AnimatedHeading>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm text-gray-500 max-w-md mx-auto text-center"
            >
              Cada resultado é único. Confira um pouco do que fazemos no dia a dia do Elegance Salon.
            </motion.p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            {galleryImages.map((img, index) => (
              <GalleryItem
                key={index}
                img={img}
                index={index}
                onClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>

          {/* Instagram CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <p className="text-sm text-gray-500 mb-4">Acompanhe nosso trabalho no Instagram</p>
            <a
              href="https://instagram.com/elegancesalonbh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-black/20 hover:border-[#b8956a] hover:text-[#b8956a] px-8 py-3 text-xs tracking-[0.15em] uppercase transition-colors duration-300 rounded-full"
            >
              <Instagram size={16} />
              @elegancesalonbh
            </a>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
            >
              <X size={28} />
            </button>

            {/* Previous */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10 p-2"
            >
              <ChevronLeft size={36} />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                src={galleryImages[lightboxIndex].src.replace('w=600', 'w=1200')}
                alt={galleryImages[lightboxIndex].alt}
                className="max-h-[85vh] max-w-[90vw] object-contain select-none"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10 p-2"
            >
              <ChevronRight size={36} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === lightboxIndex ? 'bg-[#b8956a] w-6' : 'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="absolute top-6 left-6 text-white/50 text-sm font-light">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
