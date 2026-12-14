"use client";

import { useEffect, useState } from "react";
import { getGlassEngine } from "@/components/liquid-glass/engine";

/** System settings that ask for less motion or less see-through UI. With any of them on,
 *  the WebGL lens stays off and the plain CSS highlight is used instead. */
export const GLASS_OFF_QUERIES = [
  "(prefers-reduced-motion: reduce)",
  "(prefers-reduced-transparency: reduce)",
  "(prefers-contrast: more)",
] as const;

function allowedNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  if (GLASS_OFF_QUERIES.some((query) => window.matchMedia(query).matches)) return false;
  // No WebGL2 (old browsers, some low-power modes): the kit cannot draw.
  return getGlassEngine() !== null;
}

/** Whether the Liquid Glass lens may draw. False on the server and for the first paint,
 *  so the page renders the plain highlight first and switches once the browser says yes. */
export function useGlassAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => setAllowed(allowedNow());
    update();
    const lists = GLASS_OFF_QUERIES.map((query) => window.matchMedia(query));
    lists.forEach((list) => list.addEventListener("change", update));
    return () => lists.forEach((list) => list.removeEventListener("change", update));
  }, []);

  return allowed;
}
