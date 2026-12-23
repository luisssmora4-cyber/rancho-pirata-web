import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ShinyButton } from "./ShinyButton";
import { OriginButton } from "./OriginButton";
import type { Lang, PageId } from "./LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface ServiceDeckItem {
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

const SERVICES: ServiceDeckItem[] = [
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
    descEs: "Agua plana, downwinds y lancha de apoyo toda la semana para principiantes y avanzados.",
    descEn: "Flat water, downwinds and full-week support boat for beginners & pros.",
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
    descEs: "Barreras de coral vivas y aguas cristalinas en los cayos más vírgenes del parque.",
    descEn: "Living coral reefs and gin-clear turquoise lagoons across untouched cays.",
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
 * reacthive/step-stack puro (sin textos innecesarios arriba ni espacios en blanco excesivos):
 * - Cada tarjeta real sube desde abajo al hacer scroll, ligeramente arqueada/enrollada,
 *   y se aplana suavemente sobre la pila anterior (sticky stacking deck)
 * - Primera tarjeta conserva el icónico layout Full Day VIP; las demás muestran info lateral nítida
 * - Cada botón lleva directo a su servicio real
 */
export function StepStackServices({ lang, onNavigate }: StepStackServicesProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleAction = (srv: ServiceDeckItem) => {
    if (srv.targetPage) {
      onNavigate(srv.targetPage);
    } else {
      const msg = lang === "es" ? srv.whatsappMsgEs! : srv.whatsappMsgEn!;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className="relative w-full px-4 lg:px-8 lg:max-w-[1140px] lg:mx-auto space-y-5 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-7"
      style={{ perspective: 1100 }}
    >
      {SERVICES.map((srv, i) => {
        const stickyTop = 88 + i * 16;
        const isHovered = hoveredId === srv.id;

        return (
          <motion.article
            key={srv.id}
            style={
              {
                "--sticky-top": `${stickyTop}px`,
                zIndex: 10 + i,
              } as React.CSSProperties
            }
            initial={{ opacity: 0, y: 68, rotateX: 14, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 230,
              damping: 24,
              mass: 0.9,
            }}
            onPointerEnter={() => setHoveredId(srv.id)}
            onPointerLeave={() => setHoveredId(null)}
            className="sticky top-[var(--sticky-top)] lg:relative lg:top-0 h-[388px] lg:h-[440px] w-full overflow-hidden rounded-[28px] border border-white/55 bg-[#0B343C] shadow-[0_20px_46px_rgba(11,52,60,0.22)] select-none"
          >
            {/* Full-bleed real photo with subtle morph scale on active view */}
            <motion.img
              src={srv.image}
              alt={lang === "es" ? srv.titleEs : srv.titleEn}
              loading="lazy"
              animate={{ scale: isHovered ? 1.055 : 1.01 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-center"
            />

            {/* Top Tag & Step Index */}
            <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between">
              <span className="rounded-full bg-white/88 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#0B343C] backdrop-blur-md shadow-sm">
                {lang === "es" ? srv.tagEs : srv.tagEn}
              </span>
              <span className="rounded-full bg-[#0B343C]/62 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
                0{i + 1} / 04
              </span>
            </div>

            {srv.isVipHero ? (
              /* Card 1: Iconic Luis Full Day VIP Layout */
              <div
                className="absolute inset-x-0 bottom-0 z-20 p-5 pt-20"
                style={{
                  background:
                    "linear-gradient(to top, rgba(7, 35, 41, 0.92) 0%, rgba(7, 35, 41, 0.35) 55%, transparent 100%)",
                }}
              >
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-[31px] font-extrabold leading-none tracking-[-0.03em] text-[#F5F2EA] drop-shadow">
                      Full Day
                    </h3>
                    <div className="mt-3">
                      <ShinyButton
                        variant="aqua"
                        size="sm"
                        onClick={() => handleAction(srv)}
                      >
                        {lang === "es" ? srv.ctaEs : srv.ctaEn}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </ShinyButton>
                    </div>
                  </div>
                  <span className="text-[66px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#F5F2EA] drop-shadow-[0_4px_14px_rgba(0,0,0,0.3)]">
                    VIP
                  </span>
                </div>
              </div>
            ) : (
              /* Cards 2–4: Lateral Frosted Info Panel + Bottom Interactive Button */
              <>
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(105deg, rgba(11,52,60,0.06) 0%, rgba(11,52,60,0.34) 46%, rgba(11,52,60,0.88) 100%)",
                  }}
                />
                <div className="absolute right-3.5 bottom-3.5 top-14 z-20 flex w-[66%] flex-col justify-between rounded-[22px] border border-white/28 bg-[#0B343C]/60 p-4 text-left text-white backdrop-blur-md shadow-xl">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#74C7D2]">
                      0{i + 1} · Los Roques
                    </span>
                    <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                      {lang === "es" ? srv.titleEs : srv.titleEn}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-white/90">
                      {lang === "es" ? srv.descEs : srv.descEn}
                    </p>
                  </div>
                  <OriginButton
                    variant="soft"
                    size="sm"
                    fullWidth
                    onClick={() => handleAction(srv)}
                  >
                    {lang === "es" ? srv.ctaEs : srv.ctaEn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </OriginButton>
                </div>
              </>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}
