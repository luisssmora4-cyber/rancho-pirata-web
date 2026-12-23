import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  t: number;
}

/**
 * skyleen77/backgrounds-topography (Mobile-first, Touch-Only):
 * - Fondo blanco limpio (#FAFBFB) con líneas topográficas sutiles (baja opacidad para máxima legibilidad)
 * - Sigue únicamente donde tocas/apuntas (CERO movimiento por scroll, pensado 100% para teléfono)
 * - Al tocar libera una onda concéntrica suave sin interferir nunca con el scroll táctil
 */
export function TopographyBackground() {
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
      y: height * 0.45,
      tx: width * 0.5,
      ty: height * 0.45,
      active: false,
      strength: 0,
    };

    const ripples: Ripple[] = [];

    const updateTarget = (x: number, y: number, dropRipple = false) => {
      pointer.tx = x;
      pointer.ty = y;
      pointer.active = true;
      if (dropRipple) {
        ripples.push({ x, y, t: performance.now() });
        if (ripples.length > 4) ripples.shift();
      }
    };

    const onPointerMove = (e: PointerEvent) => updateTarget(e.clientX, e.clientY, false);
    const onPointerDown = (e: PointerEvent) => updateTarget(e.clientX, e.clientY, true);
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) updateTarget(e.touches[0].clientX, e.touches[0].clientY, true);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updateTarget(e.touches[0].clientX, e.touches[0].clientY, false);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    let rafId = 0;
    const lineCount = 17;

    const render = (now: number) => {
      const time = now * 0.00042;
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      const targetStrength = pointer.active ? 1 : 0.14;
      pointer.strength += (targetStrength - pointer.strength) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const spacing = (height + 120) / lineCount;
      const stepX = 18;

      for (let i = 0; i < lineCount; i++) {
        const baseY = i * spacing - 40;
        const isMajor = i % 3 === 0;
        ctx.beginPath();

        for (let x = -20; x <= width + 20; x += stepX) {
          const wave =
            Math.sin(x * 0.009 + i * 0.62 + time) * 14 +
            Math.cos(x * 0.015 - i * 0.38 + time * 0.75) * 8;

          let y = baseY + wave;

          // Subtle topographic contour lift under touch/pointer ONLY (no scroll jump!)
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 165) {
            const influence = Math.cos((dist / 165) * (Math.PI * 0.5));
            y -= influence * influence * 24 * pointer.strength;
          }

          // Outward water ripple on tap
          for (let r = ripples.length - 1; r >= 0; r--) {
            const rp = ripples[r];
            const age = (now - rp.t) / 1000;
            if (age > 1.45) {
              ripples.splice(r, 1);
              continue;
            }
            const rDist = Math.hypot(x - rp.x, y - rp.y);
            const ringRadius = age * 215;
            const diff = Math.abs(rDist - ringRadius);
            if (diff < 42) {
              const decay = (1 - age / 1.45) * Math.cos((diff / 42) * (Math.PI * 0.5));
              y += Math.sin((rDist - ringRadius) * 0.16) * 9 * decay;
            }
          }

          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Calm, low-contrast opacity so typography is ALWAYS crisp and legible
        ctx.strokeStyle = isMajor
          ? "rgba(15, 125, 139, 0.085)"
          : "rgba(17, 75, 84, 0.048)";
        ctx.lineWidth = isMajor ? 1.15 : 0.85;
        ctx.stroke();
      }

      // Gentle island contour ellipses
      const rings = [
        { cx: width * 0.18, cy: height * 0.28, rx: 80, ry: 48, rot: -0.22 },
        { cx: width * 0.84, cy: height * 0.72, rx: 88, ry: 52, rot: 0.32 },
      ];
      for (const ring of rings) {
        for (let k = 0; k < 3; k++) {
          const scale = 1 - k * 0.25;
          ctx.beginPath();
          ctx.ellipse(
            ring.cx + Math.sin(time + k) * 2.5,
            ring.cy,
            ring.rx * scale,
            ring.ry * scale,
            ring.rot,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = "rgba(15, 125, 139, 0.055)";
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
