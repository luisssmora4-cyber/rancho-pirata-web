import { motion } from "framer-motion";

interface LiquidGlassLogoRevealProps {
  /** True while at top of Hero (big & centered); smoothly hides when docked top-left */
  visible: boolean;
}

/**
 * Portada Logo Reveal (opacidad pura de 0% a 100% en 5 segundos):
 * - Sin efectos de ondas ni distorsión al inicio; aparición limpia y progresiva (0 -> 1 en 5 s).
 * - Al hacer scroll se traslada suavemente a la esquina superior izquierda.
 */
export function LiquidGlassLogoReveal({ visible }: LiquidGlassLogoRevealProps) {
  return (
    <motion.div
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0, x: 0 }
          : { opacity: 0, scale: 0.36, y: -190, x: -135 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="relative z-20 flex flex-col items-center justify-center select-none"
    >
      <motion.img
        src="./assets/brand/logo-white.png"
        alt="Rancho Pirata Los Roques"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 5, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 h-[106px] lg:h-[146px] w-auto object-contain drop-shadow-[0_6px_26px_rgba(7,35,41,0.52)]"
      />
    </motion.div>
  );
}
