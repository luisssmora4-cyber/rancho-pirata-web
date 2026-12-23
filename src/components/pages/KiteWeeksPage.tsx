import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, FileText, MessageCircle, Wind } from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { OriginButton } from "@/components/effects/OriginButton";
import { LiquidGlassAccordion } from "@/components/effects/LiquidGlassAccordion";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface KiteWeeksPageProps {
  lang: Lang;
  logoDocked: boolean;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

const DATES_2027 = [
  { id: "feb", labelEs: "11–16 Feb", labelEn: "Feb 11–16", fullEs: "11–16 de febrero 2027", fullEn: "Feb 11–16, 2027", statusEs: "Cupos abiertos", statusEn: "Spots open" },
  { id: "mar", labelEs: "4–9 Mar", labelEn: "Mar 4–9", fullEs: "4–9 de marzo 2027", fullEn: "Mar 4–9, 2027", statusEs: "Cupos abiertos", statusEn: "Spots open" },
  { id: "abr", labelEs: "1–6 Abr", labelEn: "Apr 1–6", fullEs: "1–6 de abril 2027", fullEn: "Apr 1–6, 2027", statusEs: "Últimos cupos", statusEn: "Limited spots" },
];

export function KiteWeeksPage({
  lang,
  logoDocked,
  onNavigate,
  onOpenLightbox,
}: KiteWeeksPageProps) {
  const isEs = lang === "es";
  const [selectedDate, setSelectedDate] = useState(DATES_2027[0]);

  const pillars = [
    {
      num: "01",
      tagEs: "VUELOS",
      tagEn: "FLIGHTS",
      titleEs: "Caracas – Los Roques",
      titleEn: "Caracas – Los Roques",
      descEs: "Ida y vuelta incluidos · 10 kg facturado + 3 kg mano.",
      descEn: "Round-trip included · 10 kg checked + 3 kg carry-on.",
    },
    {
      num: "02",
      tagEs: "LANCHA",
      tagEn: "BOAT",
      titleEs: "Apoyo toda la semana",
      titleEn: "Full-week boat",
      descEs: "Safaris, downwinds, rescate en agua y briefing diario.",
      descEn: "Safaris, downwinds, water rescue and daily wind briefing.",
    },
    {
      num: "03",
      tagEs: "CASA MANI",
      tagEn: "CASA MANI",
      titleEs: "5 noches Full Board",
      titleEn: "5 nights Full Board",
      descEs: "Hab. doble privada, Wi-Fi satelital, todas las comidas y toallas.",
      descEn: "Private double room, satellite Wi-Fi, all meals & towels.",
    },
    {
      num: "04",
      tagEs: "FOTOGRAFÍA",
      tagEn: "MEDIA",
      titleEs: "Cobertura toda la semana",
      titleEn: "All-week photography",
      descEs: "Fotos profesionales dentro y fuera del agua.",
      descEn: "Professional photo coverage on and off the water.",
    },
  ];

  const itinerary = [
    {
      dayEs: "Día 1 · Llegada",
      dayEn: "Day 1 · Arrival",
      textEs: "Vuelo CCS–Los Roques, check-in en Casa Mani, briefing y primera sesión.",
      textEn: "CCS–Los Roques flight, Casa Mani check-in, briefing & first session.",
      img: "./assets/images/kite-action-1.jpg",
    },
    {
      dayEs: "Días 2 al 4 · Safaris",
      dayEn: "Days 2–4 · Safaris",
      textEs: "Sesiones diarias según viento y nivel del grupo en distintos cayos.",
      textEn: "Daily kite sessions matched to wind & level across pristine cays.",
      img: "./assets/images/kite-camp-sandbar.jpg",
    },
    {
      dayEs: "Día 5 · Sunset Kite",
      dayEn: "Day 5 · Sunset Kite",
      textEs: "Safari de día completo en bancos vírgenes + sesión al atardecer.",
      textEn: "Full-day remote sandbar safari + golden-hour sunset session.",
      img: "./assets/images/kite-action-2.jpg",
    },
    {
      dayEs: "Día 6 · Cierre",
      dayEn: "Day 6 · Wrap-up",
      textEs: "Última sesión matutina, check-out y vuelo de regreso a Caracas.",
      textEn: "Final morning session, check-out & return flight to Caracas.",
      img: "./assets/images/srv-kite.jpg",
    },
  ];

  const faqItems = [
    {
      id: "nivel",
      tag: "FAQ 01",
      title: isEs ? "¿Cuál es el nivel mínimo requerido?" : "Minimum kitesurfing level?",
      content: isEs
        ? "Ideal para riders independientes que ciñen (upwind) para disfrutar los safaris y downwinds. También coordinamos coaching bajo solicitud."
        : "Best for independent upwind riders to enjoy safaris and downwinds. Coaching add-ons available on request.",
    },
    {
      id: "equipo",
      tag: "FAQ 02",
      title: isEs ? "¿Debo llevar mi propio equipo o alquilan?" : "Bring own gear or rent?",
      content: isEs
        ? "Puedes traer tu equipo personal (te guiamos con el peso aéreo) o coordinar alquiler anticipado en la isla."
        : "Bring your own gear (we guide on baggage limits) or arrange advance gear rental on the island.",
    },
    {
      id: "cometas",
      tag: "FAQ 03",
      title: isEs ? "¿Qué medidas de cometa llevar Feb–Abr?" : "Recommended kite sizes Feb–Apr?",
      content: isEs
        ? "Los alisios promedian 16–22 nudos. Lo más usado son cometas de 9 m, 10 m y 12 m."
        : "Trade winds average 16–22 knots. Most riders rotate 9m, 10m and 12m kites.",
    },
    {
      id: "pago",
      tag: "FAQ 04",
      title: isEs ? "¿Cómo aparto mi cupo y habitación individual?" : "Booking deposit & single rooms?",
      content: isEs
        ? "Los cupos son reducidos y se apartan con abono inicial. Consulta disponibilidad individual directo por WhatsApp."
        : "Limited small-group spots secured via initial deposit. Ask on WhatsApp for single-room options.",
    },
  ];

  const waUrl = buildWhatsAppUrl(
    isEs
      ? `Hola Rancho Pirata, quiero información de cupos y reserva para Kite Weeks Los Roques 2027 (${selectedDate.fullEs}).`
      : `Hello Rancho Pirata, I'd like spot availability and booking details for Kite Weeks Los Roques 2027 (${selectedDate.fullEn}).`
  );

  return (
    <div className="relative z-10 w-full pb-12">
      {/* Full-Screen Aerial Kite Video (same-video poster, NO caption, mist safely behind text) */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-kite.mp4"
        posterSrc="./assets/video/poster-kite.jpg"
        showCenterLogo={false}
        showCaption={false}
        bidirectionalMist={true}
        logoDocked={logoDocked}
      />

      {/* Intro with Larger Title & Generous Letter/Line Spacing */}
      <section className="relative z-20 mx-auto max-w-[960px] px-5 lg:px-8 pt-8 lg:pt-14 pb-7 lg:pb-12 text-center">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] lg:text-[12.5px] font-extrabold uppercase tracking-[0.16em] text-[#0F7D8B]">
          <Wind className="h-3.5 w-3.5 shrink-0" />
          {isEs ? "EXPEDICIÓN DE VIENTO · CUPOS LIMITADOS" : "WIND EXPEDITION · SMALL GROUPS"}
        </span>
        <TypedHeading
          as="h1"
          speed={32}
          text="Kite Weeks 2027"
          className="mt-2.5 text-[42px] lg:text-[64px] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-4 max-w-[340px] lg:max-w-[600px] text-[14.5px] lg:text-[17.5px] leading-[1.72] tracking-[0.012em] text-[#4B656C]"
          text={
            isEs
              ? "Una semana alrededor del **viento, agua plana y los mejores spots**, con vuelos, Casa Mani, comidas, lancha y fotografía incluidos."
              : "A full week built around **steady trade winds, flat water and top spots**, with flights, Casa Mani, meals, support boat & media."
          }
        />

        {/* Official 2027 Dates */}
        <div className="mt-5 lg:mt-7">
          <p className="mb-2.5 flex items-center justify-center gap-1.5 text-[11.5px] lg:text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#114B54]">
            <Calendar className="h-3.5 w-3.5 text-[#0F7D8B]" />
            {isEs ? "Fechas oficiales 2027:" : "Official 2027 dates:"}
          </p>
          <div className="flex flex-wrap justify-center gap-2 lg:gap-3">
            {DATES_2027.map((d) => {
              const active = d.id === selectedDate.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={cn(
                    "flex flex-col items-center rounded-2xl border px-4 lg:px-6 py-2.5 lg:py-3 transition-all cursor-pointer",
                    active
                      ? "border-[#114B54] bg-[#114B54] text-white shadow-[0_8px_20px_rgba(17,75,84,0.28)]"
                      : "border-[#114B54]/18 bg-white/84 text-[#114B54] backdrop-blur-sm"
                  )}
                >
                  <span className="text-[13px] lg:text-[15px] font-extrabold tracking-[0.01em]">
                    {isEs ? d.labelEs : d.labelEn}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 text-[10px] lg:text-[11px] font-semibold",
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

        <div className="mt-6 lg:mt-8 flex justify-center">
          <ShinyButton variant="petrol" size="lg" href={waUrl} target="_blank">
            {isEs
              ? `Asegurar cupo · ${selectedDate.labelEs}`
              : `Reserve spot · ${selectedDate.labelEn}`}
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
        </div>
      </section>

      {/* 4 Included Pillars — 2x2 mobile, 4-across PC */}
      <section className="relative z-20 mx-auto max-w-[1120px] px-5 lg:px-8 pb-8 lg:pb-14">
        <h2 className="mb-4 lg:mb-7 text-center text-[28px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Tu semana todo resuelto" : "Everything included"}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="rounded-[22px] border border-white/80 bg-white/78 p-4 lg:p-5 shadow-[0_8px_22px_rgba(11,52,60,0.06)] backdrop-blur-md"
            >
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0F7D8B]">
                {p.num} · {isEs ? p.tagEs : p.tagEn}
              </span>
              <h3 className="mt-1.5 text-[15px] lg:text-[17px] font-extrabold leading-snug text-[#114B54]">
                {isEs ? p.titleEs : p.titleEn}
              </h3>
              <p className="mt-1.5 text-[12.5px] lg:text-[13.8px] leading-[1.58] tracking-[0.01em] text-[#4B656C]">
                {isEs ? p.descEs : p.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3.5 lg:mt-5 rounded-[20px] border border-[#114B54]/14 bg-white/78 px-4 lg:px-6 py-3.5 text-[12.8px] lg:text-[14px] leading-[1.62] tracking-[0.01em] text-[#4B656C] backdrop-blur-sm text-center">
          <strong className="text-[#114B54]">
            {isEs ? "No incluye: " : "Not included: "}
          </strong>
          {isEs
            ? "vuelo internacional, equipo personal de kite, tasa del Parque Nacional y propinas."
            : "international flights, personal kite gear, National Park entry fee and gratuities."}
        </div>
      </section>

      {/* 4-Card Visual Itinerary — 2 columns on PC */}
      <section className="relative z-20 mx-auto max-w-[1100px] px-5 lg:px-8 pb-8 lg:pb-14">
        <h2 className="mb-4 lg:mb-7 text-center text-[28px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Así vivirás la semana" : "Your week day by day"}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-5">
          {itinerary.map((item, idx) => (
            <motion.div
              key={item.dayEs}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.42 }}
              className="flex items-center gap-3.5 lg:gap-5 rounded-[24px] border border-white/80 bg-white/80 p-3.5 lg:p-4.5 shadow-[0_8px_24px_rgba(11,52,60,0.06)] backdrop-blur-md"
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
                className="h-[82px] w-[82px] lg:h-[112px] lg:w-[112px] shrink-0 rounded-[18px] object-cover cursor-pointer"
              />
              <div>
                <h3 className="text-[15.5px] lg:text-[18px] font-extrabold tracking-[0.005em] text-[#0F7D8B]">
                  {isEs ? item.dayEs : item.dayEn}
                </h3>
                <p className="mt-1 text-[13px] lg:text-[14.2px] leading-[1.58] tracking-[0.01em] text-[#4B656C]">
                  {isEs ? item.textEs : item.textEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SEDE OFICIAL CASA MANI — BIG SHOWCASE PHOTO ON MOBILE & PC! */}
      <section className="relative z-20 mx-auto max-w-[1060px] px-5 lg:px-8 pb-8 lg:pb-14">
        <div className="relative overflow-hidden rounded-[30px] bg-[#0B343C] shadow-[0_18px_42px_rgba(11,52,60,0.24)]">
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
                  "./assets/images/mani-3.jpg",
                ],
                0
              )
            }
            className="h-[360px] lg:h-[490px] w-full object-cover cursor-pointer transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 flex flex-col justify-end p-6 lg:p-10 text-white"
            style={{
              background:
                "linear-gradient(to top, rgba(7,35,41,0.92) 0%, rgba(7,35,41,0.34) 48%, transparent 100%)",
            }}
          >
            <span className="text-[11px] lg:text-[12.5px] font-extrabold uppercase tracking-[0.2em] text-[#74C7D2]">
              {isEs ? "SEDE OFICIAL · 5 NOCHES" : "OFFICIAL HQ · 5 NIGHTS"}
            </span>
            <h3 className="mt-1.5 text-[27px] lg:text-[38px] font-extrabold leading-tight">
              Casa Mani · Gran Roque
            </h3>
            <p className="mt-1.5 max-w-[520px] text-[13px] lg:text-[16px] leading-[1.55] text-white/85">
              {isEs
                ? "Tu refugio de descanso después de cada sesión de viento."
                : "Your island sanctuary to unwind after every wind session."}
            </p>
            <div className="mt-4 lg:mt-6">
              <OriginButton
                variant="soft"
                size="md"
                href="./assets/docs/Casa_Mani_Dossier.pdf"
                target="_blank"
              >
                <FileText className="h-4 w-4" />
                {isEs ? "Descargar Dossier Casa Mani (PDF)" : "Download Casa Mani Dossier (PDF)"}
              </OriginButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8 pb-8 lg:pb-12">
        <h2 className="mb-4 lg:mb-6 text-center text-[28px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Preguntas frecuentes" : "Key questions"}
        </h2>
        <LiquidGlassAccordion items={faqItems} defaultOpenId="nivel" />
      </section>

      {/* Scarcity & Booking Close */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] via-[#114B54] to-[#0D4A54] p-6 lg:p-10 text-center text-white shadow-[0_20px_48px_rgba(11,52,60,0.28)]">
          <img
            src="./assets/images/rp-oval.png"
            alt="Monograma RP Rancho Pirata"
            className="mx-auto mb-3 h-14 w-auto object-contain invert brightness-200 opacity-90"
          />
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#74C7D2]">
            {isEs ? "FORMATO GRUPO REDUCIDO" : "SMALL GROUP FORMAT"}
          </span>
          <h2 className="mt-2 text-[32px] lg:text-[42px] font-extrabold leading-tight">
            {isEs ? "Desde " : "From "}
            <span className="text-[#74C7D2]">$2.700 USD</span>
          </h2>
          <p className="mt-2 text-[13.5px] lg:text-[16px] leading-[1.6] tracking-[0.01em] text-white/82">
            {isEs
              ? "Por persona en habitación doble · Cupos limitados."
              : "Per rider in shared double room · Limited spots."}
          </p>

          <div className="mt-5 lg:mt-7 mx-auto max-w-[440px] flex flex-col gap-2.5">
            <ShinyButton variant="aqua" size="lg" fullWidth href={waUrl} target="_blank">
              <MessageCircle className="h-4 w-4" />
              {isEs ? "Reservar por WhatsApp" : "Book via WhatsApp"}
            </ShinyButton>
            <div className="grid grid-cols-2 gap-2.5">
              <OriginButton
                variant="outline"
                size="sm"
                onClick={() => onNavigate("contacto")}
              >
                {isEs ? "Ir a Contacto" : "Contact Page"}
              </OriginButton>
              <OriginButton
                variant="outline"
                size="sm"
                href="https://instagram.com/ranchopirata.losroques"
                target="_blank"
              >
                Instagram ↗
              </OriginButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
