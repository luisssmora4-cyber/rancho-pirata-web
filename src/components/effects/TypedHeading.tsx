import { useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

export interface TypedSeg {
  text: string;
  bold?: boolean;
  className?: string;
}

interface TypedHeadingProps {
  text?: string;
  segments?: TypedSeg[];
  speed?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  keepCaret?: boolean;
  triggerOnView?: boolean;
  start?: boolean;
  onDone?: () => void;
}

/**
 * Escritura animada estilo RANGO T4 (cadencia humana sincronizada al reloj real,
 * pausas en puntuación, cursor marino y reserva de altura fantasma para cero saltos).
 * Se activa únicamente cuando el usuario llega a la sección.
 */
export function TypedHeading({
  text,
  segments,
  speed = 32,
  className,
  as: Tag = "h2",
  keepCaret = false,
  triggerOnView = true,
  start = true,
  onDone,
}: TypedHeadingProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const shouldStart = triggerOnView ? inView && start : start;

  const resolvedSegments: TypedSeg[] = useMemo(() => {
    if (segments && segments.length) return segments;
    return (text ?? "")
      .split("**")
      .map((part, idx) => ({ text: part, bold: idx % 2 === 1 }))
      .filter((s) => s.text.length > 0);
  }, [text, segments]);

  const full = useMemo(
    () => resolvedSegments.map((s) => s.text).join(""),
    [resolvedSegments]
  );

  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    setCount(0);
    setDone(false);
  }, [full]);

  useEffect(() => {
    if (!shouldStart) return;
    if (prefersReducedMotion()) {
      setCount(full.length);
      setDone(true);
      doneRef.current?.();
      return;
    }

    const times: number[] = [];
    let acc = 90;
    for (let k = 0; k < full.length; k++) {
      times.push(acc);
      const ch = full[k];
      let delta = speed * (0.58 + Math.random() * 0.78);
      if (",;".includes(ch)) delta += 130;
      else if (".!?".includes(ch)) delta += 210;
      else if (ch === "\n") delta += 110;
      acc += delta;
    }

    const t0 = performance.now();
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const elapsed = performance.now() - t0;
      while (i < full.length && times[i] <= elapsed) i += 1;
      setCount(i);
      if (i >= full.length) {
        setDone(true);
        doneRef.current?.();
        return;
      }
      timer = setTimeout(tick, Math.max(12, times[i] - elapsed));
    };
    timer = setTimeout(tick, 90);
    return () => clearTimeout(timer);
  }, [shouldStart, full, speed]);

  const renderSlice = (limit: number) => {
    let used = 0;
    return resolvedSegments.map((seg, idx) => {
      const take = Math.max(0, Math.min(seg.text.length, limit - used));
      used += seg.text.length;
      if (take === 0) return null;
      return (
        <span
          key={idx}
          className={cn(
            seg.bold ? "font-extrabold" : "",
            seg.className
          )}
        >
          {seg.text.slice(0, take)}
        </span>
      );
    });
  };

  const showCaret = shouldStart && (!done || keepCaret);

  return (
    <div ref={ref} className="w-full">
      <Tag
        className={cn("relative whitespace-pre-line break-words", className)}
        aria-label={full}
      >
        <span aria-hidden className="invisible block select-none">
          {resolvedSegments.map((seg, idx) => (
            <span key={idx} className={cn(seg.bold ? "font-extrabold" : "", seg.className)}>
              {seg.text}
            </span>
          ))}
        </span>
        <span aria-hidden className="absolute inset-0 block">
          {renderSlice(count)}
          {showCaret && <span className="rp-caret" />}
        </span>
      </Tag>
    </div>
  );
}
