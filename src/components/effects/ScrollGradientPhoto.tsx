import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollGradientPhotoProps {
  src: string;
  alt: string;
  heightClass?: string;
  dissolveColor?: string;
  className?: string;
  floatMotion?: boolean;
  children?: React.ReactNode;
}

/**
 * cycloto/scroll-gradient-reveal para fotografías full-bleed (Pesca, citas, cierres):
 * - CERO bordes recortados ni dientes pixelados
 * - Transición suave en degradado orgánico arriba y abajo hacia el fondo de la página
 * - Colina de revelación difuminada al hacer scroll + sutil movimiento de mar
 */
export function ScrollGradientPhoto({
  src,
  alt,
  heightClass = "h-[360px]",
  dissolveColor = "#FAFBFB",
  className,
  floatMotion = true,
  children,
}: ScrollGradientPhotoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const revealOpacity = useTransform(scrollYProgress, [0, 0.75], [0.25, 1]);
  const revealScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden", heightClass, className)}
    >
      <motion.div
        style={{ opacity: revealOpacity, scale: revealScale }}
        className="h-full w-full will-change-transform"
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

      {/* Soft top gradient feather into page canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-10 h-20"
        style={{
          background: `linear-gradient(180deg, ${dissolveColor} 0%, rgba(250,251,251,0.55) 45%, transparent 100%)`,
        }}
      />

      {/* Soft bottom gradient hill feather into page canvas (cycloto style, no jagged edges!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-10 h-24"
        style={{
          background: `linear-gradient(0deg, ${dissolveColor} 0%, rgba(250,251,251,0.68) 42%, transparent 100%)`,
        }}
      />

      {children}
    </div>
  );
}
