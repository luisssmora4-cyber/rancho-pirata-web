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
  /** Optional paired side icon pill (e.g. photo preview, blue map pin, orange star-hand, orange fish) */
  sideIcon?: ReactNode;
  sideIconClassName?: string;
  sideIconLabel?: string;
  sideIconHref?: string;
  sideIconOnClick?: () => void;
}

/**
 * hyperiux/shiny-button (Regla 7):
 * - Negro con letras blancas (variant="dark") o invertido blanco con letras negras (variant="light")
 * - Borde luminoso rotativo + barrido metálico continuo + feedback táctil suave
 * - Permite acoplar la cápsula de ícono lateral tal como en el diseño oficial de Rancho Pirata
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
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] sm:text-[13.5px] font-medium tracking-[-0.01em] cursor-pointer select-none transition-transform",
    variant === "dark" ? "hyper-shiny-dark" : "hyper-shiny-light",
    className
  );

  const mainButton = href ? (
    <motion.a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={pillClasses}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
        {showChevron && <ChevronRight className="h-3.5 w-3.5 stroke-[2.3] opacity-90" />}
      </span>
    </motion.a>
  ) : (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={pillClasses}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
        {showChevron && <ChevronRight className="h-3.5 w-3.5 stroke-[2.3] opacity-90" />}
      </span>
    </motion.button>
  );

  if (!sideIcon) return mainButton;

  const sideBaseClasses = cn(
    "inline-flex h-[38px] min-w-[44px] items-center justify-center rounded-full px-3 shadow-[0_8px_20px_rgba(12,23,40,0.2)] cursor-pointer select-none transition-transform",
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
    <div className="inline-flex items-center gap-1.5">
      {mainButton}
      {sideEl}
    </div>
  );
}
