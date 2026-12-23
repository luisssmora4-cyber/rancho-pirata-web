import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lang } from "../effects/LiquidDockNavbar";

interface MissingPhotoCardProps {
  labelEs: string;
  labelEn: string;
  lang: Lang;
  className?: string;
}

/**
 * Contenedor honesto y limpio cuando aún no existe fotografía real verificada
 * para una sub-escena puntual (tal como solicitó Luis: "Falta foto").
 */
export function MissingPhotoCard({
  labelEs,
  labelEn,
  lang,
  className,
}: MissingPhotoCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-[22px] border border-dashed border-[#0F7D8B]/38 bg-gradient-to-br from-[#E6F6F8]/80 via-white/75 to-[#E6F6F8]/60 p-6 text-center backdrop-blur-sm",
        className
      )}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F7D8B]/12 text-[#0F7D8B]">
        <Camera className="h-5 w-5" />
      </span>
      <span className="rounded-full bg-[#114B54] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white">
        {lang === "es" ? "Falta foto" : "Photo pending"}
      </span>
      <p className="max-w-[230px] text-[12px] font-medium text-[#4B656C]">
        {lang === "es" ? labelEs : labelEn}
      </p>
    </div>
  );
}
