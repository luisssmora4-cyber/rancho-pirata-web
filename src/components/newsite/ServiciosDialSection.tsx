import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { VariableWeightText } from "./VariableWeightHeading";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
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
 * Synthesizes a subtle, crisp mechanical watch / Apple Digital Crown tick click using Web Audio API.
 */
function playDialTickSound(ctxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Short filtered noise burst + crisp wooden/metallic resonant ping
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
 * Sección 4 — Nuestros servicios (fiel a PAGINA WEB LOS ROQUES NUEVO.pdf página 4):
 * - Lado izquierdo: las 4 fotos reales con el borde derecho rasgado exacto del PDF y texto minimalista
 *   (01 Full Day Vip · 02 All Included · 03 Kite Surfing · 04 Snorkeling).
 * - Lado derecho: métrica de reloj radial (Arco_Radial_4K.png) + marca de agua de brújula gigante.
 *   Al subir o bajar el cursor por la zona del reloj (PC) o deslizar arriba/abajo (móvil), rota la
 *   métrica, vibra suavemente, suena un click mecánico de reloj y cambia la foto + info del servicio.
 * - Botón negro shiny "Cotizar y saber más" + cápsula coral -> WhatsApp con mensaje personalizado del servicio activo.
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

  // Desktop: moving cursor UP or DOWN across the right radial clock panel cycles the 4 services smoothly
  const handleDialMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = dialZoneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
    // Map full vertical dial band cleanly into 4 equal buckets (01 -> 02 -> 03 -> 04)
    const norm = Math.max(0, Math.min(0.999, (relY - 0.08) / 0.84));
    const bucket = Math.floor(norm * SERVICES.length);
    const now = performance.now();
    if (bucket !== activeIdx && now - lastStepTimeRef.current > 75) {
      lastStepTimeRef.current = now;
      selectService(bucket);
    }
  };

  // Preload all 4 unique service photos once so dial switching is instant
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
    if (Math.abs(dy) >= 42) {
      const dir = dy > 0 ? 1 : -1;
      touchStartYRef.current = e.touches[0].clientY;
      selectService((activeIdx + dir + SERVICES.length) % SERVICES.length);
    }
  };

  const handleDialTouchEnd = () => {
    touchStartYRef.current = null;
  };

  // Unlock AudioContext cleanly on first user interaction anywhere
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
  const dialRotation = activeIdx * 18 - 27;

  // CSS mask for exact vertical torn right edge (PC)
  const rightBrushMaskStyle: React.CSSProperties = {
    maskImage:
      "linear-gradient(to right, #000 0%, #000 calc(100% - 86px), transparent calc(100% - 86px)), url('./assets/new/brush-right-edge.png')",
    WebkitMaskImage:
      "linear-gradient(to right, #000 0%, #000 calc(100% - 86px), transparent calc(100% - 86px)), url('./assets/new/brush-right-edge.png')",
    maskPosition: "left top, right top",
    WebkitMaskPosition: "left top, right top",
    maskSize: "100% 100%, 88px 100%",
    WebkitMaskSize: "100% 100%, 88px 100%",
    maskRepeat: "no-repeat, no-repeat",
    WebkitMaskRepeat: "no-repeat, no-repeat",
    maskComposite: "add",
    WebkitMaskComposite: "source-over",
  };

  // CSS mask for exact bottom torn edge on Mobile stacked view
  const bottomBrushMaskStyle: React.CSSProperties = {
    maskImage:
      "linear-gradient(to bottom, #000 0%, #000 calc(100% - 58px), transparent calc(100% - 58px)), url('./assets/masks/brush-bottom.png')",
    WebkitMaskImage:
      "linear-gradient(to bottom, #000 0%, #000 calc(100% - 58px), transparent calc(100% - 58px)), url('./assets/masks/brush-bottom.png')",
    maskPosition: "left top, left bottom",
    WebkitMaskPosition: "left top, left bottom",
    maskSize: "100% 100%, 100% 60px",
    WebkitMaskSize: "100% 100%, 100% 60px",
    maskRepeat: "no-repeat, no-repeat",
    WebkitMaskRepeat: "no-repeat, no-repeat",
    maskComposite: "add",
    WebkitMaskComposite: "source-over",
  };

  const servicePhotoInner = (
    <>
      <AnimatePresence mode="wait">
        <motion.img
          key={current.id}
          src={current.image}
          alt={isEs ? current.titleEs : current.titleEn}
          initial={{ opacity: 0.25, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.2, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Subtle bottom-left vignette for white service text clarity (zero frames!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,23,40,0.22) 0%, rgba(12,23,40,0.02) 40%, rgba(12,23,40,0.58) 100%)",
        }}
      />

      {/* Top row: Service Number + subtle circular step buttons */}
      <div className="absolute top-6 left-7 right-20 lg:right-28 z-20 flex items-center justify-between">
        <motion.span
          key={current.num}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[22px] sm:text-[26px] font-light tracking-[-0.02em] text-white/95 drop-shadow"
        >
          {current.num}
        </motion.span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectService((activeIdx - 1 + SERVICES.length) % SERVICES.length)}
            aria-label={isEs ? "Servicio anterior" : "Previous service"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/18 text-white backdrop-blur-sm hover:bg-black/35 cursor-pointer transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => selectService((activeIdx + 1) % SERVICES.length)}
            aria-label={isEs ? "Siguiente servicio" : "Next service"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/18 text-white backdrop-blur-sm hover:bg-black/35 cursor-pointer transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom info reduced exactly like nuevo_p04.png */}
      <div className="absolute bottom-14 lg:bottom-11 left-7 right-20 lg:right-24 z-20 flex items-end justify-between gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
              {isEs ? current.titleEs : current.titleEn}
            </h3>
            <p className="mt-1.5 text-[14px] sm:text-[16px] font-normal text-white/90 drop-shadow">
              {isEs ? current.subEs : current.subEn}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Signature vertical calligraphic flourish word (Vip / Stay / Kite / Reef) */}
        <AnimatePresence mode="wait">
          <motion.span
            key={current.scriptWord}
            initial={{ opacity: 0, scale: 0.88, y: 14 }}
            animate={{ opacity: 0.96, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            transition={{ duration: 0.35 }}
            className="font-davinci text-[76px] sm:text-[104px] lg:text-[124px] leading-[0.72] text-[#F9EFDE] drop-shadow-[0_8px_26px_rgba(12,23,40,0.42)] select-none pr-1"
          >
            {current.scriptWord}
          </motion.span>
        </AnimatePresence>
      </div>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative w-full overflow-hidden bg-[#FBF8F3]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] lg:min-h-[700px]">
        {/* LEFT SIDE: Masked Photo with Exact Torn Right Brush Edge (PC) / Bottom Brush Edge (Mobile) */}
        <div className="relative h-[440px] sm:h-[520px] lg:h-auto lg:min-h-[700px] w-full">
          {/* Desktop Right-Edge Torn Brush Photo */}
          <div
            style={rightBrushMaskStyle}
            className="hidden lg:block relative h-full w-full overflow-hidden"
          >
            {servicePhotoInner}
          </div>

          {/* Mobile Bottom-Edge Torn Brush Photo */}
          <div
            style={bottomBrushMaskStyle}
            className="lg:hidden relative h-full w-full overflow-hidden"
          >
            {servicePhotoInner}
          </div>
        </div>

        {/* RIGHT SIDE: Interactive Radial Clock Metric Dial + Giant Compass Watermark + Typography */}
        <div
          ref={dialZoneRef}
          onMouseMove={handleDialMouseMove}
          onTouchStart={handleDialTouchStart}
          onTouchMove={handleDialTouchMove}
          onTouchEnd={handleDialTouchEnd}
          className="relative flex flex-col items-center justify-center px-6 sm:px-10 lg:pl-20 lg:pr-12 py-12 sm:py-16 lg:py-20 text-center select-none overflow-hidden cursor-ns-resize"
        >
          {/* Giant Vintage Compass Watermark from NUEVA PAGINA WEB folder */}
          <motion.img
            src="./assets/new/watermark-compass-soft.png"
            alt=""
            aria-hidden="true"
            animate={{ rotate: dialRotation * 0.45 }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
            className="pointer-events-none absolute right-[-140px] lg:right-[-165px] top-1/2 -translate-y-1/2 w-[480px] sm:w-[580px] lg:w-[680px] max-w-none opacity-30 select-none"
          />

          {/* Interactive Radial Clock Metric Arc (Arco_Radial_4K.png rotated to hug the left arc like nuevo_p04.png) */}
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: -90 + dialRotation,
              scale: dialJolt ? 1.012 : 1,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-none hidden lg:flex items-center justify-center absolute -left-[220px] top-1/2 -translate-y-1/2 w-[780px] h-[780px]"
          >
            <img
              src="./assets/new/arco-radial.png"
              alt=""
              className="w-[760px] max-w-none opacity-82 select-none -translate-y-[185px]"
            />
          </motion.div>

          {/* Clickable Dial Step Dots hugging the arc (instant tap/visual feedback for PC & Mobile) */}
          <div className="relative z-20 mb-6 flex items-center gap-2.5 lg:absolute lg:left-7 lg:top-1/2 lg:-translate-y-1/2 lg:mb-0 lg:flex-col lg:gap-4">
            {SERVICES.map((srv, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => selectService(idx)}
                  aria-label={`${srv.num} ${isEs ? srv.titleEs : srv.titleEn}`}
                  className={cn(
                    "flex items-center justify-center rounded-full text-[11px] font-bold transition-all cursor-pointer",
                    active
                      ? "h-8 w-8 bg-[#0C1728] text-[#F9EFDE] shadow-[0_6px_16px_rgba(12,23,40,0.28)] scale-110"
                      : "h-7 w-7 border border-[#0C1728]/25 bg-white/70 text-[#0C1728]/60 hover:border-[#0C1728]/60 hover:text-[#0C1728]"
                  )}
                >
                  {srv.num}
                </button>
              );
            })}
          </div>

          {/* Centered Display Heading matching nuevo_p04.png */}
          <div className="relative z-20 max-w-[380px]">
            <h2 className="text-[48px] sm:text-[60px] lg:text-[68px] leading-[0.88] tracking-[-0.04em] text-[#0C1728]">
              <VariableWeightText
                text={isEs ? "Conoce" : "Discover"}
                active={isInView}
                boldWeight={700}
                thinWeight={200}
              />
              <span className="block font-davinci text-[64px] sm:text-[78px] lg:text-[88px] leading-[0.76] font-normal text-[#0C1728] -my-1">
                {isEs ? "nuestros" : "our"}
              </span>
              <VariableWeightText
                text={isEs ? "servicios..." : "services..."}
                active={isInView}
                boldWeight={700}
                thinWeight={200}
              />
            </h2>

            <div className="mt-6">
              <TypewriterText
                text={
                  isEs
                    ? "**Descubre** todo lo que **Rancho Pirata tiene** para **ofrecerte.**"
                    : "**Explore** everything **Rancho Pirata** has curated **for you.**"
                }
                active={isInView}
                className="mx-auto max-w-[290px] text-[15px] sm:text-[16.5px] leading-[1.45] text-[#0C1728]"
                boldClassName="font-bold text-[#0C1728]"
                mutedClassName="font-light text-[#0C1728]/78"
                delayMs={160}
              />
            </div>

            {/* Subtle interactive cue for clock dial */}
            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#0C1728]/45">
              {isEs
                ? "Mueve ↑ ↓ en el reloj para cambiar"
                : "Move ↑ ↓ along the dial to switch"}
            </p>

            {/* Primary CTA: Black HyperShinyButton + Flame Orange Star Badge -> Active Service WhatsApp */}
            <div className="mt-6">
              <HyperShinyButton
                variant="dark"
                href={buildWhatsAppUrl(isEs ? current.waEs : current.waEn)}
                target="_blank"
                sideIcon={<Sparkles className="h-[17px] w-[17px] text-white stroke-[2.1]" />}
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
