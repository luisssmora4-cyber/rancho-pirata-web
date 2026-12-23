import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  id: string;
  tag?: string;
  title: string;
  content: ReactNode;
  highlight?: boolean;
}

interface LiquidGlassAccordionProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
  className?: string;
}

/**
 * gughigug/liquid-glass-accordion — acordeón de cristal líquido marino
 * con borde especular y apertura fluida tipo iOS.
 */
export function LiquidGlassAccordion({
  items,
  defaultOpenId,
  className,
}: LiquidGlassAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <motion.div
            key={item.id}
            layout
            className={cn(
              "overflow-hidden rounded-[20px] border transition-colors",
              item.highlight
                ? "border-[#74C7D2]/40 bg-[#0B343C]/92 text-white shadow-[0_12px_28px_rgba(11,52,60,0.22)]"
                : isOpen
                  ? "border-[#0F7D8B]/30 bg-white/82 text-[#172E35] shadow-[0_12px_28px_rgba(15,125,139,0.12)]"
                  : "border-[#114B54]/12 bg-white/64 text-[#172E35] shadow-[0_4px_14px_rgba(11,52,60,0.05)]"
            )}
            style={{
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
            >
              <div className="min-w-0">
                {item.tag && (
                  <span
                    className={cn(
                      "block text-[10px] font-bold uppercase tracking-[0.14em] mb-0.5",
                      item.highlight ? "text-[#74C7D2]" : "text-[#0F7D8B]"
                    )}
                  >
                    {item.tag}
                  </span>
                )}
                <span className="block text-[14.5px] font-bold leading-snug tracking-[-0.01em]">
                  {item.title}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                  item.highlight
                    ? "bg-white/12 text-[#74C7D2]"
                    : "bg-[#E6F6F8] text-[#0F7D8B]"
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className={cn(
                      "px-4 pb-4 pt-0.5 text-[13.2px] leading-relaxed",
                      item.highlight ? "text-white/84" : "text-[#4B656C]"
                    )}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
