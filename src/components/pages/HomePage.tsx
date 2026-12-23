import { Anchor, ArrowRight } from "lucide-react";
import { HeroVideoBanner } from "@/components/effects/HeroVideoBanner";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { OriginButton } from "@/components/effects/OriginButton";
import { InkRevealMap } from "@/components/effects/InkRevealMap";
import { StepStackServices } from "@/components/effects/StepStackServices";
import { ScrollGradientPhoto } from "@/components/effects/ScrollGradientPhoto";
import { ConcienciaRecapSection } from "@/components/effects/ConcienciaRecapSection";
import { TiltedGridMarquee } from "@/components/effects/TiltedGridMarquee";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";

interface HomePageProps {
  lang: Lang;
  logoDocked: boolean;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

const TILTED_PHOTOS = [
  "./assets/images/gallery-1.jpg",
  "./assets/images/gallery-2.jpg",
  "./assets/images/gallery-3.jpg",
  "./assets/images/gallery-4.jpg",
  "./assets/images/gallery-5.jpg",
  "./assets/images/story-thumb.jpg",
  "./assets/images/kite-camp-sandbar.jpg",
];

export function HomePage({
  lang,
  logoDocked,
  onNavigate,
  onOpenLightbox,
}: HomePageProps) {
  const isEs = lang === "es";

  return (
    <div className="relative z-10 w-full pb-12">
      {/* ================================================================ */}
      {/* PORTADA B-1 · VIDEO 100% PANTALLA + LOGO LIQUID + FRASE PORTADA  */}
      {/* ================================================================ */}
      <HeroVideoBanner
        videoSrc="./assets/video/hero-home.mp4"
        posterSrc="./assets/video/poster-home.jpg"
        caption="RANCHO PIRATA · SINCE 1997"
        showCenterLogo={true}
        showCaption={true}
        enableScrollAudio={true}
        logoDocked={logoDocked}
      />

      {/* ================================================================ */}
      {/* PÁGINA 1 — PRESENTACIÓN                                          */}
      {/* ================================================================ */}
      <section className="relative z-20 mx-auto max-w-[960px] px-5 lg:px-8 pt-8 lg:pt-14 pb-8 lg:pb-12 text-center">
        <p className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.22em] text-[#4B656C]">
          LOS ROQUES · VENEZUELA
        </p>
        <p className="mt-2.5 text-[14px] lg:text-[17px] font-semibold tracking-[0.01em] text-[#172E35]">
          {isEs
            ? "Vuelos, hospedaje, lanchas, kite y snorkel."
            : "Flights, boutique inns, boats, kite & snorkeling."}
        </p>

        <div className="mt-3.5">
          <TypedHeading
            as="h1"
            speed={34}
            text={isEs ? "Planifica con\nRancho Pirata" : "Plan your trip with\nRancho Pirata"}
            className="text-[43px] lg:text-[64px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F7D8B]"
          />
        </div>

        <TextEffect
          className="mx-auto mt-4 max-w-[340px] lg:max-w-[580px] text-[14.5px] lg:text-[17.5px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
          text={
            isEs
              ? "**Nosotros** creamos experiencias todo incluido **en el Parque Nacional Archipiélago de Los Roques.**"
              : "**We craft** tailored all-inclusive experiences **in Los Roques Archipelago National Park.**"
          }
        />

        {/* Primary Important CTAs -> ShinyButton */}
        <div className="mt-6 lg:mt-8 flex flex-wrap items-center justify-center gap-3 lg:gap-4">
          <ShinyButton variant="petrol" size="md" onClick={() => onNavigate("contacto")}>
            {isEs ? "Cotiza" : "Get a Quote"}
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
          <ShinyButton variant="aqua" size="md" onClick={() => onNavigate("lanchas")}>
            <Anchor className="h-4 w-4" />
            {isEs ? "Alquila la lancha" : "Rent a Boat"}
          </ShinyButton>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PÁGINA 2 — MAPA 8K DE LOS ROQUES (OPACIDAD CON CURVA -> MAPS)    */}
      {/* ================================================================ */}
      <section className="relative z-20 mx-auto max-w-[960px] px-4 lg:px-8 pt-1 pb-9 lg:pb-14 text-center">
        <InkRevealMap lang={lang} />

        <TextEffect
          className="mx-auto mt-5 max-w-[340px] lg:max-w-[600px] px-2 text-[14.2px] lg:text-[17px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
          text={
            isEs
              ? "**Equipo roqueño que conoce cada rincón del parque.** Posadas desde cómodas hasta exclusivas, adaptadas a tus fechas y estilo."
              : "**Local island team who knows every corner of the park.** Curated boutique inns tailored to your dates and style."
          }
        />

        <div className="mt-5 lg:mt-7 flex justify-center">
          <OriginButton variant="blue" size="md" onClick={() => onNavigate("como-llegar")}>
            {isEs ? "¿Cómo llegar?" : "How to get there?"}
            <ArrowRight className="h-4 w-4" />
          </OriginButton>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PORTADA B-2 · SERVICIOS (STEP-STACK MÓVIL / GRID 2×2 WEB PC)     */}
      {/* ================================================================ */}
      <section className="relative z-20 pt-2 lg:pt-6 pb-10 lg:pb-16">
        <div className="px-5 mb-4 lg:mb-8 text-center">
          <TypedHeading
            as="h2"
            speed={32}
            text={isEs ? "Nuestros servicios" : "Our services"}
            className="text-[35px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#114B54]"
          />
        </div>
        <StepStackServices lang={lang} onNavigate={onNavigate} />
      </section>

      {/* ================================================================ */}
      {/* PÁGINA 4 — PESCA (FOTO AMPLIADA CUBRIENDO TODO EL BORDE PDF)     */}
      {/* ================================================================ */}
      <section className="relative z-20 pt-2 pb-8 lg:pb-14 text-center">
        <ScrollGradientPhoto
          src="./assets/images/pesca-barracuda.jpg"
          alt="Pescadores celebrando su captura en Los Roques"
          className="h-[440px] lg:h-[580px]"
          imgClassName="object-[50%_38%]"
          showTopEdge={true}
          showBottomEdge={true}
        />

        <div className="mx-auto max-w-[780px] px-5 pt-8 lg:pt-12">
          <TypedHeading
            as="h2"
            speed={36}
            text={isEs ? "¿Conoces\nde Pesca?" : "Ready to go\nFishing?"}
            className="text-[42px] lg:text-[56px] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0F7D8B]"
          />

          <TextEffect
            className="mx-auto mt-3.5 max-w-[335px] lg:max-w-[560px] text-[14.2px] lg:text-[17px] leading-[1.68] tracking-[0.008em] text-[#4B656C]"
            text={
              isEs
                ? "**Embarcaciones y guías expertos** te esperan en Los Roques para una jornada memorable, seas principiante o experto."
                : "**Top boats and expert local guides** await in Los Roques for an unforgettable flats day, beginner or pro."
            }
          />

          <div className="mt-6 lg:mt-8 flex justify-center">
            <ShinyButton variant="petrol" size="md" onClick={() => onNavigate("pesca")}>
              {isEs ? "¡Reserva tu aventura hoy!" : "Explore fishing trips!"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CONCIENCIA Y PERTENENCIA (FRASE ALEATORIA + GENERADOR DE RECAP)  */}
      {/* ================================================================ */}
      <ConcienciaRecapSection lang={lang} />

      {/* ================================================================ */}
      {/* GALERÍA TILTED GRID HERO (SIN TÍTULOS — SOLO EFECTO FOTOGRÁFICO) */}
      {/* ================================================================ */}
      <TiltedGridMarquee images={TILTED_PHOTOS} onSelect={onOpenLightbox} />
    </div>
  );
}
