import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { SwipeActionPill } from "./SwipeActionPill";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface UbicacionLanchaSectionProps {
  lang: SiteLang;
}

const GOOGLE_MAPS_LOS_ROQUES =
  "https://www.google.com/maps/place/Archipi%C3%A9lago+de+Los+Roques/@11.855,-66.755,11z";

function BoatSilhouetteIcon() {
  return (
    <svg
      viewBox="0 0 64 26"
      className="h-[18px] w-[42px] fill-current"
      aria-hidden="true"
    >
      <path d="M5 17.5C5 17.5 14 23 34 23C50 23 58 17.5 60 15.2C60.6 14.5 60.1 13.5 59.2 13.5H42.5L36.8 7.5H25L22.5 13.5H16L13.8 10.5H8.5L10.4 13.5H4.8C3.8 13.5 3.4 14.8 4.2 15.5L5 17.5ZM27 9.8H35.4L39.1 13.5H25.2L27 9.8Z" />
      <rect x="44" y="9.2" width="1.8" height="4.5" rx="0.8" />
    </svg>
  );
}

/**
 * Sección 3 — Ubicación y Lancha (fiel a PAGINA WEB LOS ROQUES NUEVO.pdf página 3):
 * - Izquierda (Navy #0C1728): título mixto SF Pro + P22 Da Vinci ("alquilar"), texto typewriter y
 *   botón deslizante estilo Media Kit ("Desliza. Alquila tu lancha") que abre WhatsApp con mensaje exclusivo.
 * - Derecha (Gris claro #ECECEC): texto typewriter + botón "¿Cómo llegar?" -> WhatsApp, ícono de ubicación
 *   azul cobalto (#0A32A0) -> Google Maps, y mapa 8K de Los Roques con efecto blur al entrar,
 *   lupa de aumento sobre la zona donde pasas el cursor (PC) o presionas (móvil) y click directo a Google Maps.
 */
export function UbicacionLanchaSection({ lang }: UbicacionLanchaSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const mapWrapRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.18 });

  const [lens, setLens] = useState<{
    active: boolean;
    x: number;
    y: number;
    pctX: number;
    pctY: number;
  }>({ active: false, x: 0, y: 0, pctX: 50, pctY: 50 });

  const boatWaUrl = buildWhatsAppUrl(
    isEs
      ? "⛵ *RANCHO PIRATA · ALQUILER DE LANCHA PRIVADA*\n\n¡Hola equipo! Deslicé desde la web porque quiero alquilar una lancha privada para explorar Los Roques a mi ritmo.\n\n📅 Fechas aproximadas:\n👥 Personas:\n🏝️ Cayos o plan que me interesa:"
      : "⛵ *RANCHO PIRATA · PRIVATE BOAT CHARTER*\n\nHello team! I swiped from your site because I'd love to charter a private boat and explore Los Roques at my own pace.\n\n📅 Estimated dates:\n👥 Guests:\n🏝️ Cays or plan I'm interested in:"
  );

  const howToGetWaUrl = buildWhatsAppUrl(
    isEs
      ? "✈️ *RANCHO PIRATA · CÓMO LLEGAR A LOS ROQUES*\n\n¡Hola! Me gustaría recibir asesoría sobre vuelos, traslados a Gran Roque y opciones de posadas adaptadas a mis fechas.\n\n📅 Fechas estimadas:\n👥 Viajeros:"
      : "✈️ *RANCHO PIRATA · HOW TO GET TO LOS ROQUES*\n\nHi! I'd love guidance on flights, transfers to Gran Roque, and boutique stays tailored to my dates.\n\n📅 Estimated dates:\n👥 Travelers:"
  );

  const handleBoatSwipeComplete = () => {
    window.open(boatWaUrl, "_blank", "noopener,noreferrer");
  };

  const updateMapLens = (clientX: number, clientY: number) => {
    const el = mapWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height));
    setLens({
      active: true,
      x,
      y,
      pctX: (x / Math.max(rect.width, 1)) * 100,
      pctY: (y / Math.max(rect.height, 1)) * 100,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="ubicacion-lancha"
      className="relative w-full bg-white py-5 sm:py-7 lg:py-8 px-3 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[0.39fr_0.61fr] gap-4 lg:gap-5">
        {/* LEFT DARK NAVY PANEL: Boat Charter + Draggable Swipe Pill */}
        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[32px] lg:rounded-[38px] bg-[#0C1728] px-7 sm:px-10 py-9 sm:py-11 lg:py-12 text-[#F9EFDE] min-h-[500px] lg:min-h-[650px]"
        >
          <div>
            {/* Mixed SF Pro + P22 Da Vinci Display Title matching nuevo_p03.png */}
            <h2 className="text-[46px] sm:text-[56px] lg:text-[62px] leading-[0.94] tracking-[-0.038em] text-[#F9EFDE]">
              <VariableWeightText
                text={isEs ? "Listo para" : "Ready to"}
                active={isInView}
                boldWeight={700}
                thinWeight={200}
              />
              <span className="block mt-0.5 sm:mt-0">
                <span className="font-davinci inline-block text-[60px] sm:text-[74px] lg:text-[82px] leading-[0.84] font-normal text-[#F9EFDE] pr-2.5 align-baseline">
                  {isEs ? "alquilar" : "charter"}
                </span>
                <VariableWeightText
                  text={isEs ? "tu" : "your"}
                  active={isInView}
                  boldWeight={700}
                  thinWeight={200}
                />
              </span>
              <span className="block -mt-1">
                <VariableWeightText
                  text={isEs ? "lancha?" : "boat?"}
                  active={isInView}
                  boldWeight={700}
                  thinWeight={200}
                />
              </span>
            </h2>

            {/* Subtitle & Body Copy with fast Typewriter */}
            <div className="mt-7 sm:mt-9 space-y-4 max-w-[360px]">
              <TypewriterText
                text={
                  isEs
                    ? "**Explora Los Roques a tu ritmo.**"
                    : "**Explore Los Roques at your own pace.**"
                }
                active={isInView}
                className="text-[15.5px] sm:text-[17px] leading-snug text-[#F9EFDE]"
                boldClassName="font-bold text-[#F9EFDE]"
                delayMs={120}
              />
              <TypewriterText
                text={
                  isEs
                    ? "Descubre cayos paradisíacos y disfruta de sus aguas cristalinas a bordo de una lancha privada. **Nosotros nos encargamos de los detalles, tú solo de disfrutar la aventura.**"
                    : "Discover untouched cays and crystal-clear turquoise waters aboard your own private boat. **We handle every detail—you simply enjoy the adventure.**"
                }
                active={isInView}
                className="text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#F9EFDE]/90"
                boldClassName="font-semibold text-[#F9EFDE]"
                mutedClassName="font-light text-[#F9EFDE]/72"
                delayMs={380}
              />
            </div>
          </div>

          {/* Bottom Interactive Swipe Pill (Dubraska Media Kit style in PDF Cobalt Blue + Boat Silhouette) */}
          <div className="mt-10 pt-4">
            <SwipeActionPill
              label={isEs ? "Desliza. Alquila tu lancha" : "Slide. Charter your boat"}
              handleColor="#0A32A0"
              rightIcon={<BoatSilhouetteIcon />}
              onComplete={handleBoatSwipeComplete}
            />
          </div>
        </motion.div>

        {/* RIGHT LIGHT GRAY PANEL: Info + WhatsApp CTA + Maps Pin + Blur-Reveal Magnifying Map */}
        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 24 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[32px] lg:rounded-[38px] bg-[#ECECEC] px-6 sm:px-10 pt-8 sm:pt-11 pb-6 sm:pb-8 min-h-[480px] lg:min-h-[650px]"
        >
          {/* Top-Left Editorial Copy + Paired Buttons (Button -> WhatsApp, Blue Location Icon -> Google Maps) */}
          <div className="relative z-20 max-w-[380px]">
            <TypewriterText
              text={
                isEs
                  ? "**Equipo roqueño que conoce cada rincón del parque.** Posadas cómodas hasta exclusivas, adaptadas a tus fechas y estilo."
                  : "**Local island team who knows every corner of the park.** Cozy to exclusive boutique stays, tailored to your dates and style."
              }
              active={isInView}
              className="text-[14.5px] sm:text-[16px] leading-[1.48] text-[#0C1728]"
              boldClassName="font-bold text-[#0C1728]"
              mutedClassName="font-normal text-[#0C1728]/78"
              delayMs={180}
            />

            <div className="mt-4 sm:mt-5">
              <HyperShinyButton
                variant="dark"
                href={howToGetWaUrl}
                target="_blank"
                sideIcon={<MapPin className="h-[18px] w-[18px] text-white stroke-[2.2]" />}
                sideIconClassName="bg-[#0A32A0] text-white shadow-[0_8px_22px_rgba(10,50,160,0.36)]"
                sideIconLabel={isEs ? "Abrir Los Roques en Google Maps" : "Open Los Roques on Google Maps"}
                sideIconHref={GOOGLE_MAPS_LOS_ROQUES}
              >
                {isEs ? "¿Cómo llegar?" : "How to get there?"}
              </HyperShinyButton>
            </div>
          </div>

          {/* Interactive Los Roques 8K Map: Blur Entrance + Local Cursor/Touch Magnifier + Direct Google Maps Tap */}
          <div
            ref={mapWrapRef}
            onMouseMove={(e) => updateMapLens(e.clientX, e.clientY)}
            onMouseEnter={(e) => updateMapLens(e.clientX, e.clientY)}
            onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
            onTouchMove={(e) => {
              if (e.touches[0]) updateMapLens(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchEnd={() => setLens((prev) => ({ ...prev, active: false }))}
            onClick={() => window.open(GOOGLE_MAPS_LOS_ROQUES, "_blank", "noopener,noreferrer")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                window.open(GOOGLE_MAPS_LOS_ROQUES, "_blank", "noopener,noreferrer");
              }
            }}
            aria-label={isEs ? "Explorar mapa de Los Roques en Google Maps" : "Open Los Roques map in Google Maps"}
            className="relative z-10 mt-4 sm:mt-2 flex-1 flex items-center justify-center cursor-pointer select-none overflow-hidden rounded-[24px]"
          >
            <motion.img
              src="./assets/images/map-los-roques-8k.png"
              alt="Mapa del Archipiélago de Los Roques"
              loading="lazy"
              initial={false}
              animate={
                isInView
                  ? { opacity: 1, filter: "blur(0px)", scale: lens.active ? 1.04 : 1 }
                  : { opacity: 0, filter: "blur(20px)", scale: 0.96 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: `${lens.pctX}% ${lens.pctY}%`,
              }}
              className="w-full max-w-[720px] h-auto max-h-[430px] object-contain pointer-events-none"
            />

            {/* Smooth Optical Magnifier Loupe over exact hovered/pressed map region */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 h-[156px] w-[156px] sm:h-[190px] sm:w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/90 shadow-[0_18px_46px_rgba(12,23,40,0.28)] overflow-hidden transition-opacity duration-200 bg-[#ECECEC]"
              style={{
                left: `${lens.x}px`,
                top: `${lens.y}px`,
                opacity: lens.active ? 1 : 0,
              }}
            >
              <div
                className="h-full w-full"
                style={{
                  backgroundImage: "url('./assets/images/map-los-roques-8k.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "340%",
                  backgroundPosition: `${lens.pctX}% ${lens.pctY}%`,
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
