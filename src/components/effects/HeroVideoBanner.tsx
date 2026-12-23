import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiquidGlassLogoReveal } from "./LiquidGlassLogoReveal";
import { getBrushMaskStyle } from "@/lib/brushMask";

interface HeroVideoBannerProps {
  videoSrc: string;
  posterSrc: string;
  caption?: string;
  /** ONLY true on HomePage (Inicio): shows centered liquid logo reveal */
  showCenterLogo?: boolean;
  /** ONLY true on HomePage (Inicio): shows the small edge phrase ("RANCHO PIRATA · SINCE 1997") */
  showCaption?: boolean;
  /** True when user has scrolled past the hero center so logo docks top-left */
  logoDocked: boolean;
  /** Soft continuous white mist BEHIND text (z-[1]) on MeridianMist pages — NEVER overlaps titles */
  bidirectionalMist?: boolean;
}

/**
 * Portada de Video Real 100% Pantalla (Móvil + Web PC):
 * - Arranca ocupando TODA la pantalla (100dvh) sin bordes blancos laterales jamás (w-full fijo)
 * - Al bajar el scroll, el encuadre hace un zoom-out suave + parallax mientras el borde orgánico
 *   Retina del PDF de Luis revela progresivamente lo de abajo SIN encoger el ancho
 * - El póster de precarga es SIEMPRE el primer frame exacto del mismo video (cero flash de otra foto)
 * - La animación del logo en el centro y la frase pequeña en el borde aparecen SOLO en la Portada de Inicio
 */
export function HeroVideoBanner({
  videoSrc,
  posterSrc,
  caption = "RANCHO PIRATA · SINCE 1997",
  showCenterLogo = false,
  showCaption = false,
  logoDocked,
  bidirectionalMist = false,
}: HeroVideoBannerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth vertical parallax & subtle zoom-out INSIDE the 100% full-width container (ZERO white side borders!)
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const videoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 74]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full h-[calc(100dvh+74px)] min-h-[680px] mb-4 lg:mb-8"
    >
      {/* 100% Full-Width Video Container masked cleanly with Luis's Retina PDF brush bottom edge */}
      <div
        style={getBrushMaskStyle("bottom", 76)}
        className="relative z-10 h-full w-full overflow-hidden bg-[#0D5967]"
      >
        <motion.div
          style={{ scale: videoScale, y: videoParallaxY }}
          className="absolute -inset-y-8 inset-x-0 will-change-transform"
        >
          <video
            key={videoSrc}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Subtle optical top/bottom vignette for crisp header & logo legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,35,41,0.34) 0%, rgba(7,35,41,0.06) 36%, rgba(7,35,41,0.10) 74%, rgba(7,35,41,0.36) 100%)",
          }}
        />

        {/* Centered Liquid Glass Logo Reveal — EXCLUSIVELY on Inicio (Portada)! */}
        {showCenterLogo && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-10">
            <LiquidGlassLogoReveal visible={!logoDocked} />
          </div>
        )}

        {/* Small Edge Caption — EXCLUSIVELY on Inicio (Portada)! */}
        {showCaption && (
          <motion.div
            style={{ opacity: captionOpacity }}
            className="absolute bottom-[102px] inset-x-0 z-20 px-5 text-center"
          >
            <span className="text-[10.5px] lg:text-[12px] font-bold uppercase tracking-[0.32em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {caption}
            </span>
          </motion.div>
        )}
      </div>

      {/* Subtle Bidirectional White Mist on MeridianMist pages — STRICTLY BEHIND text (z-[1]), confined to the brush seam */}
      {bidirectionalMist && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6px] inset-x-0 z-[1] h-[68px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.48) 46%, rgba(255,255,255,0.32) 68%, rgba(245,250,251,0) 100%)",
          }}
        />
      )}
    </section>
  );
}
