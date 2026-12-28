import type { CSSProperties } from "react";
import { effects } from "@/resources";

function remapPercent(value: number): number {
  return (value / 100) * 25 + 37.5;
}

export function PageBackground() {
  const maskStyle = {
    "--mask-position-x": `${effects.mask.x ?? 50}%`,
    "--mask-position-y": `${effects.mask.y ?? 0}%`,
    "--mask-radius": `${effects.mask.radius ?? 100}vh`,
  } as CSSProperties;

  const gradientStyle = {
    opacity: (effects.gradient.opacity ?? 40) / 100,
    "--gradient-position-x": `${remapPercent(effects.gradient.x ?? 50)}%`,
    "--gradient-position-y": `${remapPercent(effects.gradient.y ?? 60)}%`,
    "--gradient-width": `${(effects.gradient.width ?? 100) / 4}%`,
    "--gradient-height": `${(effects.gradient.height ?? 50) / 4}%`,
    "--gradient-tilt": `${effects.gradient.tilt ?? 0}deg`,
    "--gradient-color-start": `var(--${effects.gradient.colorStart ?? "brand-background-strong"})`,
    "--gradient-color-end": `var(--${effects.gradient.colorEnd ?? "static-transparent"})`,
  } as CSSProperties;

  const dotsStyle = {
    opacity: (effects.dots.opacity ?? 40) / 100,
    "--dots-color": `var(--${effects.dots.color ?? "brand-on-background-weak"})`,
    "--dots-size": `var(--static-space-${effects.dots.size ?? "24"})`,
  } as CSSProperties;

  return (
    <div className="pageBg" aria-hidden="true">
      <div className="pageBgMask" style={maskStyle}>
        {effects.gradient.display && <div className="pageBgGradient" style={gradientStyle} />}
        {effects.dots.display && <div className="pageBgDots" style={dotsStyle} />}
      </div>
    </div>
  );
}
