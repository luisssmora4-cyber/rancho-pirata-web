import { useId, useState } from "react";
import { motion } from "framer-motion";

interface LiquidGlassLogoRevealProps {
  /** True while at top of Hero (big & centered); smoothly hides when docked top-left */
  visible: boolean;
  onReplay?: () => void;
}

/**
 * shepovalovdenis/liquid-glass-logo-reveal (SIN el cuadrado):
 * - Una gota de agua cae en el centro del video Hero, se expande en ondas de
 *   refracción líquida y dispersión cromática acuática, y revela el logo oficial
 *   puro de Rancho Pirata sin ninguna caja ni cuadrado detrás.
 * - Al tocarlo vuelve a reproducir el efecto de agua.
 */
export function LiquidGlassLogoReveal({ visible }: LiquidGlassLogoRevealProps) {
  const uid = useId().replace(/:/g, "");
  const [playKey, setPlayKey] = useState(0);

  return (
    <motion.div
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0, x: 0 }
          : { opacity: 0, scale: 0.38, y: -180, x: -135 }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="relative z-20 flex flex-col items-center justify-center select-none"
    >
      {/* Inline SVG liquid refraction filter (no square container!) */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`rp-liquid-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.022 0.036"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.045 0.065;0.014 0.02;0.002 0.002"
                dur="1.45s"
                begin="0s"
                fill="freeze"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                values="34;12;0"
                dur="1.45s"
                begin="0s"
                fill="freeze"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>

      <button
        key={playKey}
        type="button"
        onClick={() => setPlayKey((k) => k + 1)}
        aria-label="Rancho Pirata · Liquid Reveal"
        className="relative flex items-center justify-center p-2 cursor-pointer bg-transparent border-0"
      >
        {/* Expanding water droplet refraction rings (circular organic mist, ZERO square!) */}
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.15, opacity: 0.92 }}
          animate={{ scale: 2.25, opacity: 0 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-[#B8F1F8]/90 shadow-[0_0_26px_rgba(116,199,210,0.75)]"
        />
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.1, opacity: 0.78 }}
          animate={{ scale: 1.75, opacity: 0 }}
          transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-24 w-24 rounded-full border border-white/85"
          style={{
            boxShadow: "0 0 18px rgba(116,199,210,0.6), inset 0 0 18px rgba(255,255,255,0.45)",
          }}
        />

        {/* Subtle aqua chromatic dispersion glow right behind the pure wordmark */}
        <motion.img
          aria-hidden="true"
          src="./assets/brand/logo-white.png"
          alt=""
          initial={{ opacity: 0, scale: 0.72, x: -6, filter: "blur(8px)" }}
          animate={{ opacity: [0, 0.55, 0], scale: [0.72, 1.06, 1], x: [-6, 3, 0], filter: "blur(2px)" }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-[96px] w-auto object-contain opacity-40"
          style={{
            filter: "drop-shadow(3px 0 6px rgba(116,199,210,0.9)) drop-shadow(-3px 0 6px rgba(255,255,255,0.85))",
          }}
        />

        {/* Pure Official Rancho Pirata Wordmark with Liquid Water Reveal */}
        <motion.img
          src="./assets/brand/logo-white.png"
          alt="Rancho Pirata Los Roques"
          initial={{ opacity: 0, scale: 0.68, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 h-[96px] w-auto object-contain drop-shadow-[0_6px_26px_rgba(7,35,41,0.58)]"
          style={{ filter: `url(#rp-liquid-${uid})` }}
        />
      </button>
    </motion.div>
  );
}
