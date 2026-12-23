import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OriginButtonProps {
  children: ReactNode;
  variant?: "blue" | "soft" | "outline";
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
 * lyanchouss/origin-button adaptado a tonos azules marinos de Rancho Pirata:
 * - Onda circular de color azul que nace exactamente desde el punto de toque/cursor
 * - Transición rápida, limpia y táctil para botones interactivos generales
 */
export function OriginButton({
  children,
  variant = "blue",
  size = "md",
  fullWidth = false,
  href,
  target,
  rel,
  type = "button",
  onClick,
  className,
}: OriginButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const updateOrigin = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const baseClass = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[-0.01em] select-none cursor-pointer transition-colors duration-300",
    variant === "blue" &&
      "border border-[#0F7D8B]/35 bg-[#0F7D8B] text-white shadow-[0_8px_22px_rgba(15,125,139,0.24)]",
    variant === "soft" &&
      "border border-[#0F7D8B]/24 bg-[#E6F6F8]/90 text-[#0B343C] hover:text-white",
    variant === "outline" &&
      "border border-[#0F7D8B]/35 bg-white/82 text-[#0F7D8B] backdrop-blur-md hover:text-white",
    size === "sm" && "min-h-[38px] px-4 text-[12.5px]",
    size === "md" && "min-h-[44px] px-5 text-[13.5px]",
    size === "lg" && "min-h-[48px] px-6 text-[14.5px]",
    fullWidth && "w-full",
    className
  );

  const fillColor =
    variant === "blue"
      ? "radial-gradient(circle, #74C7D2 0%, #1496A6 55%, #0B343C 100%)"
      : "radial-gradient(circle, #1496A6 0%, #0F7D8B 65%, #0B343C 100%)";

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
        style={{
          background: fillColor,
          clipPath: active
            ? `circle(150% at ${origin.x}% ${origin.y}%)`
            : `circle(0% at ${origin.x}% ${origin.y}%)`,
          transition: "clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={(el) => {
          ref.current = el;
        }}
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        onClick={onClick}
        onMouseEnter={(e) => {
          updateOrigin(e);
          setActive(true);
        }}
        onMouseLeave={(e) => {
          updateOrigin(e);
          setActive(false);
        }}
        onPointerDown={(e) => {
          updateOrigin(e);
          setActive(true);
        }}
        onPointerUp={() => setTimeout(() => setActive(false), 320)}
        whileTap={{ scale: 0.96 }}
        className={baseClass}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={(el) => {
        ref.current = el;
      }}
      type={type}
      onClick={onClick}
      onMouseEnter={(e) => {
        updateOrigin(e);
        setActive(true);
      }}
      onMouseLeave={(e) => {
        updateOrigin(e);
        setActive(false);
      }}
      onPointerDown={(e) => {
        updateOrigin(e);
        setActive(true);
      }}
      onPointerUp={() => setTimeout(() => setActive(false), 320)}
      whileTap={{ scale: 0.96 }}
      className={baseClass}
    >
      {inner}
    </motion.button>
  );
}
