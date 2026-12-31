import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Fish } from "lucide-react";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface PescaRippleSectionProps {
  lang: SiteLang;
}

/**
 * Sección 5 — La pesca (fiel a PAGINA WEB LOS ROQUES NUEVO.pdf página 5):
 * - Fotografía real a sangre completa (sin marcos) con el efecto de entrada de onda de agua
 *   inspirado en kedhareswer/water-ripple-carousel (no interactivo; aparece con el efecto cada vez
 *   que entras en scroll abajo o scroll arriba — Regla 15).
 * - Abajo izquierda: "La pesca" en P22 Da Vinci crema (#F9EFDE)
 * - Centro: texto informativo con TypewriterText rápido
 * - Derecha: botón blanco shiny invertido ("¡Reserva hoy! Hazlo") + cápsula coral con pez -> WhatsApp
 */
export function PescaRippleSection({ lang }: PescaRippleSectionProps) {
  const isEs = lang === "es";
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.22 });
  const [rippleKey, setRippleKey] = useState(0);

  useEffect(() => {
    if (isInView) {
      setRippleKey((k) => k + 1);
    }
  }, [isInView]);

  const fishingWaUrl = buildWhatsAppUrl(
    isEs
      ? "🎣 *RANCHO PIRATA · EXPERIENCIA DE PESCA EN LOS ROQUES*\n\n¡Hola equipo! Quiero reservar una jornada inolvidable de pesca en Los Roques.\n\n📅 Fechas aproximadas:\n👥 Pescadores:\n🎯 Nivel (principiante / experto):"
      : "🎣 *RANCHO PIRATA · LOS ROQUES FISHING EXPERIENCE*\n\nHello team! I'd love to book an unforgettable fishing day in Los Roques.\n\n📅 Estimated dates:\n👥 Anglers:\n🎯 Skill level (beginner / experienced):"
  );

  return (
    <section
      ref={sectionRef}
      id="la-pesca"
      className="relative h-[78svh] min-h-[540px] lg:h-[88svh] lg:max-h-[840px] w-full overflow-hidden bg-[#0C1728]"
    >
      {/* Inline SVG Water Ripple Refraction Filter (non-interactive entrance wave, replays on scroll up/down!) */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter
            id={`rp-water-ripple-${uid}-${rippleKey}`}
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.026"
              numOctaves="2"
              seed={(rippleKey % 9) + 1}
              result="rippleNoise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.036 0.048;0.022 0.030;0.008 0.012;0.001 0.001"
                keyTimes="0;0.38;0.74;1"
                dur="1.45s"
                begin="0s"
                fill="freeze"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="rippleNoise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                values="52;28;10;0"
                keyTimes="0;0.36;0.72;1"
                dur="1.45s"
                begin="0s"
                fill="freeze"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>

      {/* Full-bleed Fishing Photo emerging smoothly through water ripple refraction */}
      <motion.div
        key={`photo-${rippleKey}`}
        initial={{ opacity: 0.35, scale: 1.08 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 1.06 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="./assets/new/pesca-hero-new.jpg"
          alt={isEs ? "Pescadores y barracuda en Los Roques" : "Anglers holding barracuda in Los Roques"}
          loading="eager"
          style={
            isInView
              ? { filter: `url(#rp-water-ripple-${uid}-${rippleKey})` }
              : undefined
          }
          className="h-full w-full object-cover object-[50%_28%]"
        />
      </motion.div>

      {/* Expanding Concentric Water Ripple Rings sweeping outward on entrance (non-interactive) */}
      {isInView && (
        <div
          key={`rings-${rippleKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
        >
          {[0, 0.18, 0.36].map((delay, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0.15, opacity: 0.65 }}
              animate={{ scale: 3.1, opacity: 0 }}
              transition={{ duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-[360px] w-[360px] rounded-full border-2 border-white/60 shadow-[0_0_40px_rgba(255,255,255,0.35),inset_0_0_32px_rgba(116,199,210,0.35)]"
            />
          ))}
        </div>
      )}

      {/* Clean Bottom Gradient Scrim ONLY along bottom bar for razor-sharp typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[52%] sm:h-[42%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,23,40,0) 0%, rgba(12,23,40,0.45) 55%, rgba(12,23,40,0.88) 100%)",
        }}
      />

      {/* Exact Bottom 3-Column Composition matching nuevo_p05.png */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 sm:px-10 lg:px-14 pb-8 sm:pb-10 lg:pb-12">
        <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row items-start lg:items-end justify-between gap-6 lg:gap-10">
          {/* Left: "La pesca" in P22 Da Vinci Script */}
          <motion.h2
            initial={false}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-davinci text-[72px] sm:text-[96px] lg:text-[118px] leading-[0.72] font-normal text-[#F9EFDE] drop-shadow-[0_6px_24px_rgba(0,0,0,0.48)] select-none shrink-0"
          >
            {isEs ? "La pesca" : "Fishing"}
          </motion.h2>

          {/* Center: Fast Typewriter Fishing Copy */}
          <div className="max-w-[440px] lg:pb-2">
            <TypewriterText
              text={
                isEs
                  ? "Vive una experiencia inolvidable **de pesca en Los Roques, sin importar tu nivel de experiencia.**"
                  : "Live an unforgettable **fishing experience in Los Roques, regardless of your skill level.**"
              }
              active={isInView}
              className="text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.45] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
              boldClassName="font-bold text-white"
              mutedClassName="font-light text-white/88"
              delayMs={260}
            />
          </div>

          {/* Right: Inverted White HyperShinyButton + Flame Orange Fish Icon Badge -> WhatsApp */}
          <div className="lg:pb-2 shrink-0">
            <HyperShinyButton
              variant="light"
              href={fishingWaUrl}
              target="_blank"
              sideIcon={<Fish className="h-[18px] w-[18px] text-white stroke-[2.1]" />}
              sideIconClassName="bg-[#F63218] text-white shadow-[0_8px_22px_rgba(246,50,24,0.4)]"
              sideIconLabel={isEs ? "Reservar pesca por WhatsApp" : "Book fishing via WhatsApp"}
              sideIconHref={fishingWaUrl}
            >
              {isEs ? "¡Reserva hoy! Hazlo" : "Book today! Let's go"}
            </HyperShinyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
