import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, X } from "lucide-react";
import { TypedHeading } from "./TypedHeading";
import { ShinyButton } from "./ShinyButton";
import type { Lang } from "./LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface VrindaFourSecondModalProps {
  lang: Lang;
}

const SESSION_KEY = "rp_vrinda_popup_shown_v1";

/**
 * Ventana independiente a los 4 segundos (NO va al final de la web):
 * - Aparece automáticamente tras 4 segundos en la página
 * - Escritura rápida de: "Siempre nos encontramos a nosotros mismos en el mar — Vrinda Hamal"
 * - Después aparecen suavemente las opciones de WhatsApp (+58 424-1373226) y correo
 */
export function VrindaFourSecondModal({ lang }: VrindaFourSecondModalProps) {
  const [open, setOpen] = useState(false);
  const [quoteDone, setQuoteDone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // ignore storage restrictions
    }
    const timer = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const quote =
    lang === "es"
      ? "«Siempre nos encontramos a nosotros mismos en el mar»"
      : "“We always find ourselves in the sea”";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#072329]/62 p-5 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative w-full max-w-[366px] overflow-hidden rounded-[30px] border border-white/30 bg-[#0B343C] text-white shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          >
            {/* Original ocean wave backdrop */}
            <img
              src="./assets/images/vrinda-wave.jpg"
              alt="Mar de Los Roques"
              className="absolute inset-0 h-full w-full object-cover opacity-42"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,52,60,0.45) 0%, rgba(11,52,60,0.84) 55%, rgba(7,35,41,0.96) 100%)",
              }}
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === "es" ? "Cerrar ventana" : "Close popup"}
              className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md hover:bg-white/22 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 px-6 pb-6 pt-7 text-center">
              <img
                src="./assets/images/hogar-badge.png"
                alt="Conciencia & Pertenencia · Rancho Pirata"
                className="mx-auto mb-4 h-16 w-auto object-contain opacity-95 drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
              />

              {/* Fast typing quote */}
              <TypedHeading
                as="h3"
                text={quote}
                speed={20}
                triggerOnView={false}
                start={open}
                onDone={() => setQuoteDone(true)}
                className="text-[21px] font-bold leading-[1.28] tracking-[-0.02em] text-white"
              />

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={quoteDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.35 }}
                className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#74C7D2]"
              >
                — Vrinda Hamal · Since 1997
              </motion.p>

              {/* Contact options appear right after typing completes */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={quoteDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-5 flex flex-col gap-2.5"
                style={{ pointerEvents: quoteDone ? "auto" : "none" }}
              >
                <ShinyButton
                  variant="aqua"
                  size="md"
                  fullWidth
                  href={buildWhatsAppUrl(
                    lang === "es"
                      ? "Hola Rancho Pirata, quiero planificar mi experiencia en Los Roques."
                      : "Hello Rancho Pirata, I would like to plan my Los Roques experience."
                  )}
                  target="_blank"
                >
                  <MessageCircle className="h-4 w-4" />
                  +58 424-1373226
                </ShinyButton>

                <ShinyButton
                  variant="petrol"
                  size="sm"
                  fullWidth
                  href="mailto:Ranchopiratabooking@gmail.com"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Ranchopiratabooking@gmail.com
                </ShinyButton>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-1 text-[11.5px] font-medium text-white/65 hover:text-white cursor-pointer"
                >
                  {lang === "es" ? "Seguir explorando la web" : "Continue exploring"}
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
