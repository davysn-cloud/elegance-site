import { Instagram, MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/5531984459750?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white py-16 px-8 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#inicio" className="inline-block mb-4">
              <img
                src="/logo.png"
                alt="Elegance Salon"
                className="h-12 w-auto brightness-0 invert"
              />
            </a>
            <p className="text-sm text-white/50 leading-relaxed">
              Onde vidas sÃ£o transformadas. Beleza, confianÃ§a e amor em cada detalhe.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-4 text-[#d4b896]">Unidades</h4>
            <div className="space-y-3 text-sm text-white/60">
              <p>
                <strong className="text-white/80">Santo Agostinho</strong><br />
                Rua Ouro Preto, 1588
              </p>
              <p>
                <strong className="text-white/80">Savassi</strong><br />
                Rua Lavras, 226
              </p>
              <p className="text-white/40 text-xs mt-4">
                TerÃ§a a Sexta â€” 9h Ã s 19h
              </p>
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-4 text-[#d4b896]">Siga-nos</h4>
            <div className="space-y-3">
              <a
                href="https://instagram.com/elegancesalonbh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#d4b896] transition-colors"
              >
                <Instagram size={16} />
                @elegancesalonbh
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#d4b896] transition-colors"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Elegance Salon. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
