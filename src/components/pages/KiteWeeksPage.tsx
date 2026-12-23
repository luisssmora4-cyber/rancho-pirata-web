import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, FileText, MessageCircle, Wind } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { LiquidGlassAccordion } from "@/components/effects/LiquidGlassAccordion";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface KiteWeeksPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

const DATES_2027 = [
  { id: "feb", labelEs: "11–16 Feb", labelEn: "Feb 11–16", fullEs: "11–16 de febrero 2027", fullEn: "Feb 11–16, 2027", statusEs: "Cupos abiertos", statusEn: "Spots open" },
  { id: "mar", labelEs: "4–9 Mar", labelEn: "Mar 4–9", fullEs: "4–9 de marzo 2027", fullEn: "Mar 4–9, 2027", statusEs: "Cupos abiertos", statusEn: "Spots open" },
  { id: "abr", labelEs: "1–6 Abr", labelEn: "Apr 1–6", fullEs: "1–6 de abril 2027", fullEn: "Apr 1–6, 2027", statusEs: "Últimos cupos", statusEn: "Limited spots" },
];

export function KiteWeeksPage({ lang, onNavigate, onOpenLightbox }: KiteWeeksPageProps) {
  const isEs = lang === "es";
  const [selectedDate, setSelectedDate] = useState(DATES_2027[0]);

  const pillars = [
    {
      num: "01",
      tagEs: "VUELOS",
      tagEn: "FLIGHTS",
      titleEs: "Caracas – Los Roques",
      titleEn: "Caracas – Los Roques",
      descEs: "Ida y vuelta incluidos · 10 kg equipaje facturado + 3 kg equipaje de mano.",
      descEn: "Round-trip included · 10 kg checked baggage + 3 kg carry-on.",
    },
    {
      num: "02",
      tagEs: "LANCHA DE APOYO",
      tagEn: "SUPPORT BOAT",
      titleEs: "Toda la semana",
      titleEn: "Full-week boat",
      descEs: "Traslados diarios, kite safaris, downwinds, asistencia en playa/agua y briefing diario de viento.",
      descEn: "Daily transfers, kite safaris, downwinds, beach/water rescue and daily wind briefing.",
    },
    {
      num: "03",
      tagEs: "CASA MANI",
      tagEn: "CASA MANI",
      titleEs: "5 noches Full Board",
      titleEn: "5 nights Full Board",
      descEs: "Habitación doble privada con baño, Wi-Fi satelital, desayuno, almuerzo de playa, cena y toallas.",
      descEn: "Private double room with bath, satellite Wi-Fi, breakfast, beach lunch, dinner & beach towels.",
    },
    {
      num: "04",
      tagEs: "FOTOGRAFÍA",
      tagEn: "PHOTOGRAPHY",
      titleEs: "Cobertura toda la semana",
      titleEn: "All-week media",
      descEs: "Sesiones fotográficas profesionales dentro y fuera del agua durante toda la expedición.",
      descEn: "Professional action & lifestyle photo coverage on and off the water all week.",
    },
  ];

  const itinerary = [
    {
      dayEs: "Día 1 · Llegada",
      dayEn: "Day 1 · Arrival",
      textEs: "Vuelo CCS–Los Roques · Check-in en Casa Mani · Briefing de bienvenida · 1.ª sesión de kite.",
      textEn: "CCS–Los Roques flight · Casa Mani check-in · Welcome briefing · First kite session.",
      img: "./assets/images/kite-action-1.jpg",
    },
    {
      dayEs: "Días 2 al 4 · Safaris",
      dayEn: "Days 2–4 · Safaris",
      textEs: "Sesiones diarias adaptadas al viento y nivel del grupo · Diferentes spots y kite safaris.",
      textEn: "Daily kite sessions matched to wind & group level · Multiple pristine cays & safaris.",
      img: "./assets/images/kite-camp-sandbar.jpg",
    },
    {
      dayEs: "Día 5 · Sunset Kite",
      dayEn: "Day 5 · Sunset Kite",
      textEs: "Kite safari de día completo en bancos vírgenes + mágica sesión al atardecer.",
      textEn: "Full-day remote sandbar kite safari + golden-hour sunset session.",
      img: "./assets/images/kite-action-2.jpg",
    },
    {
      dayEs: "Día 6 · Cierre",
      dayEn: "Day 6 · Wrap-up",
      textEs: "Última sesión matutina · Check-out en posada · Vuelo de regreso Los Roques–Caracas.",
      textEn: "Final morning session · Inn check-out · Return flight Los Roques–Caracas.",
      img: "./assets/images/srv-kite.jpg",
    },
  ];

  const faqItems = [
    {
      id: "nivel",
      tag: "FAQ 01",
      title: isEs ? "¿Cuál es el nivel mínimo de kitesurf requerido?" : "What is the minimum kitesurfing level?",
      content: isEs
        ? "Ideal para riders independientes capaces de ceñir (upwind) para disfrutar los kite safaris y downwinds. Si necesitas coaching o progresión guiada, consúltanos antes de reservar."
        : "Best suited for independent riders able to ride upwind to fully enjoy safaris and downwinds. Coaching add-ons can be arranged on request.",
    },
    {
      id: "equipo",
      tag: "FAQ 02",
      title: isEs ? "¿Debo llevar mi propio equipo o alquilan?" : "Should I bring my own gear or can I rent?",
      content: isEs
        ? "Puedes viajar con tu equipo personal (te orientamos con el peso aéreo de tu boardbag) o solicitar reserva anticipada de equipo en la isla."
        : "You can bring your personal gear (we advise on domestic boardbag rules) or request advance gear rental on the island.",
    },
    {
      id: "cometas",
      tag: "FAQ 03",
      title: isEs ? "¿Qué medidas de cometa recomiendan Feb–Abr?" : "Recommended kite sizes for Feb–Apr?",
      content: isEs
        ? "La temporada de alisios ofrece vientos constantes entre 16 y 22 nudos. La mayoría de los riders navegan con 9 m, 10 m y 12 m según peso y tabla."
        : "Trade winds blow steady at 16–22 knots. Most riders rotate 9m, 10m and 12m kites depending on weight and board.",
    },
    {
      id: "pago",
      tag: "FAQ 04",
      title: isEs ? "¿Cómo aparto mi cupo y hay habitación individual?" : "How do I reserve my spot & single rooms?",
      content: isEs
        ? "Los grupos son estrictamente reducidos. El cupo se confirma mediante abono inicial por transferencia o pago coordinado; también consultamos disponibilidad de base individual."
        : "Group size is strictly capped. Spots are secured with an initial deposit; ask us via WhatsApp for single-occupancy availability.",
    },
  ];

  const waUrl = buildWhatsAppUrl(
    isEs
      ? `Hola Rancho Pirata, quiero información de cupos y reserva para Kite Weeks Los Roques 2027 (${selectedDate.fullEs}).`
      : `Hello Rancho Pirata, I'd like spot availability and booking details for Kite Weeks Los Roques 2027 (${selectedDate.fullEn}).`
  );

  return (
    <div className="relative z-10 w-full">
      {/* Hero Aerial Kite Sandbar (with Global Header restored!) */}
      <section className="relative h-[375px] w-full overflow-hidden bg-[#0B343C]">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/kite-hero-drone.jpg"
          alt="Kite Weeks Los Roques 2027 sobre banco de arena turquesa"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.44) 0%, rgba(11,52,60,0.08) 46%, rgba(11,52,60,0.54) 100%)",
          }}
        />
        <div className="absolute bottom-11 inset-x-0 z-20 text-center">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-white drop-shadow">
            {isEs ? "6 DÍAS · 5 NOCHES · TODO INCLUIDO" : "6 DAYS · 5 NIGHTS · ALL INCLUSIVE"}
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro + Interactive 2027 Date Selector */}
      <section className="px-5 pt-3 pb-6 text-center">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0F7D8B] whitespace-nowrap">
          <Wind className="h-3.5 w-3.5 shrink-0" />
          {isEs ? "EXPEDICIÓN DE VIENTO · CUPOS LIMITADOS" : "WIND EXPEDITION · SMALL GROUPS"}
        </span>
        <TypedHeading
          as="h1"
          speed={34}
          text="Kite Weeks 2027"
          className="mt-1.5 text-[36px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-2.5 max-w-[340px] text-[13.6px] text-[#4B656C]"
          text={
            isEs
              ? "Una semana diseñada alrededor del **viento, el agua plana y los mejores spots** del archipiélago, con vuelos, Casa Mani, comidas, lancha de apoyo y fotografía resueltos."
              : "A full week built around **steady trade winds, flat turquoise water and pristine spots**, with flights, Casa Mani, meals, support boat and photography all sorted."
          }
        />

        {/* 3 Official 2027 Dates */}
        <div className="mt-4">
          <p className="mb-2 flex items-center justify-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#114B54]">
            <Calendar className="h-3.5 w-3.5 text-[#0F7D8B]" />
            {isEs ? "Fechas oficiales 2027:" : "Official 2027 dates:"}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {DATES_2027.map((d) => {
              const active = d.id === selectedDate.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={cn(
                    "flex flex-col items-center rounded-2xl border px-3.5 py-2 transition-all cursor-pointer",
                    active
                      ? "border-[#114B54] bg-[#114B54] text-white shadow-[0_8px_20px_rgba(17,75,84,0.28)]"
                      : "border-[#114B54]/18 bg-white/85 text-[#114B54]"
                  )}
                >
                  <span className="text-[12.5px] font-extrabold">
                    {isEs ? d.labelEs : d.labelEn}
                  </span>
                  <span
                    className={cn(
                      "text-[9.5px] font-semibold",
                      active ? "text-[#74C7D2]" : "text-[#0F7D8B]"
                    )}
                  >
                    {isEs ? d.statusEs : d.statusEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <ShinyButton variant="petrol" href={waUrl} target="_blank">
            {isEs
              ? `Asegurar cupo · ${selectedDate.labelEs}`
              : `Reserve spot · ${selectedDate.labelEn}`}
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
        </div>
      </section>

      {/* 4 Included Pillars + Honest Exclusions */}
      <section className="px-5 pb-6">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Tu semana todo resuelto" : "Everything included"}
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="rounded-[20px] border border-[#114B54]/12 bg-white/84 p-3.5 shadow-[0_6px_18px_rgba(11,52,60,0.05)] backdrop-blur-md"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0F7D8B]">
                {p.num} · {isEs ? p.tagEs : p.tagEn}
              </span>
              <h3 className="mt-1 text-[14px] font-extrabold text-[#114B54]">
                {isEs ? p.titleEs : p.titleEn}
              </h3>
              <p className="mt-1 text-[11.8px] leading-snug text-[#4B656C]">
                {isEs ? p.descEs : p.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-[18px] border border-[#114B54]/14 bg-white/78 px-4 py-3 text-[12px] leading-relaxed text-[#4B656C]">
          <strong className="text-[#114B54]">
            {isEs ? "No incluye: " : "Not included: "}
          </strong>
          {isEs
            ? "vuelo internacional hasta Caracas, equipo personal de kite, entrada al Parque Nacional y propinas."
            : "international flights to Caracas, personal kite gear, National Park entry fee and gratuities."}
        </div>
      </section>

      {/* 4-Card Visual Itinerary */}
      <section className="px-5 pb-6">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Así vivirás la semana" : "Your week day by day"}
        </h2>
        <div className="flex flex-col gap-3">
          {itinerary.map((item, idx) => (
            <motion.div
              key={item.dayEs}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.42 }}
              className="flex items-center gap-3.5 rounded-[22px] border border-[#114B54]/12 bg-white/86 p-3 shadow-[0_8px_22px_rgba(11,52,60,0.06)]"
            >
              <img
                src={item.img}
                alt={isEs ? item.dayEs : item.dayEn}
                loading="lazy"
                onClick={() =>
                  onOpenLightbox(
                    itinerary.map((x) => x.img),
                    idx
                  )
                }
                className="h-[78px] w-[78px] shrink-0 rounded-[16px] object-cover cursor-pointer"
              />
              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#0F7D8B]">
                  {isEs ? item.dayEs : item.dayEn}
                </h3>
                <p className="mt-0.5 text-[12.4px] leading-snug text-[#4B656C]">
                  {isEs ? item.textEs : item.textEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Casa Mani HQ + Real Dossier PDF */}
      <section className="px-5 pb-6">
        <div className="relative overflow-hidden rounded-[26px] bg-[#0B343C] shadow-[0_16px_36px_rgba(11,52,60,0.22)]">
          <img
            src="./assets/images/mani-lounge.jpg"
            alt="Interior de Casa Mani, sede oficial de Kite Weeks"
            loading="lazy"
            onClick={() =>
              onOpenLightbox(
                [
                  "./assets/images/mani-lounge.jpg",
                  "./assets/images/mani-1.jpg",
                  "./assets/images/mani-2.jpg",
                ],
                0
              )
            }
            className="h-[225px] w-full object-cover cursor-pointer"
          />
          <div
            className="absolute inset-0 flex flex-col justify-end p-5 text-white"
            style={{
              background:
                "linear-gradient(to top, rgba(11,52,60,0.92) 0%, rgba(11,52,60,0.34) 55%, transparent 100%)",
            }}
          >
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#74C7D2]">
              {isEs ? "SEDE OFICIAL · 5 NOCHES" : "OFFICIAL HQ · 5 NIGHTS"}
            </span>
            <h3 className="mt-1 text-[21px] font-extrabold">Casa Mani · Gran Roque</h3>
            <div className="mt-3">
              <ShinyButton
                variant="aqua"
                size="sm"
                href="./assets/docs/Casa_Mani_Dossier.pdf"
                target="_blank"
              >
                <FileText className="h-3.5 w-3.5" />
                {isEs ? "Descargar Dossier Casa Mani (PDF)" : "Download Casa Mani Dossier (PDF)"}
              </ShinyButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="px-5 pb-7">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Preguntas frecuentes" : "Key questions"}
        </h2>
        <LiquidGlassAccordion items={faqItems} defaultOpenId="nivel" />
      </section>

      {/* Scarcity & Booking Close (With REAL Contact + Instagram + WhatsApp links!) */}
      <section className="px-5 pb-6">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] via-[#114B54] to-[#0D4A54] p-6 text-center text-white shadow-[0_20px_48px_rgba(11,52,60,0.3)]">
          <img
            src="./assets/images/rp-oval.png"
            alt="Monograma RP Rancho Pirata"
            className="mx-auto mb-3 h-14 w-auto object-contain invert brightness-200 opacity-90"
          />
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#74C7D2]">
            {isEs ? "FORMATO GRUPO REDUCIDO" : "SMALL GROUP FORMAT"}
          </span>
          <h2 className="mt-1.5 text-[29px] font-extrabold">
            {isEs ? "Desde " : "From "}
            <span className="text-[#74C7D2]">$2.700 USD</span>
          </h2>
          <p className="mt-1 text-[12.5px] text-white/80">
            {isEs
              ? "Por persona en habitación doble · Cupos limitados para movernos ágilmente entre spots."
              : "Per rider in shared double room · Limited spots for maximum agility across spots."}
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            <ShinyButton variant="aqua" fullWidth href={waUrl} target="_blank">
              <MessageCircle className="h-4 w-4" />
              {isEs ? "Reservar por WhatsApp" : "Book via WhatsApp"}
            </ShinyButton>
            <div className="grid grid-cols-2 gap-2">
              <ShinyButton
                variant="petrol"
                size="sm"
                onClick={() => onNavigate("contacto")}
              >
                {isEs ? "Ir a Contacto" : "Contact Page"}
              </ShinyButton>
              <ShinyButton
                variant="petrol"
                size="sm"
                href="https://instagram.com/ranchopirata.losroques"
                target="_blank"
              >
                Instagram ↗
              </ShinyButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
