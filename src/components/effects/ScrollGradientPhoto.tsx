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
  /** Optional symmetric white mist fading both upward & downward on MeridianMist pages */
  bidirectionalMist?: boolean;
  /** Kept for compatibility — background now shows naturally through transparent CSS mask */
  dissolveTo?: string;
  children?: React.ReactNode;
}

/**
 * Imagen editorial con el borde orgánico exacto extraído del PDF de Luis (Retina 1170px,
 * transparencia real con mask-image, cero pixelación) + leve movimiento parallax marino al hacer scroll.
 */
export function ScrollGradientPhoto({
  src,
  alt,
  className,
  imgClassName,
  showTopEdge = true,
  showBottomEdge = true,
  bidirectionalMist = false,
  children,
}: ScrollGradientPhotoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1.01, 1.04]);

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
        style={getBrushMaskStyle(edgeMode, 56)}
        className="relative h-full w-full overflow-hidden"
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ y: parallaxY, scale }}
          className={cn("h-full w-full object-cover will-change-transform", imgClassName)}
        />
        {children}
      </div>

      {/* Optional symmetric white mist top & bottom (fades smoothly both ways on MeridianMist pages) */}
      {bidirectionalMist && showTopEdge && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 inset-x-0 z-10 h-14"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.52) 50%, rgba(255,255,255,0) 100%)",
          }}
        />
      )}
      {bidirectionalMist && showBottomEdge && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 inset-x-0 z-10 h-14"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.52) 50%, rgba(255,255,255,0) 100%)",
          }}
        />
      )}
    </motion.div>
  );
}
