import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface PortadaSectionProps {
  /** Called whenever hero enters/leaves viewport so top nav adapts smoothly */
  onHeroInViewChange?: (inView: boolean) => void;
}

/**
 * Sección 1 — Portada (exacta a PAGINA WEB LOS ROQUES NUEVO.pdf página 1):
 * - Video de fondo de la carpeta NUEVA PAGINA WEB (bucle fluido, 100vh)
 * - Logo gótico oficial "Rancho Pirata" en arena crema (#F9EFDE) aparece con efecto blur luego de 3 segundos
 * - Al salir y volver a subir a la portada, repite limpiamente el efecto blur (Regla 15)
 * - Esquina inferior izquierda: "RANCHO PIRATA SINCE 1997" en P22 Da Vinci
 */
export function PortadaSection({ onHeroInViewChange }: PortadaSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.25 });
  const hasPlayedInitialRef = useRef(false);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    onHeroInViewChange?.(isInView);
  }, [isInView, onHeroInViewChange]);

  useEffect(() => {
    if (!isInView) {
      setLogoVisible(false);
      return;
    }

    // First visit waits exact 3 seconds before revealing the logo with blur; scrolling back up replays cleanly
    const delayMs = hasPlayedInitialRef.current ? 220 : 3000;
    const timer = window.setTimeout(() => {
      hasPlayedInitialRef.current = true;
      setLogoVisible(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="portada"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#0C1728]"
    >
      {/* Full-bleed Background Video from NUEVA PAGINA WEB folder */}
      <video
        src="./assets/new/portada-video.mp4"
        poster="./assets/new/portada-video-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Subtle atmospheric vignette preserving sky drama & crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(12,23,40,0.08) 0%, rgba(12,23,40,0.42) 100%)",
        }}
      />

      {/* Center Official Gothic Rancho Pirata Wordmark — Blur Reveal after 3s */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <motion.img
          src="./assets/new/wordmark-gothic-cream.png"
          alt="Rancho Pirata"
          initial={false}
          animate={
            logoVisible
              ? { opacity: 1, filter: "blur(0px)", scale: 1 }
              : { opacity: 0, filter: "blur(24px)", scale: 0.94 }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-[74vw] max-w-[540px] sm:w-[52vw] lg:w-[40vw] lg:max-w-[590px] h-auto object-contain select-none drop-shadow-[0_14px_42px_rgba(12,23,40,0.48)]"
        />
      </div>

      {/* Bottom-Left Script Signature: RANCHO PIRATA SINCE 1997 */}
      <motion.div
        initial={false}
        animate={isInView ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.85, delay: 0.35 }}
        className="pointer-events-none absolute bottom-6 left-5 sm:bottom-8 sm:left-9 z-20"
      >
        <p className="font-davinci text-[11px] sm:text-[13.5px] tracking-[0.34em] text-[#F9EFDE] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
          RANCHO PIRATA SINCE 1997
        </p>
      </motion.div>
    </section>
  );
}
