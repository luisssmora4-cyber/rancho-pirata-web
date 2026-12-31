import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HyperShinyButtonProps {
  children: ReactNode;
  variant?: "dark" | "light";
  onClick?: () => void;
  href?: string;
  target?: "_blank" | "_self";
  className?: string;
  showChevron?: boolean;
  /** Companion side icon pill overlapping right edge exactly as in PAGINA WEB LOS ROQUES NUEVO.pdf */
  sideIcon?: ReactNode;
  sideIconClassName?: string;
  sideIconLabel?: string;
  sideIconHref?: string;
  sideIconOnClick?: () => void;
}

/**
 * hyperiux/shiny-button (Regla 7 + Íconos acoplados exactos del PDF):
 * - Negro con letras blancas (variant="dark") o invertido blanco/arena con letras negras (variant="light")
 * - La cápsula de ícono lateral se superpone limpiamente al extremo derecho igual al PDF original
 */
export function HyperShinyButton({
  children,
  variant = "dark",
  onClick,
  href,
  target = "_blank",
  className,
  showChevron = true,
  sideIcon,
  sideIconClassName,
  sideIconLabel,
  sideIconHref,
  sideIconOnClick,
}: HyperShinyButtonProps) {
  const pillClasses = cn(
    "inline-flex items-center justify-center gap-2 py-2.5 text-[13.5px] sm:text-[14.5px] font-medium tracking-[-0.01em] cursor-pointer select-none transition-transform",
    sideIcon ? "pl-5 pr-7" : "px-5",
    variant === "dark" ? "hyper-shiny-dark" : "hyper-shiny-light",
    className
  );

  const mainButton = href ? (
    <motion.a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onClick={onClick}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.96 }}
      className={pillClasses}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
        {showChevron && <ChevronRight className="h-3.5 w-3.5 stroke-[2.2] opacity-90" />}
      </span>
    </motion.a>
  ) : (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.96 }}
      className={pillClasses}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
        {showChevron && <ChevronRight className="h-3.5 w-3.5 stroke-[2.2] opacity-90" />}
      </span>
    </motion.button>
  );

  if (!sideIcon) return mainButton;

  // Sculpted overlapping badge (-ml-3.5) matching PDF pages 2, 3, 4 & 5!
  const sideBaseClasses = cn(
    "relative z-20 -ml-3.5 inline-flex h-[42px] min-w-[48px] items-center justify-center rounded-[19px] px-3 shadow-[0_8px_22px_rgba(12,23,40,0.22)] cursor-pointer select-none transition-transform",
    sideIconClassName
  );

  const sideEl = sideIconHref ? (
    <motion.a
      href={sideIconHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sideIconLabel || "Abrir enlace"}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      className={sideBaseClasses}
    >
      {sideIcon}
    </motion.a>
  ) : (
    <motion.button
      type="button"
      onClick={sideIconOnClick || onClick}
      aria-label={sideIconLabel || "Acción"}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      className={sideBaseClasses}
    >
      {sideIcon}
    </motion.button>
  );

  return (
    <div className="inline-flex items-center">
      {mainButton}
      {sideEl}
    </div>
  );
}
