import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { PdfStarHandIcon } from "./PdfExactIcons";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface ServiciosDialSectionProps {
  lang: SiteLang;
}

interface ServiceItem {
  num: string;
  id: string;
  titleEs: string;
  titleEn: string;
  subEs: string;
  subEn: string;
  scriptWord: string;
  image: string;
  waEs: string;
  waEn: string;
}

// 4 COMPLETELY UNIQUE real photos — NEVER repeated anywhere else on the site (Rule 9)
const SERVICES: ServiceItem[] = [
  {
    num: "01",
    id: "fullday",
    titleEs: "Full Day",
    titleEn: "Full Day",
    subEs: "El más elegido",
    subEn: "Most popular",
    scriptWord: "Vip",
    image: "./assets/images/boat-hero-canopy.jpg",
    waEs: "✨ *RANCHO PIRATA · FULL DAY VIP*\n\n¡Hola! Quiero cotizar el servicio *Full Day VIP* (lancha privada, toldo estrella y navegación por cayos vírgenes).\n\n📅 Fecha aproximada:\n👥 Personas:",
    waEn: "✨ *RANCHO PIRATA · FULL DAY VIP*\n\nHi! I'd like to quote the *Full Day VIP* experience (private boat, star canopy camp & pristine cays).\n\n📅 Estimated date:\n👥 Guests:",
  },
  {
    num: "02",
    id: "all-included",
    titleEs: "All Included",
    titleEn: "All Included",
    subEs: "Posadas boutique",
    subEn: "Boutique inns",
    scriptWord: "Stay",
    image: "./assets/images/srv-all-included.jpg",
    waEs: "🏝️ *RANCHO PIRATA · ALL INCLUDED*\n\n¡Hola! Me interesa cotizar un paquete *All Included* (vuelos, posada boutique con pensión completa y excursiones).\n\n📅 Fechas estimadas:\n👥 Personas:",
    waEn: "🏝️ *RANCHO PIRATA · ALL INCLUDED*\n\nHi! I'd love a quote for an *All Included* package (flights, full-board boutique inn & boat days).\n\n📅 Estimated dates:\n👥 Guests:",
  },
  {
    num: "03",
    id: "kite",
    titleEs: "Kite Surfing",
    titleEn: "Kite Surfing",
    subEs: "Kite Weeks 2027",
    subEn: "Kite Weeks 2027",
    scriptWord: "Kite",
    image: "./assets/images/srv-kite.jpg",
    waEs: "🪁 *RANCHO PIRATA · KITE SURFING*\n\n¡Hola! Quiero información y cotización sobre *Kite Surfing / Kite Weeks* con lancha de apoyo en Los Roques.\n\n📅 Fechas estimadas:\n👥 Riders:",
    waEn: "🪁 *RANCHO PIRATA · KITE SURFING*\n\nHi! I'd like details and rates for *Kite Surfing / Kite Weeks* with support boat in Los Roques.\n\n📅 Estimated dates:\n👥 Riders:",
  },
  {
    num: "04",
    id: "snorkel",
    titleEs: "Snorkeling",
    titleEn: "Snorkeling",
    subEs: "Por el archipiélago",
    subEn: "Across the reefs",
    scriptWord: "Reef",
    image: "./assets/images/srv-snorkel.jpg",
    waEs: "🤿 *RANCHO PIRATA · SNORKELING*\n\n¡Hola! Quiero cotizar una jornada guiada de *Snorkeling* en los arrecifes y cayos cristalinos de Los Roques.\n\n📅 Fecha aproximada:\n👥 Personas:",
    waEn: "🤿 *RANCHO PIRATA · SNORKELING*\n\nHi! I'd like to quote a guided *Snorkeling* day across the crystal coral reefs of Los Roques.\n\n📅 Estimated date:\n👥 Guests:",
  },
];

/**
 * Crisp mechanical watch / Digital Crown click sound on dial step via Web Audio API.
 */
function playDialTickSound(ctxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.024);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1800, now);
    filter.Q.setValueAtTime(3.2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.036);
  } catch {
    // Ignore autoplay-locked audio errors gracefully
  }
}

/**
 * Sección 4 — Nuestros servicios (100% FIEL a p04_4x.png):
 * - Lado izquierdo (~57%): foto real con el borde derecho rasgado exacto del PDF, velo de opacidad
 *   sutil inferior izquierdo, número "01", un único botón circular "<", "Full Day / El más elegido" y "Vip".
 * - Lado derecho (~43%, #FAF7F2): Arco Radial vertical claramente visible abrazando todo el borde izquierdo
 *   y Brújula concéntrica ultra-sutil (11% opacidad) exactamente como el PDF, sin textos ni puntos extra;
 *   al mover el cursor arriba/abajo (o deslizar en móvil) rota el reloj, vibra, suena el click y cambia
 *   entre los 4 servicios. Botón "Cotizar y saber más >" + cápsula coral con ícono exacto mano-estrella -> WhatsApp.
 */
export function ServiciosDialSection({ lang }: ServiciosDialSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialZoneRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const lastStepTimeRef = useRef<number>(0);

  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const [activeIdx, setActiveIdx] = useState(0);
  const [dialJolt, setDialJolt] = useState(false);

  const triggerStepFeedback = useCallback(() => {
    playDialTickSound(audioCtxRef);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(14);
      } catch {
        // ignore
      }
    }
    setDialJolt(true);
    window.setTimeout(() => setDialJolt(false), 150);
  }, []);

  const selectService = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SERVICES.length - 1, nextIdx));
      setActiveIdx((prev) => {
        if (prev === clamped) return prev;
        triggerStepFeedback();
        return clamped;
      });
    },
    [triggerStepFeedback]
  );

  // Desktop: moving cursor UP or DOWN anywhere on the right radial clock panel cycles 01 -> 02 -> 03 -> 04
  const handleDialMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = dialZoneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
    const norm = Math.max(0, Math.min(0.999, (relY - 0.08) / 0.84));
    const bucket = Math.floor(norm * SERVICES.length);
    const now = performance.now();
    if (bucket !== activeIdx && now - lastStepTimeRef.current > 75) {
      lastStepTimeRef.current = now;
      selectService(bucket);
    }
  };

  // Preload all 4 unique service photos once so dial transitions are instant
  useEffect(() => {
    SERVICES.forEach((srv) => {
      const img = new Image();
      img.src = srv.image;
    });
  }, []);

  // Mobile: vertical swipe up/down on the dial zone switches services with haptic + mechanical click
  const handleDialTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) touchStartYRef.current = e.touches[0].clientY;
  };

  const handleDialTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartYRef.current === null || !e.touches[0]) return;
    const dy = e.touches[0].clientY - touchStartYRef.current;
    if (Math.abs(dy) >= 40) {
      const dir = dy > 0 ? 1 : -1;
      touchStartYRef.current = e.touches[0].clientY;
      selectService((activeIdx + dir + SERVICES.length) % SERVICES.length);
    }
  };

  const handleDialTouchEnd = () => {
    touchStartYRef.current = null;
  };

  useEffect(() => {
    const unlock = () => {
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  const current = SERVICES[activeIdx];
  const dialRotation = activeIdx * 16 - 24;

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative w-full overflow-hidden bg-[#FAF7F2]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[1.24fr_0.76fr] lg:min-h-[720px]">
        {/* LEFT SIDE: Safari-proof instant-mount photo stack + #FAF7F2 torn brush edge overlays */}
        <div className="relative h-[440px] sm:h-[520px] lg:h-[740px] w-full overflow-hidden bg-[#0C1728]">
          {/* All 4 service photos mounted simultaneously — first image is visible immediately from frame 0, never stalls or goes blank in Safari! */}
          {SERVICES.map((srv, idx) => {
            const isActive = idx === activeIdx;
            return (
              <img
                key={srv.id}
                src={srv.image}
                alt={isEs ? srv.titleEs : srv.titleEn}
                loading="eager"
                decoding={idx === 0 ? "sync" : "async"}
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "scale(1)" : "scale(1.04)",
                  transition: "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
              />
            );
          })}

          {/* Exact subtle PDF atmospheric opacity veil (preserves bright turquoise sea + crisp text bottom-left) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,23,40,0.10) 0%, rgba(12,23,40,0.0) 42%, rgba(12,23,40,0.44) 100%)",
            }}
          />

          {/* Safari-proof exact torn RIGHT brush edge (#FAF7F2 cream overlay on PC) */}
          <img
            src="./assets/new/brush-right-cream.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="pointer-events-none hidden lg:block absolute inset-y-0 right-[-1px] z-20 h-full w-[95px] select-none"
          />

          {/* Safari-proof exact torn BOTTOM brush edge (#FAF7F2 cream overlay on Mobile) */}
          <img
            src="./assets/new/brush-bottom-cream.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="pointer-events-none lg:hidden absolute inset-x-0 bottom-[-1px] z-20 w-full h-[59px] select-none"
          />

          {/* Exact PDF Top Row: "01" Left + SINGLE Thin White Circular "<" Button Top-Right */}
          <div className="absolute top-[8.5%] left-[7%] right-[16%] lg:right-[19%] z-30 flex items-center justify-between">
            <span className="text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.22)]">
              {current.num}
            </span>

            <button
              type="button"
              onClick={() => selectService((activeIdx + 1) % SERVICES.length)}
              aria-label={isEs ? "Cambiar servicio" : "Switch service"}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-[1.75px] border-white/85 bg-transparent text-white hover:bg-white/15 cursor-pointer transition-colors"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.8]" />
            </button>
          </div>

          {/* Exact PDF Bottom Diagram: "Full Day / El más elegido" Left + Giant Cream "Vip" Script Right */}
          <div className="absolute bottom-[13%] lg:bottom-[10.5%] left-[7%] right-[15%] lg:right-[18%] z-30 flex items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <h3 className="text-[38px] sm:text-[48px] lg:text-[56px] font-bold leading-[0.98] tracking-[-0.035em] text-[#F9EFDE] drop-shadow-[0_4px_16px_rgba(0,0,0,0.28)]">
                  {isEs ? current.titleEs : current.titleEn}
                </h3>
                <p className="mt-1.5 text-[15px] sm:text-[18px] lg:text-[21px] font-medium tracking-[-0.015em] text-[#F9EFDE]/95 drop-shadow">
                  {isEs ? current.subEs : current.subEn}
                </p>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.span
                key={current.scriptWord}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 0.98, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -6 }}
                transition={{ duration: 0.26 }}
                className="font-davinci text-[92px] sm:text-[128px] lg:text-[156px] leading-[0.68] text-[#F9EFDE] drop-shadow-[0_8px_24px_rgba(12,23,40,0.34)] select-none"
              >
                {current.scriptWord}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT SIDE: EXACT PDF Radial Clock Arc + Ultra-Subtle Concentric Compass + Pure Centered Diagram */}
        <div
          ref={dialZoneRef}
          onMouseMove={handleDialMouseMove}
          onTouchStart={handleDialTouchStart}
          onTouchMove={handleDialTouchMove}
          onTouchEnd={handleDialTouchEnd}
          className="relative flex flex-col items-center justify-center px-6 sm:px-10 lg:pl-24 lg:pr-12 py-14 sm:py-16 lg:py-20 text-center select-none overflow-hidden cursor-ns-resize"
        >
          {/* Concentric Compass + Radial Clock Arc Assembly — EXACT geometry of p04_4x.png! */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[24px] lg:left-[10px] top-1/2 -translate-y-1/2 flex items-center justify-center"
            style={{ width: "860px", height: "860px" }}
          >
            {/* Ultra-Subtle Vintage Compass Watermark centered concentrically inside the radial clock */}
            <motion.img
              src="./assets/new/watermark-compass-soft.png"
              alt=""
              animate={{ rotate: dialRotation * 0.5 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="absolute w-[670px] h-[670px] max-w-none object-contain opacity-[0.12] select-none"
            />

            {/* Crisp Full-Height Left Radial Clock Metric Ticks (Arco_Radial_4K rotated -90deg hugging left arc!) */}
            <motion.div
              animate={{
                rotate: -90 + dialRotation,
                scale: dialJolt ? 1.012 : 1,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative flex h-full w-full items-start justify-center"
            >
              <img
                src="./assets/new/arco-radial.png"
                alt=""
                className="w-[820px] max-w-none opacity-88 select-none"
              />
            </motion.div>
          </div>

          {/* Exact Centered Typography Diagram matching p04_4x.png (NO extra text, NO extra dots!) */}
          <div className="relative z-20 max-w-[390px]">
            <h2 className="text-[52px] sm:text-[64px] lg:text-[74px] leading-[0.86] tracking-[-0.045em] text-[#0C1728]">
              <VariableWeightText
                text={isEs ? "Conoce" : "Discover"}
                active={isInView}
                boldWeight={600}
                thinWeight={200}
              />
              <span className="block font-davinci text-[68px] sm:text-[82px] lg:text-[94px] leading-[0.74] font-normal text-[#0C1728] -my-1.5">
                {isEs ? "nuestros" : "our"}
              </span>
              <VariableWeightText
                text={isEs ? "servicios..." : "services..."}
                active={isInView}
                boldWeight={600}
                thinWeight={200}
              />
            </h2>

            <div className="mt-7">
              <TypewriterText
                text={
                  isEs
                    ? "**Descubre** todo lo que **Rancho Pirata tiene** para **ofrecerte.**"
                    : "**Explore** everything **Rancho Pirata** has curated **for you.**"
                }
                active={isInView}
                className="mx-auto max-w-[320px] text-[15.5px] sm:text-[17.5px] leading-[1.38] tracking-[-0.015em] text-[#0C1728]"
                boldClassName="font-bold text-[#0C1728]"
                mutedClassName="font-light text-[#0C1728]/82"
                delayMs={160}
              />
            </div>

            {/* Primary CTA: Black HyperShinyButton + Overlapping Flame Orange Exact Hand-Star Icon Badge */}
            <div className="mt-7">
              <HyperShinyButton
                variant="dark"
                href={buildWhatsAppUrl(isEs ? current.waEs : current.waEn)}
                target="_blank"
                sideIcon={<PdfStarHandIcon className="h-[24px] w-[26px] text-white" />}
                sideIconClassName="bg-[#F63218] text-white shadow-[0_8px_22px_rgba(246,50,24,0.36)]"
                sideIconLabel={isEs ? "Cotizar por WhatsApp" : "Quote on WhatsApp"}
                sideIconHref={buildWhatsAppUrl(isEs ? current.waEs : current.waEn)}
              >
                {isEs ? "Cotizar y saber más" : "Quote & learn more"}
              </HyperShinyButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
