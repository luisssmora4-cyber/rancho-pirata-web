import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import type { Lang } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ContactPageProps {
  lang: Lang;
  logoDocked: boolean;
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

export function ContactPage({ lang, logoDocked }: ContactPageProps) {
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
    <div className="relative z-10 w-full pb-4">
      {/* Full-Screen Hero Video — Vrinda on Gran Roque hilltop (same-video poster, NO caption, NO center logo) */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-contacto.mp4"
        posterSrc="./assets/video/poster-contacto.jpg"
        showCenterLogo={false}
        showCaption={false}
        logoDocked={logoDocked}
      />

      <div className="relative z-20 mx-auto max-w-[1100px] px-5 lg:px-8 pt-8 lg:pt-14 pb-6 lg:grid lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:items-start">
        <section className="pb-7 lg:pb-0 text-center lg:text-left">
          <p className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] text-[#0F7D8B]">
            {isEs ? "RESPUESTA PERSONALIZADA EN < 24 HORAS" : "PERSONALIZED REPLY WITHIN 24 HOURS"}
          </p>
          <TypedHeading
            as="h1"
            speed={32}
            text={isEs ? "Hablemos de\ntu viaje" : "Let's plan\nyour escape"}
            className="mt-2 text-[40px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F7D8B]"
          />
          <TextEffect
            className="mx-auto lg:mx-0 mt-3.5 max-w-[335px] lg:max-w-[440px] text-[14.2px] lg:text-[16.5px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
            text={
              isEs
                ? "**Trato 100% humano en Gran Roque.** Escríbenos directo o arma tu cotización en 30 segundos."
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

          <div className="mt-4 space-y-2.5 text-left">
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

            <div className="flex items-center gap-3 rounded-[18px] border border-[#114B54]/12 bg-white/85 px-4 py-3 text-[12.8px] text-[#172E35] shadow-sm">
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

        {/* Interactive Trip Builder by Chips (Map removed as requested!) */}
        <section className="pb-4 lg:pb-0">
          <div className="rounded-[28px] border border-[#0F7D8B]/18 bg-white/88 p-5 lg:p-8 shadow-[0_14px_34px_rgba(11,52,60,0.08)] backdrop-blur-md">
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#0F7D8B]">
              {isEs ? "ESTUDIO DE VIAJE A MEDIDA" : "TAILORED TRIP BUILDER"}
            </span>
            <h2 className="mt-1 text-[25px] lg:text-[32px] font-extrabold tracking-[-0.02em] text-[#114B54]">
              {isEs ? "Arma tu solicitud en 30 seg" : "Build your quote in 30 sec"}
            </h2>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="mb-2 block text-[12.5px] font-bold text-[#114B54]">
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

            <div>
              <label className="mb-2 block text-[12.5px] font-bold text-[#114B54]">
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

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
                  {isEs ? "Fechas estimadas *" : "Estimated dates *"}
                </label>
                <input
                  type="text"
                  required
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder={isEs ? "Ej. Abril 2027" : "e.g. April 2027"}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
                  {isEs ? "Viajeros *" : "Travelers *"}
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={pax}
                  onChange={(e) => setPax(e.target.value)}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
                  {isEs ? "Nombre y Apellido *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEs ? "Tu nombre" : "Your name"}
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+58 / +1..."
                  className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
                {isEs ? "Correo electrónico *" : "Email address *"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11.5px] font-bold text-[#114B54]">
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
                className="w-full rounded-xl border border-[#114B54]/18 bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-[#0F7D8B]"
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
      </div>
    </div>
  );
}
