import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Smartphone } from "lucide-react";
import { TopographyBackground } from "@/components/effects/TopographyBackground";
import {
  LiquidDockNavbar,
  type Lang,
  type PageId,
} from "@/components/effects/LiquidDockNavbar";
import { VrindaFourSecondModal } from "@/components/effects/VrindaFourSecondModal";
import { PirataAssistant } from "@/components/effects/PirataAssistant";
import { GlobalFooter } from "@/components/site/GlobalFooter";
import { PhotoLightbox } from "@/components/ui/PhotoLightbox";
import { HomePage } from "@/components/pages/HomePage";
import { HowToGetPage } from "@/components/pages/HowToGetPage";
import { BoatCharterPage } from "@/components/pages/BoatCharterPage";
import { AccommodationPage } from "@/components/pages/AccommodationPage";
import { KiteWeeksPage } from "@/components/pages/KiteWeeksPage";
import { FishingPage } from "@/components/pages/FishingPage";
import { ContactPage } from "@/components/pages/ContactPage";

const VALID_PAGES: PageId[] = [
  "inicio",
  "como-llegar",
  "lanchas",
  "alojamiento",
  "kite-weeks",
  "pesca",
  "contacto",
];

function parseHashPage(): PageId {
  if (typeof window === "undefined") return "inicio";
  const cleaned = window.location.hash.replace(/^#\/?/, "").toLowerCase() as PageId;
  return VALID_PAGES.includes(cleaned) ? cleaned : "inicio";
}

export default function App() {
  const [page, setPage] = useState<PageId>(parseHashPage);
  const [lang, setLang] = useState<Lang>("es");
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number }>({
    images: [],
    index: 0,
  });

  const isInIframe = typeof window !== "undefined" && window.self !== window.top;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHash = () => setPage(parseHashPage());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 46);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (next: PageId) => {
    setPage(next);
    const targetHash = next === "inicio" ? "#/" : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLightbox = (images: string[], index: number) => {
    setLightbox({ images, index });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#E6ECEE] flex justify-center">
      {/* Desktop Simulator Shortcut Pill (Hidden inside iPhone iframe & on phones) */}
      {!isInIframe && (
        <a
          href="./simulador.html"
          className="hidden lg:inline-flex fixed right-6 top-6 z-40 items-center gap-2 rounded-full border border-[#0F7D8B]/25 bg-[#0B343C] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_12px_28px_rgba(11,52,60,0.28)] hover:bg-[#114B54] transition-colors"
        >
          <Smartphone className="h-4 w-4 text-[#74C7D2]" />
          <span>{lang === "es" ? "Ver en iPhone 18 Pro Max" : "Open iPhone 18 Pro Max"}</span>
        </a>
      )}

      {/* Mobile-First 390–430px Shell */}
      <div className="relative w-full max-w-[430px] min-h-screen bg-[#FAFBFB] shadow-[0_0_64px_rgba(11,52,60,0.16)] overflow-x-clip">
        {/* Global Interactive Topographic Background (skyleen77/backgrounds-topography) */}
        <TopographyBackground />

        {/* Global Floating Liquid Dock Navbar + Official Animated Logo + ES/EN Liquid Toggle */}
        <LiquidDockNavbar
          page={page}
          onNavigate={navigate}
          lang={lang}
          onToggleLang={() => setLang((l) => (l === "es" ? "en" : "es"))}
          scrolled={scrolled}
        />

        {/* Active Page View */}
        <AnimatePresence mode="wait">
          <motion.main
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full"
          >
            {page === "inicio" && (
              <HomePage lang={lang} onNavigate={navigate} onOpenLightbox={openLightbox} />
            )}
            {page === "como-llegar" && (
              <HowToGetPage lang={lang} onNavigate={navigate} />
            )}
            {page === "lanchas" && (
              <BoatCharterPage lang={lang} onOpenLightbox={openLightbox} />
            )}
            {page === "alojamiento" && (
              <AccommodationPage
                lang={lang}
                onNavigate={navigate}
                onOpenLightbox={openLightbox}
              />
            )}
            {page === "kite-weeks" && (
              <KiteWeeksPage
                lang={lang}
                onNavigate={navigate}
                onOpenLightbox={openLightbox}
              />
            )}
            {page === "pesca" && <FishingPage lang={lang} onNavigate={navigate} />}
            {page === "contacto" && <ContactPage lang={lang} />}
          </motion.main>
        </AnimatePresence>

        {/* Global Footer on 100% of Pages */}
        <GlobalFooter lang={lang} onNavigate={navigate} />

        {/* Independent 4-Second Vrinda Hamal Popup */}
        <VrindaFourSecondModal lang={lang} />

        {/* Interactive Sea-Drop AI Assistant "Pirata" */}
        <PirataAssistant page={page} lang={lang} onNavigate={navigate} />

        {/* Full-Screen Touch Photo Lightbox */}
        <PhotoLightbox
          images={lightbox.images}
          index={lightbox.index}
          onChangeIndex={(i) => setLightbox((prev) => ({ ...prev, index: i }))}
          onClose={() => setLightbox({ images: [], index: 0 })}
        />
      </div>
    </div>
  );
}
