import { Hero } from './components/Hero';
import { Statement } from './components/Statement';
import { Products } from './components/Products';
import { Categories } from './components/Categories';
import { Texture } from './components/Texture';
import { Values } from './components/Values';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SectionWrapper } from './components/SectionWrapper';
import { Navbar } from './components/Navbar';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollToTop } from './components/ScrollToTop';
import { Marquee } from './components/animations/Marquee';

export default function App() {
  return (
    <div className="bg-black text-[#1a1a1a] overflow-x-hidden">
      <LoadingScreen />
      <Navbar />
      <SectionWrapper index={1}><Hero /></SectionWrapper>
      <Marquee text="ELEGANCE  ·  BELEZA  ·  CONFIANCA  ·  TRANSFORMACAO  ·  " speed={30} />
      <SectionWrapper index={2}><Statement /></SectionWrapper>
      <SectionWrapper index={3}><Products /></SectionWrapper>
      <Marquee text="CABELO  ·  MAQUIAGEM  ·  MANICURE  ·  ELEGANCE  ·  " speed={30} reverse />
      <SectionWrapper index={4}><Categories /></SectionWrapper>
      <SectionWrapper index={5}><Texture /></SectionWrapper>
      <SectionWrapper index={6}><Values /></SectionWrapper>
      <SectionWrapper index={7}><Contact /></SectionWrapper>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
