"use client";

import { currentYear } from "@/utils/currentYear";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The pages are built once and then served as they are, so a year written at build time would stay
 * until the next deploy. The browser replaces `rendered` (the year in the HTML) with today's.
 */
export function CurrentYear({ rendered }: { rendered: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => rendered);
}
