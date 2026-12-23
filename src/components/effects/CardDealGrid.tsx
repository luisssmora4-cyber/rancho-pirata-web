import { motion } from "framer-motion";

export interface DealCardItem {
  time: string;
  titleEs: string;
  titleEn: string;
  subEs: string;
  subEn: string;
  img: string;
}

interface CardDealGridProps {
  items: DealCardItem[];
  isEs: boolean;
  onSelect: (images: string[], index: number) => void;
}

/**
 * reacthive/card-deal:
 * - Al hacer scroll, cada tarjeta fotográfica nace desde una esquina inferior
 *   inclinada/arqueada como una carta lanzada al viento, luego gira y se aplana
 *   con resorte en su celda mientras una luz turquesa suave crece detrás de la grilla.
 */
export function CardDealGrid({ items, isEs, onSelect }: CardDealGridProps) {
  return (
    <div className="relative" style={{ perspective: 1000 }}>
      {/* Soft marine backlight glow growing behind the dealt grid */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.72 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[36px] blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(116,199,210,0.42) 0%, rgba(15,125,139,0.12) 55%, transparent 78%)",
        }}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-5">
        {items.map((item, i) => {
          const fromRight = i % 2 === 1;
          return (
            <motion.button
              key={item.time}
              type="button"
              initial={{
                opacity: 0,
                x: fromRight ? 42 : -42,
                y: 66,
                rotateZ: fromRight ? 13 : -13,
                rotateY: fromRight ? -28 : 28,
                rotateX: 18,
                scale: 0.86,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotateZ: 0,
                rotateY: 0,
                rotateX: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                type: "spring",
                stiffness: 205,
                damping: 20,
                delay: i * 0.11,
              }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                onSelect(
                  items.map((x) => x.img),
                  i
                )
              }
              className="relative aspect-[4/4.5] overflow-hidden rounded-[24px] border border-white/65 shadow-[0_14px_30px_rgba(11,52,60,0.16)] cursor-pointer text-left bg-[#0B343C]"
            >
              <img
                src={item.img}
                alt={isEs ? item.titleEs : item.titleEn}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2.5 top-2.5 rounded-full bg-[#74C7D2]/94 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B343C] shadow-sm">
                {item.time}
              </span>
              <div
                className="absolute inset-x-0 bottom-0 p-3 pt-12 text-white"
                style={{
                  background:
                    "linear-gradient(to top, rgba(7,35,41,0.92) 0%, rgba(7,35,41,0.34) 62%, transparent 100%)",
                }}
              >
                <div className="text-[14px] font-extrabold leading-tight">
                  {isEs ? item.titleEs : item.titleEn}
                </div>
                <div className="mt-0.5 text-[11px] text-white/84">
                  {isEs ? item.subEs : item.subEn}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
