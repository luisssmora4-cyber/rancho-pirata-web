import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SwipeActionPillProps {
  label: string;
  /** Accent color of the draggable handle (e.g. #0A32A0 cobalt or #F63218 flame orange) */
  handleColor: string;
  rightIcon: ReactNode;
  onComplete: () => void;
  className?: string;
}

/**
 * Botón interactivo deslizante estilo Media Kit (Pointer + Touch):
 * - Funciona arrastrando con mouse en PC y deslizando con dedo en móvil
 * - Al llegar al final dispara vibración suave, animación de confirmación y ejecuta la acción
 * - Si se suelta antes del umbral vuelve suavemente a su origen con resorte
 */
export function SwipeActionPill({
  label,
  handleColor,
  rightIcon,
  onComplete,
  className,
}: SwipeActionPillProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [completed, setCompleted] = useState(false);
  const startXRef = useRef(0);
  const maxTravelRef = useRef(180);

  const HANDLE_W = 54;

  const computeMaxTravel = () => {
    const w = trackRef.current?.clientWidth || 280;
    return Math.max(w - HANDLE_W - 8, 90);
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

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative flex h-[52px] w-full max-w-[330px] items-center rounded-full bg-white p-1 shadow-[0_12px_30px_rgba(12,23,40,0.18)] border border-[#0C1728]/8 select-none touch-none overflow-hidden",
        className
      )}
    >
      {/* Dynamic color trail following the dragged handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-1 rounded-full transition-[width] duration-75"
        style={{
          width: `${HANDLE_W + dragX}px`,
          backgroundColor: handleColor,
          opacity: 0.14 + progress * 0.22,
        }}
      />

      {/* Center prompt label */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center pl-12 pr-12 text-[12px] sm:text-[12.5px] font-semibold tracking-[-0.01em] text-[#0C1728] transition-opacity duration-150"
        style={{ opacity: Math.max(0.18, 1 - progress * 1.15) }}
      >
        <span className="truncate">{label}</span>
      </div>

      {/* Right visual icon (boat silhouette or key icon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#0C1728] transition-transform duration-200"
        style={{
          transform: `translateY(-50%) scale(${completed ? 1.16 : 1})`,
          opacity: completed ? 1 : 0.9,
        }}
      >
        {rightIcon}
      </div>

      {/* Draggable Handle */}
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
        animate={{ x: dragX }}
        transition={
          dragging
            ? { type: "tween", duration: 0 }
            : { type: "spring", stiffness: 420, damping: 32 }
        }
        style={{ backgroundColor: handleColor }}
        className="relative z-10 flex h-[44px] w-[54px] shrink-0 items-center justify-end pr-1.5 rounded-full text-white shadow-[0_6px_16px_rgba(10,50,160,0.34)] cursor-grab active:cursor-grabbing"
      >
        <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-white/80 bg-white/10">
          <ChevronRight className="h-4 w-4 stroke-[2.4] text-white" />
        </span>
      </motion.div>
    </div>
  );
}
