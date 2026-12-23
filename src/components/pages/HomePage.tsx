import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Anchor, ArrowRight, Compass, Mail, Sparkles } from "lucide-react";
import { ShorelineWaveEdge } from "@/components/effects/ShorelineWaveEdge";
import { TypedHeading } from "@/components/effects/TypedHeading";
import { TextEffect } from "@/components/effects/TextEffect";
import { ShinyButton } from "@/components/effects/ShinyButton";
import { InkRevealMap } from "@/components/effects/InkRevealMap";
import { StepStackServices } from "@/components/effects/StepStackServices";
import { WaveRevealPhoto } from "@/components/effects/WaveRevealPhoto";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";
import { useState } from "react";

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: string[], index: number) => void;
}

const GALLERY_POSTCARDS = [
  { src: "./assets/images/gallery-1.jpg", labelEs: "Cayo de Agua", labelEn: "Cayo de Agua" },
  { src: "./assets/images/gallery-2.jpg", labelEs: "Bancos de arena", labelEn: "Sandbars" },
  { src: "./assets/images/gallery-3.jpg", labelEs: "Horizonte Caribe", labelEn: "Caribbean Horizon" },
  { src: "./assets/images/gallery-4.jpg", labelEs: "Viento & Mar", labelEn: "Wind & Sea" },
  { src: "./assets/images/gallery-5.jpg", labelEs: "Aguas cristalinas", labelEn: "Crystal Waters" },
  { src: "./assets/images/story-thumb.jpg", labelEs: "Vida en la isla", labelEn: "Island Life" },
];

export function HomePage({ lang, onNavigate, onOpenLightbox }: HomePageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [newsSent, setNewsSent] = useState(false);
  const [newsEmail, setNewsEmail] = useState("");

  // Hero video starts big & immersive, scales smoothly to normal size with subtle parallax as user scrolls
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const sinceOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroRadius = useTransform(scrollYProgress, [0, 0.85], [0, 26]);

  const isEs = lang === "es";

  return (
    <div className="relative z-10 w-full">
      {/* ================================================================ */}
      {/* PORTADA B-1 · VIDEO REAL DE PORTADA (SIN SONIDO + PARALLAX + OLA) */}
      {/* ================================================================ */}
      <motion.section
        ref={heroRef}
        style={{ borderBottomLeftRadius: heroRadius, borderBottomRightRadius: heroRadius }}
        className="relative w-full h-[76svh] min-h-[500px] max-h-[660px] overflow-hidden bg-[#0D5967]"
      >
        <motion.div
          style={{ scale: videoScale, y: videoY }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <video
            src="./assets/video/hero-roques.mp4"
            poster="./assets/images/hero-vrinda-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Subtle sunlit ocean sheen + readability gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,52,60,0.36) 0%, rgba(11,52,60,0.03) 34%, rgba(11,52,60,0.06) 66%, rgba(11,52,60,0.46) 100%)",
          }}
        />

        {/* Living translucent water-ripple highlight rings */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 bottom-16 h-24 w-[82%] -translate-x-1/2 rounded-full border border-white/35 blur-[1px]"
        />

        {/* Official Since 1997 Stamp */}
        <motion.div
          style={{ opacity: sinceOpacity }}
          className="absolute bottom-11 inset-x-0 z-20 flex flex-col items-center justify-center px-4 text-center"
        >
          <span className="text-[10.5px] font-bold uppercase tracking-[0.3em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            RANCHO PIRATA · SINCE 1997
          </span>
        </motion.div>

        {/* Animated shoreline wave arriving at the beach */}
        <ShorelineWaveEdge position="bottom" animated />
      </motion.section>

      {/* ================================================================ */}
      {/* PÁGINA 1 — PRESENTACIÓN (RANGO T4 TYPING + TEXT-EFFECT + SHINY)  */}
      {/* ================================================================ */}
      <section className="px-5 pt-4 pb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4B656C]">
          LOS ROQUES · VENEZUELA
        </p>
        <p className="mt-2 text-[13.5px] font-bold text-[#172E35]">
          {isEs
            ? "Vuelos, hospedaje, lanchas, kite y snorkel."
            : "Flights, boutique inns, boats, kite & snorkeling."}
        </p>

        <div className="mt-3">
          <TypedHeading
            as="h1"
            speed={36}
            text={isEs ? "Planifica con\nRancho Pirata" : "Plan your trip with\nRancho Pirata"}
            className="text-[38px] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#0F7D8B]"
          />
        </div>

        <TextEffect
          className="mx-auto mt-3.5 max-w-[335px] text-[14px] text-[#4B656C]"
          text={
            isEs
              ? "**Nosotros** nos encargamos de **crear experiencias** todo incluido **en el Parque Nacional Archipiélago de Los Roques.**"
              : "**We craft** tailored all-inclusive experiences **inside Los Roques Archipelago National Park.**"
          }
        />

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <ShinyButton variant="petrol" size="md" onClick={() => onNavigate("contacto")}>
            {isEs ? "Cotiza" : "Get a Quote"}
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
          <ShinyButton variant="glass" size="md" onClick={() => onNavigate("lanchas")}>
            <Anchor className="h-4 w-4 text-[#0F7D8B]" />
            {isEs ? "Alquila la lancha" : "Rent a Boat"}
          </ShinyButton>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PÁGINA 2 — MAPA DE LOS ROQUES (INK-REVEAL + BRÚJULA ORIGINAL)    */}
      {/* ================================================================ */}
      <section className="px-4 pt-1 pb-8 text-center">
        <InkRevealMap lang={lang} />

        <TextEffect
          className="mx-auto mt-4 max-w-[345px] px-2 text-[13.8px] text-[#4B656C]"
          text={
            isEs
              ? "**Trabajamos con un equipo roqueño que conoce cada rincón del parque** y te lleva a vivirlo como un local. Contamos con una amplia red de posadas **desde opciones cómodas hasta exclusivas** y adaptamos cada itinerario a tus gustos, fechas y presupuesto."
              : "**We work with a local island team who knows every corner of the park** and helps you experience it like a local. From cozy to exclusive boutique inns, **we tailor every itinerary** to your dates, tastes and budget."
          }
        />

        <div className="mt-5 flex justify-center">
          <ShinyButton variant="petrol" size="md" onClick={() => onNavigate("como-llegar")}>
            {isEs ? "¿Cómo llegar?" : "How to get there?"}
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PORTADA B-2 · PÁGINA 3 — SERVICIOS (REACTHIVE/STEP-STACK)        */}
      {/* ================================================================ */}
      <section className="pt-2 pb-6 text-center">
        <div className="px-5">
          <TypedHeading
            as="h2"
            speed={34}
            text={isEs ? "Nuestros servicios:" : "Our services:"}
            className="text-[29px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#114B54]"
          />
          <TextEffect
            className="mx-auto mt-2 mb-4 max-w-[325px] text-[13.5px] text-[#4B656C]"
            text={
              isEs
                ? "**En Rancho Pirata** somos pioneros **en ofrecer servicios personalizados** en Los Roques."
                : "**At Rancho Pirata** we pioneer **tailored island experiences** across Los Roques."
            }
          />
        </div>

        <StepStackServices lang={lang} onNavigate={onNavigate} />
      </section>

      {/* ================================================================ */}
      {/* PÁGINA 4 — PESCA (OLA REVEAL + MOVIMIENTO LEVE + BORDE LIMPIO)   */}
      {/* ================================================================ */}
      <section className="pt-2 pb-8 text-center">
        <WaveRevealPhoto
          src="./assets/images/pesca-barracuda.jpg"
          alt="Pescadores deportivos con barracuda en Los Roques"
          heightClass="h-[345px]"
        />

        <div className="px-5 pt-3">
          <TypedHeading
            as="h2"
            speed={38}
            text={isEs ? "¿Conoces\nde Pesca?" : "Ready to go\nFishing?"}
            className="text-[38px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0F7D8B]"
          />

          <TextEffect
            className="mx-auto mt-3 max-w-[335px] text-[13.8px] text-[#4B656C]"
            text={
              isEs
                ? "**Explora la experiencia de pesca desde el primer nivel con Rancho Pirata.** Las mejores embarcaciones y guías expertos te esperan **para brindarte una experiencia memorable.**"
                : "**Experience sport fishing from the very first cast with Rancho Pirata.** Top boats and expert local guides await **for an unforgettable day on the flats.**"
            }
          />

          <TextEffect
            delay={0.22}
            className="mx-auto mt-2.5 max-w-[320px] text-[13.5px] text-[#4B656C]"
            text={
              isEs
                ? "**Servicio personalizado y atención** al detalle garantizados. ¡Reserva tu aventura hoy!"
                : "**Personalized guidance and attention** to detail guaranteed. Book your adventure today!"
            }
          />

          <div className="mt-5 flex justify-center">
            <ShinyButton variant="petrol" size="md" onClick={() => onNavigate("pesca")}>
              {isEs ? "¡Reserva tu aventura hoy!" : "Explore fishing trips!"}
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECCIÓN FAMILIA + EMblema ORIGINAL + POSTALES REALES DEL DRIVE   */}
      {/* ================================================================ */}
      <section className="px-5 py-6 text-center">
        <div className="rounded-[28px] border border-[#0F7D8B]/16 bg-white/75 px-5 py-6 shadow-[0_12px_32px_rgba(11,52,60,0.07)] backdrop-blur-md">
          <img
            src="./assets/images/compass-original.png"
            alt="Emblema Rosa de los Vientos Rancho Pirata"
            className="mx-auto mb-3 h-[84px] w-[84px] object-contain"
          />
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#0F7D8B]">
            <Compass className="h-3.5 w-3.5" />
            {isEs ? "CONCIENCIA Y PERTENENCIA" : "AWARENESS & BELONGING"}
          </span>
          <TypedHeading
            as="h2"
            speed={32}
            text={
              isEs
                ? "El viaje perfecto para ti y tu familia"
                : "The perfect trip for you and your family"
            }
            className="mt-2 text-[25px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#114B54]"
          />
          <TextEffect
            className="mt-2.5 text-[13.5px] text-[#4B656C]"
            text={
              isEs
                ? "Disfruta las maravillas del **Archipiélago Los Roques** cuando quieras. Contáctanos y aclararemos todas tus dudas."
                : "Enjoy the wonders of **Los Roques Archipelago** anytime. Reach out and our local team will handle every detail."
            }
          />
          <div className="mt-4 flex justify-center">
            <ShinyButton variant="petrol" size="sm" onClick={() => onNavigate("contacto")}>
              {isEs ? "Habla con un asesor" : "Talk to a local host"}
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* Real Archipelago Postcards Carousel (Tap for Lightbox) */}
      <section className="pt-2 pb-6">
        <div className="px-5 text-center mb-3">
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#0F7D8B]">
            {isEs ? "FOTOGRAFÍA 100% REAL" : "100% REAL PHOTOGRAPHY"}
          </p>
          <h2 className="mt-1 text-[23px] font-extrabold tracking-[-0.025em] text-[#114B54]">
            {isEs ? "Postales del archipiélago" : "Postcards from the archipelago"}
          </h2>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 pb-2 snap-x snap-mandatory">
          {GALLERY_POSTCARDS.map((card, i) => (
            <motion.button
              key={card.src}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                onOpenLightbox(
                  GALLERY_POSTCARDS.map((c) => c.src),
                  i
                )
              }
              className="relative h-[225px] w-[178px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-white/60 shadow-[0_10px_24px_rgba(11,52,60,0.14)] cursor-pointer"
            >
              <img
                src={card.src}
                alt={isEs ? card.labelEs : card.labelEn}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-8 text-left"
                style={{
                  background: "linear-gradient(to top, rgba(11,52,60,0.82), transparent)",
                }}
              >
                <span className="text-[12px] font-bold text-white">
                  {isEs ? card.labelEs : card.labelEn}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Clean Newsletter Card (Vrinda Quote stays ONLY in the 4-second popup!) */}
      <section className="px-5 pt-1 pb-4">
        <div className="rounded-[26px] border border-[#0F7D8B]/18 bg-white/82 p-5 text-center shadow-[0_10px_28px_rgba(11,52,60,0.07)] backdrop-blur-md">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F6F8] text-[#0F7D8B] mb-2">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#114B54]">
            {isEs ? "Recibe fechas y promociones" : "Get secret dates & offers"}
          </h3>
          <p className="mt-1 text-[12.8px] text-[#4B656C]">
            {isEs
              ? "Suscríbete a nuestro boletín y entérate de cupos y temporadas en Los Roques."
              : "Subscribe for seasonal openings, Kite Weeks and exclusive departures."}
          </p>

          {newsSent ? (
            <div className="mt-3.5 rounded-2xl border border-[#74C7D2] bg-[#E6F6F8] px-4 py-3 text-[12.5px] font-semibold text-[#0B343C]">
              {isEs
                ? "¡Gracias! Te avisaremos primero sobre nuevas fechas en Los Roques."
                : "Thank you! You're on our list for upcoming Los Roques dates."}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsEmail.trim()) setNewsSent(true);
              }}
              className="mt-4 flex flex-col gap-2.5"
            >
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F7D8B]" />
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder={isEs ? "tu@correo.com" : "you@email.com"}
                  className="w-full rounded-full border border-[#114B54]/18 bg-white py-2.5 pl-10 pr-4 text-[13.5px] text-[#172E35] outline-none focus:border-[#0F7D8B]"
                />
              </div>
              <ShinyButton type="submit" variant="petrol" size="sm" fullWidth>
                {isEs ? "Suscribirme" : "Subscribe"}
              </ShinyButton>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
