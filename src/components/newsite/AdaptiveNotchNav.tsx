import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  BedDouble,
  ChevronRight,
  Fish,
  Home,
  MessageCircle,
  Plane,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type SiteLang = "es" | "en";

interface AdaptiveNotchNavProps {
  lang: SiteLang;
  onToggleLang: () => void;
  overDarkHero: boolean;
}

const NOTCH_PAGES = [
  { id: "inicio", es: "Inicio", en: "Home", icon: Home, active: true },
  { id: "llegar", es: "Cómo llegar", en: "Flights", icon: Plane, active: false },
  { id: "lanchas", es: "Lanchas", en: "Boats", icon: Anchor, active: false },
  { id: "posadas", es: "Posadas", en: "Stays", icon: BedDouble, active: false },
  { id: "kite", es: "Kite", en: "Kite", icon: Wind, active: false },
  { id: "pesca", es: "Pesca", en: "Fishing", icon: Fish, active: false },
  { id: "contacto", es: "Cotizar", en: "Contact", icon: MessageCircle, active: false },
] as const;

/**
 * arunachalam/adaptive-notch-navigation-bar + EN/ES toggle (Sección 1 + Regla 11):
 * - En reposo muestra ÚNICAMENTE el emblema circular RP + la página activa ("Inicio").
 * - Al tocarlo se expande como un Adaptive Notch revelando todas las demás páginas.
 * - Regla 11: las demás páginas no navegan ni mueven el scroll al tocarlas (solo feedback sutil).
 * - Derecha: selector minimalista ES / EN estilo Apple igual a la portada del PDF.
 */
export function AdaptiveNotchNav({
  lang,
  onToggleLang,
  overDarkHero,
}: AdaptiveNotchNavProps) {
  const [expanded, setExpanded] = useState(false);
  const [pulsedId, setPulsedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isEs = lang === "es";

  useEffect(() => {
    if (!expanded) return;
    const onOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("pointerdown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const handleItemTap = (id: string, isActive: boolean) => {
    if (isActive) {
      setExpanded(false);
      return;
    }
    // Rule 11: Other pages intentionally do nothing when clicked (no navigation, no scroll jump)
    setPulsedId(id);
    window.setTimeout(() => setPulsedId(null), 320);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-4 sm:px-7 pt-4 sm:pt-6">
      <div className="mx-auto flex max-w-[1440px] items-start justify-between gap-3">
        {/* TOP-LEFT: Adaptive Notch Navigation Pill */}
        <div ref={containerRef} className="pointer-events-auto relative">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className={cn(
              "relative overflow-hidden rounded-[26px] border backdrop-blur-2xl transition-colors duration-300",
              overDarkHero
                ? "border-white/25 bg-[#0C1728]/72 text-[#F9EFDE] shadow-[0_14px_38px_rgba(0,0,0,0.36)]"
                : "border-[#0C1728]/14 bg-[#0C1728]/88 text-[#F9EFDE] shadow-[0_14px_34px_rgba(12,23,40,0.22)]"
            )}
          >
            <div className="flex items-center p-1.5 pr-2">
              {/* Primary Trigger: Circular RP Logo + Current Active Page ONLY */}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-label={isEs ? "Abrir menú de páginas" : "Open page menu"}
                className="flex items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2.5 cursor-pointer select-none focus:outline-none"
              >
                <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[#0C1728]/90 border border-[#F9EFDE]/30 overflow-hidden shadow-inner">
                  <img
                    src="./assets/new/logo-circular-cream.png"
                    alt="Rancho Pirata"
                    className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
                  />
                </span>

                <span className="flex items-center gap-1.5 text-[12.5px] sm:text-[13px] font-semibold tracking-[-0.01em] text-[#F9EFDE] whitespace-nowrap">
                  <span>{isEs ? "Inicio" : "Home"}</span>
                  <motion.span
                    animate={{ rotate: expanded ? 90 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="inline-flex opacity-70"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </motion.span>
                </span>
              </button>

              {/* Desktop inline Adaptive Notch expansion */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="hidden lg:flex items-center overflow-hidden"
                  >
                    <span className="mx-1.5 h-5 w-px bg-white/18 shrink-0" />
                    <nav className="flex items-center gap-1 pr-1">
                      {NOTCH_PAGES.filter((p) => !p.active).map((item) => {
                        const Icon = item.icon;
                        const isPulsed = pulsedId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleItemTap(item.id, false)}
                            className={cn(
                              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-all cursor-default select-none",
                              isPulsed
                                ? "bg-white/18 text-white scale-95"
                                : "text-[#F9EFDE]/72 hover:bg-white/10 hover:text-white"
                            )}
                          >
                            <Icon className="h-3.5 w-3.5 opacity-80" />
                            <span>{isEs ? item.es : item.en}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile / Tablet Adaptive Notch Vertical Drop Drawer */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.nav
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:hidden overflow-hidden border-t border-white/12"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-2.5 w-[252px]">
                    {NOTCH_PAGES.map((item) => {
                      const Icon = item.icon;
                      const isPulsed = pulsedId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleItemTap(item.id, item.active)}
                          className={cn(
                            "flex items-center gap-2 rounded-2xl px-3 py-2 text-left text-[12px] font-medium transition-all select-none",
                            item.active
                              ? "bg-[#F9EFDE] text-[#0C1728] font-bold cursor-pointer"
                              : isPulsed
                                ? "bg-white/20 text-white scale-95"
                                : "bg-white/6 text-[#F9EFDE]/80 active:bg-white/14"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{isEs ? item.es : item.en}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* TOP-RIGHT: Sleek Apple-Style EN / ES Language Pill Toggle (matching nuevo_p01.png) */}
        <button
          type="button"
          onClick={onToggleLang}
          aria-label={isEs ? "Switch to English" : "Cambiar a Español"}
          className={cn(
            "pointer-events-auto relative flex h-[34px] w-[70px] sm:h-[36px] sm:w-[76px] shrink-0 items-center rounded-full border p-[3px] backdrop-blur-2xl cursor-pointer select-none transition-all shadow-[0_8px_24px_rgba(12,23,40,0.2)]",
            overDarkHero
              ? "border-white/50 bg-white/76"
              : "border-[#0C1728]/14 bg-white/88"
          )}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 520, damping: 32 }}
            className={cn(
              "absolute top-[3px] bottom-[3px] w-[31px] sm:w-[34px] rounded-full bg-[#0C1728] shadow-[0_2px_8px_rgba(12,23,40,0.35)]",
              lang === "es" ? "left-[3px]" : "left-[34px] sm:left-[37px]"
            )}
          />
          <span
            className={cn(
              "relative z-10 flex-1 text-center text-[10.5px] sm:text-[11px] font-bold tracking-wide transition-colors",
              lang === "es" ? "text-white" : "text-[#0C1728]/75"
            )}
          >
            ES
          </span>
          <span
            className={cn(
              "relative z-10 flex-1 text-center text-[10.5px] sm:text-[11px] font-bold tracking-wide transition-colors",
              lang === "en" ? "text-white" : "text-[#0C1728]/75"
            )}
          >
            EN
          </span>
        </button>
      </div>
    </header>
  );
}
