import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import type { Lang } from "./LiquidDockNavbar";

interface InkRevealMapProps {
  lang: Lang;
}

const GOOGLE_MAPS_LOS_ROQUES =
  "https://maps.google.com/?q=Parque+Nacional+Archipielago+de+Los+Roques+Venezuela";

/**
 * Mapa 8K de Los Roques (100% fiel al PDF original de Luis):
 * - Sin recuadro ni drop-shadow que genere cajas fantasma sobre el fondo topográfico
 * - Sin pines, sin gota y sin brújula
 * - Efecto de opacidad progresiva con curva suave al hacer scroll: empieza en 0% y sube con curva elástica a 100%
 * - Tocar en cualquier parte del mapa abre directo Google Maps en Los Roques
 */
export function InkRevealMap({ lang }: InkRevealMapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "center 56%"],
  });

  // Curved ease-out spring progression from 0 -> 1 opacity as the map enters view
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.7,
  });

  const opacity = useTransform(smoothProgress, [0, 0.25, 0.65, 1], [0, 0.22, 0.78, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const y = useTransform(smoothProgress, [0, 1], [22, 0]);

  return (
    <div ref={ref} className="relative w-full py-3 px-2 lg:max-w-[760px] lg:mx-auto">
      <motion.a
        href={GOOGLE_MAPS_LOS_ROQUES}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === "es"
            ? "Abrir Parque Nacional Archipiélago Los Roques en Google Maps"
            : "Open Los Roques Archipelago National Park in Google Maps"
        }
        style={{ opacity, scale, y }}
        whileTap={{ scale: 0.985 }}
        className="block w-full cursor-pointer select-none will-change-transform"
      >
        <div className="rp-sea-float relative w-full">
          <img
            src="./assets/images/map-los-roques-8k.png"
            alt="Mapa completo del Parque Nacional Archipiélago Los Roques"
            className="w-full h-auto object-contain bg-transparent"
          />
        </div>
      </motion.a>
    </div>
  );
}
