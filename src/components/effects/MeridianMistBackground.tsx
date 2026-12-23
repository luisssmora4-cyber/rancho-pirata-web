import { useEffect, useRef } from "react";

interface MistRing {
  x: number;
  y: number;
  t: number;
}

/**
 * kedhareswer/meridian-mist (Mobile-first, Touch-Only):
 * - Fondo de malla respirante azul glaciar / turquesa Los Roques sobre base clara
 * - Guías cartográficas y círculos finísimos tipo brújula con grano editorial sutil
 * - El halo luminoso sigue donde tocas y cada toque deja caer un anillo en la neblina
 * - Sin movimiento por scroll y con opacidad suave para lectura perfecta
 */
export function MeridianMistBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = {
      x: width * 0.5,
      y: height * 0.38,
      tx: width * 0.5,
      ty: height * 0.38,
    };
    const rings: MistRing[] = [];

    const onMove = (x: number, y: number, tap = false) => {
      pointer.tx = x;
      pointer.ty = y;
      if (tap) {
        rings.push({ x, y, t: performance.now() });
        if (rings.length > 4) rings.shift();
      }
    };

    const handlePM = (e: PointerEvent) => onMove(e.clientX, e.clientY, false);
    const handlePD = (e: PointerEvent) => onMove(e.clientX, e.clientY, true);
    const handleTS = (e: TouchEvent) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY, true);
    };
    const handleTM = (e: TouchEvent) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY, false);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePM, { passive: true });
    window.addEventListener("pointerdown", handlePD, { passive: true });
    window.addEventListener("touchstart", handleTS, { passive: true });
    window.addEventListener("touchmove", handleTM, { passive: true });

    let rafId = 0;

    const render = (now: number) => {
      const t = now * 0.0005;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      // Soft glacier-white base
      ctx.fillStyle = "#F5FAFB";
      ctx.fillRect(0, 0, width, height);

      // Breathing glacier-blue & Los Roques mist blobs
      const blobs = [
        {
          x: width * 0.24 + Math.sin(t) * 28,
          y: height * 0.24 + Math.cos(t * 0.8) * 24,
          r: Math.max(width, height) * 0.52,
          c0: "rgba(116, 199, 210, 0.24)",
          c1: "rgba(116, 199, 210, 0)",
        },
        {
          x: width * 0.82 + Math.cos(t * 0.9) * 26,
          y: height * 0.68 + Math.sin(t * 0.7) * 28,
          r: Math.max(width, height) * 0.48,
          c0: "rgba(15, 125, 139, 0.14)",
          c1: "rgba(15, 125, 139, 0)",
        },
        {
          x: pointer.x,
          y: pointer.y,
          r: 230,
          c0: "rgba(116, 199, 210, 0.26)",
          c1: "rgba(116, 199, 210, 0)",
        },
      ];

      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c0);
        g.addColorStop(1, b.c1);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Hairline meridian drafting guides & orbital circles (very subtle!)
      const cx = width * 0.5;
      const cy = height * 0.48;
      ctx.save();
      ctx.strokeStyle = "rgba(15, 125, 139, 0.085)";
      ctx.lineWidth = 0.85;

      // Vertical & horizontal hairline meridians
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.stroke();

      // Concentric meridian circles
      [110, 195, 290].forEach((rad, i) => {
        ctx.beginPath();
        ctx.setLineDash(i === 1 ? [4, 6] : []);
        ctx.arc(cx, cy, rad + Math.sin(t + i) * 3, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Glint where touch/pointer crosses
      ctx.strokeStyle = "rgba(15, 125, 139, 0.14)";
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 18, 0, Math.PI * 2);
      ctx.stroke();

      // Tap ripple rings through the mist
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        const age = (now - ring.t) / 1000;
        if (age > 1.5) {
          rings.splice(i, 1);
          continue;
        }
        const radius = 16 + age * 195;
        const alpha = (1 - age / 1.5) * 0.28;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(15, 125, 139, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePM);
      window.removeEventListener("pointerdown", handlePD);
      window.removeEventListener("touchstart", handleTS);
      window.removeEventListener("touchmove", handleTM);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none"
      />
      {/* Ultra-fine editorial film grain overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
}
