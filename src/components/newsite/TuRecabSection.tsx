import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Download, KeyRound, RefreshCw, Share2, X } from "lucide-react";
import { TypewriterText } from "./TypewriterText";
import { SwipeActionPill } from "./SwipeActionPill";
import { HyperShinyButton } from "./HyperShinyButton";
import { cn } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface TuRecabSectionProps {
  lang: SiteLang;
  onOpenLightbox: (images: string[], index: number) => void;
}

interface RecapPhrase {
  es: { before: string; script: string; after: string };
  en: { before: string; script: string; after: string };
}

// Poetic phrases with signature Rancho Pirata mixed typography (SF Pro + P22 Da Vinci highlight word!)
const RECAP_PHRASES: RecapPhrase[] = [
  {
    es: { before: "Quien escucha el", script: "viento", after: "aprende a fluir con cualquier marea." },
    en: { before: "Those who hear the", script: "wind", after: "learn to flow with every tide." },
  },
  {
    es: { before: "Siempre nos encontramos a nosotros mismos en el", script: "mar.", after: "" },
    en: { before: "We always find ourselves in the", script: "sea.", after: "" },
  },
  {
    es: { before: "Cuando el horizonte es", script: "turquesa,", after: "el ruido del mundo desaparece." },
    en: { before: "When the horizon turns", script: "turquoise,", after: "the noise of the world fades." },
  },
  {
    es: { before: "Suelta el reloj en tierra y deja que la", script: "marea", after: "marque tu rumbo." },
    en: { before: "Leave your watch ashore and let the", script: "tide", after: "guide your way." },
  },
  {
    es: { before: "Navegar sin prisa es la forma más", script: "pura", after: "de volver a ti." },
    en: { before: "Sailing unhurried is the", script: "purest", after: "way back to yourself." },
  },
  {
    es: { before: "Donde el agua toca la arena blanca, el", script: "silencio", after: "también habla." },
    en: { before: "Where crystal water meets white sand,", script: "stillness", after: "speaks clearly." },
  },
  {
    es: { before: "Hay lugares que no solo se recorren: se llevan", script: "siempre", after: "en el alma." },
    en: { before: "Some islands aren't just visited—they stay", script: "forever", after: "in your soul." },
  },
  {
    es: { before: "El mar devuelve en", script: "calma", after: "todo lo que la prisa intenta quitarte." },
    en: { before: "The sea returns in", script: "stillness", after: "everything hurry tries to take." },
  },
];

// 5 artistic backgrounds straight from Luis's NUEVA PAGINA WEB Drive folder!
const RECAP_BACKGROUNDS = [
  { id: "bg1", src: "./assets/new/recap-bg-1.jpg", darkText: true, labelEs: "Arena", labelEn: "Sand" },
  { id: "bg2", src: "./assets/new/recap-bg-2.jpg", darkText: true, labelEs: "Brisa", labelEn: "Breeze" },
  { id: "bg3", src: "./assets/new/recap-bg-3.jpg", darkText: false, labelEs: "Profundo", labelEn: "Deep" },
  { id: "bg4", src: "./assets/new/recap-bg-4.jpg", darkText: false, labelEs: "Espuma", labelEn: "Foam" },
  { id: "bg5", src: "./assets/new/recap-bg-5.jpg", darkText: true, labelEs: "Horizonte", labelEn: "Horizon" },
];

// 14 COMPLETELY UNIQUE real Los Roques photos — ZERO overlap with Servicios, Pesca, or Recap BGs (Rule 9)
const GALLERY_PHOTOS: string[] = [
  "./assets/images/gallery-1.jpg",
  "./assets/images/gallery-2.jpg",
  "./assets/images/boat-contact.jpg",
  "./assets/images/gallery-4.jpg",
  "./assets/images/gallery-5.jpg",
  "./assets/images/how-cays.jpg",
  "./assets/images/kite-action-1.jpg",
  "./assets/images/pesca-reef-banner.jpg",
  "./assets/images/stay-hero.jpg",
  "./assets/images/how-plane.jpg",
  "./assets/images/kite-action-2.jpg",
  "./assets/images/vrinda-wave.jpg",
  "./assets/images/gallery-3.jpg",
  "./assets/images/story-thumb.jpg",
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapWords(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  if (!text.trim()) return [];
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Renders the 1080x1920 Recap story card with the chosen Drive artistic background and
 * Luis's signature mixed typography (SF Pro + P22 Da Vinci calligraphic centerpiece!).
 */
async function generateMixedTypeRecapPng(
  phrase: RecapPhrase,
  bgItem: (typeof RECAP_BACKGROUNDS)[number],
  isEs: boolean
): Promise<{ url: string; blob: Blob }> {
  if (typeof document !== "undefined" && document.fonts) {
    await document.fonts.ready;
  }

  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // 1. Cover-crop selected artistic background (with soft marine gradient fallback if offline/slow)
  try {
    const bg = await loadImage(bgItem.src);
    const scale = Math.max(W / bg.width, H / bg.height);
    const dw = bg.width * scale;
    const dh = bg.height * scale;
    ctx.drawImage(bg, (W - dw) / 2, (H - dh) / 2, dw, dh);
  } catch {
    const fb = ctx.createLinearGradient(0, 0, W, H);
    fb.addColorStop(0, bgItem.darkText ? "#E9F4F6" : "#0C1728");
    fb.addColorStop(1, bgItem.darkText ? "#F9EFDE" : "#0A32A0");
    ctx.fillStyle = fb;
    ctx.fillRect(0, 0, W, H);
  }

  // 2. Subtle atmospheric scrim tuned to light vs dark artwork
  const scrim = ctx.createLinearGradient(0, 0, 0, H);
  if (bgItem.darkText) {
    scrim.addColorStop(0, "rgba(255, 255, 255, 0.24)");
    scrim.addColorStop(0.5, "rgba(255, 255, 255, 0.34)");
    scrim.addColorStop(1, "rgba(255, 255, 255, 0.26)");
  } else {
    scrim.addColorStop(0, "rgba(12, 23, 40, 0.42)");
    scrim.addColorStop(0.5, "rgba(12, 23, 40, 0.34)");
    scrim.addColorStop(1, "rgba(12, 23, 40, 0.56)");
  }
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, H);

  const ink = bgItem.darkText ? "#0C1728" : "#F9EFDE";
  const inkSoft = bgItem.darkText ? "rgba(12, 23, 40, 0.65)" : "rgba(249, 239, 222, 0.78)";

  // 3. Circular Rancho Pirata emblem top center
  try {
    const crest = await loadImage(
      bgItem.darkText
        ? "./assets/new/logo-circular-dark.png"
        : "./assets/new/logo-circular-cream.png"
    );
    const sz = 162;
    ctx.drawImage(crest, (W - sz) / 2, 160, sz, sz);
  } catch {
    // skip if missing
  }

  // 4. Centered Mixed-Typography Phrase (SF Pro bold/light + P22 Da Vinci script centerpiece!)
  const part = isEs ? phrase.es : phrase.en;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = '700 66px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif';
  const beforeLines = wrapWords(ctx, part.before, 840);
  const afterLines = wrapWords(ctx, part.after, 840);

  const sfLineH = 82;
  const scriptBlockH = 158;
  const totalH =
    beforeLines.length * sfLineH +
    scriptBlockH +
    afterLines.length * sfLineH;

  let curY = (H - totalH) / 2 + 24;

  // Before lines in clean SF Pro
  ctx.fillStyle = ink;
  for (const line of beforeLines) {
    ctx.fillText(line, W / 2, curY);
    curY += sfLineH;
  }

  // Centerpiece poetic word in P22 Da Vinci calligraphic script
  curY += 26;
  ctx.font = '400 144px "P22 Da Vinci", Georgia, serif';
  ctx.fillStyle = ink;
  ctx.fillText(part.script, W / 2, curY);
  curY += scriptBlockH - 42;

  // After lines in clean SF Pro
  ctx.font = '700 66px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif';
  ctx.fillStyle = ink;
  for (const line of afterLines) {
    ctx.fillText(line, W / 2, curY);
    curY += sfLineH;
  }

  // 5. Bottom signature in P22 Da Vinci + Los Roques subtitle
  ctx.fillStyle = ink;
  ctx.font = '400 34px "P22 Da Vinci", Georgia, serif';
  ctx.fillText("RANCHO PIRATA SINCE 1997", W / 2, H - 188);

  ctx.fillStyle = inkSoft;
  ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif';
  ctx.fillText("Los Roques · Venezuela · @ranchopirata.losroques", W / 2, H - 126);

  const blob: Blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b!), "image/png", 0.94)
  );
  return { url: URL.createObjectURL(blob), blob };
}

/**
 * Sección 6 — Tu Recab + Galería 3D Curva Inclinada (fiel a PAGINA WEB LOS ROQUES NUEVO.pdf página 6):
 * - Título "Tu Recab" en P22 Da Vinci azul marino (#0C1728)
 * - Frase aleatoria distinta cada vez que entras escrita con TypewriterText
 * - Botón deslizable coral ("Desliza obtén tu recab") + solo el ícono de flechas (RefreshCw) al lado para cambiar frase
 * - Modal Recap con los 5 fondos de Drive elegibles y frase central con juego tipográfico SF Pro + P22 Da Vinci
 * - Galería curva 3D estilo ruixen.ui/tilted-grid-hero con 14 fotos únicas reales; al pasar cursor se agranda y al presionar se abre
 */
export function TuRecabSection({ lang, onOpenLightbox }: TuRecabSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.16 });

  const [phraseIdx, setPhraseIdx] = useState(() =>
    Math.floor(Math.random() * RECAP_PHRASES.length)
  );
  const [bgIdx, setBgIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recap, setRecap] = useState<{ url: string; blob: Blob } | null>(null);

  // Curved 3D perspective carousel state (14 unique real photos!)
  const carouselViewportRef = useRef<HTMLDivElement | null>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startPos: number; moved: boolean }>({
    active: false,
    startX: 0,
    startPos: 0,
    moved: false,
  });

  const activePhraseObj = RECAP_PHRASES[phraseIdx % RECAP_PHRASES.length];
  const activePart = isEs ? activePhraseObj.es : activePhraseObj.en;
  const fullPhraseText = `${activePart.before} ${activePart.script} ${activePart.after}`
    .replace(/\s+/g, " ")
    .trim();

  const cyclePhrase = () => {
    setPhraseIdx((prev) => {
      let next = Math.floor(Math.random() * RECAP_PHRASES.length);
      if (next === prev) next = (prev + 1) % RECAP_PHRASES.length;
      return next;
    });
  };

  const renderRecapCard = async (targetBgIdx = bgIdx) => {
    setBusy(true);
    setModalOpen(true);
    try {
      const generated = await generateMixedTypeRecapPng(
        activePhraseObj,
        RECAP_BACKGROUNDS[targetBgIdx],
        isEs
      );
      setRecap((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return generated;
      });
    } finally {
      setBusy(false);
    }
  };

  const downloadRecap = () => {
    if (!recap) return;
    const a = document.createElement("a");
    a.href = recap.url;
    a.download = "Rancho_Pirata_Tu_Recab.png";
    a.click();
  };

  const shareRecap = async () => {
    if (!recap) return;
    try {
      const file = new File([recap.blob], "Rancho_Pirata_Tu_Recab.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Rancho Pirata · Tu Recab",
          text: fullPhraseText,
        });
        return;
      }
    } catch {
      // Fallback to download
    }
    downloadRecap();
  };

  // Smooth continuous drift of the 3D concave tilted photo ribbon (pauses on hover/drag!)
  const CARD_STEP = 258; // card width + gap in px
  const LOOP_WIDTH = GALLERY_PHOTOS.length * CARD_STEP;

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      if (!paused && !dragRef.current.active) {
        setScrollPos((prev) => {
          const next = prev + dt * 0.042;
          return next >= LOOP_WIDTH ? next - LOOP_WIDTH : next;
        });
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, LOOP_WIDTH]);

  const handleRibbonPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startPos: scrollPos,
      moved: false,
    };
  };

  const handleRibbonPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = dragRef.current.startX - e.clientX;
    if (Math.abs(dx) > 14) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      let next = (dragRef.current.startPos + dx) % LOOP_WIDTH;
      if (next < 0) next += LOOP_WIDTH;
      setScrollPos(next);
    }
  };

  const handleRibbonPointerUp = () => {
    dragRef.current.active = false;
  };

  const handleCardSelect = (idx: number) => {
    if (!dragRef.current.moved) {
      onOpenLightbox(GALLERY_PHOTOS, idx);
    }
  };

  const viewportWidth =
    typeof window !== "undefined" ? Math.min(window.innerWidth, 1600) : 1440;

  return (
    <section
      ref={sectionRef}
      id="tu-recab"
      className="relative w-full overflow-hidden bg-[#FDF8F2] pt-14 sm:pt-20 pb-14 sm:pb-20"
    >
      {/* TOP HEADER ROW: "Tu Recab" Left · Phrase + Swipe Pill + Refresh Arrows Icon Right */}
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-8 lg:gap-12">
          {/* Left: Giant "Tu Recab" in P22 Da Vinci Script */}
          <motion.h2
            initial={false}
            animate={
              isInView
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 20, filter: "blur(10px)" }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-davinci text-center lg:text-left text-[82px] sm:text-[110px] lg:text-[138px] leading-[0.82] font-normal text-[#0C1728] select-none"
          >
            {isEs ? "Tu Recab" : "Your Recap"}
          </motion.h2>

          {/* Right: Random Phrase + Coral Swipe Pill + Minimal Refresh Arrows Button ONLY */}
          <div className="flex flex-col items-center lg:items-center text-center">
            <div className="min-h-[68px] flex items-center justify-center max-w-[490px]">
              <TypewriterText
                key={`${lang}-${phraseIdx}`}
                text={`**${fullPhraseText}**`}
                active={isInView}
                className="text-[20px] sm:text-[24px] lg:text-[26px] leading-[1.3] tracking-[-0.02em] text-[#0C1728]"
                boldClassName="font-medium text-[#0C1728]"
                delayMs={120}
              />
            </div>

            <div className="mt-6 flex items-center justify-center gap-3 w-full max-w-[380px]">
              <SwipeActionPill
                label={isEs ? "Desliza obtén tu recab" : "Slide get your recap"}
                handleColor="#F63218"
                rightIcon={<KeyRound className="h-[19px] w-[19px] text-[#0C1728] stroke-[1.9]" />}
                onComplete={() => void renderRecapCard(bgIdx)}
                className="flex-1"
              />

              {/* ONLY clean refresh arrows icon right beside the swipe pill (no extra text!) */}
              <motion.button
                type="button"
                onClick={cyclePhrase}
                whileHover={{ rotate: 180, scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.35 }}
                aria-label={isEs ? "Generar otra frase" : "New phrase"}
                title={isEs ? "Otra frase" : "New phrase"}
                className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border border-[#0C1728]/14 bg-white text-[#0C1728] shadow-[0_8px_22px_rgba(12,23,40,0.1)] hover:border-[#0C1728]/35 cursor-pointer"
              >
                <RefreshCw className="h-[19px] w-[19px] stroke-[2.1]" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: 3D Curved Perspective Tilted Photo Gallery (ruixen.ui/tilted-grid-hero matching nuevo_p06.png) */}
      <div
        ref={carouselViewportRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false);
          setHoveredCard(null);
          dragRef.current.active = false;
        }}
        onPointerDown={handleRibbonPointerDown}
        onPointerMove={handleRibbonPointerMove}
        onPointerUp={handleRibbonPointerUp}
        onPointerCancel={handleRibbonPointerUp}
        className="relative mt-10 sm:mt-14 h-[310px] sm:h-[360px] lg:h-[400px] w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: "1150px" }}
      >
        <div
          className="relative h-full w-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {GALLERY_PHOTOS.map((src, idx) => {
            // Compute wrapped signed offset from center of viewport so the 14 photos loop seamlessly
            let rawX = idx * CARD_STEP - scrollPos;
            const halfLoop = LOOP_WIDTH / 2;
            while (rawX > halfLoop) rawX -= LOOP_WIDTH;
            while (rawX < -halfLoop) rawX += LOOP_WIDTH;

            // Cull far offscreen cards for 60fps performance
            if (Math.abs(rawX) > viewportWidth * 0.78 + 260) return null;

            // Concave curved panoramic arc matching nuevo_p06.png:
            // Strictly positive translateZ (+12px min) ensures every card stays in front of z=0 for 100% reliable clicks!
            const norm = Math.max(-1.35, Math.min(1.35, rawX / (viewportWidth * 0.44)));
            const rotateY = -norm * 32; // curves edges gracefully inward toward the viewer
            const translateZ = Math.pow(Math.abs(norm), 1.8) * 115 + 12;
            const baseScale = 0.84 + Math.pow(Math.abs(norm), 1.7) * 0.24;
            const isHovered = hoveredCard === idx;
            const finalScale = isHovered ? baseScale * 1.09 : baseScale;

            return (
              <button
                key={src}
                type="button"
                aria-label={`${isEs ? "Abrir foto" : "Open photo"} ${idx + 1}`}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard((cur) => (cur === idx ? null : cur))}
                onPointerUp={(e) => {
                  e.stopPropagation();
                  const movedDist = Math.abs(e.clientX - dragRef.current.startX);
                  dragRef.current.active = false;
                  if (movedDist < 14) {
                    handleCardSelect(idx);
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardSelect(idx);
                }}
                style={{
                  transform: `translate3d(${rawX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${finalScale})`,
                  zIndex: isHovered ? 40 : Math.round(20 + Math.abs(norm) * 10),
                  transition: dragRef.current.active
                    ? "none"
                    : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute h-[245px] w-[200px] sm:h-[290px] sm:w-[228px] lg:h-[316px] lg:w-[242px] overflow-hidden rounded-[22px] sm:rounded-[26px] shadow-[0_20px_44px_rgba(12,23,40,0.22)] cursor-pointer will-change-transform p-0 border-0 bg-transparent focus:outline-none"
              >
                <img
                  src={src}
                  alt={`Los Roques ${idx + 1}`}
                  loading="eager"
                  draggable={false}
                  className="h-full w-full object-cover object-center pointer-events-none"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* RECAP STUDIO MODAL: Choose from Luis's 5 Drive Backgrounds + Mixed Typography Export */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={isEs ? "Tu Recab · Rancho Pirata" : "Your Recap · Rancho Pirata"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setModalOpen(false);
                }}
                className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0C1728]/78 p-4 backdrop-blur-2xl"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 20 }}
                  transition={{ type: "spring", stiffness: 340, damping: 28 }}
                  className="relative w-full max-w-[390px] rounded-[30px] border border-white/24 bg-[#0C1728]/90 p-5 text-[#F9EFDE] shadow-2xl backdrop-blur-2xl"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-davinci text-[32px] leading-none text-[#F9EFDE]">
                      {isEs ? "Tu Recab" : "Your Recap"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label={isEs ? "Cerrar" : "Close"}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/14 text-white hover:bg-white/24 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Preview Canvas Image */}
                  <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[22px] bg-black/25">
                    {busy || !recap ? (
                      <span className="text-[13px] font-medium text-[#F9EFDE]/75 animate-pulse">
                        {isEs ? "Creando tu Recab..." : "Crafting your Recap..."}
                      </span>
                    ) : (
                      <img
                        src={recap.url}
                        alt="Tu Recab Rancho Pirata"
                        className="max-h-[52vh] w-auto rounded-[20px] shadow-xl"
                      />
                    )}
                  </div>

                  {/* 5 Artistic Drive Background Selectors */}
                  <div className="mt-4">
                    <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F9EFDE]/65">
                      {isEs ? "Elige tu fondo" : "Choose your background"}
                    </p>
                    <div className="flex items-center justify-center gap-2.5">
                      {RECAP_BACKGROUNDS.map((bg, i) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => {
                            setBgIdx(i);
                            void renderRecapCard(i);
                          }}
                          aria-label={isEs ? `Fondo ${bg.labelEs}` : `Background ${bg.labelEn}`}
                          title={isEs ? bg.labelEs : bg.labelEn}
                          className={cn(
                            "relative h-11 w-11 overflow-hidden rounded-full border-2 transition-all cursor-pointer",
                            bgIdx === i
                              ? "border-[#F63218] scale-110 shadow-[0_0_14px_rgba(246,50,24,0.55)]"
                              : "border-white/35 opacity-75 hover:opacity-100"
                          )}
                        >
                          <img
                            src={bg.src}
                            alt={isEs ? bg.labelEs : bg.labelEn}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Download & Share Actions */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <HyperShinyButton
                      variant="light"
                      showChevron={false}
                      onClick={downloadRecap}
                      className="w-full py-2.5 text-[12.5px]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {isEs ? "Descargar" : "Download"}
                    </HyperShinyButton>
                    <HyperShinyButton
                      variant="dark"
                      showChevron={false}
                      onClick={shareRecap}
                      className="w-full py-2.5 text-[12.5px]"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      {isEs ? "Compartir" : "Share"}
                    </HyperShinyButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
