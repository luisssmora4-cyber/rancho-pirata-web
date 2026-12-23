import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  BedDouble,
  ChevronDown,
  ChevronUp,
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
  scrolled: boolean;
}

/**
 * Portada B-1 Barra de Navegación:
 * - ibelick/dock transparente con iconos reales y nombre debajo de cada icono
 * - Al tocar cualquier icono: efecto de gota de agua expansiva
 * - Se esconde en una bola flotante con flecha (y se vuelve a abrir al tocar)
 * - Logo oficial con entrada animada y leve aumento al tocarlo
 * - Botón EN / ES estilo deepaksslibra/liquid-toggle
 */
export function LiquidDockNavbar({
  page,
  onNavigate,
  lang,
  onToggleLang,
  scrolled,
}: LiquidDockNavbarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [rippleId, setRippleId] = useState<{ id: PageId; key: number } | null>(null);
  const [logoPulse, setLogoPulse] = useState(false);

  const handleDockTap = (id: PageId) => {
    setRippleId({ id, key: Date.now() });
    onNavigate(id);
  };

  const handleLogoTap = () => {
    setLogoPulse(true);
    setTimeout(() => setLogoPulse(false), 320);
    onNavigate("inicio");
  };

  const overDark = !scrolled;
  const isInSimulator = typeof window !== "undefined" && window.self !== window.top;

  return (
    <header
      className={cn(
        "fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 pointer-events-none px-3",
        isInSimulator ? "pt-[48px]" : "pt-2.5"
      )}
    >
      {/* Top Row: Official Logo + Liquid ES/EN Toggle */}
      <div className="flex items-center justify-between gap-2 pointer-events-auto">
        {/* Official Rancho Pirata Logo — animated entrance + slight growth on tap */}
        <motion.button
          type="button"
          onClick={handleLogoTap}
          initial={{ opacity: 0, y: -12, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: logoPulse ? 1.13 : 1,
          }}
          whileTap={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 360, damping: 20 }}
          aria-label="Rancho Pirata Los Roques"
          className={cn(
            "relative flex items-center justify-center rounded-2xl px-2 py-1 cursor-pointer transition-colors",
            scrolled
              ? "bg-white/78 backdrop-blur-md shadow-[0_6px_18px_rgba(11,52,60,0.1)] border border-[#114B54]/10"
              : "bg-transparent"
          )}
        >
          <img
            src={overDark ? "./assets/brand/logo-white.png" : "./assets/brand/logo-dark.png"}
            alt="Rancho Pirata Los Roques"
            className={cn(
              "h-[34px] w-auto object-contain select-none transition-all duration-300",
              overDark ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" : ""
            )}
          />
        </motion.button>

        {/* Right Controls: Collapsed Ball-with-Arrow (when hidden) + Liquid Toggle EN/ES */}
        <div className="flex items-center gap-2">
          <AnimatePresence>
            {collapsed && (
              <motion.button
                key="dock-ball"
                type="button"
                initial={{ opacity: 0, scale: 0.5, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: -8 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                onClick={() => setCollapsed(false)}
                aria-label={lang === "es" ? "Mostrar barra de navegación" : "Show navigation dock"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/65 bg-white/78 text-[#0F7D8B] shadow-[0_8px_24px_rgba(11,52,60,0.2)] backdrop-blur-xl cursor-pointer"
              >
                <ChevronDown className="h-4.5 w-4.5 stroke-[2.4]" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* deepaksslibra/liquid-toggle EN / ES */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="relative flex h-[34px] w-[72px] items-center rounded-full border border-white/65 bg-white/75 p-[3px] shadow-[0_6px_20px_rgba(11,52,60,0.16)] backdrop-blur-xl cursor-pointer select-none"
          >
            {/* Liquid Glass Sliding Pill */}
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 460, damping: 28 }}
              className={cn(
                "absolute top-[3px] bottom-[3px] w-[32px] rounded-full shadow-[0_3px_10px_rgba(15,125,139,0.38),inset_0_1px_1px_rgba(255,255,255,0.6)]",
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
          </button>
        </div>
      </div>

      {/* Expandable Transparent Floating Dock (ibelick/dock) with Labels Underneath & Collapse Arrow */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            key="dock-expanded"
            initial={{ opacity: 0, y: -14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.72 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className="mt-2 flex items-center justify-center pointer-events-auto"
          >
            <nav
              aria-label={lang === "es" ? "Secciones de Rancho Pirata" : "Rancho Pirata sections"}
              className="flex w-full items-center justify-between gap-0.5 rounded-[24px] border border-white/65 bg-white/68 px-1.5 py-1.5 shadow-[0_12px_32px_rgba(11,52,60,0.16),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = page === item.id;
                const showRipple = rippleId?.id === item.id;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleDockTap(item.id)}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    className={cn(
                      "relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[16px] py-1 px-0.5 cursor-pointer transition-colors overflow-visible",
                      isActive ? "text-[#0F7D8B]" : "text-[#114B54]/82"
                    )}
                  >
                    {/* Water-drop splash ripple on tap */}
                    {showRipple && (
                      <span
                        key={rippleId.key}
                        className="rp-drop-ripple pointer-events-none absolute top-1 h-7 w-7 rounded-full border-2 border-[#74C7D2] bg-[#74C7D2]/35"
                      />
                    )}

                    <span
                      className={cn(
                        "relative z-10 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-br from-[#1496A6] to-[#0B343C] text-white shadow-[0_4px_12px_rgba(15,125,139,0.4)]"
                          : "bg-white/65 text-[#114B54]"
                      )}
                    >
                      <Icon className="h-[14px] w-[14px] stroke-[2.1]" />
                    </span>

                    <span
                      className={cn(
                        "relative z-10 text-[9px] leading-none tracking-[-0.01em] whitespace-nowrap",
                        isActive ? "font-extrabold text-[#0B343C]" : "font-semibold text-[#172E35]/85"
                      )}
                    >
                      {lang === "es" ? item.labelEs : item.labelEn}
                    </span>
                  </motion.button>
                );
              })}

              {/* Collapse Dock into Ball-with-Arrow */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => setCollapsed(true)}
                aria-label={lang === "es" ? "Ocultar barra" : "Collapse dock"}
                title={lang === "es" ? "Ocultar barra" : "Collapse dock"}
                className="ml-0.5 flex h-8 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F7D8B]/12 text-[#0F7D8B] hover:bg-[#0F7D8B]/20 cursor-pointer"
              >
                <ChevronUp className="h-3.5 w-3.5 stroke-[2.5]" />
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
