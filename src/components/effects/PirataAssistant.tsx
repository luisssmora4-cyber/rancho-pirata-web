import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import type { Lang, PageId } from "./LiquidDockNavbar";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

type AgentMood = "calm" | "curious" | "excited" | "listening" | "happy";

interface ChatMsg {
  from: "pirata" | "user";
  text: string;
  actionPage?: PageId;
  actionLabel?: string;
  waText?: string;
}

interface PirataAssistantProps {
  page: PageId;
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

/**
 * Asistente de IA — Pirata (luv-jeri_c92deb60/agent-state):
 * - Colores azules y marinos con apariencia de gota de mar viva
 * - Ojos que siguen el toque y el puntero en tiempo real
 * - Interacciones y estado acordes a lo que ocurre en la página
 * - Al tocarlo abre el chat y NUNCA se pone triste al tocarlo
 */
export function PirataAssistant({ page, lang, onNavigate }: PirataAssistantProps) {
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState<AgentMood>("calm");
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    {
      from: "pirata",
      text:
        lang === "es"
          ? "¡Hola! Soy Pirata, tu anfitrión local en Los Roques. Pregúntame por vuelos, posadas, lanchas VIP, Kite Weeks 2027 o pesca."
          : "Hi! I'm Pirata, your local Los Roques host. Ask me about flights, boutique inns, private boats, Kite Weeks 2027, or fishing.",
    },
  ]);

  const orbRef = useRef<HTMLButtonElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // Sync agent state organically with what happens on the page (never sad!)
  useEffect(() => {
    if (open) {
      setMood("listening");
      return;
    }
    if (page === "kite-weeks" || page === "pesca") setMood("excited");
    else if (page === "alojamiento" || page === "lanchas") setMood("curious");
    else setMood("calm");
  }, [page, open]);

  // Eyes smoothly follow touch / pointer across the screen
  useEffect(() => {
    const updateEyes = (clientX: number, clientY: number) => {
      const el = orbRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(clientY - cy, clientX - cx);
      const dist = Math.min(Math.hypot(clientX - cx, clientY - cy) / 90, 1);
      setEyeOffset({
        x: Math.cos(angle) * 4.2 * dist,
        y: Math.sin(angle) * 3.4 * dist,
      });
    };

    const onPointer = (e: PointerEvent) => updateEyes(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) updateEyes(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const replyFor = (raw: string): ChatMsg => {
    const q = raw.toLowerCase();
    const isEs = lang === "es";

    if (q.includes("vuelo") || q.includes("llegar") || q.includes("flight") || q.includes("equipaje") || q.includes("maleta")) {
      return {
        from: "pirata",
        text: isEs
          ? "Volamos desde la Terminal Nacional de Maiquetía (CCS) a Gran Roque en 35–40 min (solo horario diurno, 4 aerolíneas diarias u opción vuelo privado). El equipaje suele ser 10 kg facturado + 3 kg de mano en bolso blando."
          : "Flights depart Maiquetía National Terminal (CCS) to Gran Roque in 35–40 min (daylight only, 4 daily local airlines or private charter). Baggage is usually 10 kg checked + 3 kg carry-on in a soft bag.",
        actionPage: "como-llegar",
        actionLabel: isEs ? "Ver guía de vuelos" : "Open flight guide",
      };
    }

    if (q.includes("posada") || q.includes("stay") || q.includes("hotel") || q.includes("caracol") || q.includes("mani") || q.includes("terraza") || q.includes("dormir")) {
      return {
        from: "pirata",
        text: isEs
          ? "Trabajamos con 4 posadas boutique con pensión completa en Gran Roque: Posada Caracol (desde $310), Villa Caracol (desde $260), Casa Mani (desde $310, hasta 13 pers.) y Posada La Terraza (desde $190)."
          : "We partner with 4 curated full-board inns in Gran Roque: Posada Caracol (from $310), Villa Caracol (from $260), Casa Mani (from $310, up to 13 guests) and Posada La Terraza (from $190).",
        actionPage: "alojamiento",
        actionLabel: isEs ? "Explorar las 4 posadas" : "Explore the 4 inns",
      };
    }

    if (q.includes("kite") || q.includes("viento") || q.includes("wind") || q.includes("2027")) {
      return {
        from: "pirata",
        text: isEs
          ? "Las Kite Weeks 2027 son 6 días / 5 noches todo incluido desde $2.700 USD (vuelos CCS–LRQ, Casa Mani, lancha de apoyo toda la semana y fotografía). Fechas: 11–16 Feb, 4–9 Mar y 1–6 Abr."
          : "Kite Weeks 2027 are 6 days / 5 nights all-inclusive from $2,700 USD (CCS–LRQ flights, Casa Mani, full-week support boat & photography). Dates: Feb 11–16, Mar 4–9 & Apr 1–6.",
        actionPage: "kite-weeks",
        actionLabel: isEs ? "Ver Kite Weeks 2027" : "Open Kite Weeks 2027",
      };
    }

    if (q.includes("lancha") || q.includes("boat") || q.includes("full day") || q.includes("cayo") || q.includes("toldo")) {
      return {
        from: "pirata",
        text: isEs
          ? "Nuestro Full Day VIP incluye embarcación privada, capitán local, campamento de playa con toldo estrella, mini tours a cayos vírgenes, kite safaris y navegación hasta el atardecer."
          : "Our Full Day VIP includes private boat, local captain, star-canopy beach camp, mini tours to pristine cays, kite safaris and sunset cruising.",
        actionPage: "lanchas",
        actionLabel: isEs ? "Ver Alquiler de Lancha" : "See Boat Charter",
      };
    }

    if (q.includes("pesca") || q.includes("fish") || q.includes("fly") || q.includes("spinning") || q.includes("trolling")) {
      return {
        from: "pirata",
        text: isEs
          ? "Ofrecemos 4 modalidades guiadas (Spinning, Trolling, Fly Fishing y Pesca Deportiva) bajo práctica responsable Catch & Release, tanto para principiantes como expertos."
          : "We guide 4 modalities (Spinning, Trolling, Fly Fishing & Sport Fishing) with responsible Catch & Release, tailored for beginners and experienced anglers.",
        actionPage: "pesca",
        actionLabel: isEs ? "Ver modalidades de pesca" : "See fishing modes",
      };
    }

    return {
      from: "pirata",
      text: isEs
        ? "Con gusto armamos tu viaje a medida en Los Roques (vuelos, posada y lanchas). Atendemos Lun–Vie 9:00–18:00 y Sáb 9:00–15:00 (GMT -4:00)."
        : "We'd love to craft your custom Los Roques trip (flights, boutique stay & boats). Available Mon–Fri 9:00–18:00 & Sat 9:00–15:00 (GMT -4:00).",
      actionPage: "contacto",
      actionLabel: isEs ? "Diseñar mi viaje" : "Plan my trip",
      waText: isEs
        ? `Hola Rancho Pirata, hablé con Pirata IA y quiero cotizar: ${raw}`
        : `Hello Rancho Pirata, I chatted with Pirata AI and want a quote for: ${raw}`,
    };
  };

  const handleSend = (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    setMood("happy");
    setMessages((prev) => [...prev, { from: "user", text: clean }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, replyFor(clean)]);
      setMood("listening");
    }, 320);
  };

  const quickPrompts =
    lang === "es"
      ? ["Posadas y precios", "Kite Weeks 2027", "Cómo llegar", "Alquiler de lancha"]
      : ["Inns & rates", "Kite Weeks 2027", "How to get there", "Boat charter"];

  return (
    <>
      {/* Floating Right Stack: Cotizar (icon + label) directly ABOVE Pirata AI orb */}
      <div className="fixed bottom-[86px] lg:bottom-7 right-2.5 lg:right-7 z-[70] pointer-events-none flex flex-col items-center gap-2 lg:gap-2.5">
        <motion.button
          type="button"
          onClick={() => {
            setOpen(false);
            onNavigate("contacto");
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={lang === "es" ? "Cotizar viaje" : "Get a quote"}
          className={cn(
            "pointer-events-auto flex flex-col items-center justify-center gap-[3px] rounded-2xl border px-2.5 py-1.5 lg:px-3 lg:py-2 min-w-[48px] lg:min-w-[60px] backdrop-blur-2xl cursor-pointer select-none transition-all",
            page === "contacto"
              ? "border-[#74C7D2]/80 text-white shadow-[0_8px_22px_rgba(15,125,139,0.36),inset_0_1px_1.5px_rgba(255,255,255,0.6)]"
              : "border-white/85 bg-white/82 text-[#0B343C] shadow-[0_8px_22px_rgba(11,52,60,0.18),inset_0_1px_1px_rgba(255,255,255,0.92)] hover:bg-white/95"
          )}
          style={
            page === "contacto"
              ? {
                  background:
                    "linear-gradient(155deg, rgba(20,150,166,0.96) 0%, rgba(15,125,139,0.96) 55%, rgba(11,52,60,0.98) 100%)",
                }
              : undefined
          }
        >
          <MessageCircle
            className={cn(
              "h-[15px] w-[15px] lg:h-[17px] lg:w-[17px] stroke-[2.2]",
              page === "contacto" ? "text-white" : "text-[#0B343C]"
            )}
          />
          <span
            className={cn(
              "text-[8.5px] lg:text-[10.5px] leading-none font-extrabold tracking-tight whitespace-nowrap",
              page === "contacto" ? "text-white" : "text-[#0B343C]"
            )}
          >
            {lang === "es" ? "Cotizar" : "Quote"}
          </span>
        </motion.button>

        <motion.button
          ref={orbRef}
          type="button"
          onClick={() => {
            setMood("happy");
            setOpen((v) => !v);
          }}
          aria-label="Asistente IA Pirata"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          animate={{
            borderRadius:
              mood === "excited"
                ? ["48% 52% 52% 48% / 58% 58% 42% 42%", "52% 48% 46% 54% / 54% 60% 40% 46%"]
                : ["50% 50% 48% 52% / 60% 60% 40% 40%", "48% 52% 50% 50% / 56% 58% 42% 44%"],
            y: [0, -3, 0],
          }}
          transition={{
            y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            borderRadius: { duration: 3.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
          }}
          className="pointer-events-auto relative flex h-[48px] w-[44px] lg:h-[58px] lg:w-[54px] items-center justify-center cursor-pointer shadow-[0_10px_24px_rgba(15,125,139,0.38),inset_0_2px_6px_rgba(255,255,255,0.65)] border border-[#74C7D2]/80 opacity-95 hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 32% 24%, #C8F4F9 0%, #52C4D4 30%, #0F7D8B 68%, #093038 100%)",
          }}
        >
          {/* Specular liquid highlight */}
          <span className="pointer-events-none absolute top-1.5 left-2.5 h-2.5 w-3.5 rounded-full bg-white/55 blur-[1px] -rotate-18" />

          {/* Expressive Eyes tracking pointer/touch — NEVER sad */}
          <div
            className="relative z-10 flex items-center gap-[8px] pt-1.5 transition-transform duration-75"
            style={{
              transform: `translate3d(${eyeOffset.x}px, ${eyeOffset.y}px, 0)`,
            }}
          >
            <motion.span
              animate={{
                scaleY: mood === "happy" ? [1, 0.35, 1] : [1, 1, 0.14, 1],
              }}
              transition={{
                duration: mood === "happy" ? 0.35 : 4.2,
                repeat: mood === "happy" ? 0 : Infinity,
                times: mood === "happy" ? undefined : [0, 0.92, 0.96, 1],
              }}
              className="block h-[12px] w-[5px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            />
            <motion.span
              animate={{
                scaleY: mood === "happy" ? [1, 0.35, 1] : [1, 1, 0.14, 1],
              }}
              transition={{
                duration: mood === "happy" ? 0.35 : 4.2,
                repeat: mood === "happy" ? 0 : Infinity,
                times: mood === "happy" ? undefined : [0, 0.92, 0.96, 1],
              }}
              className="block h-[12px] w-[5px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            />
          </div>

          {/* Subtle happy smile arc when listening/happy/excited */}
          {(mood === "happy" || mood === "excited" || mood === "listening") && (
            <span
              className="pointer-events-none absolute bottom-2.5 h-[4.5px] w-[10px] rounded-b-full border-b-[2px] border-white/85"
              style={{
                transform: `translate3d(${eyeOffset.x * 0.6}px, ${eyeOffset.y * 0.5}px, 0)`,
              }}
            />
          )}
        </motion.button>
      </div>

      {/* Interactive Concierge Chat Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed bottom-[196px] lg:bottom-[152px] right-3 left-3 lg:left-auto lg:right-7 mx-auto lg:mx-0 max-w-[412px] lg:w-[380px] z-[80] overflow-hidden rounded-[26px] border border-[#0F7D8B]/24 bg-white/95 shadow-[0_24px_60px_rgba(11,52,60,0.28)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0B343C] via-[#114B54] to-[#0F7D8B] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#74C7D2]/25 border border-[#74C7D2]/50">
                  <Sparkles className="h-4 w-4 text-[#74C7D2]" />
                </span>
                <div>
                  <div className="text-[13.5px] font-extrabold leading-tight">
                    Pirata · Concierge IA
                  </div>
                  <div className="text-[10.5px] text-[#74C7D2]">
                    {lang === "es" ? "En línea · Gran Roque" : "Online · Gran Roque"}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white cursor-pointer"
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-[230px] overflow-y-auto px-3.5 py-3 space-y-2.5">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col",
                    m.from === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[12.8px] leading-relaxed",
                      m.from === "user"
                        ? "bg-[#114B54] text-white rounded-br-sm"
                        : "bg-[#E6F6F8] text-[#172E35] rounded-bl-sm"
                    )}
                  >
                    {m.text}
                  </div>
                  {(m.actionPage || m.waText) && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.actionPage && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate(m.actionPage!);
                            setOpen(false);
                          }}
                          className="rounded-full bg-[#0F7D8B] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
                        >
                          {m.actionLabel} →
                        </button>
                      )}
                      {m.waText && (
                        <a
                          href={buildWhatsAppUrl(m.waText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-[#74C7D2] px-3 py-1 text-[11px] font-bold text-[#0B343C]"
                        >
                          WhatsApp ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {/* Quick Suggestion Chips (clean wrap, zero clipping!) */}
            <div className="flex flex-wrap gap-1.5 px-3.5 pb-2.5">
              {quickPrompts.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => handleSend(qp)}
                  className="rounded-full border border-[#0F7D8B]/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#114B54] hover:bg-[#E6F6F8] cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-[#114B54]/10 bg-white px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "es" ? "Pregúntale a Pirata..." : "Ask Pirata anything..."
                }
                className="flex-1 rounded-full border border-[#114B54]/16 bg-[#FAFBFB] px-3.5 py-2 text-[13px] text-[#172E35] outline-none focus:border-[#0F7D8B]"
              />
              <button
                type="submit"
                aria-label="Enviar"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F7D8B] text-white shadow cursor-pointer active:scale-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
