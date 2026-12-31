import { useEffect, useState } from "react";
import { AdaptiveNotchNav, type SiteLang } from "@/components/newsite/AdaptiveNotchNav";
import { PortadaSection } from "@/components/newsite/PortadaSection";
import { QuienSomosSection } from "@/components/newsite/QuienSomosSection";
import { UbicacionLanchaSection } from "@/components/newsite/UbicacionLanchaSection";
import { ServiciosDialSection } from "@/components/newsite/ServiciosDialSection";
import { PescaRippleSection } from "@/components/newsite/PescaRippleSection";
import { TuRecabSection } from "@/components/newsite/TuRecabSection";
import { FooterStrip } from "@/components/newsite/FooterStrip";
import { PirataGlassAssistant } from "@/components/newsite/PirataGlassAssistant";
import { PhotoLightbox } from "@/components/ui/PhotoLightbox";

/**
 * Rancho Pirata Los Roques — Nueva Web Editorial (PC-first + Adaptación Móvil):
 * 1. Portada (Video + Logo Blur a los 3 s + Adaptive Notch + EN/ES + Pirata IA a los 4 s)
 * 2. ¿Quién somos? (Título peso variable + Comillas + Typewriter + Video Vrin Pace Launchv3 + Patrocinantes)
 * 3. Ubicación y Lancha (Navy + Desliza a WhatsApp + Mapa 8K Blur con lupa y Google Maps)
 * 4. Nuestros servicios (4 fotos únicas con borde derecho rasgado + Reloj radial táctil con sonido y vibración)
 * 5. La pesca (Entrada onda de agua no interactiva + P22 Da Vinci + Botón blanco shiny a WhatsApp)
 * 6. Tu Recab (Frase aleatoria + Desliza Recap 5 fondos + Refresh + Galería 3D curva de 14 fotos únicas)
 */
export default function App() {
  const [lang, setLang] = useState<SiteLang>("es");
  const [overDarkHero, setOverDarkHero] = useState(true);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number }>({
    images: [],
    index: 0,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FBF8F3] text-[#0C1728]">
      {/* Fixed Adaptive Notch Navigation Bar (Left) & ES/EN Toggle (Right) */}
      <AdaptiveNotchNav
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "es" ? "en" : "es"))}
        overDarkHero={overDarkHero}
      />

      {/* Single Continuous Editorial Flagship Experience (Rule 11 & Rule 15) */}
      <main className="relative z-10 w-full">
        <PortadaSection onHeroInViewChange={setOverDarkHero} />
        <QuienSomosSection lang={lang} />
        <UbicacionLanchaSection lang={lang} />
        <ServiciosDialSection lang={lang} />
        <PescaRippleSection lang={lang} />
        <TuRecabSection
          lang={lang}
          onOpenLightbox={(images, index) => setLightbox({ images, index })}
        />
      </main>

      <FooterStrip lang={lang} />

      {/* Pirata IA Assistant across ALL sections (appears after 4s, Apple frosted-glass chat) */}
      <PirataGlassAssistant lang={lang} />

      {/* Full-Resolution Frameless Lightbox (preserves scroll position on close!) */}
      <PhotoLightbox
        images={lightbox.images}
        index={lightbox.index}
        onChangeIndex={(i) => setLightbox((prev) => ({ ...prev, index: i }))}
        onClose={() => setLightbox({ images: [], index: 0 })}
      />
    </div>
  );
}
