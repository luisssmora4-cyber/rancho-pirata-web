import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { LiquidGlassLogoReveal } from "./LiquidGlassLogoReveal";
import { getBrushMaskStyle } from "@/lib/brushMask";

interface HeroVideoBannerProps {
  videoSrc: string;
  posterSrc: string;
  caption?: string;
  /** ONLY true on HomePage (Inicio): shows centered logo opacity reveal */
  showCenterLogo?: boolean;
  /** ONLY true on HomePage (Inicio): shows the small edge phrase ("RANCHO PIRATA · SINCE 1997") */
  showCaption?: boolean;
  /** ONLY true on HomePage (Inicio): plays real video audio and fades volume smoothly as user scrolls */
  enableScrollAudio?: boolean;
  /** True when user has scrolled past the hero center so logo docks top-left */
  logoDocked: boolean;
  /** Soft continuous white mist BEHIND text (z-[1]) on MeridianMist pages — NEVER overlaps titles */
  bidirectionalMist?: boolean;
}

/**
 * Portada de Video Real 100% Pantalla (Móvil + Web PC):
 * - Arranca ocupando TODA la pantalla (100dvh) sin bordes blancos laterales jamás (w-full fijo)
 * - Todos los videos tienen bucle continuo (loop) para jamás quedar congelados
 * - En Portada principal reproduce el video completo con audio y atenúa el volumen gradualmente
 *   al hacer scroll (nunca de golpe), respetando la política de autoplay móvil con reactivación
 *   automática al primer toque y control discreto de sonido.
 */
export function HeroVideoBanner({
  videoSrc,
  posterSrc,
  caption = "RANCHO PIRATA · SINCE 1997",
  showCenterLogo = false,
  showCaption = false,
  enableScrollAudio = false,
  logoDocked,
  bidirectionalMist = false,
}: HeroVideoBannerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userMutedRef = useRef(false);
  const [audioOn, setAudioOn] = useState(enableScrollAudio);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth vertical parallax & subtle zoom-out INSIDE the 100% full-width container (ZERO white side borders!)
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const videoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 74]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!enableScrollAudio) {
      video.muted = true;
      video.volume = 0;
      setAudioOn(false);
      return;
    }

    userMutedRef.current = false;

    const computeScrollVolume = () => {
      const vh = window.innerHeight || 844;
      const y = window.scrollY || 0;
      // Smooth ease-out curve from 1.0 at top down to 0.0 as user scrolls past the hero
      const t = Math.min(Math.max(y / (vh * 0.92), 0), 1);
      return Math.pow(1 - t, 1.65);
    };

    const syncVolume = () => {
      if (!video) return;
      if (userMutedRef.current) {
        video.muted = true;
        return;
      }
      const vol = computeScrollVolume();
      video.volume = Math.min(Math.max(vol, 0), 1);
    };

    // Start immediately with audio active; only fall back to muted + instant first-gesture unlock if browser blocks unmuted autoplay
    const tryPlayWithSound = async () => {
      if (userMutedRef.current) return;
      try {
        video.defaultMuted = false;
        video.muted = false;
        video.volume = computeScrollVolume();
        await video.play();
        setAudioOn(true);
      } catch {
        video.muted = true;
        setAudioOn(false);
        try {
          await video.play();
        } catch {
          // Wait for first interaction
        }
      }
    };

    void tryPlayWithSound();

    const onCanPlay = () => {
      if (!userMutedRef.current && video.paused) {
        void tryPlayWithSound();
      }
    };

    const unlockOnInteraction = () => {
      if (userMutedRef.current || !video) return;
      video.defaultMuted = false;
      video.muted = false;
      video.volume = computeScrollVolume();
      video
        .play()
        .then(() => {
          setAudioOn(true);
          window.removeEventListener("pointerdown", unlockOnInteraction, true);
          window.removeEventListener("touchstart", unlockOnInteraction, true);
          window.removeEventListener("click", unlockOnInteraction, true);
          window.removeEventListener("keydown", unlockOnInteraction, true);
        })
        .catch(() => {});
    };

    video.addEventListener("canplay", onCanPlay);
    window.addEventListener("scroll", syncVolume, { passive: true });
    window.addEventListener("pointerdown", unlockOnInteraction, { capture: true, passive: true });
    window.addEventListener("touchstart", unlockOnInteraction, { capture: true, passive: true });
    window.addEventListener("click", unlockOnInteraction, { capture: true, passive: true });
    window.addEventListener("keydown", unlockOnInteraction, { capture: true, passive: true });

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      window.removeEventListener("scroll", syncVolume);
      window.removeEventListener("pointerdown", unlockOnInteraction, true);
      window.removeEventListener("touchstart", unlockOnInteraction, true);
      window.removeEventListener("click", unlockOnInteraction, true);
      window.removeEventListener("keydown", unlockOnInteraction, true);
      video.muted = true;
    };
  }, [enableScrollAudio, videoSrc]);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    if (audioOn) {
      userMutedRef.current = true;
      video.muted = true;
      setAudioOn(false);
    } else {
      userMutedRef.current = false;
      const vh = window.innerHeight || 844;
      const t = Math.min(Math.max((window.scrollY || 0) / (vh * 0.92), 0), 1);
      video.volume = Math.max(Math.pow(1 - t, 1.65), 0.15);
      video.muted = false;
      video.play().catch(() => {});
      setAudioOn(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full h-[calc(100dvh+74px)] min-h-[680px] mb-4 lg:mb-8"
    >
      {/* 100% Full-Width Video Container masked cleanly with Luis's Retina PDF brush bottom edge */}
      <div
        style={getBrushMaskStyle("bottom", 76)}
        className="relative z-10 h-full w-full overflow-hidden bg-[#0D5967]"
      >
        <motion.div
          style={{ scale: videoScale, y: videoParallaxY }}
          className="absolute -inset-y-8 inset-x-0 will-change-transform"
        >
          <video
            ref={videoRef}
            key={videoSrc}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted={!enableScrollAudio}
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Subtle optical top/bottom vignette for crisp header & logo legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,35,41,0.34) 0%, rgba(7,35,41,0.06) 36%, rgba(7,35,41,0.10) 74%, rgba(7,35,41,0.36) 100%)",
          }}
        />

        {/* Centered 5s Pure Opacity Logo Reveal — EXCLUSIVELY on Inicio (Portada)! */}
        {showCenterLogo && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-10">
            <LiquidGlassLogoReveal visible={!logoDocked} />
          </div>
        )}

        {/* Discreet Liquid-Glass Sound Control on Portada */}
        {enableScrollAudio && (
          <motion.button
            type="button"
            onClick={toggleAudio}
            style={{ opacity: captionOpacity }}
            aria-label={audioOn ? "Silenciar video" : "Activar audio del video"}
            className="absolute bottom-[136px] lg:bottom-[102px] left-4 lg:left-8 z-30 flex items-center gap-1.5 rounded-full border border-white/45 bg-[#072329]/45 px-3 py-1.5 text-[10.5px] font-bold tracking-wide text-white backdrop-blur-xl shadow-md hover:bg-[#072329]/65 cursor-pointer"
          >
            {audioOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#74C7D2]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/80" />
            )}
            <span>{audioOn ? "Audio" : "Activar audio"}</span>
          </motion.button>
        )}

        {/* Small Edge Caption — EXCLUSIVELY on Inicio (Portada)! */}
        {showCaption && (
          <motion.div
            style={{ opacity: captionOpacity }}
            className="absolute bottom-[102px] inset-x-0 z-20 px-5 text-center pointer-events-none"
          >
            <span className="text-[10.5px] lg:text-[12px] font-bold uppercase tracking-[0.32em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {caption}
            </span>
          </motion.div>
        )}
      </div>

      {/* Subtle Bidirectional White Mist on MeridianMist pages — STRICTLY BEHIND text (z-[1]), confined to the brush seam */}
      {bidirectionalMist && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6px] inset-x-0 z-[1] h-[68px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.48) 46%, rgba(255,255,255,0.32) 68%, rgba(245,250,251,0) 100%)",
          }}
        />
      )}
    </section>
  );
}
