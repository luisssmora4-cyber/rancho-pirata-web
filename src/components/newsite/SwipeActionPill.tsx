import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SwipeActionPillProps {
  label: string;
  /** Solid accent color that stretches with the dragged circle all the way to the right icon */
  handleColor: string;
  rightIcon: ReactNode;
  onComplete: () => void;
  className?: string;
  labelPaddingClassName?: string;
}

/**
 * Botón interactivo deslizante estilo Media Kit (Punto 5):
 * - Al presionar y deslizar, el color sólido (#0A32A0 azul o #F63218 naranja) se estira y sigue
 *   continuamente al círculo con flecha hasta llegar al ícono del lado derecho.
 * - Conserva los íconos exactos del PDF original (lancha deportiva / llave diagonal).
 * - Funciona arrastrando con cursor (PC) y deslizando con dedo (móvil).
 */
export function SwipeActionPill({
  label,
  handleColor,
  rightIcon,
  onComplete,
  className,
  labelPaddingClassName = "pl-[68px] pr-[52px] sm:pl-[74px] sm:pr-[64px]",
}: SwipeActionPillProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [completed, setCompleted] = useState(false);
  const startXRef = useRef(0);
  const maxTravelRef = useRef(190);

  // Exact PDF left colored pill width at rest (matches p3_swipe_bar.png & p6_recab_swipe.png!)
  const REST_FILL_W = 62;
  const RIGHT_ICON_RESERVE = 60;

  const computeMaxTravel = () => {
    const w = trackRef.current?.clientWidth || 320;
    return Math.max(w - REST_FILL_W - RIGHT_ICON_RESERVE, 96);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    maxTravelRef.current = computeMaxTravel();
    startXRef.current = e.clientX - dragX;
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = e.clientX - startXRef.current;
    const clamped = Math.max(0, Math.min(raw, maxTravelRef.current));
    setDragX(clamped);
  };

  const finishDrag = () => {
    if (!dragging) return;
    setDragging(false);
    const ratio = dragX / Math.max(maxTravelRef.current, 1);

    if (ratio >= 0.72) {
      setDragX(maxTravelRef.current);
      setCompleted(true);
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(18);
        } catch {
          // ignore
        }
      }
      onComplete();
      window.setTimeout(() => {
        setCompleted(false);
        setDragX(0);
      }, 650);
    } else {
      setDragX(0);
    }
  };

  const progress = Math.min(1, dragX / Math.max(maxTravelRef.current, 1));
  const currentBarWidth = REST_FILL_W + dragX;

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative flex h-[54px] w-full max-w-[350px] items-center rounded-full bg-white shadow-[0_12px_30px_rgba(12,23,40,0.16)] border border-[#0C1728]/8 select-none touch-none overflow-hidden",
        className
      )}
    >
      {/* Center prompt label (fades smoothly as the solid colored pill sweeps over it) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] sm:text-[12.5px] font-medium tracking-[-0.015em] text-[#0C1728] transition-opacity duration-150",
          labelPaddingClassName
        )}
        style={{ opacity: Math.max(0, 1 - progress * 1.45) }}
      >
        <span className="truncate">{label}</span>
      </div>

      {/* Exact PDF Right Icon (Sport Motorboat or Thick Diagonal Key) — dead-center vertically aligned with label */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-3.5 sm:right-4 z-10 flex items-center justify-center text-[#0C1728] transition-transform duration-200"
        style={{
          transform: completed ? "scale(1.12)" : "scale(1)",
        }}
      >
        {rightIcon}
      </div>

      {/* Solid Color Expanding Draggable Pill — follows user smoothly from left edge all the way to the right icon! */}
      <motion.div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onComplete();
          }
        }}
        animate={{ width: currentBarWidth }}
        transition={
          dragging
            ? { type: "tween", duration: 0 }
            : { type: "spring", stiffness: 420, damping: 32 }
        }
        style={{ backgroundColor: handleColor }}
        className="relative z-20 flex h-full shrink-0 items-center justify-end pr-2 rounded-full text-white shadow-[0_4px_16px_rgba(12,23,40,0.22)] cursor-grab active:cursor-grabbing"
      >
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[1.75px] border-white/95">
          <ChevronRight className="h-[19px] w-[19px] stroke-[2] text-white translate-x-[1px]" />
        </span>
      </motion.div>
    </div>
  );
}
