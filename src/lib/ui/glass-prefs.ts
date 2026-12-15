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

/** Whether a media query matches now. False on the server and for the first paint. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** Wider than a phone: the karma pages switch to their desktop layout above 760px. */
export const DESKTOP_QUERY = "(min-width: 761px)";
