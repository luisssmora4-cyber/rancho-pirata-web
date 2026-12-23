import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  t: number;
}

/**
 * skyleen77/backgrounds-topography (Living Topographic Contour Map · Touch-Only):
 * - True marching-squares topographic elevation isolines on clean white (#FAFBFB)
 * - Living island contours that smoothly rise into a topographic hill under touch/cursor
 * - Outward concentric contour ripples on tap/click
 * - Controlled subtle opacity so typography and photos always read crystal clear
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
    let cols = 0;
    let rows = 0;
    let cell = 20;
    let field = new Float32Array(0);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cell = width < 640 ? 18 : 24;
      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      field = new Float32Array(cols * rows);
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

    // Marching-squares edge segment lookup table (edges: 0=top, 1=right, 2=bottom, 3=left)
    const SEGMENTS: number[][][] = [
      [],
      [[3, 2]],
      [[2, 1]],
      [[3, 1]],
      [[0, 1]],
      [[0, 3], [2, 1]],
      [[0, 2]],
      [[0, 3]],
      [[0, 3]],
      [[0, 2]],
      [[0, 1], [3, 2]],
      [[0, 1]],
      [[3, 1]],
      [[2, 1]],
      [[3, 2]],
      [],
    ];

    const LEVELS = [-0.62, -0.44, -0.26, -0.08, 0.1, 0.28, 0.46, 0.64, 0.82, 1.0];

    let rafId = 0;

    const render = (now: number) => {
      const t = now * 0.00028;
      pointer.x += (pointer.tx - pointer.x) * 0.11;
      pointer.y += (pointer.ty - pointer.y) * 0.11;
      const targetStrength = pointer.active ? 1 : 0.18;
      pointer.strength += (targetStrength - pointer.strength) * 0.06;

      // Prune expired ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        if ((now - ripples[r].t) > 1700) ripples.splice(r, 1);
      }

      const hillRadius = width < 640 ? 135 : 185;
      const invTwoSigma2 = 1 / (2 * hillRadius * hillRadius);
      const scaleFreq = width < 640 ? 0.0072 : 0.0052;

      // 1. Evaluate living topographic elevation field (zero scroll offset!)
      for (let j = 0; j < rows; j++) {
        const y = (j - 0.5) * cell;
        const ny = y * scaleFreq;
        const rowOffset = j * cols;

        for (let i = 0; i < cols; i++) {
          const x = (i - 0.5) * cell;
          const nx = x * scaleFreq;

          // Organic multi-peak archipelago contour terrain
          let h =
            Math.sin(nx * 1.15 + t) * Math.cos(ny * 1.05 - t * 0.72) * 0.58 +
            Math.sin(nx * 2.1 - ny * 1.65 + t * 0.88) * 0.28 +
            Math.cos(nx * 0.65 + ny * 2.25 - t * 0.52) * 0.22;

          // Rise smoothly into a topographic hill directly under touch/cursor
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < hillRadius * hillRadius * 5.2) {
            h += 0.85 * pointer.strength * Math.exp(-d2 * invTwoSigma2);
          }

          // Outward contour ripples on tap/click
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const age = (now - rp.t) / 1000;
            const rd = Math.hypot(x - rp.x, y - rp.y);
            const ring = age * 235;
            const diff = Math.abs(rd - ring);
            if (diff < 64) {
              const env = (1 - age / 1.7) * Math.cos((diff / 64) * (Math.PI * 0.5));
              h += Math.sin((rd - ring) * 0.11) * 0.34 * env;
            }
          }

          field[rowOffset + i] = h;
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 2. Trace isolines via Marching Squares (controlled subtle opacity so text stays ultra-legible)
      for (let l = 0; l < LEVELS.length; l++) {
        const threshold = LEVELS[l];
        const isMajor = l % 3 === 0;
        ctx.beginPath();

        for (let j = 0; j < rows - 1; j++) {
          const y0 = (j - 0.5) * cell;
          const y1 = y0 + cell;
          const r0 = j * cols;
          const r1 = (j + 1) * cols;

          for (let i = 0; i < cols - 1; i++) {
            const v0 = field[r0 + i]; // TL
            const v1 = field[r0 + i + 1]; // TR
            const v2 = field[r1 + i + 1]; // BR
            const v3 = field[r1 + i]; // BL

            const code =
              (v0 >= threshold ? 8 : 0) |
              (v1 >= threshold ? 4 : 0) |
              (v2 >= threshold ? 2 : 0) |
              (v3 >= threshold ? 1 : 0);

            if (code === 0 || code === 15) continue;

            const x0 = (i - 0.5) * cell;
            const x1 = x0 + cell;
            const segs = SEGMENTS[code];

            for (let s = 0; s < segs.length; s++) {
              const eA = segs[s][0];
              const eB = segs[s][1];

              let ax = x0;
              let ay = y0;
              if (eA === 0) {
                ax = x0 + ((threshold - v0) / (v1 - v0 || 1e-6)) * cell;
                ay = y0;
              } else if (eA === 1) {
                ax = x1;
                ay = y0 + ((threshold - v1) / (v2 - v1 || 1e-6)) * cell;
              } else if (eA === 2) {
                ax = x0 + ((threshold - v3) / (v2 - v3 || 1e-6)) * cell;
                ay = y1;
              } else {
                ax = x0;
                ay = y0 + ((threshold - v0) / (v3 - v0 || 1e-6)) * cell;
              }

              let bx = x0;
              let by = y0;
              if (eB === 0) {
                bx = x0 + ((threshold - v0) / (v1 - v0 || 1e-6)) * cell;
                by = y0;
              } else if (eB === 1) {
                bx = x1;
                by = y0 + ((threshold - v1) / (v2 - v1 || 1e-6)) * cell;
              } else if (eB === 2) {
                bx = x0 + ((threshold - v3) / (v2 - v3 || 1e-6)) * cell;
                by = y1;
              } else {
                bx = x0;
                by = y0 + ((threshold - v0) / (v3 - v0 || 1e-6)) * cell;
              }

              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
            }
          }
        }

        ctx.strokeStyle = isMajor
          ? "rgba(15, 125, 139, 0.11)"
          : "rgba(17, 75, 84, 0.058)";
        ctx.lineWidth = isMajor ? 1.15 : 0.8;
        ctx.stroke();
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
