import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TypewriterText } from "./TypewriterText";
import { HyperShinyButton } from "./HyperShinyButton";
import { PdfJumpingFishIcon } from "./PdfExactIcons";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteLang } from "./AdaptiveNotchNav";

interface PescaRippleSectionProps {
  lang: SiteLang;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * True optical water-ripple displacement fragment shader (kedhareswer/water-ripple-carousel style):
 * - Real radial sinusoidal wave front with exponential decay, concentric secondary ripple,
 *   refractive pixel UV distortion, subtle chromatic dispersion, and specular crest sheen.
 * - Zero fake CSS rings: the photograph pixels themselves physically ripple like liquid water.
 */
const FRAGMENT_SHADER = `
  precision highp float;
  uniform sampler2D u_tex;
  uniform vec2 u_res;
  uniform vec2 u_imgRes;
  uniform float u_progress;
  varying vec2 v_uv;

  vec2 coverUV(vec2 uv, vec2 canvasRes, vec2 imgRes) {
    float canvasAspect = canvasRes.x / max(canvasRes.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > imgAspect) {
      scale.y = imgAspect / canvasAspect;
    } else {
      scale.x = canvasAspect / imgAspect;
    }
    // Focal anchor at (0.5, 0.28) so faces and barracuda stay framed identically to PDF page 5
    vec2 anchor = vec2(0.5, 0.28);
    return (uv - anchor) * scale + anchor;
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 center = vec2(0.5, 0.48);
    vec2 p = (v_uv - center) * aspect;
    float dist = length(p);
    vec2 dir = dist > 0.0001 ? p / dist : vec2(0.0);

    // Expanding primary and secondary liquid wave fronts
    float pClamped = clamp(u_progress, 0.0, 1.0);
    float envelope = sin(pClamped * 3.14159265) * pow(1.0 - pClamped, 0.65);

    float front1 = pClamped * 1.45;
    float band1 = exp(-pow((dist - front1) * 5.2, 2.0));
    float wave1 = sin((dist - front1) * 44.0) * band1;

    float front2 = max(0.0, pClamped - 0.14) * 1.38;
    float band2 = exp(-pow((dist - front2) * 6.0, 2.0));
    float wave2 = sin((dist - front2) * 34.0) * band2 * 0.55;

    float totalWave = (wave1 + wave2) * envelope;
    vec2 disp = dir * totalWave * 0.048;

    // Smooth optical cover-UV mapping with subtle liquid chromatic refraction
    vec2 uvR = clamp(coverUV(v_uv + disp * 1.08, u_res, u_imgRes), 0.001, 0.999);
    vec2 uvG = clamp(coverUV(v_uv + disp * 1.00, u_res, u_imgRes), 0.001, 0.999);
    vec2 uvB = clamp(coverUV(v_uv + disp * 0.92, u_res, u_imgRes), 0.001, 0.999);

    vec3 col;
    col.r = texture2D(u_tex, uvR).r;
    col.g = texture2D(u_tex, uvG).g;
    col.b = texture2D(u_tex, uvB).b;

    // Realistic liquid surface caustic shimmer on bright wave crests
    float crest = max(0.0, totalWave) * 0.22;
    col += vec3(0.85, 0.96, 1.0) * crest;

    // Subtle entrance fade-in during first 15% of ripple
    float alphaIn = smoothstep(0.0, 0.16, pClamped);
    col = mix(vec3(0.047, 0.09, 0.157), col, alphaIn);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Sección 5 — La pesca (100% FIEL a PAGINA WEB LOS ROQUES NUEVO.pdf página 5):
 * - Efecto REAL de onda líquida WebGL (kedhareswer/water-ripple-carousel) distorsionando ópticamente
 *   los píxeles reales de la fotografía al entrar en pantalla (scroll abajo y scroll arriba — Regla 15).
 * - No interactivo: solo revela la foto con la onda real hasta quedar cristalina.
 * - Ícono exacto del pez con anzuelo del PDF + botón blanco invertido "¡Reserva hoy! Hazlo >" -> WhatsApp.
 */
export function PescaRippleSection({ lang }: PescaRippleSectionProps) {
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.22 });
  const [webglReady, setWebglReady] = useState(false);

  const glStateRef = useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
    uRes: WebGLUniformLocation | null;
    uImgRes: WebGLUniformLocation | null;
    uProgress: WebGLUniformLocation | null;
    imgW: number;
    imgH: number;
    loaded: boolean;
  } | null>(null);

  // Initialize WebGL optical ripple canvas once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const state = {
      gl,
      program,
      uRes: gl.getUniformLocation(program, "u_res"),
      uImgRes: gl.getUniformLocation(program, "u_imgRes"),
      uProgress: gl.getUniformLocation(program, "u_progress"),
      imgW: 1672,
      imgH: 941,
      loaded: false,
    };
    glStateRef.current = state;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      state.imgW = img.naturalWidth || 1672;
      state.imgH = img.naturalHeight || 941;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      state.loaded = true;
      resizeCanvas();
      gl.uniform2f(state.uRes, canvas.width, canvas.height);
      gl.uniform2f(state.uImgRes, state.imgW, state.imgH);
      gl.uniform1f(state.uProgress, 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      setWebglReady(true);
    };
    img.src = "./assets/new/pesca-hero-new.jpg";

    window.addEventListener("resize", resizeCanvas);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      glStateRef.current = null;
    };
  }, []);

  // Trigger real GPU liquid water-ripple wave every time section enters viewport (scroll down & up!)
  useEffect(() => {
    const state = glStateRef.current;
    const canvas = canvasRef.current;
    if (!state || !canvas || !state.loaded) return;

    const { gl } = state;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(state.uRes, canvas.width, canvas.height);
    gl.uniform2f(state.uImgRes, state.imgW, state.imgH);

    if (!isInView) {
      gl.uniform1f(state.uProgress, 0.02);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const DURATION_MS = 2100;

    const animate = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      gl.uniform1f(state.uProgress, progress);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, webglReady]);

  const fishingWaUrl = buildWhatsAppUrl(
    isEs
      ? "🎣 *RANCHO PIRATA · EXPERIENCIA DE PESCA EN LOS ROQUES*\n\n¡Hola equipo! Quiero reservar una jornada inolvidable de pesca en Los Roques.\n\n📅 Fechas aproximadas:\n👥 Pescadores:\n🎯 Nivel (principiante / experto):"
      : "🎣 *RANCHO PIRATA · LOS ROQUES FISHING EXPERIENCE*\n\nHello team! I'd love to book an unforgettable fishing day in Los Roques.\n\n📅 Estimated dates:\n👥 Anglers:\n🎯 Skill level (beginner / experienced):"
  );

  return (
    <section
      ref={sectionRef}
      id="la-pesca"
      className="relative h-[78svh] min-h-[540px] lg:h-[88svh] lg:max-h-[840px] w-full overflow-hidden bg-[#0C1728]"
    >
      {/* Fallback crisp photo (visible instantaneously until WebGL texture paints) */}
      <img
        src="./assets/new/pesca-hero-new.jpg"
        alt={isEs ? "Pescadores y barracuda en Los Roques" : "Anglers holding barracuda in Los Roques"}
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-[50%_28%]"
      />

      {/* Real WebGL Optical Water-Ripple Shader Canvas (non-interactive) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-200"
        style={{ opacity: webglReady ? 1 : 0 }}
      />

      {/* Subtle Bottom Gradient Scrim ONLY along bottom strip for crisp typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[50%] sm:h-[38%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,23,40,0) 0%, rgba(12,23,40,0.42) 55%, rgba(12,23,40,0.84) 100%)",
        }}
      />

      {/* Exact Bottom 3-Column Diagram matching PDF Page 5 */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 sm:px-10 lg:px-14 pb-8 sm:pb-10 lg:pb-12">
        <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row items-start lg:items-end justify-between gap-6 lg:gap-10">
          {/* Left: "La pesca" in P22 Da Vinci Script */}
          <motion.h2
            initial={false}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-davinci text-[76px] sm:text-[102px] lg:text-[126px] leading-[0.70] font-normal text-[#F9EFDE] drop-shadow-[0_6px_22px_rgba(0,0,0,0.48)] select-none shrink-0"
          >
            {isEs ? "La pesca" : "Fishing"}
          </motion.h2>

          {/* Center: Exact Fast Typewriter Fishing Copy */}
          <div className="max-w-[440px] lg:pb-2">
            <TypewriterText
              text={
                isEs
                  ? "Vive una experiencia inolvidable **de pesca en Los Roques, sin importar tu nivel de experiencia.**"
                  : "Live an unforgettable **fishing experience in Los Roques, regardless of your skill level.**"
              }
              active={isInView}
              className="text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.42] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
              boldClassName="font-bold text-white"
              mutedClassName="font-light text-white/90"
              delayMs={240}
            />
          </div>

          {/* Right: Inverted Warm-White HyperShinyButton + Overlapping Flame Orange Exact PDF Fish+Hook Badge */}
          <div className="lg:pb-2 shrink-0">
            <HyperShinyButton
              variant="light"
              href={fishingWaUrl}
              target="_blank"
              sideIcon={<PdfJumpingFishIcon className="h-[24px] w-[24px] text-white" />}
              sideIconClassName="bg-[#F63218] text-white shadow-[0_8px_22px_rgba(246,50,24,0.4)]"
              sideIconLabel={isEs ? "Reservar pesca por WhatsApp" : "Book fishing via WhatsApp"}
              sideIconHref={fishingWaUrl}
            >
              {isEs ? "¡Reserva hoy! Hazlo" : "Book today! Let's go"}
            </HyperShinyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
