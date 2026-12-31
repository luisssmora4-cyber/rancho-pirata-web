import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypewriterTextProps {
  /** Supports **bold** segments for authentic editorial emphasis while typing */
  text: string;
  className?: string;
  boldClassName?: string;
  mutedClassName?: string;
  /** Override speed in ms per char (auto-adapts faster for long paragraphs when omitted) */
  msPerChar?: number;
  /** Optional delay in ms before typing starts */
  delayMs?: number;
  /** Show subtle blinking caret while actively typing */
  showCursor?: boolean;
  /** External visibility trigger (replays on false -> true for scroll down & up) */
  active?: boolean;
}

interface Segment {
  text: string;
  bold: boolean;
}

function parseBoldSegments(input: string): Segment[] {
  const parts = input.split(/(\*\*[^*]+\*\*)/g);
  return parts
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return { text: part.slice(2, -2), bold: true };
      }
      return { text: part, bold: false };
    });
}

/**
 * preetsuthar17/typewriter-text optimizado (Regla 2 + Regla 15):
 * - Más rápido para lectura cómoda, y aún más ágil automáticamente cuando el párrafo es extenso
 *   sin perder fluidez ni verse corrido (usa rAF continuo sin saltos).
 * - Preserva negritas y contrastes editoriales durante el tipeo.
 * - Reserva el alto exacto invisible para evitar saltos de diseño.
 * - Se reproduce de nuevo tanto al bajar como al volver a subir (once: false).
 */
export function TypewriterText({
  text,
  className,
  boldClassName = "font-semibold text-current",
  mutedClassName = "font-light opacity-75",
  msPerChar,
  delayMs = 80,
  showCursor = true,
  active,
}: TypewriterTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const selfInView = useInView(ref, { once: false, amount: 0.2 });
  const isInView = active !== undefined ? active : selfInView;

  const segments = useMemo(() => parseBoldSegments(text), [text]);
  const totalChars = useMemo(
    () => segments.reduce((acc, seg) => acc + seg.text.length, 0),
    [segments]
  );

  // Adaptive crisp speed: fast on short lines (~15ms/char), even faster on long paragraphs (~6-8ms/char)
  const effectiveSpeed = useMemo(() => {
    if (msPerChar) return msPerChar;
    if (totalChars > 220) return 6.5;
    if (totalChars > 110) return 9.5;
    if (totalChars > 55) return 13;
    return 17;
  }, [msPerChar, totalChars]);

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const nextCount = Math.min(totalChars, Math.floor(elapsed / effectiveSpeed));
        setCount(nextCount);
        if (nextCount < totalChars) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [isInView, text, totalChars, effectiveSpeed, delayMs]);

  const renderSegments = (limit: number) => {
    let remaining = limit;
    return segments.map((seg, i) => {
      if (remaining <= 0) return null;
      const slice = seg.text.slice(0, remaining);
      remaining -= slice.length;
      return (
        <span key={i} className={seg.bold ? boldClassName : mutedClassName}>
          {slice}
        </span>
      );
    });
  };

  const isTyping = isInView && count > 0 && count < totalChars;

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Invisible height-locking ghost copy so layout never jumps while typing */}
      <div aria-hidden="true" className="invisible pointer-events-none select-none">
        {segments.map((seg, i) => (
          <span key={i} className={seg.bold ? boldClassName : mutedClassName}>
            {seg.text}
          </span>
        ))}
      </div>

      {/* Live animated typewriter layer */}
      <div className="absolute inset-0">
        {renderSegments(count)}
        {showCursor && isTyping && <span className="rp-type-cursor" aria-hidden="true" />}
      </div>
    </div>
  );
}
