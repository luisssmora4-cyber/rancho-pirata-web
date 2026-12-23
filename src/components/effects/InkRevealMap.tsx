import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import type { Lang } from "./LiquidDockNavbar";

interface CayPin {
  id: string;
  name: string;
  x: string;
  y: string;
  timeEs: string;
  timeEn: string;
  descEs: string;
  descEn: string;
}

const CAY_PINS: CayPin[] = [
  {
    id: "gran-roque",
    name: "Gran Roque",
    x: "76%",
    y: "24%",
    timeEs: "Base · Pista y Posadas",
    timeEn: "Main Island · Airstrip & Inns",
    descEs: "Tu puerta de entrada al archipiélago y sede de nuestras 4 posadas boutique.",
    descEn: "Your gateway to the archipelago and home to our 4 curated boutique inns.",
  },
  {
    id: "francisqui",
    name: "Francisquí",
    x: "82%",
    y: "35%",
    timeEs: "10 min en lancha",
    timeEn: "10 min by boat",
    descEs: "Piscina natural de aguas turquesas, snorkel y sesiones de kite.",
    descEn: "Natural turquoise pool, snorkeling and kite sessions.",
  },
  {
    id: "crasqui",
    name: "Crasquí",
    x: "56%",
    y: "36%",
    timeEs: "20 min en lancha",
    timeEn: "20 min by boat",
    descEs: "Arena blanca serena y almuerzo de playa con toldo estrella VIP.",
    descEn: "Calm white sand beach and VIP star-canopy beach camp.",
  },
  {
    id: "cayo-de-agua",
    name: "Cayo de Agua",
    x: "16%",
    y: "66%",
    timeEs: "45 min en lancha",
    timeEn: "45 min by boat",
    descEs: "El banco de arena más icónico del Caribe rodeado de dos mares.",
    descEn: "The Caribbean's most iconic twin-sea sandbar.",
  },
];

interface InkRevealMapProps {
  lang: Lang;
}

/**
 * Página 2 — Mapa de Los Roques (aayush-duhan/ink-reveal):
 * - La imagen empieza deformada (filtro SVG turbulence/displacement)
 * - Una gota de agua turquesa revela progresivamente la imagen al hacer scroll
 * - Movimiento sutil del mar tipo toma aérea de noticias
 * - Imagen PNG completa de Los Roques + brújula original
 */
export function InkRevealMap({ lang }: InkRevealMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activePin, setActivePin] = useState<CayPin | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "center 48%"],
  });

  // Water-drop expanding clip circle + un-warping scale/blur as user scrolls
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.25, 0.65, 1],
    [
      "circle(7% at 50% 18%)",
      "circle(26% at 50% 42%)",
      "circle(58% at 50% 50%)",
      "circle(85% at 50% 50%)",
    ]
  );
  const warpScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.18, 1.06, 1]);
  const warpSkew = useTransform(scrollYProgress, [0, 0.5, 1], [-5, -1.5, 0]);
  const warpBlur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(7px)", "blur(2px)", "blur(0px)"]);
  const dropletY = useTransform(scrollYProgress, [0, 0.35], [-18, 36]);
  const dropletOpacity = useTransform(scrollYProgress, [0, 0.2, 0.42], [0.95, 0.9, 0]);
  const compassRotate = useTransform(scrollYProgress, [0, 1], [-22, 0]);

  return (
    <div ref={containerRef} className="relative w-full py-3">
      {/* Falling water drop that initiates the reveal */}
      <motion.div
        style={{ y: dropletY, opacity: dropletOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 flex flex-col items-center"
      >
        <div
          className="h-7 w-5 rounded-[50%_50%_50%_50%/62%_62%_38%_38%] shadow-[0_6px_18px_rgba(15,125,139,0.45)]"
          style={{
            background: "radial-gradient(circle at 35% 32%, #E6F6F8 0%, #74C7D2 42%, #0F7D8B 100%)",
          }}
        />
      </motion.div>

      {/* Revealed Full PNG Map Container */}
      <div className="relative mx-auto w-full px-1">
        <motion.div
          style={{
            clipPath,
            scale: warpScale,
            skewX: warpSkew,
            filter: warpBlur,
          }}
          className="relative w-full overflow-visible"
        >
          {/* Subtle aerial ocean motion (toma aérea de noticias) */}
          <div className="rp-sea-float relative w-full">
            <img
              src="./assets/images/map-los-roques.png"
              alt="Mapa PNG completo del Parque Nacional Archipiélago Los Roques"
              className="w-full h-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(15,125,139,0.22)]"
            />

            {/* Interactive Cay Pins */}
            {CAY_PINS.map((pin) => {
              const isSelected = activePin?.id === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActivePin(isSelected ? null : pin)}
                  style={{ left: pin.x, top: pin.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
                  aria-label={pin.name}
                >
                  <span className="absolute -inset-2 rounded-full bg-[#74C7D2]/45 animate-ping" />
                  <span
                    className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform ${
                      isSelected
                        ? "bg-[#0B343C] scale-125"
                        : "bg-[#0F7D8B] group-hover:scale-110"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Original Rancho Pirata Compass Rose preserved */}
        <motion.div
          style={{ rotate: compassRotate }}
          className="pointer-events-none absolute -top-5 right-1 z-20 h-[76px] w-[76px] rounded-full bg-white/80 p-1 shadow-[0_6px_18px_rgba(11,52,60,0.14)] backdrop-blur-sm"
        >
          <img
            src="./assets/images/compass-original.png"
            alt="Brújula original Rancho Pirata · Conciencia y Pertenencia"
            className="w-full h-full object-contain"
          />
        </motion.div>
      </div>

      {/* Selected Cay Popover Card */}
      <AnimatePresence mode="wait">
        {activePin && (
          <motion.div
            key={activePin.id}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            className="mx-3 mt-2 rounded-2xl border border-[#0F7D8B]/20 bg-white/88 px-4 py-3 text-left shadow-[0_10px_28px_rgba(11,52,60,0.12)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Navigation className="h-3.5 w-3.5 text-[#0F7D8B]" />
                <span className="text-[13.5px] font-extrabold text-[#0B343C]">
                  {activePin.name}
                </span>
              </div>
              <span className="rounded-full bg-[#E6F6F8] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F7D8B]">
                {lang === "es" ? activePin.timeEs : activePin.timeEn}
              </span>
            </div>
            <p className="mt-1 text-[12.5px] leading-snug text-[#4B656C]">
              {lang === "es" ? activePin.descEs : activePin.descEn}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Google Maps Link */}
      <div className="mt-2.5 flex justify-center">
        <a
          href="https://maps.google.com/?q=Parque+Nacional+Archipielago+de+Los+Roques+Venezuela"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#0F7D8B] border border-[#0F7D8B]/18 shadow-sm hover:bg-[#E6F6F8] transition-colors"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>
            {lang === "es"
              ? "Toca un cayo o abre Google Maps · Los Roques"
              : "Tap a cay or open Google Maps · Los Roques"}
          </span>
        </a>
      </div>
    </div>
  );
}
