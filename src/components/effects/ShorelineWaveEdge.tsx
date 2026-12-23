import { cn } from "@/lib/utils";

interface ShorelineWaveEdgeProps {
  position?: "bottom" | "top";
  animated?: boolean;
  fill?: string;
  className?: string;
}

/**
 * Borde orgánico de espuma / ola llegando a la orilla (Luis's signature torn/foam edge)
 * Con capa animada de espuma translúcida en el Hero y cortes limpios en fotos.
 */
export function ShorelineWaveEdge({
  position = "bottom",
  animated = false,
  fill = "#FAFBFB",
  className,
}: ShorelineWaveEdgeProps) {
  const isTop = position === "top";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-[-2%] w-[104%] overflow-hidden leading-none z-20",
        isTop ? "-top-[1px] rotate-180" : "-bottom-[1px]",
        className
      )}
    >
      {animated && (
        <>
          {/* Translucent turquoise wash */}
          <svg
            viewBox="0 0 430 48"
            preserveAspectRatio="none"
            className="rp-wave-2 absolute bottom-[4px] left-0 h-[40px] w-[112%] opacity-60"
          >
            <path
              fill="rgba(116,199,210,0.48)"
              d="M0,48 L0,24 C42,10 85,34 135,20 C188,6 232,32 288,18 C340,4 388,28 430,16 L430,48 Z"
            />
          </svg>
          {/* Animated white sea-foam wave arriving on shore */}
          <svg
            viewBox="0 0 430 46"
            preserveAspectRatio="none"
            className="rp-wave-1 absolute bottom-[2px] left-0 h-[36px] w-[112%] opacity-85"
          >
            <path
              fill="rgba(255,255,255,0.72)"
              d="M0,46 L0,26 L18,22 L33,15 L52,25 L74,13 L96,24 L118,16 L142,27 L166,11 L190,23 L216,14 L242,26 L268,12 L294,24 L322,15 L350,25 L378,13 L406,22 L430,16 L430,46 Z"
            />
          </svg>
        </>
      )}

      {/* Primary crisp brush-torn seafoam edge matching Luis's PDF */}
      <svg
        viewBox="0 0 430 38"
        preserveAspectRatio="none"
        className="relative block h-[32px] w-full"
      >
        <path
          fill={fill}
          d="M0,38 L0,21 L12,24 L24,14 L35,23 L48,17 L61,27 L76,12 L92,22 L106,15 L121,25 L138,10 L154,23 L172,14 L189,26 L208,11 L225,24 L244,15 L263,25 L283,10 L302,22 L321,14 L340,24 L360,12 L378,23 L398,15 L415,22 L430,18 L430,38 Z"
        />
      </svg>
    </div>
  );
}
