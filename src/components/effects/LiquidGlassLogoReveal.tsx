import { useId, useState } from "react";
import { motion } from "framer-motion";

interface LiquidGlassLogoRevealProps {
  /** True while at top of Hero (big & centered); smoothly hides when docked top-left */
  visible: boolean;
  onReplay?: () => void;
}

/**
 * shepovalovdenis/liquid-glass-logo-reveal (SIN el cuadrado, duración extendida ~3.4 s):
 * - Efecto de agua pausado y envolvente al entrar en la portada:
 *   3 ondas concéntricas escalonadas, refracción líquida prolongada (3.2 s) y brillo
 *   cromático marino que revela el logo oficial puro de Rancho Pirata sin ninguna caja detrás.
 * - Al tocarlo vuelve a reproducir el efecto completo.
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
          : { opacity: 0, scale: 0.36, y: -190, x: -135 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="relative z-20 flex flex-col items-center justify-center select-none"
    >
      {/* Inline SVG liquid refraction filter — extended 3.2s ripple settling */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`rp-liquid-${uid}-${playKey}`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.024 0.038"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.052 0.072;0.028 0.04;0.012 0.016;0.002 0.002"
                keyTimes="0;0.35;0.72;1"
                dur="3.2s"
                begin="0s"
                fill="freeze"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                values="44;26;11;0"
                keyTimes="0;0.38;0.74;1"
                dur="3.2s"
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
        {/* 3 Staggered Expanding Water Droplet Refraction Rings (NO square box!) */}
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.12, opacity: 0.92 }}
          animate={{ scale: 2.75, opacity: 0 }}
          transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-28 w-28 lg:h-36 lg:w-36 rounded-full border-2 border-[#C8F4F9]/90 shadow-[0_0_28px_rgba(116,199,210,0.78)]"
        />
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.1, opacity: 0.8 }}
          animate={{ scale: 2.25, opacity: 0 }}
          transition={{ duration: 2.4, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-28 w-28 lg:h-36 lg:w-36 rounded-full border border-white/85"
          style={{
            boxShadow: "0 0 22px rgba(116,199,210,0.65), inset 0 0 22px rgba(255,255,255,0.45)",
          }}
        />
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.12, opacity: 0.65 }}
          animate={{ scale: 1.85, opacity: 0 }}
          transition={{ duration: 2.1, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-28 w-28 lg:h-36 lg:w-36 rounded-full border border-[#74C7D2]/85"
        />

        {/* Extended Aqua Chromatic Dispersion Halo behind the pure wordmark */}
        <motion.img
          aria-hidden="true"
          src="./assets/brand/logo-white.png"
          alt=""
          initial={{ opacity: 0, scale: 0.64, x: -9, filter: "blur(12px)" }}
          animate={{
            opacity: [0, 0.65, 0.35, 0],
            scale: [0.64, 1.07, 1.02, 1],
            x: [-9, 5, -2, 0],
            filter: ["blur(12px)", "blur(4px)", "blur(2px)", "blur(0px)"],
          }}
          transition={{ duration: 3.0, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-[106px] lg:h-[146px] w-auto object-contain"
          style={{
            filter:
              "drop-shadow(4px 0 8px rgba(116,199,210,0.92)) drop-shadow(-4px 0 8px rgba(255,255,255,0.85))",
          }}
        />

        {/* Pure Official Rancho Pirata Wordmark with Slow Liquid Water Emergence */}
        <motion.img
          src="./assets/brand/logo-white.png"
          alt="Rancho Pirata Los Roques"
          initial={{ opacity: 0, scale: 0.58, filter: "blur(14px)" }}
          animate={{
            opacity: [0, 0.45, 0.88, 1],
            scale: [0.58, 0.88, 1.03, 1],
            filter: ["blur(14px)", "blur(6px)", "blur(1.5px)", "blur(0px)"],
          }}
          transition={{ duration: 2.9, times: [0, 0.35, 0.72, 1], ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 h-[106px] lg:h-[146px] w-auto object-contain drop-shadow-[0_6px_26px_rgba(7,35,41,0.58)]"
          style={{ filter: `url(#rp-liquid-${uid}-${playKey})` }}
        />
      </button>
    </motion.div>
  );
}
