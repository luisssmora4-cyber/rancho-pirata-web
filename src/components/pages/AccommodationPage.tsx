import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Expand, FileText, MessageCircle } from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { OriginButton } from "@/components/effects/OriginButton";
import { LiquidGlassAccordion } from "@/components/effects/LiquidGlassAccordion";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface PosadaItem {
  id: string;
  name: string;
  priceUsd: number;
  vibes: string[];
  tagsEs: string[];
  tagsEn: string[];
  descEs: string;
  descEn: string;
  photos: string[];
  hasDossier?: boolean;
}

const POSADAS: PosadaItem[] = [
  {
    id: "caracol",
    name: "Posada Caracol",
    priceUsd: 310,
    vibes: ["mar", "pareja"],
    tagsEs: ["Frente al mar", "4 habitaciones", "Boutique"],
    tagsEn: ["Beachfront", "4 rooms", "Boutique"],
    descEs:
      "Boutique frente al mar en Gran Roque con solo cuatro elegantes habitaciones en blanco y madera natural, tumbonas de teca y terraza frente al Caribe.",
    descEn:
      "Beachfront boutique inn in Gran Roque featuring four refined white-and-natural-wood rooms directly on the sand with teak loungers and a Caribbean terrace.",
    photos: [
      "./assets/images/caracol-1.jpg",
      "./assets/images/caracol-2.jpg",
      "./assets/images/caracol-3.jpg",
    ],
  },
  {
    id: "villa-caracol",
    name: "Villa Caracol",
    priceUsd: 260,
    vibes: ["pareja"],
    tagsEs: ["Minimalismo Tropical", "Refugio Boutique", "Gran Roque"],
    tagsEn: ["Tropical Minimalist", "Boutique Hideaway", "Gran Roque"],
    descEs:
      "Estilo minimalista tropical en blancos nítidos, madera clara y textiles frescos para una escapada elegante y relajada.",
    descEn:
      "Clean tropical minimalism blending crisp whites, light wood and airy textiles for an effortless island escape.",
    photos: [
      "./assets/images/villa-1.jpg",
      "./assets/images/villa-2.jpg",
      "./assets/images/villa-3.jpg",
      "./assets/images/villa-4.jpg",
    ],
  },
  {
    id: "casa-mani",
    name: "Posada Casa Mani",
    priceUsd: 310,
    vibes: ["grupos", "familia"],
    tagsEs: ["Hasta 13 personas", "5 hab. King", "Sede Kite Weeks"],
    tagsEn: ["Up to 13 guests", "5 King rooms", "Kite Weeks HQ"],
    descEs:
      "Estética moderna con cálidos acentos rústicos para grupos o familias de hasta 13 huéspedes, con 5 habitaciones con baño privado y camas king-size.",
    descEn:
      "Modern aesthetics with warm rustic accents for groups or families up to 13 guests, offering 5 private-bath king rooms.",
    photos: [
      "./assets/images/mani-lounge.jpg",
      "./assets/images/mani-1.jpg",
      "./assets/images/mani-2.jpg",
      "./assets/images/mani-3.jpg",
      "./assets/images/mani-4.jpg",
    ],
    hasDossier: true,
  },
  {
    id: "la-terraza",
    name: "Posada La Terraza",
    priceUsd: 190,
    vibes: ["familia", "grupos"],
    tagsEs: ["6 habitaciones", "Dobles / Triples / Cuádruples", "Mejor valor"],
    tagsEn: ["6 rooms", "Doubles / Triples / Quads", "Best value"],
    descEs:
      "Detrás de la iglesia y casi frente al mar: seis habitaciones versátiles y una terraza ideal para disfrutar la brisa al atardecer.",
    descEn:
      "Steps from the beach behind the church: six versatile rooms and a breezy terrace ideal for golden hour.",
    photos: [
      "./assets/images/terraza-1.jpg",
      "./assets/images/terraza-2.jpg",
      "./assets/images/terraza-3.jpg",
    ],
  },
];

interface AccommodationPageProps {
  lang: Lang;
  logoDocked: boolean;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

export function AccommodationPage({
  lang,
  logoDocked,
  onNavigate,
  onOpenLightbox,
}: AccommodationPageProps) {
  const isEs = lang === "es";
  const [filter, setFilter] = useState("all");
  const [photoIdx, setPhotoIdx] = useState<Record<string, number>>({});

  const filters = [
    { id: "all", es: "Ver las 4", en: "All 4 inns" },
    { id: "mar", es: "Frente al mar", en: "Beachfront" },
    { id: "pareja", es: "Pareja", en: "Couples" },
    { id: "grupos", es: "Grupos (hasta 13)", en: "Groups (up to 13)" },
    { id: "familia", es: "Familia / Valor", en: "Family / Value" },
  ];

  const visiblePosadas =
    filter === "all" ? POSADAS : POSADAS.filter((p) => p.vibes.includes(filter));

  const fullBoardFaq = [
    {
      id: "fb-1",
      tag: "01 · DESAYUNO",
      title: isEs ? "Desayuno isleño recién hecho" : "Fresh island breakfast",
      content: isEs
        ? "Café, frutas tropicales, panes artesanales y platos calientes servidos antes de zarpar hacia los cayos."
        : "Fresh coffee, tropical fruit, artisanal breads and hot plates served each morning before sailing out.",
    },
    {
      id: "fb-2",
      tag: "02 · CAVA DE PLAYA",
      title: isEs ? "Almuerzo en tu cayo (cava equipada)" : "Beach cooler lunch on the cays",
      content: isEs
        ? "Cava con hielo, hidratación y almuerzo preparado para disfrutar bajo el toldo estrella en el mar."
        : "Chilled beach cooler with drinks and lunch ready to enjoy under your star canopy on a remote cay.",
    },
    {
      id: "fb-3",
      tag: "03 · MERIENDA & CENA",
      title: isEs ? "Merienda al atardecer y cena caribeña" : "Sunset snacks & island dinner",
      content: isEs
        ? "Merienda fresca al volver del mar y cena completa con pescado fresco del día."
        : "Fresh snacks upon returning from the beach, followed by a full dinner with daily local catch.",
    },
  ];

  return (
    <div className="relative z-10 w-full pb-12">
      {/* Full-Screen Hero Video (same-video poster, NO caption, NO center logo) */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-posadas.mp4"
        posterSrc="./assets/video/poster-posadas.jpg"
        showCenterLogo={false}
        showCaption={false}
        logoDocked={logoDocked}
      />

      <section className="relative z-20 mx-auto max-w-[960px] px-5 lg:px-8 pt-8 lg:pt-14 pb-5 lg:pb-10 text-center">
        <p className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] text-[#0F7D8B]">
          {isEs ? "4 REFUGIOS SELECCIONADOS A MANO" : "4 HANDPICKED ISLAND INNS"}
        </p>
        <TypedHeading
          as="h1"
          speed={32}
          text={isEs ? "Dormir en\nGran Roque" : "Stay in\nGran Roque"}
          className="mt-2 text-[40px] lg:text-[58px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3.5 max-w-[340px] lg:max-w-[580px] text-[14.2px] lg:text-[17px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
          text={
            isEs
              ? "Posadas aliadas con **pensión completa, excelente gastronomía y atención personalizada**. Tarifas por persona y noche."
              : "Partner inns with **full-board dining, comfort and attentive local hosting**. Indicative rates per guest, per night."
          }
        />

        <div className="mt-4 lg:mt-6 flex flex-wrap justify-center gap-1.5 lg:gap-2.5">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full px-3.5 lg:px-5 py-2 text-[12px] lg:text-[13.5px] font-bold transition-all cursor-pointer",
                filter === f.id
                  ? "bg-[#114B54] text-white shadow-[0_6px_16px_rgba(17,75,84,0.24)]"
                  : "border border-[#114B54]/18 bg-white/85 text-[#114B54]"
              )}
            >
              {isEs ? f.es : f.en}
            </button>
          ))}
        </div>
      </section>

      {/* 4 Curated Posadas — 1 column mobile, 2 columns Web PC */}
      <section className="relative z-20 mx-auto max-w-[1140px] px-5 lg:px-8 pb-7 lg:pb-14 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-7">
        {visiblePosadas.map((posada) => {
          const activeSlide = photoIdx[posada.id] ?? 0;
          const activeSrc = posada.photos[activeSlide] ?? posada.photos[0];

          return (
            <motion.article
              key={posada.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col overflow-hidden rounded-[28px] border border-[#114B54]/12 bg-white/90 shadow-[0_14px_34px_rgba(11,52,60,0.1)] backdrop-blur-md"
            >
              <div className="relative h-[238px] lg:h-[290px] w-full overflow-hidden bg-[#0B343C]">
                <img
                  src={activeSrc}
                  alt={posada.name}
                  loading="lazy"
                  onClick={() => onOpenLightbox(posada.photos, activeSlide)}
                  className="h-full w-full object-cover cursor-pointer transition-transform duration-500 hover:scale-[1.03]"
                />
                <button
                  type="button"
                  onClick={() => onOpenLightbox(posada.photos, activeSlide)}
                  aria-label="Ver galería en pantalla completa"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B343C]/65 text-white backdrop-blur-md cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" />
                </button>

                <div className="absolute bottom-3 left-3 rounded-full bg-[#0B343C]/88 px-3.5 py-1.5 text-[12px] font-extrabold text-white backdrop-blur-md">
                  {isEs ? "Desde " : "From "}
                  <span className="text-[#74C7D2]">${posada.priceUsd} USD</span>
                  <span className="font-medium text-white/80">
                    {isEs ? " / pers. noche" : " / guest night"}
                  </span>
                </div>
              </div>

              <div className="flex gap-1.5 overflow-x-auto no-scrollbar bg-[#FAFBFB] px-3.5 pt-2.5">
                {posada.photos.map((thumb, idx) => (
                  <button
                    key={thumb}
                    type="button"
                    onClick={() => setPhotoIdx((p) => ({ ...p, [posada.id]: idx }))}
                    className={cn(
                      "h-12 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                      activeSlide === idx
                        ? "border-[#0F7D8B] scale-[1.03]"
                        : "border-transparent opacity-65 hover:opacity-100"
                    )}
                  >
                    <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4.5 lg:p-6 pt-3.5">
                <div>
                  <h2 className="text-[23px] lg:text-[26px] font-extrabold tracking-[-0.02em] text-[#114B54]">
                    {posada.name}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(isEs ? posada.tagsEs : posada.tagsEn).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#E6F6F8] px-2.5 py-0.5 text-[11px] font-bold text-[#0F7D8B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[13.6px] lg:text-[14.5px] leading-[1.64] text-[#4B656C]">
                    {isEs ? posada.descEs : posada.descEn}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <ShinyButton
                    variant="petrol"
                    fullWidth
                    href={buildWhatsAppUrl(
                      isEs
                        ? `Hola Rancho Pirata, quiero consultar disponibilidad y tarifa para ${posada.name}.`
                        : `Hello Rancho Pirata, I would like to check availability and rates for ${posada.name}.`
                    )}
                    target="_blank"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {isEs ? `Cotizar ${posada.name}` : `Quote ${posada.name}`}
                  </ShinyButton>

                  {posada.hasDossier && (
                    <OriginButton
                      variant="outline"
                      size="sm"
                      fullWidth
                      href="./assets/docs/Casa_Mani_Dossier.pdf"
                      target="_blank"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {isEs ? "Descargar Dossier Casa Mani (PDF)" : "Download Casa Mani Dossier (PDF)"}
                    </OriginButton>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Full Board Ritual */}
      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8 pb-7 lg:pb-12">
        <h2 className="mb-3.5 lg:mb-6 text-center text-[26px] lg:text-[36px] font-extrabold tracking-[-0.02em] text-[#114B54]">
          {isEs ? "¿Qué incluye la Pensión Completa?" : "What Full Board includes"}
        </h2>
        <LiquidGlassAccordion items={fullBoardFaq} defaultOpenId="fb-1" />
      </section>

      <section className="relative z-20 mx-auto max-w-[820px] px-5 lg:px-8">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] to-[#114B54] p-6 lg:p-10 text-center text-white shadow-xl">
          <h3 className="text-[23px] lg:text-[32px] font-extrabold leading-tight">
            {isEs ? "¿Indeciso entre posadas?" : "Not sure which inn fits best?"}
          </h3>
          <p className="mt-2 text-[13.5px] lg:text-[16px] leading-relaxed text-white/80">
            {isEs
              ? "Dinos tus fechas y con quién viajas; te recomendamos la ideal."
              : "Share your dates and group — we'll match you with the ideal inn."}
          </p>
          <div className="mt-4 lg:mt-6 flex justify-center">
            <ShinyButton variant="aqua" onClick={() => onNavigate("contacto")}>
              {isEs ? "Pedir recomendación a medida" : "Get a custom recommendation"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </div>
        </div>
      </section>
    </div>
  );
}
