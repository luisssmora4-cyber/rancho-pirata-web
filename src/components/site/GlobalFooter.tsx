import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Lang, PageId } from "@/components/effects/LiquidDockNavbar";

interface GlobalFooterProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

type LegalKey = "terminos" | "privacidad" | "cancelacion";

export function GlobalFooter({ lang, onNavigate }: GlobalFooterProps) {
  const isEs = lang === "es";
  const [legal, setLegal] = useState<LegalKey | null>(null);

  const legals: Record<LegalKey, { title: string; body: string }> = {
    terminos: {
      title: isEs ? "Términos y Condiciones" : "Terms & Conditions",
      body: isEs
        ? "Rancho Pirata Los Roques (Since 1997) opera como operador turístico local y concierge en el Parque Nacional Archipiélago Los Roques. Las tarifas publicadas son referenciales y se confirman según temporada, disponibilidad aérea y ocupación de posadas aliadas. Todas las experiencias respetan estrictamente las normativas de conservación de INPARQUES."
        : "Rancho Pirata Los Roques (Since 1997) operates as a boutique local tour operator and concierge inside Los Roques Archipelago National Park. Published rates are indicative and confirmed upon booking according to season, domestic flight availability and partner inn occupancy. All excursions strictly honor INPARQUES environmental guidelines.",
    },
    privacidad: {
      title: isEs ? "Política de Privacidad" : "Privacy Policy",
      body: isEs
        ? "La información compartida mediante formularios web, correo electrónico o WhatsApp (nombre, teléfono, correo y preferencias de viaje) se utiliza exclusivamente para elaborar tu cotización personalizada, coordinar reservas locales y compartir fechas de temporada si solicitaste suscribirte."
        : "Information shared via web forms, email or WhatsApp (name, phone, email and travel preferences) is used solely to prepare personalized quotes, coordinate local bookings and send seasonal updates if you opted into our list.",
    },
    cancelacion: {
      title: isEs ? "Política de Cancelación" : "Cancellation Policy",
      body: isEs
        ? "Las condiciones de abono, cambios de fecha y cancelación dependen de la aerolínea local, la posada elegida y la temporada (incluyendo fechas cerradas de Kite Weeks 2027). Siempre entregamos las condiciones por escrito antes de confirmar cualquier pago."
        : "Deposit, rescheduling and cancellation terms vary by local airline, partner inn and season (including fixed Kite Weeks 2027 departures). Exact written terms are always shared before confirming payment.",
    },
  };

  return (
    <>
      <footer className="relative z-10 mt-6 lg:mt-14 bg-[#0B343C] px-5 lg:px-10 pt-9 lg:pt-14 pb-24 lg:pb-16 text-white/85">
        <div className="mx-auto w-full lg:max-w-[1120px]">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate("inicio")}
              className="cursor-pointer"
            >
              <img
                src="./assets/brand/logo-white.png"
                alt="Rancho Pirata"
                className="h-[34px] lg:h-[42px] w-auto object-contain"
              />
            </button>
            <span className="rounded-full border border-[#74C7D2]/35 bg-[#74C7D2]/12 px-3 py-1 text-[10px] lg:text-[11px] font-extrabold tracking-[0.18em] text-[#74C7D2]">
              SINCE 1997
            </span>
          </div>

          <p className="mt-3 max-w-[540px] text-[12.5px] lg:text-[14px] leading-relaxed text-white/70">
            {isEs
              ? "Conciencia y Pertenencia · Operador turístico local y experiencias a medida en el Parque Nacional Archipiélago Los Roques."
              : "Awareness & Belonging · Local boutique tour operator and tailored island experiences in Los Roques Archipelago National Park."}
          </p>

          <div className="mt-6 grid grid-cols-[0.76fr_1.24fr] lg:grid-cols-3 gap-3.5 lg:gap-10 border-t border-white/12 pt-5 lg:pt-7 text-[12px] lg:text-[13.5px]">
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] lg:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#74C7D2]">
                {isEs ? "Explora" : "Explore"}
              </h4>
              <button type="button" onClick={() => onNavigate("inicio")} className="text-left hover:text-white cursor-pointer">{isEs ? "Inicio" : "Home"}</button>
              <button type="button" onClick={() => onNavigate("como-llegar")} className="text-left hover:text-white cursor-pointer">{isEs ? "Cómo llegar" : "How to get there"}</button>
              <button type="button" onClick={() => onNavigate("lanchas")} className="text-left hover:text-white cursor-pointer">{isEs ? "Full Day · Lanchas" : "Full Day · Boats"}</button>
              <button type="button" onClick={() => onNavigate("alojamiento")} className="text-left hover:text-white cursor-pointer">{isEs ? "Estadía · Posadas" : "Accommodation"}</button>
              <button type="button" onClick={() => onNavigate("kite-weeks")} className="text-left hover:text-white cursor-pointer">Kite Weeks 2027</button>
              <button type="button" onClick={() => onNavigate("pesca")} className="text-left hover:text-white cursor-pointer">{isEs ? "Pesca Deportiva" : "Sport Fishing"}</button>
              <button type="button" onClick={() => onNavigate("contacto")} className="text-left hover:text-white cursor-pointer">{isEs ? "Contacto" : "Contact"}</button>
            </div>

            <div className="flex flex-col gap-2 min-w-0">
              <h4 className="text-[10px] lg:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#74C7D2]">
                {isEs ? "Contacto Directo" : "Direct Contact"}
              </h4>
              <a href="https://wa.me/584241373226" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                +58 424-1373226
              </a>
              <a href="mailto:Ranchopiratabooking@gmail.com" className="text-[10.8px] lg:text-[13px] whitespace-nowrap hover:text-white">
                Ranchopiratabooking@gmail.com
              </a>
              <a href="https://instagram.com/ranchopirata.losroques" target="_blank" rel="noopener noreferrer" className="text-[11.5px] lg:text-[13px] hover:text-white">
                @ranchopirata.losroques ↗
              </a>
              <span className="text-[11px] lg:text-[12.5px] font-semibold text-[#74C7D2]">
                {isEs ? "Lun–Sáb · GMT -4:00 (VET)" : "Mon–Sat · GMT -4:00 (VET)"}
              </span>

              <div className="lg:hidden flex flex-col gap-2">
                <h4 className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#74C7D2]">
                  Legal
                </h4>
                <button type="button" onClick={() => setLegal("terminos")} className="text-left hover:text-white cursor-pointer">
                  {isEs ? "Términos y Condiciones" : "Terms & Conditions"}
                </button>
                <button type="button" onClick={() => setLegal("privacidad")} className="text-left hover:text-white cursor-pointer">
                  {isEs ? "Política de Privacidad" : "Privacy Policy"}
                </button>
                <button type="button" onClick={() => setLegal("cancelacion")} className="text-left hover:text-white cursor-pointer">
                  {isEs ? "Política de Cancelación" : "Cancellation Policy"}
                </button>
              </div>
            </div>

            <div className="hidden lg:flex flex-col gap-2">
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#74C7D2]">
                Legal
              </h4>
              <button type="button" onClick={() => setLegal("terminos")} className="text-left hover:text-white cursor-pointer">
                {isEs ? "Términos y Condiciones" : "Terms & Conditions"}
              </button>
              <button type="button" onClick={() => setLegal("privacidad")} className="text-left hover:text-white cursor-pointer">
                {isEs ? "Política de Privacidad" : "Privacy Policy"}
              </button>
              <button type="button" onClick={() => setLegal("cancelacion")} className="text-left hover:text-white cursor-pointer">
                {isEs ? "Política de Cancelación" : "Cancellation Policy"}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-4 pr-14 lg:pr-0 text-[11px] lg:text-[12.5px] text-white/55">
            <span>© 2026 Rancho Pirata Los Roques</span>
            <span>Gran Roque · Venezuela</span>
          </div>
        </div>
      </footer>

      {/* Real Legal Bottom Sheet */}
      <AnimatePresence>
        {legal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[#072329]/70 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLegal(null);
            }}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="w-full max-w-[440px] rounded-t-[28px] bg-[#FAFBFB] p-6 pb-8 text-[#172E35] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[19px] font-extrabold text-[#114B54]">
                  {legals[legal].title}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegal(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F6F8] text-[#114B54] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4B656C]">
                {legals[legal].body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
