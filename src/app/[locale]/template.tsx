import type { ReactNode } from "react";
import { PageTransition } from "@/components/karma/PageTransition";

export default function LocaleTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
