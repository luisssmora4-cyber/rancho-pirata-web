import { motion } from "framer-motion";
import { ArrowRight, Clock, Luggage, Plane, ShieldCheck } from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { OriginButton } from "@/components/effects/OriginButton";
import { LiquidGlassAccordion } from "@/components/effects/LiquidGlassAccordion";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface HowToGetPageProps {
  lang: Lang;
  logoDocked: boolean;
  onNavigate: (page: PageId) => void;
}

export function HowToGetPage({ lang, logoDocked, onNavigate }: HowToGetPageProps) {
  const isEs = lang === "es";

  const flightRules = [
    {
      id: "diurno",
      tag: isEs ? "REGLA 01 · HORARIOS" : "RULE 01 · SCHEDULE",
      title: isEs ? "Operación exclusivamente diurna" : "Daylight-only operations",
      content: isEs
        ? "El aeropuerto de Los Roques solo recibe vuelos nacionales diurnos desde Maiquetía (CCS). Planifica tu conexión para volar de día."
        : "Los Roques airport operates daylight domestic flights from Maiquetía (CCS) only. Plan your arrival to connect during daylight.",
    },
    {
      id: "equipaje",
      tag: isEs ? "REGLA 02 · EQUIPAJE" : "RULE 02 · BAGGAGE",
      title: isEs ? "Equipaje estricto: 10 kg + 3 kg mano" : "Baggage limit: 10 kg + 3 kg carry-on",
      content: isEs
        ? "Operan aeronaves pequeñas (Cessna 208, Jetstream 31, L410). Recomendamos bolso blando y avisarnos antes si viajas con equipo de kite o pesca."
        : "Small commuter planes (Cessna 208, Jetstream 31, L410) operate the route. Soft bags are best; let us know in advance about kite or fishing gear.",
    },
    {
      id: "aerolineas",
      tag: isEs ? "REGLA 03 · AEROLÍNEAS" : "RULE 03 · AIRLINES",
      title: isEs ? "4 aerolíneas locales diarias" : "4 local airlines flying daily",
      content: isEs
        ? "Conectan Caracas–Los Roques en 35 a 40 min con horarios según temporada. Nosotros verificamos cupos y coordinamos tus boletos."
        : "Connecting Caracas–Los Roques in 35–40 min with seasonal schedules. We handle real-time availability and domestic ticketing.",
    },
    {
      id: "privado",
      tag: isEs ? "OPCIÓN VIP · CHÁRTER" : "VIP OPTION · CHARTER",
      title: isEs ? "Opción de Vuelo Privado" : "Private Charter Flight",
      highlight: true,
      content: isEs
        ? "Flexibilidad total de horario y equipaje chárter directo desde Maiquetía o Caracas hasta Gran Roque."
        : "Total schedule & baggage freedom with direct private charter flights straight to Gran Roque.",
    },
  ];

  const steps = [
    {
      num: "01",
      titleEs: "Maiquetía (CCS)",
      titleEn: "Maiquetía (CCS)",
      descEs: "Terminal nacional del Aeropuerto Simón Bolívar con check-in asistido.",
      descEn: "Simón Bolívar National Terminal with guided local check-in.",
      img: "./assets/images/how-plane.jpg",
    },
    {
      num: "02",
      titleEs: "35 – 40 min de vuelo",
      titleEn: "35 – 40 min flight",
      descEs: "Sobrevuela el Caribe hasta avistar la barrera turquesa del parque.",
      descEn: "Scenic crossing over the Caribbean until turquoise reefs appear.",
      img: "./assets/images/how-cays.jpg",
    },
    {
      num: "03",
      titleEs: "Llegada a Gran Roque",
      titleEn: "Gran Roque welcome",
      descEs: "Te recibimos en pista y te acompañamos directo a tu posada.",
      descEn: "Our hosts greet you on the tarmac and take you straight to your inn.",
      img: "./assets/images/gallery-1.jpg",
    },
  ];

  return (
    <div className="relative z-10 w-full pb-12">
      {/* Full-Screen Aerial Hero Video (same-video frame poster, NO caption, mist safely behind text) */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-llegar.mp4"
        posterSrc="./assets/video/poster-llegar.jpg"
        showCenterLogo={false}
        showCaption={false}
        bidirectionalMist={true}
        logoDocked={logoDocked}
      />

      <section className="relative z-20 mx-auto max-w-[960px] px-5 lg:px-8 pt-8 lg:pt-14 pb-7 lg:pb-12 text-center">
        <p className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] text-[#0F7D8B]">
          {isEs ? "LA RUTA AL PARAÍSO" : "HOW TO GET THERE"}
        </p>
        <TypedHeading
          as="h1"
          speed={32}
          text={
            isEs
              ? "De Caracas al paraíso\nen 35 minutos"
              : "Caracas to paradise\nin 35 minutes"
          }
          className="mt-2 text-[38px] lg:text-[56px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3.5 max-w-[335px] lg:max-w-[560px] text-[14.2px] lg:text-[17px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
          text={
            isEs
              ? "Vuelo nacional diario desde **Maiquetía (CCS)**. Nosotros coordinamos tus boletos y tu recepción en la isla."
              : "Daily domestic flights from **Maiquetía (CCS)**. We coordinate your tickets and island arrival."
          }
        />

        <div className="mt-5 flex flex-wrap justify-center gap-2 lg:gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[12px] lg:text-[13.5px] font-bold text-[#114B54] border border-[#0F7D8B]/16 backdrop-blur-sm">
            <Plane className="h-3.5 w-3.5 text-[#0F7D8B]" /> Maiquetía (CCS)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[12px] lg:text-[13.5px] font-bold text-[#114B54] border border-[#0F7D8B]/16 backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-[#0F7D8B]" /> 35–40 min
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[12px] lg:text-[13.5px] font-bold text-[#114B54] border border-[#0F7D8B]/16 backdrop-blur-sm">
            <Luggage className="h-3.5 w-3.5 text-[#0F7D8B]" /> 10 kg + 3 kg
          </span>
        </div>
      </section>

      {/* 3 Clean Visual Arrival Steps — 3 columns on PC */}
      <section className="relative z-20 mx-auto max-w-[1080px] px-5 lg:px-8 pb-7 lg:pb-12">
        <h2 className="mb-4 lg:mb-7 text-center text-[27px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Tu llegada paso a paso" : "Your arrival in 3 steps"}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 lg:gap-6">
          {steps.map((s, idx) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="flex lg:flex-col items-center lg:items-stretch gap-3.5 lg:gap-4 rounded-[24px] border border-white/80 bg-white/78 p-3.5 lg:p-5 shadow-[0_10px_28px_rgba(11,52,60,0.07)] backdrop-blur-md"
            >
              <img
                src={s.img}
                alt={isEs ? s.titleEs : s.titleEn}
                loading="lazy"
                className="h-[78px] w-[78px] lg:h-[180px] lg:w-full shrink-0 rounded-[18px] object-cover"
              />
              <div className="min-w-0">
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0F7D8B]">
                  {isEs ? `Paso ${s.num}` : `Step ${s.num}`}
                </span>
                <h3 className="mt-0.5 text-[16px] lg:text-[19px] font-extrabold text-[#114B54]">
                  {isEs ? s.titleEs : s.titleEn}
                </h3>
                <p className="mt-1 text-[13px] lg:text-[14px] leading-[1.55] text-[#4B656C]">
                  {isEs ? s.descEs : s.descEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Rules Accordion */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8 pb-8 lg:pb-12">
        <h2 className="mb-4 lg:mb-6 text-center text-[27px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Antes de volar" : "Before you fly"}
        </h2>
        <LiquidGlassAccordion items={flightRules} defaultOpenId="diurno" />
      </section>

      {/* Conversion Block */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8 pb-6">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] via-[#114B54] to-[#0F7D8B] p-6 lg:p-10 text-center text-white shadow-[0_18px_42px_rgba(11,52,60,0.22)]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#74C7D2]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isEs ? "COORDINACIÓN DIRECTA" : "LOCAL CONCIERGE"}
          </span>
          <h2 className="mt-3 text-[25px] lg:text-[34px] font-extrabold leading-tight">
            {isEs
              ? "¿Coordinamos tus boletos o vuelo privado?"
              : "Let us arrange your flights or private charter?"}
          </h2>
          <p className="mt-2.5 text-[13.5px] lg:text-[16px] leading-relaxed text-white/82">
            {isEs
              ? "Gestionamos vuelos nacionales, recepción en pista, posada y lanchas."
              : "We manage domestic tickets, tarmac pickup, boutique inns & boats."}
          </p>
          <div className="mt-5 lg:mt-7 flex flex-col lg:flex-row lg:justify-center gap-2.5 lg:gap-3.5">
            <ShinyButton
              variant="aqua"
              fullWidth
              href={buildWhatsAppUrl(
                isEs
                  ? "Hola Rancho Pirata, quiero información y ayuda para coordinar vuelos (comercial o privado) a Los Roques."
                  : "Hello Rancho Pirata, I need help coordinating commercial or private flights to Los Roques."
              )}
              target="_blank"
            >
              {isEs ? "Cotizar vuelos + viaje" : "Quote flights + trip"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
            <OriginButton
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => onNavigate("alojamiento")}
            >
              {isEs ? "Ver posadas disponibles" : "Explore boutique inns"}
            </OriginButton>
          </div>
        </div>
      </section>
    </div>
  );
}
