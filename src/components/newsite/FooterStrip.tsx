import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface FooterStripProps {
  lang: SiteLang;
}

/**
 * Minimal Brand Footer Strip carrying the real Rancho Pirata contact info & social networks (Rule 14).
 */
export function FooterStrip({ lang }: FooterStripProps) {
  const isEs = lang === "es";

  const footerWaUrl = buildWhatsAppUrl(
    isEs
      ? "🌊 *RANCHO PIRATA · CONTACTO DIRECTO*\n\n¡Hola equipo! Me gustaría conversar con ustedes para planificar mi próximo viaje a Los Roques."
      : "🌊 *RANCHO PIRATA · DIRECT CONTACT*\n\nHello team! I'd love to chat about planning my upcoming trip to Los Roques."
  );

  return (
    <footer className="relative w-full bg-[#0C1728] text-[#F9EFDE] pt-10 sm:pt-12 pb-28 sm:pb-20 px-6 sm:px-10 lg:pl-14 lg:pr-52">
      <div className="mx-auto flex max-w-[1320px] flex-col md:flex-row items-center justify-between gap-7">
        {/* Left: Circular Emblem + Script Signature */}
        <div className="flex items-center gap-4">
          <img
            src="./assets/new/logo-circular-cream.png"
            alt="Rancho Pirata"
            className="h-12 w-12 object-contain opacity-95"
          />
          <div>
            <p className="font-davinci text-[20px] leading-none tracking-[0.14em] text-[#F9EFDE]">
              RANCHO PIRATA
            </p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F9EFDE]/58">
              {isEs
                ? "Archipiélago Los Roques · Venezuela · Since 1997"
                : "Los Roques Archipelago · Venezuela · Since 1997"}
            </p>
          </div>
        </div>

        {/* Right: Real Phone, WhatsApp, Email & Instagram (Rule 14) */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[12.5px] font-medium text-[#F9EFDE]/82">
          <a
            href={footerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#F63218]" />
            <span>WhatsApp</span>
          </a>

          <a
            href="tel:+584241373226"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#F3C032]" />
            <span>+58 424-1373226</span>
          </a>

          <a
            href="mailto:Ranchopiratabooking@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#F9EFDE]/75" />
            <span>Ranchopiratabooking@gmail.com</span>
          </a>

          <a
            href="https://instagram.com/ranchopirata.losroques"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Instagram className="h-3.5 w-3.5 text-[#F9EFDE]/75" />
            <span>@ranchopirata.losroques</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
