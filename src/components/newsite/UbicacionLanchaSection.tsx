import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { SwipeActionPill } from "./SwipeActionPill";
import { PdfBoatIcon, PdfMapPinIcon } from "./PdfExactIcons";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface UbicacionLanchaSectionProps {
  lang: SiteLang;
}

const GOOGLE_MAPS_LOS_ROQUES =
  "https://www.google.com/maps/place/Archipi%C3%A9lago+de+Los+Roques/@11.855,-66.755,11z";

/**
 * Sección 3 — Ubicación y Lancha (100% FIEL a PAGINA WEB LOS ROQUES NUEVO.pdf página 3):
 * - Izquierda (Navy #0C1728): título exacto SF Pro + P22 Da Vinci ("alquilar"), texto exacto y
 *   botón deslizable sólido azul cobalto (#0A32A0) hasta la lancha deportiva exacta del PDF -> WhatsApp.
 * - Derecha (Gris claro #ECECEC): texto exacto arriba izquierda + botón negro "¿Cómo llegar?" -> WhatsApp,
 *   cápsula azul superpuesta con pin exacto del PDF -> Google Maps, y mapa 8K con entrada blur +
 *   efecto globo elástico (se agranda suavemente hacia donde está el cursor/dedo SIN ningún círculo blanco!)
 *   y abre Google Maps al presionar.
 */
export function UbicacionLanchaSection({ lang }: UbicacionLanchaSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const mapWrapRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.18 });

  const [balloon, setBalloon] = useState<{
    active: boolean;
    pctX: number;
    pctY: number;
    shiftX: number;
    shiftY: number;
  }>({ active: false, pctX: 50, pctY: 50, shiftX: 0, shiftY: 0 });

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

  const updateMapBalloon = (clientX: number, clientY: number) => {
    const el = mapWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(rect.width, 1)));
    const relY = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(rect.height, 1)));
    setBalloon({
      active: true,
      pctX: relX * 100,
      pctY: relY * 100,
      shiftX: (0.5 - relX) * 18,
      shiftY: (0.5 - relY) * 14,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="ubicacion-lancha"
      className="relative w-full bg-white py-5 sm:py-7 lg:py-8 px-3 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[0.36fr_0.64fr] gap-4 lg:gap-5">
        {/* LEFT DARK NAVY PANEL: Boat Charter + Exact Solid Cobalt Expanding Swipe Pill */}
        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[34px] lg:rounded-[40px] bg-[#0C1728] px-7 sm:px-9 lg:px-10 py-9 sm:py-11 lg:py-12 text-[#F9EFDE] min-h-[500px] lg:min-h-[660px]"
        >
          <div>
            {/* Exact Mixed SF Pro + P22 Da Vinci Display Title matching PDF page 3 */}
            <h2 className="text-[48px] sm:text-[58px] lg:text-[64px] leading-[0.92] tracking-[-0.04em] text-[#F9EFDE]">
              <VariableWeightText
                text={isEs ? "Listo para" : "Ready to"}
                active={isInView}
                boldWeight={600}
                thinWeight={200}
              />
              <span className="block -mt-1">
                <span className="font-davinci inline-block text-[64px] sm:text-[78px] lg:text-[86px] leading-[0.76] font-normal text-[#F9EFDE] pr-2 align-baseline">
                  {isEs ? "alquilar" : "charter"}
                </span>
                <VariableWeightText
                  text={isEs ? "tu" : "your"}
                  active={isInView}
                  boldWeight={600}
                  thinWeight={200}
                />
              </span>
              <span className="block -mt-1">
                <VariableWeightText
                  text={isEs ? "lancha?" : "boat?"}
                  active={isInView}
                  boldWeight={600}
                  thinWeight={200}
                />
              </span>
            </h2>

            {/* Exact Subtitle & Body Copy with fast Typewriter */}
            <div className="mt-7 sm:mt-9 space-y-4 max-w-[355px]">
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
                className="text-[14.5px] sm:text-[15.5px] leading-[1.52] text-[#F9EFDE]/92"
                boldClassName="font-semibold text-[#F9EFDE]"
                mutedClassName="font-light text-[#F9EFDE]/75"
                delayMs={380}
              />
            </div>
          </div>

          {/* Bottom Solid-Expanding Cobalt Swipe Pill + Exact PDF Sport Motorboat Silhouette */}
          <div className="mt-10 pt-4">
            <SwipeActionPill
              label={isEs ? "Desliza. Alquila tu lancha" : "Slide. Charter your boat"}
              handleColor="#0A32A0"
              rightIcon={<PdfBoatIcon className="h-[20px] sm:h-[25px] w-auto" />}
              labelPaddingClassName="pl-[66px] pr-[68px] sm:pl-[74px] sm:pr-[80px]"
              onComplete={handleBoatSwipeComplete}
            />
          </div>
        </motion.div>

        {/* RIGHT LIGHT GRAY PANEL: Exact Top-Left Info + WhatsApp CTA + Maps Pin + Balloon-Zoom Map (NO white circle!) */}
        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 24 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[34px] lg:rounded-[40px] bg-[#ECECEC] px-6 sm:px-10 pt-8 sm:pt-10 pb-5 sm:pb-7 min-h-[480px] lg:min-h-[660px]"
        >
          {/* Exact Top-Left Copy + Overlapping Button/Pin Unit */}
          <div className="relative z-20 max-w-[385px]">
            <TypewriterText
              text={
                isEs
                  ? "**Equipo roqueño que conoce cada rincón del parque.** Posadas cómodas hasta exclusivas, adaptadas a tus fechas y estilo."
                  : "**Local island team who knows every corner of the park.** Cozy to exclusive boutique stays, tailored to your dates and style."
              }
              active={isInView}
              className="text-[14.5px] sm:text-[16px] leading-[1.44] text-[#0C1728]"
              boldClassName="font-semibold text-[#0C1728]"
              mutedClassName="font-light text-[#0C1728]/82"
              delayMs={180}
            />

            <div className="mt-4 sm:mt-5">
              <HyperShinyButton
                variant="dark"
                href={howToGetWaUrl}
                target="_blank"
                sideIcon={<PdfMapPinIcon className="h-[22px] w-[22px] text-white" />}
                sideIconClassName="bg-[#0A32A0] text-white shadow-[0_8px_22px_rgba(10,50,160,0.36)]"
                sideIconLabel={isEs ? "Abrir Los Roques en Google Maps" : "Open Los Roques on Google Maps"}
                sideIconHref={GOOGLE_MAPS_LOS_ROQUES}
              >
                {isEs ? "¿Cómo llegar?" : "How to get there?"}
              </HyperShinyButton>
            </div>
          </div>

          {/* Interactive Los Roques 8K Map: Blur Entrance + Organic Balloon Inflation (NO white circle!) + Direct Google Maps Tap */}
          <div
            ref={mapWrapRef}
            onMouseMove={(e) => updateMapBalloon(e.clientX, e.clientY)}
            onMouseEnter={(e) => updateMapBalloon(e.clientX, e.clientY)}
            onMouseLeave={() =>
              setBalloon({ active: false, pctX: 50, pctY: 50, shiftX: 0, shiftY: 0 })
            }
            onTouchStart={(e) => {
              if (e.touches[0]) updateMapBalloon(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) updateMapBalloon(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchEnd={() =>
              setBalloon({ active: false, pctX: 50, pctY: 50, shiftX: 0, shiftY: 0 })
            }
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
            className="relative z-10 mt-2 lg:-mt-12 flex-1 flex items-center justify-center cursor-pointer select-none overflow-hidden rounded-[24px]"
          >
            <motion.img
              src="./assets/images/map-los-roques-8k.png"
              alt="Mapa del Archipiélago de Los Roques"
              loading="eager"
              initial={false}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      filter: "blur(0px)",
                      scale: balloon.active ? 1.18 : 1,
                      x: balloon.active ? balloon.shiftX : 0,
                      y: balloon.active ? balloon.shiftY : 0,
                    }
                  : { opacity: 0, filter: "blur(20px)", scale: 0.94, x: 0, y: 0 }
              }
              transition={
                balloon.active
                  ? { type: "spring", stiffness: 180, damping: 22 }
                  : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                transformOrigin: `${balloon.pctX}% ${balloon.pctY}%`,
              }}
              className="w-full max-w-[780px] h-auto max-h-[500px] object-contain pointer-events-none will-change-transform"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
