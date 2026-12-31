import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface PhotoLightboxProps {
  images: string[];
  index: number;
  onChangeIndex: (i: number) => void;
  onClose: () => void;
}

/**
 * Frameless PC + Mobile Photo Lightbox (Rule 6 & Rule 8):
 * - Displays pure high-res photography without frames or extra text
 * - Keyboard ArrowLeft / ArrowRight / Escape support
 * - Closing preserves exact user scroll position
 */
export function PhotoLightbox({
  images,
  index,
  onChangeIndex,
  onClose,
}: PhotoLightboxProps) {
  const open = images.length > 0;
  const src = images[index];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChangeIndex((index + 1) % images.length);
      else if (e.key === "ArrowLeft") onChangeIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, images.length, onChangeIndex, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && src && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[135] flex items-center justify-center bg-[#0C1728]/92 p-4 sm:p-10 backdrop-blur-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar imagen"
            className="fixed top-5 right-5 z-[145] flex h-11 w-11 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-xl hover:bg-white/26 cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
              aria-label="Foto anterior"
              className="fixed left-3 sm:left-7 top-1/2 -translate-y-1/2 z-[145] flex h-11 w-11 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-xl hover:bg-white/26 cursor-pointer transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <motion.img
            key={src}
            src={src}
            alt=""
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[86vh] max-w-[90vw] w-auto h-auto object-contain select-none"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % images.length)}
              aria-label="Siguiente foto"
              className="fixed right-3 sm:right-7 top-1/2 -translate-y-1/2 z-[145] flex h-11 w-11 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-xl hover:bg-white/26 cursor-pointer transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
