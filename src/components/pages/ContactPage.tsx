import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import type { Lang } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ContactPageProps {
  lang: Lang;
}

const EXPERIENCES = [
  { id: "all", es: "Todo Incluido", en: "All Inclusive" },
  { id: "stay", es: "Posada", en: "Boutique Inn" },
  { id: "boat", es: "Lancha VIP", en: "VIP Boat" },
  { id: "kite", es: "Kite Weeks", en: "Kite Weeks" },
  { id: "fish", es: "Pesca", en: "Fishing" },
  { id: "flights", es: "Vuelos / Privado", en: "Flights / Charter" },
];

const TRAVEL_GROUPS = [
  { id: "pareja", es: "Pareja", en: "Couple" },
  { id: "familia", es: "Familia", en: "Family" },
  { id: "amigos", es: "Amigos", en: "Friends" },
  { id: "solo", es: "Solo", en: "Solo" },
];

export function ContactPage({ lang }: ContactPageProps) {
  const isEs = lang === "es";
  const [selectedExps, setSelectedExps] = useState<string[]>(["all"]);
  const [group, setGroup] = useState("pareja");
  const [dates, setDates] = useState("");
  const [pax, setPax] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [waSummaryUrl, setWaSummaryUrl] = useState<string | null>(null);

  const toggleExp = (id: string) => {
    setSelectedExps((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const expLabels = selectedExps
      .map((id) => {
        const found = EXPERIENCES.find((x) => x.id === id);
        return found ? (isEs ? found.es : found.en) : id;
      })
      .join(", ");
    const groupObj = TRAVEL_GROUPS.find((g) => g.id === group);
    const groupLabel = groupObj ? (isEs ? groupObj.es : groupObj.en) : group;

    const summary = isEs
      ? `Hola Rancho Pirata, armé mi solicitud desde la web:\n• Experiencias: ${expLabels}\n• Viajo con: ${groupLabel}\n• Fechas: ${dates}\n• Viajeros: ${pax}\n• Nombre: ${name}\n• WhatsApp: ${phone}\n• Correo: ${email}${notes ? `\n• Comentarios: ${notes}` : ""}`
      : `Hello Rancho Pirata, I built my trip request on your website:\n• Experiences: ${expLabels}\n• Group: ${groupLabel}\n• Dates: ${dates}\n• Travelers: ${pax}\n• Name: ${name}\n• WhatsApp: ${phone}\n• Email: ${email}${notes ? `\n• Notes: ${notes}` : ""}`;

    setWaSummaryUrl(buildWhatsAppUrl(summary));
  };

  return (
    <div className="relative z-10 w-full">
      {/* Hero Real Rancho Pirata Boat in Lagoon */}
      <section className="relative h-[340px] w-full overflow-hidden bg-[#0D5967]">
        <motion.img
          initial={{ scale: 1.09 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/boat-contact.jpg"
          alt="Lancha Rancho Pirata en aguas cristalinas de Los Roques"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.42) 0%, rgba(11,52,60,0.08) 46%, rgba(11,52,60,0.5) 100%)",
          }}
        />
        <div className="absolute bottom-11 inset-x-0 z-20 text-center">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-white drop-shadow">
            CONCIERGE DIRECTO · GRAN ROQUE
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro + 100% Clickable Direct Channels + GMT -4:00 */}
      <section className="px-5 pt-3 pb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7D8B]">
          {isEs ? "RESPUESTA PERSONALIZADA EN < 24 HORAS" : "PERSONALIZED REPLY WITHIN 24 HOURS"}
        </p>
        <TypedHeading
          as="h1"
          speed={34}
          text={isEs ? "Hablemos de\ntu viaje" : "Let's plan\nyour escape"}
          className="mt-1.5 text-[35px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-2.5 max-w-[335px] text-[13.6px] text-[#4B656C]"
          text={
            isEs
              ? "**Trato 100% humano en Gran Roque.** Escríbenos directo o arma tu cotización a medida en 30 segundos."
              : "**100% human local hosts in Gran Roque.** Message us directly or craft your tailored quote in 30 seconds."
          }
        />

        <div className="mt-5">
          <ShinyButton
            variant="petrol"
            size="lg"
            fullWidth
            href={buildWhatsAppUrl(
              isEs
                ? "Hola Rancho Pirata, quiero cotizar mi viaje a Los Roques."
                : "Hello Rancho Pirata, I would like to plan my trip to Los Roques."
            )}
            target="_blank"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            WhatsApp · +58 424-1373226
          </ShinyButton>
        </div>

        {/* All Direct Links 100% Clickable (Fixing dead email/phone/IG & GMT -4:30 bug!) */}
        <div className="mt-4 space-y-2 text-left">
          <a
            href="mailto:Ranchopiratabooking@gmail.com"
            className="flex items-center gap-3 rounded-[18px] border border-[#114B54]/12 bg-white/85 px-4 py-3 text-[13px] font-semibold text-[#172E35] shadow-sm hover:border-[#0F7D8B]/40"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
              <Mail className="h-4 w-4" />
            </span>
            <span className="truncate">Ranchopiratabooking@gmail.com</span>
          </a>

          <a
            href="tel:+584241373226"
            className="flex items-center gap-3 rounded-[18px] border border-[#114B54]/12 bg-white/85 px-4 py-3 text-[13px] font-semibold text-[#172E35] shadow-sm hover:border-[#0F7D8B]/40"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
              <Phone className="h-4 w-4" />
            </span>
            <span>+58 424-1373226</span>
          </a>

          <a
            href="https://instagram.com/ranchopirata.losroques"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-[18px] border border-[#114B54]/12 bg-white/85 px-4 py-3 text-[13px] font-semibold text-[#172E35] shadow-sm hover:border-[#0F7D8B]/40"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
              <Instagram className="h-4 w-4" />
            </span>
            <span>@ranchopirata.losroques ↗</span>
          </a>

          <div className="flex items-center gap-3 rounded-[18px] border border-[#114B54]/12 bg-white/85 px-4 py-3 text-[12.5px] text-[#172E35] shadow-sm">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <div className="font-bold">
                {isEs
                  ? "Lun–Vie: 9:00–18:00 · Sáb: 9:00–15:00"
                  : "Mon–Fri: 9:00–18:00 · Sat: 9:00–15:00"}
              </div>
              <div className="text-[11px] font-bold text-[#0F7D8B]">
                {isEs ? "Hora oficial de Venezuela (GMT -4:00)" : "Venezuela Time (GMT -4:00)"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Visual Trip Builder by Chips */}
      <section className="px-5 pb-6">
        <div className="rounded-[28px] border border-[#0F7D8B]/18 bg-white/88 p-5 shadow-[0_14px_34px_rgba(11,52,60,0.08)] backdrop-blur-md">
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0F7D8B]">
            {isEs ? "ESTUDIO DE VIAJE A MEDIDA" : "TAILORED TRIP BUILDER"}
          </span>
          <h2 className="mt-1 text-[22px] font-extrabold tracking-[-0.02em] text-[#114B54]">
            {isEs ? "Arma tu solicitud en 30 seg" : "Build your quote in 30 sec"}
          </h2>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {/* Step 1: Multi-select Experience Chips */}
            <div>
              <label className="mb-2 block text-[12px] font-bold text-[#114B54]">
                {isEs ? "1. ¿Qué te gustaría vivir?" : "1. What would you like to experience?"}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {EXPERIENCES.map((exp) => {
                  const active = selectedExps.includes(exp.id);
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => toggleExp(exp.id)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all cursor-pointer",
                        active
                          ? "bg-[#114B54] text-white shadow-sm"
                          : "border border-[#114B54]/18 bg-white text-[#114B54]"
                      )}
                    >
                      {active ? "✓ " : ""}
                      {isEs ? exp.es : exp.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Travel Group */}
            <div>
              <label className="mb-2 block text-[12px] font-bold text-[#114B54]">
                {isEs ? "2. ¿Con quién viajas?" : "2. Who are you traveling with?"}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TRAVEL_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroup(g.id)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all cursor-pointer",
                      group === g.id
                        ? "bg-[#0F7D8B] text-white shadow-sm"
                        : "border border-[#114B54]/18 bg-white text-[#114B54]"
                    )}
                  >
                    {isEs ? g.es : g.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Details */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                  {isEs ? "Fechas estimadas *" : "Estimated dates *"}
                </label>
                <input
                  type="text"
                  required
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder={isEs ? "Ej. Abril 2027" : "e.g. April 2027"}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                  {isEs ? "Viajeros *" : "Travelers *"}
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={pax}
                  onChange={(e) => setPax(e.target.value)}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                  {isEs ? "Nombre y Apellido *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEs ? "Tu nombre" : "Your name"}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+58 / +1..."
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                {isEs ? "Correo electrónico *" : "Email address *"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#114B54]">
                {isEs ? "Cuéntanos tu viaje ideal" : "Tell us about your dream trip"}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isEs
                    ? "Posada preferida, pasajes nacionales/privados, actividades..."
                    : "Preferred inn, domestic/private flights, activities..."
                }
                className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#0F7D8B]"
              />
            </div>

            <ShinyButton type="submit" variant="petrol" fullWidth>
              {isEs ? "Enviar solicitud de cotización" : "Send quote request"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </form>

          {waSummaryUrl && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl border border-[#0F7D8B]/30 bg-[#E6F6F8] p-4 text-[13px] text-[#0B343C]"
            >
              <p className="font-extrabold">
                {isEs
                  ? "¡Solicitud lista! Te responderemos en menos de 24 h."
                  : "Request ready! We'll reply within 24 hours."}
              </p>
              <a
                href={waSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-extrabold text-[#0F7D8B] underline"
              >
                {isEs ? "Abrir resumen directo en WhatsApp →" : "Open this summary in WhatsApp →"}
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Gran Roque Map Card */}
      <section className="px-5 pb-6">
        <div className="rounded-[26px] border border-[#114B54]/12 bg-white/84 p-4 text-center shadow-sm">
          <img
            src="./assets/images/map-los-roques.png"
            alt="Archipiélago Los Roques"
            loading="lazy"
            className="mx-auto max-h-[165px] w-auto object-contain"
          />
          <div className="mt-2 text-[14.5px] font-extrabold text-[#114B54]">
            Gran Roque · Parque Nacional Los Roques
          </div>
          <div className="text-[11.5px] text-[#4B656C]">11°57′N 66°40′O · Venezuela</div>
          <a
            href="https://maps.google.com/?q=Gran+Roque+Los+Roques+Venezuela"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#0F7D8B]/24 bg-[#E6F6F8] px-4 py-2 text-[12px] font-bold text-[#0F7D8B]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isEs ? "Abrir en Google Maps ↗" : "Open in Google Maps ↗"}
          </a>
        </div>
      </section>
    </div>
  );
}
