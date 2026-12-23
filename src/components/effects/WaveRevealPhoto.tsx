import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ShorelineWaveEdge } from "./ShorelineWaveEdge";
import { cn } from "@/lib/utils";

interface WaveRevealPhotoProps {
  src: string;
  alt: string;
  heightClass?: string;
  className?: string;
  showTopEdge?: boolean;
  showBottomEdge?: boolean;
  floatMotion?: boolean;
}

/**
 * Página 4 — Pesca (y cortes fotográficos full-bleed):
 * - Foto revelada mediante una ola que barre suavemente al llegar a la sección
 * - Movimiento leve del mar en la imagen
 * - Borde inferior y superior correctamente recortados (sin cortar sujetos)
 */
export function WaveRevealPhoto({
  src,
  alt,
  heightClass = "h-[330px]",
  className,
  showTopEdge = true,
  showBottomEdge = true,
  floatMotion = true,
}: WaveRevealPhotoProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.16 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden bg-[#0F7D8B]/15",
        heightClass,
        className
      )}
    >
      {/* Wave wipe curtain revealing the photograph */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={
          inView
            ? { clipPath: "inset(0 0 0% 0)" }
            : { clipPath: "inset(0 0 100% 0)" }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover object-center",
            floatMotion && "rp-sea-float"
          )}
        />
      </motion.div>

      {/* Passing luminous foam crest during reveal */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "-10%", opacity: 0.9 }}
        animate={inView ? { y: "115%", opacity: 0 } : { y: "-10%", opacity: 0 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
        style={{
          background:
            "linear-gradient(180deg, rgba(116,199,210,0.65) 0%, rgba(255,255,255,0.75) 55%, transparent 100%)",
        }}
      />

      {showTopEdge && <ShorelineWaveEdge position="top" />}
      {showBottomEdge && <ShorelineWaveEdge position="bottom" />}
    </div>
  );
}
