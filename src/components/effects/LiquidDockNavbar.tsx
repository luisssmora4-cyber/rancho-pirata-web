import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  BedDouble,
  ChevronDown,
  Fish,
  Home,
  MessageCircle,
  Plane,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type PageId =
  | "inicio"
  | "como-llegar"
  | "lanchas"
  | "alojamiento"
  | "kite-weeks"
  | "pesca"
  | "contacto";

export type Lang = "es" | "en";

interface NavItem {
  id: PageId;
  labelEs: string;
  labelEn: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: "inicio", labelEs: "Inicio", labelEn: "Home", icon: Home },
  { id: "como-llegar", labelEs: "Llegar", labelEn: "Flights", icon: Plane },
  { id: "lanchas", labelEs: "Lanchas", labelEn: "Boats", icon: Anchor },
  { id: "alojamiento", labelEs: "Posadas", labelEn: "Stays", icon: BedDouble },
  { id: "kite-weeks", labelEs: "Kite", labelEn: "Kite", icon: Wind },
  { id: "pesca", labelEs: "Pesca", labelEn: "Fishing", icon: Fish },
  { id: "contacto", labelEs: "Cotizar", labelEn: "Contact", icon: MessageCircle },
];

interface LiquidDockNavbarProps {
  page: PageId;
  onNavigate: (id: PageId) => void;
  lang: Lang;
  onToggleLang: () => void;
  /** True once user scrolled past the initial hero top — docks logo top-left */
  logoDocked: boolean;
}

/**
 * Barra de navegación:
 * - Diseño general estilo gughigug/liquid-glass-navbar (rápido, cristal líquido Apple con gota que se desliza entre iconos)
 * - Comportamiento estilo larsen66/navigation-menu: se esconde automáticamente (incluyendo ES/EN) al bajar el scroll y vuelve al subir o al tocar la pastilla discreta
 * - Nombres claros debajo de cada icono
 * - Logo oficial se posa suavemente en la esquina superior izquierda al hacer scroll (saliendo del centro del video)
 */
export function LiquidDockNavbar({
  page,
  onNavigate,
  lang,
  onToggleLang,
  logoDocked,
}: LiquidDockNavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [ripple, setRipple] = useState<{ id: PageId; key: number } | null>(null);
  const [logoPulse, setLogoPulse] = useState(false);
  const lastYRef = useRef(0);

  const isInSimulator = typeof window !== "undefined" && window.self !== window.top;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = y - lastYRef.current;

      if (y < 60) {
        setHidden(false);
      } else if (delta > 8 && y > 130) {
        // Hide fast when scrolling down
        setHidden(true);
      } else if (delta < -6) {
        // Reveal swiftly when scrolling up
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDockTap = (id: PageId) => {
    setRipple({ id, key: Date.now() });
    onNavigate(id);
  };

  const handleLogoTap = () => {
    setLogoPulse(true);
    setTimeout(() => setLogoPulse(false), 260);
    onNavigate("inicio");
  };

  const onLightSurface = logoDocked;

  return (
    <header
      className={cn(
        "fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-50 pointer-events-none px-3",
        isInSimulator ? "pt-[48px]" : "pt-2.5"
      )}
    >
      {/* Top Row: Docked Logo (appears top-left on scroll!) + ES/EN Toggle (hides with scroll!) */}
      <div className="flex items-center justify-between gap-2">
        {/* Top-Left Docked Official Logo — glides in cleanly when scrolled past Hero center */}
        <motion.button
          type="button"
          onClick={handleLogoTap}
          initial={false}
          animate={
            logoDocked
              ? { opacity: 1, scale: logoPulse ? 1.12 : 1, x: 0, y: 0 }
              : { opacity: 0, scale: 0.72, x: 24, y: 18 }
          }
          whileTap={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          style={{ pointerEvents: logoDocked ? "auto" : "none" }}
          aria-label="Rancho Pirata Los Roques"
          className="flex items-center justify-center rounded-2xl border border-white/70 bg-white/76 px-2.5 py-1 shadow-[0_8px_22px_rgba(11,52,60,0.12)] backdrop-blur-xl cursor-pointer"
        >
          <img
            src="./assets/brand/logo-dark.png"
            alt="Rancho Pirata"
            className="h-[30px] w-auto object-contain select-none"
          />
        </motion.button>

        {/* Right Side: Either Pull-Down Ball (when hidden) OR Liquid ES/EN Toggle */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <AnimatePresence mode="popLayout" initial={false}>
            {hidden ? (
              <motion.button
                key="nav-reveal-ball"
                type="button"
                initial={{ opacity: 0, scale: 0.7, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: -8 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.14 }}
                onClick={() => setHidden(false)}
                aria-label={lang === "es" ? "Mostrar menú" : "Show menu"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/75 bg-white/78 text-[#0F7D8B] shadow-[0_8px_24px_rgba(11,52,60,0.18)] backdrop-blur-xl cursor-pointer"
              >
                <ChevronDown className="h-4.5 w-4.5 stroke-[2.5]" />
              </motion.button>
            ) : (
              <motion.button
                key="lang-liquid-toggle"
                type="button"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                onClick={onToggleLang}
                aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
                className="relative flex h-[34px] w-[72px] items-center rounded-full border border-white/75 bg-white/72 p-[3px] shadow-[0_8px_22px_rgba(11,52,60,0.15),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xl cursor-pointer select-none"
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 520, damping: 30 }}
                  className={cn(
                    "absolute top-[3px] bottom-[3px] w-[32px] rounded-full shadow-[0_3px_10px_rgba(15,125,139,0.42),inset_0_1px_1px_rgba(255,255,255,0.65)]",
                    lang === "es" ? "left-[3px]" : "left-[35px]"
                  )}
                  style={{
                    background:
                      "linear-gradient(145deg, #1496A6 0%, #0F7D8B 55%, #0B343C 100%)",
                  }}
                />
                <span
                  className={cn(
                    "relative z-10 flex-1 text-center text-[10.5px] font-extrabold tracking-wider transition-colors",
                    lang === "es" ? "text-white" : "text-[#114B54]"
                  )}
                >
                  ES
                </span>
                <span
                  className={cn(
                    "relative z-10 flex-1 text-center text-[10.5px] font-extrabold tracking-wider transition-colors",
                    lang === "en" ? "text-white" : "text-[#114B54]"
                  )}
                >
                  EN
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fast Apple Liquid Glass Navigation Bar (hides smoothly on scroll down!) */}
      <AnimatePresence initial={false}>
        {!hidden && (
          <motion.div
            key="liquid-glass-nav"
            initial={{ opacity: 0, y: -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.9 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 pointer-events-auto"
          >
            <nav
              aria-label={lang === "es" ? "Navegación Rancho Pirata" : "Rancho Pirata Navigation"}
              className={cn(
                "relative flex w-full items-center justify-between gap-0.5 rounded-[26px] border px-1.5 py-1.5 backdrop-blur-2xl transition-colors",
                onLightSurface
                  ? "border-white/80 bg-white/74 shadow-[0_12px_32px_rgba(11,52,60,0.14),inset_0_1.5px_1px_rgba(255,255,255,0.95)]"
                  : "border-white/55 bg-white/58 shadow-[0_12px_32px_rgba(7,35,41,0.22),inset_0_1.5px_1px_rgba(255,255,255,0.85)]"
              )}
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = page === item.id;
                const showDrop = ripple?.id === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleDockTap(item.id)}
                    className="relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px] py-1.5 px-0.5 cursor-pointer select-none"
                  >
                    {/* Fast Apple Liquid-Glass Water Drop Pill Sliding Between Icons */}
                    {isActive && (
                      <motion.span
                        layoutId="rp-liquid-nav-drop"
                        transition={{ type: "spring", stiffness: 520, damping: 32 }}
                        className="absolute inset-0 rounded-[18px] border border-[#74C7D2]/70 shadow-[0_6px_16px_rgba(15,125,139,0.28),inset_0_1px_2px_rgba(255,255,255,0.65)]"
                        style={{
                          background:
                            "linear-gradient(155deg, rgba(20,150,166,0.92) 0%, rgba(15,125,139,0.92) 55%, rgba(11,52,60,0.96) 100%)",
                        }}
                      />
                    )}

                    {/* Water-drop splash ripple on tap */}
                    {showDrop && (
                      <span
                        key={ripple.key}
                        className="rp-drop-ripple pointer-events-none absolute top-1 h-7 w-7 rounded-full border-2 border-[#74C7D2] bg-[#74C7D2]/40"
                      />
                    )}

                    <Icon
                      className={cn(
                        "relative z-10 h-[15px] w-[15px] stroke-[2.1] transition-transform duration-150",
                        isActive ? "text-white scale-105" : "text-[#0B343C]"
                      )}
                    />
                    <span
                      className={cn(
                        "relative z-10 text-[9.2px] leading-none tracking-[-0.01em] whitespace-nowrap",
                        isActive ? "font-extrabold text-white" : "font-bold text-[#0B343C]/85"
                      )}
                    >
                      {lang === "es" ? item.labelEs : item.labelEn}
                    </span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
