import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Fish, MessageCircle, Shield } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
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
  /** Real verified photo path, or null when a real dedicated photo is pending ("Falta foto") */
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
      "Estrategia, técnica y adrenalina frente a ejemplares potentes en aguas cristalinas del Parque Nacional, siempre con guías roqueños expertos.",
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
      "Lanzamiento dinámico de señuelos sobre arrecifes y bajos turquesas; ideal tanto para principiantes como para pescadores con experiencia.",
    descEn:
      "Dynamic lure casting along turquoise coral reefs and shallow flats — fun for beginners and seasoned anglers alike.",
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
      "Precision stalking across gin-clear white sand flats in one of the world's most coveted bonefish fisheries.",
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
  onNavigate: (page: PageId) => void;
}

export function FishingPage({ lang, onNavigate }: FishingPageProps) {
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
    <div className="relative z-10 w-full">
      {/* Hero Real Catch Photo */}
      <section className="relative h-[365px] w-full overflow-hidden bg-[#0B343C]">
        <motion.img
          initial={{ scale: 1.09 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/pesca-hero-catch.jpg"
          alt="Pesca deportiva en el Parque Nacional Los Roques"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.42) 0%, rgba(11,52,60,0.08) 46%, rgba(11,52,60,0.52) 100%)",
          }}
        />
        <div className="absolute bottom-11 inset-x-0 z-20 text-center">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-white drop-shadow">
            {isEs ? "PESCA EN LOS BAJOS · LOS ROQUES" : "FLATS & REEF FISHING · LOS ROQUES"}
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro + Catch & Release Seal */}
      <section className="px-5 pt-3 pb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7D8B]">
          {isEs ? "PRINCIPIANTES Y EXPERTOS" : "BEGINNERS & EXPERIENCED ANGLERS"}
        </p>
        <TypedHeading
          as="h1"
          speed={34}
          text={
            isEs
              ? "Silencio, línea tensa\ny arrecife"
              : "Quiet flats, tight lines\nand coral reef"
          }
          className="mt-1.5 text-[33px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3 max-w-[340px] text-[13.6px] text-[#4B656C]"
          text={
            isEs
              ? "**No hace falta ser experto**: nuestros guías roqueños conocen cada bajo, marea y corriente para que vivas una jornada inolvidable."
              : "**No experience required**: our local island guides read every flat, tide and current so you enjoy an unforgettable day on the water."
          }
        />

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0B343C] px-4 py-2 text-[11px] font-extrabold tracking-[0.06em] text-white shadow-md">
          <Shield className="h-3.5 w-3.5 text-[#74C7D2]" />
          <span>PARQUE NACIONAL ·</span>
          <span className="text-[#74C7D2]">CATCH & RELEASE</span>
        </div>
      </section>

      {/* Interactive 4 Modalities Selector */}
      <section className="px-5 pb-6">
        <h2 className="mb-3 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "Elige tu modalidad" : "Choose your modality"}
        </h2>

        <div className="mb-3.5 flex justify-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMode(m)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold transition-all cursor-pointer",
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
            className="overflow-hidden rounded-[28px] border border-[#114B54]/14 bg-white/90 shadow-[0_14px_34px_rgba(11,52,60,0.1)] backdrop-blur-md"
          >
            {activeMode.photo ? (
              <div className="relative h-[225px] w-full overflow-hidden bg-[#0B343C]">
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
              <div className="p-3.5 pb-0">
                <MissingPhotoCard
                  lang={lang}
                  labelEs={activeMode.missingLabelEs!}
                  labelEn={activeMode.missingLabelEn!}
                  className="h-[205px]"
                />
              </div>
            )}

            <div className="p-4.5">
              <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0F7D8B]">
                <Fish className="h-3.5 w-3.5" />
                {isEs ? `Modalidad ${activeMode.num}` : `Modality ${activeMode.num}`}
              </div>
              <h3 className="mt-1 text-[21px] font-extrabold text-[#114B54]">
                {isEs ? activeMode.titleEs : activeMode.titleEn}
              </h3>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeMode.species.map((sp) => (
                  <span
                    key={sp}
                    className="rounded-full bg-[#E6F6F8] px-2.5 py-0.5 text-[10.8px] font-bold text-[#0F7D8B]"
                  >
                    {sp}
                  </span>
                ))}
              </div>

              <p className="mt-2.5 text-[13.2px] leading-relaxed text-[#4B656C]">
                {isEs ? activeMode.descEs : activeMode.descEn}
              </p>

              <div className="mt-4">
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
                  {isEs
                    ? `Cotizar ${activeMode.labelEs}`
                    : `Quote ${activeMode.labelEn}`}
                </ShinyButton>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      {/* Checklist */}
      <section className="px-5 pb-7">
        <h2 className="mb-3.5 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "¿Qué incluye la jornada?" : "What's included"}
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {checklist.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-[16px] border border-[#114B54]/12 bg-white/84 p-3 text-[12px] font-semibold leading-snug text-[#172E35]"
            >
              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B]">
                <Check className="h-3 w-3 stroke-[2.8]" />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Repaired Closing Reef Banner (Replaces broken clickHERE!) */}
      <section className="relative h-[280px] w-full overflow-hidden">
        <ShorelineWaveEdge position="top" />
        <img
          src="./assets/images/pesca-reef-banner.jpg"
          alt="Arrecife y bancos de arena en Los Roques"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0B343C]/68 flex flex-col items-center justify-center px-6 text-center text-white">
          <h2 className="text-[24px] font-extrabold leading-tight drop-shadow">
            {isEs ? "¡Reserva tu fecha de pesca ahora!" : "Reserve your fishing day now!"}
          </h2>
          <p className="mt-1.5 max-w-[300px] text-[13px] text-white/86">
            {isEs
              ? "Indícanos tu modalidad, nivel y fechas para preparar embarcación y guía."
              : "Tell us your preferred technique, skill level and dates to set up your boat & guide."}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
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
            <ShinyButton
              variant="petrol"
              size="sm"
              onClick={() => onNavigate("alojamiento")}
            >
              {isEs ? "Combinar con posada" : "Pair with a stay"}
            </ShinyButton>
          </div>
        </div>
        <ShorelineWaveEdge position="bottom" />
      </section>
    </div>
  );
}
