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
  page?: string;
}

// Fires once per visit, 4 seconds AFTER scrolling down into Page 1 (never over hero/logo intro)
let vrindaShownThisVisit = false;

/**
 * Ventana independiente a los 4 segundos de lectura en Página 1:
 * - Espera a que el cliente baje del video inicial y esté leyendo la información (scroll > 55% vh)
 *   para iniciar el conteo de 4 s — así jamás choca con el video ni con el logo de portada.
 * - Cuadro puro con efecto blur transparente y opacidad suave (SIN imagen de playa y SIN logo arriba)
 * - Escritura rápida de la frase de Vrinda Hamal + captura de teléfono y correo
 */
export function VrindaFourSecondModal({ lang, page = "inicio" }: VrindaFourSecondModalProps) {
  const [open, setOpen] = useState(false);
  const [quoteDone, setQuoteDone] = useState(false);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isEs = lang === "es";

  useEffect(() => {
    if (vrindaShownThisVisit) return;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const checkReadingPosition = () => {
      if (vrindaShownThisVisit || timer) return;
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 844;
      // Only trigger once user has scrolled down from the hero video into Page 1 reading content
      const isReadingPage1 = page === "inicio" && y >= vh * 0.55;
      if (isReadingPage1) {
        timer = setTimeout(() => {
          if (!vrindaShownThisVisit) {
            vrindaShownThisVisit = true;
            setOpen(true);
          }
        }, 4000);
      }
    };

    window.addEventListener("scroll", checkReadingPosition, { passive: true });
    checkReadingPosition();

    return () => {
      window.removeEventListener("scroll", checkReadingPosition);
      if (timer) clearTimeout(timer);
    };
  }, [page]);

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
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#061D22]/30 p-5 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          {/* Pure Frosted Translucent Glass Card — NO beach image, NO top logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative w-full max-w-[366px] overflow-hidden rounded-[30px] border border-white/40 bg-[#0B343C]/46 text-white shadow-[0_24px_64px_rgba(6,29,34,0.34),inset_0_1px_1.5px_rgba(255,255,255,0.45)] backdrop-blur-2xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isEs ? "Cerrar ventana" : "Close"}
              className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 px-6 pb-6 pt-11 text-center">
              <TypedHeading
                as="h3"
                text={quote}
                speed={19}
                triggerOnView={false}
                start={open}
                onDone={() => setQuoteDone(true)}
                className="text-[22px] font-extrabold leading-[1.3] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
              />

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={quoteDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.3 }}
                className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#A9E8F0]"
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
                  <div className="rounded-2xl border border-[#74C7D2]/50 bg-white/14 p-4 text-center backdrop-blur-md">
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
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#A9E8F0] underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {isEs ? "Hablar ahora por WhatsApp →" : "Chat now on WhatsApp →"}
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
                    <p className="text-center text-[12.5px] text-white/90 mb-2">
                      {isEs
                        ? "Déjanos tu teléfono y correo para recibir fechas y experiencias exclusivas:"
                        : "Leave your phone and email for upcoming dates & private departures:"}
                    </p>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9E8F0]" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={isEs ? "Tu WhatsApp / Teléfono" : "Your WhatsApp / Phone"}
                        className="w-full rounded-full border border-white/32 bg-white/16 py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-white/70 outline-none backdrop-blur-md focus:border-[#74C7D2]"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9E8F0]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isEs ? "Tu correo electrónico" : "Your email address"}
                        className="w-full rounded-full border border-white/32 bg-white/16 py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-white/70 outline-none backdrop-blur-md focus:border-[#74C7D2]"
                      />
                    </div>
                    <ShinyButton type="submit" variant="aqua" size="md" fullWidth>
                      {isEs ? "Recibir fechas y promociones" : "Get dates & offers"}
                    </ShinyButton>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="block w-full pt-1 text-center text-[11.5px] font-medium text-white/75 hover:text-white cursor-pointer"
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
