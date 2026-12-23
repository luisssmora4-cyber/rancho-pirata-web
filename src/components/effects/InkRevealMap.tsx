import { motion } from "framer-motion";
import type { Lang } from "./LiquidDockNavbar";

interface InkRevealMapProps {
  lang: Lang;
}

const GOOGLE_MAPS_LOS_ROQUES =
  "https://maps.google.com/?q=Parque+Nacional+Archipielago+de+Los+Roques+Venezuela";

/**
 * Mapa de Los Roques (100% fiel al PDF original de Luis):
 * - Sin animación de gota, sin pines y sin brújula
 * - Aparece suavemente con opacidad (fade in) al llegar a la sección
 * - Al tocar en cualquier punto del mapa, abre directamente Google Maps de Los Roques
 */
export function InkRevealMap({ lang }: InkRevealMapProps) {
  return (
    <div className="relative w-full py-3 px-2">
      <motion.a
        href={GOOGLE_MAPS_LOS_ROQUES}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === "es"
            ? "Abrir Parque Nacional Archipiélago Los Roques en Google Maps"
            : "Open Los Roques Archipelago National Park in Google Maps"
        }
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        whileTap={{ scale: 0.985 }}
        className="block w-full cursor-pointer select-none"
      >
        <div className="rp-sea-float relative w-full">
          <img
            src="./assets/images/map-los-roques-8k.png"
            alt="Mapa completo del Parque Nacional Archipiélago Los Roques"
            className="w-full h-auto object-contain drop-shadow-[0_12px_22px_rgba(15,125,139,0.18)]"
          />
        </div>
      </motion.a>
    </div>
  );
}
