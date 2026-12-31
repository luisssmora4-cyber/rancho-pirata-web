import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface PirataGlassAssistantProps {
  lang: SiteLang;
}

interface ChatMessage {
  from: "pirata" | "user";
  text: string;
  waText?: string;
}

/**
 * Pirata IA — 100% FIEL AL PDF ORIGINAL (p1_pirata.png):
 * - Cuerpo squircle coral-rojo con halo luminoso suave airbrush en los bordes (#FF9F86 -> #FF3D20)
 *   y cola inferior derecha en ángulo recto exacto al PDF.
 * - Dos ojos blancos cápsula altos y gruesos centrados que siguen el cursor (PC) o toque (móvil)
 *   y pestañean al presionar cualquier parte de la página.
 * - Etiqueta blanca "Hi, Pirata." superpuesta exactamente en el borde superior izquierdo del personaje.
 * - Aparece a los 4 segundos en todas las secciones y abre una ventana de conversación estilo Apple con cristal y blur.
 */
export function PirataGlassAssistant({ lang }: PirataGlassAssistantProps) {
  const isEs = lang === "es";
  const [appeared, setAppeared] = useState(false);
  const [open, setOpen] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      from: "pirata",
      text:
        lang === "es"
          ? "¡Hola! Soy Pirata, tu anfitrión en Los Roques. Pregúntame por lanchas privadas, posadas, vuelos, kite, pesca o tu viaje a medida."
          : "Hi! I'm Pirata, your Los Roques host. Ask me about private boats, boutique stays, flights, kiteboarding, fishing, or a custom trip.",
    },
  ]);

  const orbRef = useRef<HTMLButtonElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const blinkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length !== 1 || prev[0].from !== "pirata") return prev;
      return [
        {
          from: "pirata",
          text: isEs
            ? "¡Hola! Soy Pirata, tu anfitrión en Los Roques. Pregúntame por lanchas privadas, posadas, vuelos, kite, pesca o tu viaje a medida."
            : "Hi! I'm Pirata, your Los Roques host. Ask me about private boats, boutique stays, flights, kiteboarding, fishing, or a custom trip.",
        },
      ];
    });
  }, [isEs]);

  // Appears smoothly 4 seconds after opening the page
  useEffect(() => {
    const t = window.setTimeout(() => setAppeared(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  // Eyes track cursor/touch + blink on ANY press on the page
  useEffect(() => {
    const updateEyes = (clientX: number, clientY: number) => {
      const el = orbRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(clientY - cy, clientX - cx);
      const dist = Math.min(Math.hypot(clientX - cx, clientY - cy) / 145, 1);
      setEyeOffset({
        x: Math.cos(angle) * 4.2 * dist,
        y: Math.sin(angle) * 3.2 * dist,
      });
    };

    const triggerBlink = () => {
      setBlinking(true);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
      blinkTimerRef.current = window.setTimeout(() => setBlinking(false), 185);
    };

    const onMove = (e: PointerEvent) => updateEyes(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => {
      updateEyes(e.clientX, e.clientY);
      triggerBlink();
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) updateEyes(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    const idleBlink = window.setInterval(triggerBlink, 4700);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("touchmove", onTouch);
      window.clearInterval(idleBlink);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const buildReply = (raw: string): ChatMessage => {
    const q = raw.toLowerCase();

    if (q.includes("vuelo") || q.includes("llegar") || q.includes("flight") || q.includes("maiquetia")) {
      return {
        from: "pirata",
        text: isEs
          ? "Coordinamos tus vuelos desde Maiquetía (CCS) a Gran Roque en 35–40 min (aerolíneas diarias u opción privada). Te asistimos en cada paso."
          : "We coordinate flights from Maiquetía (CCS) to Gran Roque in 35–40 min (daily airlines or private charter), assisting every detail.",
        waText: isEs
          ? "✈️ *Hola Rancho Pirata*\nEstuve conversando con Pirata IA y quiero información sobre vuelos y cómo llegar a Los Roques."
          : "✈️ *Hello Rancho Pirata*\nI chatted with Pirata AI and would like details on flights & getting to Los Roques.",
      };
    }

    if (q.includes("lancha") || q.includes("boat") || q.includes("full day") || q.includes("cayo")) {
      return {
        from: "pirata",
        text: isEs
          ? "Nuestro Full Day VIP incluye lancha privada con capitán roqueño, toldo estrella en playa virgen, cava y recorrido a tu ritmo hasta el atardecer."
          : "Our Full Day VIP includes a private boat with a local captain, star-canopy beach camp, cooler service, and sunset cruising at your own pace.",
        waText: isEs
          ? "⛵ *Hola Rancho Pirata*\nHablé con Pirata IA y quiero cotizar el alquiler de lancha privada / Full Day VIP."
          : "⛵ *Hello Rancho Pirata*\nI chatted with Pirata AI and want to quote a private boat charter / Full Day VIP.",
      };
    }

    if (q.includes("posada") || q.includes("hospedaje") || q.includes("stay") || q.includes("all included")) {
      return {
        from: "pirata",
        text: isEs
          ? "Trabajamos con posadas seleccionadas en Gran Roque (desde cómodas hasta exclusivas boutique con pensión completa), adaptadas a tus fechas y estilo."
          : "We partner with curated inns in Gran Roque (from cozy stays to exclusive full-board boutique inns), tailored to your dates and style.",
        waText: isEs
          ? "🏝️ *Hola Rancho Pirata*\nHablé con Pirata IA y me gustaría cotizar posada y estadía todo incluido en Los Roques."
          : "🏝️ *Hello Rancho Pirata*\nI chatted with Pirata AI and would like a quote for boutique accommodation in Los Roques.",
      };
    }

    if (q.includes("kite") || q.includes("viento") || q.includes("snorkel")) {
      return {
        from: "pirata",
        text: isEs
          ? "Organizamos Kite Safaris, Kite Weeks con lancha de apoyo toda la semana y rutas de snorkeling en las barreras de coral más cristalinas del parque."
          : "We run Kite Safaris, full-week Kite Weeks with support boat, and guided snorkeling across the clearest coral reefs in the archipelago.",
        waText: isEs
          ? "🪁 *Hola Rancho Pirata*\nHablé con Pirata IA y quiero cotizar Kite Surfing / Snorkeling en Los Roques."
          : "🪁 *Hello Rancho Pirata*\nI chatted with Pirata AI and want to quote Kite Surfing / Snorkeling in Los Roques.",
      };
    }

    if (q.includes("pesca") || q.includes("fish") || q.includes("barracuda")) {
      return {
        from: "pirata",
        text: isEs
          ? "Ofrecemos jornadas de pesca guiada (Spinning, Trolling, Fly Fishing y Pesca Deportiva) para principiantes o expertos bajo práctica Catch & Release."
          : "We offer guided fishing trips (Spinning, Trolling, Fly Fishing & Sport Fishing) for beginners or pros with responsible Catch & Release.",
        waText: isEs
          ? "🎣 *Hola Rancho Pirata*\nHablé con Pirata IA y quiero reservar una experiencia de pesca en Los Roques."
          : "🎣 *Hello Rancho Pirata*\nI chatted with Pirata AI and want to book a Los Roques fishing trip.",
      };
    }

    return {
      from: "pirata",
      text: isEs
        ? "Con gusto diseñamos tu experiencia completa en Los Roques (vuelos, posada, lanchas, kite o pesca). ¿Te conecto directo por WhatsApp con nuestro equipo en Gran Roque?"
        : "We'd love to tailor your entire Los Roques trip (flights, stay, boats, kite, or fishing). Shall I connect you directly with our team in Gran Roque on WhatsApp?",
      waText: isEs
        ? `🌊 *Hola Rancho Pirata*\nVengo desde la web (Pirata IA) con esta consulta:\n“${raw}”`
        : `🌊 *Hello Rancho Pirata*\nComing from your website (Pirata AI) with this inquiry:\n“${raw}”`,
    };
  };

  const handleSend = (preset?: string) => {
    const clean = (preset ?? input).trim();
    if (!clean) return;
    setMessages((prev) => [...prev, { from: "user", text: clean }]);
    setInput("");
    window.setTimeout(() => {
      setMessages((prev) => [...prev, buildReply(clean)]);
    }, 260);
  };

  const quickChips = isEs
    ? ["Alquilar lancha", "Posadas & vuelos", "Kite & Snorkel", "Pesca"]
    : ["Private boat", "Stays & flights", "Kite & Snorkel", "Fishing"];

  return (
    <>
      {/* EXACT PDF Pirata Mascot (soft glowing coral squircle + sharp right tail + overlapping "Hi, Pirata." pill) */}
      <AnimatePresence>
        {appeared && (
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: 24 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[75] pointer-events-none flex flex-col items-end"
          >
            <div className="relative pointer-events-auto">
              {/* Crisp white "Hi, Pirata." pill overlapping top-left corner EXACTLY as in p1_pirata.png */}
              <AnimatePresence>
                {!open && (
                  <motion.div
                    initial={{ opacity: 0, y: 5, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.92 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="pointer-events-none absolute -top-2.5 -left-10 sm:-left-11 z-20 rounded-full bg-white px-3 py-1 text-[11px] sm:text-[12px] font-bold tracking-[-0.02em] text-[#282120] shadow-[0_6px_18px_rgba(12,23,40,0.22)] whitespace-nowrap"
                  >
                    Hi, Pirata.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Exact Plump Soft-Glowing Coral Squircle Speech Bubble from PDF */}
              <motion.button
                ref={orbRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={isEs ? "Abrir asistente Pirata IA" : "Open Pirata AI assistant"}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                animate={{ y: [0, -3, 0] }}
                transition={{ y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } }}
                className="relative flex h-[66px] w-[66px] sm:h-[76px] sm:w-[76px] items-center justify-center cursor-pointer select-none focus:outline-none drop-shadow-[0_14px_26px_rgba(246,50,24,0.34)]"
              >
                <svg
                  viewBox="0 0 124 124"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    {/* Exact PDF airbrushed coral rim glow (soft peach outer edge -> vivid #FF3B1D core!) */}
                    <radialGradient id="pirataExactBody" cx="50%" cy="46%" r="58%">
                      <stop offset="0%" stopColor="#FF3B1D" />
                      <stop offset="68%" stopColor="#FF4323" />
                      <stop offset="86%" stopColor="#FF6B4D" />
                      <stop offset="100%" stopColor="#FFA58C" />
                    </radialGradient>
                    <filter id="pirataInnerSoft" x="-10%" y="-10%" width="120%" height="120%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="4.5" result="blur" />
                      <feOffset dx="0" dy="0" />
                      <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="inner" />
                      <feFlood floodColor="#FFC6B4" floodOpacity="0.88" />
                      <feComposite in2="inner" operator="in" result="glow" />
                      <feMerge>
                        <feMergeNode in="SourceGraphic" />
                        <feMergeNode in="glow" />
                      </feMerge>
                    </filter>
                  </defs>
                  {/* Exact plump squircle silhouette with vertical-right bottom-right tail from p1_pirata.png */}
                  <path
                    d="M62 6C22 6 8 20 8 54C8 88 22 103 60 103C66 103 71 102.5 76 101.8L102.5 116.5C103.8 117.2 105.2 116.3 105.2 114.8V94.5C113.5 85.5 117 72 117 54C117 20 102 6 62 6Z"
                    fill="url(#pirataExactBody)"
                    filter="url(#pirataInnerSoft)"
                  />
                </svg>

                {/* Two Tall Thick Pure White Rounded Pill Eyes — exact proportions of p1_pirata.png */}
                <div
                  className="relative z-10 flex items-center gap-[12px] sm:gap-[14px] -mt-2 transition-transform duration-75"
                  style={{
                    transform: `translate3d(${eyeOffset.x}px, ${eyeOffset.y}px, 0)`,
                  }}
                >
                  <motion.span
                    animate={{ scaleY: blinking ? 0.14 : 1 }}
                    transition={{ duration: 0.11 }}
                    className="block h-[23px] w-[10px] sm:h-[27px] sm:w-[11.5px] rounded-full bg-white shadow-[0_2px_6px_rgba(246,50,24,0.22)]"
                  />
                  <motion.span
                    animate={{ scaleY: blinking ? 0.14 : 1 }}
                    transition={{ duration: 0.11 }}
                    className="block h-[23px] w-[10px] sm:h-[27px] sm:w-[11.5px] rounded-full bg-white shadow-[0_2px_6px_rgba(246,50,24,0.22)]"
                  />
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple iMessage / visionOS Liquid-Glass Conversation Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Pirata IA"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed bottom-[102px] sm:bottom-[118px] right-3 left-3 sm:left-auto sm:right-8 sm:w-[376px] z-[85] overflow-hidden rounded-[30px] border border-white/55 bg-white/62 shadow-[0_28px_72px_rgba(12,23,40,0.34),inset_0_1px_1.5px_rgba(255,255,255,0.85)] backdrop-blur-3xl"
            style={{ WebkitBackdropFilter: "blur(36px) saturate(180%)" }}
          >
            {/* Apple Frosted Glass Top Bar */}
            <div className="flex items-center justify-between border-b border-[#0C1728]/10 bg-white/45 px-4 py-3 backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B4D] via-[#F63218] to-[#FF3B1D] shadow-[0_4px_12px_rgba(246,50,24,0.36)]">
                  <span className="flex items-center gap-[4px]">
                    <span className="h-[10px] w-[4px] rounded-full bg-white" />
                    <span className="h-[10px] w-[4px] rounded-full bg-white" />
                  </span>
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold leading-tight text-[#0C1728]">
                    Pirata
                  </div>
                  <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#0C1728]/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>Concierge · Los Roques</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isEs ? "Cerrar chat" : "Close chat"}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0C1728]/8 text-[#0C1728]/75 hover:bg-[#0C1728]/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Apple Messages Translucent Thread */}
            <div className="max-h-[260px] overflow-y-auto px-3.5 py-3.5 space-y-2.5">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex flex-col",
                    m.from === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-[20px] px-3.5 py-2.5 text-[13px] leading-[1.48] shadow-sm",
                      m.from === "user"
                        ? "rounded-br-[6px] bg-[#0A32A0] text-white"
                        : "rounded-bl-[6px] border border-white/65 bg-white/76 text-[#0C1728] backdrop-blur-md"
                    )}
                  >
                    {m.text}
                  </div>
                  {m.waText && (
                    <a
                      href={buildWhatsAppUrl(m.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#0C1728] px-3 py-1 text-[11px] font-semibold text-white shadow hover:bg-[#1a2b46]"
                    >
                      <MessageCircle className="h-3 w-3" />
                      <span>{isEs ? "Continuar por WhatsApp" : "Continue on WhatsApp"}</span>
                    </a>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Suggestion Glass Pills */}
            <div className="flex flex-wrap gap-1.5 px-3.5 pb-2.5">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="rounded-full border border-white/70 bg-white/62 px-2.5 py-1 text-[11px] font-medium text-[#0C1728] shadow-xs hover:bg-white/90 cursor-pointer transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Apple Liquid-Glass Message Composer Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="border-t border-[#0C1728]/8 bg-white/40 px-3 py-2.5 backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/75 bg-white/78 pl-3.5 pr-1.5 py-1 shadow-[inset_0_1px_2px_rgba(12,23,40,0.06)]">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isEs ? "Mensaje para Pirata..." : "Message Pirata..."}
                  className="flex-1 bg-transparent text-[13px] text-[#0C1728] placeholder:text-[#0C1728]/45 outline-none"
                />
                <button
                  type="submit"
                  aria-label={isEs ? "Enviar mensaje" : "Send message"}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A32A0] text-white shadow cursor-pointer active:scale-92 transition-transform"
                >
                  <ArrowUp className="h-3.5 w-3.5 stroke-[2.6]" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
