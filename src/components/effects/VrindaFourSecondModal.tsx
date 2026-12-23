import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Phone, X } from "lucide-react";
import { TypedHeading } from "./TypedHeading";
import { ShinyButton } from "./ShinyButton";
import type { Lang } from "./LiquidDockNavbar";
import { buildWhatsAppUrl } from "@/lib/utils";

interface VrindaFourSecondModalProps {
  lang: Lang;
}

// Fires once per page load (4s after arrival), never re-triggers while navigating tabs
let vrindaShownThisVisit = false;

/**
 * Ventana independiente a los 4 segundos:
 * - Cuadro con efecto de blur transparente con opacidad suave (cristal marino translúcido)
 * - Escritura rápida de la frase de Vrinda Hamal
 * - Luego pide teléfono y correo para recibir fechas y promociones + acceso rápido a WhatsApp
 */
export function VrindaFourSecondModal({ lang }: VrindaFourSecondModalProps) {
  const [open, setOpen] = useState(false);
  const [quoteDone, setQuoteDone] = useState(false);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isEs = lang === "es";

  useEffect(() => {
    if (vrindaShownThisVisit) return;
    const timer = setTimeout(() => {
      vrindaShownThisVisit = true;
      setOpen(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const quote = isEs
    ? "«Siempre nos encontramos a nosotros mismos en el mar»"
    : "“We always find ourselves in the sea”";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim() && !email.trim()) return;
    setSubmitted(true);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Vrinda Hamal · Rancho Pirata"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#061D22]/45 p-5 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          {/* Translucent frosted sea-glass card with soft opacity */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative w-full max-w-[366px] overflow-hidden rounded-[30px] border border-white/35 bg-[#0B343C]/68 text-white shadow-[0_24px_64px_rgba(6,29,34,0.42)] backdrop-blur-2xl"
          >
            <img
              src="./assets/images/vrinda-wave.jpg"
              alt="Mar de Los Roques"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-luminosity"
            />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isEs ? "Cerrar ventana" : "Close"}
              className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 px-6 pb-6 pt-7 text-center">
              <img
                src="./assets/images/hogar-badge.png"
                alt="Conciencia y Pertenencia"
                className="mx-auto mb-3.5 h-14 w-auto object-contain opacity-92"
              />

              <TypedHeading
                as="h3"
                text={quote}
                speed={19}
                triggerOnView={false}
                start={open}
                onDone={() => setQuoteDone(true)}
                className="text-[21px] font-extrabold leading-[1.3] tracking-[-0.02em] text-white"
              />

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={quoteDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.3 }}
                className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#74C7D2]"
              >
                — Vrinda Hamal
              </motion.p>

              {/* Phone + Email capture appears cleanly right after typing */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={quoteDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mt-5"
                style={{ pointerEvents: quoteDone ? "auto" : "none" }}
              >
                {submitted ? (
                  <div className="rounded-2xl border border-[#74C7D2]/50 bg-white/12 p-4 text-center backdrop-blur-md">
                    <CheckCircle2 className="mx-auto h-7 w-7 text-[#74C7D2]" />
                    <p className="mt-2 text-[13.5px] font-bold text-white">
                      {isEs
                        ? "¡Gracias! Te enviaremos fechas especiales y novedades de Los Roques."
                        : "Thank you! We'll share secret Los Roques dates & seasonal perks."}
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        isEs
                          ? `Hola Rancho Pirata, dejé mis datos en la web (Tel: ${phone || "-"}, Correo: ${email || "-"}) y quiero cotizar mi viaje.`
                          : `Hello Rancho Pirata, I left my details on your site (Phone: ${phone || "-"}, Email: ${email || "-"}) and want to plan my trip.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#74C7D2] underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {isEs ? "Hablar ahora por WhatsApp →" : "Chat now on WhatsApp →"}
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
                    <p className="text-center text-[12px] text-white/84 mb-2">
                      {isEs
                        ? "Déjanos tu teléfono y correo para recibir fechas y experiencias exclusivas:"
                        : "Leave your phone and email for upcoming dates & private departures:"}
                    </p>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#74C7D2]" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={isEs ? "Tu WhatsApp / Teléfono" : "Your WhatsApp / Phone"}
                        className="w-full rounded-full border border-white/25 bg-white/14 py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-white/60 outline-none backdrop-blur-md focus:border-[#74C7D2]"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#74C7D2]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isEs ? "Tu correo electrónico" : "Your email address"}
                        className="w-full rounded-full border border-white/25 bg-white/14 py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-white/60 outline-none backdrop-blur-md focus:border-[#74C7D2]"
                      />
                    </div>
                    <ShinyButton type="submit" variant="aqua" size="md" fullWidth>
                      {isEs ? "Recibir fechas y promociones" : "Get dates & offers"}
                    </ShinyButton>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="block w-full pt-1 text-center text-[11.5px] font-medium text-white/68 hover:text-white cursor-pointer"
                    >
                      {isEs ? "Ahora no, explorar la web" : "Not now, explore site"}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
