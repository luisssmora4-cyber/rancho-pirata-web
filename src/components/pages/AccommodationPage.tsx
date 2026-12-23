import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Expand, FileText, MessageCircle } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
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
      "Una posada boutique frente al mar en Gran Roque con solo cuatro elegantes habitaciones en blanco y madera natural. Ubicada directamente sobre la arena, con tumbonas de teca, camas de playa con sombra y terraza frente al Caribe.",
    descEn:
      "A beachfront boutique inn in Gran Roque featuring only four refined white-and-natural-wood rooms directly on the sand, with teak loungers, shaded daybeds and a terrace facing the Caribbean.",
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
      "Presenta un estilo minimalista tropical que combina tonos blancos nítidos, madera clara y textiles frescos para una atmósfera elegante y relajada, ideal para una escapada de playa sin esfuerzo.",
    descEn:
      "Clean tropical minimalism blending crisp whites, light wood and airy textiles for an effortless, refined island escape in Gran Roque.",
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
      "Casa Mani combina una estética moderna con cálidos acentos rústicos en un ambiente acogedor y relajado. Diseñada para grupos o familias de hasta 13 huéspedes, cuenta con 5 cómodas habitaciones con baño privado y camas king-size.",
    descEn:
      "Casa Mani blends modern aesthetics with warm rustic accents in a welcoming, relaxed setting. Crafted for groups or families up to 13 guests, offering 5 comfortable rooms with private bathrooms and king-size beds.",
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
      "Ubicada detrás de la iglesia, casi frente al mar, cuenta con seis habitaciones divididas en dobles, triples y cuádruples. Su terraza es uno de los espacios más agradables para disfrutar la brisa al final del día.",
    descEn:
      "Located right behind the village church, steps from the beach, with six versatile double, triple and quad rooms and a breezy terrace ideal for golden hour.",
    photos: [
      "./assets/images/terraza-1.jpg",
      "./assets/images/terraza-2.jpg",
      "./assets/images/terraza-3.jpg",
    ],
  },
];

interface AccommodationPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

export function AccommodationPage({
  lang,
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
        ? "Café, frutas tropicales, panes artesanales y platos calientes servidos en la posada antes de zarpar hacia los cayos."
        : "Fresh coffee, tropical fruit, artisanal breads and hot plates served each morning before heading out to the cays.",
    },
    {
      id: "fb-2",
      tag: "02 · CAVA DE PLAYA",
      title: isEs ? "Almuerzo en tu cayo (cava equipada)" : "Beach cooler lunch on the cays",
      content: isEs
        ? "Tu posada prepara una cava con hielo, hidratación y almuerzo frío/gourmet listo para disfrutar bajo el toldo estrella en el mar."
        : "Your inn packs a chilled beach cooler with drinks and lunch ready to enjoy under your star canopy on a remote cay.",
    },
    {
      id: "fb-3",
      tag: "03 · MERIENDA & CENA",
      title: isEs ? "Merienda al atardecer y cena caribeña" : "Sunset snacks & island dinner",
      content: isEs
        ? "Al regresar de la playa te espera merienda fresca y por la noche una cena completa con pescado fresco del día y gastronomía local."
        : "Fresh snacks greet you back from the ocean, followed by a full dinner featuring daily local catch and Caribbean cuisine.",
    },
  ];

  return (
    <div className="relative z-10 w-full">
      {/* Hero Real Accommodation Photo */}
      <section className="relative h-[345px] w-full overflow-hidden bg-[#0D5967]">
        <motion.img
          initial={{ scale: 1.09 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src="./assets/images/stay-hero.jpg"
          alt="Alojamiento con pensión completa en Gran Roque, Los Roques"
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
            {isEs ? "PENSIÓN COMPLETA · GRAN ROQUE" : "FULL BOARD · GRAN ROQUE"}
          </span>
        </div>
        <ShorelineWaveEdge position="bottom" animated />
      </section>

      {/* Intro + Interactive Vibe Filter Pills */}
      <section className="px-5 pt-3 pb-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F7D8B]">
          {isEs ? "4 REFUGIOS SELECCIONADOS A MANO" : "4 HANDPICKED ISLAND INNS"}
        </p>
        <TypedHeading
          as="h1"
          speed={34}
          text={isEs ? "Dormir en\nGran Roque" : "Stay in\nGran Roque"}
          className="mt-1.5 text-[35px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0F7D8B]"
        />
        <TextEffect
          className="mx-auto mt-3 max-w-[340px] text-[13.6px] text-[#4B656C]"
          text={
            isEs
              ? "Todas nuestras posadas aliadas ofrecen **pensión completa, excelente gastronomía y atención personalizada**. Tarifas referenciales por persona y noche."
              : "Every partner inn includes **full-board dining, comfort and attentive local hosting**. Indicative rates per guest, per night."
          }
        />

        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold transition-all cursor-pointer",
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

      {/* 4 Curated Posadas with Real Multi-Photo Galleries & Lightbox */}
      <section className="px-5 pb-6 space-y-5">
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
              className="overflow-hidden rounded-[28px] border border-[#114B54]/12 bg-white/90 shadow-[0_14px_34px_rgba(11,52,60,0.1)] backdrop-blur-md"
            >
              {/* Main Photo + Expand to Fullscreen Lightbox */}
              <div className="relative h-[230px] w-full overflow-hidden bg-[#0B343C]">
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

                {/* Explicit Price Unit Badge */}
                <div className="absolute bottom-3 left-3 rounded-full bg-[#0B343C]/88 px-3.5 py-1.5 text-[12px] font-extrabold text-white backdrop-blur-md">
                  {isEs ? "Desde " : "From "}
                  <span className="text-[#74C7D2]">${posada.priceUsd} USD</span>
                  <span className="font-medium text-white/80">
                    {isEs ? " / pers. noche" : " / guest night"}
                  </span>
                </div>
              </div>

              {/* Real Thumbnail Strip */}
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

              {/* Content & Dedicated WhatsApp CTA */}
              <div className="p-4 pt-3">
                <h2 className="text-[21px] font-extrabold tracking-[-0.02em] text-[#114B54]">
                  {posada.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {(isEs ? posada.tagsEs : posada.tagsEn).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#E6F6F8] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F7D8B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-[13.2px] leading-relaxed text-[#4B656C]">
                  {isEs ? posada.descEs : posada.descEn}
                </p>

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
                    <ShinyButton
                      variant="glass"
                      size="sm"
                      fullWidth
                      href="./assets/docs/Casa_Mani_Dossier.pdf"
                      target="_blank"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#0F7D8B]" />
                      {isEs ? "Descargar Dossier Casa Mani (PDF)" : "Download Casa Mani Dossier (PDF)"}
                    </ShinyButton>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Full Board Ritual Accordion */}
      <section className="px-5 pb-7">
        <h2 className="mb-3 text-center text-[22px] font-extrabold tracking-[-0.025em] text-[#114B54]">
          {isEs ? "¿Qué incluye la Pensión Completa?" : "What Full Board includes"}
        </h2>
        <LiquidGlassAccordion items={fullBoardFaq} defaultOpenId="fb-1" />
      </section>

      {/* Undecided Concierge Close */}
      <section className="px-5 pb-6">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0B343C] to-[#114B54] p-6 text-center text-white shadow-xl">
          <h3 className="text-[21px] font-extrabold leading-tight">
            {isEs ? "¿Indeciso entre posadas?" : "Not sure which inn fits best?"}
          </h3>
          <p className="mt-2 text-[13px] text-white/80">
            {isEs
              ? "Dinos tus fechas, presupuesto y con quién viajas; te recomendamos la ideal y la combinamos con vuelos y lancha."
              : "Tell us your dates, budget and group — we'll match you with the ideal inn plus flights & private boats."}
          </p>
          <div className="mt-4">
            <ShinyButton variant="aqua" fullWidth onClick={() => onNavigate("contacto")}>
              {isEs ? "Pedir recomendación a medida" : "Get a custom recommendation"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </div>
        </div>
      </section>
    </div>
  );
}
