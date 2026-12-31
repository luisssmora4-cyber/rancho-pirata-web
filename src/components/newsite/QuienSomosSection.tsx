import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Compass, Image as ImageIcon, Shield, Waves, Wind, X } from "lucide-react";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import type { SiteLang } from "./AdaptiveNotchNav";

interface QuienSomosSectionProps {
  lang: SiteLang;
}

const SPONSOR_SLOTS = [
  { id: "sp-1", icon: Compass },
  { id: "sp-2", icon: Waves },
  { id: "sp-3", icon: Wind },
  { id: "sp-4", icon: Shield },
  { id: "sp-5", icon: Compass },
  { id: "sp-6", icon: Waves },
];

/**
 * Sección 2 — ¿Quién somos? (fiel a PAGINA WEB LOS ROQUES NUEVO.pdf página 2):
 * - Degradado amarillo tropical suave con marca de agua gigante del ancla pirata
 * - Título "¿Quién somos?" con animación fino -> grueso y afinado bajo cursor/dedo (Regla 13)
 * - Comillas animadas + texto exacto con TypewriterText rápido y contraste negrita/fino (Regla 2)
 * - Botón "Vive la experiencia, de cerca" -> abre Vrin Pace Launchv3.mov sin marcos adaptado a PC o móvil
 * - Franja de patrocinantes moviéndose de derecha a izquierda en blanco y negro; al pasar cursor/presionar pausa y agranda
 */
export function QuienSomosSection({ lang }: QuienSomosSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const [videoOpen, setVideoOpen] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [activeSponsor, setActiveSponsor] = useState<string | null>(null);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  const paragraph1 = isEs
    ? "**El mar es nuestra casa. La aventura, nuestra esencia.** En Rancho Pirata somos un equipo apasionado por el mar, especializados en crear experiencias únicas en el **archipiélago de Los Roques, Venezuela.**"
    : "**The sea is our home. Adventure, our essence.** At Rancho Pirata we are a team passionate about the ocean, crafting one-of-a-kind experiences across the **Los Roques Archipelago, Venezuela.**";

  const paragraph2 = isEs
    ? "**Diseñamos viajes personalizados** que combinan **hospedaje, lanchas, kite y snorkel; además de atender todo tu vuelo.** Nos **encargamos de coordinar cada detalle** para que disfrutes **a tu ritmo, con libertad y tranquilidad.**"
    : "**We design tailored trips** combining **boutique stays, private boats, kiteboarding and snorkeling—plus coordinating your flights.** We **handle every detail** so you enjoy **at your own pace, with freedom and peace of mind.**";

  const sponsorLabel = isEs ? "PATROCINANTES" : "SPONSORS";

  return (
    <section
      ref={sectionRef}
      id="quienes-somos"
      className="relative w-full overflow-hidden py-16 sm:py-24 lg:py-28"
      style={{
        background:
          "linear-gradient(118deg, #FFF7DC 0%, #FEEBA9 42%, #F9D672 100%)",
      }}
    >
      {/* Subtle Giant Anchor Watermark from NUEVA PAGINA WEB folder */}
      <img
        src="./assets/new/watermark-anchor-soft.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[760px] lg:w-[920px] max-w-none opacity-38 select-none mix-blend-soft-light"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] items-center gap-12 lg:gap-16">
          {/* LEFT COLUMN: Title + "Vive la experiencia, de cerca" Button */}
          <div className="flex flex-col items-start">
            <h2 className="text-[58px] sm:text-[78px] lg:text-[98px] leading-[0.94] tracking-[-0.04em] text-[#0C1728]">
              <VariableWeightText
                text={isEs ? "¿Quién" : "Who"}
                active={isInView}
                boldWeight={800}
                thinWeight={200}
              />
              <br />
              <VariableWeightText
                text={isEs ? "somos?" : "are we?"}
                active={isInView}
                boldWeight={800}
                thinWeight={200}
                staggerMs={30}
              />
            </h2>

            <div className="mt-8 sm:mt-10">
              <HyperShinyButton
                variant="dark"
                onClick={() => setVideoOpen(true)}
                sideIcon={<ImageIcon className="h-[18px] w-[18px] text-[#0C1728] stroke-[1.9]" />}
                sideIconClassName="bg-white/95 border border-[#0C1728]/15"
                sideIconLabel={isEs ? "Ver video experiencia" : "Watch experience video"}
                sideIconOnClick={() => setVideoOpen(true)}
              >
                {isEs ? "Vive la experiencia, de cerca" : "Live the experience up close"}
              </HyperShinyButton>
            </div>
          </div>

          {/* RIGHT COLUMN: Animated Quotes + Fast Typewriter Editorial Copy */}
          <div className="relative pl-6 sm:pl-9 pr-4">
            {/* Opening Quotation Mark */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={
                isInView
                  ? { opacity: 0.72, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.5, y: -12 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -left-1 sm:left-0 -top-4 sm:-top-5 font-serif text-[52px] sm:text-[66px] leading-none font-black text-[#0C1728] select-none"
            >
              “
            </motion.span>

            <div className="space-y-6 text-[18px] sm:text-[22px] lg:text-[25px] leading-[1.42] tracking-[-0.015em] text-[#0C1728]">
              <TypewriterText
                text={paragraph1}
                active={isInView}
                boldClassName="font-semibold text-[#0C1728]"
                mutedClassName="font-light text-[#0C1728]/68"
                delayMs={120}
              />

              <div className="relative">
                <TypewriterText
                  text={paragraph2}
                  active={isInView}
                  boldClassName="font-semibold text-[#0C1728]"
                  mutedClassName="font-light text-[#0C1728]/68"
                  delayMs={950}
                />

                {/* Closing Quotation Mark */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    isInView
                      ? { opacity: 0.72, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.5, y: 12 }
                  }
                  transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none inline-block ml-2 align-bottom font-serif text-[46px] sm:text-[58px] leading-[0.55] font-black text-[#0C1728] select-none"
                >
                  ”
                </motion.span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM MARQUEE: Monochrome Sponsors Moving Right-to-Left (Pauses & Scales on Hover/Press) */}
        <div
          className="rp-sponsor-marquee relative mt-14 sm:mt-20 overflow-hidden py-3"
          data-paused={marqueePaused ? "true" : "false"}
          onTouchStart={() => setMarqueePaused(true)}
          onTouchEnd={() => {
            setMarqueePaused(false);
            setActiveSponsor(null);
          }}
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <div className="rp-sponsor-track items-center gap-12 sm:gap-16">
            {[...SPONSOR_SLOTS, ...SPONSOR_SLOTS].map((slot, idx) => {
              const Icon = slot.icon;
              const key = `${slot.id}-${idx}`;
              const isHighlighted = activeSponsor === key;

              return (
                <div
                  key={key}
                  onMouseEnter={() => setActiveSponsor(key)}
                  onMouseLeave={() => setActiveSponsor(null)}
                  onTouchStart={() => setActiveSponsor(key)}
                  className="flex items-center gap-2.5 px-2 py-1 grayscale cursor-pointer select-none transition-all duration-300"
                  style={{
                    transform: isHighlighted ? "scale(1.16)" : "scale(1)",
                    opacity: isHighlighted ? 0.95 : 0.56,
                  }}
                >
                  <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#0C1728]/55 bg-[#0C1728]/8 text-[#0C1728]">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2]" />
                  </span>
                  <span className="text-[12.5px] sm:text-[14px] font-bold uppercase tracking-[0.2em] text-[#0C1728] whitespace-nowrap">
                    {sponsorLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Frameless Adaptive Fullscreen Video Modal -> Vrin Pace Launchv3.mov (returns to exact scroll pos!) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {videoOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Rancho Pirata · Vrin Pace Launchv3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setVideoOpen(false)}
                className="fixed inset-0 z-[130] flex items-center justify-center bg-black/95 backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label={isEs ? "Cerrar video" : "Close video"}
                  className="fixed top-5 right-5 z-[140] flex h-11 w-11 items-center justify-center rounded-full bg-white/16 text-white backdrop-blur-xl hover:bg-white/28 cursor-pointer transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Pure frameless video adapted cleanly to viewport (portrait fills mobile, fits crisp on PC) */}
                <motion.video
                  src="./assets/video/hero-home.mp4"
                  poster="./assets/video/poster-home.jpg"
                  autoPlay
                  controls
                  playsInline
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="h-full w-full sm:h-[94vh] sm:w-auto max-w-full object-cover sm:object-contain bg-black"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
