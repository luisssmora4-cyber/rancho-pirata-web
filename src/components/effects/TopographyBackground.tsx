import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  t: number;
}

/**
 * Interactive full-bleed living topographic / bathymetric contour background
 * inspired by skyleen77/backgrounds-topography.
 * - Crisp white canvas (#FAFBFB) with calm legible contour opacity
 * - Smoothly rises into a contour hill following pointer / touch
 * - Ripples outward on tap while keeping scrolling 100% native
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
      y: height * 0.42,
      tx: width * 0.5,
      ty: height * 0.42,
      active: false,
      strength: 0,
    };

    const ripples: Ripple[] = [];

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
      ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (ripples.length > 4) ripples.shift();
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        pointer.tx = e.touches[0].clientX;
        pointer.ty = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    let rafId = 0;
    const lineCount = 19;

    const render = (now: number) => {
      const time = now * 0.00055;
      pointer.x += (pointer.tx - pointer.x) * 0.11;
      pointer.y += (pointer.ty - pointer.y) * 0.11;
      const targetStrength = pointer.active ? 1 : 0.22;
      pointer.strength += (targetStrength - pointer.strength) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Subtle living topographic wave lines across viewport
      const spacing = (height + 160) / lineCount;
      const stepX = 18;
      const scrollParallax = (window.scrollY || 0) * 0.14;

      for (let i = 0; i < lineCount; i++) {
        const baseY = ((i * spacing - (scrollParallax % spacing) + height + 160) % (height + 160)) - 80;
        const isMajor = i % 3 === 0;
        ctx.beginPath();

        for (let x = -20; x <= width + 20; x += stepX) {
          // Multi-harmonic bathymetric topography wave
          const wave =
            Math.sin(x * 0.0095 + i * 0.65 + time) * 16 +
            Math.cos(x * 0.017 - i * 0.42 + time * 0.8) * 9 +
            Math.sin((x + baseY) * 0.006 + time * 0.5) * 11;

          let y = baseY + wave;

          // Interactive contour hill following pointer / touch
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 175) {
            const influence = Math.cos((dist / 175) * (Math.PI * 0.5));
            const lift = influence * influence * 26 * pointer.strength;
            y -= lift;
          }

          // Outward water-ripple impulse on tap
          for (let r = ripples.length - 1; r >= 0; r--) {
            const rp = ripples[r];
            const age = (now - rp.t) / 1000;
            if (age > 1.5) {
              ripples.splice(r, 1);
              continue;
            }
            const rDist = Math.hypot(x - rp.x, y - rp.y);
            const ringRadius = age * 210;
            const diff = Math.abs(rDist - ringRadius);
            if (diff < 46) {
              const decay = (1 - age / 1.5) * Math.cos((diff / 46) * (Math.PI * 0.5));
              y += Math.sin((rDist - ringRadius) * 0.16) * 10 * decay;
            }
          }

          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isMajor
          ? "rgba(15, 125, 139, 0.145)"
          : "rgba(17, 75, 84, 0.085)";
        ctx.lineWidth = isMajor ? 1.25 : 0.95;
        ctx.stroke();
      }

      // Organic closed island contour rings in two calm zones
      const rings = [
        { cx: width * 0.18, cy: height * 0.26, rx: 86, ry: 52, rot: -0.25 },
        { cx: width * 0.84, cy: height * 0.68, rx: 94, ry: 58, rot: 0.35 },
      ];
      for (const ring of rings) {
        for (let k = 0; k < 3; k++) {
          const scale = 1 - k * 0.24;
          const wobble = Math.sin(time + k) * 3;
          ctx.beginPath();
          ctx.ellipse(
            ring.cx + wobble,
            ring.cy - (scrollParallax * 0.08) % 60,
            ring.rx * scale,
            ring.ry * scale,
            ring.rot,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = "rgba(15, 125, 139, 0.09)";
          ctx.lineWidth = 1;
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
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
      style={{ opacity: 0.95 }}
    />
  );
}
