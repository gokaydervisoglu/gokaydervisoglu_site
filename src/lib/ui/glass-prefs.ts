"use client";

import { useEffect, useState } from "react";

/** System settings that ask for less motion or less see-through UI. With any of them on,
 *  the WebGL lens stays off and the plain CSS highlight is used instead. */
export const GLASS_OFF_QUERIES = [
  "(prefers-reduced-motion: reduce)",
  "(prefers-reduced-transparency: reduce)",
  "(prefers-contrast: more)",
] as const;

let webgl2Support: boolean | null = null;

function hasWebGL2(): boolean {
  if (webgl2Support !== null) return webgl2Support;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      webgl2Support = false;
      return false;
    }
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    webgl2Support = true;
    return true;
  } catch {
    webgl2Support = false;
    return false;
  }
}

function allowedNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  if (!window.matchMedia("(max-width: 768px)").matches) return false;
  if (GLASS_OFF_QUERIES.some((query) => window.matchMedia(query).matches)) return false;
  return hasWebGL2();
}

/** Whether the Liquid Glass lens may draw. False on the server, desktop, and for the first paint,
 *  so desktop never loads the WebGL engine and mobile defers it off the critical path. */
export function useGlassAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => setAllowed(allowedNow());
    update();
    const queries = ["(max-width: 768px)", ...GLASS_OFF_QUERIES];
    const lists = queries.map((query) => window.matchMedia(query));
    lists.forEach((list) => list.addEventListener("change", update));
    return () => lists.forEach((list) => list.removeEventListener("change", update));
  }, []);

  return allowed;
}
