import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Anchor, ArrowRight, Check, Compass, MessageCircle, Sun } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import type { Lang } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface BoatCharterPageProps {
  lang: Lang;
  onOpenLightbox: (images: string[], index: number) => void;
}

export function BoatCharterPage({ lang, onOpenLightbox }: BoatCharterPageProps) {
  const isEs = lang === "es";
  const [date, setDate] = useState("");
  const [pax, setPax] = useState("4");
  const [tripType, setTripType] = useState("Full Day VIP / Cayos");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedWa, setSubmittedWa] = useState<string | null>(null);

  const timeline = [
    {
      time: "09:00",
      titleEs: "Zarpe privado",
      titleEn: "Private departure",
      subEs: "Muelle de Gran Roque",
      subEn: "Gran Roque pier",
      img: "./assets/images/boat-service-1.jpg",
    },
    {
      time: "11:00",
      titleEs: "Tu Cayo VIP",
      titleEn: "Your VIP Cay",
      subEs: "Toldo estrella y sillas",
      subEn: "Star canopy & chairs",
      img: "./assets/images/srv-fullday-canopy.jpg",
    },
    {
      time: "14:00",
      titleEs: "Snorkel & Bajos",
      titleEn: "Snorkel & Reefs",
      subEs: "Corales y agua turquesa",
      subEn: "Living corals & flats",
      img: "./assets/images/srv-snorkel.jpg",
    },
    {
      time: "17:15",
      titleEs: "Atardecer",
      titleEn: "Sunset cruise",
      subEs: "Regreso navegando",
      subEn: "Golden hour return",
      img: "./assets/images/boat-service-2.jpg",
    },
  ];

  const routes = [
    {
      id: "01",
      titleEs: "Mini Tour Clásico",
      titleEn: "Classic Mini Tour",
      descEs: "Recorrido por 2 a 3 cayos cercanos (Francisquí, Crasquí, Madrisquí) con snorkel guiado.",
      descEn: "Visit 2–3 iconic nearby cays (Francisquí, Crasquí, Madrisquí) with guided snorkeling.",
    },
    {
      id: "02",
      titleEs: "Expedición Cayos Lejanos",
      titleEn: "Remote Cays Expedition",
      descEs: "Navegación privada hacia Cayo de Agua, Dos Mosquises, Carenero y bancos vírgenes.",
      descEn: "Private crossing to Cayo de Agua, Dos Mosquises, Carenero and untouched sandbars.",
    },
    {
      id: "03",
      titleEs: "Kite Safari / Downwind",
      titleEn: "Kite Safari / Downwind",
      descEs: "Lancha de apoyo permanente con rescate en agua, briefing de viento y spots exclusivos.",
      descEn: "Dedicated support & water-rescue boat following your downwind across flat-water spots.",
    },
  ];

  const inclusions = isEs
    ? [
        "Capitán y tripulación roqueña",
        "Campamento con toldo estrella VIP",
        "Sillas de playa y asistencia personal",
        "Navegación extendida al atardecer",
        "Cava, hielo e hidratación a bordo",
        "Opcional: snorkel o kite safari",
      ]
    : [
        "Local island captain & crew",
        "VIP star-canopy beach camp",
        "Beach chairs & personal service",
        "Extended sunset navigation",
        "Cooler, ice & refreshments on board",
        "Optional snorkel or kite safari support",
      ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const summary = isEs
      ? `Hola Rancho Pirata, solicito disponibilidad para Lancha Privada Full Day:\n• Nombre: ${name}\n• Fechas: ${date}\n• Personas: ${pax}\n• Tipo de salida: ${tripType}\n• Contacto: ${contact}${notes ? `\n• Notas: ${notes}` : ""}`
      : `Hello Rancho Pirata, I'd like to check Private Full Day Boat availability:\n• Name: ${name}\n• Dates: ${date}\n• Guests: ${pax}\n• Trip type: ${tripType}\n• Contact: ${contact}${notes ? `\n• Notes: ${notes}` : ""}`;
    setSubmittedWa(buildWhatsAppUrl(summary));
  };

  return (
    <div className="relative z-10 w-full">
      {/* Hero Top-Down Drone Canopy + Boat */}
      <section className="relative h-[375px] w-full overflow-hidden bg-[#0B343C]">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/boat-hero-canopy.jpg"
          alt="Lancha privada con toldo estrella negro sobre banco de arena en Los Roques"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.42) 0%, rgba(11,52,60,0.06) 46%, rgba(11,52,60,0.52) 100%)",
          }}
        />
        <div className="absolute bottom-11 inset-x-0 z-20 text-center">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-white drop-shadow">
            FULL DAY BOAT · CAYOS & SNORKEL
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro */}
      <section className="px-5 pt-3 pb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7D8B]">
          {isEs ? "ALQUILER DE LANCHA PRIVADA" : "PRIVATE BOAT CHARTER"}
        </p>
        <TypedHeading
          as="h1"
          speed={34}
          text={isEs ? "Un día entero\nen el mar" : "A full day\nout at sea"}
          className="mt-1.5 text-[35px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3 max-w-[340px] text-[13.8px] text-[#4B656C]"
          text={
            isEs
              ? "Descubre lo mejor de Los Roques con **asistencia personalizada, campamento de playa con toldo estrella y navegación hasta el atardecer**. Mini tours, kite safaris y traslados privados."
              : "Experience Los Roques at your own pace with **personal crew service, star-canopy beach camp and sunset navigation**. Mini tours, kite safaris and private island transfers."
          }
        />
        <div className="mt-5 flex justify-center">
          <ShinyButton variant="petrol" href="#reserva-lancha">
            <Anchor className="h-4 w-4" />
            {isEs ? "Reservar mi lancha" : "Book my boat"}
          </ShinyButton>
        </div>
      </section>

      {/* Chronological Day on Board (09:00 -> 17:15) */}
      <section className="px-5 pb-6">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Así transcurre tu día a bordo" : "Your day on board"}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {timeline.map((t, i) => (
            <motion.button
              key={t.time}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.42 }}
              onClick={() =>
                onOpenLightbox(
                  timeline.map((x) => x.img),
                  i
                )
              }
              className="relative aspect-[4/4.4] overflow-hidden rounded-[22px] border border-white/60 shadow-[0_10px_24px_rgba(11,52,60,0.12)] cursor-pointer text-left"
            >
              <img
                src={t.img}
                alt={isEs ? t.titleEs : t.titleEn}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2.5 top-2.5 rounded-full bg-[#74C7D2]/92 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B343C]">
                {t.time}
              </span>
              <div
                className="absolute inset-x-0 bottom-0 p-3 pt-10 text-white"
                style={{
                  background: "linear-gradient(to top, rgba(11,52,60,0.88), transparent)",
                }}
              >
                <div className="text-[13.5px] font-extrabold leading-tight">
                  {isEs ? t.titleEs : t.titleEn}
                </div>
                <div className="text-[10.8px] text-white/82">
                  {isEs ? t.subEs : t.subEn}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3 Routes */}
      <section className="px-5 pb-6">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Rutas que puedes armar" : "Custom island routes"}
        </h2>
        <div className="flex flex-col gap-2.5">
          {routes.map((r) => (
            <div
              key={r.id}
              className="flex items-start gap-3 rounded-[20px] border border-[#114B54]/12 bg-white/82 p-4 shadow-[0_6px_18px_rgba(11,52,60,0.05)] backdrop-blur-md"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[12px] font-extrabold text-[#0F7D8B]">
                {r.id}
              </span>
              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#114B54]">
                  {isEs ? r.titleEs : r.titleEn}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#4B656C]">
                  {isEs ? r.descEs : r.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Clear Inclusions */}
      <section className="px-5 pb-7">
        <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0F7D8B]">
          <Sun className="h-3.5 w-3.5" />
          {isEs ? "SERVICIO COMPLETO" : "ALL SET ON BOARD"}
        </div>
        <h2 className="mt-1 mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Todo listo a bordo" : "Included on your boat"}
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {inclusions.map((inc) => (
            <div
              key={inc}
              className="flex items-start gap-2 rounded-[16px] border border-[#114B54]/12 bg-white/84 p-3 text-[12px] font-semibold leading-snug text-[#172E35]"
            >
              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
                <Check className="h-3 w-3 stroke-[2.8]" />
              </span>
              <span>{inc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Booking Card (100% Localized ES/EN) */}
      <section id="reserva-lancha" className="px-5 pb-6">
        <div className="rounded-[28px] bg-[#0B343C] p-5 text-white shadow-[0_18px_44px_rgba(11,52,60,0.28)]">
          <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#74C7D2]">
            <Compass className="h-3.5 w-3.5" />
            {isEs ? "RESERVA DIRECTA" : "EXPRESS RESERVATION"}
          </div>
          <h2 className="mt-1 text-[23px] font-extrabold leading-tight">
            {isEs ? "Reserva tu fecha en el mar" : "Reserve your day at sea"}
          </h2>
          <p className="mt-1 text-[12.5px] text-white/75">
            {isEs
              ? "Indícanos fechas y número de personas para confirmar disponibilidad inmediata."
              : "Share your dates and group size for instant boat availability."}
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-white/80">
                  {isEs ? "Fechas estimadas *" : "Estimated dates *"}
                </label>
                <input
                  type="text"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder={isEs ? "Ej. 15–18 Mar" : "e.g. Mar 15–18"}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-[13px] text-[#172E35] outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-white/80">
                  {isEs ? "N.º personas *" : "Guests *"}
                </label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  required
                  value={pax}
                  onChange={(e) => setPax(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-[13px] text-[#172E35] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-white/80">
                {isEs ? "Tipo de salida" : "Charter type"}
              </label>
              <select
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
                className="w-full rounded-xl bg-white px-3 py-2.5 text-[13px] text-[#172E35] outline-none"
              >
                <option value="Full Day VIP / Cayos">
                  {isEs ? "Full Day VIP / Cayos" : "Full Day VIP / Cays"}
                </option>
                <option value="Expedición Cayo de Agua">
                  {isEs ? "Expedición Cayo de Agua" : "Cayo de Agua Expedition"}
                </option>
                <option value="Kite Safari / Downwind">Kite Safari / Downwind</option>
                <option value="Snorkel privado">
                  {isEs ? "Snorkel privado" : "Private Snorkeling"}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-white/80">
                  {isEs ? "Nombre *" : "Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEs ? "Tu nombre" : "Your name"}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-[13px] text-[#172E35] outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-white/80">
                  WhatsApp / Email *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+58 / email"
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-[13px] text-[#172E35] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-white/80">
                {isEs ? "Mensaje opcional" : "Optional notes"}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isEs
                    ? "Ej. Queremos conocer Cayo de Agua y hacer snorkel..."
                    : "e.g. We want to visit Cayo de Agua and snorkel..."
                }
                className="w-full rounded-xl bg-white px-3 py-2 text-[13px] text-[#172E35] outline-none"
              />
            </div>

            <ShinyButton type="submit" variant="aqua" fullWidth>
              {isEs ? "Solicitar disponibilidad" : "Request availability"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>

            <ShinyButton
              variant="petrol"
              size="sm"
              fullWidth
              href={buildWhatsAppUrl(
                isEs
                  ? "Hola Rancho Pirata, me interesa alquilar una lancha Full Day en Los Roques."
                  : "Hello Rancho Pirata, I'm interested in booking a private Full Day boat in Los Roques."
              )}
              target="_blank"
            >
              <MessageCircle className="h-4 w-4" />
              {isEs ? "Consultar por WhatsApp ahora" : "Chat on WhatsApp now"}
            </ShinyButton>
          </form>

          {submittedWa && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl border border-[#74C7D2]/60 bg-[#74C7D2]/18 p-3.5 text-[12.5px] text-white"
            >
              <p className="font-bold">
                {isEs
                  ? "¡Solicitud lista! Nuestro equipo te responderá de inmediato."
                  : "Request ready! Our island crew will reply shortly."}
              </p>
              <a
                href={submittedWa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-extrabold text-[#74C7D2] underline"
              >
                {isEs ? "Enviar este resumen por WhatsApp →" : "Send this summary on WhatsApp →"}
              </a>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
