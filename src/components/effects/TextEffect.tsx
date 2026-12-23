import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface TextEffectProps {
  /** Supports **bold** inline segments */
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "p" | "div" | "span";
}

/**
 * ibelick/text-effect — suave aparición por palabras con blur + fade + elevación
 * al entrar en viewport, respetando negritas estratégicas y sin cortar líneas.
 */
export function TextEffect({
  text,
  className,
  delay = 0.08,
  stagger = 0.022,
  as: Tag = "p",
}: TextEffectProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.18 });

  const tokens: { word: string; bold: boolean }[] = [];
  text.split("**").forEach((chunk, idx) => {
    const isBold = idx % 2 === 1;
    chunk
      .split(/(\s+)/)
      .filter((w) => w.length > 0)
      .forEach((word) => {
        tokens.push({ word, bold: isBold });
      });
  });

  let animIndex = 0;

  return (
    <div ref={ref}>
      <Tag className={cn("leading-relaxed", className)}>
        {tokens.map((tok, i) => {
          if (/^\s+$/.test(tok.word)) {
            return <span key={i}>{tok.word}</span>;
          }
          const idx = animIndex++;
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 7, filter: "blur(5px)" }}
              animate={
                inView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 7, filter: "blur(5px)" }
              }
              transition={{
                duration: 0.42,
                delay: delay + Math.min(idx * stagger, 0.55),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "inline-block",
                tok.bold ? "font-bold text-[#103840]" : ""
              )}
            >
              {tok.word}
            </motion.span>
          );
        })}
      </Tag>
    </div>
  );
}
