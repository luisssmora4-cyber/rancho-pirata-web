import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface VariableWeightTextProps {
  text: string;
  className?: string;
  /** Initial thin weight before becoming bold */
  thinWeight?: number;
  /** Settled bold weight */
  boldWeight?: number;
  /** Stagger per character in ms on scroll entry */
  staggerMs?: number;
  /** Optional shared trigger from parent section */
  active?: boolean;
}

/**
 * designali-in/animated-text personalizado según Regla 13 & Regla 15:
 * - Al entrar en pantalla (tanto en scroll abajo como en scroll arriba), las letras arrancan finas (200)
 *   y se van engrosando suavemente hasta ExtraBold (800).
 * - Una vez gruesas, al pasar el cursor por encima (PC) o deslizar/presionar con el dedo (móvil),
 *   la letra exacta sobre la que estás se afina suavemente a 200 (y sus vecinas a 460), volviendo a 800 al salir.
 */
export function VariableWeightText({
  text,
  className,
  thinWeight = 200,
  boldWeight = 800,
  staggerMs = 26,
  active,
}: VariableWeightTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const selfInView = useInView(containerRef, { once: false, amount: 0.25 });
  const isInView = active !== undefined ? active : selfInView;

  const [entered, setEntered] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!isInView) {
      setEntered(false);
      setHoveredIdx(null);
      return;
    }
    // Kick off thin -> bold transition on next animation frame so CSS transition always replays cleanly
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEntered(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isInView, text]);

  const handleTouchMove = (e: React.TouchEvent<HTMLSpanElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const el = document.elementFromPoint(touch.clientX, touch.clientY) as HTMLElement | null;
    const idxAttr = el?.dataset?.charIdx;
    if (idxAttr !== undefined) {
      setHoveredIdx(Number(idxAttr));
    }
  };

  // Split into words while keeping global char index so lines never break mid-word
  let globalCharIdx = 0;
  const tokens = text.split(/(\s+)/);

  return (
    <span
      ref={containerRef}
      onMouseLeave={() => setHoveredIdx(null)}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setHoveredIdx(null)}
      onTouchCancel={() => setHoveredIdx(null)}
      className={cn("inline", className)}
    >
      {tokens.map((token, tIdx) => {
        if (/^\s+$/.test(token)) {
          globalCharIdx += token.length;
          return <span key={`sp-${tIdx}`}>{token}</span>;
        }

        const chars = Array.from(token);
        return (
          <span key={`w-${tIdx}`} className="inline-block whitespace-nowrap">
            {chars.map((ch) => {
              const idx = globalCharIdx++;
              const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);

              let targetWeight = entered ? boldWeight : thinWeight;
              if (entered && dist === 0) targetWeight = thinWeight;
              else if (entered && dist === 1) targetWeight = Math.round((thinWeight + boldWeight) * 0.45);

              const isInteractive = hoveredIdx !== null;

              return (
                <span
                  key={idx}
                  data-char-idx={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onTouchStart={() => setHoveredIdx(idx)}
                  style={{
                    fontWeight: targetWeight,
                    opacity: entered ? 1 : 0.45,
                    transitionProperty: "font-weight, opacity, transform",
                    transitionDuration: isInteractive ? "190ms" : "560ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: isInteractive || !entered ? "0ms" : `${Math.min(idx * staggerMs, 520)}ms`,
                  }}
                  className="inline-block cursor-default select-none will-change-transform"
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
