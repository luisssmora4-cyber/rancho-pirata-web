import { motion } from "framer-motion";

interface TiltedGridMarqueeProps {
  images: string[];
  onSelect: (images: string[], index: number) => void;
}

/**
 * ruixen.ui/tilted-grid-hero (SIN títulos — solo el efecto fotográfico):
 * - Fila continua e infinita de fotografías reales de Los Roques inclinadas en 3D
 *   que se curvan suavemente hacia el espectador y se disuelven en degradado en los bordes
 */
export function TiltedGridMarquee({ images, onSelect }: TiltedGridMarqueeProps) {
  const doubled = [...images, ...images];

  return (
    <div
      className="relative w-full overflow-hidden py-6 select-none"
      style={{ perspective: 950 }}
    >
      {/* Left & Right soft gradient fades (zero hard cut!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 lg:w-28"
        style={{
          background: "linear-gradient(90deg, #FAFBFB 0%, rgba(250,251,251,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 lg:w-28"
        style={{
          background: "linear-gradient(270deg, #FAFBFB 0%, rgba(250,251,251,0) 100%)",
        }}
      />

      {/* Gently tilted streaming 3D row */}
      <div style={{ transform: "rotateX(9deg) rotateZ(-2.2deg)" }}>
        <motion.div
          className="flex w-max gap-3.5 lg:gap-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {doubled.map((src, i) => {
            const realIdx = i % images.length;
            const tiltY = i % 2 === 0 ? -7 : 7;
            return (
              <motion.button
                key={`${src}-${i}`}
                type="button"
                whileHover={{ scale: 1.05, rotateY: 0 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelect(images, realIdx)}
                style={{ transform: `rotateY(${tiltY}deg)` }}
                className="relative h-[228px] w-[166px] lg:h-[300px] lg:w-[232px] shrink-0 overflow-hidden rounded-[24px] border border-white/70 shadow-[0_16px_34px_rgba(11,52,60,0.16)] cursor-pointer bg-[#0D5967]"
              >
                <img
                  src={src}
                  alt="Los Roques"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
