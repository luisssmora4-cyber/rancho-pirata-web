import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Fish, MessageCircle, Shield } from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { OriginButton } from "@/components/effects/OriginButton";
import { MissingPhotoCard } from "@/components/ui/MissingPhotoCard";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface FishingMode {
  id: string;
  num: string;
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  species: string[];
  descEs: string;
  descEn: string;
  photo: string | null;
  missingLabelEs?: string;
  missingLabelEn?: string;
}

const MODES: FishingMode[] = [
  {
    id: "deportiva",
    num: "01",
    labelEs: "Deportiva",
    labelEn: "Sport",
    titleEs: "Pesca Deportiva",
    titleEn: "Sport Fishing",
    species: ["Barracuda", "Tarpon", "Jurel"],
    descEs:
      "Estrategia, técnica y adrenalina frente a ejemplares potentes en aguas cristalinas del Parque Nacional, guiados por expertos locales.",
    descEn:
      "Strategy, power and adrenaline against strong Caribbean gamefish guided by seasoned local captains.",
    photo: "./assets/images/pesca-barracuda.jpg",
  },
  {
    id: "spinning",
    num: "02",
    labelEs: "Spinning",
    labelEn: "Spinning",
    titleEs: "Pesca Spinning",
    titleEn: "Spinning",
    species: ["Barracuda", "Jurel", "Pargo"],
    descEs:
      "Lanzamiento dinámico de señuelos sobre arrecifes y bajos turquesas, ideal tanto para principiantes como para expertos.",
    descEn:
      "Dynamic lure casting along turquoise coral reefs and shallow flats for every skill level.",
    photo: "./assets/images/pesca-hero-catch.jpg",
  },
  {
    id: "fly",
    num: "03",
    labelEs: "Fly Fishing",
    labelEn: "Fly Fishing",
    titleEs: "Pesca con Mosca (Fly Fishing)",
    titleEn: "Fly Fishing",
    species: ["Macabí (Bonefish)", "Tarpon", "Palometa"],
    descEs:
      "Delicadeza, sigilo y lectura precisa de mareas y bajos de arena blanca en uno de los destinos de bonefish más respetados del mundo.",
    descEn:
      "Precision stalking across gin-clear white sand flats in one of the world's finest bonefish fisheries.",
    photo: null,
    missingLabelEs: "Foto real de Fly Fishing en los bajos de Los Roques",
    missingLabelEn: "Real Fly Fishing on Los Roques flats photo",
  },
  {
    id: "trolling",
    num: "04",
    labelEs: "Trolling",
    labelEn: "Trolling",
    titleEs: "Pesca Trolling (Curricán)",
    titleEn: "Trolling",
    species: ["Peto (Wahoo)", "Dorado", "Atún"],
    descEs:
      "Navegación estratégica bordeando la barrera exterior del archipiélago mientras las líneas rastrean grandes piezas pelágicas.",
    descEn:
      "Offshore trolling along the outer barrier drop-off in pursuit of pelagic trophy fish.",
    photo: null,
    missingLabelEs: "Foto real de Trolling / curricán desde lancha Rancho Pirata",
    missingLabelEn: "Real offshore Trolling photo aboard Rancho Pirata boat",
  },
];

interface FishingPageProps {
  lang: Lang;
  logoDocked: boolean;
  onNavigate: (page: PageId) => void;
}

export function FishingPage({ lang, logoDocked, onNavigate }: FishingPageProps) {
  const isEs = lang === "es";
  const [activeMode, setActiveMode] = useState<FishingMode>(MODES[0]);

  const checklist = isEs
    ? [
        "Lancha equipada y capitán guía experto",
        "Traslado a los mejores bajos y arrecifes",
        "Asistencia técnica para todos los niveles",
        "Cava con hielo e hidratación a bordo",
        "Práctica responsable Catch & Release",
        "Consulta disponibilidad de cañas y señuelos",
      ]
    : [
        "Equipped boat & expert local fishing guide",
        "Access to prime flats and outer reefs",
        "Technical guidance for every skill level",
        "Cooler with ice & refreshments on board",
        "Responsible Catch & Release practice",
        "Ask about rods & tackle rental",
      ];

  return (
    <div className="relative z-10 w-full pb-12">
      {/* Full-Screen Hero Video (same-video poster, NO caption, NO center logo) */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-pesca.mp4"
        posterSrc="./assets/video/poster-pesca.jpg"
        showCenterLogo={false}
        showCaption={false}
        logoDocked={logoDocked}
      />

      <section className="relative z-20 mx-auto max-w-[960px] px-5 lg:px-8 pt-8 lg:pt-14 pb-7 lg:pb-12 text-center">
        <p className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] text-[#0F7D8B]">
          {isEs ? "PRINCIPIANTES Y EXPERTOS" : "BEGINNERS & EXPERIENCED ANGLERS"}
        </p>
        <TypedHeading
          as="h1"
          speed={32}
          text={
            isEs
              ? "Silencio, línea tensa\ny arrecife"
              : "Quiet flats, tight lines\nand coral reef"
          }
          className="mt-2 text-[38px] lg:text-[58px] font-extrabold leading-[1.07] tracking-[-0.025em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3.5 max-w-[335px] lg:max-w-[580px] text-[14.2px] lg:text-[17px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
          text={
            isEs
              ? "**No hace falta ser experto**: nuestros guías roqueños conocen cada bajo, marea y corriente del parque."
              : "**No experience required**: our local island guides read every flat, tide and current in the park."
          }
        />

        <div className="mt-4 lg:mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B343C] px-4 py-2 text-[11px] lg:text-[12.5px] font-extrabold tracking-[0.06em] text-white shadow-md">
          <Shield className="h-3.5 w-3.5 text-[#74C7D2]" />
          <span>PARQUE NACIONAL ·</span>
          <span className="text-[#74C7D2]">CATCH & RELEASE</span>
        </div>
      </section>

      {/* Interactive 4 Modalities — Split layout on PC */}
      <section className="relative z-20 mx-auto max-w-[1040px] px-5 lg:px-8 pb-7 lg:pb-14">
        <h2 className="mb-3.5 lg:mb-6 text-center text-[27px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "Elige tu modalidad" : "Choose your modality"}
        </h2>

        <div className="mb-4 lg:mb-7 flex flex-wrap justify-center gap-1.5 lg:gap-2.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMode(m)}
              className={cn(
                "rounded-full px-3.5 lg:px-5 py-2 text-[12px] lg:text-[13.5px] font-bold transition-all cursor-pointer",
                activeMode.id === m.id
                  ? "bg-[#114B54] text-white shadow-[0_6px_16px_rgba(17,75,84,0.26)]"
                  : "border border-[#114B54]/18 bg-white/85 text-[#114B54]"
              )}
            >
              {isEs ? m.labelEs : m.labelEn}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeMode.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-[28px] border border-[#114B54]/14 bg-white/90 shadow-[0_14px_34px_rgba(11,52,60,0.1)] backdrop-blur-md lg:grid lg:grid-cols-[1.15fr_1fr]"
          >
            {activeMode.photo ? (
              <div className="relative h-[238px] lg:h-full lg:min-h-[340px] w-full overflow-hidden bg-[#0B343C]">
                <img
                  src={activeMode.photo}
                  alt={isEs ? activeMode.titleEs : activeMode.titleEn}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0B343C]/82 px-3 py-1 text-[10.5px] font-extrabold text-[#74C7D2] backdrop-blur-md">
                  {activeMode.num} · {isEs ? activeMode.labelEs : activeMode.labelEn}
                </span>
              </div>
            ) : (
              <div className="p-3.5 pb-0 lg:p-6 lg:flex lg:items-center">
                <MissingPhotoCard
                  lang={lang}
                  labelEs={activeMode.missingLabelEs!}
                  labelEn={activeMode.missingLabelEn!}
                  className="h-[210px] lg:h-[280px] w-full"
                />
              </div>
            )}

            <div className="p-5 lg:p-8 lg:flex lg:flex-col lg:justify-center">
              <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0F7D8B]">
                <Fish className="h-3.5 w-3.5" />
                {isEs ? `Modalidad ${activeMode.num}` : `Modality ${activeMode.num}`}
              </div>
              <h3 className="mt-1 text-[23px] lg:text-[30px] font-extrabold text-[#114B54]">
                {isEs ? activeMode.titleEs : activeMode.titleEn}
              </h3>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeMode.species.map((sp) => (
                  <span
                    key={sp}
                    className="rounded-full bg-[#E6F6F8] px-2.5 py-0.5 text-[11px] lg:text-[12px] font-bold text-[#0F7D8B]"
                  >
                    {sp}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-[13.6px] lg:text-[15px] leading-[1.64] text-[#4B656C]">
                {isEs ? activeMode.descEs : activeMode.descEn}
              </p>

              <div className="mt-4 lg:mt-6">
                <ShinyButton
                  variant="petrol"
                  fullWidth
                  href={buildWhatsAppUrl(
                    isEs
                      ? `Hola Rancho Pirata, me gustaría cotizar una salida de ${activeMode.titleEs} en Los Roques.`
                      : `Hello Rancho Pirata, I would like to quote a ${activeMode.titleEn} trip in Los Roques.`
                  )}
                  target="_blank"
                >
                  <MessageCircle className="h-4 w-4" />
                  {isEs ? `Cotizar ${activeMode.labelEs}` : `Quote ${activeMode.labelEn}`}
                </ShinyButton>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      {/* Checklist — 3 columns on PC */}
      <section className="relative z-20 mx-auto max-w-[1040px] px-5 lg:px-8 pb-8 lg:pb-12">
        <h2 className="mb-4 lg:mb-7 text-center text-[27px] lg:text-[38px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "¿Qué incluye la jornada?" : "What's included"}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 lg:gap-4">
          {checklist.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-[18px] border border-[#114B54]/12 bg-white/84 p-3.5 lg:p-4 text-[12.5px] lg:text-[14px] font-semibold leading-snug text-[#172E35]"
            >
              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
                <Check className="h-3 w-3 stroke-[2.8]" />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Photo-Free Conversion Close (keeps message + interactive buttons!) */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8 pt-2 pb-4 text-center">
        <div className="rounded-[28px] border border-[#114B54]/14 bg-white/82 px-5 lg:px-10 py-7 lg:py-10 shadow-[0_12px_32px_rgba(11,52,60,0.08)] backdrop-blur-md">
          <h2 className="text-[27px] lg:text-[36px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F7D8B]">
            {isEs ? "¡Reserva tu fecha de pesca!" : "Reserve your fishing day!"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-[300px] lg:max-w-[480px] text-[13.8px] lg:text-[16px] leading-[1.62] text-[#4B656C]">
            {isEs
              ? "Indícanos modalidad, nivel y fechas para preparar embarcación y guía."
              : "Share your modality, level & dates to set up your boat & guide."}
          </p>
          <div className="mt-5 lg:mt-7 flex flex-wrap justify-center gap-2.5 lg:gap-4">
            <ShinyButton
              variant="aqua"
              size="sm"
              href={buildWhatsAppUrl(
                isEs
                  ? "Hola Rancho Pirata, quiero reservar un día de pesca deportiva en Los Roques."
                  : "Hello Rancho Pirata, I want to book a sport fishing day in Los Roques."
              )}
              target="_blank"
            >
              {isEs ? "Reservar por WhatsApp" : "Book via WhatsApp"}
              <ArrowRight className="h-3.5 w-3.5" />
            </ShinyButton>
            <OriginButton
              variant="blue"
              size="sm"
              onClick={() => onNavigate("alojamiento")}
            >
              {isEs ? "Combinar con posada" : "Pair with a stay"}
            </OriginButton>
          </div>
        </div>
      </section>
    </div>
  );
}
