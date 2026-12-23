import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiquidGlassLogoReveal } from "./LiquidGlassLogoReveal";
import { getBrushMaskStyle } from "@/lib/brushMask";

interface HeroVideoBannerProps {
  videoSrc: string;
  posterSrc: string;
  caption?: string;
  /** ONLY true on HomePage (Inicio). All other 6 pages keep full-screen scroll-shrink video WITHOUT center logo animation */
  showCenterLogo?: boolean;
  /** True when user has scrolled past the hero center so logo docks top-left */
  logoDocked: boolean;
  /** Adds a continuous bidirectional white mist (fading both up AND down) on MeridianMist pages */
  bidirectionalMist?: boolean;
}

/**
 * Portada de Video Real Pantalla Completa (100% de la pantalla) en TODAS las páginas:
 * - Arranca ocupando TODA la pantalla (100dvh) sin que se corte ni asome contenido debajo
 * - Al hacer scroll el video se reduce suavemente con parallax revelando el borde orgánico exacto del PDF de Luis
 * - SOLO en la Portada de Inicio (`showCenterLogo=true`) aparece el efecto líquido del logo en el centro que luego sube a la esquina izquierda
 * - En páginas con MeridianMist (Llegar y Kite), añade una niebla blanca bidireccional continua (hacia arriba y hacia abajo) sin cortes rectos
 */
export function HeroVideoBanner({
  videoSrc,
  posterSrc,
  caption = "RANCHO PIRATA · SINCE 1997",
  showCenterLogo = false,
  logoDocked,
  bidirectionalMist = false,
}: HeroVideoBannerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Starts 100% full-screen (scale 1.0) -> smoothly shrinks down to compact hero proportion as user scrolls
  const frameScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.92]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.45], [0, 22]);
  const videoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[calc(100dvh+74px)] min-h-[690px] -mb-[52px]"
    >
      {/* Full-Screen Video Frame masked with Luis's EXACT Retina PDF brush bottom edge */}
      <motion.div
        style={{
          scale: frameScale,
          borderTopLeftRadius: frameRadius,
          borderTopRightRadius: frameRadius,
          ...getBrushMaskStyle("bottom", 76),
        }}
        className="relative h-full w-full overflow-hidden origin-top bg-[#0D5967] will-change-transform"
      >
        <motion.div
          style={{ y: videoParallaxY }}
          className="absolute -inset-y-6 inset-x-0 will-change-transform"
        >
          <video
            key={videoSrc}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Subtle optical top/bottom vignette for crisp header & caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,35,41,0.34) 0%, rgba(7,35,41,0.06) 34%, rgba(7,35,41,0.12) 72%, rgba(7,35,41,0.38) 100%)",
          }}
        />

        {/* Centered Liquid Glass Logo Reveal — EXCLUSIVELY on Inicio (Portada)! */}
        {showCenterLogo && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-8">
            <LiquidGlassLogoReveal visible={!logoDocked} />
          </div>
        )}

        {/* Subtle Bottom Stamp sitting cleanly above the organic PDF brush edge */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="absolute bottom-[94px] inset-x-0 z-20 px-5 text-center"
        >
          <span className="text-[10.5px] font-bold uppercase tracking-[0.3em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
            {caption}
          </span>
        </motion.div>
      </motion.div>

      {/* Continuous Bidirectional White Mist (fades smoothly BOTH upward AND downward — ZERO hard line on MeridianMist pages!) */}
      {bidirectionalMist && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[42px] inset-x-0 z-20 h-[126px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.62) 44%, rgba(255,255,255,0.72) 54%, rgba(245,250,251,0.34) 76%, rgba(245,250,251,0) 100%)",
          }}
        />
      )}
    </section>
  );
}
