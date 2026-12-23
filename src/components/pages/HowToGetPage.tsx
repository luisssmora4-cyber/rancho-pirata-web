import { motion } from "framer-motion";
import { ArrowRight, Clock, Luggage, Plane, ShieldCheck } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { LiquidGlassAccordion } from "@/components/effects/LiquidGlassAccordion";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface HowToGetPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export function HowToGetPage({ lang, onNavigate }: HowToGetPageProps) {
  const isEs = lang === "es";

  const flightRules = [
    {
      id: "diurno",
      tag: isEs ? "REGLA 01 · HORARIOS" : "RULE 01 · SCHEDULE",
      title: isEs ? "Operación exclusivamente diurna" : "Daylight-only airport operations",
      content: isEs
        ? "El aeropuerto de Los Roques es pequeño pero moderno y solo recibe vuelos nacionales diurnos desde Maiquetía (CCS). Planifica tu conexión internacional para llegar y salir durante el día."
        : "Los Roques airport is small yet modern and operates daylight domestic flights from Maiquetía (CCS) only. Plan your international arrival to connect during daylight hours.",
    },
    {
      id: "equipaje",
      tag: isEs ? "REGLA 02 · EQUIPAJE" : "RULE 02 · BAGGAGE",
      title: isEs ? "Regulación estricta: 10 kg + 3 kg mano" : "Strict allowance: 10 kg + 3 kg carry-on",
      content: isEs
        ? "Por el tamaño de las aeronaves (Cessna 208, Jetstream 31, L410) se recomiendan bolsos blandos. El estándar habitual es 10 kg facturado + 3 kg de equipaje de mano. Si traes equipo de kite o pesca, consúltanos antes."
        : "Small aircraft (Cessna 208, Jetstream 31, L410) operate the route, so soft duffel bags are best. Standard allowance is 10 kg checked + 3 kg carry-on. Ask us in advance for kite or fishing gear.",
    },
    {
      id: "aerolineas",
      tag: isEs ? "REGLA 03 · AEROLÍNEAS" : "RULE 03 · AIRLINES",
      title: isEs ? "4 aerolíneas locales con vuelos diarios" : "4 local airlines flying daily",
      content: isEs
        ? "Existen cuatro aerolíneas locales que conectan Caracas–Los Roques en 35 a 40 minutos con horarios que varían según la temporada. Nosotros verificamos cupos y coordinamos tus boletos."
        : "Four local airlines connect Caracas–Los Roques in 35–40 minutes with seasonal schedules. We verify real-time seat availability and arrange your domestic tickets.",
    },
    {
      id: "privado",
      tag: isEs ? "OPCIÓN VIP · CHÁRTER" : "VIP OPTION · CHARTER",
      title: isEs ? "Opción de Vuelo Privado a tu medida" : "Private Charter Flight option",
      highlight: true,
      content: isEs
        ? "¿Viajas en grupo, con equipo de kite o buscas total flexibilidad de horario? Coordinamos vuelos privados directos desde Maiquetía o Caracas hasta Gran Roque."
        : "Traveling with a group, extra kite gear, or seeking total schedule flexibility? We coordinate private charters directly to Gran Roque.",
    },
  ];

  const steps = [
    {
      num: "01",
      titleEs: "Maiquetía (CCS)",
      titleEn: "Maiquetía (CCS)",
      descEs: "Terminal nacional del Aeropuerto Internacional Simón Bolívar. Check-in asistido.",
      descEn: "National Terminal at Simón Bolívar International Airport. Guided check-in.",
      img: "./assets/images/how-plane.jpg",
    },
    {
      num: "02",
      titleEs: "35 – 40 min de vuelo",
      titleEn: "35 – 40 min scenic flight",
      descEs: "Sobrevuela el Caribe en avioneta hasta avistar la barrera turquesa del parque.",
      descEn: "Fly over the Caribbean in a commuter aircraft until turquoise reefs appear below.",
      img: "./assets/images/how-cays.jpg",
    },
    {
      num: "03",
      titleEs: "Recepción en Gran Roque",
      titleEn: "Gran Roque welcome",
      descEs: "Nuestro equipo roqueño te recibe en la pista y te acompaña directo a tu posada.",
      descEn: "Our local island hosts greet you on the tarmac and escort you right to your inn.",
      img: "./assets/images/gallery-1.jpg",
    },
  ];

  return (
    <div className="relative z-10 w-full">
      {/* Hero Aerial Propeller Plane over Los Roques */}
      <section className="relative h-[360px] w-full overflow-hidden bg-[#0D5967]">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/how-plane.jpg"
          alt="Avioneta sobrevolando el Archipiélago Los Roques"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.42) 0%, rgba(11,52,60,0.08) 48%, rgba(11,52,60,0.5) 100%)",
          }}
        />
        <div className="absolute bottom-11 inset-x-0 z-20 text-center">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-white drop-shadow">
            MAIQUETÍA (CCS) → GRAN ROQUE (LRV)
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro + 3 Quick Capsules */}
      <section className="px-5 pt-3 pb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7D8B]">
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
          className="mt-1.5 text-[33px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3 max-w-[340px] text-[13.8px] text-[#4B656C]"
          text={
            isEs
              ? "La mejor manera de llegar a Los Roques es tomando un **vuelo local desde la terminal nacional de Maiquetía (CCS)**. Nosotros nos encargamos de coordinarlo contigo."
              : "The easiest way to reach Los Roques is a **domestic flight from Maiquetía National Terminal (CCS)**. We coordinate every detail for you."
          }
        />

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F6F8] px-3 py-1.5 text-[11.5px] font-bold text-[#114B54]">
            <Plane className="h-3.5 w-3.5 text-[#0F7D8B]" /> Maiquetía (CCS)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F6F8] px-3 py-1.5 text-[11.5px] font-bold text-[#114B54]">
            <Clock className="h-3.5 w-3.5 text-[#0F7D8B]" /> 35–40 min
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F6F8] px-3 py-1.5 text-[11.5px] font-bold text-[#114B54]">
            <Luggage className="h-3.5 w-3.5 text-[#0F7D8B]" /> 10 kg + 3 kg
          </span>
        </div>
      </section>

      {/* 3 Visual Arrival Steps */}
      <section className="px-5 pb-6">
        <h2 className="mb-3.5 text-center text-[23px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Tu llegada paso a paso" : "Your arrival in 3 steps"}
        </h2>
        <div className="flex flex-col gap-3">
          {steps.map((s, idx) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="flex items-center gap-3.5 rounded-[22px] border border-[#114B54]/12 bg-white/84 p-3 shadow-[0_8px_24px_rgba(11,52,60,0.06)] backdrop-blur-md"
            >
              <img
                src={s.img}
                alt={isEs ? s.titleEs : s.titleEn}
                loading="lazy"
                className="h-[74px] w-[74px] shrink-0 rounded-[16px] object-cover"
              />
              <div className="min-w-0">
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0F7D8B]">
                  {isEs ? `Paso ${s.num}` : `Step ${s.num}`}
                </span>
                <h3 className="text-[15.5px] font-extrabold text-[#114B54]">
                  {isEs ? s.titleEs : s.titleEn}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-snug text-[#4B656C]">
                  {isEs ? s.descEs : s.descEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Practical Rules in Liquid Glass Accordion */}
      <section className="px-5 pb-7">
        <h2 className="mb-3.5 text-center text-[23px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Información clave antes de volar" : "Essential tips before flying"}
        </h2>
        <LiquidGlassAccordion items={flightRules} defaultOpenId="diurno" />
      </section>

      {/* Repaired Conversion Block (Before: 0 CTAs!) */}
      <section className="px-5 pb-6">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] via-[#114B54] to-[#0F7D8B] p-6 text-center text-white shadow-[0_18px_40px_rgba(11,52,60,0.24)]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#74C7D2]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isEs ? "COORDINACIÓN DIRECTA" : "LOCAL FLIGHT CONCIERGE"}
          </span>
          <h2 className="mt-3 text-[23px] font-extrabold leading-tight">
            {isEs
              ? "¿Quieres que coordinemos tus boletos o vuelo privado?"
              : "Want us to arrange your tickets or private charter?"}
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-white/82">
            {isEs
              ? "Nos encargamos de tus vuelos nacionales, recepción en pista, posada y lanchas para que solo hagas tu maleta."
              : "We handle domestic flights, tarmac reception, boutique stay and boats so you only pack your bag."}
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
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
            <ShinyButton
              variant="petrol"
              size="sm"
              fullWidth
              onClick={() => onNavigate("alojamiento")}
            >
              {isEs ? "Ver posadas disponibles" : "Explore boutique inns"}
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* Poetic Horizon Quote (Sri Ramana Maharshi preserved from original page) */}
      <section className="relative h-[220px] w-full overflow-hidden mt-2">
        <ShorelineWaveEdge position="top" />
        <img
          src="./assets/images/gallery-2.jpg"
          alt="Horizonte sereno en Los Roques"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0B343C]/58 flex items-center justify-center px-7 text-center">
          <blockquote className="text-[15.5px] font-semibold leading-relaxed text-white drop-shadow">
            {isEs
              ? "«Tu propia Autorrealización es el mayor servicio que puedes brindar al mundo.»"
              : "“Your own Self-Realization is the greatest service you can render the world.”"}
            <cite className="mt-2 block text-[10.5px] font-bold not-italic uppercase tracking-[0.18em] text-[#74C7D2]">
              — Sri Ramana Maharshi
            </cite>
          </blockquote>
        </div>
        <ShorelineWaveEdge position="bottom" />
      </section>
    </div>
  );
}
