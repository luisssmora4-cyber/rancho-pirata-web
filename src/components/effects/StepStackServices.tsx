import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ShinyButton } from "./ShinyButton";
import type { Lang, PageId } from "./LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ServiceItem {
  id: string;
  isVipHero?: boolean;
  titleEs: string;
  titleEn: string;
  tagEs: string;
  tagEn: string;
  descEs: string;
  descEn: string;
  ctaEs: string;
  ctaEn: string;
  image: string;
  targetPage?: PageId;
  whatsappMsgEs?: string;
  whatsappMsgEn?: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "fullday-vip",
    isVipHero: true,
    titleEs: "Full Day",
    titleEn: "Full Day",
    tagEs: "El más elegido",
    tagEn: "Most popular",
    descEs: "Lancha privada con capitán local, toldo estrella VIP y navegación hasta el atardecer.",
    descEn: "Private boat with local captain, VIP star canopy camp and sunset cruise.",
    ctaEs: "Cotizar",
    ctaEn: "Book Boat",
    image: "./assets/images/srv-fullday-canopy.jpg",
    targetPage: "lanchas",
  },
  {
    id: "all-included",
    titleEs: "All Included",
    titleEn: "All Included",
    tagEs: "Posadas boutique",
    tagEn: "Boutique inns",
    descEs: "Estadía con pensión completa en nuestra red de 4 posadas curadas en Gran Roque.",
    descEn: "Full-board stay across our 4 curated boutique inns in Gran Roque.",
    ctaEs: "Ver posadas",
    ctaEn: "Explore stays",
    image: "./assets/images/srv-all-included.jpg",
    targetPage: "alojamiento",
  },
  {
    id: "kite-surfing",
    titleEs: "Kite Surfing",
    titleEn: "Kite Surfing",
    tagEs: "Kite Weeks 2027",
    tagEn: "Kite Weeks 2027",
    descEs: "Para principiantes y avanzados: agua plana, downwinds y lancha de apoyo toda la semana.",
    descEn: "For beginners & pros: butter-flat water, downwinds and full-week support boat.",
    ctaEs: "Ver Kite Weeks",
    ctaEn: "See Kite Weeks",
    image: "./assets/images/srv-kite.jpg",
    targetPage: "kite-weeks",
  },
  {
    id: "snorkeling",
    titleEs: "Snorkeling",
    titleEn: "Snorkeling",
    tagEs: "Por el archipiélago",
    tagEn: "Across the reefs",
    descEs: "Descubre barreras de coral, estrellas de mar y bancos de peces en aguas cristalinas.",
    descEn: "Explore living coral barriers and crystal-clear lagoons across the national park.",
    ctaEs: "Cotizar snorkel",
    ctaEn: "Quote snorkel",
    image: "./assets/images/srv-snorkel.jpg",
    whatsappMsgEs:
      "Hola Rancho Pirata, me gustaría cotizar una experiencia de Snorkeling en el Archipiélago Los Roques.",
    whatsappMsgEn:
      "Hello Rancho Pirata, I would like to quote a Snorkeling experience in Los Roques Archipelago.",
  },
];

interface StepStackServicesProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

/**
 * Portada B-2 — Servicios (reacthive/step-stack):
 * - Full Day VIP, All Included, Kite Surfing, Snorkeling
 * - Las tarjetas suben desde abajo al hacer scroll con stack interactivo
 * - Primera tarjeta conserva el icónico layout VIP de Luis
 * - Las demás incluyen panel lateral translúcido con información clara
 * - Transición con deformación líquida de la propia fotografía
 * - Cada botón lleva a su servicio correspondiente sin espacios blancos excesivos
 */
export function StepStackServices({ lang, onNavigate }: StepStackServicesProps) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const stepTo = (next: number) => {
    const wrapped = (next + SERVICES.length) % SERVICES.length;
    setDir(next >= index ? 1 : -1);
    setIndex(wrapped);
  };

  const current = SERVICES[index];
  const nextPreview = SERVICES[(index + 1) % SERVICES.length];

  const handleAction = (srv: ServiceItem) => {
    if (srv.targetPage) {
      onNavigate(srv.targetPage);
    } else {
      const msg = lang === "es" ? srv.whatsappMsgEs! : srv.whatsappMsgEn!;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full px-4"
    >
      {/* Compact 2x2 Step Pills (zero horizontal clipping at 390px!) */}
      <div className="mb-3 grid grid-cols-2 gap-1.5">
        {SERVICES.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => stepTo(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11px] font-bold text-center whitespace-nowrap transition-all cursor-pointer",
                active
                  ? "bg-[#114B54] text-white shadow-[0_6px_16px_rgba(17,75,84,0.28)]"
                  : "bg-white/82 text-[#114B54] border border-[#114B54]/14"
              )}
            >
              0{i + 1} · {s.isVipHero ? "Full Day VIP" : lang === "es" ? s.titleEs : s.titleEn}
            </button>
          );
        })}
      </div>

      {/* Stacked Card Stage (no excessive whitespace!) */}
      <div className="relative mx-auto w-full h-[412px] pt-3">
        {/* Back stacked preview card peeking subtly behind */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-0 bottom-4 rounded-[28px] overflow-hidden opacity-45 scale-[0.94] border border-white/60 shadow-lg pointer-events-none"
        >
          <img
            src={nextPreview.image}
            alt=""
            className="h-full w-full object-cover blur-[1.5px]"
          />
        </div>

        {/* Active Foreground Card with Photo Warp/Deformation Transition */}
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.article
            key={current.id}
            custom={dir}
            initial={{
              opacity: 0,
              y: dir > 0 ? 52 : -36,
              scale: 0.92,
              scaleY: 1.07,
              skewY: dir > 0 ? 2.5 : -2.5,
              borderRadius: "42px",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              scaleY: 1,
              skewY: 0,
              borderRadius: "28px",
            }}
            exit={{
              opacity: 0,
              y: dir > 0 ? -36 : 44,
              scale: 0.9,
              scaleX: 0.94,
              skewY: dir > 0 ? -2.5 : 2.5,
              filter: "blur(3px)",
            }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) stepTo(index + 1);
              else if (info.offset.x > 45) stepTo(index - 1);
            }}
            className="relative z-10 h-full w-full overflow-hidden rounded-[28px] shadow-[0_18px_42px_rgba(11,52,60,0.24)] border border-white/40 bg-[#0B343C] select-none"
          >
            {/* Full-bleed high-res photograph with organic entrance morph */}
            <motion.img
              src={current.image}
              alt={lang === "es" ? current.titleEs : current.titleEn}
              initial={{ scale: 1.14 }}
              animate={{ scale: 1.01 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-center"
            />

            {/* Top Tag + Step Counter */}
            <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between">
              <span className="rounded-full bg-white/88 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#0B343C] backdrop-blur-md shadow-sm">
                {lang === "es" ? current.tagEs : current.tagEn}
              </span>
              <span className="rounded-full bg-[#0B343C]/65 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
                {index + 1} / {SERVICES.length}
              </span>
            </div>

            {current.isVipHero ? (
              /* CARD 1: Luis's Exact Iconic Full Day VIP Composition */
              <div
                className="absolute inset-x-0 bottom-0 z-20 p-5 pt-16"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8, 42, 49, 0.9) 0%, rgba(8, 42, 49, 0.38) 56%, transparent 100%)",
                }}
              >
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-[29px] font-extrabold leading-none tracking-[-0.03em] text-[#F5F2EA] drop-shadow">
                      Full Day
                    </h3>
                    <div className="mt-2.5">
                      <ShinyButton
                        variant="aqua"
                        size="sm"
                        onClick={() => handleAction(current)}
                      >
                        {lang === "es" ? current.ctaEs : current.ctaEn}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </ShinyButton>
                    </div>
                  </div>
                  <span className="text-[64px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#F5F2EA] drop-shadow-[0_4px_14px_rgba(0,0,0,0.3)]">
                    VIP
                  </span>
                </div>
              </div>
            ) : (
              /* CARDS 2–4: Lateral Info Glass Card + Bottom Interactive Button */
              <>
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(105deg, rgba(11,52,60,0.08) 0%, rgba(11,52,60,0.34) 48%, rgba(11,52,60,0.88) 100%)",
                  }}
                />
                <div className="absolute right-3.5 bottom-3.5 top-14 z-20 flex w-[64%] flex-col justify-between rounded-[22px] border border-white/25 bg-[#0B343C]/62 p-4 text-left text-white backdrop-blur-md shadow-xl">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#74C7D2]">
                      0{index + 1} · Los Roques
                    </span>
                    <h3 className="mt-1 text-[23px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                      {lang === "es" ? current.titleEs : current.titleEn}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-white/88">
                      {lang === "es" ? current.descEs : current.descEn}
                    </p>
                  </div>
                  <ShinyButton
                    variant="aqua"
                    size="sm"
                    fullWidth
                    onClick={() => handleAction(current)}
                  >
                    {lang === "es" ? current.ctaEs : current.ctaEn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </ShinyButton>
                </div>
              </>
            )}
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Bottom Step Controls */}
      <div className="mt-3 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => stepTo(index - 1)}
          aria-label="Anterior servicio"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#114B54]/18 bg-white/85 text-[#114B54] shadow-sm active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>

        <span className="text-[11.5px] font-semibold text-[#4B656C]">
          {lang === "es"
            ? "Desliza o toca para ver los 4 servicios"
            : "Swipe or tap to explore all 4 services"}
        </span>

        <button
          type="button"
          onClick={() => stepTo(index + 1)}
          aria-label="Siguiente servicio"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#114B54]/18 bg-white/85 text-[#114B54] shadow-sm active:scale-95 cursor-pointer"
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </button>
      </div>
    </motion.div>
  );
}
