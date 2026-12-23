import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Download, RefreshCw, Share2, Sparkles, X } from "lucide-react";
import { TypedHeading } from "./TypedHeading";
import { OriginButton } from "./OriginButton";
import { ShinyButton } from "./ShinyButton";
import type { Lang } from "./LiquidDockNavbar";

interface ConcienciaRecapSectionProps {
  lang: Lang;
}

const PHRASES_ES = [
  "Siempre nos encontramos a nosotros mismos en el mar.",
  "Cuando el horizonte es turquesa, el ruido del mundo desaparece.",
  "Conciencia y pertenencia: el océano no se visita, se siente como hogar.",
  "Suelta el reloj en tierra y deja que el viento marque tu rumbo.",
  "En Los Roques cada banco de arena recuerda lo esencial de estar vivo.",
  "El mar devuelve en calma todo lo que la prisa intenta quitarte.",
  "Navegar sin prisa es la forma más honesta de volver a ti.",
  "Donde el agua toca la arena blanca, el silencio también habla.",
  "Quien escucha el viento aprende a fluir con cualquier marea.",
  "Hay lugares que no solo se recorren: se llevan puestos para siempre.",
];

const PHRASES_EN = [
  "We always find ourselves in the sea.",
  "When the horizon turns turquoise, the noise of the world fades away.",
  "Awareness & belonging: you don't visit the ocean, you come home to it.",
  "Leave your watch on shore and let the trade wind guide your day.",
  "In Los Roques every sandbar reminds you how simple it feels to be alive.",
  "The sea returns in stillness everything hurry tries to take away.",
  "Sailing without rush is the purest way back to yourself.",
  "Where turquoise water meets white sand, silence becomes clarity.",
  "Those who listen to the wind learn to move with every tide.",
  "Some places are not just visited—you carry them within forever.",
];

const RECAP_BACKGROUNDS = [
  { id: "cayo", labelEs: "Cayo de Agua", labelEn: "Cayo de Agua", src: "./assets/images/gallery-1.jpg" },
  { id: "bancos", labelEs: "Bancos", labelEn: "Sandbars", src: "./assets/images/gallery-2.jpg" },
  { id: "kite", labelEs: "Viento", labelEn: "Trade Wind", src: "./assets/images/kite-hero-drone.jpg" },
  { id: "horizonte", labelEs: "Horizonte", labelEn: "Horizon", src: "./assets/images/gallery-3.jpg" },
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

async function generateLosRoquesRecapPng(
  phrase: string,
  bgSrc: string,
  isEs: boolean
): Promise<{ url: string; blob: Blob }> {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // 1. Real Los Roques background photo (cover crop)
  const bg = await loadImage(bgSrc);
  const scale = Math.max(W / bg.width, H / bg.height);
  const dw = bg.width * scale;
  const dh = bg.height * scale;
  ctx.drawImage(bg, (W - dw) / 2, (H - dh) / 2, dw, dh);

  // 2. Clean oceanic vertical gradient scrim (no hard cutouts!)
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "rgba(7, 35, 41, 0.56)");
  grad.addColorStop(0.42, "rgba(11, 52, 60, 0.34)");
  grad.addColorStop(0.75, "rgba(11, 52, 60, 0.78)");
  grad.addColorStop(1, "rgba(7, 35, 41, 0.94)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 3. Official White Rancho Pirata Logo top center
  try {
    const logo = await loadImage("./assets/brand/logo-white.png");
    const lw = 330;
    const lh = (logo.height / logo.width) * lw;
    ctx.drawImage(logo, (W - lw) / 2, 145, lw, lh);
  } catch {
    // ignore if unavailable
  }

  // 4. Pill kicker
  ctx.fillStyle = "#74C7D2";
  ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(
    isEs ? "CONCIENCIA Y PERTENENCIA · LOS ROQUES" : "AWARENESS & BELONGING · LOS ROQUES",
    W / 2,
    840
  );

  // 5. Wrapped phrase typography with generous spacing
  ctx.fillStyle = "#FFFFFF";
  const fontSize = 68;
  const lineH = 88;
  ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif`;
  const words = `«${phrase}»`.split(" ");
  const lines: string[] = [];
  let line = "";
  const maxW = 860;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let y = 960;
  for (const l of lines) {
    ctx.fillText(l, W / 2, y);
    y += lineH;
  }

  // 6. Signature + Date footer
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
  ctx.fillText("RANCHO PIRATA · SINCE 1997", W / 2, H - 180);

  ctx.fillStyle = "#74C7D2";
  ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
  ctx.fillText("ranchopiratalosroques.com · Gran Roque, Venezuela", W / 2, H - 128);

  const blob: Blob = await new Promise((res) =>
    canvas.toBlob((b) => res(b!), "image/png", 0.94)
  );
  return { url: URL.createObjectURL(blob), blob };
}

/**
 * Sección Conciencia y Pertenencia inspirada en RANGO T4:
 * - Cada visitante recibe una frase distinta al azar al entrar (sin logo superior)
 * - Generador de Recap descargable (1080×1920) con foto real de Los Roques de fondo + la frase + logo oficial
 */
export function ConcienciaRecapSection({ lang }: ConcienciaRecapSectionProps) {
  const isEs = lang === "es";
  const pool = isEs ? PHRASES_ES : PHRASES_EN;
  const [phraseIdx, setPhraseIdx] = useState(() =>
    Math.floor(Math.random() * PHRASES_ES.length)
  );
  const [bgIdx, setBgIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const [recap, setRecap] = useState<{ url: string; blob: Blob } | null>(null);

  const phrase = pool[phraseIdx % pool.length];

  const nextPhrase = () => {
    setPhraseIdx((prev) => {
      if (pool.length <= 1) return 0;
      let next = Math.floor(Math.random() * pool.length);
      if (next === prev) next = (prev + 1) % pool.length;
      return next;
    });
  };

  const buildRecap = async (selectedBgIdx = bgIdx) => {
    setBusy(true);
    try {
      const next = await generateLosRoquesRecapPng(
        phrase,
        RECAP_BACKGROUNDS[selectedBgIdx].src,
        isEs
      );
      setRecap((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return next;
      });
    } finally {
      setBusy(false);
    }
  };

  const downloadRecap = () => {
    if (!recap) return;
    const a = document.createElement("a");
    a.href = recap.url;
    a.download = "Rancho_Pirata_Los_Roques_Recap.png";
    a.click();
  };

  const shareRecap = async () => {
    if (!recap) return;
    try {
      const file = new File([recap.blob], "Rancho_Pirata_Recap.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Rancho Pirata · Los Roques",
          text: phrase,
        });
        return;
      }
    } catch {
      // fallback to download
    }
    downloadRecap();
  };

  return (
    <section className="px-5 lg:px-8 py-7 lg:py-12">
      <div className="relative mx-auto w-full lg:max-w-[940px] overflow-hidden rounded-[30px] lg:rounded-[36px] border border-white/60 shadow-[0_18px_46px_rgba(11,52,60,0.18)]">
        {/* Real Los Roques background behind the phrase */}
        <img
          src={RECAP_BACKGROUNDS[bgIdx].src}
          alt="Los Roques fondo Conciencia y Pertenencia"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,35,41,0.58) 0%, rgba(11,52,60,0.5) 48%, rgba(7,35,41,0.88) 100%)",
          }}
        />

        <div className="relative z-10 px-6 lg:px-14 py-9 lg:py-16 text-center text-white">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] lg:text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#74C7D2]">
            <Compass className="h-3.5 w-3.5" />
            {isEs ? "CONCIENCIA Y PERTENENCIA" : "AWARENESS & BELONGING"}
          </span>

          <div className="mt-4 min-h-[104px] lg:min-h-[120px] flex items-center justify-center">
            <TypedHeading
              key={`${lang}-${phraseIdx}`}
              as="h2"
              speed={26}
              text={`«${phrase}»`}
              className="max-w-[700px] text-[24px] lg:text-[36px] font-extrabold leading-[1.26] tracking-[-0.02em] text-white drop-shadow"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <ShinyButton
              variant="aqua"
              size="sm"
              onClick={() => buildRecap(bgIdx)}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {busy
                ? isEs
                  ? "Creando..."
                  : "Creating..."
                : isEs
                  ? "Crear mi Recap"
                  : "Create my Recap"}
            </ShinyButton>

            <OriginButton variant="outline" size="sm" onClick={nextPhrase}>
              <RefreshCw className="h-3.5 w-3.5" />
              {isEs ? "Otra frase" : "New quote"}
            </OriginButton>
          </div>
        </div>
      </div>

      {/* Recap Preview Modal (1080×1920 Los Roques Story Card!) — Portaled above Pirata IA */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {recap && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={isEs ? "Tu Recap · Los Roques" : "Your Los Roques Recap"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setRecap(null);
                }}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#061D22]/78 p-4 backdrop-blur-xl"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 18 }}
                  className="relative w-full max-w-[356px] rounded-[28px] border border-white/25 bg-[#0B343C]/85 p-4 text-white shadow-2xl backdrop-blur-2xl"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[12px] font-extrabold tracking-wide text-[#74C7D2]">
                      {isEs ? "Tu Recap · Los Roques" : "Your Los Roques Recap"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setRecap(null)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/14 text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <img
                    src={recap.url}
                    alt="Recap Rancho Pirata Los Roques"
                    className="mx-auto max-h-[54vh] w-auto rounded-[20px] border border-white/20 shadow-xl"
                  />

                  {/* Background Switcher */}
                  <div className="mt-3 flex justify-center gap-1.5 flex-wrap">
                    {RECAP_BACKGROUNDS.map((bg, i) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => {
                          setBgIdx(i);
                          buildRecap(i);
                        }}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                          bgIdx === i
                            ? "bg-[#74C7D2] text-[#0B343C]"
                            : "bg-white/12 text-white/85"
                        }`}
                      >
                        {isEs ? bg.labelEs : bg.labelEn}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <ShinyButton variant="aqua" size="sm" onClick={downloadRecap}>
                      <Download className="h-3.5 w-3.5" />
                      {isEs ? "Descargar" : "Download"}
                    </ShinyButton>
                    <OriginButton variant="blue" size="sm" onClick={shareRecap}>
                      <Share2 className="h-3.5 w-3.5" />
                      {isEs ? "Compartir" : "Share"}
                    </OriginButton>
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
