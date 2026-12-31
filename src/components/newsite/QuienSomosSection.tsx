import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Compass, Shield, Waves, Wind, X } from "lucide-react";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { PdfPhotoIcon, PdfSlantedQuotes } from "./PdfExactIcons";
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
 * Sección 2 — ¿Quién somos? (100% FIEL a p02_4x.png):
 * - Fondo degradado amarillo cálido con el ANCLA agrandada HORIZONTALMENTE cubriendo toda la página
 * - Diagramación exacta del PDF: "¿Quién / somos?" centrado a la izquierda + botón negro con ícono exacto
 *   en cápsula crema superpuesta debajo; a la derecha comillas inclinadas SF Pro exactas (sin comillas serif)
 *   + dos párrafos con exactamente las mismas palabras y contraste SF Pro Medium / Thin
 * - Marquesina derecha->izquierda en blanco y negro ("PATROCINANTES") que pausa y agranda al pasar cursor/presionar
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

  // Exact verbatim copy & bold/thin contrast from PAGINA WEB LOS ROQUES NUEVO.pdf Page 2
  const paragraph1 = isEs
    ? "**El mar es nuestra casa. La aventura, nuestra esencia.** En Rancho Pirata somos un equipo apasionado por el mar, especializados en crear experiencias únicas en el **archipiélago de Los Roques, Venezuela.**"
    : "**The sea is our home. Adventure, our essence.** At Rancho Pirata we are a team passionate about the ocean, specialized in creating unique experiences in the **Los Roques archipelago, Venezuela.**";

  const paragraph2 = isEs
    ? "**Diseñamos viajes personalizados** que combinan **hospedaje, lanchas, kite y snorkel; además de atender todo tu vuelo.** Nos **encargamos de coordinar cada detalle** para que disfrutes **a tu ritmo, con libertad y tranquilidad.**"
    : "**We design personalized trips** combining **stays, boats, kite and snorkel; plus managing your entire flight.** We **handle every detail** so you enjoy **at your own pace, with freedom and peace of mind.**";

  const sponsorLabel = isEs ? "PATROCINANTES" : "SPONSORS";

  return (
    <section
      ref={sectionRef}
      id="quienes-somos"
      className="relative w-full overflow-hidden py-14 sm:py-20 lg:py-24"
      style={{
        background:
          "linear-gradient(108deg, #FFF7DC 0%, #FDE8A6 38%, #F9D977 100%)",
      }}
    >
      {/* Enlarged HORIZONTAL Anchor Watermark spanning across the entire page just like p02_4x.png! */}
      <img
        src="./assets/new/watermark-anchor-soft.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[48%] top-[52%] -translate-x-1/2 -translate-y-1/2 -rotate-[76deg] w-[1150px] sm:w-[1480px] lg:w-[1780px] max-w-none opacity-42 select-none mix-blend-soft-light"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
        {/* Exact 2-column PDF diagram: Left ~35% centered heading+CTA · Right ~65% slanted quotes + 2 exact paragraphs */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.36fr_0.64fr] items-start gap-10 lg:gap-12">
          {/* LEFT COLUMN: "¿Quién / somos?" + Centered Button Below */}
          <div className="flex flex-col items-center lg:items-center text-center">
            <h2 className="text-[62px] sm:text-[84px] lg:text-[104px] leading-[0.90] tracking-[-0.045em] text-[#000000]">
              <span className="block">
                <VariableWeightText
                  text={isEs ? "¿Quién" : "Who"}
                  active={isInView}
                  boldWeight={800}
                  thinWeight={200}
                />
              </span>
              <span className="block">
                <VariableWeightText
                  text={isEs ? "somos?" : "are we?"}
                  active={isInView}
                  boldWeight={800}
                  thinWeight={200}
                  staggerMs={30}
                />
              </span>
            </h2>

            <div className="mt-8 sm:mt-11">
              <HyperShinyButton
                variant="dark"
                onClick={() => setVideoOpen(true)}
                sideIcon={<PdfPhotoIcon className="h-[21px] w-[21px] text-[#0C1728]" />}
                sideIconClassName="bg-[#F9EFDE] border border-[#0C1728]/10"
                sideIconLabel={isEs ? "Ver video experiencia" : "Watch experience video"}
                sideIconOnClick={() => setVideoOpen(true)}
              >
                {isEs ? "Vive la experiencia, de cerca" : "Live the experience up close"}
              </HyperShinyButton>
            </div>
          </div>

          {/* RIGHT COLUMN: Exact SF Pro Slanted Block Quotes + Fast Typewriter Editorial Copy */}
          <div className="relative pt-3 sm:pt-5 lg:pt-7 pl-9 sm:pl-12 pr-2">
            {/* Exact Slanted SF Pro Opening Quote matching p2_quotes_top.png */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                isInView
                  ? { opacity: 0.78, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.5, y: -10 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-0 top-1 sm:top-2 lg:top-4 text-[#2C2523] select-none"
            >
              <PdfSlantedQuotes className="h-6 w-7 sm:h-7 sm:w-8" />
            </motion.div>

            <div className="space-y-6 sm:space-y-7 text-[18px] sm:text-[22px] lg:text-[25.5px] leading-[1.36] tracking-[-0.02em] text-[#000000]">
              <TypewriterText
                text={paragraph1}
                active={isInView}
                boldClassName="font-medium text-[#000000]"
                mutedClassName="font-extralight text-[#000000]/82"
                delayMs={100}
              />

              <div className="relative">
                <TypewriterText
                  text={paragraph2}
                  active={isInView}
                  boldClassName="font-medium text-[#000000]"
                  mutedClassName="font-extralight text-[#000000]/82"
                  delayMs={820}
                />

                {/* Exact Slanted SF Pro Closing Quote positioned cleanly at end of second paragraph */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    isInView
                      ? { opacity: 0.78, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.5, y: 10 }
                  }
                  transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none inline-block ml-3 -mt-2 text-[#2C2523] select-none align-middle"
                >
                  <PdfSlantedQuotes className="h-5 w-6 sm:h-6 sm:w-7" />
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
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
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
                    opacity: isHighlighted ? 0.96 : 0.56,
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

      {/* Frameless Adaptive Fullscreen Video Modal -> Vrin Pace Launchv3.mov */}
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
