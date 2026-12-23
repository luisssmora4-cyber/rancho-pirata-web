import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ShinyButtonProps {
  children: ReactNode;
  variant?: "petrol" | "aqua" | "glass";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

/**
 * designali-in/shiny-button — botón marino interactivo con relieve,
 * borde animado luminoso, brillo móvil, transparencia y respuesta táctil.
 */
export function ShinyButton({
  children,
  variant = "petrol",
  size = "md",
  fullWidth = false,
  href,
  target,
  rel,
  type = "button",
  onClick,
  className,
}: ShinyButtonProps) {
  const classes = cn(
    "rp-shiny-btn inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] select-none cursor-pointer transition-shadow",
    variant === "petrol" && "text-white",
    variant === "aqua" && "rp-shiny-btn--aqua text-[#0B343C] font-bold",
    variant === "glass" && "rp-shiny-btn--glass text-[#114B54]",
    size === "sm" && "min-h-[38px] px-4 text-[12.5px]",
    size === "md" && "min-h-[44px] px-6 text-[13.5px]",
    size === "lg" && "min-h-[48px] px-7 text-[14.5px]",
    fullWidth && "w-full",
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        onClick={onClick}
        whileHover={{ y: -1.5, scale: 1.015 }}
        whileTap={{ scale: 0.955 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className={classes}
      >
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1.5, scale: 1.015 }}
      whileTap={{ scale: 0.955 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={classes}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
