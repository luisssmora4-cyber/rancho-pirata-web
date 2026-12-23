import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { getBrushMaskStyle, type BrushEdgeMode } from "@/lib/brushMask";

interface ScrollGradientPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  showTopEdge?: boolean;
  showBottomEdge?: boolean;
  children?: React.ReactNode;
}

/**
 * Imagen editorial full-bleed con el borde orgánico exacto del PDF de Luis (Retina 1170px,
 * transparencia real con mask-image). La fotografía interior se sobredimensiona verticalmente
 * (+16% con overflow-hidden) para que SIEMPRE cubra por completo hasta las últimas cerdas del
 * borde inferior y superior sin quedar jamás corta.
 */
export function ScrollGradientPhoto({
  src,
  alt,
  className,
  imgClassName,
  showTopEdge = true,
  showBottomEdge = true,
  children,
}: ScrollGradientPhotoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Gentle parallax bounded well inside the oversized image so edges NEVER separate from the brush mask
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.08, 1.11]);

  const edgeMode: BrushEdgeMode =
    showTopEdge && showBottomEdge
      ? "both"
      : showTopEdge
        ? "top"
        : showBottomEdge
          ? "bottom"
          : "none";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.25 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative w-full", className)}
    >
      {/* Masked Photo Container with Luis's EXACT PDF brush edges */}
      <div
        style={getBrushMaskStyle(edgeMode, 60)}
        className="relative h-full w-full overflow-hidden"
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ y: parallaxY, scale }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center will-change-transform",
            imgClassName
          )}
        />
        {children}
      </div>
    </motion.div>
  );
}
