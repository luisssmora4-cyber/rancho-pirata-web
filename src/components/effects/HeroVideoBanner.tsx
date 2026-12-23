import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiquidGlassLogoReveal } from "./LiquidGlassLogoReveal";

interface HeroVideoBannerProps {
  videoSrc: string;
  posterSrc: string;
  caption?: string;
  /** Target background color to seamlessly dissolve into via gradient (zero jagged cuts!) */
  dissolveTo?: string;
  /** True when user has scrolled past the hero center so logo docks top-left */
  logoDocked: boolean;
}

/**
 * Portada de Video Real Grande en TODAS las páginas:
 * - Video aéreo real de Los Roques sin sonido, inicia grande (82svh) y al hacer scroll vuelve a tamaño normal con parallax
 * - Logo oficial en el centro con liquid-glass-logo-reveal (sin cuadrado) que sube a la esquina superior izquierda al hacer scroll
 * - Efecto cycloto/scroll-gradient-reveal: colina suave difuminada + degradado limpio hacia el fondo (CERO bordes pixelados o recortados)
 */
export function HeroVideoBanner({
  videoSrc,
  posterSrc,
  caption = "RANCHO PIRATA · SINCE 1997",
  dissolveTo = "#FAFBFB",
  logoDocked,
}: HeroVideoBannerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Starts expanded & immersive -> smoothly contracts to normal proportions with parallax
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  // cycloto/scroll-gradient-reveal: soft blurred hill rising smoothly from bottom on scroll
  const hillY = useTransform(scrollYProgress, [0, 0.85], [34, -22]);
  const hillScaleY = useTransform(scrollYProgress, [0, 0.85], [0.88, 1.28]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[80svh] min-h-[500px] max-h-[670px] overflow-hidden bg-[#0D5967]"
    >
      {/* Real Silent Vertical Aerial Video with Parallax & Smooth Scale */}
      <motion.div
        style={{ scale: mediaScale, y: mediaY }}
        className="absolute inset-0 h-full w-full will-change-transform"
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

      {/* Atmospheric top & bottom optical scrim for crisp white legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,35,41,0.38) 0%, rgba(7,35,41,0.12) 38%, rgba(7,35,41,0.18) 68%, rgba(7,35,41,0.44) 100%)",
        }}
      />

      {/* Centered Liquid Glass Logo Reveal (NO square box!) -> glides to top-left on scroll */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pt-10">
        <LiquidGlassLogoReveal visible={!logoDocked} />
      </div>

      {/* Subtle Bottom Stamp */}
      <motion.div
        style={{ opacity: captionOpacity }}
        className="absolute bottom-[74px] inset-x-0 z-20 px-5 text-center"
      >
        <span className="text-[10.5px] font-bold uppercase tracking-[0.3em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {caption}
        </span>
      </motion.div>

      {/* cycloto/scroll-gradient-reveal: Soft blurred gradient hill rising seamlessly into page canvas (ZERO jagged pixels!) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: hillY,
          scaleY: hillScaleY,
          background: `radial-gradient(135% 95% at 50% 100%, ${dissolveTo} 0%, ${dissolveTo} 42%, rgba(250,251,251,0.72) 64%, rgba(250,251,251,0) 100%)`,
        }}
        className="pointer-events-none absolute -bottom-8 -left-[12%] z-20 h-[138px] w-[124%] origin-bottom"
      />

      {/* Final seamless multi-stop linear feather guaranteeing zero hard line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-[92px]"
        style={{
          background: `linear-gradient(180deg, transparent 0%, rgba(250,251,251,0.22) 38%, rgba(250,251,251,0.78) 76%, ${dissolveTo} 100%)`,
        }}
      />
    </section>
  );
}
