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
  /** True when top-left logo should be shown (after scroll on Inicio, or always on inner pages) */
  logoDocked: boolean;
  /** True once scrolled below the dark hero video onto the white/light page canvas */
  onLightSurface: boolean;
}

/**
 * Barra superior — Opción A (idéntica en composición al PDF de Luis):
 * - Izquierda: Logo oficial Rancho Pirata (sube desde el centro en Inicio al hacer scroll; siempre presente en las demás páginas)
 * - Centro (EN EL MEDIO): Barra interactiva rápida liquid-glass con íconos y nombres debajo; se esconde en pastilla discreta al bajar y vuelve al subir
 * - Derecha: Botón ES / EN fijo siempre en su lugar (nunca se esconde)
 */
export function LiquidDockNavbar({
  page,
  onNavigate,
  lang,
  onToggleLang,
  logoDocked,
  onLightSurface,
}: LiquidDockNavbarProps) {
  const [navHidden, setNavHidden] = useState(false);
  const [ripple, setRipple] = useState<{ id: PageId; key: number } | null>(null);
  const [logoPulse, setLogoPulse] = useState(false);
  const lastYRef = useRef(0);

  const isInSimulator = typeof window !== "undefined" && window.self !== window.top;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = y - lastYRef.current;

      if (y < 70) {
        setNavHidden(false);
      } else if (delta > 8 && y > 140) {
        setNavHidden(true);
      } else if (delta < -6) {
        setNavHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset visible nav when switching pages
  useEffect(() => {
    setNavHidden(false);
    lastYRef.current = 0;
  }, [page]);

  const handleDockTap = (id: PageId) => {
    setRipple({ id, key: Date.now() });
    onNavigate(id);
  };

  const handleLogoTap = () => {
    setLogoPulse(true);
    setTimeout(() => setLogoPulse(false), 260);
    onNavigate("inicio");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-50 pointer-events-none px-1.5",
        isInSimulator ? "pt-[46px]" : "pt-2.5"
      )}
    >
      {/* Unified Option-A Top Row: Logo (Left) · Interactive Bar (Center) · Fixed ES/EN Toggle (Right) */}
      <div className="flex items-center justify-between gap-1">
        {/* LEFT: Official Logo (docks here on scroll from Portada center, or stays docked on pages 2–7) */}
        <div className="w-[46px] shrink-0 flex items-center justify-start">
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
            className={cn(
              "flex items-center justify-center rounded-xl px-1 py-1 transition-all cursor-pointer",
              onLightSurface
                ? "border border-white/80 bg-white/84 shadow-[0_6px_18px_rgba(11,52,60,0.12)] backdrop-blur-xl"
                : "bg-transparent"
            )}
          >
            <img
              src={onLightSurface ? "./assets/brand/logo-dark.png" : "./assets/brand/logo-white.png"}
              alt="Rancho Pirata"
              className={cn(
                "h-[26px] w-auto max-w-[42px] object-contain select-none",
                !onLightSurface && "drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
              )}
            />
          </motion.button>
        </div>

        {/* CENTER (EN EL MEDIO): Fast Apple Liquid-Glass Navigation Pill (hides on scroll down, returns on scroll up) */}
        <div className="flex-1 min-w-0 flex justify-center pointer-events-auto">
          <AnimatePresence mode="popLayout" initial={false}>
            {navHidden ? (
              <motion.button
                key="nav-reveal-ball"
                type="button"
                initial={{ opacity: 0, scale: 0.65, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.65, y: -10 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.16 }}
                onClick={() => setNavHidden(false)}
                aria-label={lang === "es" ? "Mostrar menú" : "Show menu"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/82 text-[#0F7D8B] shadow-[0_8px_22px_rgba(11,52,60,0.18)] backdrop-blur-xl cursor-pointer"
              >
                <ChevronDown className="h-4 w-4 stroke-[2.6]" />
              </motion.button>
            ) : (
              <motion.nav
                key="liquid-glass-nav"
                aria-label={lang === "es" ? "Navegación Rancho Pirata" : "Rancho Pirata Navigation"}
                initial={{ opacity: 0, y: -14, scale: 0.93 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.9 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative flex w-full items-center justify-between gap-[2px] rounded-full border px-1.5 py-1 backdrop-blur-2xl transition-colors",
                  onLightSurface
                    ? "border-white/85 bg-white/78 shadow-[0_10px_26px_rgba(11,52,60,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                    : "border-white/60 bg-white/62 shadow-[0_10px_28px_rgba(7,35,41,0.24),inset_0_1px_1px_rgba(255,255,255,0.88)]"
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
                      className="relative flex flex-1 min-w-0 flex-col items-center justify-center gap-[2px] rounded-full py-1 px-[2px] cursor-pointer select-none"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="rp-liquid-nav-drop"
                          transition={{ type: "spring", stiffness: 520, damping: 32 }}
                          className="absolute inset-0 rounded-full border border-[#74C7D2]/70 shadow-[0_4px_12px_rgba(15,125,139,0.3),inset_0_1px_1.5px_rgba(255,255,255,0.65)]"
                          style={{
                            background:
                              "linear-gradient(155deg, rgba(20,150,166,0.94) 0%, rgba(15,125,139,0.94) 55%, rgba(11,52,60,0.96) 100%)",
                          }}
                        />
                      )}

                      {showDrop && (
                        <span
                          key={ripple.key}
                          className="rp-drop-ripple pointer-events-none absolute top-0.5 h-6 w-6 rounded-full border-2 border-[#74C7D2] bg-[#74C7D2]/40"
                        />
                      )}

                      <Icon
                        className={cn(
                          "relative z-10 h-[12px] w-[12px] stroke-[2.2] transition-transform duration-150",
                          isActive ? "text-white scale-105" : "text-[#0B343C]"
                        )}
                      />
                      <span
                        className={cn(
                          "relative z-10 text-[7px] min-[410px]:text-[7.8px] leading-none tracking-[-0.025em] whitespace-nowrap",
                          isActive ? "font-extrabold text-white" : "font-bold text-[#0B343C]/85"
                        )}
                      >
                        {lang === "es" ? item.labelEs : item.labelEn}
                      </span>
                    </button>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: Liquid ES/EN Toggle — STAYS FIXED RIGHT HERE ALWAYS! */}
        <div className="w-[48px] shrink-0 flex items-center justify-end pointer-events-auto">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="relative flex h-[28px] w-[48px] items-center rounded-full border border-white/80 bg-white/76 p-[2px] shadow-[0_6px_18px_rgba(11,52,60,0.16),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xl cursor-pointer select-none"
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 520, damping: 30 }}
              className={cn(
                "absolute top-[2px] bottom-[2px] w-[21px] rounded-full shadow-[0_2px_8px_rgba(15,125,139,0.42),inset_0_1px_1px_rgba(255,255,255,0.65)]",
                lang === "es" ? "left-[2px]" : "left-[23px]"
              )}
              style={{
                background:
                  "linear-gradient(145deg, #1496A6 0%, #0F7D8B 55%, #0B343C 100%)",
              }}
            />
            <span
              className={cn(
                "relative z-10 flex-1 text-center text-[8.5px] font-extrabold tracking-wide transition-colors",
                lang === "es" ? "text-white" : "text-[#114B54]"
              )}
            >
              ES
            </span>
            <span
              className={cn(
                "relative z-10 flex-1 text-center text-[8.5px] font-extrabold tracking-wide transition-colors",
                lang === "en" ? "text-white" : "text-[#114B54]"
              )}
            >
              EN
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
