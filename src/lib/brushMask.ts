import type { CSSProperties } from "react";

export type BrushEdgeMode = "bottom" | "top" | "both" | "none";

/**
 * Aplica mediante CSS mask-image la máscara orgánica de brocha extraída directamente
 * del PDF original de Luis (1170×208 px Retina, cero pixelación, transparencia real
 * para que las curvas topográficas y MeridianMist se vean limpiamente por detrás).
 */
export function getBrushMaskStyle(
  mode: BrushEdgeMode,
  edgePx = 64
): CSSProperties {
  if (mode === "none") return {};

  const topUrl = "url('./assets/masks/brush-top.png')";
  const bottomUrl = "url('./assets/masks/brush-bottom.png')";
  const solid = "linear-gradient(#000, #000)";

  if (mode === "bottom") {
    const maskImage = `${solid}, ${bottomUrl}`;
    const maskPosition = "center top, center bottom";
    const maskSize = `100% calc(100% - ${edgePx - 2}px), 100% ${edgePx}px`;
    const maskRepeat = "no-repeat, no-repeat";
    return {
      maskImage,
      maskPosition,
      maskSize,
      maskRepeat,
      maskComposite: "add",
      WebkitMaskImage: maskImage,
      WebkitMaskPosition: maskPosition,
      WebkitMaskSize: maskSize,
      WebkitMaskRepeat: maskRepeat,
      WebkitMaskComposite: "source-over",
    };
  }

  if (mode === "top") {
    const maskImage = `${topUrl}, ${solid}`;
    const maskPosition = "center top, center bottom";
    const maskSize = `100% ${edgePx}px, 100% calc(100% - ${edgePx - 2}px)`;
    const maskRepeat = "no-repeat, no-repeat";
    return {
      maskImage,
      maskPosition,
      maskSize,
      maskRepeat,
      maskComposite: "add",
      WebkitMaskImage: maskImage,
      WebkitMaskPosition: maskPosition,
      WebkitMaskSize: maskSize,
      WebkitMaskRepeat: maskRepeat,
      WebkitMaskComposite: "source-over",
    };
  }

  // "both": organic PDF brush edge on BOTH top and bottom (matching Fishing photo in Luis's PDF)
  const maskImage = `${topUrl}, ${solid}, ${bottomUrl}`;
  const maskPosition = "center top, center center, center bottom";
  const maskSize = `100% ${edgePx}px, 100% calc(100% - ${edgePx * 2 - 4}px), 100% ${edgePx}px`;
  const maskRepeat = "no-repeat, no-repeat, no-repeat";
  return {
    maskImage,
    maskPosition,
    maskSize,
    maskRepeat,
    maskComposite: "add, add",
    WebkitMaskImage: maskImage,
    WebkitMaskPosition: maskPosition,
    WebkitMaskSize: maskSize,
    WebkitMaskRepeat: maskRepeat,
    WebkitMaskComposite: "source-over, source-over",
  };
}
