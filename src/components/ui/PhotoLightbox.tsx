import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface PhotoLightboxProps {
  images: string[];
  index: number;
  onChangeIndex: (i: number) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  images,
  index,
  onChangeIndex,
  onClose,
}: PhotoLightboxProps) {
  const open = images.length > 0;
  const src = images[index];

  return (
    <AnimatePresence>
      {open && src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#061A1E]/94 p-4 backdrop-blur-lg"
        >
          <div className="mb-3 flex w-full max-w-[400px] items-center justify-between text-white">
            <span className="text-[12px] font-bold text-[#74C7D2]">
              {index + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar galería"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/14 text-white cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <motion.img
            key={src}
            src={src}
            alt=""
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="max-h-[72vh] w-full max-w-[400px] rounded-[22px] object-contain shadow-2xl"
          />

          {images.length > 1 && (
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/14 text-white cursor-pointer"
                aria-label="Anterior foto"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % images.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/14 text-white cursor-pointer"
                aria-label="Siguiente foto"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
